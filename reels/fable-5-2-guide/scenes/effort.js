// ═════════════ 08 · EFFORT  [FB_CUT.effort → FB_CUT.cta] · "try low effort first" ═════════════
// "And try low effort first. On one tough exam, it matched Opus's best score for under a tenth of the cost."
// Stage: the FABLE unit carries over from the advisor scene (x 340 y 760 s 0.75, dial MED, lamp lit, RUNNING).
//   try      → close-up: the unit springs bigger toward the centre (dial in reach)
//   low      → the dial CLICKS from MED to LOW (needle overshoots, kick, click); the fan winds down, vents cool
//   effort   → a LOW EFFORT callout lens pops beside the dial · first → a TRY FIRST flag snaps onto it
//   (then)   → the unit steps back, small, top-left, still humming
//   tough    → an exam paper drops: HUMANITY'S LAST EXAM · exam → FABLE 5.2 · LOW is written on the name line, the pen
//              starts ticking answers
//   matched  → the paper steps aside; a score track pops: the LOW-EFFORT FABLE marker slides along it
//   Opus's   → the OPUS 5.5 BEST marker appears from the other end · best → they meet · score → "=" slams (kick, stamp)
//   under    → two price tags swing onto a rail (OPUS 5.5 BEST · COST and LOW-EFFORT FABLE · COST)
//   tenth    → the FABLE tag shrinks to a tenth, its cost bar drops to a sliver · cost → UNDER 1/10 THE COST stamps
// Every beat lands before FB_CUT.cta − 0.3 (the shutter wipe covers the last 0.24 s).
(() => {
  const S0 = FB_CUT.effort, S1 = FB_CUT.cta;
  const T_TRY = wi(192), T_LOW = wi(193), T_EFF = wi(194), T_FIRST = wi(195);
  const T_TOUGH = wi(198), T_EXAM = wi(199);
  const T_MATCH = wi(201), T_OPS = wi(202), T_BEST = wi(203), T_SCORE = wi(204);
  const T_UNDER = wi(206), T_TENTH = wi(208), T_COST = Math.min(wi(211), S1 - 0.36);
  const T_SHRINK = Math.min(T_FIRST + 0.45, T_TOUGH - 0.5);
  const T_PEN = [0, 1, 2, 3].map(k => T_EXAM + 0.32 + k * 0.2);
  // carry-over spot (= advisor's end) and the stage spots
  const U0 = { x: 340, y: 760, s: 0.75 }, U_BIG = { x: 430, y: 820, s: 1.25 }, U_SIDE = { x: 235, y: 610, s: 0.52 };
  const EXAM_A = { x: 520, y: 960 }, EXAM_B = { x: 300, y: 1000, s: 0.78 };
  const TRACK = { x: 730, y: 650 }, TAGS = { x: 780, y: 870 };
  const DIAL = { x: 172, y: 105 };                          // dial centre inside fbUnit (local)

  // ── sound + camera ──
  cue(T_LOW + 0.01, 'click', 0); kick(T_LOW + 0.03, 0.9, 0.8);
  cue(T_EFF + 0.02, 'pop', -4);
  cue(T_PEN[0], 'tick', -5);
  cue(T_BEST, 'swoosh', -7);
  cue(T_SCORE + 0.02, 'stamp', -1); kick(T_SCORE + 0.04, 0.8, 0.7);
  cue(T_TENTH + 0.02, 'swoosh', -5);
  cue(T_COST + 0.04, 'stamp', -2);

  // ═══ the unit, its dial and the LOW EFFORT callout ═══
  const efDialV = t => springTo(t, [[-1e9, 1], [T_LOW, 0]], 3.2, 0.26);
  const efFan = t => springTo(t, [[-1e9, 1.8], [T_LOW + 0.05, 0.4]], 1.4, 0.7);
  function efDialSparks(K, t) {
    const d = t - T_LOW; if (d < 0 || d > 0.5) return;
    burst(K, DIAL.x, DIAL.y, d, { n: 10, r0: 70, r1: 130, color: C.red, lw: 6, dur: 0.35 });
    shock(K, DIAL.x, DIAL.y, d, { r: 120, color: C.ink, lw: 5, dur: 0.4 });
  }
  function efLens(T, K, t) {
    const p = clamp(pop(t - T_EFF, 2.8, 0.45), 0, 1.3); if (p <= 0) return;
    const cx = DIAL.x + 250, cy = DIAL.y - 40, wob = Math.sin(t * 2.4) * 2;
    line(K, DIAL.x + 40, DIAL.y - 10, cx - 92 * p, cy + 10, C.ink, 5);
    X([T, K], cx, cy, p, -6 + wob, () => {
      circle(T, 10, 12, 100, C.k45);
      circle(K, 0, 0, 100, '#FFFDF9', C.ink, 6);
      circle(K, 0, 0, 84, null, C.red, 3);
      text(K, 'LOW', 0, 16, { font: F.anton, size: 78, color: C.red, ls: 2 });
      text(K, 'EFFORT', 0, 52, { font: F.voice, size: 24, color: C.ink, ls: 3 });
    });
    efFirstFlag(T, K, t, cx, cy);
  }
  function efFirstFlag(T, K, t, cx, cy) {
    const p = clamp(pop(t - T_FIRST, 3, 0.4), 0, 1.3); if (p <= 0) return;
    const sw = pendulum(t - T_FIRST, 16, 1.8, 2.4) + Math.sin(t * 3) * 2;
    X([T, K], cx + 40, cy - 100, p, sw, () => {
      line(K, 0, 0, 0, -110, C.ink, 6);
      K.beginPath(); K.moveTo(0, -110); K.lineTo(150, -90); K.lineTo(0, -54); K.closePath();
      K.fillStyle = C.red; K.fill(); K.lineWidth = 4; K.strokeStyle = C.ink; K.stroke();
      text(K, 'TRY FIRST', 58, -76, { font: F.voice, size: 22, color: '#FFFDF9', ls: 1 });
    });
  }
  // the unit cools down after the click: steam wisps curl up from the vents
  function efWisp(K, x, y, ph, a) {
    K.save(); K.globalAlpha *= a; K.lineWidth = 6; K.lineCap = 'round'; K.strokeStyle = '#8a8076';
    K.beginPath(); K.moveTo(x, y);
    for (let k = 1; k <= 8; k++) K.lineTo(x + Math.sin(ph + k * 0.8) * 10, y - k * 12);
    K.stroke(); K.restore();
  }
  function efSteam(T, K, t) {
    const d = t - T_LOW; if (d < 0) return;
    const a = Math.min(1, d / 0.2) * (0.35 + 0.65 * Math.exp(-d * 0.8));
    for (let i = 0; i < 4; i++) {
      const cyc = (d * 0.9 + i * 0.25) % 1, x = -40 + i * 42;
      efWisp(K, x, 30 - cyc * 90, t * 4 + i, a * (1 - cyc));
    }
  }
  function efUnitDraw(T, K, t, e) {
    const low = t >= T_LOW;
    fbUnit(T, K, t, { dial: efDialV(t), lamp: 1, hot: !low, fan: efFan(t) });
    efDialSparks(K, t);
    efSteam(T, K, t);
    if (low) { const a = win(t, T_LOW, T_SHRINK, 0.05, 0.3); if (a > 0) glow(T, DIAL.x, DIAL.y, 180, 180, 0.45 * a); }
    efLens(T, K, t);
  }
  const efDialWorld = t => { const g = ST.at('unit', t) || U_BIG; return [g.x + DIAL.x * g.s, g.y + DIAL.y * g.s]; };

  // ═══ the exam paper ═══
  function efExamHead(K, x, y, w) {
    K.save(); rr(K, x, y, w, 110, 20); K.clip(); K.fillStyle = FB_DARK; K.fillRect(x, y, w, 110); K.restore();
    line(K, x, y + 110, x + w, y + 110, C.ink, 4);
    text(K, "HUMANITY'S", x + w / 2, y + 50, { font: F.anton, size: 44, color: '#FFFDF9', ls: 2 });
    text(K, 'LAST EXAM', x + w / 2, y + 96, { font: F.anton, size: 44, color: C.red, ls: 2 });
  }
  // "tough": the title gets an accent marker swipe, strain lines jitter around the paper
  function efHeadSwipe(K, t, x, y, w) {
    const p = E.outCubic(P(t, T_EXAM, 0.2)); if (p <= 0) return;
    fillRR(K, x + 120, y + 100, (w - 240) * p, 8, 4, C.red);
  }
  function efStrain(K, t, w, h) {
    const a = win(t, T_TOUGH + 0.05, T_MATCH - 0.1, 0.1, 0.25); if (a <= 0) return;
    K.save(); K.globalAlpha *= a;
    for (let i = 0; i < 6; i++) {
      const side = i % 2 ? 1 : -1, yy = -h / 3 + Math.floor(i / 2) * (h / 3), j = Math.sin(t * 30 + i) * 6;
      const x0 = side * (w / 2 + 26 + j), x1 = side * (w / 2 + 70 + j);
      line(K, x0, yy - 14, x1, yy - 26, C.ink, 5);
      line(K, x0, yy + 14, x1, yy + 26, C.ink, 5);
    }
    K.restore();
  }
  function efNameLine(K, x, y, t) {
    text(K, 'NAME', x, y, { font: F.mono, weight: 700, size: 20, color: '#8a8076', align: 'left' });
    line(K, x + 70, y + 6, x + 440, y + 6, C.ink, 2);
    const s = typedStr('FABLE 5.2 · LOW', t, T_EXAM, 30);
    text(K, s, x + 84, y - 2, { font: F.voice, size: 30, color: C.red, align: 'left' });
  }
  function efQuestionRow(K, x, y, k, t) {
    text(K, 'Q' + (k + 1), x, y + 10, { font: F.mono, weight: 700, size: 22, color: C.ink, align: 'left' });
    fillRR(K, x + 56, y - 8, [300, 240, 330, 270][k], 12, 6, '#DDD9D1');
    fillRR(K, x + 56, y + 12, [180, 260, 140, 210][k], 12, 6, '#E6E3DC');
    strokeRR(K, x + 400, y - 16, 40, 40, 8, C.ink, 3);
    const p = clamp((t - T_PEN[k]) / 0.14);
    if (p > 0) check(K, x + 421, y + 4, 34, p, C.red, 6);
  }
  // red-pen loop around the score once the markers meet
  function efRedPen(K, t, x, y) {
    const p = E.outCubic(P(t, T_SCORE + 0.08, 0.32)); if (p <= 0) return;
    scribbleCircle(K, x, y, 76, 72, p, C.red, 6, 3);
  }
  // dog-eared corner + a staple: it's a real paper
  function efCornerFold(K, x, y, w) {
    K.beginPath(); K.moveTo(x + w - 46, y + 110); K.lineTo(x + w, y + 110); K.lineTo(x + w, y + 156); K.closePath();
    K.fillStyle = '#E6E3DC'; K.fill(); K.lineWidth = 3; K.strokeStyle = C.ink; K.stroke();
    line(K, x + 24, y + 128, x + 52, y + 120, '#8a8076', 5);
  }
  function efPencil(K, T, t, x, y) {
    let k = T_PEN.findIndex(tp => t < tp + 0.1); if (k < 0) k = T_PEN.length - 1;
    const tx = x + 420, ty = y + k * 74 - 4, bob = Math.sin(t * 24) * 3 * (t > T_EXAM && t < T_PEN[3] + 0.2 ? 1 : 0.2);
    X([T, K], tx + 30, ty - 30 + bob, 1, 38, () => {
      fillRR(T, -10, -12, 22, 150, 6, C.k45);
      fillRR(K, -12, -18, 24, 130, 4, '#E8B93A'); strokeRR(K, -12, -18, 24, 130, 4, C.ink, 3);
      fillRR(K, -12, 96, 24, 18, 2, '#8a8076');
      K.beginPath(); K.moveTo(-12, -18); K.lineTo(0, -46); K.lineTo(12, -18); K.closePath(); K.fillStyle = '#F3DDB3'; K.fill(); K.lineWidth = 3; K.strokeStyle = C.ink; K.stroke();
      K.beginPath(); K.moveTo(-4, -38); K.lineTo(0, -46); K.lineTo(4, -38); K.closePath(); K.fillStyle = C.ink; K.fill();
    });
  }
  function efScoreSeal(K, t, x, y) {
    const done = t >= T_SCORE, p = done ? clamp(pop(t - T_SCORE, 3, 0.45), 0, 1.3) : 1;
    X([K], x, y, done ? p : 1 + Math.sin(t * 5) * 0.03, done ? -8 : 0, () => {
      circle(K, 0, 0, 52, done ? C.red : '#F3F1EC', C.ink, 4);
      text(K, done ? '=' : '?', 0, done ? 26 : 22, { font: F.anton, size: done ? 78 : 62, color: done ? '#FFFDF9' : '#8a8076' });
    });
    text(K, 'SCORE', x, y + 80, { font: F.voice, size: 20, color: C.ink, ls: 2 });
  }
  function efExamDraw(T, K, t, e) {
    const w = 520, h = 560, x = -w / 2, y = -h / 2;
    const quake = t > T_EXAM && t < T_EXAM + 0.4 ? Math.sin(t * 70) * 3 * (1 - (t - T_EXAM) / 0.4) : 0;
    efStrain(K, t, w, h);
    X([T, K], quake, 0, 1, -3, () => {
      fillRR(T, x + 14, y + 16, w, h, 20, C.k45);
      fillRR(K, x, y, w, h, 20, '#FFFDF9'); strokeRR(K, x, y, w, h, 20, e.newest ? C.red : C.ink, 4);
      efExamHead(K, x, y, w);
      efHeadSwipe(K, t, x, y, w);
      efNameLine(K, x + 30, y + 160, t);
      for (let k = 0; k < 4; k++) efQuestionRow(K, x + 30, y + 222 + k * 74, k, t);
      efScoreSeal(K, t, x + w - 80, y + h - 80);
      efRedPen(K, t, x + w - 80, y + h - 80);
      efCornerFold(K, x, y, w);
      efPencil(K, T, t, x + 30, y + 222);
    });
  }

  // ═══ the score track: two markers meet, "=" ═══
  const efFableX = t => springTo(t, [[-1e9, -210], [T_MATCH + 0.05, -120], [T_BEST, 0]], 2.2, 0.5);
  const efOpusX = t => springTo(t, [[-1e9, 210], [T_BEST, 0]], 2.2, 0.5);
  // a dotted motion trail behind the FABLE marker while it races along the track
  function efTrail(K, t) {
    for (let k = 1; k <= 5; k++) {
      const x0 = efFableX(t - k * 0.04), x1 = efFableX(t);
      if (Math.abs(x1 - x0) < 4) continue;
      circle(K, x0, -40, 7 - k, accentA(0.6 - k * 0.1));
    }
  }
  function efTrackBar(K, t) {
    fillRR(K, -236, -8, 472, 16, 8, '#E6E3DC'); strokeRR(K, -236, -8, 472, 16, 8, C.ink, 3);
    for (let i = 0; i <= 10; i++) line(K, -230 + i * 46, 8, -230 + i * 46, i % 5 ? 18 : 26, C.ink, 2);
    const fx = efFableX(t); fillRR(K, -230, -6, fx + 230, 12, 6, C.red);
  }
  function efFableMarker(K, T, t) {
    const x = efFableX(t), lean = (efFableX(t + 0.03) - x) * -0.6;
    X([T, K], x, -14, 1, lean, () => {
      K.beginPath(); K.moveTo(0, 0); K.lineTo(-18, -26); K.lineTo(18, -26); K.closePath(); K.fillStyle = C.red; K.fill(); K.lineWidth = 3; K.strokeStyle = C.ink; K.stroke();
      fillRR(K, -104, -78, 208, 52, 12, C.red); strokeRR(K, -104, -78, 208, 52, 12, C.ink, 3);
      text(K, 'LOW-EFFORT FABLE', 0, -44, { font: F.voice, size: 22, color: '#FFFDF9', ls: 1 });
    });
  }
  function efOpusMarker(K, T, t) {
    const p = clamp(pop(t - T_OPS, 3, 0.45), 0, 1.3); if (p <= 0) return;
    const x = efOpusX(t);
    X([T, K], x, 14, p, 0, () => {
      K.beginPath(); K.moveTo(0, 0); K.lineTo(-18, 26); K.lineTo(18, 26); K.closePath(); K.fillStyle = FB_DARK; K.fill(); K.lineWidth = 3; K.strokeStyle = C.ink; K.stroke();
      fillRR(K, -96, 26, 192, 52, 12, FB_DARK); strokeRR(K, -96, 26, 192, 52, 12, C.ink, 3);
      text(K, 'OPUS 5.5 BEST', 0, 60, { font: F.voice, size: 22, color: '#FFFDF9', ls: 1 });
    });
  }
  function efEquals(T, K, t) {
    const d = t - T_SCORE; if (d < 0) return;
    impact(T, K, 0, 0, d, 0.6, 4);
    const s = d < 0.12 ? lerp(2.4, 1, E.inQuart(d / 0.12)) : 1 + ring(d - 0.12, 5, 10) * 0.06;
    X([T, K], 182, 0, s, -6, () => {
      circle(T, 8, 10, 46, C.k45);
      circle(K, 0, 0, 46, C.red, C.ink, 4);
      fillRR(K, -22, -14, 44, 9, 3, '#FFFDF9'); fillRR(K, -22, 6, 44, 9, 3, '#FFFDF9');
    });
  }
  function efTrackDraw(T, K, t, e) {
    const w = 540, h = 250;
    uiCard(T, K, -w / 2, -h / 2, w, h, { r: 24 });
    text(K, "// HUMANITY'S LAST EXAM · TOP SCORE", -w / 2 + 24, -h / 2 + 34, { font: F.mono, weight: 700, size: 18, color: '#8a8076', align: 'left' });
    X([T, K], 0, 18, 0.92, 0, () => { efTrackBar(K, t); efOpusMarker(K, T, t); efTrail(K, t); efFableMarker(K, T, t); efEquals(T, K, t); });
  }

  // ═══ the price tags: FABLE's shrinks to a tenth ═══
  function efTagShape(K, T, w, h, fill) {
    fillRR(T, -w / 2 + 10, 34, w, h, 16, C.k45);
    K.beginPath(); K.moveTo(-w / 2, 50); K.lineTo(-w / 4, 22); K.lineTo(w / 4, 22); K.lineTo(w / 2, 50); K.lineTo(w / 2, 22 + h); K.lineTo(-w / 2, 22 + h); K.closePath();
    K.fillStyle = fill; K.fill(); K.lineWidth = 4; K.strokeStyle = C.ink; K.stroke();
    circle(K, 0, 44, 10, '#F3F1EC', C.ink, 3);
  }
  // tiny barcode strip: texture of a real price tag (no prices)
  function efBarcode(K, x, y, w) {
    const R = rng(7);
    let cx = x;
    while (cx < x + w) {
      const bw = 1 + Math.floor(R() * 4);
      fillRR(K, cx, y, bw, 12, 0, C.ink);
      cx += bw + 2 + Math.floor(R() * 3);
    }
  }
  function efCostBar(K, x, y, w, frac, col) {
    fillRR(K, x, y, w, 22, 6, '#E6E3DC'); strokeRR(K, x, y, w, 22, 6, C.ink, 2);
    if (frac > 0.005) fillRR(K, x + 2, y + 2, Math.max(6, (w - 4) * frac), 18, 5, col);
  }
  function efPriceTag(T, K, t, o) {
    const sw = (o.swing || 0) + Math.sin(t * 1.9 + o.ph) * 3;
    X([T, K], o.x, 0, o.s, sw, () => {
      line(K, 0, 0, 0, 30, C.ink, 3);
      efTagShape(K, T, 196, 220, o.hot ? '#FFFDF9' : '#FFFDF9');
      text(K, o.top, 0, 102, { font: F.anton, size: 40, color: o.hot ? C.red : C.ink });
      text(K, o.sub, 0, 132, { font: F.voice, size: 20, color: C.ink, ls: 1 });
      text(K, 'COST', -76, 178, { font: F.mono, weight: 700, size: 18, color: '#8a8076', align: 'left' });
      efCostBar(K, -76, 188, 152, o.frac, o.hot ? C.red : FB_DARK);
      efBarcode(K, -60, 150, 120);
    });
  }
  function efRail(K, T) {
    fillRR(T, -232, -6, 470, 18, 9, C.k45);
    fillRR(K, -240, -14, 480, 18, 9, '#8a8076'); strokeRR(K, -240, -14, 480, 18, 9, C.ink, 3);
    for (const bx of [-110, 110]) circle(K, bx, -5, 8, '#DAD7CF', C.ink, 2);
  }
  function efTagsDraw(T, K, t, e) {
    efRail(K, T);
    const shrink = springTo(t, [[-1e9, 1], [T_TENTH, 0.42]], 2.4, 0.5);
    const frac = springTo(t, [[-1e9, 1], [T_TENTH, 0.1]], 2.4, 0.5);
    efPriceTag(T, K, t, { x: -110, s: 1, top: 'OPUS 5.5', sub: 'BEST SCORE', frac: 1, ph: 0, swing: pendulum(t - T_UNDER, 10, 1.4, 2) });
    efPriceTag(T, K, t, { x: 110, s: shrink, top: 'FABLE', sub: 'LOW EFFORT', frac, ph: 1.7, hot: true, swing: pendulum(t - T_TENTH, 22, 2, 2.5) });
    if (t > T_TENTH && t < T_TENTH + 0.5) speedLines(K, 110, 80, -Math.PI / 2, 1 - (t - T_TENTH) / 0.5, { n: 5, len: 60, gap: 22 });
    stamp(K, T, 'UNDER 1/10 THE COST', -10, 262, t - T_COST, { size: 46, rot: -5 });
  }

  // ═══ the stage ═══
  const ST = buildStage([
    { id: 'unit', carry: true, x: U0.x, y: U0.y, s: U0.s, idle: 0.5, nudge: 0.5, focus: [0, -20],
      moves: [[T_TRY, U_BIG], [T_SHRINK, U_SIDE]], draw: efUnitDraw },
    { id: 'exam', t: T_TOUGH, x: EXAM_A.x, y: EXAM_A.y, enter: 'drop', idle: 0.6, focus: [0, -120], moves: [[T_MATCH, EXAM_B]], draw: efExamDraw },
    { id: 'track', t: T_MATCH, x: TRACK.x, y: TRACK.y, enter: 'pop', idle: 0.5, focus: [-60, 0], draw: efTrackDraw },
    { id: 'tags', t: T_UNDER, x: TAGS.x, y: TAGS.y, enter: 'swing', idle: 0.4, focus: [-60, 40], draw: efTagsDraw },
  ], { sfx: true });
  ST.focusOn(efDialWorld, T_TRY + 0.05, T_SHRINK)
    .focusOn(t => { const g = ST.at('exam', t) || EXAM_A; return [g.x - 40 * g.s, g.y - 160 * g.s]; }, T_EXAM, T_MATCH)
    .focusOn([TRACK.x - 120, TRACK.y], T_OPS, T_SCORE + 0.4)
    .focusOn([TAGS.x + 60, TAGS.y + 60], T_TENTH, S1 + 1);

  const MOODS = [
    ['lean', T_LOW - 0.05, T_FIRST + 0.3],
    ['thinking', T_TOUGH, T_MATCH - 0.15, { bubble: [620, 1250] }],
    ['shock', T_SCORE, T_SCORE + 0.4],
    ['nod', T_COST, Math.min(T_COST + 0.35, S1 - 0.3)],
  ];

  SC.effort = {
    label: '// 08 — effort',
    readout: t => ({ k: 'EFFORT', v: FB_EFFORT[clamp(Math.round(efDialV(t)), 0, 4)], hot: t >= T_LOW }),
    cam: t => stageCam(t, ST, { release: S1 - 0.3 }),
    draw(T, K, t) { moodFx(T, K, t, MOODS); ST.draw(T, K, t); },
    guy: t => act(t, mood(t, MOODS, { focus: t => ST.focus(t), faces: [[T_TENTH, S1, { smile: 0.8, brow: 0.4 }]] })),
  };
})();
