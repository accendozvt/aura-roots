# -*- coding: utf-8 -*-
import json, re, io
M = json.load(open("seo-audit/meta.json", encoding="utf-8"))
D = "https://auraroots.in"
OGW = D + "/assets/opengraph/preview.webp"
OGP = D + "/assets/opengraph/preview.png"
def esc(s): return s.replace("&", "&amp;")

for slug, meta in M.items():
    f = slug + ".html"
    s = io.open(f, encoding="utf-8").read()
    url = D + "/" if slug == "index" else f"{D}/{slug}"
    alt = esc(meta["ogalt"])

    block = f"""    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Aura Roots &amp; Radiance">
    <meta property="og:locale" content="en_IN">
    <meta property="og:url" content="{url}">
    <meta property="og:title" content="{esc(meta['ogtitle'])}">
    <meta property="og:description" content="{esc(meta['desc'])}">
    <meta property="og:image" content="{OGW}">
    <meta property="og:image:type" content="image/webp">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="{alt}">
    <meta property="og:image" content="{OGP}">
    <meta property="og:image:type" content="image/png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="{alt}">

    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="{esc(meta['ogtitle'])}">
    <meta name="twitter:description" content="{esc(meta['desc'])}">
    <meta name="twitter:image" content="{OGP}">
    <meta name="twitter:image:alt" content="{alt}">
"""
    # strip every existing og:* / twitter:* meta line
    s = re.sub(r'[ \t]*<meta (?:property="og:[^"]*"|name="twitter:[^"]*")[^>]*>\s*\n', '', s)
    # insert fresh block right after theme-color
    s = re.sub(r'([ \t]*<meta name="theme-color"[^>]*>\n)', r'\1\n' + block, s, count=1)
    io.open(f, "w", encoding="utf-8", newline="\n").write(s)
    print("og+twitter ->", f)
