// src/page.html
var page_default = '<!doctype html>\n<html lang="pt-BR">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<meta name="robots" content="noindex,nofollow">\n<title>Painel de vagas</title>\n<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap">\n<style>\n:root {\n  color-scheme: light;\n  --bg: #f5f6f8; --surface: #ffffff; --fg: #1b1d24; --muted: #5e6372; --line: #e1e3ea;\n  --accent: #3b3bb8; --accent-fg: #ffffff; --chip: #eceef3;\n  --st-gray: #e4e6ec;   --st-gray-fg: #3d4250;\n  --st-blue: #d9e6ff;   --st-blue-fg: #1d4296;\n  --st-purple: #e9ddff; --st-purple-fg: #5a2ea6;\n  --st-yellow: #fbefc4; --st-yellow-fg: #7a5a00;\n  --st-green: #d4f2dd;  --st-green-fg: #1d6b3a;\n  --st-red: #fddcdc;    --st-red-fg: #9b2424;\n  --st-orange: #ffe3cc; --st-orange-fg: #8f4300;\n  --fit-hi: #1d8a4e; --fit-mid: #c98a00; --fit-lo: #b4453a; --fit-none: #a3a8b5;\n  --font-display: "Space Grotesk", "Segoe UI", system-ui, sans-serif;\n  --font-body: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;\n}\n@media (prefers-color-scheme: dark) { :root {\n  --bg: #121318; --surface: #1b1d24; --fg: #eceef4; --muted: #9a9fae; --line: #2c2f3a;\n  --accent: #8f8fff; --accent-fg: #121318; --chip: #262934;\n  --st-gray: #2d3039; --st-gray-fg: #c8ccd6;\n  --st-blue: #1d2c4f; --st-blue-fg: #a9c4ff;\n  --st-purple: #2e2350; --st-purple-fg: #cfb8ff;\n  --st-yellow: #3a3115; --st-yellow-fg: #f1d47a;\n  --st-green: #173927; --st-green-fg: #8fe0aa;\n  --st-red: #432022; --st-red-fg: #ffadad;\n  --st-orange: #40291a; --st-orange-fg: #ffbf8a;\n  --fit-hi: #3fbf77; --fit-mid: #e0a93a; --fit-lo: #e0705f; --fit-none: #5c6170;\n  color-scheme: dark;\n} }\n* { box-sizing: border-box; }\nbody { margin: 0; background: var(--bg); color: var(--fg); font-family: var(--font-body); font-size: 14px; line-height: 1.45; }\n[hidden] { display: none !important; }\n.wrap { max-width: 1180px; margin: 0 auto; padding-block: 28px 64px; padding-left: max(16px, env(safe-area-inset-left, 0px)); padding-right: max(16px, env(safe-area-inset-right, 0px)); display: flex; flex-direction: column; gap: 22px; }\nh1 { font-family: var(--font-display); font-weight: 700; font-size: 28px; letter-spacing: -0.01em; margin: 0; text-wrap: balance; }\n.sub { color: var(--muted); margin: 4px 0 0; }\nheader { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 16px; }\n.hbtns { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }\n.sync { color: var(--muted); font-size: 12px; }\n.btn { font: inherit; font-weight: 600; border-radius: 8px; border: 1px solid var(--line); background: var(--surface); color: var(--fg); padding: 7px 12px; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; text-decoration: none; white-space: nowrap; }\n.btn:hover { border-color: var(--muted); }\n.btn.primary { background: var(--accent); color: var(--accent-fg); border-color: var(--accent); }\n.btn:focus-visible, select:focus-visible, input:focus-visible, textarea:focus-visible, .chipf:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n.btn[disabled] { opacity: .5; cursor: default; }\n.summary { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }\n.stat { background: var(--surface); border: 1px solid var(--line); border-radius: 10px; padding: 12px 14px; }\n.stat b { display: block; font-family: var(--font-display); font-size: 26px; font-variant-numeric: tabular-nums; }\n.stat span { color: var(--muted); font-size: 12px; text-transform: uppercase; letter-spacing: .06em; }\n@media (max-width: 640px) { .summary { grid-template-columns: repeat(2, minmax(0, 1fr)); } }\n.filters { display: flex; flex-direction: column; gap: 10px; }\n.chips { display: flex; flex-wrap: wrap; gap: 6px; }\n.chipf { font: inherit; font-size: 13px; border: 1px solid var(--line); background: var(--surface); color: var(--fg); border-radius: 999px; padding: 5px 11px; cursor: pointer; display: inline-flex; gap: 6px; align-items: center; }\n.chipf .n { color: var(--muted); font-variant-numeric: tabular-nums; }\n.chipf[aria-pressed="true"] { background: var(--fg); color: var(--bg); border-color: var(--fg); }\n.chipf[aria-pressed="true"] .n { color: inherit; opacity: .7; }\n.dot { width: 9px; height: 9px; border-radius: 50%; flex: none; }\n.tools { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }\n.seg { display: inline-flex; background: var(--chip); border-radius: 10px; padding: 3px; gap: 2px; align-self: flex-start; max-width: 100%; overflow-x: auto; }\n.seg button { font: inherit; font-weight: 600; font-size: 14px; border: 0; background: transparent; color: var(--muted); border-radius: 8px; padding: 7px 14px; cursor: pointer; white-space: nowrap; display: inline-flex; gap: 6px; align-items: center; }\n.seg button .n { font-weight: 500; font-variant-numeric: tabular-nums; opacity: .75; }\n.seg button[aria-pressed="true"] { background: var(--surface); color: var(--fg); box-shadow: 0 1px 2px rgba(0,0,0,.12); }\n.seg button:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n.meta span.cat { color: var(--fg); font-weight: 600; }\n.tools input, .tools select { font: inherit; background: var(--surface); color: var(--fg); border: 1px solid var(--line); border-radius: 8px; padding: 7px 10px; }\n.tools input { flex: 1 1 220px; min-width: 0; }\n.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 14px; }\n@media (max-width: 400px) { .grid { grid-template-columns: 1fr; } }\n.card { background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 16px; display: flex; flex-direction: column; gap: 12px; min-width: 0; }\n.card.closed { opacity: .72; }\n.top { display: flex; gap: 12px; align-items: flex-start; }\n.swatch { width: 52px; flex: none; border-radius: 6px; overflow: hidden; border: 1px solid var(--line); background: var(--surface); }\n.swatch .c { height: 34px; background: var(--fit-none); }\n.swatch .t { font-family: var(--font-display); font-weight: 700; font-size: 15px; text-align: center; padding: 2px 0 0; font-variant-numeric: tabular-nums; }\n.swatch .l { font-size: 9px; text-transform: uppercase; letter-spacing: .08em; color: var(--muted); text-align: center; padding-bottom: 3px; }\n.ttl { min-width: 0; flex: 1; }\n.company { font-size: 12px; color: var(--muted); font-weight: 600; text-transform: uppercase; letter-spacing: .05em; overflow-wrap: anywhere; }\n.role { font-family: var(--font-display); font-size: 17px; font-weight: 600; margin: 2px 0 0; overflow-wrap: anywhere; text-wrap: balance; }\n.new { font-size: 11px; font-weight: 600; color: var(--accent); margin-left: 6px; text-transform: uppercase; letter-spacing: .06em; }\n.meta { display: flex; flex-wrap: wrap; gap: 6px; }\n.meta span { background: var(--chip); border-radius: 6px; padding: 2px 8px; font-size: 12px; color: var(--muted); }\n.obs { color: var(--fg); margin: 0; font-size: 13px; overflow-wrap: anywhere; }\n.obs.warn { color: var(--st-red-fg); }\n.status-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; border-top: 1px solid var(--line); padding-top: 12px; margin-top: auto; }\n.stsel { font: inherit; font-weight: 600; font-size: 13px; border-radius: 999px; border: 0; padding: 6px 28px 6px 12px; cursor: pointer; appearance: none; -webkit-appearance: none; background-image: linear-gradient(45deg, transparent 50%, currentColor 50%), linear-gradient(135deg, currentColor 50%, transparent 50%); background-position: calc(100% - 15px) 55%, calc(100% - 10px) 55%; background-size: 5px 5px; background-repeat: no-repeat; }\n.date { color: var(--muted); font-size: 12px; font-variant-numeric: tabular-nums; }\n.actions { display: flex; gap: 6px; flex-wrap: wrap; margin-left: auto; }\n.actions .btn { padding: 5px 10px; font-size: 13px; }\n.empty { background: var(--surface); border: 1px dashed var(--line); border-radius: 12px; padding: 32px 20px; text-align: center; color: var(--muted); }\n.empty strong { color: var(--fg); display: block; font-family: var(--font-display); font-size: 17px; margin-bottom: 4px; }\ndialog { border: 1px solid var(--line); border-radius: 14px; background: var(--surface); color: var(--fg); padding: 0; width: min(520px, calc(100vw - 32px)); }\ndialog::backdrop { background: rgba(10, 12, 20, .45); }\ndialog form { padding: 20px; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }\ndialog h2 { grid-column: 1 / -1; margin: 0; font-family: var(--font-display); font-size: 19px; }\ndialog label { display: flex; flex-direction: column; gap: 4px; font-size: 12px; color: var(--muted); font-weight: 600; min-width: 0; }\ndialog label.full { grid-column: 1 / -1; }\ndialog input, dialog select, dialog textarea { font: inherit; font-size: 14px; font-weight: 400; color: var(--fg); background: var(--bg); border: 1px solid var(--line); border-radius: 8px; padding: 8px 10px; min-width: 0; }\ndialog .row { grid-column: 1 / -1; display: flex; justify-content: flex-end; gap: 8px; }\n@media (max-width: 480px) { dialog form { grid-template-columns: 1fr; } }\n.toast { position: fixed; left: 50%; transform: translateX(-50%); bottom: calc(20px + env(safe-area-inset-bottom, 0px)); background: var(--fg); color: var(--bg); padding: 9px 16px; border-radius: 8px; font-weight: 500; z-index: 20; }\n#cvdlg { width: min(600px, calc(100vw - 32px)); }\n.cvbox { padding: 20px; display: flex; flex-direction: column; gap: 12px; max-height: calc(100vh - 48px); overflow-y: auto; }\n.cvbox h2 { margin: 0; font-family: var(--font-display); font-size: 19px; }\n.cvbox .cvsub { color: var(--muted); margin: -6px 0 0; font-weight: 600; font-size: 13px; overflow-wrap: anywhere; }\n.cvbox label { display: flex; flex-direction: column; gap: 4px; font-size: 12px; color: var(--muted); font-weight: 600; }\n.cvbox textarea { width: 100%; resize: vertical; font: inherit; font-size: 14px; font-weight: 400; color: var(--fg); background: var(--bg); border: 1px solid var(--line); border-radius: 8px; padding: 8px 10px; }\n.cvbox .row { display: flex; flex-wrap: wrap; gap: 8px; justify-content: flex-start; }\n.cvbox .note { color: var(--muted); font-size: 13px; margin: 0; }\n.cvstatus { font-size: 13px; font-weight: 600; margin: 0; min-height: 1.2em; }\n.cvstatus.err { color: var(--st-red-fg); }\n#cvPrev { background: var(--bg); border: 1px solid var(--line); border-radius: 10px; padding: 12px 14px; font-size: 13px; }\n#cvPrev h3 { font-family: var(--font-display); font-size: 14px; margin: 10px 0 4px; }\n#cvPrev h3:first-child { margin-top: 0; }\n#cvPrev p { margin: 0 0 8px; }\n#cvPrev .cvh { font-weight: 600; margin-bottom: 2px; }\n#cvPrev ul { margin: 0; padding-left: 18px; }\n.cvfoot { display: flex; justify-content: space-between; gap: 8px; flex-wrap: wrap; align-items: center; border-top: 1px solid var(--line); padding-top: 12px; }\n@media (prefers-reduced-motion: no-preference) { .card { transition: opacity .2s; } }\n</style>\n</head>\n<body>\n<div class="wrap">\n  <header>\n    <div>\n      <h1 id="titulo">Painel de vagas</h1>\n      <p class="sub" id="sub">Suas vagas e candidaturas num lugar s\xF3.</p>\n    </div>\n    <div class="hbtns">\n      <span class="sync" id="sync"></span>\n      <button class="btn" id="perfilBtn" type="button">Meu curr\xEDculo</button>\n      <button class="btn primary" id="addBtn" type="button">+ Adicionar vaga</button>\n    </div>\n  </header>\n\n  <section class="summary" aria-label="Resumo">\n    <div class="stat"><b id="sTotal">\u2013</b><span>Vagas no total</span></div>\n    <div class="stat"><b id="sTodo">\u2013</b><span>A candidatar</span></div>\n    <div class="stat"><b id="sSent">\u2013</b><span>Candidaturas enviadas</span></div>\n    <div class="stat"><b id="sAdv">\u2013</b><span>Entrevista, teste ou oferta</span></div>\n  </section>\n\n  <section class="filters" aria-label="Filtros">\n    <div class="seg" id="cats" role="group" aria-label="Categoria"></div>\n    <div class="chips" id="chips"></div>\n    <div class="tools">\n      <input id="q" type="search" placeholder="Buscar empresa, vaga ou observa\xE7\xE3o" aria-label="Buscar">\n      <select id="sort" aria-label="Ordenar">\n        <option value="recentes">Mais recentes primeiro</option>\n        <option value="nota">Maior nota de fit</option>\n        <option value="empresa">Empresa (A\u2013Z)</option>\n      </select>\n    </div>\n  </section>\n\n  <section class="grid" id="grid" aria-live="polite"></section>\n  <div class="empty" id="empty"><strong>Carregando vagas\u2026</strong></div>\n</div>\n\n<dialog id="dlg">\n  <form id="form" method="dialog">\n    <h2>Adicionar vaga</h2>\n    <label>Empresa<input id="fEmpresa" required></label>\n    <label>Vaga<input id="fVaga" required></label>\n    <label class="full">Link da vaga<input id="fLink" type="url" placeholder="https://"></label>\n    <label>N\xEDvel<input id="fNivel" placeholder="S\xEAnior, Pleno\u2026"></label>\n    <label>Tipo<input id="fTipo" placeholder="Tempo integral, Contrato\u2026"></label>\n    <label>Categoria<select id="fCat"><option value="internacional">\u{1F30E} Internacional</option><option value="nacional">\u{1F1E7}\u{1F1F7} Nacional</option></select></label>\n    <label>Fonte<input id="fFonte" placeholder="LinkedIn, Jobgether\u2026"></label>\n    <label>Nota de fit (0\u2013100)<input id="fNota" type="number" min="0" max="100"></label>\n    <label class="full">Status<select id="fStatus"></select></label>\n    <label class="full">Observa\xE7\xF5es<textarea id="fObs" rows="3"></textarea></label>\n    <div class="row">\n      <button class="btn" type="button" id="cancelBtn">Cancelar</button>\n      <button class="btn primary" type="submit" id="saveBtn">Salvar vaga</button>\n    </div>\n  </form>\n</dialog>\n<dialog id="cvdlg" aria-labelledby="cvTitulo">\n  <div class="cvbox">\n    <h2 id="cvTitulo">Gerar CV para esta vaga</h2>\n    <p class="cvsub" id="cvEmpresa"></p>\n    <label>Descri\xE7\xE3o da vaga (opcional, cole aqui para um CV mais certeiro)<textarea id="cvDesc" rows="5" placeholder="Cole o texto da vaga: responsabilidades, requisitos, ferramentas\u2026"></textarea></label>\n    <div class="row">\n      <button class="btn primary" type="button" id="cvGerar">Adaptar CV \xE0 vaga</button>\n      <button class="btn" type="button" id="cvParar" hidden>Parar</button>\n    </div>\n    <p class="cvstatus" id="cvStatus" role="status"></p>\n    <p class="note" id="cvModo"></p>\n    <div id="cvPrev" hidden></div>\n    <div class="row">\n      <button class="btn" type="button" id="cvPt">Baixar PDF \xB7 Portugu\xEAs</button>\n      <button class="btn" type="button" id="cvEn">Baixar PDF \xB7 Ingl\xEAs (ATS)</button>\n    </div>\n    <div class="cvfoot">\n      <p class="note">Usa s\xF3 fatos dos seus curr\xEDculos: destaca e reordena, n\xE3o inventa. E-mail, portf\xF3lio e LinkedIn saem clic\xE1veis no PDF.</p>\n      <button class="btn" type="button" id="cvFechar">Fechar</button>\n    </div>\n  </div>\n</dialog>\n\n<dialog id="pfdlg" aria-labelledby="pfTitulo">\n  <div class="cvbox">\n    <h2 id="pfTitulo">Meu curr\xEDculo</h2>\n    <p class="note" id="pfInfo">Cole o texto do seu curr\xEDculo. A IA organiza tudo em portugu\xEAs e em ingl\xEAs, sem inventar nada. Isso \xE9 feito uma vez e usado em todos os CVs adaptados.</p>\n    <div id="pfAtual" hidden></div>\n    <label>Curr\xEDculo em portugu\xEAs<textarea id="pfPt" rows="8" placeholder="Cole aqui o texto completo do seu curr\xEDculo: nome, contatos, resumo, experi\xEAncias, forma\xE7\xE3o, idiomas\u2026"></textarea></label>\n    <label>Curr\xEDculo em ingl\xEAs (opcional; se faltar, a IA traduz)<textarea id="pfEn" rows="5"></textarea></label>\n    <div class="row">\n      <button class="btn primary" type="button" id="pfImportar">Organizar com IA</button>\n    </div>\n    <p class="cvstatus" id="pfStatus" role="status"></p>\n    <div class="cvfoot">\n      <p class="note">Confira a pr\xE9via e baixe o PDF original abaixo para revisar. Se algo sair errado, cole de novo e organize outra vez.</p>\n      <div class="row"><button class="btn" type="button" id="pfBaixar" hidden>Baixar CV original (PT)</button><button class="btn" type="button" id="pfFechar">Fechar</button></div>\n    </div>\n  </div>\n</dialog>\n\n<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"><\/script>\n<script src="/cv-core.js"><\/script>\n<script>\nconst STATUSES = [\n  { label: "A candidatar", c: "gray" },\n  { label: "Precisa de v\xEDdeo", c: "orange" },\n  { label: "Candidatura enviada", c: "blue" },\n  { label: "Entrevista", c: "purple" },\n  { label: "Teste", c: "yellow" },\n  { label: "Oferta", c: "green" },\n  { label: "Recusada", c: "red" },\n  { label: "Vaga fechada", c: "gray" },\n  { label: "Desisti", c: "gray" },\n];\nconst CLOSED = new Set(["Recusada", "Vaga fechada", "Desisti"]);\nconst ADV = ["Entrevista", "Teste", "Oferta"];\nconst CATS = [\n  { key: "todas", label: "Todas" },\n  { key: "internacional", label: "\u{1F30E} Internacionais" },\n  { key: "nacional", label: "\u{1F1E7}\u{1F1F7} Nacionais" },\n];\nconst $ = id => document.getElementById(id);\nfunction el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }\nfunction load(k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } }\nfunction save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }\n\nlet vagas = [], loaded = false, lastSync = null;\nlet cat = load("pv-cat", "todas"), filtro = load("pv-filtro", "ativas");\n\nconst colorOf = s => (STATUSES.find(x => x.label === s) || { c: "gray" }).c;\nconst catOf = v => v.categoria || (String(v.origem || "").includes("nacional") ? "nacional" : "internacional");\nconst base = () => cat === "todas" ? vagas : vagas.filter(v => catOf(v) === cat);\nconst matchesFiltro = v => filtro === "todas" ? true : filtro === "ativas" ? !CLOSED.has(v.status) : v.status === filtro;\nconst safeUrl = u => { try { const x = new URL(u); return /^https?:$/.test(x.protocol) ? x.href : null; } catch (e) { return null; } };\nconst hoje = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };\nconst fmtData = s => { const m = /^(\\d{4})-(\\d{2})-(\\d{2})/.exec(s || ""); return m ? m[3] + "/" + m[2] : s; };\nfunction fitColor(n) { if (n == null) return "var(--fit-none)"; if (n >= 75) return "var(--fit-hi)"; if (n >= 60) return "var(--fit-mid)"; return "var(--fit-lo)"; }\n\nlet toastT;\nfunction toast(msg) {\n  let t = document.querySelector(".toast");\n  if (!t) { t = el("div", "toast"); t.setAttribute("role", "status"); document.body.append(t); }\n  t.textContent = msg; t.hidden = false;\n  clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 2600);\n}\n\nasync function api(path, opts = {}) {\n  const r = await fetch(path, { ...opts, headers: { "content-type": "application/json", ...(opts.headers || {}) }, credentials: "same-origin" });\n  if (!r.ok) throw new Error(String(r.status));\n  return r.json();\n}\n\nasync function refresh() {\n  try {\n    const data = await api("/api/vagas");\n    vagas = data.vagas; loaded = true; lastSync = new Date();\n    render();\n  } catch (e) {\n    if (!loaded) { $("empty").hidden = false; $("empty").replaceChildren(el("strong", null, "N\xE3o deu para carregar as vagas"), document.createTextNode("Recarregue a p\xE1gina. Se continuar, a sess\xE3o de login pode ter expirado.")); }\n    $("sync").textContent = "sem conex\xE3o";\n  }\n}\n\nfunction renderCats() {\n  const box = $("cats"); box.replaceChildren();\n  CATS.forEach(c => {\n    const b = el("button"); b.type = "button";\n    b.setAttribute("aria-pressed", String(cat === c.key));\n    const n = c.key === "todas" ? vagas.length : vagas.filter(v => catOf(v) === c.key).length;\n    b.append(el("span", null, c.label), el("span", "n", loaded ? String(n) : ""));\n    b.onclick = () => { cat = c.key; save("pv-cat", c.key); render(); };\n    box.append(b);\n  });\n}\n\nfunction renderChips() {\n  const box = $("chips"); box.replaceChildren();\n  const count = f => base().filter(v => f === "todas" ? true : f === "ativas" ? !CLOSED.has(v.status) : v.status === f).length;\n  const mk = (key, label, c) => {\n    const b = el("button", "chipf"); b.type = "button";\n    b.setAttribute("aria-pressed", String(filtro === key));\n    if (c) { const d = el("span", "dot"); d.style.background = "var(--st-" + c + "-fg)"; b.append(d); }\n    b.append(el("span", null, label), el("span", "n", String(count(key))));\n    b.onclick = () => { filtro = key; save("pv-filtro", key); render(); };\n    box.append(b);\n  };\n  mk("ativas", "Em andamento"); mk("todas", "Todas");\n  STATUSES.forEach(s => mk(s.label, s.label, s.c));\n}\n\nfunction renderSummary() {\n  const n = s => base().filter(v => s.includes(v.status)).length;\n  $("sTotal").textContent = loaded ? base().length : "\u2013";\n  $("sTodo").textContent = loaded ? n(["A candidatar"]) : "\u2013";\n  $("sSent").textContent = loaded ? n(["Candidatura enviada"]) : "\u2013";\n  $("sAdv").textContent = loaded ? n(ADV) : "\u2013";\n  if (lastSync) $("sync").textContent = "atualizado \xE0s " + lastSync.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });\n}\n\nfunction card(v) {\n  const c = el("article", "card" + (CLOSED.has(v.status) ? " closed" : ""));\n  const top = el("div", "top");\n  const sw = el("div", "swatch"); sw.title = "Nota de fit com o seu perfil";\n  const nota = typeof v.nota === "number" ? v.nota : null;\n  const cc = el("div", "c"); cc.style.background = fitColor(nota);\n  sw.append(cc, el("div", "t", nota == null ? "\u2014" : String(nota)), el("div", "l", "fit"));\n  const ttl = el("div", "ttl");\n  const comp = el("div", "company", v.empresa || "Empresa n\xE3o informada");\n  const recente = v.adicionadaEm && (Date.now() - Date.parse(v.adicionadaEm) < 36 * 3600 * 1000);\n  if (recente) comp.append(el("span", "new", "nova"));\n  ttl.append(comp, el("h3", "role", v.vaga || "Vaga"));\n  top.append(sw, ttl); c.append(top);\n\n  const meta = el("div", "meta");\n  meta.append(el("span", "cat", catOf(v) === "nacional" ? "\u{1F1E7}\u{1F1F7} Nacional" : "\u{1F30E} Internacional"));\n  [v.nivel, v.tipo, v.fonte].filter(Boolean).forEach(t => meta.append(el("span", null, t)));\n  c.append(meta);\n  if (v.obs) c.append(el("p", "obs" + (/^ATEN\xC7\xC3O/i.test(v.obs) ? " warn" : ""), v.obs));\n\n  const row = el("div", "status-row");\n  const sel = el("select", "stsel"); sel.setAttribute("aria-label", "Status da vaga");\n  STATUSES.forEach(s => { const o = el("option", null, s.label); o.value = s.label; if (s.label === v.status) o.selected = true; sel.append(o); });\n  if (v.status && !STATUSES.some(s => s.label === v.status)) { const o = el("option", null, v.status); o.value = v.status; o.selected = true; sel.append(o); }\n  const col = colorOf(v.status);\n  sel.style.background = "var(--st-" + col + ")"; sel.style.color = "var(--st-" + col + "-fg)";\n  sel.onchange = () => setStatus(v, sel.value);\n  row.append(sel);\n  if (v.dataCandidatura) row.append(el("span", "date", "Enviada em " + fmtData(v.dataCandidatura)));\n\n  const act = el("div", "actions");\n  if (!CLOSED.has(v.status) && v.status !== "Candidatura enviada" && !ADV.includes(v.status)) {\n    const b = el("button", "btn", "Aplicada"); b.type = "button"; b.title = "Marcar como Candidatura enviada";\n    b.onclick = () => setStatus(v, "Candidatura enviada"); act.append(b);\n  }\n  if (v.status !== "Vaga fechada") {\n    const b = el("button", "btn", "Fechada"); b.type = "button"; b.title = "Marcar como Vaga fechada";\n    b.onclick = () => setStatus(v, "Vaga fechada"); act.append(b);\n  }\n  const cvb = el("button", "btn", v.cv ? "CV \u2713" : "Gerar CV"); cvb.type = "button"; cvb.title = "Gerar curr\xEDculo para esta vaga, em portugu\xEAs e em ingl\xEAs (ATS)";\n  cvb.onclick = () => openCv(v); act.append(cvb);\n  const url = safeUrl(v.link);\n  if (url) { const a = el("a", "btn primary", "Abrir vaga \u2197"); a.href = url; a.target = "_blank"; a.rel = "noopener"; act.append(a); }\n  row.append(act); c.append(row);\n  return c;\n}\n\nfunction render() {\n  renderCats(); renderSummary(); renderChips();\n  const q = $("q").value.trim().toLowerCase();\n  const sort = $("sort").value;\n  let list = base().filter(matchesFiltro).filter(v => !q || [v.empresa, v.vaga, v.obs, v.fonte, v.nivel].some(t => (t || "").toLowerCase().includes(q)));\n  list.sort((a, b) => {\n    if (sort === "nota") return (b.nota ?? -1) - (a.nota ?? -1);\n    if (sort === "empresa") return (a.empresa || "").localeCompare(b.empresa || "", "pt-BR");\n    return (b.ordem || 0) - (a.ordem || 0);\n  });\n  $("grid").replaceChildren(...list.map(card));\n  const e = $("empty");\n  if (!loaded) { e.hidden = false; return; }\n  if (!list.length) {\n    e.hidden = false;\n    e.replaceChildren(el("strong", null, vagas.length ? "Nenhuma vaga neste filtro" : "Nenhuma vaga ainda"),\n      document.createTextNode(vagas.length ? "Troque o filtro ou limpe a busca para ver as outras vagas." : "A busca autom\xE1tica das 10h e 14h coloca as vagas novas aqui."));\n  } else e.hidden = true;\n}\n\nasync function setStatus(v, status) {\n  if (status === v.status) return;\n  const patch = { status };\n  if (status === "Candidatura enviada" && !v.dataCandidatura) patch.dataCandidatura = hoje();\n  const antes = { ...v };\n  Object.assign(v, patch); render();\n  try { await api("/api/vagas/" + encodeURIComponent(v.id), { method: "PATCH", body: JSON.stringify(patch) }); toast((v.empresa || "Vaga") + ": " + status); }\n  catch (e) { Object.assign(v, antes); render(); toast("N\xE3o deu para salvar. Tente de novo."); }\n}\n\n$("q").addEventListener("input", render);\n$("sort").addEventListener("change", render);\nSTATUSES.forEach(s => { const o = el("option", null, s.label); o.value = s.label; $("fStatus").append(o); });\n$("addBtn").onclick = () => { $("form").reset(); if (cat !== "todas") $("fCat").value = cat; $("dlg").showModal(); };\n$("cancelBtn").onclick = () => $("dlg").close();\n$("form").addEventListener("submit", async ev => {\n  ev.preventDefault();\n  const notaRaw = $("fNota").value;\n  const data = {\n    empresa: $("fEmpresa").value.trim(), vaga: $("fVaga").value.trim(), link: $("fLink").value.trim() || null,\n    nivel: $("fNivel").value.trim() || null, tipo: $("fTipo").value.trim() || null, fonte: $("fFonte").value.trim() || null,\n    nota: notaRaw === "" ? null : Math.max(0, Math.min(100, Math.round(Number(notaRaw)))),\n    status: $("fStatus").value, obs: $("fObs").value.trim() || null,\n    dataCandidatura: $("fStatus").value === "Candidatura enviada" ? hoje() : null,\n    categoria: $("fCat").value,\n  };\n  $("saveBtn").disabled = true;\n  try { await api("/api/vagas", { method: "POST", body: JSON.stringify(data) }); $("dlg").close(); toast("Vaga adicionada"); refresh(); }\n  catch (e) { toast("N\xE3o deu para salvar a vaga."); }\n  finally { $("saveBtn").disabled = false; }\n});\n\n\nrender();\nrefresh();\nsetInterval(() => { if (document.visibilityState === "visible") refresh(); }, 60000);\ndocument.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") refresh(); });\n<\/script>\n<script src="/app-cv.js"><\/script>\n</body>\n</html>\n';

// src/cv.js
var TITULOS = {
  en: { summary: "PROFESSIONAL SUMMARY", experience: "PROFESSIONAL EXPERIENCE", skills: "SKILLS", education: "EDUCATION", development: "PROFESSIONAL DEVELOPMENT", languages: "LANGUAGES" },
  pt: { summary: "RESUMO PROFISSIONAL", experience: "EXPERI\xCANCIA PROFISSIONAL", skills: "COMPET\xCANCIAS", education: "FORMA\xC7\xC3O", development: "DESENVOLVIMENTO PROFISSIONAL", languages: "IDIOMAS" }
};
function cvClean(s) {
  return String(s == null ? "" : s).replace(/\s*[—]\s*/g, ", ").replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();
}
function cvMerge2(perfil, lang, ai) {
  const b = perfil.base[lang];
  const focos = perfil.focos && perfil.focos[lang] || [];
  const out = JSON.parse(JSON.stringify(b));
  if (!ai || typeof ai !== "object") return out;
  if (typeof ai.foco === "string" && focos.includes(ai.foco)) out.headline = b.headline.split(" | ")[0] + " | " + ai.foco;
  if (Array.isArray(ai.summary)) {
    const s = ai.summary.filter((x) => typeof x === "string").map(cvClean).filter((x) => x && x.length <= 700);
    if (s.length >= 1 && s.length <= 2) out.summary = s;
  }
  if (Array.isArray(ai.experience)) {
    out.jobs.forEach((j) => {
      const e = ai.experience.find((x) => x && x.id === j.id);
      if (!e || !Array.isArray(e.bullets)) return;
      const bl = e.bullets.filter((x) => typeof x === "string").map(cvClean).filter((x) => x && x.length <= 340);
      if (bl.length >= 1 && bl.length <= 5) j.bullets = bl;
    });
  }
  if (Array.isArray(ai.skills)) {
    out.skills = b.skills.map((g) => {
      const a = ai.skills.find((x) => x && x.label === g.label);
      if (!a || !Array.isArray(a.items)) return g;
      const ok = a.items.filter((i) => g.items.includes(i));
      const rest = g.items.filter((i) => !ok.includes(i));
      return { label: g.label, items: [...new Set(ok)].concat(rest) };
    });
  }
  return out;
}
function cvPdf2(jsPDF, d) {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight();
  const M = 50, CW = W - 2 * M;
  const INK = [27, 29, 36], MUTED = [94, 99, 114], ACC = [59, 59, 184], LINK = [29, 66, 150];
  let y = M;
  const color = (c) => doc.setTextColor(c[0], c[1], c[2]);
  const font = (st, sz) => {
    doc.setFont("helvetica", st);
    doc.setFontSize(sz);
  };
  const lh = (sz) => sz * 1.38;
  const need = (h) => {
    if (y + h > H - M) {
      doc.addPage();
      y = M;
    }
  };
  function para(text, sz, opts = {}) {
    font(opts.bold ? "bold" : "normal", sz);
    color(opts.color || INK);
    const x = M + (opts.indent || 0), w = CW - (opts.indent || 0);
    const lines = doc.splitTextToSize(text, w);
    lines.forEach((l) => {
      need(lh(sz));
      doc.text(l, x, y + sz);
      y += lh(sz);
    });
  }
  function labeled(label, text, sz) {
    font("bold", sz);
    color(INK);
    const lw = doc.getTextWidth(label + ": ");
    font("normal", sz);
    const first = doc.splitTextToSize(text, CW - lw);
    const firstLine = first[0];
    const remainder = text.slice(firstLine.length).trim();
    need(lh(sz));
    font("bold", sz);
    doc.text(label + ":", M, y + sz);
    font("normal", sz);
    doc.text(firstLine, M + lw, y + sz);
    y += lh(sz);
    if (remainder) para(remainder, sz);
  }
  function heading(t) {
    need(40);
    y += 12;
    font("bold", 10.5);
    color(ACC);
    doc.text(t, M, y + 10.5);
    y += 15;
    doc.setDrawColor(ACC[0], ACC[1], ACC[2]);
    doc.setLineWidth(0.7);
    doc.line(M, y, M + CW, y);
    y += 7;
  }
  font("bold", 20);
  color(INK);
  doc.text(d.name, M, y + 20);
  y += 27;
  para(d.headline, 11.5, { color: MUTED });
  y += 3;
  d.contacts.forEach((c) => {
    need(lh(9.8));
    font("bold", 9.8);
    color(INK);
    doc.text(c.label + ":", M, y + 9.8);
    const lw = doc.getTextWidth(c.label + ": ");
    font("normal", 9.8);
    color(LINK);
    if (c.url) {
      doc.textWithLink(c.text, M + lw, y + 9.8, { url: c.url });
      const tw = doc.getTextWidth(c.text);
      doc.setDrawColor(LINK[0], LINK[1], LINK[2]);
      doc.setLineWidth(0.4);
      doc.line(M + lw, y + 11.2, M + lw + tw, y + 11.2);
    } else {
      color(INK);
      doc.text(c.text, M + lw, y + 9.8);
    }
    y += lh(9.8);
  });
  if (d.availability) para(d.availability, 9.8, { color: MUTED });
  heading(d.titles.summary);
  d.summary.forEach((s, i) => {
    para(s, 9.8);
    if (i < d.summary.length - 1) y += 4;
  });
  heading(d.titles.experience);
  d.jobs.forEach((j, i) => {
    need(lh(10.5) + lh(9.3) + lh(9.8) * 2);
    para([j.role, j.company].filter(Boolean).join(" | "), 10.5, { bold: true });
    para([j.dept, j.dates].filter(Boolean).join(" | "), 9.3, { color: MUTED });
    y += 2;
    j.bullets.forEach((b) => {
      font("normal", 9.8);
      color(INK);
      const lines = doc.splitTextToSize(b, CW - 12);
      lines.forEach((l, k) => {
        need(lh(9.8));
        if (k === 0) doc.text("\u2022", M + 2, y + 9.8);
        doc.text(l, M + 12, y + 9.8);
        y += lh(9.8);
      });
    });
    if (i < d.jobs.length - 1) y += 8;
  });
  if (d.skills.length) heading(d.titles.skills);
  d.skills.forEach((g) => labeled(g.label, g.items.join(", "), 9.8));
  if (d.education.length) heading(d.titles.education);
  d.education.forEach((e) => {
    para(e.title, 10, { bold: true });
    para(e.detail, 9.8);
  });
  if (d.development.length) heading(d.titles.development);
  d.development.forEach((t) => para(t, 9.8));
  if (d.languages.length) heading(d.titles.languages);
  d.languages.forEach((t) => para(t, 9.8));
  doc.setProperties({ title: d.name + " - " + d.headline, author: d.name, subject: "CV" });
  return doc;
}
var str = (v, max = 400) => typeof v === "string" ? cvClean(v).slice(0, max) : "";
var strList = (v, maxItems, maxLen) => Array.isArray(v) ? v.map((x) => str(x, maxLen)).filter(Boolean).slice(0, maxItems) : [];
var urlOk = (u) => {
  try {
    const x = new URL(u);
    return ["https:", "http:", "mailto:"].includes(x.protocol) ? x.href : null;
  } catch {
    return null;
  }
};
function normalizarIdioma(d, lang, nome) {
  if (!d || typeof d !== "object") throw new Error("idioma ausente: " + lang);
  const jobs = (Array.isArray(d.jobs) ? d.jobs : []).slice(0, 12).map((j, i) => ({
    id: str(j && j.id, 40).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "exp" + (i + 1),
    role: str(j && j.role, 120),
    company: str(j && j.company, 120),
    dept: str(j && j.dept, 120),
    dates: str(j && j.dates, 60),
    bullets: strList(j && j.bullets, 6, 340)
  })).filter((j) => j.role || j.company);
  const contacts = (Array.isArray(d.contacts) ? d.contacts : []).slice(0, 5).map((c) => {
    const text = str(c && c.text, 200);
    let url = urlOk(c && c.url);
    if (!url && /@/.test(text) && !/\s/.test(text)) url = "mailto:" + text;
    return { label: str(c && c.label, 40), text, url: url || "" };
  }).filter((c) => c.label && c.text);
  return {
    lang,
    name: nome,
    headline: str(d.headline, 140),
    contacts,
    availability: str(d.availability, 140),
    titles: TITULOS[lang],
    summary: strList(d.summary, 2, 700),
    jobs,
    skills: (Array.isArray(d.skills) ? d.skills : []).slice(0, 8).map((g) => ({ label: str(g && g.label, 60), items: strList(g && g.items, 16, 60) })).filter((g) => g.label && g.items.length),
    education: (Array.isArray(d.education) ? d.education : []).slice(0, 6).map((e) => ({ title: str(e && e.title, 160), detail: str(e && e.detail, 240) })).filter((e) => e.title),
    development: strList(d.development, 10, 200),
    languages: strList(d.languages, 8, 80)
  };
}
function normalizarPerfil(raw) {
  if (!raw || typeof raw !== "object" || !raw.en || !raw.pt) throw new Error("formato inv\xE1lido");
  const nome = str(raw.name, 100) || str(raw.en.name, 100) || "Seu nome";
  const perfil = {
    name: nome,
    base: { en: normalizarIdioma(raw.en, "en", nome), pt: normalizarIdioma(raw.pt, "pt", nome) },
    focos: { en: strList(raw.focos && raw.focos.en, 8, 60), pt: strList(raw.focos && raw.focos.pt, 8, 60) }
  };
  if (!perfil.base.en.jobs.length || !perfil.base.pt.jobs.length) throw new Error("nenhuma experi\xEAncia encontrada");
  perfil.base.pt.jobs.forEach((j, i) => {
    if (perfil.base.en.jobs[i]) j.id = perfil.base.en.jobs[i].id;
  });
  return perfil;
}
function perfilPrompt(textoPt, textoEn) {
  return [
    "Converta o curr\xEDculo abaixo em JSON estruturado, em ingl\xEAs (en) e em portugu\xEAs (pt).",
    "REGRAS:",
    "1. Use somente informa\xE7\xF5es que est\xE3o no texto. N\xE3o invente empresas, datas, n\xFAmeros, ferramentas nem resultados.",
    "2. Se o curr\xEDculo s\xF3 estiver em uma l\xEDngua, traduza fielmente para a outra. Se vierem as duas vers\xF5es, use cada uma no seu idioma.",
    '3. jobs: uma entrada por experi\xEAncia, da mais recente para a mais antiga. id curto em min\xFAsculas (ex.: "acme"), igual nas duas l\xEDnguas e na mesma ordem. dept \xE9 a \xE1rea ou o tipo de empresa (pode ficar vazio). dates no formato do texto. bullets: 2 a 5 frases por experi\xEAncia.',
    "4. summary: 1 ou 2 par\xE1grafos curtos (at\xE9 550 caracteres cada), s\xF3 com fatos do curr\xEDculo.",
    "5. skills: 3 a 6 grupos com label curto e itens curtos.",
    "6. contacts: e-mail, portf\xF3lio, LinkedIn e outros links que estiverem no texto, com label, text e url (mailto: para e-mail).",
    '7. focos: 4 a 6 t\xEDtulos de cargo que combinam com este perfil, para usar como foco do t\xEDtulo do CV, em cada l\xEDngua (ex.: "Brand Designer").',
    "8. Nunca use travess\xE3o (\u2014).",
    "",
    "CURR\xCDCULO (portugu\xEAs):",
    textoPt || "(n\xE3o enviado)",
    "",
    "CURR\xCDCULO (ingl\xEAs):",
    textoEn || "(n\xE3o enviado)",
    "",
    'Responda s\xF3 com JSON neste formato, sem texto antes ou depois: {"name":"","focos":{"en":[""],"pt":[""]},"en":{"headline":"","contacts":[{"label":"","text":"","url":""}],"availability":"","summary":[""],"jobs":[{"id":"","role":"","company":"","dept":"","dates":"","bullets":[""]}],"skills":[{"label":"","items":[""]}],"education":[{"title":"","detail":""}],"development":[""],"languages":[""]},"pt":{ mesmo formato do en }}'
  ].join("\n");
}
function cvPrompt(perfil, v, desc) {
  const strip = (l) => {
    const b = perfil.base[l];
    return { headline: b.headline, summary: b.summary, experience: b.jobs.map((j) => ({ id: j.id, role: j.role, company: j.company, bullets: j.bullets })), skills: b.skills };
  };
  return [
    "Voc\xEA adapta um curr\xEDculo a uma vaga espec\xEDfica, em ingl\xEAs (formato ATS) e em portugu\xEAs.",
    "REGRAS OBRIGAT\xD3RIAS:",
    "1. Use somente fatos que j\xE1 est\xE3o no curr\xEDculo abaixo. N\xE3o invente ferramentas, clientes, n\xFAmeros, resultados, cargos, anos ou responsabilidades. N\xE3o arredonde nem exagere.",
    "2. Voc\xEA pode: reordenar bullets dentro de cada experi\xEAncia, reescrever um bullet para destacar o que a vaga pede (sem acrescentar fatos), juntar ou dividir bullets da MESMA experi\xEAncia, e usar os termos da vaga quando forem sin\xF4nimos exatos do que j\xE1 est\xE1 escrito.",
    "3. Cada experi\xEAncia fica com 2 a 4 bullets baseados apenas nos bullets originais dela. Mantenha todos os ids.",
    "4. Resumo: 2 par\xE1grafos, cada um com no m\xE1ximo 550 caracteres, s\xF3 com fatos do resumo e das experi\xEAncias.",
    "5. Skills: para cada grupo (mesmo label), devolva os MESMOS itens, s\xF3 reordenados pela relev\xE2ncia para a vaga.",
    "6. foco: escolha da lista de focos permitidos o que combina melhor com a vaga.",
    "7. Nunca use travess\xE3o (\u2014). Use v\xEDrgula, dois-pontos ou ponto.",
    "8. keywords: at\xE9 12 termos da vaga que o curr\xEDculo realmente cobre. mudancas: 3 a 6 frases curtas em portugu\xEAs dizendo o que foi destacado ou reordenado.",
    "",
    "VAGA:",
    JSON.stringify({ empresa: v.empresa, vaga: v.vaga, nivel: v.nivel, tipo: v.tipo, observacoes: v.obs, descricao: desc || "(sem descri\xE7\xE3o; use o t\xEDtulo e o n\xEDvel da vaga)" }),
    "",
    "FOCOS PERMITIDOS: " + JSON.stringify(perfil.focos),
    "CURR\xCDCULO EM INGL\xCAS: " + JSON.stringify(strip("en")),
    "CURR\xCDCULO EM PORTUGU\xCAS: " + JSON.stringify(strip("pt")),
    "",
    'Responda s\xF3 com JSON neste formato, sem texto antes ou depois: {"en":{"foco":"","summary":["",""],"experience":[{"id":"","bullets":[""]}],"skills":[{"label":"","items":[""]}]},"pt":{"foco":"","summary":["",""],"experience":[{"id":"","bullets":[""]}],"skills":[{"label":"","items":[""]}]},"keywords":[""],"mudancas":[""]}'
  ].join("\n");
}
function lerCvIa(out, desc) {
  if (!out || typeof out !== "object" || !out.en || !out.pt) throw { code: "invalid_json" };
  const pick = (o) => ({ foco: o.foco, summary: o.summary, experience: o.experience, skills: o.skills });
  return {
    geradoEm: new Date(Date.now() - 3 * 3600 * 1e3).toISOString().slice(0, 10),
    descricao: desc || null,
    en: pick(out.en),
    pt: pick(out.pt),
    keywords: Array.isArray(out.keywords) ? out.keywords.filter((x) => typeof x === "string").map(cvClean).slice(0, 16) : [],
    mudancas: Array.isArray(out.mudancas) ? out.mudancas.filter((x) => typeof x === "string").map(cvClean).slice(0, 8) : []
  };
}
var CV_CLIENT_JS = [["cvClean", cvClean], ["cvMerge", cvMerge2], ["cvPdf", cvPdf2]].map(([pub, f]) => `var ${f.name} = ${f.toString()};
var ${pub} = ${f.name};`).join("\n\n");

// src/client-cv.js
function clientCv() {
  let perfil = null, cvVaga = null, cvAtual = null, cvCtrl = null;
  function slugify(s) {
    return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40);
  }
  const ERROS_IA = {
    login_required: "A IA s\xF3 funciona com o login do Cloudflare Access ativado (ou com a vari\xE1vel IA_SEM_LOGIN = 1). Veja o guia de instala\xE7\xE3o.",
    no_key: "A chave da API do Claude ainda n\xE3o foi configurada. Crie o segredo ANTHROPIC_API_KEY no Worker.",
    rate_limited: "Limite de uso da API atingido por agora. Tente de novo daqui a pouco.",
    api_auth: "A chave da API do Claude foi recusada. Confira o segredo ANTHROPIC_API_KEY no Worker.",
    sem_perfil: "Primeiro cadastre o seu curr\xEDculo em \u201CMeu curr\xEDculo\u201D.",
    perfil_invalido: "N\xE3o deu para organizar esse curr\xEDculo. Confira se o texto tem as experi\xEAncias e tente de novo."
  };
  const erroIa2 = (c) => ERROS_IA[c] || "N\xE3o deu para concluir agora. Tente de novo.";
  async function postIa(path, body, signal) {
    const r = await fetch(path, { method: "POST", credentials: "same-origin", signal, headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw { code: data.error || String(r.status) };
    return data;
  }
  function aplicarPerfil() {
    const nome = perfil ? perfil.name : "";
    $("titulo").textContent = nome ? "Vagas \xB7 " + nome.split(" ")[0] : "Painel de vagas";
    document.title = nome ? "Vagas \xB7 " + nome : "Painel de vagas";
    $("perfilBtn").textContent = perfil ? "Meu curr\xEDculo" : "Cadastrar curr\xEDculo";
    $("perfilBtn").className = perfil ? "btn" : "btn primary";
  }
  async function carregarPerfil() {
    try {
      const d = await api("/api/perfil");
      perfil = d.perfil;
    } catch (e) {
      perfil = null;
    }
    aplicarPerfil();
  }
  function baixarPdf(d, filename) {
    if (!window.jspdf || !window.jspdf.jsPDF) throw new Error("jspdf");
    const blob = cvPdf(window.jspdf.jsPDF, d).output("blob");
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5e3);
  }
  function pfUi() {
    const box = $("pfAtual");
    box.replaceChildren();
    box.hidden = !perfil;
    $("pfBaixar").hidden = !perfil;
    if (!perfil) return;
    const b = perfil.base.pt;
    box.id = "pfAtual";
    box.append(el("p", "cvh", b.name + " \xB7 " + b.headline));
    box.append(el("p", "note", b.jobs.length + " experi\xEAncias \xB7 " + b.skills.length + " grupos de compet\xEAncias \xB7 focos: " + (perfil.focos.pt || []).join(", ")));
  }
  $("perfilBtn").onclick = () => {
    $("pfStatus").textContent = "";
    $("pfStatus").className = "cvstatus";
    pfUi();
    $("pfdlg").showModal();
  };
  $("pfFechar").onclick = () => $("pfdlg").close();
  $("pfBaixar").onclick = () => {
    try {
      baixarPdf(cvMerge(perfil, "pt", null), (slugify(perfil.name) || "cv") + "-CV-PT.pdf");
    } catch (e) {
      $("pfStatus").className = "cvstatus err";
      $("pfStatus").textContent = "O gerador de PDF n\xE3o carregou. Recarregue a p\xE1gina.";
    }
  };
  $("pfImportar").onclick = async () => {
    const pt = $("pfPt").value.trim(), en = $("pfEn").value.trim();
    const st = $("pfStatus");
    if (pt.length < 200 && en.length < 200) {
      st.className = "cvstatus err";
      st.textContent = "Cole o curr\xEDculo completo (pelo menos algumas linhas com as experi\xEAncias).";
      return;
    }
    $("pfImportar").disabled = true;
    st.className = "cvstatus";
    st.textContent = "Organizando o seu curr\xEDculo\u2026 leva cerca de 1 minuto.";
    try {
      const d = await postIa("/api/perfil", { pt: pt.slice(0, 2e4), en: en.slice(0, 2e4) });
      perfil = d.perfil;
      aplicarPerfil();
      pfUi();
      st.textContent = "Pronto. Confira a pr\xE9via e baixe o PDF original para revisar.";
    } catch (e) {
      st.className = "cvstatus err";
      st.textContent = erroIa2(e && e.code);
    } finally {
      $("pfImportar").disabled = false;
    }
  };
  function cvUpdateUi() {
    const pronto = !!cvAtual;
    $("cvModo").textContent = !perfil ? ERROS_IA.sem_perfil : pronto ? "Vers\xE3o adaptada a esta vaga, gerada em " + fmtData(cvAtual.geradoEm) + "." : "Ainda sem adapta\xE7\xE3o: os bot\xF5es abaixo baixam o seu CV original.";
    const box = $("cvPrev");
    box.replaceChildren();
    box.hidden = !pronto || !perfil;
    if (!pronto || !perfil) return;
    const en = cvMerge(perfil, "en", cvAtual.en), pt = cvMerge(perfil, "pt", cvAtual.pt);
    box.append(el("h3", null, "Pr\xE9via"));
    box.append(el("p", "cvh", pt.headline), el("p", null, pt.summary[0] || ""));
    box.append(el("p", "cvh", en.headline), el("p", null, en.summary[0] || ""));
    if (Array.isArray(cvAtual.mudancas) && cvAtual.mudancas.length) {
      box.append(el("h3", null, "O que mudou"));
      const ul = el("ul");
      cvAtual.mudancas.slice(0, 8).forEach((m) => ul.append(el("li", null, String(m))));
      box.append(ul);
    }
    if (Array.isArray(cvAtual.keywords) && cvAtual.keywords.length) {
      box.append(el("h3", null, "Palavras-chave da vaga que o CV cobre"));
      const kw = el("div", "meta");
      cvAtual.keywords.slice(0, 16).forEach((k) => kw.append(el("span", null, String(k))));
      box.append(kw);
    }
  }
  function openCv(v) {
    cvVaga = v;
    cvAtual = v.cv && v.cv.en && v.cv.pt ? v.cv : null;
    $("cvEmpresa").textContent = (v.empresa || "Empresa") + " \xB7 " + (v.vaga || "Vaga");
    $("cvDesc").value = v.cv && v.cv.descricao || "";
    $("cvStatus").textContent = "";
    $("cvStatus").className = "cvstatus";
    $("cvGerar").textContent = cvAtual ? "Gerar de novo" : "Adaptar CV \xE0 vaga";
    $("cvParar").hidden = true;
    $("cvGerar").disabled = !perfil;
    $("cvPt").disabled = $("cvEn").disabled = !perfil;
    cvUpdateUi();
    $("cvdlg").showModal();
  }
  async function cvGerar() {
    if (!cvVaga || !perfil) return;
    const v = cvVaga, desc = $("cvDesc").value.trim().slice(0, 8e3);
    cvCtrl = new AbortController();
    $("cvGerar").disabled = true;
    $("cvParar").hidden = false;
    const st = $("cvStatus");
    st.className = "cvstatus";
    st.textContent = "Adaptando o CV \xE0 vaga\u2026 isso leva uns 30 a 60 segundos.";
    try {
      const data = await postIa("/api/cv", { id: v.id, descricao: desc }, cvCtrl.signal);
      cvAtual = data.cv;
      v.cv = cvAtual;
      st.textContent = "Pronto. Baixe as vers\xF5es abaixo.";
      $("cvGerar").textContent = "Gerar de novo";
      cvUpdateUi();
      render();
    } catch (e) {
      st.className = "cvstatus err";
      st.textContent = e && e.name === "AbortError" ? "Gera\xE7\xE3o interrompida." : erroIa2(e && e.code);
    } finally {
      $("cvGerar").disabled = false;
      $("cvParar").hidden = true;
      cvCtrl = null;
    }
  }
  function cvBaixar(lang) {
    const st = $("cvStatus");
    if (!perfil) return;
    const filename = (slugify(perfil.name) || "cv") + "-CV-" + (slugify(cvVaga && cvVaga.empresa) || "vaga") + (lang === "pt" ? "-PT" : "-EN") + ".pdf";
    try {
      baixarPdf(cvMerge(perfil, lang, cvAtual ? cvAtual[lang] : null), filename);
      st.className = "cvstatus";
      st.textContent = filename + " baixado.";
    } catch (e) {
      st.className = "cvstatus err";
      st.textContent = "O gerador de PDF n\xE3o carregou. Recarregue a p\xE1gina.";
    }
  }
  $("cvGerar").onclick = cvGerar;
  $("cvParar").onclick = () => cvCtrl && cvCtrl.abort();
  $("cvPt").onclick = () => cvBaixar("pt");
  $("cvEn").onclick = () => cvBaixar("en");
  $("cvFechar").onclick = () => {
    if (cvCtrl) cvCtrl.abort();
    $("cvdlg").close();
  };
  window.openCv = openCv;
  carregarPerfil();
}

// src/index.js
var CV_MODEL = "claude-sonnet-5-5";
var APP_CV_JS = "(" + clientCv.toString() + ")();";
var STATUSES = /* @__PURE__ */ new Set([
  "A candidatar",
  "Precisa de v\xEDdeo",
  "Candidatura enviada",
  "Entrevista",
  "Teste",
  "Oferta",
  "Recusada",
  "Vaga fechada",
  "Desisti"
]);
var TEXT_FIELDS = ["empresa", "vaga", "link", "nivel", "tipo", "fonte", "obs", "categoria", "dataCandidatura"];
var SCHEMA = [
  `CREATE TABLE IF NOT EXISTS vagas (
    id TEXT PRIMARY KEY, empresa TEXT, vaga TEXT, link TEXT,
    status TEXT NOT NULL DEFAULT 'A candidatar', nota INTEGER, nivel TEXT, tipo TEXT, fonte TEXT, obs TEXT,
    categoria TEXT, dataCandidatura TEXT, adicionadaEm TEXT, atualizadaEm TEXT, ordem INTEGER, origem TEXT, cv TEXT)`,
  `CREATE INDEX IF NOT EXISTS idx_vagas_status ON vagas(status)`,
  `CREATE INDEX IF NOT EXISTS idx_vagas_link ON vagas(link)`,
  `CREATE TABLE IF NOT EXISTS perfil (id INTEGER PRIMARY KEY CHECK (id = 1), dados TEXT NOT NULL, atualizadoEm TEXT)`
];
var schemaPronto = false;
async function garantirSchema(env) {
  if (schemaPronto) return;
  await env.DB.batch(SCHEMA.map((s) => env.DB.prepare(s)));
  schemaPronto = true;
}
var json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
});
var js = (body) => new Response(body, { headers: { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-store" } });
var clean = (v, max = 4e3) => v == null || v === "" ? null : String(v).slice(0, max);
async function lerPerfil(env) {
  const row = await env.DB.prepare("SELECT dados FROM perfil WHERE id = 1").first();
  if (!row) return null;
  try {
    return JSON.parse(row.dados);
  } catch {
    return null;
  }
}
async function chamarClaude(env, prompt, maxTokens) {
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model: env.CV_MODEL || CV_MODEL, max_tokens: maxTokens, messages: [{ role: "user", content: prompt }] })
  });
  if (r.status === 401 || r.status === 403) throw { code: "api_auth" };
  if (r.status === 429 || r.status === 529) throw { code: "rate_limited" };
  if (!r.ok) throw { code: "api_error", detail: (await r.text()).slice(0, 300) };
  const data = await r.json();
  const text = (data.content || []).filter((b2) => b2.type === "text").map((b2) => b2.text).join("");
  const a = text.indexOf("{"), b = text.lastIndexOf("}");
  if (a < 0 || b <= a) throw { code: "invalid_json" };
  try {
    return JSON.parse(text.slice(a, b + 1));
  } catch {
    throw { code: "invalid_json" };
  }
}
function iaBloqueada(request, env) {
  if (!request.headers.get("cf-access-jwt-assertion") && env.IA_SEM_LOGIN !== "1") return json({ error: "login_required" }, 403);
  if (!env.ANTHROPIC_API_KEY) return json({ error: "no_key" }, 500);
  return null;
}
function erroIa(e) {
  const code = e && e.code || "api_error";
  console.log("ia error", code, e && (e.detail || e.message));
  return json({ error: code }, code === "rate_limited" ? 429 : 502);
}
var index_default = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (env.ALLOWED_HOST && url.hostname !== env.ALLOWED_HOST) return new Response("Not found", { status: 404 });
    if (!env.DB) return new Response("Falta ligar o banco D1 ao Worker com o nome DB. Veja o guia de instala\xE7\xE3o.", { status: 500 });
    if (request.method !== "GET" && request.method !== "HEAD") {
      const origin = request.headers.get("origin");
      if (origin && origin !== url.origin) return json({ error: "forbidden" }, 403);
      if (!(request.headers.get("content-type") || "").includes("application/json")) return json({ error: "json required" }, 415);
    }
    if (request.method === "GET" && url.pathname === "/") {
      return new Response(page_default, {
        headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex, nofollow", "referrer-policy": "no-referrer" }
      });
    }
    if (request.method === "GET" && url.pathname === "/cv-core.js") return js(CV_CLIENT_JS);
    if (request.method === "GET" && url.pathname === "/app-cv.js") return js(APP_CV_JS);
    await garantirSchema(env);
    if (url.pathname === "/api/vagas" && request.method === "GET") {
      const { results } = await env.DB.prepare("SELECT * FROM vagas ORDER BY ordem DESC").all();
      for (const r of results) {
        if (r.cv) {
          try {
            r.cv = JSON.parse(r.cv);
          } catch {
            r.cv = null;
          }
        }
      }
      return json({ vagas: results });
    }
    if (url.pathname === "/api/vagas" && request.method === "POST") {
      let body;
      try {
        body = await request.json();
      } catch {
        return json({ error: "bad json" }, 400);
      }
      if (!body.empresa || !body.vaga) return json({ error: "empresa e vaga s\xE3o obrigat\xF3rias" }, 400);
      const status = STATUSES.has(body.status) ? body.status : "A candidatar";
      const now = /* @__PURE__ */ new Date();
      const slug = String(body.empresa + "-" + body.vaga).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
      const id = "m" + now.toISOString().slice(0, 10).replace(/-/g, "") + "-" + slug + "-" + crypto.randomUUID().slice(0, 4);
      const nota = Number.isFinite(body.nota) ? Math.max(0, Math.min(100, Math.round(body.nota))) : null;
      const f = Object.fromEntries(TEXT_FIELDS.map((k) => [k, clean(body[k])]));
      await env.DB.prepare(
        `INSERT INTO vagas (id, empresa, vaga, link, status, nota, nivel, tipo, fonte, obs, categoria,
          dataCandidatura, adicionadaEm, atualizadaEm, ordem, origem)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?13, ?14, 'manual')`
      ).bind(
        id,
        f.empresa,
        f.vaga,
        f.link,
        status,
        nota,
        f.nivel,
        f.tipo,
        f.fonte,
        f.obs,
        f.categoria,
        f.dataCandidatura,
        now.toISOString(),
        now.getTime()
      ).run();
      return json({ ok: true, id }, 201);
    }
    const m = url.pathname.match(/^\/api\/vagas\/([A-Za-z0-9_-]{1,120})$/);
    if (m && request.method === "PATCH") {
      let body;
      try {
        body = await request.json();
      } catch {
        return json({ error: "bad json" }, 400);
      }
      if (!STATUSES.has(body.status)) return json({ error: "status inv\xE1lido" }, 400);
      const data = body.dataCandidatura && /^\d{4}-\d{2}-\d{2}$/.test(body.dataCandidatura) ? body.dataCandidatura : null;
      const res = await env.DB.prepare(
        "UPDATE vagas SET status = ?1, dataCandidatura = COALESCE(?2, dataCandidatura), atualizadaEm = ?3 WHERE id = ?4"
      ).bind(body.status, data, (/* @__PURE__ */ new Date()).toISOString(), m[1]).run();
      if (!res.meta.changes) return json({ error: "n\xE3o encontrada" }, 404);
      return json({ ok: true });
    }
    if (url.pathname === "/api/perfil" && request.method === "GET") {
      return json({ perfil: await lerPerfil(env) });
    }
    if (url.pathname === "/api/perfil" && request.method === "POST") {
      const bloq = iaBloqueada(request, env);
      if (bloq) return bloq;
      let body;
      try {
        body = await request.json();
      } catch {
        return json({ error: "bad json" }, 400);
      }
      const pt = clean(body.pt, 2e4), en = clean(body.en, 2e4);
      if (!pt && !en) return json({ error: "perfil_invalido" }, 400);
      let perfil;
      try {
        perfil = normalizarPerfil(await chamarClaude(env, perfilPrompt(pt, en), 12e3));
      } catch (e) {
        return e && e.code ? erroIa(e) : json({ error: "perfil_invalido" }, 422);
      }
      await env.DB.prepare(
        "INSERT INTO perfil (id, dados, atualizadoEm) VALUES (1, ?1, ?2) ON CONFLICT(id) DO UPDATE SET dados = excluded.dados, atualizadoEm = excluded.atualizadoEm"
      ).bind(JSON.stringify(perfil), (/* @__PURE__ */ new Date()).toISOString()).run();
      return json({ ok: true, perfil });
    }
    if (url.pathname === "/api/cv" && request.method === "POST") {
      const bloq = iaBloqueada(request, env);
      if (bloq) return bloq;
      let body;
      try {
        body = await request.json();
      } catch {
        return json({ error: "bad json" }, 400);
      }
      const perfil = await lerPerfil(env);
      if (!perfil) return json({ error: "sem_perfil" }, 400);
      const id = String(body.id || "");
      const v = await env.DB.prepare("SELECT * FROM vagas WHERE id = ?1").bind(id).first();
      if (!v) return json({ error: "n\xE3o encontrada" }, 404);
      const desc = clean(body.descricao, 8e3);
      let cv;
      try {
        cv = lerCvIa(await chamarClaude(env, cvPrompt(perfil, v, desc), 8e3), desc);
      } catch (e) {
        return erroIa(e);
      }
      await env.DB.prepare("UPDATE vagas SET cv = ?1, atualizadaEm = ?2 WHERE id = ?3").bind(JSON.stringify(cv), (/* @__PURE__ */ new Date()).toISOString(), id).run();
      return json({ ok: true, cv });
    }
    return new Response("Not found", { status: 404 });
  }
};
export {
  index_default as default
};
