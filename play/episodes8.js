/* Evan & Aama, Season 8: Treasure Map West (California with Himu, Guru, Ori and Kes) */
(function(){
  const EPISODES = window.EPISODES;
  const { moveTo, hide, show, txt, tray, three, two } = window.S4H;
  const { caseFile, badge, opener, gadgetLine, finish, crew, join, leave, trade, indoor, label } = window.SPY;
  if(!document.getElementById('s8css')){ const st = document.createElement('style'); st.id = 's8css'; st.textContent = '@keyframes spin8{to{transform:rotate(360deg)}}@keyframes flap8{0%,100%{transform:scaleY(1)}50%{transform:scaleY(-.6)}}#wing{transform-box:fill-box;transform-origin:50% 100%}'; document.head.appendChild(st); }
  const L2 = (x, y, s) => txt(x, y, s, 15, '#24324A', 700);
  const sky = (top, bot) => `<defs><linearGradient id="s8sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient></defs><rect width="900" height="1000" fill="url(#s8sky)"/>`;
  const day = () => sky('#7EC4F0', '#E2F3FC');
  const sun = (x, y) => `<circle cx="${x}" cy="${y}" r="38" fill="#FFD43B"/>`;
  const cloud = (x, y) => `<g fill="#FFFFFF" opacity=".9"><ellipse cx="${x}" cy="${y}" rx="58" ry="20"/><ellipse cx="${x + 36}" cy="${y - 12}" rx="36" ry="18"/></g>`;
  const sand = (y) => `<rect y="${y}" width="900" height="${1000 - y}" fill="#F1D9A6"/>`;
  const grass = (y, c) => `<rect y="${y}" width="900" height="${1000 - y}" fill="${c || '#8CC46E'}"/>`;
  const hit = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#000" opacity="0"/>`;
  const shell = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s || 1})" d="M0 0 q-22 -6 -18 -28 q18 -18 36 0 q4 22 -18 28z" fill="#FFB4A2" stroke="#E07A5F" stroke-width="2"/>`;
  const star5 = (x, y, r, c) => `<path transform="translate(${x} ${y}) scale(${r/10})" d="M0 -10 l2.9 6 l6.6 1 l-4.8 4.6 l1.1 6.6 l-5.8 -3.1 l-5.8 3.1 l1.1 -6.6 l-4.8 -4.6 l6.6 -1z" fill="${c || '#FFD43B'}"/>`;

  /* ================= 85 ================= */
  const mapWall = () => indoor(
    `<g id="bigMap"><rect x="390" y="230" width="340" height="320" rx="10" fill="#F3E2B3" stroke="#A9823A" stroke-width="6"/>` +
    `<path d="M420 470 C470 420 520 500 570 440 S660 380 700 330" stroke="#B3261E" stroke-width="4" stroke-dasharray="10 8" fill="none"/>${txt(706, 330, 'X', 30, '#B3261E', 700)}</g>` +
    `<g id="mWave"><path d="M410 300 q12 -10 24 0 t24 0 t24 0 M410 324 q12 -10 24 0 t24 0 t24 0 M410 348 q12 -10 24 0 t24 0 t24 0" stroke="#2F6FD6" stroke-width="4" fill="none"/>${hit(404, 284, 86, 72)}</g>` +
    `<g id="mTree">${[0,1,2].map(i => `<path d="M${520 + i*28} 330 l12 -30 l12 30z" fill="#3E8E5A"/>`).join('')}${hit(514, 292, 92, 44)}</g>` +
    `<g id="mMount"><path d="M600 470 l26 -44 l26 44z M640 470 l22 -34 l22 34z" fill="#9A6B43"/></g>` +
    `<g id="mKey"><rect x="410" y="480" width="150" height="60" rx="6" fill="#FFF8E6" stroke="#A9823A" stroke-width="3"/>${txt(485, 504, 'MAP KEY', 16, '#B3261E', 700)}<path d="M426 524 q6 -6 12 0 t12 0" stroke="#2F6FD6" stroke-width="3" fill="none"/><path d="M470 530 l8 -16 l8 16z" fill="#3E8E5A"/><path d="M510 530 l10 -18 l10 18z" fill="#9A6B43"/></g>` +
    `<rect x="100" y="160" width="160" height="120" rx="6" fill="#BFE0F5" stroke="#FFFFFF" stroke-width="8"/><path d="M110 270 l40 -50 l30 30 l30 -40 l40 60z" fill="#E7B35A" opacity=".7"/>`, '#E6F1F7');
  EPISODES.push({ n:85, season:8, title:'Welcome to California', icon:'🗺️', setting:"Himu's house in California",
    tip:'Stay close to your grown-up. If you get lost, stay put and ask a worker for help.',
    grown:'Maps work because everyone agrees on the symbols, and the map key explains them. Look at a real map together and find water, trees and mountains. Before a busy outing, agree on a plan: if separated, stay put and ask a worker or a parent with kids.',
    scene: mapWall,
    async run(E){
      crew(E, 'himu');
      await opener(E, 85, 'Welcome to California');
      E.$('front').innerHTML = '';
      await E.say('e_wow');
      join(E, 'guru', 560);
      await E.say('g_map');
      await leave(E, 'guru');
      await gadgetLine(E, '🔦', 'Map Light');
      await E.tap('mWave', 'h_wave'); E.sfx.scan();
      await E.say('e_wave');
      await E.tap('mTree', 'h_tree'); E.sfx.scan();
      await E.say('e_tree');
      await E.tap('mKey', 'h_key'); E.sfx.scan();
      await trade(E, 'himu', 'guru');
      await E.say('g_key');
      await trade(E, 'guru', 'himu');
      const ids = ['kWave', 'kMount', 'kTree'];
      E.$('front').innerHTML = tray('keyPick', 380, 800, 300, 160, three(ids, [
        `<path d="M10 40 q10 -10 20 0 t20 0 t20 0 M10 60 q10 -10 20 0 t20 0 t20 0" stroke="#2F6FD6" stroke-width="5" fill="none"/>${label(38, 112, 'wavy')}`,
        `<path d="M6 80 l24 -46 l24 46z M34 80 l20 -34 l20 34z" fill="#9A6B43"/>${label(38, 112, 'bumpy')}`,
        `<path d="M10 76 l14 -36 l14 36z M38 76 l14 -36 l14 36z" fill="#3E8E5A"/>${label(38, 112, 'pointy')}`]));
      await E.choice(ids, 'kMount', 'h_what');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('h_yes');
      join(E, 'guru', 560);
      await finish(E, 'Map Key');
    }
  });

  /* ================= 86 ================= */
  const beach = () => day() + sun(140, 300) +
    `<g id="moonG"><circle cx="560" cy="300" r="30" fill="#F4F6FA"/><circle cx="572" cy="292" r="26" fill="#BFE3F7"/>${hit(522, 262, 76, 76)}</g>` +
    `<rect y="380" width="900" height="120" fill="#3D8FD1"/><path d="M0 420 q30 -10 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" stroke="#9AD3F5" stroke-width="4" fill="none"/>` + sand(500) +
    `<g id="wetline"><path d="M600 520 q10 -120 80 -130 q60 10 70 130z" fill="#8A8F98"/><path d="M606 470 q70 -12 140 0" stroke="#5D6B80" stroke-width="5"/>${hit(600, 392, 150, 128)}</g>` +
    `<g id="pool"><ellipse cx="510" cy="610" rx="110" ry="46" fill="#8A8F98"/><ellipse cx="510" cy="606" rx="86" ry="32" fill="#7CC8EE"/>${star5(480, 604, 16, '#FF7A45')}<g transform="translate(548 610)"><ellipse rx="14" ry="9" fill="#E53935"/><path d="M-12 -4 l-8 -8 M12 -4 l8 -8" stroke="#E53935" stroke-width="3"/></g></g>` +
    `<g id="clueShell" style="display:none">${shell(640, 680, 1.4)}</g>`;
  EPISODES.push({ n:86, season:8, title:'The Tide Pool Clue', icon:'🌊', setting:'A California beach',
    tip:'Never turn your back on the ocean, and only go near the water with a grown-up right beside you.',
    grown:'Tides come mostly from the moon\'s gravity pulling on the ocean, giving most coasts two high and two low tides a day. Tide pools appear at low tide. Check a tide chart first, and keep kids off wet rocks: big surprise waves are common on the Pacific coast.',
    scene: beach,
    async run(E){
      crew(E, 'kestrel');
      await opener(E, 86, 'The Tide Pool Clue');
      E.$('front').innerHTML = '';
      await E.say('e_where');
      await gadgetLine(E, '⏱️', 'Tide Clock');
      await E.tap('pool', 'k_pool'); E.sfx.scan();
      await E.say('e_star');
      await E.tap('wetline', 'k_line'); E.sfx.scan();
      join(E, 'orion', 470);
      await E.say('o_line');
      await leave(E, 'orion');
      await E.tap('moonG', 'k_moon'); E.sfx.scan();
      await E.say('a_moon');
      const ids = ['tHigh', 'tLow'];
      E.$('front').innerHTML = tray('tidePick', 380, 800, 300, 160, two(ids, [
        `<rect x="10" y="20" width="80" height="62" fill="#3D8FD1"/><ellipse cx="50" cy="78" rx="30" ry="8" fill="#8A8F98"/>${L2(50, 112, 'high tide')}`,
        `<rect x="10" y="20" width="80" height="22" fill="#3D8FD1"/><rect x="10" y="42" width="80" height="40" fill="#F1D9A6"/><ellipse cx="50" cy="66" rx="30" ry="12" fill="#8A8F98"/><ellipse cx="50" cy="64" rx="20" ry="7" fill="#7CC8EE"/>${L2(50, 112, 'low tide')}`]));
      await E.choice(ids, 'tLow', 'k_when');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('k_yes');
      show(E, 'clueShell'); E.sfx.pop();
      await E.say('e_shell');
      join(E, 'orion', 470);
      await finish(E, 'Tide Pool');
    }
  });

  /* ================= 87 ================= */
  const forest = () => sky('#9FD0C2', '#E6F4EC') +
    [60, 180, 300, 760, 860].map((x, i) => `<rect x="${x - 26}" y="0" width="52" height="640" fill="#7A3E2A" opacity="${.55 + (i%2)*.2}"/>`).join('') +
    `<g fill="#2E6B4A" opacity=".85">${[60, 180, 300, 760, 860].map(x => `<ellipse cx="${x}" cy="120" rx="90" ry="70"/>`).join('')}</g>` + grass(600, '#5E9E5A') +
    `<g id="bark"><rect x="590" y="200" width="90" height="420" fill="#9A4B2F"/>${[0,1,2,3,4,5].map(i => `<path d="M${600 + i*14} 210 V610" stroke="#7A3E2A" stroke-width="4"/>`).join('')}</g>` +
    `<g id="stump"><ellipse cx="500" cy="660" rx="90" ry="24" fill="#7A3E2A"/><rect x="410" y="610" width="180" height="50" fill="#9A4B2F"/><ellipse cx="500" cy="610" rx="90" ry="26" fill="#E7C08A"/>` +
    [76, 60, 44, 28, 12].map(r => `<ellipse cx="500" cy="610" rx="${r}" ry="${r * .29}" fill="none" stroke="#A96D3B" stroke-width="3"/>`).join('') + `</g>` +
    `<g id="ring"><ellipse cx="500" cy="610" rx="76" ry="22" fill="none" stroke="#FFD43B" stroke-width="0"/>${hit(560, 596, 32, 28)}</g>`;
  EPISODES.push({ n:87, season:8, title:'The Redwood Riddle', icon:'🌲', setting:'A redwood forest',
    tip:"Stay on the trail and stay with your group. If you can't see your grown-up, stop and call out.",
    grown:'A tree grows fast wood in spring and slow, darker wood in late summer, which makes one ring per year. Coast redwoods are the tallest trees on Earth. If a child gets lost in a forest, the rule is: stop, stay put, and call out.',
    scene: forest,
    async run(E){
      crew(E, 'orion');
      await opener(E, 87, 'The Redwood Riddle');
      E.$('front').innerHTML = '';
      await E.say('e_tall');
      await gadgetLine(E, '🔬', 'Tree Scanner');
      await E.tap('stump', 'o_stump'); E.sfx.scan();
      await E.say('e_rings');
      await E.tap('ring', 'o_ring');
      E.node('ring').querySelector('ellipse').setAttribute('stroke-width', '5'); E.sfx.click();
      join(E, 'guru', 470);
      await E.say('g_ring');
      await leave(E, 'guru');
      await E.tap('bark', 'o_bark'); E.sfx.scan();
      await E.say('e_bark');
      const ids = ['r3', 'r5', 'r10'];
      E.$('front').innerHTML = tray('ringPick', 380, 800, 300, 160, three(ids, [
        txt(38, 66, '3', 46, '#24324A', 700), txt(38, 66, '5', 46, '#24324A', 700), txt(38, 66, '10', 46, '#24324A', 700)]));
      await E.choice(ids, 'r5', 'o_count');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('o_yes');
      await E.say('e_five');
      join(E, 'guru', 470);
      await finish(E, 'Forest Ranger');
    }
  });

  /* ================= 88 ================= */
  const river = () => day() + sun(140, 300) + cloud(320, 280) +
    `<path d="M0 420 l150 -90 l140 70 l160 -110 l170 120 l140 -60 l140 70 v40 H0z" fill="#B9A27A"/>` + grass(440, '#A6C46B') +
    `<path d="M0 470 q300 40 900 0 v90 q-500 40 -900 0z" fill="#5AA9D6"/>` + sand(560) +
    `<g id="pan"><ellipse cx="520" cy="630" rx="110" ry="36" fill="#5D6B80"/><ellipse cx="520" cy="624" rx="90" ry="26" fill="#9AA5B4"/><ellipse cx="520" cy="624" rx="70" ry="18" fill="#C8A36A"/></g>` +
    `<g id="sandOut"><path d="M612 610 q30 -4 50 10 q-20 12 -48 2" fill="#C8A36A" opacity=".9"/><path d="M620 598 q24 -10 44 0" stroke="#5AA9D6" stroke-width="4" fill="none"/>${hit(606, 590, 66, 40)}</g>` +
    `<g id="panBottom"><ellipse cx="520" cy="626" rx="40" ry="10" fill="#B8925A"/><g id="flakes" style="opacity:.25">${[[500,624],[516,628],[534,622],[524,632]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#FFD43B" stroke="#E0A800" stroke-width="1.5"/>`).join('')}</g>${hit(480, 612, 80, 26)}</g>`;
  EPISODES.push({ n:88, season:8, title:'Panning for Gold', icon:'🪙', setting:'A gold country river',
    tip:'Play by the river only with a grown-up. Never put sand or rocks in your mouth.',
    grown:'Gold is about seven times denser than ordinary sand, so when you swirl a pan, gold settles while lighter grains wash over the rim. That is density, the same idea that makes a rock sink and a cork float. California\'s 1849 Gold Rush began with flakes found this way.',
    scene: river,
    async run(E){
      crew(E, 'himu');
      await opener(E, 88, 'Panning for Gold');
      E.$('front').innerHTML = '';
      await E.say('e_shiny');
      await gadgetLine(E, '🥘', 'Gold Pan');
      await E.tap('pan', 'h_pan'); E.sfx.glug();
      await trade(E, 'himu', 'guru');
      await E.say('g_swish');
      await trade(E, 'guru', 'himu');
      await E.tap('sandOut', 'h_sand'); E.sfx.wipe();
      await E.say('e_light');
      await E.tap('panBottom', 'h_bottom');
      E.node('flakes').style.transition = 'opacity 1s'; E.node('flakes').style.opacity = 1; E.sfx.pop();
      await E.say('e_heavy');
      const ids = ['gHeavy', 'gShiny', 'gMagic'];
      E.$('front').innerHTML = tray('goldPick', 380, 800, 300, 160, three(ids, [
        `<path d="M16 80 l8 -40 h28 l8 40z" fill="#5D6B80"/><circle cx="38" cy="34" r="8" fill="none" stroke="#5D6B80" stroke-width="4"/>${label(38, 112, 'heavy')}`,
        `${star5(38, 50, 22)}${label(38, 112, 'shiny')}`,
        `<path d="M14 78 L56 30" stroke="#24324A" stroke-width="6"/>${star5(58, 26, 12)}${label(38, 112, 'magic')}`]));
      await E.choice(ids, 'gHeavy', 'h_why');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('h_yes');
      await E.say('e_note');
      join(E, 'guru', 560);
      await finish(E, 'Gold Panner');
    }
  });

  /* ================= 89 ================= */
  const turbine = (x, y, s, id) => `<g ${id ? `id="${id}"` : ''} transform="translate(${x} ${y}) scale(${s})"><path d="M-6 0 L-3 -220 H3 L6 0z" fill="#F4F6FA" stroke="#C9D3E2" stroke-width="2"/>` +
    `<g class="spin"><g>${[0, 120, 240].map(a => `<path transform="rotate(${a})" d="M0 0 q8 -60 2 -120 q-6 50 -10 120z" fill="#FFFFFF" stroke="#C9D3E2" stroke-width="2" transform-origin="0 0"/>`).join('')}</g></g></g>`;
  const windHills = () => day() + sun(140, 300) + cloud(360, 270) +
    `<path d="M0 560 q200 -150 420 -60 q200 -170 480 -40 V1000 H0z" fill="#B8D682"/>` + grass(620, '#9CC66E') +
    `<g id="turbA" transform="translate(470 560)"><path d="M-6 0 L-3 -220 H3 L6 0z" fill="#F4F6FA" stroke="#C9D3E2" stroke-width="2"/></g>` +
    `<g transform="translate(470 340)"><g id="rotA" style="transform-origin:0 0">${[0, 120, 240].map(a => `<path transform="rotate(${a})" d="M0 0 q10 -50 3 -110 q-9 44 -13 110z" fill="#FFFFFF" stroke="#C9D3E2" stroke-width="2"/>`).join('')}</g></g>` +
    `<g id="blades">${hit(400, 260, 140, 140)}</g>` +
    `<g id="nacelle"><rect x="458" y="330" width="40" height="20" rx="6" fill="#E4EFFA" stroke="#9AA5B4" stroke-width="2"/><circle cx="470" cy="340" r="6" fill="#9AA5B4"/></g>` +
    `<g id="wires"><path d="M560 640 V460 M660 640 V460" stroke="#7A5032" stroke-width="7"/><path d="M548 470 h24 M648 470 h24" stroke="#7A5032" stroke-width="5"/><path d="M470 560 q50 -30 90 -96 M560 466 q50 30 100 0" stroke="#24324A" stroke-width="2" fill="none"/>${hit(540, 450, 140, 60)}</g>`;
  EPISODES.push({ n:89, season:8, title:'The Windmill Hill', icon:'🌬️', setting:'A California wind farm',
    tip:'Stay far away from power lines and electric boxes.',
    grown:'A wind turbine is a generator turned by the wind: spinning magnets past coils of wire makes electric current. Stronger wind makes much more power, which is why turbines sit on ridgetops. Teach kids that wires and electric boxes are for trained workers only.',
    scene: windHills,
    async run(E){
      crew(E, 'kestrel');
      await opener(E, 89, 'The Windmill Hill');
      E.$('front').innerHTML = '';
      const rot = E.node('rotA'); rot.style.animation = 'spin8 6s linear infinite';
      await E.say('e_big');
      await gadgetLine(E, '🌀', 'Wind Meter');
      await E.tap('blades', 'k_blade'); E.sfx.whoosh();
      join(E, 'orion', 650);
      await E.say('o_blade');
      await leave(E, 'orion');
      await E.tap('nacelle', 'k_box'); E.sfx.scan();
      await E.say('a_gen');
      await E.tap('wires', 'k_wire'); E.sfx.scan();
      await E.say('e_wire');
      const ids = ['wValley', 'wTop', 'wBehind'];
      const mini = (y, lines) => `<path d="M38 ${y} V${y - 40}" stroke="#9AA5B4" stroke-width="3"/><path d="M38 ${y - 40} l-14 -12 M38 ${y - 40} l14 -12 M38 ${y - 40} v18" stroke="#5D6B80" stroke-width="3"/>${lines ? '<path d="M4 20 h20 M2 30 h16" stroke="#8FCBF2" stroke-width="3"/>' : ''}`;
      E.$('front').innerHTML = tray('windPick', 380, 800, 300, 160, three(ids, [
        `<path d="M0 82 q38 -40 76 0z" fill="#9CC66E"/>${mini(80, false)}${label(38, 112, 'valley')}`,
        `<path d="M0 82 q38 -70 76 0z" fill="#9CC66E"/>${mini(52, true)}${label(38, 112, 'hilltop')}`,
        `<rect x="6" y="24" width="40" height="58" fill="#C9A06A"/>${mini(82, false)}${label(38, 112, 'behind')}`]));
      await E.choice(ids, 'wTop', 'k_which');
      E.$('front').innerHTML = '';
      rot.style.animation = 'spin8 1.6s linear infinite'; E.sfx.whoosh();
      await E.say('k_yes');
      await E.say('e_fly');
      join(E, 'orion', 650);
      await finish(E, 'Wind Power');
      rot.style.animation = '';
    }
  });

  /* ================= 90 ================= */
  const bridge = () => sky('#9CCBEB', '#EAF5FC') + cloud(200, 280) +
    `<path d="M0 520 q300 -60 900 0 V600 H0z" fill="#6E9A6A"/><rect y="560" width="900" height="440" fill="#3D7FB8"/>` +
    `<g id="tower"><rect x="436" y="270" width="18" height="350" fill="#C0362C"/><rect x="470" y="270" width="18" height="350" fill="#C0362C"/>${[300, 370, 440].map(y => `<rect x="436" y="${y}" width="52" height="10" fill="#C0362C"/>`).join('')}</g>` +
    `<rect x="676" y="270" width="18" height="350" fill="#C0362C"/><rect x="710" y="270" width="18" height="350" fill="#C0362C"/>${[300, 370, 440].map(y => `<rect x="676" y="${y}" width="52" height="10" fill="#C0362C"/>`).join('')}` +
    `<rect x="0" y="500" width="900" height="16" fill="#A93226"/><path d="M0 740 q450 -50 900 0 V1000 H0z" fill="#8CC46E"/><path d="M0 760 q450 -50 900 0" stroke="#F1D9A6" stroke-width="14" fill="none"/>` +
    `<g id="thin">${Array.from({length:9}, (_, i) => { const x = 500 + i*20; const y = 280 + Math.pow((x - 590)/100, 2) * 120 + 70 - 70; return `<path d="M${x} ${300 + Math.pow((x - 590)/110, 2)*170 - 6} V500" stroke="#C0362C" stroke-width="2"/>`; }).join('')}${hit(500, 400, 170, 100)}</g>` +
    `<g id="mainCable"><path d="M260 470 Q350 320 462 280 Q590 480 702 280 Q800 320 900 430" stroke="#C0362C" stroke-width="6" fill="none"/>${hit(540, 360, 100, 60)}</g>`;
  EPISODES.push({ n:90, season:8, title:'The Big Red Bridge', icon:'🌉', setting:'The Golden Gate Bridge',
    tip:"Near cars, hold a grown-up's hand, and always buckle your seat belt.",
    grown:'On a suspension bridge, main cables drape over tall towers and smaller cables hang the road from them. The cables pull (tension) while the towers push down (compression). The Golden Gate Bridge\'s color is officially called International Orange.',
    scene: bridge,
    async run(E){
      crew(E, 'himu');
      await opener(E, 90, 'The Big Red Bridge');
      E.$('front').innerHTML = '';
      await E.say('e_red');
      await gadgetLine(E, '🔭', 'Bridge Binoculars');
      await E.tap('tower', 'h_tower'); E.sfx.scan();
      await E.say('e_tower');
      await E.tap('mainCable', 'h_cable'); E.sfx.scan();
      await trade(E, 'himu', 'guru');
      await E.say('g_cable');
      await trade(E, 'guru', 'himu');
      await E.tap('thin', 'h_thin'); E.sfx.scan();
      await E.say('e_thin');
      const ids = ['bCables', 'bBalloons', 'bBoats'];
      E.$('front').innerHTML = tray('holdPick', 380, 800, 300, 160, three(ids, [
        `<path d="M6 30 Q38 70 70 30" stroke="#C0362C" stroke-width="4" fill="none"/><path d="M22 46 V78 M38 50 V78 M54 46 V78" stroke="#C0362C" stroke-width="2"/><rect x="4" y="76" width="68" height="6" fill="#A93226"/>${label(38, 112, 'cables')}`,
        `<circle cx="24" cy="30" r="12" fill="#E53935"/><circle cx="50" cy="26" r="12" fill="#FFD43B"/><path d="M24 42 V76 M50 38 V76" stroke="#5D6B80" stroke-width="2"/><rect x="4" y="76" width="68" height="6" fill="#A93226"/>${label(38, 112, 'balloons')}`,
        `<rect x="4" y="50" width="68" height="6" fill="#A93226"/><path d="M12 70 h50 l-8 12 h-34z" fill="#5D6B80"/>${label(38, 112, 'boats')}`]));
      await E.choice(ids, 'bCables', 'h_hold');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('h_yes');
      await E.say('e_next');
      join(E, 'guru', 560);
      await finish(E, 'Bridge Builder');
    }
  });

  /* ================= 91 ================= */
  const dipperPts = [[430,300],[470,290],[510,300],[540,330],[600,340],[610,385],[550,385]];
  const desert = () => sky('#0E1A3A', '#3B3561') +
    Array.from({length:40}, (_, i) => `<circle cx="${(i*137)%900}" cy="${30 + (i*71)%430}" r="${1 + (i%3)*.6}" fill="#FFFFFF" opacity=".7"/>`).join('') +
    `<g id="dipper">${dipperPts.map(([x, y]) => star5(x, y, 11, '#FFF3B0')).join('')}<path id="dipLines" d="M430 300 L470 290 L510 300 L540 330 L600 340 L610 385 L550 385 L540 330" stroke="#5FF6FF" stroke-width="3" fill="none" opacity="0"/>${hit(415, 275, 210, 125)}</g>` +
    `<g id="north">${star5(700, 290, 15, '#FFFFFF')}${hit(676, 266, 48, 48)}</g>` +
    `<path d="M0 600 q200 -60 450 -20 q250 -50 450 10 V1000 H0z" fill="#5A3F5E"/>` + `<rect y="640" width="900" height="360" fill="#6B4A4E"/>` +
    `<g id="joshua"><path d="M480 650 V520 M480 560 q-30 -10 -34 -50 M480 540 q30 -6 36 -44 M446 510 q-14 -20 -6 -40" stroke="#4A3524" stroke-width="12" fill="none" stroke-linecap="round"/>${[[446,468],[516,494],[440,470],[480,516]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="#3E6B4A"/>`).join('')}${hit(420, 450, 110, 200)}</g>` +
    `<path d="M600 640 l40 -50 l40 50z" fill="#E07A2E" opacity=".9"/><rect x="636" y="622" width="8" height="18" fill="#3B2A1E"/>`;
  EPISODES.push({ n:91, season:8, title:'Desert Stars', icon:'✨', setting:'A desert campsite',
    tip:'In the desert, drink water and stay by your grown-up.',
    grown:'Constellations are star patterns people have named for thousands of years. The two stars at the end of the Big Dipper\'s bowl point to Polaris, the North Star, which barely moves in the sky. Dark desert skies are some of the best places to see it.',
    scene: desert,
    async run(E){
      crew(E, 'orion');
      await opener(E, 91, 'Desert Stars');
      E.$('front').innerHTML = '';
      await E.say('e_dark');
      await gadgetLine(E, '🌟', 'Star Finder');
      await E.tap('joshua', 'o_cactus'); E.sfx.scan();
      join(E, 'guru', 640);
      await E.say('g_joshua');
      await leave(E, 'guru');
      await E.tap('dipper', 'o_stars');
      E.node('dipLines').style.transition = 'opacity 1s'; E.node('dipLines').setAttribute('opacity', '1'); E.sfx.boop();
      await E.say('e_dots');
      await E.tap('north', 'o_north'); E.sfx.boop();
      await E.say('a_north');
      const ids = ['cDipper', 'cTri', 'cCircle'];
      const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="4" fill="#FFD43B"/>`;
      E.$('front').innerHTML = tray('starPick', 380, 800, 300, 160, three(ids, [
        `<rect x="2" y="12" width="72" height="80" rx="8" fill="#1E2A50"/><path d="M8 30 L22 26 L36 30 L44 42 L64 46 L66 62 L46 62 L44 42" stroke="#5FF6FF" stroke-width="2" fill="none"/>${[[8,30],[22,26],[36,30],[44,42],[64,46],[66,62],[46,62]].map(([x, y]) => dot(x, y)).join('')}${label(38, 112, 'spoon')}`,
        `<rect x="2" y="12" width="72" height="80" rx="8" fill="#1E2A50"/><path d="M38 22 L66 74 L10 74z" stroke="#5FF6FF" stroke-width="2" fill="none"/>${dot(38, 22)}${dot(66, 74)}${dot(10, 74)}${label(38, 112, 'triangle')}`,
        `<rect x="2" y="12" width="72" height="80" rx="8" fill="#1E2A50"/><circle cx="38" cy="50" r="24" stroke="#5FF6FF" stroke-width="2" fill="none"/>${[0,60,120,180,240,300].map(a => dot(38 + 24*Math.cos(a*Math.PI/180), 50 + 24*Math.sin(a*Math.PI/180))).join('')}${label(38, 112, 'circle')}`]));
      await E.choice(ids, 'cDipper', 'o_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('o_yes');
      await E.say('e_next');
      join(E, 'guru', 640);
      await finish(E, 'Star Spy');
    }
  });

  /* ================= 92 ================= */
  const classroom = () => indoor(
    `<rect x="100" y="290" width="260" height="130" rx="8" fill="#2F5A3E" stroke="#8A5A33" stroke-width="8"/>${txt(230, 362, 'DROP COVER HOLD', 20, '#FFFFFF', 700)}` +
    `<g id="window"><rect x="600" y="250" width="160" height="150" rx="6" fill="#BFE0F5" stroke="#FFFFFF" stroke-width="10"/><path d="M680 250 V400 M600 325 H760" stroke="#FFFFFF" stroke-width="6"/></g>` +
    `<g id="table"><rect x="400" y="520" width="240" height="26" rx="6" fill="#C98E5B"/><rect x="410" y="546" width="16" height="110" fill="#8A5A33"/>${hit(400, 506, 240, 50)}</g>` +
    `<g id="leg"><rect x="614" y="546" width="16" height="110" fill="#8A5A33"/>${hit(600, 556, 44, 100)}</g>` +
    `<g id="kidUnder" style="display:none"><circle cx="520" cy="610" r="18" fill="#F2C9A0"/><path d="M496 650 q24 -30 48 0z" fill="#2E9C8A"/><path d="M540 630 l80 -6" stroke="#F2C9A0" stroke-width="8" stroke-linecap="round"/></g>`, '#FFF4DE');
  EPISODES.push({ n:92, season:8, title:'The Shake Drill', icon:'🧯', setting:"Himu's school in California",
    tip:"If the ground shakes, drop, cover, and hold on. Stay put until a grown-up says it's safe.",
    grown:'Drop, Cover and Hold On: drop to hands and knees, cover your head and neck under a sturdy table, and hold on until the shaking stops. Running outside during shaking is when many injuries happen. Practice it as a calm game so it becomes automatic.',
    scene: classroom,
    async run(E){
      crew(E, 'himu');
      await opener(E, 92, 'The Shake Drill');
      E.$('front').innerHTML = '';
      await E.say('e_what');
      await E.say('h_shake');
      await gadgetLine(E, '🎒', 'Ready Kit');
      await E.tap('table', 'h_table'); E.sfx.scan();
      await E.say('e_table');
      await E.tap('window', 'h_window'); E.sfx.scan();
      await trade(E, 'himu', 'guru');
      await E.say('g_window');
      await trade(E, 'guru', 'himu');
      await E.tap('leg', 'h_hold'); E.sfx.scan();
      await E.say('e_hold');
      const ids = ['qRun', 'qDrop', 'qWindow'];
      E.$('front').innerHTML = tray('drillPick', 380, 800, 300, 160, three(ids, [
        `<rect x="40" y="14" width="30" height="68" fill="#BFE0F5" stroke="#8A3B2E" stroke-width="3"/><circle cx="20" cy="36" r="8" fill="#F2C9A0"/><path d="M20 44 l-8 20 M20 44 l10 18 M20 48 l-12 -4 M20 48 l12 -6" stroke="#2E9C8A" stroke-width="4"/>${label(38, 112, 'run out')}`,
        `<rect x="8" y="34" width="60" height="8" fill="#C98E5B"/><path d="M12 42 V80 M64 42 V80" stroke="#8A5A33" stroke-width="4"/><circle cx="34" cy="62" r="8" fill="#F2C9A0"/><path d="M24 78 q10 -14 20 0z" fill="#2E9C8A"/>${label(38, 112, 'drop, cover')}`,
        `<rect x="14" y="14" width="48" height="40" fill="#BFE0F5" stroke="#FFFFFF" stroke-width="4"/><circle cx="38" cy="62" r="8" fill="#F2C9A0"/><rect x="32" y="70" width="12" height="12" fill="#2E9C8A"/>${label(38, 112, 'window')}`]));
      await E.choice(ids, 'qDrop', 'h_do');
      E.$('front').innerHTML = '';
      show(E, 'kidUnder'); E.sfx.hop();
      await E.say('h_yes');
      E.sfx.cheer();
      await E.say('e_done');
      hide(E, 'kidUnder');
      join(E, 'guru', 560);
      await finish(E, 'Ready Spy');
    }
  });

  /* ================= 93 ================= */
  const garden = () => day() + sun(140, 300) + cloud(330, 260) + grass(520, '#86C06A') +
    `<path d="M380 520 q260 -40 520 0" fill="#6AB25A"/>` +
    [[420, 560, '#FFD43B'], [700, 600, '#FF8FB1']].map(([x, y, c]) => `<path d="M${x} ${y + 120} V${y}" stroke="#3E8E5A" stroke-width="5"/>${[0,72,144,216,288].map(a => `<circle cx="${x + 14*Math.cos(a*Math.PI/180)}" cy="${y + 14*Math.sin(a*Math.PI/180)}" r="11" fill="${c}"/>`).join('')}<circle cx="${x}" cy="${y}" r="8" fill="#8A5A33"/>`).join('') +
    `<g id="tubeFlower"><path d="M610 700 V470" stroke="#3E8E5A" stroke-width="6"/>${[470, 510, 550].map(y => `<path d="M610 ${y} q24 -4 36 -34 l-10 -4 q-10 22 -26 26z" fill="#E53935"/>`).join('')}${hit(596, 420, 64, 150)}</g>` +
    `<g id="bird"><g id="birdBody" transform="translate(520 380)"><ellipse rx="22" ry="12" fill="#2FBF71"/><circle cx="18" cy="-6" r="10" fill="#2FBF71"/><circle cx="21" cy="-8" r="2.5" fill="#24324A"/><path d="M-20 0 l-18 8 l4 -10z" fill="#1E8A55"/><ellipse id="wing" cx="-2" cy="-14" rx="18" ry="8" fill="#9BE7C4" opacity=".7"/><circle cx="10" cy="4" r="6" fill="#E53935"/></g>${hit(490, 350, 60, 56)}</g>` +
    `<g id="beak"><path d="M548 372 l46 6 l-46 2z" fill="#24324A"/>${hit(546, 360, 52, 26)}</g>`;
  EPISODES.push({ n:93, season:8, title:'The Tiny Flying Jewels', icon:'🐦', setting:'A California garden',
    tip:'Watch birds quietly from far away, and never touch a nest or an egg.',
    grown:'Hummingbirds beat their wings dozens of times a second. Their long bills fit long, tube-shaped flowers, and the flowers get pollinated in return. This fit between body and food is called adaptation. Tubular native flowers will invite hummingbirds to a yard.',
    scene: garden,
    async run(E){
      crew(E, 'kestrel');
      await opener(E, 93, 'Tiny Flying Jewels');
      E.$('front').innerHTML = '';
      E.node('wing').style.animation = 'flap8 .12s linear infinite';
      await E.say('e_buzz');
      await gadgetLine(E, '🔍', 'Slow Motion Lens');
      await E.tap('bird', 'k_bird'); E.sfx.scan();
      E.node('wing').style.animation = 'flap8 .9s linear infinite';
      await E.say('e_wings');
      await E.tap('beak', 'k_beak'); E.sfx.scan();
      join(E, 'orion', 470);
      await E.say('o_beak');
      await leave(E, 'orion');
      await E.tap('tubeFlower', 'k_flower'); E.sfx.scan();
      await E.say('a_nectar');
      const ids = ['fFlat', 'fTube', 'fDaisy'];
      E.$('front').innerHTML = tray('flowerPick', 380, 800, 300, 160, three(ids, [
        `<path d="M38 82 V50" stroke="#3E8E5A" stroke-width="4"/>${[0,45,90,135,180,225,270,315].map(a => `<circle cx="${38 + 18*Math.cos(a*Math.PI/180)}" cy="${40 + 18*Math.sin(a*Math.PI/180)}" r="9" fill="#FFD43B"/>`).join('')}<circle cx="38" cy="40" r="11" fill="#8A5A33"/>${label(38, 112, 'flat')}`,
        `<path d="M30 82 V40" stroke="#3E8E5A" stroke-width="4"/><path d="M30 44 q22 -4 30 -30 l-9 -3 q-8 20 -21 24z" fill="#E53935"/><path d="M30 64 q18 -2 24 -22 l-8 -3 q-6 16 -16 18z" fill="#E53935"/>${label(38, 112, 'long tube')}`,
        `<path d="M38 82 V50" stroke="#3E8E5A" stroke-width="4"/>${[0,60,120,180,240,300].map(a => `<ellipse cx="${38 + 14*Math.cos(a*Math.PI/180)}" cy="${40 + 14*Math.sin(a*Math.PI/180)}" rx="9" ry="6" transform="rotate(${a} ${38 + 14*Math.cos(a*Math.PI/180)} ${40 + 14*Math.sin(a*Math.PI/180)})" fill="#FFFFFF" stroke="#C9D3E2"/>`).join('')}<circle cx="38" cy="40" r="7" fill="#FFD43B"/>${label(38, 112, 'daisy')}`]));
      await E.choice(ids, 'fTube', 'k_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer(); await moveTo(E, 'birdBody', 70, 70, 1200);
      await E.say('k_yes');
      await E.say('e_next');
      join(E, 'orion', 470);
      await finish(E, 'Bird Watcher');
      E.node('wing').style.animation = '';
    }
  });

  /* ================= 94 ================= */
  const mountain = () => day() + sun(140, 300) + cloud(300, 250) +
    `<path d="M300 560 L580 250 L860 560z" fill="#7E8C9E"/>` +
    `<g id="snow"><path d="M520 316 L580 250 L640 316 l-20 14 l-20 -14 l-20 16 l-20 -16 l-20 14z" fill="#FFFFFF"/>${hit(516, 262, 128, 70)}</g>` +
    grass(560, '#86C06A') +
    `<g id="stream"><path d="M580 330 q-30 60 10 110 q40 50 -20 100 q-50 40 -40 80" stroke="#5AA9D6" stroke-width="12" fill="none" stroke-linecap="round"/>${hit(540, 420, 90, 200)}</g>` +
    `<g id="lake"><ellipse cx="520" cy="680" rx="130" ry="36" fill="#3D8FD1"/><path d="M440 680 q20 -8 40 0 M520 690 q20 -8 40 0" stroke="#9AD3F5" stroke-width="3" fill="none"/></g>` +
    `<g id="drips" style="opacity:0">${[[560, 340], [596, 352], [574, 370]].map(([x, y]) => `<path d="M${x} ${y} q-6 10 0 14 q6 -4 0 -14z" fill="#5AA9D6"/>`).join('')}</g>`;
  EPISODES.push({ n:94, season:8, title:'Where Does the Water Start?', icon:'🏔️', setting:'The Sierra Nevada mountains',
    tip:'Never drink water from a stream or lake. Even clear water can have germs. Drink from your bottle.',
    grown:'Much of California\'s water starts as Sierra Nevada snow. It melts into streams, rivers and reservoirs; the sun evaporates water into clouds, and it falls again as rain or snow. Clear stream water can still carry germs, so it must be filtered or treated.',
    scene: mountain,
    async run(E){
      crew(E, 'orion');
      await opener(E, 94, 'Where Water Starts');
      E.$('front').innerHTML = '';
      await E.say('e_up');
      await gadgetLine(E, '💧', 'Water Tracker');
      await E.tap('snow', 'o_snow');
      E.node('drips').style.transition = 'opacity 1s'; E.node('drips').style.opacity = 1; E.sfx.drip();
      await E.say('e_melt');
      await E.tap('stream', 'o_stream'); E.sfx.glug();
      await E.say('e_join');
      await E.tap('lake', 'o_lake'); E.sfx.plop();
      join(E, 'guru', 680);
      await E.say('g_lake');
      await leave(E, 'guru');
      const ids = ['wSnow', 'wLake', 'wCloud'];
      E.$('front').innerHTML = tray('startPick', 380, 800, 300, 160, three(ids, [
        `<path d="M6 82 L38 22 L70 82z" fill="#7E8C9E"/><path d="M28 40 L38 22 L48 40 l-5 4 l-5 -4 l-5 4z" fill="#FFFFFF"/>${label(38, 112, 'snowy top')}`,
        `<ellipse cx="38" cy="60" rx="32" ry="14" fill="#3D8FD1"/>${label(38, 112, 'lake')}`,
        `<ellipse cx="34" cy="48" rx="26" ry="14" fill="#C9D3E2"/><ellipse cx="50" cy="40" rx="18" ry="12" fill="#DDE4EE"/>${label(38, 112, 'cloud')}`]));
      await E.choice(ids, 'wSnow', 'o_order');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('o_yes');
      await E.say('e_next');
      join(E, 'guru', 680);
      await finish(E, 'Water Cycle');
    }
  });

  /* ================= 95 ================= */
  const lighthouse = () => sky('#3B4C7A', '#F3B87A') +
    `<rect y="430" width="900" height="200" fill="#2E5E8C"/>` + sand(600) +
    `<path d="M560 620 q60 -60 180 -40 q40 10 60 40z" fill="#6B6F78"/>` +
    `<g><path d="M610 600 L630 330 H670 L690 600z" fill="#FFFFFF"/>${[380, 460, 540].map(y => `<path d="M${612 + (600 - y)/14} ${y} H${688 - (600 - y)/14} v26 H${612 + (600 - y - 26)/14}z" fill="#E53935"/>`).join('')}<rect x="622" y="300" width="56" height="34" rx="4" fill="#24324A"/><path d="M616 300 l34 -26 l34 26z" fill="#E53935"/></g>` +
    `<g id="beacon"><circle id="beam" cx="650" cy="316" r="16" fill="#FFF3B0"/><path id="beamRay" d="M650 316 L460 270 L460 360z" fill="#FFF3B0" opacity="0"/>${hit(616, 290, 70, 50)}</g>` +
    `<g id="card"><rect x="400" y="620" width="170" height="100" rx="10" fill="#FFFFFF" stroke="#2E9C8A" stroke-width="4"/>` +
    `${txt(430, 652, '•', 26, '#24324A', 700)}${shell(470, 662, .8)}${txt(430, 682, '••', 26, '#24324A', 700)}<path d="M462 682 h30 l-6 8 h-18z" fill="#5D6B80"/>${txt(432, 710, '•••', 26, '#24324A', 700)}${star5(478, 702, 10)}</g>`;
  EPISODES.push({ n:95, season:8, title:'The Lighthouse Signal', icon:'🗼', setting:'A lighthouse on the coast',
    tip:"Learn your grown-up's phone number by heart. Call 911 only for a real emergency.",
    grown:'Each lighthouse flashes its own pattern so sailors know which one they see. Signals like this and Morse code turn a message into on and off. A good next step: help your child memorize a grown-up\'s phone number, maybe as a song, and explain when to call 911.',
    scene: lighthouse,
    async run(E){
      crew(E, 'kestrel');
      await opener(E, 95, 'The Lighthouse Signal');
      E.$('front').innerHTML = '';
      await E.say('e_blink');
      await gadgetLine(E, '📇', 'Signal Card');
      await E.tap('beacon', 'k_light'); E.sfx.scan();
      join(E, 'orion', 650);
      await E.say('o_ships');
      await leave(E, 'orion');
      await E.tap('card', 'k_card'); E.sfx.scan();
      await E.say('e_card');
      await E.tap('beacon', 'k_count');
      const ray = E.node('beamRay');
      for(let i = 0; i < 3; i++){ ray.setAttribute('opacity', '.8'); E.sfx.beep(); await new Promise(r => setTimeout(r, 500)); ray.setAttribute('opacity', '0'); await new Promise(r => setTimeout(r, 450)); }
      await E.say('e_three');
      const ids = ['sShell', 'sBoat', 'sStar'];
      E.$('front').innerHTML = tray('signalPick', 380, 800, 300, 160, three(ids, [
        `${shell(38, 66, 1.4)}${label(38, 112, 'shell')}`,
        `<path d="M8 60 h60 l-10 16 h-40z" fill="#5D6B80"/><path d="M38 60 V20 l22 30z" fill="#FFFFFF" stroke="#9AA5B4" stroke-width="2"/>${label(38, 112, 'boat')}`,
        `${star5(38, 50, 26)}${label(38, 112, 'star')}`]));
      await E.choice(ids, 'sStar', 'k_which');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('k_yes');
      join(E, 'orion', 650);
      await finish(E, 'Signal Reader');
    }
  });

  /* ================= 96 ================= */
  const beachX = () => day() + sun(140, 300) + cloud(330, 270) +
    `<rect y="400" width="900" height="110" fill="#3D8FD1"/>` + sand(500) +
    `<g id="steps">${[0,1,2,3].map(i => `<rect x="${560 + i*30}" y="${420 + i*44}" width="${180 - i*30}" height="44" fill="#C9B08A" stroke="#9A8460" stroke-width="3"/>`).join('')}${hit(560, 420, 180, 176)}</g>` +
    `<g id="paintStar"><rect x="430" y="440" width="110" height="110" rx="10" fill="#E9D8BE" stroke="#C9B08A" stroke-width="4"/>${star5(485, 494, 40, '#E53935')}<path d="M485 520 v24 l-8 -8 M485 544 l8 -8" stroke="#24324A" stroke-width="4" fill="none"/></g>` +
    `<g id="bump"><ellipse cx="560" cy="660" rx="60" ry="18" fill="#E3C68A"/><path d="M534 654 l10 6 l-10 6 M586 654 l-10 6 l10 6" stroke="#B3261E" stroke-width="4"/></g>` +
    `<g id="chest" style="display:none"><rect x="510" y="610" width="100" height="62" rx="8" fill="#8A5A33" stroke="#5A3A1E" stroke-width="4"/><path d="M506 612 q54 -40 108 0z" fill="#A9703F" stroke="#5A3A1E" stroke-width="4"/><rect x="552" y="626" width="16" height="20" rx="3" fill="#FFD43B"/></g>`;
  const treasureCard = `<g id="treasureCard"><rect x="270" y="290" width="360" height="240" rx="18" fill="#FFF8E6" stroke="#A9823A" stroke-width="6"/>` +
    `<circle cx="370" cy="400" r="54" fill="#E0B84A" stroke="#A9823A" stroke-width="5"/><circle cx="370" cy="400" r="40" fill="none" stroke="#A9823A" stroke-width="2"/><path d="M352 420 q4 -40 24 -42 q16 4 10 20 q-6 10 -14 8 q4 10 -4 14z" fill="#A9823A"/>` +
    `<g><circle cx="530" cy="380" r="40" fill="#5FF6FF" opacity=".35"/><circle cx="530" cy="370" r="20" fill="none" stroke="#FFD43B" stroke-width="8"/><path d="M530 390 V450 M530 430 h14 M530 446 h10" stroke="#FFD43B" stroke-width="8"/></g>` +
    txt(370, 500, 'Roman coin', 20, '#24324A', 700) + txt(530, 500, 'Time Gate key', 20, '#24324A', 700) + `</g>`;
  EPISODES.push({ n:96, season:8, title:'X Marks the Spot', icon:'💰', setting:'Beach steps by the sea',
    tip:"If you find something old or special outside, don't keep it or touch sharp things. Show a grown-up.",
    grown:'The season was one big task split into small steps, which is how engineers and explorers solve hard problems. Ask your child to retell the stops in order; sequencing builds math and reading skills. Old objects found outdoors often belong to a park, so tell a ranger.',
    scene: beachX,
    async run(E){
      crew(E, 'himu');
      await opener(E, 96, 'X Marks the Spot');
      E.$('front').innerHTML = '';
      join(E, 'kestrel', 450);
      await E.say('e_ready');
      await gadgetLine(E, '📡', 'Treasure Detector');
      await leave(E, 'kestrel');
      await E.tap('paintStar', 'h_star'); E.sfx.beep();
      await E.say('e_star');
      await E.tap('steps', 'h_steps'); E.sfx.step();
      await trade(E, 'himu', 'kestrel');
      await E.say('k_steps');
      await trade(E, 'kestrel', 'himu');
      await E.tap('bump', 'h_sand'); E.sfx.beep();
      await trade(E, 'himu', 'guru');
      await E.say('g_dig');
      await trade(E, 'guru', 'himu');
      const ids = ['mPool', 'mTree', 'mLight'];
      E.$('front').innerHTML = tray('orderPick', 380, 800, 300, 160, three(ids, [
        `<rect x="4" y="14" width="68" height="70" rx="6" fill="#F3E2B3" stroke="#A9823A" stroke-width="2"/><ellipse cx="38" cy="56" rx="24" ry="10" fill="#7CC8EE"/>${star5(32, 54, 7, '#FF7A45')}${label(38, 112, 'tide pool')}`,
        `<rect x="4" y="14" width="68" height="70" rx="6" fill="#F3E2B3" stroke="#A9823A" stroke-width="2"/><rect x="32" y="40" width="12" height="40" fill="#9A4B2F"/><circle cx="38" cy="36" r="18" fill="#3E8E5A"/>${label(38, 112, 'redwood')}`,
        `<rect x="4" y="14" width="68" height="70" rx="6" fill="#F3E2B3" stroke="#A9823A" stroke-width="2"/><path d="M30 80 L34 30 H42 L46 80z" fill="#FFFFFF" stroke="#E53935" stroke-width="2"/><circle cx="38" cy="26" r="6" fill="#FFD43B"/>${label(38, 112, 'lighthouse')}`]));
      await E.choice(ids, 'mPool', 'h_what');
      E.$('front').innerHTML = '';
      E.sfx.cheer();
      await E.say('h_yes');
      hide(E, 'bump'); show(E, 'chest'); E.sfx.creak();
      E.$('front').innerHTML = treasureCard;
      await E.say('e_chest');
      await E.say('a_coin');
      E.$('front').innerHTML = '';
      join(E, 'kestrel', 450);
      await finish(E, 'Treasure Map West');
    }
  });
})();
