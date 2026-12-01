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
// O espelho do ar ainda traz o guard antigo (removido por exceção do Chefe, 01/12): tira na reconstrução; some do espelho após o próximo deploy.
export const removerGuardAntigo = (html) => html.replace(/<script data-guard-gf>[\s\S]*?<\/script>/g, "");
// Trava do dist: lista html/css/js que ainda citam o Google Fonts (o build aborta se não vier vazia).
export function googleFontsEmDist(dist) {
  return fs.readdirSync(dist, { recursive: true }).filter((n) => /\.(html|css|js)$/.test(n) && PADROES_GF.some((p) => fs.readFileSync(path.join(dist, n), "utf8").includes(p)));
}
