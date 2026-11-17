// ═════════════ 06 · THE RULE  [FB_CUT.rule → FB_CUT.advisor] ═════════════
// "So here's the rule. Give Fable the one hard problem you've been putting off. For quick questions and everyday coding,
//  Anthropic itself says start with Opus."
// Beats: carried WEEKLY LIMIT tank (860, 660, s 0.7, level 0.35) → "rule" a sorting chute drops (hopper, flipper gate, FABLE lane
// left, OPUS lane right, a big FABLE bin and a small OPUS bin) and RULE stamps onto its WHICH MODEL? plate (kick) → "Fable" the
// flipper swings to the FABLE lane, the tank shows its FABLE CAP 50% line → "one hard problem" a HARD PROBLEM boulder drops into
// the hopper (the walls strain and crack on "hard"), on "problem" it rolls down the FABLE lane and lands in the FABLE bin (kick,
// dust) → "putting off" a dusty sticky note slaps on with its dates crossed out one by one, a cobweb draws → "For" the OPUS 5.5
// driver rises beside its bin, the flipper swings right → "quick questions" pebbles and a QUICK QUESTIONS chip slide down the OPUS
// lane → "everyday coding" code pebbles + EVERYDAY CODING → "Anthropic" a quote card slams: START WITH OPUS — Anthropic →
// "start" marker under START WITH → "Opus" OPUS turns accent, an arrow lands on the driver, its chuck whirs.
// End: fbOpus at (760, 1060) s 0.85, presenter docked. Helpers prefixed ru.
(() => {
  const S0 = FB_CUT.rule, S1 = FB_CUT.advisor;
  const tRule = wi(138), tGive = wi(139), tFable = wi(140), tOne = wi(142), tHard = wi(143), tProb = wi(144);
  const tPut = wi(147), tOff = wi(148), tFor = wi(149), tQuick = wi(150), tQuest = wi(151), tEvery = wi(153), tCode = wi(154);
  const tAnth = wi(155), tItself = wi(156), tSays = wi(157), tStart = wi(158), tOpus = wi(160);

  // ── timing ──
  const CHUTE = tRule - 0.02, STAMP = tRule + 0.04;
  const B_DROP = tOne - 0.2, B_SEAT = tOne + 0.02, B_ROLL = tProb + 0.02;
  const B_LAND = B_ROLL + 0.62;
  const NOTE = tPut - 0.02;
  const XS = [tPut + 0.16, tOff + 0.06, tOff + 0.26];        // the sticky note's dates get crossed
  const QUOTE = tAnth;
  const DONE = S1 - 0.3;

  // ── layout (scene coords) ──
  const HOP = { x: 470, top: 560, bot: 660, wt: 300, wb: 120 };
  const PIV = [470, 672];
  const LANE_L = [[440, 700], [250, 925]], LANE_R = [[500, 700], [560, 905]];
  const BIN_F = { x: 90, y: 960, w: 320, h: 180 }, BIN_O = { x: 445, y: 975, w: 200, h: 150 };
  const GREY = '#8a8076', STEEL = '#DAD7CF', STEEL2 = '#CFCBC2';

  // ── small helpers ──
  function ruA(ctxs, a, fn) {
    if (a <= 0.003) return;
    for (const c of ctxs) { c.save(); c.globalAlpha *= clamp(a); }
    fn();
    for (const c of ctxs) c.restore();
  }
  const ruLerp2 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
  const ruAng = L => Math.atan2(L[1][1] - L[0][1], L[1][0] - L[0][0]);
  // piecewise path through [t, x, y, ease] keys
  function ruPath(t, keys) {
    if (t <= keys[0][0]) return [keys[0][1], keys[0][2], 0];
    for (let i = 1; i < keys.length; i++) {
      const [t0, x0, y0] = keys[i - 1], [t1, x1, y1, ez] = keys[i];
      if (t < t1) { const u = (ez || E.lin)(clamp((t - t0) / (t1 - t0))); return [lerp(x0, x1, u), lerp(y0, y1, u), i - 1 + u]; }
    }
    const k = keys[keys.length - 1]; return [k[1], k[2], keys.length - 1];
  }
  const ruLaneHot = (t, which) => which === 'L' ? win(t, tGive, B_LAND + 0.5, 0.15, 0.4) : win(t, tQuick - 0.1, tCode + 0.75, 0.15, 0.4);


  // a cog on the chute frame that turns faster whenever something rides a lane
  function ruCog(K, t, x, y, r) {
    const ang = phaseAt(t, [[0, 0.5], [B_ROLL, 5], [B_LAND, 0.5], [tQuick, 4], [tCode + 0.6, 0.5]]);
    K.save(); K.translate(x, y); K.rotate(ang);
    K.beginPath();
    for (let k = 0; k < 20; k++) { const a = k * TAU / 20, rr2 = k % 2 ? r : r * 0.78; K.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); }
    K.closePath(); K.fillStyle = STEEL; K.fill(); K.lineWidth = 3; K.strokeStyle = C.ink; K.stroke();
    circle(K, 0, 0, r * 0.32, FB_DARK); line(K, 0, 0, r * 0.6, 0, C.red, 4);
    K.restore();
  }
  // the FABLE bin's load meter: the needle slams over when the boulder lands
  function ruLoadMeter(T, K, t, x, y) {
    const v = springTo(t, [[-1e9, 0.08], [B_LAND, 0.92]], 2.4, 0.28) + (t > B_LAND ? Math.sin(t * 7) * 0.02 : 0);
    fillRR(T, x - 54, y - 36, 120, 76, 10, C.k30);
    fillRR(K, x - 60, y - 42, 120, 72, 10, '#FFFDF9'); strokeRR(K, x - 60, y - 42, 120, 72, 10, C.ink, 3);
    K.save(); K.beginPath(); K.arc(x, y + 18, 44, Math.PI * 1.1, Math.PI * 1.9); K.lineWidth = 6; K.strokeStyle = STEEL2; K.stroke();
    K.beginPath(); K.arc(x, y + 18, 44, Math.PI * 1.6, Math.PI * 1.9); K.strokeStyle = C.red; K.stroke(); K.restore();
    const a = Math.PI * (1.1 + 0.8 * clamp(v, 0, 1.05));
    line(K, x, y + 18, x + Math.cos(a) * 38, y + 18 + Math.sin(a) * 38, C.ink, 4);
    circle(K, x, y + 18, 6, C.ink);
    text(K, 'LOAD', x, y + 24, { font: F.mono, weight: 700, size: 14, color: '#8a8076' });
  }
  // sparks kicked off the rails while the boulder rolls
  function ruSparks(K, t, x, y) {
    if (t < B_ROLL + 0.1 || t > B_LAND) return;
    const R = rng(Math.floor(t * 30));
    for (let i = 0; i < 6; i++) {
      const a = -Math.PI / 2 + (R() - 0.5) * 1.8, l = 14 + R() * 26, d = 20 + R() * 30;
      line(K, x + Math.cos(a) * d, y + Math.sin(a) * d, x + Math.cos(a) * (d + l), y + Math.sin(a) * (d + l), i % 2 ? C.red : C.ink, 3);
    }
  }
  // the OPUS bin's ticket counter: one tick per small job that lands (counts drops, not a stat)
  function ruTicks(K, t, x, y) {
    const n = ITEMS.filter(it => t >= it.t0 + 0.48).length;
    for (let k = 0; k < ITEMS.length; k++) {
      const on = k < n, p = on ? 1 + ring(t - ITEMS[k].t0 - 0.48, 5, 9) * 0.3 : 1;
      X([K], x + k * 22, y, p, 0, () => { fillRR(K, -8, -8, 16, 16, 4, on ? C.red : '#F3F1EC'); strokeRR(K, -8, -8, 16, 16, 4, C.ink, 2); });
    }
  }


  // direction chevrons that run down a lit lane
  function ruLaneArrows(K, t, L, hot) {
    if (hot <= 0.05) return;
    const a = ruAng(L);
    for (let k = 0; k < 3; k++) {
      const u = ((t * 1.6) + k / 3) % 1, [x, y] = ruLerp2(L[0], L[1], 0.1 + u * 0.8);
      K.save(); K.translate(x, y); K.rotate(a); K.globalAlpha *= hot * Math.sin(u * Math.PI);
      K.beginPath(); K.moveTo(-10, -16); K.lineTo(8, 0); K.lineTo(-10, 16);
      K.lineWidth = 7; K.lineCap = 'round'; K.lineJoin = 'round'; K.strokeStyle = C.red; K.stroke();
      K.restore();
    }
  }
  // little stars that orbit the quote once OPUS lands
  function ruQuoteStars(K, t, w, h) {
    if (t < tOpus) return;
    const age = t - tOpus;
    for (let k = 0; k < 5; k++) {
      const a = age * 2 + k * TAU / 5, r = 1 + 0.2 * Math.sin(age * 6 + k);
      sparkle4(K, Math.cos(a) * w * 0.56, Math.sin(a) * h * 0.62, 10 * r * clamp(age * 6), k % 2 ? C.red : C.ink);
    }
  }
  // dust motes hanging over the settled boulder (it sat there a long time)
  function ruMotes(K, t, x, y) {
    if (t < B_LAND + 0.3) return;
    const R = rng(51);
    for (let i = 0; i < 9; i++) {
      const px = x + (R() - 0.5) * 200, py = y - 110 - R() * 90 + Math.sin(t * 1.3 + i) * 10;
      circle(K, px + Math.sin(t * 0.9 + i * 2) * 8, py, 2 + R() * 2.5, 'rgba(138,128,118,0.6)');
    }
  }

  // ── the sorting chute ──
  function ruLane(T, K, t, L, which, label) {
    const hot = ruLaneHot(t, which), a = ruAng(L);
    // shadow, channel walls, bed
    line(T, L[0][0] + 12, L[0][1] + 16, L[1][0] + 12, L[1][1] + 16, C.k30, 86);
    line(K, L[0][0], L[0][1], L[1][0], L[1][1], C.ink, 86);
    line(K, L[0][0], L[0][1], L[1][0], L[1][1], hot > 0.5 ? '#FBE3DA' : '#F3F1EC', 72);
    // rollers that spin while something rides the lane
    const spin = (which === 'L' ? phaseAt(t, [[0, 0.4], [B_ROLL, 6], [B_LAND, 0.4]]) : phaseAt(t, [[0, 0.4], [tQuick, 5], [tCode + 0.6, 0.4]]));
    for (let k = 1; k < 6; k++) {
      const [x, y] = ruLerp2(L[0], L[1], k / 6);
      K.save(); K.translate(x, y); K.rotate(a);
      line(K, 0, -30, 0, 30, hot > 0.5 ? C.red : STEEL2, 6);
      const o = ((spin * 18) % 24) - 12; line(K, o, -26, o, 26, 'rgba(25,22,20,0.18)', 3);
      K.restore();
    }
    ruLaneArrows(K, t, L, hot);
    // lane sign hanging off the outer rail
    const [sx, sy] = ruLerp2(L[0], L[1], 0.52), side = which === 'L' ? -1 : 1;
    const sw = pendulum(t - CHUTE - 0.25 - (which === 'L' ? 0 : 0.12), 18, 1.4, 2) + Math.sin(t * 2 + side) * 2;
    X([T, K], sx + side * 92, sy - 30, 1, sw, () => {
      fillRR(T, -60, -14, 132, 52, 8, C.k30);
      fillRR(K, -66, -26, 132, 52, 8, hot > 0.5 ? C.red : '#FFFDF9'); strokeRR(K, -66, -26, 132, 52, 8, C.ink, 3);
      text(K, label, 0, 12, { font: F.voice, size: 32, color: hot > 0.5 ? '#FFFDF9' : C.ink, ls: 2 });
    });
  }
  function ruHopper(T, K, t) {
    const strain = win(t, tHard - 0.04, B_ROLL, 0.06, 0.12), wob = strain * Math.sin(t * 46) * 4;
    const { x, top, bot, wt, wb } = HOP;
    const pts = [[x - wt / 2 - wob, top], [x + wt / 2 + wob, top], [x + wb / 2, bot], [x - wb / 2, bot]];
    K.beginPath(); pts.forEach((p, i) => i ? K.lineTo(p[0], p[1]) : K.moveTo(p[0], p[1])); K.closePath();
    T.save(); T.translate(14, 16); T.beginPath(); pts.forEach((p, i) => i ? T.lineTo(p[0], p[1]) : T.moveTo(p[0], p[1])); T.closePath(); T.fillStyle = C.k30; T.fill(); T.restore();
    K.fillStyle = '#E6E3DC'; K.fill(); K.lineWidth = 5; K.strokeStyle = C.ink; K.stroke();
    // bolts along the rim
    for (let k = 0; k < 5; k++) circle(K, x - wt / 2 + 30 + k * 60, top + 14, 6, STEEL, C.ink, 2);
    // cracks appear on "hard"
    const cp = E.outCubic(clamp((t - tHard) / 0.2));
    if (cp > 0) {
      strokeP(K, c => { c.beginPath(); c.moveTo(x - 112, top + 20); c.lineTo(x - 96, top + 44); c.lineTo(x - 104, top + 62); c.lineTo(x - 86, top + 84); }, 80, cp, C.ink, 3);
      strokeP(K, c => { c.beginPath(); c.moveTo(x + 118, top + 18); c.lineTo(x + 100, top + 40); c.lineTo(x + 108, top + 58); }, 60, cp, C.ink, 3);
    }
    text(K, 'IN', x, top + 72, { font: F.mono, weight: 700, size: 22, color: GREY });
  }
  function ruFlipper(K, t) {
    const ang = springTo(t, [[-1e9, 0], [tFable, -34], [tFor, 34]], 2.6, 0.32);
    X([K], PIV[0], PIV[1], 1, ang, () => {
      fillRR(K, -9, 0, 18, 64, 8, C.red); strokeRR(K, -9, 0, 18, 64, 8, C.ink, 3);
    });
    circle(K, PIV[0], PIV[1], 13, FB_DARK, C.ink, 3);
    circle(K, PIV[0], PIV[1], 4, '#FFFDF9');
  }
  function ruPlate(T, K, t) {
    const sw = Math.sin(t * 1.6) * 1.2;
    X([T, K], 420, 500, 1, sw, () => {
      line(K, -120, -70, -120, -34, C.ink, 3); line(K, 120, -70, 120, -34, C.ink, 3);
      fillRR(T, -148, -24, 310, 70, 12, C.k30);
      fillRR(K, -160, -36, 320, 70, 12, FB_DARK); strokeRR(K, -160, -36, 320, 70, 12, C.ink, 3);
      text(K, 'WHICH MODEL?', 0, 12, { font: F.voice, size: 36, color: '#FFFDF9', ls: 3 });
    });
  }
  function ruBinBack(K, B) {
    fillRR(K, B.x + 10, B.y, B.w - 20, B.h * 0.5, 12, '#2A2B30');
    strokeRR(K, B.x + 10, B.y, B.w - 20, B.h * 0.5, 12, C.ink, 3);
  }
  function ruChute(T, K, t, e) {
    K.save(); T.save(); K.translate(-470, -820); T.translate(-470, -820);
    // frame legs
    line(K, 300, 560, 300, 980, STEEL2, 12); line(K, 640, 560, 640, 980, STEEL2, 12);
    ruBinBack(K, BIN_F); ruBinBack(K, BIN_O);
    ruLane(T, K, t, LANE_L, 'L', 'FABLE');
    ruLane(T, K, t, LANE_R, 'R', 'OPUS');
    ruHopper(T, K, t);
    ruFlipper(K, t);
    ruCog(K, t, 300, 600, 34); ruCog(K, t, 640, 600, 26);
    ruPlate(T, K, t);
    K.restore(); T.restore();
  }
  function ruHazard(K, x, y, w, h) {
    K.save(); K.beginPath(); K.rect(x, y, w, h); K.clip();
    fillRR(K, x, y, w, h, 0, C.red);
    for (let i = -2; i < w / 30 + 2; i++) { K.beginPath(); K.moveTo(x + i * 30, y + h); K.lineTo(x + i * 30 + 15, y + h); K.lineTo(x + i * 30 + 15 + h, y); K.lineTo(x + i * 30 + h, y); K.closePath(); K.fillStyle = 'rgba(25,22,20,0.35)'; K.fill(); }
    K.restore();
  }
  function ruBinFront(T, K, t, B, label, big, tHit) {
    const bump = t > tHit ? Math.max(0, ring(t - tHit, 4, 9)) * 0.07 : 0;
    const cx = B.x + B.w / 2, by = B.y + 40;
    X([T, K], cx, B.y + B.h, 1, 0, () => {
      K.scale(1 + bump, 1 - bump); T.scale(1 + bump, 1 - bump);
      const x = -B.w / 2, y = by - B.y - B.h, w = B.w, h = B.h - 40;
      fillRR(T, x + 14, y + 16, w, h, 16, C.k40);
      fillRR(K, x, y, w, h, 16, '#FFFDF9'); strokeRR(K, x, y, w, h, 16, C.ink, 4);
      if (big) { ruHazard(K, x + 4, y + 4, w - 8, 22); line(K, x, y + 26, x + w, y + 26, C.ink, 3); }
      text(K, label, 0, y + (big ? 96 : 82), { font: F.anton, size: big ? 56 : 46, color: C.ink, ls: 1 });
      const lit = t > tHit && (t - tHit) % 0.5 < 0.32;
      circle(K, x + w - 24, y + h - 22, 9, lit ? C.red : STEEL, C.ink, 2);
    });
  }
  function ruFronts(T, K, t, e) {
    K.save(); T.save(); K.translate(-470, -820); T.translate(-470, -820);
    ruBinFront(T, K, t, BIN_F, 'FABLE 5.2', true, B_LAND);
    ruLoadMeter(T, K, t, 160, 1196);
    const lastO = [tQuick, tQuest, tEvery, tCode].map(x => x + 0.32).filter(x => x <= t).pop() ?? 1e9;
    ruBinFront(T, K, t, BIN_O, 'OPUS 5.5', false, lastO);
    ruTicks(K, t, 490, 1152);
    K.restore(); T.restore();
  }

  // ── the HARD PROBLEM boulder ──
  const B_KEYS = [[B_DROP, 470, 300], [B_SEAT, 470, 586, E.inQuad], [B_ROLL, 470, 586], [B_ROLL + 0.14, 420, 690, E.inQuad],
    [B_ROLL + 0.48, 262, 880], [B_LAND, 250, 962, E.inQuad]];
  function ruBoulderPos(t) { return ruPath(t, B_KEYS); }
  function ruRock(T, K, r, seed) {
    const R = rng(seed), N = 14, pts = [];
    for (let i = 0; i < N; i++) { const a = i / N * TAU, rr2 = r * (0.86 + R() * 0.18); pts.push([Math.cos(a) * rr2, Math.sin(a) * rr2]); }
    const path = c => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); };
    T.save(); T.translate(12, 14); path(T); T.fillStyle = C.k40; T.fill(); T.restore();
    path(K); K.fillStyle = STEEL; K.fill();
    K.save(); path(K); K.clip();
    for (let i = 0; i < 26; i++) circle(K, (R() - 0.5) * r * 1.8, (R() - 0.5) * r * 1.8, 2 + R() * 4, STEEL2);
    fillRR(K, -r, r * 0.35, r * 2, r, 0, 'rgba(25,22,20,0.12)');
    K.restore();
    path(K); K.lineWidth = 5; K.strokeStyle = C.ink; K.stroke();
  }
  function ruBoulder(T, K, t, e) {
    if (t < B_DROP) return;
    const [x, y, seg] = ruBoulderPos(t);
    const rolling = t >= B_ROLL && t < B_LAND;
    const rot = t < B_ROLL ? Math.sin(t * 9) * 4 * win(t, tHard - 0.05, B_ROLL, 0.05, 0.05) : -360 * E.inOutCubic(clamp((t - B_ROLL) / (B_LAND - B_ROLL)));
    const sq = t > B_SEAT && t < B_ROLL ? Math.max(0, ring(t - B_SEAT, 4, 10)) * 0.12 : t > B_LAND ? Math.max(0, ring(t - B_LAND, 4, 10)) * 0.14 : 0;
    const hot = t < B_LAND + 1.2;
    X([T, K], x - e.x, y - e.y, 1, rot, () => {
      K.scale(1 + sq, 1 - sq); T.scale(1 + sq, 1 - sq);
      ruRock(T, K, 92, 17);
      fillRR(K, -78, -40, 156, 80, 10, hot ? C.red : '#FFFDF9'); strokeRR(K, -78, -40, 156, 80, 10, C.ink, 3);
      text(K, 'HARD', 0, -5, { font: F.anton, size: 40, color: hot ? '#FFFDF9' : C.ink, ls: 2 });
      text(K, 'PROBLEM', 0, 30, { font: F.voice, size: 26, color: hot ? '#FFFDF9' : C.ink, ls: 2 });
    });
    ruSparks(K, t, x - e.x, y - e.y + 80);
    ruMotes(K, t, x - e.x, y - e.y);
    if (rolling) speedLines(K, x - e.x + 70, y - e.y - 60, ruAng(LANE_L) + Math.PI, 0.8, { n: 4, len: 110, gap: 34, lw: 6 });
    // landing: dust both sides + impact
    puff(T, x - e.x - 140, y - e.y + 60, t - B_LAND, 1.1, -1); puff(T, x - e.x + 140, y - e.y + 60, t - B_LAND, 1.1, 1);
    impact(T, K, x - e.x, y - e.y - 40, t - B_LAND, 1.1, 4);
  }

  // ── the dusty sticky note ("you've been putting off") ──
  function ruCobweb(K, x, y, r, p) {
    if (p <= 0) return;
    K.save(); K.globalAlpha *= 0.75; K.strokeStyle = GREY; K.lineWidth = 1.6;
    for (let k = 0; k < 5; k++) { const a = Math.PI / 2 * k / 4; K.beginPath(); K.moveTo(x, y); K.lineTo(x + Math.cos(a) * r * p, y + Math.sin(a) * r * p); K.stroke(); }
    for (let j = 1; j <= 3; j++) {
      const rj = r * j / 3.4 * p; K.beginPath();
      for (let k = 0; k <= 4; k++) { const a = Math.PI / 2 * k / 4, px = x + Math.cos(a) * rj, py = y + Math.sin(a) * rj; k ? K.quadraticCurveTo(x + Math.cos(a - 0.2) * rj * 0.8, y + Math.sin(a - 0.2) * rj * 0.8, px, py) : K.moveTo(px, py); }
      K.stroke();
    }
    K.restore();
  }
  function ruDust(K, t, w, h) {
    const R = rng(33);
    for (let i = 0; i < 40; i++) { const x = (R() - 0.5) * w, y = (R() - 0.5) * h; circle(K, x, y, 1 + R() * 2.2, 'rgba(138,128,118,0.55)'); }
    for (let k = 0; k < 4; k++) { const ph = (t * 0.35 + k / 4) % 1; circle(K, -60 + k * 40, h / 2 + ph * 120, 2.5, `rgba(138,128,118,${0.6 * (1 - ph)})`); }
  }
  function ruDate(K, t, str, y, tX) {
    text(K, str, -78, y, { font: F.voice, size: 34, color: t >= tX ? GREY : C.ink, align: 'left', ls: 1 });
    const p = E.outCubic(clamp((t - tX) / 0.14));
    if (p > 0) line(K, -86, y - 12, -86 + 176 * p, y - 9, C.red, 6);
  }
  function ruSticky(T, K, t, e) {
    const w = 210, h = 214, curl = Math.sin(t * 2.4) * 2;
    fillRR(T, -w / 2 + 12, -h / 2 + 14, w, h, 4, C.k30);
    fillRR(K, -w / 2, -h / 2, w, h, 4, '#FFFDF9'); strokeRR(K, -w / 2, -h / 2, w, h, 4, C.ink, 3);
    fillRR(K, -w / 2, -h / 2, w, 40, 4, '#F3F1EC'); line(K, -w / 2, -h / 2 + 40, w / 2, -h / 2 + 40, HAIR, 2);
    // tape strip on top
    X([K], 0, -h / 2 - 2, 1, -6 + curl, () => fillRR(K, -40, -14, 80, 28, 3, 'rgba(218,215,207,0.9)'));
    text(K, 'TODO · THE HARD ONE', 0, -h / 2 + 28, { font: F.mono, weight: 700, size: 16, color: GREY });
    ruDate(K, t, 'MONDAY', -26, XS[0]);
    ruDate(K, t, 'FRIDAY', 26, XS[1]);
    ruDate(K, t, 'NEXT WEEK', 78, XS[2]);
    ruDust(K, t, w, h);
    ruCobweb(K, -w / 2, -h / 2, 90, E.outCubic(clamp((t - tOff) / 0.4)));
    // dog-ear corner
    K.beginPath(); K.moveTo(w / 2 - 30, h / 2); K.lineTo(w / 2, h / 2 - 30 - curl); K.lineTo(w / 2 - 26, h / 2 - 24); K.closePath();
    K.fillStyle = STEEL; K.fill(); K.lineWidth = 2; K.strokeStyle = C.ink; K.stroke();
    puff(T, -w / 2, h / 2, t - NOTE - 0.08, 0.9, -1); puff(T, w / 2, h / 2, t - NOTE - 0.08, 0.9, 1);
  }

  // ── quick questions + everyday coding: pebbles and chips into the OPUS lane ──
  const ITEMS = [
    { id: 'q1', t0: tQuick, kind: 'peb', g: '?', rest: [505, 1002], jx: -20 },
    { id: 'q2', t0: tQuick + 0.12, kind: 'peb', g: '?', rest: [588, 1006], jx: 14 },
    { id: 'qq', t0: tQuest, kind: 'chip', g: 'QUICK QUESTIONS', rest: [545, 962], rot: -5, jx: 0 },
    { id: 'c1', t0: tEvery, kind: 'peb', g: '</>', rest: [478, 940], jx: -10 },
    { id: 'c2', t0: tEvery + 0.12, kind: 'peb', g: '{ }', rest: [612, 944], jx: 18 },
    { id: 'ec', t0: tCode, kind: 'chip', g: 'EVERYDAY CODING', rest: [552, 904], rot: 4, jx: 0 },
  ];
  function ruItemKeys(it) {
    const t0 = it.t0;
    return [[t0 - 0.2, 470 + it.jx, 360], [t0, 470 + it.jx * 0.4, 640, E.inQuad], [t0 + 0.08, 505, 708],
      [t0 + 0.34, 560, 900, E.inQuad], [t0 + 0.48, it.rest[0], it.rest[1], E.outBack]];
  }
  function ruPebble(T, K, g, hot) {
    fillRR(T, -22, -18, 60, 52, 22, C.k30);
    fillRR(K, -32, -28, 64, 56, 24, hot ? C.red : STEEL2); strokeRR(K, -32, -28, 64, 56, 24, C.ink, 3);
    text(K, g, 0, 10, { font: F.mono, weight: 700, size: 26, color: hot ? '#FFFDF9' : C.ink });
  }
  function ruChip(T, K, g, hot) {
    const w = 270, h = 62;
    fillRR(T, -w / 2 + 10, -h / 2 + 12, w, h, 14, C.k30);
    fillRR(K, -w / 2, -h / 2, w, h, 14, hot ? C.red : '#FFFDF9'); strokeRR(K, -w / 2, -h / 2, w, h, 14, C.ink, 3);
    text(K, g, 0, 11, { font: F.voice, size: 30, color: hot ? '#FFFDF9' : C.ink, ls: 1.5 });
  }
  function ruItem(it) {
    const keys = ruItemKeys(it);
    return (T, K, t, e) => {
      const [x, y, seg] = ruPath(t, keys);
      const landed = t >= it.t0 + 0.48;
      const slide = seg >= 2 && seg < 3;
      const rot = landed ? (it.rot || 0) + Math.sin(t * 2 + it.t0) * 1.2 : slide ? ruAng(LANE_R) / D2R * (it.kind === 'chip' ? 0.3 : 1) : (t - it.t0) * 200;
      const hot = t < it.t0 + 0.9;
      X([T, K], x - e.x, y - e.y, 1, rot, () => it.kind === 'chip' ? ruChip(T, K, it.g, hot) : ruPebble(T, K, it.g, hot));
      if (landed) shock(K, x - e.x, y - e.y, t - it.t0 - 0.48, { r: 70, color: C.red, lw: 4, dur: 0.3 });
    };
  }

  // ── the quote card ──
  function ruQuoteMark(K, x, y, s, col) {
    for (const dx of [0, 46 * s]) {
      circle(K, x + dx, y, 16 * s, col);
      K.beginPath(); K.moveTo(x + dx - 14 * s, y + 4 * s); K.quadraticCurveTo(x + dx - 18 * s, y - 34 * s, x + dx + 12 * s, y - 44 * s);
      K.lineWidth = 9 * s; K.strokeStyle = col; K.lineCap = 'round'; K.stroke();
    }
  }
  function ruQuote(T, K, t, e) {
    const w = 620, h = 236, x = -w / 2, y = -h / 2;
    uiCard(T, K, x, y, w, h, { r: 26 });
    ruQuoteMark(K, x + 52, y + 64, 1, C.red);
    text(K, '// from the launch post', x + w - 34, y + 46, { font: F.mono, weight: 700, size: 18, color: GREY, align: 'right' });
    const f = { font: F.anton, size: 84, ls: 1 };
    const w1 = measure(K, 'START WITH ', f), w2 = measure(K, 'OPUS', f), x0 = -(w1 + w2) / 2;
    const op = clamp((t - tOpus) / 0.1);
    text(K, 'START WITH', x0, y + 140, Object.assign({ color: C.ink, align: 'left' }, f));
    const ps = 1 + ring(t - tOpus, 3, 8) * 0.12;
    X([K], x0 + w1 + w2 / 2, y + 112, ps, 0, () => text(K, 'OPUS', 0, 28, Object.assign({ color: op > 0.5 ? C.red : C.ink }, f)));
    underline(K, x0, y + 158, w1 - 24, E.outCubic(clamp((t - tStart) / 0.22)), C.ink, 9);
    underline(K, x0 + w1, y + 158, w2, E.outCubic(clamp((t - tOpus) / 0.16)), C.red, 11);
    ruQuoteStars(K, t, w, h);
    letters(K, '— Anthropic', 0, y + 206, { font: F.voice, size: 36, color: GREY }, j => ({ a: clamp((t - tItself) * 34 - j), dy: (1 - clamp((t - tItself) * 34 - j)) * 8 }));
  }
  function ruArrowToOpus(K, t) {
    const p = E.outCubic(clamp((t - tSays) / 0.3)); if (p <= 0) return;
    arrow(K, 740, 760, 700, 930, p, { col: C.red, lw: 8, bend: -60, head: 26 });
  }

  // ── the carried tank and the Opus driver ──
  function ruTank(T, K, t, e) {
    const capOn = t >= tFable;
    const pulse = 1 + ring(t - tFable, 4, 9) * 0.05;
    X([T, K], 0, 0, pulse, 0, () => fbTank(T, K, t, { level: 0.35, drain: 0.2, cap: capOn }));
  }
  function ruOpus(T, K, t, e) {
    const g = win(t, tStart, 1e9, 0.2, 0.2);
    if (g > 0) glow(T, 0, -40, 260, 200, 0.55 * g);
    const spin = t >= tOpus ? 0.3 + 2.2 * Math.exp(-(t - tOpus) * 1.5) : 0.3;
    fbOpus(T, K, t, { spin });
    if (t >= tOpus) sparkle4(K, 200, -110, 14 + 6 * Math.sin(t * 9), C.red);
  }

  // ── the stage ──
  const els = [
    { id: 'tank', carry: true, x: 860, y: 660, s: 0.7, idle: 0, nudge: 0.3, z: 1, focus: [0, -40], draw: ruTank },
    { id: 'chute', t: CHUTE, x: 470, y: 820, enter: 'drop', sfx: null, nudge: 0.15, z: 2, focus: [0, -200], draw: ruChute },
    { id: 'rule', t: STAMP, x: 680, y: 468, enter: 'none', idle: 0, nudge: 0, sfx: null, z: 30,
      draw: (T, K, t) => stamp(K, T, 'RULE', 0, 0, t - STAMP, { size: 78, rot: -9 }) },
    { id: 'boulder', t: B_DROP, x: 250, y: 962, enter: 'none', idle: 0, nudge: 0, sfx: null, z: 4, draw: ruBoulder },
    { id: 'note', t: NOTE, x: 150, y: 790, r: -8, enter: 'pop', z: 12, gain: -5, draw: ruSticky },
    { id: 'opus', t: tFor, x: 760, y: 1060, s: 0.85, enter: 'rise', z: 9, nudge: 0.3, focus: [-190, -90], draw: ruOpus },
    ...ITEMS.map((it, i) => ({ id: it.id, t: it.t0 - 0.2, x: it.rest[0], y: it.rest[1], enter: 'none', idle: 0, nudge: 0.3, sfx: null, z: 5 + i * 0.01, draw: ruItem(it) })),
    { id: 'fronts', t: CHUTE, x: 470, y: 820, enter: 'drop', sfx: null, nudge: 0.15, z: 8, draw: ruFronts },
    { id: 'quote', t: QUOTE, x: 450, y: 660, enter: 'stamp', sfx: null, z: 20, nudge: 0, focus: [0, 0], draw: ruQuote },
  ];
  // the stage's newest is decided by entrance time: keep 'fronts' from stealing focus (it enters with the chute)
  const ST = buildStage(els)
    .focusOn(t => { const [x, y] = ruBoulderPos(t); return [x, y]; }, B_DROP + 0.05, B_LAND + 0.3)
    .focusOn('chute', CHUTE, tOne - 0.25)
    .focusOn([640, 990], tOpus - 0.02, 1e9);

  // ── sound + camera punches ──
  kick(STAMP + 0.02, 1, 0.9);
  kick(B_LAND + 0.02, 0.9, 1);
  cue(STAMP, 'stamp', -1);
  cue(B_SEAT, 'thud', -4);
  cue(B_ROLL + 0.05, 'swoosh', -6);
  cue(B_LAND, 'impact', -2);
  cue(tQuick + 0.32, 'tick', -6);
  cue(tCode + 0.32, 'tick', -6);
  cue(QUOTE, 'thud', -3);
  cue(tOpus, 'pop', -5);

  // ── presenter ──
  const MOODS = [['lean', tRule - 0.05, tRule + 0.75], ['thinking', tPut - 0.05, tOff + 0.5], ['nod', tAnth, tStart - 0.05], ['thumbs', tStart + 0.04, DONE - 0.02]];

  SC.rule = {
    label: '// 06 — the rule',
    readout: t => t >= tFor ? { k: 'SMALL JOB', v: 'OPUS', hot: true } : { k: 'BIG JOB', v: 'FABLE', hot: t >= B_LAND },
    cam: t => stageCam(t, ST, { release: DONE }),
    draw: (T, K, t) => {
      moodFx(T, K, t, MOODS);
      ST.draw(T, K, t);
      ruArrowToOpus(K, t);
    },
    guy: t => act(t, mood(t, MOODS, { focus: t => ST.focus(t) })),
  };
})();
