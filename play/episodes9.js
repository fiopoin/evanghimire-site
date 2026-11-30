/* Evan & Aama, Season 9: Time Gate Rome */
(function(){
  const EPISODES = window.EPISODES;
  const { moveTo, hide, show, txt, tray, three } = window.S4H;
  const { caseFile, badge, opener, gadgetLine, finish, crew, join, leave, trade, yard, label } = window.SPY;
  const hit = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#000" opacity="0"/>`;
  const big = (x, y, s, c, sz) => txt(x, y, s, sz || 40, c || '#24324A', 700);
  const romeSky = () => `<defs><linearGradient id="rsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8EC9EE"/><stop offset="1" stop-color="#FBE9C8"/></linearGradient></defs><rect width="900" height="1000" fill="url(#rsky)"/><circle cx="130" cy="300" r="38" fill="#FFD43B"/>`;
  const paving = (y) => `<rect y="${y}" width="900" height="${1000 - y}" fill="#D9C7A3"/>` +
    Array.from({length: 7}, (_, r) => Array.from({length: 10}, (_, c) => `<rect x="${c*96 + (r%2)*48 - 40}" y="${y + 8 + r*58}" width="88" height="50" rx="8" fill="#CDB892" stroke="#B9A27A" stroke-width="2"/>`).join('')).join('');
  const column = (x, y, h) => `<g><rect x="${x - 20}" y="${y}" width="40" height="${h}" fill="#F1E6D0"/>${[ -12, -4, 4, 12 ].map(d => `<path d="M${x + d} ${y} V${y + h}" stroke="#DCCDAE" stroke-width="2"/>`).join('')}<rect x="${x - 30}" y="${y - 16}" width="60" height="16" fill="#E6D8BB"/><rect x="${x - 28}" y="${y + h}" width="56" height="14" fill="#E6D8BB"/></g>`;
  const city = () => `<path d="M0 520 h120 v-70 h60 v40 h90 v-90 h70 v120 h560 V560 H0z" fill="#E8C9A0" opacity=".8"/><path d="M0 520 h900" stroke="#C9A77A" stroke-width="4"/>` +
    `<g fill="#C0362C" opacity=".75"><path d="M110 452 l70 -26 l70 26z"/><path d="M262 402 l40 -18 l40 18z"/></g>`;

  /* ================= 97 ================= */
  const gateScene = () => yard(
    `<g id="romeView" style="display:none"><clipPath id="gclip"><path d="M470 660 V430 a90 90 0 0 1 180 0 V660z"/></clipPath><g clip-path="url(#gclip)"><rect x="460" y="330" width="200" height="340" fill="#8EC9EE"/><rect x="460" y="560" width="200" height="110" fill="#D9C7A3"/>${column(510, 420, 140)}${column(610, 420, 140)}<path d="M480 420 h160 l-80 -40z" fill="#E6D8BB"/></g></g>` +
    `<g id="door"><path d="M470 660 V430 a90 90 0 0 1 180 0 V660z" fill="#6B4E3A"/><path d="M560 345 V660" stroke="#4A3524" stroke-width="5"/>${hit(470, 420, 180, 240)}</g>` +
    `<path d="M430 670 V420 a130 130 0 0 1 260 0 V670 h-40 V430 a90 90 0 0 0 -180 0 V670z" fill="#B9A27A" stroke="#8A7656" stroke-width="5"/>` +
    `<g id="dial"><circle cx="560" cy="318" r="34" fill="#E6D8BB" stroke="#8A7656" stroke-width="5"/>${txt(560, 330, 'I II III', 15, '#6B4E3A', 700)}</g>` +
    `<g id="sign"><rect x="455" y="680" width="210" height="44" rx="8" fill="#F3E2B3" stroke="#A9823A" stroke-width="3"/>${txt(560, 709, 'I = 1   II = 2   III = 3', 17, '#6B4E3A', 700)}</g>` +
    `<g id="glow" style="opacity:0"><circle cx="560" cy="520" r="160" fill="#5FF6FF" opacity=".35"/></g>`, { sunX: 160, sunY: 300 });
  EPISODES.push({ n:97, season:9, title:'Through the Time Gate', icon:'⏳', setting:"Himu's backyard, then ancient Rome",
    tip:'In a crowded place, stay together and pick a meeting spot.',
    grown:'Romans wrote numbers with letters: I is one, V is five, X is ten. Small numbers are just lines added together, so a child who can count can read I, II and III. Before any busy outing, agree on a meeting spot you can both see, like a big sign or a fountain.',
    scene: gateScene,
    async run(E){
      crew(E, 'himu');
      await opener(E, 97, 'Through the Time Gate');
      E.$('front').innerHTML = '';
      await E.say('e_key');
      await gadgetLine(E, '🧭', 'Time Compass');
      await E.tap('dial', 'h_dial'); E.sfx.click();
      await E.say('e_dial');
      await E.tap('sign', 'h_sign'); E.sfx.scan();
      await E.say('a_sign');
      await E.tap('door', 'h_door'); E.sfx.scan();
      await E.say('e_door');
      const ids = ['n1', 'n2', 'n3'];
      E.$('front').innerHTML = tray('numPick9', 380, 800, 300, 160, three(ids, [big(38, 66, 'I'), big(38, 66, 'II'), big(38, 66, 'III')]));
      await E.choice(ids, 'n3', 'h_which');
      E.$('front').innerHTML = '';
      E.node('glow').style.transition = 'opacity 1s'; E.node('glow').style.opacity = 1; E.sfx.whoosh();
      hide(E, 'door'); show(E, 'romeView');
      await E.say('h_yes');
      await E.say('e_rome');
      await finish(E, 'Time Traveler');
    }
  });

  /* ================= 98 ================= */
  const aqueduct = () => romeSky() +
    `<g id="hills"><path d="M300 420 q80 -90 170 -40 q60 -50 120 10 V460 H300z" fill="#9CBF7A"/>${hit(330, 360, 220, 80)}</g>` +
    `<path d="M0 470 q450 -40 900 0 V1000 H0z" fill="#B7CF8E"/>` +
    `<g id="arches"><rect x="380" y="380" width="400" height="190" fill="#D9B98A"/>${[0,1,2,3,4].map(i => `<path d="M${392 + i*78} 570 V470 a28 28 0 0 1 56 0 V570z" fill="#B7CF8E"/>`).join('')}${[0,1,2,3,4,5,6,7,8,9].map(i => `<path d="M${388 + i*40} 402 a14 14 0 0 1 28 0" stroke="#C49E6C" stroke-width="3" fill="none"/>`).join('')}</g>` +
    `<g id="channel"><rect x="372" y="360" width="416" height="22" fill="#C49E6C"/><rect x="376" y="364" width="408" height="10" fill="#5AA9D6"/><g id="flow" stroke="#FFFFFF" stroke-width="3">${[0,1,2,3,4,5,6].map(i => `<path d="M${390 + i*58} 369 h18"/>`).join('')}</g>${hit(372, 340, 416, 46)}</g>` +
    `<g><path d="M640 660 h120 v-30 h-120z" fill="#E6D8BB"/><path d="M700 630 V590" stroke="#C49E6C" stroke-width="10"/><path d="M700 590 q16 -20 30 10 M700 590 q-16 -20 -30 10" stroke="#5AA9D6" stroke-width="5" fill="none"/></g>`;
  EPISODES.push({ n:98, season:9, title:'The Water Bridge', icon:'🌉', setting:'A Roman aqueduct',
    tip:'Stay away from drains, canals and fast water.',
    grown:'Roman aqueducts carried spring water many miles into cities using only gravity. Engineers kept a tiny, steady downward slope the whole way, building arches where the land dipped. Fast-moving water in drains, canals and floods is far stronger than it looks, so kids should stay well back from it.',
    scene: aqueduct,
    async run(E){
      crew(E, 'kestrel');
      await opener(E, 98, 'The Water Bridge');
      E.$('front').innerHTML = '';
      await E.say('e_drink');
      await gadgetLine(E, '💧', 'Water Tracker');
      await E.tap('arches', 'k_arch'); E.sfx.scan();
      await E.say('e_arch');
      await E.tap('channel', 'k_top'); E.sfx.glug();
      join(E, 'orion', 470);
      await E.say('o_top');
      await leave(E, 'orion');
      await E.tap('hills', 'k_hill'); E.sfx.scan();
      await E.say('a_hill');
      const ids = ['slUp', 'slFlat', 'slDown'];
      const slope = (y1, y2) => `<path d="M8 ${y1} L68 ${y2}" stroke="#C49E6C" stroke-width="8" stroke-linecap="round"/><path d="M8 ${y1 - 8} L68 ${y2 - 8}" stroke="#5AA9D6" stroke-width="4"/><path d="M60 ${y2 - 18} l10 0 l-5 6z" fill="#B3261E"/>`;
      E.$('front').innerHTML = tray('slopePick', 380, 800, 300, 160, three(ids, [
        `${slope(76, 30)}${label(38, 112, 'uphill')}`, `${slope(54, 54)}${label(38, 112, 'flat')}`, `${slope(36, 60)}${label(38, 112, 'downhill')}`]));
      await E.choice(ids, 'slDown', 'k_which');
      E.$('front').innerHTML = '';
      E.node('flow').style.animation = 'flow9 1s linear infinite'; E.sfx.glug();
      await E.say('k_yes');
      join(E, 'orion', 470);
      await finish(E, 'Aqueduct');
      E.node('flow').style.animation = '';
    }
  });

  /* ================= 99 ================= */
  const bread = (kind, x, y) => kind === 'round' ? `<ellipse cx="${x}" cy="${y}" rx="34" ry="22" fill="#C98E5B"/><path d="M${x - 18} ${y - 6} l36 0 M${x - 12} ${y + 4} l24 0" stroke="#A96D3B" stroke-width="3"/>`
    : kind === 'long' ? `<rect x="${x - 44}" y="${y - 14}" width="88" height="28" rx="14" fill="#D9A066"/><path d="M${x - 24} ${y - 8} l8 12 M${x} ${y - 8} l8 12 M${x + 24} ${y - 8} l8 12" stroke="#A96D3B" stroke-width="3"/>`
    : `<path d="M${x - 36} ${y} q18 -26 36 0 q18 -26 36 0 q-18 26 -36 0 q-18 26 -36 0z" fill="#E0B070" stroke="#A96D3B" stroke-width="3"/>`;
  const tag = (id, x, y, s) => `<g id="${id}"><rect x="${x - 34}" y="${y}" width="68" height="40" rx="6" fill="#FFF8E6" stroke="#A9823A" stroke-width="3"/>${txt(x, y + 30, s, 26, '#B3261E', 700)}</g>`;
  const market = () => romeSky() + city() + paving(560) +
    `<rect x="390" y="330" width="340" height="250" fill="#B07F4F"/><path d="M370 330 h380 l-20 -50 h-340z" fill="#C0362C"/>${[0,1,2,3,4,5].map(i => `<path d="M${380 + i*64} 330 q32 26 64 0" fill="#F3E2B3"/>`).join('')}` +
    `<rect x="400" y="470" width="320" height="18" fill="#8A5A33"/>` + bread('round', 450, 450) + bread('long', 560, 452) + bread('braid', 670, 452) +
    tag('tagV', 450, 500, 'V') + tag('tagVI', 560, 500, 'VI') + tag('tagIV', 670, 500, 'IV');
  EPISODES.push({ n:99, season:9, title:'The Roman Market', icon:'🥖', setting:'A market in ancient Rome',
    tip:'At a market, stay with your grown-up. Only take things after a grown-up pays.',
    grown:'Roman numerals use letters (I = 1, V = 5, X = 10) and position: a smaller numeral after a bigger one adds (VI = 6), and before it subtracts (IV = 4). Spotting them on clocks, buildings and book chapters makes a fun scavenger hunt. Markets are a good place to practice the rule that grown-ups handle money and paying.',
    scene: market,
    async run(E){
      crew(E, 'himu');
      await opener(E, 99, 'The Roman Market');
      E.$('front').innerHTML = '';
      await E.say('e_smell');
      await gadgetLine(E, '🔢', 'Number Lens');
      await E.tap('tagV', 'h_v'); E.sfx.scan();
      await E.say('a_v');
      await E.tap('tagVI', 'h_vi'); E.sfx.scan();
      await E.say('e_vi');
      await E.tap('tagIV', 'h_iv'); E.sfx.scan();
      await E.say('a_iv');
      const ids = ['bRound', 'bLong', 'bBraid'];
      E.$('front').innerHTML = tray('breadPick', 380, 800, 300, 160, three(ids, [
        `<g transform="translate(38 46) scale(.8) translate(-38 -46)">${bread('round', 38, 46)}</g>${label(38, 112, 'round')}`,
        `<g transform="translate(38 46) scale(.7) translate(-38 -46)">${bread('long', 38, 46)}</g>${label(38, 112, 'long')}`,
        `<g transform="translate(38 46) scale(.8) translate(-38 -46)">${bread('braid', 38, 46)}</g>${label(38, 112, 'braid')}`]));
      await E.choice(ids, 'bRound', 'h_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('h_yes');
      await E.say('e_pay');
      await finish(E, 'Roman Numbers');
    }
  });

  /* ================= 100 ================= */
  const archStones = (side) => Array.from({length: 4}, (_, i) => {
    const a = (side === 'L' ? 180 - i*22 : i*22) * Math.PI / 180, cx = 560 + 120*Math.cos(a), cy = 600 - 120*Math.sin(a), rot = (side === 'L' ? 90 - (180 - i*22) : 90 - i*22);
    return `<rect x="${cx - 24}" y="${cy - 18}" width="48" height="36" rx="4" fill="#D9C7A3" stroke="#9A8460" stroke-width="3" transform="rotate(${-rot} ${cx} ${cy})"/>`; }).join('');
  const archScene = () => romeSky() + city() + paving(640) +
    `<rect x="410" y="600" width="60" height="60" fill="#CDB892" stroke="#9A8460" stroke-width="3"/><rect x="650" y="600" width="60" height="60" fill="#CDB892" stroke="#9A8460" stroke-width="3"/>` +
    `<g id="leftS">${archStones('L')}${hit(420, 470, 90, 140)}</g><g id="rightS">${archStones('R')}${hit(610, 470, 90, 140)}</g>` +
    `<g id="gap"><path d="M542 462 h36 l-6 34 h-24z" fill="none" stroke="#B3261E" stroke-width="3" stroke-dasharray="6 5"/>${hit(530, 450, 60, 54)}</g>` +
    `<g id="keystone" style="display:none"><path d="M538 458 h44 l-8 40 h-28z" fill="#E8C77A" stroke="#9A8460" stroke-width="3"/></g>` +
    `<g id="cart" style="display:none" transform="translate(470 456)"><rect x="0" y="-36" width="70" height="30" rx="4" fill="#8A5A33"/><circle cx="14" cy="-4" r="9" fill="#4A3524"/><circle cx="56" cy="-4" r="9" fill="#4A3524"/></g>`;
  EPISODES.push({ n:100, season:9, title:'The Magic Stone', icon:'🏛️', setting:'A Roman building site',
    tip:'Never climb on old walls, ruins or building sites.',
    grown:'In an arch, each wedge-shaped stone presses on its neighbors, turning the weight above into a sideways push that travels down into the supports. The top wedge, the keystone, is the last stone placed and locks the arch. Romans used arches for bridges, aqueducts and the Colosseum, and many still stand after 2,000 years.',
    scene: archScene,
    async run(E){
      crew(E, 'orion');
      await opener(E, 100, 'The Magic Stone');
      E.$('front').innerHTML = '';
      await E.say('e_hundred');
      await gadgetLine(E, '🏗️', 'Builder Scanner');
      await E.tap('leftS', 'o_left'); E.sfx.scan();
      await E.say('e_lean');
      await E.tap('rightS', 'o_right'); E.sfx.scan();
      join(E, 'kestrel', 470);
      await E.say('k_lean');
      await leave(E, 'kestrel');
      await E.tap('gap', 'o_gap'); E.sfx.scan();
      await E.say('e_gap');
      const ids = ['sWedge', 'sSquare', 'sBall'];
      E.$('front').innerHTML = tray('stonePick', 380, 800, 300, 160, three(ids, [
        `<path d="M14 30 h48 l-10 46 h-28z" fill="#E8C77A" stroke="#9A8460" stroke-width="3"/>${label(38, 112, 'wedge')}`,
        `<rect x="16" y="30" width="44" height="44" fill="#D9C7A3" stroke="#9A8460" stroke-width="3"/>${label(38, 112, 'square')}`,
        `<circle cx="38" cy="52" r="24" fill="#D9C7A3" stroke="#9A8460" stroke-width="3"/>${label(38, 112, 'ball')}`]));
      await E.choice(ids, 'sWedge', 'o_which');
      E.$('front').innerHTML = '';
      hide(E, 'gap'); show(E, 'keystone'); E.sfx.snap();
      await E.say('o_yes');
      show(E, 'cart'); E.sfx.vroom(); moveTo(E, 'cart', 110, 0, 1800);
      await E.say('e_strong');
      join(E, 'kestrel', 470);
      await finish(E, 'Keystone');
    }
  });

  /* ================= 101 ================= */
  const roadScene = () => romeSky() + `<path d="M0 470 q450 -40 900 0 V1000 H0z" fill="#B7CF8E"/>` +
    `<path d="M380 470 L520 300 H600 L740 470z" fill="#CDB892"/>${column(420, 380, 90)}` +
    `<rect x="390" y="470" width="340" height="190" fill="#FFF8E6" stroke="#8A7656" stroke-width="4"/>` +
    `<g id="lBottom"><rect x="396" y="590" width="328" height="64" fill="#8A7656"/>${[0,1,2,3,4,5,6].map(i => `<ellipse cx="${420 + i*46}" cy="622" rx="20" ry="18" fill="#6E5E44"/>`).join('')}</g>` +
    `<g id="lMiddle"><rect x="396" y="530" width="328" height="60" fill="#B9A27A"/>${Array.from({length: 30}, (_, i) => `<circle cx="${404 + (i*37)%312}" cy="${540 + (i*13)%42}" r="4" fill="#8A7656"/>`).join('')}</g>` +
    `<g id="lTop"><path d="M396 530 q164 -44 328 0z" fill="#D9C7A3"/><path d="M396 530 q164 -44 328 0" stroke="#8A7656" stroke-width="3" fill="none"/>${hit(396, 490, 328, 40)}</g>` +
    `<g id="topStones" style="display:none">${[0,1,2,3,4,5].map(i => `<rect x="${404 + i*54}" y="${500 + Math.abs(i - 2.5)*6}" width="50" height="22" rx="5" fill="#9AA5B4" stroke="#6E747C" stroke-width="2"/>`).join('')}</g>`;
  EPISODES.push({ n:101, season:9, title:'All Roads Lead to Rome', icon:'🛣️', setting:'A Roman road',
    tip:'Walk on the side of the road. Stop, look and listen before you cross.',
    grown:'Roman roads were built in layers: big stones for a firm base, gravel to let rain drain away, and tight-fitting paving stones on top, with a curved crown so water ran off to ditches at the sides. Modern roads still follow the same idea. Practice stop, look, listen at every crossing, holding hands.',
    scene: roadScene,
    async run(E){
      crew(E, 'kestrel');
      await opener(E, 101, 'All Roads Lead to Rome');
      E.$('front').innerHTML = '';
      await E.say('e_bumpy');
      await gadgetLine(E, '🔬', 'Layer Scanner');
      await E.tap('lBottom', 'k_bottom'); E.sfx.scan();
      await E.say('e_bottom');
      await E.tap('lMiddle', 'k_middle'); E.sfx.scan();
      join(E, 'orion', 470);
      await E.say('o_middle');
      await leave(E, 'orion');
      await E.tap('lTop', 'k_curve'); E.sfx.scan();
      await E.say('e_curve');
      const ids = ['tFlat', 'tSand', 'tMud'];
      E.$('front').innerHTML = tray('topPick', 380, 800, 300, 160, three(ids, [
        `${[0,1,2].map(i => `<rect x="${6 + i*22}" y="44" width="20" height="16" rx="3" fill="#9AA5B4" stroke="#6E747C" stroke-width="2"/>`).join('')}${label(38, 112, 'flat stones')}`,
        `<path d="M6 70 q32 -30 64 0z" fill="#F1D9A6"/>${label(38, 112, 'sand')}`,
        `<ellipse cx="38" cy="58" rx="30" ry="14" fill="#6B4E2E"/>${label(38, 112, 'mud')}`]));
      await E.choice(ids, 'tFlat', 'k_which');
      E.$('front').innerHTML = '';
      show(E, 'topStones'); E.sfx.snap();
      await E.say('k_yes');
      join(E, 'orion', 470);
      await finish(E, 'Road Builder');
    }
  });

  /* ================= 102 ================= */
  const colosseum = () => romeSky() + paving(640) +
    `<path d="M370 640 V340 q190 -70 400 0 V640z" fill="#E3C79C" stroke="#B9965F" stroke-width="5"/>` +
    [380, 460, 540].map((y, r) => Array.from({length: 6}, (_, i) => `<path d="M${392 + i*62} ${y + 70} V${y + 26} a20 20 0 0 1 40 0 V${y + 70}z" fill="#8A6A44"/>`).join('')).join('') +
    `<g id="poles">${[0,1,2,3,4,5,6].map(i => `<path d="M${380 + i*62} ${338 - Math.sin(i/6*Math.PI)*26} v-50" stroke="#6B4E3A" stroke-width="5"/>`).join('')}${hit(370, 260, 400, 70)}</g>` +
    `<g id="cloth"><path d="M380 290 Q470 250 560 280 L560 300 Q470 280 380 320z" fill="#F3E2B3" opacity=".95"/></g>` +
    `<g id="shadeSeats"><rect x="380" y="380" width="180" height="250" fill="#24324A" opacity=".18"/><rect id="coolGlow" x="380" y="380" width="180" height="250" fill="#2F6FD6" opacity="0"/></g>` +
    `<g id="sunSeats"><rect x="580" y="380" width="180" height="250" fill="#FFD43B" opacity=".12"/><rect id="hotGlow" x="580" y="380" width="180" height="250" fill="#E53935" opacity="0"/></g>`;
  EPISODES.push({ n:102, season:9, title:'The Giant Sun Shade', icon:'⛱️', setting:'The Colosseum',
    tip:'On hot days, rest in the shade, wear a hat, and drink water often.',
    grown:'The Colosseum had a huge retractable awning, the velarium, rigged on wooden masts around the top and reportedly worked by sailors from the Roman navy. Shade blocks direct sunlight, which can make the air feel much cooler. Hats, shade breaks and frequent water are the simplest ways to prevent heat illness in children.',
    scene: colosseum,
    async run(E){
      crew(E, 'himu');
      await opener(E, 102, 'The Giant Sun Shade');
      E.$('front').innerHTML = '';
      await E.say('e_big');
      await gadgetLine(E, '🌡️', 'Heat Spotter');
      await E.tap('sunSeats', 'h_seats');
      E.node('hotGlow').setAttribute('opacity', '.45'); E.sfx.scan();
      await E.say('e_hot');
      await E.tap('poles', 'h_poles'); E.sfx.scan();
      await E.say('a_poles');
      await E.tap('shadeSeats', 'h_shade');
      E.node('coolGlow').setAttribute('opacity', '.4'); E.sfx.scan();
      await E.say('e_cool');
      const ids = ['cShade', 'cFire', 'cSnow'];
      E.$('front').innerHTML = tray('coolPick', 380, 800, 300, 160, three(ids, [
        `<path d="M8 40 q30 -26 60 0z" fill="#F3E2B3" stroke="#A9823A" stroke-width="2"/><path d="M38 40 V80" stroke="#6B4E3A" stroke-width="4"/>${label(38, 112, 'shade')}`,
        `<path d="M38 80 q-26 -10 -10 -40 q4 14 10 6 q-2 -20 10 -30 q20 30 6 64z" fill="#FF7A45"/>${label(38, 112, 'fire')}`,
        `<path d="M38 24 V80 M14 38 L62 66 M14 66 L62 38" stroke="#8FCBF2" stroke-width="5"/>${label(38, 112, 'snow')}`]));
      await E.choice(ids, 'cShade', 'h_which');
      E.$('front').innerHTML = '';
      E.sfx.whoosh(); E.node('cloth').querySelector('path').setAttribute('d', 'M380 290 Q570 240 760 290 L760 320 Q570 270 380 320z');
      E.node('hotGlow').setAttribute('opacity', '0');
      await E.say('h_yes');
      await finish(E, 'Shade Maker');
    }
  });

  /* ================= 103 ================= */
  const C = ['#2F6FD6', '#FFFFFF'];
  const mosaicScene = () => romeSky() + city() + paving(560) +
    `<rect x="400" y="370" width="320" height="200" rx="10" fill="#E6D8BB" stroke="#9A8460" stroke-width="5"/>` +
    `<g id="mRow1">${[0,1,2,3].map(i => `<rect x="${420 + i*72}" y="390" width="64" height="70" rx="4" fill="${C[i%2]}" stroke="#9A8460" stroke-width="3"/>`).join('')}</g>` +
    `<g id="mRow2">${[0,1,3].map(i => `<rect x="${420 + i*72}" y="476" width="64" height="70" rx="4" fill="${C[(i + 1)%2]}" stroke="#9A8460" stroke-width="3"/>`).join('')}</g>` +
    `<g id="mGap"><rect x="564" y="476" width="64" height="70" rx="4" fill="#B9A27A" stroke="#B3261E" stroke-width="3" stroke-dasharray="6 5"/><rect id="mFill" x="564" y="476" width="64" height="70" rx="4" fill="#2F6FD6" stroke="#9A8460" stroke-width="3" style="display:none"/></g>`;
  EPISODES.push({ n:103, season:9, title:'The Missing Tile', icon:'🧩', setting:'A Roman house',
    tip:"Broken tiles, pottery and glass can be sharp. Don't touch them.",
    grown:'Roman mosaics were made from thousands of small cut stones or glass pieces called tesserae. Many floors used repeating patterns like checkerboards and waves. Finding a missing piece by spotting the rule is real math reasoning. Broken pottery and glass have edges sharp enough to cut, so kids point and a grown-up picks up.',
    scene: mosaicScene,
    async run(E){
      crew(E, 'kestrel');
      await opener(E, 103, 'The Missing Tile');
      E.$('front').innerHTML = '';
      await E.say('e_tiny');
      await gadgetLine(E, 'pattern', 'Pattern Finder');
      await E.tap('mRow1', 'k_row1'); E.sfx.scan();
      await E.say('e_row1');
      await E.tap('mRow2', 'k_row2'); E.sfx.scan();
      join(E, 'orion', 470);
      await E.say('o_row2');
      await leave(E, 'orion');
      await E.tap('mGap', 'k_gap'); E.sfx.scan();
      await E.say('e_gap');
      const ids = ['tBlue', 'tWhite', 'tRed'];
      const tile = (c) => `<rect x="14" y="26" width="48" height="52" rx="4" fill="${c}" stroke="#9A8460" stroke-width="3"/>`;
      E.$('front').innerHTML = tray('tilePick', 380, 800, 300, 160, three(ids, [
        `${tile('#2F6FD6')}${label(38, 112, 'blue')}`, `${tile('#FFFFFF')}${label(38, 112, 'white')}`, `${tile('#E53935')}${label(38, 112, 'red')}`]));
      await E.choice(ids, 'tBlue', 'k_which');
      E.$('front').innerHTML = '';
      show(E, 'mFill'); E.sfx.snap();
      await E.say('k_yes');
      join(E, 'orion', 470);
      await finish(E, 'Mosaic');
    }
  });

  /* ================= 104 ================= */
  const bathScene = () => `<rect width="900" height="1000" fill="#F1E6D0"/>${column(120, 120, 400)}${column(780, 120, 400)}` +
    `<rect x="380" y="300" width="360" height="160" rx="10" fill="#7CC8EE" stroke="#C9B08A" stroke-width="6"/><path d="M400 330 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#FFFFFF" stroke-width="3" fill="none"/>` +
    `<rect y="660" width="900" height="340" fill="#CDB892"/>` +
    `<g id="floorTop"><rect x="390" y="500" width="340" height="26" fill="#E6D8BB" stroke="#9A8460" stroke-width="3"/>${hit(390, 486, 340, 40)}</g>` +
    `<g id="space"><rect x="390" y="526" width="340" height="110" fill="#5A3F33"/>${[0,1,2,3,4,5].map(i => `<rect x="${404 + i*56}" y="530" width="26" height="106" fill="#B9A27A"/>`).join('')}<g id="air" opacity=".35">${[0,1,2,3,4].map(i => `<path d="M${430 + i*56} 600 q8 -14 0 -28 q-8 -14 0 -28" stroke="#FF9F43" stroke-width="4" fill="none"/>`).join('')}</g></g>` +
    `<g id="furnace"><rect x="580" y="640" width="120" height="70" rx="8" fill="#8A6A44" stroke="#5A3F33" stroke-width="4"/><path d="M620 700 q-12 -14 0 -34 q6 12 12 4 q4 18 -12 30z" fill="#FF7A45"/><path d="M640 640 V636" stroke="#5A3F33" stroke-width="8"/></g>`;
  EPISODES.push({ n:104, season:9, title:'The Warm Floor', icon:'♨️', setting:'A Roman bath house',
    tip:'A grown-up checks bath water first. Stay away from heaters and fires.',
    grown:'Romans heated bath houses with a hypocaust: floors raised on small stone stacks, with hot air from a furnace flowing underneath. It is an early form of today\'s floor heating. Hot water can scald quickly, so a grown-up should always test bath water first.',
    scene: bathScene,
    async run(E){
      crew(E, 'orion');
      await opener(E, 104, 'The Warm Floor');
      E.$('front').innerHTML = '';
      await E.say('e_warm');
      await gadgetLine(E, '🌡️', 'Heat Spotter');
      await E.tap('floorTop', 'o_floor'); E.sfx.scan();
      await E.say('e_floor');
      await E.tap('space', 'o_space'); E.sfx.whoosh();
      E.node('air').setAttribute('opacity', '1'); E.node('air').style.animation = 'rise9 1.4s ease-in-out infinite';
      join(E, 'kestrel', 470);
      await E.say('k_space');
      await leave(E, 'kestrel');
      await E.tap('furnace', 'o_fire'); E.sfx.scan();
      await E.say('a_fire');
      const ids = ['hAir', 'hPlug', 'hSun'];
      E.$('front').innerHTML = tray('heatPick9', 380, 800, 300, 160, three(ids, [
        `<rect x="8" y="30" width="60" height="10" fill="#E6D8BB"/><path d="M20 70 q6 -10 0 -20 M38 70 q6 -10 0 -20 M56 70 q6 -10 0 -20" stroke="#FF9F43" stroke-width="4" fill="none"/>${label(38, 112, 'warm air')}`,
        `<rect x="20" y="30" width="36" height="40" rx="6" fill="#9AA5B4"/><path d="M30 70 v12 M46 70 v12" stroke="#24324A" stroke-width="4"/>${label(38, 112, 'plug heater')}`,
        `<circle cx="38" cy="50" r="18" fill="#FFD43B"/>${label(38, 112, 'sunshine')}`]));
      await E.choice(ids, 'hAir', 'o_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('o_yes');
      join(E, 'kestrel', 470);
      await finish(E, 'Warm Floor');
      E.node('air').style.animation = '';
    }
  });

  /* ================= 105 ================= */
  const fan = (cx, cy, r, n) => Array.from({length: n}, (_, i) => { const a = Math.PI + i*Math.PI/(n - 1); return `<path d="M${cx} ${cy} L${cx + r*Math.cos(a)} ${cy + r*Math.sin(a)*.5}" stroke="#8A7656" stroke-width="${i === (n - 1)/2 ? 5 : 2}"/>`; }).join('');
  const sundial = () => romeSky() + city() + paving(560) +
    `<g id="sdial"><ellipse cx="560" cy="600" rx="150" ry="54" fill="#E6D8BB" stroke="#9A8460" stroke-width="5"/><rect x="430" y="600" width="260" height="60" fill="#D9C7A3"/><ellipse cx="560" cy="660" rx="130" ry="20" fill="#CDB892"/>${fan(560, 610, 130, 7)}<path d="M560 610 L560 540 L600 610z" fill="#8A7656"/></g>` +
    `<g id="sShadow"><path id="shPath" d="M560 612 L460 582 L466 572z" fill="#24324A" opacity=".55"/>${hit(450, 560, 110, 40)}</g>` +
    `<g id="sNoon">${txt(560, 548, 'XII', 20, '#B3261E', 700)}${hit(530, 520, 60, 46)}</g>`;
  EPISODES.push({ n:105, season:9, title:'The Sun Clock', icon:'🕛', setting:'A Roman square',
    tip:'Agree on a time to come back with your grown-ups, and keep it.',
    grown:'A sundial is a pointer (gnomon) that casts a shadow onto hour lines. As Earth turns, the sun appears to cross the sky and the shadow sweeps across the dial. At local noon the sun is highest and the shadow is shortest. Romans divided daylight into twelve hours, so their hours were longer in summer than in winter.',
    scene: sundial,
    async run(E){
      crew(E, 'himu');
      await opener(E, 105, 'The Sun Clock');
      E.$('front').innerHTML = '';
      await E.say('e_clock');
      await gadgetLine(E, 'tracker', 'Shadow Tracker');
      await E.tap('sdial', 'h_dial'); E.sfx.scan();
      await E.say('e_dial');
      await E.tap('sShadow', 'h_shadow'); E.sfx.scan();
      await E.say('a_shadow');
      await E.tap('sNoon', 'h_noon'); E.sfx.scan();
      await E.say('e_noon');
      const ids = ['dLeft', 'dNoon', 'dRight'];
      const mini = (x2, y2) => `<ellipse cx="38" cy="60" rx="32" ry="14" fill="#E6D8BB" stroke="#9A8460" stroke-width="2"/><path d="M38 60 L38 36 L48 60z" fill="#8A7656"/><path d="M38 62 L${x2} ${y2}" stroke="#24324A" stroke-width="5" opacity=".6"/>`;
      E.$('front').innerHTML = tray('dialPick', 380, 800, 300, 160, three(ids, [
        `${mini(8, 54)}${label(38, 112, 'morning')}`, `${mini(38, 50)}${label(38, 112, 'short')}`, `${mini(68, 54)}${label(38, 112, 'evening')}`]));
      await E.choice(ids, 'dNoon', 'h_which');
      E.$('front').innerHTML = '';
      E.node('shPath').setAttribute('d', 'M560 612 L556 588 L564 588z'); E.sfx.bell();
      await E.say('h_yes');
      await finish(E, 'Sun Clock');
    }
  });

  /* ================= 106 ================= */
  const alley = () => `<rect width="900" height="1000" fill="#F3D9B1"/><rect x="0" y="0" width="360" height="700" fill="#E3B987"/><rect x="760" y="0" width="140" height="700" fill="#E3B987"/>` +
    `<rect x="120" y="160" width="80" height="90" fill="#6B4E3A"/><rect x="790" y="200" width="70" height="80" fill="#6B4E3A"/>` + paving(660) +
    `<g id="basket"><path d="M460 690 l14 -110 h150 l14 110z" fill="#C98E5B" stroke="#8A5A33" stroke-width="4"/>${[0,1,2,3].map(i => `<path d="M468 ${600 + i*24} h164" stroke="#8A5A33" stroke-width="3"/>`).join('')}<g id="tail"><path d="M630 620 q30 -10 30 -40" stroke="#B07F4F" stroke-width="10" fill="none" stroke-linecap="round"/></g></g>` +
    `<g id="pup" style="display:none" transform="translate(520 640)"><ellipse cx="40" cy="20" rx="46" ry="24" fill="#D9A066"/><circle cx="-6" cy="-4" r="22" fill="#D9A066"/><path d="M-22 -22 q-10 22 4 26 M8 -24 q12 20 -2 26" fill="#B07F4F"/><circle cx="-12" cy="-8" r="3" fill="#24324A"/><circle cx="2" cy="-8" r="3" fill="#24324A"/><ellipse cx="-5" cy="2" rx="5" ry="3.5" fill="#24324A"/><path d="M-14 14 h20" stroke="#E53935" stroke-width="5"/></g>` +
    `<g id="tag"><path d="M520 664 q20 14 40 0" stroke="#E53935" stroke-width="5" fill="none"/><circle cx="540" cy="676" r="9" fill="#FFD43B" stroke="#A9823A" stroke-width="2"/>${hit(522, 656, 38, 34)}</g>` +
    `<g id="bowl"><ellipse cx="690" cy="706" rx="34" ry="12" fill="#9AA5B4"/><path d="M656 706 q34 26 68 0" fill="#7E8C9E"/></g>`;
  EPISODES.push({ n:106, season:9, title:'The Growl in the Alley', icon:'🐶', setting:'A Roman alley',
    tip:"Never pet a dog you don't know. Ask the owner first.",
    grown:'Romans kept dogs as pets and guards, and some even had collar tags asking for their return, much like today. A growl usually means a dog is scared or uncomfortable, not mean. Teach kids to stand still, avoid staring, never reach for an unknown dog, and let a grown-up handle a lost one.',
    scene: alley,
    async run(E){
      crew(E, 'kestrel');
      await opener(E, 106, 'The Growl in the Alley');
      E.$('front').innerHTML = '';
      E.sfx.squeak();
      await E.say('e_scared');
      await gadgetLine(E, '👂', 'Sound Finder');
      await E.tap('basket', 'k_basket');
      E.node('tail').style.animation = 'wag9 .4s ease-in-out infinite';
      await E.say('e_tail');
      await E.tap('bowl', 'k_bowl'); E.sfx.scan();
      join(E, 'orion', 420, .8);
      await E.say('o_bowl');
      await leave(E, 'orion');
      await E.tap('tag', 'k_tag'); E.sfx.bell();
      await E.say('a_tag');
      const ids = ['wLion', 'wPup', 'wBear'];
      E.$('front').innerHTML = tray('growlPick', 380, 800, 300, 160, three(ids, [
        `<circle cx="38" cy="50" r="26" fill="#E0A040"/><circle cx="38" cy="50" r="16" fill="#F2C9A0"/><circle cx="32" cy="46" r="2.5" fill="#24324A"/><circle cx="44" cy="46" r="2.5" fill="#24324A"/>${label(38, 112, 'lion')}`,
        `<ellipse cx="44" cy="64" rx="24" ry="12" fill="#D9A066"/><circle cx="26" cy="48" r="14" fill="#D9A066"/><path d="M16 38 q-6 14 2 16" stroke="#B07F4F" stroke-width="5" fill="none"/><circle cx="22" cy="46" r="2.5" fill="#24324A"/>${label(38, 112, 'puppy')}`,
        `<circle cx="38" cy="52" r="24" fill="#6B4E3A"/><circle cx="22" cy="32" r="8" fill="#6B4E3A"/><circle cx="54" cy="32" r="8" fill="#6B4E3A"/><ellipse cx="38" cy="58" rx="9" ry="7" fill="#B07F4F"/>${label(38, 112, 'bear')}`]));
      await E.choice(ids, 'wPup', 'k_who');
      E.$('front').innerHTML = '';
      hide(E, 'basket'); hide(E, 'tag'); show(E, 'pup'); E.sfx.cheer();
      await E.say('k_yes');
      await E.say('e_home');
      join(E, 'orion', 420, .8);
      await finish(E, 'Calm Detective');
      E.node('tail') && (E.node('tail').style.animation = '');
    }
  });

  /* ================= 107 ================= */
  const tabletScene = () => romeSky() + city() + paving(600) +
    `<rect x="390" y="320" width="340" height="250" rx="12" fill="#8A5A33" stroke="#5A3A1E" stroke-width="5"/><rect x="408" y="338" width="304" height="214" rx="6" fill="#3B2A1E"/>` +
    `<g id="rule"><rect x="420" y="348" width="280" height="40" rx="6" fill="#5A3A1E"/>${txt(560, 376, 'back 3 steps', 22, '#FFD43B', 700)}</g>` +
    `<g id="tF"><rect x="430" y="420" width="70" height="90" rx="8" fill="#5A3A1E"/><text id="tFt" x="465" y="484" font-family="Fredoka,sans-serif" font-size="54" font-weight="700" fill="#F3E2B3" text-anchor="middle">F</text></g>` +
    `<g id="tDW"><rect x="520" y="420" width="170" height="90" rx="8" fill="#5A3A1E"/><text id="tDt" x="565" y="484" font-family="Fredoka,sans-serif" font-size="54" font-weight="700" fill="#F3E2B3" text-anchor="middle">D</text><text id="tWt" x="645" y="484" font-family="Fredoka,sans-serif" font-size="54" font-weight="700" fill="#F3E2B3" text-anchor="middle">W</text></g>` +
    `<path d="M740 560 l60 -90" stroke="#C9A06A" stroke-width="8" stroke-linecap="round"/>`;
  EPISODES.push({ n:107, season:9, title:"Caesar's Secret Code", icon:'📜', setting:'A Roman house',
    tip:"If a stranger sends you a message or a picture, don't answer. Show a grown-up.",
    grown:'The Roman writer Suetonius recorded that Julius Caesar wrote private letters by shifting each letter three places in the alphabet. It is now called the Caesar cipher and is often the first code children learn. The modern lesson is about messages: kids should not reply to people they do not know and should show a grown-up instead.',
    scene: tabletScene,
    async run(E){
      crew(E, 'orion');
      await opener(E, 107, "Caesar's Secret Code");
      E.$('front').innerHTML = '';
      await E.say('e_wax');
      await gadgetLine(E, 'wheel', 'Code Wheel');
      await E.tap('rule', 'o_rule'); E.sfx.scan();
      await E.say('a_rule');
      await E.tap('tF', 'o_f'); E.sfx.click();
      E.node('tFt').textContent = 'C'; E.node('tFt').setAttribute('fill', '#5FF6FF');
      await E.say('e_f');
      await E.tap('tDW', 'o_dw'); E.sfx.click();
      E.node('tDt').textContent = 'A'; E.node('tWt').textContent = 'T'; E.node('tDt').setAttribute('fill', '#5FF6FF'); E.node('tWt').setAttribute('fill', '#5FF6FF');
      join(E, 'kestrel', 470);
      await E.say('k_dw');
      await leave(E, 'kestrel');
      const ids = ['xCat', 'xDog', 'xBat'];
      E.$('front').innerHTML = tray('codePick9', 380, 800, 300, 160, three(ids, [
        `<circle cx="38" cy="54" r="20" fill="#9AA5B4"/><path d="M22 40 l4 -16 l10 12 M54 40 l-4 -16 l-10 12" fill="#9AA5B4"/><circle cx="31" cy="52" r="2.5" fill="#24324A"/><circle cx="45" cy="52" r="2.5" fill="#24324A"/><path d="M18 58 h-10 M58 58 h10" stroke="#24324A" stroke-width="2"/>${label(38, 112, 'cat')}`,
        `<circle cx="38" cy="54" r="20" fill="#D9A066"/><path d="M20 40 q-8 18 2 22 M56 40 q8 18 -2 22" fill="#B07F4F"/><ellipse cx="38" cy="60" rx="5" ry="4" fill="#24324A"/>${label(38, 112, 'dog')}`,
        `<path d="M38 50 q-16 -16 -32 0 q8 2 10 10 q8 -8 22 0 q14 -8 22 0 q2 -8 10 -10 q-16 -16 -32 0z" fill="#5D6B80"/>${label(38, 112, 'bat')}`]));
      await E.choice(ids, 'xCat', 'o_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('o_yes');
      join(E, 'kestrel', 470);
      await finish(E, 'Caesar Code');
    }
  });

  /* ================= 108 ================= */
  const homeGate = () => romeSky() + city() + paving(640) +
    `<g id="homeView" style="display:none"><clipPath id="hclip"><path d="M470 660 V430 a90 90 0 0 1 180 0 V660z"/></clipPath><g clip-path="url(#hclip)"><rect x="460" y="330" width="200" height="340" fill="#8FCBF2"/><rect x="460" y="560" width="200" height="110" fill="#7CC36A"/>${Array.from({length: 5}, (_, i) => `<rect x="${462 + i*40}" y="480" width="34" height="80" fill="#E9D8BE"/>`).join('')}</g></g>` +
    `<g id="gateDoor"><path d="M470 660 V430 a90 90 0 0 1 180 0 V660z" fill="#6B4E3A"/><path d="M560 345 V660" stroke="#4A3524" stroke-width="5"/></g>` +
    `<path d="M430 670 V420 a130 130 0 0 1 260 0 V670 h-40 V430 a90 90 0 0 0 -180 0 V670z" fill="#B9A27A" stroke="#8A7656" stroke-width="5"/>` +
    `<g id="dial"><circle cx="560" cy="318" r="34" fill="#E6D8BB" stroke="#8A7656" stroke-width="5"/>${txt(560, 330, '? ?', 20, '#6B4E3A', 700)}</g>` +
    `<g id="xmark"><rect x="648" y="560" width="44" height="44" rx="6" fill="#F3E2B3" stroke="#8A7656" stroke-width="3"/>${txt(670, 592, 'X', 28, '#B3261E', 700)}</g>` +
    `<g id="cat"><path d="M716 670 v-50 q0 -20 20 -20 q20 0 20 20 v50z" fill="#9AA5B4"/><path d="M720 606 l4 -18 l10 12 M752 606 l-4 -18 l-10 12" fill="#9AA5B4"/></g>` +
    `<g id="badges">${[0,1,2,3,4,5].map(i => `<circle cx="${420 + i*30}" cy="716" r="12" fill="#FFD43B" stroke="#B8860B" stroke-width="3"/>`).join('')}${[0,1,2,3,4,5].map(i => `<circle cx="${420 + i*30}" cy="746" r="12" fill="#FFD43B" stroke="#B8860B" stroke-width="3"/>`).join('')}${hit(404, 700, 186, 62)}</g>` +
    `<g id="glow2" style="opacity:0"><circle cx="560" cy="520" r="160" fill="#5FF6FF" opacity=".35"/></g>`;
  const castleKey = `<g id="keyCard"><rect x="300" y="300" width="300" height="220" rx="18" fill="#FFF8E6" stroke="#A9823A" stroke-width="6"/>` +
    `<circle cx="400" cy="400" r="46" fill="#5FF6FF" opacity=".35"/><circle cx="400" cy="390" r="22" fill="none" stroke="#FFD43B" stroke-width="9"/><path d="M400 412 V470 M400 446 h16 M400 462 h12" stroke="#FFD43B" stroke-width="9"/>` +
    `<path d="M480 470 v-70 h16 v14 h14 v-14 h16 v14 h14 v-14 h16 v70z" fill="#9AA5B4" stroke="#5D6B80" stroke-width="3"/><path d="M520 470 v-24 a10 10 0 0 1 20 0 v24z" fill="#5D6B80"/>${txt(450, 505, 'Next: castles and codes!', 20, '#24324A', 700)}</g>`;
  EPISODES.push({ n:108, season:9, title:'Home Through the Gate', icon:'🏠', setting:'The Time Gate in Rome',
    tip:'Always tell a grown-up where you are going, before you go.',
    grown:'X is ten in Roman numerals, and numerals after it add on: XI is 11, XII is 12. Clock faces often use Roman numerals, so look for XII at the top of one together. The real-world rule from this season: before you go anywhere, even next door, tell a grown-up where you are going.',
    scene: homeGate,
    async run(E){
      crew(E, 'himu');
      await opener(E, 108, 'Home Through the Gate');
      E.$('front').innerHTML = '';
      await E.say('e_bye');
      await gadgetLine(E, '🧭', 'Time Compass');
      await E.tap('dial', 'h_dial'); E.sfx.click();
      await E.say('e_dial');
      await E.tap('badges', 'h_count'); E.sfx.boop();
      await trade(E, 'himu', 'kestrel');
      await E.say('k_count');
      await trade(E, 'kestrel', 'himu');
      await E.tap('xmark', 'h_x'); E.sfx.scan();
      await E.say('a_x');
      const ids = ['rXII', 'rXX', 'rVII'];
      E.$('front').innerHTML = tray('xiiPick', 380, 800, 300, 160, three(ids, [big(38, 66, 'XII', '#24324A', 34), big(38, 66, 'XX', '#24324A', 34), big(38, 66, 'VII', '#24324A', 34)]));
      await E.choice(ids, 'rXII', 'h_which');
      E.$('front').innerHTML = '';
      E.node('glow2').style.transition = 'opacity 1s'; E.node('glow2').style.opacity = 1; E.sfx.whoosh();
      hide(E, 'gateDoor'); show(E, 'homeView');
      await E.say('h_yes');
      E.$('front').innerHTML = castleKey; E.sfx.pop();
      await E.say('e_castle');
      E.$('front').innerHTML = '';
      join(E, 'kestrel', 470); join(E, 'orion', 620, .8);
      await finish(E, 'Rome Explorer');
    }
  });

  if(!document.getElementById('s9css')){ const st = document.createElement('style'); st.id = 's9css'; st.textContent = '@keyframes flow9{to{transform:translateX(58px)}}@keyframes rise9{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}@keyframes wag9{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(14deg)}}#tail{transform-box:fill-box;transform-origin:0% 100%}'; document.head.appendChild(st); }
})();
