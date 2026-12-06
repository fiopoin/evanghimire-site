/* Evan & Aama, Season 12: Evan's Build Lab (physics and mechanics), hands-on: drag to build and slide to test */
(function(){
  const EPISODES = window.EPISODES;
  const { moveTo, hide, show, txt, tray, three, two } = window.S4H;
  const { crew, join, leave, trade, label } = window.SPY;
  const P = {"bArch":[237,139],"bPillar":[107,260],"bPlank":[284,116],"bRed":[138,154],"bTri":[199,162],"bYellow":[132,154],"bandBlue":[219,133],"bandGreen":[221,129],"bandRed":[214,104],"basketRound":[420,290],"basketSquare":[325,261],"basketball":[223,227],"battery":[318,108],"bouncy":[199,199],"box":[232,238],"bulb":[220,366],"car":[420,176],"clay":[183,181],"crate":[409,279],"envBlue":[242,184],"envGreen":[248,182],"envRed":[282,225],"envYellow":[245,185],"fan":[337,318],"foilBall":[150,148],"foilBoat":[236,141],"gearBlue":[215,214],"gearGreen":[233,234],"gearRed":[404,394],"gearYellow":[295,297],"kitGrey":[289,420],"kitOrange":[257,420],"laptop":[420,324],"motor":[268,336],"paperBall":[224,220],"parachute":[258,138],"penny":[120,104],"plane":[347,141],"pupGold":[264,420],"pupSpot":[265,417],"router":[366,298],"shoebox":[420,289],"sticks":[166,349],"switch":[143,229],"tablet":[278,350],"tennis":[217,220],"wagonBody":[420,135],"wheel":[229,228],"wireBlue":[329,420],"wireRed":[349,384]};
  /* a real-looking prop, centered on (cx, cy), w wide */
  const img = (id, name, cx, cy, w, extra) => { const [pw, ph] = P[name], h = Math.round(w * ph / pw);
    return `<g id="${id}"${extra || ''}><image href="props/${name}.webp" x="${cx - w/2}" y="${cy - h/2}" width="${w}" height="${h}"/></g>`; };
  const pic = (name, cx, cy, w) => { const [pw, ph] = P[name], h = Math.round(w * ph / pw); return `<image href="props/${name}.webp" x="${cx - w/2}" y="${cy - h/2}" width="${w}" height="${h}"/>`; };
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const tween = (ms, f) => new Promise(r => { const t0 = performance.now(); const s = now => { const k = Math.min(1, (now - t0) / ms); f(k); if(k < 1) requestAnimationFrame(s); else r(); }; requestAnimationFrame(s); });
  const ease = k => 1 - Math.pow(1 - k, 3);
  /* spin an element around (cx, cy) for as long as it stays on screen */
  function spin(E, id, cx, cy, degPerSec){
    const n = E.node(id); if(!n) return; let a = 0, last = performance.now();
    const s = now => { if(!n.isConnected) return; a += degPerSec * (now - last) / 1000; last = now; n.setAttribute('transform', `rotate(${a.toFixed(1)} ${cx} ${cy})`); requestAnimationFrame(s); };
    requestAnimationFrame(s);
  }

  /* ---------- the lab ---------- */
  function lab(inner, opts){
    opts = opts || {};
    const peg = Array.from({length: 7}, (_, r) => Array.from({length: 16}, (_, c) => `<circle cx="${40 + c*55}" cy="${60 + r*42}" r="4" fill="#B07F4F"/>`).join('')).join('');
    return `<defs><linearGradient id="labWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE3FA"/><stop offset="1" stop-color="#E6F4FD"/></linearGradient>` +
      `<linearGradient id="bench" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E0A867"/><stop offset="1" stop-color="#B9773A"/></linearGradient></defs>` +
      `<rect width="900" height="1000" fill="url(#labWall)"/>` +
      `<rect x="0" y="30" width="900" height="300" fill="#D9A774"/>${peg}` +
      /* hanging tools */
      `<g transform="translate(70 70)"><rect x="-6" y="0" width="12" height="90" rx="5" fill="#E53935"/><rect x="-26" y="-6" width="52" height="22" rx="5" fill="#5D6B80"/></g>` +
      `<g transform="translate(160 80)"><path d="M0 0 a22 22 0 1 0 22 22 h80 v14 h-80 a22 22 0 0 1 -22 -36z" fill="#9AA5B4"/></g>` +
      `<g transform="translate(830 70)"><rect x="-6" y="0" width="12" height="80" rx="5" fill="#FFD43B"/><path d="M-4 80 l4 30 l4 -30z" fill="#9AA5B4"/></g>` +
      (opts.floor ? `<rect y="${opts.floor}" width="900" height="${1000 - opts.floor}" fill="#9EA9B6"/><path d="M0 ${opts.floor} H900" stroke="#7E8A98" stroke-width="4"/>` :
      `<rect y="680" width="900" height="320" fill="#9EA9B6"/>` +
      `<rect x="340" y="600" width="580" height="34" rx="8" fill="url(#bench)"/><rect x="340" y="628" width="580" height="12" fill="#8A5A33"/><rect x="380" y="640" width="26" height="200" fill="#8A5A33"/>`) +
      (inner || '');
  }
  const labCard = (n, title) => `<g id="labCard"><rect x="250" y="300" width="400" height="210" rx="22" fill="#FFFFFF" stroke="#2F6FD6" stroke-width="6"/>` +
    `<rect x="250" y="300" width="400" height="56" rx="22" fill="#2F6FD6"/><rect x="250" y="330" width="400" height="26" fill="#2F6FD6"/>` +
    txt(450, 340, '🔬 EXPERIMENT ' + n, 28, '#FFFFFF', 700) + txt(450, 425, title, 30, '#24324A', 700) + txt(450, 470, "Evan's Build Lab", 20, '#2F6FD6', 600) + `</g>`;
  const tipCard = `<g id="tipCard"><circle cx="640" cy="420" r="92" fill="#FFF8D6" stroke="#FFC400" stroke-width="8"/><text x="640" y="452" font-size="88" text-anchor="middle">💡</text>` +
    `<rect x="530" y="522" width="220" height="44" rx="22" fill="#FFC400"/>${txt(640, 553, "Builder's tip", 22, '#24324A', 700)}</g>`;
  const labBadge = (lbl) => `<g id="labBadge"><circle cx="450" cy="420" r="150" fill="#2F6FD6" opacity=".16"/>` +
    `<circle cx="450" cy="420" r="96" fill="#FFD43B" stroke="#B8860B" stroke-width="8"/><circle cx="450" cy="420" r="70" fill="#FFF3B0"/><text x="450" y="448" font-size="72" text-anchor="middle">🔧</text>` +
    `<rect x="250" y="560" width="400" height="56" rx="28" fill="#24324A"/>${txt(450, 597, 'LAB BADGE: ' + lbl, 22, '#FFD43B', 700)}</g>`;
  async function opener(E, n, title){ E.$('front').innerHTML = labCard(n, title); await E.say('title'); await E.say('case'); E.$('front').innerHTML = ''; }
  async function tip(E){ E.$('front').innerHTML = tipCard; E.sfx.beep(); await E.say('a_gadget'); E.$('front').innerHTML = ''; }
  async function finish(E, lbl){ await E.say('a_truth'); E.$('front').innerHTML = labBadge(lbl); E.sfx.cheer(); await E.say('a_badge'); E.$('front').innerHTML = ''; await E.say('a_super'); await E.say('a_tip'); }
  const card = (name, w, lbl, extra) => `${pic(name, 38, 46, w)}${extra || ''}${label(38, 112, lbl)}`;
  const card2 = (name, w, lbl) => `${pic(name, 50, 50, w)}${txt(50, 116, lbl, 15, '#24324A', 700)}`;

  /* ================= 133 Gear Up ================= */
  const G = { red:[470, 430, 220], blue:[635, 430, 120] };
  EPISODES.push({ n:133, season:12, title:'Gear Up', icon:'⚙️', setting:"Evan's Build Lab",
    tip:'Keep fingers, hair and strings away from spinning gears and fans.',
    grown:'Gears pass turning motion from one shaft to another. When a big gear drives a small one, the small one spins faster (here about twice as fast) but with less turning force. Bikes, clocks, mixers and car gearboxes all use this trade between speed and strength. Look for gears in an old clock or a hand drill together.',
    scene: () => lab(
      `<rect x="626" y="300" width="18" height="300" rx="6" fill="#7E8C9E"/>` +
      `<g id="fanG">${pic('fan', 635, 280, 170)}</g>` +
      img('motor', 'motor', 470, 528, 118) +
      `<circle cx="${G.red[0]}" cy="${G.red[1]}" r="9" fill="#5D6B80"/><circle cx="${G.blue[0]}" cy="${G.blue[1]}" r="9" fill="#5D6B80"/>` +
      `<g id="gRed"><g id="gRedS">${pic('gearRed', 770, 330, G.red[2])}</g></g>` +
      `<g id="gBlue"><g id="gBlueS">${pic('gearBlue', 790, 520, G.blue[2])}</g></g>`),
    async run(E){
      crew(E, 'baba');
      await opener(E, 133, 'Gear Up');
      await E.say('e_how');
      await tip(E);
      await E.drag([{ id:'gRed', to:{ x:G.red[0], y:G.red[1] } }], 'b_drag1');
      E.sfx.click(); spin(E, 'gRedS', 770, 330, 70);
      await E.drag([{ id:'gBlue', to:{ x:G.blue[0], y:G.blue[1] } }], 'b_drag2');
      spin(E, 'gBlueS', 790, 520, -128); spin(E, 'fanG', 635, 280, -380); E.sfx.whoosh();
      await E.say('e_spin');
      const ids = ['pRed', 'pBlue'];
      E.$('front').innerHTML = tray('gearPick', 380, 800, 300, 160, two(ids, [card2('gearRed', 80, 'big red'), card2('gearBlue', 56, 'small blue')]));
      await E.choice(ids, 'pBlue', 'b_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('b_yes');
      await finish(E, 'Gear Master');
    }
  });

  /* ================= 134 The Wobbly Wagon ================= */
  const W = { x:510, y:560, w:300 };
  const wagonScene = () => lab(
    `<g id="wagon"><g id="wagonBox">${pic('box', 455, 488, 86)}${pic('crate', 565, 497, 120)}${pic('wagonBody', W.x, W.y, W.w)}</g>` +
    `<g id="wWheels" style="display:none"><g id="ww1">${pic('wheel', 411, 618, 78)}</g><g id="ww2">${pic('wheel', 609, 618, 78)}</g></g></g>` +
    img('wh1', 'wheel', 760, 330, 78) + img('wh2', 'wheel', 790, 470, 78), { floor:657 });
  EPISODES.push({ n:134, season:12, title:'The Wobbly Wagon', icon:'🛒', setting:"Evan's driveway",
    tip:'Never ride in a wagon down a hill, and keep your feet inside.',
    grown:'Dragging something makes its whole bottom rub against the ground (sliding friction). A wheel touches the ground at one small spot and rolls instead of rubbing, which takes far less effort. The wheel and axle is one of the six classic simple machines, and it is why carts, cars, suitcases and office chairs move so easily.',
    scene: wagonScene,
    async run(E){
      crew(E, 'orion');
      await opener(E, 134, 'The Wobbly Wagon');
      const wg = E.node('wagon');
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[85, 100], color:'#E53935', left:'push', right:'PUSH!',
        onChange: v => wg.setAttribute('transform', `translate(${(v * .12).toFixed(1)} 0)`) }, 'o_push');
      E.sfx.squeak();
      await E.say('e_stuck');
      await tip(E);
      wg.setAttribute('transform', '');
      await E.drag([{ id:'wh1', to:{ x:411, y:618 } }, { id:'wh2', to:{ x:609, y:618 } }], 'o_wheels');
      hide(E, 'wh1'); hide(E, 'wh2'); show(E, 'wWheels');
      const r1 = E.node('ww1'), r2 = E.node('ww2');
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[85, 100], color:'#2FBF71', left:'push', right:'PUSH!',
        onChange: v => { const d = v * 1.5; wg.setAttribute('transform', `translate(${d.toFixed(1)} 0)`); const a = d / 39 * 57.3;
          r1.setAttribute('transform', `rotate(${a.toFixed(0)} 411 618)`); r2.setAttribute('transform', `rotate(${a.toFixed(0)} 609 618)`); } }, 'o_again');
      E.sfx.vroom();
      await tween(900, k => { const d = 150 * (1 - ease(k)); wg.setAttribute('transform', `translate(${d.toFixed(1)} 0)`); });
      await E.say('e_roll');
      const ids = ['wWheel', 'wBox', 'wRed'];
      E.$('front').innerHTML = tray('wagonPick', 380, 800, 300, 160, three(ids, [card('wheel', 56, 'wheels'), card('box', 52, 'more boxes'), card('wagonBody', 70, 'red paint')]));
      await E.choice(ids, 'wWheel', 'o_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('o_yes');
      await finish(E, 'Wheel Builder');
    }
  });

  /* ================= 135 Ramp Racers ================= */
  const RP = { px:720, py:600, len:300 };
  const rampPos = (a, along, lift) => { const r = a * Math.PI / 180, x = RP.px - along * Math.cos(r) + lift * Math.sin(r) * -1, y = RP.py - along * Math.sin(r) - lift * Math.cos(r); return [x, y]; };
  const lane = (y, col, lbl, tex) => `<rect x="370" y="${y}" width="500" height="84" rx="12" fill="${col}"/>${tex || ''}${txt(412, y + 50, lbl, 20, '#FFFFFF', 700)}`;
  const rampScene = () => lab(
    `<g id="lanes" style="display:none"><rect x="356" y="282" width="528" height="314" rx="18" fill="#FFFFFF" opacity=".92"/>` +
    lane(294, '#B03A48', 'carpet', Array.from({length: 60}, (_, i) => `<circle cx="${470 + (i*37)%390}" cy="${302 + (i*13)%70}" r="2.5" fill="#7A2030"/>`).join('')) +
    lane(398, '#B9773A', 'wood', [0,1,2,3].map(i => `<path d="M${480 + i*95} 400 v80" stroke="#8A5A33" stroke-width="3"/>`).join('')) +
    lane(502, '#8FD3F5', 'ice', `<path d="M520 512 l46 40 M660 510 l36 44 M790 516 l30 36" stroke="#FFFFFF" stroke-width="5"/>`) +
    [336, 440, 544].map((y, i) => `<g id="mc${i}">${pic('car', 500, y, 110)}</g>`).join('') + `</g>` +
    `<g id="ramp"><rect x="${RP.px - RP.len}" y="${RP.py - 14}" width="${RP.len + 10}" height="16" rx="6" fill="#C98E5B" stroke="#8A5A33" stroke-width="3"/>` +
    `<g id="rampCar" style="display:none">${pic('car', RP.px - RP.len + 60, RP.py - 14 - 22, 110)}</g></g>` +
    `<path d="M${RP.px - 8} ${RP.py - 4} l16 0 l-8 -16z" fill="#5D6B80"/>` +
    img('car0', 'car', 760, 330, 110));
  EPISODES.push({ n:135, season:12, title:'Ramp Racers', icon:'🏎️', setting:"Evan's Build Lab",
    tip:'Ice is slippery. Walk slowly, and never walk on frozen ponds or lakes.',
    grown:'A steeper ramp turns more of the car\'s weight into downhill pull, so it speeds up faster. Once on the floor, friction (rubbing between surfaces) slows it down: rough carpet grips the wheels the most and smooth ice the least. Try it at home with a toy car and a book ramp on carpet, a wooden floor and a baking tray.',
    scene: rampScene,
    async run(E){
      crew(E, 'himu');
      await opener(E, 135, 'Ramp Racers');
      const ramp = E.node('ramp'); let ang = 4;
      const setAng = a => { ang = a; ramp.setAttribute('transform', `rotate(${a.toFixed(1)} ${RP.px} ${RP.py})`); };
      setAng(4);
      const [tx, ty] = rampPos(4, RP.len - 60, 36);
      await E.drag([{ id:'car0', to:{ x:Math.round(tx), y:Math.round(ty) } }], 'h_drag');
      hide(E, 'car0'); show(E, 'rampCar');
      await E.slider({ x:380, y:745, w:230, min:4, max:30, value:4, goal:[20, 30], color:'#FF7A45', left:'flat', right:'steep', onChange: setAng }, 'h_tilt');
      E.sfx.vroom();
      const rc = E.node('rampCar');
      await tween(900, k => rc.setAttribute('transform', `translate(${(250 * k * k).toFixed(1)} 0)`));
      hide(E, 'rampCar'); setAng(4);
      await E.say('e_go');
      await tip(E);
      const ids = ['fCarpet', 'fWood', 'fIce'];
      const sw = (c, extra) => `<rect x="8" y="22" width="60" height="50" rx="8" fill="${c}"/>${extra || ''}`;
      E.$('front').innerHTML = tray('floorPick', 380, 800, 300, 160, three(ids, [
        `${sw('#B03A48')}${label(38, 112, 'carpet')}`, `${sw('#B9773A', '<path d="M26 22 v50 M50 22 v50" stroke="#8A5A33" stroke-width="3"/>')}${label(38, 112, 'wood')}`, `${sw('#8FD3F5', '<path d="M20 34 l20 20" stroke="#fff" stroke-width="4"/>')}${label(38, 112, 'ice')}`]));
      await E.choice(ids, 'fIce', 'h_which');
      E.$('front').innerHTML = '';
      hide(E, 'ramp'); show(E, 'lanes'); E.sfx.vroom();
      const far = [50, 160, 300];
      await tween(2600, k => far.forEach((d, i) => E.node('mc' + i).setAttribute('transform', `translate(${(d * ease(k)).toFixed(1)} 0)`)));
      await E.say('e_race');
      E.sfx.cheer();
      await E.say('h_yes');
      await finish(E, 'Ramp Racer');
    }
  });

  /* ================= 136 The Tallest Tower ================= */
  const TW = { plank:[500, 559, 210], red:[452, 470, 90], yellow:[550, 470, 90], tri:[500, 377, 130] };
  const towerScene = () => lab(
    img('tPlank', 'bPlank', 760, 555, TW.plank[2]) + img('tRed', 'bRed', 690, 400, TW.red[2]) +
    img('tYellow', 'bYellow', 820, 400, TW.yellow[2]) + img('tTri', 'bTri', 760, 330, TW.tri[2]) +
    `<g id="gust" style="opacity:0">${[300, 360, 420].map(y => `<path d="M640 ${y} q40 -16 80 0 t80 0" stroke="#FFFFFF" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}</g>`);
  EPISODES.push({ n:136, season:12, title:'The Tallest Tower', icon:'🧱', setting:"Evan's Build Lab",
    tip:'Never climb on furniture or shelves. They can tip over, just like a skinny tower.',
    grown:'A structure stays up as long as its center of gravity sits above its base. A wide base and heavy pieces low down keep that balance point safely inside, which is why pyramids and skyscrapers are widest at the bottom. Furniture tipping is a real hazard for young children, so tall dressers and shelves should be anchored to the wall.',
    scene: towerScene,
    async run(E){
      crew(E, 'guru');
      await opener(E, 136, 'The Tallest Tower');
      await E.say('e_build');
      await tip(E);
      await E.drag([
        { id:'tPlank', to:{ x:TW.plank[0], y:TW.plank[1] } },
        { id:'tRed', to:{ x:TW.red[0], y:TW.red[1] } },
        { id:'tYellow', to:{ x:TW.yellow[0], y:TW.yellow[1] } },
        { id:'tTri', to:{ x:TW.tri[0], y:TW.tri[1] } }], 'g_drag');
      await E.say('e_tall');
      E.node('gust').style.transition = 'opacity .6s'; E.node('gust').style.opacity = 1; E.sfx.whoosh();
      await E.say('g_wind');
      const ids = ['twWide', 'twThin'];
      const wide = `<rect x="22" y="80" width="56" height="16" fill="#2F6FD6"/><rect x="30" y="60" width="18" height="20" fill="#E53935"/><rect x="52" y="60" width="18" height="20" fill="#FFD43B"/><path d="M34 60 l16 -24 l16 24z" fill="#2FBF71"/>`;
      const thin = `<rect x="42" y="80" width="16" height="16" fill="#E53935"/><rect x="44" y="20" width="12" height="60" fill="#FF8A1E"/><rect x="40" y="4" width="20" height="16" fill="#9B59B6"/>`;
      E.$('front').innerHTML = tray('towerPick', 380, 800, 300, 160, two(ids, [`${wide}${txt(50, 120, 'wide bottom', 15, '#24324A', 700)}`, `${thin}${txt(50, 120, 'skinny', 15, '#24324A', 700)}`]));
      await E.choice(ids, 'twWide', 'g_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('g_yes');
      E.node('gust').style.opacity = 0;
      await finish(E, 'Tower Builder');
    }
  });

  /* ================= 137 Bouncy Ball Battle ================= */
  const FL = 618;
  const ballScene = () => lab(
    `<rect x="400" y="300" width="320" height="20" rx="8" fill="#5D6B80"/>${txt(560, 412, 'DROP HERE', 18, '#5D6B80', 700)}` +
    `<g opacity=".35">${[0,1,2,3,4,5].map(i => `<path d="M380 ${FL - i*60} h14" stroke="#24324A" stroke-width="3"/>`).join('')}</g>` +
    img('bClay', 'clay', 770, 380, 80) + img('bTennis', 'tennis', 830, 480, 86) + img('bBouncy', 'bouncy', 740, 550, 84));
  async function dropBall(E, id, x, peaks){
    const n = E.node(id), top = 360, y = (v) => n.setAttribute('transform', `translate(0 ${v.toFixed(1)})`);
    await tween(420, k => y((FL - 42 - top) * k * k));
    E.sfx.hop();
    if(!peaks.length){ n.setAttribute('transform', `translate(0 ${FL - 42 - top + 22}) scale(1 .5)`); n.style.transformOrigin = `${x}px ${top}px`; E.sfx.plop(); return; }
    for(const h of peaks){
      await tween(260 + h, k => y(FL - 42 - top - h * Math.sin(Math.PI * k)));
      E.sfx.hop();
    }
  }
  EPISODES.push({ n:137, season:12, title:'Bouncy Ball Battle', icon:'🏀', setting:"Evan's Build Lab",
    tip:'Play ball outside or in open spaces, and never throw balls at faces or windows.',
    grown:'A falling ball gains energy of motion. On impact it squashes; a springy ball stores that energy like a spring and pushes itself back up, while soft clay turns it into a dent and a little heat, so it stays put. No ball bounces all the way back to where it started, because some energy always turns into sound and warmth.',
    scene: ballScene,
    async run(E){
      crew(E, 'orion');
      await opener(E, 137, 'Bouncy Ball Battle');
      const ids = ['gClay', 'gTennis', 'gBouncy'];
      E.$('front').innerHTML = tray('ballGuess', 380, 800, 300, 160, three(ids, [card('clay', 54, 'clay'), card('tennis', 56, 'tennis'), card('bouncy', 54, 'bouncy')]));
      await E.choice(ids, 'gBouncy', 'o_guess');
      E.$('front').innerHTML = '';
      await E.say('e_guess');
      const drops = { bClay:[440, [], 'e_clay'], bTennis:[530, [120, 50], 'e_tennis'], bBouncy:[620, [210, 140, 70], 'e_bouncy'] };
      await E.drag(Object.keys(drops).map(id => ({ id, to:{ x:drops[id][0], y:360 }, onPlace: async () => { await dropBall(E, id, drops[id][0], drops[id][1]); await E.say(drops[id][2]); } })), 'o_drop');
      await tip(E);
      E.$('front').innerHTML = tray('ballPick', 380, 800, 300, 160, three(ids.map(i => 'p' + i), [card('clay', 54, 'clay'), card('tennis', 56, 'tennis'), card('bouncy', 54, 'bouncy')]));
      await E.choice(['pgClay', 'pgTennis', 'pgBouncy'], 'pgBouncy', 'o_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('o_yes');
      await finish(E, 'Bounce');
    }
  });

  /* ================= 138 Light It Up ================= */
  const CK = { bat:[520, 565, 150], bulb:[520, 400, 78], wr:[440, 482, 92], wb:[600, 482, 92] };
  const circuitScene = () => lab(
    `<rect x="380" y="330" width="280" height="270" rx="14" fill="#E9C99A" stroke="#B9773A" stroke-width="5"/>` +
    `<g id="path" style="opacity:.25"><rect x="440" y="400" width="160" height="165" rx="40" fill="none" stroke="#B9773A" stroke-width="10" stroke-dasharray="14 10"/></g>` +
    `<g id="glowB" style="opacity:0"><circle cx="${CK.bulb[0]}" cy="${CK.bulb[1] - 20}" r="95" fill="#FFE14D" opacity=".55"/><circle cx="${CK.bulb[0]}" cy="${CK.bulb[1] - 20}" r="55" fill="#FFF7B0" opacity=".8"/></g>` +
    img('cBat', 'battery', 790, 290, CK.bat[2]) + img('cBulb', 'bulb', 800, 440, CK.bulb[2]) +
    img('cWr', 'wireRed', 725, 430, CK.wr[2]) + img('cWb', 'wireBlue', 745, 560, CK.wb[2] - 14) +
    `<g id="cSwitch">${pic('switch', 640, 340, 56)}</g>`);
  EPISODES.push({ n:138, season:12, title:'Light It Up', icon:'💡', setting:"Evan's Build Lab",
    tip:'Never touch wall outlets or plugs. Batteries never go in your mouth.',
    grown:'A circuit is a complete loop: electricity flows out of one end of the battery, through the wires and the bulb\'s thin filament (which glows from the heat), and back into the other end. Break the loop anywhere, as a switch does, and the flow stops. Wall outlets are never for experiments, and button batteries are dangerous if swallowed.',
    scene: circuitScene,
    async run(E){
      crew(E, 'baba');
      await opener(E, 138, 'Light It Up');
      await E.say('e_dark');
      await tip(E);
      await E.drag([
        { id:'cBat', to:{ x:CK.bat[0], y:CK.bat[1] } }, { id:'cWr', to:{ x:CK.wr[0], y:CK.wr[1] } },
        { id:'cBulb', to:{ x:CK.bulb[0], y:CK.bulb[1] } }, { id:'cWb', to:{ x:CK.wb[0], y:CK.wb[1] } }], 'b_drag');
      const on = v => { E.node('glowB').style.transition = 'opacity .4s'; E.node('glowB').style.opacity = v ? 1 : 0; const p = E.node('path'); p.style.opacity = v ? 1 : .25; p.querySelector('rect').setAttribute('stroke', v ? '#FFB020' : '#B9773A'); };
      on(true); E.sfx.boop();
      await E.say('e_glow');
      await E.tap('cSwitch', 'b_switch'); E.sfx.click(); on(false);
      await E.say('e_off');
      const ids = ['kCircle', 'kBroken', 'kNone'];
      const loop = (gap) => `<rect x="14" y="26" width="48" height="44" rx="12" fill="none" stroke="#FFB020" stroke-width="6" ${gap ? 'stroke-dasharray="40 18"' : ''}/><circle cx="38" cy="26" r="9" fill="${gap ? '#E4EFFA' : '#FFE14D'}" stroke="#9AA5B4" stroke-width="2"/>`;
      E.$('front').innerHTML = tray('circPick', 380, 800, 300, 160, three(ids, [`${loop(false)}${label(38, 112, 'full circle')}`, `${loop(true)}${label(38, 112, 'a gap')}`, `${pic('bulb', 38, 48, 34)}${label(38, 112, 'just a bulb')}`]));
      await E.choice(ids, 'kCircle', 'b_which');
      E.$('front').innerHTML = '';
      on(true); E.sfx.cheer();
      await E.say('b_yes');
      await finish(E, 'Circuit');
    }
  });

  /* ================= 139 The Rubber Band Guitar ================= */
  const band = (id, name, cx, cy, w, h) => `<g id="${id}"><image href="props/${name}.webp" x="${cx - w/2}" y="${cy - h/2}" width="${w}" height="${h}" preserveAspectRatio="none"/></g>`;
  const guitarScene = () => lab(
    pic('shoebox', 510, 505, 300) + `<ellipse cx="510" cy="470" rx="62" ry="40" fill="#5A3A1E" opacity=".75"/>` +
    band('rb1', 'bandRed', 770, 300, 170, 34) + band('rb2', 'bandBlue', 770, 390, 170, 34) + band('rb3', 'bandGreen', 770, 480, 170, 34) +
    `<g id="notes" style="opacity:0">${txt(400, 330, '♪', 54, '#2F6FD6', 700)}${txt(620, 310, '♫', 54, '#E53935', 700)}</g>`);
  EPISODES.push({ n:139, season:12, title:'The Rubber Band Guitar', icon:'🎸', setting:"Evan's Build Lab",
    tip:'Never snap rubber bands at people. Keep loud sounds away from ears.',
    grown:'Sound is vibration. A plucked band wiggles back and forth, pushing the air into waves that reach our ears. Tighter, shorter or thinner strings vibrate faster, which we hear as a higher pitch. Real guitars, violins and pianos work the same way, and the hollow box makes the sound louder.',
    scene: guitarScene,
    async run(E){
      crew(E, 'himu');
      await opener(E, 139, 'The Rubber Band Guitar');
      await E.drag([{ id:'rb1', to:{ x:510, y:440 } }, { id:'rb2', to:{ x:510, y:470 } }, { id:'rb3', to:{ x:510, y:500 } }], 'h_drag');
      E.tone(196, .5, 'triangle', .3); E.node('notes').style.opacity = 1;
      await E.say('e_twang');
      await tip(E);
      let lastT = 0;
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[80, 100], color:'#9B59B6', left:'loose', right:'tight',
        onChange: v => { if(Math.abs(v - lastT) > 12){ lastT = v; E.tone(160 + v * 5, .25, 'triangle', .3); } } }, 'h_slide');
      await E.say('e_high');
      const ids = ['sHigh', 'sLow'];
      E.$('front').innerHTML = tray('pitchPick', 380, 800, 300, 160, two(ids, [`${txt(50, 70, '♪⬆', 44, '#E53935', 700)}${txt(50, 118, 'high', 16, '#24324A', 700)}`, `${txt(50, 70, '♪⬇', 44, '#2F6FD6', 700)}${txt(50, 118, 'low', 16, '#24324A', 700)}`]));
      await E.choice(ids, 'sHigh', 'h_which');
      E.$('front').innerHTML = '';
      E.tone(523, .3, 'triangle', .3); E.sfx.cheer();
      await E.say('h_yes');
      await finish(E, 'Sound Maker');
    }
  });

  /* ================= 140 Float My Boat ================= */
  const WY = 480;
  const boatScene = () => lab(
    `<rect x="392" y="440" width="260" height="165" rx="16" fill="#5D6B80"/>` +
    `<g id="sunk"></g>` +
    img('fBall', 'foilBall', 760, 320, 70) + img('fBoat', 'foilBoat', 780, 430, 130) +
    img('pen1', 'penny', 700, 545, 44) + img('pen2', 'penny', 760, 545, 44) + img('pen3', 'penny', 820, 545, 44) +
    `<g id="water" pointer-events="none"><rect x="400" y="${WY}" width="244" height="118" rx="10" fill="#4FA3D9" opacity=".72"/><path d="M402 ${WY} q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#BFE7FF" stroke-width="4" fill="none"/></g>`);
  EPISODES.push({ n:140, season:12, title:'Float My Boat', icon:'⛵', setting:"Evan's Build Lab",
    tip:'Only play with water when a grown-up is right there, even in a small tub.',
    grown:'Whether something floats depends on how much water it pushes aside. A foil ball is small and dense, so it sinks; the same foil shaped into a wide boat pushes aside more water than its own weight, and the water pushes back up (buoyancy). That is why steel ships float. Children can drown in very little water, so stay within reach.',
    scene: boatScene,
    async run(E){
      crew(E, 'guru');
      await opener(E, 140, 'Float My Boat');
      const ids = ['flBall', 'flBoat'];
      E.$('front').innerHTML = tray('floatGuess', 380, 800, 300, 160, two(ids, [card2('foilBall', 50, 'foil ball'), card2('foilBoat', 80, 'foil boat')]));
      await E.choice(ids, 'flBoat', 'g_guess');
      E.$('front').innerHTML = '';
      await E.drag([
        { id:'fBall', to:{ x:450, y:WY - 10 }, onPlace: async () => { E.sfx.plop(); const n = E.node('fBall'); await tween(900, k => n.setAttribute('transform', `translate(0 ${(95 * ease(k)).toFixed(1)})`)); } },
        { id:'fBoat', to:{ x:575, y:WY - 18 }, onPlace: async () => { E.sfx.plop(); } }], 'g_drag');
      await E.say('e_sink');
      await tip(E);
      let depth = 0;
      const sinkBoat = async () => { E.sfx.click(); depth += 6; const n = E.node('fBoat'); await tween(300, k => n.setAttribute('transform', `translate(0 ${(depth - 6 + 6 * k).toFixed(1)})`)); };
      await E.drag([{ id:'pen1', to:{ x:555, y:WY - 26 }, onPlace: sinkBoat }, { id:'pen2', to:{ x:578, y:WY - 30 }, onPlace: sinkBoat }, { id:'pen3', to:{ x:600, y:WY - 26 }, onPlace: sinkBoat }], 'g_coins');
      await E.say('e_coins');
      const ids2 = ['whShape', 'whColor', 'whMagic'];
      E.$('front').innerHTML = tray('boatPick', 380, 800, 300, 160, three(ids2, [card('foilBoat', 62, 'its shape'), `<circle cx="38" cy="46" r="24" fill="#E53935"/>${label(38, 112, 'its color')}`, `<text x="38" y="62" font-size="42" text-anchor="middle">✨</text>${label(38, 112, 'magic')}`]));
      await E.choice(ids2, 'whShape', 'g_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('g_yes');
      await finish(E, 'Boat Builder');
    }
  });

  /* ================= 141 Paper Plane Contest ================= */
  const LP = { x:430, y:330 };
  const planeScene = () => lab(
    `<rect x="${LP.x - 50}" y="${LP.y + 40}" width="100" height="16" rx="6" fill="#2F6FD6"/>${txt(LP.x, LP.y + 82, 'LAUNCH', 18, '#2F6FD6', 700)}` +
    `<g opacity=".5">${[500, 600, 700, 800].map((x, i) => `<path d="M${x} 640 v-20" stroke="#24324A" stroke-width="3"/>${txt(x, 670, String(i + 1), 18, '#24324A', 700)}`).join('')}</g>` +
    img('ppPlane', 'plane', 760, 470, 150) + img('ppBall', 'paperBall', 690, 330, 80) + img('ppChute', 'parachute', 800, 330, 130));
  EPISODES.push({ n:141, season:12, title:'Paper Plane Contest', icon:'✈️', setting:"Evan's Build Lab",
    tip:'Never throw paper planes or anything pointy at faces.',
    grown:'Air pushes on everything moving through it. Flat wings that meet the air at a slight angle get pushed upward (lift), so a paper plane glides, while a crumpled ball of the same paper has little surface to catch the air and drops quickly. A parachute does the opposite of a wing: its wide canopy catches lots of air to slow a fall.',
    scene: planeScene,
    async run(E){
      crew(E, 'orion');
      await opener(E, 141, 'Paper Plane Contest');
      const ids = ['ppA', 'ppB'];
      E.$('front').innerHTML = tray('planeGuess', 380, 800, 300, 160, two(ids, [card2('plane', 90, 'paper plane'), card2('paperBall', 56, 'paper ball')]));
      await E.choice(ids, 'ppA', 'o_guess');
      E.$('front').innerHTML = '';
      await E.drag([
        { id:'ppBall', to:{ x:LP.x, y:LP.y }, onPlace: async () => { E.sfx.whoosh(); const n = E.node('ppBall'); await tween(700, k => n.setAttribute('transform', `translate(${(90 * k).toFixed(1)} ${(250 * k * k).toFixed(1)})`)); E.sfx.plop(); } },
        { id:'ppPlane', to:{ x:LP.x, y:LP.y }, onPlace: async () => { E.sfx.whoosh(); const n = E.node('ppPlane'); await tween(2200, k => n.setAttribute('transform', `translate(${(380 * k).toFixed(1)} ${(60 * k + 30 * Math.sin(k * 6)).toFixed(1)})`)); } }], 'o_drag');
      await E.say('e_fly');
      await tip(E);
      await E.drag([{ id:'ppChute', to:{ x:560, y:280 }, onPlace: async () => { const n = E.node('ppChute'); await tween(3800, k => n.setAttribute('transform', `translate(${(20 * Math.sin(k * 9)).toFixed(1)} ${(300 * k).toFixed(1)})`)); } }], 'o_para');
      await E.say('e_para');
      const ids2 = ['upAir', 'upGlue', 'upMag'];
      E.$('front').innerHTML = tray('airPick', 380, 800, 300, 160, three(ids2, [`${[0,1,2].map(i => `<path d="M10 ${30 + i*16} q14 -10 28 0 t28 0" stroke="#8FCBF2" stroke-width="5" fill="none"/>`).join('')}${label(38, 112, 'air')}`,
        `<rect x="26" y="20" width="24" height="54" rx="6" fill="#FFFFFF" stroke="#9AA5B4" stroke-width="3"/><rect x="30" y="12" width="16" height="10" fill="#E53935"/>${label(38, 112, 'glue')}`,
        `<path d="M16 70 v-30 a22 22 0 0 1 44 0 v30 h-14 v-30 a8 8 0 0 0 -16 0 v30z" fill="#E53935"/>${label(38, 112, 'magnets')}`]));
      await E.choice(ids2, 'upAir', 'o_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('o_yes');
      await finish(E, 'Flight');
    }
  });

  /* ================= 142 Triangle Power ================= */
  const COLS = ['#E53935', '#2F6FD6', '#FFC400', '#2FBF71', '#9B59B6', '#FF7A45', '#00A8A8'];
  const stick = (id, cx, cy, ang, col) => `<g id="${id}"><g transform="rotate(${ang} ${cx} ${cy})"><rect x="${cx - 74}" y="${cy - 11}" width="148" height="22" rx="11" fill="${col}" stroke="#00000033" stroke-width="2"/><rect x="${cx - 66}" y="${cy - 6}" width="132" height="4" rx="2" fill="#FFFFFF" opacity=".35"/></g></g>`;
  const SQ = { cx:470, cy:470, s:140 }, TR = { cx:650, base:568, s:140 };
  const sqT = { top:[SQ.cx, SQ.cy - 70, 0], bot:[SQ.cx, SQ.cy + 70, 0], lef:[SQ.cx - 70, SQ.cy, 90], rig:[SQ.cx + 70, SQ.cy, 90] };
  const trT = { base:[TR.cx, TR.base, 0], l:[TR.cx - 35, TR.base - 61, -60], r:[TR.cx + 35, TR.base - 61, 60] };
  const triScene = () => lab(
    pic('sticks', 840, 300, 60) +
    `<g id="sqDone" style="display:none"><g id="sqShape">${Object.values(sqT).map(([x, y, a], i) => stick('', x, y, a, COLS[i]).replace('id=""', '')).join('')}</g></g>` +
    stick('s1', 700, 300, 0, COLS[0]) + stick('s2', 730, 360, 0, COLS[1]) + stick('s3', 790, 470, 90, COLS[2]) + stick('s4', 700, 470, 90, COLS[3]) +
    `<g id="triSticks" style="display:none">${stick('t1', 470, 300, 0, COLS[4])}${stick('t2', 760, 330, -60, COLS[5])}${stick('t3', 790, 470, 60, COLS[6])}</g>` +
    `<g id="press" style="opacity:0"><rect x="0" y="0" width="120" height="30" rx="8" fill="#5D6B80"/><path d="M60 -40 v40" stroke="#5D6B80" stroke-width="10"/></g>`);
  EPISODES.push({ n:142, season:12, title:'Triangle Power', icon:'🔺', setting:"Evan's Build Lab",
    tip:'Only build bridges with toys. Never climb on bridges, railings or high walls.',
    grown:'A square frame with loose corners can fold into a diamond, because pushing on one corner just changes its angles. A triangle cannot change shape unless one of its sides actually breaks or bends, so it spreads the push along its sides. That is why bridges, cranes, roof trusses and the Eiffel Tower are built from triangles.',
    scene: triScene,
    async run(E){
      crew(E, 'himu');
      await opener(E, 142, 'Triangle Power');
      await E.drag([
        { id:'s1', to:{ x:sqT.top[0], y:sqT.top[1] } }, { id:'s2', to:{ x:sqT.bot[0], y:sqT.bot[1] } },
        { id:'s3', to:{ x:sqT.lef[0], y:sqT.lef[1] } }, { id:'s4', to:{ x:sqT.rig[0], y:sqT.rig[1] } }], 'h_square');
      ['s1', 's2', 's3', 's4'].forEach(id => hide(E, id)); show(E, 'sqDone');
      const sq = E.node('sqShape'), press = E.node('press');
      press.style.opacity = 1; press.setAttribute('transform', `translate(${SQ.cx - 60} ${SQ.cy - 115})`);
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[85, 100], color:'#E53935', left:'push', right:'PUSH!',
        onChange: v => { const k = v / 100; sq.setAttribute('transform', `translate(${SQ.cx} ${SQ.cy + 70}) matrix(1 0 ${(-k * .9).toFixed(2)} ${(1 - k * .45).toFixed(2)} 0 0) translate(${-SQ.cx} ${-(SQ.cy + 70)})`);
          press.setAttribute('transform', `translate(${SQ.cx - 60 - k * 55} ${SQ.cy - 115 + k * 63})`); } }, 'h_push');
      E.sfx.squeak();
      await E.say('e_squish');
      press.style.opacity = 0; hide(E, 'sqDone'); show(E, 'triSticks');
      await E.drag([{ id:'t1', to:{ x:trT.base[0], y:trT.base[1] } }, { id:'t2', to:{ x:trT.l[0], y:trT.l[1] } }, { id:'t3', to:{ x:trT.r[0], y:trT.r[1] } }], 'h_tri');
      press.style.opacity = 1;
      const topY = TR.base - 122;
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[85, 100], color:'#2FBF71', left:'push', right:'PUSH!',
        onChange: v => press.setAttribute('transform', `translate(${TR.cx - 60} ${topY - 34 + (v > 50 ? 3 : 0)})`) }, 'h_push2');
      E.sfx.bell();
      await E.say('e_strong');
      press.style.opacity = 0;
      await tip(E);
      const ids = ['shSq', 'shTri', 'shCirc'];
      E.$('front').innerHTML = tray('shapePick', 380, 800, 300, 160, three(ids, [
        `<rect x="16" y="22" width="44" height="44" fill="none" stroke="#E53935" stroke-width="7"/>${label(38, 112, 'square')}`,
        `<path d="M38 16 L64 68 H12z" fill="none" stroke="#2FBF71" stroke-width="7" stroke-linejoin="round"/>${label(38, 112, 'triangle')}`,
        `<circle cx="38" cy="44" r="24" fill="none" stroke="#2F6FD6" stroke-width="7"/>${label(38, 112, 'circle')}`]));
      await E.choice(ids, 'shTri', 'h_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('h_yes');
      await finish(E, 'Triangle Power');
    }
  });

  /* ================= 143 How the Internet Works ================= */
  const ENV = ['envRed', 'envBlue', 'envYellow', 'envGreen'];
  const envP = (id, i, cx, cy) => `<g id="${id}">${pic(ENV[i], cx, cy, 64)}<circle cx="${cx + 22}" cy="${cy + 14}" r="14" fill="#FFFFFF" stroke="#24324A" stroke-width="3"/>${txt(cx + 22, cy + 21, String(i + 1), 18, '#24324A', 700)}</g>`;
  const SLOT = [620, 682, 744, 806], SY = 540;
  const netScene = () => `<defs><linearGradient id="nsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE3FA"/><stop offset="1" stop-color="#E6F4FD"/></linearGradient></defs><rect width="900" height="1000" fill="url(#nsky)"/>` +
    `<rect y="640" width="900" height="360" fill="#9EA9B6"/>` +
    `<rect x="372" y="250" width="516" height="372" rx="20" fill="#FFFFFF" opacity=".55"/>` +
    `<rect x="636" y="430" width="128" height="54" rx="12" fill="#3D8FD1" opacity=".55"/>${txt(700, 476, 'ocean', 16, '#FFFFFF', 700)}` +
    `<path d="M492 350 H560" stroke="#24324A" stroke-width="7" stroke-linecap="round"/>` +
    `<path id="cable" d="M662 352 C664 470, 736 490, 740 430 S728 360, 716 348" stroke="#24324A" stroke-width="8" fill="none" stroke-dasharray="2 14" stroke-linecap="round"/>` +
    pic('tablet', 432, 330, 112) + txt(432, 430, 'Evan, Texas', 18, '#24324A', 700) +
    `<g id="routerG">${pic('router', 610, 345, 104)}</g>` + txt(610, 405, 'router', 16, '#24324A', 700) +
    `<g id="laptopG">${pic('laptop', 800, 325, 160)}<g id="screenMsg" style="opacity:0"><rect x="740" y="272" width="120" height="54" rx="6" fill="#FFFFFF"/>${txt(800, 306, 'Hi Himu!', 21, '#2F6FD6', 700)}</g></g>` + txt(800, 410, 'Himu, California', 17, '#24324A', 700) +
    SLOT.map((x, i) => `<rect x="${x - 30}" y="${SY - 28}" width="60" height="56" rx="8" fill="#FFFFFF" stroke="#9AA5B4" stroke-width="3" stroke-dasharray="6 5"/>${txt(x, SY + 9, String(i + 1), 22, '#9AA5B4', 700)}`).join('') +
    `<g id="pk" style="display:none">${[0,1,2,3].map(i => envP('e' + i, i, 405 + i * 34, 490 + (i % 2) * 18)).join('')}</g>` +
    `<g id="arr" style="display:none">${[2, 0, 3, 1].map((i, k) => envP('a' + i, i, 410 + k * 56, 575 + (k % 2) * 10)).join('')}</g>`;
  EPISODES.push({ n:143, season:12, title:'How the Internet Works', icon:'🌐', setting:'Texas to California',
    tip:'Only message people your grown-ups know. Never share your name, address, school or photos online.',
    grown:'The internet is millions of computers linked by cables (some on the ocean floor) and radio signals like Wi-Fi. Every message is chopped into small numbered packets that are put back in order when they arrive, usually in a fraction of a second. Talk with your child about what is never shared online.',
    scene: netScene,
    async run(E){
      crew(E, 'himu');
      await opener(E, 143, 'How the Internet Works');
      await E.say('e_send');
      await tip(E);
      show(E, 'pk'); E.sfx.pop();
      await E.say('e_split');
      await E.drag([0,1,2,3].map(i => ({ id:'e' + i, to:{ x:610 + (i - 1.5) * 8, y:350 } })), 'a_drag1');
      hide(E, 'pk'); E.sfx.whoosh();
      const cab = E.node('cable'); cab.setAttribute('stroke', '#2F6FD6'); cab.style.transition = 'stroke-dashoffset 2s linear'; cab.setAttribute('stroke-dashoffset', '0'); requestAnimationFrame(() => cab.setAttribute('stroke-dashoffset', '-160'));
      await E.say('a_travel');
      show(E, 'arr'); E.sfx.pop();
      await E.drag([0,1,2,3].map(i => ({ id:'a' + i, to:{ x:SLOT[i] - 6, y:SY + 2 } })), 'h_order', { wrongKey:null });
      E.node('screenMsg').style.transition = 'opacity .5s'; E.node('screenMsg').style.opacity = 1; E.sfx.bell();
      await E.say('h_read');
      const ids = ['iPack', 'iTruck', 'iBird'];
      E.$('front').innerHTML = tray('netPick', 380, 800, 300, 160, three(ids, [
        `${pic('envRed', 26, 40, 36)}${pic('envBlue', 52, 56, 36)}${label(38, 112, 'packets')}`,
        `<rect x="8" y="30" width="40" height="30" rx="4" fill="#E53935"/><rect x="48" y="40" width="20" height="20" rx="3" fill="#C62828"/><circle cx="20" cy="64" r="7" fill="#24324A"/><circle cx="56" cy="64" r="7" fill="#24324A"/>${label(38, 112, 'a truck')}`,
        `<path d="M10 50 q14 -20 28 0 q14 -20 28 0" stroke="#5D6B80" stroke-width="5" fill="none"/>${label(38, 112, 'a bird')}`]));
      await E.choice(ids, 'iPack', 'h_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('h_yes');
      await finish(E, 'Internet Explorer');
    }
  });

  /* ================= 144 What Is AI? ================= */
  const aiScene = () => lab(
    `<g>${pic('basketRound', 470, 545, 170)}<rect x="420" y="590" width="100" height="32" rx="10" fill="#FFFFFF"/>${txt(470, 614, '🐱 cats', 18, '#24324A', 700)}</g>` +
    `<g>${pic('basketRound', 645, 545, 170)}<rect x="595" y="590" width="100" height="32" rx="10" fill="#FFFFFF"/>${txt(645, 614, '🐶 dogs', 18, '#24324A', 700)}</g>` +
    img('k1', 'kitOrange', 430, 330, 78) + img('d1', 'pupGold', 530, 330, 80) + img('k2', 'kitGrey', 630, 330, 82) + img('d2', 'pupSpot', 730, 330, 80) +
    `<g id="test" style="display:none"><rect x="610" y="250" width="240" height="200" rx="16" fill="#24324A"/><rect x="622" y="262" width="216" height="150" rx="8" fill="#FFFFFF"/>${pic('basketSquare', 730, 337, 140)}` +
    `<rect x="640" y="418" width="180" height="26" rx="8" fill="#FFD43B"/>${txt(730, 438, 'AI says: CAT!', 18, '#24324A', 700)}</g>`);
  EPISODES.push({ n:144, season:12, title:'What Is AI?', icon:'🤖', setting:"Evan's Build Lab",
    tip:'Never tell an AI, a game or an app your secrets, your address or your password. Ask a grown-up first.',
    grown:'AI (artificial intelligence) systems learn patterns from huge numbers of examples instead of being told every rule. That makes them useful, but they can confidently get things wrong, especially with things unlike what they learned from. Good habits: AI is a tool, people check its answers, and private details stay out of chatbots.',
    scene: aiScene,
    async run(E){
      crew(E, 'orion');
      await opener(E, 144, 'What Is AI?');
      await E.say('a_learn');
      await tip(E);
      await E.drag([
        { id:'k1', to:{ x:445, y:505 } }, { id:'k2', to:{ x:495, y:505 } },
        { id:'d1', to:{ x:620, y:505 } }, { id:'d2', to:{ x:670, y:505 } }], 'o_sort');
      await E.say('a_learned');
      show(E, 'test'); E.sfx.beep();
      await E.say('a_wrong');
      await E.say('e_laugh');
      const ids = ['aiAlways', 'aiWrong'];
      E.$('front').innerHTML = tray('aiPick', 380, 800, 300, 160, two(ids, [`${txt(50, 70, '💯', 44, '#2FBF71', 700)}${txt(50, 118, 'always right', 15, '#24324A', 700)}`, `${txt(50, 70, '🤔', 44, '#2F6FD6', 700)}${txt(50, 118, 'can be wrong', 15, '#24324A', 700)}`]));
      await E.choice(ids, 'aiWrong', 'o_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('o_yes');
      join(E, 'himu', 470); join(E, 'baba', 570);
      await finish(E, 'Robot Teacher');
    }
  });
})();
