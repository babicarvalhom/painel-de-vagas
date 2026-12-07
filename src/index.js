// Painel de vagas — Cloudflare Worker
// Serve a página e a API, guarda tudo no banco D1 (binding DB) e chama o Claude para o currículo.
//
// Configuração (veja o README):
//   DB                 binding do banco D1 (obrigatório)
//   ANTHROPIC_API_KEY  segredo com a chave da API do Claude (para importar o currículo e gerar CVs)
//   ALLOWED_HOST       opcional: só responde neste endereço (ex.: vagas.seudominio.com)
//   IA_SEM_LOGIN       opcional: "1" libera a IA sem o login do Cloudflare Access (não recomendado)
//   CV_MODEL           opcional: modelo do Claude (padrão abaixo)

import PAGE from "./page.html";
import { CV_CLIENT_JS, normalizarPerfil, perfilPrompt, cvPrompt, lerCvIa } from "./cv.js";
import { clientCv } from "./client-cv.js";

const CV_MODEL = "claude-sonnet-5-5";
const APP_CV_JS = "(" + clientCv.toString() + ")();";

const STATUSES = new Set([
  "A candidatar", "Precisa de vídeo", "Candidatura enviada", "Entrevista", "Teste",
  "Oferta", "Recusada", "Vaga fechada", "Desisti",
]);
const TEXT_FIELDS = ["empresa", "vaga", "link", "nivel", "tipo", "fonte", "obs", "categoria", "dataCandidatura"];

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS vagas (
    id TEXT PRIMARY KEY, empresa TEXT, vaga TEXT, link TEXT,
    status TEXT NOT NULL DEFAULT 'A candidatar', nota INTEGER, nivel TEXT, tipo TEXT, fonte TEXT, obs TEXT,
    categoria TEXT, dataCandidatura TEXT, adicionadaEm TEXT, atualizadaEm TEXT, ordem INTEGER, origem TEXT, cv TEXT)`,
  `CREATE INDEX IF NOT EXISTS idx_vagas_status ON vagas(status)`,
  `CREATE INDEX IF NOT EXISTS idx_vagas_link ON vagas(link)`,
  `CREATE TABLE IF NOT EXISTS perfil (id INTEGER PRIMARY KEY CHECK (id = 1), dados TEXT NOT NULL, atualizadoEm TEXT)`,
];
let schemaPronto = false;
async function garantirSchema(env) {
  if (schemaPronto) return;
  await env.DB.batch(SCHEMA.map(s => env.DB.prepare(s)));
  schemaPronto = true;
}

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
const js = body => new Response(body, { headers: { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-store" } });
const clean = (v, max = 4000) => (v == null || v === "" ? null : String(v).slice(0, max));

async function lerPerfil(env) {
  const row = await env.DB.prepare("SELECT dados FROM perfil WHERE id = 1").first();
  if (!row) return null;
  try { return JSON.parse(row.dados); } catch { return null; }
}

async function chamarClaude(env, prompt, maxTokens) {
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

function iaBloqueada(request, env) {
  if (!request.headers.get("cf-access-jwt-assertion") && env.IA_SEM_LOGIN !== "1") return json({ error: "login_required" }, 403);
  if (!env.ANTHROPIC_API_KEY) return json({ error: "no_key" }, 500);
  return null;
}

function erroIa(e) {
  const code = (e && e.code) || "api_error";
  console.log("ia error", code, e && (e.detail || e.message));
  return json({ error: code }, code === "rate_limited" ? 429 : 502);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (env.ALLOWED_HOST && url.hostname !== env.ALLOWED_HOST) return new Response("Not found", { status: 404 });
    if (!env.DB) return new Response("Falta ligar o banco D1 ao Worker com o nome DB. Veja o guia de instalação.", { status: 500 });

    if (request.method !== "GET" && request.method !== "HEAD") {
      const origin = request.headers.get("origin");
      if (origin && origin !== url.origin) return json({ error: "forbidden" }, 403);
      if (!(request.headers.get("content-type") || "").includes("application/json")) return json({ error: "json required" }, 415);
    }

    if (request.method === "GET" && url.pathname === "/") {
      return new Response(PAGE, {
        headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex, nofollow", "referrer-policy": "no-referrer" },
      });
    }
    if (request.method === "GET" && url.pathname === "/cv-core.js") return js(CV_CLIENT_JS);
    if (request.method === "GET" && url.pathname === "/app-cv.js") return js(APP_CV_JS);

    await garantirSchema(env);

    if (url.pathname === "/api/vagas" && request.method === "GET") {
      const { results } = await env.DB.prepare("SELECT * FROM vagas ORDER BY ordem DESC").all();
      for (const r of results) { if (r.cv) { try { r.cv = JSON.parse(r.cv); } catch { r.cv = null; } } }
      return json({ vagas: results });
    }

    if (url.pathname === "/api/vagas" && request.method === "POST") {
      let body;
      try { body = await request.json(); } catch { return json({ error: "bad json" }, 400); }
      if (!body.empresa || !body.vaga) return json({ error: "empresa e vaga são obrigatórias" }, 400);
      const status = STATUSES.has(body.status) ? body.status : "A candidatar";
      const now = new Date();
      const slug = String(body.empresa + "-" + body.vaga).toLowerCase()
        .normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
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
      if (!STATUSES.has(body.status)) return json({ error: "status inválido" }, 400);
      const data = body.dataCandidatura && /^\d{4}-\d{2}-\d{2}$/.test(body.dataCandidatura) ? body.dataCandidatura : null;
      const res = await env.DB.prepare(
        "UPDATE vagas SET status = ?1, dataCandidatura = COALESCE(?2, dataCandidatura), atualizadaEm = ?3 WHERE id = ?4"
      ).bind(body.status, data, new Date().toISOString(), m[1]).run();
      if (!res.meta.changes) return json({ error: "não encontrada" }, 404);
      return json({ ok: true });
    }

    if (url.pathname === "/api/perfil" && request.method === "GET") {
      return json({ perfil: await lerPerfil(env) });
    }

    if (url.pathname === "/api/perfil" && request.method === "POST") {
      const bloq = iaBloqueada(request, env); if (bloq) return bloq;
      let body;
      try { body = await request.json(); } catch { return json({ error: "bad json" }, 400); }
      const pt = clean(body.pt, 20000), en = clean(body.en, 20000);
      if (!pt && !en) return json({ error: "perfil_invalido" }, 400);
      let perfil;
      try { perfil = normalizarPerfil(await chamarClaude(env, perfilPrompt(pt, en), 12000)); }
      catch (e) { return e && e.code ? erroIa(e) : json({ error: "perfil_invalido" }, 422); }
      await env.DB.prepare(
        "INSERT INTO perfil (id, dados, atualizadoEm) VALUES (1, ?1, ?2) ON CONFLICT(id) DO UPDATE SET dados = excluded.dados, atualizadoEm = excluded.atualizadoEm"
      ).bind(JSON.stringify(perfil), new Date().toISOString()).run();
      return json({ ok: true, perfil });
    }

    if (url.pathname === "/api/cv" && request.method === "POST") {
      const bloq = iaBloqueada(request, env); if (bloq) return bloq;
      let body;
      try { body = await request.json(); } catch { return json({ error: "bad json" }, 400); }
      const perfil = await lerPerfil(env);
      if (!perfil) return json({ error: "sem_perfil" }, 400);
      const id = String(body.id || "");
      const v = await env.DB.prepare("SELECT * FROM vagas WHERE id = ?1").bind(id).first();
      if (!v) return json({ error: "não encontrada" }, 404);
      const desc = clean(body.descricao, 8000);
      let cv;
      try { cv = lerCvIa(await chamarClaude(env, cvPrompt(perfil, v, desc), 8000), desc); }
      catch (e) { return erroIa(e); }
      await env.DB.prepare("UPDATE vagas SET cv = ?1, atualizadaEm = ?2 WHERE id = ?3")
        .bind(JSON.stringify(cv), new Date().toISOString(), id).run();
      return json({ ok: true, cv });
    }

    return new Response("Not found", { status: 404 });
  },
};
