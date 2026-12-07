/* Evan & Aama, Season 17: Money and Numbers (counting, coins, measuring, time), hands-on: drag, slide and count */
(function(){
  const EPISODES = window.EPISODES;
  const { hide, show, txt, tray, three, two } = window.S4H;
  const { crew, join, label } = window.SPY;
  const P = {"flower":[311,308],"cardinal":[276,326],"honeycomb":[282,286],"tissue":[251,310],"penguin":[180,349],"dropRed":[109,264],"teddy":[283,333],"pillow":[343,275],"ant":[302,194],"fishbowl":[284,279],"sheep":[304,332],"sodaCan":[191,283],"bandRed":[214,104],"zipbag":[285,275],"ladybug":[222,190],"cup":[232,264],"wheel":[229,228],"appleCore":[347,288],"sugar":[221,291],"sandwich":[307,264],"scale":[265,305],"mapleLeaf":[283,326],"camel":[350,324],"gearGreen":[233,234],"hen":[304,344],"emptyJar":[215,313],"bPlank":[284,116],"plasticBottle":[137,343],"cabbage":[288,291],"magnet":[210,253],"rice":[271,273],"foilBoat":[236,141],"bowl":[315,311],"pinwheel":[269,368],"router":[366,298],"kitGrey":[289,420],"basketball":[223,227],"basketRound":[420,290],"milkGlass":[212,270],"babyShoe":[181,290],"owl":[233,333],"umbrella":[112,322],"kitOrange":[257,420],"swab":[310,49],"orange":[251,255],"clownfish":[253,218],"salt":[165,295],"lemon":[278,213],"soapBlue":[277,253],"sandstone":[307,240],"oil":[117,305],"bell":[169,315],"egg":[237,190],"puppy":[227,348],"squirrel":[297,325],"compass":[237,303],"bRed":[138,154],"wagonBody":[420,135],"chrysalis":[304,281],"pepper":[193,270],"foilBall":[150,148],"crate":[409,279],"pebble":[291,218],"ice":[204,240],"gearRed":[404,394],"butter":[313,142],"tennis":[217,220],"tablet":[278,350],"muddyGlass":[229,290],"butterfly":[351,237],"strawberry":[222,282],"bouncy":[199,199],"glass":[246,302],"paste":[302,296],"pinecone":[239,296],"starCookie":[292,283],"shell":[281,239],"binGreen":[240,334],"balloon":[275,226],"lollipop":[177,317],"polarBear":[263,339],"brush":[273,295],"dumbbell":[300,144],"gearBlue":[215,214],"register":[273,277],"bulb":[220,366],"envYellow":[245,185],"pencil":[330,49],"spoon":[297,235],"pear":[282,282],"carrot":[99,344],"birdhouse":[290,316],"charcoal":[259,260],"paperBall":[224,220],"jar":[186,303],"heart":[195,282],"granite":[307,273],"basketSquare":[325,261],"rope":[320,300],"bat":[279,267],"wallClock":[306,308],"redBall":[215,218],"envBlue":[242,184],"chick":[219,328],"binBlack":[218,335],"bArch":[237,139],"gearYellow":[295,297],"binBlue":[233,343],"popcorn":[223,224],"sticks":[166,349],"acorns":[321,316],"solar":[326,263],"clay":[183,181],"pupSpot":[265,417],"lilypad":[318,310],"thermo":[62,316],"bananaPeel":[192,308],"cookie":[278,273],"dropBlue":[108,264],"teddySmall":[263,315],"newspaper":[272,269],"feather":[269,299],"sandPile":[328,236],"log":[302,322],"broccoli":[260,276],"lizard":[331,290],"clock":[249,343],"pupGold":[264,420],"soda":[209,278],"snail":[320,206],"fan":[337,318],"sprout":[249,317],"tape":[309,221],"snowball":[258,259],"bPillar":[107,260],"yeast":[227,270],"eggHalf":[295,199],"sneaker":[346,232],"volcano":[282,276],"cotton":[251,249],"milk":[189,307],"bTri":[199,162],"bee":[314,249],"twigs":[192,357],"globe":[248,325],"potSoil":[270,271],"bread":[270,282],"whale":[363,216],"envRed":[282,225],"cat":[208,343],"piggy":[270,273],"boneLeg":[111,340],"star":[163,157],"magnifier":[316,324],"boneArm":[98,336],"frog":[282,243],"kernels":[282,263],"vinegar":[193,318],"ruler":[85,337],"banana":[296,284],"bYellow":[132,154],"pitcher":[299,302],"soap":[284,191],"skull":[227,288],"lemonCup":[263,274],"grapes":[272,306],"stetho":[288,312],"penny":[120,104],"parachute":[258,138],"drumstick":[299,287],"box":[232,238],"cloud":[325,256],"wireBlue":[329,420],"cream":[177,320],"bandBlue":[219,133],"shoebox":[420,289],"wateringCan":[353,229],"grass":[350,356],"battery":[318,108],"sand":[301,254],"laptop":[420,324],"pot":[354,276],"plate":[326,326],"rabbit":[242,322],"motor":[268,336],"dotBlock":[236,233],"bandGreen":[221,129],"gift":[252,256],"cow":[316,259],"cups":[195,305],"gravel":[311,244],"crayon":[357,77],"bottles":[121,275],"dishSoap":[165,307],"nest":[333,331],"woodBlock":[203,228],"caterpillar":[339,157],"car":[420,176],"iceCream":[283,282],"choc":[172,169],"brokenToy":[332,247],"rainBoot":[296,298],"apple":[224,274],"envGreen":[248,182],"dropYellow":[109,263],"eggWhite":[223,287],"mcup":[327,268],"waterBottle":[148,350],"toyCar":[363,180],"milkPlate":[276,276],"turtle":[333,310],"plane":[347,141],"glassJar":[224,307],"wireRed":[349,384],"ribs":[268,284],"switch":[143,229]};
  const H = (name, w) => Math.round(w * P[name][1] / P[name][0]);
  const pic = (name, cx, cy, w) => { const h = H(name, w); return `<image href="props/${name}.webp" x="${cx - w/2}" y="${cy - h/2}" width="${w}" height="${h}"/>`; };
  const img = (id, name, cx, cy, w) => `<g id="${id}">${pic(name, cx, cy, w)}</g>`;
  const B = (name, w, bottom) => bottom - H(name, w) / 2;
  const tween = (ms, f) => new Promise(r => { const t0 = performance.now(); const s = now => { const k = Math.min(1, (now - t0) / ms); f(k); if(k < 1) requestAnimationFrame(s); else r(); }; requestAnimationFrame(s); });
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const fade = (E, id, v, ms) => { const n = E.node(id); if(!n) return; n.style.transition = `opacity ${(ms || 500)}ms`; n.style.opacity = v; };
  const tf = (E, id, t) => { const n = E.node(id); if(n) n.setAttribute('transform', t); };
  const setT = (E, id, s) => { const n = E.node(id); if(n) n.textContent = s; };
  const TOP = 600;

  /* ---------- the corner market: a striped awning shop counter ---------- */
  function shop(inner, opts){
    opts = opts || {};
    const stripes = Array.from({length: 18}, (_, i) => `<path d="M${i * 50} 40 h50 v70 q-25 22 -50 0z" fill="${i % 2 ? '#FFFFFF' : '#FF6B6B'}"/>`).join('');
    return `<defs><linearGradient id="mWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF4E6"/><stop offset="1" stop-color="#FFE8CC"/></linearGradient></defs>` +
      `<rect width="900" height="1000" fill="url(#mWall)"/>${stripes}` +
      `<rect x="340" y="250" width="560" height="350" rx="24" fill="#FFFFFF" opacity=".75"/>` +
      `<rect y="680" width="900" height="320" fill="#D3A26B"/><path d="M0 680 H900" stroke="#B9874F" stroke-width="4"/>` +
      (opts.counter === false ? '' : `<rect x="340" y="${TOP}" width="580" height="30" rx="6" fill="#74C0FC"/><rect x="350" y="630" width="560" height="220" fill="#4DABF7"/>` +
      [0,1,2].map(i => `<rect x="${362 + i*183}" y="642" width="170" height="196" rx="10" fill="#74C0FC" stroke="#339AF0" stroke-width="4"/>`).join('')) +
      (inner || '');
  }
  const C = '#1971C2';
  const labCard = (n, title) => `<g id="labCard"><rect x="250" y="300" width="400" height="210" rx="22" fill="#FFFFFF" stroke="${C}" stroke-width="6"/>` +
    `<rect x="250" y="300" width="400" height="56" rx="22" fill="${C}"/><rect x="250" y="330" width="400" height="26" fill="${C}"/>` +
    txt(450, 340, '🔢 LESSON ' + n, 28, '#FFFFFF', 700) + txt(450, 425, title, 30, '#24324A', 700) + txt(450, 470, 'Money and Numbers', 20, C, 600) + `</g>`;
  const tipCard = `<g id="tipCard"><circle cx="640" cy="420" r="92" fill="#FFF8D6" stroke="#FFC400" stroke-width="8"/><text x="640" y="452" font-size="88" text-anchor="middle">🔢</text>` +
    `<rect x="530" y="522" width="220" height="44" rx="22" fill="#FFC400"/>${txt(640, 553, 'Number fact', 22, '#24324A', 700)}</g>`;
  const labBadge = (lbl) => `<g id="labBadge"><circle cx="450" cy="420" r="150" fill="${C}" opacity=".16"/>` +
    `<circle cx="450" cy="420" r="96" fill="#FFD43B" stroke="#B8860B" stroke-width="8"/><circle cx="450" cy="420" r="70" fill="#FFF3B0"/><text x="450" y="448" font-size="72" text-anchor="middle">⭐</text>` +
    `<rect x="230" y="560" width="440" height="56" rx="28" fill="#24324A"/>${txt(450, 597, 'MATH BADGE: ' + lbl, 22, '#FFD43B', 700)}</g>`;
  async function opener(E, n, title){ E.$('front').innerHTML = labCard(n, title); await E.say('title'); await E.say('case'); E.$('front').innerHTML = ''; }
  async function tip(E){ E.$('front').innerHTML = tipCard; E.sfx.beep(); await E.say('a_gadget'); E.$('front').innerHTML = ''; }
  async function finish(E, lbl){ await E.say('a_truth'); E.$('front').innerHTML = labBadge(lbl); E.sfx.cheer(); await E.say('a_badge'); E.$('front').innerHTML = ''; await E.say('a_super'); await E.say('a_tip'); }
  const card = (name, w, lbl) => `${pic(name, 38, 48, w)}${label(38, 112, lbl)}`;
  const num = (n, lbl, col) => `${txt(38, 68, String(n), 40, col || '#1971C2', 700)}${label(38, 112, lbl)}`;
  const pick3 = (E, id, ids, inners) => { E.$('front').innerHTML = tray(id, 380, 800, 300, 160, three(ids, inners)); };
  const pick2 = (E, id, ids, inners) => { E.$('front').innerHTML = tray(id, 380, 800, 300, 160, two(ids, inners)); };
  const ask = async (E, id, ids, inners, right, key) => { (inners.length === 2 ? pick2 : pick3)(E, id, ids, inners); await E.choice(ids, right, key); E.$('front').innerHTML = ''; E.sfx.cheer(); };
  const spot = (x, y, w, h, col) => `<rect x="${x - w/2}" y="${y - h/2}" width="${w}" height="${h}" rx="14" fill="${col || '#FFFFFF'}" stroke="#74C0FC" stroke-width="3" stroke-dasharray="8 6"/>`;
  const two2 = (e, lbl) => `${txt(50, 74, e, 42, '#1971C2', 700)}${txt(50, 118, lbl, 15, '#24324A', 700)}`;
  /* clear, readable coins: value printed on the face */
  const COIN = { 1:['#C8743C', '#9A5428', 30], 5:['#C9CED6', '#868E96', 36], 10:['#D5DAE1', '#868E96', 28], 25:['#D5DAE1', '#868E96', 40] };
  const coin = (id, v, cx, cy) => { const [f, s, r] = COIN[v]; return `<g id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}" stroke="${s}" stroke-width="4"/><circle cx="${cx}" cy="${cy}" r="${r - 7}" fill="none" stroke="${s}" stroke-width="1.5" opacity=".6"/>${txt(cx, cy + 7, v + '¢', r > 30 ? 20 : 16, '#24324A', 700)}</g>`; };
  const board = (id, x, y, s, size, col) => `<g id="${id}"><rect x="${x - 70}" y="${y - 34}" width="140" height="60" rx="12" fill="#24324A"/><text id="${id}T" x="${x}" y="${y + 8}" font-size="${size || 30}" text-anchor="middle" font-weight="700" fill="${col || '#FFD43B'}">${s}</text></g>`;

  /* ================= 193 Count the Cookies ================= */
  const PL = { x:600, y:470 };
  EPISODES.push({ n:193, season:17, title:'Count the Cookies', icon:'🍪', setting:'Corner market',
    tip:'Ask a grown-up before eating treats, and wash your hands first.',
    grown:'Counting is more than saying numbers in order: children learn to point to each object once (one-to-one matching) and that the last number said tells how many (cardinality). Moving each item while counting, like dropping cookies onto a plate, makes both ideas concrete.',
    scene: () => shop(
      `<ellipse cx="${PL.x}" cy="${PL.y + 20}" rx="150" ry="40" fill="#FFFFFF" stroke="#DEE2E6" stroke-width="4"/>` + board('cnt', 440, 320, '0') +
      [0,1,2,3,4].map(i => img('ck' + i, 'cookie', 720 + (i % 2) * 90, 320 + i * 50 - (i % 2) * 20, 70)).join('')),
    async run(E){
      crew(E, 'anvi');
      await opener(E, 193, 'Count the Cookies');
      let n = 0;
      const put = i => async () => { n++; setT(E, 'cntT', String(n)); E.tone(400 + n * 80, .2, 'sine', .25); };
      await E.drag([0,1,2,3,4].map(i => ({ id:'ck' + i, to:{ x:PL.x - 100 + i * 50, y:PL.y + 6 - (i % 2) * 18 }, onPlace: put(i) })), 'n_count');
      await E.say('e_five');
      await tip(E);
      await ask(E, 'cntPick', ['c4', 'c5', 'c6'], [num(4, 'four'), num(5, 'five'), num(6, 'six')], 'c5', 'n_which');
      await E.say('n_yes');
      await finish(E, 'Counting Star');
    }
  });

  /* ================= 194 Coin Detective ================= */
  const CN = [[450, 1, 'penny'], [560, 5, 'nickel'], [670, 10, 'dime'], [790, 25, 'quarter']];
  EPISODES.push({ n:194, season:17, title:'Coin Detective', icon:'🪙', setting:'Corner market',
    tip:'Coins are not toys for little mouths. Keep coins away from babies, who can choke.',
    grown:'US coins are tricky because size does not match value: the dime (10 cents) is smaller than the penny (1 cent) and the nickel (5 cents). Children learn coins by color, size and name before value.',
    scene: () => shop(
      CN.map(([x, v, l]) => spot(x, 360, 100, 100) + txt(x, 440, l, 17, '#24324A', 700)).join('') +
      coin('k25', 25, 450, 545) + coin('k1', 1, 560, 545) + coin('k10', 10, 670, 545) + coin('k5', 5, 790, 545)),
    async run(E){
      crew(E, 'orion');
      await opener(E, 194, 'Coin Detective');
      await E.drag(CN.map(([x, v]) => ({ id:'k' + v, to:{ x, y:360 } })), 'o_sort');
      E.sfx.bell();
      await E.say('e_coins');
      await tip(E);
      await ask(E, 'coinPick', ['p1', 'p10', 'p25'], [`<circle cx="38" cy="48" r="22" fill="#C8743C" stroke="#9A5428" stroke-width="3"/>${label(38, 112, 'penny 1¢')}`, `<circle cx="38" cy="48" r="20" fill="#D5DAE1" stroke="#868E96" stroke-width="3"/>${label(38, 112, 'dime 10¢')}`, `<circle cx="38" cy="48" r="28" fill="#D5DAE1" stroke="#868E96" stroke-width="3"/>${label(38, 112, 'quarter 25¢')}`], 'p25', 'o_which');
      await E.say('o_yes');
      await finish(E, 'Coin Detective');
    }
  });

  /* ================= 195 Lemonade Stand ================= */
  EPISODES.push({ n:195, season:17, title:'The Lemonade Stand', icon:'🍋', setting:'Corner market',
    tip:'Only run a stand with a grown-up right there, and never go anywhere with a stranger.',
    grown:'A lemonade stand teaches the basics of business: you make something people want, set a price, and count the money that comes in. Price times cups sold equals money earned. Real stands also have costs (lemons, sugar, cups) that come out of the earnings, which is a great next conversation.',
    scene: () => shop(
      `<rect x="380" y="270" width="200" height="56" rx="10" fill="#FFD43B"/>${txt(480, 308, 'LEMONADE 25¢', 20, '#24324A', 700)}` +
      pic('pitcher', 470, B('pitcher', 110, TOP), 110) + pic('register', 800, B('register', 120, TOP), 120) + board('sold', 640, 330, '0 cups', 22) +
      [0,1,2].map(i => img('lc' + i, 'lemonCup', 570 + i * 70, 540, 62)).join('') +
      spot(800, 500, 130, 70) + `<g id="money">${txt(800, 438, '0¢', 26, '#2B8A3E', 700)}</g>`),
    async run(E){
      crew(E, 'baba');
      await opener(E, 195, 'The Lemonade Stand');
      let sold = 0;
      await E.drag([0,1,2].map(i => ({ id:'lc' + i, to:{ x:800, y:500 }, onPlace: async () => { hide(E, 'lc' + i); sold++; setT(E, 'soldT', sold + (sold === 1 ? ' cup' : ' cups')); E.node('money').querySelector('text').textContent = (sold * 25) + '¢'; E.sfx.bell(); } })), 'b_sell');
      await E.say('e_sold');
      await tip(E);
      await ask(E, 'lemPick', ['m50', 'm75', 'm100'], [num('50¢', ''), num('75¢', ''), num('$1', '')], 'm75', 'b_which');
      await E.say('b_yes');
      await finish(E, 'Shop Keeper');
    }
  });

  /* ================= 196 Save, Spend, Share ================= */
  const JR = [[460, 'save', '#69DB7C'], [610, 'spend', '#74C0FC'], [760, 'share', '#F783AC']];
  EPISODES.push({ n:196, season:17, title:'Save, Spend, Share', icon:'🐷', setting:'Corner market',
    tip:'Your money is yours. Never give money or your bank card number to strangers, online or in person.',
    grown:'Splitting money into three jars, save, spend and share, teaches young children that money has choices and that waiting can pay off. The save jar grows toward a bigger goal, the spend jar is for small wants now, and the share jar is for giving to others.',
    scene: () => shop(
      JR.map(([x, l, c]) => pic('glassJar', x, B('glassJar', 100, TOP - 4), 100) + `<rect x="${x - 44}" y="${TOP - 70}" width="88" height="26" rx="8" fill="${c}"/>${txt(x, TOP - 51, l, 16, '#24324A', 700)}` + `<g id="in${l}" style="opacity:0">${[0,1].map(k => coin('', 25, x - 14 + k * 26, TOP - 30)).join('')}</g>`).join('') +
      `<g id="pig" style="opacity:0">${pic('piggy', 460, 330, 110)}</g>` +
      [0,1,2].map(i => coin('j' + i, 25, 480 + i * 100, 340)).join('')),
    async run(E){
      crew(E, 'myra');
      await opener(E, 196, 'Save, Spend, Share');
      const into = l => async () => { E.sfx.click(); fade(E, 'in' + l, 1, 300); };
      await E.drag([{ id:'j0', to:{ x:JR[0][0], y:TOP - 80 }, onPlace: async () => { hide(E, 'j0'); await into('save')(); } }, { id:'j1', to:{ x:JR[1][0], y:TOP - 80 }, onPlace: async () => { hide(E, 'j1'); await into('spend')(); } }, { id:'j2', to:{ x:JR[2][0], y:TOP - 80 }, onPlace: async () => { hide(E, 'j2'); await into('share')(); } }], 'm_split');
      await E.say('e_jars');
      await tip(E);
      fade(E, 'pig', 1, 400);
      await ask(E, 'jarPick', ['jSave', 'jSpend', 'jShare'], [emo('🐷', 'save'), emo('🛍️', 'spend'), emo('🤝', 'share')], 'jSave', 'm_which');
      await E.say('m_yes');
      await finish(E, 'Smart Saver');
    }
  });
  function emo(e, lbl){ return `<text x="38" y="66" font-size="44" text-anchor="middle">${e}</text>${label(38, 112, lbl)}`; }

  /* ================= 197 Heavy or Light ================= */
  const BAL = { x:600, y:430 };
  const balance = () => `<g id="bal"><path d="M${BAL.x} ${BAL.y} V${TOP - 4}" stroke="#868E96" stroke-width="10"/><rect x="${BAL.x - 50}" y="${TOP - 14}" width="100" height="14" rx="6" fill="#868E96"/><path d="M${BAL.x - 16} ${BAL.y - 6} l16 -20 l16 20z" fill="#495057"/>` +
    `<g id="beam"><rect x="${BAL.x - 170}" y="${BAL.y - 30}" width="340" height="10" rx="5" fill="#495057"/>` +
    `<g id="panL"><path d="M${BAL.x - 165} ${BAL.y - 25} V${BAL.y + 30}" stroke="#ADB5BD" stroke-width="3"/><path d="M${BAL.x - 215} ${BAL.y + 30} h100 q-10 22 -50 22 q-40 0 -50 -22z" fill="#CED4DA"/></g>` +
    `<g id="panR"><path d="M${BAL.x + 165} ${BAL.y - 25} V${BAL.y + 30}" stroke="#ADB5BD" stroke-width="3"/><path d="M${BAL.x + 115} ${BAL.y + 30} h100 q-10 22 -50 22 q-40 0 -50 -22z" fill="#CED4DA"/></g></g></g>`;
  EPISODES.push({ n:197, season:17, title:'Heavy or Light?', icon:'⚖️', setting:'Corner market',
    tip:'Never try to lift things that are too heavy. Ask a grown-up to help.',
    grown:'A balance scale compares weight: the heavier side drops and the lighter side rises, and when both sides weigh the same the beam is level. Size can fool us: a big fluffy thing may weigh less than a small solid one.',
    scene: () => shop(balance() + img('wBall', 'redBall', 450, 340, 70) + img('wBlock', 'woodBlock', 800, 330, 70) + img('wOrange', 'orange', 820, 520, 70)),
    async run(E){
      crew(E, 'sanvi');
      await opener(E, 197, 'Heavy or Light?');
      const tilt = a => { tf(E, 'beam', `rotate(${a} ${BAL.x} ${BAL.y - 25})`); };
      await E.drag([{ id:'wOrange', to:{ x:BAL.x - 165, y:BAL.y + 14 } }, { id:'wBall', to:{ x:BAL.x + 165, y:BAL.y + 14 } }], 's_place');
      E.sfx.click();
      await tween(700, k => { const a = -10 * k; tilt(a); const d = 165 * Math.sin(a * Math.PI / 180); tf(E, 'wOrange', `translate(0 ${(-d).toFixed(1)})`); tf(E, 'wBall', `translate(0 ${d.toFixed(1)})`); });
      await E.say('e_tilt');
      await tip(E);
      await ask(E, 'wPick', ['hOrange', 'hBall'], [`${pic('orange', 50, 52, 54)}${txt(50, 118, 'orange', 15, '#24324A', 700)}`, `${pic('redBall', 50, 52, 54)}${txt(50, 118, 'ball', 15, '#24324A', 700)}`], 'hOrange', 's_which');
      await E.say('s_yes');
      await finish(E, 'Weight Wizard');
    }
  });

  /* ================= 198 Measure It ================= */
  const RL = { x0:420, y:470, unit:40 };
  EPISODES.push({ n:198, season:17, title:'Measure It!', icon:'📏', setting:'Corner market',
    tip:'Keep pencils pointing down when you walk, and never run with them.',
    grown:'Measuring starts with comparing lengths, then counting equal units laid end to end (non-standard units, like blocks or paper clips), and later rulers with inches or centimeters. The key ideas are to start at the end, leave no gaps, and use same-size units.',
    scene: () => shop(
      `<rect x="${RL.x0}" y="${RL.y + 30}" width="${RL.unit * 10}" height="34" rx="4" fill="#F4D7A1" stroke="#C69C5D" stroke-width="2"/>` +
      Array.from({length: 11}, (_, i) => `<path d="M${RL.x0 + i * RL.unit} ${RL.y + 30} v${i % 5 ? 14 : 22}" stroke="#7C5A2E" stroke-width="2"/>${txt(RL.x0 + i * RL.unit, RL.y + 82, String(i), 14, '#7C5A2E', 700)}`).join('') +
      `<path d="M${RL.x0} ${RL.y - 50} v80" stroke="#E03131" stroke-width="3" stroke-dasharray="6 4"/>` +
      `<rect id="barC" x="${RL.x0}" y="${RL.y + 14}" width="${RL.unit * 4}" height="12" rx="6" fill="#1971C2" style="opacity:0"/><rect id="barP" x="${RL.x0}" y="${RL.y + 14}" width="${RL.unit * 5}" height="12" rx="6" fill="#E67700" style="opacity:0"/>` +
      img('mCar', 'toyCar', 800, 330, 160) + img('mPencil', 'pencil', 780, 560, 200) + board('len', 470, 310, '?', 26)),
    async run(E){
      crew(E, 'kestrel');
      await opener(E, 198, 'Measure It!');
      await E.drag([{ id:'mCar', to:{ x:RL.x0 + 80, y:RL.y } }], 'k_car');
      setT(E, 'lenT', '4 long'); fade(E, 'barC', 1, 300); E.sfx.bell();
      await E.say('e_car');
      hide(E, 'mCar'); fade(E, 'barC', 0, 200);
      await E.drag([{ id:'mPencil', to:{ x:RL.x0 + 100, y:RL.y + 6 } }], 'k_pencil');
      setT(E, 'lenT', '5 long'); fade(E, 'barP', 1, 300); E.sfx.bell();
      await E.say('e_pencil');
      await tip(E);
      await ask(E, 'lenPick', ['lCar', 'lPencil'], [`${pic('toyCar', 50, 56, 80)}${txt(50, 118, 'car', 15, '#24324A', 700)}`, `${pic('pencil', 50, 56, 90)}${txt(50, 118, 'pencil', 15, '#24324A', 700)}`], 'lPencil', 'k_which');
      await E.say('k_yes');
      await finish(E, 'Measure Master');
    }
  });

  /* ================= 199 What Time Is It? ================= */
  const CK = { x:600, y:420, r:110 };
  EPISODES.push({ n:199, season:17, title:'What Time Is It?', icon:'🕒', setting:'Corner market',
    tip:'Make a bedtime and keep it. Your body loves a routine.',
    grown:'An analog clock has a short hour hand and a long minute hand. Start with o\'clock times: the long hand points straight up at 12, and the short hand points to the hour. Linking times to daily events (breakfast at 7, bedtime at 8) makes the clock meaningful.',
    scene: () => shop(
      `<circle cx="${CK.x}" cy="${CK.y}" r="${CK.r + 12}" fill="#4DABF7"/><circle cx="${CK.x}" cy="${CK.y}" r="${CK.r}" fill="#FFFFFF"/>` +
      Array.from({length: 12}, (_, i) => { const a = (i + 1) * Math.PI / 6 - Math.PI / 2; return txt(CK.x + Math.cos(a) * (CK.r - 22), CK.y + Math.sin(a) * (CK.r - 22) + 8, String(i + 1), 22, '#24324A', 700); }).join('') +
      `<g id="hourH"><path d="M${CK.x} ${CK.y} V${CK.y - 55}" stroke="#24324A" stroke-width="10" stroke-linecap="round"/></g><g id="minH"><path d="M${CK.x} ${CK.y} V${CK.y - 90}" stroke="#E03131" stroke-width="6" stroke-linecap="round"/></g><circle cx="${CK.x}" cy="${CK.y}" r="8" fill="#24324A"/>` +
      `<g id="moon" style="opacity:0">${txt(790, 320, '🌙', 50)}</g>` + `<g id="bedtime" style="opacity:0">${pic('teddySmall', 800, 480, 90)}</g>`),
    async run(E){
      crew(E, 'himu');
      await opener(E, 199, 'What Time Is It?');
      const set = h => { tf(E, 'hourH', `rotate(${(h * 30).toFixed(1)} ${CK.x} ${CK.y})`); tf(E, 'minH', `rotate(${((h % 1) * 360).toFixed(1)} ${CK.x} ${CK.y})`); };
      set(3);
      await E.say('e_three');
      await E.slider({ x:380, y:745, w:230, min:30, max:100, value:30, goal:[78, 82], color:'#1971C2', left:'3 o\'clock', right:'10', onChange: v => { set(v / 10); const k = (v - 30) / 70; E.node('moon').style.opacity = k > .6 ? (k - .6) * 2.5 : 0; } }, 'h_eight');
      set(8); fade(E, 'bedtime', 1, 400); E.sfx.bell();
      await E.say('e_bed');
      await tip(E);
      await ask(E, 'clockPick', ['tShort', 'tLong'], [two2('⬆️', 'short hand'), two2('⬆️⬆️', 'long hand')], 'tShort', 'h_which');
      await E.say('h_yes');
      await finish(E, 'Time Teller');
    }
  });

  /* ================= 200 Pattern Party ================= */
  const PAT = ['strawberry', 'orange', 'strawberry', 'orange', 'strawberry', null];
  EPISODES.push({ n:200, season:17, title:'Pattern Party', icon:'🎉', setting:'Corner market',
    tip:'Celebrate with healthy snacks, and share with friends.',
    grown:'Patterns are the foundation of algebra: spotting what repeats (red, orange, red, orange) lets children predict what comes next. Start with AB patterns, then ABB or ABC. Pattern play with fruit, beads, claps or stomps builds the habit of looking for rules.',
    scene: () => shop(
      txt(620, 300, '🎉 Episode 200! 🎉', 26, '#E03131', 700) +
      PAT.map((p, i) => p ? pic(p, 410 + i * 82, 410, 64) : spot(410 + i * 82, 410, 76, 76, '#FFF9DB')).join('') +
      img('pS', 'strawberry', 520, 540, 60) + img('pO', 'orange', 640, 540, 64) + img('pP', 'pear', 760, 540, 64)),
    async run(E){
      crew(E, 'veena');
      await opener(E, 200, 'Pattern Party');
      await E.say('e_pattern');
      await E.drag([{ id:'pO', to:{ x:410 + 5 * 82, y:410 } }], 'v_next');
      E.sfx.bell();
      await E.say('e_right');
      await tip(E);
      await ask(E, 'patPick', ['aS', 'aO', 'aP'], [card('strawberry', 40, 'strawberry'), card('orange', 44, 'orange'), card('pear', 44, 'pear')], 'aS', 'v_which');
      await E.say('v_yes');
      await finish(E, 'Pattern Pro');
    }
  });

  /* ================= 201 Add It Up ================= */
  EPISODES.push({ n:201, season:17, title:'Add It Up', icon:'➕', setting:'Corner market',
    tip:'Count slowly and touch each thing. Slow counting is smart counting.',
    grown:'Addition means putting groups together and counting the total. Young children first "count all" (1, 2, 3, then 4, 5), then learn to "count on" from the bigger number (3... 4, 5). Using real objects and fingers is exactly right at this age; memorizing facts comes later.',
    scene: () => shop(
      `<rect x="390" y="290" width="160" height="150" rx="16" fill="#E7F5FF" stroke="#74C0FC" stroke-width="3"/>` + [0,1,2].map(i => pic('toyCar', 430 + (i % 2) * 70, 330 + Math.floor(i / 2) * 60, 70)).join('') +
      txt(580, 380, '+', 50, '#1971C2', 700) +
      `<rect x="610" y="290" width="160" height="150" rx="16" fill="#E7F5FF" stroke="#74C0FC" stroke-width="3"/>` + [0,1].map(i => pic('toyCar', 650 + i * 70, 365, 70)).join('') +
      spot(580, 530, 360, 90, '#FFF9DB') + board('sum', 830, 530, '?', 28) +
      [0,1,2,3,4].map(i => `<g id="tc${i}" style="opacity:0">${pic('toyCar', 440 + i * 70, 530, 62)}</g>`).join('')),
    async run(E){
      crew(E, 'anvi');
      await opener(E, 201, 'Add It Up');
      await E.say('e_cars');
      let total = 0;
      await E.slider({ x:380, y:745, w:230, min:0, max:5, value:0, goal:[4.6, 5], color:'#2B8A3E', left:'0', right:'5', onChange: v => { const n = Math.round(v); if(n !== total){ total = n; setT(E, 'sumT', String(n)); [0,1,2,3,4].forEach(i => { E.node('tc' + i).style.opacity = i < n ? 1 : 0; }); E.tone(400 + n * 90, .2, 'sine', .25); } } }, 'n_count');
      setT(E, 'sumT', '5'); [0,1,2,3,4].forEach(i => { E.node('tc' + i).style.opacity = 1; }); E.sfx.bell();
      await E.say('e_five');
      await tip(E);
      await ask(E, 'addPick', ['s4', 's5', 's6'], [num(4, 'four'), num(5, 'five'), num(6, 'six')], 's5', 'n_which');
      await E.say('n_yes');
      await finish(E, 'Super Adder');
    }
  });

  /* ================= 202 Take Away ================= */
  EPISODES.push({ n:202, season:17, title:'Take Away', icon:'➖', setting:'Corner market',
    tip:'Share treats fairly, and say thank you when someone shares with you.',
    grown:'Subtraction starts as "take away": begin with a group, remove some, and count what is left. Acting it out (eat 2 of 5 strawberries) is far more meaningful than symbols. Later, children see subtraction as finding the difference between two groups.',
    scene: () => shop(
      `<ellipse cx="560" cy="430" rx="160" ry="50" fill="#FFFFFF" stroke="#DEE2E6" stroke-width="4"/>` +
      [0,1,2,3,4].map(i => img('st' + i, 'strawberry', 450 + i * 55, 420, 50)).join('') +
      `<g id="bowl2">${spot(800, 520, 130, 100, '#FFF0F6')}${txt(800, 590, 'for Evan', 16, '#24324A', 700)}</g>` + board('left', 470, 320, '5 left', 24)),
    async run(E){
      crew(E, 'sanvi');
      await opener(E, 202, 'Take Away');
      let left = 5;
      await E.drag([3, 4].map(i => ({ id:'st' + i, to:{ x:780 + (i - 3) * 40, y:520 }, onPlace: async () => { left--; setT(E, 'leftT', left + ' left'); E.sfx.pop(); } })), 's_take');
      await E.say('e_three');
      await tip(E);
      await ask(E, 'subPick', ['r2', 'r3', 'r5'], [num(2, 'two'), num(3, 'three'), num(5, 'five')], 'r3', 's_which');
      await E.say('s_yes');
      await finish(E, 'Take Away Star');
    }
  });

  /* ================= 203 Shapes Everywhere ================= */
  const SH = [['circle', 450], ['square', 610], ['triangle', 770]];
  EPISODES.push({ n:203, season:17, title:'Shapes Everywhere', icon:'🔺', setting:'Corner market',
    tip:'Look for shapes on your walk: circle wheels, square windows, triangle roofs!',
    grown:'Shapes are defined by their parts, not their size or color: a triangle always has three straight sides and three corners, a square has four equal sides. Children often think a tilted square is a "diamond" and not a square; turning shapes in play helps.',
    scene: () => shop(
      `<g>${spot(SH[0][1], 360, 120, 120)}<circle cx="${SH[0][1]}" cy="360" r="40" fill="none" stroke="#E03131" stroke-width="5" stroke-dasharray="7 5"/></g>` +
      `<g>${spot(SH[1][1], 360, 120, 120)}<rect x="${SH[1][1] - 38}" y="322" width="76" height="76" fill="none" stroke="#1971C2" stroke-width="5" stroke-dasharray="7 5"/></g>` +
      `<g>${spot(SH[2][1], 360, 120, 120)}<path d="M${SH[2][1]} 316 l44 80 h-88z" fill="none" stroke="#2B8A3E" stroke-width="5" stroke-dasharray="7 5"/></g>` +
      SH.map(([l, x]) => txt(x, 444, l, 17, '#24324A', 700)).join('') +
      img('shBall', 'redBall', 770, 545, 70) + img('shBlock', 'woodBlock', 450, 545, 70) +
      `<g id="shTri"><path d="M610 505 l44 80 h-88z" fill="#FFD43B" stroke="#E67700" stroke-width="4"/></g>`),
    async run(E){
      crew(E, 'baba');
      await opener(E, 203, 'Shapes Everywhere');
      await E.drag([{ id:'shBall', to:{ x:SH[0][1], y:360 } }, { id:'shBlock', to:{ x:SH[1][1], y:360 } }, { id:'shTri', to:{ x:SH[2][1], y:360 } }], 'b_match');
      E.sfx.bell();
      await E.say('e_shapes');
      await tip(E);
      await ask(E, 'shPick', ['q3', 'q4', 'q0'], [num(3, 'three'), num(4, 'four'), num(0, 'zero')], 'q3', 'b_which');
      await E.say('b_yes');
      await finish(E, 'Shape Spotter');
    }
  });

  /* ================= 204 Shopping Day Finale ================= */
  const ITEMS = [['toyCar', 50, 30], ['teddySmall', 75, 44], ['crayon', 25, 36]];
  EPISODES.push({ n:204, season:17, title:'Shopping Day', icon:'🛒', setting:'Corner market',
    tip:'Stay close to your grown-up in stores, and if you get lost, find a store worker.',
    grown:'Shopping with a set amount of money pulls together the whole season: counting, coins, adding prices and checking whether you have enough (a first budget). Giving a child a small amount to spend on a real trip, and letting them decide, teaches choices and trade-offs.',
    scene: () => shop(
      ITEMS.map(([n, p], i) => (i === 1 ? pic(n, 450 + i * 150, 330, 80) : '') + `<rect x="${415 + i * 150}" y="392" width="70" height="30" rx="8" fill="#FFD43B"/>${txt(450 + i * 150, 414, p + '¢', 17, '#24324A', 700)}`).join('') +
      board('wallet', 470, 520, 'have 75¢', 20) + pic('register', 800, B('register', 110, TOP), 110) +
      img('buyCar', 'toyCar', 450, 330, 100) + img('buyCray', 'crayon', 750, 330, 110)),
    async run(E){
      crew(E, 'kestrel');
      await opener(E, 204, 'Shopping Day');
      let spent = 0;
      const buy = (id, p) => async () => { spent += p; setT(E, 'walletT', 'have ' + (75 - spent) + '¢'); E.sfx.bell(); };
      await E.drag([{ id:'buyCar', to:{ x:800, y:470 }, onPlace: buy('buyCar', 50) }, { id:'buyCray', to:{ x:800, y:470 }, onPlace: buy('buyCray', 25) }], 'k_buy');
      await E.say('e_bought');
      await tip(E);
      await ask(E, 'budPick', ['bYes', 'bNo'], [two2('✅', 'just right'), two2('❌', 'not enough')], 'bYes', 'k_which');
      await E.say('k_yes');
      join(E, 'anvi', 470); join(E, 'sanvi', 570);
      await finish(E, 'Money Master');
    }
  });
})();
