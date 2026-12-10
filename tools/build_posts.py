"""Build jokes.html: every daily joke and Time Fixers post that has gone out, newest first.
Reads tools/social/log.json (daily jokes), tools/social/tf_log.json (Time Fixers) and
tools/social/specials.json (holiday posts). Runs on every push that changes those files
(.github/workflows/posts-page.yml), so a new post shows up on the site by itself.
"""
import json, os, re, html

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
J = lambda p, d: json.load(open(os.path.join(R, p))) if os.path.exists(os.path.join(R, p)) else d
log, tf, specials = J('tools/social/log.json', []), J('tools/social/tf_log.json', []), J('tools/social/specials.json', [])
eps = {html.unescape(e['title']).lower(): e['n'] for e in J('tools/social/episodes.json', [])}

def plain(s):
    return html.unescape(re.sub(r'<[^>]+>', '', s or '')).strip()

def nice(d):
    y, m, dd = d.split('-')
    return f"{['January','February','March','April','May','June','July','August','September','October','November','December'][int(m) - 1]} {int(dd)}, {y}"

def posted(e):
    return any(e.get(k) for k in ('ig', 'fb', 'li', 'x'))

cards = []
for e in sorted(log, key=lambda e: e['date'], reverse=True):
    img = f"social/daily/{e['date']}.png"
    if not os.path.exists(os.path.join(R, img)):
        continue
    q, a, ep = plain(e['q']), plain(e['a']), plain(e.get('ep'))
    n = eps.get(ep.lower())
    link = f'<a class="jk-ep" href="/episodes/ep{n}.html">From Episode {n}: {html.escape(ep)}</a>' if n else ''
    cards.append(f'''<article class="jk" id="joke-{e['date']}"><img src="/{img}" alt="{html.escape(q)}" loading="lazy" width="1080" height="1350">
<div class="jk-t"><div class="jk-d">{nice(e['date'])} · Joke of the day</div><p class="jk-q">{html.escape(q)}</p>
<p class="jk-a">{html.escape(a)}</p>{link}</div></article>''')

tfc = []
for e in sorted(tf, key=lambda e: e['date'], reverse=True):
    img = f"social/timefixers/{e['date']}.png"
    if not os.path.exists(os.path.join(R, img)) or not posted(e):
        continue
    src = ' '.join(f'<a href="{html.escape(u)}" rel="noopener" target="_blank">source {i + 1}</a>' for i, u in enumerate(e.get('sources', [])))
    tfc.append(f'''<article class="jk" id="timefixers-{e['date']}"><img src="/{img}" alt="{html.escape(plain(e['title']))}" loading="lazy" width="1080" height="1350">
<div class="jk-t"><div class="jk-d">{nice(e['date'])} · Time Fixers · {html.escape(e.get('world', ''))}</div><p class="jk-q">{html.escape(plain(e['title']))}, {html.escape(str(e.get('year', '')))}</p>
<div class="jk-src">Facts checked against: {src}</div></div></article>''')

spc = []
for e in sorted(specials, key=lambda e: e['date'], reverse=True):
    if os.path.exists(os.path.join(R, e['img'])):
        spc.append(f'''<article class="jk"><img src="/{e['img']}" alt="{html.escape(e['title'])}" loading="lazy" width="1080" height="1350">
<div class="jk-t"><div class="jk-d">{nice(e['date'])} · Holiday post</div><p class="jk-q">{html.escape(e['title'])}</p></div></article>''')

head = open(os.path.join(R, 'watch.html')).read()
top = head[:head.index('<main>')]
top = re.sub(r'<title>.*?</title>', '<title>Jokes · Evan &amp; Aama</title>', top)
top = re.sub(r'(<meta name="description" content=")[^"]*', r'\1Every Evan &amp; Aama joke of the day and Time Fixers time travel post, all in one place.', top)
top = re.sub(r'(<meta property="og:title" content=")[^"]*', r'\1Jokes · Evan &amp; Aama', top)
top = re.sub(r'(<meta property="og:description" content=")[^"]*', r'\1Every Evan &amp; Aama joke of the day and Time Fixers post, all in one place.', top)
top = top.replace(' class=on>', '>').replace('<a href="/jokes.html">', '<a href="/jokes.html" class=on>')
top = re.sub(r'<!-- seo:start -->.*?<!-- seo:end -->', '<!-- seo:start --><!-- seo:end -->', top, flags=re.S)
foot = head[head.index('</main>'):]

style = '''<style>
.jk-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:22px;margin:18px 0 40px}
.jk{background:#fff;border-radius:22px;box-shadow:0 6px 18px rgba(36,50,74,.10);overflow:hidden;display:flex;flex-direction:column}
.jk img{width:100%;height:auto;display:block;background:#F1F3F5}
.jk-t{padding:14px 16px 18px}
.jk-d{font-size:13px;color:#6B7A90;font-weight:600}
.jk-q{font-size:18px;font-weight:700;color:#24324A;margin:6px 0 8px;line-height:1.3}
.jk details summary{cursor:pointer;color:#2F6FD6;font-weight:700}
.jk-a{font-size:18px;color:#E8590C;font-weight:700;margin:0}
.jk-ep{display:inline-block;margin-top:10px;font-size:14px;font-weight:700;color:#2B8A3E}
.jk-src{font-size:13px;color:#6B7A90;margin-top:4px}.jk-src a{color:#2F6FD6}
.jk-tabs{display:flex;gap:10px;flex-wrap:wrap;margin:18px 0 0}.jk-tabs a{background:#fff;border-radius:999px;padding:8px 16px;font-weight:700;color:#24324A;text-decoration:none;box-shadow:0 2px 8px rgba(36,50,74,.10)}
</style>'''

body = f'''<main><div class="wrap"><h1 style="margin-top:30px">Jokes and Time Fixers</h1>
<p class="sub">A new joke every morning and a time travel trip every afternoon, the same ones we post on Instagram, Facebook, LinkedIn and X.</p>
<div class="jk-tabs"><a href="#jokes">😂 Jokes ({len(cards)})</a><a href="#timefixers">⏳ Time Fixers ({len(tfc)})</a>{'<a href="#holidays">🎉 Holidays</a>' if spc else ''}</div>
<h2 id="jokes">Joke of the day</h2><div class="jk-grid">{''.join(cards)}</div>
<h2 id="timefixers">Time Fixers: time travel with Evan and Aama</h2><div class="jk-grid">{''.join(tfc) or '<p class="sub">Coming soon.</p>'}</div>
{'<h2 id="holidays">Holiday posts</h2><div class="jk-grid">' + ''.join(spc) + '</div>' if spc else ''}
</div>'''

out = top.replace('</head>', style + '</head>') + body + foot
open(os.path.join(R, 'jokes.html'), 'w').write(out)
print('jokes.html:', len(cards), 'jokes,', len(tfc), 'Time Fixers,', len(spc), 'holiday')
