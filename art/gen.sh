#!/bin/bash
# gen.sh nome "prompt" [ref...] -> art/raw/nome.jpg via Antigravity CLI (generate_image)
n="$1"; p="$2"; shift 2; cd "$(dirname "$0")" || exit 1; mkdir -p raw; A="$(pwd -W 2>/dev/null || pwd)/raw"; r=""
for x in "$@"; do r="$r $A/$x"; done
[ -n "$r" ] && r="Pass these absolute image paths as input images to the tool:$r."
cd "$A"
timeout 400 agy --mode accept-edits --print-timeout 380s -p "Call your generate_image tool exactly once, with image name '$n' . $r Do not run any shell command, do not copy or move files, do not draw with code; after the tool returns just answer DONE. Prompt to pass faithfully: $p" </dev/null >"../log_$n.txt" 2>&1
f=$(ls -t ~/.gemini/antigravity-cli/brain/*/"$n"_*.* 2>/dev/null | grep -E '\.(jpg|png|webp)$' | head -1)
[ -n "$f" ] && ffmpeg -v error -y -i "$f" "$A/$n.png" && ffprobe -v error -show_entries stream=width,height -of csv "$A/$n.png" | sed "s/^/$n /" || { echo "FAIL $n"; tail -3 "../log_$n.txt"; }
