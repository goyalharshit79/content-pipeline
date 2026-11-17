// ═════════════ 03 · SCORES  [FB_CUT.scores → FB_CUT.shine] ═════════════
// "But speed is the easy part. The scores are where it pulls away. On real remote-work projects, Fable scores forty-one percent.
//  Opus five point five scores twenty-one. That's nearly double."
// Beats (all on words, build/word_index.txt 65-94):
//   carry   the +30% speedometer (scSpeedo) at x 790 y 640 s 0.7, needle straining
//   speed   needle surges past +30%, sparks · easy: an EASY ✓ sticker slaps on it · part: it is shoved up into the corner, small
//   (gap)   dust trickles from above, a shadow grows on the floor: something heavy is coming
//   scores  the REMOTE LABOR INDEX height-chart wall drops in (kick), grid lines draw in
//   pulls   the ruler tape climbs 0 → 50 % · away: two dashed lanes (FABLE / OPUS) draw in
//   real    a filing tray of REMOTE-WORK PROJECTS slides in · remote-work / projects: four folders fly over and land as a brick plinth
//   Fable   the FABLE machine (fbUnit, s 0.6) drops onto the left lane · forty-one: the accent tower shoots up carrying it, 41.3 % rolls
//   percent a dashed 41.3 % level line sweeps to the ruler
//   Opus    the OPUS driver (fbOpus) slides onto the right lane · five point five: its name brick flips on · twenty-one: the navy tower
//           (second ink) rises to 21.3 %
//   nearly  a dashed ghost copy of the OPUS tower drops on top of it and reaches ≈ the FABLE line
//   double  ×2 stamp slams, the FABLE tower bonks the ceiling beam (the wow: kick, burst, beam swings)
//   end     fbUnit small (s 0.6) at x 300 y 760, sitting on the FABLE tower; presenter docked
// Helpers prefixed sc.
(() => {
  const S0 = FB_CUT.scores, S1 = FB_CUT.shine;
  const T_SPEED = wordAt('speed', S0, 1, wi(66));
  const T_EASY = wordAt('easy', S0, 1, wi(69));
  const T_PART = wordAt('part', S0, 1, wi(70));
  const T_RUMB = wiE(70) + 0.32;
  const T_SCORES = wordAt('scores', S0, 1, wi(72));
  const T_PULLS = wordAt('pulls', S0, 1, wi(76));
  const T_AWAY = wordAt('away', S0, 1, wi(77));
  const T_REAL = wordAt('real', S0, 1, wi(79));
  const T_REMOTE = wordAt('remote', S0, 1, wi(80));
  const T_PROJ = wordAt('projects', S0, 1, wi(81));
  const T_FABLE = wordAt('fable', T_PROJ, 1, wi(82));
  const T_41 = wordAt('forty', S0, 1, wi(84));
  const T_PCT = wordAt('percent', T_41, 1, wi(85));
  const T_OPUS = wordAt('opus', T_PCT, 1, wi(86));
  const T_55 = wi(87);
  const T_21 = wordAt('twenty', S0, 1, wi(91));
  const T_NEARLY = wordAt('nearly', S0, 1, wi(93));
  const T_DOUBLE = wordAt('double', S0, 1, wi(94));
  const T_SETTLE = S1 - 0.3;

  // ── the wall: local frame of the REMOTE LABOR INDEX board (scene = WX + lx, WY + ly) ──
  const WX = 375, WY = 905;
  const BX0 = -270, BX1 = 270, BY0 = -330, BY1 = 370;
  const BASE_L = 300;                         // 0 % line (top of the folder plinth)
  const PX = 300 / 41.3;                      // px per percentage point: 41.3 % lands the tower top at scene y 905
  const FX = -75, OX = 115, COLW = 150;       // lane centres (scene x 300 / 490)
  const BEAM_Y0 = -340, BEAM_Y1 = -280;       // the ceiling beam (scene y 565 … 625)
  const UNIT_OFF = 145, UNIT_S = 0.6;         // fbUnit centre sits 145 px above the tower top at s 0.6 → end y 760
  const OPUS_S = 0.38, OPUS_OFF = 70;
  const BRICK_X = [-255, -125, 5, 135], BRICK_W = 120, BRICK_H = 50;
  const LAND = [T_REMOTE + 0.12, T_REMOTE + 0.36, T_PROJ + 0.02, T_PROJ + 0.28];
  const FLY = 0.3;
  const TRAY_X = 845, TRAY_Y = 880;
  const T_GHOST = T_NEARLY + 0.1;

  // ── values that spring on their words ──
  const scFableH = t => springTo(t, [[-1e9, 0], [T_41 + 0.02, 41.3]], 1.5, 0.72);
  const scOpusH = t => springTo(t, [[-1e9, 0], [T_21 + 0.02, 21.3]], 1.6, 0.62);
  const scPctY = p => BASE_L - p * PX;
  const scVel = (fn, t) => (fn(t) - fn(t - 0.03)) / 0.03;
  // the bonk: the FABLE tower jumps on "double", the machine hits the beam, bounces back down (px, + = up)
  function scBump(t) {
    const d = t - T_DOUBLE;
    if (d < 0) return 0;
    if (d < 0.1) return 46 * Math.sin(Math.PI / 2 * d / 0.1);
    return 46 * Math.exp(-7 * (d - 0.1)) * Math.cos(TAU * 2.2 * (d - 0.1));
  }
  const scSwayK = t => clamp((T_SETTLE - t) / 0.4);           // idle sway fades to 0 so the hand-off spot is exact
  const scSway = t => Math.sin(t * 2.1) * 3 * (scFableH(t) / 41.3) * scSwayK(t);
  const scFableTop = t => WY + scPctY(scFableH(t)) - scBump(t);
  const scOpusTop = t => WY + scPctY(scOpusH(t));
  const scBeamDy = t => -Math.max(0, scBump(t) - 6) + (t > T_DOUBLE + 0.1 ? 7 * ring(t - T_DOUBLE - 0.1, 4, 6) : 0);

  // ── small drawing helpers ──
  function scXf(cs, x, y, sx, sy, r, fn) {
    for (const c of cs) { c.save(); c.translate(x, y); c.rotate(r * D2R); c.scale(sx, sy); }
    fn();
    for (const c of cs) c.restore();
  }
  function scAlpha(cs, a, fn) {
    if (a <= 0.002) return;
    for (const c of cs) { c.save(); c.globalAlpha *= clamp(a); }
    fn();
    for (const c of cs) c.restore();
  }
  function scDash(K, x0, y0, x1, y1, col, lw, dash = [14, 10], off = 0) {
    K.save(); K.setLineDash(dash); K.lineDashOffset = off;
    line(K, x0, y0, x1, y1, col, lw); K.restore();
  }
  function scSpark(K, x, y, t, seed, col = C.red) {
    const R = rng(seed * 131 + Math.floor(t * 14));
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI * (0.15 + 0.7 * R()), l = 14 + 22 * R(), o = 8 + 10 * R();
      line(K, x + Math.cos(a) * o, y + Math.sin(a) * o, x + Math.cos(a) * (o + l), y + Math.sin(a) * (o + l), col, 4);
    }
  }
  function scRollNum(K, v, x, y, o = {}) {
    const s = v.toFixed(1) + '%', f = { font: F.anton, size: o.size || 56, color: o.color || '#FFFDF9', align: o.align || 'center' };
    const blur = clamp(Math.abs(o.vel || 0) / 70);
    if (blur > 0.05) scAlpha([K], 0.28 * blur, () => { text(K, s, x, y - 16 * blur, f); text(K, s, x, y + 16 * blur, f); });
    text(K, s, x, y, f);
  }

  // ════════ prop 1 · the +30 % speedometer (carried from what.js: same look, needle at +30 %) ════════
  const SPEEDO_R = 190;
  const scNeedleAng = v => (-210 + v * 240) * D2R;
  function scSpeedoTicks(K, r) {
    K.save(); K.lineCap = 'round';
    K.beginPath(); K.arc(0, 0, r - 26, scNeedleAng(0.62), scNeedleAng(0.86)); K.strokeStyle = C.red; K.lineWidth = 16; K.stroke();
    for (let i = 0; i <= 24; i++) {
      const v = i / 24, a = scNeedleAng(v), maj = i % 4 === 0;
      const r0 = r - (maj ? 50 : 38), r1 = r - 18;
      line(K, Math.cos(a) * r0, Math.sin(a) * r0, Math.cos(a) * r1, Math.sin(a) * r1, '#FFFDF9', maj ? 5 : 2.5);
    }
    K.restore();
    const a0 = scNeedleAng(0.04), aT = scNeedleAng(0.72);
    text(K, '5.1', Math.cos(a0) * (r - 82), Math.sin(a0) * (r - 82) + 8, { font: F.mono, weight: 700, size: 22, color: '#8a8076' });
    text(K, '+30%', Math.cos(aT) * (r - 92), Math.sin(aT) * (r - 92) + 10, { font: F.voice, size: 28, color: C.red });
  }
  function scSpeedoNeedle(K, v, len) {
    const a = scNeedleAng(v);
    K.save(); K.rotate(a);
    K.beginPath(); K.moveTo(-26, -9); K.lineTo(len, -2.5); K.lineTo(len, 2.5); K.lineTo(-26, 9); K.closePath();
    K.fillStyle = C.red; K.fill(); K.lineWidth = 2.5; K.strokeStyle = C.ink; K.stroke();
    K.restore();
    circle(K, 0, 0, 22, '#FFFDF9', C.ink, 4);
    circle(K, 0, 0, 8, C.red);
  }
  function scSpeedoPlate(K, y, hot) {
    fillRR(K, -170, y, 340, 104, 18, '#FFFDF9'); strokeRR(K, -170, y, 340, 104, 18, C.ink, 4);
    text(K, 'UP TO', -112, y + 44, { font: F.voice, size: 22, color: '#8a8076' });
    text(K, '+30%', -112, y + 88, { font: F.anton, size: 52, color: hot ? C.red : C.ink });
    text(K, 'FASTER', 62, y + 70, { font: F.anton, size: 60, color: C.ink, ls: 2 });
  }
  function scSpeedo(T, K, t, o = {}) {
    const v = o.v == null ? 0.72 : o.v, r = SPEEDO_R;
    circle(T, 14, 16, r + 10, C.k40);
    circle(K, 0, 0, r + 10, FB_DARK, C.ink, 5);
    circle(K, 0, 0, r - 6, '#202126', '#3A3B42', 3);
    scSpeedoTicks(K, r);
    text(K, 'FABLE 5.2', 0, 74, { font: F.voice, size: 26, color: '#FFFDF9', ls: 2 });
    text(K, 'vs 5.1', 0, 104, { font: F.mono, weight: 700, size: 20, color: '#8a8076' });
    scSpeedoNeedle(K, v, r - 34);
    if (v > 0.78) { const a = scNeedleAng(v); scSpark(K, Math.cos(a) * (r - 30), Math.sin(a) * (r - 30), t, 3); }
    scSpeedoPlate(K, r - 6, o.hot);
    for (const [bx, by] of [[-r * 0.72, -r * 0.72], [r * 0.72, -r * 0.72]]) fbBolt(K, bx, by, 9);
  }
  function scEasySticker(K, p, t) {
    if (p <= 0) return;
    const s = pop(p, 3, 0.4), w = 210, h = 92;
    X([K], 150, -150, Math.max(0, s), -12 + Math.sin(t * 2.4) * 1.5, () => {
      fillRR(K, -w / 2, -h / 2, w, h, 16, '#FFFDF9'); strokeRR(K, -w / 2, -h / 2, w, h, 16, C.ink, 4);
      fillRR(K, -w / 2 + 12, -h / 2 + 12, 68, 68, 12, C.red);
      check(K, -w / 2 + 46, 0, 30, clamp((p - 0.08) / 0.18), '#FFFDF9', 7);
      text(K, 'EASY', 40, 22, { font: F.anton, size: 60, color: C.ink, ls: 2 });
    });
  }
  const scNeedleV = t => springTo(t, [[-1e9, 0.72], [T_SPEED + 0.02, 0.88], [T_SPEED + 0.42, 0.74], [T_PART, 0.7]], 2.4, 0.3)
    + Math.sin(t * 31) * 0.006 + noise1(t * 3) * 0.012;
  function scSpeedoEl(T, K, t, e) {
    const shove = t >= T_PART ? ring(t - T_PART, 3, 7) * 9 : 0;
    scXf([T, K], 0, 0, 1, 1, shove, () => {
      scSpeedo(T, K, t, { v: scNeedleV(t), hot: t < T_PART + 0.3 });
      scEasySticker(K, t - T_EASY, t);
    });
  }
  function scShoveFx(T, K, t) {
    const d = t - T_PART;
    if (d < 0 || d > 0.45) return;
    const a = 1 - d / 0.45, g = ST.at('speedo', t);
    if (!g) return;
    speedLines(K, g.x - 60, g.y + 30, Math.atan2(-55, 95), a, { n: 5, len: 180, gap: 30, lw: 6 });
    puff(T, g.x - 90, g.y + 90, d, 0.8, -1);
  }

  // ════════ the rumble before the wall: dust trickles, a floor shadow grows ════════
  function scDustFall(T, K, t) {
    const a = win(t, T_RUMB, T_SCORES + 0.15, 0.15, 0.2);
    if (a <= 0) return;
    for (let i = 0; i < 16; i++) {
      const R = rng(i * 17 + 5), x = WX + BX0 + R() * (BX1 - BX0), sp = 380 + R() * 380;
      const ph = ((t - T_RUMB) * sp + R() * 600) % 760;
      scAlpha([K], a * 0.8, () => circle(K, x + Math.sin(t * 7 + i) * 6, 440 + ph, 3 + R() * 4, C.ink));
    }
  }
  function scWallShadow(T, t) {
    const p = clamp((t - T_RUMB) / (T_SCORES - T_RUMB));
    if (p <= 0 || t > T_SCORES + 0.05) return;
    const s = lerp(0.35, 1, E.inCubic(p));
    T.save(); T.translate(WX, WY); T.scale(s, s);
    fillRR(T, BX0, BY0, BX1 - BX0, BY1 - BY0, 26, `rgba(0,0,0,${0.06 + 0.22 * p})`);
    T.restore();
  }

  // ════════ prop 2 · the REMOTE LABOR INDEX height-chart wall ════════
  function scChain(K, x, y0, y1, t, ph) {
    const n = Math.floor((y1 - y0) / 16);
    for (let i = 0; i < n; i++) {
      const y = y0 + i * 16 + 8, sw = Math.sin(t * 3 + ph + i * 0.4) * 1.5;
      if (i % 2) strokeRR(K, x - 4 + sw, y - 8, 8, 16, 4, C.ink, 3);
      else strokeRR(K, x - 6 + sw, y - 6, 12, 12, 5, '#8a8076', 3);
    }
  }
  function scCeiling(T, K, t) {
    const dy = scBeamDy(t), sw = pendulum(t - T_DOUBLE - 0.1, 3.2, 1.4, 2.2) + pendulum(t - T_SCORES, 1.6, 1.2, 2.5);
    scChain(K, BX0 + 60, BY0 - 90, BEAM_Y0 + dy, t, 0);
    scChain(K, BX1 - 60, BY0 - 90, BEAM_Y0 + dy, t, 1.3);
    scXf([T, K], 0, (BEAM_Y0 + BEAM_Y1) / 2 + dy, 1, 1, sw, () => {
      const h = BEAM_Y1 - BEAM_Y0, w = BX1 - BX0 + 40;
      fillRR(T, -w / 2 + 10, -h / 2 + 12, w, h, 12, C.k50);
      fillRR(K, -w / 2, -h / 2, w, h, 12, FB_DARK); strokeRR(K, -w / 2, -h / 2, w, h, 12, C.ink, 4);
      text(K, 'REMOTE LABOR INDEX', 0, 13, { font: F.voice, size: 36, color: '#FFFDF9', ls: 3 });
      for (const bx of [-w / 2 + 20, w / 2 - 20]) fbBolt(K, bx, 0, 8);
      const lamp = 0.5 + 0.5 * Math.sin(t * 6);
      circle(K, w / 2 - 50, 0, 7, lamp > 0.5 ? C.red : '#3A3B42');
    });
  }
  function scGrid(K, t) {
    for (let p = 5; p <= 50; p += 5) {
      const y = scPctY(p), u = E.outCubic(P(t, T_SCORES + 0.12 + p * 0.007, 0.3));
      if (u <= 0) continue;
      line(K, BX0 + 64, y, lerp(BX0 + 64, BX1 - 16, u), y, p % 10 ? '#EDE6DA' : HAIR, p % 10 ? 2 : 3);
    }
  }
  function scRuler(K, t) {
    const x = BX0 + 14, w = 46, u = E.outBack(P(t, T_PULLS, 0.5)), top = lerp(BASE_L, scPctY(55), u);
    fillRR(K, x, top, w, BASE_L - top + 6, 6, '#F3E3A6'); strokeRR(K, x, top, w, BASE_L - top + 6, 6, C.ink, 3);
    for (let p = 0; p <= 55; p += 1) {
      const y = scPctY(p);
      if (y < top + 4) break;
      const maj = p % 10 === 0, mid = p % 5 === 0;
      line(K, x + w, y, x + w - (maj ? 22 : mid ? 14 : 7), y, C.ink, maj ? 3 : 1.5);
      if (maj && p > 0) {
        const lp = clamp((t - T_PULLS - p * 0.008) / 0.12);
        scAlpha([K], lp, () => text(K, String(p), x + 15, y + 8 + (1 - lp) * 10, { font: F.voice, size: 22, color: C.ink }));
      }
    }
    if (t >= T_PULLS) text(K, '%', x + 23, top - 12, { font: F.voice, size: 22, color: '#8a8076' });
  }
  // ruler cursors: a slider rides up the tape with each tower top (accent = FABLE, navy = OPUS)
  function scCursor(K, y, col, t, seed) {
    const x = BX0 + 60, wob = Math.sin(t * 7 + seed) * 1.5;
    K.save(); K.translate(x + wob, y);
    K.beginPath(); K.moveTo(0, 0); K.lineTo(18, -12); K.lineTo(18, 12); K.closePath();
    K.fillStyle = col; K.fill(); K.lineWidth = 2.5; K.strokeStyle = C.ink; K.stroke();
    K.restore();
  }
  function scCursors(K, t) {
    if (t >= T_41) scCursor(K, scPctY(Math.min(scFableH(t), 41.3)) - scBump(t), C.red, t, 0);
    if (t >= T_21) scCursor(K, scPctY(Math.min(scOpusH(t), 21.3)), THEME.ink2, t, 2);
  }
  function scLanes(K, t) {
    const off = -t * 30;
    [[FX, 'FABLE', C.red], [OX, 'OPUS', THEME.ink2]].forEach(([cx, name, col], i) => {
      const u = E.outCubic(P(t, T_AWAY + i * 0.1, 0.35));
      if (u <= 0) return;
      const top = lerp(BASE_L, scPctY(48), u);
      scDash(K, cx - COLW / 2, BASE_L, cx - COLW / 2, top, col, 3, [10, 9], off);
      scDash(K, cx + COLW / 2, BASE_L, cx + COLW / 2, top, col, 3, [10, 9], off);
      scAlpha([K], u, () => text(K, name, cx, scPctY(46.5), { font: F.voice, size: 26, color: col, ls: 3 }));
    });
  }

  // ════════ prop 3 · project folders (the plinth bricks) ════════
  function scFolder(K, x, y, w, h, o = {}) {
    const tab = w * 0.38, fill = o.fill || '#E9D9B4';
    K.beginPath(); K.moveTo(x, y + 12); K.lineTo(x, y + h); K.lineTo(x + w, y + h); K.lineTo(x + w, y + 12);
    K.lineTo(x + tab + 14, y + 12); K.lineTo(x + tab, y); K.lineTo(x + 8, y); K.closePath();
    K.fillStyle = fill; K.fill(); K.lineWidth = 3; K.strokeStyle = C.ink; K.lineJoin = 'round'; K.stroke();
    line(K, x + 4, y + 20, x + w - 4, y + 20, 'rgba(25,22,20,0.35)', 2);
    if (o.label) text(K, o.label, x + w / 2, y + h - 10, { font: F.mono, weight: 700, size: 18, color: o.labelCol || C.ink });
  }
  function scBrick(K, i, t) {
    const d = t - LAND[i];
    if (d < 0) return;
    const sq = ring(d, 4, 9) * 0.12, x = BRICK_X[i], y = BASE_L;
    scXf([K], x + BRICK_W / 2, y + BRICK_H, 1 + sq, 1 - sq, 0, () => {
      const name = i === 0 && t >= T_FABLE ? 'FABLE' : i === 2 && t >= T_55 ? 'OPUS 5.5' : `job_0${i + 1}`;
      const hot = i === 0 && t >= T_FABLE, nav = i === 2 && t >= T_55;
      const flip = i === 0 ? t - T_FABLE : i === 2 ? t - T_55 : -1;
      const fs = flip >= 0 && flip < 0.2 ? Math.abs(Math.cos(Math.PI * flip / 0.2)) : 1;
      scXf([K], 0, -BRICK_H / 2, 1, Math.max(0.05, fs), 0, () =>
        scFolder(K, -BRICK_W / 2, -BRICK_H / 2, BRICK_W, BRICK_H, { label: name, fill: hot ? C.red : nav ? THEME.ink2 : '#E9D9B4', labelCol: hot || nav ? '#FFFDF9' : C.ink }));
    });
  }
  function scBrickRow(T, K, t) {
    if (t >= LAND[0]) fillRR(T, BRICK_X[0] + 8, BASE_L + 10, BRICK_X[3] + BRICK_W - BRICK_X[0], BRICK_H, 6, C.k30);
    for (let i = 0; i < 4; i++) scBrick(K, i, t);
    line(K, BX0 + 8, BASE_L + BRICK_H + 2, BX1 - 8, BASE_L + BRICK_H + 2, C.ink, 4);
  }
  // folders flying from the tray to the plinth (scene coords)
  function scFoldPath(i, u) {
    const x0 = TRAY_X - 40 + i * 26, y0 = TRAY_Y - 120;
    const x1 = WX + BRICK_X[i] + BRICK_W / 2, y1 = WY + BASE_L + BRICK_H / 2;
    return [lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(Math.PI * u) * 260, lerp(-20, 0, u) + Math.sin(Math.PI * u) * 200];
  }
  function scFlyFolders(T, K, t) {
    for (let i = 0; i < 4; i++) {
      const u = (t - (LAND[i] - FLY)) / FLY;
      if (u < 0 || u >= 1) continue;
      const e = E.inOutCubic(u), [x, y, r] = scFoldPath(i, e);
      X([T, K], x, y, lerp(0.9, 1, e), r, () => {
        fillRR(T, -BRICK_W / 2 + 10, -BRICK_H / 2 + 14, BRICK_W, BRICK_H, 6, C.k30);
        scFolder(K, -BRICK_W / 2, -BRICK_H / 2, BRICK_W, BRICK_H, { label: `job_0${i + 1}` });
      });
      speedLines(K, x, y, Math.atan2(scFoldPath(i, e)[1] - scFoldPath(i, Math.max(0, e - 0.1))[1], scFoldPath(i, e)[0] - scFoldPath(i, Math.max(0, e - 0.1))[0]), 0.6, { n: 3, len: 70, gap: 16, lw: 4, seed: i });
    }
  }

  // ════════ prop 4 · the two score towers ════════
  function scBrickPattern(K, x, y, w, h, col) {
    K.save(); rr(K, x, y, w, h, 0); K.clip();
    for (let r = 0; r * 30 < h + 30; r++) {
      const yy = y + h - r * 30;
      line(K, x, yy, x + w, yy, col, 2.5);
      for (let c = (r % 2) * 0.5; c < 3; c++) line(K, x + c * (w / 2.5), yy, x + c * (w / 2.5), yy - 30, col, 2.5);
    }
    K.restore();
  }
  function scFableTower(T, K, t) {
    const h = scFableH(t);
    if (t < T_41 - 0.01) return;
    const top = scPctY(h) - scBump(t), sway = scSway(t), x = FX - COLW / 2;
    K.save(); T.save(); K.translate(sway * 0.5, 0); T.translate(sway * 0.5, 0);
    fillRR(T, x + 12, top + 10, COLW, BASE_L - top, 6, C.k40);
    fillRR(K, x, top, COLW, BASE_L - top, 8, C.red);
    scBrickPattern(K, x, top, COLW, BASE_L - top, 'rgba(25,22,20,0.28)');
    strokeRR(K, x, top, COLW, BASE_L - top, 8, C.ink, 4);
    if (BASE_L - top > 80) scRollNum(K, Math.min(h, 41.3), FX, top + 70, { size: 54, vel: scVel(scFableH, t) });
    K.restore(); T.restore();
    // speed lines while it shoots up
    const v = scVel(scFableH, t);
    if (v > 25) speedLines(K, FX, top + 60, -Math.PI / 2, clamp(v / 120), { n: 4, len: 120, gap: 40, lw: 5, seed: 4 });
  }
  function scOpusTower(T, K, t) {
    const h = scOpusH(t);
    if (t < T_21 - 0.01) return;
    const top = scPctY(h), x = OX - COLW / 2, cap = Math.min(64, BASE_L - top);
    fillRR(T, x, top, COLW, BASE_L - top, 6, '#00FF00');
    strokeRR(K, x, top, COLW, BASE_L - top, 8, C.ink, 4);
    fillRR(K, x, top, COLW, cap, 8, THEME.ink2); strokeRR(K, x, top, COLW, cap, 8, C.ink, 4);
    if (cap > 40) scRollNum(K, Math.min(h, 21.3), OX, top + 48, { size: 44, vel: scVel(scOpusH, t) });
    const v = scVel(scOpusH, t);
    if (v > 20) speedLines(K, OX, top + 60, -Math.PI / 2, clamp(v / 100), { n: 3, len: 100, gap: 40, lw: 5, col: THEME.ink2, seed: 6 });
  }
  function scLevelLine(K, t, t0, pct, col, label, side) {
    const u = E.outCubic(P(t, t0, 0.35));
    if (u <= 0) return;
    const y = scPctY(pct), x0 = BX0 + 60, x1 = lerp(x0, BX1 - 14, u);
    scDash(K, x0, y, x1, y, col, 3, [12, 8], -t * 40);
    const lx = side > 0 ? BX1 - 70 : BX0 + 120;
    scAlpha([K], clamp((u - 0.5) * 2), () => {
      fillRR(K, lx - 52, y - 40, 104, 34, 8, col);
      text(K, label, lx, y - 14, { font: F.voice, size: 22, color: '#FFFDF9' });
    });
  }
  // the ghost copy of the OPUS tower that stacks on top of it on "nearly"
  function scGhost(T, K, t) {
    const d = t - T_GHOST;
    if (d < -0.2) return;
    const fall = d < 0 ? Math.pow(-d / 0.2, 2) * 520 : 0, sq = d >= 0 ? ring(d, 4, 9) * 0.06 : 0;
    const top = scPctY(42.6) - fall, bot = scPctY(21.3) - fall, x = OX - COLW / 2;
    const exitA = 1 - clamp((t - (T_SETTLE - 0.1)) / 0.3) * 0.5;
    scAlpha([K], exitA, () => scXf([K], OX, bot, 1 + sq, 1 - sq, 0, () => {
      const h = bot - top;
      K.save(); rr(K, -COLW / 2, -h, COLW, h, 8); K.clip();
      for (let k = -10; k < 20; k++) line(K, -COLW / 2 + k * 22, 0, -COLW / 2 + k * 22 + h * 0.6, -h, 'rgba(30,42,68,0.35)', 3);
      K.restore();
      K.save(); K.setLineDash([12, 9]); K.lineDashOffset = -t * 30; strokeRR(K, -COLW / 2, -h, COLW, h, 8, THEME.ink2, 4); K.restore();
      text(K, '× 2', 0, -h + 52, { font: F.anton, size: 56, color: THEME.ink2 });
    }));
    // nearly: a small gap bracket between 41.3 and 42.6
    const bu = E.outCubic(P(t, T_GHOST + 0.15, 0.3));
    if (bu > 0) {
      const y0 = scPctY(41.3), y1 = scPctY(42.6), bx = x + COLW + 18;
      line(K, bx, y0, bx, lerp(y0, y1, bu), C.ink, 3); line(K, bx - 8, y0, bx + 8, y0, C.ink, 3);
      if (bu > 0.9) line(K, bx - 8, y1, bx + 8, y1, C.ink, 3);
    }
  }
  function scWall(T, K, t, e) {
    const w = BX1 - BX0, h = BY1 - BY0;
    fillRR(T, BX0 + 16, BY0 + 18, w, h, 22, C.k30);
    fillRR(T, BX0, BY0, w, h, 22, '#FFFFFF');
    strokeRR(K, BX0, BY0, w, h, 22, C.ink, 4);
    strokeRR(K, BX0 + 10, BY0 + 10, w - 20, h - 20, 16, HAIR, 2);
    scGrid(K, t);
    scRuler(K, t);
    scCursors(K, t);
    scLanes(K, t);
    scBrickRow(T, K, t);
    scOpusTower(T, K, t);
    scFableTower(T, K, t);
    scLevelLine(K, t, T_PCT, 41.3, C.red, '41.3%', 1);
    scLevelLine(K, t, T_21 + 0.35, 21.3, THEME.ink2, '21.3%', 1);
    if (t >= T_NEARLY - 0.25) scGhost(T, K, t);
    scCeiling(T, K, t);
    text(K, '// real remote-work projects', BX0 + 70, BY1 - 2 + 0, { font: F.mono, weight: 500, size: 18, color: '#8a8076', align: 'left' });
  }

  // ════════ prop 5 · the filing tray of REMOTE-WORK PROJECTS ════════
  function scTray(T, K, t, e) {
    const left = LAND.filter(L => t < L - FLY).length, w = 290, h = 150;
    for (let i = 0; i < left; i++) {
      const R = rng(i * 7 + 3), bob = Math.sin(t * 4 + i) * 3;
      scXf([K], -95 + i * 60, -h / 2 - 34 + bob, 1, 1, (R() - 0.5) * 16, () => scFolder(K, -55, -40, 110, 80, { fill: i % 2 ? '#E9D9B4' : '#F3E3A6' }));
    }
    fillRR(T, -w / 2 + 12, -h / 2 + 14, w, h, 18, C.k40);
    fillRR(K, -w / 2, -h / 2, w, h, 18, '#FFFDF9'); strokeRR(K, -w / 2, -h / 2, w, h, 18, C.ink, 4);
    fillRR(K, -w / 2, -h / 2, w, 18, 8, FB_DARK);
    text(K, 'PROJECTS', 0, 22, { font: F.anton, size: 54, color: e.newest ? C.red : C.ink, ls: 2 });
    text(K, '// remote-work · real', 0, 58, { font: F.mono, weight: 500, size: 18, color: '#8a8076' });
    text(K, `${left}/4`, w / 2 - 34, -h / 2 + 50, { font: F.mono, weight: 700, size: 20, color: C.ink });
  }

  // ════════ the machines riding the towers ════════
  function scUnitAt(t) {
    const d = t - T_FABLE, baseY = WY + BASE_L - UNIT_OFF + 2;
    if (d < -0.22) return null;
    if (d < 0) return { x: FX + WX, y: baseY - Math.pow(-d / 0.22, 2) * 820, sq: 0 };
    const y = t < T_41 ? baseY : Math.min(baseY, scFableTop(t) - UNIT_OFF);
    return { x: WX + FX + scSway(t), y, sq: ring(d, 4, 10) * 0.1 + (t > T_DOUBLE + 0.1 ? ring(t - T_DOUBLE - 0.1, 5, 9) * 0.08 : 0) };
  }
  function scUnitDraw(T, K, t) {
    const u = scUnitAt(t);
    if (!u) return;
    if (t - T_FABLE >= 0 && t - T_FABLE < 0.5) { puff(T, u.x - 150, u.y + 140, t - T_FABLE, 0.7, -1); puff(T, u.x + 150, u.y + 140, t - T_FABLE, 0.7, 1); }
    const dial = springTo(t, [[-1e9, 1], [T_41, 3], [T_DOUBLE, 4]], 2.6, 0.35);
    scXf([T, K], u.x, u.y + 130 * UNIT_S, UNIT_S * (1 + u.sq), UNIT_S * (1 - u.sq), 0, () =>
      scXf([T, K], 0, -130, 1, 1, 0, () => fbUnit(T, K, t, { dial, hot: t >= T_41, fan: t >= T_41 ? 2 : 1, lamp: t >= T_41 ? 1 : undefined })));
  }
  function scOpusAt(t) {
    const d = t - T_OPUS, baseY = WY + BASE_L - OPUS_OFF;
    if (d < 0) return null;
    const p = pop(d, 2.3, 0.6), y = t < T_21 ? baseY : Math.min(baseY, scOpusTop(t) - OPUS_OFF);
    return { x: WX + OX + (1 - p) * 520, y, r: (1 - clamp(p)) * 14 };
  }
  function scOpusDraw(T, K, t) {
    const o = scOpusAt(t);
    if (!o) return;
    X([T, K], o.x, o.y, OPUS_S, o.r, () => fbOpus(T, K, t, { spin: t >= T_55 ? 1.2 : 0.3, hot: t >= T_OPUS && t < T_21 + 0.6 }));
  }
  function scBonkFx(T, K, t) {
    const d = t - T_DOUBLE - 0.1;
    if (d < 0 || d > 0.8) return;
    const x = WX + FX, y = WY + BEAM_Y1 + 4;
    burst(K, x, y, d, { n: 12, r0: 40, r1: 150, color: C.ink, lw: 6, dur: 0.35 });
    shock(K, x, y, d, { r: 170, color: C.red, lw: 6, dur: 0.4 });
    glow(T, x, y, 260, 160, 0.8 * Math.exp(-d * 4));
    for (let i = 0; i < 3; i++) {
      const a = -Math.PI / 2 + (i - 1) * 0.9 + d * 4, r = 90 + d * 60;
      scAlpha([K], 1 - d / 0.8, () => sparkle4(K, x + Math.cos(a) * r, y + 40 + Math.sin(a) * r * 0.4, 18, i === 1 ? C.red : C.ink));
    }
  }
  // ════════ prop 6 · the live scoreboard (mirrors the towers, right column) ════════
  const SB_W = 300, SB_H = 250;
  function scBoardRow(K, y, name, v, col, t, t0, lead) {
    const on = t >= t0, w = SB_W - 60, fill = clamp(v / 50) * w;
    text(K, name, -SB_W / 2 + 30, y - 12, { font: F.voice, size: 24, color: on ? col : '#8a8076', align: 'left', ls: 1 });
    text(K, on ? v.toFixed(1) + '%' : '--.-%', SB_W / 2 - 30, y - 12, { font: F.mono, weight: 700, size: 24, color: on ? C.ink : '#CFCBC2', align: 'right' });
    fillRR(K, -SB_W / 2 + 30, y, w, 22, 6, '#F3F1EC'); strokeRR(K, -SB_W / 2 + 30, y, w, 22, 6, C.ink, 2.5);
    if (fill > 2) fillRR(K, -SB_W / 2 + 30, y, fill, 22, 6, col);
    for (let k = 1; k < 5; k++) line(K, -SB_W / 2 + 30 + k * w / 5, y + 2, -SB_W / 2 + 30 + k * w / 5, y + 20, 'rgba(25,22,20,0.25)', 2);
    if (lead && on) {
      const bl = Math.sin(t * 10) > 0;
      fillRR(K, -SB_W / 2 + 30 + fill - 12, y - 6, 24, 34, 6, bl ? C.red : '#FFFDF9'); strokeRR(K, -SB_W / 2 + 30 + fill - 12, y - 6, 24, 34, 6, C.ink, 2.5);
    }
  }
  function scBoardSpark(K, t) {
    const x0 = -SB_W / 2 + 30, y0 = SB_H / 2 - 34, w = SB_W - 60;
    K.save(); K.lineWidth = 3; K.strokeStyle = C.red; K.beginPath();
    for (let i = 0; i <= 24; i++) {
      const tt = t - (24 - i) * 0.08, v = scFableH(tt) / 50;
      const x = x0 + i * w / 24, y = y0 - v * 30 + Math.sin(tt * 9 + i) * 1.5;
      if (i) K.lineTo(x, y); else K.moveTo(x, y);
    }
    K.stroke(); K.restore();
    liveDot(K, x0 + w + 4, y0 - scFableH(t) / 50 * 30, 6, t);
  }
  function scBoard(T, K, t, e) {
    fillRR(T, -SB_W / 2 + 12, -SB_H / 2 + 14, SB_W, SB_H, 20, C.k40);
    fillRR(K, -SB_W / 2, -SB_H / 2, SB_W, SB_H, 20, '#FFFDF9'); strokeRR(K, -SB_W / 2, -SB_H / 2, SB_W, SB_H, 20, C.ink, 4);
    fillRR(K, -SB_W / 2, -SB_H / 2, SB_W, 48, 20, FB_DARK); fillRR(K, -SB_W / 2, -SB_H / 2 + 28, SB_W, 20, 0, FB_DARK);
    text(K, 'LIVE SCOREBOARD', -10, -SB_H / 2 + 33, { font: F.voice, size: 22, color: '#FFFDF9', ls: 2 });
    liveDot(K, SB_W / 2 - 28, -SB_H / 2 + 25, 7, t);
    scBoardRow(K, -38, 'FABLE 5.2', Math.min(scFableH(t), 41.3), C.red, t, T_41, t >= T_PCT);
    scBoardRow(K, 30, 'OPUS 5.5', Math.min(scOpusH(t), 21.3), THEME.ink2, t, T_21, false);
    scBoardSpark(K, t);
  }
  function scDoubleStamp(T, K, t, e) {
    stamp(K, T, '×2', 0, 0, t - T_DOUBLE, { size: 150, rot: -10, sub: 'NEARLY DOUBLE' });
    impact(T, K, 0, 0, t - T_DOUBLE - 0.08, 0.9, 5);
  }

  // ── the stage ──
  const ST = buildStage([
    { id: 'speedo', carry: true, x: 790, y: 640, s: 0.7, moves: [[T_PART, { x: 870, y: 610, s: 0.5 }]], draw: scSpeedoEl, focus: [0, 0] },
    { id: 'wall', t: T_SCORES, x: WX, y: WY, enter: 'drop', idle: 0, nudge: 0, draw: scWall, gain: 0 },
    { id: 'tray', t: T_REAL, x: TRAY_X, y: TRAY_Y, s: 0.95, enter: 'slide', from: 1, exit: T_FABLE - 0.12, exitMode: 'right', draw: scTray },
    { id: 'board', t: T_FABLE + 0.12, x: 845, y: 905, s: 0.95, enter: 'slide', from: 1, sfx: null, draw: scBoard },
    { id: 'x2', t: T_DOUBLE, x: 820, y: 900, enter: 'none', idle: 0, sfx: null, draw: scDoubleStamp },
  ], {
    focus: [
      [T_RUMB, T_SCORES - 0.05, [WX, 600]],
      [T_PULLS, T_REAL - 0.05, [WX + BX0 + 40, WY + scPctY(30)]],
      [T_REMOTE, T_FABLE - 0.05, [WX, WY + BASE_L]],
      [T_FABLE, T_OPUS - 0.05, t => { const u = scUnitAt(t); return u ? [u.x, u.y] : [WX + FX, 1060]; }],
      [T_OPUS, T_NEARLY - 0.05, t => { const o = scOpusAt(t); return o ? [o.x, o.y] : [WX + OX, 1150]; }],
      [T_NEARLY, T_DOUBLE - 0.03, t => [WX + OX, WY + scPctY(36)]],
    ],
  });
  kick(T_SCORES + 0.02, 0.6, 0.6);
  kick(T_DOUBLE + 0.1, 1.0, 1.0);
  cue(T_SPEED, 'swoosh', -8);
  cue(T_EASY, 'pop', -4);
  cue(T_PART, 'whoosh', -6);
  cue(T_RUMB, 'riser', -10);
  cue(T_PULLS, 'tick', -5);
  cue(LAND[0], 'thud', -7);
  cue(LAND[3], 'thud', -6);
  cue(T_FABLE, 'thud', -3);
  cue(T_41, 'swoosh', -4);
  cue(T_PCT + 0.1, 'tick', -6);
  cue(T_OPUS, 'pop', -6);
  cue(T_21, 'swoosh', -5);
  cue(T_GHOST, 'thud', -6);
  cue(T_DOUBLE, 'stamp');
  cue(T_DOUBLE + 0.1, 'impact', -3);

  const MOODS = [
    ['shrug', T_EASY - 0.05, T_PART + 0.75],
    ['lean', T_SCORES + 0.05, T_SCORES + 0.9],
    ['nod', T_PROJ, T_PROJ + 0.6],
    ['shock', T_41 + 0.12, T_41 + 0.85],
    ['no', T_21 + 0.1, T_21 + 0.6],
    ['celebrate', T_DOUBLE + 0.08, T_SETTLE - 0.05],
  ];

  SC.scores = {
    label: '// 03 — scores',
    readout: t => t < T_SCORES ? { k: 'SPEED', v: '+30%', hot: false }
      : t < T_41 ? { k: 'REMOTE LABOR', v: '—', hot: false }
      : t < T_DOUBLE ? { k: 'FABLE', v: Math.min(scFableH(t), 41.3).toFixed(1) + '%', hot: true }
      : { k: 'VS OPUS', v: '×2', hot: true },
    cam: t => stageCam(t, ST, { release: T_SETTLE }),
    draw: (T, K, t) => {
      scWallShadow(T, t);
      moodFx(T, K, t, MOODS);
      ST.draw(T, K, t);
      scShoveFx(T, K, t);
      scDustFall(T, K, t);
      scFlyFolders(T, K, t);
      scOpusDraw(T, K, t);
      scUnitDraw(T, K, t);
      scBonkFx(T, K, t);
    },
    guy: t => act(t, mood(t, MOODS, { focus: t => ST.focus(t) })),
  };
})();
