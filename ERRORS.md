# Erros e soluções

## ffmpeg: "Segmentation fault" ao recortar os ícones de categoria
- **Sintoma:** `art/export.sh` criava todos os `public/img/cat/*.webp` com 0 byte.
- **Causa:** o filtro `colorlevels` logo depois do `crop`, sem formato de pixel definido, derruba esta versão do ffmpeg.
- **Solução:** pôr `format=gbrp` antes de `colorlevels`. O recorte hoje é feito por `art/recorta.py`.

## Ícone de categoria com pedaço do vizinho
- **Sintoma:** lasca de outro desenho na borda e ícones descentralizados.
- **Causa:** o Gemini não respeita a grade exata, então dividir a folha em células iguais corta errado.
- **Solução:** `art/recorta.py` acha os vãos entre os desenhos e centraliza cada um.

## Versão nova não aparece para quem já abriu o jogo
- **Sintoma:** depois de publicar, o celular continua mostrando a versão anterior.
- **Causa:** o service worker serve a cópia guardada e baixa a nova em segundo plano, sem recarregar a página. App aberto entre os recentes nem verifica.
- **Solução:** `src/update.ts` procura versão nova ao abrir, ao voltar para o app e de hora em hora, e recarrega fora da partida.

## App mais alto que a tela ao voltar do segundo plano
- **Sintoma:** ao retomar o app, a tela cresce um pouco, os botões de baixo ficam cortados e a página rola.
- **Causa provável:** `html` media `100%` e `.app` media `100dvh`. Com o `dvh` desatualizado, a diferença vira rolagem (reproduzido simulando as duas medidas diferentes; não observado em aparelho).
- **Solução:** `.app` fica com `position: fixed; inset: 0` e o documento não rola. Não usar `dvh` na altura do app.
