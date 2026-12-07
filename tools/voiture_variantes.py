"""The car's variants (07/12, Justin: « dont redraw car, maybe add variants (2) of the location to cover more (change car /
background?) »). The car is the one of tools/voiture.py, NOT redrawn: same geometry, same spots; only its paint and what
goes by outside change. The outside is drawn with lines and at most 8 rectangles per strip (« only lines, very few
rectangles (max 8 per decor) »).

python tools/voiture_variantes.py  ->  bg/voiture_{a,b}_fg_<variant>.webp (the body, another paint)
                                       bg/voiture_<variant>_loin.webp (the far strip, slow), bg/voiture_<variant>_pres.webp (fast)

  road_night   a country road at night: a dark red car; a line of trees, a moon; fence posts and a wire rushing past
  highway_day  a highway by day: a sand-coloured car; a pale sky, low hills; the guardrail and its posts rushing past
"""
import math
from PIL import Image, ImageDraw, ImageFilter

import voiture as V

OUT = V.OUT
INK = V.INK
PAINTS = {   # (side, lower half, highlights)
  'road_night': ((104, 34, 36, 255), (74, 24, 27, 255), (146, 62, 60, 255)),
  'highway_day': ((196, 178, 138, 255), (160, 142, 106, 255), (226, 212, 178, 255)),
}


def body(variant):
  V.PAINT, V.PAINT_D, V.PAINT_L = PAINTS[variant]
  a = V.body()
  b = a.transpose(Image.FLIP_LEFT_RIGHT)
  a.save(OUT / f'voiture_a_fg_{variant}.webp', quality=90)
  b.save(OUT / f'voiture_b_fg_{variant}.webp', quality=90)


def strip(w, h):
  im = Image.new('RGBA', (w * V.K, h * V.K)); return im, ImageDraw.Draw(im)


def k(pts):
  return [(x * V.K, y * V.K) for x, y in pts]


def sky_lines(d, w, h, top, bottom):
  """A sky made of lines (one per row): no rectangle."""
  for y in range(0, h * V.K, 2 * V.K):
    t = min(1, y / (h * V.K * 0.93))
    c = tuple(int(top[i] + (bottom[i] - top[i]) * t) for i in range(3)) + (255,)
    d.line([(0, y), (w * V.K, y)], fill=c, width=2 * V.K)


def ridge(d, w, base, amp, period, fill, seed):
  """A filled skyline drawn as one polyline (trees or hills), looping every w px."""
  pts = []
  for x in range(0, w + 1, 20):
    a = 2 * math.pi * x / w
    y = base - amp * (0.55 * math.sin(a * period + seed) + 0.3 * math.sin(a * period * 2.7 + seed * 2) + 0.15 * math.sin(a * period * 7.1))
    pts.append((x, y))
  d.polygon(k(pts + [(w, 1000), (0, 1000)]), fill=fill)
  d.line(k(pts), fill=INK, width=4 * V.K)


def road_night():
  w, h = 2400, 1000
  im, d = strip(w, h)
  sky_lines(d, w, h, (10, 14, 30), (40, 48, 78))
  d.ellipse(k([(1700, 170), (1790, 260)]), fill=(232, 228, 206, 255), outline=INK, width=4 * V.K)   # the moon
  ridge(d, w, 640, 90, 6, (26, 40, 44, 255), 0.7)            # far trees
  ridge(d, w, 740, 50, 11, (14, 22, 24, 255), 2.1)           # nearer trees
  im.resize((w, h), Image.LANCZOS).save(OUT / 'voiture_road_night_loin.webp', quality=86)
  w2 = 1600
  im, d = strip(w2, h)
  for x in (300, 1100):                                       # fence posts: rectangles (2)
    d.rectangle(k([(x, 610), (x + 34, 1000)]), fill=(34, 26, 22, 255), outline=INK, width=4 * V.K)
  for y in (660, 760):                                        # the wire: lines
    d.line(k([(0, y), (w2, y + 12)]), fill=(70, 70, 76, 255), width=4 * V.K)
  im.resize((w2, h), Image.LANCZOS).save(OUT / 'voiture_road_night_pres.webp', quality=88)


def highway_day():
  w, h = 2400, 1000
  im, d = strip(w, h)
  sky_lines(d, w, h, (150, 190, 226), (214, 228, 236))
  ridge(d, w, 760, 70, 3, (150, 168, 130, 255), 1.3)         # far hills
  ridge(d, w, 850, 30, 5, (122, 142, 104, 255), 0.4)         # nearer hills
  im.resize((w, h), Image.LANCZOS).save(OUT / 'voiture_highway_day_loin.webp', quality=86)
  w2 = 1600
  im, d = strip(w2, h)
  for x in (200, 1000):                                       # the guardrail's posts: rectangles (2)
    d.rectangle(k([(x, 780), (x + 30, 1000)]), fill=(120, 122, 126, 255), outline=INK, width=4 * V.K)
  d.rectangle(k([(0, 770), (w2, 812)]), fill=(178, 182, 188, 255))   # the rail: one rectangle (3)
  for y in (770, 812):
    d.line(k([(0, y), (w2, y)]), fill=INK, width=4 * V.K)
  im.resize((w2, h), Image.LANCZOS).save(OUT / 'voiture_highway_day_pres.webp', quality=88)


if __name__ == '__main__':
  for v in PAINTS:
    body(v)
  road_night()
  highway_day()
  print('done:', ', '.join(PAINTS))
