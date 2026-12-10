/* Evan & Aama game engine */
(function(){
  const $ = id => document.getElementById(id);
  /* anonymous health counts: no cookies, no IDs, no personal data. Event names only. */
  const T = (() => {
    const q = [], sent = {}; let errs = 0;
    function flush(){ if(!window.goatcounter || !window.goatcounter.count) return false; while(q.length){ const p = q.shift(); try{ window.goatcounter.count({ path: p, title: p, event: true }); }catch(e){} } return true; }
    let tries = 0; const iv = window.setInterval(() => { if(flush() || ++tries > 30) window.clearInterval(iv); }, 1000);
    function hit(p){ if(window.__noCount || /^(localhost|127\.|file)/.test(location.hostname || 'file')) return; q.push(p); flush(); }
    return {
      hit,
      once(p){ if(sent[p]) return; sent[p] = 1; hit(p); },
      err(p){ if(errs >= 5) return; errs++; this.once(p); }
    };
  })();
  const clean = m => String(m || 'unknown').replace(/https?:\/\/\S+/g, '').replace(/[^\w .:()-]/g, '').trim().slice(0, 60);
  window.addEventListener('error', ev => T.err('error-' + (S && S.ep || 'menu') + '-' + clean(ev.message)));
  window.addEventListener('unhandledrejection', ev => { const r = ev.reason; if(r && r.name === 'AbortError') return; T.err('error-' + (S && S.ep || 'menu') + '-' + clean(r && r.message || r)); });
  /* pausable timers: every wait, line and tap timer in the game runs on this clock */
  const PT = (() => {
    const _st = window.setTimeout.bind(window), _ct = window.clearTimeout.bind(window);
    let paused = false, seq = 0; const tm = new Map();
    function arm(id){ const o = tm.get(id); o.start = performance.now(); o.h = _st(() => { tm.delete(id); o.fn(); }, o.left); }
    return {
      get paused(){ return paused; },
      set(fn, ms){ const id = ++seq; tm.set(id, { fn, left: Math.max(0, +ms || 0) }); if(!paused) arm(id); return id; },
      every(fn, ms){ const id = ++seq; const o = { left: ms }; o.fn = () => { tm.set(id, o); o.left = ms; if(!paused) arm(id); fn(); }; tm.set(id, o); if(!paused) arm(id); return id; },
      clear(id){ const o = tm.get(id); if(o){ _ct(o.h); tm.delete(id); } },
      pause(){ if(paused) return; paused = true; const now = performance.now(); tm.forEach(o => { _ct(o.h); o.left = Math.max(0, o.left - (now - o.start)); }); },
      resume(){ if(!paused) return; paused = false; [...tm.keys()].forEach(arm); }
    };
  })();
  const setTimeout = PT.set, clearTimeout = PT.clear, setInterval = PT.every, clearInterval = PT.clear;
  const NS = 'http://www.w3.org/2000/svg';
  const svg = $('scene-svg');

  const CAST = {
    evan:    {name:'Evan',    color:'#E9A200'},
    aama:    {name:'Aama',    color:'#2E9C8A'},
    kestrel: {name:'Kes', color:'#C2185B', face:'👧🏻'},
    shivu:   {name:'Shivu',   color:'#5E35B1', face:'🧑🏽'},
    ruby:    {name:'Ruby',    color:'#E53935', face:'👧🏼'},
    arjun:   {name:'Arjun',   color:'#EF6C00', face:'👦🏽'},
    orion:   {name:'Ori',   color:'#1E88E5', face:'👦🏻'},
    dad:     {name:'Baba',    color:'#3A6EA5', face:'👨🏽'},
    baba:    {name:'Baba',    color:'#3A6EA5'},
    dallu:   {name:'Mom',     color:'#8E1F2F'},
    habba:   {name:'Habba',   color:'#6B4E2E'},
    buwa:    {name:'Buwa',    color:'#1E2D4F'},
    gaama:   {name:'Ghattekulo Aama', color:'#4E7A4E'},
    maa:     {name:'Maa',     color:'#B8860B'},
    papa:    {name:'Papa',    color:'#2B3F6B'},
    kaka:    {name:'Kaka',    color:'#2F5A34'},
    kaki:    {name:'Kaki',    color:'#B07F00'},
    fupu:    {name:'Fupu',    color:'#AD1457'},
    fupa:    {name:'Fupa',    color:'#00695C'},
    sanvi:   {name:'San',   color:'#3949AB'},
    anvi:    {name:'Aan',    color:'#7B1FA2'},
    himu:    {name:'Himu',   color:'#00788C'},
    guru:    {name:'Guru',   color:'#1E326E'},
    myra:    {name:'Myra',   color:'#C81E2D'},
    veena:   {name:'Veena',  color:'#285AAA'}
  };
  /* Season 2 people: real cutouts, each wears a name patch */
  const RATIO = {"arjun": 0.3592, "baba": 0.3175, "buwa": 0.3041, "dallu": 0.3066, "gaama": 0.3408, "habba": 0.3196, "kaka": 0.3078, "kaki": 0.2824, "kestrel": 0.4486, "maa": 0.284, "orion": 0.3038, "papa": 0.3049, "ruby": 0.4947, "shivu": 0.3018, "shivusp":0.4027, "orionsp":0.4488, "kestrelsp":0.4444, "fupu":0.2791, "fupa":0.3378, "sanvi":0.2922, "anvi":0.3014, "himu":0.3118, "guru":0.3342, "myra":0.3, "veena":0.3158, "shivuppe":0.3329, "papappe":0.3408, "babappe":0.3526};
  const HEIGHT = { baba:570, dallu:530, habba:540, buwa:575, gaama:505, maa:525, papa:570, kaka:570, kaki:535, shivu:480, orion:490, kestrel:375, ruby:415, arjun:405, shivusp:540, orionsp:495, kestrelsp:385, fupu:520, fupa:570, sanvi:495, anvi:440, himu:425, guru:575, myra:445, veena:530, shivuppe:480, papappe:570, babappe:570 };

  const S = { muted:false, ac:null, ep:null, token:0, auto:false, buffers:{}, said:new Set() };
  const Abort = new Error('abort');
  const alive = t => { if(t !== S.token) throw Abort; };

  /* ---------------- audio ---------------- */
  function ac(){
    try{
      if(!S.ac){ const C = window.AudioContext || window.webkitAudioContext; if(C) S.ac = new C(); }
      if(S.ac && S.ac.state === 'suspended' && !PT.paused) S.ac.resume();
    }catch(e){}
    return S.ac;
  }
  function tone(f, dur, type, vol, when, slide){
    const a = ac(); if(!a || S.muted) return;
    const t = a.currentTime + (when||0);
    const o = a.createOscillator(), g = a.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(f, t);
    if(slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.2, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(a.destination);
    o.start(t); o.stop(t + dur + 0.05);
  }
  function noiseBuf(dur){
    const a = ac(); const len = Math.floor(a.sampleRate * dur), buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
    for(let i=0;i<len;i++) d[i] = Math.random()*2-1;
    return buf;
  }
  function noise(dur, vol, freq, q){
    const a = ac(); if(!a || S.muted) return;
    const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    s.buffer = noiseBuf(dur); f.type = 'bandpass'; f.frequency.value = freq || 1800; f.Q.value = q || 1;
    const t = a.currentTime;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || .3, t + dur*.3); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(a.destination); s.start();
  }
  let loops = []; let timers = [];
  function every(ms, fn){ const id = setInterval(fn, ms); timers.push(id); return () => clearInterval(id); }
  function loop(freq, vol){
    const a = ac(); if(!a) return () => {};
    const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    s.buffer = noiseBuf(2); s.loop = true; f.type = 'bandpass'; f.frequency.value = freq || 3000; g.gain.value = S.muted ? 0 : (vol || .05);
    s.connect(f); f.connect(g); g.connect(a.destination); s.start();
    const h = { g, vol: vol || .05, stop(){ try{ s.stop(); }catch(e){} loops = loops.filter(x => x !== h); } };
    loops.push(h);
    return () => h.stop();
  }
  const sfx = {
    drip(){ tone(1500,.13,'sine',.22,0,450); },
    plop(){ tone(700,.1,'sine',.12,0,300); },
    beep(){ tone(880,.12,'square',.06); tone(587,.16,'square',.06,.14); },
    scan(){ tone(320,1.4,'sine',.06,0,1400); tone(1400,1.2,'sine',.04,1.4,500); },
    whoosh(){ noise(.6,.16,700); },
    squeak(){ tone(1000,.18,'triangle',.16,0,1750); tone(1750,.22,'triangle',.12,.18,1050); },
    creak(){ tone(220,.5,'sawtooth',.05,0,380); tone(380,.4,'sawtooth',.04,.45,240); },
    step(){ tone(150,.06,'sine',.12); },
    hop(){ tone(300,.14,'sine',.14,0,620); },
    wipe(){ noise(.35,.32,2200); },
    glug(){ [0,.18,.36].forEach(w => tone(260,.14,'sine',.2,w,140)); },
    drain(){ noise(1.2,.25,500,.7); },
    click(){ tone(1800,.03,'square',.12); },
    pop(){ tone(900,.08,'square',.15,0,200); noise(.15,.2,3000); },
    snap(){ tone(1200,.05,'square',.12); },
    vroom(){ tone(110,.8,'sawtooth',.08,0,260); },
    pump(){ noise(.25,.25,1200,2); },
    spray(){ noise(.8,.2,4000,.8); },
    bell(){ [880,1175].forEach((f,i)=>tone(f,.4,'sine',.12,i*.12)); },
    wrong(){ tone(260,.18,'triangle',.12); tone(200,.25,'triangle',.12,.18); },
    cheer(){ [523,659,784,1047].forEach((f,i)=>tone(f,.28,'triangle',.16,i*.12)); tone(1319,.7,'triangle',.12,.5); },
    boop(){ tone(330,.12,'sine',.1); }
  };

  async function loadAudio(ep){
    const a = ac(); if(!a) return;
    const keys = [];
    for(const k of Object.keys(LINES[ep] || {})) keys.push([ep,k]);
    for(const k of Object.keys(LINES.common)) keys.push(['common',k]);
    await Promise.all(keys.map(async ([e,k]) => {
      const id = e + '/' + k; if(S.buffers[id]) return;
      try{
        const r = await fetch('audio/' + id + '.mp3?v=2'); if(!r.ok){ T.once('audio-missing-' + ep); return; }
        const ab = await r.arrayBuffer();
        S.buffers[id] = await new Promise((res, rej) => a.decodeAudioData(ab, res, rej));
      }catch(e){ T.once('audio-failed-' + ep); }
    }));
  }

  /* ---------------- speech ---------------- */
  let curSrc = null;
  const hasTTS = 'speechSynthesis' in window;
  function stopVoice(){
    if(curSrc){ try{ curSrc.onended = null; curSrc.stop(); }catch(e){} curSrc = null; }
    if(hasTTS){ try{ speechSynthesis.cancel(); }catch(e){} }
  }
  function setBubble(who, text){
    const c = CAST[who] || CAST.aama;
    const b = $('bubble');
    b.classList.remove('hidden');
    b.style.borderColor = c.color;
    const w = $('who'); w.textContent = (c.face ? c.face + ' ' : '') + c.name; w.style.background = c.color;
    $('line').textContent = text;
  }
  function lineOf(key){
    const L = LINES[S.ep] || {};
    if(L[key]) return [S.ep, L[key]];
    if(LINES.common[key]) return ['common', LINES.common[key]];
    return null;
  }
  function say(key){
    const t = S.token;
    S.said.add(key);
    const found = lineOf(key);
    if(!found) return Promise.resolve();
    const [e, [who, text]] = found;
    setBubble(who, text);
    stopVoice();
    Object.keys(PEOPLE).forEach(k => talking(k, false)); talking('evan', false); talking(who, true); setTalker(who);
    { const md = moodOf(text); if(md || who !== 'aama') react(who, md); } listen(who);
    return new Promise(res => {
      let done = false, tm;
      const fin = () => { if(done) return; done = true; clearTimeout(tm); talking(who, false); setTalker(null); listen(null); setTimeout(res, 250); };
      const readMs = text.length * 58 + 1200;
      const buf = S.buffers[e + '/' + key], a = S.ac;
      if(!S.muted && buf && a){
        const s = a.createBufferSource(); s.buffer = buf; s.connect(a.destination);
        if(!analyser){ analyser = a.createAnalyser(); analyser.fftSize = 512; abuf = new Uint8Array(analyser.fftSize); }
        s.connect(analyser);
        s.onended = fin; curSrc = s; s.start();
        tm = setTimeout(fin, buf.duration * 1000 + 900);
        if(window.__onSay) window.__onSay(e + '/' + key);
      } else if(!S.muted && hasTTS && !S.auto){
        tm = setTimeout(fin, text.length * 80 + 3500);
        try{
          const u = new SpeechSynthesisUtterance(text);
          u.pitch = who === 'evan' ? 1.6 : 1.2; u.onend = fin; u.onerror = fin;
          speechSynthesis.speak(u);
        }catch(e){ clearTimeout(tm); tm = setTimeout(fin, readMs); }
      } else tm = setTimeout(fin, readMs);
    }).then(() => alive(t));
  }

  /* ---------------- helpers ---------------- */
  const wait = ms => { const t = S.token; return new Promise(r => setTimeout(r, ms)).then(() => alive(t)); };
  function anim(el, kf, opts){
    return new Promise(r => {
      try{ const a = el.animate(kf, opts); a.onfinish = r; setTimeout(r, (opts.duration||500) * (opts.iterations && opts.iterations !== Infinity ? opts.iterations : 1) + 250); }
      catch(e){ setTimeout(r, opts.duration||500); }
    });
  }
  function el(tag, attrs, parent){
    const n = document.createElementNS(NS, tag);
    for(const k in attrs) n.setAttribute(k, attrs[k]);
    if(parent) parent.appendChild(n);
    return n;
  }
  function bbox(node){
    const r = node.getBoundingClientRect(), m = svg.getScreenCTM().inverse();
    const p1 = new DOMPoint(r.left, r.top).matrixTransform(m), p2 = new DOMPoint(r.right, r.bottom).matrixTransform(m);
    return { x:p1.x, y:p1.y, w:p2.x - p1.x, h:p2.y - p1.y, cx:(p1.x + p2.x)/2, cy:(p1.y + p2.y)/2 };
  }
  const node = id => typeof id === 'string' ? (svg.querySelector('#' + id) || $(id)) : id;

  /* ---------------- characters ---------------- */
  const EV = { x:200, y:955 }, AA = { x:734, y:945 };
  function evanTo(x, y, ms, walk){
    const pos = $('evanPos');
    ms = ms == null ? 1000 : ms;
    pos.style.transition = 'transform ' + ms + 'ms ' + (walk ? 'linear' : 'ease-out');
    pos.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    EV.x = x; EV.y = y;
    let st = null;
    if(walk){ $('evanWalk').classList.add('walking'); st = setInterval(sfx.step, 300); }
    return wait(ms).finally(() => { if(walk){ $('evanWalk').classList.remove('walking'); clearInterval(st); } });
  }
  function evanSet(x, y){ const p = $('evanPos'); p.style.transition = 'none'; p.style.transform = 'translate(' + x + 'px,' + y + 'px)'; EV.x = x; EV.y = y; }
  function evanLean(deg){ $('evanImg').style.transform = deg ? 'rotate(' + deg + 'deg)' : ''; }
  function evanHold(markup){ $('evanHeld').innerHTML = markup || ''; }
  function aamaTo(x, y, ms){
    const p = $('aamaPos');
    p.style.transition = 'transform ' + (ms || 1100) + 'ms cubic-bezier(.45,0,.3,1)';
    p.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    AA.x = x; AA.y = y; sfx.whoosh();
    return wait((ms || 1100) + 50);
  }
  function aamaSet(x, y){ const p = $('aamaPos'); p.style.transition = 'none'; p.style.transform = 'translate(' + x + 'px,' + y + 'px)'; AA.x = x; AA.y = y; }
  function aamaHide(h){ $('aamaPos').style.display = h ? 'none' : ''; }
  function evanSuit(on){
    const im = $('evanImg');
    if(on){ im.setAttribute('href','evan_space.webp'); im.setAttribute('x',-97); im.setAttribute('width',194); im.setAttribute('y',-430); im.setAttribute('height',430); }
    else { im.setAttribute('href','evan.webp'); im.setAttribute('x',-172); im.setAttribute('width',344); im.setAttribute('y',-430); im.setAttribute('height',430); }
    rigEvan();
  }
  /* oilfield gear: hard hat, safety glasses, fire resistant coveralls, steel toe boots */
  function evanPPE(on){
    const im = $('evanImg');
    im.setAttribute('href', on ? 'evan_ppe.webp' : 'evan.webp'); im.setAttribute('x',-172); im.setAttribute('width',344); im.setAttribute('y',-430); im.setAttribute('height',430);
    rigEvan();
  }
  function evanHide(h){ $('evanPos').style.display = h ? 'none' : ''; }

  /* ---------- face rig: talking jaw, blinking eyes, breathing ---------- */
  const RIGS = {};
  function skinOf(src){ return '#C89A7A'; }
  function buildRig(parent, key, src, x0, y0, w, h, flip){
    const F = (window.FACES || {})[src];
    const old = parent.querySelector('.rig'); if(old) old.remove();
    if(!F){ delete RIGS[key]; return; }
    const s = w / F.w, [fx, fy, fw, fh] = F.face.map(v => v * s);
    const X = v => flip ? -(x0 + v) - 0 : x0 + v;
    const cx = x0 + fx + fw/2, my = y0 + fy + fh*.78, ey = y0 + fy + fh*.43;
    const g = el('g', { class:'rig', 'pointer-events':'none' }, parent);
    const id = 'jc_' + key.replace(/\W/g,'');
    const jawTop = my - fh*.02, jawBot = y0 + fy + fh*1.08;
    const lid = (p) => { const ex = x0 + fx + fw*p, rx = fw*.115, ry = fh*.06;
      return '<ellipse cx="' + ex + '" cy="' + ey + '" rx="' + rx + '" ry="' + ry + '" fill="' + (F.skin || '#B98563') + '"/>' +
        '<path d="M' + (ex - rx) + ' ' + (ey + ry*.2) + ' Q' + ex + ' ' + (ey + ry*1.1) + ' ' + (ex + rx) + ' ' + (ey + ry*.2) + '" stroke="#5A3D2B" stroke-width="' + (fh*.014) + '" fill="none" stroke-linecap="round"/>'; };
    g.innerHTML =
      '<defs><radialGradient id="' + id + 'g"><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>' +
      '<mask id="' + id + '" maskUnits="userSpaceOnUse"><ellipse cx="' + cx + '" cy="' + ((jawTop + jawBot)/2) + '" rx="' + (fw*.26) + '" ry="' + ((jawBot - jawTop)/2) + '" fill="url(#' + id + 'g)"/></mask></defs>' +
      '<g mask="url(#' + id + ')"><image class="jaw" href="' + parent.querySelector('image').getAttribute('href') + '" x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + h + '"/></g>' +
      '<g class="lids" style="opacity:0">' + lid(.31) + lid(.69) + '</g>';
    RIGS[key] = { g, my: jawTop, jh: jawBot - jawTop, jaw: g.querySelector('.jaw'), lids: g.querySelector('.lids'), fh, open: 0, next: performance.now() + 1500 + Math.random()*3000 };
  }
  let talker = null, analyser = null, abuf = null;
  function setTalker(who){ talker = who; }
  function rigLoop(now){
    let amp = 0;
    if(talker && analyser){ analyser.getByteTimeDomainData(abuf); let m = 0; for(let i = 0; i < abuf.length; i += 4){ const d = Math.abs(abuf[i] - 128); if(d > m) m = d; } amp = Math.min(1, m / 60); }
    else if(talker) amp = .5 + .5 * Math.sin(now / 70);
    for(const k in RIGS){
      const r = RIGS[k]; if(!r.g.isConnected){ delete RIGS[k]; continue; }
      const target = window.__rigForce ? window.__rigForce.open : (k === talker ? amp : 0);
      r.open += (target - r.open) * .45;
      const d = r.open * r.fh * .085;
      const k2 = 1 + d / r.jh; r.jaw.setAttribute('transform', 'translate(0 ' + (r.my * (1 - k2)).toFixed(2) + ') scale(1 ' + k2.toFixed(4) + ')');
      if(window.__rigForce){ r.lids.style.opacity = window.__rigForce.blink ? 1 : 0; continue; }
      if(false && now > r.next){ r.lids.style.opacity = 1; r.blinkEnd = now + 120; r.next = now + 2500 + Math.random()*3500; }
      if(r.blinkEnd && now > r.blinkEnd){ r.lids.style.opacity = 0; r.blinkEnd = 0; }
    }
    requestAnimationFrame(rigLoop);
  }
  requestAnimationFrame(rigLoop);
  function rigEvan(){
    const im = $('evanImg'), src = im.getAttribute('href').replace('.webp','');
    buildRig($('evanWalk'), 'evan', src, +im.getAttribute('x'), +im.getAttribute('y'), +im.getAttribute('width'), +im.getAttribute('height'));
  }

  const PEOPLE = {};
  function person(k, x, y, opts){
    opts = opts || {};
    let p = PEOPLE[k];
    const im = opts.img || k;
    const h = Math.round((HEIGHT[im] || 500) * (opts.scale || 1)), w = Math.round(h * (RATIO[im] || .35));
    if(!p){
      const g = el('g', { id:'p_' + k, class:'person' }, $('people'));
      g.innerHTML = '<g class="pwalk"><g class="plean"><g class="pmood"><g class="ptalk"><ellipse cx="0" cy="0" rx="' + (w*.42) + '" ry="10" fill="#000" opacity=".13"/><g class="pbreath" style="animation-delay:-' + (Math.random()*3).toFixed(2) + 's"><g class="pimg"' + (opts.flip ? ' transform="scale(-1 1)"' : '') + '>' +
        '<image href="cast/' + im + '.webp" x="' + (-w/2) + '" y="' + (-h) + '" width="' + w + '" height="' + h + '" filter="url(#shadowF)"/></g></g></g></g></g></g>';
      p = PEOPLE[k] = { g, x, y, h, w };
      buildRig(g.querySelector('.pimg'), k, im, -w/2, -h, w, h);
    }
    p.g.style.transition = 'none'; p.g.style.transform = 'translate(' + x + 'px,' + y + 'px)'; p.g.style.display = ''; p.g.style.opacity = 1;
    p.x = x; p.y = y;
    if(opts.fade){ p.g.style.opacity = 0; requestAnimationFrame(() => { p.g.style.transition = 'opacity .6s'; p.g.style.opacity = 1; }); }
    return p.g;
  }
  function personTo(k, x, y, ms){
    const p = PEOPLE[k]; if(!p) return wait(0);
    ms = ms == null ? 1200 : ms;
    p.g.style.transition = 'transform ' + ms + 'ms linear';
    p.g.style.transform = 'translate(' + x + 'px,' + y + 'px)'; p.x = x; p.y = y;
    const wk = p.g.querySelector('.pwalk'); wk.classList.add('walking');
    return wait(ms).finally(() => wk.classList.remove('walking'));
  }
  function personOut(k, ms){
    const p = PEOPLE[k]; if(!p) return wait(0);
    p.g.style.transition = 'opacity ' + (ms || 600) + 'ms'; p.g.style.opacity = 0;
    return wait(ms || 600).then(() => { p.g.style.display = 'none'; });
  }
  function personDrop(k){ const p = PEOPLE[k]; if(p){ p.g.remove(); delete PEOPLE[k]; } }
  function people(list, opts){ list.forEach(([k, x, y, o]) => person(k, x, y, Object.assign({}, opts || {}, o || {}))); }
  function talking(who, on){ const p = PEOPLE[who]; if(p) p.g.querySelector('.ptalk').classList.toggle('talk', on); if(who === 'evan') $('evanTalk').classList.toggle('talk', on); }
  /* ---------- body language: every character reacts to what they say, and listens ---------- */
  const MOODS = [
    ['mad', /\b(mad|not fair|no fair|angry|your fault|flip the|frustrated|too hard|can'?t do it|i quit|grr)\b/i],
    ['scared', /\b(scared|afraid|so deep|butterflies|nervous|scary|worried|too much|so loud)\b|\bmy \w+ (is|are|feels?) (wobbly|shaking)/i],
    ['sad', /\b(sad|disappointed|shy|bored|i miss|i lost|we lost|team lost|left out|i missed|oh no|nobody|didn'?t mean|tired|jealous|i wanted it|lonely|it hurts)\b/i],
    ['happy', /\b(yay|woohoo|hooray|i'?m winning|yes!|wahoo|it works|it'?s working|i got it|we got it|i did it|we did it|i won|i win|goal!|i made it|awesome|thanks|thank you|good game|congrats|we all get|i feel better|go team)\b/i],
    ['proud', /\b(proud|i'?m learning|brave|i'?ll try|i can(?!'|not))\b/i],
    ['wow', /\b(whoa|wow|ooh)\b/i]];
  const moodTimers = {};
  function moodEl(who){ if(who === 'evan') return $('evanMood'); const p = PEOPLE[who]; return p ? p.g.querySelector('.pmood') : null; }
  function leanEl(who){ if(who === 'evan') return $('evanLeanG'); const p = PEOPLE[who]; return p ? p.g.querySelector('.plean') : null; }
  function xOf(who){ if(who === 'evan') return EV.x; if(who === 'aama') return AA.x; const p = PEOPLE[who]; return p ? p.x : null; }
  function react(who, kind){
    if(who === 'aama'){ if(kind === 'happy' || kind === 'proud'){ const a = $('aamaSpin'); a.classList.remove('wiggle'); void a.getBBox; requestAnimationFrame(() => a.classList.add('wiggle')); } return; }
    const m = moodEl(who); if(!m) return;
    clearTimeout(moodTimers[who]);
    m.className.baseVal = 'pmood';
    if(who === 'evan') evanFace(kind);
    if(!kind) return;
    void m.getBoundingClientRect(); m.className.baseVal = 'pmood m-' + kind;
    const hold = { sad:9000, scared:7000, mad:4500, proud:4000, happy:3500, wow:2500 }[kind] || 1300;
    moodTimers[who] = setTimeout(() => { m.className.baseVal = 'pmood'; if(who === 'evan') evanFace(null); }, hold);
  }
  /* Evan's face follows his mood (only in his everyday outfit) */
  const EVAN_FACE = { happy:'evan_happy.webp', proud:'evan_happy.webp', sad:'evan_sad.webp', mad:'evan_mad.webp', scared:'evan_scared.webp', wow:'evan_wow.webp' };
  Object.values(EVAN_FACE).forEach(f => { const i = new Image(); i.src = f; });
  let evanBase = null;
  function evanFace(kind){
    const im = $('evanImg'); if(!im) return;
    const cur = im.getAttribute('href');
    if(evanBase === null || !Object.values(EVAN_FACE).includes(cur)) evanBase = cur;
    if(evanBase !== 'evan.webp') return;
    const want = (kind && EVAN_FACE[kind]) || 'evan.webp';
    if(cur === want) return;
    im.setAttribute('href', want);
    const jaw = document.querySelector('#evanWalk .rig .jaw'); if(jaw) jaw.setAttribute('href', want);
  }
  function moodOf(text){ for(const [k, re] of MOODS) if(re.test(text)) return k; return null; }
  function listen(who){
    const sx = xOf(who);
    ['evan'].concat(Object.keys(PEOPLE)).forEach(k => { const l = leanEl(k); if(!l) return;
      const x = xOf(k); l.style.transform = (who && k !== who && sx != null && x != null && Math.abs(sx - x) > 40) ? 'rotate(' + (sx > x ? 1.6 : -1.6) + 'deg)' : ''; });
  }

  /* scanning */
  let scanAnim = null;
  function scan(target){
    const b = typeof target === 'object' && 'cx' in target ? target : bbox(node(target));
    const cx = b.cx, cy = b.cy, rx = Math.max(b.w/2 + 15, 45), ry = Math.max(b.h/2 + 15, 40);
    const ax = AA.x + 14, ay = AA.y - 215;
    const dx = cx - ax, dy = cy - ay, len = Math.hypot(dx, dy) || 1;
    const px = -dy/len, py = dx/len, half = Math.max(rx, ry) * .9;
    $('beam').setAttribute('points', [ax, ay, cx + px*half, cy + py*half, cx - px*half, cy - py*half].join(','));
    const r = $('scanRing'); r.setAttribute('cx', cx); r.setAttribute('cy', cy); r.setAttribute('rx', rx); r.setAttribute('ry', ry);
    const l = $('scanLine'); l.setAttribute('x1', cx - rx*.8); l.setAttribute('x2', cx + rx*.8); l.setAttribute('y1', cy - ry*.8); l.setAttribute('y2', cy - ry*.8);
    $('fx').style.display = '';
    try{ scanAnim = l.animate([{transform:'translateY(0px)'},{transform:'translateY(' + (ry*1.6) + 'px)'}], {duration:700, iterations:Infinity, direction:'alternate', easing:'ease-in-out'}); }catch(e){}
    sfx.beep(); sfx.scan();
  }
  function scanOff(){ $('fx').style.display = 'none'; if(scanAnim){ try{ scanAnim.cancel(); }catch(e){} scanAnim = null; } }

  /* friends present (shown as name chips until their photos are ready) */
  function cast(list){
    const c = $('chips'); c.innerHTML = '';
    const slots = [[72, 940], [858, 935]];
    const real = (list || []).filter(k => RATIO[k]);
    real.forEach((k, i) => person(k, slots[i][0], slots[i][1], { fade:true, scale: i ? .9 : 1 }));
    (list || []).filter(k => !RATIO[k]).forEach(k => {
      const m = CAST[k]; if(!m) return;
      const d = document.createElement('div'); d.className = 'chip'; d.style.borderColor = m.color;
      d.innerHTML = '<span class="face">' + m.face + '</span>' + m.name;
      c.appendChild(d);
    });
  }

  /* ---------------- taps ---------------- */
  let pending = null, reprompt = null, handTimer = null;
  function clearHint(){ window.__tgt = null; window.__drag = null; clearInterval(handTimer); $('hint').style.display = 'none'; $('hintRings').innerHTML = ''; $('hintExtra').innerHTML = ''; $('hits').innerHTML = ''; }
  function ringFor(b){
    let rx = Math.max(b.w/2 + 12, 42), ry = Math.max(b.h/2 + 12, 40);
    rx = Math.max(30, Math.min(rx, b.cx - 6, 894 - b.cx)); ry = Math.max(30, Math.min(ry, b.cy - 6, 994 - b.cy));
    return { cx:b.cx, cy:b.cy, rx, ry };
  }
  function showRing(b, withHand){
    const r = ringFor(b);
    el('ellipse', { cx:r.cx, cy:r.cy, rx:r.rx, ry:r.ry, fill:'#FFD43B', 'fill-opacity':'.14', stroke:'#FFC400', 'stroke-width':10, class:'ringx' }, $('hintRings'));
    if(withHand){
      const h = $('hintHand');
      h.setAttribute('x', Math.min(r.cx + r.rx*.75, 860)); h.setAttribute('y', Math.min(r.cy + r.ry*.95 + 34, 985));
    }
    $('hint').style.display = '';
    return r;
  }
  function addHit(r, onTap){
    const h = el('ellipse', { cx:r.cx, cy:r.cy, rx:Math.max(r.rx, 70), ry:Math.max(r.ry, 65), fill:'transparent', 'pointer-events':'all', class:'hit' }, $('hits'));
    h.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); ac(); onTap(); });
    return h;
  }
  function targetBox(id){
    if(id === 'aama') return { cx:AA.x, cy:AA.y - 160, w:240, h:300 };
    if(id === 'evan') return { cx:EV.x, cy:EV.y - 215, w:200, h:420 };
    if(id.startsWith('p_') && PEOPLE[id.slice(2)]){ const p = PEOPLE[id.slice(2)]; return { cx:p.x, cy:p.y - p.h*.55, w:p.w*.8, h:p.h*.7 }; }
    return bbox(node(id));
  }
  function startReprompt(key){
    clearInterval(reprompt);
    if(key && !S.auto) reprompt = setInterval(() => { if(pending) say(key).catch(() => {}); }, 9000);
  }
  /* wait for one tap on a target */
  function tap(id, promptKey, opts){
    opts = opts || {};
    const t = S.token;
    return new Promise((res, rej) => {
      const b = targetBox(id);
      const r = showRing(b, true);
      window.__tgt = [{ id, r, ok:true }];
      if(opts.arrow) $('hintExtra').innerHTML = opts.arrow;
      const done = () => { if(pending !== p) return; pending = null; clearInterval(reprompt); clearHint(); stopVoice(); res(); };
      const p = { done, rej }; pending = p;
      addHit(r, done);
      if(promptKey) say(promptKey).catch(() => {});
      startReprompt(promptKey);
      if(S.auto) setTimeout(() => { if(t === S.token) done(); }, autoDelay(promptKey));
    }).then(() => alive(t));
  }
  function autoDelay(key){
    const f = key && lineOf(key); const buf = f && S.buffers[f[0] + '/' + key];
    return (buf ? buf.duration * 1000 : 1500) + 700;
  }
  /* pick the right one of several */
  function choice(ids, correct, promptKey){
    const t = S.token;
    return new Promise(res => {
      let finished = false;
      const p = { done(){ }, rej(){ } }; pending = p;
      window.__tgt = [];
      ids.forEach(id => {
        const b = targetBox(id);
        const r = showRing(b, id === correct && S.auto);
        window.__tgt.push({ id, r, ok: id === correct });
        addHit(r, () => {
          if(finished) return;
          if(id === correct){
            finished = true; pending = null; clearInterval(reprompt); clearHint(); stopVoice(); sfx.bell(); res(id);
          } else {
            const n = node(id); n.classList.remove('shake'); void n.getBBox(); n.classList.add('shake');
            sfx.wrong(); say('c_wrong').catch(() => {});
          }
        });
      });
      $('hintHand').setAttribute('x', -200);
      if(promptKey) say(promptKey).catch(() => {});
      startReprompt(promptKey);
      if(S.auto) setTimeout(() => { if(t === S.token && !finished){ finished = true; pending = null; clearInterval(reprompt); clearHint(); stopVoice(); sfx.bell(); res(correct); } }, autoDelay(promptKey));
    }).then(v => { alive(t); return v; });
  }
  /* tap the same thing several times */
  async function taps(id, n, firstKey, onEach, opts){
    for(let i = 1; i <= n; i++){
      const key = i === 1 ? firstKey : (i === n && n > 2 ? 'c_onemore' : 'c_again');
      await tap(id, key, opts);
      if(onEach) await onEach(i);
    }
  }


  /* ---------------- hands-on: drag to build, sliders ---------------- */
  function svgPoint(e){ const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); }
  function glide(it, tx, ty, ms){
    return new Promise(r => {
      const x0 = it.dx, y0 = it.dy, t0 = performance.now();
      const f = now => { const k = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - k, 3);
        moveIt(it, x0 + (tx - x0) * e, y0 + (ty - y0) * e); if(k < 1) requestAnimationFrame(f); else r(); };
      requestAnimationFrame(f);
    });
  }
  function moveIt(it, dx, dy){ it.dx = dx; it.dy = dy; it.w.setAttribute('transform', `translate(${dx} ${dy})`); if(it.hit){ it.hit.setAttribute('cx', it.b.cx + dx); it.hit.setAttribute('cy', it.b.cy + dy); } }
  function handPath(fx, fy, tx, ty){
    clearInterval(handTimer); const h = $('hintHand'); let k = 0;
    handTimer = setInterval(() => { k = (k + .025) % 1.3; const e = Math.min(1, k); h.setAttribute('x', fx + (tx - fx) * e + 20); h.setAttribute('y', fy + (ty - fy) * e + 50); }, 30);
  }
  /* drag pieces onto their spots. pieces: [{id, to:{x,y}, tol, onPlace}] ; a piece with no "to" is a wrong choice that bounces back */
  function drag(pieces, promptKey, opts){
    opts = opts || {};
    const t = S.token;
    return new Promise(res => {
      let finished = false, active = null;
      const p = { done(){}, rej(){} }; pending = p;
      clearHint(); $('hint').style.display = '';
      const zones = el('g', {}, $('hintExtra'));
      const items = pieces.map(pc => {
        const n = node(pc.id), w = el('g', { class:'dragw' });
        n.parentNode.insertBefore(w, n); w.appendChild(n);
        const b = bbox(n), it = { pc, n, w, b, dx:0, dy:0, placed:false };
        if(pc.to){
          el('rect', { x:pc.to.x - b.w/2 - 10, y:pc.to.y - b.h/2 - 10, width:b.w + 20, height:b.h + 20, rx:20, fill:'#FFD43B', 'fill-opacity':'.16', stroke:'#FFC400', 'stroke-width':7, 'stroke-dasharray':'18 12', class:'ringx' }, zones);
        }
        const r = Math.max(62, Math.min(120, Math.max(b.w, b.h) / 2 + 18));
        it.hit = el('circle', { cx:b.cx, cy:b.cy, r, fill:'transparent', 'pointer-events':'all', class:'hit', style:'cursor:grab;touch-action:none' }, $('hits'));
        it.hit.addEventListener('pointerdown', e => grab(e, it));
        it.r = r;
        return it;
      });
      const need = () => items.filter(i => i.pc.to && !i.placed);
      const publish = () => { window.__drag = items.filter(i => !i.placed).map(i => ({ id:i.pc.id, ok:!!i.pc.to, from:[i.b.cx + i.dx, i.b.cy + i.dy], to:i.pc.to ? [i.pc.to.x, i.pc.to.y] : null, r:i.r })); };
      const hintNext = () => { const n = need()[0]; if(n) handPath(n.b.cx, n.b.cy, n.pc.to.x, n.pc.to.y); };
      publish(); hintNext();
      function grab(e, it){
        if(finished || it.placed) return;
        e.preventDefault(); e.stopPropagation(); ac(); sfx.click();
        const s = svgPoint(e);
        /* when pieces sit close together, pick the one nearest the finger */
        let best = it, bd = Infinity;
        items.forEach(i => { if(i.placed || !i.hit) return; const d = Math.hypot(s.x - (i.b.cx + i.dx), s.y - (i.b.cy + i.dy)); if(d < i.r && d < bd){ bd = d; best = i; } });
        if(best !== it){ try{ it.hit.releasePointerCapture(e.pointerId); }catch(_){} it = best; } active = { it, sx:s.x - it.dx, sy:s.y - it.dy, id:e.pointerId };
        try{ it.hit.setPointerCapture(e.pointerId); }catch(_){}
        it.w.style.filter = 'drop-shadow(0 14px 10px rgba(0,0,0,.3))'; it.w.parentNode.appendChild(it.w);
      }
      function onMove(e){ if(!active || e.pointerId !== active.id) return; e.preventDefault(); const s = svgPoint(e); moveIt(active.it, s.x - active.sx, s.y - active.sy); }
      async function onUp(e){
        if(!active || e.pointerId !== active.id) return;
        const it = active.it; active = null; it.w.style.filter = '';
        const cx = it.b.cx + it.dx, cy = it.b.cy + it.dy, pc = it.pc;
        if(pc.to && Math.hypot(cx - pc.to.x, cy - pc.to.y) < (pc.tol || 80)) await place(it);
        else {
          await glide(it, 0, 0, 350);
          if(!pc.to || opts.wrongKey){ sfx.wrong(); say(opts.wrongKey || 'c_wrong').catch(() => {}); }
        }
      }
      async function place(it){
        it.placed = true; it.hit.remove(); it.hit = null;
        await glide(it, it.pc.to.x - it.b.cx, it.pc.to.y - it.b.cy, 220); sfx.snap();
        publish();
        if(it.pc.onPlace) try{ await it.pc.onPlace(); }catch(_){}
        if(!need().length) finish(); else hintNext();
      }
      function finish(){
        if(finished) return; finished = true; pending = null; clearInterval(reprompt); clearInterval(handTimer);
        window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onUp);
        items.forEach(i => { if(i.hit) i.hit.remove(); });
        window.__drag = null; clearHint(); stopVoice(); sfx.bell(); res();
      }
      window.addEventListener('pointermove', onMove, { passive:false }); window.addEventListener('pointerup', onUp); window.addEventListener('pointercancel', onUp);
      if(promptKey) say(promptKey).catch(() => {});
      startReprompt(promptKey);
      if(S.auto) setTimeout(async () => {
        for(const it of need()){ if(t !== S.token || finished) return; await glide(it, it.pc.to.x - it.b.cx, it.pc.to.y - it.b.cy, 900); await place(it); await new Promise(r => setTimeout(r, 350)); }
      }, autoDelay(promptKey));
    }).then(() => alive(t));
  }
  /* a slider: o = {x, y, w, min, max, value, goal:[lo, hi], color, left, right, onChange(v)}; resolves with the value once it is let go inside the goal */
  function slider(o, promptKey){
    const t = S.token;
    return new Promise(res => {
      let finished = false, active = null, v = o.value;
      const p = { done(){}, rej(){} }; pending = p;
      clearHint(); $('hint').style.display = '';
      const g = el('g', {}, $('hintExtra')), X = val => o.x + (val - o.min) / (o.max - o.min) * o.w;
      el('rect', { x:o.x - 34, y:o.y - 44, width:o.w + 68, height:112, rx:44, fill:'#FFFFFF', 'fill-opacity':'.92', stroke:'#24324A', 'stroke-opacity':'.15', 'stroke-width':3 }, g);
      el('rect', { x:o.x, y:o.y - 11, width:o.w, height:22, rx:11, fill:'#D9E1EC' }, g);
      if(o.showGoal !== false) el('rect', { x:X(o.goal[0]), y:o.y - 11, width:X(o.goal[1]) - X(o.goal[0]), height:22, rx:11, fill:'#2FBF71', 'fill-opacity':'.55' }, g);
      const fill = el('rect', { x:o.x, y:o.y - 11, width:0, height:22, rx:11, fill:o.color || '#2F6FD6' }, g);
      if(o.left) { const tx = el('text', { x:o.x - 6, y:o.y + 54, 'font-size':20, 'font-weight':700, fill:'#24324A', 'font-family':'Fredoka,sans-serif', 'text-anchor':'start' }, g); tx.textContent = o.left; }
      if(o.right){ const tx = el('text', { x:o.x + o.w + 6, y:o.y + 54, 'font-size':20, 'font-weight':700, fill:'#24324A', 'font-family':'Fredoka,sans-serif', 'text-anchor':'end' }, g); tx.textContent = o.right; }
      const knob = el('g', {}, g);
      el('circle', { cx:0, cy:3, r:25, fill:'#000', opacity:'.18' }, knob);
      el('circle', { cx:0, cy:0, r:23, fill:'#FFFFFF', stroke:o.color || '#2F6FD6', 'stroke-width':6 }, knob);
      el('path', { d:'M-6 -7 l-7 7 l7 7 M6 -7 l7 7 l-7 7', stroke:o.color || '#2F6FD6', 'stroke-width':5, fill:'none', 'stroke-linecap':'round', 'stroke-linejoin':'round' }, knob);
      const hit = el('rect', { x:o.x - 40, y:o.y - 60, width:o.w + 80, height:120, fill:'transparent', 'pointer-events':'all', class:'hit', style:'cursor:grab;touch-action:none' }, $('hits'));
      const goalMid = (o.goal[0] + o.goal[1]) / 2;
      const set = val => { v = Math.max(o.min, Math.min(o.max, val)); knob.setAttribute('transform', `translate(${X(v)} ${o.y})`); fill.setAttribute('width', X(v) - o.x); if(o.onChange) o.onChange(v);
        window.__drag = [{ id:'slider', ok:true, from:[X(v), o.y], to:[X(goalMid), o.y], r:44 }]; };
      set(v); handPath(X(v), o.y, X(goalMid), o.y);
      const fromEvt = e => { const s = svgPoint(e); return o.min + (s.x - o.x) / o.w * (o.max - o.min); };
      hit.addEventListener('pointerdown', e => { if(finished) return; e.preventDefault(); e.stopPropagation(); ac(); active = e.pointerId; try{ hit.setPointerCapture(e.pointerId); }catch(_){} clearInterval(handTimer); $('hintHand').setAttribute('x', -200); set(fromEvt(e)); });
      const onMove = e => { if(active !== e.pointerId) return; e.preventDefault(); set(fromEvt(e)); };
      const onUp = e => { if(active !== e.pointerId) return; active = null; if(v >= o.goal[0] && v <= o.goal[1]) finish(); else if(o.missKey) say(o.missKey).catch(() => {}); };
      function finish(){
        if(finished) return; finished = true; pending = null; clearInterval(reprompt); clearInterval(handTimer);
        window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onUp);
        hit.remove(); window.__drag = null; clearHint(); stopVoice(); sfx.bell(); res(v);
      }
      window.addEventListener('pointermove', onMove, { passive:false }); window.addEventListener('pointerup', onUp); window.addEventListener('pointercancel', onUp);
      if(promptKey) say(promptKey).catch(() => {});
      startReprompt(promptKey);
      if(S.auto) setTimeout(() => {
        if(t !== S.token || finished) return; const v0 = v, t0 = performance.now();
        const f = now => { if(finished || t !== S.token) return; const k = Math.min(1, (now - t0) / 1600); set(v0 + (goalMid - v0) * (1 - Math.pow(1 - k, 3))); if(k < 1) requestAnimationFrame(f); else setTimeout(finish, 300); };
        requestAnimationFrame(f);
      }, autoDelay(promptKey));
    }).then(v => { alive(t); return v; });
  }

  /* ---------------- moments ---------------- */
  function confetti(){
    const stage = $('stage'), colors = ['#FFD43B','#2E9C8A','#5FF6FF','#2FBF71','#2F6FD6','#FF7A45'];
    for(let i=0;i<70;i++){
      const c = document.createElement('div'); c.className = 'confetti';
      c.style.left = (Math.random()*100) + '%'; c.style.background = colors[i % colors.length];
      c.style.animationDuration = (2.4 + Math.random()*2) + 's'; c.style.animationDelay = (Math.random()*.8) + 's';
      stage.appendChild(c); setTimeout(() => c.remove(), 5500);
    }
  }
  function celebrate(){
    $('evanJump').classList.add('jump'); $('aamaSpin').classList.add('wiggle');
    sfx.cheer(); confetti();
    setTimeout(() => { $('evanJump').classList.remove('jump'); $('aamaSpin').classList.remove('wiggle'); }, 2600);
  }

  /* ---------------- flow ---------------- */
  function syncCtrls(){ const off = S.auto || $('menu').style.display !== 'none' || !$('start').classList.contains('hidden') || !$('end').classList.contains('hidden'); $('ctrls').classList.toggle('off', off); }
  function show(id, on){ $(id).classList.toggle('hidden', !on); syncCtrls(); }
  function resetStage(){
    setPaused(false); evanSuit(false);
    S.token++; S.said = new Set();
    stopVoice(); clearHint(); scanOff(); loops.slice().forEach(h => h.stop()); timers.forEach(clearInterval); timers = [];
    clearInterval(reprompt); pending = null;
    $('drops').innerHTML = ''; $('front').innerHTML = ''; $('scene').innerHTML = ''; $('people').innerHTML = ''; Object.keys(PEOPLE).forEach(k => delete PEOPLE[k]);
    evanHold(null); evanLean(0); evanHide(false); aamaHide(false); react('evan', null); listen(null);
    $('evanWalk').className.baseVal = ''; $('evanJump').classList.remove('jump'); $('aamaSpin').classList.remove('wiggle');
    evanSet(200, 955); aamaSet(734, 945);
    $('bubble').classList.add('hidden'); cast([]);
    show('end', false); show('start', false);
  }
  let frozen = [];
  function setPaused(on){
    if(on === PT.paused) return;
    if(on){
      PT.pause();
      frozen = document.getAnimations().filter(a => a.playState === 'running'); frozen.forEach(a => a.pause());
      try{ if(S.ac) S.ac.suspend(); }catch(e){}
      try{ speechSynthesis.pause(); }catch(e){}
      $('stage').classList.add('paused');
    } else {
      $('stage').classList.remove('paused');
      frozen.forEach(a => { try{ a.play(); }catch(e){} }); frozen = [];
      try{ if(S.ac) S.ac.resume(); }catch(e){}
      try{ speechSynthesis.resume(); }catch(e){}
      PT.resume();
    }
    $('pauseBtn').textContent = on ? '▶' : '⏸';
    $('pauseBtn').setAttribute('aria-label', on ? 'Play' : 'Pause');
    show('paused', on);
  }
  function episode(n){ return EPISODES.find(e => e.n === n); }
  function openEpisode(n, auto){
    const e = episode(n); if(!e){ goHome(); return; }
    resetStage();
    S.ep = 'ep' + n; S.auto = !!auto; S.cur = e; document.body.classList.toggle('auto', !!auto);
    $('muteBtn').style.display = $('homeBtn').style.display = $('pauseBtn').style.display = auto ? 'none' : '';
    const hasNext = !!episode(n + 1);
    $('skipBtn').style.display = (auto || !hasNext) ? 'none' : '';
    $('pNextBtn').style.display = hasNext ? '' : 'none';
    $('menu').style.display = 'none';
    $('scene').innerHTML = e.scene();
    if(e.setup) e.setup(API);
    $('startNum').textContent = ('Season ' + (e.season || 1) + ' · ') + 'Episode ' + n;
    $('startTitle').textContent = e.title;
    show('start', true);
    if(auto){ ac(); begin(); }
  }
  async function begin(){
    const e = S.cur; const t = S.token;
    show('start', false);
    if(!S.auto) T.hit(S.ep + '-start');
    $('playBtn').textContent = 'Loading…';
    await Promise.race([loadAudio(S.ep), new Promise(r => setTimeout(r, 8000))]);
    $('playBtn').textContent = '▶ Play';
    if(t !== S.token) return;
    try{
      await e.run(API);
      celebrate();
      for(const k of (e.outro || ['a_super'])) if(!S.said.has(k)) await say(k);
      await wait(1400);
      $('tipText').textContent = e.tip;
      $('grownText').textContent = e.grown || ''; $('grownBox').classList.toggle('hidden', !e.grown); $('end').classList.toggle('hasGrown', !!e.grown);
      $('nextBtn').style.display = episode(e.n + 1) ? '' : 'none';
      show('end', true);
      try{ localStorage.setItem('ea_done_' + e.n, '1'); }catch(err){}
      if(!S.auto) T.hit(S.ep + '-finish');
      if(!S.said.has(e.tipKey || 'a_tip')) await say(e.tipKey || 'a_tip');
      if(window.__onEnd) window.__onEnd(e.n);
    }catch(err){ if(err !== Abort){ console.error(err); T.err('error-' + S.ep + '-' + clean(err && err.message || err)); } }
  }
  function goHome(){
    resetStage();
    $('menu').style.display = ''; syncCtrls();
    const g = $('grid'); g.innerHTML = '';
    let lastSeason = 0;
    EPISODES.forEach(e => {
      const sn = e.season || 1;
      if(sn !== lastSeason){
        lastSeason = sn;
        const h = document.createElement('div'); h.className = 'season';
        h.innerHTML = sn === 1 ? '<b>Season 1</b><span>Fixing things at home</span>' : sn === 2 ? '<b>Season 2</b><span>The Trip to Nepal</span>' : sn === 3 ? '<b>Season 3</b><span>Mission to the Planets</span>' : sn === 4 ? '<b>Season 4</b><span>Frosty Moon: First Principles</span>' : sn === 5 ? '<b>Season 5</b><span>Big Ideas</span>' : sn === 6 ? '<b>Season 6</b><span>Cousin Week at the Lake</span>' : sn === 7 ? '<b>Season 7</b><span>The Spy Club Next Door</span>' : sn === 8 ? '<b>Season 8</b><span>Treasure Map West</span>' : sn === 9 ? '<b>Season 9</b><span>Time Gate Rome</span>' : sn === 10 ? '<b>Season 10</b><span>Castles and Codes</span>' : sn === 11 ? '<b>Season 11</b><span>Spies of Space and Time</span>' : sn === 12 ? '<b>Season 12</b><span>Evan\'s Build Lab</span>' : sn === 13 ? '<b>Season 13</b><span>Kitchen Lab</span>' : sn === 14 ? '<b>Season 14</b><span>Inside Me</span>' : sn === 15 ? '<b>Season 15</b><span>Planet Lab</span>' : sn === 16 ? '<b>Season 16</b><span>Animal Detectives</span>' : sn === 17 ? '<b>Season 17</b><span>Money and Numbers</span>' : sn === 18 ? '<b>Season 18</b><span>Big Feelings at Play</span>' : sn === 19 ? '<b>Season 19</b><span>Shivu’s Big Visit</span>' : sn === 20 ? '<b>Season 20</b><span>Time Fixers: Oil Through Time</span>' : '<b>Season 21</b><span>Time Fixers: Fracking and New Water</span>';
        g.appendChild(h);
      }
      let done = false; try{ done = localStorage.getItem('ea_done_' + e.n) === '1'; }catch(err){}
      const b = document.createElement('button'); b.className = 'ep' + (done ? ' done' : '');
      b.innerHTML = '<div class="ico">' + e.icon + '</div><div class="num">Episode ' + e.n + (done ? ' ✓' : '') + '</div><div class="t">' + e.title + '</div><div class="s">' + e.setting + '</div>';
      b.onclick = () => { location.hash = 'ep-' + e.n; };
      g.appendChild(b);
    });
    /* season shortcuts and a Keep playing button */
    const j = $('jump'); if(j){ j.innerHTML = '';
      g.querySelectorAll('.season').forEach((h, i) => { const b = document.createElement('button'); b.textContent = 'Season ' + (i + 1);
        b.onclick = () => { const m = $('menu'); m.scrollTo({ top:h.offsetTop - (m.querySelector('.sitenav').offsetHeight || 0) - 8, behavior:'smooth' }); }; j.appendChild(b); }); }
    const cb = $('contBtn'); if(cb){ let nx = EPISODES[0];
      try{ nx = EPISODES.find(x => localStorage.getItem('ea_done_' + x.n) !== '1') || EPISODES[0]; }catch(err){}
      cb.textContent = '▶ Keep playing: Episode ' + nx.n; cb.onclick = () => { location.hash = 'ep-' + nx.n; }; }
  }
  function route(){
    const m = (location.hash || '').match(/^#ep-(\d+)(-auto)?$/);
    if(m) openEpisode(parseInt(m[1], 10), !!m[2]); else goHome();
  }

  const API = { $, node, el, NS, svg, say, react, wait, anim, tap, choice, taps, drag, slider, tone, scan, scanOff, evanTo, evanSet, evanLean, evanHold, evanHide,
    aamaTo, aamaSet, aamaHide, evanSuit, evanPPE, cast, person, personTo, personOut, personDrop, people, celebrate, sfx, loop, every, bbox, get EV(){ return EV; }, get AA(){ return AA; }, get auto(){ return S.auto; } };

  window.Game = {
    API,
    boot(){
      rigEvan();
      $('playBtn').onclick = () => { ac(); try{ const a = S.ac, b = a.createBuffer(1,1,22050), s = a.createBufferSource(); s.buffer = b; s.connect(a.destination); s.start(); }catch(e){} begin(); };
      $('againBtn').onclick = () => { ac(); openEpisode(S.cur.n); begin(); };
      $('nextBtn').onclick = () => { location.hash = 'ep-' + (S.cur.n + 1); };
      document.querySelectorAll('[data-go="home"]').forEach(b => b.onclick = () => { location.hash = 'home'; });
      $('homeBtn').onclick = () => { location.hash = 'home'; };
      $('pauseBtn').onclick = () => setPaused(!PT.paused);
      $('resumeBtn').onclick = () => setPaused(false);
      $('skipBtn').onclick = $('pNextBtn').onclick = () => { if(S.cur && episode(S.cur.n + 1)) location.hash = 'ep-' + (S.cur.n + 1); };
      document.addEventListener('keydown', ev => { if(ev.code === 'Space' && $('menu').style.display === 'none' && !S.auto){ ev.preventDefault(); setPaused(!PT.paused); } });
      document.addEventListener('visibilitychange', () => { if(document.hidden && !S.auto && $('menu').style.display === 'none') setPaused(true); });
      $('muteBtn').onclick = () => {
        S.muted = !S.muted; $('muteBtn').textContent = S.muted ? '🔇' : '🔊';
        loops.forEach(h => h.g.gain.value = S.muted ? 0 : h.vol);
        if(S.muted) stopVoice(); else ac();
      };
      svg.querySelectorAll('.hit[data-k]').forEach(h => h.addEventListener('pointerdown', () => {
        ac();
        if(!pending) { if(h.dataset.k === 'aama'){ sfx.beep(); anim($('aamaSpin'), [{transform:'rotate(0)'},{transform:'rotate(-6deg)'},{transform:'rotate(6deg)'},{transform:'rotate(0)'}], {duration:500}); } else { tone(660,.1,'sine',.1); tone(880,.12,'sine',.1,.1); } }
      }));
      setInterval(syncCtrls, 150);
      window.addEventListener('hashchange', route);
      route();
    }
  };
})();
