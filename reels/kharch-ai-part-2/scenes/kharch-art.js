// Kharch's receipt trail. Drawn for this two-part story; real app screens retain their original pixels.
const KA = {};

function khType(K, value, x, y, size = 42, color = C.ink, align = 'center') {
  text(K, value, x, y, {
    font: F.grot,
    weight: 750,
    size,
    color,
    align,
  });
}

function khCaps(K, value, x, y, size = 48, color = C.ink, align = 'center') {
  text(K, value, x, y, {
    font: F.voice,
    weight: 650,
    size,
    color,
    align,
    ls: 0.5,
  });
}

function khMeta(K, value, x, y, color = C.ink, align = 'left') {
  text(K, value, x, y, {
    font: F.mono,
    weight: 500,
    size: 23,
    color,
    align,
  });
}

function khBorder(T, K, x, y, w, h, r = 16) {
  fillRR(T, x + 12, y + 15, w, h, r, C.k45);
  fillRR(K, x, y, w, h, r, CARD);
  strokeRR(K, x, y, w, h, r, C.ink, 3);
}

function khTape(T, K, x, y, w, label, t, at, hot = false) {
  const scale = 1 + ring(t - at, 3, 9) * 0.045;
  X([T, K], x, y, scale, -1.5, () => {
    fillRR(T, -w / 2 + 7, -29 + 8, w, 58, 3, C.k30);
    fillRR(K, -w / 2, -29, w, 58, 3, hot ? C.red : CARD);
    strokeRR(K, -w / 2, -29, w, 58, 3, C.ink, 2.5);
    khCaps(K, label, 0, 13, 35, hot ? CARD : C.ink);
  });
}

function khFastener(K, x, y, t) {
  circle(K, x, y, 7, C.paper, C.ink, 2);
  const a = Math.sin(t * 0.9) * 0.15;
  line(K, x - 4, y - a, x + 4, y + a, C.ink, 1.5);
}

function khCorner(K, x, y, dx, dy, amount, color = C.red) {
  line(K, x, y, x + dx * amount, y, color, 4);
  line(K, x, y, x, y + dy * amount, color, 4);
}

function khFiducials(K, x, y, w, h, t, color = C.red) {
  const amount = 20 + 3 * Math.sin(t * 2.2);
  khCorner(K, x, y, 1, 1, amount, color);
  khCorner(K, x + w, y, -1, 1, amount, color);
  khCorner(K, x, y + h, 1, -1, amount, color);
  khCorner(K, x + w, y + h, -1, -1, amount, color);
}

function khReceiptSilhouette(K, w, h, fill = CARD) {
  K.beginPath();
  K.moveTo(-w / 2, -h / 2);
  K.lineTo(w / 2, -h / 2);
  K.lineTo(w / 2, h / 2 - 12);
  for (let n = 0; n < 12; n++) {
    const x = w / 2 - n * w / 12;
    K.lineTo(x - w / 24, h / 2);
    K.lineTo(x - w / 12, h / 2 - 12);
  }
  K.closePath();
  K.fillStyle = fill;
  K.fill();
  K.strokeStyle = C.ink;
  K.lineWidth = 3;
  K.stroke();
}

function khReceiptPerforation(K, y, w) {
  for (let x = -w / 2 + 18; x < w / 2 - 15; x += 12) {
    line(K, x, y, x + 5, y, HAIR, 2);
  }
}

function khReceiptBarcode(K, x, y, w, seed) {
  const random = rng(seed);
  let offset = 0;
  while (offset < w) {
    const bar = 1.5 + random() * 3;
    const height = 22 + random() * 10;
    fillRR(K, x + offset, y, bar, height, 0, C.ink);
    offset += bar + 2 + random() * 3;
  }
}

function khReceiptHeading(K, label, w) {
  khMeta(K, 'TRANSACTION', -w / 2 + 22, -114);
  khType(K, label, 0, -62, 31);
  khReceiptPerforation(K, -37, w);
}

function khReceiptTotal(K, value, hot, t) {
  const shake = Math.sin(t * 2) * 0.5;
  text(K, value, shake, 24, {
    font: F.anton,
    weight: 800,
    size: 61,
    color: hot ? C.red : C.ink,
  });
}

function khReceiptFooter(K, category, w, t) {
  khMeta(K, category, -w / 2 + 22, 73);
  khReceiptBarcode(K, -w / 2 + 22, 97, w - 44, 79);
  circle(K, w / 2 - 25, 66, 4, Math.sin(t * 3) > 0 ? C.red : C.ink);
}

function khReceipt(T, K, t, options = {}) {
  const w = options.w || 270;
  const h = 310;
  const hot = options.hot !== false;
  X([T, K], 10, 13, 1, 0, () => khReceiptSilhouette(T, w, h, C.k45));
  khReceiptSilhouette(K, w, h);
  khReceiptHeading(K, options.merchant || 'BLINKIT', w);
  khReceiptTotal(K, options.amount || '₹320', hot, t);
  khReceiptFooter(K, options.category || 'GROCERIES', w, t);
}

function khReceiptMini(T, K, t, options = {}) {
  const w = 230;
  khBorder(T, K, -115, -70, w, 140, 8);
  khMeta(K, options.merchant || 'BLINKIT', -94, -38);
  khType(K, options.amount || '₹320', -94, 12, 44, C.red, 'left');
  khMeta(K, options.category || 'GROCERIES', -94, 48);
  line(K, 76, -35, 93, -35, HAIR, 2);
  circle(K, 86, 16, 8, null, C.ink, 2);
  const a = t * 2;
  line(K, 86, 16, 86 + Math.cos(a) * 5, 16 + Math.sin(a) * 5, C.red, 2);
}

function khReceiptGhost(T, K, t, label, offset) {
  const wobble = Math.sin(t * 2.3 + offset) * 3;
  X([T, K], 0, wobble, 1, 0, () => {
    khBorder(T, K, -137, -64, 274, 128, 8);
    khMeta(K, 'PAYMENT SENT', -116, -31);
    khCaps(K, label, 0, 26, 43, C.ink);
    for (let i = 0; i < 6; i++) {
      fillRR(K, -112 + i * 34, 43, 18, 3, 1, HAIR);
    }
  });
}

function khWalletStitch(K, x, y, w, h) {
  for (let a = x + 15; a < x + w - 10; a += 18) {
    line(K, a, y + 11, a + 7, y + 11, HAIR, 2);
    line(K, a, y + h - 11, a + 7, y + h - 11, HAIR, 2);
  }
  for (let b = y + 21; b < y + h - 17; b += 18) {
    line(K, x + 11, b, x + 11, b + 7, HAIR, 2);
  }
}

function khWalletCard(T, K, t, label, x, y, r) {
  X([T, K], x, y, 1, r + Math.sin(t * 1.2) * 1.5, () => {
    khBorder(T, K, -108, -65, 216, 130, 12);
    khMeta(K, 'PAYMENT', -85, -30);
    khCaps(K, label, -85, 13, 39, C.ink, 'left');
    for (let n = 0; n < 4; n++) circle(K, -82 + 18 * n, 39, 3, C.ink);
    fillRR(K, 54, -44, 29, 25, 5, C.paper);
    strokeRR(K, 54, -44, 29, 25, 5, C.ink, 1.5);
  });
}

function khWallet(T, K, t, at) {
  khWalletCard(T, K, t, 'UPI', -78, -90, -8);
  khWalletCard(T, K, t, 'CARD', 64, -78, 9);
  khBorder(T, K, -230, -64, 460, 268, 28);
  khWalletStitch(K, -230, -64, 460, 268);
  fillRR(K, 105, 4, 149, 102, 19, C.paper);
  strokeRR(K, 105, 4, 149, 102, 19, C.ink, 3);
  circle(K, 166, 55, 12, C.red, C.ink, 3);
  khCaps(K, 'WHERE?', -52, 89, 72, C.red);
  khMeta(K, 'SPENDING TRAIL', -195, 167);
  const p = P(t, at, 0.8, E.outCubic);
  line(K, -195, 180, -195 + 220 * p, 180, C.ink, 3);
}

function khArrowTip(K, x, y, angle, color, size = 17) {
  K.save();
  K.translate(x, y);
  K.rotate(angle);
  K.beginPath();
  K.moveTo(0, 0);
  K.lineTo(-size, -size * 0.62);
  K.lineTo(-size * 0.72, 0);
  K.lineTo(-size, size * 0.62);
  K.closePath();
  K.fillStyle = color;
  K.fill();
  K.restore();
}

function khRoute(K, t, at, start, end, bend = 0, hot = true) {
  const p = P(t, at, 0.5, E.outCubic);
  const col = hot ? C.red : C.ink;
  const cx = (start[0] + end[0]) / 2 + bend;
  const cy = (start[1] + end[1]) / 2;
  K.beginPath();
  for (let n = 0; n <= 50; n++) {
    const u = n / 50 * p;
    const x = (1 - u) ** 2 * start[0] + 2 * (1 - u) * u * cx + u * u * end[0];
    const y = (1 - u) ** 2 * start[1] + 2 * (1 - u) * u * cy + u * u * end[1];
    if (n === 0) K.moveTo(x, y);
    else K.lineTo(x, y);
  }
  K.lineWidth = 4;
  K.strokeStyle = col;
  K.stroke();
  if (p > 0.95) {
    const a = Math.atan2(end[1] - cy, end[0] - cx);
    khArrowTip(K, end[0], end[1], a, col);
  }
  if (t > at + 0.3) {
    const u = ((t - at) * 0.55) % 1;
    const x = (1 - u) ** 2 * start[0] + 2 * (1 - u) * u * cx + u * u * end[0];
    const y = (1 - u) ** 2 * start[1] + 2 * (1 - u) * u * cy + u * u * end[1];
    circle(K, x, y, 6, CARD, col, 3);
  }
}

function khEnvelopeFlap(K, w, h, fold, color) {
  K.beginPath();
  K.moveTo(-w / 2, -h / 2);
  K.lineTo(0, lerp(h * 0.13, -h * 0.88, fold));
  K.lineTo(w / 2, -h / 2);
  K.closePath();
  K.fillStyle = color;
  K.fill();
  K.strokeStyle = C.ink;
  K.lineWidth = 3;
  K.stroke();
}

function khEnvelope(T, K, t, at, open = false) {
  const w = 320;
  const h = 210;
  const fold = open ? P(t, at, 0.6, E.outCubic) : 0;
  khBorder(T, K, -w / 2, -h / 2, w, h, 13);
  khEnvelopeFlap(K, w, h, fold, C.paper);
  line(K, -w / 2, h / 2, -10, -8, C.ink, 2);
  line(K, w / 2, h / 2, 10, -8, C.ink, 2);
  circle(K, 0, 17, 28, C.red, C.ink, 2);
  khType(K, '₹', 0, 31, 40, CARD);
  khMeta(K, 'BANK ALERT', -136, 80);
}

function khInboxLid(T, K, t, at) {
  const lift = P(t, at, 0.5, E.outBack) * 28;
  khBorder(T, K, -290, -190 - lift, 580, 88, 10);
  khCaps(K, 'TRANSACTION EMAILS', 0, -135 - lift, 43);
  khFastener(K, -269, -148 - lift, t);
  khFastener(K, 269, -148 - lift, t);
}

function khInboxSlot(K, y, t) {
  fillRR(K, -230, y, 460, 34, 10, C.ink);
  fillRR(K, -221, y + 9, 442, 6, 3, C.paper);
  for (let n = 0; n < 7; n++) {
    const x = -202 + n * 66;
    circle(K, x, y + 25, 3 + Math.sin(t * 4 + n) * 0.5, C.red);
  }
}

function khInboxFeet(T, K) {
  khBorder(T, K, -245, 170, 83, 45, 5);
  khBorder(T, K, 162, 170, 83, 45, 5);
  line(K, -275, 215, 275, 215, C.ink, 4);
}

function khInboxPanel(K, t, at) {
  khCaps(K, 'GMAIL', -206, 75, 55, C.ink, 'left');
  khMeta(K, 'READ TRANSACTION ALERTS', -205, 119);
  circle(K, 201, 58, 12, C.red, C.ink, 2);
  const p = P(t, at, 1.0);
  for (let n = 0; n < 5; n++) {
    fillRR(K, 100 + n * 22, 96, 12, 20 + 16 * Math.sin(t * 5 + n), 3, n / 5 < p ? C.red : HAIR);
  }
}

function khInbox(T, K, t, at) {
  khBorder(T, K, -280, -110, 560, 295, 19);
  khInboxLid(T, K, t, at);
  khInboxSlot(K, -45, t);
  khInboxPanel(K, t, at);
  khInboxFeet(T, K);
}

function khScannerRail(K, y, w, t) {
  line(K, -w / 2, y, w / 2, y, C.ink, 6);
  for (let n = 0; n < 9; n++) {
    const x = -w / 2 + 20 + n * (w - 40) / 8;
    const angle = t * 2.5 + n;
    circle(K, x, y, 12, C.paper, C.ink, 2);
    line(K, x, y, x + Math.cos(angle) * 8, y + Math.sin(angle) * 8, C.red, 2);
  }
}

function khScannerHead(T, K, t, at) {
  const x = Math.sin((t - at) * 2.4) * 160;
  khBorder(T, K, x - 38, -212, 76, 75, 8);
  circle(K, x, -175, 19, C.paper, C.ink, 3);
  circle(K, x, -175, 8, C.red);
  K.save();
  K.globalAlpha = 0.12;
  K.beginPath();
  K.moveTo(x, -143);
  K.lineTo(x - 75, 85);
  K.lineTo(x + 75, 85);
  K.closePath();
  K.fillStyle = C.red;
  K.fill();
  K.restore();
  line(K, x - 61, 82, x + 61, 82, C.red, 4);
}

function khScannerFrame(T, K, t) {
  khBorder(T, K, -310, -260, 620, 500, 24);
  fillRR(K, -266, -130, 532, 279, 14, C.paper);
  strokeRR(K, -266, -130, 532, 279, 14, C.ink, 3);
  khCaps(K, 'EMAIL → EXPENSE', -268, -202, 48, C.ink, 'left');
  khFastener(K, 276, -225, t);
  khFastener(K, -278, 204, t);
  khFastener(K, 278, 204, t);
  khMeta(K, 'AI PARSER', -255, 199);
  circle(K, 250, 190, 8, C.red);
}

function khScannerFields(T, K, t, at, progress) {
  const entries = [
    ['AMOUNT', '₹320'],
    ['MERCHANT', 'BLINKIT'],
    ['CATEGORY', 'GROCERIES'],
  ];
  entries.forEach(([label, value], n) => {
    const a = P(t, at + n * 0.12, 0.32, E.outCubic);
    if (a <= 0) return;
    K.save();
    K.globalAlpha = a;
    const y = -91 + n * 86;
    khMeta(K, label, -233, y + 9);
    khType(K, value, 219, y + 15, 35, n === progress ? C.red : C.ink, 'right');
    line(K, -232, y + 34, 232, y + 34, HAIR, 2);
    K.restore();
  });
}

function khScanner(T, K, t, at, progress = 0) {
  khScannerFrame(T, K, t);
  khScannerFields(T, K, t, at, progress);
  khScannerRail(K, 153, 520, t);
  khScannerHead(T, K, t, at);
}

function khCategoryTray(T, K, t, label, value, hot) {
  khBorder(T, K, -255, -86, 510, 172, 14);
  fillRR(K, -255, -86, 14, 172, 4, hot ? C.red : C.ink);
  khCaps(K, label, -217, -29, 41, hot ? C.red : C.ink, 'left');
  khType(K, value, -217, 35, 43, C.ink, 'left');
  khMeta(K, 'AUTO-CATEGORIZED', -217, 67);
  const swing = Math.sin(t * 2.5) * 0.1;
  line(K, 180, -30, 200, -10 + swing, C.red, 6);
  line(K, 200, -10 + swing, 228, -47, C.red, 6);
}

function khCategoryBadge(T, K, t, label, at) {
  const p = pop(t - at, 3, 0.48);
  if (p <= 0) return;
  X([T, K], 0, 0, p, -4 + Math.sin(t * 1.7), () => {
    khBorder(T, K, -190, -48, 380, 96, 9);
    khCaps(K, label, 0, 18, 48, C.red);
    khFastener(K, -168, 0, t);
    khFastener(K, 168, 0, t);
  });
}

function khCategoryRail(T, K, t, at, selected = 0) {
  const labels = ['DINING', 'SHOPPING', 'GROCERIES'];
  khBorder(T, K, -375, -65, 750, 130, 15);
  labels.forEach((label, n) => {
    const x = -247 + n * 247;
    const hot = n === selected;
    fillRR(K, x - 114, -45, 228, 90, 8, hot ? C.red : C.paper);
    khCaps(K, label, x, 12, 34, hot ? CARD : C.ink);
    if (hot) {
      const y = 28 + Math.sin((t - at) * 4) * 2;
      line(K, x - 72, y, x + 72, y, CARD, 3);
    }
  });
}

function khLedgerSheet(T, K, t, at) {
  khBorder(T, K, -330, -250, 660, 500, 8);
  khCaps(K, 'ONE SPENDING PICTURE', -286, -186, 44, C.ink, 'left');
  khMeta(K, 'MERCHANT', -285, -128);
  khMeta(K, 'CATEGORY', -37, -128);
  khMeta(K, 'AMOUNT', 279, -128, C.ink, 'right');
  line(K, -285, -108, 285, -108, C.ink, 2);
  const rows = [
    ['Blinkit', 'GROCERIES', '₹320'],
    ['BAGUNDHI', 'DINING', '₹327'],
    ['CHALICHAM', 'OTHER', '₹90'],
  ];
  rows.forEach((row, n) => {
    const p = P(t, at + n * 0.12, 0.35, E.outCubic);
    const y = -54 + n * 91;
    K.save();
    K.globalAlpha = p;
    khType(K, row[0], -285, y, 31, C.ink, 'left');
    khMeta(K, row[1], -36, y - 3);
    khType(K, row[2], 279, y, 35, n === 0 ? C.red : C.ink, 'right');
    line(K, -285, y + 27, 285, y + 27, HAIR, 2);
    K.restore();
  });
  khMeta(K, 'ILLUSTRATED LEDGER EXCERPT', -285, 219);
}

function khStorageCase(T, K, t) {
  khBorder(T, K, -279, -219, 558, 438, 14);
  khCaps(K, 'SAVED TRANSACTIONS', 0, -153, 46);
  khFastener(K, -255, -192, t);
  khFastener(K, 255, -192, t);
  line(K, -244, -125, 244, -125, C.ink, 3);
  for (let n = 0; n < 4; n++) {
    const y = -94 + n * 67;
    fillRR(K, -234, y, 468, 52, 7, n === 0 ? C.paper : CARD);
    strokeRR(K, -234, y, 468, 52, 7, HAIR, 2);
    fillRR(K, -12, y + 16, 69, 8, 4, C.ink);
    circle(K, 208, y + 25, 4, C.red);
  }
}

function khStorageRow(T, K, t, at) {
  const shift = (1 - P(t, at, 0.6, E.outCubic)) * -220;
  X([T, K], 0, shift, 1, 0, () => {
    khBorder(T, K, -248, -44, 496, 88, 7);
    khType(K, 'BLINKIT', -221, 9, 34, C.ink, 'left');
    khType(K, '₹320', 219, 9, 42, C.red, 'right');
    khMeta(K, 'GROCERIES', -219, 31);
    line(K, -218, -27, 219, -27, HAIR, 2);
  });
}

function khStorage(T, K, t, at) {
  khStorageCase(T, K, t);
  khStorageRow(T, K, t, at);
  const p = P(t, at, 0.7, E.outCubic);
  khMeta(K, 'READY TO QUERY', -232, 193);
  line(K, 70, 183, 70 + 160 * p, 183, C.red, 6);
}

function khFrameHeader(K, t, x, y, w, title, number) {
  fillRR(K, x, y, w, 67, 9, C.ink);
  circle(K, x + 26, y + 32, 5, C.red);
  khCaps(K, title, x + 45, y + 44, 32, CARD, 'left');
  khMeta(K, number || 'ACTUAL APP', x + w - 24, y + 40, CARD, 'right');
  const p = (Math.sin(t * 3) + 1) / 2;
  line(K, x + 20, y + 65, x + 20 + (w - 40) * p, y + 65, C.red, 3);
}

function khCaptureCrop(K, imageKey, source, rect, zoom = 1, dx = 0, dy = 0) {
  const image = IMG[imageKey];
  if (!image || !image.naturalWidth) return;
  const [sx, sy, sw, sh] = source;
  const [x, y, w, h] = rect;
  const fit = Math.min(w / sw, h / sh) * zoom;
  K.save();
  K.beginPath();
  K.rect(x, y, w, h);
  K.clip();
  const dw = sw * fit;
  const dh = sh * fit;
  K.drawImage(image, sx, sy, sw, sh, x + (w - dw) / 2 + dx, y + (h - dh) / 2 + dy, dw, dh);
  K.restore();
}

function khCapture(T, K, t, options) {
  const w = options.w || 850;
  const h = options.h || 555;
  const x = -w / 2;
  const y = -h / 2;
  khBorder(T, K, x, y, w, h, 14);
  khFrameHeader(K, t, x, y, w, options.title || 'KHARCH AI', options.note);
  const inset = 10;
  khCaptureCrop(K, options.image, options.source, [x + inset, y + 77, w - inset * 2, h - 87], options.zoom || 1, options.dx || 0, options.dy || 0);
  strokeRR(K, x, y, w, h, 14, C.ink, 3);
}

function khCaptureLanding(T, K, t, at) {
  const y = Math.sin((t - at) * 1.6) * 6;
  khCapture(T, K, t, {
    image: 'landing',
    source: [0, 70, 436, 500],
    title: 'KHARCHAI.IN',
    note: 'LIVE PAGE',
    w: 640,
    h: 645,
    zoom: 1.02,
    dy: y,
  });
}

function khCaptureSync(T, K, t, at) {
  const p = P(t, at, 2.4, E.inOutCubic);
  khCapture(T, K, t, {
    image: 'sync',
    source: [669, 305, 580, 333],
    title: 'GMAIL → EXPENSES',
    note: 'KHARCH AI',
    h: 570,
    zoom: 1.02 + 0.025 * p,
    dy: 4 * Math.sin(t * 1.4),
  });
}

function khCaptureLedger(T, K, t, at, focus = 0) {
  const top = focus === 1 ? 490 : 520;
  khCapture(T, K, t, {
    image: 'ledger',
    source: [223, top, 999, 328],
    title: 'THE LEDGER',
    note: 'ACTUAL TRANSACTIONS',
    w: 870,
    h: 425,
    zoom: 1.03 + 0.035 * P(t, at, 2.8),
    dx: Math.sin(t * 0.9) * 5,
  });
}

function khCaptureComparison(T, K, t, at, stats = false) {
  const box = stats ? [40, 162, 779, 104] : [42, 270, 779, 376];
  khCapture(T, K, t, {
    image: 'comparison',
    source: box,
    title: stats ? 'THIS WEEK vs LAST' : 'SPENDING BY CATEGORY',
    note: 'MAR 2026 EXAMPLE',
    h: stats ? 305 : 575,
    zoom: 1.0 + 0.025 * P(t, at, 2.7),
    dx: Math.sin(t * 1.0) * 4,
  });
}

function khCaptureReport(T, K, t, at) {
  khCapture(T, K, t, {
    image: 'report',
    source: [381, 471, 465, 34],
    title: 'AI SPENDING REPORT',
    note: 'KHARCH AI',
    w: 860,
    h: 220,
    zoom: 1.02,
    dx: -14 * P(t, at, 3),
  });
}

function khFocusUnderline(K, t, at, x, y, w) {
  const p = P(t, at, 0.3, E.outCubic);
  const wiggle = Math.sin(t * 2.3) * 1.2;
  line(K, x, y + wiggle, x + w * p, y + wiggle, C.red, 7);
  circle(K, x + w * p, y + wiggle, 4, C.red);
}

function khFocusBox(K, t, at, x, y, w, h) {
  const p = P(t, at, 0.28, E.outCubic);
  if (p <= 0) return;
  K.save();
  K.globalAlpha = p;
  khFiducials(K, x, y, w, h, t);
  K.restore();
}

function khQueryTail(K, x, y) {
  K.beginPath();
  K.moveTo(x, y);
  K.lineTo(x - 38, y + 27);
  K.lineTo(x - 25, y - 12);
  K.closePath();
  K.fillStyle = CARD;
  K.fill();
  line(K, x, y, x - 38, y + 27, C.ink, 3);
  line(K, x - 38, y + 27, x - 25, y - 12, C.ink, 3);
}

function khQuerySend(K, t, at, x, y) {
  const p = P(t, at, 0.5, E.outCubic);
  circle(K, x, y, 32, p > 0 ? C.red : C.paper, C.ink, 2);
  line(K, x - 13, y + 12, x + 12, y - 13, CARD, 4);
  line(K, x - 11, y - 13, x + 12, y - 13, CARD, 4);
  line(K, x + 12, y - 13, x + 12, y + 10, CARD, 4);
  if (p > 0) circle(K, x, y, 32 + p * 26, null, accentA((1 - p) * 0.7), 3);
}

function khQuery(T, K, t, at, message = 'Compare this week\nwith last week') {
  khBorder(T, K, -374, -95, 748, 190, 24);
  khMeta(K, 'ASK YOUR EXPENSES', -336, -52);
  const lines = message.split('\n');
  lines.forEach((label, n) => {
    const typed = typedStr(label, t, at + n * 0.3, 42);
    khType(K, typed, -336, 3 + n * 50, 43, C.ink, 'left');
  });
  khQueryTail(K, -285, 94);
  khQuerySend(K, t, at + 0.7, 315, 25);
}

function khCompareSlat(T, K, t, at, label, hot, x, y, width) {
  const p = P(t, at, 0.65, E.outBack);
  khBorder(T, K, x, y, width, 88, 7);
  fillRR(K, x, y, Math.max(1, width * p), 88, 7, hot ? C.red : C.ink);
  khCaps(K, label, x + 23, y + 55, 39, CARD, 'left');
  for (let n = 0; n < 3; n++) {
    const h = 13 + (Math.sin(t * 4 + n) + 1) * 13;
    fillRR(K, x + width - 83 + n * 20, y + 58 - h, 12, h, 3, CARD);
  }
}

function khComparisonKey(T, K, t, at) {
  khCompareSlat(T, K, t, at, 'THIS WEEK', true, -350, -57, 400);
  khCompareSlat(T, K, t, at + 0.16, 'LAST WEEK', false, -280, 66, 400);
  const p = P(t, at, 0.7);
  khRoute(K, t, at, [128, 24], [128, 124], 58);
  khCaps(K, 'COMPARE', 250, 72, 45, C.red);
  circle(K, 250, -15, 28 * p, null, C.ink, 3);
}

function khBuildNode(T, K, t, at, label, number, hot) {
  khBorder(T, K, -145, -98, 290, 196, 13);
  fillRR(K, -145, -98, 290, 48, 9, hot ? C.red : C.ink);
  khMeta(K, number, -122, -65, CARD);
  khCaps(K, label, 0, 22, 43, hot ? C.red : C.ink);
  line(K, -112, 61, 111, 61, HAIR, 3);
  const p = P(t, at, 0.7);
  circle(K, -109 + 218 * p, 61, 7, C.red, C.ink, 2);
}

function khBlueprintGrid(K, x, y, w, h, t) {
  K.save();
  K.globalAlpha = 0.2;
  for (let xx = x; xx < x + w; xx += 38) line(K, xx, y, xx, y + h, HAIR, 1);
  for (let yy = y; yy < y + h; yy += 38) line(K, x, yy, x + w, yy, HAIR, 1);
  K.restore();
  khFiducials(K, x, y, w, h, t, C.ink);
}

function khBlueprint(T, K, t, at, highlight = 0) {
  khBorder(T, K, -425, -300, 850, 600, 12);
  khBlueprintGrid(K, -395, -268, 790, 535, t);
  khCaps(K, 'THE EMAIL-TO-DASHBOARD PIPELINE', 0, -215, 41);
  const positions = [[-235, -55], [150, -55], [-235, 175], [150, 175]];
  const names = ['EMAIL', 'AI PARSER', 'STORAGE', 'DASHBOARD'];
  positions.forEach(([x, y], n) => {
    X([T, K], x, y, 0.86, 0, () => khBuildNode(T, K, t, at, names[n], '0' + (n + 1), n === highlight));
  });
  khRoute(K, t, at, [-105, -55], [24, -55], 0);
  khRoute(K, t, at + 0.1, [150, 36], [-235, 84], 8);
  khRoute(K, t, at + 0.2, [-105, 175], [24, 175], 0);
}

function khWrench(K, x, y, scale, rot, t) {
  K.save();
  K.translate(x, y);
  K.rotate((rot + Math.sin(t * 2) * 4) * D2R);
  K.scale(scale, scale);
  line(K, 0, 0, 0, 105, C.ink, 23);
  circle(K, 0, 105, 20, C.paper, C.ink, 5);
  circle(K, 0, 105, 7, C.ink);
  K.beginPath();
  K.moveTo(-32, -42);
  K.lineTo(-32, -10);
  K.lineTo(-15, 16);
  K.lineTo(15, 16);
  K.lineTo(32, -10);
  K.lineTo(32, -42);
  K.lineTo(16, -25);
  K.lineTo(-16, -25);
  K.closePath();
  K.fillStyle = C.paper;
  K.fill();
  K.strokeStyle = C.ink;
  K.lineWidth = 5;
  K.stroke();
  K.restore();
}

function khNextPart(T, K, t, at) {
  khBorder(T, K, -365, -115, 730, 230, 16);
  fillRR(K, -365, -115, 190, 230, 13, C.red);
  text(K, '02', -270, 50, {font: F.anton, size: 116, color: CARD});
  khCaps(K, 'HOW I BUILT IT', -141, -31, 55, C.ink, 'left');
  khMeta(K, 'EMAIL → AI → DASHBOARD', -137, 17);
  khFocusUnderline(K, t, at, -137, 40, 410);
  khWrench(K, 284, 68, 0.42, 33, t);
}

function khMessagePaper(T, K, t, at, lineOne, lineTwo) {
  khBorder(T, K, -360, -150, 720, 300, 24);
  khMeta(K, 'MESSAGE @AIWITHHARSHIT', -319, -100);
  khType(K, typedStr(lineOne, t, at, 38), -319, -30, 42, C.ink, 'left');
  khType(K, typedStr(lineTwo, t, at + 0.4, 38), -319, 25, 42, C.ink, 'left');
  line(K, -318, 65, 230, 65, HAIR, 2);
  khQuerySend(K, t, at + 1.1, 289, 87);
  khMeta(K, 'LET’S BUILD A SOLUTION', -319, 116);
}

function khProblemSlip(T, K, t, at, label, index) {
  const p = pop(t - at, 2.8, 0.58);
  if (p <= 0) return;
  X([T, K], 0, 0, p, -4 + index * 3 + Math.sin(t * 1.5) * 1.5, () => {
    khBorder(T, K, -260, -58, 520, 116, 8);
    khMeta(K, 'EVERYDAY PROBLEM / 0' + index, -235, -27);
    khCaps(K, label, -235, 29, 42, C.ink, 'left');
    khFastener(K, 235, -31, t);
  });
}

function khStageLine(K, t, left = 105, right = 970, y = 1275) {
  line(K, left, y, right, y, C.ink, 3);
  for (let x = left + 8; x < right; x += 20) {
    line(K, x, y + 6, x - 7, y + 16, HAIR, 1.5);
  }
  const x = left + ((t * 75) % (right - left));
  fillRR(K, x, y - 3, 27, 6, 2, C.red);
}

function khFooter(T, K, t, label, at, hot = false) {
  const p = P(t, at, 0.3, E.outCubic);
  if (p <= 0) return;
  X([T, K], 330, 1365, p, 0, () => {
    fillRR(K, -220, -34, 440, 68, 6, hot ? C.red : C.ink);
    let size = 36;
    while (size > 24 && measure(K, label, {font: F.voice, size, weight: 650}) > 410) size--;
    khCaps(K, label, 0, 14, size, CARD);
  });
}

function khSectionNumber(K, t, at, number, x, y) {
  const p = pop(t - at, 3, 0.6);
  circle(K, x, y, 38 * p, C.red);
  if (p > 0.1) khCaps(K, number, x, y + 14, 38, CARD);
  circle(K, x, y, 44 + Math.sin(t * 2) * 2, null, C.ink, 2);
}

function khWordHit(K, t, at, x, y) {
  const p = P(t, at, 0.45);
  if (p <= 0 || p >= 1) return;
  for (let n = 0; n < 7; n++) {
    const angle = n / 7 * TAU;
    const r = 16 + p * 66;
    line(K, x + Math.cos(angle) * r, y + Math.sin(angle) * r,
      x + Math.cos(angle) * (r + 16 * (1 - p)), y + Math.sin(angle) * (r + 16 * (1 - p)),
      accentA(1 - p), 4);
  }
}

function khRollingQuestion(K, t, at, x, y, size) {
  const popSize = size * (1 + ring(t - at, 3.2, 8) * 0.08);
  text(K, '?', x, y, {
    font: F.anton,
    size: popSize,
    color: C.red,
    weight: 800,
  });
  const p = P(t, at, 0.35, E.outCubic);
  khFocusUnderline(K, t, at, x - size * 0.24, y + size * 0.12, size * 0.48 * p);
}

function khMagnify(T, K, t, at, label, value) {
  const p = pop(t - at, 2.8, 0.55);
  X([T, K], 0, 0, p, -2, () => {
    khBorder(T, K, -210, -90, 420, 180, 15);
    khMeta(K, label, -178, -47);
    khType(K, value, -178, 22, 52, C.red, 'left');
    khFocusUnderline(K, t, at, -178, 47, 290);
    khFastener(K, 183, -62, t);
  });
}

function khRuler(K, t, x, y, w) {
  line(K, x, y, x + w, y, C.ink, 2);
  for (let n = 0; n <= 20; n++) {
    const xx = x + n * w / 20;
    line(K, xx, y, xx, y + (n % 5 === 0 ? 16 : 9), C.ink, 1.5);
  }
  const xx = x + (0.5 + 0.35 * Math.sin(t)) * w;
  circle(K, xx, y, 6, C.red);
}

function khCursor(K, t, at, x, y, press = false) {
  const scale = press ? 0.9 + P(t, at, 0.2) * 0.1 : 1;
  K.save();
  K.translate(x + Math.sin(t * 1.7) * 2, y + Math.cos(t * 1.5) * 2);
  K.scale(scale, scale);
  K.beginPath();
  K.moveTo(0, 0);
  K.lineTo(0, 48);
  K.lineTo(14, 36);
  K.lineTo(28, 58);
  K.lineTo(39, 52);
  K.lineTo(25, 30);
  K.lineTo(46, 26);
  K.closePath();
  K.fillStyle = CARD;
  K.fill();
  K.strokeStyle = C.ink;
  K.lineWidth = 3;
  K.stroke();
  K.restore();
}

function khLinkTag(T, K, t, at, label) {
  khTape(T, K, 0, 0, 570, label, t, at, true);
  const p = P(t, at, 0.4);
  khRoute(K, t, at, [-307, -25], [-353, -75], 0);
  if (p > 0.2) circle(K, -353, -75, 10, CARD, C.ink, 3);
}

function khCodeLedger(T, K, t, at, active) {
  khBorder(T, K, -360, -220, 720, 440, 15);
  fillRR(K, -360, -220, 720, 58, 9, C.ink);
  khMeta(K, 'WHAT THE BACKEND SAVES', -329, -182, CARD);
  const lines = [
    ['merchant', 'Blinkit'],
    ['amount', '₹320'],
    ['category', 'Groceries'],
    ['payment', 'UPI'],
  ];
  lines.forEach(([key, value], n) => {
    const y = -106 + 76 * n;
    const hot = n === active;
    if (hot) fillRR(K, -333, y - 36, 665, 64, 5, C.paper);
    khMeta(K, key, -306, y + 7, hot ? C.red : C.ink);
    khType(K, value, 306, y + 11, 40, hot ? C.red : C.ink, 'right');
    if (hot) khFocusUnderline(K, t, at, 112, y + 22, 195);
  });
  khMeta(K, 'EXAMPLE TRANSACTION / BLINKIT', -329, 196);
}

function khStepStrip(T, K, t, at, selected) {
  const labels = ['EMAIL', 'AI', 'SAVED', 'SCREEN'];
  labels.forEach((label, n) => {
    const x = -315 + n * 210;
    const hot = selected === n;
    khBorder(T, K, x - 95, -37, 190, 74, 8);
    if (hot) fillRR(K, x - 95, -37, 190, 74, 8, C.red);
    khCaps(K, label, x, 14, 33, hot ? CARD : C.ink);
    if (n < 3) khRoute(K, t, at, [x + 98, 0], [x + 111, 0], 0, false);
  });
}

function khAskConnector(K, t, at, left, right) {
  khRoute(K, t, at, left, right, -50);
  const middleX = (left[0] + right[0]) / 2;
  const middleY = (left[1] + right[1]) / 2;
  fillRR(K, middleX - 73, middleY - 18, 146, 36, 6, C.paper);
  khMeta(K, 'SEARCH', middleX, middleY + 8, C.ink, 'center');
}

function khChartPointer(K, t, at, x, y, label, direction = 1) {
  const p = P(t, at, 0.3, E.outCubic);
  const d = direction;
  const dy = Math.sin(t * 2.1) * 3;
  khRoute(K, t, at, [x + 115 * d, y - 47 + dy], [x, y], 18 * d);
  if (p > 0.1) {
    khCaps(K, label, x + 123 * d, y - 63 + dy, 38, C.red, d > 0 ? 'left' : 'right');
  }
}

function khCaptionRail(K, t, label, x, y) {
  khCaps(K, label, x, y, 28, C.ink, 'left');
  const w = 185;
  line(K, x, y + 12, x + w, y + 12, HAIR, 2);
  const p = (t * 0.32) % 1;
  fillRR(K, x + p * (w - 24), y + 9, 24, 6, 2, C.red);
}

function khCaptureAppBadge(T, K, t, at) {
  khBorder(T, K, -155, -57, 310, 114, 10);
  khCaps(K, 'KHARCH AI', -123, 9, 47, C.red, 'left');
  khMeta(K, 'KNOW WHERE IT WENT', -122, 37);
  khFastener(K, 128, -32, t);
}

function khLedgerCheck(K, t, at, x, y) {
  const p = P(t, at, 0.25, E.outCubic);
  circle(K, x, y, 29, C.red, C.ink, 2);
  const x1 = x - 13;
  const y1 = y + 1;
  const x2 = x - 3;
  const y2 = y + 12;
  const x3 = x + 16;
  const y3 = y - 13;
  line(K, x1, y1, lerp(x1, x2, Math.min(1, p * 2)), lerp(y1, y2, Math.min(1, p * 2)), CARD, 5);
  if (p > 0.5) line(K, x2, y2, lerp(x2, x3, p * 2 - 1), lerp(y2, y3, p * 2 - 1), CARD, 5);
}

function khQuietArrow(K, t, x, y, direction) {
  const shift = Math.sin(t * 2.5) * 5;
  const xx = x + direction * shift;
  line(K, xx, y, xx + direction * 88, y, C.red, 5);
  khArrowTip(K, xx + direction * 88, y, direction > 0 ? 0 : Math.PI, C.red, 19);
}

function khScreenTabs(T, K, t, at, labels, selected) {
  labels.forEach((label, n) => {
    const x = -335 + n * 235;
    const hot = n === selected;
    khBorder(T, K, x, -30, 220, 60, 6);
    khCaps(K, label, x + 110, 10, 28, hot ? C.red : C.ink);
    if (hot) khFocusUnderline(K, t, at, x + 12, 27, 196);
  });
}

function khReceiptTrail(T, K, t, at, ordered) {
  const values = [
    {merchant: 'BLINKIT', amount: '₹320', category: 'GROCERIES'},
    {merchant: 'BAGUNDHI', amount: '₹327', category: 'DINING'},
    {merchant: 'CHALICHAM', amount: '₹90', category: 'OTHER'},
  ];
  values.forEach((data, n) => {
    const p = P(t, at, 0.8, E.inOutCubic);
    const dx = ordered ? lerp([-170, 140, -80][n], -240 + n * 240, p) : [-220, 90, 280][n];
    const dy = ordered ? lerp([-120, 70, 200][n], n * 28, p) : [-110, 10, 180][n];
    const r = ordered ? (1 - p) * [-13, 8, -5][n] : [-13, 8, -5][n];
    const scale = ordered ? 0.8 : 0.82;
    X([T, K], dx, dy + Math.sin(t * 2 + n) * 5, scale, r, () => khReceipt(T, K, t, data));
  });
}

function khQuestionBanner(T, K, t, at, label) {
  khBorder(T, K, -350, -70, 700, 140, 12);
  khCaps(K, label, 0, 23, 62, C.red);
  const p = P(t, at, 0.5);
  khRuler(K, t, -313, 48, 625 * Math.max(0.1, p));
}

function khMoneyTag(T, K, t, at, label, small) {
  khBorder(T, K, -195, -82, 390, 164, 10);
  khMeta(K, small || 'REAL TRANSACTION', -164, -45);
  khType(K, label, -163, 26, 62, C.red, 'left');
  circle(K, 164, -48, 7, CARD, C.ink, 2);
  khFocusUnderline(K, t, at, -163, 47, 285);
}

function khHandOff(T, K, t, at, label, word) {
  khBorder(T, K, -352, -100, 704, 200, 10);
  khCaps(K, label, -316, -31, 42, C.ink, 'left');
  khCaps(K, word, -316, 34, 59, C.red, 'left');
  khQuietArrow(K, t, 210, 16, 1);
  khMeta(K, 'KHARCH AI / BUILD SERIES', -316, 78);
}

function khDrawingNote(K, t, at, textValue, x, y) {
  const p = P(t, at, 0.5);
  if (p <= 0) return;
  K.save();
  K.globalAlpha = p;
  khMeta(K, textValue, x, y);
  line(K, x, y + 12, x + 120 * p, y + 12, C.red, 3);
  K.restore();
}

function khSourceNote(K, t, x, y) {
  khMeta(K, 'KHARCH AI · SPENDING ANALYSIS', x, y);
  const alpha = 0.55 + Math.sin(t * 2) * 0.1;
  K.save();
  K.globalAlpha = alpha;
  line(K, x, y + 11, x + 430, y + 11, HAIR, 2);
  K.restore();
}
