#!/usr/bin/env python3
"""Search setup for evanaama.com. Safe to run any number of times.

Run after adding or changing any page:  python3 tools/seo.py
- Adds a canonical URL and the Google and Bing verification tags to every public page's <head>
  (between the SEO markers, replaced on each run).
- Writes sitemap.xml with every public page and robots.txt pointing to it.
Codes live in site.json (google_site_verification, bing_site_verification).
"""
import json, os, re, glob
from datetime import date

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
SITE = "https://evanaama.com/"
CFG = json.load(open("site.json")) if os.path.exists("site.json") else {}
SKIP = {"404.html"}

pages = sorted(p for p in glob.glob("**/*.html", recursive=True)
               if not p.startswith((".git", "tests/", "tools/", "social/", "videos/", "posters/", "img/")) and p not in SKIP)

def url_for(p):
    if p == "index.html":
        return SITE
    if p.endswith("/index.html"):
        return SITE + p[: -len("index.html")]
    return SITE + p

START, END = "<!-- seo:start -->", "<!-- seo:end -->"
for p in pages:
    s = open(p, encoding="utf-8").read()
    s = re.sub(re.escape(START) + ".*?" + re.escape(END), "", s, flags=re.S)
    tags = [f'<link rel="canonical" href="{url_for(p)}">']
    if CFG.get("google_site_verification"):
        tags.append(f'<meta name="google-site-verification" content="{CFG["google_site_verification"]}">')
    if CFG.get("bing_site_verification"):
        tags.append(f'<meta name="msvalidate.01" content="{CFG["bing_site_verification"]}">')
    if p == "index.html":
        ld = {"@context": "https://schema.org", "@type": "WebSite", "name": "Evan & Aama", "alternateName": ["Evan and Aama", "evanaama"],
              "url": SITE, "description": "Fix-it adventures for kids 3 and up with Evan and his robot friend Aama."}
        tags.append(f'<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>')
    block = START + "".join(tags) + END
    if "</head>" not in s:
        continue
    s = s.replace("</head>", block + "</head>", 1)
    open(p, "w", encoding="utf-8").write(s)

today = date.today().isoformat()
# Real change dates: a page's lastmod moves only when its content changes, so search engines
# trust the dates and crawl new or edited episodes first (Dec 8, 2026).
import hashlib
STATE = "tools/seo_state.json"
prev = {}
if os.path.exists(STATE):
    prev = json.load(open(STATE))
else:  # first run: seed from the dates already published in sitemap.xml
    if os.path.exists("sitemap.xml"):
        for loc, lm in re.findall(r"<loc>([^<]+)</loc><lastmod>([^<]+)</lastmod>", open("sitemap.xml").read()):
            prev[loc] = {"hash": None, "lastmod": lm}
state = {}
for p in pages:
    u = url_for(p)
    h = hashlib.md5(open(p, "rb").read()).hexdigest()
    old = prev.get(u)
    if old and (old.get("hash") in (None, h)):
        state[u] = {"hash": h, "lastmod": old["lastmod"]}
    else:
        state[u] = {"hash": h, "lastmod": today}
json.dump(state, open(STATE, "w"), indent=0, sort_keys=True)
def pri(p):
    return "1.0" if p == "index.html" else "0.8" if p.endswith("index.html") or p == "watch.html" else "0.6"
open("sitemap.xml", "w").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + "\n".join(f"<url><loc>{url_for(p)}</loc><lastmod>{state[url_for(p)]["lastmod"]}</lastmod><priority>{pri(p)}</priority></url>" for p in pages)
    + "\n</urlset>\n")
open("robots.txt", "w").write(f"User-agent: *\nAllow: /\n\nSitemap: {SITE}sitemap.xml\n")
print(f"seo: {len(pages)} pages, sitemap written")
