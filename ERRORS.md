# Erros e soluções

## ffmpeg: "Segmentation fault" ao recortar os ícones de categoria
- **Sintoma:** `art/export.sh` criava todos os `public/img/cat/*.webp` com 0 byte.
- **Causa:** o filtro `colorlevels` logo depois do `crop`, sem formato de pixel definido, derruba esta versão do ffmpeg.
- **Solução:** pôr `format=gbrp` antes de `colorlevels`. O recorte hoje é feito por `art/recorta.py`.

## Ícone de categoria com pedaço do vizinho
- **Sintoma:** lasca de outro desenho na borda e ícones descentralizados.
- **Causa:** o Gemini não respeita a grade exata, então dividir a folha em células iguais corta errado.
- **Solução:** `art/recorta.py` acha os vãos entre os desenhos e centraliza cada um.
