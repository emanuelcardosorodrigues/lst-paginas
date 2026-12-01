// Trava de build: todo url(...woff2) em CSS/HTML de dist precisa existir em dist. /p/X -> dist/X; absoluto sem /p/ dá 404 no ar; relativo resolve pelo arquivo.
import fs from "node:fs";
import path from "node:path";
const RX = /url\(\s*(['"]?)([^'")\s]+\.woff2)(?:[?#][^'")\s]*)?\1\s*\)/gi;
export function woff2Quebrados(dist) {
  const ruins = [];
  for (const n of fs.readdirSync(dist, { recursive: true })) {
    if (!/\.(html|css)$/.test(n)) continue;
    const t = fs.readFileSync(path.join(dist, n), "utf8");
    for (const [, , u] of t.matchAll(RX)) {
      if (/^(data:|https?:|\/\/)/i.test(u)) continue;
      const alvo = u.startsWith("/p/") ? path.join(dist, u.slice(3)) : u.startsWith("/") ? null : path.resolve(dist, path.dirname(n), u);
      if (!alvo || !fs.existsSync(alvo)) ruins.push(`${n} -> ${u}`);
    }
  }
  return ruins;
}
