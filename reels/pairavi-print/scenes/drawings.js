const PAIR_INK = C;
const PAIR_ART = (() => {
const INK = PAIR_INK;
const C = {
  get ink() { return INK.ink; },
  get paper() { return INK.paper; },
  get rust() { return INK.redD; },
  get teal() { return INK.redD; },
  get coral() { return '#eebba6'; },
  get softTeal() { return '#ded7c9'; },
  get red() { return INK.redD; },
  pale: '#e8dcc6',
  blue: '#3b393b',
  sky: '#d9d5cd',
  gold: '#c09b70',
  white: '#fffaf0',
  muted: '#665e56',
};
const GRN = '#8f7157';
const SIZE = 768;
function shape(g, x, y, w, h, radius, fill, outline, lineWidth) {
  g.beginPath();
  g.roundRect(x, y, w, h, radius);
  if (fill) {
    g.fillStyle = fill;
    g.fill();
  }
  if (outline) {
    g.strokeStyle = outline;
    g.lineWidth = lineWidth;
    g.stroke();
  }
}

function disk(g, x, y, radius, fill, outline, lineWidth) {
  g.beginPath();
  g.arc(x, y, radius, 0, Math.PI * 2);
  if (fill) {
    g.fillStyle = fill;
    g.fill();
  }
  if (outline) {
    g.strokeStyle = outline;
    g.lineWidth = lineWidth;
    g.stroke();
  }
}

function path(g, points, color, width, fill = null) {
  g.beginPath();
  g.moveTo(...points[0]);
  for (const point of points.slice(1)) g.lineTo(...point);
  if (fill) {
    g.closePath();
    g.fillStyle = fill;
    g.fill();
  }
  if (color) {
    g.strokeStyle = color;
    g.lineWidth = width;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.stroke();
  }
}

function type(g, text, x, y, {
  size = 34, color = C.ink, max = SIZE - x * 2, align = 'left', face = 'Inter',
} = {}) {
  g.fillStyle = color;
  g.textAlign = align;
  g.textBaseline = 'alphabetic';
  g.font = "800 " + size + "px '" + face + "', 'Fallback', sans-serif";
  g.fillText(text, x, y, max);
}

function rule(g, x1, y1, x2, y2, color = C.muted, width = 3) {
  path(g, [[x1, y1], [x2, y2]], color, width);
}

function perforation(g, x, y, length) {
  g.save();
  g.setLineDash([6, 10]);
  rule(g, x, y, x + length, y, '#987d63', 2);
  g.restore();
}

function printLines(g, x, y, lengths, { step = 21, color = C.muted, width = 4 } = {}) {
  lengths.forEach((length, row) => {
    rule(g, x, y + row * step, x + length, y + row * step, color, width);
  });
}

function pill(g, text, x, y, w, fill = C.teal, color = C.white) {
  shape(g, x, y, w, 44, 22, fill, null, 0);
  type(g, text, x + w / 2, y + 30, { align: 'center', size: 24, color, max: w - 20 });
}

function check(g, x, y, size = 31, color = C.teal) {
  path(g, [
    [x - size * 0.54, y],
    [x - size * 0.15, y + size * 0.35],
    [x + size * 0.56, y - size * 0.4],
  ], color, Math.max(4, size / 5));
}

function arrow(g, x, y, dx, color = C.teal) {
  rule(g, x, y, x + dx, y, color, 8);
  const end = x + dx;
  const sign = Math.sign(dx);
  path(g, [[end - sign * 21, y - 19], [end, y], [end - sign * 21, y + 19]], color, 8);
}

function stamp(g, text, x, y, w, color = C.rust) {
  g.save();
  g.translate(x, y);
  g.rotate(-0.08);
  shape(g, -w / 2, -29, w, 58, 8, null, color, 4);
  shape(g, -w / 2 + 8, -21, w - 16, 42, 3, null, color, 1);
  type(g, text, 0, 10, { size: 28, max: w - 30, align: 'center', color });
  g.restore();
}

function paper(g, x, y, w, h, fill = C.white, fold = 36) {
  path(g, [
    [x, y], [x + w - fold, y], [x + w, y + fold], [x + w, y + h], [x, y + h],
  ], C.ink, 3, fill);
  path(g, [
    [x + w - fold, y], [x + w - fold, y + fold], [x + w, y + fold],
  ], C.ink, 3, C.pale);
}

function envelope(g, x, y, w, h, { sealed = true, color = C.white } = {}) {
  shape(g, x, y, w, h, 10, color, C.ink, 3);
  path(g, [[x + 5, y + h - 4], [x + w / 2, y + h * 0.46], [x + w - 5, y + h - 4]], '#9b8064', 3);
  if (sealed) {
    path(g, [[x + 3, y + 4], [x + w * 0.5, y + h * 0.67], [x + w - 3, y + 4]], C.ink, 3, C.pale);
    disk(g, x + w / 2, y + h * 0.64, 15, C.rust, C.ink, 2);
  } else {
    path(g, [[x, y + 2], [x + w / 2, y - h * 0.65], [x + w, y + 2]], C.ink, 3, C.pale);
    rule(g, x + 6, y + 6, x + w - 6, y + 6, C.ink);
  }
}

function clock(g, x, y, r, value, color = C.rust) {
  disk(g, x, y, r, C.white, C.ink, 4);
  disk(g, x, y, r - 11, null, C.pale, 3);
  for (let i = 0; i < 12; i++) {
    const theta = i * Math.PI / 6;
    const inner = r - (i % 3 === 0 ? 25 : 20);
    rule(g,
      x + Math.sin(theta) * inner, y + Math.cos(theta) * inner,
      x + Math.sin(theta) * (r - 14), y + Math.cos(theta) * (r - 14),
      C.ink, 3);
  }
  const angle = Math.PI * 2 * value;
  rule(g, x, y, x + Math.sin(angle) * r * 0.62, y - Math.cos(angle) * r * 0.62, color, 7);
  disk(g, x, y, 8, C.ink);
}

function ladder(g, x, y, w, h, count, active = count, color = C.teal) {
  rule(g, x, y, x, y + h, C.ink, 7);
  rule(g, x + w, y, x + w, y + h, C.ink, 7);
  for (let i = 0; i < count; i++) {
    const lineY = y + (i + 0.5) * h / count;
    rule(g, x, lineY, x + w, lineY, i < active ? color : C.pale, 11);
  }
}

function phone(g, x, y, w, h, draw) {
  shape(g, x - 5, y + 10, w + 10, h, 36, '#543c31', null, 0);
  shape(g, x, y, w, h, 31, C.ink, '#756756', 3);
  shape(g, x + 12, y + 14, w - 24, h - 28, 22, C.paper, null, 0);
  g.save();
  g.beginPath();
  g.roundRect(x + 12, y + 14, w - 24, h - 28, 22);
  g.clip();
  draw(g, x + 24, y + 44, w - 48, h - 80);
  g.restore();
  shape(g, x + w / 2 - 26, y + 19, 52, 8, 4, C.ink, null, 0);
}

function cardWindow(g, x, y, w, h, label, dark = false) {
  shape(g, x, y, w, h, 17, dark ? C.ink : C.white, C.ink, 3);
  shape(g, x, y, w, 52, [17, 17, 0, 0], dark ? C.blue : C.pale, C.ink, 3);
  disk(g, x + 26, y + 26, 6, C.red);
  disk(g, x + 47, y + 26, 6, C.gold);
  disk(g, x + 68, y + 26, 6, GRN);
  type(g, label, x + 90, y + 35, { size: 25, color: dark ? C.white : C.ink, max: w - 110 });
}

function flag(g, x, y, w) {
  const bands = ['#e18b41', C.white, '#4d855a'];
  bands.forEach((color, i) => {
    shape(g, x, y + i * w / 5, w, w / 5, 0, color, null, 0);
  });
  const r = w / 11;
  const cx = x + w / 2;
  const cy = y + w * 0.3;
  disk(g, cx, cy, r, null, C.blue, 3);
  for (let i = 0; i < 24; i++) {
    const a = i * Math.PI / 12;
    rule(g, cx, cy, cx + Math.cos(a) * r, cy + Math.sin(a) * r, C.blue, 1);
  }
}

const art = { shape, disk, path, type, rule, perforation, printLines, pill };

return { C, art, arrow, cardWindow, check, clock, envelope, flag, ladder, paper, phone, stamp };
})();
