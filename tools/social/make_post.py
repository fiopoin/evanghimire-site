"""Render one Evan & Aama daily joke post (1080x1350 PNG) from a JSON spec.

Usage: python3 make_post.py spec.json out.png

Spec keys:
  day      "YYYY-MM-DD" (seeds the confetti)
  bg       background colour, e.g. "#BDE6FF"
  accent   accent colour for the badge and answer text
  dark     true for dark backgrounds (white question text)
  badge    optional, default "JOKE TIME!" (use e.g. "HAPPY HANUKKAH!" on holidays)
  q        question / setup (HTML allowed: <span> colours a word with the accent)
  a        punchline, shown in the white answer bubble
  season   small label in the footer, e.g. "Season 3"
  ep       episode title in the footer
  art      SVG fragment drawn on a 1080x1350 canvas (the funny prop)
  imgs     list of [cast_name, x, y, width] using files in cast/
           (a character drawn inside art should sit in a <g data-person="name"> so it is checked too)
Prints LAYOUT WARNING lines when something overlaps or leaves the canvas, and when the question,
answer bubble, badge or footer covers a character's face or more than 30% of their body.
"""
import json, random, sys, os
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
COLS = ['#FF7C93', '#FFC93C', '#7BD389', '#4FB3FF', '#B98CFF']

def confetti(seed):
    random.seed(seed)
    s = ''
    for _ in range(26):
        x = random.randint(20, 1060); y = random.randint(20, 1000)
        if 120 < y < 340 and 60 < x < 1020: continue
        c = random.choice(COLS); t = random.random()
        if t < .4: s += f'<circle cx="{x}" cy="{y}" r="{random.randint(6,12)}" fill="{c}"/>'
        elif t < .75: s += f'<rect x="{x}" y="{y}" width="22" height="10" rx="4" fill="{c}" transform="rotate({random.randint(0,180)} {x} {y})"/>'
        else: s += f'<path d="M{x} {y-12} L{x+4} {y-3} L{x+13} {y} L{x+4} {y+3} L{x} {y+12} L{x-4} {y+3} L{x-13} {y} L{x-4} {y-3} Z" fill="{c}"/>'
    return s

def html(p):
    dark = p.get('dark'); ink = '#FFFFFF' if dark else '#1F2A44'
    F = HERE + '/fonts'
    imgs = ''.join(f'<img class="cast" src="{HERE}/cast/{n}.png" style="position:absolute;left:{x}px;top:{y}px;width:{w}px">' for n, x, y, w in p.get('imgs', []))
    return f'''<!doctype html><html><head><style>
@font-face{{font-family:Fredoka;font-weight:700;src:url({F}/fredoka-latin-700-normal.woff2)}}
@font-face{{font-family:Fredoka;font-weight:600;src:url({F}/fredoka-latin-600-normal.woff2)}}
@font-face{{font-family:Nunito;font-weight:800;src:url({F}/nunito-latin-800-normal.woff2)}}
body{{margin:0}} .q span{{color:{p['accent']}}}
</style></head><body>
<div id="c" style="width:1080px;height:1350px;position:relative;overflow:hidden;background:{p['bg']};font-family:Fredoka">
<svg width="1080" height="1350" style="position:absolute;left:0;top:0">{confetti(p['day'])}{p.get('art','')}</svg>
{imgs}
<div style="position:absolute;left:0;right:0;top:46px;display:flex;justify-content:center">
 <div id="badge" style="background:{p['accent']};color:{'#1F2A44' if dark else '#fff'};font-weight:700;font-size:34px;letter-spacing:3px;padding:10px 30px;border-radius:40px;border:5px solid #1F2A44;transform:rotate(-2deg)">{p.get('badge','JOKE TIME!')}</div></div>
<div id="q" class="q" style="position:absolute;left:70px;right:70px;top:140px;text-align:center;font-weight:700;font-size:70px;line-height:1.08;color:{ink}">{p['q']}</div>
<div style="position:absolute;left:90px;right:90px;top:1000px;display:flex;justify-content:center">
 <div id="a" style="background:#fff;border:7px solid #1F2A44;border-radius:36px;padding:20px 40px;font-weight:700;font-size:62px;line-height:1.05;color:{'#E04848' if dark else p['accent']};text-align:center;transform:rotate(-2deg);box-shadow:10px 10px 0 #1F2A44">{p['a']}</div></div>
<div id="foot" style="position:absolute;left:0;right:0;bottom:0;height:150px;background:#1F2A44;display:flex;align-items:center;justify-content:space-between;padding:0 56px;box-sizing:border-box">
 <div style="color:#fff;max-width:600px"><div style="font-family:Nunito;font-weight:800;font-size:26px;color:#A6DCCB;letter-spacing:1px">{p['season'].upper()}</div><div id="ep" style="font-weight:700;font-size:40px;white-space:nowrap">{p['ep']}</div></div>
 <div style="text-align:right"><div style="font-weight:700;font-size:44px;color:#FFC93C">Evan &amp; Aama</div><div style="font-family:Nunito;font-weight:800;font-size:26px;color:#fff">Play free at evanaama.com</div></div>
</div></div></body></html>'''

CHECK = """() => {
  const R = id => document.getElementById(id).getBoundingClientRect();
  const w = [];
  const q = R('q'), a = R('a'), f = R('foot'), ep = R('ep');
  if (q.bottom > 360) w.push('question runs too low (' + Math.round(q.bottom) + 'px); shorten it');
  if (a.bottom > f.top - 10) w.push('answer bubble touches the footer; shorten the punchline');
  if (a.left < 40 || a.right > 1040) w.push('answer bubble too wide; shorten the punchline');
  if (ep.right > 680) w.push('episode title too long for the footer');
  document.querySelectorAll('img.cast').forEach(i => { const r = i.getBoundingClientRect();
    if (!i.complete || !i.naturalWidth) w.push('missing cast image ' + i.src);
    if (r.left < -5 || r.right > 1085 || r.top < 330) w.push('character off canvas or over the question: ' + i.src.split('/').pop());
    if (r.bottom - f.top > 0.3 * r.height) w.push('more than 30% of a character is hidden by the footer: ' + i.src.split('/').pop()); });
  /* standard check (Dec 9, 2026): no text block may cover a character's face or more than 30% of their body */
  const w_ = w;
  const ov = (a, b) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
  const coverCheck = (name, r, blocks) => { const H = r.bottom - r.top, W = r.right - r.left; if (W < 4 || H < 4) return;
    const face = {left:r.left, right:r.right, top:r.top, bottom:r.top + H * .28};
    blocks.forEach(([bn, b]) => { if (!b) return; const f = ov(face, b) / (W * H * .28), w = ov(r, b) / (W * H);
      if (f > .05) w_.push(bn + ' covers the face of ' + name + ' (' + Math.round(f * 100) + '%); move it');
      else if (w > .30) w_.push(bn + ' covers ' + Math.round(w * 100) + '% of ' + name + '; move it'); }); };
  const blocks = [['question', q], ['answer bubble', document.querySelector('#a').getBoundingClientRect()], ['badge', R('badge')], ['footer', f]];
  document.querySelectorAll('img.cast').forEach(i => coverCheck(i.src.split('/').pop(), i.getBoundingClientRect(), blocks));
  document.querySelectorAll('svg [data-person]').forEach(g => coverCheck(g.getAttribute('data-person'), g.getBoundingClientRect(), blocks));
  return w;
}"""

def main():
    spec = json.load(open(sys.argv[1])); out = sys.argv[2]
    tmp = out + '.html'; open(tmp, 'w').write(html(spec))
    with sync_playwright() as pw:
        b = pw.chromium.launch(); pg = b.new_page(viewport={'width': 1080, 'height': 1350})
        pg.goto('file://' + os.path.abspath(tmp)); pg.wait_for_timeout(900)
        for w in pg.evaluate(CHECK): print('LAYOUT WARNING:', w)
        pg.screenshot(path=out); b.close()
    os.remove(tmp)
    print(out)

if __name__ == '__main__':
    main()
