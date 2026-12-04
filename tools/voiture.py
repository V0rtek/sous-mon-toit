"""The car (04/12): the two front seats seen through the side window, a stand-in drawn by code until the real decor.

Built in 3D and projected, turned 20 degrees toward the camera like the people (their car sheet is at 20 degrees): the
front of the car comes toward us, its side runs away to the left. The camera is at the height of the window's bottom
edge, so that edge is one straight line on screen (y = S) for both of them: the car poses are cut there.

python tools/voiture.py  ->  bg/voiture_a(.webp, _fg.webp): seen from the passenger's side, the car goes right (the
passenger near the camera, the driver behind him, the steering wheel in front of the driver); bg/voiture_b: the reverse
angle, from the driver's side (mirrored, the wheel in front of the near seat). bg = the inside of the car, transparent
where the outside shows (its far windows, around the car); _fg = the near side of the car, over the people. The outside
is its own strips, they scroll behind (a moving car): bg/voiture_ville (far city, tiles every 2400 px), bg/voiture_lampes
(street lamps, every 1600 px), bg/voiture_lumiere (the lamps' light passing over the people, in front of them).
It prints where the two sit (the spots of tests.js: [x, feet, height]).
"""
import math
import random
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

OUT = Path(__file__).resolve().parent.parent / 'bg'
W, H, S = 2400, 1350, 930          # the decor; S = the horizon = the window's bottom edge (the camera is at its height)
K = 2                              # drawn at twice the size, then reduced (smooth edges)
INK, TRIM = (12, 12, 16, 255), (20, 20, 25, 255)
PAINT, PAINT_D, PAINT_L = (46, 64, 94, 255), (33, 46, 70, 255), (84, 108, 146, 255)
INNER, SEAT, SEAT_L, ROOFIN = (30, 30, 36, 255), (34, 34, 41, 255), (47, 47, 56, 255), (35, 34, 41, 255)

# the car, in metres: x toward its front, y up from the ground, z across (0 = the side near the camera, -1.8 = the far
# side). The window's bottom edge at 1 m, its top at 1.55 (a little taller than a real car: the poses go from the head
# to the bottom of the chest)
SILL, TOP, ROOF, WIDTH = 1.0, 1.55, 1.62, 1.8
TURN = math.radians(20)            # the car turned toward the camera, like the people
DIST, CAMX = 3.4, 0.5              # the camera: how far from the near side, how far forward (m)
SEATS = {'near': (-0.34, -0.48), 'far': (-0.34, -1.32)}   # where each one sits: x of his spot, z (the middle of his seat)
NEAR_H = 1300                      # the near one's full height on screen (px): sets the lens
_, z0 = SEATS['near']
_d0 = DIST - (z0 * math.cos(TURN) + SEATS['near'][0] * math.sin(TURN))
F = NEAR_H * _d0 / 1.75
CX = 1100 - F * (SEATS['near'][0] * math.cos(TURN) - z0 * math.sin(TURN) - CAMX) / _d0   # the near one at x = 1100


def depth(x, y, z):
  return DIST - (z * math.cos(TURN) + x * math.sin(TURN))


def P(x, y, z):
  """The car's point (m) -> the decor (px)."""
  d = depth(x, y, z)
  return (CX + F * (x * math.cos(TURN) - z * math.sin(TURN) - CAMX) / d, S - F * (y - SILL) / d)


def spot(seat):
  x, z = SEATS[seat]
  px, _ = P(x, SILL, z)
  h = F * 1.75 / depth(x, SILL, z)
  return [round(px), round(S + 0.43 * h), round(h)]   # feet: the car poses' cut (0.43 of his height above them) on S


def k(pts):
  return [(x * K, y * K) for x, y in pts]


def side(pts, z):
  return [P(x, y, z) for x, y in pts]


def poly(d, pts, fill, line=INK, w=6):
  d.polygon(k(pts), fill=fill)
  if line: d.line(k(pts + pts[:1]), fill=line, width=w * K, joint='curve')


def layer():
  im = Image.new('RGBA', (W * K, H * K), (0, 0, 0, 0))
  return im, ImageDraw.Draw(im)


def done(im):
  return im.resize((W, H), Image.LANCZOS)


def rounded(a0, a1, b0, b1, r):
  """A rectangle with its two top corners rounded (radius r, m), as (a, b) points: a across, b up."""
  pts = [(a0, b0)]
  for c, t0 in ((a0 + r, math.pi), (a1 - r, math.pi / 2)):
    pts += [(c + r * math.cos(t0 - i * math.pi / 16), b1 - r + r * math.sin(t0 - i * math.pi / 16)) for i in range(9)]
  return pts + [(a1, b0)]


def box(d, x0, x1, y0, y1, z0, z1, fill, light, r=0.04):
  """A box seen from the camera, its top rounded: its front (x1) and its near side (z1) are the faces we see."""
  poly(d, [P(x1, y, z) for z, y in rounded(z0, z1, y0, y1, r)], light)    # its front
  poly(d, [P(x, y, z1) for x, y in rounded(x0, x1, y0, y1, r)], fill)     # its near side


# the near side's openings (x, y on the plane z = 0); the far side has the same ones at z = -WIDTH
FRONT_WIN = [(-0.62, TOP), (-0.15, TOP + 0.015), (0.28, TOP), (0.92, SILL), (-0.62, SILL)]
REAR_WIN = [(-1.10, TOP), (-0.73, TOP), (-0.73, SILL), (-1.48, SILL), (-1.32, 1.28)]
BODY = [(-2.35, 0.2), (-2.35, 1.05), (-1.75, 1.09), (-1.25, ROOF), (0.33, ROOF), (1.12, 1.08), (2.30, 0.99), (2.36, 0.2)]


def wheel_ring(zc):
  """The steering wheel: a ring of 19 cm in front of that seat, leaning forward at the top (its column rises toward him)."""
  a, r, c = math.radians(25), 0.19, (0.16, 0.95, zc)
  u, v = (0, 0, 1), (math.sin(a), math.cos(a), 0)
  return [P(c[0] + r * (math.cos(t) * u[0] + math.sin(t) * v[0]), c[1] + r * math.sin(t) * v[1], c[2] + r * math.cos(t)) for t in [i * math.pi / 36 for i in range(72)]]


def inside(wheel_z):
  """The inside of the car, only where the near windows let it show; its far windows are holes (the outside shows)."""
  im, d = layer()
  # the far wall (its inner side), its windows cut out; the headliner (seen from below)
  poly(d, side([(-2.2, SILL - 0.05), (-2.2, ROOF), (1.3, ROOF), (1.3, SILL - 0.05)], -WIDTH), INNER, None)
  for p in (FRONT_WIN, REAR_WIN):
    q = side(p, -WIDTH); d.polygon(k(q), fill=(0, 0, 0, 0)); d.line(k(q + q[:1]), fill=INK, width=6 * K)
  poly(d, side([(-0.73, TOP), (-0.62, TOP), (-0.62, SILL), (-0.73, SILL)], -WIDTH), TRIM, INK, 5)   # its B-pillar
  poly(d, [P(-1.3, ROOF - 0.04, -0.02), P(0.36, ROOF - 0.04, -0.02), P(0.36, ROOF - 0.04, -WIDTH + 0.02), P(-1.3, ROOF - 0.04, -WIDTH + 0.02)], ROOFIN, None)   # dark, no outline: it must not show as a shape
  # the windshield, from inside: dark glass, the road far ahead (a few lights), a reflection
  ws = [P(0.36, ROOF - 0.04, -0.02), P(1.12, 1.07, -0.02), P(1.12, 1.07, -WIDTH + 0.02), P(0.36, ROOF - 0.04, -WIDTH + 0.02)]
  poly(d, ws, (20, 28, 46, 255))
  gl, gd = layer()
  for (x, y, z, c) in ((1.0, 1.12, -0.7, (255, 80, 70)), (1.0, 1.12, -0.82, (255, 80, 70)), (1.0, 1.16, -1.3, (255, 235, 190)), (0.8, 1.25, -1.1, (255, 210, 140))):
    px, py = P(x, y, z); gd.ellipse(k([(px - 7, py - 7), (px + 7, py + 7)]), fill=c + (255,))
  gl = gl.filter(ImageFilter.GaussianBlur(6 * K))
  m = Image.new('L', gl.size, 0); ImageDraw.Draw(m).polygon(k(ws), fill=255)
  im.alpha_composite(Image.composite(gl, Image.new('RGBA', gl.size), m))
  d = ImageDraw.Draw(im)
  d.polygon(k([P(0.5, 1.5, -0.4), P(0.6, 1.44, -0.4), P(1.05, 1.1, -1.0), P(1.0, 1.13, -1.0)]), fill=(255, 255, 255, 20))
  # the rear-view mirror, hanging from the headliner at the top of the windshield
  d.line(k([P(0.44, ROOF - 0.04, -0.9), P(0.44, 1.48, -0.9)]), fill=INK, width=8 * K)
  poly(d, [P(0.44, 1.42, -0.78), P(0.44, 1.49, -0.78), P(0.44, 1.49, -1.02), P(0.44, 1.42, -1.02)], (30, 30, 36, 255), INK, 5)
  # the dashboard (its top just above the door)
  poly(d, [P(0.50, SILL - 0.05, -0.02), P(0.56, 1.10, -0.02), P(1.12, 1.07, -0.02), P(1.12, 1.07, -WIDTH + 0.02), P(0.56, 1.10, -WIDTH + 0.02), P(0.50, SILL - 0.05, -WIDTH + 0.02)], (28, 28, 33, 255))
  d.line(k([P(0.56, 1.10, -0.02), P(0.56, 1.10, -WIDTH + 0.02)]), fill=(72, 72, 82, 255), width=4 * K)
  # the back seat (through the rear window): its back and two headrests, nobody
  box(d, -1.50, -1.32, SILL - 0.1, 1.12, -WIDTH + 0.05, -0.05, SEAT, SEAT_L, 0.06)
  for zc in (-1.35, -0.45):
    box(d, -1.44, -1.34, 1.13, 1.30, zc - 0.12, zc + 0.12, SEAT, SEAT_L, 0.05)
  # the front seats (the far one first): the seat back, the headrest behind the head; the steering wheel in front of
  # the driver (its middle hides under the door: his hands are there)
  for zc in sorted([SEATS['far'][1], SEATS['near'][1]]):
    x = SEATS['near'][0]
    box(d, x - 0.28, x - 0.14, SILL - 0.1, 1.26, zc - 0.25, zc + 0.25, SEAT, SEAT_L, 0.08)
    box(d, x - 0.21, x - 0.11, 1.29, 1.48, zc - 0.12, zc + 0.12, SEAT, SEAT_L, 0.06)
    if wheel_z is not None and abs(zc - wheel_z) < 0.01:
      ring = wheel_ring(zc)
      d.line(k(ring + ring[:1]), fill=INK, width=26 * K, joint='curve')
      d.line(k(ring + ring[:1]), fill=(34, 34, 40, 255), width=15 * K, joint='curve')
      d.line(k([P(0.16, 0.95, zc), P(0.40, 0.88, zc)]), fill=(30, 30, 36, 255), width=24 * K)
  # only what the near windows show
  win = Image.new('L', im.size, 0)
  for p in (FRONT_WIN, REAR_WIN): ImageDraw.Draw(win).polygon(k(side(p, 0)), fill=255)
  win = win.filter(ImageFilter.MaxFilter(9))   # a little past the edges: the frame covers them
  return done(Image.composite(im, Image.new('RGBA', im.size), win))


def body():
  """The near side of the car, over the people: the door hides them below the window."""
  im, d = layer()
  # the windshield, seen from outside (to the right of the near A-pillar), and the hood, almost edge-on
  poly(d, [P(0.33, ROOF, 0), P(1.12, 1.08, 0), P(1.12, 1.08, -WIDTH), P(0.33, ROOF, -WIDTH)], (22, 30, 48, 255))
  d.polygon(k([P(0.45, 1.56, -0.3), P(0.55, 1.5, -0.3), P(1.0, 1.15, -1.2), P(0.95, 1.18, -1.2)]), fill=(255, 255, 255, 30))
  poly(d, [P(1.12, 1.08, 0), P(2.3, 0.99, 0), P(2.3, 0.99, -WIDTH), P(1.12, 1.08, -WIDTH)], PAINT_L)
  # the side, its lower half darker, a crease
  poly(d, side(BODY, 0), PAINT)
  low = side([(-2.35, 0.2), (-2.35, 0.82), (2.33, 0.82), (2.36, 0.2)], 0)
  poly(d, low, PAINT_D, None)
  d.line(k(side([(-2.35, 0.83), (2.33, 0.83)], 0)), fill=PAINT_L, width=5 * K)
  # the wheels: arches and tyres (their tops show at the bottom corners)
  for xc in (-1.45, 1.45):
    arch = side([(xc + 0.44 * math.cos(t), 0.34 + 0.44 * math.sin(t)) for t in [i * math.pi / 24 for i in range(25)]], 0)
    poly(d, arch, (14, 14, 18, 255))
    tyre = side([(xc + 0.34 * math.cos(t), 0.34 + 0.34 * math.sin(t)) for t in [i * math.pi / 24 for i in range(49)]], -0.04)
    poly(d, tyre, (28, 28, 32, 255))
    rim = side([(xc + 0.2 * math.cos(t), 0.34 + 0.2 * math.sin(t)) for t in [i * math.pi / 24 for i in range(49)]], -0.02)
    poly(d, rim, (96, 100, 110, 255))
  # the windows: holes; the B-pillar (black), the roof's edge
  for p in (FRONT_WIN, REAR_WIN):
    d.polygon(k(side(p, 0)), fill=(0, 0, 0, 0))
  poly(d, side([(-0.73, TOP), (-0.62, TOP), (-0.62, SILL), (-0.73, SILL)], 0), TRIM)
  d.line(k(side([(-1.25, ROOF), (0.33, ROOF)], 0)), fill=PAINT_L, width=6 * K)
  for p in (FRONT_WIN, REAR_WIN):
    q = side(p, 0); d.line(k(q + q[:1]), fill=INK, width=7 * K, joint='curve')
  # the window's bottom: a chrome strip (where the poses are cut)
  d.line(k(side([(-1.48, SILL), (0.94, SILL)], 0)), fill=(150, 160, 175, 255), width=10 * K)
  d.line(k([(x, y + 7) for x, y in side([(-1.48, SILL), (0.95, SILL)], 0)]), fill=INK, width=3 * K)
  # the doors' seams, the handles, the mirror
  d.line(k(side([(-0.70, SILL), (-0.70, 0.25)], 0)), fill=INK, width=4 * K)
  d.line(k(side([(0.96, SILL), (1.0, 0.82), (1.02, 0.78)], 0)), fill=INK, width=4 * K)
  for x0 in (-0.45, -1.25):
    poly(d, side([(x0, 0.86), (x0 + 0.2, 0.86), (x0 + 0.2, 0.90), (x0, 0.90)], 0.005), PAINT_L, INK, 5)
  d.line(k([P(1.0, SILL + 0.02, 0.0), P(1.02, SILL + 0.05, 0.06)]), fill=INK, width=12 * K)   # the mirror: its arm, its housing
  box(d, 0.98, 1.12, SILL + 0.03, 1.13, 0.04, 0.17, PAINT, PAINT_L, 0.03)
  # the glass: a faint sheen over the near windows (over the people too)
  gl, gd = layer()
  for x0 in (-0.42, -0.2, -1.05):
    gd.polygon(k(side([(x0, TOP), (x0 + 0.07, TOP), (x0 - 0.12, SILL), (x0 - 0.19, SILL)], 0)), fill=(255, 255, 255, 18))
  win = Image.new('L', im.size, 0)
  for p in (FRONT_WIN, REAR_WIN): ImageDraw.Draw(win).polygon(k(side(p, 0)), fill=255)
  im.alpha_composite(Image.composite(gl, Image.new('RGBA', gl.size), win))
  return done(im)


def city():
  """The far side of the street at night: the sky, buildings with lit windows. Tiles every 2400 px."""
  w, h = 2400, 1000
  im = Image.new('RGBA', (w, h)); d = ImageDraw.Draw(im)
  for y in range(h):
    t = min(1, y / S)
    d.line([(0, y), (w, y)], fill=(int(12 + 30 * t), int(16 + 30 * t), int(34 + 46 * t), 255))
  rnd = random.Random(7)
  x = 0
  while x < w:
    bw, top = rnd.randint(150, 330), rnd.randint(260, 760)
    col = rnd.choice([(24, 28, 46), (28, 31, 52), (21, 24, 40)])
    for off in (0, -w):   # drawn again one tile to the left: the strip loops
      d.rectangle([x + off, top, x + off + bw, h], fill=col + (255,), outline=(10, 12, 22, 255), width=4)
      r2 = random.Random(x)
      for wy in range(top + 30, h - 40, 46):
        for wx in range(x + off + 22, x + off + bw - 30, 38):
          if r2.random() < 0.28:
            c = r2.choice([(238, 186, 104), (230, 170, 90), (160, 196, 230)])
            d.rectangle([wx, wy, wx + 16, wy + 22], fill=c + (255,))
    x += bw + rnd.randint(-20, 40)
  im.save(OUT / 'voiture_ville.webp', quality=86)


def lamps():
  """The street lamps on the far sidewalk, close by: they rush past. Tiles every 1600 px."""
  w, h = 1600, 1000
  im = Image.new('RGBA', (w * K, h * K)); d = ImageDraw.Draw(im)
  glow = Image.new('RGBA', im.size); gd = ImageDraw.Draw(glow)
  x = 240
  gd.ellipse(k([(x + 120, 150), (x + 420, 450)]), fill=(255, 190, 110, 120))
  glow = glow.filter(ImageFilter.GaussianBlur(60 * K))
  im.alpha_composite(glow)
  d.line(k([(x, 1000), (x, 280)]), fill=INK, width=30 * K)
  d.line(k([(x, 1000), (x, 280)]), fill=(46, 48, 56, 255), width=18 * K)
  d.line(k([(x, 290), (x + 40, 250), (x + 250, 250)]), fill=INK, width=20 * K, joint='curve')
  d.line(k([(x, 290), (x + 40, 250), (x + 250, 250)]), fill=(46, 48, 56, 255), width=10 * K, joint='curve')
  d.polygon(k([(x + 210, 240), (x + 330, 240), (x + 300, 272), (x + 236, 272)]), fill=(46, 48, 56, 255), outline=INK, width=5 * K)
  d.ellipse(k([(x + 244, 266), (x + 292, 286)]), fill=(255, 232, 170, 255))
  tx = 1050   # a tree further along
  d.line(k([(tx, 1000), (tx, 560)]), fill=(30, 24, 22, 255), width=26 * K)
  for (cx, cy, r) in ((tx - 90, 520, 120), (tx + 80, 500, 130), (tx, 420, 150)):
    d.ellipse(k([(cx - r, cy - r), (cx + r, cy + r)]), fill=(18, 30, 30, 255), outline=INK, width=5 * K)
  im.resize((w, h), Image.LANCZOS).save(OUT / 'voiture_lampes.webp', quality=88)


def light():
  """Each lamp's light passing over the people (in front of them, blended): a soft warm band. Tiles every 1600 px."""
  w, h = 1600, H
  im = Image.new('RGBA', (w, h))
  for x in range(w):
    a = math.exp(-((x - 420) / 150) ** 2)
    ImageDraw.Draw(im).line([(x, 0), (x, h)], fill=(255, 178, 96, int(255 * a)))
  im.save(OUT / 'voiture_lumiere.webp', quality=88)


def save(name, bg, fg):
  bg.save(OUT / f'{name}.webp', quality=88)
  fg.save(OUT / f'{name}_fg.webp', quality=90)


if __name__ == '__main__':
  mirror = lambda im: im.transpose(Image.FLIP_LEFT_RIGHT)
  save('voiture_a', inside(wheel_z=SEATS['far'][1]), body())     # the driver is the far one
  save('voiture_b', mirror(inside(wheel_z=None)), mirror(body()))   # the driver is the near one: his wheel would land in front of the far one (read as his), left out
  city(); lamps(); light()
  n, f = spot('near'), spot('far')
  print('a: near', n, 'far', f)
  print('b: near', [W - n[0]] + n[1:], 'far', [W - f[0]] + f[1:])
