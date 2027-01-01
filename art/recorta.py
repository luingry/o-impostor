"""Recorta ícones em arquivos centralizados: recorta.py folha.png destino id1 ... id12 (folha 4x3) ou um id só. "-" pula."""
import sys
import numpy as np
from PIL import Image

SIZE, MARGIN = 200, 14


def runs(lit, want):
    """Junta as faixas acesas até sobrarem `want`, unindo sempre pelo menor vão."""
    idx = np.flatnonzero(np.diff(np.concatenate(([0], lit.astype(int), [0]))))
    spans = [list(s) for s in zip(idx[::2], idx[1::2]) if s[1] - s[0] > 2]
    while len(spans) > want:
        gaps = [spans[i + 1][0] - spans[i][1] for i in range(len(spans) - 1)]
        i = int(np.argmin(gaps))
        spans[i : i + 2] = [[spans[i][0], spans[i + 1][1]]]
    if len(spans) != want:
        sys.exit(f"esperava {want} faixas, achei {len(spans)}")
    return spans


sheet, out, ids = sys.argv[1], sys.argv[2], sys.argv[3:]
pixels = np.asarray(Image.open(sheet).convert("RGB")).astype(float)
# O preto do fundo vira 0 para sumir no mix-blend-mode: screen.
pixels = np.clip((pixels - 26) / (255 - 26), 0, 1) * 255
lit = pixels.max(axis=2) > 60
names = iter(ids)
rows_wanted, cols_wanted = (3, 4) if len(ids) == 12 else (1, 1)
for top, bottom in runs(lit.sum(axis=1) > 2, rows_wanted):
    for left, right in runs(lit[top:bottom].sum(axis=0) > 2, cols_wanted):
        name = next(names)
        if name == "-":
            continue
        rows = np.flatnonzero(lit[top:bottom, left:right].any(axis=1))
        box = (left, top + rows[0], right, top + rows[-1] + 1)
        icon = Image.fromarray(pixels.astype(np.uint8)).crop(box)
        icon.thumbnail((SIZE - 2 * MARGIN,) * 2, Image.LANCZOS)
        tile = Image.new("RGB", (SIZE, SIZE))
        tile.paste(icon, ((SIZE - icon.width) // 2, (SIZE - icon.height) // 2))
        tile.save(f"{out}/{name}.webp", quality=84)
