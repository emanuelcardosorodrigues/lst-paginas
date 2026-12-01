// Trava: nenhuma página usa Google Fonts (fontes = woff2 do próprio domínio). A lista LEGADOS só encolhe.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pats = ["fonts." + "googleapis", "fonts." + "gstatic"]; // concatenado para não se autodenunciar
const LEGADOS = []; // zerada em 01/12/2026; só entra aqui o que for impossível migrar, com justificativa

const files = execFileSync("git", ["ls-files", "-z", "--cached", "--others", "--exclude-standard"], { cwd: root, encoding: "utf8" })
  .split("\0").filter((f) => /\.(html|css|js|mjs|ts|tsx|jsx)$/.test(f) && !/(^|\/)(node_modules|dist)\//.test(f));
const sujos = files.filter((f) => { try { const t = readFileSync(join(root, f), "utf8"); return pats.some((p) => t.includes(p)); } catch { return false; } });

test("nenhum arquivo novo usa Google Fonts", () => {
  const novos = sujos.filter((f) => !LEGADOS.includes(f));
  assert.deepEqual(novos, [], "Google Fonts proibido: use woff2 local com @font-face (extra-pages/_fonts, ver docs/MANUAL.md)");
});
test("legado que ficou limpo sai da lista (a lista só encolhe)", () => {
  const limpos = LEGADOS.filter((f) => !sujos.includes(f));
  assert.deepEqual(limpos, [], "tire estes arquivos de LEGADOS");
});
