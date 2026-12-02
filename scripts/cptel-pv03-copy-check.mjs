// Confere que a copy literal do Parte A §2 do briefing do ingresso CPTEL aparece no texto visivel da pv03.
// Uso: node scripts/cptel-pv03-copy-check.mjs [--neg] [html] [briefing]
// --neg: controle negativo (tira uma frase e troca uma palavra dentro de <strong>; exige que os dois casos falhem).
import fs from "node:fs";
const args = process.argv.slice(2), NEG = args.includes("--neg"), pos = args.filter(a => !a.startsWith("--"));
const HTML = pos[0] || new URL("../extra-pages/cptel-pv03/index.html", import.meta.url).pathname;
const BRIEF = pos[1] || "/home/emanuel/orca/workspaces/lst-central-consultores/Páginas/.orca/drops/00-briefing-pagina-ingresso-cptel.md";
const norm = s => s.replace(/\s+/g, " ").trim();
const ent = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const decode = s => s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d)).replace(/&([a-z]+);/gi, (m, n) => ent[n.toLowerCase()] ?? m);
const raw = fs.readFileSync(HTML, "utf8");
function conferir(html, caso) {
const body = html.replace(/<head[\s\S]*?<\/head>/i, "").replace(/<(script|style|svg)[\s\S]*?<\/\1>/gi, "\n").replace(/<!--[\s\S]*?-->/g, "");
const page = norm(decode(body.replace(/<\/?(strong|b|em|span|a|i|del|small|u|mark|time|q|cite)\b[^>]*>/gi, "").replace(/<[^>]+>/g, "\n")));
const md = fs.readFileSync(BRIEF, "utf8");
const sec = md.slice(md.indexOf("## 2. ✍️ Copy final"), md.indexOf("## 3. 🔁"));
// linhas de instrucao do briefing: nao vao para a pagina
const SKIP = [/^## 2\. /, /^###/, /^---$/, /^Logo pequeno/, /^Versão reprise/, /^Por que o 1/, /^Fontes?:/, /^Regra para a Marina/, /^SUPOSIÇÃO/,
  /^A DEFINIR/, /^A CONFIRMAR/, /^\[FOTO REAL\]/, /^\[PRINT REAL\](?! ou)(?!.*Legenda: )/, /^\[PRINT REAL\] Legenda descritiva/, /^\[PROVA/, /^\[Contagem/,
  /^Subtítulo, finalista/, /^Título:/, /^Linha da gravação/, /^Versão A, /, /^Versão B[,:]/, /^🎥 Gravação: ver/, /^🎥 Feito para/,
  /^Palavra do Leandro \(/, /^Galeria/, /^- /, /^✔ Bônus do lote 2/, /^No checkout, você pode incluir/, /^Pagamento:/, /^\(DECISÃO/,
  /^Quatro números grandes/, /^Rodapé:/, /^Contagem regressiva/, /^Contagem: /]; // Chefe, 01/12: cronômetro removido da página, a linha da contagem sai da conferência
let total = 0, skipNext = false; const missing = [];
for (let line of sec.split("\n")) {
  line = line.trim();
  if (skipNext) { skipNext = false; continue; }
  if (/^Subtítulo, finalista 2/.test(line) || /^Versão B, /.test(line)) skipNext = true;
  if (!line || SKIP.some(r => r.test(line))) continue;
  // Chefe, 01/12: lucro é liberdade, nao sanidade
  line = line.replace("lucro é sanidade", "lucro é liberdade");
  // Chefe, 01/12: domingo as 20h
  line = line.replace("horário A DEFINIR", "20h");
  // Chefe, 02/12: horário do card = "Segunda a sexta e domingo. Sempre às 20h."
  if (/^Às 20h, depois do último paciente\. Domingo: 20h$/.test(line.replace(/^[^À]*/, ""))) line = "Segunda a sexta e domingo. Sempre às 20h.";
  // Chefe, 01/12: gravacao = versao A (replay ate 18h de domingo) no card
  if (/^✔ Gravação: linha da versão/.test(line)) line = "Perdeu uma aula? O replay fica no ar até as 18h de domingo.";
  const cap = line.match(/^\[PRINT REAL[^\]]*\] Legenda: (.*)$/); if (cap) line = cap[1];
  line = line.replace(/^Contagem: (A primeira aula começa em) .*$/, "$1")
    .replace(/^(Selo|Nome do evento|Card \d+|Linha abaixo dos cards|Lote|Assinatura|Versão A): /, "")
    .replace(/^\[Botão\]\s*/, "").replace(/\s*\(leva a [^)]*\)/, "")
    .replace(/^#{1,2}\s+/, "").replace(/^[▸・]\s*/, "").replace(/^[\p{Extended_Pictographic}️]+\s*/u, "")
    .replace(/ \[VERMELHO\]/g, "").replace(/\s*\[[^\]]*\]/g, "").replace(/\*\*/g, "").replace(/~~/g, "")
    .replace("+1.700 · dentistas", "+1.700 dentistas"); // "·" e separador de layout
  line = norm(line); if (!line) continue;
  total++;
  if (!page.includes(line)) missing.push(line);
}
console.log(`[${caso}] blocos=15 linhas=${total} ausentes=${missing.length}`);
missing.forEach(l => console.log("AUSENTE: " + l.slice(0, 120)));
const bad = [["A DEFINIR", /A DEFINIR/], ["[", /\[/], ["sanidade", /sanidade/i], ["travessao", /—/], ...["Planner", "Acompanhante", "Bônus do lote", "90 dias", "Versão B", "19h30"].map(w => [w, new RegExp(w)])].filter(([, r]) => r.test(page)).map(([n]) => n);
// todo "R$ 83" do texto visivel tem de estar dentro de .r83 (contagens iguais; ao menos um)
const r83Texto = (page.match(/R\$\s83(?!\d)/g) || []).length;
const r83Classe = [...body.matchAll(/<(?:span|strong)\b[^>]*\bclass="[^"]*\br83\b[^"]*"[^>]*>([^<]*)</g)].reduce((n, m) => n + (decode(m[1]).match(/R\$\s83(?!\d)/g) || []).length, 0);
if (!r83Classe || r83Texto !== r83Classe) bad.push(`R$ 83 fora de .r83 (texto=${r83Texto}, em .r83=${r83Classe})`);
console.log(`[${caso}] proibidos no texto visivel: ${bad.length ? bad.join(", ") : "nenhum"}`);
return missing.length || bad.length ? 1 : 0;
}
if (!NEG) process.exit(conferir(raw, "normal"));
// --neg: os DOIS casos precisam falhar (remocao de frase e palavra trocada dentro de <strong>)
const casos = [conferir(raw.replace("A pergunta é se, no fim do mês, ", ""), "neg: frase removida"),
  conferir(raw.replace("vou ter que mudar tudo", "vou ter que trocar tudo"), "neg: palavra trocada em <strong>")];
const ok = casos.every(Boolean);
console.log(ok ? "controle negativo OK (os dois casos foram detectados)" : "controle negativo FALHOU (algum caso passou)");
process.exit(ok ? 0 : 1);
