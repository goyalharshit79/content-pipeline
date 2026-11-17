// ═════════════ 01 · HOOK  [FB_CUT.hook 0 → FB_CUT.what ≈ 9.06] · the tool-rental counter ═════════════
// "Fable five point two just dropped, and it's in your Claude plan only until November sixteenth.
//  Here's when to use it, and the trick that makes it last."
// Beats (word indices from build/word_index.txt):
//   frame 0   a slatted shipping crate with the FABLE unit inside is already falling (speed lines); lands at 0.1 (dust, squash)
//   five · point · two   the stencil "5" "." "2" sprays onto the crate's top plank after FABLE (spray mist)
//   just      the straps strain, the crate rattles harder and harder
//   dropped   straps snap, planks burst off with gravity (boom + kick), the lamp flickers on, the fan spins up · host: shock
//   Claude plan   the unit steps left to (400, 820, 0.95); the CLAUDE PLAN membership card slides in from the left; PRO/MAX/TEAM
//             light one by one on "plan", the FABLE 5.2 row clicks in, the TIME LEFT bar starts draining on "only"
//   only · until · November   a flip calendar drops top-right, its pages flip 9 → 16 NOV, accelerating
//   sixteenth the rental tag RETURN BY 16 NOV falls on its string and hooks onto the unit's right corner (cord snaps tight),
//             swings (kick + stamp sound), the calendar circles 16 in red · host: leans in
//   when · use · it · and   BIG JOB ticket pops (gear turning) → its ✓ stamps → SMALL JOB ticket pops → its ✗ stamps
//   trick     a key-shaped card with a "?" drops onto a nail and swings · host: thinking
//   makes     the key spins on its string and glints
//   last      an hourglass drops onto the unit's roof (the unit flinches), the sand starts running
//   always    a TOOL RENTAL counter top under the stage; its service bell dings on "dropped" and "sixteenth"
//   8.5+      the side props clear in a stagger (tickets fall, card slides out, calendar + key fly up, hourglass shrinks)
// Hand-off: unit = stage element 0 at x 400 y 820 s 0.95, tag hanging off its right corner (pivot unit-local 330, -150, scale 0.95,
// swing -8° + pendulum(26°) from "sixteenth" + idle sin; no stamp on the tag: the 16 stays readable), presenter docked, camera identity. what.js carries exactly this.
(() => {
  const S0 = FB_CUT.hook, S1 = FB_CUT.what;
  const tLand = S0 + 0.1;
  const tFive = wi(1), tPoint = wi(2), tTwo = wi(3), tJust = wi(4), tDrop = wi(5);
  const tClaude = wi(10), tPlan = wi(11), tOnly = wi(12), t16 = wi(15);
  const tHere = wi(16), tWhen = wi(17), tUse = wi(19), tIt = wi(20), tAnd = wi(21), tTrick = wi(23), tMakes = wi(25), tLast = wi(27);
  const tClear = Math.min(wiE(27) + 0.08, S1 - 0.55);
  const UNIT = { x: 400, y: 820, s: 0.95 };
  const PIV = { x: 330, y: -150, s: 0.95, base: -8 };                // the tag's pivot in unit-local coords
  const BOLT = { x: 258, y: -129 };                                   // fbUnit's top-right bolt (cord anchor)
  const GREY = '#8a8076', W1 = '#E6E3DC', W2 = '#CFCBC2', W3 = '#DAD7CF', PAPER = '#FFFDF9';
  const WEEK = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];  // 9 NOV 2026 is a Monday

  // ── small helpers ──
  const hkAlpha = (cs, a, fn) => { if (a <= 0.002) return; for (const c of cs) { c.save(); c.globalAlpha *= clamp(a); } fn(); for (const c of cs) c.restore(); };
  const hkSlam = dt => dt < 0 ? 0 : dt < 0.12 ? lerp(2.2, 1, E.inQuart(dt / 0.12)) : 1 + ring(dt - 0.12, 5, 11) * 0.06;
  const hkFlick = d => { const seq = [1, 0, 1, 0, 0, 1, 0, 1, 1]; const i = Math.floor(d / 0.045); return i < seq.length ? seq[i] : null; };

  // ═════ 1 · the crate (the unit arrives boxed; it bursts on "dropped") ═════
  const PIECES = [ // kind, x, y, w, h, rot, vx, vy, spin
    { k: 'plank', x: 0, y: -222, w: 650, h: 78, r: 0, vx: -160, vy: -1700, sp: -50 },
    { k: 'plank', x: 0, y: 226, w: 650, h: 70, r: 0, vx: 260, vy: -760, sp: 36 },
    { k: 'post', x: -300, y: 2, w: 58, h: 520, r: 0, vx: -1100, vy: -980, sp: -140 },
    { k: 'post', x: 300, y: 2, w: 58, h: 520, r: 0, vx: 1150, vy: -1050, sp: 150 },
    { k: 'brace', x: 0, y: 6, w: 640, h: 44, r: -27, vx: 420, vy: -1350, sp: 110 },
    { k: 'strap', x: -170, y: 0, w: 30, h: 540, r: 0, vx: -620, vy: -1900, sp: -260 },
    { k: 'strap', x: 170, y: 0, w: 30, h: 540, r: 0, vx: 700, vy: -2000, sp: 300 },
  ];
  function hkCrateShake(t) {
    if (t >= tDrop) return 0;
    const strain = clamp((t - tJust) / (tDrop - tJust));
    return ring(t - tJust, 6, 7) * 7 * (t > tJust ? 1 : 0) + Math.sin(t * 74) * 3.2 * strain * strain;
  }
  function hkWoodGrain(K, w, h, seed) {
    const R = rng(seed);
    for (let i = 0; i < 4; i++) {
      const yy = -h / 2 + h * (0.2 + 0.2 * i) + (R() - 0.5) * 6;
      K.beginPath(); K.moveTo(-w / 2 + 10, yy);
      for (let x = -w / 2 + 10; x < w / 2 - 10; x += 40) K.lineTo(x, yy + Math.sin(x * 0.03 + seed) * 2.5);
      K.lineWidth = 2; K.strokeStyle = W2; K.stroke();
    }
    if (w > h) { circle(K, -w / 2 + 22, 0, 5, C.ink); circle(K, w / 2 - 22, 0, 5, C.ink); }
    else { circle(K, 0, -h / 2 + 22, 5, C.ink); circle(K, 0, h / 2 - 22, 5, C.ink); }
  }
  function hkPiece(T, K, pc, t) {
    const { w, h } = pc;
    if (pc.k === 'strap') {
      const tension = t < tDrop ? clamp((t - tJust) / (tDrop - tJust)) : 0;
      fillRR(K, -w / 2, -h / 2, w, h, 6, C.red); strokeRR(K, -w / 2, -h / 2, w, h, 6, C.ink, 3);
      line(K, 0, -h / 2 + 10, 0, h / 2 - 10, accentA(0.5), 2);
      fillRR(K, -w / 2 - 8, -24 + tension * Math.sin(t * 60) * 3, w + 16, 48, 6, FB_DARK);
      fillRR(K, -w / 2 - 2, -12, w + 4, 24, 4, W3);
      return;
    }
    fillRR(T, -w / 2 + 12, -h / 2 + 14, w, h, 8, C.k40);
    fillRR(K, -w / 2, -h / 2, w, h, 8, W1);
    hkWoodGrain(K, w, h, pc.x * 0.01 + pc.y * 0.02 + 3);
    strokeRR(K, -w / 2, -h / 2, w, h, 8, C.ink, 3);
  }
  function hkSpray(K, x, y, r, seed, a) {
    if (a <= 0.01) return;
    const R = rng(seed);
    K.save(); K.globalAlpha *= a * 0.55;
    for (let i = 0; i < 26; i++) { const an = R() * TAU, d = r * Math.sqrt(R()); circle(K, x + Math.cos(an) * d, y + Math.sin(an) * d, 1.5 + R() * 2.5, FB_DARK); }
    K.restore();
  }
  function hkStencil(K, t, plankW) {
    const f = { font: F.anton, size: 60, ls: 4 }, full = 'FABLE 5.2', chars = [...full];
    const startX = -measure(K, full, f) / 2;
    const times = [-9, -9, -9, -9, -9, -9, tFive, tPoint, tTwo];
    let x = startX;
    chars.forEach((ch, i) => {
      const cw = measure(K, ch, f) + 4, dt = t - times[i];
      if (dt >= 0 && ch !== ' ') {
        const p = clamp(dt / 0.1), s = 1 + (1 - p) * 0.25;
        X([K], x + cw / 2, 0, s, 0, () => text(K, ch, 0, 22, Object.assign({ color: i >= 6 ? C.red : FB_DARK, align: 'center' }, f)));
        line(K, x + cw / 2, -26, x + cw / 2, -14, W1, 4);                    // stencil bridge
        hkSpray(K, x + cw / 2, 0, 48, i * 13 + 7, i >= 6 ? 1 - clamp(dt / 0.45) : 0);
      }
      x += cw;
    });
  }
  function hkPieceFly(pc, t) {
    if (t < tDrop) return { dx: 0, dy: 0, r: 0 };
    const g = gravityFall(t, tDrop, pc.vx, pc.vy, pc.sp, 6200);
    return g;
  }
  function hkCrate(T, K, t) {
    PIECES.forEach((pc, i) => {
      const f = hkPieceFly(pc, t);
      if (f.dy > 2400) return;
      X([T, K], pc.x + f.dx, pc.y + f.dy, 1, pc.r + f.r, () => {
        hkPiece(T, K, pc, t);
        if (i === 0) hkStencil(K, t, pc.w);
        if (i === 2) hkSticker(K);
        if (i === 1) text(K, 'SHIP TO: YOUR PLAN  ·  1 × HEAVY-DUTY MODEL', 0, 8, { font: F.mono, weight: 700, size: 20, color: GREY });
      });
    });
  }
  function hkFallLines(K, age) {
    if (age >= 0.05) return;
    const a = clamp(-age / 0.1 + 0.6);
    for (let i = 0; i < 6; i++) line(K, -250 + i * 100, -330 - 140 - (i % 2) * 60, -250 + i * 100, -300, C.ink, 5 * a);
  }
  function hkBurstFx(T, K, t) {
    const d = t - tDrop;
    if (d < 0 || d > 0.9) return;
    impact(T, K, 0, -40, d, 1.6, 4);
    burst(K, 0, -20, d, { n: 16, r0: 330, r1: 520, color: C.ink, lw: 8, dur: 0.45 });
    puff(T, -280, 220, d, 1.2, -1); puff(T, 280, 220, d, 1.2, 1); puff(T, 0, 230, d - 0.04, 1, 1);
    const R = rng(77);
    for (let i = 0; i < 12; i++) {                                    // splinters
      const an = -Math.PI * (0.1 + 0.8 * R()), v = 900 + R() * 900, x = Math.cos(an) * v * d, y = Math.sin(an) * v * d + 2600 * d * d;
      hkAlpha([K], 1 - d / 0.9, () => X([K], x, y - 40, 1, d * 700 * (R() - 0.5), () => fillRR(K, -16, -4, 32, 8, 3, i % 3 ? W2 : C.ink)));
    }
  }

  // ═════ 2 · the unit itself (+ the tag that hooks on at "sixteenth") ═════
  const hkHop = t => { const d = t - tDrop; return d > 0 && d < 0.5 ? -Math.sin(Math.PI * d / 0.5) * 54 * (1 - d) : 0; };
  const hkUnitOpts = t => ({
    dial: 1,
    lamp: t < tDrop ? 0 : hkFlick(t - tDrop - 0.05),
    fan: t < tDrop ? 0 : E.outCubic(clamp((t - tDrop) / 0.6)),
    shake: t < tDrop ? 0 : ring(t - tDrop, 7, 9) * 6,
  });
  const hkTagSwing = t => PIV.base + pendulum(t - t16, 26, 1.15, 2.1) + Math.sin(t * 1.7) * 3;
  function hkCord(K, x0, y0, x1, y1, t) {
    const sag = 14 + ring(t - t16, 4, 6) * 10;
    K.beginPath(); K.moveTo(x0, y0); K.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1);
    K.lineWidth = 4; K.strokeStyle = C.ink; K.stroke();
    circle(K, x1, y1, 6, C.ink);
  }
  function hkTagHang(T, K, t) {
    const t0 = t16 - 0.28; if (t < t0) return;
    const fall = t < t16 ? -Math.pow((t16 - t) / 0.28, 2) * 760 : 0;
    if (t >= t16 - 0.02) hkCord(K, BOLT.x, BOLT.y, PIV.x, PIV.y + fall, t);
    const s = PIV.s * (1 + (t >= t16 ? ring(t - t16, 4, 9) * 0.06 : 0));
    X([T, K], PIV.x, PIV.y + fall, s, 0, () => fbTag(T, K, t, { swing: hkTagSwing(t) }));
    if (t >= t16) burst(K, PIV.x, PIV.y, t - t16, { n: 10, r0: 30, r1: 120, color: C.red, lw: 6, dur: 0.3 });
  }
  function hkUnitDraw(T, K, t, e) {
    const sh = hkCrateShake(t);
    hkFallLines(K, e.age);
    X([T, K], sh, hkHop(t), 1, sh * 0.35, () => {
      fbUnit(T, K, t, hkUnitOpts(t));
      if (t < tDrop + 1.4) hkCrate(T, K, t);
      hkBurstFx(T, K, t);
    });
    hkTagHang(T, K, t);
  }

  // ═════ 3 · CLAUDE PLAN membership card ("Claude plan", then the TIME LEFT bar drains on "only") ═════
  function hkCardChip(K, x, y) {
    fillRR(K, x, y, 70, 54, 10, W3); strokeRR(K, x, y, 70, 54, 10, C.ink, 2.5);
    line(K, x + 24, y, x + 24, y + 54, C.ink, 2); line(K, x + 46, y, x + 46, y + 54, C.ink, 2); line(K, x, y + 27, x + 70, y + 27, C.ink, 2);
  }
  function hkShimmer(K, x, y, w, h, t) {
    const u = ((t * 0.45) % 1.4) - 0.2;
    K.save(); rr(K, x, y, w, h, 0); K.clip();
    K.beginPath(); const cx = x + u * w; K.moveTo(cx - 30, y + h); K.lineTo(cx + 10, y); K.lineTo(cx + 46, y); K.lineTo(cx + 6, y + h); K.closePath();
    K.fillStyle = 'rgba(255,253,249,0.32)'; K.fill(); K.restore();
  }
  function hkPlanPill(K, s, x, y, dt) {
    const on = dt >= 0, p = on ? hkSlam(dt) : 1, w = 96, h = 46;
    X([K], x + w / 2, y, p, 0, () => {
      fillRR(K, -w / 2, -h / 2, w, h, h / 2, on ? C.ink : '#F3F1EC');
      strokeRR(K, -w / 2, -h / 2, w, h, h / 2, on ? C.ink : W2, 2.5);
      text(K, s, 0, 9, { font: F.voice, size: 26, color: on ? PAPER : GREY, ls: 1 });
    });
  }
  function hkTimeBar(K, x, y, w, t) {
    const lvl = t < tOnly ? 1 : 1 - 0.52 * E.outCubic(clamp((t - tOnly) / 1.4)) - 0.04 * clamp((t - tOnly - 1.4) / 6) + Math.sin(t * 9) * 0.006;
    text(K, 'TIME LEFT', x, y - 10, { font: F.mono, weight: 700, size: 18, color: GREY, align: 'left' });
    fillRR(K, x + 116, y - 26, w - 116, 18, 9, W1);
    fillRR(K, x + 116, y - 26, (w - 116) * lvl, 18, 9, t >= tOnly ? C.red : C.ink);
    for (let i = 1; i < 8; i++) line(K, x + 116 + (w - 116) * i / 8, y - 24, x + 116 + (w - 116) * i / 8, y - 10, PAPER, 2);
  }
  function hkMemberCard(T, K, t, e) {
    const w = 500, h = 250, x = -w / 2, y = -h / 2;
    cardShadow(T, x, y, w, h, 28);
    fillRR(T, x, y, w, h, 28, '#FFFFFF');
    fillRR(K, x, y, w, h, 28, PAPER);
    K.save(); rr(K, x, y, w, h, 28); K.clip();
    fillRR(K, x, y, w, 72, 0, e.newest ? C.red : FB_DARK);
    hkShimmer(K, x, y, w, 72, t);
    K.restore();
    strokeRR(K, x, y, w, h, 28, C.ink, 3);
    line(K, x, y + 72, x + w, y + 72, C.ink, 3);
    text(K, 'CLAUDE PLAN', x + 28, y + 54, { font: F.voice, size: 42, color: PAPER, align: 'left', ls: 2 });
    text(K, 'MEMBER', x + w - 28, y + 48, { font: F.mono, weight: 700, size: 20, color: PAPER, align: 'right' });
    hkCardChip(K, x + 28, y + 92);
    ['PRO', 'MAX', 'TEAM'].forEach((s, i) => hkPlanPill(K, s, x + 120 + i * 112, y + 120, t - (tPlan + 0.02 + i * 0.09)));
    const rowT = tPlan + 0.34, rp = clamp((t - rowT) / 0.16);
    if (rp > 0) X([K], x + 28, y + 182, 1, 0, () => {
      fillRR(K, 0, -18, 36, 36, 9, FB_DARK); circle(K, 18, 0, 7, Math.sin(t * 5) > 0 ? C.red : W1);
      hkAlpha([K], rp, () => {
        text(K, 'FABLE 5.2', 52, 13, { font: F.voice, size: 32, color: C.ink, align: 'left', ls: 1 });
        text(K, 'INCLUDED', 232, 11, { font: F.mono, weight: 700, size: 20, color: GREY, align: 'left' });
        check(K, 378, 0, 30, clamp((t - rowT - 0.08) / 0.2), C.red, 6);
      });
    });
    hkTimeBar(K, x + 28, y + 236, w - 56, t);
  }

  // ═════ 4 · flip calendar ("only until November" → lands on 16) ═════
  function hkCalDay(t) {
    if (t <= tOnly) return 9;
    return 9 + 7 * E.inQuad(clamp((t - tOnly) / (t16 - tOnly)));
  }
  function hkCalPage(K, day, x, y, w, h) {
    const hot = day === 16;
    fillRR(K, x, y, w, h, 12, PAPER);
    text(K, WEEK[(day - 9 + 70) % 7], 0, y + 46, { font: F.mono, weight: 700, size: 22, color: hot ? C.red : GREY });
    text(K, String(day), 0, y + h - 40, { font: F.anton, size: 150, color: hot ? C.red : C.ink });
    line(K, x + 30, y + 62, x + w - 30, y + 62, HAIR, 2);
  }
  function hkCalRings(K, x, y, w) {
    for (const rx of [x + 70, x + w - 70]) {
      fillRR(K, rx - 9, y - 18, 18, 46, 9, FB_DARK);
      circle(K, rx, y + 30, 6, '#F3F1EC', C.ink, 2);
    }
  }
  function hkCalendar(T, K, t, e) {
    const w = 280, h = 330, x = -w / 2, y = -h / 2;
    cardShadow(T, x, y, w, h, 22);
    fillRR(T, x, y, w, h, 22, '#FFFFFF');
    fillRR(K, x, y, w, h, 22, W1); strokeRR(K, x, y, w, h, 22, C.ink, 3);
    fillRR(K, x, y, w, 70, 22, t >= t16 || e.newest ? C.red : FB_DARK); fillRR(K, x, y + 40, w, 30, 0, t >= t16 || e.newest ? C.red : FB_DARK);
    line(K, x, y + 70, x + w, y + 70, C.ink, 3);
    text(K, 'NOV', 0, y + 54, { font: F.voice, size: 40, color: PAPER, ls: 6 });
    const f = Math.min(16, hkCalDay(t)), d = Math.floor(f), fp = d >= 16 ? 0 : clamp((f - d - 0.55) / 0.45);
    const px = x + 14, py = y + 84, pw = w - 28, ph = h - 98;
    hkCalPage(K, Math.min(16, d + 1), px, py, pw, ph);
    if (d < 16) {
      const c = Math.cos(Math.PI * fp);
      K.save(); K.translate(0, py); K.scale(1, c); K.translate(0, -py);
      if (c > 0) hkCalPage(K, d, px, py, pw, ph);
      else { fillRR(K, px, py, pw, ph, 12, W3); strokeRR(K, px, py, pw, ph, 12, C.ink, 2); }
      K.restore();
    }
    strokeRR(K, px, py, pw, ph, 12, C.ink, 2.5);
    if (t >= t16) scribbleCircle(K, 0, py + ph - 92, 112, 86, clamp((t - t16 - 0.04) / 0.32), C.red, 8, 5);
    hkCalRings(K, x, y, w);
    hkTornPages(K, t, py, pw);
    if (t >= t16 - 0.04) text(K, 'LAST DAY', 0, y + h + 40, { font: F.voice, size: 30, color: C.red, ls: 3 });
  }

  // ═════ 5 · job tickets ("when to use it": BIG ✓ / SMALL ✗) ═════
  function hkTicket(T, K, w, h, title) {
    const x = -w / 2, y = -h / 2;
    cardShadow(T, x, y, w, h, 18);
    fillRR(T, x, y, w, h, 18, '#FFFFFF');
    fillRR(K, x, y, w, h, 18, PAPER); strokeRR(K, x, y, w, h, 18, C.ink, 3);
    fillRR(K, x + 3, y + 3, w - 6, 40, 15, '#F3F1EC');
    text(K, title, x + 46, y + 31, { font: F.mono, weight: 700, size: 18, color: GREY, align: 'left', ls: 1 });
    circle(K, x + 24, y + 23, 9, W1, C.ink, 2.5);
    K.save(); K.setLineDash([6, 7]); line(K, x + 12, y + 50, x + w - 12, y + 50, W2, 3, 'butt'); K.restore();
  }
  function hkGear(K, x, y, r, n, ang, fill) {
    K.save(); K.translate(x, y); K.rotate(ang); K.beginPath();
    for (let i = 0; i < n * 2; i++) {
      const a0 = i * Math.PI / n, rad = i % 2 ? r * 0.76 : r, hw = Math.PI / n * 0.42;
      K.lineTo(Math.cos(a0 - hw) * rad, Math.sin(a0 - hw) * rad); K.lineTo(Math.cos(a0 + hw) * rad, Math.sin(a0 + hw) * rad);
    }
    K.closePath(); K.fillStyle = fill; K.fill(); K.lineWidth = 3; K.strokeStyle = C.ink; K.lineJoin = 'round'; K.stroke();
    circle(K, 0, 0, r * 0.3, PAPER, C.ink, 3);
    K.restore();
  }
  function hkScrew(K, x, y, s, wob) {
    X([K], x, y, s, wob, () => {
      fillRR(K, -9, -6, 18, 52, 4, W3); strokeRR(K, -9, -6, 18, 52, 4, C.ink, 2.5);
      for (let i = 0; i < 5; i++) line(K, -10, 2 + i * 9, 10, 6 + i * 9, C.ink, 2);
      circle(K, 0, -12, 20, W1, C.ink, 3); line(K, -12, -12, 12, -12, C.ink, 4);
    });
  }
  function hkMark(K, x, y, ok, dt) {
    if (dt < 0) return;
    X([K], x, y, hkSlam(dt), ok ? -8 : 8, () => {
      circle(K, 0, 0, 34, ok ? C.red : FB_DARK, C.ink, 3);
      if (ok) check(K, 0, 2, 36, clamp(dt / 0.18), PAPER, 7); else cross(K, 0, 0, 26, clamp(dt / 0.18), PAPER, 7);
    });
  }
  function hkJob(T, K, t, e, big) {
    hkTicket(T, K, 250, 220, big ? 'JOB · A' : 'JOB · B');
    const markT = big ? tUse : tAnd;
    if (big) {
      hkGear(K, -16, 0, 50, 10, t * 1.6, e.newest ? C.red : W3);
      hkGear(K, 44, 30, 26, 8, -t * 3.1 + 0.2, W1);
    } else hkScrew(K, -10, 0, 0.9, Math.sin(t * 3) * 6);
    text(K, big ? 'BIG JOB' : 'SMALL JOB', 0, 92, { font: F.voice, size: 40, color: C.ink, ls: 1 });
    hkMark(K, 82, -22, big, t - markT);
    if (!big && t > markT) hkAlpha([K], clamp((t - markT) / 0.2) * 0.7, () => line(K, -96, 80, 96, 80, FB_DARK, 4));
  }

  // ═════ 6 · the key card ("trick": swings onto a nail; "makes": spins + glint) ═════
  function hkNail(K, x, y) {
    circle(K, x, y, 11, W3, C.ink, 3); circle(K, x - 3, y - 3, 3, PAPER);
  }
  function hkKeyShape(K, fill, edge) {
    K.beginPath(); K.arc(0, -70, 82, 0, TAU);
    K.moveTo(-22, 8); K.lineTo(22, 8); K.lineTo(22, 120); K.lineTo(56, 120); K.lineTo(56, 150); K.lineTo(22, 150); K.lineTo(22, 172);
    K.lineTo(46, 172); K.lineTo(46, 200); K.lineTo(-22, 214); K.closePath();
    K.fillStyle = fill; K.fill('evenodd'); K.lineWidth = 4; K.strokeStyle = edge; K.lineJoin = 'round'; K.stroke();
  }
  function hkKeyLabel(K, t) {
    X([K], -64, 104, 1, -14 + Math.sin(t * 2.3) * 4, () => {
      line(K, 44, -30, 74, -46, C.ink, 2.5);
      fillRR(K, -62, -26, 124, 52, 8, PAPER); strokeRR(K, -62, -26, 124, 52, 8, C.ink, 2.5);
      text(K, 'THE TRICK', 0, 9, { font: F.voice, size: 22, color: C.ink, ls: 1 });
    });
  }
  function hkKeyCard(T, K, t, e) {
    const dt = t - tTrick, p = pop(dt, 2.4, 0.5);
    const dropY = (1 - clamp(p)) * -520;
    const ang = pendulum(dt, 24, 1.05, 1.6) + Math.sin(t * 1.9) * 2.5;
    const spin = Math.cos(TAU * E.inOutCubic(P(t, tMakes, 0.6)));
    hkNail(K, 0, -230);
    X([T, K], 0, -230 + dropY, 1, ang, () => {
      line(K, 0, 0, 0, 74, C.ink, 3);
      X([T, K], 0, 230, 1, 0, () => {
        K.save(); T.save(); K.scale(spin, 1); T.scale(spin, 1);
        T.save(); T.translate(14, 16); hkKeyShape(T, C.k40, C.k40); T.restore();
        hkKeyShape(K, Math.abs(spin) < 0.3 ? W3 : PAPER, C.ink);
        circle(K, 0, -70, 60, e.newest ? C.red : FB_DARK);
        text(K, '?', 0, -36, { font: F.anton, size: 96, color: PAPER });
        K.restore(); T.restore();
        hkKeyLabel(K, t);
        const g = t - tMakes - 0.3;
        if (g > 0 && g < 0.5) { const s = Math.sin(Math.PI * g / 0.5); sparkle4(K, 52, -120, 34 * s, C.red); sparkle4(K, -48, 40, 18 * s, C.ink); }
      });
    });
  }

  // ═════ 7 · hourglass on the roof ("makes it last") ═════
  function hkGlassBulb(K, flip) {
    K.beginPath(); K.moveTo(-40, -70 * flip);
    K.bezierCurveTo(-44, -20 * flip, -6, -14 * flip, -5, 0); K.lineTo(5, 0);
    K.bezierCurveTo(6, -14 * flip, 44, -20 * flip, 40, -70 * flip); K.closePath();
  }
  function hkSand(K, t) {
    const run = clamp((t - tLast - 0.15) / 7);
    const top = 1 - run, bot = 0.15 + run * 0.85;
    K.save(); hkGlassBulb(K, 1); K.clip();
    fillRR(K, -40, -70 + 70 * (1 - top * 0.8), 80, 70, 0, C.red); K.restore();
    K.save(); hkGlassBulb(K, -1); K.clip();
    K.beginPath(); K.moveTo(-40, 70); K.lineTo(-40, 70 - 30 * bot); K.quadraticCurveTo(0, 70 - 70 * bot, 40, 70 - 30 * bot); K.lineTo(40, 70); K.closePath();
    K.fillStyle = C.red; K.fill(); K.restore();
    if (t > tLast + 0.12) for (let i = 0; i < 4; i++) { const yy = ((t * 3 + i * 0.25) % 1) * 56; circle(K, 0, yy, 2.5, C.red); }
  }
  function hkGlass(T, K, t, e) {
    fillRR(T, -46, -82, 108, 170, 8, C.k30);
    K.save(); hkGlassBulb(K, 1); K.fillStyle = 'rgba(255,253,249,0.9)'; K.fill(); K.restore();
    K.save(); hkGlassBulb(K, -1); K.fillStyle = 'rgba(255,253,249,0.9)'; K.fill(); K.restore();
    hkSand(K, t);
    for (const f of [1, -1]) { hkGlassBulb(K, f); K.lineWidth = 3.5; K.strokeStyle = C.ink; K.stroke(); }
    fillRR(K, -54, -86, 108, 18, 6, FB_DARK); fillRR(K, -54, 68, 108, 18, 6, FB_DARK);
    line(K, -48, -70, -48, 70, C.ink, 5); line(K, 48, -70, 48, 70, C.ink, 5);
    circle(K, 30, -46, 6, 'rgba(255,253,249,0.9)');
  }

  // ═════ 8 · the rental counter the whole hook stands on (its service bell dings on the two big beats) ═════
  const BELL_T = [tDrop + 0.02, t16 + 0.04];
  function hkBell(T, K, x, y, t) {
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
        hkAlpha([K], 1 - d / 0.5, () => line(K, x + Math.cos(a) * r0, y - 30 + Math.sin(a) * r0, x + Math.cos(a) * r1, y - 30 + Math.sin(a) * r1, C.red, 5));
      }
    }
  }
  function hkCounter(T, K, t) {
    const y = 1298, x0 = -60, x1 = 720;
    const jolt = t >= tDrop ? ring(t - tDrop, 6, 8) * 5 : 0;
    K.save(); K.translate(0, jolt);
    fillRR(T, x0, y + 20, x1 - x0, 130, 0, C.k20);
    for (let i = 0; i < 9; i++) line(T, x0 + i * 90, y + 24, x0 + i * 90 + 60, y + 150, C.k40, 3);
    fillRR(K, x0, y, x1 - x0, 24, 6, W1); strokeRR(K, x0, y, x1 - x0, 24, 6, C.ink, 3);
    line(K, x0, y + 24, x1, y + 24, C.ink, 4);
    fillRR(K, 330, y + 48, 230, 42, 8, FB_DARK);
    text(K, 'TOOL RENTAL', 445, y + 77, { font: F.voice, size: 24, color: PAPER, ls: 3 });
    K.restore();
    hkBell(T, K, 640, y + jolt, t);
  }
  // torn calendar pages flutter off after each flip (calendar-local coords)
  function hkTornPages(K, t, py, pw) {
    for (let k = 9; k < 16; k++) {
      const u = Math.sqrt((k + 1 - 9) / 7), tk = tOnly + u * (t16 - tOnly), d = t - tk;
      if (d < 0 || d > 0.8) continue;
      const g = gravityFall(t, tk, 260 + (k % 3) * 80, -520, 220 * (k % 2 ? 1 : -1), 2600);
      hkAlpha([K], 1 - d / 0.8, () => X([K], g.dx + Math.sin(d * 12 + k) * 18, py - 20 + g.dy, 0.42, g.r, () => {
        fillRR(K, -pw / 2, -60, pw, 120, 8, PAPER); strokeRR(K, -pw / 2, -60, pw, 120, 8, C.ink, 4);
        text(K, String(k), 0, 34, { font: F.anton, size: 96, color: GREY });
      }));
    }
  }
  // a HEAVY · HANDLE sticker on the crate's left post (it flies off with the post)
  function hkSticker(K) {
    X([K], 0, -120, 1, -90, () => {
      fillRR(K, -84, -20, 168, 40, 6, C.red); strokeRR(K, -84, -20, 168, 40, 6, C.ink, 2.5);
      text(K, 'HEAVY · HANDLE', 0, 8, { font: F.mono, weight: 700, size: 18, color: PAPER });
    });
  }

  // ═════ stage ═════
  const ST = buildStage([
    { id: 'unit', t: tLand, x: 540, y: 850, s: 1, enter: 'drop', sfx: 'impact', gain: -4, moves: [[tClaude - 0.06, UNIT]], focus: [0, -30], draw: hkUnitDraw },
    { id: 'card', t: tClaude, x: 330, y: 1178, enter: 'slide', from: -1, moves: [[tWhen - 0.04, { x: 232, y: 548, s: 0.6 }]],
      exit: tClear + 0.05, exitMode: 'left', draw: hkMemberCard },
    { id: 'cal', t: tOnly, x: 800, y: 660, enter: 'drop', gain: -6, moves: [[t16 - 0.12, { x: 882, y: 560, s: 0.72 }]],
      exit: tClear + 0.1, exitMode: 'up', focus: [0, 20], draw: hkCalendar },
    { id: 'big', t: tWhen, x: 205, y: 1176, enter: 'pop', gain: -6, exit: tClear, exitMode: 'left', draw: (T, K, t, e) => hkJob(T, K, t, e, true) },
    { id: 'small', t: tIt, x: 485, y: 1176, enter: 'pop', sfx: null, exit: tClear + 0.03, exitMode: 'left', draw: (T, K, t, e) => hkJob(T, K, t, e, false) },
    { id: 'key', t: tTrick, x: 902, y: 900, enter: 'none', sfx: 'swoosh', gain: -5, idle: 0.3, exit: tClear + 0.08, exitMode: 'up', focus: [0, -140], draw: hkKeyCard },
    { id: 'glass', t: tLast, x: 560, y: 528, enter: 'drop', sfx: 'thud', gain: -8, exit: tClear + 0.26, exitMode: 'shrink', draw: hkGlass },
  ], { focus: [[t16 - 0.1, tWhen - 0.06, [728, 790]]] });

  // sound + camera punches on the two biggest beats
  cue(tDrop + 0.02, 'boom', -2);
  cue(t16 + 0.16, 'stamp');
  cue(tUse + 0.02, 'tick', -4);
  kick(tDrop + 0.03, 1.0, 1.0);
  kick(t16 + 0.05, 0.8, 0.8);

  const MOODS = [
    ['shock', tDrop, tDrop + 0.7],
    ['lean', t16, tHere - 0.05],
    ['thinking', tTrick, Math.min(tLast + 0.3, S1 - 0.3), { bubble: [720, 1214] }],
  ];
  const hkGuy = t => act(t, mood(t, MOODS, { focus: t => ST.focus(t) }));

  SC.hook = {
    label: '// 01 — on loan',
    cam: t => stageCam(t, ST, { release: S1 - 0.3 }),
    draw: (T, K, t) => { hkCounter(T, K, t); moodFx(T, K, t, MOODS); ST.draw(T, K, t); },
    guy: hkGuy,
  };
})();
