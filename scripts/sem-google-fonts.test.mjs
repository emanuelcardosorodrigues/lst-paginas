// Trava: nenhuma página usa Google Fonts (fontes = woff2 do próprio domínio). A lista LEGADOS só encolhe.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pats = ["fonts." + "googleapis", "fonts." + "gstatic"]; // concatenado para não se autodenunciar
const LEGADOS = [
  "col-pvia01/index.html",
  "dpl-pv02/index.html",
  "extra-pages/ativos-d/index.html",
  "extra-pages/calc-odl/index.html",
  "extra-pages/cptel-aulas/index.html",
  "extra-pages/cptel-presenca-aula-01/index.html",
  "extra-pages/cptel-presenca-aula-02/index.html",
  "extra-pages/cptel-presenca-aula-03/index.html",
  "extra-pages/cptel-presenca-aula-04/index.html",
  "extra-pages/cptel-presenca-aula-05/index.html",
  "extra-pages/cptel-presenca-aula-06/index.html",
  "extra-pages/cptel-pv01/index.html",
  "extra-pages/dpl-pv01/index.html",
  "extra-pages/ivo-slides/fonts.css",
  "extra-pages/ivo-slides/index.html",
  "extra-pages/kal-pv01/index.html",
  "extra-pages/kal-pv02/index.html",
  "extra-pages/kal-pv03/index.html",
  "extra-pages/kal-pv04/index.html",
  "extra-pages/lps-aulas/index.html",
  "extra-pages/lps-pda-carta-aguia/index.html",
  "extra-pages/lps-presenca-aula-01/index.html",
  "extra-pages/lps-presenca-aula-02/index.html",
  "extra-pages/lps-presenca-aula-03/index.html",
  "extra-pages/lps-presenca-aula-04/index.html",
  "extra-pages/lps-presenca-aula-05/index.html",
  "extra-pages/lps-presenca-aula-06/index.html",
  "extra-pages/lps-slide-aula04/fonts.css",
  "extra-pages/lps-slide-aula04/index.html",
  "extra-pages/lps-slide-aula05/fonts.css",
  "extra-pages/lps-slide-aula05/index.html",
  "extra-pages/lps-slide-aula06/fonts.css",
  "extra-pages/lps-slide-aula06/index.html",
  "extra-pages/pda-carta-aguia/index.html",
  "extra-pages/pda-proposta-adriana-santiago/index.html",
  "extra-pages/pda-proposta-alex-barreira/index.html",
  "extra-pages/pda-proposta-eduardo-resende/index.html",
  "extra-pages/pda-proposta-fabiana-brunsfeld/index.html",
  "extra-pages/pda-proposta-filipe-nascimento/index.html",
  "extra-pages/pda-proposta-geissler/index.html",
  "extra-pages/pda-proposta-jose-henrique/index.html",
  "extra-pages/pda-proposta-marcelo-segatto/index.html",
  "extra-pages/pda-proposta-marcos-andrea/index.html",
  "extra-pages/pda-proposta-patricia-chaves/index.html",
  "extra-pages/pda-proposta-priscilla-panza/index.html",
  "extra-pages/pda-proposta-regina/index.html",
  "extra-pages/pda-proposta-thayanna/index.html",
  "extra-pages/pda-proposta-vera-cristina/index.html",
  "extra-pages/testewslp/index.html",
  "index.html",
  "index.template.html",
  "pda-pv01/index.html",
  "scripts/gerar-cptel-presenca.mjs"
];

const files = execFileSync("git", ["ls-files", "-z", "--cached", "--others", "--exclude-standard"], { cwd: root, encoding: "utf8" })
  .split("\0").filter((f) => /\.(html|css|js|mjs|ts|tsx|jsx)$/.test(f) && !/(^|\/)(node_modules|dist)\//.test(f));
const sujos = files.filter((f) => { try { const t = readFileSync(join(root, f), "utf8"); return pats.some((p) => t.includes(p)); } catch { return false; } });

test("nenhum arquivo novo usa Google Fonts", () => {
  const novos = sujos.filter((f) => !LEGADOS.includes(f));
  assert.deepEqual(novos, [], "Google Fonts proibido: use woff2 local com @font-face (extra-pages/<slug>/fonts)");
});
test("legado que ficou limpo sai da lista (a lista só encolhe)", () => {
  const limpos = LEGADOS.filter((f) => !sujos.includes(f));
  assert.deepEqual(limpos, [], "tire estes arquivos de LEGADOS");
});
