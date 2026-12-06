/* Evan & Aama, Season 13: Kitchen Lab (chemistry and food science), hands-on: drag, pour, shake and heat */
(function(){
  const EPISODES = window.EPISODES;
  const { hide, show, txt, tray, three, two } = window.S4H;
  const { crew, join, label } = window.SPY;
  const P = {"dropRed":[109,264],"bandRed":[214,104],"zipbag":[285,275],"wheel":[229,228],"sugar":[221,291],"gearGreen":[233,234],"bPlank":[284,116],"cabbage":[288,291],"foilBoat":[236,141],"bowl":[315,311],"router":[366,298],"kitGrey":[289,420],"basketball":[223,227],"basketRound":[420,290],"kitOrange":[257,420],"swab":[310,49],"salt":[165,295],"lemon":[278,213],"oil":[117,305],"egg":[237,190],"bRed":[138,154],"wagonBody":[420,135],"pepper":[193,270],"foilBall":[150,148],"crate":[409,279],"ice":[204,240],"gearRed":[404,394],"butter":[313,142],"tennis":[217,220],"tablet":[278,350],"bouncy":[199,199],"glass":[246,302],"balloon":[275,226],"gearBlue":[215,214],"bulb":[220,366],"envYellow":[245,185],"spoon":[297,235],"paperBall":[224,220],"jar":[186,303],"basketSquare":[325,261],"envBlue":[242,184],"bArch":[237,139],"gearYellow":[295,297],"popcorn":[223,224],"sticks":[166,349],"clay":[183,181],"pupSpot":[265,417],"dropBlue":[108,264],"pupGold":[264,420],"soda":[209,278],"fan":[337,318],"bPillar":[107,260],"yeast":[227,270],"eggHalf":[295,199],"milk":[189,307],"bTri":[199,162],"envRed":[282,225],"kernels":[282,263],"vinegar":[193,318],"bYellow":[132,154],"soap":[284,191],"penny":[120,104],"parachute":[258,138],"box":[232,238],"wireBlue":[329,420],"cream":[177,320],"bandBlue":[219,133],"shoebox":[420,289],"battery":[318,108],"sand":[301,254],"laptop":[420,324],"pot":[354,276],"motor":[268,336],"bandGreen":[221,129],"dishSoap":[165,307],"car":[420,176],"iceCream":[283,282],"choc":[172,169],"envGreen":[248,182],"dropYellow":[109,263],"mcup":[327,268],"waterBottle":[148,350],"milkPlate":[276,276],"plane":[347,141],"wireRed":[349,384],"switch":[143,229]};
  const H = (name, w) => Math.round(w * P[name][1] / P[name][0]);
  /* a real-looking prop centered on (cx, cy), w wide; B() sits it on a surface at y = bottom */
  const pic = (name, cx, cy, w) => { const h = H(name, w); return `<image href="props/${name}.webp" x="${cx - w/2}" y="${cy - h/2}" width="${w}" height="${h}"/>`; };
  const img = (id, name, cx, cy, w, extra) => `<g id="${id}"${extra || ''}>${pic(name, cx, cy, w)}</g>`;
  const B = (name, w, bottom) => bottom - H(name, w) / 2;
  const tween = (ms, f) => new Promise(r => { const t0 = performance.now(); const s = now => { const k = Math.min(1, (now - t0) / ms); f(k); if(k < 1) requestAnimationFrame(s); else r(); }; requestAnimationFrame(s); });
  const ease = k => 1 - Math.pow(1 - k, 3);
  const fade = (E, id, v, ms) => { const n = E.node(id); if(!n) return; n.style.transition = `opacity ${(ms || 500)}ms`; n.style.opacity = v; };
  const tf = (E, id, t) => { const n = E.node(id); if(n) n.setAttribute('transform', t); };
  const TOP = 600; /* the counter top */

  /* ---------- the kitchen ---------- */
  function kitchen(inner, opts){
    opts = opts || {};
    const tiles = Array.from({length: 6}, (_, r) => Array.from({length: 11}, (_, c) => `<rect x="${340 + c*54 + (r % 2) * 27}" y="${300 + r*50}" width="52" height="48" rx="4" fill="${(r + c) % 3 ? '#F3F8FB' : '#E3F1F7'}"/>`).join('')).join('');
    return `<defs><linearGradient id="kWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9C7"/><stop offset="1" stop-color="#FFF6E6"/></linearGradient>` +
      `<linearGradient id="kTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#D9DEE5"/></linearGradient>` +
      `<radialGradient id="kSun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF6B0"/><stop offset="1" stop-color="#FFF6B0" stop-opacity="0"/></radialGradient></defs>` +
      `<rect width="900" height="1000" fill="url(#kWall)"/>` +
      /* upper cabinets */
      `<rect x="0" y="40" width="900" height="200" fill="#5BB89A"/>` + [0,1,2,3,4].map(i => `<rect x="${12 + i*178}" y="54" width="164" height="172" rx="10" fill="#6CCAA9" stroke="#4AA585" stroke-width="4"/><rect x="${86 + i*178}" y="130" width="16" height="34" rx="8" fill="#F2C14E"/>`).join('') +
      `<rect x="0" y="236" width="900" height="14" fill="#3F9277"/>` +
      `<rect x="340" y="300" width="580" height="300" fill="#FFFFFF"/>${tiles}` +
      (opts.window ? `<g><rect x="380" y="280" width="250" height="190" rx="10" fill="#8FD3F5" stroke="#FFFFFF" stroke-width="12"/><path d="M505 280 v190 M380 375 h250" stroke="#FFFFFF" stroke-width="8"/><circle cx="590" cy="320" r="70" fill="url(#kSun)"/><circle cx="590" cy="320" r="26" fill="#FFD43B"/></g>` : '') +
      (opts.stove ? `<rect x="420" y="586" width="200" height="16" rx="6" fill="#2D3440"/><ellipse cx="520" cy="590" rx="80" ry="8" fill="#47505E"/><g id="flame" style="opacity:0">${[480, 505, 530, 555].map(x => `<path d="M${x} 588 q8 -22 0 -34 q-10 14 -8 22 q-6 -8 -2 -16 q-10 12 -4 28z" fill="#3D8BFD" opacity=".85"/>`).join('')}</g>` : '') +
      `<rect y="680" width="900" height="320" fill="#E8C9A0"/><path d="M0 680 H900" stroke="#D2B084" stroke-width="4"/>` +
      `<rect x="340" y="${TOP}" width="580" height="30" rx="6" fill="url(#kTop)"/><rect x="350" y="630" width="560" height="220" fill="#F0A35E"/>` +
      [0,1,2].map(i => `<rect x="${362 + i*183}" y="642" width="170" height="196" rx="10" fill="#F6B574" stroke="#D9864A" stroke-width="4"/><rect x="${437 + i*183}" y="660" width="20" height="10" rx="5" fill="#8A5A33"/>`).join('') +
      (inner || '');
  }
  const labCard = (n, title) => `<g id="labCard"><rect x="250" y="300" width="400" height="210" rx="22" fill="#FFFFFF" stroke="#E8590C" stroke-width="6"/>` +
    `<rect x="250" y="300" width="400" height="56" rx="22" fill="#E8590C"/><rect x="250" y="330" width="400" height="26" fill="#E8590C"/>` +
    txt(450, 340, '🧪 EXPERIMENT ' + n, 28, '#FFFFFF', 700) + txt(450, 425, title, 30, '#24324A', 700) + txt(450, 470, 'Kitchen Lab', 20, '#E8590C', 600) + `</g>`;
  const tipCard = `<g id="tipCard"><circle cx="640" cy="420" r="92" fill="#FFF8D6" stroke="#FFC400" stroke-width="8"/><text x="640" y="452" font-size="88" text-anchor="middle">🥄</text>` +
    `<rect x="530" y="522" width="220" height="44" rx="22" fill="#FFC400"/>${txt(640, 553, "Chef's tip", 22, '#24324A', 700)}</g>`;
  const labBadge = (lbl) => `<g id="labBadge"><circle cx="450" cy="420" r="150" fill="#E8590C" opacity=".16"/>` +
    `<circle cx="450" cy="420" r="96" fill="#FFD43B" stroke="#B8860B" stroke-width="8"/><circle cx="450" cy="420" r="70" fill="#FFF3B0"/><text x="450" y="448" font-size="72" text-anchor="middle">🧪</text>` +
    `<rect x="230" y="560" width="440" height="56" rx="28" fill="#24324A"/>${txt(450, 597, 'LAB BADGE: ' + lbl, 22, '#FFD43B', 700)}</g>`;
  async function opener(E, n, title){ E.$('front').innerHTML = labCard(n, title); await E.say('title'); await E.say('case'); E.$('front').innerHTML = ''; }
  async function tip(E){ E.$('front').innerHTML = tipCard; E.sfx.beep(); await E.say('a_gadget'); E.$('front').innerHTML = ''; }
  async function finish(E, lbl){ await E.say('a_truth'); E.$('front').innerHTML = labBadge(lbl); E.sfx.cheer(); await E.say('a_badge'); E.$('front').innerHTML = ''; await E.say('a_super'); await E.say('a_tip'); }
  const card = (name, w, lbl) => `${pic(name, 38, 48, w)}${label(38, 112, lbl)}`;
  const card2 = (name, w, lbl) => `${pic(name, 50, 52, w)}${txt(50, 118, lbl, 15, '#24324A', 700)}`;
  const emo = (e, lbl) => `<text x="38" y="66" font-size="44" text-anchor="middle">${e}</text>${label(38, 112, lbl)}`;
  const emo2 = (e, lbl) => `${txt(50, 74, e, 46, '#24324A', 700)}${txt(50, 118, lbl, 15, '#24324A', 700)}`;
  const pick3 = (E, id, ids, inners) => { E.$('front').innerHTML = tray(id, 380, 800, 300, 160, three(ids, inners)); };
  const pick2 = (E, id, ids, inners) => { E.$('front').innerHTML = tray(id, 380, 800, 300, 160, two(ids, inners)); };
  /* liquid inside a container: a rounded rect from y0 (surface) to y1 (bottom) */
  const liquid = (id, x, w, y0, y1, col, op) => `<g id="${id}"><rect x="${x}" y="${y0}" width="${w}" height="${Math.max(0, y1 - y0)}" rx="10" fill="${col}" opacity="${op || .75}"/><rect x="${x + 4}" y="${y0}" width="${w - 8}" height="5" rx="2" fill="#FFFFFF" opacity=".45"/></g>`;
  const setLevel = (E, id, x, w, y0, y1) => { const r = E.node(id) && E.node(id).querySelectorAll('rect'); if(!r) return; r[0].setAttribute('y', y0); r[0].setAttribute('height', Math.max(0, y1 - y0)); r[1].setAttribute('y', y0); };
  const bubbles = (id, cx, cy, w, h, col, n) => `<g id="${id}" style="opacity:0">${Array.from({length: n || 14}, (_, i) => `<circle cx="${(cx - w/2 + ((i * 47) % w)).toFixed(0)}" cy="${(cy - h/2 + ((i * 31) % h)).toFixed(0)}" r="${4 + (i % 4) * 2}" fill="${col || '#FFFFFF'}" stroke="#9AC8E8" stroke-width="1.5" opacity=".9"/>`).join('')}</g>`;
  async function rise(E, id, ms, dy){ const n = E.node(id); if(!n) return; n.style.opacity = 1; await tween(ms || 1200, k => n.setAttribute('transform', `translate(0 ${(-(dy || 40) * k).toFixed(1)})`)); }

  /* ================= 145 Fizzing Volcano ================= */
  const CUP = { x:500, w:190 }; CUP.h = H('mcup', CUP.w); CUP.top = TOP - CUP.h;
  const foam = () => `<g id="foam" style="opacity:0"><g id="foamS">` +
    `<rect x="${CUP.x - 76}" y="${CUP.top + 20}" width="132" height="${CUP.h - 34}" rx="12" fill="#FFFBF2" opacity=".85"/>` +
    `<path d="M${CUP.x - 80} ${CUP.top + 18} q-14 40 -4 ${CUP.h - 40} M${CUP.x + 54} ${CUP.top + 18} q12 30 4 70" stroke="#FFFBF2" stroke-width="20" stroke-linecap="round" fill="none"/>` +
    Array.from({length: 18}, (_, i) => { const x = CUP.x - 80 + (i * 37) % 140, y = CUP.top + 14 - (i % 3) * 18 - (i % 5 === 0 ? 14 : 0); return `<circle cx="${x}" cy="${y}" r="${18 + (i % 4) * 5}" fill="#FFFBF2" stroke="#E9DCC6" stroke-width="2"/>`; }).join('') +
    Array.from({length: 12}, (_, i) => `<circle cx="${CUP.x - 70 + (i * 29) % 120}" cy="${CUP.top + 30 + (i * 23) % (CUP.h - 50)}" r="${3 + i % 3 * 2}" fill="none" stroke="#C9B48E" stroke-width="2"/>`).join('') + `</g></g>`;
  EPISODES.push({ n:145, season:13, title:'The Fizzing Volcano', icon:'🌋', setting:'Kitchen Lab',
    tip:'Vinegar stings eyes. Keep your face back, and wash your hands after.',
    grown:'Baking soda is a base and vinegar is an acid. When they meet they react and make carbon dioxide gas, the same gas that makes soda fizzy. The bubbles of gas get trapped in the liquid and foam up and over. It is a real chemical reaction: two things become new things. Do it on a tray, and keep eyes away from splashes.',
    scene: () => kitchen(
      pic('mcup', CUP.x, TOP - CUP.h/2, CUP.w) + liquid('vin', CUP.x - 74, 128, TOP - 12, TOP - 12, '#EDE3C8', .6) + `<g id="sodaIn" style="opacity:0"><ellipse cx="${CUP.x - 10}" cy="${TOP - 24}" rx="60" ry="12" fill="#FFFFFF" opacity=".9"/></g>` + foam() +
      img('fSpoon', 'spoon', 760, 330, 150) + `<g id="spoonSoda" style="opacity:0"></g>` +
      img('fVin', 'vinegar', 790, B('vinegar', 96, TOP), 96) + pic('soda', 680, B('soda', 100, TOP), 100)),
    async run(E){
      crew(E, 'veena');
      await opener(E, 145, 'The Fizzing Volcano');
      await E.say('e_look');
      await E.drag([{ id:'fSpoon', to:{ x:CUP.x + 10, y:CUP.top - 10 }, onPlace: async () => { E.sfx.drip(); fade(E, 'sodaIn', 1, 400); await tween(300, k => tf(E, 'fSpoon', `translate(0 ${(-20 * k).toFixed(1)})`)); hide(E, 'fSpoon'); } }], 'v_soda');
      await E.drag([{ id:'fVin', to:{ x:CUP.x + 60, y:CUP.top - 70 } }], 'v_vinegar');
      const vb = E.node('fVin'); vb.style.transformBox = 'fill-box'; vb.style.transformOrigin = 'center';
      let popped = 0;
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[85, 100], color:'#E8590C', left:'pour', right:'lots!',
        onChange: v => { vb.style.transform = `rotate(${(-v * 1.1).toFixed(0)}deg)`; setLevel(E, 'vin', CUP.x - 74, 128, TOP - 12 - v * .9, TOP - 12);
          const f = E.node('foam'); f.style.opacity = v > 15 ? 1 : 0; tf(E, 'foamS', `translate(${CUP.x} ${TOP}) scale(1 ${(.15 + v / 100 * .85).toFixed(2)}) translate(${-CUP.x} ${-TOP})`);
          if(v > popped + 15){ popped = v; E.sfx.pop(); } } }, 'v_pour');
      vb.style.transform = ''; hide(E, 'fVin');
      E.sfx.spray();
      await E.say('e_fizz');
      await tip(E);
      pick3(E, 'fizzPick', ['gGas', 'gGlue', 'gMagic'], [emo('🫧', 'gas bubbles'), emo('🧴', 'glue'), emo('✨', 'magic')]);
      await E.choice(['gGas', 'gGlue', 'gMagic'], 'gGas', 'v_which');
      E.$('front').innerHTML = ''; E.sfx.cheer();
      await E.say('v_yes');
      await finish(E, 'Fizz Chemist');
    }
  });

  /* ================= 146 The Melting Race ================= */
  const MS = [450, 550, 650];
  const meltScene = () => kitchen(
    `<rect x="390" y="${TOP - 22}" width="320" height="22" rx="10" fill="#B7C3D0"/><rect x="398" y="${TOP - 26}" width="304" height="8" rx="4" fill="#DCE4EC"/>` +
    MS.map((x, i) => `<ellipse id="pud${i}" cx="${x}" cy="${TOP - 26}" rx="0" ry="0" fill="${['#BFE7FF', '#5A3218', '#F6E27A'][i]}" opacity=".9"/>`).join('') +
    `<g id="sunRays" style="opacity:0">${[0,1,2,3,4,5].map(i => `<path d="M${560 - i*30} 360 L${470 + i*40} 560" stroke="#FFE14D" stroke-width="10" opacity=".35"/>`).join('')}</g>` +
    img('mIce', 'ice', 770, 340, 80) + img('mChoc', 'choc', 830, 450, 80) + img('mBut', 'butter', 760, 540, 110), { window:true });
  EPISODES.push({ n:146, season:13, title:'The Melting Race', icon:'🧊', setting:'Kitchen Lab',
    tip:'Melted things can be very hot on a stove. Only grown-ups melt things on the stove.',
    grown:'Heat makes the tiny particles in a solid jiggle faster until they slide past each other, and the solid melts into a liquid. Ice melts at 0°C (32°F); chocolate and butter melt a little above room temperature, around body heat. Take the heat away and the liquid freezes back into a solid.',
    scene: meltScene,
    async run(E){
      crew(E, 'myra');
      await opener(E, 146, 'The Melting Race');
      const spot = i => ({ x:MS[i], y:TOP - 26 - [42, 34, 30][i] });
      await E.drag([{ id:'mIce', to:spot(0) }, { id:'mChoc', to:spot(1) }, { id:'mBut', to:spot(2) }], 'm_drag');
      await E.say('e_sunny');
      const ids = ['mIce', 'mChoc', 'mBut'], hs = [42*2, 40*2, 30*2], rx = [46, 40, 52];
      const melt = v => { const k = v / 100; fade(E, 'sunRays', k > .05 ? 1 : 0, 200);
        ids.forEach((id, i) => { const n = E.node(id); const s = Math.max(.05, 1 - k * 1.05); n.style.transformBox = 'fill-box'; n.style.transformOrigin = '50% 100%'; n.style.transform = `scale(${(1 + k * .3).toFixed(2)}, ${s.toFixed(2)})`; n.style.opacity = s < .12 ? 0 : 1;
          const p = E.node('pud' + i); p.setAttribute('rx', (rx[i] * Math.min(1, k * 1.3)).toFixed(0)); p.setAttribute('ry', (10 * Math.min(1, k * 1.3)).toFixed(0)); }); };
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[90, 100], color:'#FF7A45', left:'cool', right:'hot sun', onChange: melt }, 'm_heat');
      E.sfx.drip();
      await E.say('e_melted');
      await tip(E);
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:100, goal:[0, 10], color:'#3D8BFD', left:'fridge', right:'hot sun', onChange: v => { if(v < 100) melt(v); } }, 'm_cool');
      E.sfx.bell();
      await E.say('e_back');
      pick2(E, 'meltPick', ['mkYes', 'mkNo'], [emo2('🔁', 'yes, cool it'), emo2('🚫', 'no, never')]);
      await E.choice(['mkYes', 'mkNo'], 'mkYes', 'm_which');
      E.$('front').innerHTML = ''; E.sfx.cheer();
      await E.say('m_yes');
      await finish(E, 'Melt Master');
    }
  });

  /* ================= 147 Rainbow Milk ================= */
  const PL = { x:520, y:450, w:280 };
  const DOTS = [[-48, -30, '#E53935'], [44, -26, '#2F6FD6'], [-4, 46, '#FFC400']];
  const milkScene = () => kitchen(
    `<ellipse cx="${PL.x}" cy="${TOP - 8}" rx="150" ry="12" fill="#00000022"/>` + pic('milkPlate', PL.x, PL.y, PL.w) +
    `<g id="swirl" style="opacity:0">${DOTS.map(([dx, dy, c], i) => [0,1,2,3,4,5].map(j => { const a = j / 6 * Math.PI * 2 + i; return `<path d="M${PL.x + dx} ${PL.y + dy} q${(Math.cos(a) * 40).toFixed(0)} ${(Math.sin(a) * 40).toFixed(0)} ${(Math.cos(a + .6) * 90).toFixed(0)} ${(Math.sin(a + .6) * 70).toFixed(0)}" stroke="${c}" stroke-width="14" stroke-linecap="round" fill="none" opacity=".8"/>`; }).join('')).join('')}</g>` +
    DOTS.map(([dx, dy, c], i) => `<circle id="dot${i}" cx="${PL.x + dx}" cy="${PL.y + dy}" r="0" fill="${c}" opacity=".9"/>`).join('') +
    `<g id="swabG">${img('mSwab', 'swab', 760, 300, 160)}<circle cx="684" cy="300" r="13" fill="#2FBF71" opacity=".85"/></g>` +
    img('dR', 'dropRed', 700, 430, 44) + img('dB', 'dropBlue', 765, 430, 44) + img('dY', 'dropYellow', 830, 430, 44) + pic('dishSoap', 830, B('dishSoap', 70, TOP), 70) + pic('milk', 720, B('milk', 66, TOP), 66));
  EPISODES.push({ n:147, season:13, title:'Rainbow Milk', icon:'🌈', setting:'Kitchen Lab',
    tip:'Food coloring stains clothes and skin. Wear an old shirt and work on a tray.',
    grown:'Milk has tiny drops of fat floating in it. Dish soap grabs onto fat and breaks up the surface of the milk, so the milk races away from the soap and drags the food coloring with it into swirls. This is the same trick soap uses to lift greasy dirt off dishes and hands.',
    scene: milkScene,
    async run(E){
      crew(E, 'baba');
      await opener(E, 147, 'Rainbow Milk');
      const drop = i => async () => { E.sfx.drip(); const d = E.node('dot' + i); await tween(400, k => d.setAttribute('r', (22 * ease(k)).toFixed(1))); };
      await E.drag([{ id:'dR', to:{ x:PL.x + DOTS[0][0], y:PL.y + DOTS[0][1] - 70 }, onPlace: async () => { await drop(0)(); hide(E, 'dR'); } },
        { id:'dB', to:{ x:PL.x + DOTS[1][0], y:PL.y + DOTS[1][1] - 70 }, onPlace: async () => { await drop(1)(); hide(E, 'dB'); } },
        { id:'dY', to:{ x:PL.x + DOTS[2][0], y:PL.y + DOTS[2][1] - 70 }, onPlace: async () => { await drop(2)(); hide(E, 'dY'); } }], 'b_drops');
      await E.say('e_still');
      await tip(E);
      await E.drag([{ id:'swabG', to:{ x:PL.x + 76, y:PL.y } }], 'b_swab');
      E.sfx.whoosh();
      const sw = E.node('swirl'); sw.style.opacity = 1;
      await tween(2600, k => { sw.setAttribute('transform', `translate(${PL.x} ${PL.y}) rotate(${(k * 70).toFixed(1)}) scale(${(.3 + .7 * ease(k)).toFixed(2)}) translate(${-PL.x} ${-PL.y})`);
        [0,1,2].forEach(i => { const d = E.node('dot' + i); d.setAttribute('r', (22 + 30 * ease(k)).toFixed(1)); d.setAttribute('opacity', (.9 - .5 * k).toFixed(2)); }); });
      await E.say('e_rainbow');
      pick3(E, 'milkPick', ['kSoap', 'kSpoon', 'kWind'], [card('dishSoap', 34, 'soap'), card('spoon', 60, 'a spoon'), emo('💨', 'wind')]);
      await E.choice(['kSoap', 'kSpoon', 'kWind'], 'kSoap', 'b_which');
      E.$('front').innerHTML = ''; E.sfx.cheer();
      await E.say('b_yes');
      await finish(E, 'Color Swirler');
    }
  });

  /* ================= 148 The Balloon Blower ================= */
  const BT = { x:500, w:96 }; BT.h = H('waterBottle', BT.w); BT.top = TOP - BT.h;
  const balloonScene = () => kitchen(
    pic('waterBottle', BT.x, TOP - BT.h/2, BT.w) + liquid('bWater', BT.x - 38, 76, TOP - 110, TOP - 12, '#9FD3F2', .5) + `<g id="tan" style="opacity:0">${liquid('bTan', BT.x - 38, 76, TOP - 110, TOP - 12, '#D9B77E', .7)}</g>` + bubbles('bBub', BT.x, TOP - 70, 60, 80, '#FFF8E6', 12) +
    `<g id="blow" style="display:none"><g id="blowS"><path d="M${BT.x - 14} ${BT.top + 6} h28 l-4 -26 h-20z" fill="#D62B2B"/><ellipse cx="${BT.x}" cy="${BT.top - 70}" rx="44" ry="54" fill="#E53935"/><ellipse cx="${BT.x - 14}" cy="${BT.top - 92}" rx="10" ry="16" fill="#FFFFFF" opacity=".45"/></g></g>` +
    img('bYeast', 'yeast', 760, 320, 80) + img('bSugar', 'sugar', 820, 440, 80) + img('bBall', 'balloon', 740, 520, 120));
  EPISODES.push({ n:148, season:13, title:'The Balloon Blower', icon:'🎈', setting:'Kitchen Lab',
    tip:'Balloons can be a choking danger. Never put a balloon or balloon pieces in your mouth.',
    grown:'Yeast is a living fungus, too small to see one by one. Given warm water and sugar, it eats the sugar and breathes out carbon dioxide gas, which fills the balloon. Bakers use the same gas to make bread dough rise and turn soft and airy. Latex balloons are a leading choking hazard for young children; supervise closely.',
    scene: balloonScene,
    async run(E){
      crew(E, 'guru');
      await opener(E, 148, 'The Balloon Blower');
      const pourIn = id => async () => { E.sfx.glug(); hide(E, id); fade(E, 'tan', 1, 700); };
      await E.drag([{ id:'bYeast', to:{ x:BT.x + 20, y:BT.top - 40 }, onPlace: pourIn('bYeast') }, { id:'bSugar', to:{ x:BT.x + 20, y:BT.top - 40 }, onPlace: pourIn('bSugar') }], 'g_add');
      await E.say('e_food');
      await E.drag([{ id:'bBall', to:{ x:BT.x, y:BT.top - 30 } }], 'g_balloon');
      hide(E, 'bBall'); show(E, 'blow');
      const blowS = E.node('blowS'); const grow = k => blowS.setAttribute('transform', `translate(${BT.x} ${BT.top + 6}) scale(${(.35 + .85 * k).toFixed(2)}) translate(${-BT.x} ${-(BT.top + 6)})`);
      grow(0);
      await tip(E);
      let bub = false;
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[90, 100], color:'#9B59B6', left:'now', right:'1 hour', onChange: v => { grow(v / 100); if(v > 10 && !bub){ bub = true; rise(E, 'bBub', 1500, 50); } } }, 'g_wait');
      E.sfx.pump();
      await E.say('e_big');
      pick3(E, 'yeastPick', ['yYeast', 'yWind', 'yEvan'], [card('yeast', 40, 'tiny yeast'), emo('💨', 'the wind'), emo('😮', 'Evan blew')]);
      await E.choice(['yYeast', 'yWind', 'yEvan'], 'yYeast', 'g_which');
      E.$('front').innerHTML = ''; E.sfx.cheer();
      await E.say('g_yes');
      await finish(E, 'Yeast Tamer');
    }
  });

  /* ================= 149 Popcorn Party ================= */
  const PT = { x:520, w:240 }; PT.h = H('pot', PT.w); PT.top = TOP - 14 - PT.h;
  const POPS = [[-40, -150], [20, -190], [70, -140], [-80, -110], [40, -230], [-10, -120], [90, -200], [-60, -210]];
  const popScene = () => kitchen(
    pic('pot', PT.x + 34, TOP - 14 - PT.h/2, PT.w) + `<g id="kIn" style="opacity:0">${[0,1,2,3,4,5,6,7,8].map(i => `<ellipse cx="${PT.x - 40 + i * 10}" cy="${PT.top + 46 + (i % 3) * 4}" rx="7" ry="5" fill="#F2B233" stroke="#C98A16"/>`).join('')}</g>` +
    POPS.map(([dx, dy], i) => `<g id="pc${i}" style="opacity:0">${pic('popcorn', PT.x + dx, PT.top + 40, 58)}</g>`).join('') +
    `<g id="steam" style="opacity:0">${[0,1,2].map(i => `<path d="M${PT.x - 30 + i * 30} ${PT.top + 10} q-14 -30 0 -60 t0 -60" stroke="#FFFFFF" stroke-width="8" fill="none" opacity=".8" stroke-linecap="round"/>`).join('')}</g>` +
    img('kBowl', 'kernels', 780, 330, 130), { stove:true });
  EPISODES.push({ n:149, season:13, title:'Popcorn Party', icon:'🍿', setting:'Kitchen Lab',
    tip:'The stove is for grown-ups only. Hot pots and popping corn can burn.',
    grown:'Each popcorn kernel has a little water inside a hard shell. When it heats past about 180°C (356°F), the water turns to steam, the pressure builds, and the shell bursts. The soft starch puffs out and sets into the white fluffy foam we eat. Popcorn and stovetops are grown-up jobs, and whole kernels are a choking risk for toddlers.',
    scene: popScene,
    async run(E){
      crew(E, 'veena');
      await opener(E, 149, 'Popcorn Party');
      await E.drag([{ id:'kBowl', to:{ x:PT.x, y:PT.top - 30 }, onPlace: async () => { E.sfx.drip(); fade(E, 'kIn', 1, 400); hide(E, 'kBowl'); } }], 'v_drag');
      await E.say('v_grownup');
      await tip(E);
      let n = 0;
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[90, 100], color:'#FF4D3D', left:'cold', right:'hot', onChange: v => {
        fade(E, 'flame', v > 10 ? Math.min(1, v / 50) : 0, 200); fade(E, 'steam', v > 40 ? 1 : 0, 300);
        const want = Math.max(0, Math.floor((v - 45) / 6)); while(n < Math.min(want, POPS.length)){ const i = n++, [dx, dy] = POPS[i]; E.sfx.pop(); const g = E.node('pc' + i); g.style.opacity = 1;
          const land = -8 - (i % 3) * 16; tween(700, k => g.setAttribute('transform', `translate(${(dx * .5 * k).toFixed(1)} ${(dy * Math.sin(k * Math.PI) + land * k).toFixed(1)})`)); } } }, 'v_heat');
      for(let i = n; i < POPS.length; i++){ E.sfx.pop(); const g = E.node('pc' + i), [dx, dy] = POPS[i]; g.style.opacity = 1; g.setAttribute('transform', `translate(${(dx * .5).toFixed(1)} ${-8 - (i % 3) * 16})`); }
      fade(E, 'flame', 0, 400); fade(E, 'kIn', 0, 400);
      await E.say('e_pop');
      pick3(E, 'popPick', ['pSteam', 'pBug', 'pSalt'], [emo('♨️', 'steam inside'), emo('🐛', 'a tiny bug'), card('salt', 26, 'salt')]);
      await E.choice(['pSteam', 'pBug', 'pSalt'], 'pSteam', 'v_which');
      E.$('front').innerHTML = ''; E.sfx.cheer();
      await E.say('v_yes');
      await finish(E, 'Popcorn Popper');
    }
  });

  /* ================= 150 Oil and Water ================= */
  const JR = { x:500, w:160 }; JR.h = H('jar', JR.w); JR.top = TOP - JR.h;
  const JIN = { x:JR.x - 66, w:132, bot:TOP - 14 };
  const oilScene = () => kitchen(
    `<g id="jarG">${pic('jar', JR.x, TOP - JR.h/2, JR.w)}</g>` +
    liquid('jWater', JIN.x, JIN.w, JIN.bot, JIN.bot, '#4FA9E6', .7) + liquid('jOil', JIN.x, JIN.w, JIN.bot, JIN.bot, '#F2C230', .85) +
    `<g id="jMix" style="opacity:0">${Array.from({length: 16}, (_, i) => `<circle cx="${JIN.x + 14 + (i * 37) % 104}" cy="${JIN.bot - 20 - (i * 23) % 140}" r="${7 + i % 4 * 3}" fill="#F2C230" opacity=".9"/>`).join('')}</g>` +
    `<g id="oGlass">${pic('glass', 760, 340, 96)}${liquid('oGlassW', 760 - 34, 68, 340 - 14, 340 + 44, '#4FA9E6', .6)}</g>` +
    img('oOil', 'oil', 800, B('oil', 56, TOP), 56));
  EPISODES.push({ n:150, season:13, title:'Oil and Water', icon:'🫙', setting:'Kitchen Lab',
    tip:'Never shake a jar with a loose lid, and clean oil spills right away so no one slips.',
    grown:'Water particles hold on tight to each other and push oil away, so the two do not mix. Oil is lighter (less dense) than water, so after shaking it always floats back to the top. Salad dressing does the same thing, which is why you shake it before pouring.',
    scene: oilScene,
    async run(E){
      crew(E, 'myra');
      await opener(E, 150, 'Oil and Water');
      const fill = (id, from, to) => async () => { E.sfx.glug(); await tween(900, k => setLevel(E, id, JIN.x, JIN.w, from - (from - to) * k, from)); };
      await E.drag([{ id:'oGlass', to:{ x:JR.x + 70, y:JR.top - 60 }, onPlace: async () => { hide(E, 'oGlass'); await fill('jWater', JIN.bot, JIN.bot - 90)(); } }], 'm_water');
      await E.drag([{ id:'oOil', to:{ x:JR.x + 60, y:JR.top - 70 }, onPlace: async () => { hide(E, 'oOil'); await fill('jOil', JIN.bot - 90, JIN.bot - 150)(); } }], 'm_oil');
      await E.say('e_layers');
      await tip(E);
      const jar = E.node('jarG');
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[90, 100], color:'#2FBF71', left:'still', right:'shake!', onChange: v => {
        const a = Math.sin(v / 4) * v / 12; ['jarG', 'jWater', 'jOil', 'jMix'].forEach(id => tf(E, id, `rotate(${a.toFixed(1)} ${JR.x} ${TOP})`));
        E.node('jMix').style.opacity = Math.min(1, v / 50); E.node('jOil').style.opacity = 1 - Math.min(.8, v / 60); } }, 'm_shake');
      ['jarG', 'jWater', 'jOil', 'jMix'].forEach(id => tf(E, id, ''));
      E.sfx.squeak();
      await E.say('e_mixed');
      const mix = E.node('jMix');
      await tween(2200, k => { mix.style.opacity = 1 - k; mix.setAttribute('transform', `translate(0 ${(-60 * k).toFixed(1)})`); E.node('jOil').style.opacity = .2 + .8 * k; });
      await E.say('e_apart');
      pick2(E, 'oilPick', ['oTop', 'oBot'], [emo2('⬆️', 'oil on top'), emo2('⬇️', 'oil on bottom')]);
      await E.choice(['oTop', 'oBot'], 'oTop', 'm_which');
      E.$('front').innerHTML = ''; E.sfx.cheer();
      await E.say('m_yes');
      await finish(E, 'Layer Master');
    }
  });

  /* ================= 151 Cabbage Color Magic ================= */
  const GL = [440, 560, 680], GW = 104; const GH = H('glass', GW);
  const cabScene = () => kitchen(
    GL.map(x => pic('glass', x, TOP - GH/2, GW)).join('') +
    GL.map((x, i) => liquid('cj' + i, x - 40, 80, TOP - GH + 34, TOP - 10, '#7B3FA0', .78)).join('') +
    `<g id="cabbageG">${pic('cabbage', 830, B('cabbage', 90, TOP), 90)}</g>` +
    img('cLemon', 'lemon', 760, 330, 96) + img('cSoda', 'soda', 830, 410, 66));
  EPISODES.push({ n:151, season:13, title:'Cabbage Color Magic', icon:'🟣', setting:'Kitchen Lab',
    tip:'Never taste or mix cleaning products. Kitchen science uses only food, with a grown-up.',
    grown:'Red cabbage juice contains a natural dye called anthocyanin that changes color with acids and bases. Acids such as lemon juice and vinegar turn it pink or red; bases such as baking soda turn it blue or green. Scientists call a dye like this an indicator. Soaking chopped cabbage in hot water (a grown-up job) makes the juice.',
    scene: cabScene,
    async run(E){
      crew(E, 'baba');
      await opener(E, 151, 'Cabbage Color Magic');
      await E.say('e_purple');
      const turn = (i, col) => async () => { E.sfx.drip(); const r = E.node('cj' + i).querySelector('rect'); r.style.transition = 'fill 1.2s'; r.setAttribute('fill', col); await new Promise(z => setTimeout(z, 1200)); };
      await E.drag([{ id:'cLemon', to:{ x:GL[0], y:TOP - GH - 30 }, onPlace: async () => { hide(E, 'cLemon'); await turn(0, '#F0569A')(); } }], 'b_lemon');
      await E.say('e_pink');
      await tip(E);
      await E.drag([{ id:'cSoda', to:{ x:GL[2], y:TOP - GH - 40 }, onPlace: async () => { hide(E, 'cSoda'); await turn(2, '#2BA38A')(); } }], 'b_soda');
      await E.say('e_green');
      pick3(E, 'cabPick', ['cPink', 'cGreen', 'cPurple'], [emo('🩷', 'pink'), emo('💚', 'green'), emo('💜', 'purple')]);
      await E.choice(['cPink', 'cGreen', 'cPurple'], 'cPink', 'b_which');
      E.$('front').innerHTML = ''; E.sfx.cheer();
      await E.say('b_yes');
      await finish(E, 'Color Detective');
    }
  });

  /* ================= 152 Spin the Egg ================= */
  const EG = [450, 600];
  const eggScene = () => kitchen(
    EG.map((x, i) => `<ellipse cx="${x}" cy="${TOP - 6}" rx="66" ry="12" fill="#FFFFFF" stroke="#D5DCE4" stroke-width="3"/>`).join('') +
    `<g id="crack" style="display:none">${pic('eggHalf', EG[0], TOP - 40, 120)}</g>` +
    `<g id="egA">${pic('egg', 760, 340, 84)}<text x="760" y="350" font-size="22" text-anchor="middle" font-weight="700" fill="#5A3A1E">A</text></g>` +
    `<g id="egB">${pic('egg', 830, 460, 84)}<text x="830" y="470" font-size="22" text-anchor="middle" font-weight="700" fill="#5A3A1E">B</text></g>`);
  EPISODES.push({ n:152, season:13, title:'Spin the Egg', icon:'🥚', setting:'Kitchen Lab',
    tip:'Raw eggs can carry germs. Wash your hands with soap after touching them.',
    grown:'A hard-boiled egg is solid all the way through, so it spins as one piece, smooth and fast. A raw egg is liquid inside; when you spin the shell, the runny inside lags behind and sloshes, making the egg wobble and slow down. That lag is called inertia. Wash hands after handling raw eggs.',
    scene: eggScene,
    async run(E){
      crew(E, 'guru');
      await opener(E, 152, 'Spin the Egg');
      await E.drag([{ id:'egA', to:{ x:EG[0], y:TOP - 34 } }, { id:'egB', to:{ x:EG[1], y:TOP - 34 } }], 'g_drag');
      await tip(E);
      let aA = 0, aB = 0, last = 0;
      const spin = v => { const d = v - last; last = v; aA += d * 9; aB += d * 3 + Math.sin(v / 3) * 6;
        tf(E, 'egA', `rotate(${aA.toFixed(0)} 760 340)`);
        tf(E, 'egB', `translate(${(Math.sin(v / 2) * 6).toFixed(1)} 0) rotate(${aB.toFixed(0)} 830 460)`); };
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[90, 100], color:'#FFB020', left:'still', right:'spin!', onChange: spin }, 'g_spin');
      E.sfx.whoosh();
      await tween(1800, k => { const s = 1 - k; aA += 14 * s; aB += 3 * s * Math.sin(k * 20);
        tf(E, 'egA', `rotate(${aA.toFixed(0)} 760 340)`); tf(E, 'egB', `translate(${(Math.sin(k * 30) * 8 * s).toFixed(1)} 0) rotate(${aB.toFixed(0)} 830 460)`); });
      await E.say('e_wobble');
      pick2(E, 'eggPick', ['eA', 'eB'], [`${pic('egg', 50, 52, 54)}${txt(50, 60, 'A', 18, '#5A3A1E', 700)}${txt(50, 118, 'smooth spin', 14, '#24324A', 700)}`, `${pic('egg', 50, 52, 54)}${txt(50, 60, 'B', 18, '#5A3A1E', 700)}${txt(50, 118, 'wobbly', 14, '#24324A', 700)}`]);
      await E.choice(['eA', 'eB'], 'eA', 'g_which');
      E.$('front').innerHTML = '';
      hide(E, 'egA'); show(E, 'crack'); E.sfx.snap();
      await E.say('g_yes');
      await finish(E, 'Egg Spinner');
    }
  });

  /* ================= 153 Shake Up Butter ================= */
  const butScene = () => kitchen(
    `<g id="bJar">${pic('jar', JR.x, TOP - JR.h/2, JR.w)}</g>` +
    liquid('bCream', JIN.x, JIN.w, JIN.bot, JIN.bot, '#FFF6D8', .92) + `<g id="bLump" style="opacity:0">${pic('butter', JR.x, JIN.bot - 40, 110)}</g>` +
    `<g id="bWhip" style="opacity:0">${[0,1,2,3,4,5].map(i => `<circle cx="${JIN.x + 20 + i * 18}" cy="${JIN.bot - 160 - (i % 2) * 12}" r="22" fill="#FFFFFF" stroke="#EADFC4" stroke-width="2"/>`).join('')}</g>` + img('bCart', 'cream', 780, 360, 90));
  EPISODES.push({ n:153, season:13, title:'Shake Up Butter', icon:'🧈', setting:'Kitchen Lab',
    tip:'Make sure the lid is on tight before you shake, and hold the jar with two hands.',
    grown:'Cream is milk with lots of tiny fat droplets, each wrapped in a thin skin. Shaking knocks the droplets together until the skins break and the fat sticks into clumps: first whipped cream, then a lump of butter. The thin liquid left behind is buttermilk.',
    scene: butScene,
    async run(E){
      crew(E, 'veena');
      await opener(E, 153, 'Shake Up Butter');
      await E.drag([{ id:'bCart', to:{ x:JR.x + 60, y:JR.top - 80 }, onPlace: async () => { hide(E, 'bCart'); E.sfx.glug(); await tween(1000, k => setLevel(E, 'bCream', JIN.x, JIN.w, JIN.bot - 170 * k, JIN.bot)); } }], 'v_pour');
      await tip(E);
      const shake = v => { const a = Math.sin(v / 3) * Math.min(14, v / 5); ['bJar', 'bCream', 'bWhip', 'bLump'].forEach(id => tf(E, id, `rotate(${a.toFixed(1)} ${JR.x} ${TOP})`)); };
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[90, 100], color:'#FFB020', left:'still', right:'shake!', onChange: v => { shake(v); fade(E, 'bWhip', v / 100, 60); } }, 'v_shake');
      E.sfx.squeak();
      await E.say('e_whip');
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[90, 100], color:'#FFB020', left:'still', right:'shake more!', onChange: v => { shake(v);
        fade(E, 'bWhip', 1 - v / 100, 60); fade(E, 'bLump', v / 100, 60); const r = E.node('bCream').querySelector('rect'); r.setAttribute('fill', v > 60 ? '#F4F0DC' : '#FFFDF2'); setLevel(E, 'bCream', JIN.x, JIN.w, JIN.bot - 170 + v * 1.1, JIN.bot); } }, 'v_more');
      ['bJar', 'bCream', 'bWhip', 'bLump'].forEach(id => tf(E, id, ''));
      E.sfx.bell();
      await E.say('e_butter');
      pick3(E, 'butPick', ['bShake', 'bCold', 'bSalt'], [emo('🤝', 'shaking'), emo('❄️', 'freezing'), card('salt', 26, 'salt')]);
      await E.choice(['bShake', 'bCold', 'bSalt'], 'bShake', 'v_which');
      E.$('front').innerHTML = ''; E.sfx.cheer();
      await E.say('v_yes');
      await finish(E, 'Butter Maker');
    }
  });

  /* ================= 154 Ice Cream in a Bag ================= */
  const BG = { x:520, y:470, w:250 };
  const icScene = () => kitchen(
    pic('zipbag', BG.x, BG.y, BG.w) +     `<g id="bagIn">${[0,1,2,3,4,5].map(i => `<g id="ic${i}" style="opacity:0">${pic('ice', BG.x - 80 + (i % 3) * 70, BG.y + 30 + Math.floor(i / 3) * 50, 56)}</g>`).join('')}` +
    `<g id="saltIn" style="opacity:0">${Array.from({length: 30}, (_, i) => `<rect x="${BG.x - 90 + (i * 29) % 180}" y="${BG.y + 10 + (i * 17) % 80}" width="5" height="5" fill="#FFFFFF" stroke="#C8D3DE"/>`).join('')}</g>` +
    `<g id="smallBag" style="opacity:0"><rect x="${BG.x - 50}" y="${BG.y - 50}" width="100" height="78" rx="10" fill="#FFF6D8" stroke="#C9D3DE" stroke-width="3" opacity=".95"/></g></g>` +
`<g id="frost" style="opacity:0">${Array.from({length: 18}, (_, i) => `<text x="${BG.x - 110 + (i * 53) % 220}" y="${BG.y - 80 + (i * 37) % 170}" font-size="18" fill="#FFFFFF">✳</text>`).join('')}</g>` +
    `<g id="treat" style="opacity:0">${pic('iceCream', BG.x, BG.y, 200)}</g>` +
    img('iIce', 'ice', 770, 320, 76) + img('iSalt', 'salt', 830, 400, 46) + img('iCream', 'cream', 770, 500, 66));
  EPISODES.push({ n:154, season:13, title:'Ice Cream in a Bag', icon:'🍦', setting:'Kitchen Lab',
    tip:'Very cold salty ice can hurt skin. Wrap the bag in a towel or wear mittens while you shake.',
    grown:'Salt makes ice melt even when it is very cold, and melting pulls heat out of everything nearby. The salty ice water gets far colder than plain ice, cold enough to freeze the cream, sugar and vanilla in the small bag while you shake it. The outer bag gets painfully cold, so use a towel or gloves.',
    scene: icScene,
    async run(E){
      crew(E, 'myra');
      await opener(E, 154, 'Ice Cream in a Bag');
      await E.drag([
        { id:'iIce', to:{ x:BG.x, y:BG.y - 60 }, onPlace: async () => { hide(E, 'iIce'); E.sfx.drip(); for(let i = 0; i < 6; i++){ fade(E, 'ic' + i, 1, 200); await new Promise(z => setTimeout(z, 90)); } } },
        { id:'iSalt', to:{ x:BG.x, y:BG.y - 60 }, onPlace: async () => { hide(E, 'iSalt'); fade(E, 'saltIn', 1, 500); } },
        { id:'iCream', to:{ x:BG.x, y:BG.y - 60 }, onPlace: async () => { hide(E, 'iCream'); fade(E, 'smallBag', 1, 500); } }], 'm_fill');
      await tip(E);
      const bag = ['bagIn', 'frost'];
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[90, 100], color:'#3D8BFD', left:'still', right:'shake!', onChange: v => {
        const a = Math.sin(v / 3) * Math.min(10, v / 6); bag.forEach(id => tf(E, id, `rotate(${a.toFixed(1)} ${BG.x} ${BG.y})`)); fade(E, 'frost', v / 100, 60); } }, 'm_shake');
      bag.forEach(id => tf(E, id, ''));
      E.sfx.bell(); fade(E, 'treat', 1, 800);
      await E.say('e_icecream');
      pick3(E, 'icPick', ['iSaltP', 'iSugarP', 'iCreamP'], [card('salt', 26, 'salt'), card('sugar', 40, 'sugar'), card('cream', 30, 'cream')]);
      await E.choice(['iSaltP', 'iSugarP', 'iCreamP'], 'iSaltP', 'm_which');
      E.$('front').innerHTML = ''; E.sfx.cheer();
      await E.say('m_yes');
      await finish(E, 'Ice Cream Chemist');
    }
  });

  /* ================= 155 Pepper Runs Away ================= */
  const BW = { x:520, y:470, w:300 };
  const PEP = Array.from({length: 40}, (_, i) => { const a = i * 2.4, r = 20 + (i * 37) % 90; return [Math.cos(a) * r, Math.sin(a) * r * .8]; });
  const pepScene = () => kitchen(
    pic('bowl', BW.x, BW.y, BW.w) + `<ellipse cx="${BW.x}" cy="${BW.y - 6}" rx="120" ry="104" fill="#8FD3F5" opacity=".45"/>` +
    PEP.map(([dx, dy], i) => `<circle id="pp${i}" cx="${(BW.x + dx).toFixed(0)}" cy="${(BW.y - 6 + dy).toFixed(0)}" r="3.5" fill="#2A2A2A" style="opacity:0"/>`).join('') +
    img('pShaker', 'pepper', 780, 330, 76) + `<g id="pSwab">${pic('swab', 770, 470, 150)}<circle cx="698" cy="470" r="12" fill="#2FBF71" opacity=".85"/></g>` + pic('soap', 820, B('soap', 90, TOP), 90));
  EPISODES.push({ n:155, season:13, title:'Pepper Runs Away', icon:'🧼', setting:'Kitchen Lab',
    tip:'Wash hands with soap and water for 20 seconds: sing Happy Birthday twice.',
    grown:'Water\'s surface acts like a stretchy skin. Soap weakens that skin where it touches, so the stronger surface farther away pulls the pepper outward. Soap also loosens germs and oils so rinsing washes them away. Scrub for about 20 seconds.',
    scene: pepScene,
    async run(E){
      crew(E, 'baba');
      await opener(E, 155, 'Pepper Runs Away');
      await E.drag([{ id:'pShaker', to:{ x:BW.x + 30, y:BW.y - 130 }, onPlace: async () => { E.sfx.spray(); for(let i = 0; i < PEP.length; i++){ E.node('pp' + i).style.opacity = 1; if(i % 6 === 0) await new Promise(z => setTimeout(z, 60)); } hide(E, 'pShaker'); } }], 'b_pepper');
      await E.say('e_germs');
      await tip(E);
      await E.drag([{ id:'pSwab', to:{ x:BW.x + 72, y:BW.y } }], 'b_soap');
      E.sfx.whoosh();
      await tween(900, k => PEP.forEach(([dx, dy], i) => { const d = Math.hypot(dx, dy) || 1, s = 1 + (110 / d - 1) * ease(k) * .95; const n = E.node('pp' + i); n.setAttribute('transform', `translate(${(dx * (s - 1)).toFixed(1)} ${(dy * (s - 1)).toFixed(1)})`); }));
      await E.say('e_run');
      pick3(E, 'pepPick', ['wSoap', 'wWater', 'wWipe'], [card('soap', 50, 'soap + water'), card('glass', 34, 'just water'), emo('👕', 'wipe on shirt')]);
      await E.choice(['wSoap', 'wWater', 'wWipe'], 'wSoap', 'b_which');
      E.$('front').innerHTML = ''; E.sfx.cheer();
      await E.say('b_yes');
      await finish(E, 'Clean Hands');
    }
  });

  /* ================= 156 Fizzy Lemonade ================= */
  const LG = { x:500, w:140 }; LG.h = H('glass', LG.w);
  const LIN = { x:LG.x - 56, w:112, bot:TOP - 12 };
  const lemScene = () => kitchen(
    pic('glass', LG.x, TOP - LG.h/2, LG.w) + liquid('lem', LIN.x, LIN.w, LIN.bot, LIN.bot, '#FFE45C', .75) + bubbles('lBub', LG.x, TOP - 70, 90, 100, '#FFFFFF', 16) +
    img('lLemon', 'lemon', 760, 320, 90) + img('lSugar', 'sugar', 830, 400, 66) + img('lWater', 'waterBottle', 760, 470, 50) + img('lSoda', 'soda', 830, 520, 54));
  EPISODES.push({ n:156, season:13, title:'Fizzy Lemonade', icon:'🍋', setting:'Kitchen Lab',
    tip:'Only taste kitchen science when a grown-up says it is food. Never taste mystery mixtures.',
    grown:'Lemon juice is an acid, which is what makes it taste sour. Sugar balances the sour with sweet. A tiny pinch of baking soda (a base) reacts with some of the acid and makes carbon dioxide bubbles, the same reaction as the fizzing volcano, so the drink fizzes and tastes a little less sour. Use just a pinch.',
    scene: lemScene,
    async run(E){
      crew(E, 'guru');
      await opener(E, 156, 'Fizzy Lemonade');
      let lvl = LIN.bot;
      const add = (id, dh, col) => async () => { hide(E, id); E.sfx.glug(); const from = lvl; lvl -= dh; const r = E.node('lem').querySelector('rect'); if(col) r.setAttribute('fill', col); await tween(700, k => setLevel(E, 'lem', LIN.x, LIN.w, from - dh * k, LIN.bot)); };
      await E.drag([
        { id:'lLemon', to:{ x:LG.x, y:TOP - LG.h - 40 }, onPlace: add('lLemon', 40, '#FFE45C') },
        { id:'lSugar', to:{ x:LG.x, y:TOP - LG.h - 40 }, onPlace: add('lSugar', 10) },
        { id:'lWater', to:{ x:LG.x, y:TOP - LG.h - 50 }, onPlace: add('lWater', 90, '#FFF3A8') }], 'g_mix');
      await E.say('e_taste');
      await tip(E);
      await E.drag([{ id:'lSoda', to:{ x:LG.x, y:TOP - LG.h - 40 }, onPlace: async () => { hide(E, 'lSoda'); E.sfx.spray(); rise(E, 'lBub', 2000, 60); } }], 'g_soda');
      await E.say('e_fizzy');
      pick3(E, 'lemPick', ['tSour', 'tSalty', 'tSpicy'], [emo('😖', 'sour'), emo('🧂', 'salty'), emo('🌶️', 'spicy')]);
      await E.choice(['tSour', 'tSalty', 'tSpicy'], 'tSour', 'g_which');
      E.$('front').innerHTML = ''; E.sfx.cheer();
      await E.say('g_yes');
      join(E, 'veena', 470); join(E, 'myra', 580);
      await finish(E, 'Head Chef');
    }
  });
})();
