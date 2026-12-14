// Currículo base, focos e gerador de PDF.
// O mesmo código roda no Worker (prompt do CV) e no navegador (servido em /cv-core.js).
// O currículo abaixo é só um exemplo: cada pessoa troca pelo seu na tela "Meu currículo" do painel,
// e a versão editada fica guardada no banco (tabela perfil).

export const CV_BASE = {
  en: {
    lang: "en",
    name: "Your Name",
    headline: "Your Title | Your Specialty",
    contacts: [
      { label: "Email", text: "you@email.com", url: "mailto:you@email.com" },
      { label: "Portfolio", text: "https://your-portfolio.com", url: "https://your-portfolio.com" },
      { label: "LinkedIn", text: "https://www.linkedin.com/in/your-profile", url: "https://www.linkedin.com/in/your-profile" }
    ],
    availability: "Remote-ready",
    titles: { summary: "PROFESSIONAL SUMMARY", experience: "PROFESSIONAL EXPERIENCE", skills: "SKILLS", education: "EDUCATION", development: "PROFESSIONAL DEVELOPMENT", languages: "LANGUAGES" },
    summary: [
      "Example summary. Replace this CV in the panel, on the \"My CV\" screen: paste your current CV and the panel organizes it into these fields."
    ],
    jobs: [
      { id: "job1", role: "Your Role", company: "Company", dept: "Department", dates: "Jan 2024 – Present", bullets: [
        "What you did and the result it had.",
        "Another relevant responsibility or achievement."] }
    ],
    skills: [
      { label: "Main skills", items: ["Skill 1", "Skill 2", "Skill 3"] },
      { label: "Tools", items: ["Tool 1", "Tool 2"] }
    ],
    education: [{ title: "Your Degree", detail: "Institution | Start – End" }],
    development: ["Course | Year"],
    languages: ["Portuguese: Native", "English: Professional"]
  },
  pt: {
    lang: "pt",
    name: "Seu Nome",
    headline: "Seu Cargo | Sua Especialidade",
    contacts: [
      { label: "E-mail", text: "voce@email.com", url: "mailto:voce@email.com" },
      { label: "Portfólio", text: "https://seu-portfolio.com", url: "https://seu-portfolio.com" },
      { label: "LinkedIn", text: "https://www.linkedin.com/in/seu-perfil", url: "https://www.linkedin.com/in/seu-perfil" }
    ],
    availability: "Disponível para remoto",
    titles: { summary: "RESUMO PROFISSIONAL", experience: "EXPERIÊNCIA PROFISSIONAL", skills: "COMPETÊNCIAS", education: "FORMAÇÃO", development: "DESENVOLVIMENTO PROFISSIONAL", languages: "IDIOMAS" },
    summary: [
      "Resumo de exemplo. Troque este currículo no painel, na tela \"Meu currículo\": cole o seu currículo atual e o painel organiza tudo nestes campos."
    ],
    jobs: [
      { id: "job1", role: "Seu Cargo", company: "Empresa", dept: "Área", dates: "Jan 2024 – Atual", bullets: [
        "O que você fez e qual foi o resultado.",
        "Outra responsabilidade ou conquista relevante."] }
    ],
    skills: [
      { label: "Principais habilidades", items: ["Habilidade 1", "Habilidade 2", "Habilidade 3"] },
      { label: "Ferramentas", items: ["Ferramenta 1", "Ferramenta 2"] }
    ],
    education: [{ title: "Seu Curso", detail: "Instituição | Início – Fim" }],
    development: ["Curso | Ano"],
    languages: ["Português: Nativo", "Inglês: Profissional"]
  }
};

export const CV_FOCOS = {
  en: ["Your Main Title", "Another Title You Apply For"],
  pt: ["Seu Cargo Principal", "Outro Cargo ao Qual Você Se Candidata"]
};

export function cvClean(s) { return String(s == null ? "" : s).replace(/\s*[—]\s*/g, ", ").replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim(); }

// Junta a versão adaptada pelo Claude com a base: cargos, empresas e datas vêm sempre da base.
export function cvMerge(lang, ai) {
  const b = CV_BASE[lang];
  const out = JSON.parse(JSON.stringify(b));
  if (!ai || typeof ai !== "object") return out;
  if (typeof ai.foco === "string" && CV_FOCOS[lang].includes(ai.foco)) out.headline = b.headline.split(" | ")[0] + " | " + ai.foco;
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
    doc.textWithLink(c.text, M + lw, y + 9.8, { url: c.url });
    const tw = doc.getTextWidth(c.text);
    doc.setDrawColor(LINK[0], LINK[1], LINK[2]); doc.setLineWidth(0.4); doc.line(M + lw, y + 11.2, M + lw + tw, y + 11.2);
    y += lh(9.8);
  });
  para(d.availability, 9.8, { color: MUTED });
  // Resumo
  heading(d.titles.summary);
  d.summary.forEach((s, i) => { para(s, 9.8); if (i < d.summary.length - 1) y += 4; });
  // Experiência
  heading(d.titles.experience);
  d.jobs.forEach((j, i) => {
    need(lh(10.5) + lh(9.3) + lh(9.8) * 2);
    para(j.role + " | " + j.company, 10.5, { bold: true });
    para((j.dept ? j.dept + " | " : "") + j.dates, 9.3, { color: MUTED });
    y += 2;
    j.bullets.forEach(b => {
      font("normal", 9.8); color(INK);
      const lines = doc.splitTextToSize(b, CW - 12);
      lines.forEach((l, k) => { need(lh(9.8)); if (k === 0) doc.text("•", M + 2, y + 9.8); doc.text(l, M + 12, y + 9.8); y += lh(9.8); });
    });
    if (i < d.jobs.length - 1) y += 8;
  });
  // Competências
  heading(d.titles.skills);
  d.skills.forEach(g => labeled(g.label, g.items.join(", "), 9.8));
  // Formação
  heading(d.titles.education);
  d.education.forEach(e => { para(e.title, 10, { bold: true }); para(e.detail, 9.8); });
  heading(d.titles.development);
  d.development.forEach(t => para(t, 9.8));
  heading(d.titles.languages);
  d.languages.forEach(t => para(t, 9.8));
  doc.setProperties({ title: d.name + " - " + d.headline, author: d.name, subject: "CV" });
  return doc;
}

// Versão para o navegador: o mesmo código, como script comum.
export const CV_CORE_JS = [
  "const CV_BASE = " + JSON.stringify(CV_BASE, null, 2) + ";",
  "const CV_FOCOS = " + JSON.stringify(CV_FOCOS, null, 2) + ";",
  cvClean.toString(), cvMerge.toString(), cvPdf.toString(),
].join("\n\n");
