// ═════════════ 02 · WHAT  [FB_CUT.what ≈ 9.06 → FB_CUT.scores ≈ 21.24] · the spec sheet ═════════════
// "First, what is it? Anthropic's most powerful public model, built for the hardest technical work. Next to five point one,
//  it's up to thirty percent faster, and it trips its safety filters less than half as often."
// Beats (word indices from build/word_index.txt):
//   carry     the FABLE unit + rental tag exactly as the hook left it (400, 820, 0.95)
//   First     a "?" bubble pops over the unit, the unit's lamp double-blinks
//   what      the unit steps aside (250, 650, 0.52); a SPEC SHEET clipboard slides in from the right (blank form rows)
//   Anthropic's   the clip snaps shut, the header slaps on (SPEC SHEET · FABLE 5.2)
//   most · powerful   a POWER bar rises on the left and fills to the top with overshoot, MAX bulb + sparks (kick); the unit runs hot
//   public · model    "MOST POWERFUL" is typed in; a PUBLIC MODEL pill stamps under it
//   built · hardest · technical · work   BUILT FOR label, then MIGRATIONS ✓ · PROOFS ✓ · RESEARCH ✓ tick one per word · host nods
//   Next      stage reset: the power bar topples, the clipboard steps back top-right small
//   five · point · one   an older greyed FABLE 5.1 card drops in (cobweb, dust motes), dust puffs off it, an arrow climbs to 5.2
//   thirty · percent · faster   the speedometer slams in, its needle sweeps to the 5.1 mark, strains, then springs to +30% (kick, speed lines)
//   and       stage reset 2: the speedometer moves to its hand-off spot (790, 640, 0.7), the clipboard flies up, the 5.1 card falls,
//             the unit tucks top-left
//   trips · safety · filters   a SAFETY FILTER sieve drops: request chips pour through, blocked chips (red ✗) pile up on the mesh
//   less · than · half   the top 5 of the 9 blocked chips drop through (ghost outline of the old pile stays, "5.1"),
//             −55% SAFETY BLOCKS stamps (host celebrates)
//   often     the sieve, stamp and unit shrink away; only the speedometer is left for the cut
//   always    the TOOL RENTAL counter top under the stage (continues from the hook); bell dings on "faster" + "half"; it drops away on "often"
// End state (hand-off to scores.js): ONLY the speedometer, X([T, K], 790, 640, 0.7, 0, () => wtSpeedo(T, K, t, { v: 0.72 + jitter }))
// (idleSway seed 0.5 applied inside its draw, like scores.js), needle at +30%, presenter docked, camera identity.
//
// ── wtSpeedo(T, K, t, o) · an exact copy of scSpeedo in scores.js (dark dial R 190, accent band 0.62–0.86, "5.1" at the start of the
//   scale, accent needle, "UP TO +30% FASTER" plate under the dial, ≈ 400 px wide at s 1). o.v = needle 0..1 (angle -210° + 240°·v),
//   o.hot = accent "+30%" on the plate. Hand-off: v = 0.72 + sin(t·31)·0.006 + noise1(t·3)·0.012, hot true, idleSway seed 0.5 (as
//   scores' carry element index 0), no nudge.
(() => {
  const S0 = FB_CUT.what, S1 = FB_CUT.scores;
  const tFirst = wi(28), tWhat = wi(29), tAnth = wi(32), tMost = wi(33), tPow = wi(34), tPublic = wi(35), tModel = wi(36);
  const tBuilt = wi(37), tHard = wi(40), tTech = wi(41), tWork = wi(42), tNext = wi(43), tFive = wi(45), tPoint = wi(46), tOne = wi(47);
  const tThirty = wi(51), tPct = wi(52), tFaster = wi(53), tAnd = wi(54), tTrips = wi(56), tSafety = wi(58), tFilters = wi(59);
  const tLess = wi(60), tHalf = wi(62), tOften = wi(64);
  const tGone = Math.min(tOften + 0.02, S1 - 0.27);                 // side props shrink away, only the speedometer stays
  const t16 = wi(15), tDropHook = wi(5);                              // hook times (the carried tag keeps swinging from "sixteenth")
  const GREY = '#8a8076', W1 = '#E6E3DC', W2 = '#CFCBC2', W3 = '#DAD7CF', PAPER = '#FFFDF9';
  const V51 = 0.04, V52 = 0.72;            // the 5.1 mark sits at the start of the scale (as in scSpeedo)

  const wtAlpha = (cs, a, fn) => { if (a <= 0.002) return; for (const c of cs) { c.save(); c.globalAlpha *= clamp(a); } fn(); for (const c of cs) c.restore(); };
  const wtSlam = dt => dt < 0 ? 0 : dt < 0.12 ? lerp(2.2, 1, E.inQuart(dt / 0.12)) : 1 + ring(dt - 0.12, 5, 11) * 0.06;

  // ═════ the speedometer: an exact copy of scSpeedo in scores.js (same look across the cut) ═════
  const SPEEDO_R = 190;
  const wtNeedleAng = v => (-210 + v * 240) * D2R;
  function wtSpark(K, x, y, t, seed, col = C.red) {
    const R = rng(seed * 131 + Math.floor(t * 14));
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI * (0.15 + 0.7 * R()), l = 14 + 22 * R(), o = 8 + 10 * R();
      line(K, x + Math.cos(a) * o, y + Math.sin(a) * o, x + Math.cos(a) * (o + l), y + Math.sin(a) * (o + l), col, 4);
    }
  }
  function wtSpeedoTicks(K, r) {
    K.save(); K.lineCap = 'round';
    K.beginPath(); K.arc(0, 0, r - 26, wtNeedleAng(0.62), wtNeedleAng(0.86)); K.strokeStyle = C.red; K.lineWidth = 16; K.stroke();
    for (let i = 0; i <= 24; i++) {
      const v = i / 24, a = wtNeedleAng(v), maj = i % 4 === 0;
      const r0 = r - (maj ? 50 : 38), r1 = r - 18;
      line(K, Math.cos(a) * r0, Math.sin(a) * r0, Math.cos(a) * r1, Math.sin(a) * r1, '#FFFDF9', maj ? 5 : 2.5);
    }
    K.restore();
    const a0 = wtNeedleAng(0.04), aT = wtNeedleAng(0.72);
    text(K, '5.1', Math.cos(a0) * (r - 82), Math.sin(a0) * (r - 82) + 8, { font: F.mono, weight: 700, size: 22, color: '#8a8076' });
    text(K, '+30%', Math.cos(aT) * (r - 92), Math.sin(aT) * (r - 92) + 10, { font: F.voice, size: 28, color: C.red });
  }
  function wtSpeedoNeedle(K, v, len) {
    const a = wtNeedleAng(v);
    K.save(); K.rotate(a);
    K.beginPath(); K.moveTo(-26, -9); K.lineTo(len, -2.5); K.lineTo(len, 2.5); K.lineTo(-26, 9); K.closePath();
    K.fillStyle = C.red; K.fill(); K.lineWidth = 2.5; K.strokeStyle = C.ink; K.stroke();
    K.restore();
    circle(K, 0, 0, 22, '#FFFDF9', C.ink, 4);
    circle(K, 0, 0, 8, C.red);
  }
  function wtSpeedoPlate(K, y, hot) {
    fillRR(K, -170, y, 340, 104, 18, '#FFFDF9'); strokeRR(K, -170, y, 340, 104, 18, C.ink, 4);
    text(K, 'UP TO', -112, y + 44, { font: F.voice, size: 22, color: '#8a8076' });
    text(K, '+30%', -112, y + 88, { font: F.anton, size: 52, color: hot ? C.red : C.ink });
    text(K, 'FASTER', 62, y + 70, { font: F.anton, size: 60, color: C.ink, ls: 2 });
  }
  function wtSpeedo(T, K, t, o = {}) {
    const v = o.v == null ? 0.72 : o.v, r = SPEEDO_R;
    circle(T, 14, 16, r + 10, C.k40);
    circle(K, 0, 0, r + 10, FB_DARK, C.ink, 5);
    circle(K, 0, 0, r - 6, '#202126', '#3A3B42', 3);
    wtSpeedoTicks(K, r);
    text(K, 'FABLE 5.2', 0, 74, { font: F.voice, size: 26, color: '#FFFDF9', ls: 2 });
    text(K, 'vs 5.1', 0, 104, { font: F.mono, weight: 700, size: 20, color: '#8a8076' });
    wtSpeedoNeedle(K, v, r - 34);
    if (v > 0.78) { const a = wtNeedleAng(v); wtSpark(K, Math.cos(a) * (r - 30), Math.sin(a) * (r - 30), t, 3); }
    wtSpeedoPlate(K, r - 6, o.hot);
    for (const [bx, by] of [[-r * 0.72, -r * 0.72], [r * 0.72, -r * 0.72]]) fbBolt(K, bx, by, 9);
  }
  // the needle on this scene's words: 0 → 5.1 mark on "thirty", strains on "percent", springs to +30 % on "faster"
  function wtNeedle(t) {
    const base = springTo(t, [[0, 0], [tThirty + 0.06, V51], [tPct, V51 + 0.03], [tFaster, V52]], 2.3, 0.3);
    const strain = t > tPct && t < tFaster ? Math.sin(t * 60) * 0.006 : 0;
    return base + strain + (t > tFaster + 0.5 ? Math.sin(t * 31) * 0.006 + noise1(t * 3) * 0.012 : 0);   // same jitter as scNeedleV
  }
  function wtSpeedoEl(T, K, t, e) {
    // the idle float is applied here with the seed scores.js' carried element (stage index 0) uses, so the cut matches exactly
    const id = idleSway(t, 0.5, clamp((t - tThirty - 0.25) / 0.5));
    X([T, K], id.dx / e.s, id.dy / e.s, 1, id.r, () => {
      const d = t - tFaster;
      if (d > 0 && d < 0.9) {
        const a = 1 - d / 0.9;
        speedLines(K, -250, -30, Math.PI, a, { n: 6, len: 200, gap: 34, lw: 6 });
        glow(T, 0, 0, 300, 300, 0.55 * a);
        burst(K, 0, 0, d, { n: 14, r0: 230, r1: 340, color: C.red, lw: 7, dur: 0.4 });
      }
      wtSpeedo(T, K, t, { v: wtNeedle(t), hot: true });
    });
  }

  // ═════ the carried unit + rental tag (identical to the hook's end state) + the "?" bubble on "First" ═════
  function wtCord(K, x0, y0, x1, y1, t) {
    const sag = 14 + ring(t - t16, 4, 6) * 10;
    K.beginPath(); K.moveTo(x0, y0); K.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1);
    K.lineWidth = 4; K.strokeStyle = C.ink; K.stroke();
    circle(K, x1, y1, 6, C.ink);
  }
  const wtTagSwing = t => -8 + pendulum(t - t16, 26, 1.15, 2.1) + Math.sin(t * 1.7) * 3;
  function wtLamp(t) {
    const d = t - tFirst;
    if (d > 0 && d < 0.4) return Math.floor(d / 0.1) % 2 ? 0 : 1;
    return null;
  }
  function wtQBubble(K, t) {
    const dIn = t - tFirst, dOut = t - (tWhat + 0.25);
    if (dIn < 0 || dOut > 0.24) return;
    const s = Math.max(0, pop(dIn, 2.6, 0.45)) * (dOut > 0 ? 1 - E.inBack(clamp(dOut / 0.24)) : 1);
    X([K], -170, -330, s, Math.sin(t * 3) * 4, () => {
      K.beginPath(); K.moveTo(-14, 50); K.lineTo(30, 98); K.lineTo(28, 46); K.closePath(); K.fillStyle = C.ink; K.fill();
      circle(K, 0, 0, 64, C.red, C.ink, 4);
      text(K, '?', 0, 34, { font: F.anton, size: 96, color: PAPER });
    });
  }
  function wtUnitTag(T, K, t, e) {
    const hot = t >= tPow - 0.02 && t < tNext;
    X([T, K], 0, 0, 1, 0, () => fbUnit(T, K, t, { dial: hot ? 3 : 1, lamp: wtLamp(t), fan: hot ? 2.2 : 1, hot, shake: ring(t - tDropHook, 7, 9) * 6 }));
    wtCord(K, 258, -129, 330, -150, t);
    X([T, K], 330, -150, 0.95 * (1 + ring(t - t16, 4, 9) * 0.06), 0, () => fbTag(T, K, t, { swing: wtTagSwing(t) }));
    wtQBubble(K, t);
  }

  // ═════ the SPEC SHEET clipboard ═════
  const CB = { w: 500, h: 660 };
  const ROWS = [['MIGRATIONS', tHard], ['PROOFS', tTech], ['RESEARCH', tWork]];
  function wtBoard(T, K, w, h) {
    const x = -w / 2, y = -h / 2;
    fillRR(T, x + 14, y + 16, w, h, 24, C.k40);
    fillRR(K, x, y, w, h, 24, W3); strokeRR(K, x, y, w, h, 24, C.ink, 4);
    for (let i = 0; i < 5; i++) line(K, x + 14, y + 120 + i * 120, x + 30, y + 112 + i * 120, W2, 3);
  }
  function wtClip(K, y, t) {
    const snap = t < tAnth ? -0.35 : -0.35 * Math.exp(-(t - tAnth) * 14) * Math.cos((t - tAnth) * 40);
    fillRR(K, -110, y - 24, 220, 60, 14, FB_DARK);
    K.save(); K.translate(0, y + 30); K.rotate(snap * 0.3); K.translate(0, -(y + 30));
    fillRR(K, -80, y + 10, 160, 40, 10, '#5A5C63'); strokeRR(K, -80, y + 10, 160, 40, 10, C.ink, 3);
    K.restore();
    circle(K, 0, y - 6, 12, PAPER, C.ink, 3);
  }
  function wtSheet(K, x, y, w, h, t) {
    const slap = t < tAnth ? 0 : ring(t - tAnth, 5, 9) * 4;
    K.save(); K.translate(0, slap);
    fillRR(K, x, y, w, h, 10, PAPER); strokeRR(K, x, y, w, h, 10, C.ink, 2.5);
    K.restore();
  }
  function wtTyped(K, str, x, y, t0, t, o) {
    if (t < t0) return 0;
    const n = Math.min(str.length, Math.floor((t - t0) * 28));
    text(K, str.slice(0, n), x, y, Object.assign({ align: 'left' }, o));
    const w = measure(K, str.slice(0, n), o);
    if (n < str.length || Math.sin(t * 9) > 0) fillRR(K, x + w + 4, y - o.size * 0.75, 5, o.size * 0.8, 2, C.red);
    return n / str.length;
  }
  function wtCheckRow(K, label, x, y, dt, hot) {
    const on = dt >= 0;
    strokeRR(K, x, y - 24, 48, 48, 10, on ? C.ink : W2, 3);
    if (on) X([K], x + 24, y, wtSlam(dt), 0, () => { fillRR(K, -24, -24, 48, 48, 10, hot ? C.red : C.ink); check(K, 0, 2, 34, clamp(dt / 0.16), PAPER, 6); });
    text(K, label, x + 70, y + 16, { font: F.voice, size: 44, color: on ? C.ink : W2, align: 'left', ls: 2 });
    if (on && dt < 0.4) wtAlpha([K], 1 - dt / 0.4, () => fillRR(K, x - 12, y - 32, 400, 64, 12, accentA(0.18)));
  }
  function wtSkeleton(K, x, y, t) {
    for (let i = 0; i < 4; i++) fillRR(K, x, y + i * 60, [300, 220, 260, 180][i], 18, 9, '#F3F1EC');
  }
  function wtPencil(K, x, y, t) {
    const sw = Math.sin(t * 1.9) * 6 + pendulum(t - tAnth, 12, 1.4, 2);
    K.beginPath(); K.moveTo(x, y); K.quadraticCurveTo(x + 20, y + 60, x + 10, y + 120); K.lineWidth = 2; K.strokeStyle = C.ink; K.stroke();
    X([K], x + 10, y + 120, 1, sw + 8, () => {
      fillRR(K, -9, 0, 18, 120, 3, C.red); strokeRR(K, -9, 0, 18, 120, 3, C.ink, 2.5);
      K.beginPath(); K.moveTo(-9, 120); K.lineTo(0, 146); K.lineTo(9, 120); K.closePath(); K.fillStyle = W1; K.fill(); K.stroke();
      fillRR(K, -9, -14, 18, 16, 3, W2);
    });
  }
  function wtBarcode(K, x, y) {
    const R = rng(52);
    let xx = x;
    for (let i = 0; i < 34; i++) { const w = 2 + Math.floor(R() * 3); fillRR(K, xx, y, w, 34, 0, C.ink); xx += w + 2 + Math.floor(R() * 3); }
    text(K, 'SN · FBL-5.2', x, y + 58, { font: F.mono, weight: 700, size: 20, color: GREY, align: 'left' });
  }
  function wtClipboard(T, K, t, e) {
    const { w, h } = CB, x = -w / 2, y = -h / 2;
    wtBoard(T, K, w, h);
    const sx = x + 26, sy = y + 40, sw = w - 52, sh = h - 64;
    wtSheet(K, sx, sy, sw, sh, t);
    const L = sx + 30;
    if (t < tAnth) wtSkeleton(K, L, sy + 70, t);
    else {
      const hs = wtSlam(t - tAnth);
      X([K], L, sy + 72, hs, 0, () => text(K, 'SPEC SHEET', 0, 0, { font: F.voice, size: 42, color: C.ink, align: 'left', ls: 3 }));
      text(K, 'FABLE 5.2', sx + sw - 28, sy + 70, { font: F.mono, weight: 700, size: 22, color: C.red, align: 'right' });
      line(K, L, sy + 92, sx + sw - 28, sy + 92, C.ink, 3);
      text(K, 'CLASS', L, sy + 134, { font: F.mono, weight: 700, size: 20, color: GREY, align: 'left' });
      wtTyped(K, 'MOST POWERFUL', L, sy + 196, tMost, t, { font: F.anton, size: 60, color: e.newest || t < tPublic ? C.red : C.ink });
      if (t >= tPublic) X([K], L + 116, sy + 238, wtSlam(t - tPublic), -3, () => {
        fillRR(K, -116, -24, 232, 48, 24, FB_DARK);
        text(K, 'PUBLIC MODEL', 0, 9, { font: F.voice, size: 26, color: PAPER, ls: 2 });
      });
      if (t >= tBuilt) wtAlpha([K], clamp((t - tBuilt) / 0.15), () => {
        text(K, 'BUILT FOR · HARDEST WORK', L, sy + 302, { font: F.mono, weight: 700, size: 20, color: GREY, align: 'left' });
        line(K, L, sy + 314, sx + sw - 28, sy + 314, HAIR, 2);
      });
      ROWS.forEach(([lab, tt], i) => wtCheckRow(K, lab, L, sy + 360 + i * 70, t - tt, t - tt < 0.7));
    }
    wtBarcode(K, L, sy + sh - 64);
    wtClip(K, y + 8, t);
    wtPencil(K, x + w - 8, y + 70, t);
  }

  // ═════ the POWER bar ("most powerful") ═════
  const wtPowerLvl = t => springTo(t, [[0, 0], [tMost + 0.04, 0.18], [tPow + 0.06, 1.06]], 2.4, 0.3);
  function wtSparks(K, x, y, t, n) {
    const R = rng(Math.floor(t * 20) + 3);
    for (let i = 0; i < n; i++) { const an = -Math.PI * R(), d = 30 + R() * 50; line(K, x + Math.cos(an) * d, y + Math.sin(an) * d, x + Math.cos(an) * (d + 18), y + Math.sin(an) * (d + 18), i % 2 ? C.red : C.ink, 4); }
  }
  function wtPowerBar(T, K, t, e) {
    const w = 130, h = 440, x = -w / 2, y = -h / 2, lvl = wtPowerLvl(t), full = lvl > 0.97;
    fillRR(T, x + 12, y + 14, w, h, 22, C.k40);
    fillRR(K, x, y, w, h, 22, PAPER); strokeRR(K, x, y, w, h, 22, C.ink, 4);
    const n = 10, segH = (h - 120) / n;
    for (let i = 0; i < n; i++) {
      const on = lvl * n > i + 0.3, top = i === n - 1;
      const yy = y + h - 40 - (i + 1) * segH;
      const flick = top && full ? (Math.sin(t * 40) > -0.3 ? 1 : 0.4) : 1;
      wtAlpha([K], on ? flick : 1, () => fillRR(K, x + 18, yy + 4, w - 36, segH - 8, 6, on ? (i >= 7 ? C.red : C.ink) : '#F3F1EC'));
    }
    circle(K, 0, y + 36, 26, full ? C.red : W1, C.ink, 3);
    text(K, 'MAX', 0, y + 44, { font: F.voice, size: 20, color: full ? PAPER : GREY });
    if (full) { wtSparks(K, 0, y + 36, t, 5); burst(K, 0, y + 36, t - tPow - 0.3, { n: 10, r0: 40, r1: 120, color: C.red, lw: 6, dur: 0.3 }); }
    text(K, 'POWER', 0, y + h + 40, { font: F.voice, size: 30, color: C.ink, ls: 3 });
  }

  // ═════ the older FABLE 5.1 card ═════
  function wtCobweb(K, x, y, s) {
    K.save(); K.translate(x, y); K.scale(s, s); K.strokeStyle = GREY; K.lineWidth = 1.6;
    for (let i = 0; i < 5; i++) { const a = i * Math.PI / 8; K.beginPath(); K.moveTo(0, 0); K.lineTo(Math.cos(a) * 70, Math.sin(a) * 70); K.stroke(); }
    for (let r = 18; r <= 66; r += 16) { K.beginPath(); for (let i = 0; i < 5; i++) { const a = i * Math.PI / 8; K.lineTo(Math.cos(a) * r, Math.sin(a) * r); } K.stroke(); }
    K.restore();
  }
  function wtMotes(K, t, w, h) {
    for (let i = 0; i < 9; i++) {
      const ph = (t * 0.25 + i / 9) % 1, x = -w / 2 + 30 + ((i * 97) % (w - 60)) + Math.sin(t * 1.3 + i) * 10, y = h / 2 - 20 - ph * (h + 60);
      circle(K, x, y, 2.5 + (i % 3), 'rgba(138,128,118,' + (0.6 * Math.sin(Math.PI * ph)).toFixed(2) + ')');
    }
  }
  function wtMiniMachine(K, t, x, y, w, h) {
    fillRR(K, x, y, w, h, 18, W1); strokeRR(K, x, y, w, h, 18, GREY, 3);
    fillRR(K, x, y, w, 26, 18, W2); fillRR(K, x, y + 12, w, 14, 0, W2);
    circle(K, x + 52, y + h - 46, 32, W3, GREY, 3);
    for (let k = 0; k < 4; k++) { const a = t * 1.2 + k * TAU / 4; line(K, x + 52, y + h - 46, x + 52 + Math.cos(a) * 24, y + h - 46 + Math.sin(a) * 24, GREY, 5); }
    for (let i = 0; i < 4; i++) fillRR(K, x + 104, y + 44 + i * 16, w - 130, 7, 3, W2);
  }
  function wtOldCard(T, K, t, e) {
    const w = 400, h = 300, x = -w / 2, y = -h / 2;
    const shud = t > tPoint ? ring(t - tPoint, 6, 8) * 5 : 0;
    X([T, K], shud, 0, 1, shud * 0.3, () => {
      cardShadow(T, x, y, w, h, 24);
      fillRR(T, x, y, w, h, 24, '#FFFFFF');
      fillRR(K, x, y, w, h, 24, '#F3F1EC'); strokeRR(K, x, y, w, h, 24, GREY, 3);
      text(K, 'FABLE 5.1', x + 28, y + 62, { font: F.anton, size: 54, color: GREY, align: 'left', ls: 1 });
      text(K, 'OLDER', x + w - 26, y + 56, { font: F.mono, weight: 700, size: 20, color: GREY, align: 'right' });
      wtMiniMachine(K, t, x + 28, y + 96, w - 56, h - 124);
      wtCobweb(K, x + 6, y + 6, 0.9);
      wtMotes(K, t, w, h);
    });
    if (t >= tPoint) puff(T, 0, -h / 2, t - tPoint, 1.1, 1);
  }

  // ═════ the SAFETY FILTER sieve ═════
  const SLOTS = [[-96, -40], [-32, -40], [32, -40], [96, -40], [-64, -72], [0, -72], [64, -72], [-32, -104], [32, -104]];
  const BT = SLOTS.map((_, i) => tTrips + 0.02 + i * 0.11);          // blocked chips land on the mesh
  const RT = SLOTS.map((_, i) => i >= 4 ? tLess + 0.04 + (8 - i) * 0.07 : 1e9);   // the top 5 drop through on "less than half"
  function wtChip(K, x, y, blocked, rot) {
    X([K], x, y, 1, rot, () => {
      fillRR(K, -30, -14, 60, 28, 8, blocked ? C.red : PAPER); strokeRR(K, -30, -14, 60, 28, 8, C.ink, 2.5);
      if (blocked) { line(K, -8, -7, 8, 7, PAPER, 4); line(K, 8, -7, -8, 7, PAPER, 4); }
      else { line(K, -16, -4, 16, -4, C.ink, 2.5); line(K, -16, 4, 8, 4, C.ink, 2.5); }
    });
  }
  function wtHopper(K, t) {
    K.beginPath(); K.moveTo(-190, -300); K.lineTo(190, -300); K.lineTo(70, -170); K.lineTo(-70, -170); K.closePath();
    K.fillStyle = PAPER; K.fill(); K.lineWidth = 4; K.strokeStyle = C.ink; K.lineJoin = 'round'; K.stroke();
    text(K, 'REQUESTS IN', 0, -262, { font: F.mono, weight: 700, size: 20, color: GREY });
    fillRR(K, -74, -176, 148, 16, 6, FB_DARK);
  }
  function wtMesh(K, t, hot) {
    let shake = 0;
    for (const bt of BT) if (t >= bt) shake += ring(t - bt, 6, 10) * 3;
    K.save(); K.translate(0, shake);
    fillRR(K, -230, -22, 460, 44, 10, FB_DARK);
    K.save(); rr(K, -214, -12, 428, 24, 4); K.clip();
    fillRR(K, -214, -12, 428, 24, 0, '#2A2B30');
    for (let gx = -214; gx < 214; gx += 14) line(K, gx, -12, gx + 10, 12, '#5A5C63', 2);
    K.restore();
    K.restore();
    fillRR(K, -150, 38, 300, 48, 10, hot ? C.red : FB_DARK);
    text(K, 'SAFETY FILTER', 0, 72, { font: F.voice, size: 28, color: PAPER, ls: 3 });
  }
  function wtPassStream(K, t) {
    const t0 = tTrips - 0.3;
    for (let k = 0; k < 26; k++) {
      const s = t0 + k * 0.17, d = t - s;
      if (d < 0 || d > 0.95) continue;
      const x = (hash(k * 3 + 1) - 0.5) * 110, r = (hash(k) - 0.5) * 60;
      const y = d < 0.4 ? lerp(-430, -60, E.inQuad(d / 0.4)) : lerp(-60, 210, E.inQuad((d - 0.4) / 0.55));
      wtAlpha([K], d > 0.8 ? 1 - (d - 0.8) / 0.15 : 1, () => wtChip(K, x * (1 - Math.max(0, y + 170) / 600), y, false, r + d * 120));
    }
  }
  function wtPile(K, t) {
    SLOTS.forEach(([sx, sy], i) => {
      const d = t - BT[i]; if (d < -0.16) return;
      let x = sx, y = sy, rot = (hash(i + 9) - 0.5) * 16;
      if (d < 0) { const p = 1 + d / 0.16; x = lerp(0, sx, p); y = lerp(-170, sy, E.inQuad(p)); }
      else y += ring(d, 5, 9) * -6;
      const rd = t - RT[i];
      if (rd > 0) { if (rd > 0.6) return; y += 900 * rd * rd + 140 * rd; rot += rd * 200; wtAlpha([K], 1 - rd / 0.6, () => wtChip(K, x, y, true, rot)); return; }
      wtChip(K, x, y, true, rot);
    });
  }
  function wtGhostPile(K, t) {
    const a = clamp((t - tLess - 0.3) / 0.2);
    if (a <= 0) return;
    wtAlpha([K], a, () => {
      K.save(); K.setLineDash([10, 8]); K.lineWidth = 3; K.strokeStyle = GREY;
      K.beginPath(); K.moveTo(-136, -24); K.lineTo(-72, -122); K.lineTo(72, -122); K.lineTo(136, -24); K.stroke(); K.restore();
      text(K, '5.1', -160, -90, { font: F.mono, weight: 700, size: 22, color: GREY });
      text(K, '5.2', 170, -48, { font: F.mono, weight: 700, size: 22, color: C.red });
    });
  }
  function wtTray(K, t) {
    K.beginPath(); K.moveTo(-200, 200); K.lineTo(-180, 250); K.lineTo(180, 250); K.lineTo(200, 200);
    K.lineWidth = 4; K.strokeStyle = C.ink; K.stroke();
    text(K, 'PASSED', 0, 240, { font: F.mono, weight: 700, size: 20, color: GREY });
  }
  function wtSieve(T, K, t, e) {
    fillRR(T, -216, -286, 440, 560, 30, C.k20);
    line(K, -226, -10, -226, 230, C.ink, 5); line(K, 226, -10, 226, 230, C.ink, 5);
    wtTray(K, t);
    wtTrayPile(K, t);
    wtPassStream(K, t);
    wtQueue(K, t);
    wtHopper(K, t);
    wtMesh(K, t, t >= tSafety && t < tLess + 0.6);
    wtGhostPile(K, t);
    wtPile(K, t);
  }
  function wtMinus55(T, K, t, e) {
    const d = t - tHalf;
    impact(T, K, 0, 0, d - 0.1, 1.1, 6);
    stamp(K, T, '−55%', 0, 0, d, { size: 96, rot: -8, sub: 'SAFETY BLOCKS' });
  }
  // the arrow 5.1 → 5.2 on "one"
  function wtUpArrow(K, t) {
    const p = P(t, tOne, 0.3);
    if (p <= 0 || t > tAnd + 0.05) return;
    arrow(K, 300, 932, 300, 780, p, { col: C.red, lw: 8, bend: 0 });
  }

  // ═════ the rental counter (same world as the hook) · its bell dings on "faster" and "half"; it slides away with the stage ═════
  const BELL_T = [tFaster + 0.03, tHalf + 0.02];
  function wtBell(T, K, x, y, t) {
    let wob = 0;
    for (const bt of BELL_T) if (t >= bt) wob += ring(t - bt, 7, 6) * 14;
    fillRR(T, x - 46, y - 6, 104, 18, 6, C.k30);
    fillRR(K, x - 52, y - 12, 104, 16, 6, FB_DARK);
    X([K], x, y - 12, 1, wob * 0.4, () => {
      K.beginPath(); K.arc(0, 0, 42, Math.PI, 0); K.closePath();
      K.fillStyle = W3; K.fill(); K.lineWidth = 3.5; K.strokeStyle = C.ink; K.stroke();
      K.beginPath(); K.arc(-12, -14, 18, Math.PI * 1.1, Math.PI * 1.45); K.lineWidth = 4; K.strokeStyle = PAPER; K.stroke();
      fillRR(K, -5, -58, 10, 16, 3, C.ink); circle(K, 0, -60, 9, C.ink);
    });
    for (const bt of BELL_T) {
      const d = t - bt;
      if (d < 0 || d >= 0.5) continue;
      for (let i = 0; i < 3; i++) {
        const a = -Math.PI / 2 + (i - 1) * 0.6, r0 = 60 + d * 90, r1 = r0 + 22;
        wtAlpha([K], 1 - d / 0.5, () => line(K, x + Math.cos(a) * r0, y - 30 + Math.sin(a) * r0, x + Math.cos(a) * r1, y - 30 + Math.sin(a) * r1, C.red, 5));
      }
    }
  }
  function wtCounter(T, K, t) {
    const y = 1298, x0 = -60, x1 = 720;
    const out = E.inCubic(clamp((t - tGone) / 0.24)) * 900;          // drops out of frame with the rest of the stage before the cut
    let jolt = out;
    for (const bt of [tFive, tTrips]) if (t >= bt) jolt += ring(t - bt, 6, 8) * 4;
    T.save(); K.save(); T.translate(0, jolt); K.translate(0, jolt);
    fillRR(T, x0, y + 20, x1 - x0, 130, 0, C.k20);
    for (let i = 0; i < 9; i++) line(T, x0 + i * 90, y + 24, x0 + i * 90 + 60, y + 150, C.k40, 3);
    fillRR(K, x0, y, x1 - x0, 24, 6, W1); strokeRR(K, x0, y, x1 - x0, 24, 6, C.ink, 3);
    line(K, x0, y + 24, x1, y + 24, C.ink, 4);
    fillRR(K, 330, y + 48, 230, 42, 8, FB_DARK);
    text(K, 'TOOL RENTAL', 445, y + 77, { font: F.voice, size: 24, color: PAPER, ls: 3 });
    wtBell(T, K, 640, y, t);
    T.restore(); K.restore();
  }
  // the power cable: the POWER bar feeds the unit while it runs hot ("most powerful" → "Next")
  function wtCable(T, K, t) {
    if (t < tMost + 0.2 || t > tNext + 0.02) return;
    const pb = ST.at('power', t), un = ST.at('unit', t);
    if (!pb || !un) return;
    const P0 = [pb.x + 40, pb.y - 230], P3 = [un.x - 60 * un.s, un.y + 200 * un.s];
    const Pp = [P0, [P0[0] + 10, P0[1] - 90], [P3[0] - 40, P3[1] + 80], P3];
    const grow = clamp((t - tMost - 0.2) / 0.3);
    K.beginPath(); K.moveTo(P0[0], P0[1]);
    for (let i = 1; i <= 20 * grow; i++) { const q = bez(Pp, i / 20); K.lineTo(q[0], q[1]); }
    K.lineWidth = 7; K.strokeStyle = FB_DARK; K.lineCap = 'round'; K.stroke();
    if (grow >= 1 && wtPowerLvl(t) > 0.5) for (let k = 0; k < 5; k++) {
      const q = bez(Pp, (t * 1.6 + k / 5) % 1);
      circle(K, q[0], q[1], 6, C.red);
    }
    fillRR(K, P3[0] - 12, P3[1] - 10, 24, 20, 4, C.ink);
  }
  // passed chips stack up in the sieve's tray (they keep landing until the end)
  function wtTrayPile(K, t) {
    const n = Math.max(0, Math.min(16, Math.floor((t - tTrips - 0.6) / 0.17) + 1));
    for (let i = 0; i < n; i++) {
      const col = i % 8, row = Math.floor(i / 8);
      wtChip(K, -150 + col * 43 + row * 20, 216 - row * 18, false, (hash(i + 40) - 0.5) * 30);
    }
  }
  // a queue of requests waiting above the hopper, jostling (one blocked chip among them until "less")
  function wtQueue(K, t) {
    for (let i = 0; i < 5; i++) {
      const x = -120 + i * 60 + Math.sin(t * 5 + i * 1.7) * 4, y = -330 - Math.abs(Math.sin(t * 7 + i)) * 8;
      wtChip(K, x, y, i === 2 && t < tLess, Math.sin(t * 3 + i) * 10);
    }
  }

  // ═════ stage ═════
  const ST = buildStage([
    { id: 'unit', carry: true, x: 400, y: 820, s: 0.95, focus: [0, -30],
      moves: [[tWhat, { x: 250, y: 652, s: 0.52 }], [tAnd, { x: 212, y: 612, s: 0.44 }]], exit: tGone - 0.04, exitMode: 'shrink', draw: wtUnitTag },
    { id: 'clip', t: tWhat, x: 650, y: 930, enter: 'slide', from: 1, gain: -4,
      moves: [[tNext, { x: 842, y: 560, s: 0.42 }]], exit: tAnd, exitMode: 'up', draw: wtClipboard },
    { id: 'power', t: tMost, x: 150, y: 1050, enter: 'rise', sfx: 'riser', gain: -6, exit: tNext + 0.02, exitMode: 'fall', focus: [0, -180], draw: wtPowerBar },
    { id: 'old', t: tFive, x: 300, y: 1075, s: 0.9, enter: 'drop', gain: -5, exit: tAnd + 0.05, exitMode: 'fall', draw: wtOldCard },
    { id: 'speedo', t: tThirty, x: 700, y: 850, s: 1.0, enter: 'pop', idle: 0, nudge: 0, focus: [0, -110],
      moves: [[tAnd, { x: 790, y: 640, s: 0.7 }]], draw: wtSpeedoEl },
    { id: 'sieve', t: tTrips, x: 440, y: 1010, enter: 'drop', gain: -4, exit: tGone, exitMode: 'shrink', focus: [0, -80], draw: wtSieve },
    { id: 'minus', t: tHalf, x: 360, y: 1200, enter: 'none', sfx: 'stamp', gain: -2, idle: 0.3, exit: tGone + 0.02, exitMode: 'shrink', draw: wtMinus55 },
  ], { focus: [[tPublic, tNext - 0.06, 'clip'], [tOne, tThirty - 0.04, [300, 860]]] });

  cue(tAnth + 0.02, 'click', -4);
  cue(tPublic + 0.02, 'stamp', -5);
  cue(tHard, 'tick', -5); cue(tWork, 'tick', -6);
  cue(tFaster + 0.03, 'impact', -3);
  cue(tLess + 0.05, 'swoosh', -6);
  kick(tPow + 0.32, 0.8, 0.8);
  kick(tFaster + 0.04, 1.0, 0.9);

  const MOODS = [
    ['nod', tHard, tWork + 0.4],
    ['lean', tFaster, tFaster + 0.8],
    ['celebrate', tHalf, S1 - 0.3],
  ];

  SC.what = {
    label: '// 02 — what is it',
    cam: t => stageCam(t, ST, { release: S1 - 0.3 }),
    draw: (T, K, t) => { wtCounter(T, K, t); moodFx(T, K, t, MOODS); wtCable(T, K, t); ST.draw(T, K, t); wtUpArrow(K, t); },
    guy: t => act(t, mood(t, MOODS, { focus: t => ST.focus(t) })),
  };
})();
