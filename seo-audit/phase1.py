# -*- coding: utf-8 -*-
import json, re, io
M = json.load(open("seo-audit/meta.json", encoding="utf-8"))
DOMAIN = "https://auraroots.in"
SLUG_URL = {"index": DOMAIN + "/"}
for k in M:
    if k != "index": SLUG_URL[k] = f"{DOMAIN}/{k}"

def esc(s): return s.replace("&", "&amp;")

for slug, meta in M.items():
    f = slug + ".html"
    s = io.open(f, encoding="utf-8").read()
    url = SLUG_URL[slug]

    # <html lang> -> en-IN
    s = re.sub(r'<html\s+lang="[^"]*"', '<html lang="en-IN"', s, count=1)

    # charset must be first element in <head>
    s = re.sub(r'\s*<meta charset="[^"]*"\s*/?>', '', s, count=1, flags=re.I)
    s = re.sub(r'(<head>)', r'\1\n    <meta charset="utf-8">', s, count=1, flags=re.I)

    # viewport
    s = re.sub(r'<meta name="viewport"[^>]*>',
               '<meta name="viewport" content="width=device-width, initial-scale=1">', s, count=1)

    # title / description
    s = re.sub(r'<title>.*?</title>', '<title>' + esc(meta["title"]) + '</title>', s, count=1, flags=re.S)
    s = re.sub(r'<meta name="description" content="[^"]*"\s*/?>',
               '<meta name="description" content="' + esc(meta["desc"]) + '">', s, count=1)

    # robots
    if re.search(r'<meta name="robots"', s):
        s = re.sub(r'<meta name="robots" content="[^"]*"\s*/?>',
                   '<meta name="robots" content="index, follow, max-image-preview:large">', s, count=1)
    else:
        s = re.sub(r'(<meta name="description"[^>]*>)',
                   r'\1\n    <meta name="robots" content="index, follow, max-image-preview:large">', s, count=1)

    # canonical
    if re.search(r'<link rel="canonical"', s):
        s = re.sub(r'<link rel="canonical" href="[^"]*"\s*/?>',
                   '<link rel="canonical" href="' + url + '">', s, count=1)
    else:
        s = re.sub(r'(<meta name="robots"[^>]*>)',
                   r'\1\n    <link rel="canonical" href="' + url + '">', s, count=1)

    # theme-color (brand primary)
    if re.search(r'<meta name="theme-color"', s):
        s = re.sub(r'<meta name="theme-color" content="[^"]*"\s*/?>',
                   '<meta name="theme-color" content="#566b30">', s, count=1)
    else:
        s = re.sub(r'(<link rel="canonical"[^>]*>)',
                   r'\1\n    <meta name="theme-color" content="#566b30">', s, count=1)

    io.open(f, "w", encoding="utf-8", newline="\n").write(s)
    print("updated", f)
