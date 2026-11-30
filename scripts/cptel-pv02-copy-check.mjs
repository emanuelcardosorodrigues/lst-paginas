// Confere que cada linha de copy literal do briefing aparece no texto visivel da pagina.
// Uso: node scripts/cptel-pv02-copy-check.mjs [html] [briefing]
import fs from "node:fs";
const HTML = process.argv[2] || new URL("../extra-pages/cptel-pv02/index.html", import.meta.url).pathname;
const BRIEF = process.argv[3] || "/home/emanuel/orca/workspaces/lst-central-consultores/Páginas/.orca/drops/briefing-pagina-pv02.md";
const norm = s => s.replace(/\s+/g, " ").trim();
const ent = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const decode = s => s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d)).replace(/&([a-z]+);/gi, (m, n) => ent[n.toLowerCase()] ?? m);
const html = fs.readFileSync(HTML, "utf8");
const body = html.replace(/<head[\s\S]*?<\/head>/i, "").replace(/<(script|style|svg)[\s\S]*?<\/\1>/gi, "\n").replace(/<!--[\s\S]*?-->/g, "");
const page = norm(decode(body.replace(/<\/?(strong|b|em|span|a|i)\b[^>]*>/gi, "").replace(/<[^>]+>/g, "\n")));
const blocks = [...fs.readFileSync(BRIEF, "utf8").matchAll(/^```text\n([\s\S]*?)^```/gm)].map(m => m[1]);
let total = 0; const missing = [];
for (const b of blocks) for (let line of b.split("\n")) {
  line = line.trim();
  // Chefe, 30/11: "Lucro é liberdade", não sanidade
  line = line.replace("lucro é sanidade", "lucro é liberdade");
  if (!line || /^\[\d+ª DOBRA\]/.test(line) || /^\[RODAPÉ\]/.test(line) || /^Layout:/.test(line) || /^Links:/.test(line)
    || /^Lote 2 \/ \[barra/.test(line) || /^\[barra de progresso/.test(line)) continue;
  line = line.replace(/^\[Botão\]\s*(.*?)\s*\(leva para[^)]*\)\s*$/, "$1").replace(/^#{1,2}\s+/, "").replace(/^[*▸・❌✅]\s*/, "").replace(/\*\*/g, "");
  line = norm(line); if (!line) continue;
  total++;
  if (!page.includes(line)) missing.push(line);
}
console.log(`blocos=${blocks.length} linhas=${total} ausentes=${missing.length}`);
missing.forEach(l => console.log("AUSENTE: " + l.slice(0, 120)));
process.exit(missing.length ? 1 : 0);
