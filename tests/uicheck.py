"""Play every episode with real clicks and check the player UI.

Usage: python3 uicheck.py VIEWPORT [episodes...]
VIEWPORT: phone (390x844), full (1920x1080), small (820x560)
Checks per episode:
  * start card shows, Play works, controls hidden on cards and shown during play
  * control buttons sit fully on screen, never on top of the picture, never on each other
  * pause shows the Paused card, Keep going resumes
  * every drag or slider: start and goal inside the picture and clear of the controls; the test drags it home
  * every tap target: ring inside the picture, not under the speech bubble or a control,
    and a real click at its center lands on the game (not on a button or the bubble)
  * the episode reaches the end card; Next episode is fully visible and opens the next episode
  * skip button and the Paused card's Next episode both open the next episode
"""
import asyncio, sys, json, time
from playwright.async_api import async_playwright

VPS = {'phone': (390, 844), 'full': (1920, 1080), 'small': (820, 560)}
import os
URL = os.environ.get('UICHECK_URL', 'http://localhost:8766/index.html')
def _last_episode():
    """Highest episode number in play/*.js, so new seasons are picked up without editing this file."""
    import glob, re
    here = os.path.dirname(os.path.abspath(__file__))
    nums = [int(m) for f in glob.glob(os.path.join(here, '..', 'play', '*.js'))
            for m in re.findall(r'\bn:\s*(\d+)', open(f, encoding='utf-8').read())]
    return max(nums)
LAST = int(os.environ.get('UICHECK_LAST') or _last_episode())

GEOM = """() => {
  const R = e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; };
  const vis = e => e && getComputedStyle(e).display !== 'none' && !e.closest('.off') && e.offsetParent !== null;
  const btns = ['muteBtn','homeBtn','pauseBtn','skipBtn'].filter(id => vis(document.getElementById(id))).map(id => [id, R(document.getElementById(id))]);
  return { vw: innerWidth, vh: innerHeight, stage: R(document.getElementById('stage')), btns,
    ctrlsOff: document.getElementById('ctrls').classList.contains('off') };
}"""

STATE = """() => {
  const R = e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; };
  const svg = document.getElementById('scene-svg'), m = svg.getScreenCTM();
  const pt = (x, y) => { const p = svg.createSVGPoint(); p.x = x; p.y = y; const q = p.matrixTransform(m); return [q.x, q.y]; };
  const bub = document.getElementById('bubble');
  const out = { end: !document.getElementById('end').classList.contains('hidden'),
    bubble: bub.classList.contains('hidden') ? null : R(bub), tgt: null };
  if(window.__tgt && window.__tgt.length){
    out.tgt = window.__tgt.map(t => {
      const a = pt(t.r.cx - t.r.rx, t.r.cy - t.r.ry), b = pt(t.r.cx + t.r.rx, t.r.cy + t.r.ry), c = pt(t.r.cx, t.r.cy);
      const top = document.elementFromPoint(c[0], c[1]);
      return { id: t.id, ok: t.ok, rect: [a[0], a[1], b[0], b[1]], c, top: top ? (top.id || top.getAttribute('class') || top.tagName) : null,
        inSvg: !!(top && svg.contains(top)) };
    });
  }
  if(window.__drag && window.__drag.length){
    out.drag = window.__drag.map(d => ({ id: d.id, ok: d.ok, from: pt(d.from[0], d.from[1]), to: d.to ? pt(d.to[0], d.to[1]) : null,
      top: (() => { const f = pt(d.from[0], d.from[1]); const e = document.elementFromPoint(f[0], f[1]); return e ? (e.id || e.getAttribute('class') || e.tagName) : null; })(),
      inSvg: (() => { const f = pt(d.from[0], d.from[1]); const e = document.elementFromPoint(f[0], f[1]); return !!(e && svg.contains(e)); })() }));
  }
  return out;
}"""

def inter(a, b, pad=0):
    w = min(a[2], b[2]) - max(a[0], b[0]) + pad
    h = min(a[3], b[3]) - max(a[1], b[1]) + pad
    return w > 0 and h > 0

def inside(a, b, tol=2):
    return a[0] >= b[0] - tol and a[1] >= b[1] - tol and a[2] <= b[2] + tol and a[3] <= b[3] + tol

async def hidden(pg, sel):
    return await pg.evaluate(f"document.querySelector('{sel}').classList.contains('hidden')")

async def wait_for(pg, js, secs):
    t0 = time.time()
    while time.time() - t0 < secs:
        if await pg.evaluate(js): return True
        await pg.wait_for_timeout(150)
    return False

async def click_el(pg, sel):
    box = await pg.locator(sel).bounding_box()
    await pg.mouse.click(box['x'] + box['width'] / 2, box['y'] + box['height'] / 2)

def check_geom(g, n, where, issues):
    st = g['stage']
    names = [b[0] for b in g['btns']]
    want = ['muteBtn', 'homeBtn', 'pauseBtn'] + (['skipBtn'] if n < LAST else [])
    if names != want: issues.append(f'{where}: controls shown {names}, expected {want}')
    for id_, r in g['btns']:
        if not inside(r, [0, 0, g['vw'], g['vh']]): issues.append(f'{where}: {id_} off screen {r}')
        if inter(r, st): issues.append(f'{where}: {id_} overlaps the picture')
        if r[2] - r[0] < 44: issues.append(f'{where}: {id_} too small')
    for i in range(len(g['btns'])):
        for j in range(i + 1, len(g['btns'])):
            if inter(g['btns'][i][1], g['btns'][j][1]): issues.append(f'{where}: {g["btns"][i][0]} overlaps {g["btns"][j][0]}')
    if not inside(st, [0, 0, g['vw'], g['vh']]): issues.append(f'{where}: picture does not fit the screen {st}')

async def start_ep(pg, n, issues):
    await pg.goto(f'{URL}#ep-{n}')
    if not await wait_for(pg, "!document.getElementById('start').classList.contains('hidden')", 10):
        issues.append('start card did not show'); return False
    g = await pg.evaluate(GEOM)
    if not g['ctrlsOff']: issues.append('controls visible on the start card')
    await click_el(pg, '#playBtn')
    if not await wait_for(pg, "document.getElementById('start').classList.contains('hidden') && !document.getElementById('ctrls').classList.contains('off')", 15):
        issues.append('Play did not start the episode'); return False
    return True

async def opens_next(pg, n):
    return await wait_for(pg, f"location.hash === '#ep-{n+1}' && !document.getElementById('start').classList.contains('hidden') && document.getElementById('startNum').textContent.includes('{n+1}')", 10)

async def full_run(ctx, n):
    pg = await ctx.new_page(); issues = []; errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    try:
        if not await start_ep(pg, n, issues): return n, issues
        g = await pg.evaluate(GEOM); check_geom(g, n, 'play', issues)
        await click_el(pg, '#pauseBtn'); await pg.wait_for_timeout(300)
        if await hidden(pg, '#paused'): issues.append('pause did not show the Paused card')
        await click_el(pg, '#resumeBtn'); await pg.wait_for_timeout(300)
        if not await hidden(pg, '#paused'): issues.append('Keep going did not resume')
        seen = set(); t0 = time.time(); clicks = 0; last_sig = None
        while time.time() - t0 < 300:
            s = await pg.evaluate(STATE)
            if s['end']: break
            if s['tgt']:
                for t in s['tgt']:
                    key = (t['id'], tuple(round(v) for v in t['rect']))
                    if key in seen: continue
                    seen.add(key)
                    if not inside(t['rect'], g['stage'], 3): issues.append(f"target {t['id']} ring goes outside the picture")
                    if s['bubble'] and inter(t['rect'], s['bubble']): issues.append(f"target {t['id']} ring is under the speech bubble")
                    for bid, br in g['btns']:
                        if inter(t['rect'], br): issues.append(f"target {t['id']} ring overlaps {bid}")
                pick = next(t for t in s['tgt'] if t['ok'])
                sig = json.dumps(s['tgt'])
                if not pick['inSvg']: issues.append(f"click on {pick['id']} lands on {pick['top']}, not the game")
                await pg.mouse.click(*pick['c']); clicks += 1
                await pg.wait_for_timeout(500)
                if sig == last_sig:
                    await pg.wait_for_timeout(700)
                last_sig = sig
            elif s.get('drag'):
                pick = next((d for d in s['drag'] if d['ok'] and d['to']), None)
                if pick:
                    for pnt, nm in ((pick['from'], 'start'), (pick['to'], 'goal')):
                        if not inside([pnt[0], pnt[1], pnt[0], pnt[1]], g['stage'], 3): issues.append(f"drag {pick['id']} {nm} outside the picture")
                        for bid, br in g['btns']:
                            if inside([pnt[0], pnt[1], pnt[0], pnt[1]], br, 0): issues.append(f"drag {pick['id']} {nm} under {bid}")
                    if not pick['inSvg']: issues.append(f"drag on {pick['id']} starts on {pick['top']}, not the game")
                    sig = json.dumps(pick)
                    await pg.mouse.move(*pick['from']); await pg.mouse.down()
                    await pg.mouse.move(*pick['to'], steps=12); await pg.mouse.up(); clicks += 1
                    await pg.wait_for_timeout(600)
                    if sig == last_sig: await pg.wait_for_timeout(700)
                    last_sig = sig
                else:
                    await pg.wait_for_timeout(250)
            else:
                await pg.wait_for_timeout(250)
        else:
            issues.append('episode did not reach the end card in 5 minutes')
        if s['end']:
            await pg.wait_for_timeout(600)
            eg = await pg.evaluate("""() => { const R = e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; };
              const nb = document.getElementById('nextBtn'), st = document.getElementById('stage');
              const shown = getComputedStyle(nb).display !== 'none';
              const r = R(nb), c = [(r[0]+r[2])/2, (r[1]+r[3])/2], top = document.elementFromPoint(c[0], c[1]);
              const btns = [...document.querySelectorAll('#end button')].filter(b => getComputedStyle(b).display !== 'none').map(b => [b.id || b.textContent.trim(), R(b)]);
              return { shown, r, top: top === nb, stage: R(st), btns, ctrlsOff: document.getElementById('ctrls').classList.contains('off') }; }""")
            if not eg['ctrlsOff']: issues.append('controls visible on the end card')
            for name, r in eg['btns']:
                if not inside(r, eg['stage'], 1): issues.append(f'end card button "{name}" is cut off')
            if n < LAST:
                if not eg['shown']: issues.append('end card has no Next episode button')
                elif not eg['top']: issues.append('Next episode button is covered')
                else:
                    await click_el(pg, '#nextBtn')
                    if not await opens_next(pg, n): issues.append('end card Next episode did not open the next episode')
            elif eg['shown']: issues.append('last episode shows a Next episode button')
        if errs: issues.append('page errors: ' + '; '.join(errs[:3]))
        return n, issues + [f'(clicks {clicks}, {int(time.time() - t0)}s)']
    except Exception as ex:
        return n, issues + [f'test error: {ex!r}'[:200]]
    finally:
        await pg.close()

async def nav_run(ctx, n):
    """Skip button and Paused card Next episode."""
    pg = await ctx.new_page(); issues = []
    try:
        if n >= LAST:
            if await start_ep(pg, n, issues):
                await click_el(pg, '#pauseBtn'); await pg.wait_for_timeout(300)
            return n, issues
        if await start_ep(pg, n, issues):
            await pg.wait_for_timeout(1500)
            await click_el(pg, '#skipBtn')
            if not await opens_next(pg, n): issues.append('skip button did not open the next episode')
        if await start_ep(pg, n, issues):
            await pg.wait_for_timeout(1200)
            await click_el(pg, '#pauseBtn'); await pg.wait_for_timeout(300)
            await click_el(pg, '#pNextBtn')
            if not await opens_next(pg, n): issues.append('Paused card Next episode did not open the next episode')
        return n, issues
    except Exception as ex:
        return n, issues + [f'nav test error: {ex!r}'[:200]]
    finally:
        await pg.close()

async def main():
    vp = sys.argv[1]; eps = [int(x) for x in sys.argv[2:]] or list(range(1, LAST + 1))
    mode = 'full'
    if eps and eps[0] == 0: mode = 'nav'; eps = eps[1:] or list(range(1, LAST + 1))
    w, h = VPS[vp]
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
        sem = asyncio.Semaphore(6)
        async def one(n):
            async with sem:
                ctx = await b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=1, has_touch=False)
                try:
                    return await (full_run(ctx, n) if mode == 'full' else nav_run(ctx, n))
                finally:
                    await ctx.close()
        res = await asyncio.gather(*[one(n) for n in eps])
        bad = 0
        for n, iss in sorted(res):
            real = [i for i in iss if not i.startswith('(clicks')]
            if real: bad += 1
            print(f'{vp} ep{n}: ' + ('OK ' if not real else 'PROBLEMS ') + ' | '.join(iss), flush=True)
        print(f'{vp} {mode}: {len(eps) - bad}/{len(eps)} clean')
        await b.close()

if __name__ == '__main__':
    asyncio.run(main())
