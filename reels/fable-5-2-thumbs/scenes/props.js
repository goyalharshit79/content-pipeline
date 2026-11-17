// ═════════════ shared props · the tool-rental counter ═════════════
// Every scene draws these the same way. Local coords centred on (0, 0); call inside X([T, K], x, y, s, r, () => ...)
// or as a buildStage element draw. All are pure functions of t + options.
//   fbUnit   FABLE 5.2: the heavy-duty machine on loan (≈ 560 × 430). o: { dial 0..4, lamp 0..1, hot, fan, shake, label }
//   fbOpus   OPUS 5.5: the everyday cordless driver (≈ 300 × 300). o: { spin, hot, label }
//   fbTag    the rental tag "RETURN BY 16 NOV" on a string (≈ 230 × 300 incl. string). o: { swing deg, stamp 0..1 }
//   fbTank   the weekly usage tank (≈ 220 × 420). o: { level 0..1, cap (draw the 50% FABLE CAP line), drain 0..1 speed, hot }
//   fbDial   the effort dial alone (r ≈ 90). o: { v 0..4 (LOW MED HIGH XHIGH MAX), hot }
const FB_EFFORT = ['LOW', 'MED', 'HIGH', 'XHIGH', 'MAX'];
const FB_DARK = '#15161A';

function fbBolt(K, x, y, r = 9) {
  circle(K, x, y, r, '#DAD7CF', C.ink, 2.5);
  line(K, x - r * 0.6, y, x + r * 0.6, y, C.ink, 2);
}

function fbVents(K, x, y, w, n, t, speed = 1) {
  for (let i = 0; i < n; i++) {
    const yy = y + i * 18;
    const glowA = 0.25 + 0.25 * Math.sin(t * 6 * speed - i * 0.9);
    fillRR(K, x, yy, w, 8, 4, glowA > 0.4 ? C.red : '#2A2B30');
  }
}

function fbFan(K, cx, cy, r, ang) {
  circle(K, cx, cy, r, FB_DARK, C.ink, 3);
  for (let k = 0; k < 5; k++) {
    const a = ang + k * TAU / 5;
    K.save(); K.translate(cx, cy); K.rotate(a);
    K.beginPath(); K.moveTo(0, 0); K.quadraticCurveTo(r * 0.55, -r * 0.35, r * 0.85, -r * 0.05);
    K.quadraticCurveTo(r * 0.45, r * 0.15, 0, 0); K.fillStyle = '#5A5C63'; K.fill();
    K.restore();
  }
  circle(K, cx, cy, r * 0.18, C.red, C.ink, 2);
}

function fbDial(T, K, t, o = {}) {
  const r = o.r || 90, v = o.v == null ? 1 : o.v;
  circle(K, 0, 0, r + 14, '#FFFDF9', C.ink, 3);
  for (let i = 0; i < 5; i++) {
    const a = (-210 + i * 60) * D2R;
    const on = Math.round(v) === i;
    line(K, Math.cos(a) * (r - 4), Math.sin(a) * (r - 4), Math.cos(a) * (r + 8), Math.sin(a) * (r + 8), on ? C.red : C.ink, on ? 6 : 3);
    text(K, FB_EFFORT[i], Math.cos(a) * (r + 40), Math.sin(a) * (r + 40) + 7, { font: F.voice, size: 20, color: on ? C.red : '#8a8076' });
  }
  circle(K, 0, 0, r * 0.62, o.hot ? C.red : FB_DARK, C.ink, 3);
  const a = (-210 + v * 60) * D2R;
  line(K, 0, 0, Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55, '#FFFDF9', 8);
  circle(K, 0, 0, 8, '#FFFDF9');
}

function fbUnit(T, K, t, o = {}) {
  const w = 560, h = 430, x = -w / 2, y = -h / 2;
  const shake = o.shake || 0;
  const hum = Math.sin(t * 38) * 1.2 * (o.fan == null ? 1 : o.fan) + shake;
  K.save(); K.translate(hum, 0); T.save(); T.translate(hum, 0);
  // feet + hard shadow
  fillRR(T, x + 18, y + 22, w, h, 34, C.k40);
  fillRR(K, x + 40, y + h - 6, 70, 26, 8, FB_DARK); fillRR(K, x + w - 110, y + h - 6, 70, 26, 8, FB_DARK);
  // body
  fillRR(K, x, y, w, h, 34, '#FFFDF9'); strokeRR(K, x, y, w, h, 34, C.ink, 4);
  // accent hazard stripe across the top
  K.save(); rr(K, x, y, w, 64, 34); K.clip();
  fillRR(K, x, y, w, 64, 0, C.red);
  for (let i = -2; i < 16; i++) { K.beginPath(); K.moveTo(x + i * 44, y + 64); K.lineTo(x + i * 44 + 30, y + 64); K.lineTo(x + i * 44 + 64, y); K.lineTo(x + i * 44 + 34, y); K.closePath(); K.fillStyle = 'rgba(25,22,20,0.22)'; K.fill(); }
  K.restore();
  line(K, x, y + 64, x + w, y + 64, C.ink, 4);
  // brass name plate
  const plateW = 300;
  fillRR(K, x + 34, y + 92, plateW, 96, 14, FB_DARK);
  text(K, o.label || 'FABLE 5.2', x + 34 + plateW / 2, y + 158, { font: F.anton, size: 70, color: '#FFFDF9', ls: 2 });
  text(K, 'HEAVY-DUTY · ON LOAN', x + 34 + plateW / 2, y + 214, { font: F.mono, weight: 700, size: 18, color: '#8a8076' });
  // status lamp
  const lamp = o.lamp == null ? 0.5 + 0.5 * Math.sin(t * 5) : o.lamp;
  circle(K, x + w - 64, y + 120, 26, lamp > 0.5 ? C.red : '#E6E3DC', C.ink, 3);
  if (lamp > 0.5) circle(K, x + w - 72, y + 112, 7, '#FFFDF9');
  text(K, o.hot ? 'RUNNING' : 'READY', x + w - 64, y + 178, { font: F.voice, size: 20, color: C.ink });
  // fan + vents
  fbFan(K, x + 120, y + 320, 70, t * 9 * (o.fan == null ? 1 : o.fan));
  fbVents(K, x + 222, y + 262, 150, 6, t, o.fan == null ? 1 : o.fan);
  // effort dial on the right
  X([K], x + w - 108, y + 320, 0.62, 0, () => fbDial(T, K, t, { v: o.dial == null ? 1 : o.dial, hot: o.hot }));
  for (const [bx, by] of [[x + 22, y + 86], [x + w - 22, y + 86], [x + 22, y + h - 22], [x + w - 22, y + h - 22]]) fbBolt(K, bx, by, 8);
  K.restore(); T.restore();
}

function fbOpus(T, K, t, o = {}) {
  // a cordless driver seen side-on: body, grip, battery, chuck spinning
  const spin = (o.spin == null ? 0.3 : o.spin) * t * 20;
  fillRR(T, -128, -112, 300, 150, 40, C.k30);
  // body
  fillRR(K, -140, -130, 270, 130, 44, o.hot ? C.red : '#FFFDF9'); strokeRR(K, -140, -130, 270, 130, 44, C.ink, 4);
  text(K, o.label || 'OPUS 5.5', -10, -52, { font: F.anton, size: 54, color: o.hot ? '#FFFDF9' : C.ink });
  text(K, 'EVERYDAY', -10, -20, { font: F.mono, weight: 700, size: 17, color: o.hot ? '#FFFDF9' : '#8a8076' });
  // chuck + bit
  fillRR(K, 128, -102, 46, 74, 10, FB_DARK);
  for (let k = 0; k < 3; k++) { const yy = -96 + ((spin * 8 + k * 24) % 72); line(K, 134, yy, 168, yy, '#5A5C63', 3); }
  fillRR(K, 172, -72, 70, 14, 4, '#8a8076');
  // grip
  K.save(); K.beginPath(); K.moveTo(-70, -6); K.lineTo(10, -6); K.lineTo(-6, 120); K.lineTo(-86, 120); K.closePath();
  K.fillStyle = FB_DARK; K.fill(); K.lineWidth = 4; K.strokeStyle = C.ink; K.stroke(); K.restore();
  fillRR(K, -16, 14, 22, 40, 8, C.red);
  // battery
  fillRR(K, -120, 116, 150, 58, 12, '#E6E3DC'); strokeRR(K, -120, 116, 150, 58, 12, C.ink, 3);
  for (let k = 0; k < 4; k++) fillRR(K, -104 + k * 30, 134, 22, 22, 4, k < 3 ? C.ink : '#CFCBC2');
}

function fbTag(T, K, t, o = {}) {
  const sw = (o.swing == null ? Math.sin(t * 1.7) * 4 : o.swing) * D2R;
  K.save(); T.save(); K.rotate(sw); T.rotate(sw);
  line(K, 0, 0, 0, 70, C.ink, 3);
  fillRR(T, -100, 84, 214, 220, 18, C.k30);
  K.beginPath(); K.moveTo(-110, 110); K.lineTo(-60, 70); K.lineTo(60, 70); K.lineTo(110, 110); K.lineTo(110, 290); K.lineTo(-110, 290); K.closePath();
  K.fillStyle = '#FFFDF9'; K.fill(); K.lineWidth = 4; K.strokeStyle = C.ink; K.stroke();
  circle(K, 0, 96, 12, '#F3F1EC', C.ink, 3);
  text(K, 'RETURN BY', 0, 150, { font: F.voice, size: 26, color: C.ink });
  text(K, '16', 0, 236, { font: F.anton, size: 96, color: C.red });
  text(K, 'NOV', 0, 276, { font: F.voice, size: 30, color: C.ink });
  if (o.stamp) stamp(K, T, 'DUE', 40, 200, o.stamp, { size: 50, rot: -14 });
  K.restore(); T.restore();
}

function fbTank(T, K, t, o = {}) {
  const w = 200, h = 400, x = -w / 2, y = -h / 2;
  const lvl = clamp(o.level == null ? 0.8 : o.level);
  fillRR(T, x + 14, y + 16, w, h, 30, C.k30);
  fillRR(K, x, y, w, h, 30, '#FFFDF9');
  // liquid
  K.save(); rr(K, x + 10, y + 10, w - 20, h - 20, 22); K.clip();
  const top = y + 10 + (h - 20) * (1 - lvl);
  K.beginPath(); K.moveTo(x, top);
  for (let i = 0; i <= 20; i++) K.lineTo(x + i * w / 20, top + Math.sin(t * 4 + i * 0.8) * 5);
  K.lineTo(x + w, y + h); K.lineTo(x, y + h); K.closePath();
  K.fillStyle = o.hot ? C.red : '#2A2B30'; K.fill();
  const drain = o.drain || 0;
  for (let k = 0; k < 6; k++) { const ph = (t * (0.6 + drain * 2) + k / 6) % 1; circle(K, x + 30 + (k * 37) % (w - 60), y + h - 20 - ph * (y + h - top - 20), 5 + (k % 3) * 2, 'rgba(255,253,249,0.5)'); }
  K.restore();
  strokeRR(K, x, y, w, h, 30, C.ink, 4);
  // ticks + cap line
  for (let i = 1; i < 10; i++) line(K, x + w - 32, y + 10 + (h - 20) * i / 10, x + w - 12, y + 10 + (h - 20) * i / 10, C.ink, i === 5 ? 4 : 2);
  if (o.cap) {
    const cy = y + 10 + (h - 20) * 0.5;
    K.save(); K.setLineDash([12, 9]); line(K, x - 30, cy, x + w + 30, cy, C.red, 4); K.restore();
    fillRR(K, x + w / 2 - 92, cy - 44, 184, 34, 8, '#FFFDF9'); strokeRR(K, x + w / 2 - 92, cy - 44, 184, 34, 8, C.red, 3);
    text(K, 'FABLE CAP 50%', x + w / 2, cy - 19, { font: F.voice, size: 22, color: C.red });
  }
  fillRR(K, x + 40, y - 30, w - 80, 34, 10, FB_DARK);
  text(K, 'WEEKLY LIMIT', 0, y - 6, { font: F.voice, size: 20, color: '#FFFDF9' });
}
