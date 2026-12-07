// Roda no navegador. O Worker envia este código como (clientCv)().
export function clientCv() {
// Perfil (currículo base) e gerador de CV. A IA roda no Worker; o PDF é montado no navegador.
let perfil = null, cvVaga = null, cvAtual = null, cvCtrl = null;

function slugify(s) { return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40); }

const ERROS_IA = {
  login_required: "A IA só funciona com o login do Cloudflare Access ativado (ou com a variável IA_SEM_LOGIN = 1). Veja o guia de instalação.",
  no_key: "A chave da API do Claude ainda não foi configurada. Crie o segredo ANTHROPIC_API_KEY no Worker.",
  rate_limited: "Limite de uso da API atingido por agora. Tente de novo daqui a pouco.",
  api_auth: "A chave da API do Claude foi recusada. Confira o segredo ANTHROPIC_API_KEY no Worker.",
  sem_perfil: "Primeiro cadastre o seu currículo em “Meu currículo”.",
  perfil_invalido: "Não deu para organizar esse currículo. Confira se o texto tem as experiências e tente de novo.",
};
const erroIa = c => ERROS_IA[c] || "Não deu para concluir agora. Tente de novo.";

async function postIa(path, body, signal) {
  const r = await fetch(path, { method: "POST", credentials: "same-origin", signal, headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw { code: data.error || String(r.status) };
  return data;
}

function aplicarPerfil() {
  const nome = perfil ? perfil.name : "";
  $("titulo").textContent = nome ? "Vagas · " + nome.split(" ")[0] : "Painel de vagas";
  document.title = nome ? "Vagas · " + nome : "Painel de vagas";
  $("perfilBtn").textContent = perfil ? "Meu currículo" : "Cadastrar currículo";
  $("perfilBtn").className = perfil ? "btn" : "btn primary";
}

async function carregarPerfil() {
  try { const d = await api("/api/perfil"); perfil = d.perfil; } catch (e) { perfil = null; }
  aplicarPerfil();
}

function baixarPdf(d, filename) {
  if (!window.jspdf || !window.jspdf.jsPDF) throw new Error("jspdf");
  const blob = cvPdf(window.jspdf.jsPDF, d).output("blob");
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href = url; a.download = filename;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

// ---------- Meu currículo ----------
function pfUi() {
  const box = $("pfAtual"); box.replaceChildren();
  box.hidden = !perfil; $("pfBaixar").hidden = !perfil;
  if (!perfil) return;
  const b = perfil.base.pt;
  box.id = "pfAtual";
  box.append(el("p", "cvh", b.name + " · " + b.headline));
  box.append(el("p", "note", b.jobs.length + " experiências · " + b.skills.length + " grupos de competências · focos: " + (perfil.focos.pt || []).join(", ")));
}
$("perfilBtn").onclick = () => { $("pfStatus").textContent = ""; $("pfStatus").className = "cvstatus"; pfUi(); $("pfdlg").showModal(); };
$("pfFechar").onclick = () => $("pfdlg").close();
$("pfBaixar").onclick = () => {
  try { baixarPdf(cvMerge(perfil, "pt", null), (slugify(perfil.name) || "cv") + "-CV-PT.pdf"); }
  catch (e) { $("pfStatus").className = "cvstatus err"; $("pfStatus").textContent = "O gerador de PDF não carregou. Recarregue a página."; }
};
$("pfImportar").onclick = async () => {
  const pt = $("pfPt").value.trim(), en = $("pfEn").value.trim();
  const st = $("pfStatus");
  if (pt.length < 200 && en.length < 200) { st.className = "cvstatus err"; st.textContent = "Cole o currículo completo (pelo menos algumas linhas com as experiências)."; return; }
  $("pfImportar").disabled = true; st.className = "cvstatus"; st.textContent = "Organizando o seu currículo… leva cerca de 1 minuto.";
  try {
    const d = await postIa("/api/perfil", { pt: pt.slice(0, 20000), en: en.slice(0, 20000) });
    perfil = d.perfil; aplicarPerfil(); pfUi();
    st.textContent = "Pronto. Confira a prévia e baixe o PDF original para revisar.";
  } catch (e) { st.className = "cvstatus err"; st.textContent = erroIa(e && e.code); }
  finally { $("pfImportar").disabled = false; }
};

// ---------- CV por vaga ----------
function cvUpdateUi() {
  const pronto = !!cvAtual;
  $("cvModo").textContent = !perfil ? ERROS_IA.sem_perfil : pronto
    ? "Versão adaptada a esta vaga, gerada em " + fmtData(cvAtual.geradoEm) + "."
    : "Ainda sem adaptação: os botões abaixo baixam o seu CV original.";
  const box = $("cvPrev"); box.replaceChildren();
  box.hidden = !pronto || !perfil;
  if (!pronto || !perfil) return;
  const en = cvMerge(perfil, "en", cvAtual.en), pt = cvMerge(perfil, "pt", cvAtual.pt);
  box.append(el("h3", null, "Prévia"));
  box.append(el("p", "cvh", pt.headline), el("p", null, pt.summary[0] || ""));
  box.append(el("p", "cvh", en.headline), el("p", null, en.summary[0] || ""));
  if (Array.isArray(cvAtual.mudancas) && cvAtual.mudancas.length) {
    box.append(el("h3", null, "O que mudou"));
    const ul = el("ul"); cvAtual.mudancas.slice(0, 8).forEach(m => ul.append(el("li", null, String(m)))); box.append(ul);
  }
  if (Array.isArray(cvAtual.keywords) && cvAtual.keywords.length) {
    box.append(el("h3", null, "Palavras-chave da vaga que o CV cobre"));
    const kw = el("div", "meta"); cvAtual.keywords.slice(0, 16).forEach(k => kw.append(el("span", null, String(k)))); box.append(kw);
  }
}

function openCv(v) {
  cvVaga = v; cvAtual = v.cv && v.cv.en && v.cv.pt ? v.cv : null;
  $("cvEmpresa").textContent = (v.empresa || "Empresa") + " · " + (v.vaga || "Vaga");
  $("cvDesc").value = (v.cv && v.cv.descricao) || "";
  $("cvStatus").textContent = ""; $("cvStatus").className = "cvstatus";
  $("cvGerar").textContent = cvAtual ? "Gerar de novo" : "Adaptar CV à vaga";
  $("cvParar").hidden = true; $("cvGerar").disabled = !perfil;
  $("cvPt").disabled = $("cvEn").disabled = !perfil;
  cvUpdateUi();
  $("cvdlg").showModal();
}

async function cvGerar() {
  if (!cvVaga || !perfil) return;
  const v = cvVaga, desc = $("cvDesc").value.trim().slice(0, 8000);
  cvCtrl = new AbortController();
  $("cvGerar").disabled = true; $("cvParar").hidden = false;
  const st = $("cvStatus"); st.className = "cvstatus"; st.textContent = "Adaptando o CV à vaga… isso leva uns 30 a 60 segundos.";
  try {
    const data = await postIa("/api/cv", { id: v.id, descricao: desc }, cvCtrl.signal);
    cvAtual = data.cv; v.cv = cvAtual;
    st.textContent = "Pronto. Baixe as versões abaixo.";
    $("cvGerar").textContent = "Gerar de novo";
    cvUpdateUi(); render();
  } catch (e) {
    st.className = "cvstatus err";
    st.textContent = e && e.name === "AbortError" ? "Geração interrompida." : erroIa(e && e.code);
  } finally {
    $("cvGerar").disabled = false; $("cvParar").hidden = true; cvCtrl = null;
  }
}

function cvBaixar(lang) {
  const st = $("cvStatus");
  if (!perfil) return;
  const filename = (slugify(perfil.name) || "cv") + "-CV-" + (slugify(cvVaga && cvVaga.empresa) || "vaga") + (lang === "pt" ? "-PT" : "-EN") + ".pdf";
  try { baixarPdf(cvMerge(perfil, lang, cvAtual ? cvAtual[lang] : null), filename); st.className = "cvstatus"; st.textContent = filename + " baixado."; }
  catch (e) { st.className = "cvstatus err"; st.textContent = "O gerador de PDF não carregou. Recarregue a página."; }
}

$("cvGerar").onclick = cvGerar;
$("cvParar").onclick = () => cvCtrl && cvCtrl.abort();
$("cvPt").onclick = () => cvBaixar("pt");
$("cvEn").onclick = () => cvBaixar("en");
$("cvFechar").onclick = () => { if (cvCtrl) cvCtrl.abort(); $("cvdlg").close(); };
window.openCv = openCv;
carregarPerfil();
}
