/* Evan & Aama, Season 15: Planet Lab (Earth, weather and energy), hands-on: drag, slide and discover */
(function(){
  const EPISODES = window.EPISODES;
  const { hide, show, txt, tray, three, two } = window.S4H;
  const { crew, join, label } = window.SPY;
  const P = {"flower":[311,308],"tissue":[251,310],"dropRed":[109,264],"teddy":[283,333],"pillow":[343,275],"sodaCan":[191,283],"bandRed":[214,104],"zipbag":[285,275],"cup":[232,264],"wheel":[229,228],"appleCore":[347,288],"sugar":[221,291],"sandwich":[307,264],"mapleLeaf":[283,326],"gearGreen":[233,234],"emptyJar":[215,313],"bPlank":[284,116],"plasticBottle":[137,343],"cabbage":[288,291],"magnet":[210,253],"rice":[271,273],"foilBoat":[236,141],"bowl":[315,311],"pinwheel":[269,368],"router":[366,298],"kitGrey":[289,420],"basketball":[223,227],"basketRound":[420,290],"milkGlass":[212,270],"babyShoe":[181,290],"umbrella":[112,322],"kitOrange":[257,420],"swab":[310,49],"salt":[165,295],"lemon":[278,213],"soapBlue":[277,253],"sandstone":[307,240],"oil":[117,305],"bell":[169,315],"egg":[237,190],"compass":[237,303],"bRed":[138,154],"wagonBody":[420,135],"pepper":[193,270],"foilBall":[150,148],"crate":[409,279],"pebble":[291,218],"ice":[204,240],"gearRed":[404,394],"butter":[313,142],"tennis":[217,220],"tablet":[278,350],"muddyGlass":[229,290],"bouncy":[199,199],"glass":[246,302],"paste":[302,296],"pinecone":[239,296],"shell":[281,239],"binGreen":[240,334],"balloon":[275,226],"lollipop":[177,317],"brush":[273,295],"dumbbell":[300,144],"gearBlue":[215,214],"bulb":[220,366],"envYellow":[245,185],"spoon":[297,235],"carrot":[99,344],"charcoal":[259,260],"paperBall":[224,220],"jar":[186,303],"heart":[195,282],"granite":[307,273],"basketSquare":[325,261],"rope":[320,300],"envBlue":[242,184],"binBlack":[218,335],"bArch":[237,139],"gearYellow":[295,297],"binBlue":[233,343],"popcorn":[223,224],"sticks":[166,349],"solar":[326,263],"clay":[183,181],"pupSpot":[265,417],"thermo":[62,316],"bananaPeel":[192,308],"dropBlue":[108,264],"newspaper":[272,269],"feather":[269,299],"sandPile":[328,236],"broccoli":[260,276],"clock":[249,343],"pupGold":[264,420],"soda":[209,278],"fan":[337,318],"sprout":[249,317],"tape":[309,221],"snowball":[258,259],"bPillar":[107,260],"yeast":[227,270],"eggHalf":[295,199],"sneaker":[346,232],"volcano":[282,276],"cotton":[251,249],"milk":[189,307],"bTri":[199,162],"globe":[248,325],"potSoil":[270,271],"bread":[270,282],"envRed":[282,225],"boneLeg":[111,340],"star":[163,157],"magnifier":[316,324],"boneArm":[98,336],"kernels":[282,263],"vinegar":[193,318],"banana":[296,284],"bYellow":[132,154],"soap":[284,191],"skull":[227,288],"grapes":[272,306],"stetho":[288,312],"penny":[120,104],"parachute":[258,138],"drumstick":[299,287],"box":[232,238],"cloud":[325,256],"wireBlue":[329,420],"cream":[177,320],"bandBlue":[219,133],"shoebox":[420,289],"wateringCan":[353,229],"battery":[318,108],"sand":[301,254],"laptop":[420,324],"pot":[354,276],"plate":[326,326],"motor":[268,336],"bandGreen":[221,129],"gravel":[311,244],"bottles":[121,275],"dishSoap":[165,307],"car":[420,176],"iceCream":[283,282],"choc":[172,169],"brokenToy":[332,247],"rainBoot":[296,298],"apple":[224,274],"envGreen":[248,182],"dropYellow":[109,263],"mcup":[327,268],"waterBottle":[148,350],"milkPlate":[276,276],"plane":[347,141],"wireRed":[349,384],"ribs":[268,284],"switch":[143,229]};
  const H = (name, w) => Math.round(w * P[name][1] / P[name][0]);
  const pic = (name, cx, cy, w) => { const h = H(name, w); return `<image href="props/${name}.webp" x="${cx - w/2}" y="${cy - h/2}" width="${w}" height="${h}"/>`; };
  const img = (id, name, cx, cy, w) => `<g id="${id}">${pic(name, cx, cy, w)}</g>`;
  const B = (name, w, bottom) => bottom - H(name, w) / 2;
  const tween = (ms, f) => new Promise(r => { const t0 = performance.now(); const s = now => { const k = Math.min(1, (now - t0) / ms); f(k); if(k < 1) requestAnimationFrame(s); else r(); }; requestAnimationFrame(s); });
  const ease = k => 1 - Math.pow(1 - k, 3);
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const fade = (E, id, v, ms) => { const n = E.node(id); if(!n) return; n.style.transition = `opacity ${(ms || 500)}ms`; n.style.opacity = v; };
  const tf = (E, id, t) => { const n = E.node(id); if(n) n.setAttribute('transform', t); };
  const GROUND = 600;

  /* ---------- the planet lab: a sunny garden science station ---------- */
  function garden(inner, opts){
    opts = opts || {};
    return `<defs><linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD3F5"/><stop offset="1" stop-color="#DDF3FF"/></linearGradient>` +
      `<linearGradient id="gGrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7BCB5B"/><stop offset="1" stop-color="#4FA33A"/></linearGradient></defs>` +
      `<rect width="900" height="1000" fill="url(#gSky)"/>` +
      `<path d="M0 470 Q160 360 330 450 T680 420 T900 440 V700 H0z" fill="#A8D88B" opacity=".8"/>` +
      `<rect x="340" y="260" width="560" height="340" rx="24" fill="#FFFFFF" opacity="${opts.panel === false ? 0 : .6}"/>` +
      `<rect y="${GROUND}" width="900" height="${1000 - GROUND}" fill="url(#gGrass)"/>` +
      Array.from({length: 26}, (_, i) => `<path d="M${(i * 37) % 900} ${GROUND + 12 + (i * 23) % 300} l4 -14 l4 14" stroke="#3E8E2E" stroke-width="3" fill="none"/>`).join('') +
      (opts.bench === false ? '' : `<rect x="360" y="${GROUND - 8}" width="540" height="22" rx="8" fill="#C98E5B"/><rect x="380" y="${GROUND + 14}" width="22" height="120" fill="#A06A3C"/><rect x="860" y="${GROUND + 14}" width="22" height="120" fill="#A06A3C"/>`) +
      (inner || '');
  }
  const C = '#2B8A3E';
  const labCard = (n, title) => `<g id="labCard"><rect x="250" y="300" width="400" height="210" rx="22" fill="#FFFFFF" stroke="${C}" stroke-width="6"/>` +
    `<rect x="250" y="300" width="400" height="56" rx="22" fill="${C}"/><rect x="250" y="330" width="400" height="26" fill="${C}"/>` +
    txt(450, 340, '🌍 EXPERIMENT ' + n, 28, '#FFFFFF', 700) + txt(450, 425, title, 30, '#24324A', 700) + txt(450, 470, 'Planet Lab', 20, C, 600) + `</g>`;
  const tipCard = `<g id="tipCard"><circle cx="640" cy="420" r="92" fill="#FFF8D6" stroke="#FFC400" stroke-width="8"/><text x="640" y="452" font-size="88" text-anchor="middle">🌱</text>` +
    `<rect x="530" y="522" width="220" height="44" rx="22" fill="#FFC400"/>${txt(640, 553, 'Planet fact', 22, '#24324A', 700)}</g>`;
  const labBadge = (lbl) => `<g id="labBadge"><circle cx="450" cy="420" r="150" fill="${C}" opacity=".16"/>` +
    `<circle cx="450" cy="420" r="96" fill="#FFD43B" stroke="#B8860B" stroke-width="8"/><circle cx="450" cy="420" r="70" fill="#FFF3B0"/><text x="450" y="448" font-size="72" text-anchor="middle">🌍</text>` +
    `<rect x="230" y="560" width="440" height="56" rx="28" fill="#24324A"/>${txt(450, 597, 'LAB BADGE: ' + lbl, 22, '#FFD43B', 700)}</g>`;
  async function opener(E, n, title){ E.$('front').innerHTML = labCard(n, title); await E.say('title'); await E.say('case'); E.$('front').innerHTML = ''; }
  async function tip(E){ E.$('front').innerHTML = tipCard; E.sfx.beep(); await E.say('a_gadget'); E.$('front').innerHTML = ''; }
  async function finish(E, lbl){ await E.say('a_truth'); E.$('front').innerHTML = labBadge(lbl); E.sfx.cheer(); await E.say('a_badge'); E.$('front').innerHTML = ''; await E.say('a_super'); await E.say('a_tip'); }
  const card = (name, w, lbl) => `${pic(name, 38, 48, w)}${label(38, 112, lbl)}`;
  const emo = (e, lbl) => `<text x="38" y="66" font-size="44" text-anchor="middle">${e}</text>${label(38, 112, lbl)}`;
  const pick3 = (E, id, ids, inners) => { E.$('front').innerHTML = tray(id, 380, 800, 300, 160, three(ids, inners)); };
  const pick2 = (E, id, ids, inners) => { E.$('front').innerHTML = tray(id, 380, 800, 300, 160, two(ids, inners)); };
  const ask = async (E, id, ids, inners, right, key) => { (inners.length === 2 ? pick2 : pick3)(E, id, ids, inners); await E.choice(ids, right, key); E.$('front').innerHTML = ''; E.sfx.cheer(); };
  const spot = (x, y, w, h, lbl, col) => `<rect x="${x - w/2}" y="${y - h/2}" width="${w}" height="${h}" rx="14" fill="#FFFFFF" stroke="${col || '#69DB7C'}" stroke-width="3" stroke-dasharray="8 6"/>${lbl ? txt(x, y + h/2 + 22, lbl, 16, '#24324A', 700) : ''}`;
  const sun = (id, cx, cy, r, op) => `<g id="${id}" opacity="${op === undefined ? 1 : op}"><circle cx="${cx}" cy="${cy}" r="${r * 1.6}" fill="#FFE066" opacity=".35"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFD43B" stroke="#FAB005" stroke-width="4"/></g>`;
  const house = (x, y, id) => `<g id="${id || 'house'}"><rect x="${x - 70}" y="${y - 90}" width="140" height="90" fill="#FFE8CC" stroke="#E8590C" stroke-width="3"/><path d="M${x - 86} ${y - 88} L${x} ${y - 150} L${x + 86} ${y - 88}z" fill="#E8590C"/>` +
    `<rect id="${id || 'house'}Win" x="${x - 50}" y="${y - 70}" width="40" height="36" fill="#5C6B7A"/><rect id="${id || 'house'}Win2" x="${x + 10}" y="${y - 70}" width="40" height="36" fill="#5C6B7A"/><rect x="${x - 14}" y="${y - 44}" width="28" height="44" fill="#A06A3C"/></g>`;

  /* ================= 169 Make It Rain ================= */
  EPISODES.push({ n:169, season:15, title:'Make It Rain', icon:'🌧️', setting:'Planet Lab garden',
    tip:'Stay inside when there is thunder or lightning. When thunder roars, go indoors.',
    grown:'The water cycle moves the same water around our planet again and again. The sun warms lakes and seas and some water rises as invisible vapor. High up it cools into tiny droplets that form clouds. When the droplets join and get heavy, they fall as rain or snow.',
    scene: () => garden(
      sun('sunG', 820, 320, 40) +
      `<path d="M400 560 q120 -30 240 0 v30 h-240z" fill="#4DABF7"/><path d="M420 568 q40 -8 80 0 M540 570 q40 -8 70 0" stroke="#D0EBFF" stroke-width="4" fill="none"/>` + txt(520, 625, 'pond', 16, '#FFFFFF', 700) +
      `<g id="steam" style="opacity:0">${[450, 520, 590].map(x => `<path d="M${x} 545 q-14 -30 0 -60 t0 -60" stroke="#FFFFFF" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85"/>`).join('')}</g>` +
      `<g id="rainG" style="opacity:0">${Array.from({length: 18}, (_, i) => `<path d="M${440 + (i * 23) % 170} ${390 + (i * 31) % 90} l-6 18" stroke="#339AF0" stroke-width="4" stroke-linecap="round"/>`).join('')}</g>` +
      spot(520, 340, 180, 90, '') +
      `<g id="cloudG">${pic('cloud', 760, 450, 140)}</g>`, { bench:false }),
    async run(E){
      crew(E, 'himu');
      await opener(E, 169, 'Make It Rain');
      await E.drag([{ id:'cloudG', to:{ x:520, y:340 } }], 'h_cloud');
      await E.say('e_small');
      const cl = E.node('cloudG'); const base = cl.getAttribute('transform') || '';
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[88, 100], color:'#FAB005', left:'cool', right:'hot sun', onChange: v => { const k = v / 100;
        E.node('steam').style.opacity = k; cl.setAttribute('transform', `${base} translate(760 450) scale(${(1 + .7 * k).toFixed(2)}) translate(-760 -450)`);
        cl.style.filter = `brightness(${(1 - .35 * k).toFixed(2)})`; } }, 'h_heat');
      fade(E, 'steam', 0, 600); fade(E, 'rainG', 1, 400); E.sfx.drip();
      const r = E.node('rainG'); await tween(1600, k => r.setAttribute('transform', `translate(0 ${(40 * ((k * 4) % 1)).toFixed(0)})`));
      await E.say('e_rain');
      await tip(E);
      await ask(E, 'rainPick', ['rCloud', 'rTree', 'rSun'], [card('cloud', 60, 'clouds'), emo('🌳', 'trees'), emo('☀️', 'the sun')], 'rCloud', 'h_which');
      await E.say('h_yes');
      await finish(E, 'Rain Maker');
    }
  });

  /* ================= 170 Grow a Seed ================= */
  const PT = { x:560, y:GROUND - 8 };
  EPISODES.push({ n:170, season:15, title:'Grow a Seed', icon:'🌱', setting:'Planet Lab garden',
    tip:'Never eat seeds, berries or plants unless a grown-up says they are safe food.',
    grown:'A seed holds a tiny baby plant and its packed lunch. With water and warmth a root grows down and a shoot grows up toward the light. Leaves use sunlight, air and water to make food. Beans in a clear cup with a wet paper towel show roots within a week.',
    scene: () => garden(
      sun('sunG', 820, 320, 38, .5) +
      `<g id="plant" style="opacity:0"><g id="plantS">${pic('sprout', PT.x, PT.y - 110, 110)}</g></g>` +
      `<g id="bloom" style="opacity:0"><circle cx="${PT.x}" cy="330" r="16" fill="#FFD43B"/>${[0,1,2,3,4,5].map(i => { const a = i * Math.PI / 3; return `<ellipse cx="${(PT.x + 26 * Math.cos(a)).toFixed(0)}" cy="${(330 + 26 * Math.sin(a)).toFixed(0)}" rx="16" ry="11" fill="#F783AC" transform="rotate(${i * 60} ${(PT.x + 26 * Math.cos(a)).toFixed(0)} ${(330 + 26 * Math.sin(a)).toFixed(0)})"/>`; }).join('')}<path d="M${PT.x} 346 V420" stroke="#2F9E44" stroke-width="6"/></g>` +
      pic('potSoil', PT.x, B('potSoil', 130, PT.y), 130) +
      `<g id="drops" style="opacity:0">${[0,1,2,3].map(i => `<path d="M${PT.x - 30 + i * 20} ${PT.y - 150} l0 0 q-6 10 0 14 q6 -4 0 -14z" fill="#339AF0"/>`).join('')}</g>` +
      img('seed', 'sprout', 780, 330, 70) + img('can', 'wateringCan', 790, 470, 130)),
    async run(E){
      crew(E, 'veena');
      await opener(E, 170, 'Grow a Seed');
      await E.drag([{ id:'seed', to:{ x:PT.x, y:PT.y - 120 }, onPlace: async () => { hide(E, 'seed'); E.sfx.pop(); fade(E, 'plant', 1, 300); tf(E, 'plantS', `translate(${PT.x} ${PT.y - 60}) scale(.4) translate(${-PT.x} ${-(PT.y - 60)})`); } }], 'v_plant');
      await E.drag([{ id:'can', to:{ x:PT.x + 90, y:PT.y - 210 }, onPlace: async () => { fade(E, 'drops', 1, 200); E.sfx.drip(); await sleep(900); fade(E, 'drops', 0, 300); } }], 'v_water');
      await tip(E);
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[90, 100], color:'#40C057', left:'day 1', right:'day 30', onChange: v => { const k = v / 100;
        tf(E, 'plantS', `translate(${PT.x} ${PT.y - 60}) scale(${(.4 + 1 * k).toFixed(2)}) translate(${-PT.x} ${-(PT.y - 60)})`); E.node('sunG').setAttribute('opacity', (.5 + .5 * k).toFixed(2)); E.node('bloom').style.opacity = k > .8 ? (k - .8) * 5 : 0; } }, 'v_grow');
      E.sfx.bell();
      await E.say('e_flower');
      await ask(E, 'seedPick', ['sNeed', 'sCandy', 'sDark'], [emo('💧☀️', 'water + sun'), emo('🍬', 'candy'), emo('🌑', 'a dark box')], 'sNeed', 'v_which');
      await E.say('v_yes');
      await finish(E, 'Green Thumb');
    }
  });

  /* ================= 171 Rock Detective ================= */
  const RK = [[460, 'rolled by a river'], [610, 'made of sand layers'], [760, 'from hot melted rock']];
  EPISODES.push({ n:171, season:15, title:'Rock Detective', icon:'🪨', setting:'Planet Lab garden',
    tip:'Never throw rocks. Look at them, sort them, and keep them on the ground.',
    grown:'Rocks tell stories. Granite forms when melted rock cools slowly underground, so it is speckled with crystals. Sandstone is sand pressed into layers over a very long time. River pebbles start rough and are rolled smooth by water. Sorting rocks is great outdoor science.',
    scene: () => garden(
      RK.map(([x, l]) => spot(x, 380, 120, 110, '') + txt(x, 462, l.split(' ').slice(0, 2).join(' '), 15, '#24324A', 700) + txt(x, 482, l.split(' ').slice(2).join(' '), 15, '#24324A', 700)).join('') +
      img('rPeb', 'pebble', 690, 545, 100) + img('rSand', 'sandstone', 470, 548, 110) + img('rGran', 'granite', 820, 545, 100)),
    async run(E){
      crew(E, 'guru');
      await opener(E, 171, 'Rock Detective');
      await E.say('e_rocks');
      await E.drag([{ id:'rPeb', to:{ x:RK[0][0], y:380 } }, { id:'rSand', to:{ x:RK[1][0], y:380 } }, { id:'rGran', to:{ x:RK[2][0], y:380 } }], 'g_sort');
      E.sfx.bell();
      await E.say('e_sorted');
      await tip(E);
      await ask(E, 'rockPick', ['pPeb', 'pSand', 'pGran'], [card('pebble', 54, 'smooth'), card('sandstone', 60, 'stripes'), card('granite', 54, 'speckled')], 'pSand', 'g_which');
      await E.say('g_yes');
      await finish(E, 'Rock Detective');
    }
  });

  /* ================= 172 Wind Power ================= */
  const PW = { x:500, y:430 };
  EPISODES.push({ n:172, season:15, title:'Wind Power', icon:'💨', setting:'Planet Lab garden',
    tip:'Fly kites far away from power lines, and never climb poles or towers.',
    grown:'Wind has energy. A wind turbine works like a giant pinwheel: wind spins the blades, the blades spin a generator, and the generator makes electricity. Wind never runs out and makes no smoke, so it is called renewable energy. Blowing on a pinwheel shows more wind means more spin.',
    scene: () => garden(
      spot(PW.x, PW.y, 150, 200, 'turbine spot') +
      `<g id="wind" style="opacity:0">${[340, 380, 420].map((y, i) => `<path d="M360 ${y + i * 30} q30 -14 60 0 t60 0" stroke="#FFFFFF" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}</g>` +
      `<path d="M570 500 C620 520 640 520 660 520" stroke="#495057" stroke-width="5" fill="none" stroke-dasharray="4 6"/>` + house(730, 560) +
      img('pw', 'pinwheel', 800, 400, 100)),
    async run(E){
      crew(E, 'orion');
      await opener(E, 172, 'Wind Power');
      await E.drag([{ id:'pw', to:{ x:PW.x, y:PW.y } }], 'o_place');
      await E.say('e_still');
      const n = E.node('pw'); const base = n.getAttribute('transform') || '';
      let a = 0, speed = 0, alive = true;
      (async () => { while(alive && n.isConnected){ a += speed; n.setAttribute('transform', `${base} rotate(${a.toFixed(0)} 806 382)`); await sleep(30); } })();
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[85, 100], color:'#74C0FC', left:'calm', right:'windy', onChange: v => { speed = v / 4; E.node('wind').style.opacity = v / 100;
        const lit = v > 50 ? '#FFE066' : '#5C6B7A'; E.node('houseWin').setAttribute('fill', lit); E.node('houseWin2').setAttribute('fill', lit); } }, 'o_blow');
      E.sfx.whoosh();
      await E.say('e_lights');
      await tip(E);
      alive = false;
      await ask(E, 'windPick', ['wWind', 'wRain', 'wMagic'], [emo('💨', 'the wind'), emo('🌧️', 'rain'), emo('✨', 'magic')], 'wWind', 'o_which');
      await E.say('o_yes');
      await finish(E, 'Wind Worker');
    }
  });

  /* ================= 173 Sun Power ================= */
  EPISODES.push({ n:173, season:15, title:'Sun Power', icon:'☀️', setting:'Planet Lab garden',
    tip:'Never look straight at the sun, even with sunglasses. It can hurt your eyes.',
    grown:'Solar panels turn sunlight straight into electricity. They make the most when the sun is high and none at night, so many homes store extra power in batteries. Sunlight is renewable and makes no smoke. Teach children never to stare at the sun; it can damage their eyes.',
    scene: () => garden(
      sun('sunG', 420, 560, 36) + house(620, GROUND - 8) + spot(620, 445, 120, 70, '') +
      img('panel', 'solar', 820, 380, 120)),
    async run(E){
      crew(E, 'myra');
      await opener(E, 173, 'Sun Power');
      await E.drag([{ id:'panel', to:{ x:620, y:445 } }], 'm_roof');
      const sg = E.node('sunG');
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[45, 60], color:'#FAB005', left:'morning', right:'night', onChange: v => { const k = v / 100, x = 400 + 440 * k, y = 560 - 260 * Math.sin(Math.PI * Math.min(1, k * 1.15));
        sg.setAttribute('transform', `translate(${(x - 420).toFixed(0)} ${(y - 560).toFixed(0)})`); const p = Math.max(0, Math.sin(Math.PI * Math.min(1, k * 1.15)));
        sg.setAttribute('opacity', k > .87 ? 0 : 1); const c = p > .8 ? '#FFE066' : p > .4 ? '#FFC078' : '#5C6B7A'; E.node('houseWin').setAttribute('fill', c); E.node('houseWin2').setAttribute('fill', c); } }, 'm_sun');
      E.sfx.bell();
      await E.say('e_bright');
      await tip(E);
      await ask(E, 'sunPick', ['sNoon', 'sNight', 'sDawn'], [emo('☀️', 'midday'), emo('🌙', 'night'), emo('🌅', 'sunrise')], 'sNoon', 'm_which');
      await E.say('m_yes');
      await finish(E, 'Sun Catcher');
    }
  });

  /* ================= 174 Sort the Trash ================= */
  const BINS = [['binBlue', 450, 'recycle'], ['binGreen', 610, 'compost'], ['binBlack', 770, 'trash']];
  EPISODES.push({ n:174, season:15, title:'Sort the Trash', icon:'♻️', setting:'Planet Lab garden',
    tip:'Never touch broken glass or sharp cans. Ask a grown-up to pick them up.',
    grown:'Sorting waste keeps useful things out of the landfill. Clean bottles, cans and paper can be recycled into new things. Fruit and vegetable scraps can be composted into rich garden soil. Only what cannot be reused goes in the trash. Rules differ by town, so check your local guide.',
    scene: () => garden(
      BINS.map(([n, x, l]) => pic(n, x, B(n, 104, GROUND - 6), 104) + txt(x, GROUND + 30, l, 18, '#FFFFFF', 700)).join('') +
      img('tBottle', 'plasticBottle', 410, 340, 44) + img('tCan', 'sodaCan', 490, 340, 54) + img('tPaper', 'newspaper', 575, 340, 76) +
      img('tPeel', 'bananaPeel', 660, 340, 62) + img('tCore', 'appleCore', 745, 340, 74) + img('tToy', 'brokenToy', 825, 345, 84), { bench:false }),
    async run(E){
      crew(E, 'baba');
      await opener(E, 174, 'Sort the Trash');
      const bin = i => ({ x:BINS[i][1], y:GROUND - 90 });
      const into = id => async () => { E.sfx.pop(); hide(E, id); };
      await E.drag([{ id:'tBottle', to:bin(0), onPlace:into('tBottle') }, { id:'tCan', to:bin(0), onPlace:into('tCan') }, { id:'tPaper', to:bin(0), onPlace:into('tPaper') },
        { id:'tPeel', to:bin(1), onPlace:into('tPeel') }, { id:'tCore', to:bin(1), onPlace:into('tCore') }, { id:'tToy', to:bin(2), onPlace:into('tToy') }], 'b_sort');
      E.sfx.bell();
      await E.say('e_clean');
      await tip(E);
      await ask(E, 'trashPick', ['bBlue', 'bGreen', 'bBlack'], [card('binBlue', 30, 'recycle'), card('binGreen', 30, 'compost'), card('binBlack', 28, 'trash')], 'bGreen', 'b_which');
      await E.say('b_yes');
      await finish(E, 'Super Sorter');
    }
  });

  /* ================= 175 Clean the River ================= */
  const FB = { x:520, top:290, bot:470 };
  const layer = (id, y, h, fill, extra) => `<g id="${id}" style="opacity:0"><rect x="${FB.x - 46}" y="${y}" width="92" height="${h}" rx="6" fill="${fill}"/>${extra || ''}</g>`;
  EPISODES.push({ n:175, season:15, title:'Clean the River', icon:'💧', setting:'Planet Lab garden',
    tip:'Never drink water from a river, pond or science filter. Only drink water from the tap or a bottle.',
    grown:'Water plants clean water in steps, and a homemade filter shows the first ones: gravel catches big bits, sand catches grit, and charcoal grabs some smells and colors. The water looks clearer but is still not safe to drink, because germs are too small to catch.',
    scene: () => garden(
      `<rect x="${FB.x - 52}" y="${FB.top}" width="104" height="${FB.bot - FB.top}" rx="14" fill="#E7F5FF" stroke="#A5D8FF" stroke-width="4" opacity=".9"/>` +
      layer('Lcot', 430, 34, '#FFFFFF') + layer('Lchar', 392, 38, '#343A40') + layer('Lsand', 352, 40, '#F1D9A8') + layer('Lgrav', 310, 42, '#ADB5BD', Array.from({length: 8}, (_, i) => `<circle cx="${FB.x - 36 + i * 10}" cy="${326 + (i % 2) * 10}" r="6" fill="#868E96"/>`).join('')) +
      `<rect x="${FB.x - 8}" y="${FB.bot}" width="16" height="14" fill="#A5D8FF"/>` +
      `<g id="drip" style="opacity:0"><path d="M${FB.x} ${FB.bot + 20} q-6 10 0 14 q6 -4 0 -14z" fill="#74C0FC"/></g>` +
      `<rect id="clean" x="${FB.x - 30}" y="${GROUND - 14}" width="60" height="0" fill="#74C0FC" opacity=".75"/>` +
      pic('glass', FB.x, B('glass', 84, GROUND - 6), 84) +
      img('fGrav', 'gravel', 690, 330, 80) + img('fSand', 'sandPile', 800, 330, 80) + img('fChar', 'charcoal', 700, 450, 70) + img('fCot', 'cotton', 800, 450, 64) +
      img('mud', 'muddyGlass', 420, 330, 60)),
    async run(E){
      crew(E, 'himu');
      await opener(E, 175, 'Clean the River');
      await E.say('e_muddy');
      const lay = (id, L) => ({ id, to:{ x:FB.x, y:{ Lcot:447, Lchar:411, Lsand:372, Lgrav:331 }[L] }, onPlace: async () => { hide(E, id); fade(E, L, 1, 300); E.sfx.click(); } });
      await E.drag([lay('fCot', 'Lcot'), lay('fChar', 'Lchar'), lay('fSand', 'Lsand'), lay('fGrav', 'Lgrav')], 'h_layers');
      await tip(E);
      await E.drag([{ id:'mud', to:{ x:FB.x, y:FB.top - 10 } }], 'h_pour');
      const cl = E.node('clean');
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[90, 100], color:'#339AF0', left:'start', right:'all poured', onChange: v => { const k = v / 100; E.node('drip').style.opacity = k > 0.05 && k < .98 ? 1 : 0;
        cl.setAttribute('y', (GROUND - 14 - 50 * k).toFixed(0)); cl.setAttribute('height', (50 * k).toFixed(0)); } }, 'h_filter');
      E.sfx.bell();
      await E.say('e_clear');
      await ask(E, 'drinkPick', ['dNo', 'dYes'], [`${txt(50, 74, '🚫', 46)}${txt(50, 118, 'not to drink', 15, '#24324A', 700)}`, `${txt(50, 74, '🥤', 46)}${txt(50, 118, 'drink it', 15, '#24324A', 700)}`], 'dNo', 'h_which');
      await E.say('h_yes');
      await finish(E, 'River Keeper');
    }
  });

  /* ================= 176 Weather Watcher ================= */
  EPISODES.push({ n:176, season:15, title:'Weather Watcher', icon:'🌦️', setting:'Planet Lab garden',
    tip:'Dress for the weather: a coat when it is cold, a hat and water when it is hot.',
    grown:'Weather is what the air is doing right now. A thermometer measures temperature: the red liquid climbs when it is warm and drops when it is cold. Water freezes at 0°C (32°F). Checking the sky and thermometer each morning and choosing clothes together builds good habits.',
    scene: () => garden(
      `<g id="snowSky" style="opacity:0">${Array.from({length: 24}, (_, i) => `<circle cx="${370 + (i * 41) % 500}" cy="${280 + (i * 29) % 300}" r="5" fill="#FFFFFF"/>`).join('')}</g>` +
      sun('sunG', 820, 320, 34, 0) +
      `<rect x="420" y="300" width="40" height="280" rx="20" fill="#FFFFFF" stroke="#ADB5BD" stroke-width="4"/><circle cx="440" cy="572" r="26" fill="#E03131"/><rect id="merc" x="432" y="440" width="16" height="130" rx="8" fill="#E03131"/>` +
      txt(490, 330, 'hot', 16, '#E03131', 700) + txt(490, 560, 'cold', 16, '#1C7ED6', 700) +
      spot(620, 420, 120, 140, 'snowy day', '#74C0FC') + spot(770, 420, 120, 140, 'rainy day', '#74C0FC') +
      img('wSnow', 'snowball', 560, 545, 60) + img('wBoot', 'rainBoot', 680, 545, 70) + img('wUmb', 'umbrella', 800, 540, 34)),
    async run(E){
      crew(E, 'veena');
      await opener(E, 176, 'Weather Watcher');
      const m = E.node('merc');
      const temp = v => { const k = v / 100, h = 20 + 230 * k; m.setAttribute('y', (570 - h).toFixed(0)); m.setAttribute('height', h.toFixed(0)); E.node('sunG').setAttribute('opacity', Math.max(0, (k - .5) * 2).toFixed(2)); E.node('snowSky').style.opacity = Math.max(0, (.4 - k) * 2.5); };
      temp(50);
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:50, goal:[90, 100], color:'#E03131', left:'cold', right:'hot', onChange: temp }, 'v_hot');
      await E.say('e_hot');
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:100, goal:[0, 10], color:'#1C7ED6', left:'cold', right:'hot', onChange: temp }, 'v_cold');
      await E.say('e_cold');
      await E.drag([{ id:'wSnow', to:{ x:620, y:420 } }, { id:'wBoot', to:{ x:770, y:440 } }, { id:'wUmb', to:{ x:790, y:400 }, tol:80 }], 'v_dress');
      await tip(E);
      await ask(E, 'wPick', ['wThermo', 'wBootP', 'wUmbP'], [card('thermo', 14, 'thermometer'), card('rainBoot', 44, 'rain boot'), card('umbrella', 16, 'umbrella')], 'wThermo', 'v_which');
      await E.say('v_yes');
      await finish(E, 'Weather Watcher');
    }
  });

  /* ================= 177 Magnet Magic ================= */
  const MX = [470, 620, 760];
  EPISODES.push({ n:177, season:15, title:'Magnet Magic', icon:'🧲', setting:'Planet Lab garden',
    tip:'Keep small magnets away from little kids. Swallowing magnets is very dangerous.',
    grown:'Magnets pull on iron and steel but not on most other things, even many metals: copper coins, aluminum cans and leaves stay put. Earth acts like a giant magnet, so a compass needle points north. Small strong magnets are very dangerous if swallowed; keep them from little ones.',
    scene: () => garden(
      MX.map(x => spot(x, 552, 130, 80, '')).join('') +
      img('mSpoon', 'spoon', MX[0], 552, 120) + img('mPenny', 'penny', MX[1], 552, 46) + img('mLeaf', 'mapleLeaf', MX[2], 552, 70) +
      `<g id="magR" style="display:none">${pic('magnet', 400, 400, 80)}</g>` + spot(400, 400, 110, 120, '') +
      img('mag', 'magnet', 820, 330, 80) +
      `<g id="cmp" style="opacity:0">${pic('compass', 820, 360, 110)}</g>`),
    async run(E){
      crew(E, 'guru');
      await opener(E, 177, 'Magnet Magic');
      await E.drag([{ id:'mag', to:{ x:400, y:400 } }], 'g_grab');
      hide(E, 'mag'); show(E, 'magR');
      let stuck = false;
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[92, 100], color:'#E03131', left:'start', right:'end', onChange: v => { const x = 400 + v / 100 * 380;
        tf(E, 'magR', `translate(${(x - 400).toFixed(0)} 0)`);
        if(!stuck && Math.abs(x - MX[0]) < 30){ stuck = true; E.sfx.snap(); }
        if(stuck) tf(E, 'mSpoon', `translate(${(x - MX[0]).toFixed(0)} -95)`); } }, 'g_slide');
      if(!stuck) tf(E, 'mSpoon', `translate(${780 - MX[0]} -95)`);
      await E.say('e_stick');
      await tip(E);
      fade(E, 'cmp', 1, 400); E.sfx.pop();
      await E.say('e_north');
      await ask(E, 'magPick', ['pSpoon', 'pPenny', 'pLeaf'], [card('spoon', 60, 'steel spoon'), card('penny', 30, 'penny'), card('mapleLeaf', 40, 'leaf')], 'pSpoon', 'g_which');
      await E.say('g_yes');
      await finish(E, 'Magnet Master');
    }
  });

  /* ================= 178 Four Seasons ================= */
  const SEA = [['spring', '#B2F2BB', 470, 340], ['summer', '#FFEC99', 630, 340], ['fall', '#FFD8A8', 470, 480], ['winter', '#D0EBFF', 630, 480]];
  EPISODES.push({ n:178, season:15, title:'Four Seasons', icon:'🍂', setting:'Planet Lab garden',
    tip:'In hot weather drink lots of water, and in cold weather wear a hat and gloves.',
    grown:'Earth is tilted. As it circles the sun over a year, each half of the planet leans toward the sun (summer) and then away (winter), with spring and fall between. That is why seasons are opposite in the north and south of the world. Nature walks in every season show the changes.',
    scene: () => garden(
      SEA.map(([l, c, x, y]) => `<rect x="${x - 72}" y="${y - 62}" width="144" height="124" rx="16" fill="${c}" stroke="#FFFFFF" stroke-width="4"/>${txt(x, y + 52, l, 17, '#24324A', 700)}`).join('') +
      img('sSprout', 'sprout', 820, 300, 60) + img('sShell', 'shell', 790, 410, 80) + img('sLeaf', 'mapleLeaf', 840, 480, 70) + img('sSnow', 'snowball', 760, 540, 64) +
      `<g id="globeG" style="display:none">${pic('globe', 560, 410, 120)}</g>`),
    async run(E){
      crew(E, 'orion');
      await opener(E, 178, 'Four Seasons');
      await E.drag([{ id:'sSprout', to:{ x:SEA[0][2], y:SEA[0][3] - 8 } }, { id:'sShell', to:{ x:SEA[1][2], y:SEA[1][3] - 8 } }, { id:'sLeaf', to:{ x:SEA[2][2], y:SEA[2][3] - 8 } }, { id:'sSnow', to:{ x:SEA[3][2], y:SEA[3][3] - 8 } }], 'o_match');
      E.sfx.bell();
      await E.say('e_year');
      await tip(E);
      await ask(E, 'seaPick', ['qFall', 'qSummer', 'qSpring'], [emo('🍂', 'fall'), emo('🏖️', 'summer'), emo('🌷', 'spring')], 'qFall', 'o_which');
      await E.say('o_yes');
      await finish(E, 'Season Spotter');
    }
  });

  /* ================= 179 Inside the Earth ================= */
  const EC = { x:560, y:430 };
  EPISODES.push({ n:179, season:15, title:'Inside the Earth', icon:'🌋', setting:'Planet Lab garden',
    tip:'If you ever feel the ground shake: drop, cover under a table, and hold on.',
    grown:'Earth is built in layers like a peach. We live on the thin rocky crust. Below is the mantle, hot rock that moves very slowly, and at the center is the core, as hot as the surface of the sun. Volcanoes are openings where melted rock reaches the surface as lava.',
    scene: () => garden(
      `<g id="ball">${pic('globe', EC.x, EC.y, 200)}</g>` +
      `<g id="cut" style="opacity:0"><circle cx="${EC.x}" cy="${EC.y - 20}" r="110" fill="#8D6E63"/><circle cx="${EC.x}" cy="${EC.y - 20}" r="98" fill="#FF922B"/><circle cx="${EC.x}" cy="${EC.y - 20}" r="56" fill="#FFD43B"/><circle cx="${EC.x}" cy="${EC.y - 20}" r="30" fill="#FFF3BF"/>` +
      txt(EC.x + 170, EC.y - 110, 'crust', 16, '#5D4037', 700) + txt(EC.x + 170, EC.y - 60, 'mantle', 16, '#E8590C', 700) + txt(EC.x + 170, EC.y - 10, 'core', 16, '#E67700', 700) +
      `<path d="M${EC.x + 140} ${EC.y - 116} H${EC.x + 104}" stroke="#5D4037" stroke-width="3"/><path d="M${EC.x + 140} ${EC.y - 66} H${EC.x + 80}" stroke="#E8590C" stroke-width="3"/><path d="M${EC.x + 140} ${EC.y - 16} H${EC.x + 20}" stroke="#E67700" stroke-width="3"/></g>` +
      `<g id="lava" style="opacity:0">${[0,1,2,3,4].map(i => `<circle cx="${830 + (i - 2) * 10}" cy="${470 - i * 26}" r="${12 - i}" fill="${i % 2 ? '#FF6B6B' : '#FFA94D'}"/>`).join('')}</g>` +
      img('vol', 'volcano', 400, 545, 100) + spot(830, 545, 120, 100, 'volcano spot', '#FF8787')),
    async run(E){
      crew(E, 'baba');
      await opener(E, 179, 'Inside the Earth');
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[88, 100], color:'#E8590C', left:'outside', right:'inside', onChange: v => { const k = v / 100; E.node('ball').style.opacity = 1 - k; E.node('cut').style.opacity = k; } }, 'b_peek');
      await E.say('e_layers');
      await tip(E);
      await E.drag([{ id:'vol', to:{ x:830, y:545 }, onPlace: async () => { E.sfx.whoosh(); const l = E.node('lava'); l.style.opacity = 1; await tween(1400, k => l.setAttribute('transform', `translate(0 ${(-30 * Math.sin(k * Math.PI)).toFixed(0)})`)); } }], 'b_volcano');
      await E.say('e_lava');
      await ask(E, 'earthPick', ['eCore', 'eCrust', 'eSky'], [emo('🔥', 'the core'), emo('🟫', 'the crust'), emo('☁️', 'the sky')], 'eCore', 'b_which');
      await E.say('b_yes');
      await finish(E, 'Earth Explorer');
    }
  });

  /* ================= 180 Planet Hero ================= */
  const ACT = [['light', '💡', 'lights off', 430], ['water', '🚿', 'save water', 545], ['plant', '🌳', 'plant a tree', 660], ['litter', '🧹', 'pick up litter', 775]];
  EPISODES.push({ n:180, season:15, title:'Planet Hero', icon:'🌎', setting:'Planet Lab garden',
    tip:'Wear gloves to pick up litter, and leave anything sharp for a grown-up.',
    grown:'Small daily actions add up: switching off lights saves energy, turning off the tap saves water, planting trees cleans the air, and picking up litter keeps animals and rivers safe. Children feel proud owning a real job, like family light checker. This finale ends the Planet Lab season.',
    scene: () => garden(
      `<g id="earth">${pic('globe', 620, 380, 120)}</g><g id="smile" style="opacity:0">${txt(690, 340, '😊', 40)}</g>` +
      ACT.map(([id, e, l, x]) => `<circle cx="${x}" cy="500" r="44" fill="#EBFBEE" stroke="#69DB7C" stroke-width="3" stroke-dasharray="7 5"/>${txt(x, 568, l, 15, '#24324A', 700)}`).join('') +
      img('aLight', 'bulb', 820, 300, 40) + img('aCan', 'wateringCan', 400, 320, 90) + img('aSprout', 'sprout', 470, 380, 56) + img('aBottle', 'plasticBottle', 830, 400, 30)),
    async run(E){
      crew(E, 'myra');
      await opener(E, 180, 'Planet Hero');
      await E.drag([{ id:'aLight', to:{ x:ACT[0][3], y:500 } }, { id:'aCan', to:{ x:ACT[1][3], y:500 } }, { id:'aSprout', to:{ x:ACT[2][3], y:500 } }, { id:'aBottle', to:{ x:ACT[3][3], y:500 } }], 'm_jobs');
      fade(E, 'smile', 1, 500); E.sfx.bell();
      const e = E.node('earth'); await tween(900, k => e.setAttribute('transform', `translate(620 370) scale(${(1 + .12 * Math.sin(k * Math.PI)).toFixed(2)}) translate(-620 -370)`));
      await E.say('e_hero');
      await tip(E);
      await ask(E, 'heroPick', ['hAll', 'hNone'], [`${txt(50, 74, '🌎', 46)}${txt(50, 118, 'every day', 15, '#24324A', 700)}`, `${txt(50, 74, '🤷', 46)}${txt(50, 118, 'never mind', 15, '#24324A', 700)}`], 'hAll', 'm_which');
      await E.say('m_yes');
      join(E, 'himu', 470); join(E, 'guru', 570);
      await finish(E, 'Planet Hero');
    }
  });
})();
