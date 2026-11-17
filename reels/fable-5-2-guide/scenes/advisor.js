// ═════════════ 07 · ADVISOR  [FB_CUT.advisor → FB_CUT.effort] · "the trick" ═════════════
// "Which brings us to the trick. Keep Opus as your main model and type slash advisor fable.
//  Opus does the routine work and only calls Fable for the big decisions."
// Stage (tool-rental counter): the OPUS driver carries in from the rule scene and steps to the workbench.
//   brings   → Opus glides to the bench (x 380 y 930)
//   trick    → the hook's key card swings in, the key slides into a padlock, turns, the shackle pops (kick, click)
//   Keep Opus→ Opus lights up (accent body) · main model → a MAIN MODEL badge drops and clips onto it (pendulum)
//   type     → a dark Claude Code terminal drops top-left · slash advisor fable → `/advisor fable` types word by word,
//              an autocomplete chip pops · fable (end) → "Advisor set to Fable" prints, the readout flips to FABLE
//   Opus does→ a conveyor slides in from the right · routine work → small task boxes ride in, Opus pecks each one, ✓, they drop
//              into a DONE tray whose counter rolls
//   calls    → a desk bell pops onto Opus and a cable snakes out · Fable → the FABLE unit drops in small, top-right
//   big      → a BIG DECISION box rides in and jams (kick, thud) · decisions → the bell rings, power flows along the cable,
//              the unit's lamp answers (lit, RUNNING), the box gets an accent ✓
//   end      → the bench falls away and the FABLE unit glides to x 340 y 760 s 0.75 (dial MED) = effort's first frame.
(() => {
  const S0 = FB_CUT.advisor, S1 = FB_CUT.effort;
  // ── word cues (indices from build/word_index.txt) ──
  const T_BRINGS = wi(162), T_TRICK = wi(166), T_KEEP = wi(167), T_MAIN = wi(171), T_MODEL = wi(172);
  const T_TYPE = wi(174), T_SLASH = wi(175), T_ADV = wi(176), T_FABLE = wi(177), T_OUT = wiE(177);
  const T_OPUS2 = wi(178), T_ROUTINE = wi(181), T_WORK = wi(182), T_ONLY = wi(184), T_CALLS = wi(185), T_FAB2 = wi(186);
  const T_BIG = wi(189), T_DEC = wi(190);
  // derived beats
  const T_INSERT = T_TRICK + 0.26, T_TURN = T_INSERT + 0.16, T_OPEN = T_TURN + 0.16;
  const T_RING = T_BIG + 0.06, T_FLOW = T_BIG + 0.1, T_ANS = Math.max(T_FLOW + 0.24, T_DEC + 0.08);
  const T_MV = Math.min(T_ANS + 0.16, S1 - 0.36), T_END = S1 - 0.04;
  const T_UNIT = T_FAB2;                                   // the FABLE unit lands on "Fable"
  const TASKS = ['lint', 'test', 'typo', 'docs', 'rename'];
  const T_TICKS = TASKS.map((_, k) => T_ROUTINE + 0.1 + k * 0.33).filter(x => x < T_FAB2 + 0.05);

  // ── layout (scene space) ──
  const OP = { x: 330, y: 960, s: 1.2 };                     // Opus on the bench
  const BIT = { x: OP.x + 242 * OP.s, y: OP.y - 65 * OP.s };             // the bit tip
  const BELT = { x: 815, y: 940 };                         // conveyor centre (belt top at y 900)
  const BELT_TOP = Math.round(BIT.y + 36), BOX_W = 84, BOX_H = 70;
  const TERM_R = { x: 50, y: 470, w: 620, h: 270 };
  const KEY = { x: 540, y: 650 };
  const UNIT_A = { x: 840, y: 650, s: 0.5 };              // small, right: the advisor on call
  const UNIT_B = { x: 340, y: 760, s: 0.75 };              // hand-off to effort
  const TRAY = { x: 600, y: 1070, w: 160, h: 74 };

  // ── sound + camera (sparse) ──
  cue(T_OPEN, 'click', -2); kick(T_OPEN + 0.02, 0.6, 0.5);
  cue(T_MAIN + 0.12, 'click', -4);
  cue(T_SLASH, 'type', -7); cue(T_ADV + 0.1, 'type', -9);
  cue(T_OUT + 0.02, 'pop', -3);
  if (T_TICKS.length) cue(T_TICKS[0], 'tick', -4);
  if (T_TICKS.length > 2) cue(T_TICKS[2], 'tick', -6);
  cue(T_UNIT, 'thud', -4);
  cue(T_BIG + 0.02, 'thud', -1); kick(T_BIG + 0.03, 1, 0.9);
  cue(T_ANS + 0.02, 'shimmer', -3);

  // ═══ props of this scene ═══
  // ── the key card (callback to the hook's "trick" key) ──
  function adHang(t) { return t > T_KEEP ? Math.sin((t - T_KEEP) * 1.7) * 3 : 0; }
  function adUnlockP(t) { return { slide: E.outBack(P(t, T_INSERT, 0.16)), turn: E.inOutCubic(P(t, T_TURN, 0.16)), open: pop(t - T_OPEN, 3.2, 0.4) }; }
  function adKeyBow(K, T, t, open) {
    fillRR(T, -292, -82, 196, 196, 98, C.k45);
    circle(K, -200, 0, 98, '#FFFDF9', C.ink, 5);
    circle(K, -200, 0, 72, open > 0.5 ? C.red : '#F3F1EC', C.ink, 3);
    if (open < 0.5) {
      const bob = Math.sin(t * 6) * 4;
      text(K, '?', -200, 34 + bob, { font: F.anton, size: 110, color: C.red });
    } else check(K, -200, 2, 92, clamp((t - T_OPEN) / 0.18), '#FFFDF9', 13);
    circle(K, -200, -78, 9, '#DAD7CF', C.ink, 2);
  }
  function adKeyShaft(K, T, flip) {
    fillRR(T, -98, -16, 300, 52, 12, C.k30);
    fillRR(K, -110, -26 * flip, 300, 52 * flip, 12, '#FFFDF9'); strokeRR(K, -110, -26 * flip, 300, 52 * flip, 12, C.ink, 4);
    for (let i = 0; i < 4; i++) {                          // teeth
      const tx = 112 + i * 20, th = [26, 16, 30, 20][i];
      fillRR(K, tx, 22 * flip, 16, th * flip, 3, C.ink);
    }
    if (flip > 0.55) text(K, 'THE TRICK', 0, 10, { font: F.voice, size: 26, color: C.ink, ls: 2 });
  }
  function adPadlock(K, T, t, u) {
    const lift = u.open * 34, tilt = u.open * 22;
    fillRR(T, 236, -46, 150, 132, 20, C.k45);
    // shackle (springs up and swings open)
    K.save(); K.translate(340, -40 - lift); K.rotate(-tilt * D2R);
    K.beginPath(); K.arc(-30, 0, 42, Math.PI, 0); K.lineWidth = 16; K.strokeStyle = C.ink; K.stroke();
    K.beginPath(); K.arc(-30, 0, 42, Math.PI, 0); K.lineWidth = 8; K.strokeStyle = '#8a8076'; K.stroke();
    line(K, 12, 0, 12, 18 + lift * 0.4, C.ink, 16, 'butt');
    K.restore();
    line(K, 268, -40, 268, -18, C.ink, 16, 'butt');
    fillRR(K, 226, -56, 150, 132, 20, u.open > 0.5 ? C.red : FB_DARK); strokeRR(K, 226, -56, 150, 132, 20, C.ink, 4);
    circle(K, 301, 0, 16, '#FFFDF9');
    fillRR(K, 295, 4, 12, 30, 4, '#FFFDF9');
    text(K, u.open > 0.5 ? 'OPEN' : 'LOCKED', 301, 58, { font: F.mono, weight: 700, size: 18, color: '#FFFDF9' });
    if (u.open > 0) { burst(K, 330, -70, t - T_OPEN, { n: 10, r0: 60, r1: 130, color: C.red, lw: 6, dur: 0.4 }); }
  }
  function adKeyCard(T, K, t, e) {
    const u = adUnlockP(t);
    const dx = u.slide * 36, flip = Math.max(0.18, Math.abs(Math.cos(u.turn * Math.PI / 2 * 0.86)));
    X([T, K], dx, 0, 1, 0, () => {
      adKeyShaft(K, T, flip);
      adKeyBow(K, T, t, u.open);
    });
    if (t > T_OPEN) impact(T, K, 300, -20, t - T_OPEN - 0.02, 0.6, 3);
    const lbl = clamp((t - T_OPEN - 0.1) / 0.2);
    if (lbl > 0) tag(K, 'UNLOCKED', -60, -128 - 8 * (1 - lbl), { size: 22, fill: e.newest ? C.red : C.ink });
  }

  // ── MAIN MODEL badge: drops from above, clip snaps onto Opus, swings ──
  function adBadgeSwing(t) { return pendulum(t - T_MAIN - 0.14, 26, 1.6, 2.2) + Math.sin(t * 2.3) * 2.5; }
  function adBadge(T, K, t) {
    const dt = t - T_MAIN; if (dt < -0.02) return;
    const fall = dt < 0.14 ? Math.pow(1 - dt / 0.14, 2) * -420 : 0;
    const hot = t < T_TYPE;
    X([T, K], -140, -78 + fall, 1, adBadgeSwing(t), () => {
      fillRR(K, -10, -12, 22, 26, 6, '#8a8076'); strokeRR(K, -10, -12, 22, 26, 6, C.ink, 3);   // clip
      line(K, 0, 12, -40, 56, C.ink, 5);                                                   // strap
      fillRR(T, -128, 64, 184, 112, 16, C.k45);
      fillRR(K, -138, 52, 184, 112, 16, hot ? C.red : '#FFFDF9'); strokeRR(K, -138, 52, 184, 112, 16, C.ink, 4);
      circle(K, -46, 66, 7, '#F3F1EC', C.ink, 2);
      text(K, 'MAIN', -46, 112, { font: F.anton, size: 46, color: hot ? '#FFFDF9' : C.ink, ls: 2 });
      text(K, 'MODEL', -46, 150, { font: F.voice, size: 28, color: hot ? '#FFFDF9' : C.ink, ls: 3 });
    });
  }

  // ── desk bell on top of Opus ──
  function adBell(T, K, t) {
    const a = clamp(pop(t - T_CALLS, 3, 0.45), 0, 1.3); if (a <= 0) return;
    const sw = pendulum(t - T_RING, 18, 4.2, 3.2);
    X([T, K], 40, -134, a, sw, () => {
      fillRR(T, -40, -6, 92, 22, 8, C.k45);
      fillRR(K, -46, -4, 92, 18, 6, FB_DARK);
      K.beginPath(); K.arc(0, -4, 36, Math.PI, 0); K.closePath();
      K.fillStyle = t > T_RING ? C.red : '#DAD7CF'; K.fill(); K.lineWidth = 4; K.strokeStyle = C.ink; K.stroke();
      line(K, 0, -40, 0, -52, C.ink, 5); circle(K, 0, -56, 8, C.ink);
      circle(K, -14, -22, 6, 'rgba(255,253,249,0.75)');
    });
    if (t > T_RING) for (let k = 0; k < 3; k++) {           // ring waves
      const d = t - T_RING - k * 0.09; if (d < 0 || d > 0.5) continue;
      const r = 50 + d * 160, al = 1 - d / 0.5;
      K.save(); K.globalAlpha *= al; K.lineWidth = 5; K.strokeStyle = C.red;
      K.beginPath(); K.arc(40, -160, r, -2.6, -2.0); K.stroke(); K.beginPath(); K.arc(40, -160, r, -1.1, -0.5); K.stroke(); K.restore();
    }
  }

  // ── the Opus element: driver + badge + bell, pecks every passing box ──
  function adPeck(t) { let d = 0; for (const tA of T_TICKS) if (t >= tA) d += Math.max(0, ring(t - tA, 7, 12)) * 16 * Math.exp(-(t - tA) * 6); return d; }
  // sparks thrown off the bit each time a task box is driven (local to the Opus element)
  function adBitSparks(K, t) {
    for (const tA of T_TICKS) {
      const d = t - tA;
      if (d < 0 || d > 0.35) continue;
      const R = rng(Math.round(tA * 100));
      for (let i = 0; i < 7; i++) {
        const ang = -0.4 - R() * 2.2, v = 260 + R() * 260;
        const sx = 250 + Math.cos(ang) * v * d, sy = -65 + Math.sin(ang) * v * d + 900 * d * d;
        const len = 10 + R() * 8, a = 1 - d / 0.35;
        K.save(); K.globalAlpha *= a;
        line(K, sx, sy, sx - Math.cos(ang) * len, sy - Math.sin(ang) * len, i % 2 ? C.red : C.ink, 4);
        K.restore();
      }
    }
  }
  // the rental counter top Opus works on (rises on "brings", falls with the stage)
  function adBenchGrain(K, x, y, w) {
    for (let i = 0; i < 5; i++) {
      const gy = y + 8 + i * 6, ph = i * 1.7;
      K.beginPath(); K.moveTo(x + 20, gy);
      for (let k = 0; k <= 20; k++) K.lineTo(x + 20 + k * (w - 40) / 20, gy + Math.sin(k * 0.9 + ph) * 1.5);
      K.lineWidth = 1.5; K.strokeStyle = '#CFCBC2'; K.stroke();
    }
  }
  function adBenchDraw(T, K, t, e) {
    const w = 760, x = -w / 2;
    fillRR(T, x + 14, -16, w, 50, 10, C.k45);
    for (const lx of [x + 70, x + w - 100]) {
      fillRR(K, lx, 20, 30, 120, 6, FB_DARK);
      fillRR(K, lx - 14, 132, 58, 12, 4, FB_DARK);
    }
    fillRR(K, x, -30, w, 50, 10, '#E6E3DC'); strokeRR(K, x, -30, w, 50, 10, C.ink, 4);
    adBenchGrain(K, x, -28, w);
    fillRR(K, x + 30, 20, w - 60, 44, 6, '#DAD7CF'); strokeRR(K, x + 30, 20, w - 60, 44, 6, C.ink, 3);
    text(K, 'THE COUNTER · YOUR BENCH', 0, 50, { font: F.voice, size: 22, color: C.ink, ls: 3 });
    for (const bx of [x + 50, x + w - 50]) fbBolt(K, bx, 42, 7);
  }
  function adOpusDraw(T, K, t, e) {
    const keepHot = t >= T_KEEP && t < T_TYPE;
    const driving = t >= T_ROUTINE - 0.1 && t < T_BIG;
    X([T, K], adPeck(t), 0, 1, 0, () => fbOpus(T, K, t, { hot: keepHot, spin: driving ? 2.2 : 0.3 }));
    if (keepHot) glow(T, 0, -60, 260, 160, 0.35 * win(t, T_KEEP, T_TYPE, 0.15, 0.2));
    adBadge(T, K, t);
    adBell(T, K, t);
    adBitSparks(K, t);
  }

  // ── Claude Code terminal ──
  function adTermFrame(T, K, x, y, w, h, t) {
    fillRR(T, x + 14, y + 16, w, h, 22, C.k60);
    fillRR(K, x, y, w, h, 22, FB_DARK); strokeRR(K, x, y, w, h, 22, C.ink, 4);
    K.save(); rr(K, x, y, w, h, 22); K.clip(); K.fillStyle = '#24252B'; K.fillRect(x, y, w, 46); K.restore();
    [0, 1, 2].forEach(i => circle(K, x + 28 + i * 24, y + 23, 7, i === 0 ? C.red : '#4A4C53'));
    text(K, 'claude — ~/app', x + w / 2, y + 30, { font: F.mono, weight: 500, size: 18, color: '#8a8076' });
  }
  function adTyped(t) { return typeSeg(t, [['/', T_SLASH, T_SLASH + 0.12], ['advisor ', T_SLASH + 0.14, T_ADV + 0.42], ['fable', T_FABLE, T_FABLE + 0.3]]); }
  function adAutocomplete(K, x, y, t) {
    const a = win(t, T_SLASH + 0.15, T_FABLE + 0.05, 0.1, 0.12); if (a <= 0) return;
    K.save(); K.globalAlpha *= a; K.translate(0, (1 - a) * 8);
    fillRR(K, x, y, 300, 40, 8, '#2E3037');
    text(K, '/advisor', x + 16, y + 28, { font: F.mono, weight: 700, size: 22, color: C.red, align: 'left' });
    text(K, '↵', x + 276, y + 28, { font: F.mono, weight: 500, size: 20, color: '#8a8076', align: 'right' });
    K.restore();
  }
  function adTermOutput(K, x, y, t) {
    const age = t - T_OUT; if (age < 0) return;
    const a = clamp(age / 0.12), flash = Math.exp(-age * 5);
    if (flash > 0.02) fillRR(K, x - 10, y - 32, 500, 44, 8, accentA(0.35 * flash));
    K.save(); K.globalAlpha *= a; K.translate(0, (1 - a) * 10);
    text(K, '└', x, y, { font: F.mono, weight: 500, size: 26, color: '#8a8076', align: 'left' });
    text(K, 'Advisor set to', x + 34, y, { font: F.mono, weight: 700, size: 26, color: '#F1EAE0', align: 'left' });
    text(K, 'Fable', x + 270, y, { font: F.mono, weight: 700, size: 26, color: C.red, align: 'left' });
    K.restore();
    const cp = pop(age - 0.1, 3, 0.45);
    if (cp > 0) X([K], x + 440, y - 10, cp, 0, () => { circle(K, 0, 0, 20, C.red); check(K, 1, 1, 22, clamp((age - 0.12) / 0.2), '#FFFDF9', 5); });
  }
  function adTermStatus(K, x, y, w, t) {
    const set = t >= T_OUT;
    line(K, x, y - 30, x + w, y - 30, '#2E3037', 2);
    text(K, 'model: opus 5.5', x, y, { font: F.mono, weight: 500, size: 20, color: '#8a8076', align: 'left' });
    text(K, 'advisor: ' + (set ? 'fable' : '—'), x + w, y, { font: F.mono, weight: 700, size: 20, color: set ? C.red : '#5C5E66', align: 'right' });
    if (set) liveDot(K, x + w - 190, y - 7, 5, t);
  }
  function adTerminal(T, K, t, e) {
    const { w, h } = TERM_R, x = -w / 2, y = -h / 2;
    adTermFrame(T, K, x, y, w, h, t);
    const px = x + 28, py = y + 98, f = { font: F.mono, weight: 700, size: 32 };
    text(K, '>', px, py, Object.assign({ color: '#8a8076', align: 'left' }, f));
    const s = adTyped(t), done = s.length >= 14;
    text(K, s, px + 36, py, Object.assign({ color: done && t >= T_OUT ? C.red : '#F1EAE0', align: 'left' }, f));
    if (t < T_OUT + 0.1) caretAt(K, px + 36 + measure(K, s, f), py, 34, t, '#F1EAE0');
    adAutocomplete(K, px + 36, py + 16, t);
    adTermOutput(K, px, py + 58, t);
    if (t > T_OUT + 0.45) { text(K, '>', px, py + 106, Object.assign({ color: '#5C5E66', align: 'left' }, f)); caretAt(K, px + 36, py + 106, 30, t, '#8a8076'); }
    adTermStatus(K, px, y + h - 22, w - 56, t);
  }

  // ── conveyor: belt, rollers, hatch, task boxes, DONE tray ──
  const adBeltPhase = t => phaseAt(t, [[S0, 0], [T_OPUS2, 1], [T_ROUTINE - 0.2, 1.25], [T_BIG - 0.08, 1.25], [T_BIG, 0]]);
  const L = (wx, wy) => [wx - BELT.x, wy - BELT.y];        // world → belt-local
  function adRollers(K, t, x0, x1, y) {
    const ph = adBeltPhase(t);
    for (let i = 0; i < 7; i++) {
      const rx = lerp(x0 + 24, x1 - 24, i / 6);
      circle(K, rx, y, 13, '#5A5C63', C.ink, 2.5);
      const a = ph * 9 + i;
      line(K, rx - Math.cos(a) * 9, y - Math.sin(a) * 9, rx + Math.cos(a) * 9, y + Math.sin(a) * 9, '#DAD7CF', 3);
    }
  }
  function adBeltBand(T, K, t) {
    const [x0, y0] = L(BIT.x - 16, BELT_TOP), x1 = x0 + 430;
    fillRR(T, x0 + 12, y0 + 12, 430, 46, 22, C.k45);
    for (const lx of [x0 + 60, x1 - 60]) { fillRR(K, lx - 9, y0 + 40, 18, 120, 4, FB_DARK); fillRR(K, lx - 30, y0 + 152, 60, 12, 4, FB_DARK); }
    fillRR(K, x0, y0, 430, 46, 22, FB_DARK); strokeRR(K, x0, y0, 430, 46, 22, C.ink, 4);
    K.save(); rr(K, x0 + 4, y0 + 2, 422, 10, 5); K.clip();
    const ph = adBeltPhase(t) * 120;
    for (let i = -1; i < 16; i++) { const cx = x1 - ((i * 34 + ph) % 560); fillRR(K, cx, y0 + 2, 16, 10, 2, '#4A4C53'); }
    K.restore();
    adRollers(K, t, x0, x1, y0 + 28);
  }
  function adHatch(T, K, t) {
    const [hx, hy] = L(1012, BELT_TOP - 150);
    fillRR(T, hx - 30, hy + 12, 74, 150, 12, C.k45);
    fillRR(K, hx - 40, hy, 74, 152, 12, '#E6E3DC'); strokeRR(K, hx - 40, hy, 74, 152, 12, C.ink, 4);
    fillRR(K, hx - 30, hy + 60, 54, 84, 6, FB_DARK);
    K.save(); K.translate(hx - 3, hy + 32); K.rotate(-Math.PI / 2);
    text(K, 'TASKS', 0, 8, { font: F.voice, size: 20, color: C.ink, ls: 2 }); K.restore();
  }
  function adBoxPath(t, tA) {
    // returns world {x, y, r, on} for a small box checked at tA
    const vIn = 790, vOut = 600, hx = BIT.x + BOX_W / 2 - 6;
    if (t < tA - 0.5) return null;
    if (t < tA) return { x: hx + (tA - t) * vIn, y: BELT_TOP - BOX_H / 2, r: 0 };
    if (t < tA + 0.1) return { x: hx, y: BELT_TOP - BOX_H / 2, r: 0 };
    const d = t - tA - 0.1, x = hx - d * vOut;
    const tf = (hx - (BIT.x - 16)) / vOut;                           // leaves the belt end
    if (d < tf) return { x, y: BELT_TOP - BOX_H / 2, r: 0 };
    const df = d - tf, y = BELT_TOP - BOX_H / 2 + 0.5 * 3600 * df * df;
    if (y > TRAY.y + 10) return null;
    return { x, y, r: -df * 260 };
  }
  function adTaskBox(K, T, x, y, r, label, tA, t) {
    const ck = clamp((t - tA) / 0.14), fl = t >= tA ? Math.exp(-(t - tA) * 7) : 0;
    X([T, K], x, y, 1 + fl * 0.12, r, () => {
      fillRR(T, -BOX_W / 2 + 8, -BOX_H / 2 + 8, BOX_W, BOX_H, 8, C.k30);
      fillRR(K, -BOX_W / 2, -BOX_H / 2, BOX_W, BOX_H, 8, ck > 0 ? '#FFFDF9' : '#E6E3DC'); strokeRR(K, -BOX_W / 2, -BOX_H / 2, BOX_W, BOX_H, 8, C.ink, 3);
      fillRR(K, -8, -BOX_H / 2, 16, BOX_H, 0, '#CFCBC2');
      text(K, label, 0, 4, { font: F.mono, weight: 700, size: 20, color: C.ink });
      if (ck > 0) { circle(K, 26, -22, 16, C.red); check(K, 27, -21, 18, ck, '#FFFDF9', 4); }
    });
    if (fl > 0.05) burst(K, x - 40, y - 6, t - tA, { n: 8, r0: 18, r1: 50, color: C.red, lw: 4, dur: 0.25 });
  }
  function adBigBox(T, K, t) {
    const t0 = T_FAB2 - 0.12; if (t < t0) return null;
    const x = lerp(1120, 772, E.outCubic(P(t, t0, T_BIG - t0))) + ring(t - T_BIG, 6, 10) * 10 * (t > T_BIG ? 1 : 0);
    const y = BELT_TOP - 68, jam = t > T_BIG ? Math.sin(t * 50) * 2 * Math.exp(-(t - T_BIG) * 4) : 0;
    const [lx, ly] = L(x, y);
    X([T, K], lx + jam, ly, 1, jam * 0.6, () => {
      fillRR(T, -74, -60, 156, 136, 12, C.k45);
      fillRR(K, -82, -68, 156, 136, 12, '#FFFDF9'); strokeRR(K, -82, -68, 156, 136, 12, C.ink, 5);
      fillRR(K, -14, -68, 20, 136, 0, '#CFCBC2');
      text(K, 'BIG', -4, 2, { font: F.anton, size: 58, color: t > T_BIG && t < T_ANS ? C.red : C.ink });
      text(K, 'DECISION', -4, 40, { font: F.mono, weight: 700, size: 20, color: C.ink });
      if (t > T_BIG && t < T_ANS + 0.05) text(K, '?', 52, -86 + Math.sin(t * 9) * 5, { font: F.anton, size: 70, color: C.red });
      const ck = clamp((t - T_ANS - 0.08) / 0.18);
      if (ck > 0) { circle(K, 52, -64, 28, C.red, C.ink, 3); check(K, 53, -63, 32, ck, '#FFFDF9', 6); }
    });
    return [x, y];
  }
  function adTray(T, K, t) {
    const [tx, ty] = L(TRAY.x, TRAY.y), n = T_TICKS.filter(tA => t > tA + 0.25).length;
    fillRR(T, tx - TRAY.w / 2 + 10, ty + 10, TRAY.w, TRAY.h, 12, C.k45);
    fillRR(K, tx - TRAY.w / 2, ty - 6, TRAY.w, TRAY.h + 6, 12, '#FFFDF9'); strokeRR(K, tx - TRAY.w / 2, ty - 6, TRAY.w, TRAY.h + 6, 12, C.ink, 4);
    text(K, 'DONE', tx - 24, ty + 40, { font: F.voice, size: 26, color: C.ink, ls: 2 });
    const bump = 1 + 0.25 * Math.max(0, ...T_TICKS.map(tA => t > tA + 0.25 ? ring(t - tA - 0.25, 4, 9) : 0));
    X([K], tx + 44, ty + 30, bump, 0, () => { circle(K, 0, 0, 22, n ? C.red : '#E6E3DC', C.ink, 3); text(K, String(n), 0, 9, { font: F.grot, weight: 800, size: 26, color: n ? '#FFFDF9' : C.ink }); });
  }
  function adBeltDraw(T, K, t, e) {
    adHatch(T, K, t);
    adBeltBand(T, K, t);
    K.save(); T.save();
    const [cx0] = L(1050, 0); K.beginPath(); K.rect(-1000, -1000, cx0 + 1000, 3000); K.clip(); T.beginPath(); T.rect(-1000, -1000, cx0 + 1000, 3000); T.clip();
    T_TICKS.forEach((tA, k) => { const b = adBoxPath(t, tA); if (b) { const [lx, ly] = L(b.x, b.y); adTaskBox(K, T, lx, ly, b.r, TASKS[k], tA, t); } });
    adBigBox(T, K, t);
    K.restore(); T.restore();
    adTray(T, K, t);
  }

  // ── FABLE unit: on call, top-right; answers; glides to the hand-off spot ──
  function adUnitAt(t) {
    const dt = t - T_UNIT;
    if (dt < -0.2) return null;
    let { x, y, s } = UNIT_A, sq = 0;
    if (dt < 0) y -= Math.pow(-dt / 0.2, 2) * 640; else sq = ring(dt, 4, 10) * 0.1;
    const m = E.inOutCubic(P(t, T_MV, T_END - T_MV));
    if (m > 0) { x = lerp(x, UNIT_B.x, m); y = lerp(y, UNIT_B.y, m) - Math.sin(m * Math.PI) * 60; s = lerp(s, UNIT_B.s, m); sq = 0; }
    return { x, y, s, sq, dt };
  }
  function adUnitFocus(t) { const u = adUnitAt(t) || UNIT_A; return [u.x, u.y - 40 * u.s]; }
  function adLampRays(K, T, t, u) {
    const d = t - T_ANS; if (d < 0) return;
    const lx = u.x + (280 - 64) * u.s, ly = u.y + (-215 + 120) * u.s;
    glow(T, lx, ly, 160 * u.s * 1.6, 160 * u.s * 1.6, 0.7 * Math.exp(-d * 1.5) + 0.25);
    burst(K, lx, ly, d, { n: 12, r0: 40, r1: 110, color: C.red, lw: 5, dur: 0.45 });
  }
  function adUnitDraw(T, K, t) {
    const u = adUnitAt(t); if (!u) return;
    const on = t >= T_ANS;
    if (u.dt >= 0 && u.dt < 0.5) { puff(T, u.x - 110 * u.s, u.y + 200 * u.s, u.dt, 0.5, -1); puff(T, u.x + 110 * u.s, u.y + 200 * u.s, u.dt, 0.5, 1); }
    for (const c of [T, K]) { c.save(); c.translate(u.x, u.y); c.scale(u.s * (1 + u.sq), u.s * (1 - u.sq)); }
    fbUnit(T, K, t, { dial: 1, lamp: on ? 1 : 0, hot: on, fan: on ? 1.8 : 0.35, shake: on ? Math.sin(t * 60) * 1.5 * Math.exp(-(t - T_ANS) * 3) : 0 });
    for (const c of [T, K]) c.restore();
    adLampRays(K, T, t, u);
    if (t < T_MV) { const a = clamp((t - T_UNIT - 0.1) / 0.2); if (a > 0) tag(K, 'ON CALL', u.x - 92, u.y - 120, { size: 20, fill: on ? C.red : C.ink }); }
  }

  // ── cable from the bell to the unit; power flows on "decisions" ──
  function adCablePts(t) {
    const g = ST.at('opus', t) || { x: OP.x, y: OP.y, s: 1 }, u = adUnitAt(t) || UNIT_A;
    const bx = g.x + 40 * g.s, by = g.y - 128 * g.s, ex = u.x - 280 * u.s, ey = u.y + 20 * u.s;
    return [[bx + 40, by + 8], [bx + 170, by + 40], [ex - 120, ey + 30], [ex, ey]];
  }
  function adCable(T, K, t) {
    const p = E.outCubic(P(t, T_CALLS + 0.08, 0.36)); if (p <= 0) return;
    const a = 1 - clamp((t - T_MV) / 0.12);
    if (a <= 0) return;
    const Pp = adCablePts(t), lit = t >= T_FLOW;
    K.save(); K.globalAlpha *= a;
    cable(K, Pp, p, C.ink, 10);
    if (lit) cable(K, Pp, clamp((t - T_FLOW) / 0.22), C.red, 5);
    K.restore();
    if (lit && a > 0.5) flow(T, K, Pp, t, T_FLOW, { r: 7, gap: 46, speed: 520 });
    circle(K, Pp[3][0], Pp[3][1], 10, lit ? C.red : FB_DARK, C.ink, 3);
  }

  // ── the stage ──
  const ST = buildStage([
    { id: 'bench', t: T_BRINGS, x: 430, y: 1200, enter: 'rise', idle: 0, nudge: 0.3, sfx: null, exit: T_MV, exitMode: 'fall', focus: [0, -200], draw: adBenchDraw },
    { id: 'opus', carry: true, x: 760, y: 1060, s: 0.85, moves: [[T_BRINGS, { x: OP.x, y: OP.y, s: OP.s }]], exit: T_MV, exitMode: 'fall', idle: 0.6, focus: [0, -40], draw: adOpusDraw },
    { id: 'lock', t: T_BRINGS + 0.05, x: KEY.x, y: KEY.y, s: 1.05, enter: 'swing', idle: 0, nudge: 0, moves: [[T_KEEP + 0.05, { x: 860, y: 590, s: 0.46 }]], exit: T_UNIT - 0.25, exitMode: 'up', focus: [300, 0], draw: (T, K, t) => X([T, K], 0, 0, 1, adHang(t), () => adPadlock(K, T, t, adUnlockP(t))) },
    { id: 'key', t: T_TRICK, x: KEY.x, y: KEY.y, s: 1.05, enter: 'swing', idle: 0, nudge: 0, moves: [[T_KEEP + 0.05, { x: 860, y: 590, s: 0.46 }]], exit: T_UNIT - 0.25, exitMode: 'up', focus: [40, 0], draw: (T, K, t, e) => X([T, K], 0, 0, 1, adHang(t), () => adKeyCard(T, K, t, e)) },
    { id: 'term', t: T_TYPE, x: TERM_R.x + TERM_R.w / 2, y: TERM_R.y + TERM_R.h / 2, enter: 'drop', idle: 0.5, exit: T_MV + 0.04, exitMode: 'fall', focus: [-40, 10], draw: adTerminal },
    { id: 'belt', t: T_OPUS2, x: BELT.x, y: BELT.y, enter: 'slide', from: 1, idle: 0, nudge: 0.4, exit: T_MV + 0.02, exitMode: 'fall', focus: [-120, -60], draw: adBeltDraw },
  ], { sfx: true });
  ST.focusOn('opus', T_KEEP, T_MAIN)
    .focusOn(t => { const g = ST.at('opus', t) || OP; return [g.x - 160, g.y + 10]; }, T_MAIN, T_TYPE - 0.04)
    .focusOn([BIT.x + 40, BIT.y], T_ROUTINE, T_CALLS)
    .focusOn(t => { const g = ST.at('opus', t) || OP; return [g.x + 40, g.y - 170]; }, T_CALLS, T_UNIT)
    .focusOn(adUnitFocus, T_UNIT, T_BIG)
    .focusOn([780, BELT_TOP - 80], T_BIG, T_ANS)
    .focusOn(adUnitFocus, T_ANS, S1 + 1);

  const MOODS = [
    ['thinking', T_BRINGS - 0.1, T_TRICK - 0.06, { bubble: [600, 1240] }],
    ['lean', T_SLASH - 0.05, T_OUT + 0.15],
    ['nod', T_ROUTINE, T_ONLY],
    ['shock', T_BIG, T_DEC],
  ];
  const adGuy = t => act(t, mood(t, MOODS, { focus: t => ST.focus(t), faces: [[T_OUT, T_OUT + 0.5, { smile: 0.8, brow: 0.5 }], [T_ANS, S1, { smile: 0.7 }]] }));

  SC.advisor = {
    label: '// 07 — the trick',
    readout: t => ({ k: 'ADVISOR', v: t >= T_OUT ? 'FABLE' : 'OFF', hot: t >= T_OUT }),
    cam: t => stageCam(t, ST, { release: S1 - 0.3 }),
    draw(T, K, t) {
      moodFx(T, K, t, MOODS);
      ST.draw(T, K, t);
      adCable(T, K, t);
      adUnitDraw(T, K, t);
    },
    guy: adGuy,
  };
})();
