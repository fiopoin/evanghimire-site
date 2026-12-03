/* Evan & Aama, Season 11: Spies of Space and Time */
(function(){
  const EPISODES = window.EPISODES;
  const { moveTo, hide, show, txt, tray, three } = window.S4H;
  const { opener, gadgetLine, finish, crew, join, leave, trade, yard, label } = window.SPY;
  const hit = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#000" opacity="0"/>`;
  const big = (x, y, s, c, sz) => txt(x, y, s, sz || 40, c || '#24324A', 700);
  const SUIT = { orion: 'orionsp', kestrel: 'kestrelsp' };
  /* space crew: Evan and the cousins in space suits */
  const spCrew = (E, k) => { crew(E, null); E.evanSuit(true); E.evanSet(275, 955); E.person(k, 95, 945, { scale: .85, img: SUIT[k] }); };
  const spJoin = (E, k, x) => E.person(k, x || 470, 945, { scale: .85, fade: true, img: SUIT[k] });
  const spTrade = async (E, out, inn) => { await E.personOut(out, 350); E.person(inn, 95, 945, { scale: .85, fade: true, img: SUIT[inn] }); };
  const stars = (n, h) => Array.from({length: n}, (_, i) => `<circle cx="${(i*137)%900}" cy="${(i*71)%(h || 1000)}" r="${1 + (i%3)*.7}" fill="#FFFFFF" opacity="${.4 + (i%4)*.15}"/>`).join('');
  const space = () => `<rect width="900" height="1000" fill="#0E1633"/>` + stars(80);
  const floorPanel = () => `<rect y="680" width="900" height="320" fill="#5D6B80"/><path d="M0 680 H900" stroke="#9AA5B4" stroke-width="6"/>${Array.from({length: 6}, (_, i) => `<path d="M${i*150 + 75} 680 V1000" stroke="#4A5566" stroke-width="3"/>`).join('')}`;
  const station = () => `<rect width="900" height="1000" fill="#DDE4EE"/><rect x="0" y="80" width="900" height="600" fill="#E9EEF5"/>${[0,1,2,3,4,5].map(i => `<rect x="${20 + i*150}" y="110" width="120" height="80" rx="8" fill="#C9D3E2"/>`).join('')}` + floorPanel();
  const sp = (k) => k;

  /* ================= 121 ================= */
  const pad = () => `<defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#28366E"/><stop offset="1" stop-color="#F4A96A"/></linearGradient></defs><rect width="900" height="1000" fill="url(#dusk)"/>` + stars(30, 400) +
    `<rect y="660" width="900" height="340" fill="#7E8C9E"/>` +
    `<g id="rocket"><g id="rocketBody"><path d="M560 260 q-50 70 -50 200 v160 h100 v-160 q0 -130 -50 -200z" fill="#F4F6FA" stroke="#5D6B80" stroke-width="4"/><circle cx="560" cy="400" r="22" fill="#5FB8F2" stroke="#5D6B80" stroke-width="4"/><path d="M510 560 l-34 60 h34z M610 560 l34 60 h-34z" fill="#E53935"/>${txt(560, 500, 'SPY', 20, '#E53935', 700)}<g id="flameR" style="opacity:0"><path d="M520 620 q40 120 80 0z" fill="#FF9F43"/><path d="M538 620 q22 70 44 0z" fill="#FFE14D"/></g></g>${hit(500, 270, 120, 330)}</g>` +
    `<g id="engine"><rect x="526" y="620" width="68" height="30" rx="6" fill="#4A5566"/>${hit(510, 610, 100, 50)}</g>` +
    `<g id="balloon"><ellipse cx="760" cy="440" rx="40" ry="50" fill="#E53935"/><path d="M760 490 l-8 14 h16z" fill="#C62828"/><path id="puff" d="M760 520 q-10 20 0 40 q10 20 0 40" stroke="#FFFFFF" stroke-width="5" fill="none" opacity="0"/>${hit(716, 386, 88, 130)}</g>`;
  EPISODES.push({ n:121, season:11, title:'Spies of Space and Time', icon:'🚀', setting:'The backyard launch pad',
    tip:'Never play with fireworks or matches. Only trained grown-ups launch rockets.',
    grown:'Rockets work by pushing hot gas out of the engine very fast; the gas pushes back on the rocket, sending it the other way (Newton\'s third law). A balloon let go across a room shows the same idea. Fireworks and model rocket engines cause many injuries each year, so they are for trained adults only.',
    scene: pad,
    async run(E){
      spCrew(E, 'kestrel');
      await opener(E, 121, 'Spies of Space and Time');
      E.$('front').innerHTML = '';
      await E.say('e_suit');
      await gadgetLine(E, '🛰️', 'Rocket Scanner');
      await E.tap('balloon', 'k_balloon');
      E.node('puff').setAttribute('opacity', '1'); E.sfx.whoosh(); moveTo(E, 'balloon', 0, -120, 900);
      await E.say('e_balloon');
      await E.tap('engine', 'k_engine'); E.sfx.scan();
      await E.say('a_engine');
      await E.tap('rocket', 'k_rocket'); E.sfx.scan();
      await E.say('e_rocket');
      const ids = ['rUp', 'rDown', 'rSide'];
      const mini = (rot) => `<g transform="rotate(${rot} 38 50)"><path d="M38 20 q-12 16 -12 40 h24 q0 -24 -12 -40z" fill="#F4F6FA" stroke="#5D6B80" stroke-width="3"/><path d="M30 62 q8 18 16 0z" fill="#FF9F43"/></g>`;
      E.$('front').innerHTML = tray('rocketPick', 380, 800, 300, 160, three(ids, [
        `${mini(0)}${label(38, 112, 'up')}`, `${mini(180)}${label(38, 112, 'down')}`, `${mini(90)}${label(38, 112, 'sideways')}`]));
      await E.choice(ids, 'rUp', 'k_which');
      E.$('front').innerHTML = '';
      E.node('flameR').style.opacity = 1; E.sfx.whoosh(); moveTo(E, 'rocketBody', 0, -700, 2600);
      await E.say('k_yes');
      await finish(E, 'Blast Off');
    }
  });

  /* ================= 122 ================= */
  const moonScene = () => space() +
    `<g id="sunM"><circle cx="160" cy="330" r="60" fill="#FFD43B"/><circle cx="160" cy="330" r="80" fill="#FFD43B" opacity=".25"/>${hit(80, 250, 160, 160)}</g>` +
    `<path d="M240 330 H500" stroke="#FFE14D" stroke-width="3" stroke-dasharray="10 10" opacity=".6"/>` +
    `<g id="moon"><circle cx="560" cy="330" r="60" fill="#3B4560"/><path d="M560 270 a60 60 0 0 0 0 120z" fill="#F4F6FA"/>${hit(496, 266, 128, 128)}</g>` +
    `<g id="earthG"><circle cx="560" cy="560" r="70" fill="#2F6FD6"/><path d="M520 530 q20 -20 40 0 q10 30 -20 40z M580 590 q30 -10 30 20 q-20 10 -30 -20z" fill="#2FBF71"/>${hit(486, 486, 148, 148)}</g>` +
    `<ellipse cx="560" cy="560" rx="230" ry="230" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="6 10" opacity=".35"/>`;
  EPISODES.push({ n:122, season:11, title:"The Moon's Many Faces", icon:'🌗', setting:'Space, near the moon',
    tip:'Stay with your buddy and your grown-up on walks and trips.',
    grown:'The moon makes no light; half of it is always lit by the sun. As it travels around Earth about once a month, we see different amounts of that lit half: full, half, crescent and new. Try it at home with a lamp and a ball. Astronauts follow a buddy system on spacewalks, a good rule for kids on any outing.',
    scene: moonScene,
    async run(E){
      spCrew(E, 'orion');
      await opener(E, 122, "The Moon's Many Faces");
      E.$('front').innerHTML = '';
      await E.say('e_moon');
      await gadgetLine(E, '🔦', 'Light Tracker');
      await E.tap('sunM', 'o_sun'); E.sfx.scan();
      await E.say('a_sun');
      await E.tap('moon', 'o_half'); E.sfx.scan();
      await E.say('e_half');
      await E.tap('earthG', 'o_earth'); E.sfx.scan();
      spJoin(E, 'kestrel');
      await E.say('k_earth');
      await leave(E, 'kestrel');
      const ids = ['mYes', 'mNo'];
      E.$('front').innerHTML = tray('moonPick', 380, 800, 300, 160, three(ids.concat(['mMelt']), [
        `<path d="M50 30 a22 22 0 1 0 0 44 a16 16 0 1 1 0 -44z" fill="#F4F6FA"/>${label(38, 112, 'it shrinks')}`,
        `<circle cx="38" cy="52" r="22" fill="#3B4560"/><path d="M38 30 a22 22 0 0 1 0 44z" fill="#F4F6FA"/>${label(38, 112, 'always round')}`,
        `<ellipse cx="38" cy="62" rx="26" ry="10" fill="#F4F6FA"/>${label(38, 112, 'it melts')}`]));
      await E.choice(['mYes', 'mNo', 'mMelt'], 'mNo', 'o_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('o_yes');
      spJoin(E, 'kestrel');
      await finish(E, 'Moon Phase');
    }
  });

  /* ================= 123 ================= */
  const snack = () => station() +
    `<g id="crumbs">${[[460,300],[500,260],[540,320],[600,280],[650,340],[480,380],[620,400]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="10" height="8" rx="2" fill="#D9A066" transform="rotate(${i*30} ${x} ${y})"/>`).join('')}${hit(440, 240, 230, 180)}</g>` +
    `<g id="vent"><rect x="700" y="210" width="120" height="70" rx="8" fill="#9AA5B4"/>${[0,1,2,3].map(i => `<path d="M710 ${224 + i*14} h100" stroke="#5D6B80" stroke-width="4"/>`).join('')}</g>` +
    `<g id="tortilla"><ellipse cx="560" cy="560" rx="70" ry="20" fill="#F1D9A6" stroke="#C9A06A" stroke-width="3"/>${[[530,556],[570,566],[600,554]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#D9A066"/>`).join('')}${hit(486, 530, 148, 60)}</g>`;
  EPISODES.push({ n:123, season:11, title:'The Floating Snack', icon:'🌮', setting:'The space station',
    tip:'Sit down when you eat, take small bites, and never run with food in your mouth.',
    grown:'Astronauts on the space station float because the station and everything in it are in free fall around Earth together. Crumbs float too and can drift into equipment or eyes, which is why astronauts often eat tortillas instead of bread. Sitting down to eat and taking small bites helps prevent choking in young children.',
    scene: snack,
    async run(E){
      spCrew(E, 'kestrel');
      await opener(E, 123, 'The Floating Snack');
      E.$('front').innerHTML = '';
      E.node('crumbs').style.animation = 'float11 3s ease-in-out infinite';
      await E.say('e_float');
      await gadgetLine(E, '🧹', 'Crumb Catcher');
      await E.tap('crumbs', 'k_crumbs'); E.sfx.scan();
      await E.say('a_crumbs');
      await E.tap('vent', 'k_air'); E.sfx.whoosh();
      await E.say('e_air');
      await E.tap('tortilla', 'k_tortilla'); E.sfx.scan();
      spJoin(E, 'orion');
      await E.say('o_tortilla');
      await leave(E, 'orion');
      const ids = ['fCracker', 'fTortilla', 'fChips'];
      E.$('front').innerHTML = tray('snackPick', 380, 800, 300, 160, three(ids, [
        `<rect x="14" y="30" width="48" height="44" rx="4" fill="#E0B070"/>${[0,1,2].map(i => `<circle cx="${26 + i*12}" cy="52" r="2.5" fill="#A96D3B"/>`).join('')}<circle cx="66" cy="28" r="3" fill="#E0B070"/><circle cx="8" cy="80" r="3" fill="#E0B070"/>${label(38, 112, 'cracker')}`,
        `<ellipse cx="38" cy="54" rx="30" ry="14" fill="#F1D9A6" stroke="#C9A06A" stroke-width="2"/>${label(38, 112, 'tortilla')}`,
        `<path d="M14 70 l14 -34 l14 34z M36 70 l14 -34 l14 34z" fill="#FFC94A"/><circle cx="60" cy="26" r="3" fill="#FFC94A"/>${label(38, 112, 'chips')}`]));
      await E.choice(ids, 'fTortilla', 'k_which');
      E.$('front').innerHTML = '';
      E.node('crumbs').style.animation = ''; hide(E, 'crumbs'); E.sfx.cheer();
      await E.say('k_yes');
      spJoin(E, 'orion');
      await finish(E, 'Space Snack');
    }
  });

  /* ================= 124 ================= */
  const mars = () => `<defs><linearGradient id="msk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9A48A"/><stop offset="1" stop-color="#F2C9A0"/></linearGradient></defs><rect width="900" height="1000" fill="url(#msk)"/>` +
    `<path d="M0 520 q150 -80 300 -20 q200 -100 380 0 q120 -40 220 10 V1000 H0z" fill="#B8562E"/>` + `<rect y="600" width="900" height="400" fill="#C4673A"/>` +
    `<g id="dust">${Array.from({length: 18}, (_, i) => `<circle cx="${420 + (i*37)%280}" cy="${640 + (i*13)%60}" r="${3 + i%3}" fill="#9E4524"/>`).join('')}${hit(410, 620, 290, 90)}</g>` +
    `<g id="nail"><path d="M560 560 l90 -16" stroke="#B5651D" stroke-width="10" stroke-linecap="round"/><rect x="644" y="534" width="10" height="26" rx="3" fill="#A0522D"/>${hit(546, 520, 120, 60)}</g>` +
    `<g id="mrock"><path d="M420 590 q20 -60 80 -50 q50 10 40 60z" fill="#A0522D" stroke="#7A3A1E" stroke-width="4"/>${hit(414, 530, 130, 70)}</g>` +
    `<g><rect x="730" y="430" width="90" height="60" rx="8" fill="#E4EFFA" stroke="#5D6B80" stroke-width="3"/><circle cx="750" cy="500" r="14" fill="#5D6B80"/><circle cx="800" cy="500" r="14" fill="#5D6B80"/><path d="M775 430 v-30 h20" stroke="#5D6B80" stroke-width="4"/></g>`;
  EPISODES.push({ n:124, season:11, title:'Why Is Mars Red?', icon:'🔴', setting:'The surface of Mars',
    tip:"Rusty nails and metal can be sharp. Don't touch them. Tell a grown-up.",
    grown:'Mars looks red because its dust and rocks contain iron oxide, the same compound as rust on an old nail. Over billions of years, iron in Martian rocks combined with oxygen and broke down into fine red dust that winds spread across the planet. Rusty metal can have sharp edges, so kids should point it out to a grown-up rather than pick it up.',
    scene: mars,
    async run(E){
      spCrew(E, 'orion');
      await opener(E, 124, 'Why Is Mars Red?');
      E.$('front').innerHTML = '';
      await E.say('e_red');
      await gadgetLine(E, '🪨', 'Rock Scanner');
      await E.tap('dust', 'o_dust'); E.sfx.scan();
      await E.say('a_dust');
      await E.tap('nail', 'o_nail'); E.sfx.scan();
      await E.say('e_nail');
      await E.tap('mrock', 'o_rock'); E.sfx.scan();
      spJoin(E, 'kestrel');
      await E.say('k_rock');
      await leave(E, 'kestrel');
      const ids = ['rRust', 'rPaint', 'rFire'];
      E.$('front').innerHTML = tray('marsPick', 380, 800, 300, 160, three(ids, [
        `<path d="M14 60 l48 -10" stroke="#B5651D" stroke-width="9" stroke-linecap="round"/>${[[24,64],[40,52],[54,58]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#A0522D"/>`).join('')}${label(38, 112, 'rust')}`,
        `<rect x="20" y="30" width="36" height="44" rx="4" fill="#E53935"/><rect x="20" y="24" width="36" height="10" fill="#9AA5B4"/>${label(38, 112, 'red paint')}`,
        `<path d="M38 80 q-26 -10 -10 -40 q4 14 10 6 q-2 -20 10 -30 q20 30 6 64z" fill="#FF7A45"/>${label(38, 112, 'fire')}`]));
      await E.choice(ids, 'rRust', 'o_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('o_yes');
      spJoin(E, 'kestrel');
      await finish(E, 'Red Planet');
    }
  });

  /* ================= 125 ================= */
  const foot = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><ellipse rx="14" ry="10" fill="#6B4E2E"/><path d="M-4 -8 l-16 -22 M0 -10 v-28 M4 -8 l16 -22" stroke="#6B4E2E" stroke-width="7" stroke-linecap="round"/></g>`;
  const jurassic = () => `<defs><linearGradient id="jsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ED7C4"/><stop offset="1" stop-color="#F3E7C2"/></linearGradient></defs><rect width="900" height="1000" fill="url(#jsk)"/>` +
    `<path d="M380 470 l60 -150 l50 120 l60 -170 l70 200 z" fill="#8A9A7A" opacity=".6"/>` +
    [[400, 380], [840, 420]].map(([x, y]) => `<path d="M${x} 560 V${y}" stroke="#6B4E2E" stroke-width="10"/>${[-40, 0, 40].map(a => `<path d="M${x} ${y} q${a} -40 ${a*2} -20" stroke="#3E8E5A" stroke-width="12" fill="none" stroke-linecap="round"/>`).join('')}`).join('') +
    `<rect y="560" width="900" height="440" fill="#B79868"/>` +
    `<g id="pClose">${[[430, 630], [462, 655], [494, 630], [526, 655]].map(([x, y]) => foot(x, y, .8)).join('')}${hit(410, 590, 140, 90)}</g>` +
    `<g id="pFar">${[[540, 740], [630, 700], [720, 740]].map(([x, y]) => foot(x, y, .8)).join('')}${hit(515, 660, 230, 110)}</g>` +
    `<g id="pBig">${foot(470, 790, 1.4)}${hit(430, 730, 80, 80)}</g>` +
    `<g opacity=".5"><path d="M760 460 q30 -60 70 -40 q20 20 0 40 q-10 40 -30 60 l-10 40 h-12 l4 -40 q-30 -20 -22 -60z" fill="#5D7A4A"/></g>`;
  EPISODES.push({ n:125, season:11, title:'Dinosaur Footprints', icon:'🦖', setting:'A muddy riverbank, long ago',
    tip:'In parks, stay on the trail and never go near wild animals.',
    grown:'Fossil trackways let scientists estimate how dinosaurs moved. Three-toed prints usually come from two-legged dinosaurs, and the stride (distance between steps) compared with foot size shows whether the animal was walking or running. Kids can test it on a beach or in snow: walk, then run, and compare the spacing.',
    scene: jurassic,
    async run(E){
      crew(E, 'himu');
      await opener(E, 125, 'Dinosaur Footprints');
      E.$('front').innerHTML = '';
      await E.say('e_wow');
      await gadgetLine(E, '🔍', 'Track Reader');
      await E.tap('pBig', 'h_print'); E.sfx.scan();
      await E.say('e_print');
      await E.tap('pClose', 'h_close'); E.sfx.step();
      await E.say('a_close');
      await E.tap('pFar', 'h_far'); E.sfx.step();
      await E.say('e_far');
      const ids = ['dClose', 'dFar', 'dOne'];
      const tiny = (pts) => pts.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="4" fill="#6B4E2E"/>`).join('');
      E.$('front').innerHTML = tray('dinoPick', 380, 800, 300, 160, three(ids, [
        `${tiny([[16,50],[28,56],[40,50],[52,56],[64,50]])}${label(38, 112, 'close steps')}`,
        `${tiny([[10,56],[38,46],[66,56]])}${label(38, 112, 'far steps')}`,
        `${tiny([[38,52]])}${label(38, 112, 'one print')}`]));
      await E.choice(ids, 'dFar', 'h_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('h_yes');
      await finish(E, 'Track Reader');
    }
  });

  /* ================= 126 ================= */
  const volcano = () => `<defs><linearGradient id="vsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FB8DE"/><stop offset="1" stop-color="#F6D2B0"/></linearGradient></defs><rect width="900" height="1000" fill="url(#vsk)"/>` +
    `<g opacity=".7"><ellipse cx="640" cy="200" rx="70" ry="30" fill="#9AA5B4"/><ellipse cx="680" cy="170" rx="50" ry="24" fill="#B9C0CA"/></g>` +
    `<path d="M440 560 L600 270 h80 L840 560z" fill="#5A4A44"/>` +
    `<g id="lava"><path d="M620 272 q10 60 -20 120 q-20 60 10 120 l20 48 h30 l-14 -60 q-20 -60 10 -120 q20 -60 4 -108z" fill="#FF6A2B"/><path d="M630 290 q6 40 -10 80" stroke="#FFE14D" stroke-width="5" fill="none"/>${hit(590, 270, 80, 200)}</g>` +
    `<rect y="560" width="900" height="440" fill="#3D7FB8"/><path d="M0 600 q30 -10 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" stroke="#9AD3F5" stroke-width="3" fill="none"/>` +
    `<g id="sea"><g id="steam" opacity=".5"><ellipse cx="640" cy="540" rx="40" ry="16" fill="#FFFFFF"/><ellipse cx="660" cy="520" rx="30" ry="12" fill="#FFFFFF"/></g>${hit(590, 500, 110, 80)}</g>` +
    `<g id="black"><path d="M440 560 h160 l-20 40 h-140z" fill="#24242A"/>${hit(440, 540, 160, 70)}</g>` +
    `<rect y="880" width="900" height="120" fill="#8A5A33"/><path d="M0 880 H900" stroke="#5D3A1E" stroke-width="8"/>${Array.from({length: 10}, (_, i) => `<path d="M${i*100 + 20} 880 V830 M${i*100 + 20} 830 h100" stroke="#5D3A1E" stroke-width="6"/>`).join('')}`;
  EPISODES.push({ n:126, season:11, title:'The Volcano Island', icon:'🌋', setting:'A volcanic island, long ago',
    tip:"Know your family's plan for emergencies, and always listen to grown-ups and rangers.",
    grown:'Lava is molten rock. When it pours into the sea it cools quickly into hard, dark rock (often basalt), and over many eruptions this builds new land. The Hawaiian Islands formed this way, and the Big Island is still growing. Make a simple family emergency plan together: where to meet and who to call.',
    scene: volcano,
    async run(E){
      crew(E, 'myra');
      await opener(E, 126, 'The Volcano Island');
      E.$('front').innerHTML = '';
      await E.say('e_far');
      await gadgetLine(E, '🌡️', 'Heat Spotter');
      await E.tap('lava', 'm_lava'); E.sfx.scan();
      await E.say('a_lava');
      await E.tap('sea', 'm_sea'); E.sfx.spray();
      await E.say('e_steam');
      await E.tap('black', 'm_rock'); E.sfx.scan();
      join(E, 'himu', 470);
      await E.say('h_rock');
      await leave(E, 'himu');
      const ids = ['iSand', 'iLava', 'iIce'];
      E.$('front').innerHTML = tray('islandPick', 380, 800, 300, 160, three(ids, [
        `<path d="M8 76 q30 -40 60 0z" fill="#F1D9A6"/>${label(38, 112, 'sand pile')}`,
        `<path d="M8 76 L30 30 h16 L68 76z" fill="#5A4A44"/><path d="M34 30 q4 20 -4 40" stroke="#FF6A2B" stroke-width="5" fill="none"/>${label(38, 112, 'cooled lava')}`,
        `<path d="M12 76 l14 -40 h24 l14 40z" fill="#DDF0FB" stroke="#8FCBF2" stroke-width="3"/>${label(38, 112, 'ice')}`]));
      await E.choice(ids, 'iLava', 'm_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('m_yes');
      join(E, 'himu', 470);
      await finish(E, 'Volcano');
    }
  });

  /* ================= 127 ================= */
  const iceAge = () => `<rect width="900" height="1000" fill="#CFE6F5"/>` + Array.from({length: 40}, (_, i) => `<circle cx="${(i*131)%900}" cy="${(i*67)%640}" r="${2 + i%3}" fill="#FFFFFF"/>`).join('') +
    `<path d="M0 520 q200 -60 450 -10 q250 -60 450 0 V1000 H0z" fill="#F4F8FC"/>` +
    `<g id="mammoth" transform="translate(420 330)">` +
    `<g id="fur"><ellipse cx="130" cy="150" rx="140" ry="100" fill="#7A4E2E"/>${Array.from({length: 14}, (_, i) => `<path d="M${10 + i*18} 200 q4 40 -4 70" stroke="#5E3A20" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}</g>` +
    `<rect x="40" y="220" width="40" height="90" rx="14" fill="#6B4226"/><rect x="180" y="220" width="40" height="90" rx="14" fill="#6B4226"/>` +
    `<ellipse cx="280" cy="110" rx="70" ry="66" fill="#7A4E2E"/>` +
    `<g id="ears"><ellipse cx="240" cy="96" rx="22" ry="28" fill="#5E3A20"/></g>` +
    `<circle cx="300" cy="96" r="7" fill="#24324A"/><path d="M330 140 q30 60 0 120" stroke="#7A4E2E" stroke-width="24" fill="none" stroke-linecap="round"/><path d="M310 160 q70 40 70 -20" stroke="#F4F1E6" stroke-width="12" fill="none" stroke-linecap="round"/>` +
    `${hit(0, 50, 260, 220)}</g>` +
    `<g id="earsHit">${hit(640, 390, 60, 80)}</g>` +
    `<g id="coatHit">${hit(220, 520, 110, 160)}</g>`;
  EPISODES.push({ n:127, season:11, title:'The Woolly Mammoth', icon:'🦣', setting:'The Ice Age, long ago',
    tip:'On cold days, wear layers, a hat and mittens, and come inside if your fingers hurt.',
    grown:'Woolly mammoths lived in the last Ice Age. Long outer hair over a woolly undercoat, a layer of fat, and small ears all held in body heat. Layered clothes work the same way by trapping warm air. Numb or painful fingers mean it is time to go inside and warm up.',
    scene: iceAge,
    async run(E){
      crew(E, 'kestrel');
      await opener(E, 127, 'The Woolly Mammoth');
      E.$('front').innerHTML = '';
      await E.say('e_cold');
      await gadgetLine(E, '🌡️', 'Heat Spotter');
      await E.tap('fur', 'k_fur'); E.sfx.scan();
      await E.say('e_fur');
      await E.tap('earsHit', 'k_ears'); E.sfx.scan();
      await E.say('a_ears');
      await E.tap('coatHit', 'k_coat'); E.sfx.scan();
      join(E, 'orion', 470);
      await E.say('o_coat');
      await leave(E, 'orion');
      const ids = ['wFur', 'wFire', 'wFan'];
      E.$('front').innerHTML = tray('warmPick', 380, 800, 300, 160, three(ids, [
        `<ellipse cx="38" cy="46" rx="28" ry="20" fill="#7A4E2E"/>${[0,1,2,3,4].map(i => `<path d="M${18 + i*10} 62 q2 12 -2 20" stroke="#5E3A20" stroke-width="4" fill="none"/>`).join('')}${label(38, 112, 'thick fur')}`,
        `<path d="M38 80 q-26 -10 -10 -40 q4 14 10 6 q-2 -20 10 -30 q20 30 6 64z" fill="#FF7A45"/>${label(38, 112, 'campfire')}`,
        `<circle cx="38" cy="48" r="24" fill="none" stroke="#9AA5B4" stroke-width="4"/><path d="M38 48 l-14 -12 M38 48 l14 -12 M38 48 v18" stroke="#5D6B80" stroke-width="5"/>${label(38, 112, 'a fan')}`]));
      await E.choice(ids, 'wFur', 'k_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('k_yes');
      join(E, 'orion', 470);
      await finish(E, 'Ice Age');
    }
  });

  /* ================= 128 ================= */
  const saturn = () => space() +
    `<g id="planet"><ellipse cx="560" cy="380" rx="210" ry="50" fill="none" stroke="#E8D3A0" stroke-width="22" opacity=".85"/>` +
    `<circle cx="560" cy="380" r="110" fill="#E3C08A"/><path d="M455 350 h210 M450 390 h220 M458 425 h204" stroke="#C99E62" stroke-width="10" opacity=".6"/>` +
    `<path d="M350 380 a210 50 0 0 0 420 0" fill="none" stroke="#E8D3A0" stroke-width="22" opacity=".95"/>` +
    `<path id="gapLine" d="M350 380 a210 50 0 0 0 420 0" fill="none" stroke="#0E1633" stroke-width="3"/></g>` +
    `<g id="ringHit">${hit(340, 400, 160, 60)}</g>` +
    `<g id="gapHit">${hit(620, 400, 150, 60)}</g>` +
    `<g id="zoomIn" style="display:none"><circle cx="420" cy="600" r="90" fill="#0E1633" stroke="#5FF6FF" stroke-width="5"/>${Array.from({length: 22}, (_, i) => `<path transform="translate(${360 + (i*29)%120} ${550 + (i*17)%100}) rotate(${i*23})" d="M0 0 l${4 + i%4*3} -3 l3 ${5 + i%3*3} l-6 2z" fill="${i%3 ? '#E8F4FF' : '#C9B08A'}"/>`).join('')}</g>` +
    `<g id="iceBit">${hit(370, 560, 100, 80)}</g>`;
  EPISODES.push({ n:128, season:11, title:"Saturn's Rings", icon:'🪐', setting:'Space, near Saturn',
    tip:'Play with hoops and toys in open spaces, away from stairs and streets.',
    grown:'Saturn\'s rings are not solid. They are made of countless pieces, mostly water ice with some rock and dust, ranging from tiny grains to chunks as big as a house, all orbiting Saturn. The rings are very wide but mostly thin, and gaps between them are cleared by Saturn\'s moons. A good backyard telescope can show them.',
    scene: saturn,
    async run(E){
      spCrew(E, 'orion');
      await opener(E, 128, "Saturn's Rings");
      E.$('front').innerHTML = '';
      await E.say('e_rings');
      await gadgetLine(E, '🔭', 'Zoom Lens');
      await E.tap('ringHit', 'o_ring'); show(E, 'zoomIn'); E.sfx.boop();
      await E.say('e_zoom');
      await E.tap('iceBit', 'o_ice'); E.sfx.scan();
      await E.say('a_ice');
      await E.tap('gapHit', 'o_gap');
      E.node('gapLine').setAttribute('stroke-width', '8'); E.sfx.scan();
      spJoin(E, 'kestrel');
      await E.say('k_gap');
      await leave(E, 'kestrel');
      hide(E, 'zoomIn');
      const ids = ['sHoop', 'sBits', 'sCloud'];
      E.$('front').innerHTML = tray('ringPick11', 380, 800, 300, 160, three(ids, [
        `<ellipse cx="38" cy="50" rx="30" ry="12" fill="none" stroke="#E8D3A0" stroke-width="8"/>${label(38, 112, 'solid hoop')}`,
        `${Array.from({length: 14}, (_, i) => `<circle cx="${10 + (i*19)%58}" cy="${36 + (i*7)%30}" r="${2 + i%3}" fill="${i%3 ? '#E8F4FF' : '#C9B08A'}" stroke="#9AA5B4" stroke-width=".8"/>`).join('')}${label(38, 112, 'ice and rock')}`,
        `<ellipse cx="38" cy="50" rx="30" ry="16" fill="#DDE4EE"/>${label(38, 112, 'a cloud')}`]));
      await E.choice(ids, 'sBits', 'o_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('o_yes');
      spJoin(E, 'kestrel');
      await finish(E, 'Ring Explorer');
    }
  });

  /* ================= 129 ================= */
  const egypt = () => `<defs><linearGradient id="esk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ED0F2"/><stop offset="1" stop-color="#FCE7B8"/></linearGradient></defs><rect width="900" height="1000" fill="url(#esk)"/><circle cx="140" cy="300" r="40" fill="#FFD43B"/>` +
    `<path d="M440 560 L620 250 L800 560z" fill="#E3C27A" stroke="#B9965F" stroke-width="4"/>${[330, 410, 490].map(y => `<path d="M${620 - (y - 250)*.58} ${y} H${620 + (y - 250)*.58}" stroke="#B9965F" stroke-width="3"/>`).join('')}` +
    `<rect y="560" width="900" height="440" fill="#EAD08F"/>` +
    `<g id="ramp"><path d="M360 640 L560 430 L600 430 L420 640z" fill="#C9A66A" stroke="#9A7A44" stroke-width="4"/>${hit(380, 450, 200, 180)}</g>` +
    `<g id="stone"><g id="stoneG"><rect x="380" y="600" width="64" height="44" fill="#D9C7A3" stroke="#9A8460" stroke-width="4"/>${hit(370, 590, 84, 64)}</g></g>` +
    `<g id="sled"><path d="M374 648 h80 q10 0 10 -8" stroke="#8A5A33" stroke-width="7" fill="none"/>${hit(364, 636, 104, 24)}</g>` +
    `<g opacity=".8"><ellipse cx="420" cy="676" rx="50" ry="8" fill="#5AA9D6" opacity=".4"/></g>`;
  EPISODES.push({ n:129, season:11, title:'The Pyramid Ramp', icon:'🔺', setting:'Ancient Egypt',
    tip:'Never climb on shelves or furniture to reach things. Ask a grown-up for help.',
    grown:'A ramp is a simple machine: pushing a load up a gentle slope takes less force than lifting it straight up, though you travel farther. Archaeologists think Egyptian builders used ramps and wooden sleds, wetting the sand to help them slide. Climbing furniture is a common cause of injuries.',
    scene: egypt,
    async run(E){
      crew(E, 'himu');
      await opener(E, 129, 'The Pyramid Ramp');
      E.$('front').innerHTML = '';
      await E.say('e_big');
      await gadgetLine(E, '🏗️', 'Builder Scanner');
      await E.tap('stone', 'h_stone'); E.sfx.scan();
      await E.say('e_stone');
      await E.tap('ramp', 'h_ramp'); E.sfx.scan();
      await E.say('a_ramp');
      await E.tap('sled', 'h_sled'); E.sfx.spray();
      await E.say('e_sled');
      const ids = ['uLift', 'uRamp', 'uThrow'];
      E.$('front').innerHTML = tray('rampPick', 380, 800, 300, 160, three(ids, [
        `<rect x="26" y="50" width="24" height="18" fill="#D9C7A3" stroke="#9A8460" stroke-width="2"/><path d="M38 46 V16 M30 24 l8 -10 l8 10" stroke="#B3261E" stroke-width="4" fill="none"/>${label(38, 112, 'lift straight')}`,
        `<path d="M6 80 L66 30 V80z" fill="#C9A66A"/><rect x="26" y="50" width="18" height="12" fill="#D9C7A3" stroke="#9A8460" stroke-width="2" transform="rotate(-40 35 56)"/>${label(38, 112, 'push up ramp')}`,
        `<rect x="10" y="60" width="18" height="14" fill="#D9C7A3" stroke="#9A8460" stroke-width="2"/><path d="M28 60 q20 -50 40 -20" stroke="#B3261E" stroke-width="3" stroke-dasharray="4 4" fill="none"/>${label(38, 112, 'throw it')}`]));
      await E.choice(ids, 'uRamp', 'h_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer(); moveTo(E, 'stoneG', 150, -170, 2200);
      await E.say('h_yes');
      await finish(E, 'Pyramid');
    }
  });

  /* ================= 130 ================= */
  const cometScene = () => space() +
    `<g id="sunC"><circle cx="140" cy="360" r="70" fill="#FFD43B"/><circle cx="140" cy="360" r="95" fill="#FFD43B" opacity=".25"/>${hit(60, 280, 160, 160)}</g>` +
    `<g id="windC" opacity=".7">${[300, 340, 380, 420].map(y => `<path d="M240 ${y} q20 -8 40 0 t40 0 t40 0" stroke="#FFE14D" stroke-width="3" fill="none"/>`).join('')}${hit(230, 280, 140, 160)}</g>` +
    `<g id="comet"><g id="cometG" transform="translate(560 360)"><path d="M0 -14 L260 -60 L260 60 L0 14z" fill="#BFE7FF" opacity=".55"/><path d="M0 -6 L220 -24 L220 24 L0 6z" fill="#FFFFFF" opacity=".6"/><circle r="22" fill="#9AA5B4"/><circle cx="-6" cy="-6" r="8" fill="#C9D3E2"/><circle r="34" fill="#BFE7FF" opacity=".35"/></g>${hit(510, 310, 100, 100)}</g>`;
  EPISODES.push({ n:130, season:11, title:"The Comet's Tail", icon:'☄️', setting:'Space, near the sun',
    tip:'Never throw snowballs or ice at people, and never at faces.',
    grown:'A comet is a chunk of ice and dust. Near the sun, its ice turns to gas and releases dust, forming a glowing cloud and tails. Sunlight and the solar wind (a stream of charged particles from the sun) push the tails away from the sun, so a comet\'s tail can even lead the comet as it heads back out. Snowballs are fun only when nobody is aiming at faces.',
    scene: cometScene,
    async run(E){
      spCrew(E, 'kestrel');
      await opener(E, 130, "The Comet's Tail");
      E.$('front').innerHTML = '';
      await E.say('e_comet');
      await gadgetLine(E, '🌬️', 'Space Wind Meter');
      await E.tap('comet', 'k_head'); E.sfx.scan();
      await E.say('a_head');
      await E.tap('sunC', 'k_sun'); E.sfx.scan();
      await E.say('e_sun');
      await E.tap('windC', 'k_wind'); E.sfx.whoosh();
      await E.say('a_wind');
      const ids = ['tToward', 'tAway', 'tDown'];
      const mini = (rot) => `<circle cx="10" cy="50" r="8" fill="#FFD43B"/><g transform="rotate(${rot} 46 50)"><path d="M46 46 L74 40 V60 L46 54z" fill="#BFE7FF"/><circle cx="46" cy="50" r="6" fill="#9AA5B4"/></g>`;
      E.$('front').innerHTML = tray('tailPick', 380, 800, 300, 160, three(ids, [
        `${mini(180)}${label(38, 112, 'toward sun')}`, `${mini(0)}${label(38, 112, 'away from sun')}`, `${mini(90)}${label(38, 112, 'straight down')}`]));
      await E.choice(ids, 'tAway', 'k_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('k_yes');
      spJoin(E, 'orion', 470);
      await finish(E, 'Comet');
    }
  });

  /* ================= 131 ================= */
  const waterLab = () => station() +
    `<g id="tank"><rect x="400" y="380" width="90" height="140" rx="16" fill="#5FB8F2" stroke="#2F6FD6" stroke-width="5"/><path d="M412 420 h66" stroke="#FFFFFF" stroke-width="4" opacity=".7"/>${hit(394, 374, 102, 152)}</g>` +
    `<g id="fogWin"><circle cx="560" cy="250" r="56" fill="#0E1633" stroke="#9AA5B4" stroke-width="10"/><circle cx="545" cy="235" r="3" fill="#FFFFFF"/><circle cx="580" cy="270" r="2" fill="#FFFFFF"/><circle cx="560" cy="250" r="46" fill="#FFFFFF" opacity=".35"/>${hit(500, 190, 120, 120)}</g>` +
    `<g id="machine"><rect x="560" y="400" width="200" height="140" rx="10" fill="#C9D3E2" stroke="#5D6B80" stroke-width="5"/><circle cx="610" cy="450" r="16" fill="#2FBF71"/><path d="M650 440 h80 M650 470 h60 M650 500 h70" stroke="#5D6B80" stroke-width="5"/><path d="M490 440 h70" stroke="#2F6FD6" stroke-width="8"/>${hit(556, 396, 208, 148)}</g>`;
  EPISODES.push({ n:131, season:11, title:'Space Station Water', icon:'💧', setting:'The space station',
    tip:'Turn off the tap while you brush your teeth, and only drink water a grown-up says is safe.',
    grown:'Sending water to space is expensive because it is heavy, so the International Space Station recycles most of its water. It collects moisture from the air (from breath and sweat) and recovers water from urine, then filters and purifies it to drinking quality. NASA reported in 2023 that the station recovers about 98 percent of the water it uses.',
    scene: waterLab,
    async run(E){
      spCrew(E, 'orion');
      await opener(E, 131, 'Space Station Water');
      E.$('front').innerHTML = '';
      await E.say('e_thirsty');
      await gadgetLine(E, '💧', 'Water Tracker');
      await E.tap('tank', 'o_tank'); E.sfx.glug();
      await E.say('e_tank');
      await E.tap('fogWin', 'o_breath'); E.sfx.scan();
      spJoin(E, 'kestrel');
      await E.say('k_breath');
      await leave(E, 'kestrel');
      await E.tap('machine', 'o_machine'); E.sfx.beep();
      await E.say('a_machine');
      const ids = ['wRiver', 'wRecycle', 'wRain'];
      E.$('front').innerHTML = tray('waterPick11', 380, 800, 300, 160, three(ids, [
        `<path d="M6 60 q16 -12 32 0 t32 0" stroke="#5AA9D6" stroke-width="10" fill="none"/>${label(38, 112, 'a river')}`,
        `<path d="M38 22 a26 26 0 1 1 -24 16" stroke="#2FBF71" stroke-width="6" fill="none"/><path d="M8 30 l6 10 l10 -6" stroke="#2FBF71" stroke-width="6" fill="none"/><path d="M38 40 q-8 12 0 16 q8 -4 0 -16z" fill="#5FB8F2"/>${label(38, 112, 'recycle')}`,
        `<ellipse cx="38" cy="38" rx="26" ry="12" fill="#C9D3E2"/>${[0,1,2].map(i => `<path d="M${24 + i*14} 56 l-4 12" stroke="#5FB8F2" stroke-width="4"/>`).join('')}${label(38, 112, 'rain')}`]));
      await E.choice(ids, 'wRecycle', 'o_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('o_yes');
      spJoin(E, 'kestrel');
      await finish(E, 'Water Saver');
    }
  });

  /* ================= 132 ================= */
  const gradScene = () => yard(
    `<g id="wall"><rect x="390" y="230" width="340" height="170" rx="12" fill="#FFF8E6" stroke="#A9823A" stroke-width="5"/>${Array.from({length: 18}, (_, i) => `<circle cx="${420 + (i%9)*35}" cy="${275 + Math.floor(i/9)*70}" r="14" fill="#FFD43B" stroke="#B8860B" stroke-width="3"/>`).join('')}${txt(560, 390, 'SPY BADGES', 18, '#B3261E', 700)}</g>` +
    `<g id="gbox"><rect x="420" y="560" width="140" height="80" rx="8" fill="#2E9C8A"/><path d="M420 580 h140" stroke="#24324A" stroke-width="4"/><text x="490" y="626" font-size="34" text-anchor="middle">🎒</text></g>` +
    `<g id="gkey"><circle cx="640" cy="560" r="50" fill="#5FF6FF" opacity=".3"/><circle cx="640" cy="548" r="20" fill="none" stroke="#FFD43B" stroke-width="9"/><path d="M640 568 V616 M640 594 h14 M640 608 h10" stroke="#FFD43B" stroke-width="9"/>${hit(586, 500, 108, 124)}</g>`, { sunX: 160, sunY: 300 });
  EPISODES.push({ n:132, season:11, title:'Spy Club Graduation', icon:'🎓', setting:"Evan's backyard",
    tip:"If something ever feels wrong or scary, tell a grown-up you trust right away.",
    grown:'Across these seasons the habits matter more than the facts: ask why, look for evidence, break a problem into small steps, and start from what is true (first principles). The most important safety habit is just as simple: children should know they can always tell a trusted grown-up when something feels wrong, and that they will not be in trouble for asking.',
    scene: gradScene,
    async run(E){
      crew(E, 'veena');
      await opener(E, 132, 'Spy Club Graduation');
      E.$('front').innerHTML = '';
      await E.say('e_home');
      await gadgetLine(E, 'all', 'All Gadgets');
      await E.tap('wall', 'v_badges'); E.sfx.scan();
      await E.say('e_badges');
      await E.tap('gbox', 'v_gadgets'); E.sfx.pop();
      join(E, 'himu', 470);
      await E.say('h_gadgets');
      await leave(E, 'himu');
      await E.tap('gkey', 'v_heart'); E.sfx.beep();
      await E.say('a_key');
      const ids = ['bGadget', 'bBrain', 'bCape'];
      E.$('front').innerHTML = tray('toolPick', 380, 800, 300, 160, three(ids, [
        `<text x="38" y="66" font-size="40" text-anchor="middle">📡</text>${label(38, 112, 'a gadget')}`,
        `<text x="38" y="66" font-size="40" text-anchor="middle">🧠</text>${label(38, 112, 'your brain')}`,
        `<path d="M18 26 h40 l10 52 h-60z" fill="#E53935"/>${label(38, 112, 'a cape')}`]));
      await E.choice(ids, 'bBrain', 'v_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('v_yes');
      join(E, 'himu', 410, .72); join(E, 'myra', 500, .72); join(E, 'sanvi', 590, .72);
      await E.say('e_grad');
      await finish(E, 'Super Spy Graduate');
    }
  });

  if(!document.getElementById('s11css')){ const st = document.createElement('style'); st.id = 's11css'; st.textContent = '@keyframes float11{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}'; document.head.appendChild(st); }
})();
