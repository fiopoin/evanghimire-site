/* Evan & Aama, Season 10: Castles and Codes (medieval England) */
(function(){
  const EPISODES = window.EPISODES;
  const { moveTo, hide, show, txt, tray, three } = window.S4H;
  const { opener, gadgetLine, finish, crew, join, leave, trade, label } = window.SPY;
  const hit = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#000" opacity="0"/>`;
  const big = (x, y, s, c, sz) => txt(x, y, s, sz || 40, c || '#24324A', 700);
  const sky = () => `<defs><linearGradient id="msky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9DCBEA"/><stop offset="1" stop-color="#E9F4FB"/></linearGradient></defs><rect width="900" height="1000" fill="url(#msky)"/><circle cx="130" cy="300" r="36" fill="#FFD43B"/><g fill="#FFFFFF" opacity=".9"><ellipse cx="320" cy="250" rx="56" ry="18"/><ellipse cx="350" cy="238" rx="34" ry="16"/></g>`;
  const meadow = (y) => `<rect y="${y}" width="900" height="${1000 - y}" fill="#86BF68"/>`;
  const merlons = (x, y, w) => Array.from({length: Math.floor(w / 32)}, (_, i) => `<rect x="${x + i*32}" y="${y - 22}" width="20" height="22" fill="#A9B1BC"/>`).join('');
  const tower = (x, y, w, h, flag) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#B9C0CA" stroke="#8F98A5" stroke-width="3"/>${merlons(x + 2, y, w)}` +
    (flag ? `<path d="M${x + w/2} ${y - 22} v-50" stroke="#5D6B80" stroke-width="4"/><path d="M${x + w/2} ${y - 72} h40 l-10 12 l10 12 h-40z" fill="${flag}"/>` : '') +
    `<rect x="${x + w/2 - 8}" y="${y + 30}" width="16" height="28" rx="8" fill="#4A5566"/>`;
  const stoneWall = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#B9C0CA"/>` +
    Array.from({length: Math.ceil(h / 30)}, (_, r) => Array.from({length: Math.ceil(w / 60) + 1}, (_, c) => `<rect x="${x + c*60 - (r%2)*30}" y="${y + r*30}" width="60" height="30" fill="none" stroke="#9AA3AF" stroke-width="2"/>`).join('')).join('');
  const castleBack = () => sky() + `<path d="M0 520 q300 -50 900 0 V1000 H0z" fill="#9CCB7E"/>` + tower(380, 240, 90, 280, '#E53935') + tower(690, 240, 90, 280, '#2F6FD6') + stoneWall(470, 330, 220, 190) + merlons(472, 330, 220);
  const hallBack = (wall) => `<rect width="900" height="1000" fill="${wall || '#CFC6B8'}"/>` + stoneWall(0, 0, 900, 660).replace('fill="#B9C0CA"', `fill="${wall || '#CFC6B8'}"`) + `<rect y="660" width="900" height="340" fill="#8A6A44"/>${Array.from({length: 8}, (_, i) => `<path d="M${i*120} 660 V1000" stroke="#6E5236" stroke-width="3"/>`).join('')}` +
    `<g transform="translate(150 200)"><rect x="-6" y="0" width="12" height="40" fill="#6B4E3A"/><path d="M0 0 q-12 -16 0 -32 q12 16 0 32z" fill="#FF9F43"/></g>`;
  const shield = (x, y, col, sym, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><path d="M-40 -46 h80 v40 q0 44 -40 60 q-40 -16 -40 -60z" fill="${col}" stroke="#5D4A2E" stroke-width="5"/>${sym}</g>`;
  const SYM = {
    lion: `<circle cx="0" cy="-4" r="16" fill="#FFD43B"/><circle cx="0" cy="-4" r="10" fill="#F2C9A0"/><circle cx="-4" cy="-7" r="2" fill="#24324A"/><circle cx="4" cy="-7" r="2" fill="#24324A"/>`,
    tree: `<rect x="-4" y="0" width="8" height="22" fill="#6B4E3A"/><circle cx="0" cy="-8" r="16" fill="#2FBF71"/>`,
    star: `<path transform="scale(1.8) translate(0 -2)" d="M0 -10 l2.9 6 l6.6 1 l-4.8 4.6 l1.1 6.6 l-5.8 -3.1 l-5.8 3.1 l1.1 -6.6 l-4.8 -4.6 l6.6 -1z" fill="#FFD43B"/>`,
    owl: `<g transform="translate(0 30) scale(.55)"><ellipse rx="14" ry="16" fill="#B07F4F"/><circle cx="-6" cy="-4" r="6" fill="#FFFFFF"/><circle cx="6" cy="-4" r="6" fill="#FFFFFF"/><circle cx="-6" cy="-4" r="2.5" fill="#24324A"/><circle cx="6" cy="-4" r="2.5" fill="#24324A"/><path d="M-3 3 l3 4 l3 -4z" fill="#E0A800"/></g>`
  };

  /* ================= 109 ================= */
  const gateScene = () => castleBack() +
    `<g id="gWall">${stoneWall(470, 330, 220, 190)}</g><path d="M520 520 V420 a60 60 0 0 1 120 0 V520z" fill="#3B2A1E"/>` +
    `<g id="port"><g id="portBars">${[0,1,2,3,4].map(i => `<path d="M${530 + i*25} 360 V520" stroke="#5D6B80" stroke-width="7"/>`).join('')}${[400, 440, 480].map(y => `<path d="M522 ${y} H638" stroke="#5D6B80" stroke-width="6"/>`).join('')}${[0,1,2,3,4].map(i => `<path d="M${526 + i*25} 520 l4 10 l4 -10z" fill="#5D6B80"/>`).join('')}</g>${hit(520, 400, 120, 130)}</g>` +
    `<path d="M520 360 V420 a60 60 0 0 1 120 0 V360z" fill="#B9C0CA"/>` +
    `<g id="wheel"><circle cx="580" cy="300" r="26" fill="#8A5A33" stroke="#5A3A1E" stroke-width="5"/><circle cx="580" cy="300" r="6" fill="#5A3A1E"/>${hit(550, 270, 60, 60)}</g>` +
    `<g id="rope"><path d="M580 326 V360 M606 300 V610" stroke="#C9A06A" stroke-width="5"/><rect x="594" y="600" width="24" height="16" rx="5" fill="#6B4E3A"/>${hit(590, 330, 40, 290)}</g>`;
  EPISODES.push({ n:109, season:10, title:'Castles and Codes', icon:'🏰', setting:'A castle gate in old England',
    tip:'Stay away from moving gates and garage doors.',
    grown:'A castle portcullis is a heavy iron or wooden grille lifted by ropes or chains over a wheel. A single pulley changes the direction of a pull, so pulling down lifts the load; several pulleys together also make the load feel lighter. Garage doors and automatic gates use the same ideas, and kids should never walk under one while it moves.',
    scene: gateScene,
    async run(E){
      crew(E, 'veena');
      await opener(E, 109, 'Castles and Codes');
      E.$('front').innerHTML = '';
      await E.say('e_wow');
      await gadgetLine(E, '🏗️', 'Builder Scanner');
      await E.tap('port', 'v_gate'); E.sfx.scan();
      await E.say('e_gate');
      await E.tap('rope', 'v_rope'); E.sfx.scan();
      join(E, 'myra', 450);
      await E.say('m_rope');
      await leave(E, 'myra');
      await E.tap('wheel', 'v_wheel'); E.sfx.creak();
      await E.say('a_pulley');
      const ids = ['pUp', 'pDown', 'pSide'];
      const arr = (d) => `<circle cx="38" cy="26" r="12" fill="#8A5A33"/><path d="M50 26 V78" stroke="#C9A06A" stroke-width="4"/><path d="${d}" stroke="#B3261E" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      E.$('front').innerHTML = tray('pullPick', 380, 800, 300, 160, three(ids, [
        `${arr('M20 76 V44 M12 52 L20 42 L28 52')}${label(38, 112, 'push up')}`,
        `${arr('M20 44 V76 M12 68 L20 78 L28 68')}${label(38, 112, 'pull down')}`,
        `${arr('M6 60 H34 M26 52 L36 60 L26 68')}${label(38, 112, 'sideways')}`]));
      await E.choice(ids, 'pDown', 'v_which');
      E.$('front').innerHTML = '';
      E.sfx.creak(); moveTo(E, 'portBars', 0, -150, 1800);
      await E.say('v_yes');
      join(E, 'myra', 450);
      await E.say('e_open');
      await finish(E, 'Pulley');
    }
  });

  /* ================= 110 ================= */
  const moatScene = () => sky() + `<path d="M0 520 q300 -50 900 0 V1000 H0z" fill="#9CCB7E"/>` + tower(560, 240, 90, 300, '#2FBF71') + stoneWall(650, 330, 250, 210) + merlons(652, 330, 250) +
    `<rect x="380" y="540" width="520" height="80" fill="#4F8FC4"/><path d="M400 570 q14 -8 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0" stroke="#9AD3F5" stroke-width="3" fill="none"/>` +
    `<g id="bridge"><g id="bridgeArm" style="transform-origin:600px 540px;transform:rotate(55deg);transition:transform 2s"><rect x="420" y="526" width="180" height="22" rx="4" fill="#8A5A33" stroke="#5A3A1E" stroke-width="3"/>${[0,1,2,3,4].map(i => `<path d="M${440 + i*34} 526 v22" stroke="#5A3A1E" stroke-width="2"/>`).join('')}</g>${hit(440, 380, 170, 170)}</g>` +
    `<path d="M600 400 L520 420" stroke="#5D6B80" stroke-width="3"/>` +
    `<g id="weight"><path d="M680 300 V440" stroke="#5D6B80" stroke-width="4"/><rect x="660" y="440" width="40" height="40" rx="6" fill="#7E8C9E" stroke="#4A5566" stroke-width="3"/>${hit(650, 420, 60, 70)}</g>` +
    `<g id="basket"><path d="M760 300 V420" stroke="#5D6B80" stroke-width="4"/><path d="M736 420 h48 l-6 40 h-36z" fill="#C98E5B" stroke="#8A5A33" stroke-width="3"/><g id="rocks" style="display:none">${[[750,418],[764,414],[776,418]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#9AA5B4"/>`).join('')}</g>${hit(726, 400, 68, 70)}</g>`;
  EPISODES.push({ n:110, season:10, title:'The Drawbridge', icon:'🌉', setting:'A castle moat',
    tip:'Never go near deep water without a grown-up, even if it looks calm.',
    grown:'Many drawbridges were balanced by a counterweight, so a few people could raise a very heavy bridge. Adding weight to one side of a balance makes that side go down and the other rise, like a seesaw. Calm water can still be deep, so young children stay near it only with a grown-up within reach.',
    scene: moatScene,
    async run(E){
      crew(E, 'myra');
      await opener(E, 110, 'The Drawbridge');
      E.$('front').innerHTML = '';
      await E.say('e_moat');
      await gadgetLine(E, '⚖️', 'Balance Meter');
      await E.tap('bridge', 'm_bridge'); E.sfx.scan();
      await E.say('e_bridge');
      await E.tap('weight', 'm_weight'); E.sfx.scan();
      await trade(E, 'myra', 'sanvi');
      await E.say('s_weight');
      await trade(E, 'sanvi', 'myra');
      await E.tap('basket', 'm_basket'); E.sfx.scan();
      await E.say('e_basket');
      const ids = ['bRocks', 'bJump', 'bWait'];
      E.$('front').innerHTML = tray('bridgePick10', 380, 800, 300, 160, three(ids, [
        `<path d="M14 50 h48 l-6 30 h-36z" fill="#C98E5B"/>${[[26,46],[38,42],[50,46]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#9AA5B4"/>`).join('')}${label(38, 112, 'add rocks')}`,
        `<path d="M10 76 q28 -60 56 0" stroke="#4F8FC4" stroke-width="4" fill="none"/><circle cx="38" cy="26" r="8" fill="#F2C9A0"/>${label(38, 112, 'jump over')}`,
        `<circle cx="38" cy="50" r="24" fill="#FFFFFF" stroke="#5D6B80" stroke-width="4"/><path d="M38 50 V34 M38 50 H50" stroke="#5D6B80" stroke-width="4"/>${label(38, 112, 'just wait')}`]));
      await E.choice(ids, 'bRocks', 'm_which');
      E.$('front').innerHTML = '';
      show(E, 'rocks'); E.sfx.plop();
      E.node('bridgeArm').style.transform = 'rotate(0deg)'; E.sfx.creak();
      await E.say('m_yes');
      join(E, 'sanvi', 450);
      await finish(E, 'Drawbridge');
    }
  });

  /* ================= 111 ================= */
  const shieldHall = () => hallBack() +
    `<g id="sLion">${shield(430, 380, '#C0362C', SYM.lion)}${hit(386, 330, 88, 110)}</g>` +
    `<g id="sTree">${shield(560, 380, '#2F6FD6', SYM.tree)}${hit(516, 330, 88, 110)}</g>` +
    `<g id="sStar">${shield(690, 380, '#2E7D4F', SYM.star + SYM.owl)}${hit(646, 330, 88, 110)}</g>` +
    `<g id="note"><rect x="480" y="520" width="160" height="90" rx="6" fill="#F3E2B3" stroke="#A9823A" stroke-width="3"/>${[0,1,2].map(i => `<path d="M496 ${546 + i*20} h${120 - i*24}" stroke="#8A6A44" stroke-width="3"/>`).join('')}</g>`;
  EPISODES.push({ n:111, season:10, title:'The Shield Code', icon:'🛡️', setting:'The castle great hall',
    tip:'Always wear your helmet when you ride a bike or scooter.',
    grown:'In armor, knights looked alike, so they painted personal symbols on shields and banners to be recognized. That system grew into heraldry, family coats of arms that still exist today. The lesson is that a symbol can stand for a person, like a name tag. Knights wore helmets for protection, and kids should wear one every time they ride.',
    scene: shieldHall,
    async run(E){
      crew(E, 'veena');
      await opener(E, 111, 'The Shield Code');
      E.$('front').innerHTML = '';
      await E.say('e_shields');
      await gadgetLine(E, '🔍', 'Code Lens');
      await E.tap('sLion', 'v_lion'); E.sfx.scan();
      await E.say('a_lion');
      await E.tap('sTree', 'v_tree'); E.sfx.scan();
      join(E, 'anvi', 450);
      await E.say('an_tree');
      await leave(E, 'anvi');
      await E.tap('note', 'v_book'); E.sfx.scan();
      await E.say('e_book');
      const ids = ['shLion', 'shTree', 'shStar'];
      E.$('front').innerHTML = tray('shieldPick', 380, 800, 300, 160, three(ids, [
        shield(38, 56, '#C0362C', SYM.lion, .55) + label(38, 112, 'lion'),
        shield(38, 56, '#2F6FD6', SYM.tree, .55) + label(38, 112, 'tree'),
        shield(38, 56, '#2E7D4F', SYM.star, .55) + label(38, 112, 'star')]));
      await E.choice(ids, 'shStar', 'v_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('v_yes');
      join(E, 'anvi', 450);
      await finish(E, 'Shield Reader');
    }
  });

  /* ================= 112 ================= */
  const fair = () => sky() + meadow(520) +
    `<g fill="#E53935">${[0,1,2,3,4,5,6,7].map(i => `<path d="M${380 + i*64} 300 l32 30 l32 -30z" fill="${i%2 ? '#FFD43B' : '#E53935'}"/>`).join('')}</g><path d="M380 300 H892" stroke="#8A5A33" stroke-width="3"/>` +
    `<g id="cat"><rect x="400" y="600" width="120" height="20" rx="4" fill="#8A5A33"/><path d="M430 600 l30 -40 l30 40" stroke="#6B4E3A" stroke-width="8" fill="none"/><g id="catArm" style="transform-origin:460px 560px;transition:transform .5s"><path d="M460 560 L400 520" stroke="#A9703F" stroke-width="10" stroke-linecap="round"/><path d="M390 510 q-10 10 4 18 q14 -2 10 -16z" fill="#C98E5B"/></g>${hit(380, 490, 150, 140)}</g>` +
    `<g id="short"><path d="M480 520 q60 -90 120 40" stroke="#5D6B80" stroke-width="3" stroke-dasharray="6 6" fill="none"/><circle cx="600" cy="565" r="10" fill="#E53935"/>${hit(560, 470, 80, 110)}</g>` +
    `<g id="long"><path d="M480 520 q140 -220 300 60" stroke="#2F6FD6" stroke-width="3" stroke-dasharray="6 6" fill="none"/><circle cx="772" cy="590" r="10" fill="#2F6FD6"/>${hit(700, 400, 110, 210)}</g>` +
    `<g><path d="M760 610 h60 l-8 40 h-44z" fill="#C98E5B" stroke="#8A5A33" stroke-width="3"/><g id="inBasket" style="display:none"><circle cx="790" cy="604" r="10" fill="#FFD43B"/></g></g>`;
  EPISODES.push({ n:112, season:10, title:'The Beanbag Catapult', icon:'🎯', setting:'The castle fair',
    tip:'Only throw soft things at a target, never at people or animals.',
    grown:'A catapult arm is a lever. For the same turning speed, the tip of a longer arm travels a bigger circle and moves faster, so it throws farther. Medieval trebuchets used long arms and heavy counterweights for exactly this reason. Make a spoon catapult at home and test short against long.',
    scene: fair,
    async run(E){
      crew(E, 'sanvi');
      await opener(E, 112, 'The Beanbag Catapult');
      E.$('front').innerHTML = '';
      await E.say('e_far');
      await gadgetLine(E, '📏', 'Distance Meter');
      await E.tap('cat', 's_arm');
      E.node('catArm').style.transform = 'rotate(70deg)'; E.sfx.whoosh(); await new Promise(r => setTimeout(r, 600)); E.node('catArm').style.transform = '';
      await E.say('e_arm');
      await E.tap('short', 's_short'); E.sfx.plop();
      join(E, 'myra', 590);
      await E.say('m_short');
      await leave(E, 'myra');
      await E.tap('long', 's_long'); E.sfx.plop();
      await E.say('e_long');
      const ids = ['aShort', 'aLong', 'aNone'];
      E.$('front').innerHTML = tray('armPick', 380, 800, 300, 160, three(ids, [
        `<path d="M14 70 h48 M38 70 L56 52" stroke="#A9703F" stroke-width="7" stroke-linecap="round"/>${label(38, 112, 'short arm')}`,
        `<path d="M14 76 h48 M38 76 L6 30" stroke="#A9703F" stroke-width="7" stroke-linecap="round"/>${label(38, 112, 'long arm')}`,
        `<path d="M14 70 h48" stroke="#A9703F" stroke-width="7" stroke-linecap="round"/>${label(38, 112, 'no arm')}`]));
      await E.choice(ids, 'aLong', 's_which');
      E.$('front').innerHTML = '';
      show(E, 'inBasket'); E.sfx.cheer();
      await E.say('s_yes');
      join(E, 'myra', 590);
      await finish(E, 'Lever');
    }
  });

  /* ================= 113 ================= */
  const kitchen = () => hallBack('#D8CBB4') +
    `<rect x="380" y="560" width="360" height="24" rx="6" fill="#8A5A33"/><path d="M400 584 V660 M720 584 V660" stroke="#6B4E3A" stroke-width="10"/>` +
    `<g id="candle"><rect x="530" y="330" width="60" height="230" rx="6" fill="#FFF3D6" stroke="#D9C7A3" stroke-width="3"/><rect id="burnt" x="530" y="330" width="60" height="0" fill="#D8CBB4"/>` +
    `<g id="lines">${[0,1,2,3].map(i => `<path d="M530 ${390 + i*50} h60" stroke="#B3261E" stroke-width="4"/>${txt(612, 396 + i*50, String(i + 1), 18, '#B3261E', 700)}`).join('')}</g>${hit(520, 370, 90, 190)}</g>` +
    `<g id="flame"><g id="flameG" transform="translate(560 384)"><path d="M0 0 q-14 -16 0 -40 q14 24 0 40z" fill="#FF9F43"/><path d="M0 -4 q-6 -8 0 -20 q6 12 0 20z" fill="#FFE14D"/></g>${hit(530, 336, 60, 56)}</g>` +
    `<g id="third">${hit(520, 474, 120, 32)}</g>` +
    `<g><ellipse cx="460" cy="550" rx="40" ry="10" fill="#C98E5B"/>${[0,1,2].map(i => `<circle cx="${440 + i*20}" cy="544" r="9" fill="#D9A066"/>`).join('')}</g>`;
  EPISODES.push({ n:113, season:10, title:'The Candle Clock', icon:'🕯️', setting:'The castle kitchen',
    tip:'Never touch candles, matches or lighters. Only grown-ups light them.',
    grown:'Before mechanical clocks were common, people marked candles with lines and let them burn at a steady rate, so each line meant roughly one hour. Counting lines from now to later is early subtraction. Candles cause many home fires, so they should only be lit by grown-ups and never left burning in an empty room.',
    scene: kitchen,
    async run(E){
      crew(E, 'veena');
      await opener(E, 113, 'The Candle Clock');
      E.$('front').innerHTML = '';
      E.node('flameG').style.animation = 'flick10 .8s ease-in-out infinite';
      await E.say('e_clock');
      await gadgetLine(E, '⏳', 'Time Finder');
      await E.tap('candle', 'v_lines'); E.sfx.scan();
      await E.say('a_lines');
      await E.tap('flame', 'v_now'); E.sfx.scan();
      await E.say('e_now');
      await E.tap('third', 'v_third'); E.sfx.scan();
      join(E, 'myra', 450);
      await E.say('m_third');
      await leave(E, 'myra');
      const ids = ['h1', 'h2', 'h3'];
      E.$('front').innerHTML = tray('candlePick', 380, 800, 300, 160, three(ids, [big(38, 66, '1'), big(38, 66, '2'), big(38, 66, '3')]));
      await E.choice(ids, 'h2', 'v_which');
      E.$('front').innerHTML = '';
      E.sfx.bell();
      await E.say('v_yes');
      join(E, 'myra', 450);
      await finish(E, 'Candle Clock');
    }
  });

  /* ================= 114 ================= */
  const courtyard = () => castleBack() + `<rect y="560" width="900" height="440" fill="#CDB892"/>` +
    `<g id="wellWall"><ellipse cx="560" cy="580" rx="110" ry="30" fill="#24324A"/><path d="M450 580 v70 q110 40 220 0 v-70" fill="#B9C0CA" stroke="#8F98A5" stroke-width="4"/>${[0,1,2,3].map(i => `<path d="M${470 + i*55} 590 v60" stroke="#9AA3AF" stroke-width="2"/>`).join('')}<ellipse cx="560" cy="580" rx="110" ry="30" fill="none" stroke="#8F98A5" stroke-width="6"/>${hit(450, 590, 220, 80)}</g>` +
    `<g id="bucketRope"><path d="M470 580 V440 M650 580 V440 M460 440 H660" stroke="#6B4E3A" stroke-width="8"/><path d="M560 440 V540" stroke="#C9A06A" stroke-width="4"/><path d="M546 540 h28 l-4 22 h-20z" fill="#8A5A33"/>${hit(530, 430, 60, 140)}</g>` +
    `<g id="pebble"><ellipse cx="720" cy="690" rx="14" ry="10" fill="#7E8C9E"/>${hit(696, 670, 48, 44)}</g>` +
    `<g id="splash" style="opacity:0">${txt(560, 520, 'SPLASH!', 30, '#2F6FD6', 700)}</g>`;
  EPISODES.push({ n:114, season:10, title:'The Echo in the Well', icon:'🪣', setting:'The castle courtyard',
    tip:'Stay far away from wells, pools and holes. Never lean over an edge.',
    grown:'Dropping a pebble and counting until the splash is a real way to compare depths: a longer fall takes longer, and sound also needs time to travel back up. Castles relied on deep wells for water during sieges. Open water and holes are serious drowning and falling hazards, so the rule for kids is to stay well back from any edge.',
    scene: courtyard,
    async run(E){
      crew(E, 'anvi');
      await opener(E, 114, 'The Echo in the Well');
      E.$('front').innerHTML = '';
      await E.say('e_dark');
      await gadgetLine(E, '👂', 'Sound Finder');
      await E.tap('wellWall', 'an_wall'); E.sfx.scan();
      await E.say('e_wall');
      await E.tap('pebble', 'an_pebble'); hide(E, 'pebble');
      join(E, 'sanvi', 700, .8);
      E.sfx.whoosh(); setTimeout(() => { E.node('splash').style.opacity = 1; E.sfx.plop(); }, 1800);
      await E.say('s_count');
      E.node('splash').style.opacity = 0;
      await leave(E, 'sanvi');
      await E.tap('bucketRope', 'an_bucket'); E.sfx.scan();
      await E.say('e_rope');
      const ids = ['dDeep', 'dShallow', 'dEmpty'];
      const well = (y) => `<rect x="16" y="20" width="44" height="64" fill="#9AA3AF"/><rect x="22" y="20" width="32" height="64" fill="#24324A"/><rect x="22" y="${y}" width="32" height="${84 - y}" fill="#4F8FC4"/>`;
      E.$('front').innerHTML = tray('wellPick', 380, 800, 300, 160, three(ids, [
        `${well(74)}${label(38, 112, 'deeper')}`, `${well(32)}${label(38, 112, 'shallower')}`, `<rect x="16" y="20" width="44" height="64" fill="#9AA3AF"/><rect x="22" y="20" width="32" height="64" fill="#C9B08A"/>${label(38, 112, 'no water')}`]));
      await E.choice(ids, 'dDeep', 'an_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('an_yes');
      join(E, 'sanvi', 700, .8);
      await finish(E, 'Echo');
    }
  });

  /* ================= 115 ================= */
  const ring = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="110" fill="#FFFFFF" stroke="#24324A" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="72" fill="#2F6FD6"/><circle cx="${cx}" cy="${cy}" r="36" fill="#FFD43B"/>` +
    txt(cx, cy - 86, '1', 20, '#24324A', 700) + txt(cx, cy - 46, '2', 20, '#FFFFFF', 700) + txt(cx, cy + 8, '3', 22, '#24324A', 700);
  const target = () => sky() + meadow(560) +
    `<g id="rings">${ring(580, 420)}<path d="M540 530 l-30 120 M620 530 l30 120" stroke="#8A5A33" stroke-width="8"/>${hit(470, 310, 220, 70)}</g>` +
    `<g id="redB"><circle cx="572" cy="430" r="11" fill="#E53935" stroke="#7A1A14" stroke-width="2"/><circle cx="500" cy="380" r="11" fill="#E53935" stroke="#7A1A14" stroke-width="2"/>${hit(488, 368, 26, 26)}${hit(560, 418, 26, 26)}</g>` +
    `<g id="blueB"><circle cx="630" cy="390" r="11" fill="#5FF6FF" stroke="#24324A" stroke-width="3"/><circle cx="545" cy="470" r="11" fill="#5FF6FF" stroke="#24324A" stroke-width="3"/>${hit(618, 378, 26, 26)}${hit(533, 458, 26, 26)}</g>`;
  EPISODES.push({ n:115, season:10, title:'The Archery Score', icon:'🎯', setting:'The castle fair',
    tip:'Never point anything sharp at someone. Carry it pointing down.',
    grown:'Archery was a big part of medieval English life, and scoring rings give a natural way to practice addition: count each throw\'s points, then add. Here both teams reach four, so the honest answer is a tie, a good chance to talk about checking before declaring a winner. Real arrows, sticks and scissors are always carried pointing at the ground.',
    scene: target,
    async run(E){
      crew(E, 'myra');
      await opener(E, 115, 'The Archery Score');
      E.$('front').innerHTML = '';
      await E.say('e_target');
      await gadgetLine(E, '🔢', 'Number Lens');
      await E.tap('rings', 'm_rings'); E.sfx.scan();
      await E.say('a_rings');
      await E.tap('redB', 'm_red'); E.sfx.boop();
      await E.say('e_red');
      await E.tap('blueB', 'm_blue'); E.sfx.boop();
      join(E, 'veena', 450);
      await E.say('v_blue');
      await leave(E, 'veena');
      const ids = ['wRed', 'wBlue', 'wTie'];
      E.$('front').innerHTML = tray('scorePick', 380, 800, 300, 160, three(ids, [
        `<circle cx="38" cy="50" r="22" fill="#E53935"/>${label(38, 112, 'red')}`,
        `<circle cx="38" cy="50" r="22" fill="#5FF6FF" stroke="#24324A" stroke-width="3"/>${label(38, 112, 'blue')}`,
        `<circle cx="24" cy="50" r="16" fill="#E53935"/><circle cx="52" cy="50" r="16" fill="#5FF6FF" stroke="#24324A" stroke-width="3"/>${label(38, 112, 'a tie')}`]));
      await E.choice(ids, 'wTie', 'm_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('m_yes');
      join(E, 'veena', 450);
      await finish(E, 'Score Keeper');
    }
  });

  /* ================= 116 ================= */
  const GRID = [['🌳', '🐴', '🍞'], ['💧', '⛺', '🏰'], ['🌾', '🐑', '🌸']];
  const mapRoom = () => hallBack('#D8CBB4') +
    `<rect x="380" y="272" width="360" height="330" rx="10" fill="#F3E2B3" stroke="#A9823A" stroke-width="6"/>` +
    `<g id="nums">${[1,2,3].map((n, i) => txt(490 + i*90, 312, String(n), 26, '#B3261E', 700)).join('')}${hit(440, 284, 280, 38)}</g>` +
    `<g id="lets">${['A','B','C'].map((l, i) => txt(414, 374 + i*80, l, 26, '#B3261E', 700)).join('')}${hit(390, 332, 46, 250)}</g>` +
    GRID.map((row, r) => row.map((e, c) => `<g id="g${r}${c}"><rect x="${446 + c*90}" y="${328 + r*80}" width="88" height="78" fill="${(r + c)%2 ? '#EAD7A6' : '#F7EBCB'}" stroke="#A9823A" stroke-width="2"/><text x="${490 + c*90}" y="${380 + r*80}" font-size="40" text-anchor="middle">${e}</text></g>`).join('')).join('') +
    `<g id="rowB"><rect id="rowBbox" x="440" y="406" width="280" height="80" fill="none" stroke="#2F6FD6" stroke-width="0"/>${hit(446, 408, 266, 76)}</g>`;
  EPISODES.push({ n:116, season:10, title:'The Castle Map Grid', icon:'🗺️', setting:'The castle map room',
    tip:'Learn your home address by heart.',
    grown:'Grid references (a letter for the row, a number for the column) are how many maps, board games and spreadsheets name a single square. Kids practice two-step thinking: find the row, then move across to the column. Knowing their own address by heart is just as useful in real life if they ever need help getting home.',
    scene: mapRoom,
    async run(E){
      crew(E, 'veena');
      await opener(E, 116, 'The Castle Map Grid');
      E.$('front').innerHTML = '';
      await E.say('e_grid');
      await gadgetLine(E, '🔦', 'Map Light');
      await E.tap('lets', 'v_letters'); E.sfx.scan();
      await E.say('e_letters');
      await E.tap('nums', 'v_numbers'); E.sfx.scan();
      join(E, 'sanvi', 450);
      await E.say('s_numbers');
      await leave(E, 'sanvi');
      await E.tap('rowB', 'v_rowb'); E.node('rowBbox').setAttribute('stroke-width', '6'); E.sfx.click();
      await E.say('e_rowb');
      const ids = ['gTent', 'gTower', 'gBread'];
      const sq = (e) => `<rect x="10" y="16" width="56" height="64" rx="6" fill="#F7EBCB" stroke="#A9823A" stroke-width="2"/><text x="38" y="62" font-size="34" text-anchor="middle">${e}</text>`;
      E.$('front').innerHTML = tray('gridPick', 380, 800, 300, 160, three(ids, [`${sq('⛺')}${label(38, 112, 'tent')}`, `${sq('🏰')}${label(38, 112, 'tower')}`, `${sq('🍞')}${label(38, 112, 'bread')}`]));
      await E.choice(ids, 'gTower', 'v_which');
      E.$('front').innerHTML = '';
      E.node('g12').querySelector('rect').setAttribute('fill', '#BDF2CF'); E.sfx.cheer();
      await E.say('v_yes');
      join(E, 'sanvi', 450);
      await finish(E, 'Grid Map');
    }
  });

  /* ================= 117 ================= */
  const tart = (x, y) => `<g transform="translate(${x} ${y})"><ellipse rx="18" ry="8" fill="#D9A066"/><ellipse cy="-3" rx="14" ry="5" fill="#8E2C6A"/></g>`;
  const feast = () => hallBack('#D8CBB4') +
    `<rect x="380" y="500" width="360" height="26" rx="6" fill="#8A5A33"/><path d="M400 526 V660 M720 526 V660" stroke="#6B4E3A" stroke-width="10"/>` +
    `<g id="tarts"><g id="tartRow">${Array.from({length: 12}, (_, i) => tart(400 + (i%6)*40 + 70, 440 + Math.floor(i/6)*30)).join('')}</g>${hit(450, 420, 240, 72)}</g>` +
    `<g id="plates">${[0,1,2,3].map(i => `<g><ellipse cx="${420 + i*90}" cy="496" rx="34" ry="10" fill="#FFFFFF" stroke="#C9D3E2" stroke-width="3"/><g id="pl${i}" style="display:none">${[0,1,2].map(j => tart(404 + i*90 + j*16, 490 - j*4)).join('')}</g></g>`).join('')}${hit(380, 482, 360, 30)}</g>`;
  EPISODES.push({ n:117, season:10, title:'The Royal Feast', icon:'🥧', setting:'The castle great hall',
    tip:'Always wash your hands with soap before you eat.',
    grown:'Dealing out items one at a time, round and round, is how children first understand division: 12 tarts shared among 4 plates gives 3 each. It works with any snack, toy or card game. Medieval feasts were eaten mostly with hands and knives, so handwashing mattered then too. Soap and twenty seconds of scrubbing is the modern standard.',
    scene: feast,
    async run(E){
      crew(E, 'sanvi');
      await opener(E, 117, 'The Royal Feast');
      E.$('front').innerHTML = '';
      await E.say('e_yum');
      await gadgetLine(E, '🍽️', 'Fair Share Plates');
      await E.tap('tarts', 's_tarts'); E.sfx.boop();
      await E.say('e_count');
      await E.tap('plates', 's_plates'); E.sfx.click();
      join(E, 'anvi', 450, .8);
      await E.say('an_plates');
      await leave(E, 'anvi');
      await E.tap('tarts', 's_deal');
      hide(E, 'tartRow'); [0,1,2,3].forEach(i => show(E, 'pl' + i)); E.sfx.pop();
      await E.say('e_deal');
      const ids = ['t2', 't3', 't4'];
      E.$('front').innerHTML = tray('tartPick', 380, 800, 300, 160, three(ids, [big(38, 66, '2'), big(38, 66, '3'), big(38, 66, '4')]));
      await E.choice(ids, 't3', 's_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('s_yes');
      join(E, 'anvi', 450, .8); join(E, 'myra', 600, .8);
      await finish(E, 'Fair Share');
    }
  });

  /* ================= 118 ================= */
  const forge = () => hallBack('#C9BBA6') +
    `<g><rect x="660" y="430" width="150" height="230" rx="10" fill="#7E5A3C" stroke="#4A3524" stroke-width="5"/><path d="M700 520 q-20 -30 0 -70 q10 30 20 10 q16 40 -20 60z" fill="#FF7A45"/><path d="M712 520 q-8 -16 0 -34 q8 14 0 34z" fill="#FFE14D"/></g>` +
    `<rect x="380" y="560" width="250" height="24" rx="6" fill="#8A5A33"/><path d="M400 584 V660 M610 584 V660" stroke="#6B4E3A" stroke-width="10"/>` +
    `<g id="shoe"><path d="M420 548 a24 24 0 1 1 48 0" stroke="#5D6B80" stroke-width="12" fill="none" stroke-linecap="round"/>${hit(410, 506, 68, 50)}</g>` +
    `<g id="spoon"><ellipse cx="520" cy="530" rx="14" ry="20" fill="#C98E5B"/><path d="M520 548 v12" stroke="#C98E5B" stroke-width="8"/>${hit(500, 504, 40, 56)}</g>` +
    `<g id="pile"><path d="M546 560 q36 -46 76 0z" fill="#E0C08A"/><g id="nails" style="opacity:.25">${[[566,548],[586,540],[602,550]].map(([x, y]) => `<path d="M${x} ${y} l10 -6" stroke="#5D6B80" stroke-width="4" stroke-linecap="round"/>`).join('')}</g>${hit(540, 512, 90, 50)}</g>` +
    `<g id="magnet" style="display:none"><path d="M580 470 v-24 a20 20 0 0 1 40 0 v24 h-12 v-24 a8 8 0 0 0 -16 0 v24z" fill="#E53935"/><rect x="580" y="462" width="12" height="10" fill="#C9D3E2"/><rect x="608" y="462" width="12" height="10" fill="#C9D3E2"/></g>`;
  EPISODES.push({ n:118, season:10, title:"The Blacksmith's Magnet", icon:'🧲', setting:"The blacksmith's forge",
    tip:'Never touch hot metal or go near a fire. Never put magnets in your mouth.',
    grown:'Magnets attract iron and steel but not wood, sawdust, plastic or most other metals, which makes them a handy way to sort materials. Testing objects around the house with a fridge magnet is an easy experiment. Small magnets are dangerous if swallowed, so they should stay well away from young children\'s mouths.',
    scene: forge,
    async run(E){
      crew(E, 'myra');
      await opener(E, 118, "The Blacksmith's Magnet");
      E.$('front').innerHTML = '';
      await E.say('e_hot');
      await gadgetLine(E, '🧲', 'Super Magnet');
      await E.tap('shoe', 'm_nail'); E.sfx.click();
      await E.say('e_stick');
      await E.tap('spoon', 'm_wood'); E.sfx.boop();
      join(E, 'veena', 470);
      await E.say('v_wood');
      await leave(E, 'veena');
      await E.tap('pile', 'm_pile'); E.sfx.scan();
      await E.say('e_pile');
      const ids = ['fHands', 'fMagnet', 'fBlow'];
      E.$('front').innerHTML = tray('forgePick', 380, 800, 300, 160, three(ids, [
        `<path d="M24 80 v-40 a6 6 0 0 1 12 0 v20 v-30 a6 6 0 0 1 12 0 v30 v-24 a6 6 0 0 1 12 0 v44z" fill="#F2C9A0"/>${label(38, 112, 'dig')}`,
        `<path d="M16 70 v-30 a22 22 0 0 1 44 0 v30 h-14 v-30 a8 8 0 0 0 -16 0 v30z" fill="#E53935"/>${label(38, 112, 'magnet')}`,
        `<path d="M10 50 h40 q14 0 10 -12 M10 64 h50" stroke="#8FCBF2" stroke-width="5" fill="none"/>${label(38, 112, 'blow')}`]));
      await E.choice(ids, 'fMagnet', 'm_which');
      E.$('front').innerHTML = '';
      show(E, 'magnet'); E.node('nails').style.opacity = 1; E.sfx.click(); moveTo(E, 'nails', 10, -60, 900);
      await E.say('m_yes');
      join(E, 'veena', 470);
      await finish(E, 'Magnet');
    }
  });

  /* ================= 119 ================= */
  const chapel = () => hallBack('#D6CEC2') +
    `<path d="M480 560 V320 a80 80 0 0 1 160 0 V560z" fill="#5D4A2E"/>` +
    `<g id="wRed"><path d="M488 552 V330 a72 72 0 0 1 72 -72 V552z" fill="#E53935" opacity=".85"/>${hit(490, 300, 66, 250)}</g>` +
    `<g id="wYellow"><path d="M562 552 V258 a72 72 0 0 1 70 72 V552z" fill="#FFD43B" opacity=".9"/>${hit(564, 300, 66, 250)}</g>` +
    `<g id="gap"><rect x="540" y="430" width="44" height="60" fill="#D6CEC2" stroke="#5D4A2E" stroke-width="4"/><rect id="fixed" x="540" y="430" width="44" height="60" fill="#FF8A1E" stroke="#5D4A2E" stroke-width="4" style="display:none"/></g>` +
    `<path d="M560 258 V552 M488 400 H632" stroke="#5D4A2E" stroke-width="6"/>` +
    `<g id="floor"><ellipse cx="520" cy="710" rx="70" ry="16" fill="#E53935" opacity=".35"/><ellipse cx="600" cy="710" rx="70" ry="16" fill="#FFD43B" opacity=".45"/><ellipse cx="560" cy="710" rx="30" ry="12" fill="#FF8A1E" opacity=".6"/>${hit(520, 690, 80, 40)}</g>`;
  EPISODES.push({ n:119, season:10, title:'The Colored Window', icon:'🪟', setting:'The castle chapel',
    tip:'Never lean on windows or screens, and stay away from broken glass.',
    grown:'Medieval stained glass was made by adding metal compounds to molten glass to color it. Red and yellow paint mix to make orange, a classic first color-mixing lesson (colored light mixes a little differently, but kids see the same idea here). Window screens are not strong enough to hold a child, so the rule is never to lean on them.',
    scene: chapel,
    async run(E){
      crew(E, 'veena');
      await opener(E, 119, 'The Colored Window');
      E.$('front').innerHTML = '';
      await E.say('e_glass');
      await gadgetLine(E, '🎨', 'Color Mixer');
      await E.tap('wRed', 'v_red'); E.sfx.scan();
      await E.say('e_red');
      await E.tap('wYellow', 'v_yellow'); E.sfx.scan();
      join(E, 'anvi', 450, .8);
      await E.say('an_yellow');
      await leave(E, 'anvi');
      await E.tap('floor', 'v_both'); E.sfx.scan();
      await E.say('e_both');
      const ids = ['cRY', 'cBY', 'cRB'];
      const dots = (a, b) => `<circle cx="26" cy="50" r="18" fill="${a}"/><circle cx="50" cy="50" r="18" fill="${b}" opacity=".9"/>`;
      E.$('front').innerHTML = tray('colorPick10', 380, 800, 300, 160, three(ids, [
        `${dots('#E53935', '#FFD43B')}${label(38, 112, 'red+yellow')}`, `${dots('#2F6FD6', '#FFD43B')}${label(38, 112, 'blue+yellow')}`, `${dots('#E53935', '#2F6FD6')}${label(38, 112, 'red+blue')}`]));
      await E.choice(ids, 'cRY', 'v_which');
      E.$('front').innerHTML = '';
      show(E, 'fixed'); E.sfx.snap();
      await E.say('v_yes');
      join(E, 'anvi', 450, .8);
      await finish(E, 'Color');
    }
  });

  /* ================= 120 ================= */
  const gateHome = () => castleBack() + `<rect y="560" width="900" height="440" fill="#CDB892"/>` +
    `<path d="M520 520 V420 a60 60 0 0 1 120 0 V520z" fill="#3B2A1E"/><g id="shedView" style="display:none"><clipPath id="sclip"><path d="M520 520 V420 a60 60 0 0 1 120 0 V520z"/></clipPath><g clip-path="url(#sclip)"><rect x="510" y="350" width="140" height="180" fill="#8FCBF2"/><rect x="510" y="470" width="140" height="60" fill="#7CC36A"/><rect x="540" y="420" width="80" height="60" fill="#B07F4F"/><path d="M534 424 l46 -30 l46 30z" fill="#8A3B2E"/></g></g>` +
    `<g id="gBars">${[0,1,2,3,4].map(i => `<path d="M${530 + i*25} 400 V520" stroke="#5D6B80" stroke-width="7"/>`).join('')}</g>` +
    `<g id="note"><rect x="400" y="600" width="110" height="70" rx="6" fill="#F3E2B3" stroke="#A9823A" stroke-width="3"/>${[0,1].map(i => `<path d="M414 ${624 + i*20} h${80 - i*20}" stroke="#8A6A44" stroke-width="3"/>`).join('')}</g>` +
    `<g id="shields">${shield(580, 650, '#C0362C', SYM.lion, .75)}${shield(665, 650, '#2E7D4F', SYM.star + SYM.owl, .75)}${hit(540, 604, 165, 96)}</g>` +
    `<g id="guard"><circle cx="460" cy="470" r="18" fill="#9AA5B4"/><rect x="444" y="488" width="32" height="56" rx="8" fill="#7E8C9E"/><path d="M482 440 V560" stroke="#6B4E3A" stroke-width="5"/>${hit(436, 440, 56, 120)}</g>` +
    `<g id="glowH" style="opacity:0"><circle cx="580" cy="460" r="120" fill="#5FF6FF" opacity=".35"/></g>`;
  const spaceKey = `<g><rect x="300" y="300" width="300" height="220" rx="18" fill="#FFF8E6" stroke="#A9823A" stroke-width="6"/>` +
    `<circle cx="400" cy="400" r="46" fill="#5FF6FF" opacity=".35"/><circle cx="400" cy="390" r="22" fill="none" stroke="#FFD43B" stroke-width="9"/><path d="M400 412 V470 M400 446 h16 M400 462 h12" stroke="#FFD43B" stroke-width="9"/>` +
    `<path d="M510 470 q-6 -50 20 -80 q26 30 20 80z" fill="#E4EFFA" stroke="#5D6B80" stroke-width="3"/><circle cx="530" cy="420" r="8" fill="#5FB8F2"/><path d="M516 470 l-10 14 h16z M544 470 l10 14 h-16z" fill="#E53935"/>` +
    `<circle cx="570" cy="360" r="3" fill="#FFD43B"/><circle cx="490" cy="350" r="3" fill="#FFD43B"/>${txt(450, 505, 'Next: space and time!', 20, '#24324A', 700)}</g>`;
  EPISODES.push({ n:120, season:10, title:'The Family Password', icon:'🔑', setting:'The castle gate',
    tip:"Make a family code word. If someone picking you up doesn't know it, don't go. Tell a grown-up.",
    grown:'Castle guards used watchwords to tell friends from strangers. Many families use the same idea today: a secret code word that any grown-up picking up a child must know. Choose one together that is easy for your child to remember but hard to guess, and practice what to do if someone does not know it.',
    scene: gateHome,
    async run(E){
      crew(E, 'veena');
      await opener(E, 120, 'The Family Password');
      E.$('front').innerHTML = '';
      await E.say('e_pass');
      await gadgetLine(E, 'wheel', 'Code Wheel');
      await E.tap('note', 'v_note'); E.sfx.scan();
      await E.say('e_note');
      await E.tap('shields', 'v_shield'); E.sfx.scan();
      join(E, 'myra', 460, .8);
      await E.say('m_shield');
      await leave(E, 'myra');
      await E.tap('guard', 'v_guard'); E.sfx.scan();
      await E.say('a_guard');
      const ids = ['pLion', 'pOwl', 'pTree'];
      E.$('front').innerHTML = tray('passPick', 380, 800, 300, 160, three(ids, [
        `<g transform="translate(38 50)">${SYM.lion.replace(/r="16"/, 'r="22"')}</g>${label(38, 112, 'lion')}`,
        `<g transform="translate(38 20) scale(1.6)">${SYM.owl}</g>${label(38, 112, 'owl')}`,
        `<g transform="translate(38 52)">${SYM.tree}</g>${label(38, 112, 'tree')}`]));
      await E.choice(ids, 'pOwl', 'v_which');
      E.$('front').innerHTML = '';
      E.node('glowH').style.transition = 'opacity 1s'; E.node('glowH').style.opacity = 1; E.sfx.whoosh();
      hide(E, 'gBars'); show(E, 'shedView');
      await E.say('v_yes');
      E.$('front').innerHTML = spaceKey; E.sfx.pop();
      await E.say('e_space');
      E.$('front').innerHTML = '';
      join(E, 'myra', 640, .8); join(E, 'sanvi', 460, .8);
      await finish(E, 'Castle Spy');
    }
  });

  if(!document.getElementById('s10css')){ const st = document.createElement('style'); st.id = 's10css'; st.textContent = '@keyframes flick10{0%,100%{transform:translate(560px,384px) scale(1)}50%{transform:translate(560px,384px) scale(1.08,.92)}}'; document.head.appendChild(st); }
})();
