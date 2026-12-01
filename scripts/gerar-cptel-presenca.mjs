// Gera extra-pages/cptel-presenca-aula-01..06/index.html (+ t.js) a partir de um único template.
import { mkdirSync, writeFileSync, copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "extra-pages");
const AULAS = [
  ["SEG · 11/01 · 20h", "O furo ignorado que está te fazendo pagar para trabalhar com excelência e como lucrar 100K com ele todo mês"],
  ["TER · 12/01 · 20h", "O jeito preguiçoso de colocar o preço lucrativo na sua Excelência Odontológica em 10 minutos ou menos"],
  ["QUA · 13/01 · 20h", "O acordo simples que faz o seu Dentista Parceiro te dar mais lucro e ainda te agradecer por isso"],
  ["QUI · 14/01 · 20h", "A estratégia incomum de fazer o WhatsApp gerar R$ 100K por mês sem gastar com marketing e sem ter problemas com o CRO"],
  ["SEX · 15/01 · 20h", "O mecanismo tímido que lota a sua agenda de pacientes que PAGAM pela sua EXCELÊNCIA"],
  ["DOM · 17/01 · 20h", "Implementando a estratégia que pequenas clínicas utilizam para ter um ticket médio de R$ 28.000 com fidelização de 70% nos primeiros anos"],
];

const TPL = String.raw`<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex, nofollow" />
  <meta name="theme-color" content="#F8F8F6" />
  <meta name="color-scheme" content="light" />
  <title>Ficha de Presença · Aula {{NN}} · Curso Prático Transformando Excelência em Lucro</title>
  <link rel="icon" type="image/png" href="/p/cptel-pv01/images/favicon.png" />
  <link rel="apple-touch-icon" href="/p/cptel-pv01/images/apple-touch-icon.png" />
  <script>
    window.__pageSlug="cptel-presenca-aula-{{NN}}"; window.__cfg={consentBypass:true,workerRedirectPrefix:"/r/",externalCheckoutHosts:["l.leandrostecca.com.br","pay.hotmart.com"]}; window.__pending=window.__pending||[]; window.__pendingPush=function(p){try{window.__pending.push(p)}catch(e){}}; document.documentElement.className="js";
  </script>
  <link rel="preload" as="font" type="font/woff2" href="../_fonts/bodoni-moda.woff2" crossorigin><link rel="preload" as="font" type="font/woff2" href="../_fonts/inter-400.woff2" crossorigin><style>@font-face{font-family:'Bodoni Moda';font-style:normal;font-weight:400 700;font-display:swap;src:url(../_fonts/bodoni-moda.woff2) format('woff2')}@font-face{font-family:'Bodoni Moda';font-style:italic;font-weight:400 700;font-display:swap;src:url(../_fonts/bodoni-moda-italic.woff2) format('woff2')}@font-face{font-family:'Inter';font-style:normal;font-weight:400;font-display:swap;src:url(../_fonts/inter-400.woff2) format('woff2')}@font-face{font-family:'Inter';font-style:normal;font-weight:500;font-display:swap;src:url(../_fonts/inter-500.woff2) format('woff2')}@font-face{font-family:'Inter';font-style:normal;font-weight:600;font-display:swap;src:url(../_fonts/inter-600.woff2) format('woff2')}@font-face{font-family:'Inter';font-style:normal;font-weight:700;font-display:swap;src:url(../_fonts/inter-700.woff2) format('woff2')}@font-face{font-family:'Inter';font-style:normal;font-weight:800;font-display:swap;src:url(../_fonts/inter-800.woff2) format('woff2')}</style>
  <style>
    :root{
      --bg:#F8F8F6;--ink:#101D2C;--navy:#071D33;--muted:#536273;--border:#DBE2EA;
      --blue:#2457C5;--gold:#D89209;
      --gold-gradient:linear-gradient(115deg,#E39A0A 0%,#FFD66D 48%,#E4A01B 100%);
      --err:#B3261E;--green:#15803d;--white:#fff;--radius:18px;
      --shadow:0 3px 12px rgba(16,29,44,.08);
      --ff:"Inter",system-ui,-apple-system,"Segoe UI",sans-serif;
      --ff-display:"Bodoni Moda",Georgia,"Times New Roman",serif;
    }
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    html,body{height:100%}
    html{-webkit-text-size-adjust:100%}
    body{font-family:var(--ff);color:var(--ink);-webkit-font-smoothing:antialiased;line-height:1.55;
      background:var(--bg);
      min-height:100vh;min-height:100dvh;display:flex;align-items:flex-start;justify-content:center;
      padding:24px 18px;padding-bottom:calc(24px + env(safe-area-inset-bottom))}
    a{color:inherit}
    .card{margin:auto;width:100%;max-width:500px;background:#fff;border:1px solid var(--border);border-radius:var(--radius);
      box-shadow:var(--shadow);padding:26px 24px 24px}
    .brand{display:flex;flex-direction:column;align-items:center;gap:4px;margin-bottom:18px;text-align:center}
    .brand img{width:200px;max-width:100%;height:auto;display:block}
    .brand .t2{font-size:11px;color:var(--muted);letter-spacing:1px;text-transform:uppercase;font-weight:600}
    .badges{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}
    .badge{font-size:11px;font-weight:700;letter-spacing:.5px;text-transform:uppercase;padding:5px 10px;border-radius:7px}
    .badge-num{background:var(--blue);color:#fff}
    .badge-date{background:var(--bg);color:var(--muted);border:1px solid var(--border)}
    h1{font-family:var(--ff-display);font-weight:600;font-size:clamp(17px,4.9vw,22px);letter-spacing:-.1px;
      line-height:1.25;color:var(--navy);margin-bottom:10px;overflow-wrap:break-word;hyphens:auto}
    .sub{color:var(--muted);font-size:14.5px;margin-bottom:22px}
    form{display:flex;flex-direction:column;gap:14px}
    .field{display:flex;flex-direction:column;gap:6px}
    .field label{font-size:12.5px;font-weight:600;color:var(--ink)}
    .field input{width:100%;font-family:inherit;font-size:16px;color:var(--ink);background:#fff;
      border:1.5px solid #8794A3;border-radius:11px;padding:12px 14px;outline:none;
      transition:border-color .15s ease,box-shadow .15s ease}
    .field input::placeholder{color:var(--muted)}
    .field input:focus{border-color:var(--blue);box-shadow:0 0 0 3px rgba(36,87,197,.18)}
    .field input.invalid{border-color:var(--err)}
    .msg{color:var(--err);font-size:12.5px;min-height:1.1em}
    .btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;width:100%;cursor:pointer;
      font-family:var(--ff);font-weight:700;font-size:15px;padding:15px 20px;border-radius:12px;
      background:var(--gold-gradient);border:1px solid #C78100;color:var(--ink);box-shadow:var(--shadow);
      transition:transform .15s ease,filter .18s ease}
    .btn{min-height:48px;-webkit-tap-highlight-color:transparent}
    .btn:hover:not(:disabled){transform:translateY(-1px);filter:brightness(1.04)}
    .btn:active:not(:disabled){transform:translateY(0) scale(.985);filter:brightness(.97)}
    :focus-visible{outline:3px solid var(--blue);outline-offset:2px;border-radius:8px}
    .field input:focus-visible{outline:none}   /* já tem anel próprio no :focus */
    .fmsg{color:var(--err);font-size:12px;margin-top:2px;display:none}
    .field.show-err .fmsg{display:block}
    .btn:disabled{opacity:.6;cursor:default}
    .btn .spinner{width:18px;height:18px;border:2px solid rgba(16,29,44,.3);border-top-color:var(--ink);border-radius:50%;
      animation:spin .7s linear infinite;display:none}
    .btn.loading .spinner{display:inline-block}.btn.loading .label{opacity:.7}
    @keyframes spin{to{transform:rotate(360deg)}}
    .privacy{font-size:11.5px;color:var(--muted);text-align:center;margin-top:14px;line-height:1.5}
    .privacy svg{width:12px;height:12px;vertical-align:-2px;margin-right:3px;color:var(--green)}
    @media (prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}
  </style>
</head>
<body>
  <main class="card">
    <div class="brand">
      <img src="/p/cptel-pv01/images/logo-cptel.webp" width="200" height="141" alt="Curso Prático Transformando Excelência em Lucro" decoding="async" />
      <div class="t2">Ficha de Presença</div>
    </div>

    <div class="badges">
      <span class="badge badge-num">Aula {{NN}}</span>
      <span class="badge badge-date">{{DATA}}</span>
    </div>
    <h1>{{H1}}</h1>
    <p class="sub">Confirme sua presença para liberar o acesso a esta aula.</p>

    <form id="form" novalidate>
      <div class="field">
        <label for="in-nome">Nome completo</label>
        <input id="in-nome" name="nome" type="text" autocomplete="name" placeholder="Seu nome"
               enterkeyhint="next" aria-describedby="e-nome" />
        <p class="fmsg" id="e-nome" role="alert">Informe seu nome.</p>
      </div>
      <div class="field">
        <label for="in-email">E-mail</label>
        <input id="in-email" name="email" type="email" inputmode="email" autocomplete="email" placeholder="voce@email.com"
               autocapitalize="off" spellcheck="false" enterkeyhint="next" aria-describedby="e-email" />
        <p class="fmsg" id="e-email" role="alert">Informe um e-mail válido.</p>
      </div>
      <div class="field">
        <label for="in-tel">WhatsApp / Telefone</label>
        <input id="in-tel" name="telefone" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="(00) 00000-0000"
               maxlength="16" enterkeyhint="go" aria-describedby="e-tel" />
        <p class="fmsg" id="e-tel" role="alert">Informe um telefone com DDD.</p>
      </div>
      <p class="msg" id="err" aria-live="polite"></p>
      <button class="btn" type="submit" id="submit">
        <span class="spinner"></span><span class="label">Acessar a aula →</span>
      </button>
      <p class="privacy">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
        Seus dados estão seguros e são usados apenas para o seu acesso.
      </p>
    </form>
  </main>

  <script defer src="/p/cptel-presenca-aula-{{NN}}/t.js"></script>
  <script>
  /* ====== CONFIG ====== */
  const AULA    = "cptel-aula-{{NN}}";
  const YT_URL  = "https://l.leandrostecca.com.br/cptel-aula{{NN}}-youtube";                                // short link Short.io -> YouTube da aula
  // Os short links precisam existir no Short.io. Se YT_ATIVO for false, quem confirma presença
  // vai para a área de aulas (mesmo domínio, sem preencher formulário de novo).
  const YT_ATIVO = true;
  const FALLBACK = "/p/cptel-aulas/";

  const SUPABASE_URL   = "https://wcozfnhzkqaqviscpcnn.supabase.co";
  const SUPABASE_ANON  = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indjb3pmbmh6a3FhcXZpc2NwY25uIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ4MzI3NzEsImV4cCI6MjA5MDQwODc3MX0.tnyPLpiGhFU9_qAV6KuGrp9dG8iAfmW9pSYH8xjX6WM";
  const SUPABASE_TABLE = "fichas_presenca";
  /* ==================== */

  const $ = id => document.getElementById(id);
  const inNome=$("in-nome"), inEmail=$("in-email"), inTel=$("in-tel"), err=$("err"), btn=$("submit");
  function destino(){
    if(!YT_ATIVO) return FALLBACK;
    return (YT_URL && YT_URL.indexOf("COLE_") !== 0) ? YT_URL : FALLBACK;
  }

  inTel.addEventListener("input", ()=>{
    let d = inTel.value.replace(/\D/g,"").slice(0,11), out = d;
    if(d.length>2) out="("+d.slice(0,2)+") "+d.slice(2);
    if(d.length>7) out="("+d.slice(0,2)+") "+d.slice(2,7)+"-"+d.slice(7);
    inTel.value = out;
  });
  function marcar(el,on){
    el.classList.toggle("invalid",on);
    el.closest(".field").classList.toggle("show-err",on);
    if(on) el.setAttribute("aria-invalid","true"); else el.removeAttribute("aria-invalid");
  }
  [inNome,inEmail,inTel].forEach(el=>el.addEventListener("input",()=>{marcar(el,false);err.textContent="";}));
  const validEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

  function salvar(lead){
    if(!SUPABASE_URL || !SUPABASE_ANON) return Promise.resolve();
    return fetch(SUPABASE_URL+"/rest/v1/"+SUPABASE_TABLE,{
      method:"POST",
      headers:{"Content-Type":"application/json","apikey":SUPABASE_ANON,"Authorization":"Bearer "+SUPABASE_ANON,"Prefer":"return=minimal"},
      body:JSON.stringify(lead), keepalive:true
    });
  }

  let submitting=false;
  $("form").addEventListener("submit",(e)=>{
    e.preventDefault();
    if(submitting) return;
    const nome=inNome.value.trim(), email=inEmail.value.trim(), digits=inTel.value.replace(/\D/g,"");
    let ok=true, primeiro=null;
    if(nome.length<2){marcar(inNome,true);ok=false;primeiro=primeiro||inNome;}
    if(!validEmail(email)){marcar(inEmail,true);ok=false;primeiro=primeiro||inEmail;}
    if(digits.length<10){marcar(inTel,true);ok=false;primeiro=primeiro||inTel;}
    // cada campo agora diz o próprio erro; o cursor vai pro primeiro deles
    if(!ok){ if(primeiro) primeiro.focus(); return; }

    submitting=true; btn.classList.add("loading"); btn.disabled=true;
    window.dataLayer=window.dataLayer||[]; window.dataLayer.push({event:"presenca_submit",aula:AULA});

    const lead={ aula:AULA, nome, email, telefone:inTel.value.trim(), telefone_e164:"+55"+digits,
      origem:"ficha-presenca-cptel", user_agent:navigator.userAgent, referer:document.referrer||null,
      capturado_em:new Date().toISOString() };

    // mesma chave da área de aulas: gravar aqui evita pedir os mesmos
    // dados duas vezes quando a pessoa chega lá.
    try{ localStorage.setItem("cptel_lead_v1", JSON.stringify(lead)); }catch(e){}

    // CRM via Worker: não bloqueia nem decide o redirecionamento (falha do CRM é silenciosa; o Worker enfileira).
    try{
      const params={}; new URLSearchParams(location.search).forEach((v,k)=>{params[k]=v;});
      fetch("/p/cptel-presenca-aula-{{NN}}/api/inscricao",{method:"POST",keepalive:true,headers:{"Content-Type":"application/json"},
        body:JSON.stringify({nome,email,telefone:inTel.value.trim(),params})}).catch(()=>{});
    }catch(e){}

    let done=false; const goOut=()=>{ if(done)return; done=true; window.location.href=destino(); };
    const safety=setTimeout(goOut,2500);
    salvar(lead).then(()=>{clearTimeout(safety);goOut();}).catch(()=>{clearTimeout(safety);goOut();});
  });
  </script>
</body>
</html>
`;

AULAS.forEach(([data, h1], i) => {
  const NN = String(i + 1).padStart(2, "0");
  const dir = join(root, "cptel-presenca-aula-" + NN);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), TPL.replaceAll("{{NN}}", NN).replaceAll("{{DATA}}", data).replaceAll("{{H1}}", h1));
  copyFileSync(join(root, "cptel-pv01", "t.js"), join(dir, "t.js"));
  console.log("ok", dir);
});
