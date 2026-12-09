/* Evan & Aama, Season 18: Big Feelings at Play (sports, games, physical activity).
   Every episode repeats one feelings tool: Aama scans and names the feeling (slide the Feelings Meter),
   Evan notices it in his body, a calm down move (slide the breathing balloon), then Evan picks a kind action. */
(function(){
  const EPISODES = window.EPISODES;
  const { txt, tray, three } = window.S4H;
  const { crew, label, join, leave } = window.SPY;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const tween = (ms, f) => new Promise(r => { const t0 = performance.now(); const s = now => { const k = Math.min(1, (now - t0) / ms); f(k); if(k < 1) requestAnimationFrame(s); else r(); }; requestAnimationFrame(s); });
  const tf = (E, id, t) => { const n = E.node(id); if(n) n.setAttribute('transform', t); };
  const C = '#E8590C';

  /* ---------- the park: grass field with a running track ---------- */
  function park(inner){
    return `<defs><linearGradient id="pSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FCBF2"/><stop offset="1" stop-color="#E3F4FC"/></linearGradient></defs>` +
      `<rect width="900" height="1000" fill="url(#pSky)"/><circle cx="780" cy="240" r="44" fill="#FFD43B"/>` +
      `<g fill="#FFFFFF" opacity=".9"><ellipse cx="260" cy="250" rx="70" ry="24"/><ellipse cx="305" cy="234" rx="44" ry="22"/></g>` +
      `<g fill="#5FA35A"><ellipse cx="90" cy="470" rx="80" ry="90"/><ellipse cx="830" cy="470" rx="80" ry="90"/></g><rect x="84" y="500" width="14" height="80" fill="#8B5E3C"/><rect x="824" y="500" width="14" height="80" fill="#8B5E3C"/>` +
      `<rect y="560" width="900" height="440" fill="#7CC36A"/>` +
      `<rect x="0" y="830" width="900" height="170" fill="#E0785A"/><path d="M0 905 H900" stroke="#FFFFFF" stroke-width="4" stroke-dasharray="18 12" opacity=".7"/>` +
      `<rect x="570" y="830" width="16" height="170" fill="#FFFFFF"/><g fill="#24324A">${[0,1,2,3,4,5].map(i => `<rect x="570" y="${830 + i * 28}" width="8" height="14"/><rect x="578" y="${844 + i * 28}" width="8" height="14"/>`).join('')}</g>` +
      `<rect x="345" y="830" width="8" height="170" fill="#FFFFFF"/>` + (inner || '');
  }
  /* the Feelings Meter: four faces, picked per episode */
  const F = { happy:['😄','happy'], okay:['🙂','okay'], sad:['😢','sad'], mad:['😠','mad'], disappointed:['😞','disappointed'], leftout:['😔','left out'],
    frustrated:['😣','frustrated'], tired:['😮‍💨','tired'], scared:['😨','scared'], worried:['😟','worried'], upset:['😤','upset'], jealous:['😒','jealous'],
    calm:['😌','calm'], excited:['🤩','excited'], wild:['🌪️','too wild'] };
  const meterOf = faces => `<g id="meter"><rect x="150" y="232" width="600" height="124" rx="24" fill="#FFFFFF" stroke="${C}" stroke-width="6"/>` +
    txt(450, 262, 'FEELINGS METER', 20, C, 700) +
    faces.map((k, i) => `<text x="${225 + i * 150}" y="314" font-size="42" text-anchor="middle">${F[k][0]}</text>${txt(225 + i * 150, 344, F[k][1], 16, '#24324A', 700)}`).join('') + `</g>`;
  const balloon = `<g id="balloonG"><path d="M586 360 q-6 24 4 48" stroke="#868E96" stroke-width="3" fill="none"/><g id="balloon" transform="translate(586 280) scale(.3)"><ellipse cx="0" cy="0" rx="90" ry="110" fill="#FF6B6B"/><ellipse cx="-30" cy="-40" rx="18" ry="30" fill="#FFFFFF" opacity=".45"/><path d="M-10 108 l10 14 l10 -14z" fill="#E03131"/></g></g>`;
  const card = (n, title) => `<g id="labCard"><rect x="250" y="236" width="400" height="190" rx="22" fill="#FFFFFF" stroke="${C}" stroke-width="6"/>` +
    `<rect x="250" y="236" width="400" height="56" rx="22" fill="${C}"/><rect x="250" y="266" width="400" height="26" fill="${C}"/>` +
    txt(450, 276, '💛 FEELINGS ' + n, 28, '#FFFFFF', 700) + txt(450, 350, title, 30, '#24324A', 700) + txt(450, 395, 'Big Feelings at Play', 20, C, 600) + `</g>`;
  const tipCard = `<g id="tipCard"><circle cx="540" cy="330" r="86" fill="#FFF0E6" stroke="${C}" stroke-width="8"/><text x="540" y="360" font-size="80" text-anchor="middle">💛</text>` +
    `<rect x="430" y="428" width="220" height="44" rx="22" fill="${C}"/>${txt(540, 459, 'Feelings fact', 22, '#FFFFFF', 700)}</g>`;
  const badge = (lbl) => `<g id="labBadge"><circle cx="520" cy="330" r="118" fill="${C}" opacity=".16"/>` +
    `<circle cx="520" cy="330" r="86" fill="#FFD43B" stroke="#B8860B" stroke-width="8"/><circle cx="520" cy="330" r="62" fill="#FFF3B0"/><text x="520" y="356" font-size="64" text-anchor="middle">💛</text>` +
    `<rect x="390" y="462" width="300" height="78" rx="22" fill="#24324A"/>${txt(540, 494, 'FEELINGS BADGE', 20, '#FFD43B', 700)}${txt(540, 524, lbl, 22, '#FFFFFF', 700)}</g>`;
  async function opener(E, n, title){ E.$('front').innerHTML = card(n, title); await E.say('title'); await E.say('case'); E.$('front').innerHTML = ''; }
  async function tip(E){ E.$('front').innerHTML = tipCard; E.sfx.beep(); await E.say('a_gadget'); E.$('front').innerHTML = ''; }
  async function finish(E, lbl){ await E.say('a_truth'); E.$('front').innerHTML = badge(lbl); E.sfx.cheer(); await E.say('a_badge'); E.$('front').innerHTML = ''; await E.say('a_super'); await E.say('a_tip'); }
  /* the shared feelings tool: name it, feel it, calm it */
  async function nameIt(E, faces, idx, key){
    E.$('front').innerHTML = meterOf(faces);
    E.scan('meter'); await sleep(500); E.scanOff();
    await E.slider({ x:430, y:420, w:240, min:0, max:3, value:idx > 1 ? 0 : 3, goal:[idx - .25, idx + .25], color:C, left:F[faces[0]][1], right:F[faces[3]][1], showGoal:false }, key);
    E.$('front').innerHTML = '';
  }
  async function breathe(E, key){
    E.$('front').innerHTML = balloon;
    await E.slider({ x:486, y:470, w:200, min:0, max:100, value:0, goal:[88, 100], color:'#FF6B6B', left:'breathe in', right:'big!', showGoal:false,
      onChange: v => tf(E, 'balloon', `translate(586 280) scale(${(.3 + v / 100 * .5).toFixed(3)})`) }, key);
    await E.say('a_out');
    await tween(1600, k => tf(E, 'balloon', `translate(586 280) scale(${(.8 - k * .5).toFixed(3)})`));
    E.$('front').innerHTML = '';
  }
  const opt = (e, lbl) => `<text x="38" y="66" font-size="44" text-anchor="middle">${e}</text>${label(38, 112, lbl)}`;
  /* three choices; good is the index (0 to 2) of the kind one */
  async function kindPick(E, opts, good, key){
    const ids = ['k1', 'k2', 'k3'];
    E.$('front').innerHTML = tray('kindPick', 380, 800, 300, 160, three(ids, opts.map(([e, l]) => opt(e, l))));
    await E.choice(ids, ids[good], key); E.$('front').innerHTML = ''; E.sfx.cheer();
  }
  /* the core loop every episode repeats */
  async function feel(E, faces, idx){
    await nameIt(E, faces, idx, 'a_meter');
    await E.say('e_name'); await E.say('a_body'); await E.say('e_body');
    await breathe(E, 'a_breathe'); await E.say('e_calm');
  }
  /* move a front layer piece along an arc */
  const fly = (E, id, x0, y0, x1, y1, ms, h) => tween(ms, k => tf(E, id, `translate(${x0 + (x1 - x0) * k} ${y0 + (y1 - y0) * k - (h || 0) * 4 * k * (1 - k)})`));
  const ballSvg = (id, x, y, r) => `<g id="${id}" transform="translate(${x} ${y})"><circle r="${r || 34}" fill="#FFFFFF" stroke="#24324A" stroke-width="3"/><path d="M0 -9 l9 6 l-3 10 h-12 l-3 -10z" fill="#24324A"/></g>`;
  const show = (E, id, on) => { const n = E.node(id); if(n) n.style.display = on ? '' : 'none'; };

  /* ---------- more places ---------- */
  const sky = `<defs><linearGradient id="pSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FCBF2"/><stop offset="1" stop-color="#E3F4FC"/></linearGradient></defs>` +
    `<rect width="900" height="1000" fill="url(#pSky)"/><circle cx="780" cy="240" r="44" fill="#FFD43B"/><g fill="#FFFFFF" opacity=".9"><ellipse cx="260" cy="250" rx="70" ry="24"/><ellipse cx="305" cy="234" rx="44" ry="22"/></g>`;
  const trees = `<g fill="#5FA35A"><ellipse cx="90" cy="470" rx="80" ry="90"/><ellipse cx="830" cy="470" rx="80" ry="90"/></g><rect x="84" y="500" width="14" height="80" fill="#8B5E3C"/><rect x="824" y="500" width="14" height="80" fill="#8B5E3C"/>`;
  function soccer(inner){
    return sky + trees + `<rect y="560" width="900" height="440" fill="#6DBB5E"/>` + [0,1,2,3].map(i => `<rect y="${600 + i * 100}" width="900" height="50" fill="#7CC36A"/>`).join('') +
      `<path d="M0 760 H900" stroke="#FFFFFF" stroke-width="5" opacity=".8"/><ellipse cx="450" cy="760" rx="150" ry="40" fill="none" stroke="#FFFFFF" stroke-width="5" opacity=".8"/>` +
      `<g id="goal"><rect x="440" y="590" width="200" height="110" fill="#FFFFFF" fill-opacity=".25"/><g stroke="#FFFFFF" stroke-width="2" opacity=".7">${[1,2,3,4,5,6,7].map(i => `<path d="M${440 + i * 25} 590 v110"/>`).join('')}${[1,2,3].map(i => `<path d="M440 ${590 + i * 27} h200"/>`).join('')}</g>` +
      `<path d="M440 700 V590 H640 V700" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linejoin="round"/></g>` + (inner || '');
  }
  function yard(inner){
    return sky + `<rect y="560" width="900" height="440" fill="#7CC36A"/><g fill="#C9A27A">${Array.from({length:19}, (_, i) => `<path d="M${i * 50} 640 v-90 l20 -16 l20 16 v90z"/>`).join('')}</g><rect y="575" width="900" height="12" fill="#A9835C"/><rect y="615" width="900" height="12" fill="#A9835C"/>` +
      `<g fill="#F28C8C"><circle cx="210" cy="660" r="10"/><circle cx="640" cy="664" r="10"/><circle cx="700" cy="652" r="8"/></g>` + (inner || '');
  }
  function playground(inner){
    return sky + trees + `<rect y="560" width="900" height="440" fill="#7CC36A"/><rect x="330" y="640" width="420" height="200" rx="30" fill="#E8C98E"/>` +
      `<g><path d="M440 520 v160 M560 520 v160" stroke="#2F6FD6" stroke-width="10"/><rect x="430" y="510" width="140" height="18" rx="6" fill="#2F6FD6"/><path d="M560 540 q90 40 130 140" stroke="#F2B33D" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M440 560 h120 M440 600 h120 M440 640 h120" stroke="#9AA5B4" stroke-width="6"/></g>` +
      `<g id="bench"><rect x="600" y="800" width="170" height="16" rx="6" fill="#8B5E3C"/><rect x="612" y="816" width="10" height="34" fill="#5C3D24"/><rect x="748" y="816" width="10" height="34" fill="#5C3D24"/></g>` + (inner || '');
  }
  function gym(inner){
    return `<rect width="900" height="1000" fill="#EEF1F6"/><rect y="0" width="900" height="120" fill="#DDE3EC"/><rect y="880" width="900" height="120" fill="#5B8DEF"/>` +
      `<rect x="200" y="160" width="260" height="740" rx="14" fill="#B9C2CF"/><g fill="#9AA5B4">${Array.from({length:30}, (_, i) => `<circle cx="${225 + (i % 6) * 42}" cy="${190 + Math.floor(i / 6) * 140}" r="5"/>`).join('')}</g>` +
      `<g>${[[250,820,'#E8590C'],[400,760,'#2FBF71'],[260,610,'#7048E8'],[410,470,'#E8590C'],[280,330,'#2F6FD6'],[380,230,'#FFD43B']].map(([x, y, c]) => `<ellipse cx="${x}" cy="${y}" rx="16" ry="12" fill="${c}"/>`).join('')}</g>` +
      `<path d="M330 120 V880" stroke="#E03131" stroke-width="5" stroke-dasharray="2 0"/><circle cx="330" cy="140" r="16" fill="#868E96"/>` +
      `<rect x="520" y="240" width="300" height="300" rx="20" fill="#FFFFFF" opacity=".55"/>` + (inner || '');
  }
  function room(inner){
    return `<rect width="900" height="1000" fill="#F7E7D4"/><rect y="760" width="900" height="240" fill="#C7955F"/><path d="M0 760 H900" stroke="#9C6B3E" stroke-width="6"/>` +
      `<rect x="560" y="200" width="200" height="190" rx="10" fill="#BFE6FA" stroke="#FFFFFF" stroke-width="14"/><path d="M660 200 v190 M560 295 h200" stroke="#FFFFFF" stroke-width="8"/>` +
      `<rect x="140" y="250" width="130" height="100" rx="6" fill="#FFD8A8" stroke="#8B5E3C" stroke-width="8"/><path d="M160 330 l30 -40 l25 25 l20 -20 l20 35z" fill="#2FBF71"/>` +
      `<rect x="330" y="830" width="420" height="120" rx="60" fill="#E8590C" opacity=".35"/>` + (inner || '');
  }
  function pool(inner){
    return sky + `<rect y="560" width="900" height="200" fill="#7CC36A"/><rect x="0" y="700" width="900" height="300" fill="#E9E1D2"/>` +
      `<g stroke="#D3C8B4" stroke-width="2">${Array.from({length:18}, (_, i) => `<path d="M${i * 50} 700 v300"/>`).join('')}</g>` +
      `<rect x="360" y="800" width="380" height="200" fill="#3BA7E0"/><rect x="360" y="800" width="380" height="14" fill="#FFFFFF"/><path d="M370 860 q30 -10 60 0 t60 0 t60 0 t60 0 t60 0 t60 0" stroke="#FFFFFF" stroke-width="4" fill="none" opacity=".6"/>` +
      `<g fill="#BFE6FA" opacity=".9"><rect x="360" y="814" width="70" height="30"/><rect x="360" y="844" width="50" height="30"/></g>` +
      `<rect x="600" y="730" width="130" height="50" rx="10" fill="#E03131"/>${txt(665, 764, 'DEEP 6 FT', 20, '#FFFFFF', 700)}` + (inner || '');
  }
  function court(inner){
    return sky + trees + `<rect y="560" width="900" height="440" fill="#7CC36A"/><rect x="0" y="700" width="900" height="300" fill="#8A93A3"/><path d="M0 760 H900" stroke="#FFFFFF" stroke-width="5" opacity=".8"/>` +
      `<ellipse cx="560" cy="800" rx="160" ry="44" fill="none" stroke="#FFFFFF" stroke-width="5" opacity=".8"/>` +
      `<rect x="552" y="560" width="16" height="200" fill="#495057"/><rect x="490" y="440" width="140" height="96" rx="6" fill="#FFFFFF" stroke="#495057" stroke-width="6"/><rect x="530" y="480" width="60" height="44" fill="none" stroke="#E03131" stroke-width="5"/>` +
      `<ellipse cx="560" cy="545" rx="38" ry="9" fill="none" stroke="#E8590C" stroke-width="7"/><path d="M526 548 l12 40 h44 l12 -40" stroke="#FFFFFF" stroke-width="3" fill="none"/>` + (inner || '');
  }
  const cone = (id, x, y) => `<g id="${id}" transform="translate(${x} ${y})"><path d="M-22 0 l16 -56 h12 l16 56z" fill="#FF922B"/><rect x="-28" y="-4" width="56" height="10" rx="4" fill="#E8590C"/><rect x="-12" y="-34" width="24" height="8" fill="#FFFFFF"/></g>`;
  const bunting = `<path d="M0 150 q450 80 900 0" stroke="#868E96" stroke-width="3" fill="none"/>` + Array.from({length:12}, (_, i) => { const x = 40 + i * 74, y = 150 + 80 * (1 - Math.pow((x - 450) / 450, 2)) * .5; return `<path d="M${x - 18} ${y} h36 l-18 30z" fill="${['#E03131','#2F6FD6','#FFD43B','#2FBF71'][i % 4]}"/>`; }).join('');

  /* ================= 205 Ori Wins the Race ================= */
  EPISODES.push({ n:205, season:18, title:'Ori Wins the Race', icon:'🏃', setting:'The park',
    tip:'Stretch and drink water before you run, and stop to rest if anything hurts.',
    grown:'Losing is one of the first big feelings children practise handling. Naming the feeling ("disappointed") calms the brain\'s alarm, slow breathing settles the body, and a small kind act ("good game") lets the child keep the friendship and try again. Praise the effort and the kindness, not only the win.',
    scene: () => park(
      `<g id="flag"><rect x="-4" y="-70" width="8" height="90" fill="#868E96"/><path d="M4 -70 h60 l-14 18 l14 18 h-60z" fill="#2FBF71"/></g>`),
    async run(E){
      crew(E, 'orion');
      tf(E, 'flag', 'translate(450 600)');
      await opener(E, 205, 'Ori Wins the Race');
      await E.drag([{ id:'flag', to:{ x:349, y:820 } }], 'o_ready');
      await Promise.all([E.personTo('orion', 300, 945, 700), E.evanTo(230, 955, 700, true)]);
      E.sfx.bell(); await E.say('o_go');
      await Promise.all([E.personTo('orion', 690, 945, 1500), E.evanTo(500, 955, 1900, true)]);
      E.sfx.cheer(); await E.evanTo(585, 955, 600, true);
      await E.say('o_won');
      await Promise.all([E.personTo('orion', 95, 945, 1300), E.evanTo(275, 955, 1300, true)]);
      await E.say('e_lost');
      await feel(E, ['happy', 'okay', 'disappointed', 'mad'], 2);
      await kindPick(E, [['🤝', 'good game!'], ['😤', 'stomp away'], ['🙅', 'not fair!']], 0, 'a_which');
      await E.say('e_good');
      await E.say('o_thanks');
      await tip(E);
      await finish(E, 'Good Sport');
    }
  });

  /* ================= 206 Kes's Soccer Game ================= */
  EPISODES.push({ n:206, season:18, title:'Kes’s Soccer Game', icon:'⚽', setting:'The soccer field',
    tip:'Wear shin guards for soccer, and drink water at half time.',
    grown:'Empathy starts with noticing. Young children learn to read a friend\'s face and body (shoulders down, wet eyes) and name the feeling for them. They do not have to fix it: staying close and saying "you tried hard" is the comfort. Practise by naming feelings in picture books and at the park.',
    scene: () => soccer(ballSvg('ball', 400, 905)),
    async run(E){
      crew(E, 'kestrel');
      await opener(E, 206, 'Kes’s Soccer Game');
      await E.drag([{ id:'ball', to:{ x:165, y:920 } }], 'k_pass');
      show(E, 'ball', false); E.$('front').innerHTML = ballSvg('fb', 165, 920).replace('<g ', '<g data-ok="1" ');
      await E.say('k_kick'); E.sfx.whoosh();
      await fly(E, 'fb', 165, 920, 700, 600, 1000, 160);
      E.$('front').innerHTML = ''; E.sfx.wrong();
      await E.say('k_miss');
      await E.say('e_see');
      await feel(E, ['happy', 'okay', 'sad', 'mad'], 2);
      await kindPick(E, [['😂', 'ha ha, missed'], ['🤗', 'you tried hard!'], ['🚶', 'walk away']], 1, 'a_which');
      await E.say('e_good');
      await E.say('k_thanks');
      await tip(E);
      await finish(E, 'Cheer Up');
    }
  });

  /* ================= 207 Who Dropped the Ball? ================= */
  EPISODES.push({ n:207, season:18, title:'Who Dropped the Ball?', icon:'🏐', setting:'The backyard',
    tip:'Play ball games on soft grass, away from windows and the street.',
    grown:'When a team loses, a child\'s anger often looks for someone to blame. Naming "mad" and slowing the body down opens the door to the bigger idea: teams win together and lose together, and nobody drops the ball on purpose. A quick "sorry, we\'re a team" repairs the friendship.',
    scene: () => yard(`<g id="score"><rect x="560" y="420" width="220" height="96" rx="18" fill="#24324A"/>${txt(670, 456, 'HITS IN A ROW', 18, '#FFD43B', 700)}<text id="countT" x="670" y="502" font-size="40" font-weight="700" fill="#FFFFFF" text-anchor="middle" font-family="Fredoka,sans-serif">6 / 10</text></g>` +
      `<g id="bb" transform="translate(470 640)"><circle r="44" fill="#FFFFFF"/><path d="M0 -44 a44 44 0 0 1 38 22 L0 0z" fill="#E03131"/><path d="M38 22 a44 44 0 0 1 -76 0 L0 0z" fill="#2F6FD6"/><path d="M-38 22 a44 44 0 0 1 38 -66 L0 0z" fill="#FFD43B"/><circle r="9" fill="#FFFFFF"/></g>`),
    async run(E){
      crew(E, 'himu');
      await opener(E, 207, 'Who Dropped the Ball?');
      let n = 6;
      await E.taps('bb', 3, 'h_tap', async () => { E.sfx.boop(); n++; E.node('countT').textContent = n + ' / 10';
        await tween(500, k => tf(E, 'bb', `translate(470 ${640 - 200 * 4 * k * (1 - k)})`)); });
      E.sfx.whoosh();
      await tween(900, k => tf(E, 'bb', `translate(${470 - 280 * k} ${640 - 180 * 4 * k * (1 - k) + 260 * k})`));
      E.sfx.wrong(); E.node('countT').textContent = '0 / 10';
      await E.say('h_miss');
      await E.say('e_blame');
      await E.say('h_sad');
      await E.say('a_stop');
      await feel(E, ['happy', 'okay', 'sad', 'mad'], 3);
      await E.say('a_team');
      await kindPick(E, [['😠', 'your fault!'], ['🙅', 'I quit'], ['🤝', 'we’re a team']], 2, 'a_which');
      await E.say('e_good');
      await E.say('h_thanks');
      await tip(E);
      await finish(E, 'Team Player');
    }
  });

  /* ================= 208 Not Picked Yet ================= */
  EPISODES.push({ n:208, season:18, title:'Not Picked Yet', icon:'🙋', setting:'The playground',
    tip:'When you play tag, tag softly with your hand, and never push.',
    grown:'Being left out is one of the sharpest feelings for young children. Saying it out loud ("I felt left out when...") is a skill, and so is the flip side: remembering that feeling helps a child spot someone sitting alone and invite them in. Praise both the speaking up and the inviting.',
    scene: () => playground(cone('c1', 600, 610) + cone('c2', 700, 610)),
    async run(E){
      crew(E, 'veena');
      await opener(E, 208, 'Not Picked Yet');
      await E.drag([{ id:'c1', to:{ x:400, y:820 } }, { id:'c2', to:{ x:520, y:820 } }], 'v_cones', {});
      E.sfx.click();
      await E.say('v_pick');
      await E.say('e_left');
      await feel(E, ['happy', 'okay', 'leftout', 'mad'], 2);
      await E.say('e_tell');
      await E.say('v_sorry');
      join(E, 'myra', 640);
      await E.say('m_alone');
      await leave(E, 'myra');
      await kindPick(E, [['👋', 'come play!'], ['🙈', 'don’t look'], ['🏃', 'run off']], 0, 'a_which');
      join(E, 'myra', 640);
      await E.say('e_good');
      await E.say('m_thanks');
      await leave(E, 'myra');
      await tip(E);
      await finish(E, 'Invite In');
    }
  });

  /* ================= 209 I Can't Jump It Yet ================= */
  const ropeD = y => `M232 760 Q275 ${y} 318 760`;
  async function swing(E, jump, ok){
    const r = E.node('rope');
    const hop = jump ? (async () => { E.sfx.hop(); await E.evanTo(275, 905, 220); await E.evanTo(275, 955, 220); })() : sleep(0);
    await tween(ok ? 520 : 360, k => r.setAttribute('d', ropeD(500 + k * (ok ? 520 : 440))));
    await hop;
    if(ok) await tween(260, k => r.setAttribute('d', ropeD(1020 - k * 520)));
    else { E.sfx.wrong(); r.setAttribute('d', ropeD(940)); await sleep(500); }
  }
  EPISODES.push({ n:209, season:18, title:'I Can’t Jump It Yet', icon:'🪢', setting:'The driveway',
    tip:'Jump rope on flat ground in sneakers, with lots of space around you.',
    grown:'Frustration shows up when a skill is just out of reach. The word "yet" turns "I can\'t do it" into "I can\'t do it yet", which tells a child the skill is still growing. Calm the body first, then try again in small pieces; most children need many tries before the first clean jump.',
    scene: () => yard(`<rect x="0" y="820" width="900" height="180" fill="#B8BEC7"/><path d="M0 820 H900" stroke="#9AA5B4" stroke-width="6"/><g stroke="#FFFFFF" stroke-width="6" opacity=".5"><path d="M120 900 h80 M420 900 h80 M720 900 h80"/></g>`),
    async run(E){
      crew(E, 'sanvi');
      await opener(E, 209, 'I Can’t Jump It Yet');
      E.$('front').innerHTML = `<path id="rope" data-ok="1" d="${ropeD(500)}" stroke="#E03131" stroke-width="10" fill="none" stroke-linecap="round"/>`;
      for(let i = 0; i < 2; i++){
        await E.tap('evan', i ? 'c_again' : 's_tap');
        await swing(E, false, false);
        await E.say(i ? 'e_frus' : 's_oops');
      }
      E.$('front').innerHTML = '';
      await feel(E, ['happy', 'okay', 'frustrated', 'mad'], 2);
      await E.say('a_yet');
      await kindPick(E, [['👎', 'I’m bad at it'], ['🌱', 'I can’t YET'], ['💢', 'throw the rope']], 1, 'a_which');
      await E.say('e_good');
      E.$('front').innerHTML = `<path id="rope" data-ok="1" d="${ropeD(500)}" stroke="#E03131" stroke-width="10" fill="none" stroke-linecap="round"/>`;
      await E.say('s_again');
      await E.taps('evan', 3, 's_jump', async () => { await swing(E, true, true); });
      E.$('front').innerHTML = ''; E.sfx.cheer();
      await E.say('e_did');
      await E.say('s_proud');
      await tip(E);
      await finish(E, 'Not Yet Power');
    }
  });

  /* ================= 210 The Big Climb ================= */
  EPISODES.push({ n:210, season:18, title:'The Big Climb', icon:'🧗', setting:'The climbing gym',
    tip:'Climb only with a harness or soft mats, and a grown-up watching.',
    grown:'Children often judge a try by whether they reached the top. Feeling proud of a small step (halfway is a real climb) builds the energy to try again. Listening to the body matters too: shaky arms mean rest, and choosing to come down is a smart, safe choice, not giving up.',
    scene: () => gym(`<g id="h1" transform="translate(640 330)"><ellipse rx="26" ry="20" fill="#E03131"/></g><g id="h2" transform="translate(710 330)"><ellipse rx="26" ry="20" fill="#2FBF71"/></g><g id="h3" transform="translate(780 330)"><ellipse rx="26" ry="20" fill="#7048E8"/></g>` +
      `${txt(710, 290, 'NEW HOLDS', 22, '#24324A', 700)}`),
    async run(E){
      crew(E, 'myra');
      await opener(E, 210, 'The Big Climb');
      await E.drag([{ id:'h1', to:{ x:300, y:700 } }, { id:'h2', to:{ x:360, y:560 } }, { id:'h3', to:{ x:300, y:420 } }], 'm_holds');
      await E.say('m_rope');
      await E.evanTo(330, 955, 600, true);
      E.sfx.hop(); await E.evanTo(330, 880, 500); E.sfx.hop(); await E.evanTo(330, 800, 500); E.sfx.hop(); await E.evanTo(330, 730, 500);
      await E.say('e_stuck');
      await E.say('a_rest');
      await E.evanTo(330, 955, 900); await E.evanTo(275, 955, 500, true); await sleep(400);
      await feel(E, ['happy', 'tired', 'scared', 'mad'], 1);
      await kindPick(E, [['😞', 'I’m no good'], ['💪', 'shaky climb'], ['🌟', 'I’m proud!']], 2, 'a_which');
      await E.say('e_good');
      await E.say('m_proud');
      await tip(E);
      await finish(E, 'Brave Climber');
    }
  });

  /* ================= 211 Board Game Blowup ================= */
  const board = () => {
    const cells = []; for(let r = 0; r < 4; r++) for(let c = 0; c < 5; c++) cells.push(`<rect x="${390 + c * 56}" y="${700 + r * 36}" width="56" height="36" fill="${(r + c) % 2 ? '#FFF3BF' : '#D3F9D8'}" stroke="#ADB5BD" stroke-width="1"/>`);
    return `<rect x="370" y="690" width="320" height="230" rx="12" fill="#8B5E3C"/><rect x="380" y="696" width="300" height="156" fill="#FFFFFF"/>${cells.join('')}` +
      `<path d="M436 850 L490 712" stroke="#8B5E3C" stroke-width="6"/><path d="M450 850 L504 712" stroke="#8B5E3C" stroke-width="6"/>${[0,1,2,3].map(i => `<path d="M${440 + i * 13} ${840 - i * 34} h14" stroke="#8B5E3C" stroke-width="4"/>`).join('')}` +
      `<path d="M620 712 q-50 30 0 60 q50 30 -10 70" stroke="#2FBF71" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="620" cy="712" r="9" fill="#2FBF71"/>` +
      `<circle id="tRuby" cx="660" cy="712" r="11" fill="#E03131" stroke="#FFFFFF" stroke-width="3"/><circle id="tEvan" cx="418" cy="834" r="11" fill="#F2B33D" stroke="#FFFFFF" stroke-width="3"/>` +
      `<g id="die" transform="translate(620 890)"><rect x="-26" y="-26" width="52" height="52" rx="10" fill="#FFFFFF" stroke="#24324A" stroke-width="3"/><g id="pips" fill="#24324A"><circle r="6"/></g></g>`;
  };
  const pips = n => ({1:[[0,0]], 3:[[-12,-12],[0,0],[12,12]], 4:[[-12,-12],[12,-12],[-12,12],[12,12]], 6:[[-12,-12],[12,-12],[-12,0],[12,0],[-12,12],[12,12]]})[n].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6"/>`).join('');
  async function roll(E, n){ for(let i = 0; i < 6; i++){ E.node('pips').innerHTML = pips([1, 3, 4, 6][i % 4]); E.sfx.click(); await sleep(90); } E.node('pips').innerHTML = pips(n); }
  const mv = (E, id, x, y, ms) => { const n = E.node(id), x0 = +n.getAttribute('cx'), y0 = +n.getAttribute('cy');
    return tween(ms || 700, k => { n.setAttribute('cx', x0 + (x - x0) * k); n.setAttribute('cy', y0 + (y - y0) * k); }); };
  EPISODES.push({ n:211, season:18, title:'Board Game Blowup', icon:'🎲', setting:'The living room',
    tip:'Keep small game pieces away from babies. They can choke on them.',
    grown:'Board games are safe practice for losing. When anger spikes, a short break is a strong tool: the body calms in a few minutes and the game is still there. Teach "take a break, then come back", and model losing well yourself when you play.',
    scene: () => room(board()),
    async run(E){
      crew(E, 'ruby');
      await opener(E, 211, 'Board Game Blowup');
      await E.tap('die', 'r_roll'); await roll(E, 4);
      await mv(E, 'tEvan', 474, 834); E.sfx.hop(); await mv(E, 'tEvan', 498, 718);
      await E.say('e_yay');
      await E.tap('die', 'r_again'); await roll(E, 3);
      await mv(E, 'tEvan', 614, 718); E.sfx.wrong(); await mv(E, 'tEvan', 610, 838, 900);
      await E.say('e_snake');
      await E.say('r_win'); await mv(E, 'tRuby', 662, 712, 300);
      await E.say('e_mad');
      await feel(E, ['happy', 'okay', 'sad', 'mad'], 3);
      await kindPick(E, [['💥', 'flip the board'], ['⏸️', 'take a break'], ['🗣️', 'say she cheated']], 1, 'a_which');
      await E.say('e_good');
      await E.say('r_thanks');
      await tip(E);
      await finish(E, 'Cool Down');
    }
  });

  /* ================= 212 Scared of the Deep End ================= */
  const water = `<g data-ok="1" pointer-events="none"><rect x="360" y="860" width="380" height="140" fill="#3BA7E0" opacity=".8"/><path d="M360 860 q30 -10 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t20 0" stroke="#FFFFFF" stroke-width="5" fill="none" opacity=".8"/></g>`;
  EPISODES.push({ n:212, season:18, title:'Scared of the Deep End', icon:'🏊', setting:'The pool',
    tip:'Only swim when a grown-up is watching, and stay where they can reach you.',
    grown:'Fear is the body trying to keep a child safe. Brave does not mean "not scared"; it means scared and trying, in small safe steps with a trusted adult close by. Never push a child into deep water; let them choose the next small step.',
    scene: () => pool(''),
    async run(E){
      crew(E, 'sanvi');
      await opener(E, 212, 'Scared of the Deep End');
      await E.say('e_no');
      await feel(E, ['happy', 'okay', 'worried', 'scared'], 3);
      await E.say('a_brave');
      await kindPick(E, [['🤸', 'jump in alone'], ['🚫', 'never swim'], ['🪜', 'one step with San']], 2, 'a_which');
      await E.say('e_good');
      await Promise.all([E.personTo('sanvi', 640, 1090, 1300), E.evanTo(410, 955, 1200, true)]); await sleep(400);
      E.$('front').innerHTML = water;
      await E.slider({ x:120, y:420, w:300, min:0, max:100, value:0, goal:[90, 100], color:'#3BA7E0', left:'deck', right:'in!', showGoal:false,
        onChange: v => E.evanSet(410 + v * .4, 955 + v * .8) }, 's_steps');
      E.sfx.plop();
      await E.say('e_did');
      await E.say('s_proud');
      await Promise.all([E.personTo('sanvi', 95, 945, 1200), E.evanTo(275, 955, 1200, true)]);
      E.$('front').innerHTML = '';
      await tip(E);
      await finish(E, 'Brave Swimmer');
    }
  });

  /* ================= 213 Playing Fair ================= */
  EPISODES.push({ n:213, season:18, title:'Playing Fair', icon:'🏀', setting:'The basketball court',
    tip:'Watch out for the bouncing ball, and play away from cars.',
    grown:'Children have a strong sense of fairness from about age three. The skill to build is speaking up calmly: breathe first, then use a clear, polite sentence ("You had three turns. It\'s my turn now, please."). Calm words get listened to; yelling and grabbing start fights.',
    scene: () => court(`<g id="hb" transform="translate(420 900)"><circle r="28" fill="#E8590C"/><path d="M-28 0 h56 M0 -28 v56 M-20 -20 q20 20 0 40 M20 -20 q-20 20 0 40" stroke="#5C2A00" stroke-width="3" fill="none"/></g>`),
    async run(E){
      crew(E, 'orion');
      await opener(E, 213, 'Playing Fair');
      await E.drag([{ id:'hb', to:{ x:560, y:530 } }], 'o_shot');
      E.sfx.cheer(); show(E, 'hb', false);
      await E.say('e_score');
      const ob = `<g id="ob" data-ok="1" transform="translate(140 640)"><circle r="28" fill="#E8590C"/><path d="M-28 0 h56 M0 -28 v56" stroke="#5C2A00" stroke-width="3"/></g>`;
      for(const k of ['o_mine', 'o_again', 'o_more']){
        E.$('front').innerHTML = ob; E.say(k).catch(() => {});
        await fly(E, 'ob', 140, 640, 560, 530, 900, 140); E.sfx.boop(); await sleep(500);
      }
      E.$('front').innerHTML = '';
      await E.say('e_unfair');
      await feel(E, ['happy', 'okay', 'upset', 'mad'], 2);
      await kindPick(E, [['📢', 'yell at Ori'], ['🗣️', 'my turn, please'], ['✊', 'grab the ball']], 1, 'a_which');
      await E.say('e_good');
      await E.say('o_sorry');
      E.$('front').innerHTML = `<g id="ob" data-ok="1" transform="translate(300 640)"><circle r="28" fill="#E8590C"/><path d="M-28 0 h56 M0 -28 v56" stroke="#5C2A00" stroke-width="3"/></g>`;
      await fly(E, 'ob', 300, 640, 560, 530, 900, 140); E.sfx.cheer(); E.$('front').innerHTML = '';
      await tip(E);
      await finish(E, 'Fair Play');
    }
  });

  /* ================= 214 The Trophy for Everyone ================= */
  const medal = (id, x, y) => `<g id="${id}" data-ok="1" transform="translate(${x} ${y})"><path d="M-14 -46 l14 30 l14 -30" stroke="#2F6FD6" stroke-width="8" fill="none"/><circle r="22" fill="#FFD43B" stroke="#B8860B" stroke-width="4"/><text y="8" font-size="22" text-anchor="middle">⭐</text></g>`;
  const trophy = `<g id="trophy" data-ok="1" transform="translate(450 600)"><path d="M-40 -60 h80 v20 q0 50 -40 60 q-40 -10 -40 -60z" fill="#FFD43B" stroke="#B8860B" stroke-width="4"/><path d="M-40 -48 q-28 0 -24 22 q4 16 24 16 M40 -48 q28 0 24 22 q-4 16 -24 16" stroke="#B8860B" stroke-width="6" fill="none"/><rect x="-8" y="20" width="16" height="22" fill="#B8860B"/><rect x="-30" y="42" width="60" height="16" rx="4" fill="#24324A"/></g>`;
  EPISODES.push({ n:214, season:18, title:'The Trophy for Everyone', icon:'🏆', setting:'The season party',
    tip:'Hold trophies with two hands. Metal edges can be sharp.',
    grown:'Jealousy is normal and often sits right next to love for a friend. Children can learn that two feelings fit in one heart: "I wanted it, and I\'m happy for you." Saying congratulations out loud, even while jealous, is a big step in growing kindness.',
    scene: () => soccer(`<rect x="370" y="660" width="160" height="70" rx="8" fill="#FFFFFF" stroke="#ADB5BD" stroke-width="3"/>` + bunting),
    async run(E){
      crew(E, 'ruby');
      await opener(E, 214, 'The Trophy for Everyone');
      E.$('front').innerHTML = trophy;
      await E.say('case');
      await E.say('a_award');
      await tween(900, k => tf(E, 'trophy', `translate(${450 - 330 * k} ${600 + 80 * k - 120 * 4 * k * (1 - k)})`));
      E.sfx.cheer();
      await E.say('r_wow');
      await E.say('e_jeal');
      E.$('front').innerHTML = '';
      await feel(E, ['happy', 'okay', 'jealous', 'sad'], 2);
      await E.say('a_both');
      await kindPick(E, [['🎉', 'congrats, Ruby!'], ['😒', 'not that good'], ['🙄', 'turn away']], 0, 'a_which');
      await E.say('e_good');
      await E.say('r_thanks');
      E.$('front').innerHTML = medal('m1', 520, 640) + medal('m2', 620, 640);
      await E.drag([{ id:'m1', to:{ x:95, y:640 } }, { id:'m2', to:{ x:275, y:650 } }], 'a_medals');
      E.sfx.cheer();
      await E.say('e_team');
      E.$('front').innerHTML = '';
      await tip(E);
      await finish(E, 'Happy for You');
    }
  });

  /* ================= 215 Too Excited! ================= */
  EPISODES.push({ n:215, season:18, title:'Too Excited!', icon:'🤩', setting:'The soccer field',
    tip:'Look around you before you run, so you don’t bump into anyone.',
    grown:'Happy feelings can get too big too. Excited bodies run, shout and crash into things. Naming "super excited" and slowing the breath helps a child keep the joy while getting their body back under control, then check on anyone they bumped.',
    scene: () => soccer(ballSvg('ball', 400, 905) + cone('c1', 560, 830) + cone('c2', 610, 830) + cone('c3', 585, 790)),
    async run(E){
      crew(E, 'anvi');
      await opener(E, 215, 'Too Excited!');
      await E.drag([{ id:'ball', to:{ x:540, y:650 } }], 'an_shoot');
      E.sfx.cheer();
      await E.say('e_score');
      E.sfx.hop(); await E.evanTo(520, 955, 450, true); E.sfx.hop();
      E.sfx.wrong();
      tf(E, 'c1', 'translate(540 860) rotate(-80)'); tf(E, 'c2', 'translate(640 860) rotate(80)'); tf(E, 'c3', 'translate(600 870) rotate(90)');
      await E.evanTo(380, 955, 450, true); E.sfx.hop(); await E.evanTo(275, 955, 450, true);
      await E.say('an_oops');
      await feel(E, ['calm', 'happy', 'excited', 'wild'], 2);
      await kindPick(E, [['🏃', 'keep running'], ['😂', 'laugh and go'], ['🤝', 'help with cones']], 2, 'a_which');
      await E.say('e_good');
      tf(E, 'c1', 'translate(500 880)'); tf(E, 'c2', 'translate(640 880)'); tf(E, 'c3', 'translate(570 880)');
      await E.drag([{ id:'c1', to:{ x:560, y:780 } }, { id:'c2', to:{ x:610, y:780 } }], 'an_cones');
      tf(E, 'c3', 'translate(585 752)'); E.sfx.click();
      await E.say('an_thanks');
      await tip(E);
      await finish(E, 'Calm Body');
    }
  });

  /* ================= 216 School Field Day ================= */
  EPISODES.push({ n:216, season:18, title:'School Field Day', icon:'🥇', setting:'School field day',
    tip:'Wear sunscreen and a hat on field day, and drink water between races.',
    grown:'This finale puts every feelings tool together: name the feeling, notice the body, take a calm breath, then choose a kind action. Children learn these tools through repetition, so keep using the same words at home: "What\'s the feeling? Where is it in your body? Balloon breath. What\'s the kind thing to do?"',
    scene: () => soccer(bunting + `<rect x="300" y="330" width="300" height="64" rx="14" fill="${C}"/>${txt(450, 375, 'FIELD DAY', 36, '#FFFFFF', 700)}` +
      `<g id="rope2" style="display:none"><path d="M40 770 H760" stroke="#C99A5B" stroke-width="14" stroke-linecap="round"/><path id="ropeFlag" d="M460 770 l12 50 l12 -50z" fill="#E03131"/></g>`),
    async run(E){
      crew(E, 'ruby');
      await opener(E, 216, 'School Field Day');
      join(E, 'himu', 560);
      await E.say('h_race');
      E.sfx.bell();
      await Promise.all([E.personTo('himu', 650, 945, 1500), (async () => { for(let i = 0; i < 3; i++){ E.sfx.hop(); await E.evanTo(275 + (i + 1) * 90, 905, 250); await E.evanTo(275 + (i + 1) * 90, 955, 250); } })()]);
      await E.say('h_win');
      await E.say('e_sad');
      await Promise.all([E.evanTo(275, 955, 900, true), E.personOut('himu', 500)]);
      await nameIt(E, ['happy', 'okay', 'disappointed', 'mad'], 2, 'a_meter');
      await E.say('e_name');
      await breathe(E, 'a_breathe');
      join(E, 'himu', 560);
      await E.say('e_good1');
      await leave(E, 'himu');
      show(E, 'rope2', true);
      await E.say('r_tug');
      await E.slider({ x:225, y:420, w:450, min:0, max:100, value:0, goal:[90, 100], color:'#E03131', left:'pull', right:'win!', showGoal:false,
        onChange: v => tf(E, 'ropeFlag', `translate(${-v * 1.6} 0)`) }, 'r_pull');
      E.sfx.cheer();
      await E.say('e_yay');
      show(E, 'rope2', false);
      join(E, 'myra', 560);
      await E.say('m_drop');
      await leave(E, 'myra');
      await kindPick(E, [['😂', 'laugh at it'], ['💛', 'sit with Myra'], ['🏃', 'run off']], 1, 'a_which');
      join(E, 'myra', 560);
      await E.say('e_good');
      await E.say('m_thanks');
      await leave(E, 'myra');
      await E.say('a_season');
      await tip(E);
      await finish(E, 'Feelings Champion');
    }
  });
})();
