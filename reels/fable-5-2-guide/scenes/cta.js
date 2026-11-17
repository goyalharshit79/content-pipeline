// ═════════════ 09 · CTA  [FB_CUT.cta → end] · "spend it, then comment FABLE" ═════════════
// "Spend your Fable time before the sixteenth. Comment FABLE and I'll send you the full setup."
// The shutter wipe (timeline.js) opens on the rental counter's last word: the RETURN BY 16 NOV tag.
//   Spend     → the rental tag swings in BIG on its nail; a flip calendar (NOV) starts flipping days toward 16
//   Fable time→ a FABLE TIME bar under the calendar starts draining
//   sixteenth → the calendar lands on 16 (accent, impact, kick) and DUE stamps onto the tag
//   Comment   → the tag shrinks to the top-right corner (still swinging), the calendar flies off, the comment sheet rises
//   FABLE     → FABLE types into the composer, Post presses (kick), a big FABLE pill slams, FABLE replies + notifications stack
//   send/setup→ a DM springs out of the presenter's hand: "sent you the full setup" with three setup rows ticking in
//              (/advisor fable · effort: LOW first · return by 16 NOV: facts from the hand-off only)
//   last beat → thumbs-up + wink, held to the end while notifications keep arriving. No comment counter (no invented numbers).
// Comment-sheet beat adapted from the starter, rewritten with this reel's props.
(() => {
  const S0 = FB_CUT.cta, S1 = DUR_END();
  const T_SPEND = wi(212), T_FABLE = wi(214), T_SIX = wi(218), T_COMMENT = wi(219);
  const kwI = wordIndex(KEYWORD, T_COMMENT - 0.1);
  const T_TYPE = kwI >= 0 ? WORDS[kwI].s - 0.05 : T_COMMENT + 0.25;
  const T_SEND = Math.max(T_TYPE + KEYWORD.length / 16 + 0.1, kwI >= 0 ? WORDS[kwI].e + 0.06 : T_TYPE + 0.6);
  const T_DM = Math.max(T_SEND + 0.42, cueAny(['send', 'setup'], T_SEND, T_SEND + 0.6));
  const T_THUMB = Math.max(T_DM + 0.55, VO_END - 0.4);
  const T_DUE = T_SIX + 0.16, T_FOLD = T_COMMENT - 0.2, T_SHEET = T_COMMENT - 0.16;
  const DAYS = [10, 11, 12, 13, 14, 15, 16];
  const T_FLIPS = DAYS.slice(1).map((_, i) => lerp(T_SPEND + 0.08, T_SIX, (i + 1) / (DAYS.length - 1)));
  const SETUP = ['/advisor fable', 'effort: LOW first', 'return by 16 NOV'];
  const T_ROWS = SETUP.map((_, k) => T_DM + 0.6 + k * 0.38);
  const SHEET = { x: 90, y: 560, w: 900 }, BIG = { x: 540, y: 1075 }, DM = { x: 70, y: 1190, w: 540 };
  const TAG_A = { x: 290, y: 510, s: 1.8, r: 0 }, TAG_B = { x: 925, y: 395, s: 0.62, r: 0 };
  const CAL = { x: 770, y: 790, w: 340, h: 440 };
  const REPLIES = [0, 1, 2, 3, 4, 5].map(k => T_SEND + 0.32 + k * 0.3).filter(x => x < S1 - 0.2);
  const TOASTS = [...Array(Math.max(2, Math.min(9, Math.floor((S1 - T_SEND - 0.1) / 0.38))))].map((_, k) => ({ t: T_SEND + 0.16 + k * 0.38, title: KEYWORD, glyph: k % 2 ? 'mail' : 'bell', time: `${k + 1}s` }));

  // ── sound + camera ──
  cue(T_FLIPS[0], 'tick', -6); cue(T_FLIPS[3], 'tick', -8);
  cue(T_SIX + 0.02, 'impact', -3); kick(T_SIX + 0.04, 0.9, 0.7);
  cue(T_DUE, 'stamp', -2);
  cue(T_SHEET, 'swoosh', -6);
  cue(T_TYPE, 'type', -8); cue(T_TYPE + KEYWORD.length / 32, 'type', -9);
  cue(T_SEND, 'click', 0); cue(T_SEND + 0.05, 'pop', -2); kick(T_SEND + 0.04, 0.6, 0.45);
  cue(T_DM, 'pop', -4); cue(T_THUMB, 'shimmer', -6);

  // ═══ the rental tag returns ═══
  const cxTagG = t => springObj(t, [[-1e9, TAG_A], [T_FOLD, TAG_B]], 2.0, 0.55);
  function cxNail(K, T, x, y, s) {
    circle(T, x + 4, y + 5, 14 * s, C.k45);
    circle(K, x, y, 14 * s, '#8a8076', C.ink, 3);
    circle(K, x - 4 * s, y - 4 * s, 4 * s, '#DAD7CF');
  }
  function cxTagSwing(t) {
    return pendulum(t - S0 - 0.02, 24, 1.1, 1.6) + pendulum(t - T_DUE, 9, 2, 3) + pendulum(t - T_FOLD - 0.2, 14, 1.4, 2) + Math.sin(t * 1.8) * 3;
  }
  function cxTagDraw(T, K, t) {
    const g = cxTagG(t), a = clamp(pop(t - S0 - 0.02, 2.4, 0.5), 0, 1.25);
    if (a <= 0) return;
    cxNail(K, T, g.x, g.y, g.s);
    X([T, K], g.x, g.y, g.s * a, 0, () => fbTag(T, K, t, { swing: cxTagSwing(t), stamp: t >= T_DUE ? Math.max(1e-4, t - T_DUE) : 0 }));
    if (t > T_DUE && t < T_DUE + 0.8) impact(T, K, g.x + 40 * g.s, g.y + 200 * g.s, t - T_DUE, 0.7 * g.s / 1.55, 5);
  }

  // ═══ flip calendar: NOV, days flip to 16 ═══
  function cxDayAt(t) { let k = 0; for (const tf of T_FLIPS) if (t >= tf) k++; return k; }
  function cxRings(K, x, w, y) { for (const rx of [x + w * 0.28, x + w * 0.72]) { fillRR(K, rx - 9, y - 22, 18, 44, 9, '#DAD7CF'); strokeRR(K, rx - 9, y - 22, 18, 44, 9, C.ink, 3); } }
  function cxDigits(K, n, cx, cy, hot) { text(K, String(n), cx, cy + 74, { font: F.anton, size: 210, color: hot ? C.red : C.ink }); }
  function cxHalf(K, x, y, w, h, top, fn) { K.save(); K.beginPath(); K.rect(x, top ? y : y + h / 2, w, h / 2); K.clip(); fn(); K.restore(); }
  function cxFlipFace(K, t, x, y, w, h) {
    const k = cxDayAt(t), cur = DAYS[k], prev = DAYS[Math.max(0, k - 1)], cx = x + w / 2, cy = y + h / 2;
    const tf = k ? T_FLIPS[k - 1] : -1e9, p = clamp((t - tf) / 0.14), hot = k === DAYS.length - 1;
    fillRR(K, x, y, w, h, 14, '#FFFDF9');
    cxHalf(K, x, y, w, h, true, () => cxDigits(K, cur, cx, cy, hot));          // new top
    cxHalf(K, x, y, w, h, false, () => cxDigits(K, p < 0.5 ? prev : cur, cx, cy, hot && p >= 0.5)); // old bottom until the flap passes
    if (p > 0 && p < 1) {                                                         // the flap
      const top = p < 0.5, sy = top ? 1 - p * 2 : p * 2 - 1;
      K.save(); K.translate(0, cy); K.scale(1, Math.max(0.02, sy)); K.translate(0, -cy);
      cxHalf(K, x, y, w, h, top, () => { fillRR(K, x, y, w, h, 14, '#F3F1EC'); cxDigits(K, top ? prev : cur, cx, cy, hot); });
      K.restore();
    }
    line(K, x, cy, x + w, cy, C.ink, 3);
  }
  function cxTimeBar(K, x, y, w, t) {
    const f = lerp(1, 0.1, E.inOutCubic(P(t, T_FABLE, T_SIX - T_FABLE + 0.1)));
    text(K, 'FABLE TIME', x, y - 10, { font: F.voice, size: 22, color: C.ink, align: 'left', ls: 2 });
    fillRR(K, x, y, w, 28, 8, '#E6E3DC'); strokeRR(K, x, y, w, 28, 8, C.ink, 3);
    fillRR(K, x + 3, y + 3, (w - 6) * f, 22, 6, f < 0.3 ? C.red : FB_DARK);
    if (t > T_FABLE && t < T_SIX + 0.4) for (let k = 0; k < 3; k++) { const ph = (t * 2.4 + k / 3) % 1; circle(K, x + (w - 6) * f - ph * 40, y + 14, 3, '#FFFDF9'); }
  }
  // each flip tears the old page off: it flutters down past the counter
  function cxTornPage(T, K, t, tf, day, k) {
    const d = t - tf; if (d < 0 || d > 1.1) return;
    const R = rng(31 + k), f = gravityFall(t, tf, 420 + R() * 260, -320 - R() * 160, 300 + R() * 300, 4200);
    const x = CAL.x + 120 + f.dx, y = CAL.y + 120 + f.dy, sway = Math.sin(d * 9 + k) * 14;
    X([T, K], x + sway, y, 0.5, f.r, () => {
      fillRR(T, -98, -64, 200, 140, 12, C.k30);
      fillRR(K, -108, -74, 216, 148, 12, '#FFFDF9'); strokeRR(K, -108, -74, 216, 148, 12, C.ink, 3);
      K.beginPath(); for (let i = 0; i <= 12; i++) K.lineTo(-108 + i * 18, -74 + (i % 2 ? 7 : 0)); K.lineWidth = 3; K.strokeStyle = C.ink; K.stroke();
      text(K, String(day), 0, 46, { font: F.anton, size: 120, color: '#8a8076' });
    });
  }
  function cxTornPages(T, K, t) {
    T_FLIPS.forEach((tf, k) => cxTornPage(T, K, t, tf, DAYS[k], k));
  }
  function cxCalendar(T, K, t) {
    const a = clamp(pop(t - S0 - 0.12, 2.6, 0.5), 0, 1.25); if (a <= 0) return;
    const out = 0, gone = t > T_FOLD ? 1 - E.inBack(clamp((t - T_FOLD) / 0.26)) : 1; if (gone <= 0.01) return;
    const { x: cx, y: cy, w, h } = CAL, landed = t >= T_SIX;
    const jolt = landed ? ring(t - T_SIX, 5, 9) * 8 : 0;
    X([T, K], cx, cy + out, a * gone * 1.12, -3 + jolt + Math.sin(t * 2) * 1.2, () => {
      const x = -w / 2, y = -h / 2;
      fillRR(T, x + 14, y + 16, w, h, 22, C.k45);
      fillRR(K, x, y, w, h, 22, '#FFFDF9'); strokeRR(K, x, y, w, h, 22, landed ? C.red : C.ink, landed ? 6 : 4);
      K.save(); rr(K, x, y, w, 86, 22); K.clip(); K.fillStyle = C.red; K.fillRect(x, y, w, 86); K.restore();
      line(K, x, y + 86, x + w, y + 86, C.ink, 4);
      text(K, 'NOV', 0, y + 64, { font: F.anton, size: 56, color: '#FFFDF9', ls: 6 });
      cxRings(K, x, w, y);
      cxFlipFace(K, t, x + 24, y + 104, w - 48, 230);
      cxTimeBar(K, x + 26, y + h - 50, w - 52, t);
    });
    if (landed && t < T_SIX + 0.8) impact(T, K, cx, cy, t - T_SIX, 0.9, 7);
  }

  // ═══ comment sheet + big FABLE pill + notifications ═══
  const cxSheetY = t => SHEET.y + (1 - clamp(pop(t - T_SHEET, 2.0, 0.64), 0, 1.2)) * 1400;
  // ── this reel's own comment sheet: header, scrolling rows (skeletons → your FABLE → FABLE replies), composer ──
  const SH = { head: 84, row: 84, rows: 3, inp: 104 };
  const cxSheetH = () => SH.head + SH.rows * SH.row + SH.inp;
  function cxKwPill(K, x, y, lit, k = 1) {
    const f = { font: F.grot, weight: 700, size: 28, ls: 3 }, pw = measure(K, KEYWORD, f) + 36, ph = 44;
    X([K], x + pw / 2, y, k, 0, () => {
      fillRR(K, -pw / 2, -ph / 2, pw, ph, ph / 2, lit ? C.red : '#FFFFFF');
      strokeRR(K, -pw / 2, -ph / 2, pw, ph, ph / 2, C.red, 3);
      text(K, KEYWORD, 0, 10, Object.assign({ color: lit ? '#FFFFFF' : C.red }, f));
    });
    return pw;
  }
  function cxSheetItems() {
    const it = [{ skel: [300, 190] }, { skel: [220, 330] }, { you: true, t0: T_SEND }];
    REPLIES.forEach((rt, k) => it.push({ t0: rt, bg: k % 2 ? '#E6E3DC' : '#DAD7CF' }));
    return it;
  }
  function cxSheetScroll(items, t) {
    return items.reduce((a, it, k) => a + (k >= SH.rows && it.t0 !== undefined ? E.inOutCubic(P(t, it.t0, 0.24)) : 0), 0);
  }
  function cxSheetRow(K, it, x, ry, w, t) {
    const op = it.t0 === undefined ? 1 : E.outCubic(clamp((t - it.t0) / 0.2)), dy = (1 - op) * 22, cy = ry + SH.row / 2 + dy;
    K.save(); K.globalAlpha *= op;
    if (it.skel) {
      circle(K, x + 56, cy, 25, '#E6E3DC');
      fillRR(K, x + 100, ry + 22 + dy, 120, 14, 7, '#E6E3DC');
      fillRR(K, x + 100, ry + 46 + dy, it.skel[0], 16, 8, '#DAD7CF');
    } else if (it.you) {
      const fl = Math.max(0, 1 - (t - it.t0) / 0.5);
      if (fl > 0) fillRR(K, x + 12, ry + 4, w - 24, SH.row - 8, 16, accentA(0.14 * fl));
      avatar(K, x + 56, cy, 25, { fill: C.ink });
      const pw = cxKwPill(K, x + 100, cy, true, 1 + 0.08 * ring(t - it.t0, 3, 7));
      text(K, uiText('you'), x + 118 + pw, cy + 8, { font: F.mono, weight: 500, size: 22, color: '#8a8076', align: 'left' });
    } else {
      circle(K, x + 56, cy, 25, it.bg);
      cxKwPill(K, x + 100, cy, false);
    }
    K.restore();
  }
  function cxComposer(K, x, y, w, t) {
    const iy = y + cxSheetH() - SH.inp, postF = { font: F.grot, weight: 700, size: 29 }, POST = uiText('post');
    const postW = Math.max(74, measure(K, POST, postF)), fx = x + 100, fw = w - 176 - postW, fy = iy + 20, fh = 64;
    line(K, x, iy, x + w, iy, HAIR, 2, 'butt');
    avatar(K, x + 56, iy + 52, 25, { fill: C.ink });
    const typing = t >= T_TYPE && t < T_SEND, typed = t < T_SEND ? typedStr(KEYWORD, t, T_TYPE, 16) : '';
    fillRR(K, fx, fy, fw, fh, 32, '#FFFFFF'); strokeRR(K, fx, fy, fw, fh, 32, typing ? C.ink : HAIR, 3);
    if (!typed) text(K, uiText('addComment'), fx + 28, fy + 42, { font: F.grot, weight: 500, size: 28, color: '#b3b0a8', align: 'left' });
    else {
      const cf = { font: F.grot, weight: 700, size: 30, ls: 3 }, cw = measure(K, typed, cf) + 32;
      strokeRR(K, fx + 14, fy + fh / 2 - 23, cw, 46, 12, C.red, 3);
      text(K, typed, fx + 30, fy + fh / 2 + 11, Object.assign({ color: C.red, align: 'left' }, cf));
      caretAt(K, fx + 20 + cw, fy + 45, 34, t, C.ink);
    }
    const press = win(t, T_SEND - 0.06, T_SEND + 0.04, 0.04, 0.12), ready = typed.length === KEYWORD.length || t >= T_SEND;
    X([K], x + w - 38 - postW / 2, fy + fh / 2, 1 - press * 0.15, 0, () => text(K, POST, 0, 10, Object.assign({}, postF, { color: ready ? C.red : '#C9C5BC' })));
    if (t >= T_SEND) shock(K, x + w - 38 - postW / 2, fy + fh / 2, t - T_SEND, { r: 70, color: C.red, lw: 5, dur: 0.35 });
  }
  function cxSheet(T, K, x, y, w, t) {
    const h = cxSheetH(), items = cxSheetItems(), scr = cxSheetScroll(items, t);
    uiCard(T, K, x, y, w, h, { r: 30 });
    fillRR(K, x + w / 2 - 36, y + 14, 72, 7, 3.5, '#DAD7CF');
    text(K, uiText('comments'), x + w / 2, y + 62, { font: F.grot, weight: 700, size: 30, color: C.ink });
    line(K, x, y + SH.head, x + w, y + SH.head, HAIR, 2, 'butt');
    K.save(); K.beginPath(); K.rect(x, y + SH.head + 1, w, SH.rows * SH.row); K.clip();
    items.forEach((it, k) => {
      const ry = y + SH.head + (k - scr) * SH.row;
      if (ry < y + SH.head - SH.row || ry > y + SH.head + SH.rows * SH.row) return;
      if (it.t0 !== undefined && t < it.t0) return;
      cxSheetRow(K, it, x, ry, w, t);
    });
    K.restore();
    cxComposer(K, x, y, w, t);
  }
  function cxToasts(T, K, t, sy) {
    const tx = SHEET.x + SHEET.w - 400;
    for (const c of [T, K]) { c.save(); c.beginPath(); c.rect(tx - 20, sy + 92, 420, 238); c.clip(); }
    toastStack(T, K, tx, sy + 108, 370, t, TOASTS, { max: 2, h: 84 });
    for (const c of [T, K]) c.restore();
  }
  function cxPillG(t) {
    const s = clamp(pop(t - T_SEND - 0.02, 2.6, 0.5), 0, 1.25), m = E.inOutCubic(P(t, T_DM, 0.4));
    return { x: lerp(BIG.x, 760, m), y: lerp(BIG.y, 1100, m) + Math.sin(t * 2.2) * 5 * clamp(t - T_SEND - 0.5), s: lerp(0.35, 1, s) * lerp(1, 0.62, m), r: lerp(-9, -3, clamp(s)) + Math.sin(t * 1.7) * 0.8 };
  }
  function cxPill(T, K, t) {
    if (t < T_SEND) return;
    const g = cxPillG(t), f = { font: F.grot, weight: 800, size: 132, ls: -2 };
    impact(T, K, BIG.x, BIG.y, t - T_SEND - 0.06, 1.1, 6);
    X([T, K], g.x, g.y, g.s, g.r, () => {
      const w = measure(K, KEYWORD, f) + 130;
      fillRR(T, -w / 2 + 18, -80, w, 196, 98, C.k60);
      fillRR(K, -w / 2, -98, w, 196, 98, C.red); strokeRR(K, -w / 2, -98, w, 196, 98, C.ink, 5);
      text(K, KEYWORD, 0, 48, Object.assign({}, f, { color: '#FFFFFF' }));
    });
  }

  // ═══ the DM: "sent you the full setup" from the presenter's hand ═══
  function cxDmRow(K, x, y, str, t0, t) {
    const a = clamp((t - t0) / 0.16); if (a <= 0) return;
    K.save(); K.globalAlpha *= a; K.translate((1 - a) * 18, 0);
    fillRR(K, x, y - 20, 40, 40, 10, C.red); check(K, x + 20, y, 26, clamp((t - t0 - 0.06) / 0.16), '#FFFDF9', 5);
    codeChip(K, str, x + 56, y, { size: 22 });
    K.restore();
  }
  function cxDmTail(K, x, y, w, h) {
    K.beginPath(); K.moveTo(x + w - 90, y + h - 2); K.quadraticCurveTo(x + w + 4, y + h + 12, x + w + 34, y + h + 44);
    K.quadraticCurveTo(x + w - 8, y + h + 28, x + w - 150, y + h - 2); K.closePath();
    K.fillStyle = '#FFFDF9'; K.fill(); K.lineWidth = 4; K.strokeStyle = C.ink; K.stroke();
  }
  function cxDmCard(T, K, t, x, y, w) {
    const h = 286;
    fillRR(T, x + 12, y + 14, w, h, 30, C.k45);
    cxDmTail(K, x, y, w, h);
    fillRR(K, x, y, w, h, 30, '#FFFDF9'); strokeRR(K, x, y, w, h, 30, C.ink, 4);
    circle(K, x + 44, y + 40, 18, C.red); envelope(K, x + 33, y + 33, 22, 15, 2, '#FFFDF9', C.red);
    text(K, uiText('newMessage'), x + 74, y + 48, { font: F.mono, weight: 700, size: 20, color: '#8a8076', align: 'left' });
    liveDot(K, x + w - 36, y + 40, 6, t);
    const s = typedStr('sent you the full setup', t, T_DM + 0.12, 46);
    text(K, s, x + 30, y + 104, { font: F.grot, weight: 800, size: 36, color: C.ink, align: 'left', ls: -0.5 });
    SETUP.forEach((str, k) => cxDmRow(K, x + 30, y + 152 + k * 48, str, T_ROWS[k], t));
    return h;
  }
  function cxDm(T, K, t) {
    if (t < T_DM) return;
    const hand = PRESENTER.anchors(cxGuy(T_DM)).handR || { x: PRESENTER_DOCK.x - 100, y: 1500 };
    const a = pop(t - T_DM, 2.2, 0.58), q = clamp(a);
    X([T, K], lerp(hand.x, DM.x + DM.w / 2, a), lerp(hand.y, DM.y + 140, a), lerp(0.12, 1, a), lerp(12, 0, q) + Math.sin(t * 1.5) * 0.6, () => {
      cxDmCard(T, K, t, -DM.w / 2, -140, DM.w);
    });
  }

  // twinkles around the posted keyword, one every ~0.2 s (seeded, so every render matches)
  function cxSparkles(K, t) {
    if (t < T_SEND + 0.1) return;
    const g = cxPillG(t);
    for (let k = 0; k < 8; k++) {
      const t0 = T_SEND + 0.1 + k * 0.2, ph = ((t - t0) % 1.6 + 1.6) % 1.6;
      if (t < t0 || ph > 0.5) continue;
      const R = rng(100 + k), ang = R() * TAU, rad = (230 + R() * 90) * g.s;
      const s = Math.sin(ph / 0.5 * Math.PI) * (14 + R() * 10);
      sparkle4(K, g.x + Math.cos(ang) * rad, g.y + Math.sin(ang) * rad * 0.55, s, k % 3 ? C.red : C.ink);
    }
  }
  // ═══ presenter ═══
  const MOODS = [['lean', T_SIX - 0.15, T_SIX + 0.45], ['celebrate', T_SEND + 0.02, T_DM - 0.06]];
  const cxFocus = t => focusTrack(t, [
    [S0 + 0.05, TAG_A.x, TAG_A.y + 220],
    [T_FABLE, CAL.x - 60, CAL.y - 40],
    [T_DUE, TAG_A.x + 40, TAG_A.y + 300],
    [T_SHEET + 0.15, SHEET.x + 300, t => cxSheetY(t) + 380],
    [T_SEND + 0.1, BIG.x - 120, BIG.y - 40],
    [T_DM + 0.1, DM.x + 220, DM.y + 120],
  ]);
  function cxGuy(t) {
    return act(t, mood(t, MOODS, {
      focus: cxFocus,
      beats: [[T_DM, T_THUMB - 0.1, 'R', 'hold'], [T_THUMB, S1 + 1, 'R', 'thumb']],
      faces: [[T_DM, T_THUMB, { smile: 0.9, brow: 0.5 }], [T_THUMB, S1 + 1, { smile: 0.95 }], [T_THUMB + 0.14, S1 + 1, { wink: 1 }]],
      gestures: false,
    }));
  }

  SC.cta = {
    label: '// 09 — before the 16th',
    readout: t => t < T_SEND ? { k: 'RETURN BY', v: '16 NOV', hot: t >= T_SIX } : { k: uiText('comments'), v: KEYWORD, hot: true },
    cam: t => ({
      z: 1 + 0.025 * win(t, T_FABLE, T_FOLD, 0.5, 0.3) + 0.03 * win(t, T_TYPE - 0.2, T_SEND + 0.3, 0.4, 0.5) + 0.005 * Math.max(0, t - T_SEND),
      x: 14 * win(t, T_FABLE, T_FOLD, 0.5, 0.3), y: -12 * win(t, T_SEND, S1 + 1, 0.4, 0.1),
    }),
    draw(T, K, t) {
      moodFx(T, K, t, MOODS);
      cxCalendar(T, K, t);
      if (t >= T_SHEET - 0.05) {
        const sy = cxSheetY(t);
        cxSheet(T, K, SHEET.x, sy, SHEET.w, t);
        cxToasts(T, K, t, sy);
      }
      cxTornPages(T, K, t);
      cxTagDraw(T, K, t);
      cxSparkles(K, t);
      cxPill(T, K, t);
      cxDm(T, K, t);
    },
    guy: cxGuy,
  };
})();
