"""Scene videos for 1 Senderos Canyon. Illustrative terrain, not a survey.
Usage: python3 build.py frames  -> key frames to check
       python3 build.py render  -> four MP4s + posters + comparison stills
"""
import sys, os, subprocess, math
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from scipy.ndimage import gaussian_filter, zoom as nzoom
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.path import Path

W, H, FPS, DUR = 1920, 1080, 30, 10
OUT = "/home/claude/video/out"
os.makedirs(OUT, exist_ok=True)
INK = (20, 32, 27); PAPER = (246, 243, 236); BRONZE = (201, 163, 106); MUTED = (143, 161, 151); BODY = (201, 211, 204)
F = "/usr/share/fonts/opentype/inter/"
def font(name, size): return ImageFont.truetype(F + name, size)
DISP = lambda s: font("InterDisplay-Light.otf", s)
REG = lambda s: font("Inter-Regular.otf", s)
SEMI = lambda s: font("Inter-SemiBold.otf", s)

def ease(t): t = max(0.0, min(1.0, t)); return t * t * (3 - 2 * t)
def win(t, a, b): return ease((t - a) / (b - a))

# ---------- terrain (fixed seed) ----------
rng = np.random.default_rng(7)
gh, gw = 270, 480
yy, xx = np.mgrid[0:gh, 0:gw] / np.array([gh, gw])[:, None, None] if False else np.mgrid[0:gh, 0:gw]
X = xx / gw; Y = yy / gh
valley_y = 0.52 + 0.16 * np.sin(X * math.pi * 1.6 + 0.4)
d = np.abs(Y - valley_y)
elev = 1 - np.exp(-(d / 0.16) ** 2)
elev += 0.35 * gaussian_filter(rng.standard_normal((gh, gw)), 14) * 6
elev += 0.25 * (1 - Y)  # Mulholland ridge to the north
elev = gaussian_filter(elev, 2)
elev = (elev - elev.min()) / (elev.max() - elev.min())
ELEV = nzoom(elev, (H / gh, W / gw), order=1)
gy, gx = np.gradient(ELEV)
SLOPE = np.hypot(gx, gy)

site_pts = [(330, 210), (620, 150), (960, 175), (1290, 140), (1590, 230), (1640, 470),
            (1560, 760), (1300, 905), (930, 930), (610, 880), (380, 790), (290, 520)]
yyf, xxf = np.mgrid[0:H, 0:W]
SITE = Path(site_pts).contains_points(np.c_[xxf.ravel(), yyf.ravel()]).reshape(H, W)
site_area = SITE.sum()
# buildable: lowest, flattest ~9% of the site
score = ELEV + 8 * SLOPE
thr = np.quantile(score[SITE], 0.11)
BUILD = SITE & (score <= thr)
BUILD = gaussian_filter(BUILD.astype(float), 3) > 0.5

def contour_layer(alpha=0.55, color="#7d9184"):
    fig = plt.figure(figsize=(W / 100, H / 100), dpi=100)
    ax = fig.add_axes([0, 0, 1, 1]); ax.set_xlim(0, W); ax.set_ylim(H, 0); ax.axis("off")
    ax.contour(ELEV, levels=34, colors=color, linewidths=0.9, alpha=alpha)
    fig.patch.set_alpha(0)
    fig.canvas.draw()
    im = Image.frombuffer("RGBA", fig.canvas.get_width_height(), fig.canvas.buffer_rgba()).copy()
    plt.close(fig); return im

CONT = contour_layer()

def mask_layer(mask, rgb, a):
    arr = np.zeros((H, W, 4), np.uint8); arr[mask] = (*rgb, a); return Image.fromarray(arr, "RGBA")
BUILD_L = mask_layer(BUILD, BRONZE, 95)
SITE_OUT = mask_layer(~SITE, INK, 150)  # dim outside the site

# 17 lots along the canyon floor
lot_px = math.sqrt(site_area * 2.0 / 263.89)  # side of a 2-acre square at this scale
cols = np.where(BUILD.any(axis=0))[0]
xs = np.linspace(cols.min() + lot_px * 0.6, cols.max() - lot_px * 0.6, 17)
lots = []
for i, x in enumerate(xs.round().astype(int)):
    ys = np.where(BUILD[:, x])[0]
    if len(ys) == 0:
        near = cols[np.argmin(np.abs(cols - x))]; ys = np.where(BUILD[:, near])[0]
    off = 0.56 if 6 <= i <= 10 else 0.28
    yc = ys.mean() + (lot_px * off if i % 2 else -lot_px * off)
    lots.append((int(x), int(yc)))
sovereign = set(range(6, 11))  # five founding parcels S-1..S-5, mid-canyon

def text(d, xy, s, f, fill, a=1.0, anchor="la"):
    if a <= 0: return
    d.text(xy, s, font=f, fill=(*fill, int(255 * a)), anchor=anchor)

def base(t, zoomamt=0.04):
    z = 1 + zoomamt * (t / DUR)
    return z

def compose(layers, z):
    img = Image.new("RGBA", (W, H), (*INK, 255))
    for L in layers: img.alpha_composite(L)
    if z != 1:
        w2, h2 = int(W * z), int(H * z)
        img = img.resize((w2, h2), Image.BILINEAR).crop(((w2 - W) // 2, (h2 - H) // 2, (w2 - W) // 2 + W, (h2 - H) // 2 + H))
    return img

def faded(L, a):
    if a >= 1: return L
    L = L.copy(); L.putalpha(L.getchannel("A").point(lambda v: int(v * a))); return L

def wiped(L, frac):
    if frac >= 1: return L
    m = Image.new("L", (W, H), 0); ImageDraw.Draw(m).rectangle((0, 0, int(W * frac), H), fill=255)
    out = Image.new("RGBA", (W, H), (0, 0, 0, 0)); out.paste(L, (0, 0), Image.composite(L.getchannel("A"), m, m)); return out

def boundary(frac, a=1.0):
    L = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    pts = site_pts + [site_pts[0]]
    segs = [(pts[i], pts[i + 1]) for i in range(len(pts) - 1)]
    lens = [math.dist(a_, b_) for a_, b_ in segs]; total = sum(lens); left = total * frac
    for (p, q), l in zip(segs, lens):
        if left <= 0: break
        k = min(1, left / l); r = (p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k)
        d.line([p, r], fill=(*BRONZE, int(255 * a)), width=3); left -= l
    return L

def chrome(d, t, scene, caption):
    text(d, (96, 72), f"SCENE {scene:02d}", SEMI(22), BRONZE, win(t, 0.2, 0.8))
    text(d, (96, H - 64), caption, REG(22), MUTED, win(t, 0.3, 1.0), anchor="ls")
    text(d, (W - 96, H - 64), "1 Senderos Canyon · Bel Air, CA 90077", REG(22), MUTED, win(t, 0.3, 1.0), anchor="rs")

def panel(img, box, a):
    if a <= 0: return
    L = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(L).rectangle(box, fill=(*INK, int(215 * a)))
    img.alpha_composite(L)

# ---------- scenes ----------
def scene1(t):
    img = compose([wiped(CONT, win(t, 0.0, 3.0)), faded(SITE_OUT, win(t, 2.0, 4.0)), boundary(win(t, 2.0, 4.5)),
                   faded(BUILD_L, win(t, 6.0, 7.5))], base(t))
    panel(img, (60, 110, 760, 480), win(t, 0.8, 1.6)); d = ImageDraw.Draw(img)
    text(d, (96, 150), "The land", DISP(84), PAPER, win(t, 1.0, 2.0))
    text(d, (96, 260), "263.89 gross acres · three raw parcels", REG(30), BODY, win(t, 3.0, 4.0))
    text(d, (96, 305), "Zoned LARE40 · $39M asking price", REG(30), BODY, win(t, 3.6, 4.6))
    text(d, (96, 380), "Over 90% too steep or protected to build", SEMI(30), BRONZE, win(t, 6.3, 7.3))
    text(d, (96, 425), "Bronze: approx. buildable canyon floor", REG(24), BODY, win(t, 6.8, 7.8))
    chrome(d, t, 1, "Illustrative terrain, not a survey · Source: Acquisition Due Diligence Brief")
    return img

def lots_layer(t, t0=0.8, step=0.28, hi=None):
    L = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    for i, (x, y) in enumerate(lots):
        a = win(t, t0 + i * step, t0 + i * step + 0.5)
        if a <= 0: continue
        isS = hi is not None and i in sovereign
        s = lot_px / 2 if i in sovereign else lot_px * 0.36
        ha = win(t, hi, hi + 0.8) if isS else 0
        fill = tuple(int(BODY[k] * (1 - ha) + BRONZE[k] * ha) for k in range(3))
        d.rounded_rectangle((x - s, y - s, x + s, y + s), radius=6, outline=(*fill, int(255 * a)), width=3,
                            fill=(*fill, int((50 + 110 * ha) * a)))
        if isS and ha > 0:
            n = sorted(sovereign).index(i) + 1
            d.text((x, y - s - 10), f"S-{n}", font=SEMI(22), fill=(*BRONZE, int(255 * ha)), anchor="ms")
    return L

def scene2(t):
    img = compose([faded(CONT, 0.8), SITE_OUT, boundary(1, 0.6), faded(BUILD_L, 0.6), lots_layer(t, hi=6.2)], base(t, 0.03))
    panel(img, (60, 110, 820, 520), win(t, 0.0, 0.8)); d = ImageDraw.Draw(img)
    text(d, (96, 150), "The enclave", DISP(84), PAPER, win(t, 0.2, 1.2))
    text(d, (96, 260), "17 proposed estate lots", REG(30), BODY, win(t, 1.2, 2.2))
    text(d, (96, 305), "85–90% kept as open space", REG(30), BODY, win(t, 1.8, 2.8))
    text(d, (96, 380), "S-1 to S-5: founding parcels, 2.00 acres each", SEMI(28), BRONZE, win(t, 6.4, 7.4))
    text(d, (96, 430), "Conceptual study. Lots exist only after the City", REG(24), BODY, win(t, 7.0, 8.0))
    text(d, (96, 464), "approves the tract map and the EIR.", REG(24), BODY, win(t, 7.0, 8.0))
    chrome(d, t, 2, "Illustrative layout, not an approved plan · Source: Offering Circular §2")
    return img

STAGES = [("Days 1–30", "Form and file", "Entities, legal suite, Form D"),
          ("Days 25–65", "Founding round", "Option deposit, CEQA and civil retainers"),
          ("Months 1–48", "Entitle and build", "Land closing, EIR, tract map, roads, water"),
          ("Months 36–72", "Sell pads", "Finished pads to end buyers and builders")]

def scene3(t):
    img = compose([faded(CONT, 0.25)], 1); d = ImageDraw.Draw(img)
    text(d, (96, 150), "The path", DISP(84), PAPER, win(t, 0.2, 1.2))
    text(d, (96, 260), "From formation to finished pads, if each approval is granted", REG(30), BODY, win(t, 0.8, 1.8))
    x0, x1, yb = 96, W - 96, 560
    d.line((x0, yb, x0 + (x1 - x0) * win(t, 1.0, 6.5), yb), fill=(*BRONZE, 255), width=3)
    cw = (x1 - x0) / 4
    for i, (when, head, sub) in enumerate(STAGES):
        a = win(t, 1.5 + i * 1.3, 2.3 + i * 1.3); cx = x0 + i * cw
        if a <= 0: continue
        d.ellipse((cx - 9, yb - 9, cx + 9, yb + 9), fill=(*BRONZE, int(255 * a)))
        text(d, (cx, yb + 50), when.upper(), SEMI(22), BRONZE, a)
        text(d, (cx, yb + 90), head, DISP(46), PAPER, a)
        words = sub.split(); half = (len(words) + 1) // 2
        text(d, (cx, yb + 160), " ".join(words[:half]), REG(22), BODY, a)
        text(d, (cx, yb + 192), " ".join(words[half:]), REG(22), BODY, a)
    text(d, (96, 880), "Phase I months run from the land closing, which depends on Stage II capital.", REG(24), MUTED, win(t, 7.0, 8.0))
    chrome(d, t, 3, "Source: Startup Roadmap §1; Offering Circular §2")
    return img

def scene4(t):
    img = compose([faded(CONT, 0.25)], 1); d = ImageDraw.Draw(img)
    text(d, (96, 150), "The founding round", DISP(84), PAPER, win(t, 0.2, 1.2))
    a = win(t, 1.0, 2.0)
    text(d, (96, 300), "$5,000,000", DISP(150), BRONZE, a)
    text(d, (96, 480), "Five $1,000,000 units · Rule 506(c) · verified U.S. accredited investors only", REG(30), BODY, win(t, 1.6, 2.6))
    for i in range(5):
        aa = win(t, 2.6 + i * 0.4, 3.1 + i * 0.4); x = 96 + i * 250
        Lb = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(Lb).rounded_rectangle((x, 570, x + 220, 700), radius=6, outline=(*BRONZE, int(255 * aa)), width=3, fill=(*BRONZE, int(40 * aa)))
        img.alpha_composite(Lb); d = ImageDraw.Draw(img)
        text(d, (x + 110, 650), f"S-{i + 1}", SEMI(34), PAPER, aa, anchor="ms")
    text(d, (96, 760), "Each unit: a right to one 2.00-acre parcel, recorded only if the tract map is approved,", REG(28), BODY, win(t, 5.0, 6.0))
    text(d, (96, 800), "plus a Class B interest in SCG Bel Air GP, LLC. Illiquid for 3–5 years. Capital at risk.", REG(28), BODY, win(t, 5.3, 6.3))
    text(d, (96, 890), "Not an offer to sell securities. Offers are made only by the private placement memorandum.", SEMI(24), PAPER, win(t, 6.5, 7.5))
    chrome(d, t, 4, "Source: Executive Summary; Startup Roadmap §3")
    return img

SCENES = [("01-site", scene1), ("02-enclave", scene2), ("03-path", scene3), ("04-founding-round", scene4)]

def render(name, fn):
    tmp = f"{OUT}/{name}.part.mp4"
    p = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
                          "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p",
                          "-movflags", "+faststart", tmp], stdin=subprocess.PIPE)
    n = DUR * FPS
    for i in range(n):
        t = i / FPS
        img = fn(t)
        fo = win(t, DUR - 0.6, DUR)  # fade to ink at the end
        if fo > 0:
            img = Image.blend(img, Image.new("RGBA", (W, H), (*INK, 255)), fo)
        p.stdin.write(img.convert("RGB").tobytes())
    p.stdin.close()
    if p.wait() == 0:
        os.replace(tmp, f"{OUT}/{name}.mp4")
    fn(8.5).convert("RGB").save(f"{OUT}/{name}-poster.webp", quality=88)

if __name__ == "__main__":
    mode = sys.argv[1]
    if mode == "frames":
        for name, fn in SCENES:
            fn(8.5).convert("RGB").save(f"{OUT}/check-{name}.jpg", quality=85)
        print("lots", len(lots), "lot_px", round(lot_px), "buildable%", round(100 * (BUILD & SITE).sum() / site_area, 1))
    else:
        for name, fn in SCENES:
            render(name, fn)
        compose([CONT, SITE_OUT, boundary(1)], 1).convert("RGB").save(f"{OUT}/01-raw-canyon-topography.webp", quality=88)
        compose([CONT, SITE_OUT, boundary(1), BUILD_L, lots_layer(99, hi=0)], 1).convert("RGB").save(f"{OUT}/01-enclave-concept-plan.webp", quality=88)
        import json
        json.dump({"lots": [{"id": i + 1, "x": round(x / W * 100, 2), "y": round(y / H * 100, 2),
                             "founding": (sorted(sovereign).index(i) + 1) if i in sovereign else None} for i, (x, y) in enumerate(lots)],
                   "site": [[round(x / W * 100, 2), round(y / H * 100, 2)] for x, y in site_pts]},
                  open(f"{OUT}/lot-geometry.json", "w"), indent=1)
