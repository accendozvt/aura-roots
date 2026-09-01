# -*- coding: utf-8 -*-
import re, io, glob, json, os
MAN = json.load(open("seo-audit/img-manifest.json"))

# sizes per wrapper context (matches the real rendered widths)
SIZES = {
 "img-wrap":        "(min-width:768px) 380px, 92vw",
 "story-img":       "(min-width:1024px) 460px, 92vw",
 "why-img":         "(min-width:1024px) 480px, 92vw",
 "why-aura-img":    "(min-width:1024px) 480px, 92vw",
 "phil-img":        "(min-width:1024px) 440px, 92vw",
 "gallery-item":    "(min-width:1200px) 300px, (min-width:900px) 32vw, (min-width:560px) 48vw, 96vw",
 "bento-card":      "(min-width:900px) 33vw, (min-width:640px) 50vw, 100vw",
 "offering-img":    "(min-width:900px) 25vw, (min-width:640px) 50vw, 100vw",
 "therapy-img":     "(min-width:640px) 50vw, 100vw",
 "kizhi-img":       "(min-width:640px) 50vw, 100vw",
 "mf-card-img":     "(min-width:900px) 33vw, (min-width:640px) 50vw, 100vw",
 "hero-img":        "(min-width:900px) 33vw, (min-width:640px) 50vw, 100vw",
 "panel":           "(min-width:768px) 50vw, 100vw",
 "wellness-banner": "100vw",
 "location-map":    "(min-width:900px) 50vw, 100vw",
 "hero-mob-img":    "50vw",
 "hero-mob-imgs":   "50vw",
}
# above-the-fold LCP candidates per page -> eager + fetchpriority=high + preload
LCP = {
 "index.html":      ["creation_2565685768", "01-BG", "02-BG"],
 "about.html":      ["creation_2565743704", "AURA-CLINIC-FINAL-3D"],
 "roots.html":      ["creation_2565678265"],
 "radiance.html":   ["10407"],
 "medifacial.html": ["creation_2565713831"],
 "contact.html":    ["134583"],
}
def stem_of(src):
    return re.sub(r'[^a-zA-Z0-9_-]','-',os.path.splitext(os.path.basename(src))[0])[:52]

def wrapper_class(pre):
    cs = re.findall(r'class="([^"]+)"', pre)
    return cs[-1].split()[0] if cs else ""

total=0
for f in sorted(glob.glob("*.html")):
    s = io.open(f, encoding="utf-8").read()
    split = s.find("<body")
    head, body = s[:split], s[split:]
    preloads = []
    out = []; pos = 0
    for m in re.finditer(r'<img\b[^>]*?>', body):
        out.append(body[pos:m.start()]); pos = m.end()
        tag = m.group(0)
        srcm = re.search(r'\bsrc="([^"]+)"', tag)
        if not srcm: out.append(tag); continue
        raw = srcm.group(1); key = raw.lstrip("/")
        if key not in MAN: out.append(tag); continue
        e = MAN[key]; stem = stem_of(key); ws = e["widths"]
        wrap = wrapper_class(body[max(0,m.start()-320):m.start()])
        sizes = SIZES.get(wrap, "100vw")
        alt = re.search(r'\balt="([^"]*)"', tag)
        alt = alt.group(1) if alt else ""
        cls = re.search(r'\bclass="([^"]*)"', tag)
        cls = f' class="{cls.group(1)}"' if cls else ""
        is_lcp = any(k in key for k in LCP.get(f, []))
        # rendered aspect preserved from source dims
        w0 = ws[-1]; h0 = max(1, round(e["h"] * w0 / e["w"]))
        avif = ", ".join(f"/assets/img/{stem}-{w}.avif {w}w" for w in ws if str(w) in e["avif"] or w in e["avif"])
        webp = ", ".join(f"/assets/img/{stem}-{w}.webp {w}w" for w in ws)
        load = 'fetchpriority="high" decoding="async"' if is_lcp else 'loading="lazy" decoding="async"'
        pic  = "<picture>"
        if avif: pic += f'<source type="image/avif" srcset="{avif}" sizes="{sizes}">'
        pic += f'<source type="image/webp" srcset="{webp}" sizes="{sizes}">'
        pic += (f'<img{cls} src="/assets/img/{stem}-{w0}.webp" srcset="{webp}" sizes="{sizes}"'
                f' width="{w0}" height="{h0}" alt="{alt}" {load}></picture>')
        out.append(pic); total += 1
        if is_lcp:
            preloads.append(f'    <link rel="preload" as="image" type="image/webp" '
                            f'href="/assets/img/{stem}-{w0}.webp" imagesrcset="{webp}" imagesizes="{sizes}" fetchpriority="high">')
    out.append(body[pos:])
    body = "".join(out)
    if preloads:
        head = head.replace('<link rel="stylesheet" href="assets/css/main.css">',
                            "\n".join(preloads) + '\n\n    <link rel="stylesheet" href="assets/css/main.css">')
        head = head.replace('<link rel="stylesheet" href="/assets/css/main.css">',
                            "\n".join(preloads) + '\n\n    <link rel="stylesheet" href="/assets/css/main.css">')
    io.open(f,"w",encoding="utf-8",newline="\n").write(head+body)
    print(f"  {f:22} images rewritten, {len(preloads)} preload(s)")
print(f"\ntotal <img> converted to <picture>: {total}")
