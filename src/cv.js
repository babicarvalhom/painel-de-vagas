// Currículo: importação por IA, adaptação a uma vaga e geração do PDF.
// cvClean, cvMerge e cvPdf rodam no Worker e também no navegador (enviados via toString).

export const TITULOS = {
  en: { summary: "PROFESSIONAL SUMMARY", experience: "PROFESSIONAL EXPERIENCE", skills: "SKILLS", education: "EDUCATION", development: "PROFESSIONAL DEVELOPMENT", languages: "LANGUAGES" },
  pt: { summary: "RESUMO PROFISSIONAL", experience: "EXPERIÊNCIA PROFISSIONAL", skills: "COMPETÊNCIAS", education: "FORMAÇÃO", development: "DESENVOLVIMENTO PROFISSIONAL", languages: "IDIOMAS" },
};

export function cvClean(s) { return String(s == null ? "" : s).replace(/\s*[—]\s*/g, ", ").replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim(); }

// Junta a versão adaptada pela IA com a base: cargos, empresas e datas vêm sempre da base.
export function cvMerge(perfil, lang, ai) {
  const b = perfil.base[lang];
  const focos = (perfil.focos && perfil.focos[lang]) || [];
  const out = JSON.parse(JSON.stringify(b));
  if (!ai || typeof ai !== "object") return out;
  if (typeof ai.foco === "string" && focos.includes(ai.foco)) out.headline = b.headline.split(" | ")[0] + " | " + ai.foco;
  if (Array.isArray(ai.summary)) { const s = ai.summary.filter(x => typeof x === "string").map(cvClean).filter(x => x && x.length <= 700); if (s.length >= 1 && s.length <= 2) out.summary = s; }
  if (Array.isArray(ai.experience)) {
    out.jobs.forEach(j => {
      const e = ai.experience.find(x => x && x.id === j.id);
      if (!e || !Array.isArray(e.bullets)) return;
      const bl = e.bullets.filter(x => typeof x === "string").map(cvClean).filter(x => x && x.length <= 340);
      if (bl.length >= 1 && bl.length <= 5) j.bullets = bl;
    });
  }
  if (Array.isArray(ai.skills)) {
    out.skills = b.skills.map(g => {
      const a = ai.skills.find(x => x && x.label === g.label);
      if (!a || !Array.isArray(a.items)) return g;
      const ok = a.items.filter(i => g.items.includes(i));
      const rest = g.items.filter(i => !ok.includes(i));
      return { label: g.label, items: [...new Set(ok)].concat(rest) };
    });
  }
  return out;
}

export function cvPdf(jsPDF, d) {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight();
  const M = 50, CW = W - 2 * M;
  const INK = [27, 29, 36], MUTED = [94, 99, 114], ACC = [59, 59, 184], LINK = [29, 66, 150];
  let y = M;
  const color = c => doc.setTextColor(c[0], c[1], c[2]);
  const font = (st, sz) => { doc.setFont("helvetica", st); doc.setFontSize(sz); };
  const lh = sz => sz * 1.38;
  const need = h => { if (y + h > H - M) { doc.addPage(); y = M; } };
  function para(text, sz, opts = {}) {
    font(opts.bold ? "bold" : "normal", sz); color(opts.color || INK);
    const x = M + (opts.indent || 0), w = CW - (opts.indent || 0);
    const lines = doc.splitTextToSize(text, w);
    lines.forEach(l => { need(lh(sz)); doc.text(l, x, y + sz); y += lh(sz); });
  }
  function labeled(label, text, sz) {
    font("bold", sz); color(INK);
    const lw = doc.getTextWidth(label + ": ");
    font("normal", sz);
    const first = doc.splitTextToSize(text, CW - lw);
    const firstLine = first[0];
    const remainder = text.slice(firstLine.length).trim();
    need(lh(sz));
    font("bold", sz); doc.text(label + ":", M, y + sz);
    font("normal", sz); doc.text(firstLine, M + lw, y + sz); y += lh(sz);
    if (remainder) para(remainder, sz);
  }
  function heading(t) {
    need(40); y += 12;
    font("bold", 10.5); color(ACC); doc.text(t, M, y + 10.5); y += 15;
    doc.setDrawColor(ACC[0], ACC[1], ACC[2]); doc.setLineWidth(0.7); doc.line(M, y, M + CW, y); y += 7;
  }
  // Cabeçalho
  font("bold", 20); color(INK); doc.text(d.name, M, y + 20); y += 27;
  para(d.headline, 11.5, { color: MUTED }); y += 3;
  d.contacts.forEach(c => {
    need(lh(9.8));
    font("bold", 9.8); color(INK); doc.text(c.label + ":", M, y + 9.8);
    const lw = doc.getTextWidth(c.label + ": ");
    font("normal", 9.8); color(LINK);
    if (c.url) {
      doc.textWithLink(c.text, M + lw, y + 9.8, { url: c.url });
      const tw = doc.getTextWidth(c.text);
      doc.setDrawColor(LINK[0], LINK[1], LINK[2]); doc.setLineWidth(0.4); doc.line(M + lw, y + 11.2, M + lw + tw, y + 11.2);
    } else { color(INK); doc.text(c.text, M + lw, y + 9.8); }
    y += lh(9.8);
  });
  if (d.availability) para(d.availability, 9.8, { color: MUTED });
  // Resumo
  heading(d.titles.summary);
  d.summary.forEach((s, i) => { para(s, 9.8); if (i < d.summary.length - 1) y += 4; });
  // Experiência
  heading(d.titles.experience);
  d.jobs.forEach((j, i) => {
    need(lh(10.5) + lh(9.3) + lh(9.8) * 2);
    para([j.role, j.company].filter(Boolean).join(" | "), 10.5, { bold: true });
    para([j.dept, j.dates].filter(Boolean).join(" | "), 9.3, { color: MUTED });
    y += 2;
    j.bullets.forEach(b => {
      font("normal", 9.8); color(INK);
      const lines = doc.splitTextToSize(b, CW - 12);
      lines.forEach((l, k) => { need(lh(9.8)); if (k === 0) doc.text("•", M + 2, y + 9.8); doc.text(l, M + 12, y + 9.8); y += lh(9.8); });
    });
    if (i < d.jobs.length - 1) y += 8;
  });
  // Competências
  if (d.skills.length) heading(d.titles.skills);
  d.skills.forEach(g => labeled(g.label, g.items.join(", "), 9.8));
  // Formação
  if (d.education.length) heading(d.titles.education);
  d.education.forEach(e => { para(e.title, 10, { bold: true }); para(e.detail, 9.8); });
  if (d.development.length) heading(d.titles.development);
  d.development.forEach(t => para(t, 9.8));
  if (d.languages.length) heading(d.titles.languages);
  d.languages.forEach(t => para(t, 9.8));
  doc.setProperties({ title: d.name + " - " + d.headline, author: d.name, subject: "CV" });
  return doc;
}

// ---------- Só no Worker ----------

const str = (v, max = 400) => (typeof v === "string" ? cvClean(v).slice(0, max) : "");
const strList = (v, maxItems, maxLen) => (Array.isArray(v) ? v.map(x => str(x, maxLen)).filter(Boolean).slice(0, maxItems) : []);
const urlOk = u => { try { const x = new URL(u); return ["https:", "http:", "mailto:"].includes(x.protocol) ? x.href : null; } catch { return null; } };

function normalizarIdioma(d, lang, nome) {
  if (!d || typeof d !== "object") throw new Error("idioma ausente: " + lang);
  const jobs = (Array.isArray(d.jobs) ? d.jobs : []).slice(0, 12).map((j, i) => ({
    id: (str(j && j.id, 40).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")) || "exp" + (i + 1),
    role: str(j && j.role, 120), company: str(j && j.company, 120), dept: str(j && j.dept, 120), dates: str(j && j.dates, 60),
    bullets: strList(j && j.bullets, 6, 340),
  })).filter(j => j.role || j.company);
  const contacts = (Array.isArray(d.contacts) ? d.contacts : []).slice(0, 5).map(c => {
    const text = str(c && c.text, 200); let url = urlOk(c && c.url);
    if (!url && /@/.test(text) && !/\s/.test(text)) url = "mailto:" + text;
    return { label: str(c && c.label, 40), text, url: url || "" };
  }).filter(c => c.label && c.text);
  return {
    lang, name: nome,
    headline: str(d.headline, 140),
    contacts, availability: str(d.availability, 140),
    titles: TITULOS[lang],
    summary: strList(d.summary, 2, 700),
    jobs,
    skills: (Array.isArray(d.skills) ? d.skills : []).slice(0, 8).map(g => ({ label: str(g && g.label, 60), items: strList(g && g.items, 16, 60) })).filter(g => g.label && g.items.length),
    education: (Array.isArray(d.education) ? d.education : []).slice(0, 6).map(e => ({ title: str(e && e.title, 160), detail: str(e && e.detail, 240) })).filter(e => e.title),
    development: strList(d.development, 10, 200),
    languages: strList(d.languages, 8, 80),
  };
}

export function normalizarPerfil(raw) {
  if (!raw || typeof raw !== "object" || !raw.en || !raw.pt) throw new Error("formato inválido");
  const nome = str(raw.name, 100) || str(raw.en.name, 100) || "Seu nome";
  const perfil = {
    name: nome,
    base: { en: normalizarIdioma(raw.en, "en", nome), pt: normalizarIdioma(raw.pt, "pt", nome) },
    focos: { en: strList(raw.focos && raw.focos.en, 8, 60), pt: strList(raw.focos && raw.focos.pt, 8, 60) },
  };
  if (!perfil.base.en.jobs.length || !perfil.base.pt.jobs.length) throw new Error("nenhuma experiência encontrada");
  // Mesmos ids nas duas línguas, na mesma ordem.
  perfil.base.pt.jobs.forEach((j, i) => { if (perfil.base.en.jobs[i]) j.id = perfil.base.en.jobs[i].id; });
  return perfil;
}

export function perfilPrompt(textoPt, textoEn) {
  return [
    "Converta o currículo abaixo em JSON estruturado, em inglês (en) e em português (pt).",
    "REGRAS:",
    "1. Use somente informações que estão no texto. Não invente empresas, datas, números, ferramentas nem resultados.",
    "2. Se o currículo só estiver em uma língua, traduza fielmente para a outra. Se vierem as duas versões, use cada uma no seu idioma.",
    "3. jobs: uma entrada por experiência, da mais recente para a mais antiga. id curto em minúsculas (ex.: \"acme\"), igual nas duas línguas e na mesma ordem. dept é a área ou o tipo de empresa (pode ficar vazio). dates no formato do texto. bullets: 2 a 5 frases por experiência.",
    "4. summary: 1 ou 2 parágrafos curtos (até 550 caracteres cada), só com fatos do currículo.",
    "5. skills: 3 a 6 grupos com label curto e itens curtos.",
    "6. contacts: e-mail, portfólio, LinkedIn e outros links que estiverem no texto, com label, text e url (mailto: para e-mail).",
    "7. focos: 4 a 6 títulos de cargo que combinam com este perfil, para usar como foco do título do CV, em cada língua (ex.: \"Brand Designer\").",
    "8. Nunca use travessão (—).",
    "",
    "CURRÍCULO (português):", textoPt || "(não enviado)",
    "",
    "CURRÍCULO (inglês):", textoEn || "(não enviado)",
    "",
    'Responda só com JSON neste formato, sem texto antes ou depois: {"name":"","focos":{"en":[""],"pt":[""]},"en":{"headline":"","contacts":[{"label":"","text":"","url":""}],"availability":"","summary":[""],"jobs":[{"id":"","role":"","company":"","dept":"","dates":"","bullets":[""]}],"skills":[{"label":"","items":[""]}],"education":[{"title":"","detail":""}],"development":[""],"languages":[""]},"pt":{ mesmo formato do en }}'
  ].join("\n");
}

export function cvPrompt(perfil, v, desc) {
  const strip = l => { const b = perfil.base[l]; return { headline: b.headline, summary: b.summary, experience: b.jobs.map(j => ({ id: j.id, role: j.role, company: j.company, bullets: j.bullets })), skills: b.skills }; };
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
    "FOCOS PERMITIDOS: " + JSON.stringify(perfil.focos),
    "CURRÍCULO EM INGLÊS: " + JSON.stringify(strip("en")),
    "CURRÍCULO EM PORTUGUÊS: " + JSON.stringify(strip("pt")),
    "",
    'Responda só com JSON neste formato, sem texto antes ou depois: {"en":{"foco":"","summary":["",""],"experience":[{"id":"","bullets":[""]}],"skills":[{"label":"","items":[""]}]},"pt":{"foco":"","summary":["",""],"experience":[{"id":"","bullets":[""]}],"skills":[{"label":"","items":[""]}]},"keywords":[""],"mudancas":[""]}'
  ].join("\n");
}

export function lerCvIa(out, desc) {
  if (!out || typeof out !== "object" || !out.en || !out.pt) throw { code: "invalid_json" };
  const pick = o => ({ foco: o.foco, summary: o.summary, experience: o.experience, skills: o.skills });
  return {
    geradoEm: new Date(Date.now() - 3 * 3600 * 1000).toISOString().slice(0, 10), descricao: desc || null,
    en: pick(out.en), pt: pick(out.pt),
    keywords: Array.isArray(out.keywords) ? out.keywords.filter(x => typeof x === "string").map(cvClean).slice(0, 16) : [],
    mudancas: Array.isArray(out.mudancas) ? out.mudancas.filter(x => typeof x === "string").map(cvClean).slice(0, 8) : [],
  };
}

// Código enviado ao navegador: as mesmas funções, sem duplicar.
// O empacotador pode renomear as funções (ex.: cvMerge2), então cada uma vai com o nome interno
// e também com o nome público que a página usa.
export const CV_CLIENT_JS = [["cvClean", cvClean], ["cvMerge", cvMerge], ["cvPdf", cvPdf]]
  .map(([pub, f]) => `var ${f.name} = ${f.toString()};\nvar ${pub} = ${f.name};`).join("\n\n");
