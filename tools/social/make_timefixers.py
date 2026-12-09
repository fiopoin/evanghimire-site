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
  scene    optional path (repo relative) to a PHOTOREALISTIC empty scene at the place and
           year (Flow free image model, no children, an empty spot for the cast). Preferred
           look (Raj, Dec 9, 2026): full bleed scene, the website's real Evan and Aama
           cutouts from cast/ placed in it with imgs (Aama fully visible, sitting on a
           bench or ledge), and the facts on a wooden sign at the bottom.
  people   scene mode: [[name, x, y, w, h], ...] boxes (1080x1350 canvas) around every person in the
           scene (Evan, Aama, the inventor, anyone else). Required: the sign, title, badge, dial and
           footer must not cover a face or more than 30% of anyone's body.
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


def scene_html(p):
    F = HERE + '/fonts'; root = os.path.dirname(os.path.dirname(HERE))
    cast = ''.join(f'<img class="cast" src="{HERE}/cast/{n}.png" style="position:absolute;left:{x}px;top:{y}px;width:{w}px;filter:drop-shadow(0 14px 10px rgba(0,0,0,.45)) sepia(.10) saturate(.95) brightness(.97)">' for n, x, y, w in p.get('imgs', []))
    facts = ''.join(f'<div class="f">{f}</div>' for f in p['facts'])
    return f'''<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:Fredoka;font-weight:700;src:url({F}/fredoka-latin-700-normal.woff2)}}
@font-face{{font-family:Nunito;font-weight:800;src:url({F}/nunito-latin-800-normal.woff2)}}
body{{margin:0}} #t span{{color:{p['accent']}}}
.f{{font-family:Nunito;font-weight:800;font-size:{p.get('fact_size',27)}px;line-height:1.2;color:#FFF3D6;margin:0 0 6px;padding-left:26px;position:relative;text-shadow:0 2px 0 rgba(0,0,0,.35)}}
.f:before{{content:"";position:absolute;left:4px;top:12px;width:11px;height:11px;border-radius:50%;background:#E9C46A}}
.scr{{position:absolute;width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff3c4,#b88a2e 60%,#6b4c12);box-shadow:0 1px 2px rgba(0,0,0,.6)}}
</style></head><body>
<div id="c" style="width:1080px;height:1350px;position:relative;overflow:hidden;background:#2b1a0e;font-family:Fredoka">
<img src="{os.path.join(root, p['scene'])}" style="position:absolute;left:0;top:0;width:1080px;height:1350px;object-fit:cover;object-position:center {p.get('scene_pos','30%')}">
<div style="position:absolute;left:0;top:0;right:0;height:330px;background:linear-gradient(rgba(20,14,8,.82),rgba(20,14,8,.55) 65%,rgba(20,14,8,0))"></div>
{cast}
<div style="position:absolute;left:56px;top:46px"><div id="badge" style="display:inline-block;background:{p['accent']};color:#fff;font-weight:700;font-size:34px;letter-spacing:3px;padding:10px 28px;border-radius:40px;border:5px solid #1F2A44;transform:rotate(-2deg)">TIME FIXERS</div></div>
<div id="dial" style="position:absolute;right:56px;top:34px;width:190px;height:190px;border-radius:50%;background:#1F2A44;border:8px solid {p['accent']};display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;box-shadow:0 0 30px rgba(255,220,150,.55)">
 <div style="font-family:Nunito;font-weight:800;font-size:22px;letter-spacing:2px;color:#A6DCCB">YEAR</div>
 <div id="yr" style="font-weight:700;font-size:{48 if len(str(p['year']))<=4 else 36}px;white-space:nowrap">{p['year']}</div></div>
<div id="t" style="position:absolute;left:56px;right:270px;top:130px;font-weight:700;font-size:60px;line-height:1.05;color:#fff;text-shadow:0 3px 8px rgba(0,0,0,.6)">{p['title']}</div>
<div id="sign" style="position:absolute;left:{p.get('sign_left',44)}px;right:44px;bottom:142px;padding:22px 40px 18px;border-radius:14px;border:6px solid #3b230f;background:repeating-linear-gradient(90deg,rgba(0,0,0,.05) 0 3px,transparent 3px 9px),linear-gradient(#8a5a2e,#6e4421 55%,#5a361a);box-shadow:0 14px 24px rgba(0,0,0,.55),inset 0 2px 0 rgba(255,255,255,.18)">
 <div class="scr" style="left:12px;top:12px"></div><div class="scr" style="right:12px;top:12px"></div><div class="scr" style="left:12px;bottom:12px"></div><div class="scr" style="right:12px;bottom:12px"></div>
 <div id="facts">{facts}</div>
 <div id="try" style="margin-top:14px;background:#D62828;color:#fff;border-radius:12px;padding:12px 18px;font-weight:700;font-size:{p.get('try_size',31)}px;line-height:1.12;text-align:center;border:4px solid #fff;box-shadow:0 0 0 3px #7a0f0f,0 6px 14px rgba(0,0,0,.45);text-shadow:0 2px 0 rgba(0,0,0,.3)">Try it: {p['tryit']}</div>
</div>
<div id="foot" style="position:absolute;left:0;right:0;bottom:0;height:120px;background:#1F2A44;display:flex;align-items:center;justify-content:space-between;padding:0 56px;box-sizing:border-box">
 <div style="color:#fff"><div style="font-family:Nunito;font-weight:800;font-size:24px;color:#A6DCCB;letter-spacing:1px">EVAN &amp; AAMA TIME FIXERS</div><div id="w" style="font-weight:700;font-size:36px;white-space:nowrap">{p['world']}</div></div>
 <div style="text-align:right"><div style="font-weight:700;font-size:42px;color:#FFC93C">Evan &amp; Aama</div><div style="font-family:Nunito;font-weight:800;font-size:24px;color:#fff">Play free at evanaama.com</div></div>
</div></div></body></html>'''


SCENE_CHECK = """() => {
  const R = id => document.getElementById(id).getBoundingClientRect();
  const w = []; const t = R('t'), s = R('sign'), d = R('dial'), yr = R('yr');
  if (t.bottom > 330) w.push('title runs too low; shorten it');
  if (s.top < (document.querySelectorAll('img.cast').length ? 860 : 700)) w.push('sign is too tall (' + Math.round(s.top) + 'px); shorten the facts');
  if (yr.width > d.width - 20) w.push('year text too wide for the dial');
  document.querySelectorAll('img.cast').forEach(i => { const r = i.getBoundingClientRect(); const n = i.src.split('/').pop();
    if (!i.complete || !i.naturalWidth) w.push('missing cast image ' + n);
    if (r.top < 300) w.push('character runs into the title: ' + n);
    if (r.bottom > s.top + 0.12 * r.height) w.push('more than a little of ' + n + ' is hidden by the sign'); });
  /* standard check (Dec 9, 2026): the sign, title, badge, dial and footer never cover a character's face
     or more than 30% of their body. Characters inside the photo scene are listed in spec "people". */
  const w_ = w;
  const ov = (a, b) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
  const coverCheck = (name, r, blocks) => { const H = r.bottom - r.top, W = r.right - r.left; if (W < 4 || H < 4) return;
    const face = {left:r.left, right:r.right, top:r.top, bottom:r.top + H * .28};
    blocks.forEach(([bn, b]) => { if (!b) return; const f = ov(face, b) / (W * H * .28), w = ov(r, b) / (W * H);
      if (f > .05) w_.push(bn + ' covers the face of ' + name + ' (' + Math.round(f * 100) + '%); move it');
      else if (w > .30) w_.push(bn + ' covers ' + Math.round(w * 100) + '% of ' + name + '; move it'); }); };
  const blocks = [['the sign', s], ['the title', t], ['the badge', R('badge')], ['the year dial', d], ['the footer', R('foot')]];
  document.querySelectorAll('img.cast').forEach(i => coverCheck(i.src.split('/').pop(), i.getBoundingClientRect(), blocks));
  const ppl = PEOPLE;
  if (!ppl.length) w.push('list every person in the scene in spec "people" ([name, x, y, w, h] boxes) so the blocks can be checked against them');
  ppl.forEach(([n, x, y, pw, ph]) => coverCheck(n, {left:x, top:y, right:x + pw, bottom:y + ph}, blocks));
  return w;
}"""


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
 <div id="badge" style="background:{p['accent']};color:#fff;font-weight:700;font-size:34px;letter-spacing:3px;padding:10px 28px;border-radius:40px;border:5px solid #1F2A44;transform:rotate(-2deg)">TIME FIXERS</div></div>
<div id="dial" style="position:absolute;right:56px;top:34px;width:190px;height:190px;border-radius:50%;background:#1F2A44;border:8px solid {p['accent']};display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;box-shadow:8px 8px 0 rgba(31,42,68,.35)">
 <div style="font-family:Nunito;font-weight:800;font-size:22px;letter-spacing:2px;color:#A6DCCB">YEAR</div>
 <div id="yr" style="font-weight:700;font-size:{48 if len(str(p['year']))<=4 else 36}px;white-space:nowrap">{p['year']}</div></div>
<div id="t" style="position:absolute;left:56px;right:270px;top:130px;font-weight:700;font-size:62px;line-height:1.05;color:{ink}">{p['title']}</div>
<div id="facts" style="position:absolute;left:56px;width:{fw}px;bottom:262px">{facts}</div>
<div id="try" style="position:absolute;left:56px;right:56px;top:1104px;display:flex;justify-content:center">
 <div style="background:#D62828;color:#fff;border:6px solid #1F2A44;border-radius:30px;padding:14px 28px;font-weight:700;font-size:36px;line-height:1.1;text-align:center;transform:rotate(-1.5deg);box-shadow:8px 8px 0 #1F2A44">Try it: {p['tryit']}</div></div>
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
    scene = bool(spec.get('scene'))
    tmp = out + '.html'; open(tmp, 'w').write(scene_html(spec) if scene else html(spec))
    with sync_playwright() as pw:
        b = pw.chromium.launch(); pg = b.new_page(viewport={'width': 1080, 'height': 1350})
        pg.goto('file://' + os.path.abspath(tmp)); pg.wait_for_timeout(900)
        chk = SCENE_CHECK.replace('PEOPLE', json.dumps(spec.get('people', []))) if scene else CHECK
        for w in pg.evaluate(chk): print('LAYOUT WARNING:', w)
        pg.screenshot(path=out); b.close()
    os.remove(tmp)
    print(out)


if __name__ == '__main__':
    main()
