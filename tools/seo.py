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

# One description per page (Dec 28, 2026): these pages all shared the home page's line, and search engines
# treat repeated descriptions as a sign of duplicate pages. Only the shared line is replaced, so a page
# that is given its own description keeps it.
SHARED = "Fix-it adventures for kids 3 and up with Evan and his robot friend Aama."
DESCRIPTIONS = {
    "watch.html": "Watch every Evan &amp; Aama episode by season. Each fix-it adventure for children 3 and up runs about a minute.",
    "episodes/index.html": "All Evan &amp; Aama episodes, season by season, from a dripping tap to a trip to Nepal. Pick one to watch it or play along.",
    "crew.html": "Meet Evan, his robot grandma Aama with her x-ray scanner and tummy toolbox, and the family, cousins and friends who help them fix things.",
    "grown-ups.html": "How Evan &amp; Aama works for parents: one everyday fix per episode, a safety tip to repeat at home, no ads, no cookies and no sign ups.",
    "shop.html": "The Evan &amp; Aama shop, coming soon: the Fixer Overshirt, Little Fixer Tool Bag, Aama Plush Robot and Sky Blue Sneakers.",
}

START, END = "<!-- seo:start -->", "<!-- seo:end -->"
for p in pages:
    s = open(p, encoding="utf-8").read()
    s = re.sub(re.escape(START) + ".*?" + re.escape(END), "", s, flags=re.S)
    if p in DESCRIPTIONS:
        s = s.replace(f'content="{SHARED}"', f'content="{DESCRIPTIONS[p]}"')
    tags = [f'<link rel="canonical" href="{url_for(p)}">']
    if CFG.get("google_site_verification"):
        tags.append(f'<meta name="google-site-verification" content="{CFG["google_site_verification"]}">')
    if CFG.get("bing_site_verification"):
        tags.append(f'<meta name="msvalidate.01" content="{CFG["bing_site_verification"]}">')
    if p == "index.html":
        ld = {"@context": "https://schema.org", "@type": "WebSite", "name": "Evan & Aama", "alternateName": ["Evan and Aama", "evanaama"],
              "url": SITE, "description": "Fix-it adventures for kids 3 and up with Evan and his robot friend Aama."}
        tags.append(f'<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>')
        if CFG.get("social"):  # the show's social accounts, so search engines link them to the site (Dec 8, 2026)
            org = {"@context": "https://schema.org", "@type": "Organization", "name": "Evan & Aama", "url": SITE,
                   "logo": SITE + "img/share.jpg", "sameAs": list(CFG["social"].values())}
            tags.append(f'<script type="application/ld+json">{json.dumps(org, ensure_ascii=False)}</script>')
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
# Search engines and AI assistants are welcome (Raj, Dec 8, 2026). Named so each crawler sees an explicit
# allow; the catch-all covers any bot not listed (for example Grok, whose crawler xAI does not name).
BOTS = ["Googlebot", "Bingbot", "Applebot", "DuckDuckBot", "YandexBot", "SeznamBot", "Yeti", "PetalBot",
        "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "anthropic-ai",
        "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "DuckAssistBot", "MistralAI-User",
        "YouBot", "meta-externalagent", "Meta-ExternalFetcher", "Amazonbot", "CCBot", "cohere-ai"]
open("robots.txt", "w").write("# Evan & Aama welcomes search engines and AI assistants. Free kids fix-it games; please link to evanaama.com.\n\n"
    + "".join(f"User-agent: {b}\nAllow: /\n\n" for b in BOTS)
    + f"User-agent: *\nAllow: /\n\nSitemap: {SITE}sitemap.xml\n")

# llms.txt: a plain guide for AI assistants, rebuilt with every run so new episodes and seasons appear.
import html as _h
def _meta(p, pat):
    m = re.search(pat, open(p, encoding="utf-8").read())
    return _h.unescape(m.group(1)).strip() if m else ""
eps = {}
if os.path.exists("tools/social/episodes.json"):
    for e in json.load(open("tools/social/episodes.json")):
        eps[e["n"]] = e
rows = []
for p in pages:
    m = re.fullmatch(r"episodes/ep(\d+)\.html", p)
    if m:
        n = int(m.group(1))
        t = _meta(p, r"<title>([^<]*)").split(" · ")[0]
        d = _meta(p, r'<meta name="description" content="([^"]*)')
        d = d.split(". ", 1)[1] if d.startswith(t) and ". " in d else d
        rows.append((eps.get(n, {}).get("season", 0), n, t, d, url_for(p)))
rows.sort()
lines = ["# Evan & Aama", "",
         "> Free fix-it adventure games for children 3 and up. Evan and his robot friend Aama fix everyday things at home "
         "(leaky taps, sinks, lights, bikes, cars) and learn safe habits along the way, with friends and cousins and a trip to Nepal. "
         "Plays in the browser on phones, tablets and computers. No ads, no cookies, no sign ups, and no personal data collected.", "",
         "## Start here",
         f"- [Play the games]({SITE}play/): all episodes, free in the browser",
         f"- [Watch]({SITE}watch.html): episode videos",
         f"- [All episodes]({SITE}episodes/)",
         f"- [Meet the crew]({SITE}crew.html): Evan, Aama and friends",
         f"- [For grown-ups]({SITE}grown-ups.html): what children learn, safety and privacy",
         f"- [Jokes]({SITE}jokes.html): every joke of the day and Time Fixers post in one place",
         f"- [Shop]({SITE}shop.html): Evan & Aama shop", ""]
season = None
for se, n, t, d, u in rows:
    if se != season:
        season = se
        lines += ["", f"## Season {se}" if se else "## More episodes"]
    lines.append(f"- [{t}]({u})" + (f": {d}" if d else ""))
open("llms.txt", "w", encoding="utf-8").write("\n".join(lines).replace("\n\n\n", "\n\n") + "\n")
print(f"seo: {len(pages)} pages, sitemap, robots.txt and llms.txt ({len(rows)} episodes) written")
