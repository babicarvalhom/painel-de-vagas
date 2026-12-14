// Painel de vagas — Cloudflare Worker
// Serve a página e a API, guarda tudo no banco D1 (binding DB) e chama o Claude para o currículo.
// Telas: Home, Funil, Todas as vagas, Vaga e Meu currículo (editável).
//
// Configuração (veja o README):
//   DB                 binding do banco D1 (obrigatório)
//   ANTHROPIC_API_KEY  segredo com a chave da API do Claude (para organizar o currículo e gerar CVs)
//   ALLOWED_HOST       opcional: só responde neste endereço (ex.: vagas.seudominio.com)
//   IA_SEM_LOGIN       opcional: "1" libera a IA sem o login do Cloudflare Access (não recomendado)
//   CV_MODEL           opcional: modelo do Claude (padrão abaixo)

import PAGE from "./page.html";
import { CV_BASE, CV_FOCOS, cvClean, CV_CORE_JS } from "./cv-core.js";

const CV_MODEL = "claude-sonnet-5-5";

function cvPrompt(v, desc) {
  const strip = l => { const b = CV_BASE[l]; return { headline: b.headline, summary: b.summary, experience: b.jobs.map(j => ({ id: j.id, role: j.role, company: j.company, bullets: j.bullets })), skills: b.skills }; };
  return [
    "Você adapta um currículo a uma vaga específica, em inglês (formato ATS) e em português.",
    "REGRAS OBRIGATÓRIAS:",
    "1. Use somente fatos que já estão no currículo abaixo. Não invente ferramentas, clientes, números, resultados, cargos, anos ou responsabilidades. Não arredonde nem exagere.",
    "2. Você pode: reordenar bullets dentro de cada experiência, reescrever um bullet para destacar o que a vaga pede (sem acrescentar fatos), juntar ou dividir bullets da MESMA experiência, e usar os termos da vaga quando forem sinônimos exatos do que já está escrito.",
    "3. Cada experiência fica com 2 a 4 bullets baseados apenas nos bullets originais dela. Mantenha todos os ids.",
    "4. Resumo: 2 parágrafos, cada um com no máximo 550 caracteres, só com fatos do resumo e das experiências.",
    "5. Skills: para cada grupo (mesmo label), devolva os MESMOS itens, só reordenados pela relevância para a vaga.",
    "6. foco: escolha da lista de focos permitidos o que combina melhor com a vaga.",
    "7. Nunca use travessão (—). Use vírgula, dois-pontos ou ponto.",
    "8. keywords: até 12 termos da vaga que o currículo realmente cobre. mudancas: 3 a 6 frases curtas em português dizendo o que foi destacado ou reordenado.",
    "",
    "VAGA:",
    JSON.stringify({ empresa: v.empresa, vaga: v.vaga, nivel: v.nivel, tipo: v.tipo, observacoes: v.obs, descricao: desc || "(sem descrição; use o título e o nível da vaga)" }),
    "",
    "FOCOS PERMITIDOS: " + JSON.stringify(CV_FOCOS),
    "CURRÍCULO EM INGLÊS: " + JSON.stringify(strip("en")),
    "CURRÍCULO EM PORTUGUÊS: " + JSON.stringify(strip("pt")),
    "",
    'Responda só com JSON neste formato, sem texto antes ou depois: {"en":{"foco":"","summary":["",""],"experience":[{"id":"","bullets":[""]}],"skills":[{"label":"","items":[""]}]},"pt":{"foco":"","summary":["",""],"experience":[{"id":"","bullets":[""]}],"skills":[{"label":"","items":[""]}]},"keywords":[""],"mudancas":[""]}'
  ].join("\n");
}

async function claudeJson(env, prompt, maxTokens = 8000) {
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model: env.CV_MODEL || CV_MODEL, max_tokens: maxTokens, messages: [{ role: "user", content: prompt }] }),
  });
  if (r.status === 401 || r.status === 403) throw { code: "api_auth" };
  if (r.status === 429 || r.status === 529) throw { code: "rate_limited" };
  if (!r.ok) throw { code: "api_error", detail: (await r.text()).slice(0, 300) };
  const data = await r.json();
  const text = (data.content || []).filter(b => b.type === "text").map(b => b.text).join("");
  const a = text.indexOf("{"), b = text.lastIndexOf("}");
  if (a < 0 || b <= a) throw { code: "invalid_json" };
  try { return JSON.parse(text.slice(a, b + 1)); } catch { throw { code: "invalid_json" }; }
}

// Currículo da pessoa, guardado na tabela "perfil" (chave 'cv').
// Instalações da versão anterior guardavam o currículo em perfil(id, dados): ele é convertido na primeira leitura.
let perfilOk = false;
async function garantirPerfil(env) {
  if (perfilOk) return;
  const { results } = await env.DB.prepare("SELECT name FROM pragma_table_info('perfil')").all();
  const cols = new Set(results.map(r => r.name));
  if (cols.size && !cols.has("chave")) {
    let antigo = null;
    if (cols.has("dados")) {
      const row = await env.DB.prepare("SELECT dados FROM perfil WHERE id = 1").first();
      try { antigo = row && JSON.parse(row.dados); } catch { antigo = null; }
    }
    await env.DB.prepare("ALTER TABLE perfil RENAME TO perfil_v1").run();
    await env.DB.prepare("CREATE TABLE perfil (chave TEXT PRIMARY KEY, valor TEXT, atualizadoEm TEXT)").run();
    if (antigo && antigo.base && antigo.base.pt && antigo.base.en) {
      const valor = JSON.stringify({ pt: antigo.base.pt, en: antigo.base.en, focos: antigo.focos || null });
      await env.DB.prepare("INSERT INTO perfil (chave, valor, atualizadoEm) VALUES ('cv', ?1, ?2)").bind(valor, new Date().toISOString()).run();
    }
  } else if (!cols.size) {
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS perfil (chave TEXT PRIMARY KEY, valor TEXT, atualizadoEm TEXT)").run();
  }
  perfilOk = true;
}
async function lerPerfil(env) {
  await garantirPerfil(env);
  const row = await env.DB.prepare("SELECT valor FROM perfil WHERE chave = 'cv'").first();
  if (!row || !row.valor) return null;
  try { return JSON.parse(row.valor); } catch { return null; }
}
function aplicarPerfil(p) {
  if (!p) return;
  for (const l of ["pt", "en"]) {
    if (p[l] && typeof p[l] === "object") CV_BASE[l] = p[l];
    if (p.focos && Array.isArray(p.focos[l]) && p.focos[l].length) CV_FOCOS[l] = p.focos[l];
  }
}
const CV_FORMATO = '{"pt":{"name":"","headline":"","availability":"","contacts":[{"label":"","text":""}],"summary":[""],"jobs":[{"role":"","company":"","dept":"","dates":"","bullets":[""]}],"skills":[{"label":"","items":[""]}],"education":[{"title":"","detail":""}],"development":[""],"languages":["Idioma: Nível"]},"en":{mesmo formato, em inglês},"focos":{"pt":[""],"en":[""]}}';

async function gerarCv(env, v, desc) {
  const out = await claudeJson(env, cvPrompt(v, desc));
  if (!out || typeof out !== "object" || !out.en || !out.pt) throw { code: "invalid_json" };
  const pick = o => ({ foco: o.foco, summary: o.summary, experience: o.experience, skills: o.skills });
  const hoje = new Date(Date.now() - 3 * 3600 * 1000).toISOString().slice(0, 10);
  return {
    geradoEm: hoje, descricao: desc || null,
    en: pick(out.en), pt: pick(out.pt),
    keywords: Array.isArray(out.keywords) ? out.keywords.filter(x => typeof x === "string").map(cvClean).slice(0, 16) : [],
    mudancas: Array.isArray(out.mudancas) ? out.mudancas.filter(x => typeof x === "string").map(cvClean).slice(0, 8) : [],
  };
}

const STATUSES = new Set([
  "A candidatar", "Precisa de vídeo", "Candidatura enviada", "Entrevista", "Teste",
  "Oferta", "Recusada", "Vaga fechada", "Desisti",
]);
const TEXT_FIELDS = ["empresa", "vaga", "link", "nivel", "tipo", "fonte", "obs", "categoria", "dataCandidatura"];

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

const clean = (v, max = 4000) => (v == null || v === "" ? null : String(v).slice(0, max));

// Cria as tabelas na primeira vez e acrescenta as colunas novas (vista, statusAnterior) em bancos antigos.
let schemaPronto = false;
async function garantirSchema(env) {
  if (schemaPronto) return;
  await env.DB.batch([
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS vagas (
      id TEXT PRIMARY KEY, empresa TEXT, vaga TEXT, link TEXT,
      status TEXT NOT NULL DEFAULT 'A candidatar', nota INTEGER, nivel TEXT, tipo TEXT, fonte TEXT, obs TEXT,
      categoria TEXT, dataCandidatura TEXT, adicionadaEm TEXT, atualizadaEm TEXT, ordem INTEGER, origem TEXT,
      cv TEXT, vista INTEGER, statusAnterior TEXT)`),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_vagas_status ON vagas(status)"),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_vagas_link ON vagas(link)"),
  ]);
  const { results } = await env.DB.prepare("SELECT name FROM pragma_table_info('vagas')").all();
  const tem = new Set(results.map(r => r.name));
  if (!tem.has("cv")) await env.DB.prepare("ALTER TABLE vagas ADD COLUMN cv TEXT").run();
  if (!tem.has("vista")) await env.DB.prepare("ALTER TABLE vagas ADD COLUMN vista INTEGER").run();
  if (!tem.has("statusAnterior")) await env.DB.prepare("ALTER TABLE vagas ADD COLUMN statusAnterior TEXT").run();
  schemaPronto = true;
}

const semLogin = env => env.IA_SEM_LOGIN === "1" || env.CV_SEM_LOGIN === "1";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Opcional: só responde no seu domínio (bloqueia o endereço *.workers.dev).
    if (env.ALLOWED_HOST && url.hostname !== env.ALLOWED_HOST) {
      return new Response("Not found", { status: 404 });
    }
    if (!env.DB) return new Response("Falta ligar o banco D1 ao Worker com o nome DB. Veja o guia de instalação.", { status: 500 });

    // Gravações só a partir da própria página.
    if (request.method !== "GET" && request.method !== "HEAD") {
      const origin = request.headers.get("origin");
      if (origin && origin !== url.origin) return json({ error: "forbidden" }, 403);
      if (!(request.headers.get("content-type") || "").includes("application/json")) {
        return json({ error: "json required" }, 415);
      }
    }

    if (url.pathname === "/" && request.method === "GET") {
      return new Response(PAGE, {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "no-store",
          "x-robots-tag": "noindex, nofollow",
          "referrer-policy": "no-referrer",
        },
      });
    }

    if (url.pathname === "/cv-core.js" && request.method === "GET") {
      return new Response(CV_CORE_JS, {
        headers: { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-store" },
      });
    }

    await garantirSchema(env);

    if (url.pathname === "/api/vagas" && request.method === "GET") {
      const { results } = await env.DB.prepare(
        "SELECT * FROM vagas ORDER BY ordem DESC"
      ).all();
      for (const r of results) {
        if (r.cv) { try { r.cv = JSON.parse(r.cv); } catch { r.cv = null; } }
      }
      return json({ vagas: results });
    }

    if (url.pathname === "/api/cv" && request.method === "POST") {
      // Só gera com o login do Cloudflare Access ativo, para ninguém gastar a sua chave.
      if (!request.headers.get("cf-access-jwt-assertion") && !semLogin(env)) {
        return json({ error: "login_required" }, 403);
      }
      if (!env.ANTHROPIC_API_KEY) return json({ error: "no_key" }, 500);
      let body;
      try { body = await request.json(); } catch { return json({ error: "bad json" }, 400); }
      const id = String(body.id || "");
      const v = await env.DB.prepare("SELECT * FROM vagas WHERE id = ?1").bind(id).first();
      if (!v) return json({ error: "não encontrada" }, 404);
      const desc = clean(body.descricao, 8000);
      const perfil = await lerPerfil(env);
      if (!perfil) return json({ error: "sem_perfil" }, 400);
      aplicarPerfil(perfil);
      let cv;
      try { cv = await gerarCv(env, v, desc); }
      catch (e) {
        const code = (e && e.code) || "api_error";
        console.log("cv error", code, e && e.detail);
        return json({ error: code }, code === "rate_limited" ? 429 : 502);
      }
      await env.DB.prepare("UPDATE vagas SET cv = ?1, atualizadaEm = ?2 WHERE id = ?3")
        .bind(JSON.stringify(cv), new Date().toISOString(), id).run();
      return json({ ok: true, cv });
    }

    if (url.pathname === "/api/perfil" && request.method === "GET") {
      return json({ cv: await lerPerfil(env) });
    }

    if (url.pathname === "/api/perfil" && request.method === "PUT") {
      const raw = await request.text();
      if (raw.length > 300000) return json({ error: "grande demais" }, 413);
      let body;
      try { body = JSON.parse(raw); } catch { return json({ error: "bad json" }, 400); }
      const ok = l => body[l] && typeof body[l] === "object" && typeof body[l].name === "string" && Array.isArray(body[l].jobs) && Array.isArray(body[l].skills);
      if (!ok("pt") || !ok("en")) return json({ error: "formato inválido" }, 400);
      const valor = JSON.stringify({ pt: body.pt, en: body.en, focos: body.focos && typeof body.focos === "object" ? body.focos : null });
      await garantirPerfil(env);
      const agora = new Date().toISOString();
      await env.DB.prepare("INSERT INTO perfil (chave, valor, atualizadoEm) VALUES ('cv', ?1, ?2) ON CONFLICT(chave) DO UPDATE SET valor = excluded.valor, atualizadoEm = excluded.atualizadoEm")
        .bind(valor, agora).run();
      return json({ ok: true, atualizadoEm: agora });
    }

    if (url.pathname === "/api/cv-ia" && request.method === "POST") {
      if (!request.headers.get("cf-access-jwt-assertion") && !semLogin(env)) return json({ error: "login_required" }, 403);
      if (!env.ANTHROPIC_API_KEY) return json({ error: "no_key" }, 500);
      let body;
      try { body = await request.json(); } catch { return json({ error: "bad json" }, 400); }
      let prompt;
      if (body.modo === "preencher") {
        const texto = clean(body.texto, 20000);
        if (!texto || texto.length < 200) return json({ error: "vazio" }, 400);
        prompt = ["Organize este currículo nos campos abaixo, em português e em inglês. Use só o que está no texto: não invente cargos, datas, números nem ferramentas. Traduza com naturalidade para o outro idioma. Bullets curtos, começando por verbo. Em focos, liste de 4 a 6 títulos de cargo que combinam com o perfil. Nunca use travessão (—).",
          "", "Responda só com JSON neste formato: " + CV_FORMATO, "", "CURRÍCULO:", texto].join("\n");
      } else if (body.modo === "traduzir") {
        if (!body.pt || typeof body.pt !== "object") return json({ error: "bad json" }, 400);
        const original = JSON.stringify({ ...body.pt, focos: Array.isArray(body.focos) ? body.focos : [] }).slice(0, 60000);
        prompt = ["Traduza este currículo do português para o inglês, para vagas internacionais (ATS). Mantenha exatamente os mesmos fatos, cargos, empresas e datas (datas no formato 'Mar 2026 – Present'). Não invente nada. Nunca use travessão (—).",
          "", 'Responda só com JSON: {"en":{...mesmo formato do original...},"focos":{"en":[""]}}', "", "ORIGINAL: " + original].join("\n");
      } else return json({ error: "modo inválido" }, 400);
      try { return json({ ok: true, resultado: await claudeJson(env, prompt) }); }
      catch (e) {
        const code = (e && e.code) || "api_error";
        console.log("cv-ia error", code, e && e.detail);
        return json({ error: code }, code === "rate_limited" ? 429 : 502);
      }
    }

    if (url.pathname === "/api/vagas" && request.method === "POST") {
      let body;
      try { body = await request.json(); } catch { return json({ error: "bad json" }, 400); }
      if (!body.empresa || !body.vaga) return json({ error: "empresa e vaga são obrigatórias" }, 400);
      const status = STATUSES.has(body.status) ? body.status : "A candidatar";
      const now = new Date();
      const slug = String(body.empresa + "-" + body.vaga).toLowerCase()
        .normalize("NFD").replace(/[̀-ͯ]/g, "")
        .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
      const id = "m" + now.toISOString().slice(0, 10).replace(/-/g, "") + "-" + slug + "-" + crypto.randomUUID().slice(0, 4);
      const nota = Number.isFinite(body.nota) ? Math.max(0, Math.min(100, Math.round(body.nota))) : null;
      const f = Object.fromEntries(TEXT_FIELDS.map(k => [k, clean(body[k])]));
      await env.DB.prepare(
        `INSERT INTO vagas (id, empresa, vaga, link, status, nota, nivel, tipo, fonte, obs, categoria,
          dataCandidatura, adicionadaEm, atualizadaEm, ordem, origem)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?13, ?14, 'manual')`
      ).bind(id, f.empresa, f.vaga, f.link, status, nota, f.nivel, f.tipo, f.fonte, f.obs,
        f.categoria, f.dataCandidatura, now.toISOString(), now.getTime()).run();
      return json({ ok: true, id }, 201);
    }

    const m = url.pathname.match(/^\/api\/vagas\/([A-Za-z0-9_-]{1,120})$/);
    if (m && request.method === "PATCH") {
      let body;
      try { body = await request.json(); } catch { return json({ error: "bad json" }, 400); }
      const sets = [], vals = [];
      if (body.status !== undefined) {
        if (!STATUSES.has(body.status)) return json({ error: "status inválido" }, 400);
        sets.push("status = ?"); vals.push(body.status);
      }
      if (body.dataCandidatura && /^\d{4}-\d{2}-\d{2}$/.test(body.dataCandidatura)) { sets.push("dataCandidatura = ?"); vals.push(body.dataCandidatura); }
      if ("obs" in body) { sets.push("obs = ?"); vals.push(clean(body.obs)); }
      if ("vista" in body) { sets.push("vista = ?"); vals.push(body.vista ? 1 : 0); }
      if ("statusAnterior" in body) {
        if (body.statusAnterior !== null && !STATUSES.has(body.statusAnterior)) return json({ error: "status inválido" }, 400);
        sets.push("statusAnterior = ?"); vals.push(body.statusAnterior);
      }
      if (!sets.length) return json({ error: "nada para atualizar" }, 400);
      sets.push("atualizadaEm = ?"); vals.push(new Date().toISOString());
      vals.push(m[1]);
      const res = await env.DB.prepare("UPDATE vagas SET " + sets.join(", ") + " WHERE id = ?").bind(...vals).run();
      if (!res.meta.changes) return json({ error: "não encontrada" }, 404);
      return json({ ok: true });
    }

    return new Response("Not found", { status: 404 });
  },
};
