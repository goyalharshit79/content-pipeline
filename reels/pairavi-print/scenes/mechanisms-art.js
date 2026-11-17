(() => {
const { art, C, cardWindow, check, envelope, flag, ladder, paper, phone, stamp } = PAIR_ART;

const { shape, disk, path, type, rule, printLines, pill, perforation } = art;
const INK = C.ink;
const WHITE = C.white;

function phase(t, duration) {
  const u = Math.max(0, Math.min(1, t / duration));
  return u * u * (3 - 2 * u);
}

function streak(g, x, y, strength, color) {
  g.save();
  g.globalAlpha = strength;
  for (const [dy, length] of [[-34, 93], [0, 128], [34, 64]]) {
    rule(g, x - length, y + dy, x, y + dy, color, 7);
  }
  g.restore();
}

function sentThroughSlot(g, t) {
  const fed = phase(t, 0.56);
  shape(g, 77, 41, 534, 257, 22, '#927151', INK, 5);
  shape(g, 101, 58, 486, 218, 16, '#b18b64', '#523a29', 4);
  shape(g, 160, 107, 368, 98, 15, '#312727', INK, 4);
  g.save();
  g.beginPath();
  g.rect(160, 4, 368, 195);
  g.clip();
  const y = 33 + 151 * fed;
  envelope(g, 187, y, 311, 125);
  g.restore();
  shape(g, 145, 192, 398, 31, 11, '#73583f', INK, 4);
  const sent = fed > 0.92;
  disk(g, 542, 85, 12, sent ? C.softTeal : C.gold, INK, 3);
  pill(g, sent ? 'SENT' : 'OUTGOING', 260, 232, 168, sent ? C.teal : C.blue);
}

function flipCounter(g, t) {
  const frame = phase(t, 0.68);
  const day = 1 + Math.floor(29 * frame);
  const flip = Math.sin(frame * Math.PI * 6) * (1 - frame);
  shape(g, 108, 51, 468, 237, 22, '#404c52', INK, 5);
  shape(g, 124, 69, 437, 200, 16, '#242a31', '#6d7880', 4);
  for (const [i, digit] of [...String(day).padStart(2, '0')].entries()) {
    const x = 191 + i * 155;
    shape(g, x, 82, 144, 172, 11, '#f6e9cc', INK, 4);
    shape(g, x + 5, 169, 134, 80, 8, '#decbac', null, 0);
    type(g, digit, x + 72, 213 + flip * 27, {
      size: 108, align: 'center', max: 122, face: 'JetBrains Mono',
    });
    rule(g, x + 5, 169, x + 139, 169, '#997f63', 3);
  }
  stamp(g, 'NO REPLY', 535, 252, 178);
}

function fallingShutter(g, t) {
  const p = phase(t, 0.46);
  const x = 123;
  const y = 24;
  const w = 442;
  shape(g, x, y, w, 280, 16, '#342b30', INK, 5);
  shape(g, x + 19, y + 20, w - 38, 235, 7, '#d4c89f', INK, 3);
  envelope(g, x + 152, y + 133, 139, 77, { color: C.pale });
  g.save();
  g.beginPath();
  g.rect(x + 19, y + 21, w - 38, 234);
  g.clip();
  for (let i = 0; i < 8; i++) {
    const slatY = y + 22 + (p - 1) * 239 + i * 30;
    shape(g, x + 21, slatY, w - 42, 29, 2, i % 2 ? '#7b8289' : '#a3a8aa', INK, 2);
    rule(g, x + 29, slatY + 5, x + w - 27, slatY + 5, '#d0d2cd', 3);
  }
  g.restore();
  for (const rail of [x + 24, x + w - 24]) rule(g, rail, y + 20, rail, y + 259, '#d7c7a6', 8);
  if (p > 0.94) stamp(g, 'CLOSED', 345, 170, 213);
}

function typingLine(g, text, x, y, width, t, duration) {
  const n = Math.floor(text.length * phase(t, duration));
  const shown = text.slice(0, n);
  type(g, shown, x, y, { size: 43, color: WHITE, max: width });
  if (n < text.length) {
    const cursor = x + Math.min(width, g.measureText(shown).width) + 8;
    rule(g, cursor, y - 34, cursor, y + 5, C.coral, 6);
  }
}

function typingPrompt(g, t) {
  cardWindow(g, 41, 32, 606, 261, 'Fable 5.2 / Open brief', true);
  typingLine(g, 'Make the one thing', 73, 148, 538, t, 0.48);
  typingLine(g, 'the world needs right now.', 73, 209, 541, t - 0.24, 0.54);
  const sent = t > 0.75;
  pill(g, sent ? 'SENT' : 'OPEN BRIEF', 75, 228, 174, sent ? C.teal : C.rust);
}

function bootSequence(g, t) {
  const p = phase(t, 0.6);
  const y = 8 + (1 - p) * 77;
  phone(g, 231, y, 223, 310, (ctx, px, py, w) => {
    shape(ctx, px, py, w, 205, 17, '#2b3c44', null, 0);
    disk(ctx, px + w / 2, py + 86, 40, '#4f6574', '#a7b6ba', 3);
    disk(ctx, px + w / 2, py + 86, 25 + 9 * p, '#c0e1cf');
    check(ctx, px + w / 2, py + 87, 30, C.blue);
    const label = p > 0.65 ? 'Pairavi' : 'Opening…';
    type(ctx, label, px + w / 2, py + 158, { size: 37, color: WHITE, max: w - 12, align: 'center', face: 'Playfair Display' });
  });
  streak(g, 196, 164, 1 - p, C.sky);
  check(g, 524, 166, 30 + 27 * p, C.softTeal);
}

function describeDispute(g, t) {
  cardWindow(g, 43, 39, 603, 254, 'Pairavi / Example description', true);
  typingLine(g, 'My UPI refund', 74, 154, 538, t, 0.38);
  typingLine(g, 'never came.', 74, 213, 538, t - 0.18, 0.45);
  type(g, '₹4,999', 76, 264, { size: 36, color: C.softTeal, max: 310, face: 'JetBrains Mono' });
  if (t > 0.56) check(g, 566, 241, 33, C.softTeal);
}

function unrollDispatch(g, t) {
  const p = phase(t, 0.61);
  const x = 131;
  const y = 46;
  const w = 408;
  const opened = w * p;
  envelope(g, 86, 173, 466, 114, { color: C.pale });
  g.save();
  g.beginPath();
  g.rect(x, y - 15, opened + 9, 246);
  g.clip();
  paper(g, x, y - 12, w, 237, C.white, 24);
  flag(g, x + 45, y + 17, 298);
  g.restore();
  const rollX = x + opened;
  shape(g, rollX - 8, y - 10, 22, 239, 11, '#d8bd9c', INK, 3);
  rule(g, rollX, y + 4, rollX, y + 211, C.pale, 4);
  if (p > 0.91) {
    stamp(g, 'INDIA', 491, 259, 151, C.teal);
  }
}

function passTheCase(g, t) {
  const p = phase(t, 0.68);
  const x = 79 + p * 323;
  const y = 171 - p * 73 - Math.sin(p * Math.PI) * 40;
  const route = [[134, 237], [294, 237], [294, 159], [463, 159]];
  path(g, route, '#91a6a8', 12);
  path(g, route, C.softTeal, 4);
  for (const [pinX, pinY] of [route[0], route[2], route[3]]) {
    disk(g, pinX, pinY, 14, C.blue, C.sky, 4);
  }
  shape(g, 471, 84, 143, 181, 15, C.pale, INK, 5);
  shape(g, 489, 117, 107, 32, 8, INK, null, 0);
  type(g, 'BANK', 542, 204, { size: 31, align: 'center', max: 105 });
  g.save();
  g.translate(x, y);
  g.rotate(-0.2 * Math.sin(p * Math.PI));
  envelope(g, 0, 0, 121, 72);
  g.restore();
  if (p > 0.95) check(g, 543, 240, 29, C.teal);
}

function ejectDraft(g, t) {
  const p = phase(t, 0.7);
  const x = 125;
  shape(g, x, 42, 438, 119, 20, '#526773', INK, 5);
  shape(g, x + 14, 62, 407, 56, 9, '#768e93', '#263745', 4);
  for (const [i, c] of [C.teal, C.gold, C.rust].entries()) {
    disk(g, 442 + i * 34, 88, 11, c, INK, 2);
  }
  shape(g, x + 19, 123, 397, 35, 8, '#232b31', null, 0);
  const y = 3 + 118 * p;
  g.save();
  g.beginPath();
  g.rect(x + 19, 131, 398, 199);
  g.clip();
  paper(g, 179, y, 329, 195, WHITE, 25);
  type(g, 'DRAFT LETTER', 203, y + 51, { size: 33, max: 278 });
  perforation(g, 205, y + 69, 264);
  printLines(g, 207, y + 96, [241, 210, 228, 185], { color: '#9a8166', step: 21 });
  g.restore();
}

function movingDeadline(g, t) {
  const p = phase(t, 0.63);
  const knots = [
    { x: 107, label: 'SENT', color: C.teal },
    { x: 340, label: 'OPENS', color: C.gold },
    { x: 581, label: 'FILE BY', color: C.rust },
  ];
  rule(g, 92, 166, 594, 166, '#8c9aa0', 13);
  rule(g, 103, 166, 107 + 474 * p, C.coral, 8);
  for (const knot of knots) {
    disk(g, knot.x, 166, 23, knot.color, WHITE, 3);
    rule(g, knot.x, 198, knot.x, 221, C.sky, 4);
    type(g, knot.label, knot.x, 266, { size: 28, max: 139, align: 'center', color: WHITE });
  }
  envelope(g, 50 + 474 * p, 58, 114, 66);
}

function latchRule(g, t) {
  const p = phase(t, 0.62);
  shape(g, 79, 89, 202, 174, 17, C.softTeal, INK, 4);
  type(g, 'DATE', 179, 186, { size: 44, align: 'center', max: 174 });
  const q = 281 + 139 * p;
  rule(g, 282, 173, q, 173, C.teal, 9);
  if (p > 0.92) disk(g, 412, 173, 12, C.softTeal, C.teal, 4);
  paper(g, 421, 40, 206, 250);
  type(g, 'RULE', 450, 123, { size: 43, max: 144 });
  printLines(g, 451, 160, [137, 114, 134], { color: '#a89374', step: 24 });
  if (p > 0.92) check(g, 567, 238, 48);
}

function drainCells(g, t) {
  const p = phase(t, 0.63);
  const box = { x: 110, y: 102, w: 441, h: 140 };
  shape(g, box.x, box.y, box.w, box.h, 21, '#25272f', INK, 5);
  shape(g, 548, 145, 39, 57, 10, '#25272f', INK, 3);
  for (let i = 0; i < 5; i++) {
    const remaining = Math.max(0, Math.min(1, (1 - p) * 5 - i));
    const x = 132 + i * 79;
    shape(g, x, 118, 67, 109, 9, '#504c51', null, 0);
    if (remaining > 0) shape(g, x, 118, 67 * remaining, 109, 8, p > 0.4 ? C.rust : C.teal, null, 0);
  }
  type(g, 'STAMINA', 327, 65, { size: 39, max: 356, align: 'center', color: WHITE });
  if (p > 0.9) stamp(g, 'WORN DOWN', 512, 265, 239, '#ffb392');
}

function closeCaseFolder(g, t) {
  const p = phase(t, 0.61);
  const x = 101;
  shape(g, x, 57, 471, 239, 17, '#c5986d', INK, 4);
  paper(g, 148, 26 + 53 * p, 381, 223, WHITE);
  type(g, 'UPI REFUND', 176, 80 + 53 * p, { size: 37, max: 312 });
  printLines(g, 178, 105 + 53 * p, [239, 272, 180], { color: '#a99071' });
  const front = 199 - 76 * p;
  shape(g, x, front, 471, 297 - front, [6, 12, 17, 17], C.pale, INK, 4);
  stamp(g, p > 0.89 ? 'STALLED' : 'OPEN CASE', 417, 249, 196);
}

function checkRequiredForm(g, t) {
  const progress = phase(t, 0.67);
  const x = 177;
  const y = 23 + (1 - progress) * 48;
  paper(g, x, y, 350, 268, WHITE, 27);
  type(g, 'REQUIRED FORM', x + 30, y + 58, { size: 36, max: 271 });
  perforation(g, x + 32, y + 77, 284);
  for (let row = 0; row < 4; row++) {
    const y2 = y + 107 + row * 37;
    shape(g, x + 33, y2, 25, 25, 4, C.pale, '#a8876f', 2);
    rule(g, x + 78, y2 + 13, x + 275 - (row % 2) * 45, y2 + 13, '#a8876f', 4);
    if (progress > 0.34 + 0.13 * row && row < 3) {
      check(g, x + 45, y2 + 13, 24, C.teal);
    }
  }
  if (progress > 0.78) stamp(g, 'MISSING', 515, 232, 194);
}

function raiseLadders(g, t) {
  const colors = [C.teal, C.rust, '#a2692b', C.blue];
  const labels = ['BANK', 'INSURE', 'SELLER', 'RTI'];
  for (let i = 0; i < 4; i++) {
    const p = phase(t + 0.14 - i * 0.1, 0.42);
    const x = 53 + i * 154;
    const y = 62 + (1 - p) * 132;
    g.save();
    g.globalAlpha = 0.2 + 0.8 * p;
    ladder(g, x, y, 106, 187, 5, 5, colors[i]);
    type(g, labels[i], x + 53, y + 227, { size: 25, max: 140, align: 'center' });
    g.restore();
  }
}

function boltPhone(g, t) {
  const p = phase(t, 0.6);
  const x = 335;
  const y = 150;
  phone(g, 224, 5, 221, 313, (ctx, px, py, w) => {
    shape(ctx, px, py, w, 195, 13, '#d5e4d8', null, 0);
    printLines(ctx, px + 16, py + 25, [122, 99], { step: 16, color: '#769585' });
  });
  g.save();
  g.translate((1 - p) * 83, -(1 - p) * 37);
  g.beginPath();
  g.arc(x, y - 13, 49, Math.PI, 0);
  g.lineTo(x + 49, y + 36);
  g.moveTo(x - 49, y - 13);
  g.lineTo(x - 49, y + 36);
  g.lineWidth = 20;
  g.strokeStyle = INK;
  g.stroke();
  shape(g, x - 83, y + 12, 166, 99, 14, C.teal, INK, 4);
  disk(g, x, y + 57, 13, WHITE);
  rule(g, x, y + 62, x, y + 85, WHITE, 8);
  g.restore();
}

function stackStarter(g, t) {
  const layers = [
    { label: 'ROUTES', color: C.sky, x: 114 },
    { label: 'LETTERS', color: C.coral, x: 159 },
    { label: 'DEADLINES', color: C.softTeal, x: 204 },
  ];
  for (const [i, layer] of layers.entries()) {
    const p = phase(t + 0.1 - i * 0.12, 0.45);
    const y = 223 - i * 72 - (1 - p) * 106;
    const x = layer.x + (1 - p) * 82;
    g.save();
    g.globalAlpha = p;
    shape(g, x + 19, y + 12, 341, 63, 10, '#444a4c', INK, 4);
    shape(g, x, y, 342, 65, 10, layer.color, INK, 4);
    type(g, layer.label, x + 24, y + 42, { size: 32, max: 250 });
    check(g, x + 295, y + 32, 32);
    g.restore();
  }
}

PAIR_ART.mechanisms = {
  '01-stall': { 1: sentThroughSlot, 4: flipCounter },
  '02-door': { 3: fallingShutter },
  '03-prompt': { 1: typingPrompt },
  '05-reveal': { 0: bootSequence },
  '06-form': { 3: unrollDispatch },
  '08-type': { 3: describeDispute },
  '09-move': { 0: passTheCase, 2: ejectDraft },
  '10-clauses': { 0: movingDeadline, 3: latchRule },
  '12-stamina': { 4: drainCells },
  '13-quit': { 1: checkRequiredForm, 3: closeCaseFolder },
  '14-ladders': { 0: raiseLadders },
  '15-phone': { 1: boltPhone },
  '16-demo': { 1: stackStarter },
};
})();
