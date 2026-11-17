// ═════════════ Fable 5.2 reel covers · four options (render: kit frames <project> 5 --only thA|thB|thC|thD) ═════════════
// Screen-space layout (1080 × 1920). Instagram's grid shows the centre 3:4 (y ≈ 240–1680), so headline + face stay inside it.
ASSETS.push(['me', 'assets/me_cut.png']);
ASSETS.push(['meSad', 'assets/me_sad_cut.png']);

// ── shared bits ──
function thHead(K, lines, y0, size, accentIdx, o = {}) {
  // lines: array of strings; words wrapped in * are accent + marker underline
  lines.forEach((ln, i) => {
    const y = y0 + i * size * 0.98;
    const parts = ln.split(/(\*[^*]+\*)/).filter(Boolean);
    const f = { font: F.anton, size, ls: 1 };
    const widths = parts.map(p => measure(K, p.replace(/\*/g, ''), f));
    let x = (o.x || 540) - widths.reduce((a, b) => a + b, 0) / 2;
    parts.forEach((p, k) => {
      const hot = p.startsWith('*');
      const s = p.replace(/\*/g, '');
      if (hot) fillRR(K, x - 6, y + size * 0.05, widths[k] + 12, size * 0.09, 6, C.ink);
      text(K, s, x, y, { ...f, align: 'left', color: hot ? C.red : C.ink });
      x += widths[k];
    });
  });
}
function thPhoto(K, x, y, w, rot = 0) {
  const im = IMG.me; if (!im) return;
  const h = w * im.height / im.width;
  stickerDraw(K, k => { k.save(); k.translate(x + w / 2, y + h / 2); k.rotate(rot * D2R); k.drawImage(im, -w / 2, -h / 2, w, h); k.restore(); }, 14);
}
function thPill(K, str, cx, cy, o = {}) {
  const f = { font: F.voice, size: o.size || 34, ls: 2 };
  const w = measure(K, str, f) + 52, h = (o.size || 34) + 30;
  fillRR(K, cx - w / 2 + 6, cy - h / 2 + 7, w, h, h / 2, C.ink);
  fillRR(K, cx - w / 2, cy - h / 2, w, h, h / 2, o.fill || C.ink);
  if (o.fill && o.fill !== C.ink) strokeRR(K, cx - w / 2, cy - h / 2, w, h, h / 2, C.ink, 3);
  text(K, str, cx, cy + (o.size || 34) * 0.36, { ...f, color: o.color || '#FFFDF9' });
}
function thArrow(K, x0, y0, x1, y1, bend = 60) { arrow(K, x0, y0, x1, y1, 1, { col: C.red, lw: 10, bend }); }
function thSpark(K, x, y, r) { for (let i = 0; i < 8; i++) { const a = i * TAU / 8; line(K, x + Math.cos(a) * r * 0.45, y + Math.sin(a) * r * 0.45, x + Math.cos(a) * r, y + Math.sin(a) * r, C.red, 6); } }
const thBase = { noHeadline: t => true, noChrome: true, guy: t => null };

// ── A · URGENCY: the machine on loan, RETURN BY 16 NOV ──
(() => {
  SC.thA = { ...thBase,
    draw: (T, K, t) => {
      X([T, K], 600, 830, 1.05, -4, () => fbUnit(T, K, 0.4, { dial: 4, hot: true, lamp: 1 }));
      X([T, K], 880, 600, 1.15, 0, () => fbTag(T, K, 0.4, { swing: 12 }));
    },
    top: (T, K, t) => {
      thHead(K, ['USE IT BEFORE', '*16 NOV*'], 330, 170);
      thPill(K, 'FABLE 5.2 · IN YOUR CLAUDE PLAN', 540, 560, { size: 30 });
      thPhoto(K, -60, 1080, 760, -3);
      thArrow(K, 560, 1290, 760, 1080, -70);
      thSpark(K, 980, 980, 60);
    } };
})();

// ── B · THE NUMBER: nearly 2× Opus ──
(() => {
  function thTower(K, x, base, hgt, w, label, val, hot) {
    fillRR(K, x + 10, base - hgt + 12, w, hgt, 14, C.ink);
    fillRR(K, x, base - hgt, w, hgt, 14, hot ? C.red : '#1E2A44'); strokeRR(K, x, base - hgt, w, hgt, 14, C.ink, 4);
    for (let y = base - hgt + 40; y < base - 10; y += 40) line(K, x + 14, y, x + w - 14, y, 'rgba(255,253,249,0.25)', 3);
    text(K, val, x + w / 2, base - hgt - 26, { font: F.anton, size: 96, color: hot ? C.red : '#1E2A44' });
    fillRR(K, x - 6, base + 14, w + 12, 60, 10, '#FFFDF9'); strokeRR(K, x - 6, base + 14, w + 12, 60, 10, C.ink, 3);
    text(K, label, x + w / 2, base + 56, { font: F.voice, size: 30, color: C.ink });
  }
  SC.thB = { ...thBase,
    top: (T, K, t) => {
      thHead(K, ['FABLE 5.2 NEARLY', '*DOUBLED* OPUS'], 330, 150);
      const base = 1330;
      thTower(K, 590, base, 640, 190, 'FABLE 5.2', '41%', true);
      thTower(K, 820, base, 330, 190, 'OPUS 5.5', '21%', false);
      stamp(K, T, '×2', 930, 690, 1, { size: 100, rot: -12 });
      text(K, 'REMOTE LABOR INDEX', 815, 1460, { font: F.mono, weight: 700, size: 24, color: '#8a8076' });
      thPhoto(K, -110, 1150, 720, 2);
    } };
})();

// ── C · THE SECRET COMMAND: a redacted /advisor line ──
(() => {
  SC.thC = { ...thBase,
    top: (T, K, t) => {
      thHead(K, ['TYPE THIS IN', '*CLAUDE CODE*'], 330, 160);
      // dark terminal
      const x = 90, y = 600, w = 900, h = 380;
      fillRR(K, x + 14, y + 16, w, h, 26, C.ink);
      fillRR(K, x, y, w, h, 26, FB_DARK); strokeRR(K, x, y, w, h, 26, C.ink, 4);
      [C.red, '#E6E3DC', '#8a8076'].forEach((c, i) => circle(K, x + 44 + i * 34, y + 40, 11, c));
      text(K, 'claude', x + w / 2, y + 50, { font: F.mono, weight: 700, size: 24, color: '#8a8076' });
      text(K, '> /advisor', x + 60, y + 190, { font: F.mono, weight: 700, size: 92, color: '#FFFDF9', align: 'left' });
      fillRR(K, x + 140, y + 236, 460, 92, 12, C.red);                          // the redacted word
      for (let i = 0; i < 9; i++) line(K, x + 160 + i * 50, y + 318, x + 196 + i * 50, y + 246, 'rgba(25,22,20,0.35)', 8);
      text(K, '?', x + 680, y + 316, { font: F.anton, size: 110, color: '#FFFDF9' });
      scribbleCircle(K, x + 370, y + 282, 290, 74, 1, C.red, 7, 3);
      thPill(K, 'THE TRICK THAT MAKES FABLE 5.2 LAST', 540, 1060, { size: 30, fill: '#FFFDF9', color: C.ink });
      thPhoto(K, 210, 1150, 680, 0);
    } };
})();

// ── D · THE WARNING: don't waste it ──
(() => {
  SC.thD = { ...thBase,
    draw: (T, K, t) => {
      X([T, K], 310, 760, 1.0, -6, () => fbUnit(T, K, 0.4, { dial: 4, hot: true, lamp: 1 }));
      X([T, K], 860, 780, 1.05, 4, () => fbTank(T, K, 0.4, { level: 0.18, cap: true, hot: true, drain: 1 }));
    },
    top: (T, K, t) => {
      thHead(K, ["DON'T *WASTE*", 'FABLE 5.2'], 330, 170);
      stamp(K, T, 'MOST PEOPLE DO', 540, 640, 1, { size: 64, rot: -6 });
      thPhoto(K, 110, 1110, 740, -2);
      thArrow(K, 880, 1180, 940, 1000, 60);
    } };
})();

// ── E · BEFORE / AFTER split: Fable all day (limit hit) vs Opus + Fable advisor (still going) ──
(() => {
  function thPhotoClip(K, im, x, y, w, panel, filter) {
    if (!im) return;
    const h = w * im.height / im.width;
    K.save(); rr(K, panel.x, panel.y, panel.w, panel.h, 30); K.clip();
    if (filter) K.filter = filter;
    K.drawImage(im, x, y, w, h);
    K.filter = 'none'; K.restore();
  }
  function thPanel(K, p, fill) {
    fillRR(K, p.x + 12, p.y + 14, p.w, p.h, 30, C.ink);
    fillRR(K, p.x, p.y, p.w, p.h, 30, fill);
  }
  function thMiniTank(K, cx, cy, lvl, hot, label) {
    const w = 120, h = 210, x = cx - w / 2, y = cy - h / 2;
    fillRR(K, x + 8, y + 10, w, h, 22, C.ink);
    fillRR(K, x, y, w, h, 22, '#FFFDF9');
    K.save(); rr(K, x + 8, y + 8, w - 16, h - 16, 16); K.clip();
    const top = y + 8 + (h - 16) * (1 - lvl);
    K.beginPath(); K.moveTo(x, top);
    for (let i = 0; i <= 10; i++) K.lineTo(x + i * w / 10, top + Math.sin(i * 1.3) * 5);
    K.lineTo(x + w, y + h); K.lineTo(x, y + h); K.closePath(); K.fillStyle = hot ? C.red : '#2A2B30'; K.fill();
    K.restore();
    strokeRR(K, x, y, w, h, 22, C.ink, 4);
    for (let i = 1; i < 5; i++) line(K, x + w - 26, y + h * i / 5, x + w - 10, y + h * i / 5, C.ink, 2);
    text(K, label, cx, y - 16, { font: F.voice, size: 24, color: C.ink });
  }
  function thSweat(K, x, y, s) {
    K.beginPath(); K.moveTo(x, y - 30 * s); K.quadraticCurveTo(x + 18 * s, y, x, y + 14 * s); K.quadraticCurveTo(x - 18 * s, y, x, y - 30 * s);
    K.fillStyle = '#9FD3F0'; K.fill(); K.lineWidth = 3; K.strokeStyle = C.ink; K.stroke();
  }
  SC.thE = { ...thBase,
    top: (T, K, t) => {
      thHead(K, ['MAKE FABLE 5.2', 'LAST *ALL WEEK*'], 300, 150);
      const L = { x: 40, y: 560, w: 490, h: 1120 }, R = { x: 550, y: 560, w: 490, h: 1120 };
      thPanel(K, L, '#DAD7CF'); thPanel(K, R, '#FFFDF9');
      const im = IMG.me;
      // photos, bottom-anchored in each panel
      thPhotoClip(K, IMG.meSad, L.x - 140, L.y + 500, 720, L, 'grayscale(1) contrast(1.05) brightness(0.95)');
      thPhotoClip(K, im, R.x - 90, R.y + 470, 680, R, null);
      strokeRR(K, L.x, L.y, L.w, L.h, 30, C.ink, 5); strokeRR(K, R.x, R.y, R.w, R.h, 30, C.ink, 5);
      // headers
      fillRR(K, L.x + 30, L.y + 30, L.w - 60, 70, 14, C.ink);
      text(K, 'BEFORE', L.x + L.w / 2, L.y + 80, { font: F.voice, size: 36, color: '#FFFDF9', ls: 1 });
      fillRR(K, R.x + 30, R.y + 30, R.w - 60, 70, 14, C.red);
      text(K, 'AFTER ONE SETTING', R.x + R.w / 2, R.y + 80, { font: F.voice, size: 36, color: '#FFFDF9', ls: 1 });
      // tanks
      thMiniTank(K, L.x + L.w / 2, L.y + 300, 0.04, false, 'WEEKLY LIMIT');
      thMiniTank(K, R.x + R.w / 2, R.y + 300, 0.82, true, 'WEEKLY LIMIT');
      // verdicts
      stamp(K, T, 'LIMIT HIT', L.x + L.w / 2, L.y + 470, 1, { size: 64, rot: -9 });
      thPill(K, 'STILL GOING ✓', R.x + R.w / 2, R.y + 470, { size: 34, fill: '#FFFDF9', color: C.ink });
      thSweat(K, L.x + 62, L.y + 650, 1.1);
      for (let i = 0; i < 3; i++) { const a = -0.9 + i * 0.5; line(K, R.x + 400 + Math.cos(a) * 30, R.y + 600 + Math.sin(a) * 30, R.x + 400 + Math.cos(a) * 62, R.y + 600 + Math.sin(a) * 62, C.red, 6); }
      // the arrow between panels
      circle(K, 540, 1080, 52, C.red, C.ink, 5);
      text(K, '→', 540, 1104, { font: F.grot, weight: 800, size: 70, color: '#FFFDF9' });
      thPill(K, 'WHICH SETTING? WATCH →', 540, 1770, { size: 34 });
    } };
})();
