"""cover.py VIEWPORT eps... : auto-play each episode and flag any block (tray, card, meter, slider, badge,
speech bubble or other overlay) that covers a character's face or a big part of their body.
A block is flagged when it covers more than 12% of a character's face zone (top 28% of their picture)
or more than 30% of their whole picture. Mark an overlay that is meant to sit on a character
(a medal, water around legs, a jump rope) with data-ok="1" and it is skipped.
Prints one line per episode: CLEAN, or COVER with the worst cases. SHOT=1 saves a screenshot of each new case."""
import asyncio, sys, os
from playwright.async_api import async_playwright
VPS = {'phone': (390, 844), 'full': (1920, 1080), 'small': (820, 560)}
URL = 'http://localhost:8766/index.html'
SHOT = os.environ.get('SHOT')
FACE, BODY = .12, .30
PROBE = """() => {
  const vis = e => { for(let n = e; n && n.nodeType === 1; n = n.parentNode){ const cs = getComputedStyle(n); if(cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < .15) return false; if(n.classList && n.classList.contains('hidden')) return false; } return true; };
  const box = e => { const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 ? r : null; };
  const chars = [];
  const add = (name, el) => { if(!el || !vis(el)) return; const im = el.querySelector('image') ? [...el.querySelectorAll('image')].filter(vis) : [el];
    let l = 1e9, t = 1e9, r = -1e9, b = -1e9; im.forEach(i => { const q = i.getBoundingClientRect(); if(q.width < 4) return; l = Math.min(l, q.left); t = Math.min(t, q.top); r = Math.max(r, q.right); b = Math.max(b, q.bottom); });
    if(r > l && b > t) chars.push([name, {left:l, top:t, right:r, bottom:b}]); };
  add('evan', document.getElementById('evanPos'));
  add('aama', document.getElementById('aamaPos'));
  document.querySelectorAll('#people > g.person').forEach(g => add(g.id.slice(2), g));
  const blocks = [];
  const front = document.getElementById('front');
  if(front) [...front.children].forEach((c, i) => { if(c.dataset && c.dataset.ok) return; if(!vis(c)) return; const r = box(c); if(r) blocks.push([(c.id || c.tagName + i), r]); });
  const hx = document.getElementById('hintExtra');
  if(hx) hx.querySelectorAll(':scope > g').forEach((g, i) => { if(!vis(g)) return; const first = g.querySelector('rect'); if(!first || first.classList.contains('ringx')) return; const r = box(first); if(r) blocks.push(['slider' + i, r]); });
  const bub = document.getElementById('bubble'); if(bub && vis(bub) && getComputedStyle(bub).opacity !== '0'){ const r = box(bub); if(r) blocks.push(['bubble', r]); }
  const out = [];
  const ov = (a, b) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
  chars.forEach(([cn, c]) => {
    const H = c.bottom - c.top, W = c.right - c.left, face = {left:c.left, right:c.right, top:c.top, bottom:c.top + H * .28};
    blocks.forEach(([bn, b]) => {
      const f = ov(face, b) / (W * H * .28), w = ov(c, b) / (W * H);
      if(f > 0 || w > 0) out.push([bn + ' over ' + cn, +f.toFixed(2), +w.toFixed(2)]);
    });
  });
  return out;
}"""
async def one(b, n, vw, vh, tag):
    pg = await b.new_page(viewport={'width': vw, 'height': vh})
    await pg.goto(f'{URL}#ep-{n}-auto'); worst = {}
    for _ in range(800):
        await pg.wait_for_timeout(250)
        try:
            for name, f, w in await pg.evaluate(PROBE):
                if f > FACE or w > BODY:
                    old = worst.get(name, (0, 0))
                    if SHOT and name not in worst: await pg.screenshot(path=f'/tmp/cover_{tag}_{n}_{len(worst)}.png')
                    worst[name] = (max(old[0], f), max(old[1], w))
            if await pg.evaluate("!document.getElementById('end').classList.contains('hidden')"): break
        except Exception: pass
    await pg.close()
    return n, worst
async def main():
    tag = sys.argv[1]; vw, vh = VPS[tag]; eps = [int(x) for x in sys.argv[2:]]
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required', '--mute-audio'])
        for i in range(0, len(eps), 6):
            for n, worst in await asyncio.gather(*[one(b, n, vw, vh, tag) for n in eps[i:i+6]]):
                bad = sorted(worst.items(), key=lambda kv: -max(kv[1]))
                print(tag, n, 'CLEAN' if not bad else 'COVER ' + '; '.join(f'{k} face {f:.0%} body {w:.0%}' for k, (f, w) in bad[:8]), flush=True)
        await b.close()
asyncio.run(main())
