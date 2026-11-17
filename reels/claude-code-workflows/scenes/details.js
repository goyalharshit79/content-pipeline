// ═════════════ detail drawings for the shared props ═════════════
// The props in props.js call these for the small printed details that make them read as real objects:
// barcodes and seals on the $20 pass, engraving on the cards, smoke over the flame, rims on the coins, antennas on the agents,
// numerals and bells on the clock, dates on the week strip, wings on the bug, a logo and barcode on the receipt.
// All static or slowly alive; none of them adds a new thing to read.

// ── $20 pass ──
function wdBarcode(K, x, y, w, h, seed, col) {
  const R = rng(seed || 3);
  let cx = x;
  while (cx < x + w) {
    const bw = 2 + Math.floor(R() * 4);
    if (R() > 0.35) fillRR(K, cx, y, bw, h, 0, col || C.ink);
    cx += bw + 2;
  }
}

function wdPassSerial(K, x, y) {
  wfMono(K, 'NO. 0020-CC-2026', x, y, 16, '#B8B1A6', 'left');
}

function wdHoloSeal(K, x, y, r, t) {
  K.save();
  K.translate(x, y);
  K.rotate(t * 0.6);
  circle(K, 0, 0, r, accentA(0.12), C.red, 3);
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * TAU;
    line(K, Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55, Math.cos(a) * r * 0.85, Math.sin(a) * r * 0.85, C.red, 2);
  }
  K.restore();
  sparkle4(K, x, y, r * 0.45, C.red);
}

function wdPassStripe(K, w, h) {
  K.save();
  rr(K, -w / 2, -h / 2, w, h, 30);
  K.clip();
  fillRR(K, -w / 2, -h / 2, 16, h, 0, C.red);
  K.restore();
}

function wdPunch(K, x, y) {
  circle(K, x, y, 13, '#F3F1EC', C.ink, 3);
  circle(K, x, y, 5, '#CFCBC2');
}

function wdPassDetails(K, w, h, t) {
  wdPassStripe(K, w, h);
  wdBarcode(K, w / 2 - 210, -h / 2 + 96, 100, 46, 7, C.ink);
  wfMono(K, 'NO. 0020-CC-2026', w / 2 - 40, h / 2 - 22, 16, '#B8B1A6', 'right');
  wdHoloSeal(K, w / 2 - 70, -h / 2 + 128, 30, t);
  wdPunch(K, -w / 2 + 44, h / 2 - 38);
}

// ── job tag ──
function wdTagRivet(K, x, y) {
  circle(K, x, y, 7, '#FFFFFF', C.ink, 3);
  circle(K, x, y, 2.5, C.ink);
}

function wdTagString(K, len, t, seed) {
  const sway = Math.sin(t * 2.3 + seed) * 4;
  K.save();
  K.strokeStyle = C.ink;
  K.lineWidth = 2;
  K.beginPath();
  K.moveTo(-6, -len);
  K.quadraticCurveTo(-6 + sway, -len / 2, -2, 0);
  K.stroke();
  K.restore();
}

// ── workflow card back ──
function wdCardEngrave(K, w, h) {
  K.save();
  rr(K, -w / 2 + 14, -h / 2 + 14, w - 28, h - 28, 18);
  K.clip();
  K.strokeStyle = 'rgba(255,255,255,0.12)';
  K.lineWidth = 3;
  for (let i = -h; i < w + h; i += 18) {
    K.beginPath();
    K.moveTo(-w / 2 + i, -h / 2);
    K.lineTo(-w / 2 + i - h, h / 2);
    K.stroke();
  }
  K.restore();
}

function wdCardPips(K, w, h, num) {
  text(K, String(num), -w / 2 + 34, -h / 2 + 56, { font: F.anton, weight: 800, size: 40, color: '#FFFFFF' });
  K.save();
  K.translate(w / 2 - 34, h / 2 - 56);
  K.rotate(Math.PI);
  text(K, String(num), 0, 0, { font: F.anton, weight: 800, size: 40, color: '#FFFFFF' });
  K.restore();
}

function wdCardFrontRule(K, w, h, hot) {
  line(K, -w / 2 + 30, h / 2 - 70, w / 2 - 30, h / 2 - 70, hot ? C.red : HAIR, 3);
  wfMono(K, 'CLAUDE CODE', 0, h / 2 - 36, 18, WF_GREY, 'center');
}

// ── flame ──
function wdSmoke(K, t, s) {
  for (let i = 0; i < 4; i++) {
    const age = ((t * 0.5 + i * 0.25) % 1);
    const x = Math.sin(t * 1.3 + i * 2) * 26 * s;
    const y = -170 * s - age * 160 * s;
    const r = (14 + age * 26) * s;
    circle(K, x, y, r, `rgba(120,112,104,${0.35 * (1 - age)})`);
  }
}

function wdHeatLines(K, t, s) {
  for (let i = -1; i <= 1; i++) {
    K.save();
    K.strokeStyle = accentA(0.5);
    K.lineWidth = 3;
    K.beginPath();
    for (let k = 0; k <= 8; k++) {
      const y = -40 * s - k * 16 * s;
      const x = i * 70 * s + Math.sin(t * 6 + k * 0.9 + i) * 6 * s;
      if (k === 0) K.moveTo(x, y);
      else K.lineTo(x, y);
    }
    K.stroke();
    K.restore();
  }
}

// ── coins ──
function wdCoinGlyph(K, x, y, r, hot) {
  K.save();
  K.translate(x, y);
  K.scale(1, 0.34);
  text(K, 'T', 0, r * 0.36, { font: F.anton, weight: 800, size: r * 1.0, color: hot ? '#FFFFFF' : C.ink });
  K.restore();
}

function wdCoinRim(K, x, y, r) {
  for (let i = 0; i < 14; i++) {
    const a = Math.PI * (0.08 + 0.84 * i / 13);
    const px = x + Math.cos(a) * r, py = y + 8 + Math.sin(a) * r * 0.34;
    line(K, px, py - 4, px, py + 3, 'rgba(255,255,255,0.35)', 2);
  }
}

function wdCoinShine(K, x, y, r, t) {
  const k = (t * 0.4) % 1;
  K.save();
  K.beginPath();
  K.ellipse(x, y, r, r * 0.34, 0, 0, TAU);
  K.clip();
  fillRR(K, x - r + k * 2 * r - 10, y - r, 14, r * 2, 0, 'rgba(255,255,255,0.35)');
  K.restore();
}

// ── agent node ──
function wdAntenna(K, r, t, lead, seed) {
  const bob = Math.sin(t * 3 + seed) * 6;
  K.save();
  K.strokeStyle = C.ink;
  K.lineWidth = 5;
  K.lineCap = 'round';
  K.beginPath();
  K.moveTo(0, -r);
  K.quadraticCurveTo(bob, -r - 30, bob * 1.4, -r - 46);
  K.stroke();
  K.restore();
  const on = Math.floor(t * 2 + seed) % 2 === 0;
  circle(K, bob * 1.4, -r - 52, 11, on || lead ? C.red : '#FFFFFF', C.ink, 4);
}

function wdCheeks(K, r, lead) {
  K.save();
  K.globalAlpha = lead ? 0.35 : 0.5;
  K.beginPath();
  K.ellipse(-r * 0.55, r * 0.18, r * 0.14, r * 0.08, 0, 0, TAU);
  K.ellipse(r * 0.55, r * 0.18, r * 0.14, r * 0.08, 0, 0, TAU);
  K.fillStyle = lead ? '#FFFFFF' : C.red;
  K.fill();
  K.restore();
}

function wdLeds(K, r, t, busy) {
  for (let i = 0; i < 3; i++) {
    const on = busy ? (Math.floor(t * 8) + i) % 3 === 0 : i === 0;
    circle(K, -16 + i * 16, r * 0.72, 4.5, on ? C.red : '#CFCBC2');
  }
}

function wdNodeBolts(K, r) {
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => circle(K, a * (r - 16), b * (r - 16), 3.5, '#CFCBC2'));
}

// ── window ──
function wdGutter(K, x, y, h, n) {
  fillRR(K, x, y, 46, h, 0, '#FAF8F4');
  line(K, x + 46, y, x + 46, y + h, HAIR, 2);
  for (let i = 0; i < n; i++) wfMono(K, String(i + 1), x + 34, y + 40 + i * 40, 16, '#CFCBC2', 'right');
}

function wdScrollThumb(K, x, y, h, p) {
  fillRR(K, x, y, 8, h, 4, '#F3F1EC');
  fillRR(K, x, y + (h - 80) * clamp(p), 8, 80, 4, '#CFCBC2');
}

function wdCodeLines(K, x, y, w, t, t0, rows, seed) {
  const R = rng(seed || 5);
  for (let i = 0; i < rows; i++) {
    const p = clamp((t - t0 - i * 0.08) / 0.2);
    if (p <= 0) continue;
    const lw = (0.3 + R() * 0.6) * w * p;
    const kind = R();
    fillRR(K, x + (kind > 0.7 ? 30 : 0), y + i * 30, lw, 14, 7, kind > 0.85 ? accentA(0.7) : (kind > 0.5 ? '#CFCBC2' : '#E6E3DC'));
  }
}

// ── clock ──
function wdClockNumerals(K, r) {
  [['12', 0], ['3', 0.25], ['6', 0.5], ['9', 0.75]].forEach(([s, f]) => {
    const a = f * TAU;
    text(K, s, Math.sin(a) * r * 0.62, -Math.cos(a) * r * 0.62 + 12, { font: F.anton, weight: 800, size: 34, color: C.ink });
  });
}

function wdClockSecond(K, r, t) {
  const a = Math.floor(t * 4) / 4 * TAU * 0.25;
  line(K, -Math.sin(a) * r * 0.15, Math.cos(a) * r * 0.15, Math.sin(a) * r * 0.82, -Math.cos(a) * r * 0.82, C.red, 2);
}

function wdClockBells(K, r, t, ringing) {
  const sh = ringing ? Math.sin(t * 60) * 6 : 0;
  [-1, 1].forEach(sd => {
    K.save();
    K.translate(sd * r * 0.62, -r * 0.86);
    K.rotate((sd * 30 + sh) * D2R);
    K.beginPath();
    K.arc(0, 0, r * 0.3, Math.PI, 0);
    K.closePath();
    K.fillStyle = '#FFFFFF';
    K.fill();
    K.strokeStyle = C.ink;
    K.lineWidth = 4;
    K.stroke();
    K.restore();
  });
  line(K, -r * 0.2, -r * 1.12, r * 0.2, -r * 1.12, C.ink, 5);
}

function wdClockFeet(K, r) {
  line(K, -r * 0.55, r * 0.8, -r * 0.75, r * 1.05, C.ink, 6);
  line(K, r * 0.55, r * 0.8, r * 0.75, r * 1.05, C.ink, 6);
}

// ── week strip ──
function wdDayDate(K, x, y, w, i, burnt) {
  wfMono(K, String(10 + i), x + w - 12, y + 24, 14, burnt ? 'rgba(255,255,255,0.6)' : '#B8B1A6', 'right');
}

function wdDayBattery(K, x, y, lvl, burnt) {
  strokeRR(K, x, y, 34, 16, 4, burnt ? 'rgba(255,255,255,0.7)' : C.ink, 2);
  fillRR(K, x + 34, y + 5, 3, 6, 1, burnt ? 'rgba(255,255,255,0.7)' : C.ink);
  fillRR(K, x + 3, y + 3, 28 * clamp(lvl), 10, 2, burnt ? C.red : C.ink);
}

// ── bug ──
function wdBugWings(K, s, t, squash) {
  const flap = (1 - squash) * Math.abs(Math.sin(t * 20)) * 0.3;
  [-1, 1].forEach(sd => {
    K.save();
    K.rotate(sd * (0.35 + flap));
    K.beginPath();
    K.ellipse(sd * 22 * s, 2 * s, 16 * s, 34 * s, 0, 0, TAU);
    K.fillStyle = 'rgba(255,255,255,0.55)';
    K.fill();
    K.strokeStyle = C.ink;
    K.lineWidth = 2;
    K.stroke();
    K.restore();
  });
}

function wdBugSpots(K, s) {
  [[-12, -4], [12, 4], [-8, 22], [10, 28]].forEach(([x, y]) => circle(K, x * s, y * s, 5 * s, C.ink));
}

// ── receipt ──
function wdReceiptLogo(K, y) {
  circle(K, -60, y, 12, null, C.ink, 3);
  sparkle4(K, -60, y, 7, C.red);
  wfMono(K, 'CLAUDE CODE', 10, y + 6, 18, C.ink, 'center');
}

function wdReceiptFoot(K, w, h) {
  wdBarcode(K, -w / 2 + 40, h / 2 - 34, w - 80, 22, 11, C.ink);
}

// ── tab ──
function wdTabStripes(K, x, y, w, h) {
  K.save();
  rr(K, x, y, w, h, 0);
  K.clip();
  K.strokeStyle = 'rgba(255,255,255,0.18)';
  K.lineWidth = 6;
  for (let i = 0; i < w + h; i += 22) {
    K.beginPath();
    K.moveTo(x + i, y);
    K.lineTo(x + i - h, y + h);
    K.stroke();
  }
  K.restore();
}

// ── sticky note ──
function wdTape(K, x, y, w, rot) {
  K.save();
  K.translate(x, y);
  K.rotate(rot * D2R);
  fillRR(K, -w / 2, -14, w, 28, 3, 'rgba(255,255,255,0.65)');
  strokeRR(K, -w / 2, -14, w, 28, 3, 'rgba(0,0,0,0.12)', 2);
  K.restore();
}

function wdFold(K, x, y, s) {
  K.beginPath();
  K.moveTo(x, y);
  K.lineTo(x - s, y);
  K.lineTo(x, y - s);
  K.closePath();
  K.fillStyle = '#E8C964';
  K.fill();
}

// ── plate under a coin stack ──
function wdPlateRim(K, x, y, w) {
  line(K, x - w / 2 + 20, y + 16, x + w / 2 - 20, y + 16, 'rgba(255,255,255,0.4)', 3);
}

// a ruler next to a stack, counting coins
function wdRuler(K, x, y0, step, n, upto, hot) {
  line(K, x, y0, x, y0 - step * (n - 1), C.ink, 3);
  for (let i = 0; i < n; i++) {
    const y = y0 - i * step;
    const lit = i < upto;
    line(K, x, y, x + (i % 5 === 4 ? 22 : 12), y, lit ? (hot ? C.red : C.ink) : '#CFCBC2', 3);
    if (i % 5 === 4) wfMono(K, String(i + 1), x + 28, y + 6, 18, lit ? (hot ? C.red : C.ink) : '#CFCBC2', 'left');
  }
}

// ── small glyphs for the rule board answers ──
function wdGlyphOneWin(K, x, y, c) {
  strokeRR(K, x - 22, y - 16, 44, 32, 6, c, 4);
  line(K, x - 22, y - 6, x + 22, y - 6, c, 3);
}

function wdGlyphTwoWin(K, x, y, c) {
  strokeRR(K, x - 26, y - 18, 30, 24, 5, c, 3);
  strokeRR(K, x - 4, y - 6, 30, 24, 5, c, 3);
}

function wdGlyphTree(K, x, y, c) {
  circle(K, x, y - 14, 7, c);
  [-18, 0, 18].forEach(dx => {
    line(K, x, y - 8, x + dx, y + 10, c, 3);
    circle(K, x + dx, y + 14, 5, c);
  });
}

function wdGlyph(K, kind, x, y, c) {
  if (kind === 1) wdGlyphOneWin(K, x, y, c);
  if (kind === 2) wdGlyphTwoWin(K, x, y, c);
  if (kind === 3) wdGlyphTree(K, x, y, c);
}

// ── screws on a board's corners ──
function wdScrew(K, x, y, rot) {
  circle(K, x, y, 9, '#F3F1EC', C.ink, 3);
  K.save();
  K.translate(x, y);
  K.rotate(rot);
  line(K, -5, 0, 5, 0, C.ink, 2.5);
  K.restore();
}

function wdScrews(K, x, y, w, h) {
  wdScrew(K, x + 22, y + 22, 0.4);
  wdScrew(K, x + w - 22, y + 22, 1.1);
  wdScrew(K, x + 22, y + h - 22, 2.0);
  wdScrew(K, x + w - 22, y + h - 22, 0.7);
}

// ═════════════ craft layer: shading, texture and small print on the props ═════════════

// a printed guilloche wave pattern on the pass (security-print look)
function wdGuilloche(K, w, h, t) {
  K.save();
  rr(K, -w / 2, -h / 2, w, h, 30);
  K.clip();
  K.strokeStyle = accentA(0.1);
  K.lineWidth = 2;
  for (let k = 0; k < 6; k++) {
    K.beginPath();
    for (let i = 0; i <= 60; i++) {
      const x = -w / 2 + i * w / 60;
      const y = -h / 2 + 40 + k * 10 + Math.sin(i * 0.4 + k * 0.9) * 12;
      if (i === 0) K.moveTo(x, y);
      else K.lineTo(x, y);
    }
    K.stroke();
  }
  K.restore();
}

// stitched dashes just inside a pill's edge
function wdStitch(K, x, y, w, h, r, col) {
  K.save();
  K.setLineDash([8, 7]);
  strokeRR(K, x + 8, y + 8, w - 16, h - 16, Math.max(4, r - 8), col || '#CFCBC2', 2);
  K.restore();
}

// a shine streak across a pill
function wdShine(K, x, y, w, h) {
  K.save();
  K.globalAlpha = 0.35;
  fillRR(K, x + h * 0.6, y + 10, w * 0.35, 8, 4, '#FFFFFF');
  K.restore();
}

// corner ornaments on a card's front
function wdCorners(K, w, h, col) {
  const c = col || C.ink;
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => {
    const x = a * (w / 2 - 22), y = b * (h / 2 - 22);
    line(K, x, y, x - a * -18, y, c, 3);
    line(K, x, y, x, y - b * -18, c, 3);
  });
}

// a bevel on the right and bottom of an agent node (reads as a solid block)
function wdBevel(K, r, lead) {
  K.save();
  rr(K, -r, -r, r * 2, r * 2, r * 0.5);
  K.clip();
  fillRR(K, r - 18, -r, 18, r * 2, 0, lead ? 'rgba(0,0,0,0.12)' : 'rgba(0,0,0,0.06)');
  fillRR(K, -r, r - 16, r * 2, 16, 0, lead ? 'rgba(0,0,0,0.12)' : 'rgba(0,0,0,0.06)');
  fillRR(K, -r + 14, -r + 12, r * 0.7, 10, 5, 'rgba(255,255,255,0.35)');
  K.restore();
}

// glass glare on the clock face
function wdGlare(K, r) {
  K.save();
  K.beginPath();
  K.arc(0, 0, r - 6, 0, TAU);
  K.clip();
  K.beginPath();
  K.ellipse(-r * 0.35, -r * 0.45, r * 0.5, r * 0.18, -0.6, 0, TAU);
  K.fillStyle = 'rgba(255,255,255,0.4)';
  K.fill();
  K.restore();
  circle(K, 0, 0, r - 10, null, '#E6E3DC', 3);
}

// binder rings on top of the week strip
function wdRings(K, total, h) {
  for (let i = 0; i < 4; i++) {
    const x = -total / 2 + 60 + i * (total - 120) / 3;
    K.save();
    K.strokeStyle = C.ink;
    K.lineWidth = 5;
    K.beginPath();
    K.ellipse(x, -h / 2 - 70, 10, 18, 0, Math.PI * 0.9, Math.PI * 2.1);
    K.stroke();
    K.restore();
  }
}

// dot-matrix texture lines on the receipt
function wdDotMatrix(K, w, h) {
  K.save();
  K.globalAlpha = 0.25;
  for (let y = -h / 2 + 90; y < h / 2 - 130; y += 8) {
    for (let x = -w / 2 + 22; x < w / 2 - 22; x += 16) circle(K, x, y, 0.9, C.ink);
  }
  K.restore();
}

// a small avatar dot for a chat message (you = a person glyph, claude = a sparkle)
function wdAvatar(K, x, y, who) {
  if (who === 'you') {
    circle(K, x, y, 16, '#FFFFFF', C.ink, 3);
    circle(K, x, y - 4, 5, C.ink);
    K.beginPath();
    K.arc(x, y + 10, 8, Math.PI, 0);
    K.fillStyle = C.ink;
    K.fill();
  } else {
    circle(K, x, y, 16, C.red);
    sparkle4(K, x, y, 9, '#FFFFFF');
  }
}

// a timestamp under a message
function wdStamp(K, x, y, i) {
  wfMono(K, '10:' + String(12 + i * 3).padStart(2, '0'), x, y, 14, '#B8B1A6', 'right');
}

// a resize grip in a window's bottom-right corner
function wdGrip(K, x, y) {
  for (let i = 0; i < 3; i++) line(K, x - 6 - i * 8, y - 4, x - 4, y - 6 - i * 8, '#CFCBC2', 2.5);
}

// an inner top shadow under a window's title bar
function wdInnerShadow(K, x, y, w) {
  for (let i = 0; i < 4; i++) {
    K.save();
    K.globalAlpha = 0.05 * (4 - i);
    fillRR(K, x, y + i * 3, w, 3, 0, C.ink);
    K.restore();
  }
}
