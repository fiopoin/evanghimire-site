/* Evan & Aama, Season 20: Time Fixers, Oil Through Time.
   Aama's time dial takes Evan, Shivu, Papa and Baba (all in oilfield safety gear) to the great moments in oil and gas history. */
(function(){
  const EPISODES = window.EPISODES;
  const { txt, tray, three } = window.S4H;
  const { crew, label, join, leave } = window.SPY;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const tween = (ms, f) => new Promise(r => { const t0 = performance.now(); const s = now => { const k = Math.min(1, (now - t0) / ms); f(k); if(k < 1) requestAnimationFrame(s); else r(); }; requestAnimationFrame(s); });
  const tf = (E, id, t) => { const n = E.node(id); if(n) n.setAttribute('transform', t); };
  const C = '#C2410C';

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
    txt(450, 276, '⏳ TIME FIXERS ' + n, 28, '#FFFFFF', 700) + txt(450, 350, title, 30, '#24324A', 700) + txt(450, 395, 'Oil Through Time', 20, C, 600) + `</g>`;
  const tipCard = `<g id="tipCard"><circle cx="540" cy="330" r="86" fill="#FFF0E6" stroke="${C}" stroke-width="8"/><text x="540" y="360" font-size="80" text-anchor="middle">🛢️</text>` +
    `<rect x="430" y="428" width="220" height="44" rx="22" fill="${C}"/>${txt(540, 459, 'Innovation', 22, '#FFFFFF', 700)}</g>`;
  const badge = (lbl) => `<g id="labBadge"><circle cx="520" cy="330" r="118" fill="${C}" opacity=".16"/>` +
    `<circle cx="520" cy="330" r="86" fill="#FFD43B" stroke="#B8860B" stroke-width="8"/><circle cx="520" cy="330" r="62" fill="#FFF3B0"/><text x="520" y="356" font-size="64" text-anchor="middle">🛢️</text>` +
    `<rect x="390" y="462" width="300" height="78" rx="22" fill="#24324A"/>${txt(540, 494, 'TIME FIXERS BADGE', 20, '#FFD43B', 700)}${txt(540, 524, lbl, 22, '#FFFFFF', 700)}</g>`;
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

  /* ---------- Time Fixers crew: everyone in oilfield gear except Aama ---------- */
  const gear = (E, helper) => {
    E.evanPPE(true); E.evanSet(280, 955); E.aamaHide(false); E.aamaSet(800, 945);
    if(helper) E.person(helper, 95, 945, { img: helper + 'ppe' });
  };
  const guest = (E, k, x) => E.person(k, x || 560, 945, { img: k + 'ppe', fade: true });
  /* the time jump: a swirl, the year dial, then the new place */
  async function travel(E, year, place, sceneHtml){
    E.$('front').innerHTML = `<g data-ok="1" id="warp"><rect width="900" height="1000" fill="#1B1B3A" opacity=".0" id="warpBg"/>` +
      `<g transform="translate(450 420)"><g id="swirl">${[0,1,2,3,4,5].map(i => `<path d="M0 0 q${60 + i * 30} -${40 + i * 25} ${130 + i * 40} 0" stroke="${['#FFD43B','#FF922B','#E8590C','#74C0FC','#B197FC','#FFFFFF'][i]}" stroke-width="10" fill="none" stroke-linecap="round" transform="rotate(${i * 60})"/>`).join('')}</g>` +
      `<circle r="86" fill="#24324A" stroke="#FFD43B" stroke-width="8"/>${txt(0, -18, 'YEAR', 20, '#FFD43B', 700)}<text id="yr" y="30" font-size="44" font-weight="700" fill="#FFFFFF" text-anchor="middle" font-family="Fredoka,sans-serif">${year}</text></g>` +
      `${txt(450, 560, place, 30, '#FFFFFF', 700)}</g>`;
    E.sfx.whoosh();
    await tween(900, k => { const b = E.node('warpBg'); if(b) b.setAttribute('opacity', (k * .92).toFixed(2)); tf(E, 'swirl', `rotate(${k * 540})`); });
    if(sceneHtml) E.$('scene').innerHTML = sceneHtml;
    await tween(700, k => tf(E, 'swirl', `rotate(${540 + k * 360})`));
    await tween(500, k => { const b = E.node('warpBg'); if(b) b.setAttribute('opacity', (.92 * (1 - k)).toFixed(2)); });
    E.$('front').innerHTML = '';
  }
  const quiz = async (E, opts, good, key) => {
    const ids = ['k1', 'k2', 'k3'];
    E.$('front').innerHTML = tray('quiz', 380, 800, 300, 160, three(ids, opts.map(([e, l]) => opt(e, l))));
    await E.choice(ids, ids[good], key); E.$('front').innerHTML = ''; E.sfx.cheer();
  };
  const ground = (top, bot) => `<rect y="560" width="900" height="440" fill="${bot || '#C9A66B'}"/><path d="M0 560 H900" stroke="${top || '#A9844F'}" stroke-width="6"/>`;
  const derrick = (x, y, h, c) => `<g transform="translate(${x} ${y})"><path d="M-40 0 L-8 -${h} L8 -${h} L40 0" stroke="${c || '#8B5E3C'}" stroke-width="8" fill="none"/>${[1,2,3,4].map(i => `<path d="M${-40 + i * 6} -${i * h / 5} H${40 - i * 6}" stroke="${c || '#8B5E3C'}" stroke-width="5"/>`).join('')}<path d="M-34 -${h / 5} L28 -${2 * h / 5} M34 -${h / 5} L-28 -${2 * h / 5}" stroke="${c || '#8B5E3C'}" stroke-width="3"/></g>`;

  /* ---------- places ---------- */
  const today = () => sky + `<rect y="560" width="900" height="440" fill="#D9C7A3"/><path d="M0 560 H900" stroke="#B89C6B" stroke-width="6"/>` +
    derrick(640, 640, 340, '#9AA5B4') + `<rect x="560" y="640" width="160" height="40" fill="#495057"/>` +
    `<g transform="translate(160 560)"><rect x="0" y="0" width="12" height="80" fill="#495057"/><path d="M-60 0 L90 -40" stroke="#212529" stroke-width="16" stroke-linecap="round"/><circle cx="6" cy="-14" r="14" fill="#E03131"/></g>` +
    `<rect x="300" y="610" width="260" height="70" rx="10" fill="#FFFFFF" stroke="${C}" stroke-width="5"/>${txt(430, 642, 'SAFETY FIRST', 22, C, 700)}${txt(430, 668, 'Hard hat · Glasses · Boots · FR gear', 15, '#24324A', 600)}`;
  const iraq = () => `<rect width="900" height="1000" fill="#FFE8B6"/><circle cx="720" cy="230" r="60" fill="#FFD43B"/>` +
    `<rect y="560" width="900" height="440" fill="#E8C98E"/><path d="M0 700 q450 -40 900 0 v120 q-450 40 -900 0z" fill="#4DABF7"/>` +
    `<g fill="#5C940D">${[60, 120, 760, 820, 870].map(x => `<path d="M${x} 600 l8 -70 l8 70z"/>`).join('')}</g>` +
    `<g transform="translate(470 600)"><ellipse rx="80" ry="22" fill="#212529"/><ellipse rx="50" ry="12" fill="#343A40"/><circle cx="-20" cy="-10" r="6" fill="#495057"/>${txt(0, -36, 'tar spring', 18, '#5C3D24', 700)}</g>`;
  const reedBoat = `<g id="boat" transform="translate(430 760)"><path d="M-130 0 q130 70 260 0 l-20 -26 q-110 40 -220 0z" fill="#C9A227" stroke="#8B6914" stroke-width="4"/><path d="M-110 -10 q110 40 220 0" stroke="#8B6914" stroke-width="3" fill="none"/>` +
    `<g id="seams">${[-80, -30, 20, 70].map(x => `<rect x="${x}" y="0" width="22" height="18" rx="4" fill="#E9D8A6" stroke="#8B6914" stroke-width="2"/>`).join('')}</g></g>`;
  const zigong = () => `<rect width="900" height="1000" fill="#DDEEDB"/><path d="M0 420 q200 -120 400 -30 t500 -40 v200 h-900z" fill="#94B49F"/>` + ground('#7A6A4F', '#B5A27E') +
    `<g stroke="#A68A3E" stroke-width="10" fill="none"><path d="M560 640 L620 300 L680 640"/><path d="M585 500 H655 M600 420 H640"/></g><path d="M620 300 v340" stroke="#6B5B2E" stroke-width="4"/>` +
    `<g transform="translate(300 640)"><rect x="-70" y="-30" width="140" height="40" rx="8" fill="#6B4527"/>${[-40, 0, 40].map(x => `<ellipse cx="${x}" cy="-32" rx="18" ry="8" fill="#ADB5BD"/>`).join('')}<path d="M-40 -46 q6 -20 0 -40 M0 -46 q6 -20 0 -40 M40 -46 q6 -20 0 -40" stroke="#FFFFFF" stroke-width="4" fill="none" opacity=".8"/></g>` +
    `<path d="M370 620 H520" stroke="#C9A227" stroke-width="12" stroke-linecap="round"/>${txt(445, 600, 'bamboo pipe', 16, '#5C3D24', 700)}`;
  const lviv = () => `<rect width="900" height="1000" fill="#2B2440"/><rect y="760" width="900" height="240" fill="#6B4527"/>` +
    `${[0, 1, 2].map(r => `<rect x="40" y="${220 + r * 120}" width="820" height="12" fill="#8B5E3C"/>` + [0,1,2,3,4,5,6,7,8,9].map(i => `<rect x="${70 + i * 80}" y="${160 + r * 120}" width="36" height="60" rx="6" fill="${['#74C0FC','#B2F2BB','#FFE066','#FFA8A8'][(i + r) % 4]}" opacity=".85"/>`).join('')).join('')}` +
    `<rect x="300" y="640" width="300" height="30" fill="#8B5E3C"/>${txt(450, 140, 'PHARMACY, LVIV', 28, '#FFE8B6', 700)}`;
  const lamp = (lit) => `<g id="lamp" transform="translate(450 600)"><ellipse cx="0" cy="30" rx="40" ry="14" fill="#B08D57"/><path d="M-30 30 q-10 -40 30 -50 q40 10 30 50z" fill="#D4A373"/>` +
    `<path d="M-18 -20 q-12 -60 18 -90 q30 30 18 90z" fill="#E9F5FF" opacity=".6" stroke="#ADB5BD" stroke-width="3"/>${lit ? `<ellipse cx="0" cy="-50" rx="12" ry="22" fill="#FFD43B"/><circle cx="0" cy="-50" r="80" fill="#FFD43B" opacity=".18"/>` : ''}</g>`;
  const baku = () => `<rect width="900" height="1000" fill="#F8E7C9"/><rect y="520" width="900" height="120" fill="#4DABF7"/>` + `<rect y="620" width="900" height="380" fill="#D2B48C"/>` +
    derrick(130, 640, 260) + derrick(700, 640, 280) + derrick(800, 620, 220) +
    `${txt(450, 140, 'BIBI-HEYBAT, BAKU', 28, '#7A4E1D', 700)}`;
  const titusville = () => sky + `<path d="M0 520 q200 -80 450 -20 t450 -10 v60 h-900z" fill="#69A35A"/>` + `<rect y="560" width="900" height="440" fill="#7CB867"/><path d="M0 900 q450 -60 900 0 v100 h-900z" fill="#4DABF7"/>` +
    `<g transform="translate(600 640)">${derrick(0, 0, 330)}<rect x="60" y="-110" width="150" height="110" fill="#A0522D"/><path d="M50 -110 l85 -50 l85 50z" fill="#7A3E1D"/></g>` + `${txt(450, 140, 'OIL CREEK, PENNSYLVANIA', 26, '#2B5329', 700)}`;
  const pipeStack = `<g>${[0, 1, 2].map(i => `<g id="pp${i}" transform="translate(${120 + i * 60} 300)"><rect x="-16" y="-50" width="32" height="100" rx="6" fill="#495057" stroke="#212529" stroke-width="3"/></g>`).join('')}</g>` +
    `<g data-ok="1"><rect x="584" y="500" width="32" height="140" fill="none" stroke="#FFD43B" stroke-width="4" stroke-dasharray="10 6"/></g>`;
  const caspian = () => `<rect width="900" height="1000" fill="#D0EBFF"/><circle cx="160" cy="220" r="50" fill="#FFD43B"/><rect y="560" width="900" height="440" fill="#1C7ED6"/>` +
    `<path d="M0 600 q60 -20 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0" stroke="#FFFFFF" stroke-width="4" fill="none" opacity=".6"/>` +
    `<rect x="0" y="560" width="300" height="440" fill="#D2B48C"/>${txt(450, 140, 'THE CASPIAN SEA', 28, '#1C3D5A', 700)}`;
  const tanker = `<g id="ship" transform="translate(620 640)"><path d="M-170 0 h340 l-40 60 h-260z" fill="#495057"/><rect x="-150" y="-30" width="300" height="30" fill="#868E96"/><rect x="60" y="-90" width="60" height="60" fill="#E9ECEF"/><rect x="80" y="-140" width="16" height="50" fill="#212529"/>${txt(-40, -8, 'ZOROASTER', 20, '#FFFFFF', 700)}</g>`;
  const barrels = `<g>${[0, 1, 2].map(i => `<g id="br${i}" transform="translate(${380 + i * 60} 480)"><rect x="-22" y="-30" width="44" height="60" rx="8" fill="#8B5E3C" stroke="#5C3D24" stroke-width="3"/><path d="M-22 -10 h44 M-22 10 h44" stroke="#5C3D24" stroke-width="3"/></g>`).join('')}</g>`;
  const spindletop = () => `<rect width="900" height="1000" fill="#FFF0D6"/><path d="M0 600 q450 -120 900 0 v400 h-900z" fill="#B5A27E"/>` + derrick(560, 560, 300) +
    `<g id="gush" data-ok="1"><path d="M545 260 q15 -140 30 0" stroke="#212529" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M560 120 q-120 20 -160 120 M560 120 q120 20 160 120" stroke="#343A40" stroke-width="16" fill="none" stroke-linecap="round"/></g>` +
    `<g id="valve" transform="translate(560 590)"><rect x="-30" y="-20" width="60" height="40" rx="6" fill="#E03131"/><circle r="14" fill="#FFD43B"/></g>${txt(450, 120, 'SPINDLETOP, TEXAS', 28, '#7A4E1D', 700)}`;
  const workshop = () => `<rect width="900" height="1000" fill="#F1F3F5"/><rect y="760" width="900" height="240" fill="#868E96"/>` +
    `<rect x="300" y="620" width="300" height="24" fill="#8B5E3C"/><rect x="320" y="644" width="12" height="120" fill="#5C3D24"/><rect x="568" y="644" width="12" height="120" fill="#5C3D24"/>` +
    `<g transform="translate(450 560)"><path d="M-60 40 q0 -80 60 -80 q60 0 60 80z" fill="#343A40"/><rect x="-80" y="36" width="160" height="12" rx="6" fill="#5C3D24"/>${txt(0, 90, '1919 Hard Boiled Hat', 18, '#24324A', 700)}</g>` +
    `<g opacity=".8"><path d="M690 420 q20 -40 0 -80 M720 420 q20 -40 0 -80" stroke="#ADB5BD" stroke-width="6" fill="none"/><rect x="660" y="420" width="90" height="70" rx="10" fill="#ADB5BD"/>${txt(705, 520, 'steam', 16, '#495057', 700)}</g>${txt(450, 140, 'SAN FRANCISCO WORKSHOP', 26, '#24324A', 700)}`;
  const kit = `<g><rect x="500" y="215" width="270" height="150" rx="18" fill="#FFFFFF" stroke="${C}" stroke-width="5"/>${txt(635, 248, 'GEAR CHECK', 20, C, 700)}${[0, 1, 2].map(i => `<circle cx="${565 + i * 70}" cy="310" r="30" fill="none" stroke="#ADB5BD" stroke-width="3" stroke-dasharray="6 5"/>`).join('')}</g>` +
    `<g>${[['hat', 430, '⛑️'], ['gls', 510, '🥽'], ['bts', 590, '🥾']].map(([id, x, e]) => `<g id="${id}" transform="translate(${x} 470)"><circle r="34" fill="#FFFFFF" stroke="${C}" stroke-width="4"/><text y="14" font-size="40" text-anchor="middle">${e}</text></g>`).join('')}</g>`;
  const okla = () => sky + `<rect y="560" width="900" height="440" fill="#C5A36B"/><path d="M0 560 H900" stroke="#9C7A45" stroke-width="6"/>` +
    `<g stroke="#5C3D24" stroke-width="3">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${380 + i * 70} 700 v-20"/>`).join('')}</g>` +
    `<rect x="560" y="610" width="160" height="70" rx="10" fill="#ADB5BD" stroke="#495057" stroke-width="4"/>${txt(640, 652, 'SEISMOGRAPH', 16, '#24324A', 700)}` +
    `<g id="layers" opacity=".0"><path d="M0 860 q450 -40 900 0" stroke="#7A4E1D" stroke-width="8" fill="none"/><path d="M0 940 q450 -70 900 0" stroke="#212529" stroke-width="10" fill="none"/>${txt(450, 980, 'oil rock layer', 18, '#212529', 700)}</g>` +
    `<g id="thump" transform="translate(420 640)"><rect x="-26" y="-30" width="52" height="40" rx="6" fill="#E8590C"/><rect x="-6" y="10" width="12" height="30" fill="#495057"/></g>${txt(450, 140, 'OKLAHOMA CITY, 1921', 26, '#5C3D24', 700)}`;
  const gulf = () => `<rect width="900" height="1000" fill="#D0EBFF"/><rect y="520" width="900" height="480" fill="#1971C2"/>` +
    `<path d="M0 560 q60 -16 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0" stroke="#FFFFFF" stroke-width="4" fill="none" opacity=".5"/>` +
    `<g transform="translate(560 470)"><rect x="-120" y="0" width="240" height="30" fill="#868E96"/>${derrick(0, 0, 220, '#495057')}<g id="legsDone" opacity="0">${[-100, -40, 40, 100].map(x => `<rect x="${x - 8}" y="30" width="16" height="230" fill="#495057"/>`).join('')}</g></g>` +
    `<g>${[0, 1].map(i => `<g id="lg${i}" transform="translate(${200 + i * 70} 300)"><rect x="-10" y="-90" width="20" height="180" rx="4" fill="#495057" stroke="#212529" stroke-width="3"/></g>`).join('')}</g>${txt(450, 140, 'GULF OF MEXICO, 1947', 26, '#0B3D6B', 700)}`;
  const museum = () => `<rect width="900" height="1000" fill="#FFF8EC"/><rect y="770" width="900" height="230" fill="#C9A27A"/>` +
    `<path d="M190 470 H870" stroke="#24324A" stroke-width="6"/>` + [['3000 BCE', 230], ['1050', 350], ['1859', 470], ['1901', 590], ['1947', 710], ['TODAY', 830]].map(([t, x], i) => `<g><circle cx="${x}" cy="470" r="12" fill="${C}"/>${txt(x, 512, t, 18, '#24324A', 700)}<rect id="slot${i}" x="${x - 34}" y="380" width="68" height="60" rx="10" fill="#FFFFFF" stroke="#ADB5BD" stroke-width="3" stroke-dasharray="8 6"/></g>`).join('') + `${txt(450, 140, 'OIL THROUGH TIME', 30, C, 700)}`;

  /* ================= 229 Time Machine Hard Hats ================= */
  EPISODES.push({ n:229, season:20, title:'Time Machine Hard Hats', icon:'⛑️', setting:'An oilfield today',
    tip:'On a work site, kids stay behind the safety line with a grown-up, always.',
    grown:'This season travels through the history of oil and natural gas, from ancient tar springs to offshore platforms. It starts with the habit every oilfield worker learns first: personal protective equipment. Hard hat, safety glasses, fire resistant clothing and steel toe boots are checked before anyone steps on site.',
    scene: () => today() + kit,
    async run(E){
      gear(E, 'baba');
      await opener(E, 229, 'Time Machine Hard Hats');
      guest(E, 'papa', 560);
      await E.say('p_hi');
      await E.personOut('papa', 400);
      await E.drag([{ id:'hat', to:{ x:565, y:310 } }, { id:'gls', to:{ x:635, y:310 } }, { id:'bts', to:{ x:705, y:310 } }], 'b_check');
      E.sfx.cheer();
      await E.say('e_ready');
      await E.say('a_dial');
      await quiz(E, [['🩴', 'flip flops'], ['🥾', 'steel toe boots'], ['🧢', 'baseball cap']], 1, 'a_quiz');
      await E.say('e_good');
      await travel(E, '3000 BCE', 'Next stop: ancient Iraq!', null);
      await tip(E);
      await finish(E, 'Safety Gear Pro');
    }
  });

  /* ================= 230 Black Gold of Ancient Iraq ================= */
  EPISODES.push({ n:230, season:20, title:'Black Gold of Ancient Iraq', icon:'🛶', setting:'The tar springs of Hit, ancient Iraq',
    tip:'Natural tar and oil are hot and sticky. Never touch a seep; look with a grown-up.',
    grown:'Thousands of years ago, people in Mesopotamia (today\'s Iraq) collected natural bitumen from oil seeps, such as the springs at Hit on the Euphrates, and used it to waterproof reed boats, seal baskets and set bricks. It is one of the oldest uses of petroleum.',
    scene: () => today(),
    async run(E){
      gear(E, 'shivu');
      await opener(E, 230, 'Black Gold of Ancient Iraq');
      await travel(E, '3000 BCE', 'Hit, on the Euphrates River', iraq() + reedBoat);
      await E.say('s_wow');
      await E.say('a_tar');
      await E.say('e_leak');
      await E.taps('seams', 4, 'a_seal', async () => { E.sfx.plop(); const g = E.node('seams'); const r = [...g.querySelectorAll('rect')].find(x => x.getAttribute('fill') !== '#212529'); if(r) r.setAttribute('fill', '#212529'); });
      E.sfx.cheer();
      await E.say('s_float');
      await quiz(E, [['🛶', 'waterproof boats'], ['🚗', 'fuel for cars'], ['💡', 'light bulbs']], 0, 'a_quiz');
      await E.say('e_good');
      await tip(E);
      await finish(E, 'Tar Explorer');
    }
  });

  /* ================= 231 Bamboo Drillers of Zigong ================= */
  EPISODES.push({ n:231, season:20, title:'Bamboo Drillers of Zigong', icon:'🎋', setting:'Zigong, Sichuan, China',
    tip:'Natural gas has no smell of its own. If you smell rotten eggs at home, tell a grown-up and go outside.',
    grown:'In Sichuan, China, workers drilled deep wells for salty brine. Around 1050 CE they began using light, flexible bamboo cables to drill deeper, and they piped natural gas through bamboo to boil the brine into salt. Their percussion drilling ideas came long before the oil wells of the 1800s.',
    scene: () => today(),
    async run(E){
      gear(E, 'papa');
      await opener(E, 231, 'Bamboo Drillers of Zigong');
      await travel(E, '1050 CE', 'Zigong, China', zigong());
      await E.say('p_salt');
      await E.say('a_drill');
      await E.slider({ x:486, y:420, w:200, min:0, max:100, value:0, goal:[90, 100], color:C, left:'top', right:'deep', showGoal:false, onChange: v => { if(v % 20 < 3) E.sfx.click(); } }, 'a_bounce');
      E.sfx.cheer();
      await E.say('e_gas');
      await E.say('p_fire');
      await quiz(E, [['🧂', 'boil brine into salt'], ['🚀', 'launch rockets'], ['🎈', 'fill balloons']], 0, 'a_quiz');
      await E.say('e_good');
      await tip(E);
      await finish(E, 'Bamboo Driller');
    }
  });

  /* ================= 232 The Kerosene Lamp ================= */
  EPISODES.push({ n:232, season:20, title:'The Kerosene Lamp', icon:'🪔', setting:'A pharmacy in Lviv',
    tip:'Lamps and candles stay where little hands and pets can\'t knock them over.',
    grown:'In 1853, pharmacist Ignacy Łukasiewicz in Lviv learned to distill kerosene from crude oil and, with tinsmith Adam Bratkowski, built a safe kerosene lamp. That July, kerosene lamps lit a night surgery at the Lviv hospital. Cheap, bright lamp oil became the first big reason people wanted crude oil.',
    scene: () => today(),
    async run(E){
      gear(E, 'baba');
      await opener(E, 232, 'The Kerosene Lamp');
      await travel(E, '1853', 'Lviv, a pharmacy at night', lviv() + lamp(false));
      await E.say('b_dark');
      await E.say('a_ignacy');
      await E.tap('lamp', 'a_light');
      { const o = E.node('lamp'); if(o) o.remove(); E.$('scene').insertAdjacentHTML('beforeend', lamp(true)); }
      E.sfx.bell();
      await E.say('e_bright');
      await E.say('b_hospital');
      await quiz(E, [['🛢️', 'kerosene from oil'], ['🍯', 'honey'], ['🔋', 'a battery']], 0, 'a_quiz');
      await E.say('e_good');
      await tip(E);
      await finish(E, 'Lamp Lighter');
    }
  });

  /* ================= 233 Baku's First Well ================= */
  EPISODES.push({ n:233, season:20, title:'Baku’s First Well', icon:'🏗️', setting:'Bibi-Heybat, Baku',
    tip:'Old wells and holes in the ground are dangerous. Stay far back and tell a grown-up.',
    grown:'In 1846, at Bibi-Heybat near Baku (today\'s Azerbaijan), a well about 21 meters (69 feet) deep was drilled to look for oil, one of the first drilled oil wells in the world, more than a decade before the famous well in Pennsylvania.',
    scene: () => today(),
    async run(E){
      gear(E, 'shivu');
      await opener(E, 233, 'Baku’s First Well');
      await travel(E, '1846', 'Baku, by the Caspian Sea', baku());
      await E.say('s_derricks');
      guest(E, 'papa', 560);
      await E.say('p_deep');
      await E.personOut('papa', 400);
      await E.slider({ x:486, y:420, w:200, min:0, max:21, value:0, goal:[20, 21], color:C, left:'0 m', right:'21 m', showGoal:false }, 'a_meters');
      E.sfx.cheer();
      await E.say('e_oil');
      await quiz(E, [['🇦🇿', 'Baku, 1846'], ['🌕', 'the Moon'], ['🗽', 'New York, 1990']], 0, 'a_quiz');
      await E.say('e_good');
      await tip(E);
      await finish(E, 'Well Digger');
    }
  });

  /* ================= 234 Drake's Drive Pipe ================= */
  EPISODES.push({ n:234, season:20, title:'Drake’s Drive Pipe', icon:'🔩', setting:'Oil Creek, Pennsylvania',
    tip:'Sand and dirt walls can cave in. Never dig deep holes or play in trenches.',
    grown:'In 1859 near Titusville, Pennsylvania, Edwin Drake\'s crew kept losing the hole when wet sand caved in. Drake drove iron pipe down to hold the walls back and drilled through it. On August 27, 1859, at 69.5 feet, they reached oil. Steel casing in modern wells grew from that idea.',
    scene: () => today(),
    async run(E){
      gear(E, 'baba');
      await opener(E, 234, 'Drake’s Drive Pipe');
      await travel(E, '1859', 'Titusville, Pennsylvania', titusville() + pipeStack);
      await E.say('b_cave');
      await E.say('a_drake');
      await E.drag([{ id:'pp0', to:{ x:600, y:570 } }, { id:'pp1', to:{ x:600, y:570 } }, { id:'pp2', to:{ x:600, y:570 } }], 'a_pipe');
      E.sfx.cheer();
      await E.say('e_strong');
      await E.say('b_today');
      await quiz(E, [['🧽', 'a sponge'], ['🔩', 'iron pipe'], ['🧱', 'a pillow']], 1, 'a_quiz');
      await E.say('e_good');
      await tip(E);
      await finish(E, 'Pipe Pioneer');
    }
  });

  /* ================= 235 The Oil Ship Zoroaster ================= */
  EPISODES.push({ n:235, season:20, title:'The Oil Ship Zoroaster', icon:'🚢', setting:'The Caspian Sea',
    tip:'On a boat, always wear a life jacket that fits.',
    grown:'Moving oil in wooden barrels was slow and leaky. In 1878 the Nobel brothers launched the Zoroaster, a steel ship built in Sweden that carried kerosene in tanks built into its hull. It is often called the first successful oil tanker.',
    scene: () => today(),
    async run(E){
      gear(E, 'papa');
      await opener(E, 235, 'The Oil Ship Zoroaster');
      await travel(E, '1878', 'The Caspian Sea', caspian() + tanker + barrels);
      await E.say('p_barrels');
      await E.say('a_nobel');
      await E.drag([{ id:'br0', to:{ x:520, y:600 } }, { id:'br1', to:{ x:580, y:600 } }, { id:'br2', to:{ x:640, y:600 } }], 'a_load');
      E.sfx.whoosh();
      await tween(1400, k => { tf(E, 'ship', `translate(${620 + k * 340} 640)`); [520, 580, 640].forEach((x, i) => tf(E, 'br' + i, `translate(${x + k * 340} 600)`)); });
      await E.say('e_sail');
      await quiz(E, [['🛢️', 'leaky barrels'], ['🚢', 'a steel tanker'], ['🎈', 'balloons']], 1, 'a_quiz');
      await E.say('e_good');
      await tip(E);
      await finish(E, 'Tanker Captain');
    }
  });

  /* ================= 236 Spindletop Gusher ================= */
  EPISODES.push({ n:236, season:20, title:'Spindletop Gusher', icon:'⛲', setting:'Spindletop Hill, Texas',
    tip:'Big machines and pipes are for trained grown-ups. Watch from far away.',
    grown:'On January 10, 1901, the Lucas well at Spindletop near Beaumont, Texas, blew oil more than 100 feet into the air. It flowed about 100,000 barrels a day and took nine days to cap. The crew used rotary drilling, and Spindletop helped start the modern oil age. Today, blowout preventers keep wells under control.',
    scene: () => today(),
    async run(E){
      gear(E, 'shivu');
      await opener(E, 236, 'Spindletop Gusher');
      await travel(E, '1901', 'Spindletop, Texas', spindletop());
      E.sfx.whoosh();
      await E.say('s_gush');
      guest(E, 'baba', 560);
      await E.say('b_nine');
      await E.personOut('baba', 400);
      await E.taps('valve', 3, 'a_cap', async () => { E.sfx.click(); const g = E.node('gush'); if(g) g.setAttribute('opacity', (+(g.getAttribute('opacity') || 1) - .34).toFixed(2)); });
      show(E, 'gush', false); E.sfx.cheer();
      await E.say('e_capped');
      await E.say('a_bop');
      await quiz(E, [['💯', '100,000 barrels a day'], ['🥤', 'one cup a day'], ['🛁', 'one bathtub a day']], 0, 'a_quiz');
      await E.say('e_good');
      await tip(E);
      await finish(E, 'Gusher Tamer');
    }
  });

  /* ================= 237 The Hard Boiled Hat ================= */
  EPISODES.push({ n:237, season:20, title:'The Hard Boiled Hat', icon:'⛑️', setting:'A San Francisco workshop',
    tip:'A hard hat only works when it\'s on your head with the strap snug.',
    grown:'In 1919 Edward W. Bullard, back from World War I, made the Hard Boiled Hat from steamed canvas, glue and black paint, the first commercially available industrial hard hat. Miners wore it first, and it spread to ships, bridges and oilfields. Personal protective equipment is now part of every job site.',
    scene: () => today(),
    async run(E){
      gear(E, 'papa');
      await opener(E, 237, 'The Hard Boiled Hat');
      await travel(E, '1919', 'A workshop in San Francisco', workshop());
      await E.say('p_falling');
      await E.say('a_bullard');
      await E.slider({ x:486, y:420, w:200, min:0, max:100, value:0, goal:[90, 100], color:C, left:'soft', right:'hard', showGoal:false, onChange: v => { if(v % 25 < 3) E.sfx.boop(); } }, 'a_steam');
      E.sfx.cheer();
      await E.say('e_hat');
      await quiz(E, [['⛑️', 'protect your head'], ['☀️', 'just for sun'], ['🎩', 'look fancy']], 0, 'a_quiz');
      await E.say('e_good');
      await tip(E);
      await finish(E, 'Safety Inventor');
    }
  });

  /* ================= 238 Listening to Rocks ================= */
  EPISODES.push({ n:238, season:20, title:'Listening to Rocks', icon:'📈', setting:'A farm north of Oklahoma City',
    tip:'Loud work sites need ear protection. Cover your ears and stay back.',
    grown:'On June 4, 1921, near Oklahoma City, J. Clarence Karcher and his team tested a reflection seismograph: they sent sound waves into the ground and recorded the echoes bouncing off rock layers. In 1928 the first oil well found this way came in at Seminole, Oklahoma. Seismic surveys still guide drilling today.',
    scene: () => today(),
    async run(E){
      gear(E, 'baba');
      await opener(E, 238, 'Listening to Rocks');
      await travel(E, '1921', 'Near Oklahoma City', okla());
      await E.say('b_where');
      await E.say('a_echo');
      await E.taps('thump', 3, 'a_thump', async () => { E.sfx.boop(); const l = E.node('layers'); if(l) l.setAttribute('opacity', Math.min(1, +(l.getAttribute('opacity') || 0) + .34).toFixed(2)); await sleep(200); });
      E.sfx.cheer();
      await E.say('e_layers');
      await quiz(E, [['🔊', 'sound echoes'], ['🔦', 'a flashlight'], ['🧲', 'a fridge magnet']], 0, 'a_quiz');
      await E.say('e_good');
      await tip(E);
      await finish(E, 'Rock Listener');
    }
  });

  /* ================= 239 Out of Sight of Land ================= */
  EPISODES.push({ n:239, season:20, title:'Out of Sight of Land', icon:'🌊', setting:'The Gulf of Mexico',
    tip:'Offshore workers practice emergency drills often. Practice your home fire drill too.',
    grown:'In 1947 Kerr-McGee completed a well in the Gulf of Mexico at Ship Shoal Block 32, about 10 miles off Louisiana, from a platform with a supply tender beside it: the first oil well drilled out of sight of land. Offshore platforms now work in water thousands of feet deep.',
    scene: () => today(),
    async run(E){
      gear(E, 'shivu');
      await opener(E, 239, 'Out of Sight of Land');
      await travel(E, '1947', 'The Gulf of Mexico', gulf());
      await E.say('s_noland');
      guest(E, 'papa', 560);
      await E.say('p_legs');
      await E.personOut('papa', 400);
      await E.drag([{ id:'lg0', to:{ x:470, y:600 } }, { id:'lg1', to:{ x:650, y:600 } }], 'a_legs');
      show(E, 'lg0', false); show(E, 'lg1', false); const d = E.node('legsDone'); if(d) d.setAttribute('opacity', 1);
      E.sfx.cheer();
      await E.say('e_stand');
      await quiz(E, [['🏝️', 'on an island'], ['🌊', 'out of sight of land'], ['⛰️', 'on a mountain']], 1, 'a_quiz');
      await E.say('e_good');
      await tip(E);
      await finish(E, 'Offshore Explorer');
    }
  });

  /* ================= 240 Oil Through Time ================= */
  const chip = (id, x, y, e) => `<g id="${id}" transform="translate(${x} ${y})"><circle r="30" fill="#FFFFFF" stroke="${C}" stroke-width="4"/><text y="13" font-size="34" text-anchor="middle">${e}</text></g>`;
  EPISODES.push({ n:240, season:20, title:'Oil Through Time', icon:'🗺️', setting:'The oil history museum',
    tip:'Visiting a museum or work site? Stay with your group and follow the signs.',
    grown:'The season finale puts the story in order: tar for boats in ancient Iraq, bamboo drilling in China, drive pipe at Titusville, the Spindletop gusher and the first offshore well. Each step came from someone solving a problem, and each new tool came with new safety rules.',
    scene: () => museum() + chip('c2', 290, 250, '🔩') + chip('c0', 370, 250, '🛶') + chip('c4', 450, 250, '🌊') + chip('c1', 530, 250, '🎋') + chip('c3', 610, 250, '⛲'),
    async run(E){
      gear(E, 'baba');
      await opener(E, 240, 'Oil Through Time');
      guest(E, 'papa', 560);
      await E.say('p_museum');
      await E.personOut('papa', 400);
      await E.drag([{ id:'c0', to:{ x:230, y:410 } }, { id:'c1', to:{ x:350, y:410 } }, { id:'c2', to:{ x:470, y:410 } }, { id:'c3', to:{ x:590, y:410 } }, { id:'c4', to:{ x:710, y:410 } }], 'a_order');
      E.sfx.cheer();
      guest(E, 'shivu', 560);
      await E.say('s_fav');
      await E.personOut('shivu', 400);
      await E.say('e_fav');
      await E.say('b_next');
      await tip(E);
      await finish(E, 'Oil Historian');
    }
  });
})();
