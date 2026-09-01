# -*- coding: utf-8 -*-
from PIL import Image
import re, io, glob, os, json, collections
Image.MAX_IMAGE_PIXELS = None

WIDTHS = [480, 768, 1080, 1440]
OUT = "assets/img"
os.makedirs(OUT, exist_ok=True)

used = collections.defaultdict(set)
for f in glob.glob("*.html"):
    s = io.open(f, encoding="utf-8").read()
    for m in re.findall(r'(?:src|href)="/?(assets/images/[^"]+)"', s): used[m].add(f)
    for m in re.findall(r'url\(["\']?/?(assets/images/[^)"\']+)', s): used[m].add(f)

manifest = {}
skip_ext = (".svg", ".woff", ".woff2", ".ico")
before = after = 0
for src in sorted(used):
    if not os.path.exists(src) or src.lower().endswith(skip_ext): continue
    if "/opengraph/" in src: continue
    try: im = Image.open(src)
    except Exception: continue
    before += os.path.getsize(src)
    im = im.convert("RGBA" if im.mode in ("RGBA","LA","P") and "transparency" in im.info else "RGB")
    stem = re.sub(r'[^a-zA-Z0-9_-]', '-', os.path.splitext(os.path.basename(src))[0])[:52]
    ow, oh = im.size
    entry = {"w": ow, "h": oh, "webp": {}, "avif": {}}
    targets = [w for w in WIDTHS if w < ow] + [ow if ow <= WIDTHS[-1] else WIDTHS[-1]]
    targets = sorted(set(targets))
    for w in targets:
        h = max(1, round(oh * w / ow))
        r = im.resize((w, h), Image.LANCZOS)
        wp = f"{OUT}/{stem}-{w}.webp"
        r.save(wp, "WEBP", quality=80, method=6)
        entry["webp"][w] = wp; after += os.path.getsize(wp)
        ap = f"{OUT}/{stem}-{w}.avif"
        try:
            r.save(ap, "AVIF", quality=52, speed=5)
            entry["avif"][w] = ap; after += os.path.getsize(ap)
        except Exception: pass
    entry["widths"] = targets
    manifest[src] = entry
json.dump(manifest, open("seo-audit/img-manifest.json","w"), indent=1)
print(f"sources processed : {len(manifest)}")
print(f"variants written  : {sum(len(e['webp'])+len(e['avif']) for e in manifest.values())}")
print(f"original weight   : {before/1e6:.1f} MB")
print(f"variant weight    : {after/1e6:.1f} MB")
