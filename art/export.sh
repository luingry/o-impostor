#!/bin/bash
# art/raw/*.png -> public/ (webp das cenas, recorte dos ícones de categoria e ícones do PWA)
cd "$(dirname "$0")"
W="ffmpeg -v error -y"
# 2% de corte tira a borda gasta do papel.
for n in inocente impostor vit_impostor vit_inocentes; do $W -i raw/$n.png -vf "crop=iw*0.96:ih*0.96" -c:v libwebp -quality 82 ../public/img/$n.webp; done
$W -i raw/heroi.png -vf "crop=iw*0.97:ih*0.97" -c:v libwebp -quality 82 ../public/img/heroi.webp
# Cada folha tem 12 ícones em 4 colunas por 3 linhas. Precisa de Python com Pillow e NumPy (PY=caminho, se preciso).
folha(){ f=$1; shift; "${PY:-python}" recorta.py raw/$f.png ../public/img/cat "$@"; }
folha categorias comida bichos lugares profissoes casa telas esportes brasil festa musica tecnologia personagens
folha categorias2 corpo roupas escola natureza transportes mundo famosos brinquedos marcas terror - historia
folha viagem viagem
$W -i raw/icone.png -filter_complex "scale=192:192,split[a][b];[a]palettegen=64[p];[b][p]paletteuse=dither=none" ../public/icons/icon-192.png
$W -i raw/icone.png -filter_complex "scale=512:512,split[a][b];[a]palettegen=64[p];[b][p]paletteuse=dither=none" ../public/icons/icon-512.png
$W -i raw/icone.png -filter_complex "scale=512:512,split[a][b];[a]palettegen=64[p];[b][p]paletteuse=dither=none" ../public/icons/icon-maskable-512.png
$W -i raw/icone.png -filter_complex "scale=180:180,split[a][b];[a]palettegen=64[p];[b][p]paletteuse=dither=none" ../public/icons/apple-touch-icon.png
