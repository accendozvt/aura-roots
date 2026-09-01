# -*- coding: utf-8 -*-
"""Subset the brand fonts to the glyphs the site actually uses."""
import re, io, glob, os
from fontTools import subset
from fontTools.ttLib import TTFont

chars=set()
for f in glob.glob("*.html"):
    s=io.open(f,encoding="utf-8").read()
    s=re.sub(r'<script.*?</script>','',s,flags=re.S)
    s=re.sub(r'<style.*?</style>','',s,flags=re.S)
    s=re.sub(r'<[^>]+>',' ',s)
    s=re.sub(r'&[a-z]+;',' ',s)
    chars|=set(s)
for f in ("llms.txt",):
    chars|=set(io.open(f,encoding="utf-8").read())
# always keep the full printable ASCII range, rupee, and common typography
chars|=set(chars)|set(chr(c) for c in range(0x20,0x7f))
chars|=set("₹—–‘’“”·•…°&@#%©®™")
text="".join(sorted(c for c in chars if c.isprintable()))
print(f"unique glyphs required: {len(text)}")

for src,out in [("assets/fonts/Aurora-gx4V6.woff2","assets/fonts/Aurora-subset.woff2"),
                ("assets/fonts/Gotham-Light.woff2","assets/fonts/Gotham-subset.woff2")]:
    before=os.path.getsize(src)
    font=TTFont(src)
    opts=subset.Options()
    opts.layout_features=["kern","liga","clig","calt","rlig"]
    opts.desubroutinize=True
    opts.name_IDs=["*"]; opts.name_legacy=True; opts.notdef_outline=True
    opts.recalc_bounds=True
    s=subset.Subsetter(options=opts)
    s.populate(text=text)
    s.subset(font)
    font.flavor="woff2"
    font.save(out)
    after=os.path.getsize(out)
    print(f"  {os.path.basename(src):24} {before/1024:6.1f} KB -> {os.path.basename(out):22} {after/1024:6.1f} KB  ({100-after/before*100:.0f}% smaller)")
