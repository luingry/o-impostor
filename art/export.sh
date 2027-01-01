#!/bin/bash
# art/raw/*.png -> public/ (webp das cenas, recorte dos ícones de categoria e ícones do PWA)
cd "$(dirname "$0")"
W="ffmpeg -v error -y"
# 2% de corte tira a borda gasta do papel.
for n in inocente impostor vit_impostor vit_inocentes; do $W -i raw/$n.png -vf "crop=iw*0.96:ih*0.96" -c:v libwebp -quality 82 ../public/img/$n.webp; done
$W -i raw/heroi.png -vf "crop=iw*0.97:ih*0.97" -c:v libwebp -quality 82 ../public/img/heroi.webp
i=0
for id in comida bichos lugares profissoes casa telas esportes brasil festa musica tecnologia personagens; do
  c=$((i%4)); r=$((i/4)); i=$((i+1))
  # O preto do fundo vira 0 para sumir no mix-blend-mode: screen.
  $W -i raw/categorias.png -vf "crop=iw/4:ih/3:$c*iw/4:$r*ih/3,format=gbrp,colorlevels=rimin=0.1:gimin=0.1:bimin=0.1,scale=200:200:force_original_aspect_ratio=decrease,pad=200:200:-1:-1:black" -c:v libwebp -quality 84 ../public/img/cat/$id.webp
done
$W -i raw/icone.png -filter_complex "scale=192:192,split[a][b];[a]palettegen=64[p];[b][p]paletteuse=dither=none" ../public/icons/icon-192.png
$W -i raw/icone.png -filter_complex "scale=512:512,split[a][b];[a]palettegen=64[p];[b][p]paletteuse=dither=none" ../public/icons/icon-512.png
$W -i raw/icone.png -filter_complex "scale=512:512,split[a][b];[a]palettegen=64[p];[b][p]paletteuse=dither=none" ../public/icons/icon-maskable-512.png
$W -i raw/icone.png -filter_complex "scale=180:180,split[a][b];[a]palettegen=64[p];[b][p]paletteuse=dither=none" ../public/icons/apple-touch-icon.png
