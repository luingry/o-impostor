# Erros e soluções

## ffmpeg: "Segmentation fault" ao recortar os ícones de categoria
- **Sintoma:** `art/export.sh` criava todos os `public/img/cat/*.webp` com 0 byte.
- **Causa:** o filtro `colorlevels` logo depois do `crop`, sem formato de pixel definido, derruba esta versão do ffmpeg.
- **Solução:** pôr `format=gbrp` antes de `colorlevels`.
