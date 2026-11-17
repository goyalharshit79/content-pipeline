// ═════════════ shared props for "Claude Code workflows" ═════════════
// Every prop here is drawn for THIS script: the $20 pass with its usage bar, job tags, workflow cards, session windows,
// agent nodes, token coins, the week strip, a flame, a bug, a clock. Local coords, pure functions of t.

// ── small shared bits ──
const WF_GREY = '#8a8076';
const WF_DARK = '#15161A';
const WF_SOFT = '#EFEBE2';

function wfMono(K, str, x, y, size, color, align) {
  text(K, str, x, y, { font: F.mono, weight: 700, size: size || 22, color: color || WF_GREY, align: align || 'left' });
}

function wfLabel(K, str, x, y, size, color, align) {
  text(K, str, x, y, { font: F.voice, weight: 600, size: size || 30, color: color || C.ink, align: align || 'left', ls: 1 });
}

function wfBig(K, str, x, y, size, color, align) {
  text(K, str, x, y, { font: F.anton, weight: 800, size: size || 120, color: color || C.ink, align: align || 'center' });
}

function wfBody(K, str, x, y, size, color, align, weight) {
  text(K, str, x, y, { font: F.grot, weight: weight || 700, size: size || 34, color: color || C.ink, align: align || 'left', ls: -0.5 });
}

// a soft calm entrance: 0 → 1 with a small overshoot (slower than the kit default)
function wfIn(t, t0, f) {
  return clamp(pop(t - t0, f || 1.7, 0.62), 0, 1.15);
}

// a pin + string from a hook to a hanging thing
function wfPin(K, x, y, len) {
  line(K, x, y, x, y + len, C.ink, 4);
  circle(K, x, y, 9, C.red, C.ink, 3);
}

// a dashed line
function wfDash(K, x0, y0, x1, y1, col, lw, dash) {
  K.save();
  K.setLineDash(dash || [14, 10]);
  K.strokeStyle = col || C.ink;
  K.lineWidth = lw || 4;
  K.beginPath();
  K.moveTo(x0, y0);
  K.lineTo(x1, y1);
  K.stroke();
  K.restore();
}

// ── the $20 PASS: a ticket with a usage bar and a LIMIT line ──
function wfPassNotches(K, w, h) {
  K.save();
  K.globalCompositeOperation = 'destination-out';
  circle(K, -w / 2, 0, 26, '#000');
  circle(K, w / 2, 0, 26, '#000');
  K.restore();
  wfDash(K, -w / 2 + 40, 0, w / 2 - 40, 0, HAIR, 4, [10, 10]);
}

function wfPassBar(K, x, y, w, p, t, hot) {
  const h = 40;
  fillRR(K, x, y, w, h, h / 2, WF_SOFT);
  strokeRR(K, x, y, w, h, h / 2, C.ink, 3);
  const fw = Math.max(h, w * clamp(p, 0, 1.02));
  fillRR(K, x, y, fw, h, h / 2, hot ? C.red : C.ink);
  const shine = (t * 0.35) % 1;
  if (fw > 60) fillRR(K, x + 10 + (fw - 60) * shine, y + 8, 30, 8, 4, 'rgba(255,255,255,0.45)');
  wfDash(K, x + w - 4, y - 26, x + w - 4, y + h + 26, C.red, 4, [8, 6]);
  wfMono(K, 'LIMIT', x + w - 4, y - 36, 20, C.red, 'center');
}

function wfPass(T, K, t, o) {
  const w = 600, h = 400, p = o.p, hot = !!o.hot;
  uiCard(T, K, -w / 2, -h / 2, w, h, { r: 30, lw: 4, border: C.ink });
  wdGuilloche(K, w, h, t);
  wdPassDetails(K, w, h, t);
  wfMono(K, 'CLAUDE · PRO PLAN', -w / 2 + 40, -h / 2 + 58, 22, WF_GREY);
  liveDot(K, w / 2 - 50, -h / 2 + 50, 8, t);
  wfBig(K, '$20', -w / 2 + 40, -h / 2 + 178, 150, C.ink, 'left');
  wfLabel(K, '/ MONTH', -w / 2 + 290, -h / 2 + 170, 34, WF_GREY);
  wfPassNotches(K, w, h);
  K.save();
  K.translate(0, 70);
  wfMono(K, o.label || 'WEEK USED', -w / 2 + 40, 34, 22, WF_GREY);
  odometer(K, clamp(p) * 100, -w / 2 + 200, 40, { size: 40, suffix: '%', align: 'left', color: hot ? C.red : C.ink });
  wfPassBar(K, -w / 2 + 40, 62, w - 80, p, t, hot);
  K.restore();
}

// ── a hanging job tag (JOB, SIDE PROJECTS, INSTAGRAM) ──
function wfTag(T, K, t, label, hot, glyph) {
  const f = { font: F.grot, weight: 800, size: 40, ls: -1 };
  const w = measure(K, label, f) + (glyph ? 140 : 90), h = 92;
  wfPin(K, 0, -60, 60);
  uiCard(T, K, -w / 2, 0, w, h, { r: h / 2, lw: 4, border: C.ink, fill: hot ? C.red : '#FFFFFF' });
  wdTagRivet(K, w / 2 - 30, h / 2);
  wdStitch(K, -w / 2, 0, w, h, h / 2, hot ? 'rgba(255,255,255,0.5)' : '#CFCBC2');
  wdShine(K, -w / 2, 0, w, h);
  if (glyph) wfGlyph(K, glyph, -w / 2 + 58, h / 2, hot ? '#FFFFFF' : C.ink);
  text(K, label, glyph ? -w / 2 + 104 : 0, h / 2 + 14, Object.assign({ color: hot ? '#FFFFFF' : C.ink, align: glyph ? 'left' : 'center' }, f));
}

// tiny line icons for the tags
function wfGlyphBriefcase(K, x, y, c) {
  strokeRR(K, x - 20, y - 12, 40, 28, 5, c, 4);
  strokeRR(K, x - 9, y - 20, 18, 9, 3, c, 4);
  line(K, x - 20, y, x + 20, y, c, 3);
}

function wfGlyphWrench(K, x, y, c) {
  line(K, x - 14, y + 14, x + 8, y - 8, c, 6, 'round');
  circle(K, x + 11, y - 11, 9, null, c, 4);
}

function wfGlyphCamera(K, x, y, c) {
  strokeRR(K, x - 20, y - 20, 40, 40, 12, c, 4);
  circle(K, x, y, 9, null, c, 4);
  circle(K, x + 11, y - 11, 3, c);
}

function wfGlyph(K, kind, x, y, c) {
  if (kind === 'job') wfGlyphBriefcase(K, x, y, c);
  if (kind === 'side') wfGlyphWrench(K, x, y, c);
  if (kind === 'ig') wfGlyphCamera(K, x, y, c);
}

// ── a workflow card (face down shows a number, face up shows a name) ──
function wfCardBack(K, w, h, num, hot) {
  fillRR(K, -w / 2, -h / 2, w, h, 26, hot ? C.red : C.ink);
  wdCardEngrave(K, w, h);
  wdCardPips(K, w, h, num);
  strokeRR(K, -w / 2 + 14, -h / 2 + 14, w - 28, h - 28, 18, 'rgba(255,255,255,0.35)', 3);
  wfBig(K, String(num), 0, 52, 170, '#FFFFFF', 'center');
  wfMono(K, 'WORKFLOW', 0, h / 2 - 40, 20, 'rgba(255,255,255,0.7)', 'center');
}

function wfCardFront(T, K, w, h, title, sub, hot) {
  uiCard(T, K, -w / 2, -h / 2, w, h, { r: 26, lw: 4, border: hot ? C.red : C.ink });
  wdCardFrontRule(K, w, h, hot);
  wdCorners(K, w, h, hot ? C.red : C.ink);
  wfMono(K, sub || '', 0, -h / 2 + 50, 20, WF_GREY, 'center');
  const lines = String(title).split('\n');
  lines.forEach((s, i) => wfBig(K, s, 0, -10 + i * 70 - (lines.length - 1) * 35, 70, hot ? C.red : C.ink, 'center'));
}

function wfCard(T, K, t, o) {
  const w = o.w || 230, h = o.h || 320, flip = o.flip || 0;
  const sx = Math.abs(Math.cos(flip * Math.PI)) || 0.02;
  T.save();
  T.scale(sx, 1);
  K.save();
  K.scale(sx, 1);
  if (flip < 0.5) {
    fillRR(T, -w / 2 + 12, -h / 2 + 14, w, h, 26, C.k45);
    wfCardBack(K, w, h, o.num, o.hot);
  } else {
    wfCardFront(T, K, w, h, o.title, o.sub, o.hot);
  }
  K.restore();
  T.restore();
}

// ── flame (for "burns your week") ──
function wfFlameLayer(K, s, t, seed, col) {
  K.beginPath();
  const n = 7;
  for (let i = 0; i <= n; i++) {
    const a = i / n;
    const x = lerp(-60, 60, a) * s;
    const tip = (i % 2 ? 0.55 : 1) * (1 + 0.25 * noise1(t * 6 + i * 1.7 + seed));
    const y = -150 * s * tip;
    if (i === 0) K.moveTo(x, 0);
    K.quadraticCurveTo(x - 10 * s, y * 0.6, x, y);
  }
  K.quadraticCurveTo(70 * s, -20 * s, 0, 20 * s);
  K.quadraticCurveTo(-70 * s, -20 * s, -60 * s, 0);
  K.closePath();
  K.fillStyle = col;
  K.fill();
}

function wfFlame(T, K, t, s) {
  glow(T, 0, -60 * s, 120 * s, 140 * s, 0.6 + 0.15 * Math.sin(t * 13));
  wdSmoke(K, t, s);
  wdHeatLines(K, t, s);
  wfFlameLayer(K, s, t, 0, C.red);
  wfFlameLayer(K, s * 0.6, t, 9, '#FFC24B');
  K.save();
  K.strokeStyle = C.ink;
  K.lineWidth = 3;
  K.stroke();
  K.restore();
}

// embers that rise from a burning thing
function wfEmbers(K, t, t0, n, w) {
  if (t < t0) return;
  for (let i = 0; i < n; i++) {
    const age = ((t - t0) * 0.7 + hash(i) * 3) % 1.6;
    const x = (hash(i + 7) - 0.5) * w + Math.sin(t * 3 + i) * 10;
    const y = -age * 240;
    circle(K, x, y, 6 * (1 - age / 1.6) + 1, i % 3 ? C.red : '#FFC24B');
  }
}

// ── the week strip M T W T F S S; burn(i) 0..1 per day ──
function wfDay(T, K, x, y, w, h, label, burn, t) {
  const b = clamp(burn);
  fillRR(K, x, y, w, h, 14, b > 0.95 ? WF_DARK : '#FFFFFF');
  if (b > 0 && b < 0.95) fillRR(K, x, y + h * (1 - b), w, h * b, 14, C.red);
  strokeRR(K, x, y, w, h, 14, C.ink, 3);
  text(K, label, x + w / 2, y + h / 2 + 4, { font: F.voice, weight: 700, size: 38, color: b > 0.5 ? '#FFFFFF' : C.ink });
  wdDayBattery(K, x + w / 2 - 19, y + h - 30, 1 - b, b > 0.5);
}

function wfWeek(T, K, t, burnAt, o) {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'], w = 92, h = 110, gap = 14;
  const total = days.length * w + (days.length - 1) * gap;
  uiCard(T, K, -total / 2 - 30, -h / 2 - 70, total + 60, h + 110, { r: 26, lw: 4 });
  wfMono(K, (o && o.title) || 'THIS WEEK', -total / 2, -h / 2 - 26, 22, WF_GREY);
  wdRings(K, total, h);
  wfWeekFlag(K, total / 2 + 6, -h / 2 - 50, t);
  days.forEach((d, i) => wfDay(T, K, -total / 2 + i * (w + gap), -h / 2, w, h, d, burnAt(i), t));
}

// a little RESET flag at the end of the week strip: when the weekly limit comes back
function wfWeekFlag(K, x, y, t) {
  const sw = Math.sin(t * 2.6) * 3;
  line(K, x, y, x, y + 46, C.ink, 3);
  K.beginPath();
  K.moveTo(x, y);
  K.lineTo(x - 54, y + 8 + sw);
  K.lineTo(x, y + 18);
  K.closePath();
  K.fillStyle = C.ink;
  K.fill();
  wfMono(K, 'RESET', x - 30, y - 6, 14, WF_GREY, 'center');
}

// ── a clock (for "one afternoon") ──
function wfClock(T, K, t, r, hours) {
  circle(T, 10, 14, r, C.k45);
  wdClockFeet(K, r);
  wdClockBells(K, r, t, hours > 15.5);
  circle(K, 0, 0, r, '#FFFFFF', C.ink, 5);
  wdClockNumerals(K, r);
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * TAU;
    line(K, Math.sin(a) * r * 0.78, -Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.9, -Math.cos(a) * r * 0.9, C.ink, i % 3 ? 3 : 6);
  }
  const ha = (hours % 12) / 12 * TAU, ma = (hours % 1) * TAU;
  line(K, 0, 0, Math.sin(ha) * r * 0.5, -Math.cos(ha) * r * 0.5, C.ink, 9, 'round');
  line(K, 0, 0, Math.sin(ma) * r * 0.75, -Math.cos(ma) * r * 0.75, C.red, 6, 'round');
  wdClockSecond(K, r, t);
  wdGlare(K, r);
  circle(K, 0, 0, 10, C.ink);
}

// ── a bug (for "like a bug fix") ──
function wfBugLegs(K, s, t, squash) {
  for (let i = 0; i < 3; i++) {
    const y = (-18 + i * 18) * s;
    const k = Math.sin(t * 18 + i * 2) * 8 * (1 - squash);
    line(K, -26 * s, y, -52 * s, y + k * s - 6 * s, C.ink, 5, 'round');
    line(K, 26 * s, y, 52 * s, y - k * s - 6 * s, C.ink, 5, 'round');
  }
}

function wfBug(T, K, t, s, squash, hot) {
  const sq = clamp(squash);
  K.save();
  K.scale(1 + sq * 0.5, 1 - sq * 0.6);
  wfBugLegs(K, s, t, sq);
  wdBugWings(K, s, t, sq);
  K.beginPath();
  K.ellipse(0, 6 * s, 30 * s, 40 * s, 0, 0, TAU);
  K.fillStyle = hot ? C.red : C.ink;
  K.fill();
  wdBugSpots(K, s);
  circle(K, 0, -38 * s, 17 * s, C.ink);
  line(K, 0, -30 * s, 0, 44 * s, 'rgba(255,255,255,0.6)', 3);
  line(K, -8 * s, -52 * s, -20 * s, -70 * s, C.ink, 4, 'round');
  line(K, 8 * s, -52 * s, 20 * s, -70 * s, C.ink, 4, 'round');
  K.restore();
}

// ── a session window: title bar + body callback ──
function wfWinBar(K, x, y, w, title, dark, hot) {
  fillRR(K, x, y, w, 64, 22, hot ? C.red : (dark ? '#26272C' : '#F3F1EC'));
  fillRR(K, x, y + 40, w, 24, 0, hot ? C.red : (dark ? '#26272C' : '#F3F1EC'));
  [0, 1, 2].forEach(i => circle(K, x + 34 + i * 30, y + 32, 9, i === 0 && !hot ? C.red : (dark || hot ? 'rgba(255,255,255,0.5)' : '#CFCBC2')));
  wfMono(K, title, x + w / 2, y + 41, 22, hot || dark ? '#FFFFFF' : C.ink, 'center');
}

function wfWindow(T, K, x, y, w, h, o, body) {
  const dark = !!o.dark, hot = !!o.hot;
  fillRR(T, x + 14, y + 16, w, h, 24, C.k45);
  fillRR(K, x, y, w, h, 24, dark ? WF_DARK : '#FFFFFF');
  wfWinBar(K, x, y, w, o.title || 'claude', dark, hot);
  K.save();
  rr(K, x, y + 64, w, h - 64, 0);
  K.clip();
  if (body) body(K, x, y + 64, w, h - 64);
  wdInnerShadow(K, x, y + 64, w);
  wdGrip(K, x + w - 8, y + h - 8);
  K.restore();
  strokeRR(K, x, y, w, h, 24, hot ? C.red : C.ink, 4);
}

// a prompt line "> text" with a caret
function wfPrompt(K, str, x, y, t, dark, size) {
  const fs = size || 28;
  text(K, '>', x, y, { font: F.mono, weight: 700, size: fs, color: C.red, align: 'left' });
  text(K, str, x + fs * 1.1, y, { font: F.mono, weight: 500, size: fs, color: dark ? '#F3F1EC' : C.ink, align: 'left' });
  const cw = measure(K, str, { font: F.mono, weight: 500, size: fs });
  if (Math.floor(t * 2.4) % 2 === 0) fillRR(K, x + fs * 1.1 + cw + 6, y - fs * 0.8, fs * 0.5, fs, 2, dark ? '#F3F1EC' : C.ink);
}

// ── an agent node (lead or worker): a rounded square face with eyes, a status ring ──
function wfNodeFace(K, r, t, lead, seed) {
  const blink = (Math.floor(t * 0.7 + seed) % 5 === 0 && (t * 0.7 + seed) % 1 < 0.12) ? 0.15 : 1;
  const ex = r * 0.3, ey = -r * 0.05;
  fillRR(K, -ex - 9, ey - 14 * blink, 18, 28 * blink, 9, lead ? '#FFFFFF' : C.ink);
  fillRR(K, ex - 9, ey - 14 * blink, 18, 28 * blink, 9, lead ? '#FFFFFF' : C.ink);
  K.beginPath();
  K.arc(0, r * 0.22, r * 0.22, 0.15 * Math.PI, 0.85 * Math.PI);
  K.strokeStyle = lead ? '#FFFFFF' : C.ink;
  K.lineWidth = 5;
  K.lineCap = 'round';
  K.stroke();
}

function wfNode(T, K, t, o) {
  const r = o.r || 80, lead = !!o.lead;
  wdAntenna(K, r, t, lead, o.seed || 0);
  fillRR(T, -r + 12, -r + 14, r * 2, r * 2, r * 0.5, C.k45);
  fillRR(K, -r, -r, r * 2, r * 2, r * 0.5, lead ? C.red : '#FFFFFF');
  strokeRR(K, -r, -r, r * 2, r * 2, r * 0.5, C.ink, 5);
  wdBevel(K, r, lead);
  wdNodeBolts(K, r);
  wfNodeFace(K, r, t, lead, o.seed || 0);
  wdCheeks(K, r, lead);
  wdLeds(K, r, t, !!o.spin);
  if (o.spin) spinner(K, r - 6, -r + 6, 18, t);
  if (o.label) wfLabel(K, o.label, 0, r + 50, o.labelSize || 34, C.ink, 'center');
}

// ── a token coin ──
function wfCoin(T, K, x, y, r, hot) {
  K.beginPath();
  K.ellipse(x, y + 8, r, r * 0.34, 0, 0, TAU);
  K.fillStyle = hot ? C.redD : '#2b2724';
  K.fill();
  K.beginPath();
  K.ellipse(x, y, r, r * 0.34, 0, 0, TAU);
  K.fillStyle = hot ? C.red : '#FFFFFF';
  K.fill();
  K.strokeStyle = C.ink;
  K.lineWidth = 3;
  K.stroke();
  K.beginPath();
  K.ellipse(x, y, r * 0.62, r * 0.2, 0, 0, TAU);
  K.strokeStyle = hot ? 'rgba(255,255,255,0.7)' : '#CFCBC2';
  K.lineWidth = 3;
  K.stroke();
  wdCoinRim(K, x, y, r);
  wdCoinGlyph(K, x, y, r * 0.5, hot);
}

// a stack of n coins (n may be fractional while growing); returns the top y
function wfCoinStack(T, K, t, n, r, hot) {
  const whole = Math.floor(n), part = n - whole, step = r * 0.36;
  fillRR(T, -r + 10, -10, r * 2 + 10, 34, 17, C.k30);
  for (let i = 0; i < whole; i++) {
    const wob = Math.sin(t * 2 + i * 0.6) * i * 0.35;
    wfCoin(T, K, wob, -i * step, r, hot);
  }
  if (part > 0) wfCoin(T, K, 0, -whole * step - (1 - part) * 160, r, hot);
  return -whole * step;
}

// ── a chat bubble row inside a long chat ──
function wfMsg(K, x, y, w, who, tag, body, hot) {
  const me = who === 'you';
  const bw = w * 0.74, bx = me ? x + w - bw - 40 : x + 40;
  wdAvatar(K, me ? x + w - 16 : x + 14, y + 58, who);
  fillRR(K, bx, y, bw, 80, 20, me ? (hot ? C.red : C.ink) : '#F3F1EC');
  text(K, tag, bx + 24, y + 31, { font: F.mono, weight: 700, size: 18, color: me ? 'rgba(255,255,255,0.7)' : WF_GREY, align: 'left' });
  text(K, body, bx + 24, y + 66, { font: F.grot, weight: 700, size: 30, color: me ? '#FFFFFF' : C.ink, align: 'left' });
}

// ── a receipt that rolls a token total ──
function wfReceipt(T, K, t, o) {
  const w = 330, h = o.h || 420;
  fillRR(T, -w / 2 + 12, -h / 2 + 14, w, h, 8, C.k45);
  K.save();
  K.beginPath();
  K.moveTo(-w / 2, -h / 2);
  K.lineTo(w / 2, -h / 2);
  K.lineTo(w / 2, h / 2);
  for (let i = 0; i <= 10; i++) K.lineTo(w / 2 - i * w / 10, h / 2 + (i % 2 ? 14 : 0));
  K.closePath();
  K.fillStyle = '#FFFFFF';
  K.fill();
  K.strokeStyle = C.ink;
  K.lineWidth = 4;
  K.stroke();
  K.restore();
  wdDotMatrix(K, w, h);
  wdReceiptLogo(K, -h / 2 + 34);
  wfMono(K, 'TOKENS USED', 0, -h / 2 + 64, 18, WF_GREY, 'center');
  wfDash(K, -w / 2 + 24, -h / 2 + 74, w / 2 - 24, -h / 2 + 74, HAIR, 3, [8, 8]);
  (o.rows || []).forEach((r, i) => {
    if (t < r.t) return;
    const y = -h / 2 + 116 + i * 46;
    wfMono(K, r.k, -w / 2 + 28, y, 22, C.ink, 'left');
    wfMono(K, r.v, w / 2 - 28, y, 22, C.ink, 'right');
  });
  wfDash(K, -w / 2 + 24, h / 2 - 120, w / 2 - 24, h / 2 - 120, C.ink, 3, [8, 8]);
  odometer(K, o.total, 0, h / 2 - 40, { size: 64, align: 'center', color: o.hot ? C.red : C.ink, suffix: 'k' });
}

// ── the section tab "WORKFLOW 01 · ONE SESSION" that slams in top-left of the hero zone ──
function wfTab(T, K, t, t0, num, label) {
  const a = wfIn(t, t0, 2.0);
  if (a <= 0) return;
  X([T, K], 90 + (1 - clamp(a)) * -500, 560, 1, -2 + ring(t - t0, 3, 6) * 4, () => {
    const f = { font: F.voice, weight: 700, size: 40, ls: 1 };
    const w = measure(K, label, f) + 200;
    fillRR(T, 10, 12, w, 84, 18, C.k45);
    fillRR(K, 0, 0, w, 84, 18, C.ink);
    wdTabStripes(K, 130, 0, w - 150, 84);
    fillRR(K, 0, 0, 130, 84, 18, C.red);
    fillRR(K, 110, 0, 20, 84, 0, C.red);
    wfBig(K, num, 65, 66, 64, '#FFFFFF', 'center');
    text(K, label, 158, 57, Object.assign({ color: '#FFFFFF', align: 'left' }, f));
  });
}

// a glide helper: value springs between keys, calm
const wfGlide = (t, keys) => springTo(t, keys, 1.6, 0.62);

// ── a slow floating camera (handheld feel) layered on a scene's own camera; eased to identity at both cuts ──
function wfFloatEnv(t, s0, s1) {
  const a = E.inOutCubic(clamp((t - s0) / 0.45));
  const b = E.inOutCubic(clamp((s1 - t) / 0.45));
  return Math.min(a, b);
}

function wfFloat(t, s0, s1, amt) {
  const k = wfFloatEnv(t, s0, s1) * (amt == null ? 0.75 : amt);
  return {
    x: k * (18 * Math.sin(t * 0.83) + 9 * Math.sin(t * 1.71 + 0.6)),
    y: k * (14 * Math.sin(t * 0.67 + 1.3) + 7 * Math.sin(t * 1.43)),
    z: k * (0.022 * Math.sin(t * 0.52 + 0.4)),
    r: k * (0.55 * Math.sin(t * 0.61 + 2.1)) * D2R,
  };
}

function wfCam(t, s0, s1, base, amt) {
  const c = Object.assign({ x: 0, y: 0, z: 1, r: 0 }, base || {});
  const f = wfFloat(t, s0, s1, amt);
  return { x: c.x + f.x, y: c.y + f.y, z: c.z + f.z, r: (c.r || 0) + f.r };
}

// ── the workflow tracker at the top of the screen: 1 · 2 · 3, so viewers always know where they are ──
const WF_TRACK = [
  { n: 1, label: 'ONE SESSION', from: 'one', to: 'mistake' },
  { n: 2, label: 'SEPARATE', from: 'two', to: 'popular' },
  { n: 3, label: 'WORKERS', from: 'orch', to: 'rule' },
];

// 0 = not reached, 1 = current, 2 = done
function wfTrackState(t, item) {
  const a = wfCut(item.from), b = wfCut(item.to);
  if (t < a) return 0;
  if (t < b) return 1;
  return 2;
}

function wfTrackPill(K, x, y, item, st, t) {
  const f = { font: F.voice, weight: 700, size: 26, ls: 1 };
  const w = st === 1 ? measure(K, item.label, f) + 84 : 50;
  const pulse = st === 1 ? 1 + 0.04 * Math.sin(t * 4) : 1;
  K.save();
  K.translate(x, y);
  K.scale(pulse, pulse);
  fillRR(K, -w / 2, -24, w, 48, 24, st === 1 ? C.red : st === 2 ? C.ink : '#FFFFFF');
  strokeRR(K, -w / 2, -24, w, 48, 24, C.ink, 3);
  if (st === 2) check(K, 0, 1, 18, 1, '#FFFFFF', 4);
  else text(K, String(item.n), st === 1 ? -w / 2 + 22 : 0, 8, { font: F.anton, weight: 800, size: 26, color: st === 1 ? '#FFFFFF' : C.ink });
  if (st === 1) text(K, item.label, -w / 2 + 50, 9, Object.assign({ color: '#FFFFFF', align: 'left' }, f));
  K.restore();
  return w;
}

function wfTracker(T, K, t, dark) {
  const show = clamp((t - wfCut('trick') - 0.2) / 0.3) * (1 - clamp((t - CUT_CTA + 0.3) / 0.3));
  if (show <= 0) return;
  const f = { font: F.voice, weight: 700, size: 26, ls: 1 };
  const widths = WF_TRACK.map(it => (wfTrackState(t, it) === 1 ? measure(K, it.label, f) + 84 : 50));
  const total = widths.reduce((a, b) => a + b, 0) + 2 * 22;
  let x = 540 - total / 2;
  K.save();
  K.globalAlpha = show;
  WF_TRACK.forEach((it, i) => {
    const w = widths[i];
    if (i > 0) line(K, x - 18, 226, x - 4, 226, dark ? '#F3F1EC' : C.ink, 3);
    wfTrackPill(K, x + w / 2, 226, it, wfTrackState(t, it), t);
    x += w + 22;
  });
  K.restore();
}
