/* Evan & Aama, Season 19: Shivu's Big Visit, feelings with family and friends.
   Papa, Maa and Shivu fly in from Nepal and stay with Evan's family; one story across 12 episodes.
   Every episode repeats one feelings tool: Aama scans and names the feeling (slide the Feelings Meter),
   Evan notices it in his body, a calm down move (slide the breathing balloon), then Evan picks a kind action. */
(function(){
  const EPISODES = window.EPISODES;
  const { txt, tray, three } = window.S4H;
  const { crew, label, join, leave } = window.SPY;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const tween = (ms, f) => new Promise(r => { const t0 = performance.now(); const s = now => { const k = Math.min(1, (now - t0) / ms); f(k); if(k < 1) requestAnimationFrame(s); else r(); }; requestAnimationFrame(s); });
  const tf = (E, id, t) => { const n = E.node(id); if(n) n.setAttribute('transform', t); };
  const C = '#7048E8';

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
    calm:['😌','calm'], excited:['🤩','excited'], wild:['🌪️','too wild'],
    shy:['🙈','shy'], overwhelmed:['😵‍💫','too much'], bored:['🥱','bored'], impatient:['😩','impatient'], nervous:['😬','nervous'], lonely:['🥺','lonely'] };
  const meterOf = faces => `<g id="meter"><rect x="150" y="232" width="600" height="124" rx="24" fill="#FFFFFF" stroke="${C}" stroke-width="6"/>` +
    txt(450, 262, 'FEELINGS METER', 20, C, 700) +
    faces.map((k, i) => `<text x="${225 + i * 150}" y="314" font-size="42" text-anchor="middle">${F[k][0]}</text>${txt(225 + i * 150, 344, F[k][1], 16, '#24324A', 700)}`).join('') + `</g>`;
  const balloon = `<g id="balloonG"><path d="M586 360 q-6 24 4 48" stroke="#868E96" stroke-width="3" fill="none"/><g id="balloon" transform="translate(586 280) scale(.3)"><ellipse cx="0" cy="0" rx="90" ry="110" fill="#FF6B6B"/><ellipse cx="-30" cy="-40" rx="18" ry="30" fill="#FFFFFF" opacity=".45"/><path d="M-10 108 l10 14 l10 -14z" fill="#E03131"/></g></g>`;
  const card = (n, title) => `<g id="labCard"><rect x="250" y="236" width="400" height="190" rx="22" fill="#FFFFFF" stroke="${C}" stroke-width="6"/>` +
    `<rect x="250" y="236" width="400" height="56" rx="22" fill="${C}"/><rect x="250" y="266" width="400" height="26" fill="${C}"/>` +
    txt(450, 276, '💛 FEELINGS ' + n, 28, '#FFFFFF', 700) + txt(450, 350, title, 30, '#24324A', 700) + txt(450, 395, 'Shivu’s Big Visit', 20, C, 600) + `</g>`;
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

  /* ---------- Season 19 places ---------- */
  function airport(inner){
    return `<rect width="900" height="1000" fill="#EEF2F7"/><rect y="0" width="900" height="90" fill="#DDE4EE"/>` +
      `<rect x="40" y="170" width="820" height="330" rx="10" fill="#BFE6FA"/><path d="M40 420 h820" stroke="#9FC9E3" stroke-width="4"/>` +
      `<g transform="translate(560 300)"><path d="M-120 0 h200 q40 0 40 14 q0 14 -40 14 h-200z" fill="#FFFFFF"/><path d="M-20 4 l-40 -50 h22 l58 50z M-20 24 l-40 46 h22 l58 -46z" fill="#E3E9F2"/><path d="M-120 0 l-20 -34 h18 l30 34z" fill="#2F6FD6"/></g>` +
      `<path d="M40 170 v330 M313 170 v330 M586 170 v330 M860 170 v330" stroke="#FFFFFF" stroke-width="10"/>` +
      `<rect y="700" width="900" height="300" fill="#D7DCE4"/><g stroke="#C3C9D3" stroke-width="2">${Array.from({length:10}, (_, i) => `<path d="M${i * 100} 700 l-60 300"/>`).join('')}</g>` +
      `<g><rect x="330" y="760" width="8" height="90" fill="#868E96"/><rect x="740" y="760" width="8" height="90" fill="#868E96"/><path d="M338 772 q201 40 402 0" stroke="#C92A2A" stroke-width="8" fill="none"/></g>` + (inner || '');
  }
  const board = st => `<g id="arrBoard"><rect x="330" y="520" width="300" height="150" rx="12" fill="#24324A"/>${txt(480, 556, 'ARRIVALS', 24, '#FFD43B', 700)}` +
    `${txt(410, 600, 'KTM', 26, '#FFFFFF', 700)}<text id="flightSt" x="560" y="600" font-size="24" font-weight="700" fill="${st === 'LANDED' ? '#2FBF71' : '#FF8787'}" text-anchor="middle" font-family="Fredoka,sans-serif">${st}</text>${txt(480, 645, 'Papa · Maa · Shivu', 20, '#BFE6FA', 600)}</g>`;
  function home(inner){
    return `<rect width="900" height="1000" fill="#EAF1E4"/><rect y="770" width="900" height="230" fill="#B88A5A"/><path d="M0 770 H900" stroke="#8C6239" stroke-width="6"/>` +
      `<rect x="560" y="190" width="210" height="200" rx="10" fill="#BFE6FA" stroke="#FFFFFF" stroke-width="14"/><path d="M665 190 v200 M560 290 h210" stroke="#FFFFFF" stroke-width="8"/>` +
      `<g><rect x="130" y="240" width="120" height="90" rx="6" fill="#FFE8CC" stroke="#8B5E3C" stroke-width="7"/><circle cx="170" cy="275" r="14" fill="#FFD43B"/><path d="M140 320 l35 -30 l30 22 l40 -28 v36z" fill="#69DB7C"/></g>` +
      `<rect x="320" y="840" width="440" height="110" rx="55" fill="#7048E8" opacity=".25"/>` + (inner || '');
  }
  function dining(inner){
    return home(`<rect x="300" y="640" width="460" height="24" rx="8" fill="#8B5E3C"/><rect x="320" y="664" width="14" height="150" fill="#6B4527"/><rect x="726" y="664" width="14" height="150" fill="#6B4527"/>` +
      `<rect x="300" y="610" width="460" height="34" rx="6" fill="#FFFFFF" opacity=".9"/>` +
      [340, 450, 560, 670].map(x => `<ellipse cx="${x + 30}" cy="616" rx="34" ry="10" fill="#F1F3F5" stroke="#CED4DA" stroke-width="2"/><ellipse cx="${x + 30}" cy="610" rx="18" ry="7" fill="${['#F08C00','#E8590C','#FFD43B','#94D82D'][(x / 110) % 4 | 0]}"/>`).join('') +
      `<rect x="330" y="860" width="160" height="120" rx="20" fill="#A5D8FF" opacity=".7"/>${txt(410, 890, 'quiet corner', 18, '#1C3D5A', 700)}` + (inner || ''));
  }
  function roadStop(inner){
    return sky + `<path d="M0 520 q150 -60 300 -20 t320 -10 t280 10 v80 h-900z" fill="#8CC97A"/><rect y="560" width="900" height="440" fill="#7CC36A"/>` +
      `<rect y="700" width="900" height="300" fill="#5C6670"/><path d="M0 850 H900" stroke="#FFD43B" stroke-width="8" stroke-dasharray="40 30"/>` +
      `<g transform="translate(450 560)"><rect x="0" y="40" width="300" height="110" rx="34" fill="#2F6FD6"/><path d="M40 40 l40 -60 h150 l50 60z" fill="#2F6FD6"/><path d="M60 36 l32 -46 h56 v46z M158 36 v-46 h66 l38 46z" fill="#BFE6FA"/>` +
      `<circle cx="70" cy="150" r="30" fill="#24324A"/><circle cx="70" cy="150" r="12" fill="#ADB5BD"/><circle cx="240" cy="150" r="30" fill="#24324A"/><circle cx="240" cy="150" r="12" fill="#ADB5BD"/></g>` +
      `<g id="spyRed" transform="translate(810 560)"><rect x="-4" y="0" width="8" height="110" fill="#868E96"/><path d="M-30 -30 l21 -21 h18 l21 21 v18 l-21 21 h-18 l-21 -21z" fill="#E03131"/>${txt(0, -14, 'STOP', 14, '#FFFFFF', 700)}</g>` + (inner || '');
  }
  function walk(inner){
    return sky + trees + `<rect y="560" width="900" height="440" fill="#7CC36A"/><path d="M0 880 q450 -70 900 0 v120 h-900z" fill="#E8D5B0"/>` +
      `<ellipse cx="640" cy="690" rx="150" ry="40" fill="#74C0FC"/><g fill="#FFFFFF"><ellipse cx="600" cy="684" rx="14" ry="8"/><circle cx="612" cy="676" r="6"/></g><path d="M615 676 l8 2" stroke="#F08C00" stroke-width="3"/>` +
      `<g fill="#F783AC">${[[230,640],[260,660],[760,650],[790,630],[420,630]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9"/>`).join('')}</g>` + (inner || '');
  }
  function office(inner){
    return home(`<rect x="560" y="560" width="240" height="20" rx="6" fill="#8B5E3C"/><rect x="580" y="580" width="12" height="190" fill="#6B4527"/><rect x="768" y="580" width="12" height="190" fill="#6B4527"/>` +
      `<g><rect x="610" y="470" width="140" height="90" rx="8" fill="#24324A"/><rect x="618" y="478" width="124" height="74" rx="4" fill="#4DABF7"/><circle cx="660" cy="505" r="10" fill="#FFD8A8"/><circle cx="700" cy="505" r="10" fill="#FFD8A8"/><path d="M650 530 h20 M690 530 h20" stroke="#FFFFFF" stroke-width="6"/><rect x="590" y="556" width="180" height="8" rx="3" fill="#ADB5BD"/></g>` +
      `<g id="onAir"><rect x="600" y="430" width="160" height="30" rx="15" fill="#E03131"/>${txt(680, 451, 'ON A CALL', 16, '#FFFFFF', 700)}</g>` + (inner || ''));
  }
  function toyShop(inner){
    const shelf = y => `<rect x="20" y="${y}" width="860" height="14" fill="#8B5E3C"/>`;
    return `<rect width="900" height="1000" fill="#FFF4E6"/><rect y="0" width="900" height="70" fill="#FF922B"/>${txt(450, 48, 'TOY TOWN', 30, '#FFFFFF', 700)}` +
      shelf(320) + shelf(520) +
      `<g>${[[90,'🧸'],[170,'🪀'],[250,'🎈'],[650,'🪁'],[730,'🧩'],[810,'🎲']].map(([x, e]) => `<text x="${x}" y="310" font-size="56" text-anchor="middle">${e}</text>`).join('')}` +
      `${[[90,'🚂'],[170,'🛝'],[250,'🎨'],[650,'⚽'],[730,'🪇'],[810,'📚']].map(([x, e]) => `<text x="${x}" y="510" font-size="56" text-anchor="middle">${e}</text>`).join('')}</g>` +
      `<g id="bigCar"><rect x="360" y="420" width="200" height="100" rx="14" fill="#FFFFFF" stroke="#E03131" stroke-width="5"/><text x="460" y="492" font-size="64" text-anchor="middle">🏎️</text>${txt(460, 410, 'MEGA RACER', 18, '#E03131', 700)}</g>` +
      `<rect y="770" width="900" height="230" fill="#E9DCC6"/><path d="M0 770 H900" stroke="#CBB89A" stroke-width="6"/>` + (inner || '');
  }
  function stage(inner){
    return `<rect width="900" height="1000" fill="#2B2140"/><path d="M0 0 h900 v120 q-450 60 -900 0z" fill="#C92A2A"/>` +
      `<path d="M0 0 h120 q-20 400 30 800 h-150z M900 0 h-120 q20 400 -30 800 h150z" fill="#A61E4D"/>` +
      `<ellipse cx="450" cy="900" rx="430" ry="70" fill="#FFF3BF" opacity=".25"/><rect y="800" width="900" height="200" fill="#8B5E3C"/><path d="M0 800 H900" stroke="#6B4527" stroke-width="8"/>` +
      `<g fill="#FFD43B">${[200, 330, 460, 590, 720].map(x => `<circle cx="${x}" cy="150" r="10"/>`).join('')}</g>` +
      `<rect x="330" y="300" width="240" height="60" rx="14" fill="#7048E8"/>${txt(450, 340, 'SCHOOL SHOW', 26, '#FFFFFF', 700)}` + (inner || '');
  }
  function bedroom(inner){
    return `<rect width="900" height="1000" fill="#E7F5FF"/><rect y="770" width="900" height="230" fill="#C9A27A"/><path d="M0 770 H900" stroke="#A9835C" stroke-width="6"/>` +
      `<rect x="560" y="190" width="200" height="190" rx="10" fill="#FFE8CC" stroke="#FFFFFF" stroke-width="14"/><circle cx="700" cy="250" r="26" fill="#FFD43B"/>` +
      `<g><rect x="380" y="640" width="200" height="110" rx="10" fill="#B08D57"/><rect x="370" y="620" width="220" height="30" rx="8" fill="#8B5E3C"/>${txt(480, 712, 'MEMORY BOX', 18, '#FFFFFF', 700)}</g>` + (inner || '');
  }
  const blocks = (pre, pos) => pos.map(([x, y, c], i) => `<g id="${pre}${i}" transform="translate(${x} ${y})"><rect x="-30" y="-30" width="60" height="60" rx="8" fill="${c}" stroke="#FFFFFF" stroke-width="4"/></g>`).join('');
  const tablet = (who) => `<g id="tab" data-ok="1"><rect x="560" y="420" width="250" height="180" rx="18" fill="#24324A"/><rect x="574" y="434" width="222" height="152" rx="8" fill="#BFE6FA"/>` +
    (who ? `<image href="cast/${who}.webp" x="640" y="440" width="90" height="146" preserveAspectRatio="xMidYMin slice"/>${txt(685, 580, 'Shivu, Nepal', 14, '#24324A', 700)}` : txt(685, 518, 'tap to call', 18, '#24324A', 700)) + `</g>`;

  /* ================= 217 Waiting at Arrivals ================= */
  EPISODES.push({ n:217, season:19, title:'Waiting at Arrivals', icon:'🛬', setting:'The airport',
    tip:'At the airport, hold a grown-up’s hand and stay behind the rope.',
    grown:'Waiting is hard for young children because time feels endless. When plans change (a late flight), worry and impatience mix. Name the feeling, explain what is really happening (planes wait safely), and give the waiting a job: a game, a sign to hold, a song.',
    scene: () => airport(board('DELAYED') + `<g id="sign" transform="translate(720 600)"><rect x="-80" y="-40" width="160" height="80" rx="10" fill="#FFFFFF" stroke="${C}" stroke-width="5"/>${txt(0, -8, 'WELCOME', 20, C, 700)}${txt(0, 20, 'SHIVU!', 22, '#24324A', 700)}</g>`),
    async run(E){
      crew(E, 'dallu');
      await opener(E, 217, 'Waiting at Arrivals');
      await E.drag([{ id:'sign', to:{ x:470, y:715 } }], 'mo_sign');
      E.sfx.click();
      await E.say('e_where');
      E.scan('arrBoard'); await sleep(600); E.scanOff();
      await E.say('a_delay');
      await E.say('e_worry');
      await feel(E, ['happy', 'okay', 'worried', 'impatient'], 2);
      await E.say('mo_safe');
      await kindPick(E, [['🎵', 'sing a waiting song'], ['🦶', 'stomp and whine'], ['🏃', 'duck under the rope']], 0, 'a_which');
      await E.say('e_good');
      E.node('flightSt').textContent = 'LANDED'; E.node('flightSt').setAttribute('fill', '#2FBF71'); E.sfx.bell();
      await E.say('a_landed');
      join(E, 'shivu', 560);
      await E.say('s_hi');
      await E.say('e_yay');
      await leave(E, 'shivu');
      await tip(E);
      await finish(E, 'Good Waiter');
    }
  });

  /* ================= 218 Shy Hello ================= */
  EPISODES.push({ n:218, season:19, title:'Shy Hello', icon:'🙏', setting:'Evan’s front room',
    tip:'Grown-ups ask before a hug. You can wave, say namaste or give a high five instead.',
    grown:'Many children turn shy with relatives they have not seen for a while, even ones they love. Shyness is not rudeness. Let the child warm up, offer a choice of greeting (a wave, namaste, a high five), and praise the brave moment when it comes.',
    scene: () => home(''),
    async run(E){
      crew(E, 'maa');
      await opener(E, 218, 'Shy Hello');
      join(E, 'papa', 520);
      await E.say('p_hi');
      await E.evanTo(690, 955, 900, true);
      await E.say('e_hide');
      await leave(E, 'papa');
      await E.evanTo(275, 955, 900, true);
      await feel(E, ['happy', 'okay', 'shy', 'scared'], 2);
      await E.say('a_warm');
      await kindPick(E, [['🙈', 'keep hiding'], ['🙏', 'say namaste'], ['🏃', 'run to my room']], 1, 'a_which');
      await E.say('e_good');
      await E.say('m_namaste');
      E.$('front').innerHTML = `<g id="mala" data-ok="1" transform="translate(520 700)"><circle r="46" fill="none" stroke="#F59F00" stroke-width="16" stroke-dasharray="10 6"/><circle r="46" fill="none" stroke="#E8590C" stroke-width="6" stroke-dasharray="4 12"/></g>`;
      await E.drag([{ id:'mala', to:{ x:95, y:620 } }], 'm_flowers');
      E.sfx.cheer();
      await E.say('m_thanks');
      E.$('front').innerHTML = '';
      await tip(E);
      await finish(E, 'Brave Hello');
    }
  });

  /* ================= 219 Mine! ================= */
  const robotToy = (id, x, y) => `<g id="${id}" transform="translate(${x} ${y})"><rect x="-34" y="-30" width="68" height="56" rx="12" fill="#ADB5BD" stroke="#495057" stroke-width="4"/><circle cx="-12" cy="-6" r="7" fill="#4DABF7"/><circle cx="12" cy="-6" r="7" fill="#4DABF7"/><rect x="-14" y="10" width="28" height="6" rx="3" fill="#495057"/><path d="M0 -30 v-16" stroke="#495057" stroke-width="4"/><circle cx="0" cy="-48" r="6" fill="#E03131"/><rect x="-26" y="26" width="52" height="24" rx="6" fill="#868E96"/></g>`;
  EPISODES.push({ n:219, season:19, title:'Mine!', icon:'🤖', setting:'The playroom',
    tip:'Toys with small batteries stay with grown-ups for battery changes.',
    grown:'Sharing a brand new toy is hard, and "mine" often hides a worry: will it break, will I get it back? Name that worry, then make sharing safe with turns and a timer. The child keeps control and still gets to be generous.',
    scene: () => home(`<g id="timer" transform="translate(470 500)"><rect x="-60" y="-24" width="120" height="48" rx="24" fill="#FFFFFF" stroke="${C}" stroke-width="5"/><text id="timerT" x="0" y="11" font-size="28" font-weight="700" text-anchor="middle" fill="#24324A" font-family="Fredoka,sans-serif">⏳ 5</text></g>`),
    async run(E){
      crew(E, 'shivu');
      show(E, 'timer', false);
      await opener(E, 219, 'Mine!');
      E.$('front').innerHTML = robotToy('toy', 500, 760).replace('<g ', '<g data-ok="1" ');
      await E.say('s_ask');
      E.sfx.whoosh(); tf(E, 'toy', 'translate(360 800)');
      await E.say('e_mine');
      await E.say('s_sad');
      const toyHtml = E.$('front').innerHTML;
      await feel(E, ['happy', 'okay', 'worried', 'mad'], 2);
      await E.say('a_turns');
      await kindPick(E, [['🙅', 'hide the toy'], ['✊', 'hold on tight'], ['⏳', 'take turns']], 2, 'a_which');
      await E.say('e_good');
      E.$('front').innerHTML = toyHtml;
      await E.drag([{ id:'toy', to:{ x:185, y:800 } }], 'a_give');
      show(E, 'timer', true);
      for(let n = 4; n >= 0; n--){ await sleep(500); E.node('timerT').textContent = '⏳ ' + n; E.sfx.click(); }
      await E.say('s_back');
      E.$('front').innerHTML = '';
      await E.say('e_fun');
      await tip(E);
      await finish(E, 'Turn Taker');
    }
  });

  /* ================= 220 Broken Rocket ================= */
  EPISODES.push({ n:220, season:19, title:'Broken Rocket', icon:'🚀', setting:'The playroom',
    tip:'Build block towers away from doorways, so nobody trips on them.',
    grown:'Accidents still hurt feelings. A real apology has three parts: say what happened, say sorry, offer to help fix it. Forgiving is a choice the hurt child gets to make, and rebuilding together turns the moment into teamwork.',
    scene: () => home(blocks('b', [[560, 660, '#E03131'], [640, 660, '#2F6FD6'], [720, 660, '#FFD43B']]) + `<g id="nose" transform="translate(800 660)"><path d="M-30 20 l30 -60 l30 60z" fill="#7048E8" stroke="#FFFFFF" stroke-width="4"/></g>`),
    async run(E){
      crew(E, 'shivu');
      await opener(E, 220, 'Broken Rocket');
      await E.drag([{ id:'b0', to:{ x:450, y:860 } }, { id:'b1', to:{ x:450, y:800 } }, { id:'b2', to:{ x:450, y:740 } }, { id:'nose', to:{ x:450, y:690 } }], 'e_build');
      E.sfx.cheer();
      await E.say('e_tall');
      await E.personTo('shivu', 300, 945, 700);
      E.sfx.wrong();
      ['b0','b1','b2','nose'].forEach((id, i) => { const n = E.node(id); if(!n) return; n.dataset.t = n.getAttribute('transform'); n.setAttribute('transform', n.dataset.t + ` translate(${[90, 150, 210, 40][i]} ${[0, 60, 120, 170][i]}) rotate(${[40, -70, 90, 120][i]})`); });
      await E.say('s_oops');
      await E.say('e_hurt');
      await E.personTo('shivu', 95, 945, 600);
      await feel(E, ['happy', 'okay', 'sad', 'mad'], 2);
      await E.say('s_sorry');
      await kindPick(E, [['💥', 'knock his stuff'], ['🤝', 'I forgive you'], ['🚪', 'never play again']], 1, 'a_which');
      await E.say('e_good');
      ['b0','b1','b2','nose'].forEach(id => { const n = E.node(id); if(n && n.dataset.t) n.setAttribute('transform', n.dataset.t); });
      E.sfx.cheer();
      await E.say('s_better');
      await tip(E);
      await finish(E, 'Big Forgiver');
    }
  });

  /* ================= 221 The Big Family Dinner ================= */
  const chatter = `<g data-ok="1" id="chat" pointer-events="none">${[[330, 460, 'bla bla'], [520, 420, 'ha ha!'], [700, 470, 'more rice?'], [430, 540, 'and then...'], [620, 560, 'Evan!']].map(([x, y, t]) =>
    `<g transform="translate(${x} ${y})"><rect x="-70" y="-24" width="140" height="44" rx="20" fill="#FFFFFF" stroke="#ADB5BD" stroke-width="3"/>${txt(0, 6, t, 18, '#495057', 700)}</g>`).join('')}</g>`;
  EPISODES.push({ n:221, season:19, title:'The Big Family Dinner', icon:'🍛', setting:'The dining room',
    tip:'Hot dishes stay in the middle of the table. Let a grown-up serve them.',
    grown:'Big gatherings can flood a young child: noise, many faces, many questions. "Too much" is a real feeling. Teach them to ask for a short break in a quiet corner, then come back. It is self care, not bad manners.',
    scene: () => dining(`<g id="pillow" transform="translate(590 900)"><rect x="-44" y="-26" width="88" height="52" rx="18" fill="#B197FC" stroke="#FFFFFF" stroke-width="4"/></g>`),
    async run(E){
      crew(E, 'maa');
      await opener(E, 221, 'The Big Family Dinner');
      await E.say('m_dinner');
      E.$('front').innerHTML = chatter; E.sfx.boop();
      await E.say('e_loud');
      E.$('front').innerHTML = '';
      await feel(E, ['happy', 'okay', 'overwhelmed', 'mad'], 2);
      await kindPick(E, [['🙉', 'scream loud'], ['🙋', 'ask for a break'], ['🫣', 'hide under table']], 1, 'a_which');
      await E.say('e_good');
      await E.say('m_corner');
      await E.drag([{ id:'pillow', to:{ x:410, y:940 } }], 'm_pillow');
      await E.evanTo(410, 965, 700, true);
      await E.say('e_better');
      await E.say('m_back');
      await E.evanTo(275, 955, 700, true);
      await tip(E);
      await finish(E, 'Quiet Corner');
    }
  });

  /* ================= 222 Long Car Ride ================= */
  EPISODES.push({ n:222, season:19, title:'Long Car Ride', icon:'🚗', setting:'A rest stop on the highway',
    tip:'Ride in your car seat with the straps snug, every trip, even short ones.',
    grown:'Boredom on long drives turns into crankiness fast. Naming "bored" helps, and so do simple car games that need no screen: I spy, counting colors, spotting animals. They turn waiting into play and keep everyone calmer.',
    scene: () => roadStop(''),
    async run(E){
      crew(E, 'papa');
      await opener(E, 222, 'Long Car Ride');
      await E.say('p_stop');
      await E.say('e_bored');
      await feel(E, ['happy', 'okay', 'bored', 'mad'], 2);
      await kindPick(E, [['🦶', 'kick the seat'], ['😫', 'whine all the way'], ['👀', 'play I spy']], 2, 'a_which');
      await E.say('e_good');
      await E.tap('spyRed', 'p_spy');
      E.sfx.cheer();
      await E.say('e_stop');
      await E.say('p_more');
      await tip(E);
      await finish(E, 'Road Trip Star');
    }
  });

  /* ================= 223 Habba's Slow Walk ================= */
  EPISODES.push({ n:223, season:19, title:'Habba’s Slow Walk', icon:'🚶', setting:'The park path',
    tip:'Walk on the path, not the road, and stop at every corner with your grown-up.',
    grown:'Young children move fast; grandparents often move slowly. Impatience is natural, but walking at someone else\'s pace is a lovely way to show respect. Point out what slowing down lets you notice: ducks, flowers, stories.',
    scene: () => walk(''),
    async run(E){
      crew(E, 'habba');
      await opener(E, 223, 'Habba’s Slow Walk');
      await E.say('h_walk');
      await E.evanTo(640, 955, 900, true);
      await E.say('e_fast');
      await E.evanTo(275, 955, 900, true);
      await feel(E, ['happy', 'okay', 'impatient', 'mad'], 2);
      await E.say('a_pace');
      await kindPick(E, [['🤝', 'walk with Habba'], ['🏃', 'run far ahead'], ['🙄', 'complain loudly']], 0, 'a_which');
      await E.say('e_good');
      await E.slider({ x:486, y:420, w:200, min:0, max:100, value:0, goal:[90, 100], color:C, left:'start', right:'pond', showGoal:false,
        onChange: v => { E.evanSet(275 + v * 1.6, 955); E.personTo('habba', 95 + v * 1.6, 945, 0); } }, 'a_slide');
      E.sfx.cheer();
      await E.say('h_duck');
      await E.say('e_duck');
      await Promise.all([E.evanTo(275, 955, 900, true), E.personTo('habba', 95, 945, 900)]);
      await tip(E);
      await finish(E, 'Patient Walker');
    }
  });

  /* ================= 224 Maa's Big Work Call ================= */
  EPISODES.push({ n:224, season:19, title:'Maa’s Big Work Call', icon:'💻', setting:'The guest room',
    tip:'Laptop cords stay tucked away so nobody trips over them.',
    grown:'Grown-ups\' work can make children feel left out. Explain how long it will take and give them a quiet job. When the call ends, give them your full attention; that promise kept is what makes waiting possible next time.',
    scene: () => office(blocks('pz', [[420, 700, '#69DB7C'], [500, 720, '#4DABF7']]).replace(/rx="8"/g, 'rx="16"') + `<g transform="translate(450 880)"><rect x="-90" y="-50" width="180" height="100" rx="10" fill="#FFFFFF" stroke="#ADB5BD" stroke-width="4" stroke-dasharray="10 6"/>${txt(0, 6, 'puzzle', 18, '#868E96', 700)}</g>`),
    async run(E){
      crew(E, 'maa');
      await opener(E, 224, 'Maa’s Big Work Call');
      await E.say('m_call');
      await E.say('e_show');
      await E.say('m_wait');
      await feel(E, ['happy', 'okay', 'leftout', 'mad'], 2);
      await kindPick(E, [['📢', 'shout for Maa'], ['🧩', 'play quietly'], ['💻', 'push the laptop']], 1, 'a_which');
      await E.say('e_good');
      await E.drag([{ id:'pz0', to:{ x:420, y:880 } }, { id:'pz1', to:{ x:480, y:880 } }], 'a_puzzle');
      show(E, 'onAir', false); E.sfx.bell();
      await E.say('m_done');
      await E.say('e_hug');
      await tip(E);
      await finish(E, 'Quiet Helper');
    }
  });

  /* ================= 225 I Want That Toy ================= */
  EPISODES.push({ n:225, season:19, title:'I Want That Toy', icon:'🏎️', setting:'The toy store',
    tip:'In a store, stay where your grown-up can see you, and hold the cart.',
    grown:'Hearing "no" to something you really want is a big moment for a five year old. Name the feeling, let it be real, and offer a plan that is not a yes: a wish list, a birthday, saving up. Holding the line kindly teaches that wanting is fine and waiting is possible.',
    scene: () => toyShop(`<g id="wish" transform="translate(470 880)"><rect x="-90" y="-60" width="180" height="120" rx="12" fill="#FFFFFF" stroke="${C}" stroke-width="5"/>${txt(0, -26, 'MY WISH LIST', 18, C, 700)}</g><g id="pic" transform="translate(460 640)"><rect x="-40" y="-30" width="80" height="60" rx="8" fill="#FFF5F5" stroke="#E03131" stroke-width="3"/><text x="0" y="16" font-size="38" text-anchor="middle">🏎️</text></g>`),
    async run(E){
      crew(E, 'papa');
      await opener(E, 225, 'I Want That Toy');
      await E.say('e_want');
      await E.say('p_no');
      await E.say('e_but');
      await feel(E, ['happy', 'okay', 'disappointed', 'mad'], 2);
      await kindPick(E, [['😭', 'cry on the floor'], ['🛒', 'sneak it in'], ['📝', 'add to wish list']], 2, 'a_which');
      await E.say('e_good');
      await E.drag([{ id:'pic', to:{ x:470, y:900 } }], 'p_wish');
      E.sfx.cheer();
      await E.say('p_proud');
      await tip(E);
      await finish(E, 'Wish Lister');
    }
  });

  /* ================= 226 Evan's School Show ================= */
  EPISODES.push({ n:226, season:19, title:'Evan’s School Show', icon:'🎤', setting:'The school stage',
    tip:'On a stage, watch for the edge and walk, never run.',
    grown:'Stage fright is the body getting ready: fast heart, wobbly legs. Children can learn to find a familiar face, take one slow breath and start small. Being brave means doing it while nervous, and family cheering makes it easier.',
    scene: () => stage(`<g id="mic" transform="translate(700 700)"><rect x="-6" y="0" width="12" height="90" fill="#495057"/><rect x="-14" y="-40" width="28" height="46" rx="14" fill="#868E96"/></g><g id="notes"><text x="560" y="560" font-size="44" opacity="0">🎵</text></g>`),
    async run(E){
      crew(E, 'shivu');
      await opener(E, 226, 'Evan’s School Show');
      await E.say('s_cheer');
      await E.drag([{ id:'mic', to:{ x:380, y:720 } }], 'a_mic');
      await E.say('e_nervous');
      await feel(E, ['happy', 'okay', 'nervous', 'scared'], 2);
      await kindPick(E, [['🏃', 'run off stage'], ['👀', 'find family, sing'], ['🥶', 'freeze and cry']], 1, 'a_which');
      await E.say('e_good');
      await E.taps('evan', 3, 'a_sing', async () => { E.sfx.bell(); const t = E.node('notes'); if(t) t.innerHTML = `<text x="${400 + Math.random() * 200}" y="${480 + Math.random() * 80}" font-size="48">🎵</text>`; await sleep(300); });
      E.sfx.cheer();
      await E.say('s_wow');
      await E.say('e_did');
      await tip(E);
      await finish(E, 'Brave Singer');
    }
  });

  /* ================= 227 Shivu's Turn to Choose ================= */
  EPISODES.push({ n:227, season:19, title:'Shivu’s Turn to Choose', icon:'🏏', setting:'The backyard',
    tip:'Play cricket with a soft ball, and stand back when someone is batting.',
    grown:'Two children who want different games is a daily problem worth practising. Words beat winning: say what you want, listen to what they want, then find a fair way (take turns choosing, flip a coin, play both). The skill is the solving, not the game.',
    scene: () => yard(`<g id="coin" transform="translate(450 560)"><circle r="40" fill="#FFD43B" stroke="#B8860B" stroke-width="6"/><text id="coinT" y="12" font-size="34" text-anchor="middle">⭐</text></g>` +
      `<g id="stumps" transform="translate(700 820)"><rect x="-26" y="-80" width="8" height="80" fill="#F1E3C6" stroke="#8B5E3C" stroke-width="2"/><rect x="-4" y="-80" width="8" height="80" fill="#F1E3C6" stroke="#8B5E3C" stroke-width="2"/><rect x="18" y="-80" width="8" height="80" fill="#F1E3C6" stroke="#8B5E3C" stroke-width="2"/></g>`),
    async run(E){
      crew(E, 'shivu');
      await opener(E, 227, 'Shivu’s Turn to Choose');
      await E.say('e_tag');
      await E.say('s_cricket');
      await E.say('e_frus');
      await feel(E, ['happy', 'okay', 'frustrated', 'mad'], 2);
      await kindPick(E, [['📢', 'yell my way!'], ['🔁', 'take turns choosing'], ['🚶', 'quit and walk off']], 1, 'a_which');
      await E.say('e_good');
      await E.tap('coin', 's_flip');
      E.sfx.whoosh(); await tween(700, k => tf(E, 'coin', `translate(450 ${560 - 120 * 4 * k * (1 - k)}) scale(${Math.cos(k * 18)} 1)`)); tf(E, 'coin', 'translate(450 560)'); E.node('coinT').textContent = '🏏';
      await E.say('s_first');
      await E.drag([{ id:'stumps', to:{ x:500, y:880 } }], 'e_stumps');
      E.sfx.cheer();
      await E.say('s_next');
      await tip(E);
      await finish(E, 'Fair Chooser');
    }
  });

  /* ================= 228 Missing Shivu ================= */
  const mem = (id, x, y, e) => `<g id="${id}" transform="translate(${x} ${y})"><circle r="38" fill="#FFFFFF" stroke="${C}" stroke-width="4"/><text y="14" font-size="40" text-anchor="middle">${e}</text></g>`;
  EPISODES.push({ n:228, season:19, title:'Missing Shivu', icon:'💌', setting:'Evan’s bedroom',
    tip:'Video calls happen with a grown-up close by, and only with people you know.',
    grown:'After a visit ends, children can feel a real ache: missing someone. Keeping memories (a box of small things, photos) and planning the next call helps them hold on to the connection. Sadness at goodbye shows how much the visit mattered.',
    scene: () => bedroom(mem('m0', 620, 470, '📷') + mem('m1', 720, 470, '🏏') + mem('m2', 820, 470, '🌼')),
    async run(E){
      crew(E, 'dallu');
      await opener(E, 228, 'Missing Shivu');
      await E.say('e_miss');
      await feel(E, ['happy', 'okay', 'sad', 'lonely'], 2);
      await E.say('mo_box');
      await E.drag([{ id:'m0', to:{ x:430, y:690 } }, { id:'m1', to:{ x:480, y:690 } }, { id:'m2', to:{ x:530, y:690 } }], 'mo_drag');
      await kindPick(E, [['📞', 'call Shivu'], ['😞', 'stay sad alone'], ['🧸', 'throw my toys']], 0, 'a_which');
      await E.say('e_good');
      E.$('front').innerHTML = tablet('');
      await E.tap('tab', 'mo_tap');
      E.$('front').innerHTML = tablet('shivu'); E.sfx.bell();
      await E.say('s_call');
      await E.say('e_call');
      E.$('front').innerHTML = '';
      await E.say('a_season');
      await tip(E);
      await finish(E, 'Family Heart');
    }
  });
})();
