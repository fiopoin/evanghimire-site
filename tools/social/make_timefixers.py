"""Render one Evan & Aama "Time Fixers" morning post (1080x1350 PNG) from a JSON spec.

Usage: python3 make_timefixers.py spec.json out.png

Evan and Aama travel back in time to watch a great invention, place or moment
in history. Same look as the joke posts (fonts, footer, cast cutouts), plus a
year dial and a "Try it" question for kids.

Spec keys:
  day      "YYYY-MM-DD" (seeds the confetti)
  bg       background colour (bright), accent: accent colour, dark: true for dark bg
  world    footer label, e.g. "Inventors", "Space", "Wonders of the World"
  year     text on the time dial, e.g. "1903" or "1206" or "250 BCE"
  title    headline, e.g. "Mary Anderson's windshield wiper" (HTML <span> uses accent)
  facts    list of 2 or 3 short sentences a 5 year old can follow, every one sourced
  tryit    one question kids can answer or try at home
  art      SVG fragment on a 1080x1350 canvas (a big hand-drawn picture of the invention),
           kept between y 300 and y 700 and left of x 680; characters go on the right
  imgs     list of [cast_name, x, y, width] from cast/ (only when there is no photo)
  photo    optional path (repo relative) to a time travel scene image of Evan and Aama
           at the place and year, made with Google Flow's free image model from the
           saved Evan and Aama characters. When set, it fills a framed panel under the
           title and replaces art and imgs; facts run full width under it.
  sources  list of URLs the facts were checked against (not drawn; kept for the log)
Prints LAYOUT WARNING lines when something overlaps or leaves the canvas.
"""
import json, sys, os
from playwright.sync_api import sync_playwright
from make_post import confetti, HERE


def html(p):
    dark = p.get('dark'); ink = '#FFFFFF' if dark else '#1F2A44'
    F = HERE + '/fonts'
    imgs = ''.join(f'<img class="cast" src="{HERE}/cast/{n}.png" style="position:absolute;left:{x}px;top:{y}px;width:{w}px">' for n, x, y, w in p.get('imgs', []))
    facts = ''.join(f'<div class="f">{f}</div>' for f in p['facts'])
    photo = p.get('photo')
    if photo:
        src = os.path.join(os.path.dirname(os.path.dirname(HERE)), photo)
        imgs = f'<img id="photo" src="{src}" style="position:absolute;left:56px;top:300px;width:968px;height:510px;object-fit:cover;object-position:center 45%;border:7px solid #1F2A44;border-radius:30px;box-shadow:10px 10px 0 #1F2A44;box-sizing:border-box">'
        p = dict(p, art='')
    fw = 968 if photo else 620
    return f'''<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:Fredoka;font-weight:700;src:url({F}/fredoka-latin-700-normal.woff2)}}
@font-face{{font-family:Fredoka;font-weight:600;src:url({F}/fredoka-latin-600-normal.woff2)}}
@font-face{{font-family:Nunito;font-weight:800;src:url({F}/nunito-latin-800-normal.woff2)}}
body{{margin:0}} #t span{{color:{p['accent']}}}
.f{{background:#fff;border:5px solid #1F2A44;border-radius:24px;padding:12px 22px;margin:0 0 12px;font-family:Nunito;font-weight:800;font-size:28px;line-height:1.18;color:#1F2A44}}
</style></head><body>
<div id="c" style="width:1080px;height:1350px;position:relative;overflow:hidden;background:{p['bg']};font-family:Fredoka">
<svg width="1080" height="1350" style="position:absolute;left:0;top:0">{confetti(p['day'])}{p.get('art','')}</svg>
{imgs}
<div style="position:absolute;left:56px;top:46px;display:flex;gap:18px;align-items:center">
 <div id="badge" style="background:{p['accent']};color:#fff;font-weight:700;font-size:34px;letter-spacing:3px;padding:10px 28px;border-radius:40px;border:5px solid #1F2A44;transform:rotate(-2deg)">TIME FIXERS</div>
 <div id="brand" style="background:#fff;color:#1F2A44;font-weight:700;font-size:28px;padding:8px 20px;border-radius:30px;border:4px solid #1F2A44">evanaama.com</div></div>
<div id="dial" style="position:absolute;right:56px;top:34px;width:190px;height:190px;border-radius:50%;background:#1F2A44;border:8px solid {p['accent']};display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;box-shadow:8px 8px 0 rgba(31,42,68,.35)">
 <div style="font-family:Nunito;font-weight:800;font-size:22px;letter-spacing:2px;color:#A6DCCB">YEAR</div>
 <div id="yr" style="font-weight:700;font-size:{48 if len(str(p['year']))<=4 else 36}px;white-space:nowrap">{p['year']}</div></div>
<div id="t" style="position:absolute;left:56px;right:270px;top:130px;font-weight:700;font-size:62px;line-height:1.05;color:{ink}">{p['title']}</div>
<div id="facts" style="position:absolute;left:56px;width:{fw}px;bottom:262px">{facts}</div>
<div id="try" style="position:absolute;left:56px;right:56px;top:1104px;display:flex;justify-content:center">
 <div style="background:{p['accent']};color:#fff;border:6px solid #1F2A44;border-radius:30px;padding:14px 28px;font-weight:700;font-size:36px;line-height:1.1;text-align:center;transform:rotate(-1.5deg);box-shadow:8px 8px 0 #1F2A44">Try it: {p['tryit']}</div></div>
<div id="foot" style="position:absolute;left:0;right:0;bottom:0;height:120px;background:#1F2A44;display:flex;align-items:center;justify-content:space-between;padding:0 56px;box-sizing:border-box">
 <div style="color:#fff"><div style="font-family:Nunito;font-weight:800;font-size:24px;color:#A6DCCB;letter-spacing:1px">EVAN &amp; AAMA TIME FIXERS</div><div id="w" style="font-weight:700;font-size:36px;white-space:nowrap">{p['world']}</div></div>
 <div style="text-align:right"><div style="font-weight:700;font-size:42px;color:#FFC93C">Evan &amp; Aama</div><div style="font-family:Nunito;font-weight:800;font-size:24px;color:#fff">Play free at evanaama.com</div></div>
</div></div></body></html>'''


CHECK = """() => {
  const R = id => document.getElementById(id).getBoundingClientRect();
  const w = [];
  const t = R('t'), fa = R('facts'), tr = R('try'), f = R('foot'), d = R('dial'), yr = R('yr'), wl = R('w');
  if (t.bottom > 340) w.push('title runs too low (' + Math.round(t.bottom) + 'px); shorten it');
  const ph = document.getElementById('photo');
  if (ph && (!ph.complete || !ph.naturalWidth)) w.push('photo missing: ' + ph.src);
  if (ph && fa.top < ph.getBoundingClientRect().bottom + 14) w.push('facts run into the photo; shorten them or use two facts');
  if (fa.top < 700) w.push('facts too long, they climb into the picture (' + Math.round(fa.top) + 'px); shorten them or use two facts');
  const tb = document.querySelector('#try > div').getBoundingClientRect();
  if (tb.bottom > f.top - 6) w.push('Try it band touches the footer; shorten it');
  if (tb.left < 30 || tb.right > 1050) w.push('Try it band too wide; shorten it');
  if (yr.width > d.width - 20) w.push('year text too wide for the dial');
  if (R('brand').right > d.left - 10) w.push('brand pill runs into the year dial');
  if (wl.right > 640) w.push('world label too long for the footer');
  document.querySelectorAll('img.cast').forEach(i => { const r = i.getBoundingClientRect();
    if (!i.complete || !i.naturalWidth) w.push('missing cast image ' + i.src);
    if (r.left < -5 || r.right > 1085 || r.top < 330) w.push('character off canvas or over the title: ' + i.src.split('/').pop());
    const ov = (a) => !(r.right < a.left || r.left > a.right || r.bottom < a.top || r.top > a.bottom);
    if (ov(fa)) w.push('character overlaps the fact cards: ' + i.src.split('/').pop());
    if (ov(tb)) w.push('character overlaps the Try it band: ' + i.src.split('/').pop());
    if (r.bottom > f.top + 10) w.push('character hidden by the footer: ' + i.src.split('/').pop()); });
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
