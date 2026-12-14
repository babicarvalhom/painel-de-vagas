// src/page.html
var page_default = '<!doctype html>\n<html lang="pt-BR">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<meta name="robots" content="noindex,nofollow">\n<title>Painel de Vagas</title>\n<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap">\n<style>\n/* VOICE: painel de trabalho calmo e direto, como uma agenda de candidaturas.\n   IDEA: um quadro de acompanhamento, com a etapa de cada vaga sempre vis\xEDvel.\n   PICTURE: o pr\xF3prio funil e os cards de vaga com a nota de fit em anel.\n   COLOUR and TYPE: azuis #02131F a #128EE0, cards brancos; Space Grotesk nos t\xEDtulos, Inter no texto.\n   LAYOUT: menu lateral escuro no computador, barra de abas embaixo no celular. */\n:root{color-scheme:light;--bg:#f5f6f8;--card:#ffffff;--ink:#02131F;--muted:#5e6372;--line:#e1e3ea;--soft:#eef0f4;--chip:#eceef3;\n--n900:#02131F;--n800:#072F4A;--n700:#094A75;--b600:#0E6FB0;--b500:#128EE0;--b50:#E3F1FB;\n--hi:#1d8a4e;--mid:#c98a00;--lo:#b4453a;--none:#a3a8b5;\n--disp:"Space Grotesk","Segoe UI",system-ui,sans-serif;--body:"Inter",system-ui,-apple-system,"Segoe UI",sans-serif}\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}\n*{box-sizing:border-box;min-width:0}\nbody{margin:0;background:var(--bg);color:var(--ink);font:14px/1.45 var(--body);overflow-x:clip}\na{color:var(--b600);text-decoration:none}a:hover{color:var(--n700)}\nbutton,input,select,textarea{font:inherit;color:inherit}\n:focus-visible{outline:2px solid var(--b500);outline-offset:2px}\nh1,h2,h3{font-family:var(--disp);margin:0}\n.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;font-weight:600;min-height:44px;padding:9px 16px;border-radius:8px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer;white-space:nowrap}\n.btn:hover{border-color:#c9ccd6;color:var(--ink)}\n.btn.primary{background:var(--b600);border-color:var(--b600);color:#fff}.btn.primary:hover{background:var(--n700);border-color:var(--n700);color:#fff}\n.btn.ghost{border-color:transparent;background:transparent;color:var(--b600)}\n.btn.danger{color:#9b2424}\n.btn:disabled{opacity:.55;cursor:default}\n.pill{display:inline-block;font-size:12px;font-weight:600;padding:2px 9px;border-radius:999px;white-space:nowrap;background:var(--chip);color:var(--muted)}\n.t-video{background:#ffe3cc;color:#8f4300}.t-entrevista{background:#e9ddff;color:#5a2ea6}.t-teste{background:#fbefc4;color:#7a5a00}\n.t-sem{background:#fddcdc;color:#9b2424}.t-cv{background:#d4f2dd;color:#1d6b3a}.t-recusada{background:#fddcdc;color:#9b2424}\n.t-fechada{background:var(--chip);color:var(--muted)}.t-desisti{background:#fbefc4;color:#7a5a00}.t-nova{background:var(--b50);color:var(--n700)}\n.fit{width:36px;height:36px;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;font:700 13px var(--disp)}\n.fit.hi{background:#d4f2dd;color:#1d6b3a}.fit.mid{background:#fbefc4;color:#7a5a00}.fit.lo{background:#fddcdc;color:#9b2424}.fit.none{background:var(--chip);color:var(--muted)}\n.ring{width:48px;height:48px;flex:none;border-radius:50%;border:4px solid var(--none);display:flex;align-items:center;justify-content:center;font:700 15px var(--disp)}\n.box{background:var(--card);border:1px solid var(--line);border-radius:14px}\n.seg{display:inline-flex;flex-wrap:wrap;background:var(--chip);border-radius:10px;padding:3px;gap:2px}\n.seg button{border:0;border-radius:8px;padding:8px 14px;min-height:40px;font-weight:600;background:transparent;color:var(--muted);cursor:pointer}\n.seg button[aria-pressed=true]{background:#fff;color:var(--ink)}\n.search{flex:1 1 220px;display:flex;align-items:center;gap:8px;background:#fff;border:1px solid var(--line);border-radius:8px;padding:0 12px;min-height:44px}\n.search input{flex:1;border:0;outline:0;background:transparent;font-size:15px;min-height:42px}\n.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}\n.empty{border:1px dashed #c9ccd6;border-radius:12px;padding:20px;text-align:center;color:var(--muted);font-size:13px}\n.muted{color:var(--muted)}\n</style>\n\n<style>\n/* estrutura: menu lateral no computador, abas embaixo no celular */\n.app{display:flex;min-height:100vh}\n.side{flex:none;width:248px;background:var(--n900);color:#e7e8ee;padding:20px 14px;display:flex;flex-direction:column;gap:18px;position:sticky;top:0;height:100vh;overflow-y:auto}\n.brand{display:flex;align-items:center;gap:10px;padding:0 6px}\n.brand i{width:32px;height:32px;border-radius:8px;background:var(--b600);color:#fff;display:flex;align-items:center;justify-content:center;font:700 16px var(--disp);font-style:normal}\n.brand b{display:block;font:700 16px/1.2 var(--disp)}.brand small{color:#a3a8b5;font-size:12px}\n.side .add{background:var(--b600);color:#fff;font-weight:600;border:0;border-radius:8px;min-height:44px;display:flex;align-items:center;justify-content:center;gap:6px;cursor:pointer}\n.side .add:hover{background:var(--b500)}\n.nav{display:flex;flex-direction:column;gap:2px}\n.nav a{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:8px;font-weight:600;min-height:44px;color:#c9ccd6}\n.nav a:hover{color:#fff;background:rgba(255,255,255,.06)}\n.nav a.on{background:var(--n700);color:#fff}\n.nav a.sub{padding:8px 12px 8px 40px;min-height:36px;font-weight:400;font-size:13px;color:#a3a8b5}\n.nav .dot{width:8px;height:8px;border-radius:50%;flex:none}\n.nav .n{margin-left:auto;font-variant-numeric:tabular-nums}\n.nav .badge{margin-left:auto;font-size:12px;background:var(--b600);color:#fff;border-radius:999px;padding:1px 8px}\n.side .foot{margin-top:auto;border-top:1px solid var(--n800);padding:14px 6px 0;color:#a3a8b5;font-size:12px}\nmain{flex:1;min-width:0}\n.wrap{max-width:1180px;margin:0 auto;padding:32px 24px 64px;display:flex;flex-direction:column;gap:28px}\n.tabs{display:none}\n@media (max-width:760px){\n  .side{display:none}\n  .wrap{padding:20px 16px 110px;gap:20px}\n  .tabs{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));align-items:center;position:fixed;left:0;right:0;bottom:0;z-index:20;background:#fff;border-top:1px solid var(--line);padding:6px 8px calc(10px + env(safe-area-inset-bottom,0px))}\n  .tabs a{display:flex;flex-direction:column;align-items:center;gap:2px;font-size:11px;font-weight:600;color:var(--muted);min-height:48px;justify-content:center}\n  .tabs a.on{color:var(--b600)}\n  .tabs .plus{justify-self:center;width:52px;height:52px;border-radius:50%;background:var(--b600);color:#fff;border:0;display:flex;align-items:center;justify-content:center;cursor:pointer}\n}\n</style>\n\n<style>\n/* home */\n.hello h1{font-size:clamp(26px,4vw,32px);font-weight:700;letter-spacing:-.01em}\n.hello p{margin:4px 0 0;color:var(--muted);font-size:15px}\n.stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));color:var(--ink);overflow:hidden}\n.stats a{padding:16px 20px;border-right:1px solid var(--soft);color:var(--ink)}.stats a:last-child{border-right:0}\n.stats a:hover{background:#fafbfc}\n.stats b{display:block;font:700 clamp(20px,3vw,30px)/1.15 var(--disp);font-variant-numeric:tabular-nums}\n.stats span{font-size:13px;color:var(--muted)}\n.sechead{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 10px;margin-bottom:14px}\n.sechead h2{font-size:20px;font-weight:600}.sechead span{color:var(--muted);font-size:13px}\n.novas{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}\n.nova{padding:18px;display:flex;flex-direction:column;gap:14px}\n.nova .top{display:flex;gap:14px;align-items:flex-start}\n.emp{font-size:12px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.05em}\n.nova h3{font-size:17px;font-weight:600;margin-top:2px}\n.nova .meta{margin-top:6px;color:var(--muted);font-size:13px}\n.nova .acts{display:flex;gap:8px;margin-top:auto}.nova .acts .btn{flex:1}.nova .acts .primary{flex:1.4}\n.duo{display:flex;flex-wrap:wrap;gap:24px;align-items:flex-start}\n.duo>.big{flex:999 1 560px}.duo>.small{flex:1 1 340px}\n.list{padding:8px 0}\n.list .hd{display:flex;justify-content:space-between;align-items:baseline;padding:12px 20px 8px;gap:10px}\n.list .hd h2{font-size:18px;font-weight:600}.list .hd a{font-size:13px;font-weight:600}\n.list ul{list-style:none;margin:0;padding:0}\n.row{display:flex;align-items:center;gap:14px;padding:12px 20px;border-top:1px solid var(--soft);color:var(--ink);min-height:44px}\n.row:hover{background:#fafbfc;color:var(--ink)}\n.row .txt{flex:1;min-width:0}.row .txt b{display:block;font-weight:600}.row .txt span{display:block;color:var(--muted);font-size:13px}\n.follow{display:flex;flex-direction:column;gap:4px;padding:12px 20px;border-top:1px solid var(--soft);color:var(--ink)}\n.follow:hover{background:#fafbfc;color:var(--ink)}\n.follow .l1{display:flex;gap:8px;align-items:center;font-size:12px;color:var(--muted)}\n.follow b{font-weight:600}.follow span.t{color:var(--muted);font-size:13px}\n.chev{flex:none;color:#a3a8b5}\n@media (max-width:760px){.stats a{padding:10px 12px}.stats span{font-size:11px}.list .hd,.row,.follow{padding-left:16px;padding-right:16px}}\n</style>\n\n<style>\n/* funil */\n.fhead{display:flex;flex-wrap:wrap;align-items:center;gap:12px}\n.fhead h1{font-size:28px;font-weight:700;margin-right:12px}\n.board{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;align-items:start}\n.col{background:var(--chip);border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:10px;min-height:120px;transition:box-shadow .15s}\n.col.drop{box-shadow:inset 0 0 0 2px var(--b500)}\n.col .ch{display:flex;align-items:center;gap:8px;padding:2px 4px 4px}\n.col .ch h2{font-size:16px;font-weight:600}.col .ch span{color:var(--muted);font-weight:600}\n.kc{display:flex;flex-direction:column;gap:8px;background:#fff;border:1px solid var(--line);border-radius:10px;padding:12px;color:var(--ink);cursor:grab}\n.kc:hover{border-color:#c9ccd6;color:var(--ink)}\n.kc .t{display:flex;gap:10px;align-items:flex-start}\n.kc .emp{font-size:11px}.kc b{display:block;font-weight:600;line-height:1.3}\n.kc .m{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:12px;color:var(--muted)}\n.ftabs{display:none}\n.hint{margin:0;color:var(--muted);font-size:13px}\n.arq h2 button{width:100%;font:inherit;text-align:left;background:transparent;border:0;padding:14px 20px;min-height:56px;cursor:pointer;display:flex;align-items:center;gap:12px}\n.arq h2{font-size:16px;font-weight:600}\n.arq h2 small{display:block;font:400 13px var(--body);color:var(--muted)}\n.arq svg.c{transition:transform .15s}.arq[data-open=true] svg.c{transform:rotate(180deg)}\n.arq li{display:flex;flex-wrap:wrap;align-items:center;gap:10px 12px;padding:10px 20px;border-top:1px solid var(--soft)}\n.arq li a{flex:1 1 220px;color:var(--ink)}.arq li a span{color:var(--muted);font-size:13px}\n.arq .more{margin:0;padding:6px 20px 12px;border-top:1px solid var(--soft);color:var(--muted);font-size:13px}\n.segn{font-weight:500;color:var(--muted);font-variant-numeric:tabular-nums}\n.stchips{display:flex;flex-wrap:wrap;gap:8px}\n.stchips button{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:#fff;border-radius:999px;padding:6px 12px;min-height:36px;font-weight:600;font-size:13px;color:var(--ink);cursor:pointer}\n.stchips button[aria-pressed=true]{background:var(--n800);border-color:var(--n800);color:#fff}.stchips button[aria-pressed=true] .segn{color:#c9ccd6}\n.stchips .dot{width:8px;height:8px;border-radius:50%;flex:none}\n.ordsel select{font-size:14px;background:#fff;border:1px solid var(--line);border-radius:8px;padding:0 12px;min-height:44px;cursor:pointer}\n.tgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}\n.tc{padding:18px;display:flex;flex-direction:column;gap:12px}\n.tc .top{display:flex;gap:14px;align-items:flex-start}\n.tc .pill{white-space:normal}\n.tc h3{font-size:16px;font-weight:600;margin-top:2px;line-height:1.3}\n.tc .obs{margin:0;color:var(--muted);font-size:13px;white-space:pre-line;max-height:9.5em;overflow:auto}\n.tc .foot{margin-top:auto;display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px 12px;border-top:1px solid var(--soft);padding-top:10px;font-size:12px;color:var(--muted)}\n.tc .lk{display:flex;gap:12px;font-weight:600;font-size:13px}\n@media (max-width:900px){.board{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media (max-width:760px){\n  .fhead h1{font-size:26px}\n  .ftabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));overflow:hidden}\n  .ftabs button{border:0;border-right:1px solid var(--soft);background:#fff;color:var(--muted);padding:8px 4px;min-height:56px;cursor:pointer}\n  .ftabs button:last-child{border-right:0}\n  .ftabs button[aria-selected=true]{background:var(--b50);color:var(--n700);box-shadow:inset 0 -3px 0 var(--b600)}\n  .ftabs b{display:block;font:700 18px var(--disp)}.ftabs span{font-size:11px;font-weight:600}\n  .board{grid-template-columns:1fr}.col{background:transparent;padding:0}.col .ch{display:none}.col:not(.on){display:none}\n  .kc{padding:14px;cursor:pointer}\n  .arq h2 button,.arq li{padding-left:16px;padding-right:16px}\n}\n</style>\n\n<style>\n/* vaga e curr\xEDculo */\n.back{display:inline-flex;align-items:center;gap:4px;font-weight:600;min-height:44px}\n.vgrid{display:flex;flex-wrap:wrap;gap:24px;align-items:flex-start}\n.vgrid>.l{flex:999 1 560px;display:flex;flex-direction:column;gap:16px}.vgrid>.r{flex:1 1 340px;display:flex;flex-direction:column;gap:16px}\n.pad{padding:24px;display:flex;flex-direction:column;gap:16px}\n.vtop{display:flex;gap:16px;align-items:flex-start}\n.vtop .ring{width:64px;height:64px;border-width:5px;flex-direction:column;font-size:19px;line-height:1}.vtop .ring small{font:500 10px var(--body);color:var(--muted)}\n.vtop h1{font-size:clamp(22px,3vw,28px);font-weight:700;line-height:1.15;margin-top:2px}\n.chips{display:flex;flex-wrap:wrap;gap:6px}\n.lab{font-size:12px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.06em}\n.steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}\n.steps button{width:100%;border:0;border-radius:8px;padding:8px 6px;min-height:52px;cursor:pointer;background:var(--bg);color:var(--muted);font-weight:600;text-align:left}\n.steps button small{display:block;font-weight:400;font-size:12px}\n.steps .feita{background:var(--b50);color:var(--n700)}.steps .atual{background:var(--b600);color:#fff}\n.acts{display:flex;flex-wrap:wrap;gap:8px}\n.arqopts{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:12px;border-radius:10px;background:var(--bg)}\n.field{display:flex;flex-direction:column;gap:6px;font-size:12px;font-weight:600;color:var(--muted)}\n.field textarea,.field select,.field input{font-size:15px;font-weight:400;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:10px 12px;min-height:44px;resize:vertical}\n.kw{display:flex;flex-wrap:wrap;gap:6px}.kw span{background:var(--b50);color:var(--n700);border-radius:6px;padding:3px 9px;font-size:12px;font-weight:600}\n.hist{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}\n.hist li{display:flex;gap:10px}.hist i{width:8px;height:8px;border-radius:50%;background:var(--b600);margin-top:6px;flex:none}\n.hist span{display:block;font-size:12px;color:var(--muted)}\n.desc{white-space:pre-line;color:var(--muted);font-size:13px;max-height:260px;overflow:auto}\n.acc h2 button{width:100%;font:inherit;text-align:left;background:transparent;border:0;padding:18px 24px;min-height:64px;cursor:pointer;display:flex;align-items:center;gap:12px}\n.acc h2{font-size:18px;font-weight:600}.acc h2 small{display:block;font:400 13px var(--body);color:var(--muted)}\n.acc svg.c{transition:transform .15s}.acc[data-open=true] svg.c{transform:rotate(180deg)}\n.acc .in{padding:0 24px 24px;display:flex;flex-direction:column;gap:12px}\n.job{border-top:1px solid var(--soft);padding-top:12px}.job:first-child{border-top:0;padding-top:0}\n.job .h{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}.job ul{margin:6px 0 0;padding-left:18px;color:var(--muted)}\n@media (max-width:760px){.pad{padding:16px}.acc h2 button{padding:14px 16px}.acc .in{padding:0 16px 16px}.steps button small{display:none}.vtop .ring{width:56px;height:56px}}\n</style>\n\n<style>\n/* janelas */\ndialog{border:0;border-radius:16px;background:#fff;color:var(--ink);padding:0;width:min(560px,calc(100vw - 24px));box-shadow:0 24px 60px rgba(2,19,31,.3)}\ndialog::backdrop{background:rgba(2,19,31,.55)}\n#form{padding:24px;display:flex;flex-direction:column;gap:14px}\n#form .hd{display:flex;align-items:center;gap:8px}#form h2{flex:1;font-size:20px;font-weight:600}\n#form .two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\n#form details summary{cursor:pointer;color:var(--b600);font-weight:600;font-size:13px;min-height:40px;display:flex;align-items:center;list-style:none}\n#form details summary::before{content:"\u203A";display:inline-block;margin-right:8px;transition:transform .15s}\n#form details[open] summary::before{transform:rotate(90deg)}\n#form details .two{margin-top:6px}\n#form .row{display:flex;justify-content:flex-end;gap:8px;border-top:1px solid var(--line);padding-top:16px}\n#cvdlg{width:min(600px,calc(100vw - 24px))}\n.cvbox{padding:24px;display:flex;flex-direction:column;gap:12px;max-height:calc(100vh - 48px);overflow-y:auto}\n.cvbox h2{font-size:20px;font-weight:600}\n.cvbox label{display:flex;flex-direction:column;gap:6px;font-size:12px;font-weight:600;color:var(--muted)}\n.cvbox textarea{width:100%;font-size:15px;font-weight:400;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:10px 12px;resize:vertical}\n.cvbox .cvsub{color:var(--muted);margin:-6px 0 0;font-weight:600;font-size:13px;overflow-wrap:anywhere}\n.cvbox .row{display:flex;flex-wrap:wrap;gap:8px}\n.cvbox .note{color:var(--muted);font-size:13px;margin:0}\n.cvstatus{font-size:13px;font-weight:600;margin:0;min-height:1.2em}.cvstatus.err{color:#9b2424}\n#cvPrev{background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:12px 14px;font-size:13px}\n#cvPrev h3{font-size:14px;margin:10px 0 4px}#cvPrev h3:first-child{margin-top:0}#cvPrev p{margin:0 0 8px}#cvPrev .cvh{font-weight:600;margin-bottom:2px}#cvPrev ul{margin:0;padding-left:18px}\n#cvPrev .meta{display:flex;flex-wrap:wrap;gap:6px}#cvPrev .meta span{background:var(--b50);color:var(--n700);border-radius:6px;padding:2px 8px;font-size:12px;font-weight:600}\n.cvfoot{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center;border-top:1px solid var(--line);padding-top:12px}\n.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:50;background:var(--n900);color:#fff;padding:12px 18px;border-radius:10px;font-weight:600;box-shadow:0 8px 24px rgba(2,19,31,.3)}\n@media (max-width:760px){.toast{bottom:96px}#form{padding:18px}}\n</style>\n\n</head>\n<body>\n<style>\n/* editor do curr\xEDculo */\n.cvedit input,.cvedit textarea,.cvedit select{font:inherit;font-size:15px;font-weight:400;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:10px 12px;min-height:44px;width:100%}\n.cvedit textarea{resize:vertical;line-height:1.45}\n.grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}\n.item{border:1px solid var(--line);border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:12px}\n.addrow{font:inherit;font-weight:600;min-height:48px;border-radius:12px;border:1.5px dashed var(--b600);background:var(--b50);color:var(--n700);cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px}\n.addrow:hover{background:#d6eaf8}\n.chiplist{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px}\n.chiplist li{display:inline-flex;align-items:center;gap:2px;background:var(--b50);color:var(--n700);border-radius:8px;padding:2px 2px 2px 12px;font-size:13px;font-weight:600}\n.chiplist button{width:32px;height:32px;border:0;border-radius:6px;background:transparent;color:var(--n700);cursor:pointer}\n.chipadd{display:flex;gap:8px}.chipadd .btn{width:44px;padding:0;flex:none;font-size:20px}\n.langrow{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.langrow input{flex:2 1 160px;width:auto}.langrow select{flex:1 1 150px;width:auto}\n.drop{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;text-align:center;min-height:150px;padding:20px;border:1.5px dashed var(--b600);border-radius:12px;background:var(--b50);color:var(--n700);cursor:pointer}\n.drop span{font-size:12px;color:var(--muted)}\n.drop:focus-within{outline:2px solid var(--b500);outline-offset:2px}\n</style>\n\n<div class="app">\n  <aside class="side" aria-label="Menu">\n    <div class="brand"><i aria-hidden="true">V</i><span><b>Vagas</b><small>Meu painel</small></span></div>\n    <button class="add" type="button" data-act="add"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>Adicionar vaga</button>\n    <nav class="nav" id="sideNav" aria-label="Se\xE7\xF5es"></nav>\n    <div class="foot"><span id="sideUpd"></span></div>\n  </aside>\n  <main><div class="wrap" id="view"><div class="empty" id="empty"><strong>Carregando vagas\u2026</strong><br>As vagas aparecem assim que o painel conectar.</div></div></main>\n</div>\n<nav class="tabs" id="tabs" aria-label="Se\xE7\xF5es"></nav>\n\n<dialog id="dlg" aria-labelledby="addTitulo">\n  <form id="form" method="dialog">\n    <div class="hd"><h2 id="addTitulo">Adicionar vaga</h2><button class="btn ghost" type="button" id="cancelX" aria-label="Fechar">\u2715</button></div>\n    <label class="field">Link da vaga<input id="fLink" type="url" placeholder="Cole o link aqui: https://"></label>\n    <div class="two">\n      <label class="field">Empresa<input id="fEmpresa" required></label>\n      <label class="field">Vaga<input id="fVaga" required></label>\n    </div>\n    <details>\n      <summary>Mais detalhes (opcional)</summary>\n      <div class="two">\n        <label class="field">N\xEDvel<input id="fNivel" placeholder="S\xEAnior, Pleno\u2026"></label>\n        <label class="field">Tipo<input id="fTipo" placeholder="Tempo integral, Contrato\u2026"></label>\n        <label class="field">Categoria<select id="fCat"><option value="internacional">Internacional</option><option value="nacional">Nacional</option></select></label>\n        <label class="field">Fonte<input id="fFonte" placeholder="LinkedIn, Jobgether\u2026"></label>\n        <label class="field">Nota de fit (0\u2013100)<input id="fNota" type="number" min="0" max="100"></label>\n        <label class="field">Come\xE7a em<select id="fStatus"></select></label>\n      </div>\n      <label class="field" style="margin-top:12px">Observa\xE7\xF5es<textarea id="fObs" rows="3"></textarea></label>\n    </details>\n    <div class="row">\n      <button class="btn" type="button" id="cancelBtn">Cancelar</button>\n      <button class="btn primary" type="submit" id="saveBtn">Salvar vaga</button>\n    </div>\n  </form>\n</dialog>\n<dialog id="cvdlg" aria-labelledby="cvTitulo">\n  <div class="cvbox">\n    <h2 id="cvTitulo">CV para esta vaga</h2>\n    <p class="cvsub" id="cvEmpresa"></p>\n    <label>Descri\xE7\xE3o da vaga (opcional, cole aqui para um CV mais certeiro)<textarea id="cvDesc" rows="5" placeholder="Cole o texto da vaga: responsabilidades, requisitos, ferramentas\u2026"></textarea></label>\n    <div class="row">\n      <button class="btn primary" type="button" id="cvGerar">Adaptar CV \xE0 vaga</button>\n      <button class="btn" type="button" id="cvParar" hidden>Parar</button>\n    </div>\n    <p class="note" id="cvSemIa" hidden>A adapta\xE7\xE3o autom\xE1tica n\xE3o est\xE1 dispon\xEDvel nesta visualiza\xE7\xE3o. Voc\xEA ainda pode baixar o CV original.</p>\n    <p class="cvstatus" id="cvStatus" role="status"></p>\n    <p class="note" id="cvModo"></p>\n    <div id="cvPrev" hidden></div>\n    <div class="row">\n      <button class="btn" type="button" id="cvPt">Baixar PDF \xB7 Portugu\xEAs</button>\n      <button class="btn" type="button" id="cvEn">Baixar PDF \xB7 Ingl\xEAs (ATS)</button>\n    </div>\n    <p class="note" id="cvSemDl" hidden>Para baixar os PDFs, abra o painel em claude.ai.</p>\n    <div class="cvfoot">\n      <p class="note">Usa s\xF3 fatos dos seus curr\xEDculos: destaca e reordena, n\xE3o inventa.</p>\n      <button class="btn" type="button" id="cvFechar">Fechar</button>\n    </div>\n  </div>\n</dialog>\n<div class="toast" id="toast" hidden></div>\n\n<script>\nconst STATUSES = ["A candidatar", "Precisa de v\xEDdeo", "Candidatura enviada", "Entrevista", "Teste", "Oferta", "Recusada", "Vaga fechada", "Desisti"];\nconst CLOSED = new Set(["Recusada", "Desisti", "Vaga fechada"]);\nconst STAGES = [\n  { nome: "Triagem", status: "A candidatar", sub: "A candidatar", cor: "#a3a8b5" },\n  { nome: "Enviadas", status: "Candidatura enviada", sub: "Aguardando resposta", cor: "#128EE0" },\n  { nome: "Em processo", status: "Entrevista", sub: "Entrevista ou teste", cor: "#b99aff" },\n  { nome: "Oferta", status: "Oferta", sub: "Proposta recebida", cor: "#5fd08a" },\n];\nconst stageOf = s => s === "Candidatura enviada" ? 1 : (s === "Entrevista" || s === "Teste") ? 2 : s === "Oferta" ? 3 : CLOSED.has(s) ? -1 : 0;\n\nlet vagas = [];\nlet canWrite = true, loaded = false;\nlet stF = "todas", ordem = "recentes";\nlet cat = "todas", q = "", ftab = 0, arqOpen = false, arqAll = false, arqMenu = false, cvLang = "pt", accOpen = { dados: true };\ntry { cat = localStorage.getItem("pv-cat") || "todas"; } catch (e) {}\nconst catOf = v => v.categoria === "nacional" ? "nacional" : "internacional";\nconst $ = id => document.getElementById(id);\nfunction el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }\nfunction toast(msg) { const t = $("toast"); t.textContent = msg; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => t.hidden = true, 2400); }\nfunction hoje() { const d = new Date(); const p = n => String(n).padStart(2, "0"); return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()); }\nfunction fmtData(iso) { if (!iso) return ""; const [y, m, d] = String(iso).slice(0, 10).split("-"); return d && m ? `${d}/${m}/${y}` : ""; }\nfunction safeUrl(u) { return typeof u === "string" && /^https:\\/\\//i.test(u) ? u : null; }\nconst esc = s => String(s == null ? "" : s).replace(/[&<>"\']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", \'"\': "&quot;", "\'": "&#39;" }[c]));\nconst fitCls = n => typeof n !== "number" ? "none" : n >= 75 ? "hi" : n >= 60 ? "mid" : "lo";\nconst fitCor = n => typeof n !== "number" ? "var(--none)" : n >= 75 ? "var(--hi)" : n >= 60 ? "var(--mid)" : "var(--lo)";\nconst fitTxt = n => typeof n === "number" ? String(n) : "\u2013";\nconst dias = iso => iso ? Math.floor((Date.now() - Date.parse(String(iso).length <= 10 ? iso + "T12:00:00" : iso)) / 864e5) : null;\nfunction diaMes(iso) { if (!iso) return ""; const s = String(iso); const t = Date.parse(s.length <= 10 ? s + "T12:00:00" : s); if (isNaN(t)) return ""; const d = new Date(t), p = n => String(n).padStart(2, "0"); return p(d.getDate()) + "/" + p(d.getMonth() + 1); }\nconst quando = (iso, verbo) => { const dm = diaMes(iso); return dm ? `${verbo} dia ${dm}` : ""; };\nconst ehNova = v => v.status === "A candidatar" && !v.vista && v.origem !== "manual" && v.adicionadaEm && (Date.now() - Date.parse(v.adicionadaEm) < 72 * 3600e3);\nconst semResposta = v => v.status === "Candidatura enviada" && dias(v.dataCandidatura || v.atualizadaEm) >= 7;\nconst recentes = (a, b) => (b.ordem || Date.parse(b.adicionadaEm) || 0) - (a.ordem || Date.parse(a.adicionadaEm) || 0);\nfunction tagOf(v) {\n  if (v.status === "Precisa de v\xEDdeo") return ["Precisa de v\xEDdeo", "t-video"];\n  if (v.status === "Entrevista") return ["Entrevista", "t-entrevista"];\n  if (v.status === "Teste") return ["Teste", "t-teste"];\n  if (semResposta(v)) return ["Sem resposta", "t-sem"];\n  if (v.cv && v.cv.en && v.cv.pt && stageOf(v.status) === 0) return ["CV pronto", "t-cv"];\n  return null;\n}\nconst closedTag = s => s === "Recusada" ? "t-recusada" : s === "Desisti" ? "t-desisti" : "t-fechada";\nconst ICO = {\n  home: \'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>\',\n  funil: \'<rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="10" y="4" width="5" height="11" rx="1.5"/><rect x="17" y="4" width="4" height="7" rx="1.5"/>\',\n  cv: \'<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h7M9 8h3"/>\',\n  todas: \'<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/>\',\n};\nconst svg = (p, s = 18) => `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;\nconst CHEV = \'<svg class="c" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5e6372" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>\';\nconst ARROW = \'<svg class="chev" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>\';\n\nfunction route() {\n  const h = (location.hash || "#home").slice(1);\n  if (h.startsWith("vaga-")) return { name: "vaga", id: h.slice(5) };\n  return { name: ["funil", "todas", "curriculo"].includes(h) ? h : "home" };\n}\nconst ativas = () => vagas.filter(v => !CLOSED.has(v.status));\nconst porEtapa = list => STAGES.map((_, i) => list.filter(v => stageOf(v.status) === i));\n\nfunction renderNav(r) {\n  const cnt = porEtapa(ativas()).map(l => l.length);\n  const novas = vagas.filter(ehNova).length;\n  const on = n => r.name === n || (n === "funil" && r.name === "vaga") ? " on" : "";\n  $("sideNav").innerHTML =\n    `<a href="#home" class="${on("home")}"${r.name === "home" ? \' aria-current="page"\' : ""}>${svg(ICO.home)}Home${novas ? `<span class="badge">${novas}</span>` : ""}</a>` +\n    `<a href="#funil" class="${on("funil")}"${r.name === "funil" ? \' aria-current="page"\' : ""}>${svg(ICO.funil)}Funil</a>` +\n    STAGES.map((s, i) => `<a href="#funil" class="sub" data-tab="${i}"><i class="dot" style="background:${s.cor}"></i>${s.nome}<span class="n">${cnt[i]}</span></a>`).join("") +\n    `<a href="#todas" class="${on("todas")}"${r.name === "todas" ? \' aria-current="page"\' : ""}>${svg(ICO.todas)}Todas as vagas<span class="n">${vagas.length}</span></a>` +\n    `<a href="#curriculo" class="${on("curriculo")}"${r.name === "curriculo" ? \' aria-current="page"\' : ""}>${svg(ICO.cv)}Meu curr\xEDculo</a>`;\n  $("tabs").innerHTML =\n    `<a href="#home" class="${on("home")}">${svg(ICO.home, 22)}Home</a>` +\n    `<a href="#funil" class="${on("funil")}">${svg(ICO.funil, 22)}Funil</a>` +\n    `<button class="plus" type="button" data-act="add" aria-label="Adicionar vaga">${svg(\'<path d="M12 5v14M5 12h14"/>\', 24)}</button>` +\n    `<a href="#todas" class="${on("todas")}">${svg(ICO.todas, 22)}Todas</a>` +\n    `<a href="#curriculo" class="${on("curriculo")}">${svg(ICO.cv, 22)}Curr\xEDculo</a>`;\n  const last = vagas.reduce((m, v) => Math.max(m, Date.parse(v.adicionadaEm) || 0), 0);\n  $("sideUpd").textContent = last ? "\xFAltima vaga em " + new Date(last).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : "";\n}\n\nfunction homeView() {\n  const h = new Date().getHours();\n  const oi = h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite";\n  const dataTxt = new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });\n  const novas = vagas.filter(ehNova).sort(recentes);\n  const cnt = porEtapa(ativas()).map(l => l.length);\n  const triagem = ativas().filter(v => stageOf(v.status) === 0 && !ehNova(v)).sort((a, b) => (b.nota ?? -1) - (a.nota ?? -1));\n  const acomp = ativas().filter(v => ["Entrevista", "Teste", "Precisa de v\xEDdeo"].includes(v.status) || semResposta(v))\n    .sort((a, b) => stageOf(b.status) - stageOf(a.status));\n  const pede = acomp.length;\n  const sub = `${dataTxt.charAt(0).toUpperCase() + dataTxt.slice(1)} \xB7 ${novas.length === 1 ? "1 vaga nova" : novas.length + " vagas novas"} e ${pede === 1 ? "1 candidatura pedindo" : pede + " candidaturas pedindo"} aten\xE7\xE3o`;\n  const textoAcomp = v => v.status === "Entrevista" ? "Revise o CV que voc\xEA enviou antes da conversa." : v.status === "Teste" ? "Tem um teste em andamento." : v.status === "Precisa de v\xEDdeo" ? "A candidatura pede um v\xEDdeo." : "J\xE1 passou de uma semana. Vale um follow-up?";\n  const quandoAcomp = v => semResposta(v) ? quando(v.dataCandidatura || v.atualizadaEm, "enviada") : quando(v.atualizadaEm || v.adicionadaEm, "atualizada");\n  return `\n  <div class="hello"><h1>${oi}${(typeof CV_BASE !== \'undefined\' && CV_BASE.pt && CV_BASE.pt.name && CV_BASE.pt.name !== \'Seu Nome\') ? \', \' + esc(CV_BASE.pt.name.split(\' \')[0]) : \'\'}</h1><p>${esc(sub)}</p></div>\n  <div class="box stats">${STAGES.map((s, i) => `<a href="#funil" data-tab="${i}"><b>${cnt[i]}</b><span>${s.nome}</span></a>`).join("")}</div>\n  <section aria-labelledby="hNovas">\n    <div class="sechead"><h2 id="hNovas">Novas da busca</h2><span>Aceite ou descarte. As aceitas v\xE3o para a Triagem.</span></div>\n    ${novas.length ? `<div class="novas">${novas.map(v => `\n      <article class="box nova">\n        <div class="top"><div class="ring" style="border-color:${fitCor(v.nota)}" title="Nota de fit">${fitTxt(v.nota)}</div>\n          <div><div class="emp">${esc(v.empresa || "Empresa")}</div><h3><a href="#vaga-${esc(v.id)}" style="color:inherit">${esc(v.vaga || "Vaga")}</a></h3>\n          <div class="meta">${esc([catOf(v) === "nacional" ? "Nacional" : "Internacional", v.nivel, v.fonte ? "via " + v.fonte : null].filter(Boolean).join(" \xB7 "))}</div></div></div>\n        <div class="acts"><button class="btn" type="button" data-act="descartar" data-id="${esc(v.id)}"${canWrite ? "" : " disabled"}>Descartar</button>\n          <button class="btn primary" type="button" data-act="aceitar" data-id="${esc(v.id)}"${canWrite ? "" : " disabled"}>Quero me candidatar</button></div>\n      </article>`).join("")}</div>` : `<div class="empty">Nenhuma vaga nova desde a \xFAltima busca.</div>`}\n  </section>\n  <div class="duo">\n    <section class="box list big" aria-labelledby="hAcand">\n      <div class="hd"><h2 id="hAcand">A candidatar, por fit</h2><a href="#funil" data-tab="0">Ver todas (${triagem.length})</a></div>\n      <ul>${triagem.slice(0, 6).map(v => `<li><a class="row" href="#vaga-${esc(v.id)}"><span class="fit ${fitCls(v.nota)}">${fitTxt(v.nota)}</span>\n        <span class="txt"><b>${esc(v.vaga || "Vaga")}</b><span>${esc([v.empresa, catOf(v) === "nacional" ? "Nacional" : "Internacional", v.nivel].filter(Boolean).join(" \xB7 "))}</span></span>${ARROW}</a></li>`).join("")\n        || `<li class="row muted">Nenhuma vaga esperando candidatura.</li>`}</ul>\n    </section>\n    <section class="box list small" aria-labelledby="hAcomp">\n      <div class="hd"><h2 id="hAcomp">Acompanhar</h2><a href="#funil">Abrir funil</a></div>\n      <ul>${acomp.slice(0, 5).map(v => { const t = tagOf(v) || ["Sem resposta", "t-sem"]; return `<li><a class="follow" href="#vaga-${esc(v.id)}">\n        <span class="l1"><span class="pill ${t[1]}">${t[0]}</span>${esc(quandoAcomp(v))}</span>\n        <b>${esc((v.empresa || "Empresa") + " \xB7 " + (v.vaga || "Vaga"))}</b><span class="t">${textoAcomp(v)}</span></a></li>`; }).join("")\n        || `<li class="follow muted">Nada pendente agora.</li>`}</ul>\n    </section>\n  </div>`;\n}\n\nconst catsCom = list => [["todas", "Todas", list.length], ["internacional", "Internacionais", list.filter(v => catOf(v) === "internacional").length], ["nacional", "Nacionais", list.filter(v => catOf(v) === "nacional").length]];\nconst segCat = cats => `<div class="seg" role="group" aria-label="Categoria">${cats.map(([k, l, n]) => `<button type="button" data-cat="${k}" aria-pressed="${cat === k}">${l} <span class="segn">${n}</span></button>`).join("")}</div>`;\nconst STATUS_COR = { "A candidatar": "#a3a8b5", "Precisa de v\xEDdeo": "#f0a46a", "Candidatura enviada": "#128EE0", "Entrevista": "#b99aff", "Teste": "#e0b53a", "Oferta": "#5fd08a", "Recusada": "#e07a72", "Vaga fechada": "#a3a8b5", "Desisti": "#d9b84a" };\nconst statusPill = s => s === "Precisa de v\xEDdeo" ? "t-video" : s === "Entrevista" ? "t-entrevista" : s === "Teste" ? "t-teste" : s === "Oferta" ? "t-cv" : s === "Candidatura enviada" ? "t-nova" : CLOSED.has(s) ? closedTag(s) : "";\n\nfunction todasView() {\n  const qq = q.trim().toLowerCase();\n  const porCat = vagas.filter(v => cat === "todas" || catOf(v) === cat);\n  const busca = porCat.filter(v => !qq || [v.empresa, v.vaga, v.obs].join(" ").toLowerCase().includes(qq));\n  const nSt = s => busca.filter(v => s === "todas" ? true : s === "andamento" ? !CLOSED.has(v.status) : v.status === s).length;\n  const outros = [...new Set(vagas.map(v => v.status).filter(s => s && !STATUSES.includes(s)))];\n  const chips = [["andamento", "Em andamento"], ["todas", "Todas"], ...STATUSES.concat(outros).map(s => [s, s])];\n  const lista = busca.filter(v => stF === "todas" ? true : stF === "andamento" ? !CLOSED.has(v.status) : v.status === stF)\n    .sort(ordem === "fit" ? (a, b) => (b.nota ?? -1) - (a.nota ?? -1) : ordem === "empresa" ? (a, b) => String(a.empresa || "").localeCompare(String(b.empresa || ""), "pt") : recentes);\n  const card = v => {\n    const url = safeUrl(v.link);\n    const datas = [v.adicionadaEm && "adicionada dia " + diaMes(v.adicionadaEm), v.dataCandidatura && "enviada dia " + diaMes(v.dataCandidatura), v.atualizadaEm && "atualizada dia " + diaMes(v.atualizadaEm)].filter(Boolean).join(" \xB7 ");\n    return `<article class="box tc">\n      <div class="top"><div class="ring" style="border-color:${fitCor(v.nota)}" title="Nota de fit">${fitTxt(v.nota)}</div>\n        <div style="flex:1"><div class="emp">${esc(v.empresa || "Empresa")}${ehNova(v) ? \' <span class="pill t-nova">Nova</span>\' : ""}</div>\n        <h3><a href="#vaga-${esc(v.id)}" style="color:inherit">${esc(v.vaga || "Vaga")}</a></h3></div></div>\n      <div class="chips"><span class="pill ${statusPill(v.status)}">${esc(v.status || "Sem status")}</span>${[catOf(v) === "nacional" ? "Nacional" : "Internacional", v.nivel, v.tipo, v.fonte].filter(Boolean).map(c => `<span class="pill">${esc(c)}</span>`).join("")}</div>\n      ${v.obs ? `<p class="obs">${esc(v.obs)}</p>` : ""}\n      <div class="foot"><span>${esc(datas)}</span><span class="lk">${url ? `<a href="${esc(url)}" target="_blank" rel="noopener">Abrir vaga \u2197</a>` : ""}<a href="#vaga-${esc(v.id)}">Detalhes</a></span></div>\n    </article>`;\n  };\n  return `\n  <div class="fhead"><h1>Todas as vagas</h1>${segCat(catsCom(vagas))}</div>\n  <div class="stchips" role="group" aria-label="Status">${chips.map(([k, l]) => { const n = nSt(k); return `<button type="button" data-st="${esc(k)}" aria-pressed="${stF === k}">${STATUS_COR[k] ? `<i class="dot" style="background:${STATUS_COR[k]}"></i>` : ""}${esc(l)} <span class="segn">${n}</span></button>`; }).join("")}</div>\n  <div class="fhead">\n    <label class="search"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5e6372" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><span class="sr">Buscar</span><input id="q" type="search" placeholder="Buscar empresa, vaga ou observa\xE7\xE3o" value="${esc(q)}"></label>\n    <label class="ordsel"><span class="sr">Ordenar</span><select id="ordem">${[["recentes", "Mais recentes primeiro"], ["fit", "Maior fit primeiro"], ["empresa", "Empresa (A\u2013Z)"]].map(([k, l]) => `<option value="${k}"${ordem === k ? " selected" : ""}>${l}</option>`).join("")}</select></label>\n  </div>\n  ${lista.length ? `<div class="tgrid">${lista.map(card).join("")}</div>` : `<div class="empty">Nenhuma vaga com esses filtros.</div>`}`;\n}\n\nfunction funilView() {\n  const qq = q.trim().toLowerCase();\n  const base = ativas().filter(v => cat === "todas" || catOf(v) === cat)\n    .filter(v => !qq || [v.empresa, v.vaga, v.obs].join(" ").toLowerCase().includes(qq));\n  const cols = porEtapa(base).map(l => l.sort((a, b) => (b.nota ?? -1) - (a.nota ?? -1)));\n  const arq = vagas.filter(v => CLOSED.has(v.status)).sort((a, b) => (Date.parse(b.atualizadaEm) || 0) - (Date.parse(a.atualizadaEm) || 0));\n  const n = s => arq.filter(v => v.status === s).length;\n  const cats = catsCom(ativas());\n  const kc = v => { const t = tagOf(v); return `<a class="kc" href="#vaga-${esc(v.id)}" draggable="${canWrite}" data-id="${esc(v.id)}">\n    <span class="t"><span class="fit ${fitCls(v.nota)}" style="width:32px;height:32px;font-size:12px">${fitTxt(v.nota)}</span>\n    <span><span class="emp">${esc(v.empresa || "Empresa")}</span><b>${esc(v.vaga || "Vaga")}</b></span></span>\n    <span class="m">${t ? `<span class="pill ${t[1]}">${t[0]}</span>` : ""}${esc(v.status === "Candidatura enviada" ? quando(v.dataCandidatura, "enviada") : quando(v.adicionadaEm, "adicionada"))}</span></a>`; };\n  return `\n  <div class="fhead"><h1>Funil</h1>\n    ${segCat(cats)}\n    <label class="search"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5e6372" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><span class="sr">Buscar</span><input id="q" type="search" placeholder="Buscar empresa ou vaga" value="${esc(q)}"></label>\n  </div>\n  <div class="box ftabs" role="tablist" aria-label="Etapas">${STAGES.map((s, i) => `<button type="button" role="tab" data-tab="${i}" aria-selected="${ftab === i}"><b>${cols[i].length}</b><span>${s.nome === "Em processo" ? "Processo" : s.nome}</span></button>`).join("")}</div>\n  <div class="board">${STAGES.map((s, i) => `<section class="col${ftab === i ? " on" : ""}" data-stage="${i}" aria-label="${s.nome}">\n      <div class="ch"><i class="dot" style="width:10px;height:10px;border-radius:50%;background:${s.cor}"></i><h2>${s.nome}</h2><span>${cols[i].length}</span></div>\n      ${cols[i].map(kc).join("") || `<div class="empty">Nenhuma por enquanto</div>`}\n    </section>`).join("")}</div>\n  <p class="hint">${canWrite ? "No computador, arraste um card para outra coluna para mudar a etapa. No celular, mude a etapa na p\xE1gina da vaga." : "Abra em claude.ai para mudar as etapas."}</p>\n  <section class="box arq" data-open="${arqOpen}" aria-labelledby="hArq">\n    <h2 id="hArq"><button type="button" data-act="arq" aria-expanded="${arqOpen}">\n      ${svg(\'<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v10h14V9M10 13h4"/>\')}\n      <span style="flex:1">Arquivadas <span class="muted">${arq.length}</span><small>${n("Recusada")} recusadas \xB7 ${n("Vaga fechada")} vagas fechadas \xB7 ${n("Desisti")} desist\xEAncias</small></span>${CHEV}</button></h2>\n    ${arqOpen ? `<ul style="list-style:none;margin:0;padding:0">${(arqAll ? arq : arq.slice(0, 5)).map(v => `<li>\n        <a href="#vaga-${esc(v.id)}"><b>${esc(v.vaga || "Vaga")}</b> <span>\xB7 ${esc(v.empresa || "")}</span></a>\n        <span class="pill ${closedTag(v.status)}">${esc(v.status)}</span>\n        ${canWrite ? `<button class="btn" type="button" data-act="voltar" data-id="${esc(v.id)}" style="color:var(--b600);min-height:40px;font-size:13px">Voltar para o funil</button>` : ""}</li>`).join("") || `<li class="muted">Nenhuma vaga arquivada.</li>`}</ul>\n      ${arq.length > 5 ? `<p class="more">${arqAll ? "Mostrando todas." : "Mostrando as 5 mais recentes."} <button class="btn ghost" type="button" data-act="arqall" style="min-height:40px;padding:6px 4px">${arqAll ? "Mostrar menos" : "Ver todas as " + arq.length}</button></p>` : ""}` : ""}\n  </section>`;\n}\n\nfunction vagaView(id) {\n  const v = vagas.find(x => x.id === id);\n  if (!v) return `<a class="back" href="#funil">\u2039 Funil</a><div class="empty">${loaded ? "Essa vaga n\xE3o est\xE1 mais no painel." : "Carregando a vaga\u2026"}</div>`;\n  const st = stageOf(v.status), fechada = st === -1;\n  const url = safeUrl(v.link);\n  const cv = v.cv && v.cv.en && v.cv.pt ? v.cv : null;\n  const hist = [\n    v.atualizadaEm && { t: "Atualizada: " + v.status, d: fmtData(v.atualizadaEm) },\n    v.dataCandidatura && { t: "Candidatura enviada", d: fmtData(v.dataCandidatura) },\n    cv && cv.geradoEm && { t: "CV adaptado gerado", d: fmtData(cv.geradoEm) },\n    v.adicionadaEm && { t: v.origem === "manual" ? "Adicionada por voc\xEA" : "Encontrada na busca autom\xE1tica", d: fmtData(v.adicionadaEm) + (v.fonte ? " \xB7 " + v.fonte : "") },\n  ].filter(Boolean);\n  const dis = canWrite ? "" : " disabled";\n  return `\n  <a class="back" href="#funil">${svg(\'<path d="M15 6l-6 6 6 6"/>\', 16)}Voltar ao funil</a>\n  <div class="vgrid">\n    <div class="l">\n      <section class="box pad">\n        <div class="vtop"><div class="ring" style="border-color:${fitCor(v.nota)}">${fitTxt(v.nota)}<small>fit</small></div>\n          <div><div class="emp">${esc(v.empresa || "Empresa")}</div><h1>${esc(v.vaga || "Vaga")}</h1></div></div>\n        <div class="chips">${[catOf(v) === "nacional" ? "Nacional" : "Internacional", v.nivel, v.tipo, v.fonte ? "via " + v.fonte : null].filter(Boolean).map(c => `<span class="pill">${esc(c)}</span>`).join("")}\n          ${fechada ? `<span class="pill ${closedTag(v.status)}">Arquivada \xB7 ${esc(v.status)}</span>` : ""}</div>\n        <div><div class="lab" style="margin-bottom:8px">Etapa</div>\n          <ol class="steps" aria-label="Etapa da candidatura">${STAGES.map((s, i) => `<li><button type="button" data-act="etapa" data-id="${esc(v.id)}" data-i="${i}" class="${i === st ? "atual" : i < st ? "feita" : ""}"${i === st ? \' aria-current="step"\' : ""}${dis}>${s.nome}<small>${s.sub}</small></button></li>`).join("")}</ol></div>\n        <label class="field">Status detalhado<select data-act="status" data-id="${esc(v.id)}"${dis}>${STATUSES.map(s => `<option${s === v.status ? " selected" : ""}>${s}</option>`).join("")}${STATUSES.includes(v.status) ? "" : `<option selected>${esc(v.status)}</option>`}</select></label>\n        <div class="acts">\n          ${url ? `<a class="btn" href="${esc(url)}" target="_blank" rel="noopener">Abrir vaga \u2197</a>` : ""}\n          ${st === 0 ? `<button class="btn primary" type="button" data-act="enviada" data-id="${esc(v.id)}"${dis}>Marcar como enviada</button>` : ""}\n          ${fechada ? `<button class="btn" type="button" data-act="voltar" data-id="${esc(v.id)}"${dis}>Voltar para o funil</button>` : `<button class="btn ghost" type="button" data-act="arqmenu"${dis} style="color:var(--muted)">Arquivar</button>`}\n        </div>\n        ${arqMenu && !fechada ? `<div class="arqopts"><span class="muted" style="font-size:13px">Arquivar como:</span>${["Recusada", "Vaga fechada", "Desisti"].map(s => `<button class="btn" type="button" data-act="arquivar" data-id="${esc(v.id)}" data-s="${s}" style="min-height:40px">${s}</button>`).join("")}</div>` : ""}\n      </section>\n      ${cv && cv.descricao ? `<section class="box pad"><h2 style="font-size:18px">Descri\xE7\xE3o da vaga</h2><div class="desc">${esc(cv.descricao)}</div></section>` : ""}\n      <section class="box pad"><label class="field" for="obs">Minhas notas</label>\n        <textarea id="obs" data-id="${esc(v.id)}" rows="4" placeholder="Contato do recrutador, perguntas para a entrevista, pretens\xE3o\u2026" style="font-size:15px;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:10px 12px;resize:vertical"${dis}>${esc(v.obs || "")}</textarea>\n        <span class="muted" style="font-size:12px">Salva quando voc\xEA sai do campo.</span></section>\n    </div>\n    <div class="r">\n      <section class="box pad">\n        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h2 style="font-size:18px">CV para esta vaga</h2>\n          <span class="pill ${cv ? "t-cv" : ""}">${cv ? "Pronto \xB7 " + fmtData(cv.geradoEm) : "Ainda n\xE3o gerado"}</span></div>\n        <button class="btn ${cv ? "" : "primary"}" type="button" data-act="cv" data-id="${esc(v.id)}">${cv ? "Ver e baixar os PDFs" : "Gerar CV para esta vaga"}</button>\n        ${cv && Array.isArray(cv.keywords) && cv.keywords.length ? `<div><div class="lab" style="margin-bottom:6px">Palavras da vaga que o CV cobre</div><div class="kw">${cv.keywords.slice(0, 16).map(k => `<span>${esc(k)}</span>`).join("")}</div></div>` : ""}\n        ${cv && Array.isArray(cv.mudancas) && cv.mudancas.length ? `<div><div class="lab" style="margin-bottom:6px">O que mudou em rela\xE7\xE3o ao CV base</div><ul style="margin:0;padding-left:18px;color:var(--muted);font-size:13px">${cv.mudancas.slice(0, 6).map(m => `<li>${esc(m)}</li>`).join("")}</ul></div>` : ""}\n        ${!cv ? `<p class="muted" style="margin:0;font-size:13px">Gera uma vers\xE3o em portugu\xEAs e outra em ingl\xEAs (ATS), usando s\xF3 o que est\xE1 no seu curr\xEDculo.</p>` : ""}\n      </section>\n      <section class="box pad"><h2 style="font-size:18px">Hist\xF3rico</h2>\n        <ol class="hist">${hist.map(h => `<li><i></i><div>${esc(h.t)}<span>${esc(h.d)}</span></div></li>`).join("")}</ol></section>\n    </div>\n  </div>`;\n}\n\n// ---- Meu curr\xEDculo: base edit\xE1vel, guardada no painel (cole\xE7\xE3o "perfil", documento "cv") ----\nlet cvDraft = null, cvDoc = null, cvSaveT = null, cvSaveState = "", cvUndo = null, cvArquivo = "", cvAiBusy = false, cvAiMsg = "";\nconst NIVEIS = { pt: ["B\xE1sico", "Intermedi\xE1rio", "Avan\xE7ado", "Fluente", "Profissional", "Nativo"], en: ["Basic", "Intermediate", "Advanced", "Fluent", "Professional", "Native"] };\nconst clone = o => JSON.parse(JSON.stringify(o));\nfunction cvEnsureDraft() {\n  if (cvDraft || typeof CV_BASE === "undefined") return;\n  cvDraft = { pt: clone(CV_BASE.pt), en: clone(CV_BASE.en), focos: clone(CV_FOCOS) };\n}\nfunction cvApplyToBase(d) {\n  if (typeof CV_BASE === "undefined" || !d) return;\n  ["pt", "en"].forEach(l => { if (d[l]) CV_BASE[l] = clone(d[l]); if (d.focos && Array.isArray(d.focos[l])) CV_FOCOS[l] = clone(d.focos[l]); });\n}\nfunction cvFromSaved(saved) {\n  if (!saved || !saved.pt || !saved.en) return;\n  cvApplyToBase(saved);\n  cvDraft = { pt: clone(saved.pt), en: clone(saved.en), focos: clone(saved.focos || CV_FOCOS) };\n}\nfunction cvSave(now) {\n  clearTimeout(cvSaveT);\n  cvSaveState = "Salvando\u2026"; cvPill();\n  cvSaveT = setTimeout(async () => {\n    cvApplyToBase(cvDraft);\n    try { await api("/api/perfil", { method: "PUT", body: JSON.stringify({ pt: cvDraft.pt, en: cvDraft.en, focos: cvDraft.focos }) }); cvSaveState = "Salvo"; }\n    catch (e) { cvSaveState = "N\xE3o salvou"; toast("N\xE3o deu para salvar o curr\xEDculo."); }\n    cvPill();\n  }, now ? 0 : 700);\n}\nfunction cvPill() { const p = $("cvPill"); if (p) { p.textContent = cvSaveState || "Salvo automaticamente"; p.className = "pill " + (cvSaveState === "N\xE3o salvou" ? "t-sem" : "t-cv"); } }\nconst linhas = s => String(s || "").split("\\n").map(x => x.trim()).filter(Boolean);\nfunction cvUrl(t) { t = String(t || "").trim(); if (!t) return ""; if (/@/.test(t) && !/^https?:/i.test(t)) return "mailto:" + t; return /^https?:\\/\\//i.test(t) ? t : "https://" + t; }\nfunction cvSet(path, value) {\n  const B = cvDraft[cvLang], p = path.split(".");\n  if (p[0] === "summary") B.summary = String(value).split(/\\n\\s*\\n/).map(x => x.replace(/\\s+/g, " ").trim()).filter(Boolean);\n  else if (p[0] === "development") B.development = linhas(value);\n  else if (p[0] === "contacts") { const c = B.contacts[+p[1]]; c[p[2]] = value; if (p[2] === "text") c.url = cvUrl(value); }\n  else if (p[0] === "jobs" && p[2] === "bullets") B.jobs[+p[1]].bullets = linhas(value);\n  else if (p[0] === "lang") { const [n, nv] = (B.languages[+p[1]] || ":").split(":").map(x => x.trim()); B.languages[+p[1]] = p[2] === "nome" ? `${value}: ${nv || ""}` : `${n || ""}: ${value}`; }\n  else if (p.length === 3) B[p[0]][+p[1]][p[2]] = value;\n  else B[p[0]] = value;\n  cvSave();\n}\nconst cvIn = (path, val, ph, extra = "") => `<input data-cv="${path}" value="${esc(val)}" placeholder="${esc(ph)}"${extra}>`;\nconst cvTa = (path, val, ph, rows = 3) => `<textarea data-cv="${path}" rows="${rows}" placeholder="${esc(ph)}">${esc(val)}</textarea>`;\nconst ADDBTN = (act, label) => `<button class="addrow" type="button" data-cva="${act}">${svg(\'<path d="M12 5v14M5 12h14"/>\', 18)}${label}</button>`;\nconst DEL = (act, i, label) => `<button class="btn ghost danger" type="button" data-cva="${act}" data-i="${i}" aria-label="${label}">${svg(\'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>\', 16)}Remover</button>`;\nfunction cvChips(lista, act, ph) {\n  return `<ul class="chiplist">${lista.map((t, i) => `<li>${esc(t)}<button type="button" data-cva="${act}-del" data-i="${i}" aria-label="Remover ${esc(t)}">\u2715</button></li>`).join("")}</ul>\n    <div class="chipadd"><input data-cvadd="${act}" placeholder="${esc(ph)}" aria-label="${esc(ph)}"><button class="btn primary" type="button" data-cva="${act}-add" aria-label="${esc(ph)}">+</button></div>`;\n}\n\nfunction cvView() {\n  cvEnsureDraft();\n  if (!cvDraft) return `<div class="hello"><h1>Meu curr\xEDculo</h1></div><div class="empty">Carregando o curr\xEDculo\u2026</div>`;\n  const B = cvDraft[cvLang], F = cvDraft.focos[cvLang], pt = cvLang === "pt";\n  const sec = (k, titulo, resumo, corpo) => `<section class="box acc" data-open="${!!accOpen[k]}"><h2><button type="button" data-acc="${k}" aria-expanded="${!!accOpen[k]}"><span style="flex:1">${titulo}<small>${esc(resumo)}</small></span>${CHEV}</button></h2>${accOpen[k] ? `<div class="in">${corpo}</div>` : ""}</section>`;\n  const nSkills = B.skills.reduce((n, g) => n + g.items.length, 0);\n  const conta = (n, um, varios) => n + " " + (n === 1 ? um : varios);\n  return `\n  <div class="hello" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px">\n    <div><h1>Meu curr\xEDculo</h1><p>Monte aqui a base de todos os CVs adaptados. A IA s\xF3 usa o que est\xE1 nesta p\xE1gina: destaca e reordena, n\xE3o inventa.</p></div>\n    <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center"><span class="pill t-cv" id="cvPill">${esc(cvSaveState || "Salvo automaticamente")}</span>\n    <div class="seg" role="group" aria-label="Idioma">${[["pt", "Portugu\xEAs"], ["en", "English"]].map(([k, l]) => `<button type="button" data-lang="${k}" aria-pressed="${cvLang === k}">${l}</button>`).join("")}</div></div>\n  </div>\n  <div class="vgrid cvedit">\n    <div class="l" style="gap:12px">\n      ${!pt ? `<div class="box pad" style="flex-direction:row;flex-wrap:wrap;align-items:center;gap:12px"><span class="muted" style="flex:1 1 260px;font-size:13px">A vers\xE3o em ingl\xEAs \xE9 separada e vai no CV para vagas internacionais (ATS).</span><button class="btn" type="button" data-cva="traduzir"${cvAiBusy ? " disabled" : ""}>Atualizar a partir do portugu\xEAs com IA</button></div>` : ""}\n      ${sec("dados", pt ? "Dados pessoais" : "Personal details", B.name, `\n        <div class="grid2">\n          <label class="field">${pt ? "Nome completo" : "Full name"}${cvIn("name", B.name, "Seu nome")}</label>\n          <label class="field">${pt ? "T\xEDtulo profissional" : "Headline"}${cvIn("headline", B.headline, "Ex.: Designer S\xEAnior | Brand Designer")}</label>\n          ${B.contacts.map((c, i) => `<label class="field">${esc(c.label)}${cvIn(`contacts.${i}.text`, c.text, c.label)}</label>`).join("")}\n          <label class="field">${pt ? "Disponibilidade" : "Availability"}${cvIn("availability", B.availability, pt ? "Ex.: Dispon\xEDvel para remoto" : "Ex.: Remote-ready")}</label>\n        </div>\n        <label class="field">${pt ? "Resumo profissional (um par\xE1grafo por bloco)" : "Professional summary (one paragraph per block)"}${cvTa("summary", B.summary.join("\\n\\n"), "Duas ou tr\xEAs frases sobre quem voc\xEA \xE9", 6)}</label>`)}\n      ${sec("exp", pt ? "Experi\xEAncias" : "Experience", conta(B.jobs.length, pt ? "experi\xEAncia" : "role", pt ? "experi\xEAncias" : "roles"), B.jobs.map((j, i) => `\n        <div class="item">\n          <div class="grid2">\n            <label class="field">${pt ? "Cargo" : "Role"}${cvIn(`jobs.${i}.role`, j.role, "Ex.: Designer S\xEAnior")}</label>\n            <label class="field">${pt ? "Empresa" : "Company"}${cvIn(`jobs.${i}.company`, j.company, "Nome da empresa")}</label>\n            <label class="field">${pt ? "\xC1rea" : "Team"}${cvIn(`jobs.${i}.dept`, j.dept || "", "Ex.: Marketing")}</label>\n            <label class="field">${pt ? "Per\xEDodo" : "Dates"}${cvIn(`jobs.${i}.dates`, j.dates, "Ex.: Mar 2022 \u2013 Atual")}</label>\n          </div>\n          <label class="field">${pt ? "O que voc\xEA fez e conquistou (uma linha por item)" : "What you did (one line per bullet)"}${cvTa(`jobs.${i}.bullets`, j.bullets.join("\\n"), "Projetos, resultados, ferramentas", 4)}</label>\n          <div style="display:flex;justify-content:flex-end">${DEL("job-del", i, "Remover experi\xEAncia")}</div>\n        </div>`).join("") + ADDBTN("job-add", pt ? "Adicionar experi\xEAncia" : "Add role"))}\n      ${sec("form", pt ? "Forma\xE7\xE3o" : "Education", conta(B.education.length, pt ? "forma\xE7\xE3o" : "degree", pt ? "forma\xE7\xF5es" : "degrees") + " \xB7 " + conta(B.development.length, pt ? "curso" : "course", pt ? "cursos" : "courses"), B.education.map((e, i) => `\n        <div class="item"><div class="grid2">\n          <label class="field">${pt ? "Curso" : "Degree"}${cvIn(`education.${i}.title`, e.title, "Ex.: Design Gr\xE1fico")}</label>\n          <label class="field">${pt ? "Institui\xE7\xE3o e per\xEDodo" : "School and dates"}${cvIn(`education.${i}.detail`, e.detail, "Ex.: Universidade | 2018 \u2013 2022")}</label>\n        </div><div style="display:flex;justify-content:flex-end">${DEL("edu-del", i, "Remover forma\xE7\xE3o")}</div></div>`).join("") + ADDBTN("edu-add", pt ? "Adicionar forma\xE7\xE3o" : "Add degree") +\n        `<label class="field">${pt ? "Cursos e desenvolvimento (um por linha)" : "Courses (one per line)"}${cvTa("development", B.development.join("\\n"), "Ex.: Curso livre: UI/UX Design | 2026", 3)}</label>`)}\n      ${sec("skills", "Skills", conta(nSkills, "skill", "skills") + " \xB7 " + conta(B.skills.length, pt ? "grupo" : "group", pt ? "grupos" : "groups"), B.skills.map((g, gi) => `\n        <div class="item"><div style="display:flex;gap:8px;align-items:flex-end"><label class="field" style="flex:1">${pt ? "Grupo" : "Group"}${cvIn(`skills.${gi}.label`, g.label, "Ex.: Ferramentas")}</label>${DEL("grp-del", gi, "Remover grupo")}</div>\n        ${cvChips(g.items, "sk" + gi, pt ? "Nova skill" : "New skill")}</div>`).join("") + ADDBTN("grp-add", pt ? "Adicionar grupo de skills" : "Add skill group"))}\n      ${sec("focos", pt ? "Focos de cargo" : "Role focuses", conta(F.length, pt ? "foco de cargo" : "focus", pt ? "focos de cargo" : "focuses"), cvChips(F, "foco", pt ? "Novo foco de cargo" : "New focus") + `<p class="muted" style="margin:0;font-size:13px">${pt ? "O t\xEDtulo do CV adaptado escolhe um destes, conforme a vaga." : "The tailored CV headline picks one of these per job."}</p>`)}\n      ${sec("idi", pt ? "Idiomas" : "Languages", conta(B.languages.length, pt ? "idioma" : "language", pt ? "idiomas" : "languages"), B.languages.map((l, i) => { const [n, nv] = l.split(":").map(x => x.trim()); const opts = NIVEIS[cvLang].includes(nv) ? NIVEIS[cvLang] : [nv, ...NIVEIS[cvLang]].filter(Boolean); return `\n        <div class="langrow">${cvIn(`lang.${i}.nome`, n || "", pt ? "Idioma" : "Language", ` aria-label="${pt ? "Idioma" : "Language"}"`)}\n          <select data-cv="lang.${i}.nivel" aria-label="${pt ? "N\xEDvel" : "Level"}">${opts.map(o => `<option${o === nv ? " selected" : ""}>${esc(o)}</option>`).join("")}</select>\n          <button class="btn ghost danger" type="button" data-cva="lang-del" data-i="${i}" aria-label="Remover idioma">${svg(\'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>\', 16)}</button></div>`; }).join("") + ADDBTN("lang-add", pt ? "Adicionar idioma" : "Add language"))}\n    </div>\n    <div class="r">\n      <section class="box pad"><h2 style="font-size:18px">CV base</h2>\n        <p class="muted" style="margin:0;font-size:13px">O que voc\xEA preenche aqui vira o CV em portugu\xEAs e em ingl\xEAs. Cada vaga ganha uma vers\xE3o adaptada a partir dele.</p>\n        <button class="btn primary" type="button" data-cva="baixar-pt">Baixar CV base \xB7 PT</button>\n        <button class="btn" type="button" data-cva="baixar-en">Baixar CV base \xB7 EN</button>\n        <p class="muted" id="cvDlMsg" style="margin:0;font-size:12px"></p></section>\n      <section class="box pad"><h2 style="font-size:18px">J\xE1 tem um curr\xEDculo pronto?</h2>\n        <p class="muted" style="margin:0;font-size:13px">Envie o arquivo do seu CV e a IA preenche os campos ao lado, em portugu\xEAs e ingl\xEAs, para voc\xEA revisar.</p>\n        <label class="drop"><input type="file" id="cvFile" accept=".pdf,.docx,.txt" class="sr">\n          ${svg(\'<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>\', 28)}\n          <b>${esc(cvArquivo || "Enviar arquivo do curr\xEDculo")}</b><span>${cvArquivo ? "Clique para trocar o arquivo" : "PDF, Word (.docx) ou texto"}</span></label>\n        <button class="btn" type="button" data-cva="preencher" style="color:var(--b600);border-color:var(--b600)"${cvArquivo && !cvAiBusy ? "" : " disabled"}>${cvAiBusy ? "Lendo o curr\xEDculo\u2026" : "Preencher com IA"}</button>\n        ${cvAiMsg ? `<p class="muted" style="margin:0;font-size:13px" role="status">${esc(cvAiMsg)}</p>` : ""}\n        ${cvUndo ? `<button class="btn ghost" type="button" data-cva="desfazer">Desfazer o preenchimento</button>` : ""}\n      </section>\n    </div>\n  </div>`;\n}\n\nlet cvFileObj = null;\nasync function cvLoadScript(src) { return new Promise((ok, err) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = err; document.head.append(s); }); }\nasync function cvLerArquivo(f) {\n  const nome = f.name.toLowerCase();\n  if (nome.endsWith(".txt")) return await f.text();\n  if (nome.endsWith(".docx")) {\n    if (!window.mammoth) await cvLoadScript("https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js");\n    const r = await window.mammoth.extractRawText({ arrayBuffer: await f.arrayBuffer() }); return r.value;\n  }\n  if (nome.endsWith(".pdf")) {\n    if (!window.pdfjsLib) await cvLoadScript("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js");\n    window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";\n    const pdf = await window.pdfjsLib.getDocument({ data: await f.arrayBuffer() }).promise;\n    let out = "";\n    for (let i = 1; i <= Math.min(pdf.numPages, 8); i++) { const pg = await pdf.getPage(i); const tc = await pg.getTextContent(); out += tc.items.map(x => x.str).join(" ") + "\\n"; }\n    return out;\n  }\n  throw { code: "formato" };\n}\nconst CV_FORMATO = \'{"pt":{"name":"","headline":"","availability":"","contacts":[{"label":"","text":""}],"summary":[""],"jobs":[{"role":"","company":"","dept":"","dates":"","bullets":[""]}],"skills":[{"label":"","items":[""]}],"education":[{"title":"","detail":""}],"development":[""],"languages":["Idioma: N\xEDvel"]},"en":{mesmo formato, em ingl\xEAs},"focos":{"pt":[""],"en":[""]}}\';\nfunction cvNormaliza(r) {\n  const s = v => typeof v === "string" ? v.trim() : "";\n  const arr = (v, f) => Array.isArray(v) ? v.map(f).filter(Boolean) : [];\n  const lado = (o, base) => o && typeof o === "object" ? {\n    lang: base.lang, titles: base.titles,\n    name: s(o.name) || base.name, headline: s(o.headline) || base.headline, availability: s(o.availability),\n    contacts: arr(o.contacts, c => c && s(c.text) ? { label: s(c.label) || "Link", text: s(c.text), url: cvUrl(c.text) } : null),\n    summary: arr(o.summary, x => s(x) || null).slice(0, 3),\n    jobs: arr(o.jobs, (j, i) => j && (s(j.role) || s(j.company)) ? { id: "j" + Date.now().toString(36) + i, role: s(j.role), company: s(j.company), dept: s(j.dept), dates: s(j.dates), bullets: arr(j.bullets, x => s(x) || null).slice(0, 8) } : null).slice(0, 12),\n    skills: arr(o.skills, g => g && arr(g.items, x => s(x) || null).length ? { label: s(g.label) || "Skills", items: arr(g.items, x => s(x) || null) } : null),\n    education: arr(o.education, e => e && s(e.title) ? { title: s(e.title), detail: s(e.detail) } : null),\n    development: arr(o.development, x => s(x) || null), languages: arr(o.languages, x => s(x) || null),\n  } : null;\n  const pt = lado(r.pt, CV_BASE.pt), en = lado(r.en, CV_BASE.en);\n  if (!pt || !en || !pt.jobs.length) throw { code: "invalid_json" };\n  if (!pt.contacts.length) pt.contacts = clone(cvDraft.pt.contacts);\n  if (!en.contacts.length) en.contacts = clone(cvDraft.en.contacts);\n  const focos = r.focos && Array.isArray(r.focos.pt) && Array.isArray(r.focos.en) && r.focos.pt.length ? { pt: arr(r.focos.pt, x => s(x) || null).slice(0, 8), en: arr(r.focos.en, x => s(x) || null).slice(0, 8) } : clone(cvDraft.focos);\n  return { pt, en, focos };\n}\nasync function cvIa(body) {\n  const r = await fetch("/api/cv-ia", { method: "POST", credentials: "same-origin", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });\n  const data = await r.json().catch(() => ({}));\n  if (!r.ok) throw { code: data.error || String(r.status) };\n  return data.resultado;\n}\nasync function cvPreencher() {\n  if (!cvFileObj) return;\n  cvAiBusy = true; cvAiMsg = "Lendo o arquivo e organizando os campos. Leva uns 30 segundos."; render();\n  try {\n    const texto = (await cvLerArquivo(cvFileObj)).replace(/\\s+\\n/g, "\\n").slice(0, 20000);\n    if (texto.trim().length < 200) throw { code: "vazio" };\n    const r = await cvIa({ modo: "preencher", texto });\n    const novo = cvNormaliza(r);\n    cvUndo = clone(cvDraft); cvDraft = novo; accOpen = { dados: true, exp: true };\n    cvAiMsg = "Pronto: os campos foram preenchidos. Revise e ajuste o que precisar."; cvSave(true);\n  } catch (e) {\n    const c = e && e.code;\n    cvAiMsg = c === "login_required" ? "A IA s\xF3 funciona com o login do Cloudflare ativo." : c === "no_key" ? "A chave da API do Claude ainda n\xE3o foi configurada no Worker." : c === "rate_limited" ? "Limite de uso da API atingido. Tente daqui a pouco." :\n      c === "vazio" ? "N\xE3o deu para ler o texto do arquivo. Se for um PDF escaneado, tente o .docx." :\n      c === "formato" ? "Esse formato n\xE3o \xE9 aceito. Use PDF, .docx ou .txt." : "N\xE3o deu para preencher desta vez. Tente de novo.";\n  } finally { cvAiBusy = false; render(); }\n}\nasync function cvTraduzir() {\n  cvAiBusy = true; render(); toast("Traduzindo a partir do portugu\xEAs\u2026");\n  try {\n    const r = await cvIa({ modo: "traduzir", pt: cvDraft.pt, focos: cvDraft.focos.pt });\n    const n = cvNormaliza({ pt: cvDraft.pt, en: r.en, focos: { pt: cvDraft.focos.pt, en: r.focos && r.focos.en } });\n    cvUndo = clone(cvDraft); cvDraft.en = n.en; cvDraft.focos.en = n.focos.en.length ? n.focos.en : cvDraft.focos.en; cvSave(true); toast("Vers\xE3o em ingl\xEAs atualizada");\n  } catch (e) { toast(e && e.code === "no_key" ? "A chave da API do Claude n\xE3o est\xE1 configurada no Worker." : "N\xE3o deu para traduzir agora."); }\n  finally { cvAiBusy = false; render(); }\n}\nasync function cvBaixarBase(lang) {\n  const msg = $("cvDlMsg");\n  if (!window.jspdf || !window.jspdf.jsPDF) { if (msg) msg.textContent = "O gerador de PDF n\xE3o carregou. Recarregue a p\xE1gina."; return; }\n  cvApplyToBase(cvDraft);\n  const blob = cvPdf(window.jspdf.jsPDF, cvMerge(lang, null)).output("blob");\n  const filename = "CV-base-" + (lang === "pt" ? "PT" : "EN") + ".pdf";\n  const url = URL.createObjectURL(blob);\n  const link = document.createElement("a"); link.href = url; link.download = filename; document.body.append(link); link.click(); link.remove();\n  setTimeout(() => URL.revokeObjectURL(url), 5000);\n  if (msg) msg.textContent = filename + " baixado.";\n}\ndocument.addEventListener("input", ev => { const t = ev.target; if (t.dataset && t.dataset.cv && cvDraft) cvSet(t.dataset.cv, t.value); });\ndocument.addEventListener("change", ev => {\n  const t = ev.target;\n  if (t.tagName === "SELECT" && t.dataset && t.dataset.cv && cvDraft) cvSet(t.dataset.cv, t.value);\n  if (t.id === "cvFile" && t.files && t.files[0]) { cvFileObj = t.files[0]; cvArquivo = cvFileObj.name; cvAiMsg = ""; render(); }\n});\ndocument.addEventListener("keydown", ev => { if (ev.key === "Enter" && ev.target.dataset && ev.target.dataset.cvadd) { ev.preventDefault(); const b = ev.target.parentElement.querySelector("button"); if (b) b.click(); } });\ndocument.addEventListener("click", ev => {\n  const t = ev.target.closest("[data-cva]"); if (!t || !cvDraft) return;\n  const a = t.dataset.cva, i = Number(t.dataset.i), B = cvDraft[cvLang];\n  const chipAdd = (lista) => { const inp = t.parentElement.querySelector("input"); const v = inp.value.trim(); if (v) { lista.push(v); cvSave(); render(); } };\n  let m;\n  if (a === "job-add") { B.jobs.push({ id: "j" + Date.now().toString(36), role: "", company: "", dept: "", dates: "", bullets: [] }); cvSave(); render(); }\n  else if (a === "job-del") { if (confirmDel(B.jobs[i].role || "esta experi\xEAncia")) { B.jobs.splice(i, 1); cvSave(); render(); } }\n  else if (a === "edu-add") { B.education.push({ title: "", detail: "" }); cvSave(); render(); }\n  else if (a === "edu-del") { B.education.splice(i, 1); cvSave(); render(); }\n  else if (a === "grp-add") { B.skills.push({ label: cvLang === "pt" ? "Novo grupo" : "New group", items: [] }); cvSave(); render(); }\n  else if (a === "grp-del") { B.skills.splice(i, 1); cvSave(); render(); }\n  else if (a === "lang-add") { B.languages.push(cvLang === "pt" ? ": Intermedi\xE1rio" : ": Intermediate"); cvSave(); render(); }\n  else if (a === "lang-del") { B.languages.splice(i, 1); cvSave(); render(); }\n  else if (a === "foco-add") chipAdd(cvDraft.focos[cvLang]);\n  else if (a === "foco-del") { cvDraft.focos[cvLang].splice(i, 1); cvSave(); render(); }\n  else if ((m = a.match(/^sk(\\d+)-(add|del)$/))) { const g = B.skills[+m[1]]; if (m[2] === "add") chipAdd(g.items); else { g.items.splice(i, 1); cvSave(); render(); } }\n  else if (a === "preencher") cvPreencher();\n  else if (a === "traduzir") cvTraduzir();\n  else if (a === "desfazer") { cvDraft = cvUndo; cvUndo = null; cvAiMsg = "Preenchimento desfeito."; cvSave(true); render(); }\n  else if (a === "baixar-pt") cvBaixarBase("pt");\n  else if (a === "baixar-en") cvBaixarBase("en");\n});\nlet cvConfirm = null;\nfunction confirmDel(nome) { if (cvConfirm === nome) { cvConfirm = null; return true; } cvConfirm = nome; toast("Toque em Remover de novo para confirmar"); setTimeout(() => { cvConfirm = null; }, 4000); return false; }\n\nfunction render() {\n  const r = route();\n  renderNav(r);\n  const view = $("view");\n  const ae = document.activeElement, keepQ = ae && ae.id === "q", pos = keepQ ? ae.selectionStart : 0;\n  if (!loaded && r.name !== "curriculo") { renderNavOnly(); return; }\n  view.innerHTML = r.name === "funil" ? funilView() : r.name === "todas" ? todasView() : r.name === "vaga" ? vagaView(r.id) : r.name === "curriculo" ? cvView() : homeView();\n  if (keepQ && $("q")) { $("q").focus(); try { $("q").setSelectionRange(pos, pos); } catch (e) {} }\n}\nfunction renderNavOnly() { /* mant\xE9m o aviso de carregamento at\xE9 o painel conectar */ }\n\nasync function api(path, opts = {}) {\n  const r = await fetch(path, { ...opts, headers: { "content-type": "application/json", ...(opts.headers || {}) }, credentials: "same-origin" });\n  if (!r.ok) throw new Error(String(r.status));\n  return r.json();\n}\nasync function refresh() {\n  const ed = document.activeElement && document.activeElement.closest && document.activeElement.closest(".cvedit");\n  try { const data = await api("/api/vagas"); vagas = data.vagas || []; loaded = true; if (!ed) render(); }\n  catch (e) { if (!loaded) $("view").innerHTML = `<div class="empty"><strong>N\xE3o deu para carregar as vagas</strong><br>Recarregue a p\xE1gina. Se continuar, a sess\xE3o de login pode ter expirado.</div>`; }\n}\nasync function carregarPerfil() {\n  try { const d = await api("/api/perfil"); if (d && d.cv) { cvFromSaved(d.cv); if (route().name === "curriculo") render(); } } catch (e) {}\n}\nasync function salvar(v, patch, msg) {\n  const antes = { ...v };\n  Object.assign(v, patch, { atualizadaEm: new Date().toISOString() }); render();\n  try { await api("/api/vagas/" + encodeURIComponent(v.id), { method: "PATCH", body: JSON.stringify(patch) }); if (msg) toast(msg); }\n  catch (e) { Object.keys(v).forEach(k => delete v[k]); Object.assign(v, antes); render(); toast("N\xE3o deu para salvar. Tente de novo."); }\n}\nfunction setStatus(v, status, extra) {\n  if (!v || status === v.status) return;\n  const patch = { status, ...(extra || {}) };\n  if (status === "Candidatura enviada" && !v.dataCandidatura) patch.dataCandidatura = hoje();\n  if (CLOSED.has(status) && !CLOSED.has(v.status)) patch.statusAnterior = v.status;\n  return salvar(v, patch, `${v.empresa || "Vaga"}: ${status}`);\n}\nconst byId = id => vagas.find(v => v.id === id);\n\ndocument.addEventListener("click", ev => {\n  const t = ev.target.closest("[data-act],[data-cat],[data-tab],[data-acc],[data-lang],[data-st]");\n  if (!t) return;\n  if (t.dataset.st) { stF = t.dataset.st; render(); return; }\n  if (t.dataset.tab != null) { ftab = Number(t.dataset.tab); if (t.tagName === "BUTTON" || location.hash === "#funil") render(); return; }\n  if (t.dataset.cat) { cat = t.dataset.cat; try { localStorage.setItem("pv-cat", cat); } catch (e) {} render(); return; }\n  if (t.dataset.acc) { accOpen[t.dataset.acc] = !accOpen[t.dataset.acc]; render(); return; }\n  if (t.dataset.lang) { cvLang = t.dataset.lang; render(); return; }\n  const v = byId(t.dataset.id);\n  switch (t.dataset.act) {\n    case "add": $("form").reset(); $("fStatus").value = "A candidatar"; if (cat !== "todas") $("fCat").value = cat; $("dlg").showModal(); break;\n    case "aceitar": if (v) salvar(v, { vista: true }, "Foi para a Triagem"); break;\n    case "descartar": if (v) setStatus(v, "Desisti", { vista: true }); break;\n    case "arq": arqOpen = !arqOpen; render(); break;\n    case "arqall": arqAll = !arqAll; render(); break;\n    case "voltar": if (v) setStatus(v, v.statusAnterior && !CLOSED.has(v.statusAnterior) ? v.statusAnterior : "A candidatar"); break;\n    case "etapa": if (v) { const i = Number(t.dataset.i); if (stageOf(v.status) !== i) setStatus(v, STAGES[i].status); } break;\n    case "enviada": if (v) setStatus(v, "Candidatura enviada"); break;\n    case "arqmenu": arqMenu = !arqMenu; render(); break;\n    case "arquivar": if (v) { arqMenu = false; setStatus(v, t.dataset.s); } break;\n    case "cv": if (v && typeof openCv === "function") openCv(v); break;\n  }\n});\ndocument.addEventListener("change", ev => {\n  const t = ev.target;\n  if (t.id === "ordem") { ordem = t.value; render(); return; }\n  if (t.dataset && t.dataset.act === "status") { const v = byId(t.dataset.id); if (v) setStatus(v, t.value); }\n  if (t.id === "obs") { const v = byId(t.dataset.id); if (v && (v.obs || "") !== t.value.trim()) salvar(v, { obs: t.value.trim() || null }, "Notas salvas"); }\n});\ndocument.addEventListener("input", ev => { if (ev.target.id === "q") { q = ev.target.value; render(); } });\nlet dragId = null;\ndocument.addEventListener("dragstart", ev => { const c = ev.target.closest && ev.target.closest(".kc"); if (c) { dragId = c.dataset.id; ev.dataTransfer.effectAllowed = "move"; try { ev.dataTransfer.setData("text/plain", dragId); } catch (e) {} } });\ndocument.addEventListener("dragover", ev => { const c = ev.target.closest && ev.target.closest(".col"); if (c && dragId) { ev.preventDefault(); document.querySelectorAll(".col.drop").forEach(x => x !== c && x.classList.remove("drop")); c.classList.add("drop"); } });\ndocument.addEventListener("dragleave", ev => { const c = ev.target.closest && ev.target.closest(".col"); if (c && !c.contains(ev.relatedTarget)) c.classList.remove("drop"); });\ndocument.addEventListener("drop", ev => { const c = ev.target.closest && ev.target.closest(".col"); if (c && dragId) { ev.preventDefault(); c.classList.remove("drop"); const v = byId(dragId); const i = Number(c.dataset.stage); if (v && stageOf(v.status) !== i) setStatus(v, STAGES[i].status); } dragId = null; });\ndocument.addEventListener("dragend", () => { dragId = null; document.querySelectorAll(".col.drop").forEach(x => x.classList.remove("drop")); });\nwindow.addEventListener("hashchange", () => { arqMenu = false; render(); window.scrollTo(0, 0); });\n\nSTATUSES.filter(s => !CLOSED.has(s)).forEach(s => { const o = el("option", null, s); o.value = s; $("fStatus").append(o); });\n$("cancelBtn").onclick = () => $("dlg").close();\n$("cancelX").onclick = () => $("dlg").close();\n$("form").addEventListener("submit", async ev => {\n  ev.preventDefault();\n  const notaRaw = $("fNota").value;\n  const data = {\n    empresa: $("fEmpresa").value.trim(), vaga: $("fVaga").value.trim(), link: $("fLink").value.trim() || null,\n    nivel: $("fNivel").value.trim() || null, tipo: $("fTipo").value.trim() || null, fonte: $("fFonte").value.trim() || null,\n    nota: notaRaw === "" ? null : Math.max(0, Math.min(100, Math.round(Number(notaRaw)))),\n    status: $("fStatus").value || "A candidatar", obs: $("fObs").value.trim() || null,\n    dataCandidatura: $("fStatus").value === "Candidatura enviada" ? hoje() : null,\n    categoria: $("fCat").value,\n  };\n  $("saveBtn").disabled = true;\n  try { const r = await api("/api/vagas", { method: "POST", body: JSON.stringify(data) }); $("dlg").close(); toast("Vaga adicionada"); await refresh(); if (r && r.id) location.hash = "vaga-" + r.id; }\n  catch (e) { toast("N\xE3o deu para salvar a vaga."); }\n  finally { $("saveBtn").disabled = false; }\n});\n\nrender();\n<\/script>\n<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"><\/script>\n<script src="/cv-core.js"><\/script>\n<script>\n// Gerador de CV no painel do Cloudflare: a IA roda no Worker (/api/cv), o PDF \xE9 gerado no navegador.\nlet cvVaga = null, cvAtual = null, cvCtrl = null;\n\nfunction cvSlug(s) { return String(s || "vaga").normalize("NFD").replace(/[\u0300-\u036F]/g, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "vaga"; }\n\nfunction cvUpdateUi() {\n  const pronto = !!cvAtual;\n  $("cvModo").textContent = pronto\n    ? "Vers\xE3o adaptada a esta vaga, gerada em " + fmtData(cvAtual.geradoEm) + "."\n    : "Ainda sem adapta\xE7\xE3o: os bot\xF5es abaixo baixam o seu CV original.";\n  const box = $("cvPrev"); box.replaceChildren();\n  box.hidden = !pronto;\n  if (!pronto) return;\n  const en = cvMerge("en", cvAtual.en), pt = cvMerge("pt", cvAtual.pt);\n  box.append(el("h3", null, "Pr\xE9via"));\n  box.append(el("p", "cvh", pt.headline), el("p", null, pt.summary[0]));\n  box.append(el("p", "cvh", en.headline), el("p", null, en.summary[0]));\n  if (Array.isArray(cvAtual.mudancas) && cvAtual.mudancas.length) {\n    box.append(el("h3", null, "O que mudou"));\n    const ul = el("ul"); cvAtual.mudancas.slice(0, 8).forEach(m => ul.append(el("li", null, String(m)))); box.append(ul);\n  }\n  if (Array.isArray(cvAtual.keywords) && cvAtual.keywords.length) {\n    box.append(el("h3", null, "Palavras-chave da vaga que o CV cobre"));\n    const kw = el("div", "meta"); cvAtual.keywords.slice(0, 16).forEach(k => kw.append(el("span", null, String(k)))); box.append(kw);\n  }\n}\n\nfunction openCv(v) {\n  cvVaga = v; cvAtual = v.cv && v.cv.en && v.cv.pt ? v.cv : null;\n  $("cvEmpresa").textContent = (v.empresa || "Empresa") + " \xB7 " + (v.vaga || "Vaga");\n  $("cvDesc").value = (v.cv && v.cv.descricao) || "";\n  $("cvStatus").textContent = ""; $("cvStatus").className = "cvstatus";\n  $("cvGerar").textContent = cvAtual ? "Gerar de novo" : "Adaptar CV \xE0 vaga";\n  $("cvParar").hidden = true; $("cvGerar").disabled = false;\n  cvUpdateUi();\n  $("cvdlg").showModal();\n}\n\nasync function cvGerar() {\n  if (!cvVaga) return;\n  const v = cvVaga, desc = $("cvDesc").value.trim().slice(0, 8000);\n  cvCtrl = new AbortController();\n  $("cvGerar").disabled = true; $("cvParar").hidden = false;\n  const st = $("cvStatus"); st.className = "cvstatus"; st.textContent = "Adaptando o CV \xE0 vaga\u2026 isso leva uns 30 a 60 segundos.";\n  try {\n    const r = await fetch("/api/cv", {\n      method: "POST", credentials: "same-origin", signal: cvCtrl.signal,\n      headers: { "content-type": "application/json" },\n      body: JSON.stringify({ id: v.id, descricao: desc }),\n    });\n    const data = await r.json().catch(() => ({}));\n    if (!r.ok) throw { code: data.error || String(r.status) };\n    cvAtual = data.cv;\n    v.cv = cvAtual;\n    st.textContent = "Pronto. Baixe as vers\xF5es abaixo.";\n    $("cvGerar").textContent = "Gerar de novo";\n    cvUpdateUi();\n    render();\n  } catch (e) {\n    const c = e && (e.code || e.name);\n    st.className = "cvstatus err";\n    st.textContent = c === "AbortError" ? "Gera\xE7\xE3o interrompida." :\n      c === "login_required" ? "O gerador s\xF3 funciona com o login do Cloudflare ativado no painel." :\n      c === "no_key" ? "A chave da API do Claude ainda n\xE3o foi configurada no Worker." :\n      c === "sem_perfil" ? "Primeiro coloque o seu curr\xEDculo em \u201CMeu curr\xEDculo\u201D e salve." :\n      c === "rate_limited" ? "Limite de uso da API atingido por agora. Tente de novo daqui a pouco." :\n      c === "api_auth" ? "A chave da API do Claude foi recusada. Confira o segredo ANTHROPIC_API_KEY no Worker." :\n      "N\xE3o deu para adaptar o CV desta vez. Tente de novo.";\n  } finally {\n    $("cvGerar").disabled = false; $("cvParar").hidden = true; cvCtrl = null;\n  }\n}\n\nfunction cvBaixar(lang) {\n  const st = $("cvStatus");\n  if (!window.jspdf || !window.jspdf.jsPDF) { st.className = "cvstatus err"; st.textContent = "O gerador de PDF n\xE3o carregou. Recarregue a p\xE1gina."; return; }\n  const data = cvMerge(lang, cvAtual ? cvAtual[lang] : null);\n  const blob = cvPdf(window.jspdf.jsPDF, data).output("blob");\n  const filename = "CV-" + cvSlug(cvVaga && cvVaga.empresa) + (lang === "pt" ? "-PT" : "-EN") + ".pdf";\n  const url = URL.createObjectURL(blob);\n  const a = document.createElement("a"); a.href = url; a.download = filename;\n  document.body.append(a); a.click(); a.remove();\n  setTimeout(() => URL.revokeObjectURL(url), 5000);\n  st.className = "cvstatus"; st.textContent = filename + " baixado.";\n}\n\n$("cvGerar").onclick = cvGerar;\n$("cvParar").onclick = () => cvCtrl && cvCtrl.abort();\n$("cvPt").onclick = () => cvBaixar("pt");\n$("cvEn").onclick = () => cvBaixar("en");\n$("cvFechar").onclick = () => { if (cvCtrl) cvCtrl.abort(); $("cvdlg").close(); };\n\n\nrender();\nrefresh();\ncarregarPerfil();\nsetInterval(() => { const ed = document.activeElement && document.activeElement.closest && document.activeElement.closest(".cvedit, #obs"); if (document.visibilityState === "visible" && !document.querySelector("dialog[open]") && !ed) refresh(); }, 60000);\ndocument.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") refresh(); });\n<\/script>\n</body>\n</html>\n';

// src/cv-core.js
var CV_BASE = {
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
      'Example summary. Replace this CV in the panel, on the "My CV" screen: paste your current CV and the panel organizes it into these fields.'
    ],
    jobs: [
      { id: "job1", role: "Your Role", company: "Company", dept: "Department", dates: "Jan 2024 \u2013 Present", bullets: [
        "What you did and the result it had.",
        "Another relevant responsibility or achievement."
      ] }
    ],
    skills: [
      { label: "Main skills", items: ["Skill 1", "Skill 2", "Skill 3"] },
      { label: "Tools", items: ["Tool 1", "Tool 2"] }
    ],
    education: [{ title: "Your Degree", detail: "Institution | Start \u2013 End" }],
    development: ["Course | Year"],
    languages: ["Portuguese: Native", "English: Professional"]
  },
  pt: {
    lang: "pt",
    name: "Seu Nome",
    headline: "Seu Cargo | Sua Especialidade",
    contacts: [
      { label: "E-mail", text: "voce@email.com", url: "mailto:voce@email.com" },
      { label: "Portf\xF3lio", text: "https://seu-portfolio.com", url: "https://seu-portfolio.com" },
      { label: "LinkedIn", text: "https://www.linkedin.com/in/seu-perfil", url: "https://www.linkedin.com/in/seu-perfil" }
    ],
    availability: "Dispon\xEDvel para remoto",
    titles: { summary: "RESUMO PROFISSIONAL", experience: "EXPERI\xCANCIA PROFISSIONAL", skills: "COMPET\xCANCIAS", education: "FORMA\xC7\xC3O", development: "DESENVOLVIMENTO PROFISSIONAL", languages: "IDIOMAS" },
    summary: [
      'Resumo de exemplo. Troque este curr\xEDculo no painel, na tela "Meu curr\xEDculo": cole o seu curr\xEDculo atual e o painel organiza tudo nestes campos.'
    ],
    jobs: [
      { id: "job1", role: "Seu Cargo", company: "Empresa", dept: "\xC1rea", dates: "Jan 2024 \u2013 Atual", bullets: [
        "O que voc\xEA fez e qual foi o resultado.",
        "Outra responsabilidade ou conquista relevante."
      ] }
    ],
    skills: [
      { label: "Principais habilidades", items: ["Habilidade 1", "Habilidade 2", "Habilidade 3"] },
      { label: "Ferramentas", items: ["Ferramenta 1", "Ferramenta 2"] }
    ],
    education: [{ title: "Seu Curso", detail: "Institui\xE7\xE3o | In\xEDcio \u2013 Fim" }],
    development: ["Curso | Ano"],
    languages: ["Portugu\xEAs: Nativo", "Ingl\xEAs: Profissional"]
  }
};
var CV_FOCOS = {
  en: ["Your Main Title", "Another Title You Apply For"],
  pt: ["Seu Cargo Principal", "Outro Cargo ao Qual Voc\xEA Se Candidata"]
};
function cvClean(s) {
  return String(s == null ? "" : s).replace(/\s*[—]\s*/g, ", ").replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();
}
function cvMerge(lang, ai) {
  const b = CV_BASE[lang];
  const out = JSON.parse(JSON.stringify(b));
  if (!ai || typeof ai !== "object") return out;
  if (typeof ai.foco === "string" && CV_FOCOS[lang].includes(ai.foco)) out.headline = b.headline.split(" | ")[0] + " | " + ai.foco;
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
function cvPdf(jsPDF, d) {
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
    doc.textWithLink(c.text, M + lw, y + 9.8, { url: c.url });
    const tw = doc.getTextWidth(c.text);
    doc.setDrawColor(LINK[0], LINK[1], LINK[2]);
    doc.setLineWidth(0.4);
    doc.line(M + lw, y + 11.2, M + lw + tw, y + 11.2);
    y += lh(9.8);
  });
  para(d.availability, 9.8, { color: MUTED });
  heading(d.titles.summary);
  d.summary.forEach((s, i) => {
    para(s, 9.8);
    if (i < d.summary.length - 1) y += 4;
  });
  heading(d.titles.experience);
  d.jobs.forEach((j, i) => {
    need(lh(10.5) + lh(9.3) + lh(9.8) * 2);
    para(j.role + " | " + j.company, 10.5, { bold: true });
    para((j.dept ? j.dept + " | " : "") + j.dates, 9.3, { color: MUTED });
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
  heading(d.titles.skills);
  d.skills.forEach((g) => labeled(g.label, g.items.join(", "), 9.8));
  heading(d.titles.education);
  d.education.forEach((e) => {
    para(e.title, 10, { bold: true });
    para(e.detail, 9.8);
  });
  heading(d.titles.development);
  d.development.forEach((t) => para(t, 9.8));
  heading(d.titles.languages);
  d.languages.forEach((t) => para(t, 9.8));
  doc.setProperties({ title: d.name + " - " + d.headline, author: d.name, subject: "CV" });
  return doc;
}
var CV_CORE_JS = [
  "const CV_BASE = " + JSON.stringify(CV_BASE, null, 2) + ";",
  "const CV_FOCOS = " + JSON.stringify(CV_FOCOS, null, 2) + ";",
  cvClean.toString(),
  cvMerge.toString(),
  cvPdf.toString()
].join("\n\n");

// src/index.js
var CV_MODEL = "claude-sonnet-5-5";
function cvPrompt(v, desc) {
  const strip = (l) => {
    const b = CV_BASE[l];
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
    "FOCOS PERMITIDOS: " + JSON.stringify(CV_FOCOS),
    "CURR\xCDCULO EM INGL\xCAS: " + JSON.stringify(strip("en")),
    "CURR\xCDCULO EM PORTUGU\xCAS: " + JSON.stringify(strip("pt")),
    "",
    'Responda s\xF3 com JSON neste formato, sem texto antes ou depois: {"en":{"foco":"","summary":["",""],"experience":[{"id":"","bullets":[""]}],"skills":[{"label":"","items":[""]}]},"pt":{"foco":"","summary":["",""],"experience":[{"id":"","bullets":[""]}],"skills":[{"label":"","items":[""]}]},"keywords":[""],"mudancas":[""]}'
  ].join("\n");
}
async function claudeJson(env, prompt, maxTokens = 8e3) {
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
var perfilOk = false;
async function garantirPerfil(env) {
  if (perfilOk) return;
  const { results } = await env.DB.prepare("SELECT name FROM pragma_table_info('perfil')").all();
  const cols = new Set(results.map((r) => r.name));
  if (cols.size && !cols.has("chave")) {
    let antigo = null;
    if (cols.has("dados")) {
      const row = await env.DB.prepare("SELECT dados FROM perfil WHERE id = 1").first();
      try {
        antigo = row && JSON.parse(row.dados);
      } catch {
        antigo = null;
      }
    }
    await env.DB.prepare("ALTER TABLE perfil RENAME TO perfil_v1").run();
    await env.DB.prepare("CREATE TABLE perfil (chave TEXT PRIMARY KEY, valor TEXT, atualizadoEm TEXT)").run();
    if (antigo && antigo.base && antigo.base.pt && antigo.base.en) {
      const valor = JSON.stringify({ pt: antigo.base.pt, en: antigo.base.en, focos: antigo.focos || null });
      await env.DB.prepare("INSERT INTO perfil (chave, valor, atualizadoEm) VALUES ('cv', ?1, ?2)").bind(valor, (/* @__PURE__ */ new Date()).toISOString()).run();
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
  try {
    return JSON.parse(row.valor);
  } catch {
    return null;
  }
}
function aplicarPerfil(p) {
  if (!p) return;
  for (const l of ["pt", "en"]) {
    if (p[l] && typeof p[l] === "object") CV_BASE[l] = p[l];
    if (p.focos && Array.isArray(p.focos[l]) && p.focos[l].length) CV_FOCOS[l] = p.focos[l];
  }
}
var CV_FORMATO = '{"pt":{"name":"","headline":"","availability":"","contacts":[{"label":"","text":""}],"summary":[""],"jobs":[{"role":"","company":"","dept":"","dates":"","bullets":[""]}],"skills":[{"label":"","items":[""]}],"education":[{"title":"","detail":""}],"development":[""],"languages":["Idioma: N\xEDvel"]},"en":{mesmo formato, em ingl\xEAs},"focos":{"pt":[""],"en":[""]}}';
async function gerarCv(env, v, desc) {
  const out = await claudeJson(env, cvPrompt(v, desc));
  if (!out || typeof out !== "object" || !out.en || !out.pt) throw { code: "invalid_json" };
  const pick = (o) => ({ foco: o.foco, summary: o.summary, experience: o.experience, skills: o.skills });
  const hoje = new Date(Date.now() - 3 * 3600 * 1e3).toISOString().slice(0, 10);
  return {
    geradoEm: hoje,
    descricao: desc || null,
    en: pick(out.en),
    pt: pick(out.pt),
    keywords: Array.isArray(out.keywords) ? out.keywords.filter((x) => typeof x === "string").map(cvClean).slice(0, 16) : [],
    mudancas: Array.isArray(out.mudancas) ? out.mudancas.filter((x) => typeof x === "string").map(cvClean).slice(0, 8) : []
  };
}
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
var json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
});
var clean = (v, max = 4e3) => v == null || v === "" ? null : String(v).slice(0, max);
var schemaPronto = false;
async function garantirSchema(env) {
  if (schemaPronto) return;
  await env.DB.batch([
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS vagas (
      id TEXT PRIMARY KEY, empresa TEXT, vaga TEXT, link TEXT,
      status TEXT NOT NULL DEFAULT 'A candidatar', nota INTEGER, nivel TEXT, tipo TEXT, fonte TEXT, obs TEXT,
      categoria TEXT, dataCandidatura TEXT, adicionadaEm TEXT, atualizadaEm TEXT, ordem INTEGER, origem TEXT,
      cv TEXT, vista INTEGER, statusAnterior TEXT)`),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_vagas_status ON vagas(status)"),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_vagas_link ON vagas(link)")
  ]);
  const { results } = await env.DB.prepare("SELECT name FROM pragma_table_info('vagas')").all();
  const tem = new Set(results.map((r) => r.name));
  if (!tem.has("cv")) await env.DB.prepare("ALTER TABLE vagas ADD COLUMN cv TEXT").run();
  if (!tem.has("vista")) await env.DB.prepare("ALTER TABLE vagas ADD COLUMN vista INTEGER").run();
  if (!tem.has("statusAnterior")) await env.DB.prepare("ALTER TABLE vagas ADD COLUMN statusAnterior TEXT").run();
  schemaPronto = true;
}
var semLogin = (env) => env.IA_SEM_LOGIN === "1" || env.CV_SEM_LOGIN === "1";
var index_default = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (env.ALLOWED_HOST && url.hostname !== env.ALLOWED_HOST) {
      return new Response("Not found", { status: 404 });
    }
    if (!env.DB) return new Response("Falta ligar o banco D1 ao Worker com o nome DB. Veja o guia de instala\xE7\xE3o.", { status: 500 });
    if (request.method !== "GET" && request.method !== "HEAD") {
      const origin = request.headers.get("origin");
      if (origin && origin !== url.origin) return json({ error: "forbidden" }, 403);
      if (!(request.headers.get("content-type") || "").includes("application/json")) {
        return json({ error: "json required" }, 415);
      }
    }
    if (url.pathname === "/" && request.method === "GET") {
      return new Response(page_default, {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "no-store",
          "x-robots-tag": "noindex, nofollow",
          "referrer-policy": "no-referrer"
        }
      });
    }
    if (url.pathname === "/cv-core.js" && request.method === "GET") {
      return new Response(CV_CORE_JS, {
        headers: { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-store" }
      });
    }
    await garantirSchema(env);
    if (url.pathname === "/api/vagas" && request.method === "GET") {
      const { results } = await env.DB.prepare(
        "SELECT * FROM vagas ORDER BY ordem DESC"
      ).all();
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
    if (url.pathname === "/api/cv" && request.method === "POST") {
      if (!request.headers.get("cf-access-jwt-assertion") && !semLogin(env)) {
        return json({ error: "login_required" }, 403);
      }
      if (!env.ANTHROPIC_API_KEY) return json({ error: "no_key" }, 500);
      let body;
      try {
        body = await request.json();
      } catch {
        return json({ error: "bad json" }, 400);
      }
      const id = String(body.id || "");
      const v = await env.DB.prepare("SELECT * FROM vagas WHERE id = ?1").bind(id).first();
      if (!v) return json({ error: "n\xE3o encontrada" }, 404);
      const desc = clean(body.descricao, 8e3);
      const perfil = await lerPerfil(env);
      if (!perfil) return json({ error: "sem_perfil" }, 400);
      aplicarPerfil(perfil);
      let cv;
      try {
        cv = await gerarCv(env, v, desc);
      } catch (e) {
        const code = e && e.code || "api_error";
        console.log("cv error", code, e && e.detail);
        return json({ error: code }, code === "rate_limited" ? 429 : 502);
      }
      await env.DB.prepare("UPDATE vagas SET cv = ?1, atualizadaEm = ?2 WHERE id = ?3").bind(JSON.stringify(cv), (/* @__PURE__ */ new Date()).toISOString(), id).run();
      return json({ ok: true, cv });
    }
    if (url.pathname === "/api/perfil" && request.method === "GET") {
      return json({ cv: await lerPerfil(env) });
    }
    if (url.pathname === "/api/perfil" && request.method === "PUT") {
      const raw = await request.text();
      if (raw.length > 3e5) return json({ error: "grande demais" }, 413);
      let body;
      try {
        body = JSON.parse(raw);
      } catch {
        return json({ error: "bad json" }, 400);
      }
      const ok = (l) => body[l] && typeof body[l] === "object" && typeof body[l].name === "string" && Array.isArray(body[l].jobs) && Array.isArray(body[l].skills);
      if (!ok("pt") || !ok("en")) return json({ error: "formato inv\xE1lido" }, 400);
      const valor = JSON.stringify({ pt: body.pt, en: body.en, focos: body.focos && typeof body.focos === "object" ? body.focos : null });
      await garantirPerfil(env);
      const agora = (/* @__PURE__ */ new Date()).toISOString();
      await env.DB.prepare("INSERT INTO perfil (chave, valor, atualizadoEm) VALUES ('cv', ?1, ?2) ON CONFLICT(chave) DO UPDATE SET valor = excluded.valor, atualizadoEm = excluded.atualizadoEm").bind(valor, agora).run();
      return json({ ok: true, atualizadoEm: agora });
    }
    if (url.pathname === "/api/cv-ia" && request.method === "POST") {
      if (!request.headers.get("cf-access-jwt-assertion") && !semLogin(env)) return json({ error: "login_required" }, 403);
      if (!env.ANTHROPIC_API_KEY) return json({ error: "no_key" }, 500);
      let body;
      try {
        body = await request.json();
      } catch {
        return json({ error: "bad json" }, 400);
      }
      let prompt;
      if (body.modo === "preencher") {
        const texto = clean(body.texto, 2e4);
        if (!texto || texto.length < 200) return json({ error: "vazio" }, 400);
        prompt = [
          "Organize este curr\xEDculo nos campos abaixo, em portugu\xEAs e em ingl\xEAs. Use s\xF3 o que est\xE1 no texto: n\xE3o invente cargos, datas, n\xFAmeros nem ferramentas. Traduza com naturalidade para o outro idioma. Bullets curtos, come\xE7ando por verbo. Em focos, liste de 4 a 6 t\xEDtulos de cargo que combinam com o perfil. Nunca use travess\xE3o (\u2014).",
          "",
          "Responda s\xF3 com JSON neste formato: " + CV_FORMATO,
          "",
          "CURR\xCDCULO:",
          texto
        ].join("\n");
      } else if (body.modo === "traduzir") {
        if (!body.pt || typeof body.pt !== "object") return json({ error: "bad json" }, 400);
        const original = JSON.stringify({ ...body.pt, focos: Array.isArray(body.focos) ? body.focos : [] }).slice(0, 6e4);
        prompt = [
          "Traduza este curr\xEDculo do portugu\xEAs para o ingl\xEAs, para vagas internacionais (ATS). Mantenha exatamente os mesmos fatos, cargos, empresas e datas (datas no formato 'Mar 2026 \u2013 Present'). N\xE3o invente nada. Nunca use travess\xE3o (\u2014).",
          "",
          'Responda s\xF3 com JSON: {"en":{...mesmo formato do original...},"focos":{"en":[""]}}',
          "",
          "ORIGINAL: " + original
        ].join("\n");
      } else return json({ error: "modo inv\xE1lido" }, 400);
      try {
        return json({ ok: true, resultado: await claudeJson(env, prompt) });
      } catch (e) {
        const code = e && e.code || "api_error";
        console.log("cv-ia error", code, e && e.detail);
        return json({ error: code }, code === "rate_limited" ? 429 : 502);
      }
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
      const sets = [], vals = [];
      if (body.status !== void 0) {
        if (!STATUSES.has(body.status)) return json({ error: "status inv\xE1lido" }, 400);
        sets.push("status = ?");
        vals.push(body.status);
      }
      if (body.dataCandidatura && /^\d{4}-\d{2}-\d{2}$/.test(body.dataCandidatura)) {
        sets.push("dataCandidatura = ?");
        vals.push(body.dataCandidatura);
      }
      if ("obs" in body) {
        sets.push("obs = ?");
        vals.push(clean(body.obs));
      }
      if ("vista" in body) {
        sets.push("vista = ?");
        vals.push(body.vista ? 1 : 0);
      }
      if ("statusAnterior" in body) {
        if (body.statusAnterior !== null && !STATUSES.has(body.statusAnterior)) return json({ error: "status inv\xE1lido" }, 400);
        sets.push("statusAnterior = ?");
        vals.push(body.statusAnterior);
      }
      if (!sets.length) return json({ error: "nada para atualizar" }, 400);
      sets.push("atualizadaEm = ?");
      vals.push((/* @__PURE__ */ new Date()).toISOString());
      vals.push(m[1]);
      const res = await env.DB.prepare("UPDATE vagas SET " + sets.join(", ") + " WHERE id = ?").bind(...vals).run();
      if (!res.meta.changes) return json({ error: "n\xE3o encontrada" }, 404);
      return json({ ok: true });
    }
    return new Response("Not found", { status: 404 });
  }
};
export {
  index_default as default
};
