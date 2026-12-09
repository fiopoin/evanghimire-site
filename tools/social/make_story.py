"""Turn a daily 1080x1350 post into a 1080x1920 Instagram story image.

Usage: python3 make_story.py spec.json post.png story.png

Uses the spec's bg and day (confetti). The post is shown at 960x1200 inside the
story's safe zone (Instagram covers roughly the top and bottom 250px with its
own buttons), with a short line under it. Prints LAYOUT WARNING lines if the
post image is missing or the wrong size.
"""
import json, os, sys, base64
from playwright.sync_api import sync_playwright
from make_post import confetti, HERE

def html(p, post_b64):
    F = HERE + '/fonts'
    edge = '#FFFFFF' if p.get('dark') else '#1F2A44'
    # confetti() draws on y 20..1000; draw it twice to cover the tall canvas
    return f'''<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:Fredoka;font-weight:700;src:url({F}/fredoka-latin-700-normal.woff2)}}
body{{margin:0}}</style></head><body>
<div style="width:1080px;height:1920px;position:relative;overflow:hidden;background:{p['bg']};font-family:Fredoka">
<svg width="1080" height="1920" style="position:absolute;left:0;top:0">{confetti(p['day'])}<g transform="translate(0 920)">{confetti(p['day'] + 's')}</g></svg>
<div style="position:absolute;left:52px;top:282px;width:960px;height:1200px;border-radius:36px;border:8px solid {edge};box-shadow:14px 14px 0 {edge};overflow:hidden"><img id="post" src="data:image/png;base64,{post_b64}" style="display:block;width:960px;height:1200px"></div>
<div style="position:absolute;left:0;right:0;top:1535px;text-align:center;font-weight:700;font-size:50px;color:#1F2A44">
 <span style="background:#fff;border:6px solid #1F2A44;border-radius:40px;padding:8px 34px;display:inline-block;transform:rotate(-2deg)">{p.get('story_line','New joke every day!')}</span></div>
</div></body></html>'''

def main():
    spec = json.load(open(sys.argv[1])); post, out = sys.argv[2], sys.argv[3]
    data = open(post, 'rb').read()
    w = int.from_bytes(data[16:20], 'big'); h = int.from_bytes(data[20:24], 'big')
    if (w, h) not in ((1080, 1350), (2160, 2700)): print(f'LAYOUT WARNING: post is {w}x{h}, expected 1080x1350')
    tmp = out + '.html'; open(tmp, 'w').write(html(spec, base64.b64encode(data).decode()))
    with sync_playwright() as pw:
        b = pw.chromium.launch(); pg = b.new_page(viewport={'width': 1080, 'height': 1920})
        pg.goto('file://' + os.path.abspath(tmp)); pg.wait_for_timeout(900)
        pg.screenshot(path=out); b.close()
    os.remove(tmp)
    print(out)

if __name__ == '__main__':
    main()
