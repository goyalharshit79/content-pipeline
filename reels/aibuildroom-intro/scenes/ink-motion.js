const WorkbenchInk = (() => {
  const strokes = [
    { side: 1, rise: 70, depth: 168 },
    { side: -1, rise: 58, depth: 176 },
    { side: 1, rise: 114, depth: 220 },
    { side: -1, rise: 76, depth: 166 },
    { side: 1, rise: 61, depth: 174 },
    { side: -1, rise: 102, depth: 212 },
    { side: 1, rise: 71, depth: 175 },
  ];
  const label = ['START', 'TEST', 'PLAY', 'LEARN', 'TRY', 'BUILD', 'SEND'];

  function clipPanel(K, x, y, w, h) {
    K.beginPath();
    K.roundRect(x, y, w, h, 24);
    K.clip();
  }

  function trackingPins(K, y, age, side) {
    for (let i = 0; i < 11; i++) {
      const x = 54 + i * 94 + 10 * Math.sin(i * 0.7 + age * 6) * side;
      circle(K, x, y, 4 + (i % 5 === 0 ? 3 : 0), C.ink);
      line(K, x, y + 10, x, y + 26, C.ink, i % 5 === 0 ? 4 : 2);
    }
  }

  function paperLines(K, y, t, side) {
    const travel = (t * 57) % 38;
    for (let i = -3; i < 36; i++) {
      const x = i * 38 + travel * side;
      line(K, x - 94, y + 83, x + 21, y - 24, accentA(0.27), 3);
    }
  }

  function topStamp(K, x, y, value) {
    fillRR(K, x, y, 121, 43, 6, C.ink);
    text(K, value, x + 60, y + 31, {
      font: F.voice,
      size: 27,
      color: C.paper,
      ls: 1.4,
    });
  }

  function edgePanel(K, t, start, index) {
    const { side, rise } = strokes[index];
    const age = t - start;
    const y = 714;
    const x = side === 1 ? 960 : -32;
    const sweep = Math.sin(Math.PI * P(t, start, 0.8));
    const wobble = Math.sin(t * 6 + index) * 13;
    K.save();
    clipPanel(K, x, y, 144, 614);
    fillRR(K, x, y, 144, 614, 24, accentA(0.24 + 0.17 * sweep));
    for (let j = -1; j <= 11; j++) {
      const yy = y + j * 63 + ((t * (65 + rise)) % 63);
      line(K, x - 18, yy, x + 166, yy + 71 * side, accentA(0.40), 6);
    }
    K.restore();
    const tagX = side === 1 ? 939 - wobble : 12 + wobble;
    const tagY = 1327 - 12 * Math.sin(age * 4);
    topStamp(K, tagX, tagY, label[index]);
  }

  function rollerHatch(K, x, width, y, height, sign, motion) {
    K.save();
    clipPanel(K, x, y, width, height);
    for (let i = -1; i < 28; i++) {
      const lineX = x + i * 46 + (motion % 46) * sign;
      line(K, lineX, y + height, lineX + 115 * sign, y, C.ink, i % 4 === 0 ? 5 : 2);
    }
    K.restore();
  }

  function plateContour(K, x, y, w, h, side) {
    const slope = 65 * side;
    K.beginPath();
    K.moveTo(x, y + slope);
    K.lineTo(x + w, y - slope);
    K.lineTo(x + w, y + h - slope);
    K.lineTo(x, y + h + slope);
    K.closePath();
    K.fillStyle = C.red;
    K.fill();
  }

  function registrationRoll(K, t, at, index, serial) {
    const p = P(t, at - 0.04, 0.38);
    if (p <= 0 || p >= 1) return;
    const { side, rise, depth } = strokes[index];
    const distance = lerp(-171, 1810, E.inOutCubic(p));
    const y = side === 1 ? distance : 1920 - distance - depth;
    const x = -49;
    const w = 1180;
    K.save();
    K.globalAlpha = 0.82 + 0.17 * Math.sin(p * Math.PI);
    plateContour(K, x, y, w, depth, side);
    rollerHatch(K, x, w, y + 50, depth - 80, side, t * 126);
    const center = y + depth * 0.55;
    line(K, -10, center + rise * side, 1090, center - rise * side, C.paper, 8);
    const edgeX = serial % 2 ? 129 : 880;
    circle(K, edgeX, center, 19, C.paper);
    circle(K, edgeX, center, 7, C.ink);
    K.restore();
  }

  function buildLines(K, t, at, serial) {
    const p = P(t, at, 0.62, E.outCubic);
    if (p <= 0 || p >= 1) return;
    const span = Math.sin(Math.PI * p);
    const y = 683 + 580 * p;
    const anchor = serial % 2 ? 1020 : 60;
    const dir = serial % 2 ? -1 : 1;
    for (let i = 0; i < 7; i++) {
      const yy = y + i * 14;
      const distance = (74 + i * 34) * span;
      const color = i % 2 ? accentA(span * 0.84) : C.ink;
      line(K, anchor, yy, anchor + distance * dir, yy - 12 * dir, color, 5);
    }
  }

  function front(K, t, index, start, times) {
    if (index > 0) registrationRoll(K, t, start - 0.03, index, 0);
    for (const [serial, at] of times.entries()) {
      if (serial % 2 === 0) buildLines(K, t, at, serial);
    }
  }

  function back(K, t, index, start) {
    if (index === 0) return;
    paperLines(K, 1396, t, strokes[index].side);
    edgePanel(K, t, start, index);
    trackingPins(K, 1501, t - start, strokes[index].side);
  }

  return { back, front };
})();
