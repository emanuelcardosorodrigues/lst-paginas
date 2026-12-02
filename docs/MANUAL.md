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
- Fontes: Google Fonts proibido (zero requisição externa); trava `scripts/sem-google-fonts.test.mjs` no deploy-full (lista LEGADOS vazia; arquivo novo com o domínio falha).
  - Trava de woff2 (`scripts/woff2-existe.mjs`, no build): todo `url(...woff2)` em CSS/HTML de `dist` precisa existir (`/p/X` -> `dist/X`; absoluto sem `/p/` dá 404 no ar; relativo resolve pelo arquivo). Falhou, o build aborta. `fonts/fonts.css` usa caminho relativo (`url('inter-400.woff2')`); o espelho do ar ainda traz `/<slug>/fonts/...`, que o build reescreve (`woff2Relativo`). Teste com controle negativo: `scripts/woff2-existe.test.mjs`.
  - Exceção (Chefe, 01/12): o player vTurb (converteai.net) pode baixar em runtime a fonte do Google que ele injeta (headline do player); não bloquear. A regra de zero Google Fonts vale para o HTML/CSS das páginas (trava estática no build).
  - Onde ficam: `extra-pages/_fonts/` (compartilhada, servida em `/p/_fonts/`; o build copia para `dist/_fonts` e o Worker serve como asset; não é página, fica fora de `SCK_FIX_SLUGS` e de `slugs-todos.list`). Contém Inter 400-900, Bodoni Moda (normal/itálico, variável), Cormorant Garamond, Playfair Display e DM Sans (variáveis, normal/itálico), Poppins 500/600/700; subset latin (cobre pt-BR). Exceções por página: `extra-pages/testewslp/fonts/` (Begum, Public Sans); `ivo-slides` e `lps-slide-aula04..06` (fonts.css próprio).
  - Página nova com fonte (extra-pages): no `<head>`, `<link rel="preload" as="font" type="font/woff2" href="../_fonts/<arquivo>.woff2" crossorigin>` e `<style>@font-face{font-family:'X';font-style:normal;font-weight:400;font-display:swap;src:url(../_fonts/<arquivo>.woff2) format('woff2')}</style>` inline (caminho relativo: a página é servida em `/p/<slug>/`). Família que falta: baixe uma vez da API css2 com User-Agent de Chrome, só o subset latin, e salve em `extra-pages/_fonts/`.
  - Espelho do ar com Google Fonts (`col-pvia01-04`, `dpl-pv02`, `pda-pv01`): o build troca `<link>`/`@import` por `@font-face` de `/p/_fonts/` em todo HTML e CSS de `dist` (`scripts/fonts-locais.mjs`; família nova = woff2 em `extra-pages/_fonts/` + linha na tabela) e **aborta** (`ABORTADO: Google Fonts em dist`) se sobrar o domínio em qualquer arquivo HTML, CSS ou JS de `dist`.
  - Apps Vite (`col-pvia01`, `dpl-pv02`, `pda-pv01`): woff2 em `<app>/public/fonts/` e URL `/p/<slug>/fonts/<arquivo>.woff2` (mesma base do `vite.config`). Raiz (`index.html`, `index.template.html`): `public/fonts/` e `/dpl-pv01/fonts/`.
  - Gerador `scripts/gerar-cptel-presenca.mjs` já emite o bloco local; ao mexer na fonte, edite o template, não os HTML.

## Páginas
- `cptel-pel-pv01`: cópia da `pel-pv01` (Programa Excelência Lucrativa) para a base CPTEL, com preço 12x de R$ 249,98 / R$ 2.500 à vista e checkout `l.leandrostecca.com.br/pel-garantir-vaga-pv` (mesmo da pel-pv01, Chefe 01/12). `noindex, nofollow`. Textos herdados da pel-pv01 ("até quinta, 23h59" etc.) a revisar.
- `cptel-pv01`: Curso Prático Transformando Excelência em Lucro (R$ 62, lote 02), ID nova (Design System v2, tema claro). Indexável. Em 26/11 recebeu o conteúdo da antiga pv03; pv02 e pv03 apagadas (ordem do Chefe), endereços livres para variações novas. Ver `docs/ai/cptel.md`.
- `cptel-pv02`: nova PV do mesmo curso (R$ 62, lote 2), construída do briefing v5 (12 dobras, copy literal conferida por `scripts/cptel-pv02-copy-check.mjs`). `noindex, follow`; barra de lote 78%; botões das dobras 1, 3, 4 e 12 rolam até `#oferta`, o da dobra 9 vai ao checkout. As 13 imagens novas (hero, cenas, antes/depois) estão em `extra-pages/cptel-pv02/images/`; o `og.jpg` é recorte do hero, sem logo. No ar desde 30/11. Em 30/11 ganhou fotos das alunas, selo e logo da Central oficiais e ícones do DS v2 (detalhe em `docs/ai/cptel.md`).
- `cptel-pv03`: página de ingresso do curso (R$ 62, lote 2), 15 blocos, copy literal do briefing de ingresso (fora do repo; caminho em docs/ai/cptel.md) conferida por `scripts/cptel-pv03-copy-check.mjs`. `noindex, follow`; contagem até 11/01/2027 20h; botão do card e da barra fixa (após o card) vão a `/r/check/cptel-tck-padrao`, os demais a `#oferta`. Autorização dos cases confirmada (Chefe, 01/12); pendências e desvios em `docs/ai/cptel.md`. No ar em 01/12 (w-lst-paginas 77dd5225; rollback 6aecb2c0).
- `cptel-pv03-teste-track`: cópia idêntica da `cptel-pv03`; só muda o checkout (card e barra fixa) para `https://pay.hub.la/OLiASrbAxBZwJpav7ErV` direto, sem o `/r/check` (logo sem o cupom CPTELSPECIAL011), e `pay.hub.la` em `externalCheckoutHosts`. No ar em 02/12 (w-lst-paginas 08dc0122).
- `cptel-aulas`: área de aulas do CPTEL (cópia da `lps-aulas` com a ID da pv01). Datas, vídeos (`youtubeId` só no dia de cada aula), `PROGRAMA_URL` e `PREVIEW_EMAILS` ficam na config no topo do `<script>`. Gravações 01–05 encerram 17/01/2027 18h. `noindex`. Ver `docs/ai/cptel.md`.
- `cptel-presenca-aula-01..06`: fichas de presença geradas por `node scripts/gerar-cptel-presenca.mjs` (editar o gerador, nunca o HTML). Gravam no Supabase (`fichas_presenca`), registram no CRM por `/p/<slug>/api/inscricao` (tags `cptel`, `cptel-presenca` e o slug) e levam ao short link `l.leandrostecca.com.br/cptel-aula0N-youtube`.
