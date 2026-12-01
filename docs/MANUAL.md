# MANUAL — lst-paginas

Páginas de `leandrostecca.com.br/p/*`, todas servidas por um único Worker: `w-lst-paginas`.

Visão geral (rotas, Workers, deploy): `docs/ESTRUTURA-PAGINAS-CLOUDFLARE.md`.

## Criar uma página nova
1. Pasta `extra-pages/<slug>/` com `index.html`, `t.js` (atribuição, copiar de outra página) e `images/`.
2. `node scripts/build-full-dist.mjs`: monta `dist/` (espelho do ar + extra-pages), gera `slugs-todos.list` e `w-lst-paginas/src/sck-slugs.js`, injeta Sentinela e 1 beacon `/r/i?p=_abp` por página (aborta se não for 1).
3. Testes: `node --test scripts/*.test.mjs` e `node --test w-lst-paginas/test/*.test.mjs` (este precisa de miniflare 3; o lockfile está fora de sincronia, então na KVM4 use `npm i --no-save miniflare@3`).
4. Deploy: `cd w-lst-paginas && ./deploy-full.sh` (só checa) e `CONFIRMO=sim ./deploy-full.sh` (publica tudo, confere todos os slugs, reverte se um cair). Nunca deploy parcial de `dist/`.

## Padrão de página de vendas
- Botões acima do preço levam para `#oferta`; do preço para baixo, os botões têm `data-checkout` e recebem `CHECKOUT_URL` (variável no fim do HTML).
- Placeholders entre colchetes (`[LINK-CHECKOUT]`, `[PRINT 01]`) até o dado real chegar.
- Indexação: `robots` no head (`index,follow` só quando o Chefe pede; padrão `noindex`).
- Google Fonts proibido; fontes woff2 em extra-pages/<slug>/fonts; trava scripts/sem-google-fonts.test.mjs no deploy-full (lista de legados só encolhe).

## Páginas
- `cptel-pv01`: Curso Prático Transformando Excelência em Lucro (R$ 62, lote 02), ID nova (Design System v2, tema claro). Indexável. Em 26/11 recebeu o conteúdo da antiga pv03; pv02 e pv03 apagadas (ordem do Chefe), endereços livres para variações novas. Ver `docs/ai/cptel.md`.
- `cptel-pv02`: nova PV do mesmo curso (R$ 62, lote 2), construída do briefing v5 (12 dobras, copy literal conferida por `scripts/cptel-pv02-copy-check.mjs`). `noindex, follow`; barra de lote 78%; botões das dobras 1, 3, 4 e 12 rolam até `#oferta`, o da dobra 9 vai ao checkout. As 13 imagens novas (hero, cenas, antes/depois) estão em `extra-pages/cptel-pv02/images/`; o `og.jpg` é recorte do hero, sem logo. No ar desde 30/11. Em 30/11 ganhou fotos das alunas, selo e logo da Central oficiais e ícones do DS v2 (detalhe em `docs/ai/cptel.md`).
- `cptel-pv03`: página de ingresso do curso (R$ 62, lote 2), 15 blocos, copy literal do briefing de ingresso (fora do repo; caminho em docs/ai/cptel.md) conferida por `scripts/cptel-pv03-copy-check.mjs`. `noindex, follow`; contagem até 11/01/2027 20h; botão do card e da barra fixa (após o card) vão a `/r/check/cptel-tck-padrao`, os demais a `#oferta`. Autorização dos cases confirmada (Chefe, 01/12); pendências e desvios em `docs/ai/cptel.md`. No ar em 01/12 (w-lst-paginas 6aecb2c0; rollback 9230a7a9).
- `cptel-aulas`: área de aulas do CPTEL (cópia da `lps-aulas` com a ID da pv01). Datas, vídeos (`youtubeId` só no dia de cada aula), `PROGRAMA_URL` e `PREVIEW_EMAILS` ficam na config no topo do `<script>`. Gravações 01–05 encerram 17/01/2027 18h. `noindex`. Ver `docs/ai/cptel.md`.
- `cptel-presenca-aula-01..06`: fichas de presença geradas por `node scripts/gerar-cptel-presenca.mjs` (editar o gerador, nunca o HTML). Gravam no Supabase (`fichas_presenca`), registram no CRM por `/p/<slug>/api/inscricao` (tags `cptel`, `cptel-presenca` e o slug) e levam ao short link `l.leandrostecca.com.br/cptel-aula0N-youtube`.
