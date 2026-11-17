// ═════════════ 05 · THE CATCH  [FB_CUT.catch → FB_CUT.rule] ═════════════
// "Now, the catch. It blocks most security and biology work, Gemini four Carbon beats it on business automation,
//  and it eats your usage much faster."
// Beats: carried fbUnit (540, 800, s 0.8) hums → "Now" a RENTAL TERMS clipboard swings onto its nail (top right) →
// "catch" the room floods dark ink out of the machine (kick), the unit hops aside, captions turn paper colour, the terms rows deal in →
// "blocks" a RESTRICTED filing cabinet drops, both drawers hanging open with files sticking out → "security" the SECURITY drawer
// slams and a padlock drops and clamps shut (kick, sparks), terms row 1 crossed → "biology" BIOLOGY drawer + padlock → "work" red
// BLOCKED hazard tape whips across → "Gemini" the cabinet steps aside, an AUTOMATIONBENCH podium drops, the GEMINI 4 CARBON block
// rises → "Carbon" 53.9% rolls → "beats" a trophy drops on Gemini's block → "business" the FABLE 5.2 block rises (with a mini unit)
// → "automation" 51.4% rolls, terms row 2 crossed → "eats" the cabinet falls away, the podium shrinks aside, the WEEKLY LIMIT tank
// rises, a hose plugs it into the unit, which gulps (bulges travel up the hose) → "usage" level plunges, chevrons stream down, row 3
// crossed → "much" the terms fly off, the tank slides to the hand-off spot → "faster" the hose pops off, the flood drains back into
// the tank. End: fbTank at (860, 660) s 0.7, level 0.35, on plain paper; presenter docked. Helpers prefixed ct.
(() => {
  const S0 = FB_CUT.catch, S1 = FB_CUT.rule;
  const tNow = wi(110), tCatch = wi(112), tBlocks = wi(114), tSec = wi(116), tBio = wi(118), tWork = wi(119);
  const tGem = wi(120), tCarbon = wi(122), tBeats = wi(123), tBiz = wi(126), tAuto = wi(127);
  const tEats = wi(130), tUsage = wi(132), tMuch = wi(133), tFaster = wi(134);

  // ── timing ──
  const FLOOD_ON = tCatch;
  const FLOOD_OFF = Math.min(tMuch + 0.12, S1 - 0.42);       // paper again by FLOOD_OFF + 0.3
  const ROWS_IN = tCatch + 0.45;                              // terms rows deal in
  const LOCK1 = tSec + 0.02, LOCK2 = tBio + 0.02;             // padlocks land (shackle clamps 0.1 s later)
  const TAPE0 = tWork + 0.02;
  const GEM_UP = tGem + 0.06, FAB_UP = tBiz + 0.02;
  const TROPHY = tBeats + 0.02;
  const HOSE_IN = tEats + 0.12, HOSE_OFF = Math.min(tFaster + 0.2, S1 - 0.38);
  const DRAIN0 = tUsage - 0.04, DRAIN1 = Math.min(tFaster + 0.36, S1 - 0.2);
  const TANK_MOVE = Math.min(tMuch + 0.08, S1 - 0.8);
  const HITS = [tSec, tAuto + 0.12, tUsage + 0.06];           // terms rows get crossed

  // ── colours for the dark section ──
  const PAPER = '#F6F5F1', RIM = 'rgba(246,245,241,0.95)', STEEL = '#DAD7CF', STEEL2 = '#CFCBC2', GREY = '#8a8076';
  const ctDark = t => paletteOn(t, FLOOD_ON, FLOOD_OFF);

  // scene ↔ screen (camera at identity) for the flood centre
  const ctScr = (x, y) => [W / 2 + (x - W / 2) * SAFE_S, H - (H - y) * SAFE_S];

  // ── small drawing helpers ──
  function ctA(ctxs, a, fn) {
    if (a <= 0.003) return;
    for (const c of ctxs) { c.save(); c.globalAlpha *= clamp(a); }
    fn();
    for (const c of ctxs) c.restore();
  }
  // a paper-coloured rim under an ink edge: invisible on paper, keeps shapes readable on the dark flood
  function ctRim(K, t, x, y, w, h, r, lw = 12) {
    const d = ctDark(t); if (d <= 0.02) return;
    ctA([K], d, () => strokeRR(K, x, y, w, h, r, RIM, lw));
  }
  function ctBox(T, K, t, x, y, w, h, r, fill, o = {}) {
    if (o.shadow !== false) fillRR(T, x + 14, y + 16, w, h, r, o.sh || C.k30);
    ctRim(K, t, x, y, w, h, r);
    fillRR(K, x, y, w, h, r, fill); strokeRR(K, x, y, w, h, r, C.ink, o.lw || 4);
  }
  function ctUnderGlow(K, t, x, y, r, a) {      // an accent halo on K (T is hidden while flooded)
    const d = ctDark(t) * a; if (d <= 0.01) return;
    const g = K.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(242,84,45,${0.34 * d})`); g.addColorStop(1, 'rgba(242,84,45,0)');
    K.save(); K.fillStyle = g; K.fillRect(x - r, y - r, r * 2, r * 2); K.restore();
  }
  function ctBez(P, u) { const v = 1 - u; return [v * v * v * P[0][0] + 3 * v * v * u * P[1][0] + 3 * v * u * u * P[2][0] + u * u * u * P[3][0], v * v * v * P[0][1] + 3 * v * v * u * P[1][1] + 3 * v * u * u * P[2][1] + u * u * u * P[3][1]]; }


  // drawer icons: a shield for SECURITY, a DNA helix for BIOLOGY
  function ctShield(K, x, y, s, col) {
    K.save(); K.translate(x, y); K.scale(s, s);
    K.beginPath(); K.moveTo(0, -26); K.lineTo(22, -18); K.lineTo(20, 4); K.quadraticCurveTo(14, 20, 0, 28);
    K.quadraticCurveTo(-14, 20, -20, 4); K.lineTo(-22, -18); K.closePath();
    K.fillStyle = col; K.fill(); K.lineWidth = 3; K.strokeStyle = C.ink; K.stroke();
    K.beginPath(); K.moveTo(-8, 0); K.lineTo(-2, 8); K.lineTo(10, -8); K.lineWidth = 4; K.strokeStyle = '#FFFDF9'; K.stroke();
    K.restore();
  }
  function ctHelix(K, t, x, y, s, col) {
    K.save(); K.translate(x, y); K.scale(s, s);
    const ph = t * 4;
    for (let i = 0; i <= 8; i++) {
      const yy = -26 + i * 6.5, a = Math.sin(ph + i * 0.8) * 16, b = -a;
      line(K, a, yy, b, yy, '#8a8076', 2);
      circle(K, a, yy, 3.5, col); circle(K, b, yy, 3.5, C.ink);
    }
    K.restore();
  }
  // splash droplets thrown off the wet edge while the flood rolls out
  function ctSplash(K, t, cx, cy, R) {
    const age = t - FLOOD_ON; if (age < 0 || age > 0.5) return;
    const Rn = rng(77);
    for (let i = 0; i < 18; i++) {
      const a = Rn() * TAU, d = R + 20 + Rn() * 60 + age * 160, r = (6 + Rn() * 8) * (1 - age / 0.5);
      circle(K, cx + Math.cos(a) * d, cy + Math.sin(a) * d, r, FB_DARK);
    }
  }
  // drips falling off the hose's low point while the unit gulps
  function ctDrips(K, t, P) {
    if (t < DRAIN0 || t > HOSE_OFF) return;
    const low = ctBez(P, 0.5);
    for (let k = 0; k < 4; k++) {
      const ph = (t * 1.8 + k / 4) % 1, y = low[1] + 16 + ph * ph * 160;
      K.save(); K.globalAlpha *= 1 - ph;
      K.beginPath(); K.moveTo(low[0] + k * 6 - 9, y - 12); K.quadraticCurveTo(low[0] + k * 6 - 1, y + 6, low[0] + k * 6 - 9, y + 8);
      K.quadraticCurveTo(low[0] + k * 6 - 17, y + 6, low[0] + k * 6 - 9, y - 12); K.fillStyle = C.red; K.fill();
      K.restore();
    }
  }
  // a winner's rosette pinned on the top block
  function ctRosette(K, t, x, y, s) {
    K.save(); K.translate(x, y); K.scale(s, s); K.rotate(Math.sin(t * 2.6) * 0.08);
    for (const dx of [-12, 12]) { K.beginPath(); K.moveTo(dx - 9, 10); K.lineTo(dx + 9, 10); K.lineTo(dx + 6, 52); K.lineTo(dx, 44); K.lineTo(dx - 6, 52); K.closePath(); K.fillStyle = '#FFFDF9'; K.fill(); K.lineWidth = 2.5; K.strokeStyle = C.ink; K.stroke(); }
    for (let k = 0; k < 12; k++) { const a = k * TAU / 12; circle(K, Math.cos(a) * 22, Math.sin(a) * 22, 9, '#FFFDF9', C.ink, 2); }
    circle(K, 0, 0, 18, FB_DARK); text(K, '1', 0, 9, { font: F.anton, size: 26, color: '#FFFDF9' });
    K.restore();
  }


  // a warning beacon on the cabinet roof: its beam sweeps the dark room
  function ctBeacon(K, t, x, y) {
    const d = ctDark(t), a = t * 5.2;
    if (d > 0.02) {
      K.save(); K.globalAlpha *= 0.22 * d; K.translate(x, y - 24);
      for (const off of [0, Math.PI]) {
        K.beginPath(); K.moveTo(0, 0); K.arc(0, 0, 420, a + off - 0.22, a + off + 0.22); K.closePath();
        const g = K.createRadialGradient(0, 0, 0, 0, 0, 420); g.addColorStop(0, 'rgba(242,84,45,1)'); g.addColorStop(1, 'rgba(242,84,45,0)');
        K.fillStyle = g; K.fill();
      }
      K.restore();
    }
    fillRR(K, x - 36, y - 8, 72, 20, 6, FB_DARK); strokeRR(K, x - 36, y - 8, 72, 20, 6, C.ink, 3);
    K.beginPath(); K.moveTo(x - 26, y - 8); K.lineTo(x - 22, y - 46); K.quadraticCurveTo(x, y - 62, x + 22, y - 46); K.lineTo(x + 26, y - 8); K.closePath();
    K.fillStyle = C.red; K.fill(); K.lineWidth = 3; K.strokeStyle = C.ink; K.stroke();
    const gx = Math.cos(a) * 14;
    fillRR(K, x + gx - 5, y - 44, 10, 30, 4, 'rgba(255,253,249,0.75)');
  }
  // a spotlight cone over the winning block while it's dark
  function ctSpot(K, t, x, top) {
    const d = ctDark(t) * win(t, GEM_UP, tEats, 0.2, 0.3); if (d <= 0.01) return;
    const wob = Math.sin(t * 1.7) * 12;
    K.save(); K.globalAlpha *= 0.16 * d;
    K.beginPath(); K.moveTo(x - 30 + wob, top - 520); K.lineTo(x + 30 + wob, top - 520); K.lineTo(x + 170, top + 10); K.lineTo(x - 170, top + 10); K.closePath();
    K.fillStyle = '#FFFDF9'; K.fill();
    K.restore();
    ctA([K], 0.25 * d, () => { K.save(); K.beginPath(); K.ellipse(x, top + 6, 170, 22, 0, 0, TAU); K.fillStyle = '#FFFDF9'; K.fill(); K.restore(); });
  }

  // ── the flood: dark ink pours out of the machine on "catch", drains back into the tank before the cut ──
  function ctFlood(T, K, t) {
    const p = ctDark(t); if (p <= 0) return;
    const mid = (FLOOD_ON + FLOOD_OFF) / 2;
    const [cx, cy] = t < mid ? ctScr(540, 800) : ctScr(860, 700);
    const R = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) * p;
    K.save(); K.beginPath(); K.arc(cx, cy, R, 0, TAU); K.fillStyle = FB_DARK; K.fill(); K.clip();
    // blueprint hatch drifting slowly + a caution ring breathing out of the centre
    K.strokeStyle = 'rgba(246,245,241,0.045)'; K.lineWidth = 2;
    const off = (t * 22) % 46;
    for (let i = -50; i < 70; i++) { K.beginPath(); K.moveTo(i * 46 + off, 0); K.lineTo(i * 46 + off - 900, H); K.stroke(); }
    for (let k = 0; k < 3; k++) {
      const ph = ((t - FLOOD_ON) * 0.45 + k / 3) % 1;
      K.strokeStyle = `rgba(242,84,45,${0.16 * (1 - ph)})`; K.lineWidth = 6;
      K.beginPath(); K.arc(cx, cy, 120 + ph * 900, 0, TAU); K.stroke();
    }
    // the wet edge of the wave
    K.restore();
    if (p < 0.999) { K.save(); K.strokeStyle = C.red; K.lineWidth = 10; K.beginPath(); K.arc(cx, cy, R, 0, TAU); K.stroke(); K.restore(); }
    if (t < mid) ctSplash(K, t, cx, cy, R);
  }

  // ── RENTAL TERMS clipboard (the fine print the catch is written in) ──
  function ctTermRow(K, t, i, label, tHit) {
    const y = -20 + i * 72, show = E.outBack(clamp((t - ROWS_IN - i * 0.08) / 0.22));
    if (show <= 0) return;
    const hit = t >= tHit, hp = clamp((t - tHit) / 0.18), sh = hit ? ring(t - tHit, 6, 9) * 6 : 0;
    X([K], sh, 0, 1, 0, () => {
      K.save(); K.translate(-140, y); K.scale(show, show);
      fillRR(K, 0, -24, 46, 46, 10, hit ? C.red : '#F3F1EC'); strokeRR(K, 0, -24, 46, 46, 10, C.ink, 3);
      if (hit) cross(K, 23, -1, 15, hp, '#FFFDF9', 6);
      K.restore();
      if (hit) {
        letters(K, label, -76, y + 11, { font: F.voice, size: 32, color: C.ink, align: 'left' }, (j) => ({ a: clamp((t - tHit) * 30 - j) }));
        line(K, -76, y, -76 + 200 * E.outCubic(clamp((t - tHit - 0.2) / 0.25)), y, C.red, 4);
      } else skeleton(K, -76, y - 8, [150 + i * 22], { h: 16, col: '#E6E3DC' });
    });
  }
  function ctTerms(T, K, t, e) {
    const w = 340, h = 330, x = -w / 2, y = -h / 2;
    const sway = Math.sin(t * 1.9) * 1.6;
    X([T, K], 0, 0, 1, sway, () => {
      // string + nail
      line(K, -60, y + 8, 0, y - 56, C.ink, 3); line(K, 60, y + 8, 0, y - 56, C.ink, 3);
      ctA([K], ctDark(t), () => { line(K, -60, y + 8, 0, y - 56, PAPER, 3); line(K, 60, y + 8, 0, y - 56, PAPER, 3); });
      circle(K, 0, y - 58, 9, STEEL, C.ink, 3);
      ctBox(T, K, t, x, y, w, h, 20, STEEL2);
      fillRR(K, x + 16, y + 22, w - 32, h - 38, 10, '#FFFDF9');
      // clip
      fillRR(K, -62, y - 14, 124, 44, 10, FB_DARK); strokeRR(K, -62, y - 14, 124, 44, 10, C.ink, 3);
      circle(K, 0, y + 8, 7, STEEL);
      text(K, 'RENTAL TERMS', 0, y + 76, { font: F.voice, size: 36, color: C.ink, ls: 2 });
      text(K, '// fine print · FABLE 5.2', 0, y + 104, { font: F.mono, weight: 700, size: 17, color: GREY });
      line(K, x + 36, y + 118, x + w - 36, y + 118, HAIR, 3);
      ctTermRow(K, t, 0, 'SECURITY · BIO', HITS[0]);
      ctTermRow(K, t, 1, 'AUTOMATION', HITS[1]);
      ctTermRow(K, t, 2, 'USAGE', HITS[2]);
    });
  }

  // ── RESTRICTED filing cabinet: two drawers hang open, slam, padlocks clamp ──
  function ctLock(K, shut, hot, s = 1) {      // body 112×92 centred, shackle above; shut 0 = open, 1 = clamped
    K.save(); K.scale(s, s);
    const lift = (1 - shut) * 34;
    K.save(); K.translate(0, -lift);
    K.beginPath(); K.moveTo(-32, -30); K.lineTo(-32, -58); K.arc(0, -58, 32, Math.PI, 0); K.lineTo(32, -30 + lift * 0.4);
    K.lineCap = 'round'; K.lineWidth = 24; K.strokeStyle = RIM; K.stroke();
    K.lineWidth = 18; K.strokeStyle = C.ink; K.stroke();
    K.lineWidth = 10; K.strokeStyle = STEEL; K.stroke();
    K.restore();
    fillRR(K, -60, -42, 120, 96, 18, RIM);
    fillRR(K, -56, -38, 112, 88, 16, C.ink);
    fillRR(K, -51, -33, 102, 78, 13, hot ? C.red : STEEL);
    fillRR(K, -51, -33, 102, 12, 6, 'rgba(255,255,255,0.3)');
    circle(K, 0, 0, 11, FB_DARK); fillRR(K, -4, 2, 8, 24, 3, FB_DARK);
    K.restore();
  }
  function ctPadlock(T, K, t, x, y, tLand, hot) {
    if (t < tLand - 0.12) return;
    const fall = E.inQuart(clamp((t - tLand + 0.12) / 0.12));
    const shut = E.outBackX(clamp((t - tLand - 0.08) / 0.09));
    const sw = t > tLand ? pendulum(t - tLand, 16, 1.5, 2.2) + Math.sin(t * 2.3) * 2 : 0;
    const sq = t > tLand ? 1 - 0.16 * Math.max(0, ring(t - tLand, 4, 12)) : 1;
    // hasp the lock hangs from
    fillRR(K, x - 14, y - 96, 28, 40, 6, STEEL); strokeRR(K, x - 14, y - 96, 28, 40, 6, C.ink, 3);
    X([K], x, lerp(y - 240, y, fall), 1, sw, () => { K.scale(1 / sq * 0.4 + 0.6, sq); ctLock(K, shut, hot, 0.9); });
    shock(K, x, y - 20, t - tLand - 0.08, { r: 190, color: C.red, lw: 7, dur: 0.36 });
    burst(K, x, y - 20, t - tLand - 0.08, { n: 12, r0: 80, r1: 170, color: PAPER, lw: 5, dur: 0.28 });
  }
  function ctFiles(K, t, x0, y0, seed, open) {   // folders sticking out of an open drawer
    const R = rng(seed);
    for (let i = 0; i < 5; i++) {
      const fx = x0 + 22 + i * 58, rise = (22 + R() * 30) * open, wob = Math.sin(t * 3 + i + seed) * 2 * open;
      fillRR(K, fx, y0 - rise + wob, 52, 60, 6, i % 2 ? '#FFFDF9' : '#F3F1EC'); strokeRR(K, fx, y0 - rise + wob, 52, 60, 6, C.ink, 2.5);
      fillRR(K, fx + 8 + (i % 3) * 8, y0 - rise + wob - 12, 22, 14, 4, i === 2 ? C.red : STEEL);
    }
  }
  function ctDrawer(T, K, t, y0, label, tLock, seed) {
    const open = clamp(springTo(t, [[-1e9, 1], [tLock - 0.07, 0]], 3.4, 0.32), -0.15, 1.2);
    const jig = Math.sin(t * 5 + seed) * 2 * clamp(open);
    const dx = open * 18, dy = open * 34 + jig;
    // dark slot behind the drawer
    fillRR(K, -176, y0 - 6, 352, 182, 10, FB_DARK);
    if (open > 0.02) ctFiles(K, t, -150 + dx, y0 + dy + 10, seed, clamp(open));
    // drawer side (3/4 view: shows how far it hangs out)
    if (open > 0.02) {
      K.beginPath(); K.moveTo(170, y0); K.lineTo(170 + dx, y0 + dy); K.lineTo(170 + dx, y0 + 170 + dy); K.lineTo(170, y0 + 170); K.closePath();
      K.fillStyle = STEEL2; K.fill(); K.lineWidth = 3; K.strokeStyle = C.ink; K.stroke();
    }
    const hot = t >= tLock - 0.07 && t < tLock + 1.1;
    ctRim(K, t, -170 + dx, y0 + dy, 340, 170, 14, 10);
    fillRR(K, -170 + dx, y0 + dy, 340, 170, 14, '#FFFDF9'); strokeRR(K, -170 + dx, y0 + dy, 340, 170, 14, C.ink, 4);
    // label holder + label
    strokeRR(K, -150 + dx, y0 + dy + 22, 214, 64, 8, C.ink, 3);
    text(K, label, -43 + dx, y0 + dy + 70, { font: F.voice, size: 42, color: hot ? C.red : C.ink, ls: 2 });
    // pull handle
    fillRR(K, -110 + dx, y0 + dy + 112, 150, 22, 11, STEEL); strokeRR(K, -110 + dx, y0 + dy + 112, 150, 22, 11, C.ink, 3);
    if (label === 'SECURITY') ctShield(K, 92 + dx, y0 + dy + 52, 1, hot ? C.red : STEEL);
    else ctHelix(K, t, 92 + dx, y0 + dy + 54, 1, hot ? C.red : '#5A5C63');
    ctPadlock(T, K, t, 112 + dx, y0 + dy + 108, tLock, hot);
  }
  function ctTape(K, t) {                         // red BLOCKED hazard tape whips across both drawers
    const p = E.outCubic(clamp((t - TAPE0) / 0.26)); if (p <= 0) return;
    const L = 560 * p, flap = Math.sin(t * 7) * 3;
    X([K], -230, -120, 1, 24 + flap * 0.2, () => {
      fillRR(K, -4, -34, L + 8, 68, 4, RIM);
      fillRR(K, 0, -30, L, 60, 2, C.red);
      K.save(); K.beginPath(); K.rect(0, -30, L, 60); K.clip();
      for (let i = 0; i < 6; i++) text(K, 'BLOCKED', 70 + i * 170, 14, { font: F.anton, size: 40, color: '#FFFDF9', ls: 3 });
      K.restore();
      line(K, 0, -30, L, -30, C.ink, 3); line(K, 0, 30, L, 30, C.ink, 3);
    });
  }
  function ctCabinet(T, K, t, e) {
    const w = 400, h = 520, x = -w / 2, y = -h / 2;
    ctBox(T, K, t, x, y, w, h, 22, '#E6E3DC', { sh: C.k40 });
    // top plate
    fillRR(K, -130, y + 16, 260, 46, 10, FB_DARK);
    text(K, 'RESTRICTED', 0, y + 49, { font: F.voice, size: 28, color: PAPER, ls: 4 });
    circle(K, -112, y + 39, 6, C.red); circle(K, 112, y + 39, 6, t % 0.8 < 0.4 ? C.red : '#5A5C63');
    ctDrawer(T, K, t, y + 84, 'SECURITY', LOCK1, 3);
    ctDrawer(T, K, t, y + 290, 'BIOLOGY', LOCK2, 7);
    // feet
    fillRR(K, x + 30, y + h - 4, 60, 18, 6, FB_DARK); fillRR(K, x + w - 90, y + h - 4, 60, 18, 6, FB_DARK);
    ctTape(K, t);
    ctBeacon(K, t, 0, y);
  }

  // ── AUTOMATIONBENCH podium: GEMINI 4 CARBON 53.9% on the top block, FABLE 5.2 51.4% one step down ──
  function ctTrophy(K, t, s) {
    K.save(); K.scale(s, s);
    // handles
    K.lineWidth = 12; K.strokeStyle = C.ink;
    K.beginPath(); K.arc(-58, -70, 26, Math.PI * 0.5, Math.PI * 1.5); K.stroke();
    K.beginPath(); K.arc(58, -70, 26, -Math.PI * 0.5, Math.PI * 0.5); K.stroke();
    K.lineWidth = 6; K.strokeStyle = '#FFFDF9';
    K.beginPath(); K.arc(-58, -70, 26, Math.PI * 0.5, Math.PI * 1.5); K.stroke();
    K.beginPath(); K.arc(58, -70, 26, -Math.PI * 0.5, Math.PI * 0.5); K.stroke();
    // cup
    K.beginPath(); K.moveTo(-64, -112); K.lineTo(64, -112); K.quadraticCurveTo(62, -20, 0, -14); K.quadraticCurveTo(-62, -20, -64, -112); K.closePath();
    K.fillStyle = '#FFFDF9'; K.fill(); K.lineWidth = 5; K.strokeStyle = C.ink; K.stroke();
    sparkle4(K, 0, -70, 20 + Math.sin(t * 6) * 4, C.red);
    fillRR(K, -12, -16, 24, 34, 4, '#FFFDF9'); strokeRR(K, -12, -16, 24, 34, 4, C.ink, 4);
    fillRR(K, -46, 16, 92, 26, 6, FB_DARK); strokeRR(K, -46, 16, 92, 26, 6, C.ink, 3);
    // glints that orbit
    for (let k = 0; k < 3; k++) { const a = t * 2.2 + k * TAU / 3; sparkle4(K, Math.cos(a) * 96, -70 + Math.sin(a) * 40, 9, '#FFFDF9'); }
    K.restore();
  }
  function ctBlock(T, K, t, cx, h, name, pct, tUp, tRoll, hot, rank) {
    const grow = E.outBack(clamp((t - tUp) / 0.42)), hh = Math.max(0, h * grow), bw = 250, top = 150 - hh;
    if (hh < 2) return top;
    const fill = hot ? C.red : '#FFFDF9', ink = hot ? '#FFFDF9' : C.ink;
    ctBox(T, K, t, cx - bw / 2, top, bw, hh, 12, fill, { sh: C.k40 });
    K.save(); K.beginPath(); K.rect(cx - bw / 2, top, bw, hh); K.clip();
    text(K, rank, cx + bw / 2 - 30, top + 44, { font: F.anton, size: 40, color: hot ? 'rgba(255,253,249,0.55)' : '#CFCBC2' });
    slot(K, pct, cx, top + 96, { font: F.anton, size: 74, color: ink }, clamp((t - tRoll) / 0.55));
    fillRR(K, cx - bw / 2 + 16, top + 120, bw - 32, 44, 8, hot ? 'rgba(25,22,20,0.25)' : '#F3F1EC');
    text(K, name, cx, top + 152, { font: F.voice, size: 28, color: ink, ls: 1 });
    K.restore();
    return top;
  }
  function ctPodium(T, K, t, e) {
    const focusGem = t < tBiz, focusFab = t >= tBiz && t < tEats;
    // plinth with the benchmark name
    ctBox(T, K, t, -300, 150, 600, 84, 12, FB_DARK, { sh: C.k40 });
    text(K, 'AUTOMATIONBENCH', 0, 206, { font: F.voice, size: 38, color: PAPER, ls: 4 });
    ctSpot(K, t, 135, 150 - 300 * E.outBack(clamp((t - GEM_UP) / 0.42)));
    const gTop = ctBlock(T, K, t, 135, 300, 'GEMINI 4 CARBON', '53.9%', GEM_UP, tCarbon, focusGem, '1');
    const fTop = ctBlock(T, K, t, -135, 200, 'FABLE 5.2', '51.4%', FAB_UP, tAuto, focusFab, '2');
    if (t > tCarbon + 0.4) { const rp = pop(t - tCarbon - 0.4, 2.6, 0.45); if (rp > 0) ctRosette(K, t, 250, gTop + 30, 0.9 * rp); }
    // mini FABLE machine standing on its block
    if (t >= FAB_UP) {
      const p = pop(t - FAB_UP - 0.12, 2.6, 0.45);
      if (p > 0) X([T, K], -135, fTop - 46, 0.2 * p, Math.sin(t * 3) * 2, () => fbUnit(T, K, t, { fan: 0.6, lamp: 0 }));
    }
    // the trophy drops on the winner
    if (t >= TROPHY - 0.16 && t >= GEM_UP) {
      const fall = E.inQuad(clamp((t - TROPHY + 0.16) / 0.16)), sq = t > TROPHY ? Math.max(0, ring(t - TROPHY, 4, 10)) * 0.14 : 0;
      const ty = lerp(gTop - 520, gTop - 44, fall);
      X([K], 135, ty, 1, t > TROPHY ? pendulum(t - TROPHY, 6, 1.8, 3) : -8, () => { K.scale(1 + sq, 1 - sq); ctTrophy(K, t, 0.92); });
      shock(K, 135, gTop, t - TROPHY, { r: 220, color: PAPER, lw: 6, dur: 0.4 });
      confetti(K, 135, gTop - 120, t - TROPHY, { n: 28, spread: 520, seed: 21, dur: 1.3 });
    }
  }

  // ── the hose: the unit drinks the WEEKLY LIMIT tank; gulps bulge up the hose ──
  function ctHosePath(t) {
    const u = ST.at('unit', t), k = ST.at('tank', t);
    if (!u || !k) return null;
    const a = [u.x + 280 * u.s, u.y + 120 * u.s];               // unit inlet (right-hand side, low)
    const b = [k.x - 100 * k.s, k.y + 130 * k.s];                     // tank outlet (left wall, low)
    const sag = 120 + Math.sin(t * 2.4) * 10;
    return [a, [a[0] + 120, a[1] + sag], [b[0] - 160, b[1] + sag], b];
  }
  function ctHose(T, K, t) {
    if (t < HOSE_IN) return;
    const P = ctHosePath(t); if (!P) return;
    const plug = E.outCubic(clamp((t - HOSE_IN) / 0.2));
    const off = E.inOutCubic(clamp((t - HOSE_OFF) / 0.22));              // pops off the tank and whips back to the unit
    const len = plug * (1 - off); if (len <= 0.01) return;
    const N = 48, n = Math.max(2, Math.round(N * len));
    const gulp = u => {                                                 // bulges travelling from the tank (u = 1) to the unit (u = 0)
      if (t > HOSE_OFF || t < HOSE_IN) return 0;
      const ph = (t - HOSE_IN) * (t > tUsage ? 2.6 : 1.4);
      let b = 0; for (let k = 0; k < 3; k++) { const c = 1 - ((ph + k / 3) % 1); b += Math.exp(-Math.pow((u - c) * 9, 2)); }
      return b;
    };
    const whip = off > 0 ? Math.sin(off * 14) * 40 * (1 - off) : 0;
    const pts = [];
    for (let i = 0; i <= n; i++) { const u = i / N, q = ctBez(P, u); pts.push([q[0], q[1] + whip * u, u]); }
    const strokeAll = (col, lw, bul) => {
      for (let i = 1; i < pts.length; i++) {
        const [x0, y0, u0] = pts[i - 1], [x1, y1] = pts[i];
        line(K, x0, y0, x1, y1, col, lw + gulp(u0) * bul, 'round');
      }
    };
    if (ctDark(t) > 0.02) ctA([K], ctDark(t), () => strokeAll(RIM, 30, 18));
    ctDrips(K, t, P);
    strokeAll(C.ink, 24, 18);
    strokeAll(t < HOSE_OFF ? C.red : '#5A5C63', 14, 14);
    // nozzle at the unit + coupler at the tank end
    fillRR(K, P[0][0] - 20, P[0][1] - 18, 40, 36, 8, FB_DARK); strokeRR(K, P[0][0] - 20, P[0][1] - 18, 40, 36, 8, C.ink, 3);
    const end = pts[pts.length - 1];
    circle(K, end[0], end[1], 17, STEEL, C.ink, 3);
    if (off > 0 && off < 1) burst(K, P[3][0], P[3][1], t - HOSE_OFF, { n: 8, r0: 24, r1: 70, color: C.red, lw: 5, dur: 0.25 });
  }
  function ctChevrons(K, t, a) {                 // "much faster": down-chevrons stream past the tank
    if (a <= 0.01) return;
    K.save(); K.globalAlpha *= a; K.lineCap = 'round'; K.lineJoin = 'round';
    for (let k = 0; k < 4; k++) {
      const ph = ((t * (t > tMuch ? 2.6 : 1.5)) + k / 4) % 1, y = -150 + ph * 300, al = Math.sin(ph * Math.PI);
      K.globalAlpha = a * al;
      K.beginPath(); K.moveTo(-34, y - 22); K.lineTo(0, y + 12); K.lineTo(34, y - 22);
      K.lineWidth = 18; K.strokeStyle = RIM; K.stroke(); K.lineWidth = 11; K.strokeStyle = C.red; K.stroke();
    }
    K.restore();
  }
  function ctTankLevel(t) {
    if (t < DRAIN0) return 0.92;
    const p = clamp((t - DRAIN0) / (DRAIN1 - DRAIN0));
    const fast = E.inOutCubic(p);
    return lerp(0.92, 0.35, fast) + Math.sin(p * Math.PI * 3) * 0.015 * (1 - p);
  }
  function ctTank(T, K, t, e) {
    const drainOn = t >= DRAIN0 && t < DRAIN1;
    const lvl = ctTankLevel(t);
    const shake = drainOn ? Math.sin(t * 50) * 2 : 0;
    ctRim(K, t, -100 + shake, -200, 200, 400, 30, 14);
    X([T, K], shake, 0, 1, 0, () => fbTank(T, K, t, { level: lvl, drain: drainOn ? 1 : 0.2, hot: drainOn && t < DRAIN1 - 0.12 }));
    ctChevrons(K, t, win(t, DRAIN0, DRAIN1 - 0.05, 0.12, 0.2) * 1);
    // gurgle bubbles boiling off the surface while it drains
    if (drainOn) {
      const top = -190 + 380 * (1 - lvl);
      for (let k = 0; k < 5; k++) { const ph = (t * 3.2 + k * 0.21) % 1; circle(K, -60 + k * 30, top - ph * 50, 4 + 4 * (1 - ph), null, PAPER, 2.5); }
    }
  }

  // ── the carried machine ──
  function ctUnit(T, K, t, e) {
    const eating = t >= HOSE_IN && t < HOSE_OFF + 0.1;
    const flinch = ring(t - tCatch, 5, 9) * 8;
    const lamp = t < tCatch ? undefined : (Math.floor(t * 4) % 2 ? 1 : 0);
    ctRim(K, t, -280, -215, 560, 430, 34, 22);
    X([T, K], flinch, 0, 1, 0, () => fbUnit(T, K, t, { lamp, fan: eating ? 3.2 : 1, hot: eating, shake: eating ? Math.sin(t * 44) * 4 : 0 }));
    if (eating) speedLines(K, -320, 0, Math.PI, 0.9, { n: 5, len: 120, gap: 40, col: C.red, lw: 7 });
  }

  // ── the stage ──
  const ST = buildStage([
    { id: 'unit', carry: true, x: 540, y: 800, s: 0.8, nudge: 0.4, z: 2, focus: [0, -60],
      moves: [[tCatch + 0.04, { x: 228, y: 610, s: 0.42 }]], draw: ctUnit },
    { id: 'terms', t: tNow + 0.02, x: 840, y: 570, s: 0.8, enter: 'swing', z: 6, gain: -6, exit: tMuch, exitMode: 'up', draw: ctTerms },
    { id: 'cab', t: tBlocks, x: 420, y: 1000, s: 1.1, enter: 'drop', z: 3, nudge: 0.5, focus: [0, -40],
      moves: [[tGem, { x: 160, y: 900, s: 0.45 }]], exit: tEats + 0.02, exitMode: 'fall', draw: ctCabinet },
    { id: 'pod', t: tGem, x: 520, y: 1010, s: 1.05, enter: 'drop', z: 4, nudge: 0.5, focus: [130, -170],
      moves: [[tEats, { x: 300, y: 1120, s: 0.5 }]], draw: ctPodium },
    { id: 'tank', t: tEats, x: 650, y: 860, s: 1, enter: 'rise', idle: 0, nudge: 0, z: 7, gain: -5,
      moves: [[TANK_MOVE, { x: 860, y: 660, s: 0.7 }]], draw: ctTank },
  ], {
    focus: [
      [LOCK1 - 0.05, LOCK2 - 0.08, t => { const g = ST.at('cab', t); return g ? [g.x + 112 * g.s, g.y - 52 * g.s] : null; }],
      [LOCK2 - 0.08, tGem - 0.05, t => { const g = ST.at('cab', t); return g ? [g.x + 112 * g.s, g.y + 154 * g.s] : null; }],
      [FAB_UP, tEats - 0.05, t => { const g = ST.at('pod', t); return g ? [g.x - 135 * g.s, g.y - 60 * g.s] : null; }],
    ],
  });

  // ── sound + camera punches ──
  kick(tCatch + 0.03, 0.9, 0.7);
  kick(LOCK1 + 0.1, 1, 1);
  cue(tCatch + 0.02, 'boom', -4);
  cue(LOCK1 + 0.09, 'stamp', -2);
  cue(LOCK2 + 0.09, 'impact', -5);
  cue(TROPHY, 'pop', -3);
  cue(tAuto + 0.05, 'tick', -6);
  cue(tUsage + 0.02, 'riser', -8);

  // ── presenter ──
  const MOODS = [['no', tBlocks, tWork + 0.35], ['shrug', tBeats, tAuto + 0.45], ['shock', tEats - 0.02, tUsage + 0.35]];
  const ctGuy = t => act(t, mood(t, MOODS, { focus: t => ST.focus(t) }));

  // ── chrome redrawn in paper colour while the room is dark ──
  const LABEL = '// 05 — the catch';
  const ctCount = t => HITS.filter(h => t >= h).length;
  function ctChromeDark(K, t) {
    const d = ctDark(t); if (d <= 0.02) return;
    ctA([K], d, () => {
      const y = 132, h = 46, r0 = h / 2, tf = { font: F.voice, weight: 400, size: 25, ls: 1.5 };
      const txt = 'THE CATCH', nx = SAFE_X + r0 * 2 + 14, tw = measure(K, txt, tf);
      text(K, txt, nx, y + 31, Object.assign({ color: PAPER, align: 'left' }, tf)); fillRR(K, nx, y + 40, Math.min(tw, 120), 4, 2, PAPER);
      const kf = { font: F.voice, weight: 400, size: 23, ls: 1.5 }, vf = { font: F.anton, weight: 400, size: 27 };
      const k = 'THE CATCH', v = ctCount(t) + '/3', kw = measure(K, k, kf), vw = measure(K, v, vf), w = kw + vw + 46, x = W - SAFE_X - w;
      strokeRR(K, x, y + 1, w, h - 2, 6, PAPER, 3); fillRR(K, x, y + 1, 9, h - 2, 3, C.red);
      text(K, k, x + 18, y + 31, Object.assign({ color: PAPER, align: 'left' }, kf));
      text(K, v, x + w - 18, y + 33, Object.assign({ color: ctCount(t) ? C.red : PAPER, align: 'right' }, vf));
    });
  }

  SC.catch = {
    label: LABEL,
    readout: t => ({ k: 'THE CATCH', v: ctCount(t) + '/3', hot: ctCount(t) > 0 }),
    back: (T, K, t) => ctFlood(T, K, t),
    cam: t => stageCam(t, ST, { release: S1 - 0.3 }),
    draw: (T, K, t) => {
      moodFx(T, K, t, MOODS);
      // accent halo under the newest thing while it's dark
      const f = ST.focus(t); if (f) ctUnderGlow(K, t, f[0], f[1], 360, 1);
      ctHose(T, K, t);
      ST.draw(T, K, t);
    },
    guy: ctGuy,
    hl: t => ctDark(t) > 0.5 ? { color: PAPER } : {},
    top: (T, K, t) => ctChromeDark(K, t),
  };
})();
