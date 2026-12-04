/* Evan & Aama, Season 7: The Spy Club Next Door */
(function(){
  const EPISODES = window.EPISODES;
  const { moveTo, hide, show, swap, txt, tray, three, two } = window.S4H;

  /* ---------- spy kit ---------- */
  const caseFile = (n, title) => `<g id="caseCard"><rect x="250" y="300" width="400" height="210" rx="18" fill="#E9C77B" stroke="#A9823A" stroke-width="5"/>` +
    `<path d="M250 318 q0 -26 26 -26 h110 l20 22 h218 q26 0 26 26" fill="#D9B25F" stroke="#A9823A" stroke-width="5"/>` +
    `<rect x="282" y="352" width="336" height="128" rx="10" fill="#FFF8E6"/>` +
    txt(450, 396, 'CASE FILE ' + n, 30, '#B3261E', 700) + txt(450, 446, title, 26, '#24324A', 600) + `</g>`;
  const GADGET = { scanner:'📡', magnifier:'🔍', wheel:'🔐', periscope:'🔭', tracker:'☀️', lamp:'💡', binoculars:'🔎', ruler:'📏', pattern:'🧩', window:'🪟', compass:'🧭', all:'🎒' };
  const gadget = (kind, label) => (kind = GADGET[kind] || kind, 0) || `<g id="gadgetCard"><circle cx="640" cy="420" r="92" fill="#FFFFFF" stroke="#2E9C8A" stroke-width="8"/>` +
    `<text x="640" y="452" font-size="88" text-anchor="middle">${kind}</text>` +
    `<rect x="530" y="522" width="220" height="44" rx="22" fill="#2E9C8A"/>${txt(640, 553, label, 22, '#FFFFFF', 700)}</g>`;
  const badge = (label) => `<g id="spyBadge"><circle cx="450" cy="420" r="150" fill="#2E9C8A" opacity=".18"/>` +
    `<path d="M450 290 l38 78 l86 12 l-62 60 l15 86 l-77 -41 l-77 41 l15 -86 l-62 -60 l86 -12z" fill="#FFD43B" stroke="#B8860B" stroke-width="6"/>` +
    `<circle cx="450" cy="428" r="40" fill="#FFF3B0"/><text x="450" y="446" font-size="46" text-anchor="middle">🕵️</text>` +
    `<rect x="270" y="560" width="360" height="56" rx="28" fill="#24324A"/>${txt(450, 597, 'SPY BADGE: ' + label, 22, '#FFD43B', 700)}</g>`;

  async function opener(E, n, title){
    E.$('front').innerHTML = caseFile(n, title);
    await E.say('title');
    await E.say('case');
  }
  async function gadgetLine(E, kind, label, key){
    E.$('front').innerHTML = gadget(kind, label); E.sfx.beep();
    await E.say(key || 'a_gadget');
    E.$('front').innerHTML = '';
  }
  async function finish(E, label){
    await E.say('a_truth');
    E.$('front').innerHTML = badge(label); E.sfx.cheer();
    await E.say('a_badge');
    E.$('front').innerHTML = '';
  }
  /* people always keep their true sizes, set by age in engine.js HEIGHT */
  const sc = () => 1;
  const crew = (E, helper, hs) => {
    E.evanSuit(false); E.evanSet(275, 955); E.aamaHide(false); E.aamaSet(800, 945);
    if(helper) E.person(helper, 95, 945, { scale: sc(hs) });
  };
  window.SPY = null;
  /* bring a second friend in at the front, or take them out before a puzzle tray */
  const join = (E, k, x, s) => E.person(k, x || 560, 945, { scale: sc(s), fade:true });
  const leave = (E, k) => E.personOut(k, 400);
  /* trade the side friend for another person at the same spot */
  async function trade(E, out, inn, s){ await E.personOut(out, 350); E.person(inn, 95, 945, { scale: sc(s), fade:true }); }

  /* ---------- scenery ---------- */
  function yard(inner, opts){
    opts = opts || {};
    const fence = Array.from({length:19}, (_, i) => `<rect x="${i*48}" y="${opts.fenceY || 390}" width="40" height="${520 - (opts.fenceY || 390)}" rx="6" fill="#E9D8BE" stroke="#C9B08A" stroke-width="3"/>`).join('');
    return `<defs><linearGradient id="ysky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FCBF2"/><stop offset="1" stop-color="#DDF0FB"/></linearGradient></defs>` +
      `<rect width="900" height="1000" fill="url(#ysky)"/>` +
      (opts.sun === false ? '' : `<circle id="ysun" cx="${opts.sunX || 120}" cy="${opts.sunY || 300}" r="40" fill="#FFD43B"/>`) +
      `<g fill="#FFFFFF" opacity=".9"><ellipse cx="300" cy="250" rx="60" ry="22"/><ellipse cx="340" cy="236" rx="40" ry="20"/></g>` +
      (opts.fence === false ? '' : fence) +
      `<rect y="520" width="900" height="480" fill="${opts.grass || '#7CC36A'}"/>` +
      `<g fill="#6AB25A">${Array.from({length:14}, (_, i) => `<path d="M${30 + i*64} ${560 + (i%4)*90} l6 -16 l6 16z"/>`).join('')}</g>` + (inner || '');
  }
  function indoor(inner, wall){
    return `<rect width="900" height="1000" fill="${wall || '#F5E6CF'}"/><rect y="0" width="900" height="40" fill="#C98E5B"/>` +
      `<rect y="660" width="900" height="340" fill="#B98A5E"/>${Array.from({length:8}, (_, i) => `<path d="M${i*120} 660 V1000" stroke="#9A6E46" stroke-width="3"/>`).join('')}` + (inner || '');
  }
  const tree = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><rect x="-22" y="-10" width="44" height="200" rx="10" fill="#8A5A33"/><circle cx="0" cy="-60" r="95" fill="#3E8E5A"/><circle cx="-70" cy="-10" r="60" fill="#4FA368"/><circle cx="70" cy="-20" r="62" fill="#4FA368"/></g>`;
  const label = (x, y, s) => txt(x, y, s, 15, '#24324A', 700);

  /* ================= 73 ================= */
  const hqScene = () => yard(
    `<g id="house"><rect x="560" y="170" width="300" height="350" fill="#F2C9A0" stroke="#C98E5B" stroke-width="5"/><path d="M540 180 L710 80 L880 180Z" fill="#8A3B2E"/></g>` +
    `<g id="window"><rect x="590" y="240" width="130" height="100" rx="8" fill="#BFE0F5" stroke="#FFFFFF" stroke-width="8"/><path d="M655 240 V340 M590 290 H720" stroke="#FFFFFF" stroke-width="5"/></g>` +
    `<g id="gate"><rect x="405" y="380" width="110" height="140" rx="8" fill="#B07F4F" stroke="#7A5032" stroke-width="5"/><path d="M405 420 H515 M405 480 H515" stroke="#7A5032" stroke-width="5"/><circle cx="500" cy="452" r="7" fill="#FFD43B"/></g>` +
    `<g id="box"><rect x="430" y="570" width="150" height="110" rx="6" fill="#C9A06A" stroke="#8A6A3A" stroke-width="5"/><path d="M430 600 H580" stroke="#8A6A3A" stroke-width="4"/>${txt(505, 650, 'SPY CLUB', 22, '#24324A', 700)}</g>`, { sunX: 450, sunY: 300 });
  EPISODES.push({ n:73, season:7, title:'The Spy Club Begins', icon:'🕵️', setting:"Evan's backyard",
    tip:'Always play where a grown-up can see you, and never go out the gate alone.',
    grown:'Kids love hideouts, and the first principle of a safe one is line of sight: a grown-up should be able to see or hear the play area without moving. Agree on a boundary (the fence, the gate) and walk it together so the rule is concrete, not abstract.',
    scene: hqScene,
    async run(E){
      crew(E, 'veena');
      await opener(E, 73, 'The Spy Club Begins');
      E.$('front').innerHTML = '';
      join(E, 'myra', 560);
      await E.say('m_hi');
      await E.say('e_yes');
      await gadgetLine(E, 'scanner', 'Spy Scanner');
      await leave(E, 'myra');
      await E.tap('box', 'v_box'); E.sfx.scan();
      await E.say('e_box');
      await E.tap('window', 'v_win'); E.sfx.scan();
      await E.say('m_win');
      await E.tap('gate', 'v_gate'); E.sfx.scan();
      await E.say('e_gate');
      const ids = ['hShed', 'hWin', 'hStreet'];
      E.$('front').innerHTML = tray('hqSpots', 380, 800, 300, 160, three(ids, [
        `<rect x="12" y="24" width="52" height="56" fill="#5D6B80"/><path d="M8 28 L38 6 L68 28Z" fill="#3B4658"/>${label(38, 112, 'shed')}`,
        `<rect x="12" y="20" width="52" height="60" fill="#F2C9A0"/><rect x="24" y="32" width="28" height="22" fill="#BFE0F5" stroke="#fff" stroke-width="3"/>${label(38, 112, 'window')}`,
        `<rect x="4" y="50" width="68" height="30" fill="#5D6B80"/><path d="M8 65 h14 M30 65 h14 M52 65 h14" stroke="#FFD43B" stroke-width="3"/><rect x="18" y="30" width="40" height="22" rx="8" fill="#E53935"/>${label(38, 112, 'street')}`]));
      await E.choice(ids, 'hWin', 'v_where');
      E.$('front').innerHTML = '';
      E.sfx.whoosh(); await moveTo(E, 'box', 120, -40, 900);
      join(E, 'myra', 470);
      await E.say('v_right');
      await finish(E, 'Headquarters');
    }
  });

  /* ================= 74 ================= */
  const cookieScene = () => yard(
    tree(640, 450, .9) +
    `<g id="tail"><path d="M590 320 q-30 -40 -4 -70 q26 -20 40 10 q-14 -6 -22 8 q-6 22 10 44z" fill="#9AA0A8" stroke="#6E747C" stroke-width="3"/></g>` +
    `<g id="table"><rect x="400" y="520" width="210" height="24" rx="6" fill="#B07F4F"/><path d="M420 544 V620 M590 544 V620" stroke="#8A5A33" stroke-width="10"/><ellipse cx="460" cy="514" rx="40" ry="9" fill="#FFFFFF" stroke="#C9D3E2" stroke-width="3"/></g>` +
    `<g id="crumbs">${[[480,600],[515,612],[548,602],[580,616],[606,604],[628,592]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#C98E5B"/>`).join('')}<rect x="470" y="585" width="170" height="40" fill="#000" opacity="0"/></g>` +
    `<g id="prints">${[[440,690],[478,706],[516,690],[554,706]].map(([x, y]) => `<g transform="translate(${x} ${y})"><ellipse rx="9" ry="7" fill="#6B4E2E"/><circle cx="-7" cy="-10" r="3" fill="#6B4E2E"/><circle cx="0" cy="-12" r="3" fill="#6B4E2E"/><circle cx="7" cy="-10" r="3" fill="#6B4E2E"/></g>`).join('')}<rect x="425" y="670" width="145" height="50" fill="#000" opacity="0"/></g>`, { sunX: 450, sunY: 300 });
  EPISODES.push({ n:74, season:7, title:'The Case of the Missing Cookies', icon:'🍪', setting:'The picnic table',
    tip:'Never eat food you find outside, and never touch wild animals. Just watch them.',
    grown:'Detectives separate evidence from guesses. Ask your child what they saw (crumbs, prints, a tail) before asking who did it. Squirrels can carry germs and may bite when cornered, so the rule is to watch wildlife from a distance and keep food covered outdoors.',
    scene: cookieScene,
    async run(E){
      crew(E, 'myra');
      await opener(E, 74, 'The Missing Cookies');
      E.$('front').innerHTML = '';
      join(E, 'anvi', 560);
      await E.say('an_sad');
      await gadgetLine(E, 'magnifier', 'Super Magnifier');
      await leave(E, 'anvi');
      await E.tap('crumbs', 'm_crumbs'); E.sfx.scan();
      await E.say('e_crumbs');
      await E.tap('prints', 'm_prints'); E.sfx.scan();
      await E.say('e_prints');
      await E.tap('tail', 'm_tree'); E.sfx.squeak();
      join(E, 'anvi', 560);
      await E.say('an_tail');
      await leave(E, 'anvi');
      const ids = ['wCow', 'wSquirrel', 'wFish'];
      E.$('front').innerHTML = tray('trWho', 380, 800, 300, 160, three(ids, [
        `<ellipse cx="38" cy="54" rx="30" ry="20" fill="#FFFFFF" stroke="#24324A" stroke-width="3"/><circle cx="28" cy="50" r="7" fill="#24324A"/><circle cx="50" cy="60" r="6" fill="#24324A"/><circle cx="66" cy="40" r="10" fill="#FFFFFF" stroke="#24324A" stroke-width="3"/>${label(38, 112, 'cow')}`,
        `<ellipse cx="32" cy="64" rx="16" ry="20" fill="#9AA0A8"/><circle cx="34" cy="38" r="11" fill="#9AA0A8"/><path d="M48 76 q30 -10 14 -50 q-6 -16 -16 -4 q10 14 0 40z" fill="#B8BEC6"/><circle cx="30" cy="36" r="2.5" fill="#24324A"/>${label(38, 112, 'squirrel')}`,
        `<ellipse cx="34" cy="54" rx="24" ry="14" fill="#FF7A45"/><path d="M58 54 l14 -12 v24z" fill="#FF7A45"/><circle cx="22" cy="50" r="3" fill="#24324A"/>${label(38, 112, 'fish')}`]));
      await E.choice(ids, 'wSquirrel', 'm_who');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('m_squirrel');
      join(E, 'anvi', 560);
      await E.say('e_laugh');
      await finish(E, 'Clue Finder');
    }
  });

  /* ================= 75 ================= */
  const letters = ['Q', 'B', 'S', 'L'];
  const codeScene = () => yard(
    `<g id="board"><rect x="400" y="300" width="320" height="230" rx="16" fill="#FFF8E6" stroke="#A9823A" stroke-width="6"/>${txt(560, 345, 'SECRET MESSAGE', 22, '#B3261E', 700)}` +
    letters.map((c, i) => `<g id="L${i + 1}"><rect x="${418 + i*74}" y="370" width="62" height="78" rx="10" fill="#24324A"/><text id="L${i + 1}t" x="${449 + i*74}" y="425" font-family="Fredoka,sans-serif" font-size="44" font-weight="700" fill="#FFD43B" text-anchor="middle">${c}</text></g>`).join('') +
    txt(560, 500, 'one step back', 20, '#5D6B80', 600) + `</g>`, { sunX: 160, sunY: 300 });
  EPISODES.push({ n:75, season:7, title:"Veena's Secret Code", icon:'🔐', setting:'The Spy Club board',
    tip:'Secret codes are fun, but real passwords stay secret. Only share them with your grown-ups.',
    grown:'This is a shift cipher, the same idea Julius Caesar used: every letter moves the same number of places. Knowing the rule (shift by one) lets you reverse it. Use it to talk about passwords: a real password is a secret only the family knows.',
    scene: codeScene,
    async run(E){
      crew(E, 'veena');
      await opener(E, 75, "Veena's Secret Code");
      E.$('front').innerHTML = '';
      await E.say('e_what');
      await gadgetLine(E, 'wheel', 'Code Wheel');
      await E.say('v_rule');
      const out = ['P', 'A', 'R', 'K'], q = [['v_q', 'e_p'], ['v_b', 'e_a'], ['v_s', 'e_r'], ['v_l', 'e_k']];
      for(let i = 0; i < 4; i++){
        await E.tap('L' + (i + 1), q[i][0]);
        E.sfx.click(); E.node('L' + (i + 1) + 't').textContent = out[i]; E.node('L' + (i + 1) + 't').setAttribute('fill', '#5FF6FF');
        await E.say(q[i][1]);
      }
      const ids = ['pPark', 'pPool', 'pStore'];
      E.$('front').innerHTML = tray('places', 380, 800, 300, 160, three(ids, [
        `<rect x="34" y="40" width="8" height="40" fill="#8A5A33"/><circle cx="38" cy="34" r="22" fill="#3E8E5A"/><rect x="4" y="78" width="68" height="6" fill="#7CC36A"/>${label(38, 112, 'park')}`,
        `<rect x="6" y="40" width="64" height="40" rx="8" fill="#5FB8F2"/><path d="M12 56 q8 -6 16 0 t16 0 t16 0" stroke="#FFFFFF" stroke-width="3" fill="none"/>${label(38, 112, 'pool')}`,
        `<rect x="10" y="30" width="56" height="50" fill="#F2C9A0" stroke="#C98E5B" stroke-width="3"/><rect x="10" y="24" width="56" height="12" fill="#E53935"/><rect x="30" y="56" width="16" height="24" fill="#6B3E22"/>${label(38, 112, 'store')}`]));
      await E.choice(ids, 'pPark', 'v_where');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('v_yes');
      await finish(E, 'Codebreaker');
    }
  });

  /* ================= 76 ================= */
  const truckScene = () => yard(
    `<rect y="520" width="900" height="170" fill="#7D8794"/><path d="M0 605 H900" stroke="#FFFFFF" stroke-width="6" stroke-dasharray="40 30"/><rect y="690" width="900" height="40" fill="#C9D3E2"/>` +
    `<g id="truck"><rect x="430" y="420" width="190" height="120" rx="10" fill="#2F6FD6"/><path d="M620 440 h70 l40 50 v50 h-110z" fill="#2F6FD6"/><path d="M632 452 h50 l28 38 h-78z" fill="#BFE0F5"/>` +
    `<circle cx="480" cy="560" r="30" fill="#24324A"/><circle cx="480" cy="560" r="12" fill="#9AA5B4"/><circle cx="670" cy="560" r="30" fill="#24324A"/><circle cx="670" cy="560" r="12" fill="#9AA5B4"/></g>` +
    `<g id="tailgate"><rect x="380" y="500" width="56" height="22" rx="4" fill="#245BB0"/><path d="M448 410 v-20 h30 v20 M500 410 l14 -30 l14 30" stroke="#E07A2E" stroke-width="6" fill="none"/><rect x="540" y="388" width="50" height="34" rx="6" fill="#E53935"/><ellipse cx="460" cy="430" rx="18" ry="11" fill="#8A5A33"/></g>` +
    `<g id="mirror"><rect x="722" y="452" width="16" height="30" rx="5" fill="#24324A"/><rect x="730" y="462" width="18" height="6" fill="#24324A"/></g>` +
    `<g id="flag"><path d="M600 420 V300" stroke="#5D6B80" stroke-width="5"/><path d="M600 300 h70 l-14 22 l14 22 h-70z" fill="#FFD43B"/>${txt(630, 330, 'GO!', 18, '#24324A', 700)}</g>`, { fence:false, sunX: 160, sunY: 300 });
  EPISODES.push({ n:76, season:7, title:'The Tailgate Truck Mystery', icon:'🛻', setting:"Evan's street",
    tip:'Never play behind, under or near parked cars and trucks. Stay on the porch or sidewalk with a grown-up.',
    grown:'A pickup truck can have a blind zone behind it long enough to hide several children, and a parked vehicle can start moving at any time. The kid-sized rule: if you cannot see the driver\'s eyes, the driver cannot see you. Practice standing on the porch or sidewalk when vehicles move.',
    scene: truckScene,
    async run(E){
      crew(E, 'sanvi');
      await opener(E, 76, 'The Tailgate Truck');
      E.$('front').innerHTML = '';
      await E.say('e_peek');
      await gadgetLine(E, 'periscope', 'Spy Periscope');
      await E.tap('tailgate', 's_tail'); E.sfx.scan();
      await E.say('e_chairs');
      await E.tap('mirror', 's_mirror'); E.sfx.scan();
      join(E, 'myra', 560);
      await E.say('m_mirror');
      await leave(E, 'myra');
      await E.tap('flag', 's_flag'); E.sfx.scan();
      await E.say('e_flag');
      const ids = ['sBehind', 'sWheel', 'sPorch'];
      E.$('front').innerHTML = tray('safeSpot', 380, 800, 300, 160, three(ids, [
        `<rect x="8" y="30" width="46" height="40" rx="6" fill="#2F6FD6"/><circle cx="64" cy="62" r="8" fill="#FFD43B"/>${label(38, 112, 'behind')}`,
        `<circle cx="38" cy="54" r="24" fill="#24324A"/><circle cx="38" cy="54" r="9" fill="#9AA5B4"/>${label(38, 112, 'wheel')}`,
        `<rect x="6" y="66" width="64" height="12" fill="#B07F4F"/><rect x="12" y="54" width="52" height="12" fill="#C98E5B"/><circle cx="28" cy="34" r="8" fill="#FFD43B"/><circle cx="50" cy="28" r="10" fill="#2E9C8A"/>${label(38, 112, 'porch')}`]));
      await E.choice(ids, 'sPorch', 's_where');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('s_porch');
      join(E, 'myra', 560);
      await E.say('m_wave');
      await finish(E, 'Blind Spot');
    }
  });

  /* ================= 77 ================= */
  const shadowScene = () => yard(
    `<g id="shadow"><path d="M600 640 L420 676 L418 660 L596 626z" fill="#24324A" opacity=".45"/><rect x="400" y="645" width="210" height="40" fill="#000" opacity="0"/></g>` +
    `<g id="pole"><rect x="594" y="380" width="12" height="262" fill="#9AA5B4"/><path d="M606 386 h70 l-14 20 l14 20 h-70z" fill="#E53935"/><ellipse cx="600" cy="642" rx="20" ry="6" fill="#5D6B80"/></g>` +
    `<g id="sunG"><circle cx="760" cy="330" r="60" fill="#FFD43B" opacity=".35"/></g>`, { sunX: 760, sunY: 330 });
  EPISODES.push({ n:77, season:7, title:'The Shadow on the Grass', icon:'🌤️', setting:"Evan's backyard",
    tip:'Never look straight at the sun. Wear a hat and sunscreen when you play outside.',
    grown:'A shadow is simply the place light cannot reach because something blocks it, so it always points away from the light. When the sun is low in the morning or evening, shadows are long; at midday the sun is high and shadows are short. People once told time this way with sundials.',
    scene: shadowScene,
    async run(E){
      crew(E, 'myra');
      await opener(E, 77, 'The Shadow on the Grass');
      E.$('front').innerHTML = '';
      await gadgetLine(E, 'tracker', 'Shadow Tracker');
      await E.tap('shadow', 'm_shadow'); E.sfx.scan();
      await E.say('e_shape');
      join(E, 'anvi', 470);
      await E.tap('pole', 'an_pole'); E.sfx.scan();
      await E.say('e_same');
      await E.tap('sunG', 'm_sun'); E.sfx.scan();
      await E.say('e_sun');
      await leave(E, 'anvi');
      const ids = ['sunL', 'sunR', 'sunNo'];
      E.$('front').innerHTML = tray('sunPick', 380, 800, 300, 160, three(ids, [
        `<circle cx="18" cy="34" r="13" fill="#FFD43B"/><rect x="44" y="40" width="5" height="40" fill="#5D6B80"/>${label(38, 112, 'left')}`,
        `<circle cx="58" cy="34" r="13" fill="#FFD43B"/><rect x="28" y="40" width="5" height="40" fill="#5D6B80"/>${label(38, 112, 'right')}`,
        `<ellipse cx="38" cy="44" rx="26" ry="14" fill="#C9D3E2"/><rect x="36" y="56" width="5" height="24" fill="#5D6B80"/>${label(38, 112, 'no sun')}`]));
      await E.choice(ids, 'sunR', 'm_where');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('m_yes');
      join(E, 'anvi', 440);
      moveTo(E, 'ysun', -140, -20, 1600); moveTo(E, 'sunG', -140, -20, 1600);
      E.node('shadow').querySelector('path').setAttribute('d', 'M600 640 L540 652 L538 640 L596 628z');
      await E.say('an_bunny');
      await finish(E, 'Shadow Spy');
    }
  });

  /* ================= 78 ================= */
  const inkScene = () => indoor(
    `<rect x="380" y="560" width="350" height="26" rx="8" fill="#8A5A33"/><path d="M400 586 V660 M710 586 V660" stroke="#6B3E22" stroke-width="10"/>` +
    `<g id="lemon"><ellipse cx="420" cy="536" rx="30" ry="22" fill="#FFE14D" stroke="#E0B800" stroke-width="3"/><path d="M448 528 l10 -6" stroke="#3E8E5A" stroke-width="4"/></g>` +
    `<g id="paper"><rect x="470" y="420" width="170" height="130" rx="6" fill="#FFFFFF" stroke="#C9D3E2" stroke-width="3"/><g id="ink" style="opacity:0">${txt(555, 480, 'HI', 36, '#8A5A33', 700)}${txt(555, 525, 'SPIES!', 32, '#8A5A33', 700)}</g></g>` +
    `<g id="lamp"><path d="M680 556 h40 M700 556 V440 l-30 -30" stroke="#5D6B80" stroke-width="7" fill="none"/><path d="M640 400 l40 -30 l26 40 z" fill="#FFD43B"/><circle id="bulb" cx="668" cy="410" r="10" fill="#FFF3B0" opacity=".3"/></g>`);
  EPISODES.push({ n:78, season:7, title:'Invisible Ink', icon:'🍋', setting:"Evan's kitchen",
    tip:'Lamps, stoves and irons get hot. Only grown-ups use heat. Kids watch from a safe spot.',
    grown:'Lemon juice contains sugars and acids. When the dried juice is warmed, those compounds break down and brown faster than the paper around them, so the writing appears. A grown-up can warm the paper with a hair dryer or a warm (not hot) iron. Never hold paper near a flame or a hot bulb.',
    scene: inkScene,
    async run(E){
      crew(E, 'veena');
      await opener(E, 78, 'Invisible Ink');
      E.$('front').innerHTML = '';
      await E.say('e_blank');
      await gadgetLine(E, 'lamp', 'Spy Lamp');
      await E.tap('lemon', 'v_lemon'); E.sfx.scan();
      await E.say('e_lemon');
      await E.tap('paper', 'v_paper'); E.sfx.scan();
      await E.say('e_dry');
      await E.tap('lamp', 'v_lamp');
      await trade(E, 'veena', 'dallu', .8);
      E.node('bulb').setAttribute('opacity', '1');
      await E.say('d_warm');
      E.node('ink').style.transition = 'opacity 2s'; E.node('ink').style.opacity = 1;
      const ids = ['hWater', 'hWarm', 'hIce'];
      E.$('front').innerHTML = tray('heatPick', 380, 800, 300, 160, three(ids, [
        `<path d="M38 18 q-22 30 -22 44 a22 22 0 0 0 44 0 q0 -14 -22 -44z" fill="#5FB8F2"/>${label(38, 112, 'water')}`,
        `<circle cx="38" cy="48" r="24" fill="#FFB347"/><circle cx="38" cy="48" r="12" fill="#FFE14D"/>${label(38, 112, 'warmth')}`,
        `<rect x="18" y="28" width="40" height="40" rx="6" fill="#DDF0FB" stroke="#8FCBF2" stroke-width="3"/>${label(38, 112, 'ice')}`]));
      await E.choice(ids, 'hWarm', 'v_what');
      E.$('front').innerHTML = '';
      await trade(E, 'dallu', 'veena');
      E.sfx.cheer();
      await E.say('v_yes');
      await E.say('e_read');
      await finish(E, 'Secret Message');
    }
  });

  /* ================= 79 ================= */
  const antPath = [[452,650],[476,644],[500,638],[524,632],[548,626],[572,620],[592,614]];
  const ant = (x, y, c, k) => `<g transform="translate(${x} ${y}) scale(${k || 1.7})"><ellipse rx="6" ry="4" fill="${c}"/><circle cx="7" cy="-1" r="3.5" fill="${c}"/><circle cx="-8" cy="0" r="4" fill="${c}"/><path d="M-2 3 l-3 5 M2 3 l3 5 M-2 -3 l-3 -5 M2 -3 l3 -5" stroke="${c}" stroke-width="1.2"/></g>`;
  const antScene = () => yard(
    `<rect y="580" width="900" height="110" fill="#C9D3E2"/><path d="M0 580 H900 M0 690 H900" stroke="#9AA5B4" stroke-width="3"/><path d="M300 580 V690 M600 580 V690" stroke="#B3BCC8" stroke-width="3"/>` +
    `<g id="juice"><ellipse cx="410" cy="656" rx="50" ry="20" fill="#E07A2E" opacity=".75"/><rect x="380" y="560" width="22" height="40" rx="4" fill="#FFFFFF" stroke="#E07A2E" stroke-width="3" transform="rotate(70 391 580)"/></g>` +
    `<g id="antHill"><path d="M590 610 q42 -70 84 0z" fill="#B07F4F"/><circle cx="632" cy="590" r="8" fill="#4A3524"/></g>` +
    `<g id="antLine">${antPath.slice(1).map(([x, y]) => ant(x, y, '#24324A')).join('')}<rect x="462" y="596" width="140" height="56" fill="#000" opacity="0"/></g>` +
    `<g id="leader">${ant(452, 650, '#B3261E', 2.1)}<rect x="430" y="630" width="44" height="40" fill="#000" opacity="0"/></g>`, { sunX: 160, sunY: 300 });
  EPISODES.push({ n:79, season:7, title:'The Ant Parade', icon:'🐜', setting:'The sidewalk',
    tip:"Look at bugs, but don't touch them. Some bugs bite or sting.",
    grown:'Foraging ants lay a pheromone trail from food back to the nest. Each ant that follows it adds more scent, so a good food source quickly becomes a busy highway. Wiping the trail with soapy water erases the message and the line breaks up.',
    scene: antScene,
    async run(E){
      crew(E, 'anvi');
      await opener(E, 79, 'The Ant Parade');
      E.$('front').innerHTML = '';
      await gadgetLine(E, 'binoculars', 'Bug Binoculars');
      await trade(E, 'anvi', 'sanvi');
      await E.tap('juice', 's_juice'); E.sfx.scan();
      await E.say('e_juice');
      await E.tap('antLine', 's_line'); E.sfx.scan();
      await E.say('e_line');
      await E.tap('leader', 's_leader'); E.sfx.scan();
      await E.say('a_scent');
      const ids = ['aRock', 'aHill', 'aFlower'];
      E.$('front').innerHTML = tray('nestPick', 380, 800, 300, 160, three(ids, [
        `<ellipse cx="38" cy="60" rx="28" ry="18" fill="#9AA5B4"/>${label(38, 112, 'rock')}`,
        `<path d="M10 78 q28 -64 56 0z" fill="#B07F4F"/><circle cx="38" cy="54" r="5" fill="#4A3524"/>${label(38, 112, 'ant hill')}`,
        `<path d="M38 80 V48" stroke="#3E8E5A" stroke-width="4"/>${[0,72,144,216,288].map(a => `<circle cx="${38 + 12*Math.cos(a*Math.PI/180)}" cy="${38 + 12*Math.sin(a*Math.PI/180)}" r="9" fill="#FF8FB1"/>`).join('')}<circle cx="38" cy="38" r="7" fill="#FFD43B"/>${label(38, 112, 'flower')}`]));
      await E.choice(ids, 'aHill', 's_where');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('s_yes');
      E.sfx.spray(); E.node('juice').style.transition = 'opacity 1s'; E.node('juice').style.opacity = 0;
      await E.say('e_clean');
      join(E, 'anvi', 470);
      await finish(E, 'Nature Spy');
    }
  });

  /* ================= 80 ================= */
  const bridgeScene = () => yard(
    `<rect y="600" width="900" height="80" fill="#4FA3D9"/><path d="M40 630 h60 M260 650 h80 M700 640 h90" stroke="#9AD3F5" stroke-width="4"/>` +
    `<rect x="400" y="560" width="100" height="40" fill="#9A6B43"/><rect x="600" y="560" width="100" height="40" fill="#9A6B43"/>` +
    `<g id="flat"><path d="M480 560 Q550 610 620 560" stroke="#FFFFFF" stroke-width="7" fill="none"/></g>` +
    `<g id="zig" style="display:none"><path d="M480 560 ${Array.from({length:14}, (_, i) => `L${485 + i*10} ${i%2 ? 552 : 566}`).join(' ')} L620 560" stroke="#FFFFFF" stroke-width="5" fill="none"/><rect x="480" y="550" width="140" height="6" fill="#FFFFFF"/></g>` +
    `<g id="fan"><path d="M420 470 ${Array.from({length:8}, (_, i) => `l${8} ${i%2 ? -26 : 26}`).join(' ')}" stroke="#FFFFFF" stroke-width="5" fill="none"/><rect x="412" y="436" width="80" height="70" fill="#000" opacity="0"/></g>` +
    `<g id="cbox"><rect x="560" y="420" width="120" height="90" rx="6" fill="#C9A06A" stroke="#8A6A3A" stroke-width="4"/><path d="M560 465 ${Array.from({length:12}, (_, i) => `l10 ${i%2 ? -12 : 12}`).join(' ')}" stroke="#8A6A3A" stroke-width="3" fill="none"/></g>` +
    `<g id="car"><rect x="410" y="526" width="60" height="26" rx="8" fill="#E53935"/><circle cx="424" cy="554" r="8" fill="#24324A"/><circle cx="456" cy="554" r="8" fill="#24324A"/></g>`, { sunX: 160, sunY: 300 });
  EPISODES.push({ n:80, season:7, title:'The Paper Bridge', icon:'🌉', setting:'The garden stream',
    tip:'Ask a grown-up before using scissors or tools, and stay back from the water.',
    grown:'A flat sheet bends easily because all its material sits in one thin layer. Folding it into a zigzag moves material up and down, away from the middle, which makes it far stiffer. That is why cardboard has a corrugated core and why steel bridges and roofs use folds, ribs and trusses.',
    scene: bridgeScene,
    async run(E){
      crew(E, 'myra');
      await opener(E, 80, 'The Paper Bridge');
      E.$('front').innerHTML = '';
      await E.say('e_flat');
      await gadgetLine(E, 'ruler', 'Builder Ruler');
      await trade(E, 'myra', 'veena');
      await E.tap('flat', 'v_flat'); E.sfx.scan();
      await E.say('e_sag');
      await E.tap('fan', 'v_fan'); E.sfx.scan();
      await trade(E, 'veena', 'myra');
      await E.say('m_stiff');
      await trade(E, 'myra', 'veena');
      await E.tap('cbox', 'v_box'); E.sfx.scan();
      await E.say('e_ridges');
      const ids = ['bFlat', 'bZig', 'bBall'];
      E.$('front').innerHTML = tray('bridgePick', 380, 800, 300, 160, three(ids, [
        `<path d="M8 50 Q38 80 68 50" stroke="#5D6B80" stroke-width="5" fill="none"/>${label(38, 112, 'flat')}`,
        `<path d="M8 50 ${Array.from({length:12}, (_, i) => `l5 ${i%2 ? -12 : 12}`).join(' ')}" stroke="#5D6B80" stroke-width="4" fill="none"/>${label(38, 112, 'zigzag')}`,
        `<circle cx="38" cy="50" r="20" fill="#E4EFFA" stroke="#9AA5B4" stroke-width="3"/><path d="M26 44 l10 6 l-6 10 M44 40 l-6 12 l12 4" stroke="#9AA5B4" stroke-width="2" fill="none"/>${label(38, 112, 'crumpled')}`]));
      await E.choice(ids, 'bZig', 'v_which');
      E.$('front').innerHTML = '';
      hide(E, 'flat'); show(E, 'zig'); E.sfx.snap();
      await E.say('v_yes');
      E.sfx.vroom(); await moveTo(E, 'car', 230, 0, 1600);
      await E.say('e_cross');
      join(E, 'myra', 470);
      await finish(E, 'Engineer Spy');
    }
  });

  /* ================= 81 ================= */
  const colors = ['#E53935', '#2F6FD6', '#E53935', '#2F6FD6'];
  const lockScene = () => yard(
    `<g id="row1"><rect x="400" y="290" width="330" height="70" rx="14" fill="#FFFFFF" stroke="#C9D3E2" stroke-width="4"/>${colors.map((c, i) => `<circle cx="${440 + i*62}" cy="325" r="22" fill="${c}"/>`).join('')}<g id="ans1" style="display:none"><circle cx="688" cy="325" r="22" fill="#E53935"/></g><text id="q1" x="688" y="338" font-family="Fredoka,sans-serif" font-size="36" font-weight="700" fill="#9AA5B4" text-anchor="middle">?</text></g>` +
    `<g id="row2"><rect x="400" y="374" width="330" height="70" rx="14" fill="#FFFFFF" stroke="#C9D3E2" stroke-width="4"/>${[2,4,6].map((v, i) => txt(440 + i*62, 422, v, 36, '#24324A', 700)).join('')}<text id="q2" x="626" y="422" font-family="Fredoka,sans-serif" font-size="36" font-weight="700" fill="#9AA5B4" text-anchor="middle">?</text></g>` +
    `<g id="clubBox" transform="translate(0 80)"><rect x="460" y="520" width="200" height="110" rx="10" fill="#8A5A33" stroke="#5A3A1E" stroke-width="5"/><g id="lid"><rect x="450" y="490" width="220" height="40" rx="10" fill="#A9703F" stroke="#5A3A1E" stroke-width="5"/></g><g id="lidOpen" style="display:none"><rect x="450" y="440" width="220" height="36" rx="10" fill="#A9703F" stroke="#5A3A1E" stroke-width="5" transform="rotate(-14 450 476)"/><g>${[0,1,2,3].map(i => `<path transform="translate(${490 + i*42} 510)" d="M0 -14 l4 9 l10 1 l-7 7 l2 10 l-9 -5 l-9 5 l2 -10 l-7 -7 l10 -1z" fill="#FFD43B"/>`).join('')}</g></g><rect x="545" y="540" width="30" height="36" rx="6" fill="#FFD43B"/></g>`, { sunX: 160, sunY: 300 });
  EPISODES.push({ n:81, season:7, title:'The Pattern Lock', icon:'🧩', setting:'Spy Club headquarters',
    tip:"Only open boxes and packages that belong to you. If you're not sure, ask a grown-up.",
    grown:'Patterns are rules that repeat, and spotting the rule is the heart of math. Color patterns (ABAB) build the idea; number patterns (counting by twos) are the next step. Ask "what stays the same, and what changes?" to help your child find the rule themselves.',
    scene: lockScene,
    async run(E){
      crew(E, 'veena');
      await opener(E, 81, 'The Pattern Lock');
      E.$('front').innerHTML = '';
      await gadgetLine(E, 'pattern', 'Pattern Finder');
      await E.tap('row1', 'v_row1'); E.sfx.scan();
      await E.say('e_rep');
      const c1 = ['cRed', 'cBlue', 'cGreen'];
      E.$('front').innerHTML = tray('colorPick', 380, 800, 300, 160, three(c1, [
        `<circle cx="38" cy="50" r="24" fill="#E53935"/>${label(38, 112, 'red')}`,
        `<circle cx="38" cy="50" r="24" fill="#2F6FD6"/>${label(38, 112, 'blue')}`,
        `<circle cx="38" cy="50" r="24" fill="#2FBF71"/>${label(38, 112, 'green')}`]));
      await E.choice(c1, 'cRed', 'v_next1');
      E.$('front').innerHTML = '';
      hide(E, 'q1'); show(E, 'ans1'); E.sfx.click();
      await E.say('e_red');
      await trade(E, 'veena', 'sanvi');
      await E.tap('row2', 's_row2'); E.sfx.scan();
      await E.say('e_jump');
      const c2 = ['n7', 'n8', 'n10'];
      E.$('front').innerHTML = tray('numPick', 380, 800, 300, 160, three(c2, [
        txt(38, 68, '7', 46, '#24324A', 700), txt(38, 68, '8', 46, '#24324A', 700), txt(38, 68, '10', 46, '#24324A', 700)]));
      await E.choice(c2, 'n8', 's_next2');
      E.$('front').innerHTML = '';
      E.node('q2').textContent = '8'; E.node('q2').setAttribute('fill', '#2FBF71'); E.sfx.click();
      await E.say('e_eight');
      hide(E, 'lid'); show(E, 'lidOpen'); E.sfx.pop();
      await trade(E, 'sanvi', 'veena');
      await E.say('v_open');
      await finish(E, 'Pattern');
    }
  });

  /* ================= 82 ================= */
  const doorScene = () => indoor(
    `<g id="frontDoor"><rect x="420" y="330" width="150" height="330" rx="6" fill="#8A3B2E" stroke="#5A2418" stroke-width="6"/><circle cx="548" cy="500" r="9" fill="#FFD43B"/></g>` +
    `<g id="doorOpen" style="display:none"><rect x="420" y="330" width="150" height="330" fill="#BFE0F5"/><rect x="455" y="560" width="80" height="60" rx="10" fill="#C9A06A"/><rect x="470" y="520" width="22" height="44" rx="6" fill="#FFE14D" opacity=".85"/><rect x="500" y="520" width="22" height="44" rx="6" fill="#FFE14D" opacity=".85"/><path d="M420 330 l-34 18 v300 l34 12z" fill="#8A3B2E"/></g>` +
    `<g id="bell"><rect x="588" y="470" width="34" height="50" rx="8" fill="#FFFFFF" stroke="#9AA5B4" stroke-width="4"/><circle cx="605" cy="495" r="9" fill="#FFD43B"/></g>` +
    `<g id="win"><rect x="610" y="300" width="140" height="120" rx="8" fill="#BFE0F5" stroke="#FFFFFF" stroke-width="8"/><g id="visitor"><ellipse cx="680" cy="370" rx="40" ry="12" fill="#5D6B80" opacity=".7"/><rect x="662" y="340" width="36" height="30" rx="8" fill="#5D6B80" opacity=".7"/><rect x="700" y="388" width="34" height="24" rx="6" fill="#B07F4F" opacity=".7"/></g></g>` +
    `<g id="kdoor"><rect x="660" y="470" width="90" height="190" rx="4" fill="#E9D8BE" stroke="#C9B08A" stroke-width="5"/>${txt(705, 520, 'kitchen', 16, '#5D6B80', 700)}</g>`, '#EDE3F7');
  EPISODES.push({ n:82, season:7, title:'The Doorbell Rule', icon:'🚪', setting:"Evan's living room",
    tip:'Never open the door for anyone, even someone you think you know. Always get a grown-up first.',
    grown:'Make the rule simple and absolute so there is nothing to judge: kids never open the door, they go get a grown-up. Practice it as a game with a pretend doorbell. Children cannot reliably tell who is safe by how someone looks or what they carry, and they should not have to.',
    scene: doorScene,
    async run(E){
      crew(E, 'myra');
      await opener(E, 82, 'The Doorbell Rule');
      E.$('front').innerHTML = '';
      E.sfx.bell();
      await E.say('e_open');
      await gadgetLine(E, 'window', 'Window Spy', 'a_stop');
      await E.tap('bell', 'm_bell'); E.sfx.bell();
      await E.say('e_ding');
      await E.tap('win', 'm_window'); E.sfx.scan();
      await E.say('e_shape');
      await E.tap('kdoor', 'm_mom');
      await trade(E, 'myra', 'dallu', .8);
      await E.say('d_here');
      const ids = ['dOpen', 'dHide', 'dGrown'];
      E.$('front').innerHTML = tray('doorPick', 380, 800, 300, 160, three(ids, [
        `<rect x="18" y="16" width="34" height="66" fill="#BFE0F5"/><path d="M18 16 l-10 6 v56 l10 4z" fill="#8A3B2E"/>${label(38, 112, 'open it')}`,
        `<rect x="10" y="40" width="56" height="40" rx="8" fill="#5D6B80"/><circle cx="38" cy="36" r="10" fill="#F2C9A0"/>${label(38, 112, 'hide')}`,
        `<circle cx="28" cy="30" r="12" fill="#8E1F2F"/><rect x="18" y="44" width="20" height="38" rx="6" fill="#8E1F2F"/><circle cx="54" cy="46" r="8" fill="#E9A200"/><rect x="47" y="56" width="14" height="26" rx="5" fill="#E9A200"/>${label(38, 112, 'grown-up')}`]));
      await E.choice(ids, 'dGrown', 'm_what');
      E.$('front').innerHTML = '';
      hide(E, 'frontDoor'); show(E, 'doorOpen'); hide(E, 'visitor'); E.sfx.creak();
      await E.say('d_open');
      await trade(E, 'dallu', 'myra');
      E.sfx.cheer();
      await E.say('m_lemon');
      await finish(E, 'Door Safety');
    }
  });

  /* ================= 83 ================= */
  const mapScene = () => yard(
    tree(470, 470, .75) +
    `<g id="treeHit"><rect x="400" y="320" width="140" height="300" fill="#000" opacity="0"/></g>` +
    `<g id="swing"><path d="M590 330 h130 M600 330 l-18 290 M710 330 l18 290" stroke="#5D6B80" stroke-width="8" fill="none"/><path d="M640 330 v160 M672 330 v160" stroke="#9AA5B4" stroke-width="3"/><rect x="628" y="488" width="56" height="12" rx="4" fill="#E53935"/></g>` +
    `<g id="rock" transform="translate(-50 10)"><ellipse cx="610" cy="680" rx="46" ry="18" fill="#9AA5B4"/><path d="M590 680 h30 l-8 -8 M620 680 l-8 8" stroke="#FFD43B" stroke-width="4" fill="none"/></g>` +
    `<g id="pot" transform="translate(-50 0)"><path d="M690 640 h60 l-8 50 h-44z" fill="#C2693E"/>${[0,1,2].map(i => `<circle cx="${700 + i*20}" cy="626" r="11" fill="#FF8FB1"/>`).join('')}<g id="jar" style="display:none"><rect x="704" y="560" width="32" height="44" rx="8" fill="#DDF0FB" stroke="#8FCBF2" stroke-width="3"/><rect x="710" y="568" width="20" height="14" fill="#FFFFFF"/></g></g>`, { sunX: 160, sunY: 300 });
  const mapCard = `<g id="mapCard"><rect x="300" y="300" width="300" height="210" rx="14" fill="#F3E2B3" stroke="#A9823A" stroke-width="5"/>` +
    `<circle cx="360" cy="380" r="24" fill="#3E8E5A"/><path d="M384 392 q60 30 100 0" stroke="#B3261E" stroke-width="4" stroke-dasharray="8 6" fill="none"/>` +
    `<path d="M490 360 h44 M494 360 l-6 40 M530 360 l6 40" stroke="#5D6B80" stroke-width="4"/>${txt(540, 470, 'X', 40, '#B3261E', 700)}${txt(400, 480, '3 steps', 20, '#24324A', 700)}</g>`;
  const letterCard = `<g id="letterCard"><rect x="290" y="290" width="320" height="230" rx="14" fill="#FFFFFF" stroke="#2E9C8A" stroke-width="6"/>` +
    txt(450, 340, 'Dear Evan,', 26, '#24324A', 700) + txt(450, 384, 'Come visit California!', 22, '#24324A', 600) + txt(450, 420, 'My dad Guru has a', 22, '#24324A', 600) +
    txt(450, 452, 'treasure map of the West.', 22, '#24324A', 600) + txt(450, 496, 'Your friend, Himu', 22, '#2E9C8A', 700) + `</g>`;
  EPISODES.push({ n:83, season:7, title:'The Backyard Treasure Map', icon:'🗺️', setting:"Evan's backyard",
    tip:'On a treasure hunt, stay with your buddy and stay where your grown-ups can find you.',
    grown:'A map is a scaled-down picture of a real place. Kids learn map reading by starting at a landmark they can see, then counting steps in one direction. Hide a small treat and draw a three-step map of your own yard or living room to practice.',
    scene: mapScene,
    async run(E){
      crew(E, 'veena');
      E.$('front').innerHTML = caseFile(83, 'The Treasure Map');
      await E.say('title');
      E.$('front').innerHTML = mapCard;
      await E.say('case');
      await gadgetLine(E, 'compass', 'Spy Compass');
      await E.tap('treeHit', 'v_tree'); E.sfx.scan();
      await E.say('e_tree');
      await E.tap('swing', 'v_swing'); E.sfx.step();
      await E.say('e_count');
      await E.tap('rock', 'v_rock'); E.sfx.scan();
      await trade(E, 'veena', 'anvi');
      await E.say('an_arrow');
      await trade(E, 'anvi', 'veena');
      const ids = ['tBench', 'tPot', 'tSlide'];
      E.$('front').innerHTML = tray('treasurePick', 380, 800, 300, 160, three(ids, [
        `<rect x="8" y="46" width="60" height="10" fill="#B07F4F"/><path d="M14 56 v24 M62 56 v24" stroke="#8A5A33" stroke-width="5"/>${label(38, 112, 'bench')}`,
        `<path d="M18 50 h40 l-6 32 h-28z" fill="#C2693E"/>${[0,1,2].map(i => `<circle cx="${26 + i*12}" cy="42" r="7" fill="#FF8FB1"/>`).join('')}${label(38, 112, 'flowers')}`,
        `<path d="M14 80 V28 h14 l34 52" stroke="#2F6FD6" stroke-width="6" fill="none"/>${label(38, 112, 'slide')}`]));
      await E.choice(ids, 'tPot', 'v_where');
      E.$('front').innerHTML = '';
      show(E, 'jar'); E.sfx.pop();
      await E.say('v_found');
      E.$('front').innerHTML = letterCard;
      await E.say('e_letter');
      await E.say('a_read');
      E.$('front').innerHTML = '';
      join(E, 'anvi', 470);
      await finish(E, 'Map Reader');
    }
  });

  /* ================= 84 ================= */
  const gnome = `<g><path d="M-20 0 h40 l-6 -40 h-28z" fill="#2F6FD6"/><circle cx="0" cy="-48" r="13" fill="#F2C9A0"/><path d="M-12 -40 q12 26 24 0z" fill="#FFFFFF"/><path d="M-15 -54 L0 -96 L15 -54z" fill="#E53935"/></g>`;
  const gnomeScene = () => yard(
    tree(430, 440, .7) +
    `<g id="gnomeNow" transform="translate(470 640)">${gnome}</g>` +
    `<g id="spot"><ellipse cx="560" cy="560" rx="26" ry="9" fill="#C9B08A"/><rect x="525" y="540" width="70" height="40" fill="#000" opacity="0"/></g>` +
    `<g id="grass"><g stroke="#5FA84F" stroke-width="14" opacity=".55"><path d="M380 700 H720 M380 740 H720"/></g><rect x="380" y="680" width="340" height="80" fill="#000" opacity="0"/></g>` +
    `<g id="shed"><rect x="600" y="400" width="150" height="140" fill="#B07F4F" stroke="#7A5032" stroke-width="5"/><path d="M590 404 L675 340 L760 404Z" fill="#8A3B2E"/><rect x="650" y="450" width="56" height="90" fill="#6B3E22"/><g id="mower" style="display:none"><rect x="656" y="500" width="44" height="24" rx="6" fill="#E53935"/><circle cx="662" cy="528" r="6" fill="#24324A"/><circle cx="694" cy="528" r="6" fill="#2FBF71"/></g></g>`, { sunX: 160, sunY: 300 });
  EPISODES.push({ n:84, season:7, title:'The Case of the Moving Gnome', icon:'🎓', setting:"Evan's backyard",
    tip:"If something seems strange, don't guess and don't go alone. Ask a grown-up.",
    grown:'Good detectives look for the simplest explanation that fits all the clues: fresh stripes in the grass, a bare mark where the gnome sat, grass on the mower. Then they check it by asking. Teaching kids that asking is a strength, not a weakness, is one of the best safety habits there is.',
    scene: gnomeScene,
    async run(E){
      crew(E, 'veena');
      await opener(E, 84, 'The Moving Gnome');
      E.$('front').innerHTML = '';
      await E.say('e_magic');
      await gadgetLine(E, 'all', 'All Gadgets');
      await trade(E, 'veena', 'myra');
      await E.tap('grass', 'm_grass'); E.sfx.scan();
      await E.say('e_cut');
      await trade(E, 'myra', 'sanvi');
      await E.tap('spot', 's_spot'); E.sfx.scan();
      await E.say('e_mark');
      await trade(E, 'sanvi', 'anvi');
      await E.tap('shed', 'an_shed'); show(E, 'mower'); E.sfx.creak();
      await E.say('e_mower');
      await trade(E, 'anvi', 'veena');
      const ids = ['gMagic', 'gWind', 'gMower'];
      E.$('front').innerHTML = tray('gnomePick', 380, 800, 300, 160, three(ids, [
        `<path d="M14 78 L56 30" stroke="#24324A" stroke-width="6"/><path d="M56 18 l4 9 l10 1 l-7 7 l2 10 l-9 -5 l-9 5 l2 -10 l-7 -7 l10 -1z" fill="#FFD43B"/>${label(38, 112, 'magic')}`,
        `<path d="M8 40 h44 q14 0 10 -12 q-6 -8 -14 0 M8 58 h52 q12 0 8 12 q-6 8 -12 0" stroke="#8FCBF2" stroke-width="5" fill="none"/>${label(38, 112, 'wind')}`,
        `<rect x="14" y="46" width="48" height="24" rx="6" fill="#E53935"/><path d="M58 46 l10 -30" stroke="#24324A" stroke-width="4"/><circle cx="22" cy="74" r="7" fill="#24324A"/><circle cx="54" cy="74" r="7" fill="#24324A"/>${label(38, 112, 'mower')}`]));
      await E.choice(ids, 'gMower', 'v_who');
      E.$('front').innerHTML = '';
      await trade(E, 'veena', 'baba', .8);
      await E.say('b_me');
      E.sfx.whoosh(); E.node('gnomeNow').style.transition = 'transform 1s'; E.node('gnomeNow').setAttribute('transform', 'translate(560 568) scale(.8)');
      await E.say('e_ask');
      await trade(E, 'baba', 'veena');
      join(E, 'myra', 450); join(E, 'anvi', 590);
      E.sfx.cheer();
      await E.say('v_grad');
      await finish(E, 'Graduate');
    }
  });
  window.SPY = { caseFile, gadget, badge, opener, gadgetLine, finish, crew, join, leave, trade, yard, indoor, tree, label };
})();
