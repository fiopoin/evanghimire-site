/* Evan & Aama, Season 21: Time Fixers, Fracking and New Water.
   The same crew in oilfield gear follows fracturing from the first test in 1947 to today's produced water, and ends with new water for the next generation. */
(function(){
  const EPISODES = window.EPISODES;
  const { txt, tray, three } = window.S4H;
  const { crew, label, join, leave } = window.SPY;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const tween = (ms, f) => new Promise(r => { const t0 = performance.now(); const s = now => { const k = Math.min(1, (now - t0) / ms); f(k); if(k < 1) requestAnimationFrame(s); else r(); }; requestAnimationFrame(s); });
  const tf = (E, id, t) => { const n = E.node(id); if(n) n.setAttribute('transform', t); };
  const C = '#1971C2';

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
    txt(450, 276, '⏳ TIME FIXERS ' + n, 28, '#FFFFFF', 700) + txt(450, 350, title, 30, '#24324A', 700) + txt(450, 395, 'Fracking and New Water', 20, C, 600) + `</g>`;
  const tipCard = `<g id="tipCard"><circle cx="540" cy="330" r="86" fill="#E7F5FF" stroke="${C}" stroke-width="8"/><text x="540" y="360" font-size="80" text-anchor="middle">💧</text>` +
    `<rect x="430" y="428" width="220" height="44" rx="22" fill="${C}"/>${txt(540, 459, 'Innovation', 22, '#FFFFFF', 700)}</g>`;
  const badge = (lbl) => `<g id="labBadge"><circle cx="520" cy="330" r="118" fill="${C}" opacity=".16"/>` +
    `<circle cx="520" cy="330" r="86" fill="#FFD43B" stroke="#B8860B" stroke-width="8"/><circle cx="520" cy="330" r="62" fill="#FFF3B0"/><text x="520" y="356" font-size="64" text-anchor="middle">💧</text>` +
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

  /* ---------- the underground window: a cut-away of the ground ---------- */
  const panel = (inner) => `<g><rect x="340" y="200" width="420" height="270" rx="18" fill="#8D6E4C" stroke="#24324A" stroke-width="5"/>` +
    `<rect x="342" y="202" width="416" height="26" rx="14" fill="#7CC36A"/><rect x="342" y="228" width="416" height="70" fill="#B08D57"/>` +
    `<rect x="342" y="298" width="416" height="80" fill="#9C8A78"/><rect x="342" y="378" width="416" height="90" rx="14" fill="#5F5A66"/>` +
    `<g fill="#4A4652">${Array.from({length:22}, (_, i) => `<circle cx="${360 + (i * 47) % 390}" cy="${392 + (i * 29) % 66}" r="4"/>`).join('')}</g>` +
    `${txt(700, 400, 'tight rock', 15, '#FFFFFF', 700)}<path d="M420 200 V430" stroke="#212529" stroke-width="8"/>` + (inner || '') + `</g>`;
  const crack = `<g id="crack" transform="translate(420 430) scale(.05 1)"><path d="M0 0 l-30 -8 l-25 10 l-20 -6 M0 0 l35 -9 l30 10 l25 -7 l30 8" stroke="#FFD43B" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
  const scaleCrack = (E, k) => tf(E, 'crack', `translate(420 430) scale(${(.05 + k * .95).toFixed(3)} 1)`);
  const prairie = (place) => sky + `<rect y="560" width="900" height="440" fill="#D8C27A"/><g stroke="#B8A050" stroke-width="3">${Array.from({length:30}, (_, i) => `<path d="M${i * 31 + 10} 600 l6 -22"/>`).join('')}</g>` +
    `<g transform="translate(640 640)"><rect x="-8" y="-70" width="16" height="70" fill="#868E96"/><rect x="-24" y="-80" width="48" height="16" rx="4" fill="#E03131"/></g>${txt(450, 140, place, 26, '#5C3D24', 700)}`;
  const barrelIcon = (id, x, y, c, lbl) => `<g id="${id}" transform="translate(${x} ${y})"><rect x="-20" y="-28" width="40" height="56" rx="8" fill="${c}" stroke="#24324A" stroke-width="3"/><path d="M-20 -8 h40 M-20 10 h40" stroke="#24324A" stroke-width="2" opacity=".5"/>${lbl ? txt(0, 46, lbl, 14, '#24324A', 700) : ''}</g>`;
  const station = (id, x, e, lbl) => `<g id="${id}" transform="translate(${x} 330)"><rect x="-52" y="-52" width="104" height="104" rx="18" fill="#FFFFFF" stroke="${C}" stroke-width="5"/><text y="12" font-size="44" text-anchor="middle">${e}</text>${txt(0, 76, lbl, 15, '#24324A', 700)}</g>`;

  /* ================= 241 Locked in the Rock ================= */
  EPISODES.push({ n:241, season:21, title:'Locked in the Rock', icon:'🪨', setting:'An oilfield today',
    tip:'Never climb on oilfield tanks, pipes or equipment. Look from behind the fence.',
    grown:'Much of today\'s oil and gas sits in tight rock such as shale, where the tiny pore spaces barely connect. The fluids cannot flow to a well on their own. Hydraulic fracturing, the subject of this season, was invented to open paths through that rock.',
    scene: () => today() + panel(`<g id="gas" opacity=".25">${[0,1,2,3,4,5,6,7].map(i => `<circle cx="${380 + i * 45}" cy="${410 + (i % 3) * 18}" r="7" fill="#74C0FC" stroke="#FFFFFF" stroke-width="2"/>`).join('')}</g>`),
    async run(E){
      gear(E, 'papa');
      await opener(E, 241, 'Locked in the Rock');
      await E.say('p_puzzle');
      await E.say('a_window');
      await E.taps('gas', 3, 'a_zoom', async () => { E.sfx.boop(); const g = E.node('gas'); if(g) g.setAttribute('opacity', Math.min(1, +g.getAttribute('opacity') + .25).toFixed(2)); });
      await E.say('e_stuck');
      await E.say('p_sponge');
      await quiz(E, [['🔒', 'tiny spaces, not connected'], ['🔥', 'the rock is too hot'], ['😴', 'the gas is asleep']], 0, 'a_quiz');
      await E.say('e_good');
      await tip(E);
      await finish(E, 'Rock Detective');
    }
  });

  /* ================= 242 The First Frac ================= */
  EPISODES.push({ n:242, season:21, title:'The First Frac', icon:'💥', setting:'Hugoton gas field, Kansas',
    tip:'High pressure lines are for trained crews only. Kids stay far back with a grown up.',
    grown:'In 1947, Stanolind Oil and Gas tested a new idea at the Klepper well in Hugoton, Kansas: pump fluid down hard enough to split the rock, then hold the crack open with sand from the Arkansas River. It was the first experimental hydraulic fracturing job.',
    scene: () => today(),
    async run(E){
      gear(E, 'baba');
      await opener(E, 242, 'The First Frac');
      await travel(E, '1947', 'Hugoton, Kansas', prairie('HUGOTON GAS FIELD, KANSAS') + panel(crack));
      await E.say('b_idea');
      await E.say('a_push');
      await E.slider({ x:486, y:520, w:200, min:0, max:100, value:0, goal:[90, 100], color:C, left:'push', right:'crack!', showGoal:false, onChange: v => scaleCrack(E, v / 100) }, 'a_pressure');
      scaleCrack(E, 1); E.sfx.cheer();
      await E.say('e_crack');
      await E.say('b_name');
      await quiz(E, [['💧', 'push liquid hard to crack rock'], ['🔨', 'hit it with a hammer'], ['🧊', 'freeze it']], 0, 'a_quiz');
      await E.say('e_good');
      await tip(E);
      await finish(E, 'Frac Pioneer');
    }
  });

  /* ================= 243 Sand Holds the Door ================= */
  EPISODES.push({ n:243, season:21, title:'Sand Holds the Door', icon:'⏳', setting:'Hugoton gas field, Kansas',
    tip:'Sand at a work site is not a sandbox. Play in sand only where grown ups say it is safe.',
    grown:'When the pumps stop, the rock squeezes a new crack shut. Crews mix sand into the fluid so grains stay in the crack and prop it open; the industry calls it proppant. The 1947 Kansas test used sand from the Arkansas River.',
    scene: () => today(),
    async run(E){
      gear(E, 'shivu');
      await opener(E, 243, 'Sand Holds the Door');
      await travel(E, '1947', 'Hugoton, Kansas', prairie('HUGOTON GAS FIELD, KANSAS') + panel(crack + `<g id="grains" opacity="0">${[-60,-35,-10,15,40,65,90].map(x => `<circle cx="${420 + x}" cy="${428 + (x % 2 ? 2 : -2)}" r="5" fill="#F2C94C" stroke="#8B6914" stroke-width="1.5"/>`).join('')}</g>`) +
        `<g id="sand" transform="translate(600 520)"><path d="M-34 30 q-6 -50 10 -64 h48 q16 14 10 64z" fill="#E9D8A6" stroke="#8B6914" stroke-width="4"/>${txt(0, 8, 'SAND', 16, '#8B6914', 700)}</g>`);
      scaleCrack(E, 1);
      await E.say('s_shut');
      await tween(900, k => scaleCrack(E, 1 - k * .9));
      await E.say('a_grains');
      scaleCrack(E, 1);
      await E.drag([{ id:'sand', to:{ x:420, y:330 } }], 'a_sand');
      show(E, 'sand', false); { const g = E.node('grains'); if(g) g.setAttribute('opacity', 1); } E.sfx.cheer();
      await E.say('e_open');
      await E.say('s_river');
      await quiz(E, [['🧲', 'magnets'], ['⏳', 'sand grains'], ['🧻', 'paper']], 1, 'a_quiz');
      await E.say('e_good');
      await tip(E);
      await finish(E, 'Sand Propper');
    }
  });

  /* ================= 244 The $900 Job ================= */
  const okfield = () => sky + `<rect y="560" width="900" height="440" fill="#C5A36B"/><path d="M0 560 H900" stroke="#9C7A45" stroke-width="6"/>` + derrick(640, 640, 300) +
    `<g id="head" transform="translate(640 640)"><rect x="-22" y="-30" width="44" height="30" fill="#495057"/><circle cy="-36" r="10" fill="#E03131"/></g>${txt(450, 140, 'NEAR DUNCAN, OKLAHOMA', 26, '#5C3D24', 700)}`;
  const truck = (id, x, y, lbl) => `<g id="${id}" transform="translate(${x} ${y})"><rect x="-60" y="-34" width="80" height="40" rx="6" fill="#E8590C"/><rect x="20" y="-26" width="34" height="32" rx="6" fill="#C2410C"/><rect x="28" y="-20" width="18" height="12" fill="#BFE6FA"/><circle cx="-36" cy="10" r="11" fill="#212529"/><circle cx="34" cy="10" r="11" fill="#212529"/>${txt(-20, -10, lbl, 13, '#FFFFFF', 700)}</g>`;
  EPISODES.push({ n:244, season:21, title:'The $900 Job', icon:'🚚', setting:'Near Duncan, Oklahoma',
    tip:'Big trucks can\'t see small kids. Stay on the sidewalk and far from where trucks turn.',
    grown:'Stanolind patented the process and licensed it to the Halliburton Oil Well Cementing Company. On March 17, 1949, Halliburton crews did the first two commercial fracturing jobs, one near Duncan in Stephens County, Oklahoma, for $900, and one in Archer County, Texas, for $1,000. In the first year, 332 wells were treated.',
    scene: () => today(),
    async run(E){
      gear(E, 'papa');
      await opener(E, 244, 'The $900 Job');
      await travel(E, '1949', 'Near Duncan, Oklahoma', okfield() + truck('t0', 420, 300, 'PUMP') + truck('t1', 420, 400, 'SAND'));
      await E.say('p_first');
      await E.say('a_trucks');
      await E.drag([{ id:'t0', to:{ x:560, y:560 } }, { id:'t1', to:{ x:720, y:560 } }], 'a_drive');
      E.sfx.whoosh();
      await E.say('e_pump');
      await E.say('p_cost');
      await quiz(E, [['🗓️', '1949'], ['🦖', 'dinosaur times'], ['🚀', 'last week']], 0, 'a_quiz');
      await E.say('e_good');
      await tip(E);
      await finish(E, 'Frac Crew');
    }
  });

  /* ================= 245 Mitchell Keeps Trying ================= */
  const northtx = (place) => sky + `<rect y="560" width="900" height="440" fill="#9DBF6B"/><g fill="#5FA35A">${[60, 150, 820].map(x => `<ellipse cx="${x}" cy="520" rx="50" ry="44"/>`).join('')}</g>` +
    derrick(640, 640, 260, '#868E96') + `${txt(450, 140, place, 26, '#2B5329', 700)}`;
  EPISODES.push({ n:245, season:21, title:'Mitchell Keeps Trying', icon:'🔁', setting:'The Barnett Shale, North Texas',
    tip:'When something is hard, ask a grown up for help. Trying again is brave.',
    grown:'George Mitchell\'s company drilled its first Barnett Shale well in Wise County, Texas, in 1981. The gas would not flow well, and for years many people called the project a waste of money. Mitchell kept his teams testing new ideas for more than fifteen years until one worked.',
    scene: () => today(),
    async run(E){
      gear(E, 'baba');
      await opener(E, 245, 'Mitchell Keeps Trying');
      await travel(E, '1981', 'Wise County, Texas', northtx('THE BARNETT SHALE, NORTH TEXAS') + panel(crack + `<g id="puff" opacity="0"><circle cx="440" cy="250" r="16" fill="#74C0FC"/><circle cx="462" cy="236" r="12" fill="#A5D8FF"/></g><g id="tryBtn" transform="translate(640 300)"><circle r="40" fill="#E8590C" stroke="#FFFFFF" stroke-width="5"/>${txt(0, 8, 'TRY', 22, '#FFFFFF', 700)}</g>`));
      await E.say('b_mitchell');
      await E.say('e_tiny');
      await E.taps('tryBtn', 3, 'a_try', async () => { E.sfx.boop(); const p = E.node('puff'); if(p) p.setAttribute('opacity', '.6'); await sleep(250); if(p) p.setAttribute('opacity', '0'); });
      await E.say('b_years');
      await E.say('e_again');
      await quiz(E, [['🔁', 'keep trying new ideas'], ['🛑', 'quit on day one'], ['🍀', 'just wait for luck']], 0, 'a_quiz');
      await E.say('e_good');
      await tip(E);
      await finish(E, 'Never Give Up');
    }
  });

  /* ================= 246 Slippery Water ================= */
  EPISODES.push({ n:246, season:21, title:'Slippery Water', icon:'💧', setting:'The Barnett Shale, North Texas',
    tip:'Spills make floors slippery. Walk slowly and tell a grown up about a spill.',
    grown:'In 1997, Mitchell Energy engineer Nick Steinsberger tried "slickwater": mostly water with a little friction reducer instead of costly gel. Costs fell by about half. The 1998 S.H. Griffin well used about 1.2 million gallons of water, which is why water management matters so much today.',
    scene: () => today(),
    async run(E){
      gear(E, 'shivu');
      await opener(E, 246, 'Slippery Water');
      await travel(E, '1997', 'The Barnett Shale', northtx('THE BARNETT SHALE, NORTH TEXAS') + panel(crack));
      await E.say('s_gel');
      await E.say('a_nick');
      await quiz(E, [['🍯', 'thick sticky gel'], ['💧', 'slippery water'], ['🪨', 'gravel']], 1, 'a_pick');
      await E.slider({ x:486, y:520, w:200, min:0, max:100, value:0, goal:[90, 100], color:C, left:'pump', right:'zoom!', showGoal:false, onChange: v => scaleCrack(E, v / 100) }, 'a_pump');
      scaleCrack(E, 1); E.sfx.cheer();
      await E.say('e_gas');
      await E.say('s_water');
      await E.say('e_good');
      await tip(E);
      await finish(E, 'Slickwater Scientist');
    }
  });

  /* ================= 247 Drilling Sideways ================= */
  EPISODES.push({ n:247, season:21, title:'Drilling Sideways', icon:'↪️', setting:'The Barnett Shale, North Texas',
    tip:'Pipes and holes on a work site are covered for a reason. Never lift a cover or a lid.',
    grown:'After Devon Energy bought Mitchell Energy in 2002, crews joined slickwater fracturing with horizontal drilling: the well turns and runs sideways inside the shale for thousands of feet. In 2008, 2,901 horizontal wells were completed in the Barnett, against 183 vertical ones. That pairing spread to the Permian and other basins.',
    scene: () => today(),
    async run(E){
      gear(E, 'papa');
      await opener(E, 247, 'Drilling Sideways');
      await travel(E, '2002', 'The Barnett Shale', northtx('THE BARNETT SHALE, NORTH TEXAS') +
        panel(`<path d="M420 430 q0 -6 20 -6 H730" stroke="#FFD43B" stroke-width="4" stroke-dasharray="10 8" fill="none"/><g id="side" opacity="0"><path d="M420 430 q0 -6 20 -6 H730" stroke="#212529" stroke-width="8" fill="none"/>${[480, 560, 640, 720].map(x => `<path d="M${x} 424 v-14 M${x} 424 v14" stroke="#FFD43B" stroke-width="4"/>`).join('')}</g>`) +
        `<g id="bit" transform="translate(420 430)"><circle r="14" fill="#E8590C" stroke="#212529" stroke-width="3"/></g>`);
      await E.say('p_down');
      await E.say('a_turn');
      await E.drag([{ id:'bit', to:{ x:730, y:424 } }], 'a_steer');
      { const s = E.node('side'); if(s) s.setAttribute('opacity', 1); } E.sfx.cheer();
      await E.say('e_long');
      await E.say('p_count');
      await quiz(E, [['⬇️', 'straight down only'], ['↪️', 'down, then sideways'], ['⬆️', 'up into the sky']], 1, 'a_quiz');
      await E.say('e_good');
      await tip(E);
      await finish(E, 'Sideways Driller');
    }
  });

  /* ================= 248 Water Comes Up Too ================= */
  const permian = () => sky + `<rect y="560" width="900" height="440" fill="#D9C7A3"/><path d="M0 560 H900" stroke="#B89C6B" stroke-width="6"/>` +
    `<g fill="#6B8E23">${[90, 220, 760, 860].map(x => `<path d="M${x} 600 q-14 -30 0 -50 q14 20 0 50z"/>`).join('')}</g>` +
    `<g transform="translate(160 560)"><rect x="0" y="0" width="12" height="80" fill="#495057"/><path d="M-60 0 L90 -40" stroke="#212529" stroke-width="16" stroke-linecap="round"/></g>${txt(450, 140, 'PERMIAN BASIN, WEST TEXAS', 26, '#7A4E1D', 700)}`;
  const tanks = (n) => `<g>${barrelIcon('oil', 400, 300, '#343A40', 'oil')}${[0,1,2,3,4].map(i => `<g id="w${i}" opacity="${i < n ? 1 : .15}">${barrelIcon('wb' + i, 470 + i * 58, 300, '#4DABF7', i === 0 ? 'water' : '')}</g>`).join('')}</g>`;
  const showWater = (E, v) => [0,1,2,3,4].forEach(i => { const g = E.node('w' + i); if(g) g.setAttribute('opacity', i < Math.round(v) ? 1 : .15); });
  EPISODES.push({ n:248, season:21, title:'Water Comes Up Too', icon:'🛢️', setting:'The Permian Basin today',
    tip:'Oilfield water is not for touching, splashing or drinking. Stay away from pits and tanks.',
    grown:'Wells bring up far more water than oil. Permian wells often make three to five barrels of salty "produced water" for each barrel of oil, more in parts of the Delaware Basin. Texas researchers put the Permian total at about 21 to 25 million barrels of produced water a day in 2025.',
    scene: () => today(),
    async run(E){
      gear(E, 'baba');
      await opener(E, 248, 'Water Comes Up Too');
      await travel(E, 'TODAY', 'Back to today: the Permian Basin', permian() + tanks(0));
      await E.say('b_comes');
      await E.say('a_count');
      await E.slider({ x:486, y:520, w:200, min:0, max:5, value:0, goal:[3.6, 5], color:C, left:'0', right:'5', showGoal:false, onChange: v => showWater(E, v) }, 'a_fill');
      showWater(E, 4); E.sfx.cheer();
      await E.say('e_wow');
      await E.say('b_million');
      await quiz(E, [['🧃', 'apple juice'], ['💧', 'salty water'], ['🥛', 'milk']], 1, 'a_quiz');
      await E.say('e_good');
      await tip(E);
      await finish(E, 'Water Counter');
    }
  });

  /* ================= 249 Saltier Than the Sea ================= */
  const saltMeter = `<g><rect x="370" y="250" width="400" height="120" rx="20" fill="#FFFFFF" stroke="${C}" stroke-width="5"/>${txt(570, 282, 'SALT METER', 20, C, 700)}` +
    `<path d="M400 320 H740" stroke="#DEE2E6" stroke-width="16" stroke-linecap="round"/><path id="saltBar" d="M400 320 H400" stroke="#E03131" stroke-width="16" stroke-linecap="round"/>` +
    `${[['🚰', 410, 'tap'], ['🌊', 470, 'sea'], ['🛢️', 700, 'oilfield']].map(([e, x, l]) => `<text x="${x}" y="356" font-size="22" text-anchor="middle">${e}</text>`).join('')}</g>`;
  EPISODES.push({ n:249, season:21, title:'Saltier Than the Sea', icon:'🧂', setting:'The Permian Basin today',
    tip:'Never taste a liquid to find out what it is. Ask a grown up.',
    grown:'Seawater holds about 35,000 milligrams of dissolved salts per liter. Permian produced water often holds 100,000 to 200,000, three to six times saltier than the ocean, along with oil, metals and traces of drilling chemicals. That salt is the hardest and most costly part of turning it into usable water.',
    scene: () => today(),
    async run(E){
      gear(E, 'shivu');
      await opener(E, 249, 'Saltier Than the Sea');
      await travel(E, 'TODAY', 'The Permian Basin', permian() + saltMeter);
      await E.say('s_taste');
      await E.say('a_never');
      await E.slider({ x:486, y:520, w:200, min:0, max:100, value:0, goal:[85, 100], color:'#E03131', left:'tap', right:'oilfield', showGoal:false, onChange: v => { const b = E.node('saltBar'); if(b) b.setAttribute('d', `M400 320 H${(400 + v * 3.4).toFixed(0)}`); } }, 'a_meter');
      E.sfx.cheer();
      await E.say('e_salty');
      await E.say('a_hard');
      await quiz(E, [['🚰', 'tap water'], ['🌊', 'ocean water'], ['🛢️', 'oilfield water']], 2, 'a_quiz');
      await E.say('e_good');
      await tip(E);
      await finish(E, 'Salt Scientist');
    }
  });

  /* ================= 250 Clean It, Use It Again ================= */
  EPISODES.push({ n:250, season:21, title:'Clean It, Use It Again', icon:'♻️', setting:'A water recycling site',
    tip:'Save water at home too: turn off the tap while you brush your teeth.',
    grown:'Rather than pump fresh groundwater for every frac, many Permian operators now clean produced water just enough to use it again in the next frac. Texas researchers estimate about 5.2 million barrels a day were recycled this way in 2025, saving fresh water for people, farms and wildlife.',
    scene: () => today(),
    async run(E){
      gear(E, 'papa');
      await opener(E, 250, 'Clean It, Use It Again');
      await travel(E, 'TODAY', 'A water recycling site', permian() + station('st0', 450, '🧹', 'clean') + station('st1', 640, '🏗️', 'next frac') +
        `<path d="M500 330 H588" stroke="${C}" stroke-width="6" stroke-dasharray="10 8"/>` + barrelIcon('dirty', 400, 470, '#8D7B4A', 'used water'));
      await E.say('p_old');
      await E.say('a_reuse');
      await E.drag([{ id:'dirty', to:{ x:450, y:330 } }], 'a_clean');
      E.sfx.whoosh(); await tween(900, k => tf(E, 'dirty', `translate(${450 + k * 190} 330)`));
      show(E, 'dirty', false); E.sfx.cheer();
      await E.say('e_again');
      await E.say('p_save');
      await quiz(E, [['♻️', 'clean it and use it again'], ['🗑️', 'throw all of it away'], ['🏞️', 'dump it in a creek']], 0, 'a_quiz');
      await E.say('e_good');
      await tip(E);
      await finish(E, 'Water Recycler');
    }
  });

  /* ================= 251 Making New Water ================= */
  EPISODES.push({ n:251, season:21, title:'Making New Water', icon:'🚰', setting:'A water treatment test site',
    tip:'Only drink water a grown up says is safe, from the tap or a clean bottle.',
    grown:'Most produced water still goes into disposal wells. Texas researchers are testing how to remove the oil and salt and polish the rest into "new water." They estimate 10 million barrels a day treated this way would add about 420 million gallons a day of fresh water to West Texas. River discharge permits are still under review.',
    scene: () => today(),
    async run(E){
      gear(E, 'baba');
      await opener(E, 251, 'Making New Water');
      await travel(E, 'TODAY', 'A water treatment test site', permian() + station('s1', 410, '🛢️', 'take out oil') + station('s2', 560, '🧂', 'take out salt') + station('s3', 710, '✨', 'polish'));
      await E.say('b_toomuch');
      await E.say('a_steps');
      await E.tap('s1', 'a_oil'); E.sfx.bell();
      await E.tap('s2', 'a_salt'); E.sfx.bell();
      await E.tap('s3', 'a_polish'); E.sfx.cheer();
      await E.say('e_new');
      await E.say('b_test');
      await quiz(E, [['🧪', 'test it to be sure it is safe'], ['🙈', 'never check it'], ['🥤', 'drink it right away']], 0, 'a_quiz');
      await E.say('e_good');
      await tip(E);
      await finish(E, 'New Water Maker');
    }
  });

  /* ================= 252 New Water for the Next Generation ================= */
  const future = () => sky + `<rect y="560" width="900" height="440" fill="#E3C98F"/><path d="M0 560 H900" stroke="#C2A36B" stroke-width="6"/>` +
    `<g id="greenUp" opacity="0"><rect y="560" width="900" height="440" fill="#8CC56B"/><g fill="#5FA35A">${Array.from({length:14}, (_, i) => `<path d="M${30 + i * 64} 600 q-10 -26 0 -44 q10 18 0 44z"/>`).join('')}</g></g>` +
    `<g>${[['farm', 420, '🌾', 'farms'], ['grass', 540, '🌿', 'grassland'], ['river', 660, '🏞️', 'river'], ['lab', 780, '🔬', 'future labs']].map(([id, x, e, l]) => `<g id="${id}" transform="translate(${x} 470)"><circle r="40" fill="#FFF3BF" stroke="#C2A36B" stroke-width="4"/><text y="14" font-size="40" text-anchor="middle">${e}</text>${txt(0, 62, l, 15, '#5C3D24', 700)}</g>`).join('')}</g>` +
    `<g>${[0,1,2,3].map(i => `<g id="d${i}" transform="translate(${420 + i * 120} 300)"><path d="M0 -26 q22 28 0 46 q-22 -18 0 -46z" fill="#4DABF7" stroke="#1971C2" stroke-width="3"/></g>`).join('')}</g>${txt(450, 140, 'NEW WATER FOR THE NEXT GENERATION', 24, C, 700)}`;
  EPISODES.push({ n:252, season:21, title:'New Water, Next Generation', icon:'🌱', setting:'West Texas, tomorrow',
    tip:'Every drop counts. Fix drips, fill a cup, and tell a grown up about a leak.',
    grown:'Fracturing unlocked huge amounts of oil and gas, and with it one of the West\'s biggest water questions. Treated produced water could one day help rangeland, farms and rivers in dry country, if testing shows it is safe. Solving that is work for the next generation of engineers, scientists and fixers.',
    scene: () => today(),
    async run(E){
      gear(E, 'shivu');
      await opener(E, 252, 'New Water, Next Generation');
      await travel(E, '2040?', 'A peek at tomorrow', future());
      guest(E, 'papa', 560);
      await E.say('p_dry');
      await E.personOut('papa', 400);
      await E.say('a_where');
      await E.drag([{ id:'d0', to:{ x:420, y:470 } }, { id:'d1', to:{ x:540, y:470 } }, { id:'d2', to:{ x:660, y:470 } }, { id:'d3', to:{ x:780, y:470 } }], 'a_drops');
      [0,1,2,3].forEach(i => show(E, 'd' + i, false));
      ['farm', 'grass', 'river', 'lab'].forEach(id => { const c = E.node(id); const r = c && c.querySelector('circle'); if(r){ r.setAttribute('fill', '#B2F2BB'); r.setAttribute('stroke', '#2F9E44'); } });
      E.sfx.cheer();
      await tween(1200, k => { const g = E.node('greenUp'); if(g) g.setAttribute('opacity', k.toFixed(2)); });
      await E.say('s_green');
      await E.say('e_grow');
      await E.say('a_you');
      await tip(E);
      await finish(E, 'Water Fixer of Tomorrow');
    }
  });
})();
