import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { woff2Quebrados } from "./woff2-existe.mjs";
import { woff2Relativo } from "./fonts-locais.mjs";
const mk = (arquivos) => { const d = fs.mkdtempSync(path.join(os.tmpdir(), "w2-")); for (const [n, t] of Object.entries(arquivos)) { fs.mkdirSync(path.dirname(path.join(d, n)), { recursive: true }); fs.writeFileSync(path.join(d, n), t); } return d; };
test("legítimo: /p/X, relativo e data: passam", () => {
  const d = mk({ "a/fonts/i.woff2": "x", "a/fonts/fonts.css": "@font-face{src:url('/p/a/fonts/i.woff2')}@font-face{src:url(i.woff2)}@font-face{src:url(data:font/woff2;base64,AA)}" });
  assert.deepEqual(woff2Quebrados(d), []);
});
test("negativo: sem /p/, arquivo ausente e relativo errado falham", () => {
  const d = mk({ "a/fonts/i.woff2": "x", "a/fonts/fonts.css": "@font-face{src:url('/a/fonts/i.woff2')}@font-face{src:url(/p/a/fonts/nao.woff2)}@font-face{src:url(../x/i.woff2)}" });
  assert.equal(woff2Quebrados(d).length, 3);
});
test("woff2Relativo conserta o caminho sem /p/ e não mexe em /p/", () => {
  assert.equal(woff2Relativo("url('/col-web01/fonts/inter-400.woff2')"), "url('inter-400.woff2')");
  assert.equal(woff2Relativo("url(/p/a/fonts/i.woff2)"), "url(/p/a/fonts/i.woff2)");
});
