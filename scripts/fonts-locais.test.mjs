import { test } from "node:test";
import assert from "node:assert/strict";
import { localizarFontes, PADROES_GF } from "./fonts-locais.mjs";
const U = "https://" + "fonts." + "googleapis" + ".com/css2?family=Spectral:ital,wght@0,300;1,400&family=Hanken+Grotesk:wght@400&display=swap";
test("link (preload + noscript) vira @font-face local e sai do noscript", () => {
  const r = localizarFontes(`<link rel="preload" as="style" href="${U}"><noscript><link rel="stylesheet" href="${U}"></noscript>`);
  assert.ok(r.includes("/p/_fonts/spectral-300.woff2") && r.includes("hanken-grotesk"));
  assert.ok(!r.includes("<noscript>") || !/<noscript>\s*<style>/.test(r));
  assert.ok(!PADROES_GF.some((p) => r.includes(p)));
});
test("@import em CSS e controle negativo: família desconhecida lança", () => {
  assert.ok(localizarFontes(`@import url('${U}');a{}`, true).includes("@font-face"));
  assert.throws(() => localizarFontes(`<link rel="stylesheet" href="${U.replace("Spectral", "Foo")}">`));
});
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { googleFontsEmDist, removerGuardAntigo } from "./fonts-locais.mjs";
const mkd = (arq) => { const d = fs.mkdtempSync(path.join(os.tmpdir(), "gf-")); for (const [n, t] of Object.entries(arq)) fs.writeFileSync(path.join(d, n), t); return d; };
test("trava do dist (A3): fixture com link do Google é pega; dist limpo passa", () => {
  assert.deepEqual(googleFontsEmDist(mkd({ "ruim.html": `<link rel="stylesheet" href="${U}">`, "ok.html": "<p>oi</p>", "ok.css": "a{}" })), ["ruim.html"]);
  assert.deepEqual(googleFontsEmDist(mkd({ "ok.html": "<p>oi</p>" })), []);
});
test("guard antigo do espelho é removido; HTML sem guard fica igual", () => {
  assert.equal(removerGuardAntigo("<head><script data-guard-gf>(function(){})()</script><meta></head>"), "<head><meta></head>");
  assert.equal(removerGuardAntigo("<head><script>x()</script></head>"), "<head><script>x()</script></head>");
});
