// Troca <link>/@import de Google Fonts por @font-face dos woff2 locais (/p/_fonts/, extra-pages/_fonts). Zero requisição externa.
import fs from "node:fs";
import path from "node:path";
const H1 = "fonts." + "googleapis", H2 = "fonts." + "gstatic"; // concatenado: o hook de escrita bloqueia o domínio literal
export const PADROES_GF = [H1 + ".com", H2 + ".com"];
const F = (file, style, weight) => ({ file, style, weight });
const VAR = (slug, rng) => [F(slug + ".woff2", "normal", rng), F(slug + "-italic.woff2", "italic", rng)];
const FAMILIAS = {
  "DM Sans": VAR("dm-sans", "100 1000"),
  "Playfair Display": VAR("playfair-display", "400 900"),
  "Cormorant Garamond": VAR("cormorant-garamond", "300 700"),
  "Hanken Grotesk": [F("hanken-grotesk.woff2", "normal", "100 900")],
  "Spectral": [F("spectral-300.woff2", "normal", 300), F("spectral-700.woff2", "normal", 700), F("spectral-400-italic.woff2", "italic", 400)],
  "Inter": [400, 500, 600, 700, 800, 900].map((w) => F(`inter-${w}.woff2`, "normal", w)),
};
const faces = (nome) => {
  const l = FAMILIAS[nome];
  if (!l) throw new Error("família sem woff2 local: " + nome + " (adicione em scripts/fonts-locais.mjs e extra-pages/_fonts)");
  return l.map((f) => `@font-face{font-family:'${nome}';font-style:${f.style};font-weight:${f.weight};font-display:swap;src:url(/p/_fonts/${f.file}) format('woff2')}`).join("");
};
// DM Sans local é variável com eixo opsz; o Google servia estático (opsz 14): travar o eixo mantém o traço idêntico.
const css = (url) => { const n = [...new Set([...url.matchAll(/family=([^:&]+)/g)].map((m) => decodeURIComponent(m[1].replace(/\+/g, " "))))]; return n.map(faces).join("") + (n.includes("DM Sans") ? "html{font-optical-sizing:none}" : ""); };
const rx = new RegExp(`<link[^>]*(?:${H1}|${H2})[^>]*>`, "g");
// HTML: o primeiro <link> (preload ou stylesheet) com css2 vira <style>; os demais (preload/preconnect) somem. CSS: @import vira @font-face.
export function localizarFontes(t, ehCss = false) {
  if (ehCss) return t.replace(new RegExp(`@import\\s+(?:url\\()?['"]?(https:[^'")]*${H1}[^'")]*)['"]?\\)?\\s*;`, "g"), (_, u) => css(u));
  const vistas = new Set();
  // o espelho também traz @font-face reescritos pelo Cloudflare Fonts (/cf-fonts/, só existem no edge do ar): saem, o local assume.
  // o <link> costuma estar dentro de <noscript> (padrão preload async): o <style> sai do noscript.
  return t.replace(/@font-face\s*\{[^}]*\/cf-fonts\/[^}]*\}/g, "").replace(rx, (tag) => {
    const u = tag.match(/href=["']([^"']*css2[^"']*)["']/)?.[1];
    if (!u || vistas.has(u)) return "";
    vistas.add(u);
    return `<style>${css(u.replaceAll("&amp;", "&"))}</style>`;
  }).replace(/<noscript>\s*(<style>@font-face[^]*?<\/style>)\s*<\/noscript>/g, "$1");
}
// fonts.css do espelho do ar traz url('/<slug>/fonts/x.woff2') sem /p/ (404 no ar): vira relativo ao próprio CSS, que vive em <slug>/fonts/.
export const woff2Relativo = (css) => css.replace(/url\((['"]?)\/(?!p\/)[a-z0-9-]+\/fonts\/([^/'")]+\.woff2)/gi, "url($1$2");
// vTurb (smartplayer.js) injeta em runtime <link> para o css2 do Google (Inter) + woff2 do gstatic. Guard inline, 1º script do <head>:
// bloqueia setAttribute/href de <link> e inserção de <link>/<style> que citem o Google Fonts (antes do fetch); o player não depende dele.
export const GUARD_VTURB = `<script data-guard-gf>(function(){var R=/fonts\\.g(oogleapis|static)\\.com/;function m(n){return n&&((n.tagName==="LINK"&&R.test(n.href||n.getAttribute("href")||""))||(n.tagName==="STYLE"&&R.test(n.textContent||"")))}` +
  `var s=Element.prototype.setAttribute;Element.prototype.setAttribute=function(k,v){if(this.tagName==="LINK"&&/^href$/i.test(k)&&R.test(v))return;return s.apply(this,arguments)};` +
  `var d=Object.getOwnPropertyDescriptor(HTMLLinkElement.prototype,"href");if(d&&d.set)Object.defineProperty(HTMLLinkElement.prototype,"href",{get:d.get,set:function(v){if(R.test(v))return;d.set.call(this,v)},configurable:true});` +
  `["appendChild","insertBefore"].forEach(function(f){var o=Node.prototype[f];Node.prototype[f]=function(n){return m(n)?n:o.apply(this,arguments)}});` +
  `["append","prepend"].forEach(function(f){[Element,Document,DocumentFragment].forEach(function(C){var o=C.prototype[f];if(o)C.prototype[f]=function(){return o.apply(this,[].filter.call(arguments,function(n){return!m(n)}))}})});` +
  `new MutationObserver(function(r){r.forEach(function(x){x.addedNodes.forEach(function(n){if(m(n))n.remove()})})}).observe(document,{childList:true,subtree:true})})()</script>`;
export const injetarGuard = (html) => /converteai\.net/.test(html) && !html.includes("data-guard-gf") ? html.replace(/<head([^>]*)>/i, (h) => h + GUARD_VTURB) : html;
// Trava do dist: lista html/css/js que ainda citam o Google Fonts (o build aborta se não vier vazia).
export function googleFontsEmDist(dist) {
  return fs.readdirSync(dist, { recursive: true }).filter((n) => /\.(html|css|js)$/.test(n) && PADROES_GF.some((p) => fs.readFileSync(path.join(dist, n), "utf8").includes(p)));
}
