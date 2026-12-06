/* Evan & Aama, Season 14: Inside Me (biology and the human body), hands-on: drag, slide and discover */
(function(){
  const EPISODES = window.EPISODES;
  const { hide, show, txt, tray, three, two } = window.S4H;
  const { crew, join, label } = window.SPY;
  const P = {"flower":[311,308],"tissue":[251,310],"dropRed":[109,264],"teddy":[283,333],"pillow":[343,275],"bandRed":[214,104],"zipbag":[285,275],"cup":[232,264],"wheel":[229,228],"sugar":[221,291],"sandwich":[307,264],"gearGreen":[233,234],"bPlank":[284,116],"cabbage":[288,291],"rice":[271,273],"foilBoat":[236,141],"bowl":[315,311],"router":[366,298],"kitGrey":[289,420],"basketball":[223,227],"basketRound":[420,290],"milkGlass":[212,270],"babyShoe":[181,290],"kitOrange":[257,420],"swab":[310,49],"salt":[165,295],"lemon":[278,213],"soapBlue":[277,253],"oil":[117,305],"bell":[169,315],"egg":[237,190],"bRed":[138,154],"wagonBody":[420,135],"pepper":[193,270],"foilBall":[150,148],"crate":[409,279],"ice":[204,240],"gearRed":[404,394],"butter":[313,142],"tennis":[217,220],"tablet":[278,350],"bouncy":[199,199],"glass":[246,302],"paste":[302,296],"balloon":[275,226],"lollipop":[177,317],"brush":[273,295],"dumbbell":[300,144],"gearBlue":[215,214],"bulb":[220,366],"envYellow":[245,185],"spoon":[297,235],"carrot":[99,344],"paperBall":[224,220],"jar":[186,303],"heart":[195,282],"basketSquare":[325,261],"rope":[320,300],"envBlue":[242,184],"bArch":[237,139],"gearYellow":[295,297],"popcorn":[223,224],"sticks":[166,349],"clay":[183,181],"pupSpot":[265,417],"dropBlue":[108,264],"feather":[269,299],"broccoli":[260,276],"clock":[249,343],"pupGold":[264,420],"soda":[209,278],"fan":[337,318],"tape":[309,221],"bPillar":[107,260],"yeast":[227,270],"eggHalf":[295,199],"sneaker":[346,232],"milk":[189,307],"bTri":[199,162],"bread":[270,282],"envRed":[282,225],"boneLeg":[111,340],"star":[163,157],"magnifier":[316,324],"boneArm":[98,336],"kernels":[282,263],"vinegar":[193,318],"banana":[296,284],"bYellow":[132,154],"soap":[284,191],"skull":[227,288],"grapes":[272,306],"stetho":[288,312],"penny":[120,104],"parachute":[258,138],"drumstick":[299,287],"box":[232,238],"wireBlue":[329,420],"cream":[177,320],"bandBlue":[219,133],"shoebox":[420,289],"battery":[318,108],"sand":[301,254],"laptop":[420,324],"pot":[354,276],"plate":[326,326],"motor":[268,336],"bandGreen":[221,129],"dishSoap":[165,307],"car":[420,176],"iceCream":[283,282],"choc":[172,169],"apple":[224,274],"envGreen":[248,182],"dropYellow":[109,263],"mcup":[327,268],"waterBottle":[148,350],"milkPlate":[276,276],"plane":[347,141],"wireRed":[349,384],"ribs":[268,284],"switch":[143,229]};
  const H = (name, w) => Math.round(w * P[name][1] / P[name][0]);
  const pic = (name, cx, cy, w) => { const h = H(name, w); return `<image href="props/${name}.webp" x="${cx - w/2}" y="${cy - h/2}" width="${w}" height="${h}"/>`; };
  const img = (id, name, cx, cy, w) => `<g id="${id}">${pic(name, cx, cy, w)}</g>`;
  const B = (name, w, bottom) => bottom - H(name, w) / 2;
  const tween = (ms, f) => new Promise(r => { const t0 = performance.now(); const s = now => { const k = Math.min(1, (now - t0) / ms); f(k); if(k < 1) requestAnimationFrame(s); else r(); }; requestAnimationFrame(s); });
  const ease = k => 1 - Math.pow(1 - k, 3);
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const fade = (E, id, v, ms) => { const n = E.node(id); if(!n) return; n.style.transition = `opacity ${(ms || 500)}ms`; n.style.opacity = v; };
  const tf = (E, id, t) => { const n = E.node(id); if(n) n.setAttribute('transform', t); };
  const TOP = 600;

  /* ---------- the body lab: a bright play clinic ---------- */
  function clinic(inner, opts){
    opts = opts || {};
    const dots = Array.from({length: 40}, (_, i) => `<circle cx="${(i * 97) % 900}" cy="${60 + (i * 53) % 220}" r="${6 + i % 3 * 3}" fill="#FFFFFF" opacity=".35"/>`).join('');
    return `<defs><linearGradient id="cWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CDB8F5"/><stop offset="1" stop-color="#EDE4FF"/></linearGradient>` +
      `<linearGradient id="cTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#D9DEE5"/></linearGradient></defs>` +
      `<rect width="900" height="1000" fill="url(#cWall)"/>${dots}` +
      /* height chart on the left wall */
      `<rect x="20" y="250" width="44" height="420" rx="10" fill="#FFFFFF" opacity=".8"/>${[0,1,2,3,4,5,6].map(i => `<rect x="20" y="${270 + i*56}" width="44" height="28" fill="${['#FF6B6B','#FFA94D','#FFD43B','#69DB7C','#4DABF7','#9775FA','#F783AC'][i]}" opacity=".8"/>`).join('')}` +
      /* a big wall panel behind the work area */
      `<rect x="340" y="250" width="560" height="350" rx="24" fill="#FFFFFF" opacity=".72"/>` +
      `<text x="860" y="300" font-size="40" text-anchor="middle">🩺</text>` +
      `<rect y="680" width="900" height="320" fill="#B9E4D8"/><path d="M0 680 H900" stroke="#8FCFBE" stroke-width="4"/>` +
      (opts.noBench ? '' : `<rect x="340" y="${TOP}" width="580" height="30" rx="6" fill="url(#cTop)"/><rect x="350" y="630" width="560" height="220" fill="#7AC4B0"/>` +
      [0,1,2].map(i => `<rect x="${362 + i*183}" y="642" width="170" height="196" rx="10" fill="#8FD3C1" stroke="#5FAF99" stroke-width="4"/><rect x="${437 + i*183}" y="660" width="20" height="10" rx="5" fill="#3F7F6E"/>`).join('')) +
      (inner || '');
  }
  const labCard = (n, title) => `<g id="labCard"><rect x="250" y="300" width="400" height="210" rx="22" fill="#FFFFFF" stroke="#7048E8" stroke-width="6"/>` +
    `<rect x="250" y="300" width="400" height="56" rx="22" fill="#7048E8"/><rect x="250" y="330" width="400" height="26" fill="#7048E8"/>` +
    txt(450, 340, '🔬 EXPERIMENT ' + n, 28, '#FFFFFF', 700) + txt(450, 425, title, 30, '#24324A', 700) + txt(450, 470, 'Inside Me', 20, '#7048E8', 600) + `</g>`;
  const tipCard = `<g id="tipCard"><circle cx="640" cy="420" r="92" fill="#FFF8D6" stroke="#FFC400" stroke-width="8"/><text x="640" y="452" font-size="88" text-anchor="middle">💡</text>` +
    `<rect x="530" y="522" width="220" height="44" rx="22" fill="#FFC400"/>${txt(640, 553, 'Body fact', 22, '#24324A', 700)}</g>`;
  const labBadge = (lbl) => `<g id="labBadge"><circle cx="450" cy="420" r="150" fill="#7048E8" opacity=".16"/>` +
    `<circle cx="450" cy="420" r="96" fill="#FFD43B" stroke="#B8860B" stroke-width="8"/><circle cx="450" cy="420" r="70" fill="#FFF3B0"/><text x="450" y="448" font-size="72" text-anchor="middle">❤️</text>` +
    `<rect x="230" y="560" width="440" height="56" rx="28" fill="#24324A"/>${txt(450, 597, 'LAB BADGE: ' + lbl, 22, '#FFD43B', 700)}</g>`;
  async function opener(E, n, title){ E.$('front').innerHTML = labCard(n, title); await E.say('title'); await E.say('case'); E.$('front').innerHTML = ''; }
  async function tip(E){ E.$('front').innerHTML = tipCard; E.sfx.beep(); await E.say('a_gadget'); E.$('front').innerHTML = ''; }
  async function finish(E, lbl){ await E.say('a_truth'); E.$('front').innerHTML = labBadge(lbl); E.sfx.cheer(); await E.say('a_badge'); E.$('front').innerHTML = ''; await E.say('a_super'); await E.say('a_tip'); }
  const card = (name, w, lbl) => `${pic(name, 38, 48, w)}${label(38, 112, lbl)}`;
  const emo = (e, lbl) => `<text x="38" y="66" font-size="44" text-anchor="middle">${e}</text>${label(38, 112, lbl)}`;
  const emo2 = (e, lbl) => `${txt(50, 74, e, 46, '#24324A', 700)}${txt(50, 118, lbl, 15, '#24324A', 700)}`;
  const pick3 = (E, id, ids, inners) => { E.$('front').innerHTML = tray(id, 380, 800, 300, 160, three(ids, inners)); };
  const pick2 = (E, id, ids, inners) => { E.$('front').innerHTML = tray(id, 380, 800, 300, 160, two(ids, inners)); };
  /* a soft white panel with a title, for body pictures */
  const panel = (x, y, w, h, title) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="#FFFFFF" stroke="#D9CCF7" stroke-width="4"/>${title ? txt(x + w/2, y + 34, title, 20, '#7048E8', 700) : ''}`;
  /* a friendly torso outline, centered on cx, from top y */
  const torso = (cx, y, fill) => `<path d="M${cx - 34} ${y} q34 -26 68 0 v22 q60 6 72 40 l10 200 q-10 30 -40 30 h-152 q-30 0 -40 -30 l10 -200 q12 -34 72 -40z" fill="${fill || '#FFE3CF'}" stroke="#E9B994" stroke-width="4"/>`;

  /* ================= 157 Thump Thump Heart ================= */
  const HT = { x:620, y:430 };
  EPISODES.push({ n:157, season:14, title:'Thump Thump Heart', icon:'❤️', setting:'Inside Me Lab',
    tip:'Play hard, then rest and drink water. If your chest ever hurts, tell a grown-up right away.',
    grown:'The heart is a muscle about the size of your child\'s fist. It squeezes about 80 to 120 times a minute in young children, pushing blood that carries oxygen around the body. Running and jumping make muscles need more oxygen, so the heart beats faster; resting lets it slow down.',
    scene: () => clinic(
      panel(400, 270, 440, 320, "Evan's heart") + `<g id="beatWave" style="opacity:.25"><path d="M420 540 h80 l14 -30 l14 60 l14 -40 l10 10 h290" stroke="#E53935" stroke-width="5" fill="none"/></g>` +
      `<g id="htG"><g id="htS">${pic('heart', HT.x, HT.y, 140)}</g></g>` +
      img('steth', 'stetho', 780, 330, 120)),
    async run(E){
      crew(E, 'orion');
      await opener(E, 157, 'Thump Thump Heart');
      await E.drag([{ id:'steth', to:{ x:285, y:700 }, tol:90 }], 'o_listen');
      let rate = 1.4, alive = true; const hs = E.node('htS');
      (async () => { while(alive && hs.isConnected){ E.tone(70, .12, 'sine', .35); await tween(140, k => hs.setAttribute('transform', `translate(${HT.x} ${HT.y}) scale(${(1 + .12 * Math.sin(k * Math.PI)).toFixed(3)}) translate(${-HT.x} ${-HT.y})`)); await sleep(1000 / rate - 140); } })();
      await E.say('e_thump');
      await tip(E);
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[85, 100], color:'#E53935', left:'rest', right:'jump!', onChange: v => { rate = 1.4 + v / 100 * 1.8; E.node('beatWave').style.opacity = .25 + v / 140; } }, 'o_jump');
      await E.say('e_fast');
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:100, goal:[0, 12], color:'#4DABF7', left:'rest', right:'jump!', onChange: v => { rate = 1.4 + v / 100 * 1.8; E.node('beatWave').style.opacity = .25 + v / 140; } }, 'o_rest');
      await E.say('e_slow');
      pick3(E, 'heartPick', ['hSleep', 'hSit', 'hJump'], [emo('😴', 'sleeping'), emo('🪑', 'sitting'), card('rope', 46, 'jumping')]);
      await E.choice(['hSleep', 'hSit', 'hJump'], 'hJump', 'o_which');
      E.$('front').innerHTML = ''; E.sfx.cheer();
      await E.say('o_yes');
      alive = false;
      await finish(E, 'Heart Helper');
    }
  });

  /* ================= 158 Big Breath ================= */
  const LG = { cx:620, y:300 };
  const lung = (id, cx, flip) => `<g id="${id}"><path d="M${cx} 395 c${flip * 20} -30 ${flip * 70} -30 ${flip * 85} 30 c${flip * 14} 55 ${flip * 10} 105 ${-flip * 15} 115 c${-flip * 30} 10 ${-flip * 60} 0 ${-flip * 70} -20 c${-flip * 6} -40 ${-flip * 6} -90 0 -125z" fill="#FF8FA3" stroke="#E05A78" stroke-width="4"/><path d="M${cx + flip * 20} 430 q${flip * 20} 20 ${flip * 10} 60" stroke="#E05A78" stroke-width="3" fill="none" opacity=".6"/></g>`;
  EPISODES.push({ n:158, season:14, title:'Big Breath', icon:'🫁', setting:'Inside Me Lab',
    tip:'Never put anything in your nose or mouth that is not food. Keep small things away from little ones.',
    grown:'When we breathe in, a dome shaped muscle under the lungs (the diaphragm) pulls down and the lungs fill with air like two spongy balloons. Oxygen from that air goes into the blood; carbon dioxide comes back out when we breathe out. Slow deep breaths can also help children calm down when they feel upset.',
    scene: () => clinic(
      panel(400, 270, 440, 320, 'Inside my chest') +
      `<path d="M${LG.cx} 320 v60 M${LG.cx} 380 q-20 0 -30 14 M${LG.cx} 380 q20 0 30 14" stroke="#E9B994" stroke-width="12" stroke-linecap="round" fill="none"/>` +
      `<g id="lungs">${lung('lL', LG.cx - 22, -1)}${lung('lR', LG.cx + 22, 1)}</g>` +
      `<path id="diaph" d="M500 560 q120 -40 240 0" stroke="#C2255C" stroke-width="8" fill="none" stroke-linecap="round"/>` +
      `<g id="puff" style="opacity:0">${[0,1,2].map(i => `<path d="M${330 + i*8} ${640 + i*12} q30 -10 60 0" stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('')}</g>` +
      img('fth', 'feather', 790, 330, 90)),
    async run(E){
      crew(E, 'himu');
      await opener(E, 158, 'Big Breath');
      await E.say('e_where');
      const breathe = v => { const k = v / 100; ['lL', 'lR'].forEach(id => tf(E, id, `translate(${LG.cx} 420) scale(${(.75 + .35 * k).toFixed(2)}) translate(${-LG.cx} -420)`));
        E.node('diaph').setAttribute('d', `M500 ${560 + k * 20} q120 ${(-40 + k * 40).toFixed(0)} 240 0`); };
      breathe(0);
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[88, 100], color:'#FF8FA3', left:'out', right:'breathe in', onChange: breathe }, 'h_in');
      await E.say('e_full');
      await tip(E);
      await E.drag([{ id:'fth', to:{ x:400, y:640 }, tol:90 }], 'h_feather');
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:100, goal:[0, 12], color:'#4DABF7', left:'breathe out', right:'in', onChange: v => { breathe(v); const k = 1 - v / 100; E.node('puff').style.opacity = k; tf(E, 'fth', `translate(${(40 * k).toFixed(0)} ${(-60 * k).toFixed(0)}) rotate(${(30 * k).toFixed(0)} 790 330)`); } }, 'h_out');
      E.sfx.whoosh();
      await E.say('e_float');
      pick3(E, 'airPick', ['aAir', 'aWater', 'aJuice'], [emo('💨', 'air'), card('cup', 34, 'water'), emo('🧃', 'juice')]);
      await E.choice(['aAir', 'aWater', 'aJuice'], 'aAir', 'h_which');
      E.$('front').innerHTML = ''; E.sfx.cheer();
      await E.say('h_yes');
      await finish(E, 'Breath Boss');
    }
  });

  /* ================= 159 Build a Skeleton ================= */
  const SK = { skull:[560, 320, 74], ribs:[560, 425, 104], armL:[488, 440, 34], armR:[632, 440, 34], legL:[536, 545, 34], legR:[584, 545, 34] };
  const ghost = (x, y, w, h, r) => `<rect x="${x - w/2}" y="${y - h/2}" width="${w}" height="${h}" rx="${r || 12}" fill="#EDE4FF" stroke="#B197FC" stroke-width="3" stroke-dasharray="8 6"/>`;
  EPISODES.push({ n:159, season:14, title:'Build a Skeleton', icon:'🦴', setting:'Inside Me Lab',
    tip:'Wear a helmet when you ride a bike or scooter. It protects your skull, the bone around your brain.',
    grown:'Adults have 206 bones; babies have closer to 300, and some fuse as they grow. Bones hold us up, let muscles move us, and protect soft organs: the skull guards the brain and the ribs form a cage around the heart and lungs. Milk, greens, sunshine and jumping help build strong bones.',
    scene: () => clinic(
      panel(400, 260, 330, 340, '') +
      ghost(SK.skull[0], SK.skull[1], 80, 96, 40) + ghost(SK.ribs[0], SK.ribs[1], 104, 110) + ghost(SK.armL[0], SK.armL[1], 34, 116) + ghost(SK.armR[0], SK.armR[1], 34, 116) + ghost(SK.legL[0], SK.legL[1], 34, 100) + ghost(SK.legR[0], SK.legR[1], 34, 100) +
      img('bSkull', 'skull', 800, 310, 74) + img('bRibs', 'ribs', 790, 445, 104) +
      img('bArmL', 'boneArm', 735, 545, 30) + img('bArmR', 'boneArm', 815, 560, 30) +
      `<g id="bLegL">${pic('boneLeg', 700, 330, 30)}</g><g id="bLegR">${pic('boneLeg', 705, 450, 30)}</g>` +
      `<g id="sparkle" style="opacity:0">${txt(560, 300, '✨', 40, '#FFD43B', 700)}</g>`),
    async run(E){
      crew(E, 'guru');
      await opener(E, 159, 'Build a Skeleton');
      await E.say('e_bones');
      await E.drag([
        { id:'bSkull', to:{ x:SK.skull[0], y:SK.skull[1] } }, { id:'bRibs', to:{ x:SK.ribs[0], y:SK.ribs[1] } },
        { id:'bArmL', to:{ x:SK.armL[0], y:SK.armL[1] } }, { id:'bArmR', to:{ x:SK.armR[0], y:SK.armR[1] } },
        { id:'bLegL', to:{ x:SK.legL[0], y:SK.legL[1] } }, { id:'bLegR', to:{ x:SK.legR[0], y:SK.legR[1] } }], 'g_drag');
      fade(E, 'sparkle', 1, 400); E.sfx.bell();
      await E.say('e_done');
      await tip(E);
      pick3(E, 'bonePick', ['pRibs', 'pSkull', 'pLeg'], [card('ribs', 52, 'ribs'), card('skull', 40, 'skull'), card('boneLeg', 14, 'leg bone')]);
      await E.choice(['pRibs', 'pSkull', 'pLeg'], 'pRibs', 'g_which');
      E.$('front').innerHTML = ''; E.sfx.cheer();
      await E.say('g_yes');
      await finish(E, 'Bone Builder');
    }
  });

  /* ================= 160 Muscle Power ================= */
  const EL = { x:560, y:470 };
  const armScene = () => clinic(
    panel(400, 270, 440, 320, 'My arm') +
    `<rect x="${EL.x - 160}" y="${EL.y - 26}" width="170" height="52" rx="26" fill="#FFE3CF" stroke="#E9B994" stroke-width="4"/>` +
    `<ellipse id="bicep" cx="${EL.x - 80}" cy="${EL.y - 26}" rx="54" ry="14" fill="#FF8787" stroke="#E03131" stroke-width="3"/>` +
    `<g id="fore"><rect x="${EL.x - 8}" y="${EL.y - 22}" width="160" height="44" rx="22" fill="#FFE3CF" stroke="#E9B994" stroke-width="4"/><circle cx="${EL.x + 160}" cy="${EL.y}" r="30" fill="#FFE3CF" stroke="#E9B994" stroke-width="4"/>` +
    `<g id="heldBell" style="opacity:0">${pic('dumbbell', EL.x + 160, EL.y, 110)}</g></g>` +
    `<circle cx="${EL.x}" cy="${EL.y}" r="9" fill="#E9B994"/>` +
    img('dbell', 'dumbbell', 790, 340, 110));
  EPISODES.push({ n:160, season:14, title:'Muscle Power', icon:'💪', setting:'Inside Me Lab',
    tip:'Lift only what is easy for you, and ask a grown-up before using any real weights.',
    grown:'Muscles move bones by pulling. When the biceps on the front of the upper arm shortens, it pulls the forearm up and bends the elbow; another muscle on the back pulls it straight again. Muscles grow stronger with play: climbing, swinging, carrying, swimming. Young children need active play, not weights.',
    scene: armScene,
    async run(E){
      crew(E, 'baba');
      await opener(E, 160, 'Muscle Power');
      await E.drag([{ id:'dbell', to:{ x:EL.x + 160, y:EL.y }, tol:90 }], 'b_hand');
      hide(E, 'dbell'); fade(E, 'heldBell', 1, 100);
      await E.say('e_heavy');
      const bend = v => { const k = v / 100; tf(E, 'fore', `rotate(${(-110 * k).toFixed(0)} ${EL.x} ${EL.y})`); const b = E.node('bicep'); b.setAttribute('ry', (14 + 26 * k).toFixed(0)); b.setAttribute('rx', (54 - 10 * k).toFixed(0)); b.setAttribute('cy', (EL.y - 26 - 14 * k).toFixed(0)); };
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[85, 100], color:'#E03131', left:'down', right:'lift!', onChange: bend }, 'b_lift');
      E.sfx.bell();
      await E.say('e_bulge');
      await tip(E);
      pick3(E, 'musPick', ['mMuscle', 'mSkin', 'mHair'], [emo('💪', 'muscles'), emo('🖐️', 'skin'), emo('💇', 'hair')]);
      await E.choice(['mMuscle', 'mSkin', 'mHair'], 'mMuscle', 'b_which');
      E.$('front').innerHTML = ''; E.sfx.cheer();
      await E.say('b_yes');
      await finish(E, 'Muscle Mover');
    }
  });

  /* ================= 161 Five Senses ================= */
  const SN = [['👁️', 'see', 430], ['👂', 'hear', 530], ['👃', 'smell', 630], ['👅', 'taste', 730], ['✋', 'touch', 830]];
  const senseScene = () => clinic(
    SN.map(([e, l, x]) => `<circle cx="${x}" cy="300" r="42" fill="#FFFFFF" stroke="#9775FA" stroke-width="4"/><text x="${x}" y="316" font-size="44" text-anchor="middle">${e}</text>${txt(x, 365, l, 18, '#5F3DC4', 700)}`).join('') +
    img('sMag', 'magnifier', 440, 500, 80) + img('sBell', 'bell', 535, 520, 46) + img('sFlower', 'flower', 630, 520, 86) + img('sApple', 'apple', 730, 525, 70) + img('sTeddy', 'teddy', 830, 515, 84));
  EPISODES.push({ n:161, season:14, title:'Five Senses', icon:'👃', setting:'Inside Me Lab',
    tip:'Only taste food a grown-up gives you, and never touch anything hot or sharp to find out.',
    grown:'Our senses are how the brain learns about the world: eyes see light, ears catch sound waves, the nose sniffs tiny floating bits of smell, the tongue tastes, and skin feels touch, heat and pain. Smell is a big part of what we call taste.',
    scene: senseScene,
    async run(E){
      crew(E, 'myra');
      await opener(E, 161, 'Five Senses');
      await E.drag([
        { id:'sMag', to:{ x:SN[0][2], y:300 } }, { id:'sBell', to:{ x:SN[1][2], y:300 }, onPlace: async () => { E.tone(1320, .5, 'sine', .25); } },
        { id:'sFlower', to:{ x:SN[2][2], y:300 } }, { id:'sApple', to:{ x:SN[3][2], y:300 } }, { id:'sTeddy', to:{ x:SN[4][2], y:300 } }], 'm_drag');
      E.sfx.bell();
      await E.say('e_all');
      await tip(E);
      pick3(E, 'sensePick', ['snHear', 'snSee', 'snTaste'], [emo('👂', 'hearing'), emo('👁️', 'seeing'), emo('👅', 'tasting')]);
      await E.choice(['snHear', 'snSee', 'snTaste'], 'snHear', 'm_which');
      E.$('front').innerHTML = ''; E.sfx.cheer();
      await E.say('m_yes');
      await finish(E, 'Super Senses');
    }
  });

  /* ================= 162 Rainbow Plate ================= */
  const PLT = { x:560, y:450, w:250 };
  const plateScene = () => clinic(
    pic('plate', PLT.x, PLT.y, PLT.w) +
    txt(PLT.x - 56, PLT.y - 40, 'veggies', 14, '#2B8A3E', 700) + txt(PLT.x + 56, PLT.y - 40, 'grains', 14, '#E67700', 700) + txt(PLT.x, PLT.y + 84, 'protein', 14, '#C2255C', 700) +
    img('fBroc', 'broccoli', 770, 300, 70) + img('fRice', 'rice', 815, 420, 70) + img('fChick', 'drumstick', 735, 440, 76) + img('fCarrot', 'carrot', 700, 320, 28) +
    `<g>${pic('milkGlass', 440, B('milkGlass', 58, TOP), 58)}</g>` +
    `<g opacity=".95">${pic('lollipop', 830, B('lollipop', 34, TOP - 6), 34)}${txt(830, 588, 'sometimes', 13, '#5F3DC4', 700)}</g>`);
  EPISODES.push({ n:162, season:14, title:'Rainbow Plate', icon:'🥦', setting:'Inside Me Lab',
    tip:'Wash fruit and veggies before eating, and sit down to eat so food goes down the right way.',
    grown:'Different foods do different jobs: vegetables and fruit bring vitamins and fiber, grains give energy, and protein foods like chicken, beans, eggs and fish help build muscles. A colorful plate is an easy way to get a mix. Treats are fine sometimes. Call them growing foods and sometimes foods, not good or bad.',
    scene: plateScene,
    async run(E){
      crew(E, 'veena');
      await opener(E, 162, 'Rainbow Plate');
      await E.drag([
        { id:'fBroc', to:{ x:PLT.x - 60, y:PLT.y - 2 } }, { id:'fCarrot', to:{ x:PLT.x - 22, y:PLT.y - 6 } },
        { id:'fRice', to:{ x:PLT.x + 58, y:PLT.y - 2 } }, { id:'fChick', to:{ x:PLT.x, y:PLT.y + 52 } }], 'v_drag');
      E.sfx.bell();
      await E.say('e_rainbow');
      await tip(E);
      pick3(E, 'platePick', ['plRain', 'plCandy', 'plOne'], [emo('🌈', 'many colors'), card('lollipop', 20, 'only candy'), card('rice', 40, 'only rice')]);
      await E.choice(['plRain', 'plCandy', 'plOne'], 'plRain', 'v_which');
      E.$('front').innerHTML = ''; E.sfx.cheer();
      await E.say('v_yes');
      await finish(E, 'Rainbow Eater');
    }
  });

  /* ================= 163 The Food Trip ================= */
  const TR = { cx:620, top:300 };
  const STOPS = [[620, 330, 'mouth'], [620, 400, 'food tube'], [600, 460, 'stomach'], [620, 545, 'intestines']];
  const tripScene = () => clinic(
    panel(400, 270, 440, 320, '') +
    `<circle cx="${TR.cx}" cy="316" r="34" fill="#FFE3CF" stroke="#E9B994" stroke-width="4"/><path d="M${TR.cx - 14} 326 q14 12 28 0" stroke="#C2255C" stroke-width="4" fill="none"/>` +
    `<path d="M${TR.cx} 350 v80" stroke="#FFA8A8" stroke-width="16" stroke-linecap="round"/>` +
    `<path d="M${TR.cx} 430 q-60 0 -54 40 q8 34 60 22 q36 -8 30 -44 q-6 -22 -36 -18z" fill="#FF8FA3" stroke="#E05A78" stroke-width="4"/>` +
    `<path d="M${TR.cx - 50} 510 q50 -16 100 0 q20 20 0 34 q-50 14 -100 0 q-20 18 0 34 q50 14 100 0" stroke="#FFB4A2" stroke-width="16" fill="none" stroke-linecap="round"/>` +
    STOPS.map(([x, y, l], i) => txt(x + (i % 2 ? -150 : 150), y + 6, l, 16, '#5F3DC4', 700)).join('') +
    `<g id="bite" style="opacity:0"><circle id="biteC" cx="${STOPS[0][0]}" cy="${STOPS[0][1]}" r="12" fill="#C98E5B" stroke="#8A5A33" stroke-width="3"/></g>` +
    img('sand', 'sandwich', 800, 330, 100));
  EPISODES.push({ n:163, season:14, title:'The Food Trip', icon:'🥪', setting:'Inside Me Lab',
    tip:'Chew slowly and sit down while you eat. Small bites are safer bites.',
    grown:'Digestion starts in the mouth, where teeth and saliva break food into small soft pieces. Swallowing sends it down the esophagus (food tube) to the stomach, which churns it with strong juices. Then the long, coiled small intestine soaks the useful nutrients into the blood. The rest leaves later as poop.',
    scene: tripScene,
    async run(E){
      crew(E, 'guru');
      await opener(E, 163, 'The Food Trip');
      await E.drag([{ id:'sand', to:{ x:STOPS[0][0], y:STOPS[0][1] - 10 }, onPlace: async () => { hide(E, 'sand'); E.sfx.snap(); fade(E, 'bite', 1, 200); } }], 'g_bite');
      await E.say('e_chomp');
      const c = E.node('biteC');
      const go = v => { const k = v / 100 * (STOPS.length - 1), i = Math.min(STOPS.length - 2, Math.floor(k)), f = k - i;
        c.setAttribute('cx', (STOPS[i][0] + (STOPS[i + 1][0] - STOPS[i][0]) * f).toFixed(0)); c.setAttribute('cy', (STOPS[i][1] + (STOPS[i + 1][1] - STOPS[i][1]) * f).toFixed(0)); c.setAttribute('r', (12 - 5 * v / 100).toFixed(1)); };
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[92, 100], color:'#E05A78', left:'mouth', right:'tummy', onChange: go }, 'g_slide');
      E.sfx.glug();
      await E.say('e_trip');
      await tip(E);
      pick3(E, 'tripPick', ['tStom', 'tFoot', 'tHead'], [emo('🫃', 'stomach'), emo('🦶', 'foot'), emo('🧠', 'brain')]);
      await E.choice(['tStom', 'tFoot', 'tHead'], 'tStom', 'g_which');
      E.$('front').innerHTML = ''; E.sfx.cheer();
      await E.say('g_yes');
      await finish(E, 'Food Explorer');
    }
  });

  /* ================= 164 Sparkly Teeth ================= */
  const TH = Array.from({length: 6}, (_, i) => [470 + i * 60, 400]);
  const toothScene = () => clinic(
    panel(400, 270, 440, 320, 'My teeth') +
    `<path d="M440 360 q180 -50 360 0 v24 h-360z" fill="#F783AC"/><path d="M440 470 q180 50 360 0 v-24 h-360z" fill="#F783AC"/>` +
    TH.map(([x, y]) => `<rect x="${x - 25}" y="${y - 36}" width="50" height="56" rx="14" fill="#FFFFFF" stroke="#DEE2E6" stroke-width="3"/><rect x="${x - 25}" y="${y + 28}" width="50" height="48" rx="14" fill="#FFFFFF" stroke="#DEE2E6" stroke-width="3"/>`).join('') +
    TH.map(([x, y], i) => `<g id="bug${i}"><circle cx="${x - 6}" cy="${y - 4 + (i % 2) * 50}" r="11" fill="#94D82D" stroke="#5C940D" stroke-width="2"/><circle cx="${x - 9}" cy="${y - 6 + (i % 2) * 50}" r="2.4" fill="#24324A"/><circle cx="${x - 2}" cy="${y - 6 + (i % 2) * 50}" r="2.4" fill="#24324A"/></g>`).join('') +
    `<g id="foam" style="opacity:0">${Array.from({length: 14}, (_, i) => `<circle cx="${450 + i * 26}" cy="${410 + (i % 3) * 10}" r="${8 + i % 3 * 3}" fill="#FFFFFF" stroke="#C5F6FA"/>`).join('')}</g>` +
    `<g id="brushG"><g id="brushPaste" style="opacity:0"><rect x="760" y="520" width="34" height="14" rx="7" fill="#96F2D7"/></g>${pic('brush', 780, 540, 100)}</g>` +
    img('paste', 'paste', 790, 330, 90) + `<g id="clk" style="opacity:0">${pic('clock', 455, 545, 70)}</g>`);
  EPISODES.push({ n:164, season:14, title:'Sparkly Teeth', icon:'🪥', setting:'Inside Me Lab',
    tip:'Brush two times a day for two minutes, and use only a tiny smear of toothpaste.',
    grown:'Sticky bits of food feed germs on teeth, and those germs make acid that can cause holes called cavities. Brushing twice a day for two minutes with fluoride toothpaste sweeps them away. Use a rice grain smear of toothpaste under age 3 and a pea size from 3 to 6, and help them brush until about age 7.',
    scene: toothScene,
    async run(E){
      crew(E, 'orion');
      await opener(E, 164, 'Sparkly Teeth');
      await E.say('e_bugs');
      await E.drag([{ id:'paste', to:{ x:780, y:500 }, onPlace: async () => { hide(E, 'paste'); fade(E, 'brushPaste', 1, 300); } }], 'o_paste');
      await E.drag([{ id:'brushG', to:{ x:620, y:440 }, tol:90 }], 'o_brush');
      fade(E, 'clk', 1, 400);
      let gone = 0;
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[92, 100], color:'#22B8CF', left:'start', right:'2 minutes', onChange: v => {
        const n = E.node('brushG'); const base = n.getAttribute('transform') || ''; const m = base.replace(/ rotate\(.*$/, '');
        n.setAttribute('transform', `${m} rotate(${(Math.sin(v) * 8).toFixed(1)} 780 540)`); fade(E, 'foam', Math.min(1, v / 40), 60);
        const want = Math.floor(v / 16); while(gone < Math.min(want, 6)){ const g = E.node('bug' + gone++); g.style.transition = 'opacity .4s, transform .4s'; g.style.opacity = 0; E.sfx.pop(); } } }, 'o_scrub');
      for(; gone < 6; gone++) E.node('bug' + gone).style.opacity = 0;
      fade(E, 'foam', 0, 600); E.sfx.bell();
      await E.say('e_shiny');
      await tip(E);
      pick3(E, 'brushPick', ['b2', 'b10s', 'bNever'], [card('clock', 40, '2 minutes'), emo('⚡', '10 seconds'), emo('🚫', 'never')]);
      await E.choice(['b2', 'b10s', 'bNever'], 'b2', 'o_which');
      E.$('front').innerHTML = ''; E.sfx.cheer();
      await E.say('o_yes');
      await finish(E, 'Sparkle Smile');
    }
  });

  /* ================= 165 Germ Busters ================= */
  const HD = { x:600, y:430 };
  const hand = (x, y, flip) => `<path d="M${x} ${y + 70} v-60 q0 -14 12 -14 q12 0 12 14 v-46 q0 -14 12 -14 q12 0 12 14 v40 q0 -14 12 -14 q12 0 12 14 v14 q0 -14 12 -14 q12 0 12 14 v60 q0 50 -50 50 h-12 q-50 0 -50 -50z" fill="#FFE3CF" stroke="#E9B994" stroke-width="4" transform="${flip ? `translate(${2 * x + 110} 0) scale(-1 1)` : ''}"/>`;
  const germScene = () => clinic(
    panel(400, 270, 440, 320, 'My hands') + `<text x="535" y="520" font-size="150" text-anchor="middle">🤚</text><text x="705" y="520" font-size="150" text-anchor="middle">✋</text>` +
    `<g id="germs">${Array.from({length: 12}, (_, i) => `<g id="g${i}"><circle cx="${490 + (i * 41) % 240}" cy="${400 + (i * 29) % 90}" r="9" fill="${['#94D82D','#B197FC','#FFA94D'][i % 3]}" stroke="#5C940D" stroke-width="1.5"/><circle cx="${487 + (i * 41) % 240}" cy="${398 + (i * 29) % 90}" r="1.8" fill="#24324A"/><circle cx="${493 + (i * 41) % 240}" cy="${398 + (i * 29) % 90}" r="1.8" fill="#24324A"/></g>`).join('')}</g>` +
    `<g id="suds" style="opacity:0">${Array.from({length: 18}, (_, i) => `<circle cx="${480 + (i * 37) % 260}" cy="${400 + (i * 23) % 110}" r="${9 + i % 4 * 4}" fill="#FFFFFF" stroke="#A5D8FF" stroke-width="2" opacity=".9"/>`).join('')}</g>` +
    `<g id="rinse" style="opacity:0">${[0,1,2,3,4].map(i => `<path d="M${500 + i * 50} 300 v60" stroke="#4DABF7" stroke-width="6" stroke-linecap="round" stroke-dasharray="10 10"/>`).join('')}</g>` +
    img('soapB', 'soapBlue', 790, 330, 90) + img('cupW', 'cup', 830, 470, 64));
  EPISODES.push({ n:165, season:14, title:'Germ Busters', icon:'🧼', setting:'Inside Me Lab',
    tip:'Sneeze or cough into your elbow or a tissue, then wash your hands.',
    grown:'Germs are living things far too small to see. Some make us sick, and hands carry them to our eyes, nose and mouth. Soap breaks germs apart and lifts them off skin so water can rinse them away; scrubbing for about 20 seconds (two rounds of Happy Birthday) is what makes it work. Wash before eating and after the bathroom.',
    scene: germScene,
    async run(E){
      crew(E, 'himu');
      await opener(E, 165, 'Germ Busters');
      await E.say('e_see');
      await E.drag([{ id:'soapB', to:{ x:HD.x, y:HD.y } }], 'h_soap');
      hide(E, 'soapB');
      let gone = 0;
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[92, 100], color:'#4DABF7', left:'start', right:'20 seconds', onChange: v => { fade(E, 'suds', Math.min(1, v / 30), 60);
        const want = Math.floor(v / 8); while(gone < Math.min(want, 12)){ fade(E, 'g' + gone++, 0, 300); } } }, 'h_scrub');
      for(; gone < 12; gone++) fade(E, 'g' + gone, 0, 200);
      await E.drag([{ id:'cupW', to:{ x:HD.x, y:310 }, onPlace: async () => { hide(E, 'cupW'); fade(E, 'rinse', 1, 300); E.sfx.drip(); await sleep(900); fade(E, 'suds', 0, 700); await sleep(700); fade(E, 'rinse', 0, 300); } }], 'h_rinse');
      E.sfx.bell();
      await E.say('e_clean');
      await tip(E);
      pick3(E, 'sneezePick', ['zElbow', 'zHand', 'zFriend'], [emo('💪', 'my elbow'), emo('✋', 'my hand'), emo('🧒', 'at a friend')]);
      await E.choice(['zElbow', 'zHand', 'zFriend'], 'zElbow', 'h_which');
      E.$('front').innerHTML = ''; E.sfx.cheer();
      await E.say('h_yes');
      await finish(E, 'Germ Buster');
    }
  });

  /* ================= 166 Sleep Recharge ================= */
  const BED = { x:600, y:520 };
  const sleepScene = () => clinic(
    `<g id="night" style="opacity:0"><rect x="340" y="250" width="560" height="350" rx="24" fill="#1B2A55"/>${Array.from({length: 14}, (_, i) => `<circle cx="${370 + (i * 71) % 500}" cy="${270 + (i * 37) % 120}" r="${2 + i % 3}" fill="#FFF3B0"/>`).join('')}<circle cx="820" cy="300" r="30" fill="#FFF3B0"/><circle cx="834" cy="292" r="26" fill="#1B2A55"/></g>` +
    `<rect x="${BED.x - 170}" y="${BED.y - 10}" width="340" height="60" rx="16" fill="#748FFC"/><rect x="${BED.x - 180}" y="${BED.y - 70}" width="24" height="150" rx="10" fill="#5C7CFA"/><rect x="${BED.x + 156}" y="${BED.y - 30}" width="24" height="110" rx="10" fill="#5C7CFA"/>` +
    `<rect x="${BED.x - 150}" y="${BED.y - 24}" width="300" height="24" rx="10" fill="#E5DBFF"/>` +
    `<g id="batt"><rect x="400" y="290" width="110" height="52" rx="10" fill="#FFFFFF" stroke="#24324A" stroke-width="4"/><rect x="510" y="304" width="10" height="24" rx="3" fill="#24324A"/><rect id="battFill" x="406" y="296" width="20" height="40" rx="6" fill="#FA5252"/>${txt(455, 372, 'Evan energy', 16, '#24324A', 700)}</g>` +
    img('pil', 'pillow', 790, 330, 110) + img('ted', 'teddy', 820, 470, 80) + `<g id="zz" style="opacity:0">${txt(600, 420, 'z z Z', 34, '#FFFFFF', 700)}</g>`, { noBench:true });
  EPISODES.push({ n:166, season:14, title:'Sleep Recharge', icon:'😴', setting:'Inside Me Lab',
    tip:'Screens off before bed. A dark, quiet room helps your body sleep.',
    grown:'Sleep is when the body does its repair work: growth hormone is released, muscles recover, and the brain sorts and stores what was learned that day. Ages 3 to 5 need about 10 to 13 hours a day including naps; ages 6 to 12 about 9 to 12. A steady bedtime routine helps.',
    scene: sleepScene,
    async run(E){
      crew(E, 'baba');
      await opener(E, 166, 'Sleep Recharge');
      await E.say('e_tired');
      await E.drag([{ id:'pil', to:{ x:BED.x - 100, y:BED.y - 40 } }, { id:'ted', to:{ x:BED.x + 40, y:BED.y - 44 } }], 'b_bed');
      await tip(E);
      const f = E.node('battFill');
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[92, 100], color:'#5C7CFA', left:'bedtime', right:'morning', onChange: v => {
        const k = v / 100, night = Math.sin(k * Math.PI); E.node('night').style.opacity = night; E.node('zz').style.opacity = night;
        f.setAttribute('width', (20 + 78 * k).toFixed(0)); f.setAttribute('fill', k < .35 ? '#FA5252' : k < .7 ? '#FFD43B' : '#40C057'); } }, 'b_night');
      E.sfx.bell();
      await E.say('e_full');
      pick3(E, 'sleepPick', ['slSleep', 'slTV', 'slCandy'], [card('pillow', 56, 'sleeping'), emo('📺', 'watching TV'), card('lollipop', 20, 'eating candy')]);
      await E.choice(['slSleep', 'slTV', 'slCandy'], 'slSleep', 'b_which');
      E.$('front').innerHTML = ''; E.sfx.cheer();
      await E.say('b_yes');
      await finish(E, 'Super Sleeper');
    }
  });

  /* ================= 167 Growing Up ================= */
  const growScene = () => clinic(
    panel(400, 270, 440, 320, '') +
    `<rect x="440" y="290" width="30" height="290" rx="6" fill="#FFD43B" stroke="#E67700" stroke-width="3"/>${Array.from({length: 13}, (_, i) => `<path d="M440 ${570 - i * 22} h${i % 2 ? 10 : 18}" stroke="#24324A" stroke-width="2"/>`).join('')}` +
    `<g id="kid"><g id="kidS"><circle cx="560" cy="494" r="15" fill="#FFE3CF" stroke="#E9B994" stroke-width="3"/><rect x="549" y="510" width="22" height="40" rx="9" fill="#4DABF7"/><rect x="550" y="548" width="8" height="32" rx="4" fill="#364FC7"/><rect x="562" y="548" width="8" height="32" rx="4" fill="#364FC7"/></g></g>` +
    `<path id="mark" d="M470 479 h70" stroke="#E03131" stroke-width="4" stroke-dasharray="8 5"/>` +
    `<g id="ages">${txt(560, 610, 'baby', 18, '#5F3DC4', 700)}</g>` +
    img('shoeS', 'babyShoe', 760, 330, 50) + img('shoeB', 'sneaker', 800, 470, 120) +
    `<rect x="650" y="${TOP - 70}" width="70" height="60" rx="10" fill="none" stroke="#B197FC" stroke-width="3" stroke-dasharray="6 5"/>${txt(685, TOP + 22, 'then', 15, '#5F3DC4', 700)}` +
    `<rect x="730" y="${TOP - 70}" width="140" height="60" rx="10" fill="none" stroke="#B197FC" stroke-width="3" stroke-dasharray="6 5"/>${txt(800, TOP + 22, 'now', 15, '#5F3DC4', 700)}`);
  EPISODES.push({ n:167, season:14, title:'Growing Up', icon:'📏', setting:'Inside Me Lab',
    tip:'Everybody grows at their own speed. Every size is a great size.',
    grown:'Children grow fastest as babies (about 25 cm or 10 inches in the first year), then more slowly, around 5 to 7 cm (2 to 3 inches) a year through early childhood. Food, play and sleep support growth, but every child has their own normal pace.',
    scene: growScene,
    async run(E){
      crew(E, 'myra');
      await opener(E, 167, 'Growing Up');
      await E.drag([{ id:'shoeS', to:{ x:685, y:TOP - 40 } }, { id:'shoeB', to:{ x:800, y:TOP - 40 } }], 'm_shoes');
      await E.say('e_tiny');
      await tip(E);
      const ag = E.node('ages').querySelector('text');
      await E.slider({ x:380, y:745, w:230, min:0, max:100, value:0, goal:[92, 100], color:'#FFB020', left:'baby', right:'big kid', onChange: v => {
        const k = v / 100, s = 1 + 1.6 * k; tf(E, 'kidS', `translate(560 580) scale(${s.toFixed(2)}) translate(-560 -580)`);
        E.node('mark').setAttribute('d', `M470 ${(580 - 101 * s).toFixed(0)} h70`); ag.textContent = k < .25 ? 'baby' : k < .5 ? 'toddler' : k < .8 ? 'kid' : 'big kid'; } }, 'm_grow');
      E.sfx.bell();
      await E.say('e_tall');
      pick3(E, 'growPick', ['gAll', 'gCandy', 'gScreen'], [`<text x="38" y="40" font-size="24" text-anchor="middle">🥦😴</text><text x="38" y="72" font-size="24" text-anchor="middle">⚽</text>${label(38, 112, 'food, sleep, play')}`, card('lollipop', 20, 'candy'), emo('📱', 'screens')]);
      await E.choice(['gAll', 'gCandy', 'gScreen'], 'gAll', 'm_which');
      E.$('front').innerHTML = ''; E.sfx.cheer();
      await E.say('m_yes');
      await finish(E, 'Growing Strong');
    }
  });

  /* ================= 168 Healthy Hero Day ================= */
  const DAY = [['sun', '☀️', 430, 'apple'], ['play', '⚽', 525, 'rope'], ['wash', '🫧', 620, 'soapBlue'], ['brush', '🪥', 715, 'brush'], ['sleep', '🌙', 810, 'pillow']];
  const dayScene = () => clinic(
    `<rect x="370" y="270" width="500" height="120" rx="24" fill="#FFFFFF" stroke="#D9CCF7" stroke-width="4"/>` +
    DAY.map(([l, e, x]) => `<circle cx="${x}" cy="330" r="40" fill="#F3F0FF" stroke="#B197FC" stroke-width="3" stroke-dasharray="7 5"/><text x="${x}" y="292" font-size="22" text-anchor="middle">${e}</text>${txt(x, 410, ({sun:'eat', play:'play', wash:'wash', brush:'brush', sleep:'sleep'})[l], 16, '#5F3DC4', 700)}`).join('') +
    img('dApple', 'apple', 450, 520, 64) + img('dRope', 'rope', 545, 520, 78) + img('dSoap', 'soapBlue', 640, 525, 74) + img('dBrush', 'brush', 730, 520, 70) + img('dPillow', 'pillow', 805, 525, 76) +
    `<g id="stars" style="opacity:0">${pic('star', 630, 470, 90)}</g>`);
  EPISODES.push({ n:168, season:14, title:'Healthy Hero Day', icon:'⭐', setting:'Inside Me Lab',
    tip:'Your body is yours. Tell a grown-up you trust if something hurts or feels wrong.',
    grown:'This finale ties the season together: a colorful plate, active play, handwashing, toothbrushing and a good night of sleep are the daily habits that keep a young body running well. Children copy the grown-ups around them, so doing these habits together works best.',
    scene: dayScene,
    async run(E){
      crew(E, 'veena');
      await opener(E, 168, 'Healthy Hero Day');
      await E.drag([
        { id:'dApple', to:{ x:DAY[0][2], y:340 } }, { id:'dRope', to:{ x:DAY[1][2], y:340 } }, { id:'dSoap', to:{ x:DAY[2][2], y:340 } },
        { id:'dBrush', to:{ x:DAY[3][2], y:340 } }, { id:'dPillow', to:{ x:DAY[4][2], y:340 } }], 'v_drag');
      fade(E, 'stars', 1, 500); E.sfx.bell();
      await E.say('e_hero');
      await tip(E);
      pick3(E, 'heroPick', ['hAll', 'hNone', 'hOne'], [emo('🌟', 'all of them'), emo('🚫', 'none'), card('apple', 34, 'just apples')]);
      await E.choice(['hAll', 'hNone', 'hOne'], 'hAll', 'v_which');
      E.$('front').innerHTML = ''; E.sfx.cheer();
      await E.say('v_yes');
      join(E, 'orion', 470); join(E, 'himu', 570);
      await finish(E, 'Body Boss');
    }
  });
})();
