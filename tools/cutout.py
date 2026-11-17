"""Cut a portrait out of a plain, light background (e.g. the cream profile photo) into a transparent PNG.

  python tools/cutout.py <photo> <out.png> [--clean-gemini]

--clean-gemini paints over the Gemini sparkle watermark in the bottom-right corner with nearby texture first
(the photo itself is never otherwise changed: no face or expression edits).
Needs Pillow + numpy (system Python has them).
"""
import sys
from collections import deque
import numpy as np
from PIL import Image, ImageDraw, ImageFilter


def clean_gemini(im):
    w, h = im.size
    # the sparkle sits ~95 px from the right and bottom edge on a 1508 × 2000 export; scale for other sizes
    k = w / 1508
    cx, cy, r = int(w - 95 * k), int(h - 95 * k), int(58 * k)
    src = im.crop((cx - r - int(130 * k), cy - r, cx + r - int(130 * k), cy + r))
    m = Image.new('L', src.size, 0)
    ImageDraw.Draw(m).ellipse((8, 8, 2 * r - 8, 2 * r - 8), fill=255)
    im.paste(src, (cx - r, cy - r), m.filter(ImageFilter.GaussianBlur(8)))
    return im


def cutout(im):
    a = np.asarray(im).astype(float)
    h, w, _ = a.shape
    bg = np.median(np.concatenate([a[:40, :40].reshape(-1, 3), a[:40, -40:].reshape(-1, 3),
                                   a[h // 2:h // 2 + 40, :20].reshape(-1, 3)]), axis=0)
    d = np.sqrt(((a - bg) ** 2).sum(-1))
    cand = d < 28
    seen = np.zeros_like(cand)
    q = deque()
    for x in range(w):                                   # flood from the top edge and the upper 3/4 of the sides
        if cand[0, x]:
            q.append((0, x)); seen[0, x] = True
    for y in range(int(h * 0.75)):
        for x in (0, w - 1):
            if cand[y, x] and not seen[y, x]:
                q.append((y, x)); seen[y, x] = True
    while q:
        y, x = q.popleft()
        for yy, xx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
            if 0 <= yy < h and 0 <= xx < w and cand[yy, xx] and not seen[yy, xx]:
                seen[yy, xx] = True; q.append((yy, xx))
    alpha = np.where(seen, np.clip((d - 10) / 18, 0, 1), 1.0)
    al = Image.fromarray((alpha * 255).astype(np.uint8), 'L').filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.2))
    out = im.convert('RGBA'); out.putalpha(al)
    return out.crop(out.getbbox())


if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if len(args) != 2:
        sys.exit(__doc__)
    im = Image.open(args[0]).convert('RGB')
    if '--clean-gemini' in sys.argv:
        im = clean_gemini(im)
    out = cutout(im)
    out.save(args[1])
    print('cutout:', args[1], out.size)
