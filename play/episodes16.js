/* Evan & Aama, Season 16: Animal Detectives (animals and plants), hands-on: drag, slide and discover */
(function(){
  const EPISODES = window.EPISODES;
  const { hide, show, txt, tray, three, two } = window.S4H;
  const { crew, join, label } = window.SPY;
  const P = {"flower":[311,308],"cardinal":[276,326],"honeycomb":[282,286],"tissue":[251,310],"penguin":[180,349],"dropRed":[109,264],"teddy":[283,333],"pillow":[343,275],"ant":[302,194],"fishbowl":[284,279],"sheep":[304,332],"sodaCan":[191,283],"bandRed":[214,104],"zipbag":[285,275],"ladybug":[222,190],"cup":[232,264],"wheel":[229,228],"appleCore":[347,288],"sugar":[221,291],"sandwich":[307,264],"mapleLeaf":[283,326],"camel":[350,324],"gearGreen":[233,234],"hen":[304,344],"emptyJar":[215,313],"bPlank":[284,116],"plasticBottle":[137,343],"cabbage":[288,291],"magnet":[210,253],"rice":[271,273],"foilBoat":[236,141],"bowl":[315,311],"pinwheel":[269,368],"router":[366,298],"kitGrey":[289,420],"basketball":[223,227],"basketRound":[420,290],"milkGlass":[212,270],"babyShoe":[181,290],"owl":[233,333],"umbrella":[112,322],"kitOrange":[257,420],"swab":[310,49],"clownfish":[253,218],"salt":[165,295],"lemon":[278,213],"soapBlue":[277,253],"sandstone":[307,240],"oil":[117,305],"bell":[169,315],"egg":[237,190],"puppy":[227,348],"squirrel":[297,325],"compass":[237,303],"bRed":[138,154],"wagonBody":[420,135],"chrysalis":[304,281],"pepper":[193,270],"foilBall":[150,148],"crate":[409,279],"pebble":[291,218],"ice":[204,240],"gearRed":[404,394],"butter":[313,142],"tennis":[217,220],"tablet":[278,350],"muddyGlass":[229,290],"butterfly":[351,237],"bouncy":[199,199],"glass":[246,302],"paste":[302,296],"pinecone":[239,296],"shell":[281,239],"binGreen":[240,334],"balloon":[275,226],"lollipop":[177,317],"polarBear":[263,339],"brush":[273,295],"dumbbell":[300,144],"gearBlue":[215,214],"bulb":[220,366],"envYellow":[245,185],"spoon":[297,235],"carrot":[99,344],"birdhouse":[290,316],"charcoal":[259,260],"paperBall":[224,220],"jar":[186,303],"heart":[195,282],"granite":[307,273],"basketSquare":[325,261],"rope":[320,300],"bat":[279,267],"envBlue":[242,184],"chick":[219,328],"binBlack":[218,335],"bArch":[237,139],"gearYellow":[295,297],"binBlue":[233,343],"popcorn":[223,224],"sticks":[166,349],"acorns":[321,316],"solar":[326,263],"clay":[183,181],"pupSpot":[265,417],"lilypad":[318,310],"thermo":[62,316],"bananaPeel":[192,308],"dropBlue":[108,264],"newspaper":[272,269],"feather":[269,299],"sandPile":[328,236],"log":[302,322],"broccoli":[260,276],"lizard":[331,290],"clock":[249,343],"pupGold":[264,420],"soda":[209,278],"snail":[320,206],"fan":[337,318],"sprout":[249,317],"tape":[309,221],"snowball":[258,259],"bPillar":[107,260],"yeast":[227,270],"eggHalf":[295,199],"sneaker":[346,232],"volcano":[282,276],"cotton":[251,249],"milk":[189,307],"bTri":[199,162],"bee":[314,249],"twigs":[192,357],"globe":[248,325],"potSoil":[270,271],"bread":[270,282],"whale":[363,216],"envRed":[282,225],"cat":[208,343],"boneLeg":[111,340],"star":[163,157],"magnifier":[316,324],"boneArm":[98,336],"frog":[282,243],"kernels":[282,263],"vinegar":[193,318],"banana":[296,284],"bYellow":[132,154],"soap":[284,191],"skull":[227,288],"grapes":[272,306],"stetho":[288,312],"penny":[120,104],"parachute":[258,138],"drumstick":[299,287],"box":[232,238],"cloud":[325,256],"wireBlue":[329,420],"cream":[177,320],"bandBlue":[219,133],"shoebox":[420,289],"wateringCan":[353,229],"grass":[350,356],"battery":[318,108],"sand":[301,254],"laptop":[420,324],"pot":[354,276],"plate":[326,326],"rabbit":[242,322],"motor":[268,336],"bandGreen":[221,129],"cow":[316,259],"gravel":[311,244],"bottles":[121,275],"dishSoap":[165,307],"nest":[333,331],"caterpillar":[339,157],"car":[420,176],"iceCream":[283,282],"choc":[172,169],"brokenToy":[332,247],"rainBoot":[296,298],"apple":[224,274],"envGreen":[248,182],"dropYellow":[109,263],"eggWhite":[223,287],"mcup":[327,268],"waterBottle":[148,350],"milkPlate":[276,276],"turtle":[333,310],"plane":[347,141],"wireRed":[349,384],"ribs":[268,284],"switch":[143,229]};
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

  /* ---------- the nature trail: a forest clearing with a field notebook feel ---------- */
  function trail(inner, opts){
    opts = opts || {};
    const trees = [[80, 300, 120], [250, 260, 90], [880, 300, 110]].map(([x, y, r]) => `<rect x="${x - 12}" y="${y}" width="24" height="${GROUND - y}" fill="#8D5B3A"/><circle cx="${x}" cy="${y}" r="${r}" fill="#5CB85C"/><circle cx="${x - r * .4}" cy="${y + 10}" r="${r * .6}" fill="#4CAE4C"/>`).join('');
    return `<defs><linearGradient id="tSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C3FAE8"/><stop offset="1" stop-color="#F4FCE3"/></linearGradient></defs>` +
      `<rect width="900" height="1000" fill="url(#tSky)"/>${trees}` +
      `<rect x="340" y="260" width="560" height="340" rx="24" fill="#FFFDF5" opacity="${opts.panel === false ? 0 : .78}" stroke="#E9D8A6" stroke-width="3"/>` +
      `<rect y="${GROUND}" width="900" height="${1000 - GROUND}" fill="#8BC34A"/><path d="M0 ${GROUND} H900" stroke="#689F38" stroke-width="5"/>` +
      Array.from({length: 22}, (_, i) => `<circle cx="${(i * 43) % 900}" cy="${GROUND + 20 + (i * 37) % 280}" r="4" fill="${['#FFF59D','#F8BBD0','#FFFFFF'][i % 3]}"/>`).join('') +
      (inner || '');
  }
  const C = '#E67700';
  const labCard = (n, title) => `<g id="labCard"><rect x="250" y="300" width="400" height="210" rx="22" fill="#FFFFFF" stroke="${C}" stroke-width="6"/>` +
    `<rect x="250" y="300" width="400" height="56" rx="22" fill="${C}"/><rect x="250" y="330" width="400" height="26" fill="${C}"/>` +
    txt(450, 340, '🔎 CASE ' + n, 28, '#FFFFFF', 700) + txt(450, 425, title, 30, '#24324A', 700) + txt(450, 470, 'Animal Detectives', 20, C, 600) + `</g>`;
  const tipCard = `<g id="tipCard"><circle cx="640" cy="420" r="92" fill="#FFF8D6" stroke="#FFC400" stroke-width="8"/><text x="640" y="452" font-size="88" text-anchor="middle">🐾</text>` +
    `<rect x="530" y="522" width="220" height="44" rx="22" fill="#FFC400"/>${txt(640, 553, 'Animal fact', 22, '#24324A', 700)}</g>`;
  const labBadge = (lbl) => `<g id="labBadge"><circle cx="450" cy="420" r="150" fill="${C}" opacity=".16"/>` +
    `<circle cx="450" cy="420" r="96" fill="#FFD43B" stroke="#B8860B" stroke-width="8"/><circle cx="450" cy="420" r="70" fill="#FFF3B0"/><text x="450" y="448" font-size="72" text-anchor="middle">🐾</text>` +
    `<rect x="210" y="560" width="480" height="56" rx="28" fill="#24324A"/>${txt(450, 597, 'DETECTIVE BADGE: ' + lbl, 21, '#FFD43B', 700)}</g>`;
  async function opener(E, n, title){ E.$('front').innerHTML = labCard(n, title); await E.say('title'); await E.say('case'); E.$('front').innerHTML = ''; }
  async function tip(E){ E.$('front').innerHTML = tipCard; E.sfx.beep(); await E.say('a_gadget'); E.$('front').innerHTML = ''; }
  async function finish(E, lbl){ await E.say('a_truth'); E.$('front').innerHTML = labBadge(lbl); E.sfx.cheer(); await E.say('a_badge'); E.$('front').innerHTML = ''; await E.say('a_super'); await E.say('a_tip'); }
  const card = (name, w, lbl) => `${pic(name, 38, 48, w)}${label(38, 112, lbl)}`;
  const emo = (e, lbl) => `<text x="38" y="66" font-size="44" text-anchor="middle">${e}</text>${label(38, 112, lbl)}`;
  const pick3 = (E, id, ids, inners) => { E.$('front').innerHTML = tray(id, 380, 800, 300, 160, three(ids, inners)); };
  const pick2 = (E, id, ids, inners) => { E.$('front').innerHTML = tray(id, 380, 800, 300, 160, two(ids, inners)); };
  const ask = async (E, id, ids, inners, right, key) => { (inners.length === 2 ? pick2 : pick3)(E, id, ids, inners); await E.choice(ids, right, key); E.$('front').innerHTML = ''; E.sfx.cheer(); };
  const spot = (x, y, w, h, col) => `<rect x="${x - w/2}" y="${y - h/2}" width="${w}" height="${h}" rx="14" fill="${col || '#FFFFFF'}" stroke="#E9B949" stroke-width="3" stroke-dasharray="8 6"/>`;
  const two2 = (e, lbl) => `${txt(50, 74, e, 46)}${txt(50, 118, lbl, 15, '#24324A', 700)}`;

  /* ================= 181 Who Lives Where? ================= */
  const HOMES = [['ocean', '#74C0FC', 450], ['desert', '#FFE8A3', 610], ['ice', '#E7F5FF', 770]];
  EPISODES.push({ n:181, season:16, title:'Who Lives Where?', icon:'🏠', setting:'Animal Detectives trail',
    tip:'Never touch or feed wild animals. Watch them quietly from far away.',
    grown:'A habitat is the place an animal lives and finds food, water and shelter. Bodies match homes: fish have gills to breathe underwater, camels store fat in their humps and can go days without drinking, and polar bears have thick fur and fat for the cold.',
    scene: () => trail(
      HOMES.map(([l, c, x]) => `<rect x="${x - 72}" y="290" width="144" height="180" rx="16" fill="${c}" stroke="#FFFFFF" stroke-width="4"/>${txt(x, 494, l, 18, '#24324A', 700)}`).join('') +
      `<path d="M378 440 q30 -14 60 0 t60 0" stroke="#FFFFFF" stroke-width="4" fill="none" opacity=".7"/><path d="M540 466 q70 -50 140 0" fill="#F4C46A"/><path d="M700 440 h140 v26 h-140z" fill="#FFFFFF"/>` +
      img('aFish', 'clownfish', 460, 560, 80) + img('aCamel', 'camel', 610, 560, 100) + img('aBear', 'polarBear', 760, 560, 70), { panel:false }),
    async run(E){
      crew(E, 'kestrel');
      await opener(E, 181, 'Who Lives Where?');
      await E.drag([{ id:'aFish', to:{ x:HOMES[0][2], y:370 } }, { id:'aCamel', to:{ x:HOMES[1][2], y:390 } }, { id:'aBear', to:{ x:HOMES[2][2], y:390 } }], 'k_home');
      E.sfx.bell();
      await E.say('e_home');
      await tip(E);
      await ask(E, 'homePick', ['hFish', 'hCamel', 'hBear'], [card('clownfish', 60, 'fish'), card('camel', 66, 'camel'), card('polarBear', 50, 'polar bear')], 'hCamel', 'k_which');
      await E.say('k_yes');
      await finish(E, 'Home Finder');
    }
  });

  /* ================= 182 Caterpillar to Butterfly ================= */
  const LC = [[470, 360, 'egg'], [630, 360, 'caterpillar'], [470, 500, 'chrysalis'], [630, 500, 'butterfly']];
  EPISODES.push({ n:182, season:16, title:'Caterpillar to Butterfly', icon:'🦋', setting:'Animal Detectives trail',
    tip:'Look at butterflies and caterpillars gently. Never squeeze them or touch their wings.',
    grown:'A butterfly changes completely as it grows (metamorphosis): a tiny egg hatches into a hungry caterpillar, which eats and grows, then forms a chrysalis. Inside, its body is rebuilt, and an adult butterfly comes out. Monarchs lay eggs only on milkweed, so planting milkweed helps them.',
    scene: () => trail(
      LC.map(([x, y, l], i) => spot(x, y, 140, 120) + txt(x, y + 82, `${i + 1}. ${l}`, 16, '#24324A', 700)).join('') +
      `<path d="M545 360 h10 M545 500 h10 M630 425 v10" stroke="#E9B949" stroke-width="5"/>` +
      img('lBut', 'butterfly', 820, 330, 110) + img('lEgg', 'eggWhite', 790, 450, 34) + img('lCat', 'caterpillar', 815, 525, 96) + img('lChr', 'chrysalis', 760, 540, 90)),
    async run(E){
      crew(E, 'anvi');
      await opener(E, 182, 'Caterpillar to Butterfly');
      await E.drag([{ id:'lEgg', to:{ x:LC[0][0], y:LC[0][1] } }, { id:'lCat', to:{ x:LC[1][0], y:LC[1][1] } }, { id:'lChr', to:{ x:LC[2][0], y:LC[2][1] } }, { id:'lBut', to:{ x:LC[3][0], y:LC[3][1] } }], 'n_order');
      E.sfx.bell();
      const b = E.node('lBut'); const base = b.getAttribute('transform') || '';
      await tween(1600, k => b.setAttribute('transform', `${base} translate(0 ${(-14 * Math.sin(k * Math.PI * 4)).toFixed(1)})`));
      await E.say('e_fly');
      await tip(E);
      await ask(E, 'lcPick', ['qEgg', 'qCat', 'qBut'], [card('eggWhite', 24, 'egg'), card('caterpillar', 60, 'caterpillar'), card('butterfly', 60, 'butterfly')], 'qCat', 'n_which');
      await E.say('n_yes');
      await finish(E, 'Life Cycle');
    }
  });

  /* ================= 183 Build a Nest ================= */
  const NS = { x:560, y:430 };
  EPISODES.push({ n:183, season:16, title:'Build a Nest', icon:'🪺', setting:'Animal Detectives trail',
    tip:'If you find a nest, look but never touch it. The parents need it to stay safe.',
    grown:'Birds build nests to keep eggs warm and safe, weaving twigs for a strong frame, then lining it with soft grass, moss or feathers. A single nest can take hundreds of trips. Parents take turns keeping eggs warm with their bodies.',
    scene: () => trail(
      `<path d="M380 470 Q560 440 780 460" stroke="#8D5B3A" stroke-width="22" stroke-linecap="round" fill="none"/>` + spot(NS.x, NS.y, 170, 110) +
      `<g id="nestDone" style="opacity:0">${pic('nest', NS.x, NS.y + 4, 170)}</g>` +
      `<g id="eggs" style="opacity:0">${[NS.x - 22, NS.x + 6, NS.x + 30].map(x => pic('eggWhite', x, NS.y - 6, 30)).join('')}</g>` +
      `<g id="bird" style="opacity:0">${pic('cardinal', 760, 340, 90)}</g>` +
      img('nTwig', 'twigs', 790, 300, 70) + img('nGrass', 'grass', 800, 450, 110) + img('nEgg', 'eggWhite', 420, 330, 36)),
    async run(E){
      crew(E, 'kestrel');
      await opener(E, 183, 'Build a Nest');
      await E.drag([{ id:'nTwig', to:{ x:NS.x, y:NS.y }, onPlace: async () => { hide(E, 'nTwig'); fade(E, 'nestDone', .55, 300); E.sfx.click(); } },
        { id:'nGrass', to:{ x:NS.x, y:NS.y }, onPlace: async () => { hide(E, 'nGrass'); fade(E, 'nestDone', 1, 300); E.sfx.click(); } }], 'k_build');
      await E.say('e_cozy');
      await E.drag([{ id:'nEgg', to:{ x:NS.x, y:NS.y - 6 }, onPlace: async () => { hide(E, 'nEgg'); fade(E, 'eggs', 1, 400); } }], 'k_eggs');
      fade(E, 'bird', 1, 500); E.sfx.bell();
      await E.say('e_bird');
      await tip(E);
      await ask(E, 'nestPick', ['wWarm', 'wToy', 'wFood'], [emo('🥚', 'keep eggs safe'), emo('🧸', 'a toy'), emo('🍔', 'store food')], 'wWarm', 'k_which');
      await E.say('k_yes');
      await finish(E, 'Nest Builder');
    }
  });

  /* ================= 184 Busy Bees ================= */
  const FL = [[450, 470, '#F783AC'], [600, 470, '#FFD43B'], [750, 470, '#B197FC']];
  const flower = (x, y, c, id) => `<g id="${id}"><path d="M${x} ${y} V${GROUND - 4}" stroke="#2F9E44" stroke-width="6"/>${[0,1,2,3,4,5].map(i => { const a = i * Math.PI / 3; return `<circle cx="${(x + 22 * Math.cos(a)).toFixed(0)}" cy="${(y + 22 * Math.sin(a)).toFixed(0)}" r="16" fill="${c}"/>`; }).join('')}<circle cx="${x}" cy="${y}" r="14" fill="#FAB005"/></g>`;
  EPISODES.push({ n:184, season:16, title:'Busy Bees', icon:'🐝', setting:'Animal Detectives trail',
    tip:'If a bee comes near, stay calm and still. Bees only sting when they feel scared.',
    grown:'Bees visit flowers to drink nectar, and fuzzy hairs on their bodies pick up pollen. Carrying pollen from flower to flower (pollination) lets plants make seeds and fruit; many of the fruits and vegetables we eat depend on it. Honeybees turn nectar into honey stored in wax honeycomb.',
    scene: () => trail(
      FL.map(([x, y, c], i) => flower(x, y, c, 'f' + i)).join('') +
      `<g id="fruit" style="opacity:0">${FL.map(([x, y]) => pic('apple', x + 34, y + 50, 40)).join('')}</g>` +
      `<g id="pollen" style="opacity:0">${FL.map(([x, y]) => [0,1,2,3].map(i => `<circle cx="${x - 10 + i * 7}" cy="${y - 26 - (i % 2) * 6}" r="3" fill="#FFD43B"/>`).join('')).join('')}</g>` +
      `<g id="beeG">${pic('bee', 400, 340, 80)}</g>` + `<g id="hc" style="opacity:0">${pic('honeycomb', 820, 340, 90)}</g>`),
    async run(E){
      crew(E, 'anvi');
      await opener(E, 184, 'Busy Bees');
      const bee = E.node('beeG');
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[92, 100], color:'#FAB005', left:'start', right:'all flowers', onChange: v => { const k = v / 100, x = 400 + k * 360, y = 340 + 110 * Math.abs(Math.sin(k * Math.PI * 3));
        bee.setAttribute('transform', `translate(${(x - 400).toFixed(0)} ${(y - 340).toFixed(0)})`); E.node('pollen').style.opacity = Math.min(1, k * 1.4); } }, 'n_fly');
      E.sfx.bell(); fade(E, 'fruit', 1, 800); fade(E, 'hc', 1, 600);
      await E.say('e_fruit');
      await tip(E);
      await ask(E, 'beePick', ['bPollen', 'bWater', 'bLeaf'], [emo('🌼', 'pollen'), emo('💧', 'water'), emo('🍃', 'leaves')], 'bPollen', 'n_which');
      await E.say('n_yes');
      await finish(E, 'Bee Buddy');
    }
  });

  /* ================= 185 Who Hatches From an Egg? ================= */
  EPISODES.push({ n:185, season:16, title:'Who Hatches From an Egg?', icon:'🐣', setting:'Animal Detectives trail',
    tip:'Wash your hands with soap after touching chickens, eggs or any farm animal.',
    grown:'Birds, most reptiles, amphibians, fish and insects hatch from eggs, while most mammals, like dogs, cats and people, grow inside their mother and are born alive. A hen keeps her eggs warm for about 21 days before chicks peck their way out.',
    scene: () => trail(
      spot(450, 380, 150, 170, '#FFF9DB') + txt(450, 490, 'from an egg', 16, '#24324A', 700) + spot(770, 380, 150, 170, '#E7F5FF') + txt(770, 490, 'born from mom', 16, '#24324A', 700) +
      `<g id="hatch">${pic('eggWhite', 610, 390, 64)}</g><g id="chickG" style="opacity:0">${pic('chick', 610, 384, 70)}</g>` +
      img('xTurtle', 'turtle', 470, 565, 76) + img('xPuppy', 'puppy', 620, 560, 56) + img('xHen', 'hen', 760, 560, 66), { panel:false }),
    async run(E){
      crew(E, 'orion');
      await opener(E, 185, 'Who Hatches From an Egg?');
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[90, 100], color:'#FFD43B', left:'day 1', right:'day 21', onChange: v => { const k = v / 100; const h = E.node('hatch');
        h.setAttribute('transform', `rotate(${(k > .5 ? Math.sin(v) * 10 * k : 0).toFixed(0)} 610 420)`); h.style.opacity = k > .9 ? 0 : 1; E.node('chickG').style.opacity = k > .9 ? 1 : 0; } }, 'o_wait');
      E.sfx.snap();
      await E.say('e_chick');
      await E.drag([{ id:'xTurtle', to:{ x:430, y:350 } }, { id:'xHen', to:{ x:470, y:410 } }, { id:'xPuppy', to:{ x:770, y:380 } }], 'o_sort');
      E.sfx.bell();
      await tip(E);
      await ask(E, 'eggPick', ['pHen', 'pPuppy'], [two2('🐔', 'hen'), two2('🐶', 'puppy')], 'pHen', 'o_which');
      await E.say('o_yes');
      await finish(E, 'Egg Expert');
    }
  });

  /* ================= 186 Food Chain ================= */
  const CH = [[440, 'sun'], [560, 'grass'], [680, 'rabbit'], [800, 'owl']];
  EPISODES.push({ n:186, season:16, title:'The Food Chain', icon:'🦉', setting:'Animal Detectives trail',
    tip:'Animals in the wild find their own food. Please do not feed wild animals.',
    grown:'All living things need energy, and a food chain shows how it passes along. Plants make their own food from sunlight. Plant eaters (herbivores) like rabbits eat plants, and meat eaters (predators) like owls eat other animals.',
    scene: () => trail(
      CH.map(([x, l], i) => spot(x, 410, 104, 120) + txt(x, 496, l, 16, '#24324A', 700) + (i < 3 ? `<path d="M${x + 54} 410 h12 l-6 -6 M${x + 66} 410 l-6 6" stroke="#E67700" stroke-width="4" fill="none"/>` : '')).join('') +
      `<g id="sunC" style="opacity:0"><circle cx="440" cy="406" r="34" fill="#FFD43B" stroke="#FAB005" stroke-width="4"/></g>` +
      img('cGrass', 'grass', 480, 565, 76) + img('cRabbit', 'rabbit', 630, 560, 64) + img('cOwl', 'owl', 780, 560, 60), { panel:false }),
    async run(E){
      crew(E, 'sanvi');
      await opener(E, 186, 'The Food Chain');
      fade(E, 'sunC', 1, 400);
      await E.say('e_sun');
      await E.drag([{ id:'cGrass', to:{ x:CH[1][0], y:404 } }, { id:'cRabbit', to:{ x:CH[2][0], y:404 } }, { id:'cOwl', to:{ x:CH[3][0], y:404 } }], 's_chain');
      E.sfx.bell();
      await E.say('e_chain');
      await tip(E);
      await ask(E, 'chainPick', ['eGrass', 'eOwl', 'eRock'], [card('grass', 56, 'grass'), card('owl', 40, 'owl'), card('granite', 50, 'rocks')], 'eGrass', 's_which');
      await E.say('s_yes');
      await finish(E, 'Food Chain');
    }
  });

  /* ================= 187 Hide and Seek Camouflage ================= */
  EPISODES.push({ n:187, season:16, title:'Hide and Seek', icon:'🦎', setting:'Animal Detectives trail',
    tip:'Look under logs and rocks only with a grown-up, and never put your hand where you cannot see.',
    grown:'Camouflage helps animals blend into their surroundings so predators (or prey) cannot spot them: green lizards and frogs disappear in leaves, snowshoe hares turn white in winter, and some animals like chameleons and octopuses can even change color.',
    scene: () => trail(
      `<rect x="380" y="290" width="200" height="200" rx="18" fill="#5CB85C"/>${Array.from({length: 14}, (_, i) => `<ellipse cx="${400 + (i * 47) % 170}" cy="${310 + (i * 61) % 170}" rx="26" ry="12" fill="#43A047" transform="rotate(${(i * 37) % 180} ${400 + (i * 47) % 170} ${310 + (i * 61) % 170})"/>`).join('')}` +
      `<rect x="640" y="290" width="200" height="200" rx="18" fill="#E7F5FF"/>${Array.from({length: 10}, (_, i) => `<circle cx="${660 + (i * 53) % 170}" cy="${310 + (i * 71) % 170}" r="${12 + i % 3 * 4}" fill="#FFFFFF"/>`).join('')}` +
      txt(480, 514, 'leafy bush', 16, '#24324A', 700) + txt(740, 514, 'snowy hill', 16, '#24324A', 700) +
      img('hLiz', 'lizard', 500, 568, 90) + img('hBear', 'polarBear', 740, 562, 64), { panel:false }),
    async run(E){
      crew(E, 'kestrel');
      await opener(E, 187, 'Hide and Seek');
      await E.drag([{ id:'hLiz', to:{ x:480, y:400 } }, { id:'hBear', to:{ x:740, y:400 } }], 'k_hide');
      const fadeTo = v => { ['hLiz', 'hBear'].forEach(id => { E.node(id).style.opacity = (1 - .7 * v / 100).toFixed(2); }); };
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[85, 100], color:'#2F9E44', left:'near', right:'far away', onChange: fadeTo }, 'k_far');
      await E.say('e_gone');
      fadeTo(0);
      await tip(E);
      await ask(E, 'camoPick', ['cGreen', 'cPink'], [two2('🟩', 'green'), two2('🩷', 'bright pink')], 'cGreen', 'k_which');
      await E.say('k_yes');
      await finish(E, 'Sharp Eyes');
    }
  });

  /* ================= 188 Day and Night Animals ================= */
  EPISODES.push({ n:188, season:16, title:'Day and Night Animals', icon:'🦇', setting:'Animal Detectives trail',
    tip:'Never touch a bat, even a sleeping one. Tell a grown-up if you find one.',
    grown:'Some animals are diurnal, active in the day and asleep at night, like squirrels, most birds and people. Others are nocturnal, waking at night: owls have huge eyes and silent wings, and bats find insects in the dark using echoes (echolocation).',
    scene: () => trail(
      `<g id="night" style="opacity:0"><rect width="900" height="${GROUND}" fill="#1B2A55" opacity=".88"/>${Array.from({length: 18}, (_, i) => `<circle cx="${(i * 53) % 900}" cy="${60 + (i * 37) % 220}" r="2.5" fill="#FFF3B0"/>`).join('')}<circle cx="800" cy="120" r="34" fill="#FFF3B0"/></g>` +
      `<g id="dayAn"><g id="sq">${pic('squirrel', 470, 470, 90)}</g><g id="crd">${pic('cardinal', 600, 380, 70)}</g></g>` +
      `<g id="nightAn" style="opacity:.15"><g id="ow">${pic('owl', 720, 440, 80)}</g><g id="bt">${pic('bat', 820, 340, 90)}</g></g>`),
    async run(E){
      crew(E, 'sanvi');
      await opener(E, 188, 'Day and Night Animals');
      await E.say('e_day');
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[90, 100], color:'#5C7CFA', left:'day', right:'night', onChange: v => { const k = v / 100;
        E.node('night').style.opacity = k; E.node('dayAn').style.opacity = 1 - .85 * k; E.node('nightAn').style.opacity = .15 + .85 * k; } }, 's_night');
      E.sfx.whoosh();
      await E.say('e_night');
      await tip(E);
      await ask(E, 'nightPick', ['nOwl', 'nSq', 'nCard'], [card('owl', 40, 'owl'), card('squirrel', 50, 'squirrel'), card('cardinal', 44, 'cardinal')], 'nOwl', 's_which');
      await E.say('s_yes');
      await finish(E, 'Night Spotter');
    }
  });

  /* ================= 189 Under the Sea ================= */
  const SEAZ = [['shallow', 340, '#A5D8FF'], ['middle', 410, '#4DABF7'], ['deep', 480, '#1864AB']];
  EPISODES.push({ n:189, season:16, title:'Under the Sea', icon:'🐋', setting:'Animal Detectives beach',
    tip:'Only swim when a grown-up is watching, and always wear a life jacket on boats.',
    grown:'The ocean covers about 70 percent of Earth. Clownfish live in warm, shallow coral reefs, sea turtles swim long distances and come ashore to lay eggs, and whales are mammals: they breathe air through a blowhole and feed their babies milk.',
    scene: () => trail(
      SEAZ.map(([l, y, c]) => `<rect x="360" y="${y - 35}" width="520" height="70" fill="${c}"/>${txt(410, y + 6, l, 15, '#FFFFFF', 700)}`).join('') +
      `<path d="M360 305 q40 -12 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t40 0" stroke="#FFFFFF" stroke-width="5" fill="none"/>` +
      img('uFish', 'clownfish', 450, 565, 70) + img('uTurt', 'turtle', 600, 565, 76) + img('uWhale', 'whale', 770, 565, 120), { panel:false }),
    async run(E){
      crew(E, 'orion');
      await opener(E, 189, 'Under the Sea');
      await E.drag([{ id:'uFish', to:{ x:560, y:SEAZ[0][1] } }, { id:'uTurt', to:{ x:680, y:SEAZ[1][1] } }, { id:'uWhale', to:{ x:740, y:SEAZ[2][1] } }], 'o_swim');
      E.sfx.bell();
      await E.say('e_sea');
      await tip(E);
      await ask(E, 'seaPick', ['wAir', 'wGills'], [two2('🫁', 'breathes air'), two2('🐟', 'breathes water')], 'wAir', 'o_which');
      await E.say('o_yes');
      await finish(E, 'Ocean Explorer');
    }
  });

  /* ================= 190 Pet Care ================= */
  const PC = [[470, 'water'], [620, 'food'], [770, 'bed']];
  EPISODES.push({ n:190, season:16, title:'Caring for Pets', icon:'🐶', setting:'Evan\'s backyard',
    tip:'Always ask the owner before petting a dog, and let it sniff your hand first.',
    grown:'Pets depend on people for fresh water, healthy food, a safe place to sleep, exercise, vet care and gentle love. Young children can help with small jobs like filling the water bowl, which builds responsibility.',
    scene: () => trail(
      PC.map(([x, l]) => spot(x, 430, 120, 100) + txt(x, 504, l, 16, '#24324A', 700)).join('') +
      `<g id="petHappy">${pic('puppy', 840, 350, 70)}</g><g id="heart" style="opacity:0">${txt(790, 320, '💛', 30)}</g>` +
      img('pWater', 'cup', 770, 568, 40) + img('pFood', 'kernels', 620, 568, 64) + img('pBed', 'pillow', 470, 568, 84), { panel:false }),
    async run(E){
      crew(E, 'anvi');
      await opener(E, 190, 'Caring for Pets');
      await E.drag([{ id:'pWater', to:{ x:PC[0][0], y:430 } }, { id:'pFood', to:{ x:PC[1][0], y:430 } }, { id:'pBed', to:{ x:PC[2][0], y:430 } }], 'n_care');
      fade(E, 'heart', 1, 500); E.sfx.bell();
      const p = E.node('petHappy'); await tween(1200, k => p.setAttribute('transform', `translate(0 ${(-16 * Math.abs(Math.sin(k * Math.PI * 3))).toFixed(0)})`));
      await E.say('e_wag');
      await tip(E);
      await ask(E, 'petPick', ['aAsk', 'aGrab', 'aRun'], [emo('🙋', 'ask first'), emo('🤲', 'grab it'), emo('🏃', 'chase it')], 'aAsk', 'n_which');
      await E.say('n_yes');
      await finish(E, 'Pet Pal');
    }
  });

  /* ================= 191 Tiny Garden Bugs ================= */
  EPISODES.push({ n:191, season:16, title:'Tiny Garden Bugs', icon:'🐞', setting:'Animal Detectives trail',
    tip:'Look at bugs with your eyes and a magnifier. Some bugs bite or sting, so do not pick them up.',
    grown:'Insects have six legs and three body parts (head, thorax, abdomen); spiders have eight legs, so they are not insects. Many garden creatures are helpers: ladybugs eat aphids that harm plants, ants clean up crumbs and spread seeds, and snails and worms break down dead leaves.',
    scene: () => trail(
      `<g id="magG">${pic('magnifier', 820, 340, 110)}</g>` +
      `<g id="bugs"><g id="bLady">${pic('ladybug', 450, 520, 84)}</g><g id="bAnt">${pic('ant', 590, 535, 80)}</g><g id="bSnail">${pic('snail', 740, 520, 110)}</g></g>` +
      `<g id="zoomL" style="opacity:0"><circle cx="450" cy="380" r="70" fill="#FFFFFF" stroke="#868E96" stroke-width="6"/>${pic('ladybug', 450, 380, 110)}${txt(450, 480, '6 legs!', 18, '#C92A2A', 700)}</g>`),
    async run(E){
      crew(E, 'sanvi');
      await opener(E, 191, 'Tiny Garden Bugs');
      await E.say('e_bugs');
      await E.drag([{ id:'magG', to:{ x:450, y:500 } }], 's_look');
      hide(E, 'magG'); fade(E, 'zoomL', 1, 400); E.sfx.pop();
      await E.say('e_legs');
      await tip(E);
      await ask(E, 'bugPick', ['l6', 'l8', 'l2'], [emo('6️⃣', 'six legs'), emo('8️⃣', 'eight legs'), emo('2️⃣', 'two legs')], 'l6', 's_which');
      await E.say('s_yes');
      await finish(E, 'Bug Detective');
    }
  });

  /* ================= 192 Animal Detective Finale ================= */
  const FN = [[450, 'feathers', 'cardinal', 70], [600, 'fur', 'rabbit', 64], [750, 'scales', 'clownfish', 76]];
  EPISODES.push({ n:192, season:16, title:'Detective Finale', icon:'🔍', setting:'Animal Detectives trail',
    tip:'Be kind to every animal, big or small. Look, learn and leave them be.',
    grown:'Scientists group animals by their features: birds have feathers, mammals have fur or hair and feed babies milk, fish have scales and gills, reptiles have dry scales, and insects have six legs. Sorting by covering is a first step toward classification.',
    scene: () => trail(
      FN.map(([x, l]) => spot(x, 400, 130, 140) + txt(x, 494, l, 17, '#24324A', 700)).join('') +
      FN.map(([x, l, a, w], i) => img('fn' + i, a, [760, 450, 610][i], 565, w * .85)).join('') +
      `<g id="stars" style="opacity:0">${pic('star', 830, 300, 56)}</g>`, { panel:false }),
    async run(E){
      crew(E, 'orion');
      await opener(E, 192, 'Detective Finale');
      await E.drag(FN.map(([x], i) => ({ id:'fn' + i, to:{ x, y:395 } })), 'o_sort');
      fade(E, 'stars', 1, 500); E.sfx.bell();
      await E.say('e_all');
      await tip(E);
      await ask(E, 'fnPick', ['zFeather', 'zFur', 'zScale'], [emo('🪶', 'feathers'), emo('🐻', 'fur'), emo('🐟', 'scales')], 'zFeather', 'o_which');
      await E.say('o_yes');
      join(E, 'kestrel', 470); join(E, 'anvi', 570);
      await finish(E, 'Master Detective');
    }
  });
})();
