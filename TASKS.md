# TASKS — lst-paginas

Atualizado: 2026-12-02 · Sessão/WP: cptel-pv03-vsl01 no ar (1ba6dc2e) · Branch/commit: sentinela-tag-paginas
Progresso: 100% · próximo: Chefe testa vsl01 no celular (VSL nova, botão dentro do vTurb, auto-scroll do vTurb desligado); negritos extras da pv03; t.js 404 em 9 páginas
Verificar: local: node --test scripts/*.test.mjs

## Objetivo
Manter todas as páginas `leandrostecca.com.br/p/*` no Worker único `w-lst-paginas`. WP atual: PV do Curso Prático Transformando Excelência em Lucro (`/p/cptel-pv01`), no ar e indexável, com todos os slugs em 200.

## Estado agora
- NO AR (w-lst-paginas 1ba6dc2e, 02/12): cptel-pv03-vsl01 (VSL vTurb 6b1073308 no topo, sem botão na 1ª dobra (botão dentro da VSL), rodapé visível, sem barra fixa) + horário 'Segunda a sexta e domingo. Sempre às 20h.' nas 3 pv03; rollback 4ed47a3f. deploy-full com smoke paralelo; build com espelho em paralelo (13 min → 29 s, dist idêntico).
- NO AR (w-lst-paginas 08dc0122, 02/12): cptel-pv03-teste-track (cópia da pv03, checkout pay.hub.la/OLiASrbAxBZwJpav7ErV direto; 88 slugs em 200).
- Antes (w-lst-paginas fef30a2e, 01/12): cptel-pel-pv01 publicada (87 slugs; deploy-full espera 60s antes do smoke, slug novo caía por 404 em cache); rollback fbaf81c8.
- Antes (fbaf81c8, 01/12): guard vTurb removido (exceção do Chefe: player pode puxar a fonte dele); rollback e0d2e5b5.
- Antes (e0d2e5b5, 01/12): correções da auditoria — woff2 relativos + trava woff2-existe (198 woff2 em 200), guard do vTurb contra Google Fonts em runtime (19 páginas), .fin strong legível; rollback db2c9b74.
- Antes (db2c9b74, 01/12): pv03 com 9 ajustes do Chefe (depoimentos no vão, desejos e stack em cartões, fotos dos cases, Elisa alinhada, sem cronômetro, ingresso no stack, números em ouro, 56 <strong> (10 do briefing + frases-chave); negrito no claro #8A5F00 por contraste — Chefe pode pedir Ouro puro); rollback 77dd5225.
- Antes (w-lst-paginas 77dd5225, 01/12, zero Google Fonts nas 86 páginas (woff2 em /p/_fonts, trava no build) + domingo 20h; rollback 31d28287 → 6aecb2c0; antes 9230a7a9 auditoria LIMPO; antes a4372a5e, 86 slugs em 200): cptel-pv03 ingresso (15 blocos, noindex, checkout cptel-tck-padrao, replay A, domingo 20h; copy-check `node scripts/cptel-pv03-copy-check.mjs` 0 ausentes); rollback 245f7f0c. Antes: cptel-aulas + presenças (auditoria LIMPO a899fb4e).
- Antes: df3f6d85, 78 slugs: cptel-pv02 v2 (fotos das alunas, selo, logo Central, ícones DS v2, negrito, 'lucro é liberdade'; rollback d8ff7c74) (copy v5 literal, noindex, 13 imagens geradas, checkout cptel-tck-padrao). Rollback: e4c51236 (pv02 sem ajuste mobile); 48750166 (sem pv02). cptel-pv01 intacta; pv03 livre (404). Rollback: 6b9991b0 (antes do ingresso dourado e painel navy); 536d6e4c (pv01/02/03 antigas).
- Auditoria: delta c949de9..HEAD (bônus, A4/A5, checkout, balde, fundo do hero, fonte, dock, depoimentos, ingresso, stack, favicon, selo) NÃO auditado; publicado antes por ordem do Chefe.

## Decisões
- cptel: checkout = /r/check/cptel-tck-padrao (302 Hub.la, cupom CPTELSPECIAL011), nas 3 PVs; direito de uso dos depoimentos confirmado (Chefe, 26/11).
- Um Worker só para `/p/*`; página nova = `extra-pages/<slug>/` + deploy-full (Chefe).
- GTM fora (11/11, Chefe); pixel Meta só via Sentinela, `meta_mirror_browser=true`.
- cptel-pv01: indexável; sem vídeo; CTAs acima do preço → `#oferta`, do preço para baixo → checkout (link virá do Chefe) (Chefe, 25/11).
- cptel-pv03 (01/12, Chefe): ingresso 15 blocos do briefing 00-briefing-pagina-ingresso-cptel; checkout /r/check/cptel-tck-padrao; gravação versão A; domingo 20h; slug pv03 reaproveitado; cases e Fabiana autorizados.

## Feito
- cptel-pv01 auditada (LIMPO) e publicada 25/11; rollback alvo 90ae32d2.
- cptel-pv02 publicada 30/11: copy-check `node scripts/cptel-pv02-copy-check.mjs` (151 linhas, 0 ausentes, controle negativo ok); revisada em 390/1440.
- WP-10 beacon A/B no ar; pel-pv01 v9 no ar (noindex).

## Em andamento
- cptel-pel-pv01: NO AR 01/12 (noindex), checkout = mesmo da pel-pv01 (`pel-garantir-vaga-pv`, Chefe); textos de Virada/quinta 23h59/bônus/fim de ano a definir (Chefe).
- CRM das presenças: tags `cptel, cptel-presenca, <slug>` (6471fd8) no ar desde o deploy a4372a5e. Ficha PEL (/q, w-quiz-tool) provada no CRM em 01/12 pelo Chefe; presença ainda sem envio real de teste. Contato do Chefe ficou com tags de teste (PEL, cptel, q/cptel-pel-ficha-de-interesse) — Chefe remove.

## Pendente (em ordem)
00. Auditorias 01/12: fontes NAO_LIMPO (5888bae) e pv03 NAO_LIMPO (3ce8fa1c) → correções no ar e0d2e5b5 → reauditoria do delta LIMPO (5a0e891, ciclo 1; 194 woff2 em 200, guard vTurb provado em 7 páginas). Aberto p/ Chefe: manter os 46 negritos extras da pv03 ou deixar só os 10 do briefing. Fora do delta: `t.js` 404 em col-pvia01, dpl-pv02, lps-pv01, lps-pvia02, pda-pv01, plo-pv01* (9 páginas). Guard vTurb removido por exceção do Chefe (01/12).
0. Chefe: faxina do Chromium de teste (hook barra rm do agente): `cd ~/snap/chromium/common && rm -rf audc3 aud-pel-1655837 audtmp cptel-fix-a1 cptel-pel-fork cptel-prof cptel-prof2 cptel-prof3 cptel-prof360 pf2637894 pfhero_out shot shotprof vslpage *.png *.html`. Criar short links `cptel-aula01..06-youtube` e `cptel-grupo-ficha` (fim da ficha /q/cptel-pel); apagar perfis Chromium `~/snap/chromium/common/{cptel-*,aud-pel-*}`; colar PREVIEW_EMAILS e PROGRAMA_URL em cptel-aulas; youtubeId de cada aula só no dia.
1. cptel-pv01/02: FAQ completa (Chefe).
2. cptel-pv02 (dono): vídeos de Elisa, Andrea, Fabiana, Nadja; logo negativo; tela da Central; termos/privacidade; horário do domingo; og.jpg sem logo; 78% a confirmar; tirar noindex. Auditoria 30/11 (baixo, abertos): logo 157 KB, bonus-* sem desfoque, HTML/a11y (eyebrow h2); auditoria v2 LIMPO 30/11, baixos: negrito em 5 textos de 2 linhas, linha 560 sem negrito em 360px, selo diz "RISCO ZERO" (Chefe confirma), sem srcset, dobra 10 com fotos da PV01.
3. pel-pv01: autorização dos alunos, contrato da garantia, valores do stack (inventados), direitos de prints de terceiros; tirar noindex só depois — Chefe.
4. col-pvia-frufru03: bloco "Dúvidas?", bio do Leandro — Chefe.
5. Visual: rótulo dourado "BÔNUS DO LOTE 02" e `.selo span` no couro abaixo de AA (2,4–4,0); hero-cena retrato ampliado ~2x em 2140px e og:image retrato (pedir corte paisagem ~2400px).
6. Monitor externo de slugs fora do ar; `/ativos-d` na raiz dá 404.
7. `w-lst-paginas/package-lock.json` fora de sincronia (miniflare 4 no lock × ^3 no package.json): `npm ci` falha.

## Bloqueios
- Nenhum para a PV01.

## Referências
- Build: `node scripts/build-full-dist.mjs`. Deploy: `cd w-lst-paginas && CONFIRMO=sim ./deploy-full.sh` (sem CONFIRMO só checa).
- Rollback: `wrangler deployments list` / `wrangler rollback <id>` via cofre (`~/.config/apolo/cf-deploy.sh`).
- gitleaks: `gitleaks protect --staged -c .gitleaks.toml` (chave anon Supabase liberada em extra-pages).
- Docs: `docs/MANUAL.md`, `docs/ai/cptel.md`.

## Não fazer
- Deploy de `dist/` parcial (28/10: 36 páginas em 404).
- `wrangler deploy` cru ou Worker novo para página.
- `url.toString()+"/"` no Worker (09/11: loop 301 com query).
- Deploy do w-lst-kal-pv por `deploy.sh` (roda build.mjs).
