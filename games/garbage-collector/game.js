/* Garbage Collector Gardens: rendering + input. Rules live in core.js. */
(function () {
  const W = 320, H = 200;
  const cv = document.getElementById('cv');
  const ctx = cv.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  const $ = (id) => document.getElementById(id);
  const ui = {
    name: $('levelName'), dots: $('dots'), cuts: $('cuts'), alive: $('alive'), hint: $('hint'),
    run: $('run'), reset: $('reset'), overlay: $('overlay'), ovTitle: $('ovTitle'),
    ovBody: $('ovBody'), ovBtn: $('ovBtn'), card: document.querySelector('.card'),
  };

  const COL = {
    outline: '#0e0a1f', keep: '#7ee0a8', keepHi: '#c9ffe0', trash: '#b38be8', trashDim: '#7d62a8',
    rope: '#8d86b8', ropeHot: '#ffd866', cut: '#ff7a90', grass: '#171233', dot: '#241c48',
    trunk: '#8a5a3b', leaf: '#4bbf6b', leafHi: '#7ee08c', gold: '#ffd866',
  };

  // 11x9 critter sprites. o=outline b=body w=white k=dark m=mouth
  const AWAKE = [
    '...ooooo...', '..obbbbbo..', '.obbbbbbbo.', '.obwkbwkbo.', '.obbbbbbbo.',
    '.obbmmmbbo.', '.obbbbbbbo.', '..ooooooo..', '..o.o.o.o..',
  ];
  const SLEEPY = [
    '...ooooo...', '..obbbbbo..', '.obbbbbbbo.', '.obkkbkkbo.', '.obbbbbbbo.',
    '.obbbmbbbo.', '.obbbbbbbo.', '..ooooooo..', '..o.o.o.o..',
  ];
  const HEART = ['.x.x.', 'xxxxx', 'xxxxx', '.xxx.', '..x..'];
  const R = 9; // node hit radius for rope shortening

  let level, edges, cuts, phase, t, dist, result, particles, hover, progress, levelIdx;

  function loadProgress() {
    try { return Math.min(parseInt(localStorage.getItem('gcg-unlocked') || '0', 10) || 0, LEVELS.length - 1); }
    catch (e) { return 0; }
  }
  function saveProgress(n) { try { localStorage.setItem('gcg-unlocked', String(n)); } catch (e) { /* ignore */ } }

  function buildEdges() {
    const byId = new Map(level.nodes.map((n) => [n.id, n]));
    const has = new Set(level.edges.map(([a, b]) => a + '>' + b));
    edges = level.edges.map(([a, b], i) => {
      const A = byId.get(a), B = byId.get(b);
      const dx = B.x - A.x, dy = B.y - A.y, len = Math.hypot(dx, dy) || 1;
      const ux = dx / len, uy = dy / len;
      const p0 = { x: A.x + ux * R, y: A.y + uy * R };
      const p1 = { x: B.x - ux * (R + 2), y: B.y - uy * (R + 2) };
      const bend = has.has(b + '>' + a) ? 14 : 0;
      const c = { x: (p0.x + p1.x) / 2 - uy * bend, y: (p0.y + p1.y) / 2 + ux * bend };
      const pts = [];
      for (let s = 0; s <= 20; s++) pts.push(bez(p0, c, p1, s / 20));
      return { i, from: a, to: b, p0, c, p1, pts };
    });
  }
  function bez(p0, c, p1, s) {
    const u = 1 - s;
    return { x: u * u * p0.x + 2 * u * s * c.x + s * s * p1.x, y: u * u * p0.y + 2 * u * s * c.y + s * s * p1.y };
  }

  function start(idx) {
    levelIdx = idx;
    level = LEVELS[idx];
    cuts = new Set();
    phase = 'play'; t = 0; dist = null; result = null; particles = []; hover = -1;
    buildEdges();
    ui.overlay.classList.add('hidden');
    ui.hint.textContent = level.hint;
    renderHud();
  }

  function renderHud() {
    ui.name.textContent = `Level ${levelIdx + 1}: ${level.name}`;
    ui.cuts.textContent = `cuts left: ${level.budget - cuts.size}`;
    const alive = level.nodes.length - (phase === 'result' || phase === 'sweep' ? deadIds().size : 0);
    ui.alive.textContent = `critters: ${alive}`;
    ui.dots.innerHTML = '';
    LEVELS.forEach((_, i) => {
      const b = document.createElement('button');
      b.textContent = String(i + 1);
      b.disabled = i > progress;
      b.className = (i === levelIdx ? 'cur ' : '') + (i < progress ? 'done' : '');
      b.onclick = () => start(i);
      ui.dots.appendChild(b);
    });
    ui.run.disabled = phase !== 'play';
    ui.reset.disabled = phase !== 'play';
  }
  function deadIds() {
    return new Set(level.nodes.filter((n) => !dist || !dist.has(n.id)).map((n) => n.id));
  }

  // ---- input ----
  function pointer(ev) {
    const r = cv.getBoundingClientRect();
    return { x: ((ev.clientX - r.left) / r.width) * W, y: ((ev.clientY - r.top) / r.height) * H };
  }
  function edgeAt(p) {
    let best = -1, bd = 6;
    for (const e of edges) {
      for (const q of e.pts) {
        const d = Math.hypot(q.x - p.x, q.y - p.y);
        if (d < bd) { bd = d; best = e.i; }
      }
    }
    return best;
  }
  cv.addEventListener('mousemove', (ev) => {
    if (phase !== 'play') return;
    hover = edgeAt(pointer(ev));
    cv.style.cursor = hover >= 0 ? 'pointer' : 'default';
  });
  cv.addEventListener('mouseleave', () => { hover = -1; });
  cv.addEventListener('click', (ev) => {
    if (phase !== 'play') return;
    const i = edgeAt(pointer(ev));
    if (i < 0) return;
    if (cuts.has(i)) cuts.delete(i);
    else if (cuts.size < level.budget) cuts.add(i);
    else flash('No cuts left. Click a cut rope to undo it.');
    renderHud();
  });
  function flash(msg) { ui.hint.textContent = msg; }

  ui.run.onclick = runGC;
  ui.reset.onclick = () => { if (phase === 'play') { cuts.clear(); renderHud(); } };
  window.addEventListener('keydown', (ev) => {
    if (ev.code === 'Space') { ev.preventDefault(); if (!ui.overlay.classList.contains('hidden')) ui.ovBtn.click(); else runGC(); }
    if (ev.key === 'r' || ev.key === 'R') ui.reset.click();
  });

  function runGC() {
    if (phase !== 'play') return;
    result = evaluate(level, cuts);
    dist = result.dist;
    phase = 'mark'; t = 0;
    ui.hint.textContent = 'Mark phase: walking every reference from the root...';
    renderHud();
  }

  // ---- loop ----
  const STEP = 0.5;
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    update(dt);
    draw();
    requestAnimationFrame(frame);
  }
  function maxDist() { let m = 0; dist.forEach((d) => { if (d > m) m = d; }); return m; }

  function update(dt) {
    t += dt;
    if (phase === 'mark' && t > (maxDist() + 1) * STEP + 0.3) {
      phase = 'sweep'; t = 0;
      ui.hint.textContent = 'Sweep phase: freeing everything unmarked.';
      level.nodes.filter((n) => !dist.has(n.id)).forEach((n) => burst(n));
      renderHud();
    } else if (phase === 'sweep' && t > 1.0) {
      phase = 'result'; t = 0;
      finish();
      renderHud();
    }
    particles.forEach((p) => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 60 * dt; p.life -= dt; });
    particles = particles.filter((p) => p.life > 0);
  }
  function burst(n) {
    for (let i = 0; i < 16; i++) {
      const a = Math.random() * Math.PI * 2, s = 20 + Math.random() * 40;
      particles.push({ x: n.x, y: n.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 20, life: 0.6 + Math.random() * 0.4, c: n.kind === 'keep' ? COL.keep : COL.trash });
    }
  }

  function finish() {
    ui.card.className = 'card';
    if (result.ok) {
      ui.card.classList.add('good');
      const last = levelIdx === LEVELS.length - 1;
      ui.ovTitle.textContent = last ? 'Heap clean. All levels done!' : 'Heap clean!';
      ui.ovBody.textContent = level.lesson + (last ? ' Thanks for tidying the garden.' : '');
      ui.ovBtn.textContent = last ? 'Play again' : 'Next level';
      ui.ovBtn.onclick = () => start(last ? 0 : levelIdx + 1);
      if (levelIdx >= progress) { progress = Math.min(levelIdx + 1, LEVELS.length - 1); saveProgress(progress); }
      if (last) progress = LEVELS.length - 1;
    } else {
      ui.card.classList.add('bad');
      if (result.lost.length) {
        ui.ovTitle.textContent = 'NullPointerException';
        ui.ovBody.textContent = `The GC freed ${result.lost.length} critter(s) the program still needed. Keep every awake critter reachable from the root.`;
      } else {
        ui.ovTitle.textContent = 'Memory leak!';
        ui.ovBody.textContent = `${result.leaks.length} sleepy critter(s) are still reachable, so the GC could not free them. Follow the arrows from the root.`;
      }
      ui.ovBtn.textContent = 'Try again';
      ui.ovBtn.onclick = () => { phase = 'play'; t = 0; dist = null; result = null; particles = []; ui.overlay.classList.add('hidden'); ui.hint.textContent = level.hint; renderHud(); };
    }
    ui.overlay.classList.remove('hidden');
  }

  // ---- drawing ----
  function px(x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); }
  function sprite(map, cx, cy, pal) {
    const ox = Math.round(cx - map[0].length / 2), oy = Math.round(cy - map.length / 2);
    map.forEach((row, y) => [...row].forEach((ch, x) => { if (pal[ch]) px(ox + x, oy + y, 1, 1, pal[ch]); }));
  }
  function marked(id) {
    if (!dist || !dist.has(id)) return false;
    return phase !== 'play' && t >= dist.get(id) * STEP;
  }
  function isGone(n) {
    if (!dist || dist.has(n.id)) return false;
    return phase === 'sweep' ? t > 0.15 : phase === 'result';
  }

  function drawBackground() {
    px(0, 0, W, H, COL.grass);
    for (let y = 8; y < H; y += 16) for (let x = 8; x < W; x += 16) px(x, y, 1, 1, COL.dot);
  }

  function drawEdge(e) {
    const isCut = cuts.has(e.i);
    let col = COL.rope;
    if (isCut) col = COL.cut;
    else if (phase !== 'play' && marked(e.from) && dist.has(e.to) && t >= dist.get(e.to) * STEP - 0.2) col = COL.ropeHot;
    else if (e.i === hover && phase === 'play') col = '#ffffff';
    const hideAll = phase === 'result' && dist && !dist.has(e.from) ;
    if (hideAll || ((phase === 'sweep' || phase === 'result') && dist && (!dist.has(e.from) || !dist.has(e.to)))) return;
    ctx.fillStyle = col;
    const pts = e.pts;
    for (let k = 0; k < pts.length; k++) {
      if (isCut && k > 6 && k < 14) continue; // the gap
      if (!isCut && k % 2 === 1 && e.i !== hover) { /* solid rope: draw every point */ }
      px(pts[k].x, pts[k].y, 1, 1, col);
      px(pts[k].x + 1, pts[k].y, 1, 1, col);
    }
    if (isCut) { // little x at the gap
      const m = pts[10];
      px(m.x - 2, m.y - 2, 1, 1, col); px(m.x + 2, m.y - 2, 1, 1, col); px(m.x, m.y, 1, 1, col);
      px(m.x - 2, m.y + 2, 1, 1, col); px(m.x + 2, m.y + 2, 1, 1, col);
    } else { // arrowhead
      const a = pts[pts.length - 1], b = pts[pts.length - 4];
      const ang = Math.atan2(a.y - b.y, a.x - b.x);
      for (const s of [-0.5, 0.5]) for (let r = 1; r <= 4; r++) px(a.x - Math.cos(ang + s) * r, a.y - Math.sin(ang + s) * r, 1, 1, col);
    }
  }

  function drawRoot(n) {
    const lit = phase !== 'play';
    const leaf = lit ? COL.leafHi : COL.leaf;
    px(n.x - 2, n.y + 2, 4, 9, COL.trunk);
    px(n.x - 9, n.y - 9, 18, 4, leaf); px(n.x - 11, n.y - 5, 22, 6, leaf); px(n.x - 9, n.y + 1, 18, 3, leaf);
    px(n.x - 5, n.y - 11, 10, 2, leaf);
    px(n.x - 6, n.y - 6, 2, 2, COL.leafHi); px(n.x + 2, n.y - 3, 2, 2, COL.leafHi);
    ctx.fillStyle = '#d8ffe4'; ctx.font = '7px monospace'; ctx.textAlign = 'center';
    ctx.fillText('ROOT', n.x, n.y + 19);
  }

  function drawCritter(n) {
    const isKeep = n.kind === 'keep';
    const lit = marked(n.id);
    let body = isKeep ? COL.keep : COL.trash;
    if (lit) body = isKeep ? COL.keepHi : '#e2cdff';
    const bob = phase === 'play' ? Math.round(Math.sin(performance.now() / 380 + n.x) * 1) : 0;
    const pal = { o: COL.outline, b: body, w: '#fff', k: COL.outline, m: COL.outline };
    sprite(isKeep ? AWAKE : SLEEPY, n.x, n.y + bob, pal);
    if (isKeep) sprite(HEART, n.x, n.y - 12 + bob, { x: COL.gold });
    else if (phase === 'play' || phase === 'mark') {
      ctx.fillStyle = COL.trashDim; ctx.font = '7px monospace'; ctx.textAlign = 'left';
      const z = Math.floor(performance.now() / 500) % 2;
      ctx.fillText('z', n.x + 7, n.y - 5 - z); ctx.fillText('Z', n.x + 11, n.y - 9 - z);
    }
    if (lit && phase === 'mark') { // mark ring
      ctx.strokeStyle = COL.ropeHot; ctx.lineWidth = 1;
      ctx.strokeRect(Math.round(n.x - 8) + 0.5, Math.round(n.y - 7) + 0.5, 16, 15);
    }
  }

  function draw() {
    drawBackground();
    for (const e of edges) drawEdge(e);
    for (const n of level.nodes) {
      if (isGone(n)) continue;
      if (n.kind === 'root') drawRoot(n); else drawCritter(n);
    }
    for (const p of particles) px(p.x, p.y, 2, 2, p.c);
  }

  progress = loadProgress();
  start(Math.min(progress, LEVELS.length - 1));
  requestAnimationFrame(frame);
})();
