const PAIR_DESK = (() => {
  const { art, envelope, paper } = PAIR_ART;
  const { shape, path, rule, printLines } = art;
  const OAT = '#e5d9c5';
  const TAPE = '#e6caa6';
  const WARM = '#f9efe0';
  const OUT = '#6f6054';

  function caps(K, value, x, y, o = {}) {
    const { size = 30, color = C.ink, align = 'left', ls = 1 } = o;
    text(K, value, x, y, { font: F.voice, size, align, color, ls });
  }

  function dotted(K, x0, y0, x1, y1, color = OUT, dash = [7, 11]) {
    K.save();
    K.setLineDash(dash);
    line(K, x0, y0, x1, y1, color, 3);
    K.restore();
  }

  function rivet(K, x, y, radius = 7) {
    circle(K, x, y, radius, WARM, C.ink, 3);
    line(K, x - 2, y + 2, x + 2, y - 2, OUT, 2);
  }

  function hatched(T, x, y, w, h, density = C.k30) {
    if (w <= 0 || h <= 0) return;
    T.fillStyle = density;
    T.fillRect(x, y, w, h);
  }

  function marginFold(K, x, y, w, h, fill) {
    path(K, [
      [x, y], [x + w - h, y], [x + w, y + h],
      [x + h, y + h],
    ], C.ink, 3, fill);
  }

  function fieldShadow(T, x, y, w, h, bend) {
    const s = Math.round(bend * 4);
    fillRR(T, x + 12, y + 14 + s, w, h, 14, C.k45);
  }

  function deskTape(K, x, y, w, a) {
    K.save();
    K.translate(x, y);
    K.rotate(a);
    const pts = [[-w / 2, -16], [w / 2, -16], [w / 2 - 5, -4],
      [w / 2, 4], [w / 2 - 3, 16], [-w / 2, 16], [-w / 2 + 4, 4], [-w / 2, -4]];
    path(K, pts, '#ad8965', 2, TAPE);
    for (const offset of [-7, 5]) line(K, -w / 2 + 14, offset, w / 2 - 14, offset, '#c59d73', 1);
    K.restore();
  }

  function inboxPanel(T, K, s) {
    const x = 78;
    const w = 924;
    const y = 630;
    fieldShadow(T, x, y, w, 533, s.load);
    fillRR(K, x, y, w, 533, 24, OAT);
    strokeRR(K, x, y, w, 533, 24, C.ink, 5);
    for (const ix of [x + 23, x + w - 23]) {
      line(K, ix, y + 65, ix, y + 469, '#9c8269', 4);
      rivet(K, ix, y + 33);
      rivet(K, ix, y + 500);
    }
    shape(K, 292, 647, 482, 44, 19, C.ink, null, 0);
    caps(K, s.index >= 3 ? 'NO INCOMING MAIL' : 'OUTGOING COMPLAINT', 533, 677, {
      align: 'center', color: WARM, size: 23,
    });
    const lampX = 842 + 4 * Math.sin(s.t * 4);
    circle(K, lampX, 668, 10, s.index >= 3 ? C.redD : '#d5ac72', C.ink, 3);
    rule(K, x + 40, 1139, x + w - 40, 1139, OUT, 4);
  }

  function shutterHousing(T, K, s) {
    const x = 82;
    const y = 612;
    const w = 915;
    const h = 551;
    fieldShadow(T, x, y, w, h, s.load);
    fillRR(K, x, y, w, h, 17, '#d6c4af');
    strokeRR(K, x, y, w, h, 17, C.ink, 5);
    fillRR(K, x + 43, y + 56, w - 86, h - 78, 6, WARM);
    for (const rail of [x + 15, x + w - 41]) {
      shape(K, rail, y + 27, 26, 500, 6, '#a08a78', C.ink, 3);
      for (let j = 0; j < 5; j++) rivet(K, rail + 13, y + 62 + j * 106, 5);
    }
    shape(K, x + 65, y + 17, w - 130, 42, 9, C.ink, null, 0);
    caps(K, s.index >= 3 ? 'FILING WINDOW CLOSED' : 'RBI OMBUDSMAN', 540, y + 47, {
      align: 'center', size: 23, color: WARM,
    });
    for (let j = 0; j < 8; j++) {
      const hy = 699 + j * 59;
      line(K, 127, hy, 142, hy, '#9c7c61', 3);
      line(K, 937, hy, 952, hy, '#9c7c61', 3);
    }
  }

  function promptSheet(T, K, s) {
    const x = 98;
    const y = 634;
    paper(T, x + 15, y + 18, 879, 516, C.k45, 45);
    paper(K, x, y, 879, 516, WARM, 45);
    line(K, x + 46, y + 28, x + 46, y + 471, '#c2907d', 3);
    for (let j = 0; j < 9; j++) {
      const yy = y + 60 + j * 49;
      dotted(K, x + 63, yy, x + 839, yy, '#c3a890', [2, 12]);
    }
    caps(K, 'FABLE 5.2', x + 71, y + 55, { color: C.redD, size: 24 });
    caps(K, '01 / OPEN BRIEF', x + 813, y + 55, { align: 'right', size: 23 });
    deskTape(K, x + 28, y + 10, 108, -0.38 + s.load * 0.02);
  }

  function branchSurface(T, K, s) {
    const pts = [[72, 858], [172, 858], [172, 689], [337, 689], [337, 659], [1002, 659]];
    path(T, pts, C.k30, 26);
    path(K, pts, '#98826e', 4);
    const low = [[172, 858], [172, 1070], [387, 1070], [387, 1148], [1002, 1148]];
    path(T, low, C.k30, 26);
    path(K, low, '#98826e', 4);
    for (const [x, y] of [[172, 858], [337, 689], [387, 1070], [996, 659], [996, 1148]]) {
      circle(K, x, y, 10, WARM, C.ink, 3);
    }
    caps(K, s.index === 2 ? 'CHOSEN' : 'POSSIBLE', 871, 1138, { size: 21, color: C.redD });
  }

  function revealFolds(T, K, s) {
    const fold = E.inOutCubic(clamp((s.elapsed + 0.06) / 0.72));
    const y = 626;
    fieldShadow(T, 105, y, 865, 515, 0);
    const panel = [[105, y + 43], [286, y], [970, y + 34], [964, y + 486],
      [290, y + 515], [105, y + 473]];
    path(K, panel, C.ink, 5, WARM);
    const rise = s.index === 0 ? 1 : 1 - fold;
    path(K, [
      [106, y + 44], [287, y], [322, y + 83 + 63 * rise], [119, y + 123],
    ], '#9f7d62', 3, '#d9bda0');
    path(K, [
      [967, y + 35], [831, y + 70 + 52 * rise], [825, y + 181 + 76 * rise], [967, y + 140],
    ], '#9f7d62', 3, OAT);
    dotted(K, 287, y + 10, 288, y + 503, '#b69878');
    dotted(K, 814, y + 58, 813, y + 499, '#b69878');
    if (s.index > 0) {
      const a = clamp(fold * 1.4);
      line(K, 119, y + 284, 119 - 42 * a, y + 307, C.redD, 5);
      line(K, 962, y + 244, 958 + 43 * a, y + 220, C.redD, 5);
    }
  }

  function blankSettingFrame(T, K, s) {
    fieldShadow(T, 83, 640, 906, 507, 0);
    fillRR(K, 83, 640, 906, 507, 18, WARM);
    strokeRR(K, 83, 640, 906, 507, 18, C.ink, 4);
    const labels = ['COUNTRY', 'DOMAIN', 'HINTS'];
    for (let i = 0; i < labels.length; i++) {
      const x = 132 + i * 272;
      shape(K, x, 662, 247, 43, 5, s.index === i + 1 ? '#edd4c0' : OAT, '#9c826c', 2);
      caps(K, labels[i], x + 12, 692, { size: 22 });
      line(K, x + 183, 682, x + 226, 682, '#92745d', 3);
    }
    dotted(K, 111, 1123, 957, 1123);
  }

  function caseFold(T, K, s) {
    const bend = 6 * Math.sin(s.t * 2.5);
    const top = [[89, 699], [311, 615 + bend], [508, 667], [729, 627], [1000, 707],
      [986, 1083], [751, 1139], [507, 1117], [294, 1143], [89, 1077]];
    path(T, top.map(([x,y]) => [x + 13, y + 15]), null, 0, C.k45);
    path(K, top, C.ink, 4, '#ece1ca');
    for (const [x, lo, hi] of [[295, 641, 1125], [507, 685, 1115], [754, 655, 1118]]) {
      dotted(K, x, lo, x, hi, '#ad947b', [7, 8]);
    }
    deskTape(K, 130, 697, 88, -0.27);
    deskTape(K, 924, 719, 96, 0.31);
  }

  function paperRoll(T, K, s) {
    const y = 637;
    const x = 91;
    fieldShadow(T, x, y, 893, 519, s.load);
    shape(K, x, y, 893, 519, 15, '#d6c6af', C.ink, 4);
    shape(K, x + 28, y + 35, 837, 448, 3, WARM, null, 0);
    for (const [yy, direction] of [[y + 28, 1], [y + 482, -1]]) {
      fillRR(K, x + 27, yy, 837, 31, 13, '#6d645e');
      strokeRR(K, x + 27, yy, 837, 31, 13, C.ink, 3);
      line(K, x + 52, yy + 8, x + 839, yy + 8, '#af9e8a', 4);
      const tick = (s.progress * 158 + s.load * 38) % 24;
      for (let j = 0; j < 29; j++) {
        const xx = x + 52 + j * 27 + direction * tick;
        line(K, xx, yy + 14, xx + 7, yy + 24, '#b9ab9a', 2);
      }
    }
    rivet(K, x + 13, y + 271, 6);
    rivet(K, x + 880, y + 271, 6);
  }

  function ruledDeck(T, K, s) {
    const top = 656;
    const alpha = P(s.t, PAIR_TIMES[9].start + 0.24, 0.42, E.outSine);
    if (!alpha) return;
    K.save();
    K.globalAlpha *= alpha * 0.60;
    const xs = [148, 339, 538, 740, 937];
    for (const x of xs) dotted(K, x, top + 64, x, top + 443, '#b29d85', [4, 11]);
    for (let i = 0; i < 7; i++) {
      const y = top + 80 + i * 58;
      line(K, 94, y, 984, y, '#d4c0a9', 2);
    }
    const markX = xs[Math.min(s.index, xs.length - 1)];
    shape(K, markX - 10, top + 24, 20, 27, 5, C.redD, null, 0);
    caps(K, 'RBI SCHEME 2026', 978, top + 41, { size: 21, align: 'right' });
    K.restore();
  }

  function archivePile(T, K, s) {
    const n = 3 + Math.min(s.index, 3);
    for (let i = 0; i < n; i++) {
      const t = 5 * Math.sin(s.t * 1.5 + i);
      paper(T, 117 + i * 10, 671 + i * 16 + t, 854, 481, C.k45, 43);
      paper(K, 103 + i * 10, 655 + i * 16 + t, 854, 481, i === n - 1 ? WARM : OAT, 43);
    }
    dotted(K, 144, 717, 941, 717, '#a88a6e');
    deskTape(K, 876, 705, 109, -0.25);
  }

  function batteryBench(T, K, s) {
    const x = 91;
    const y = 644;
    fieldShadow(T, x, y, 891, 500, 0);
    shape(K, x, y, 891, 500, 20, '#e5d9c5', C.ink, 4);
    line(K, x + 64, y + 68, x + 828, y + 68, '#8b7a66', 7);
    for (const [rx, color] of [[x + 69, C.redD], [x + 827, '#5e5348']]) {
      shape(K, rx - 29, y + 36, 58, 98, 10, color, C.ink, 3);
      rivet(K, rx, y + 67, 9);
    }
    const level = Math.max(0, 4 - s.index);
    for (let j = 0; j < 5; j++) {
      const col = j <= level && s.index < 4 ? C.redD : '#b29e86';
      const dy = 1.5 * Math.sin(s.t * 6 + j);
      shape(K, 354 + j * 79, y + 471 + dy, 60, 13, 6, col, null, 0);
    }
  }

  function incidentPins(T, K, s) {
    const points = [[123, 733], [297, 646], [541, 650], [803, 649], [957, 732]];
    path(T, points, C.k30, 23);
    path(K, points, '#8b6a52', 4);
    for (const [i, [x, y]] of points.entries()) {
      const highlight = i === s.index + 1;
      circle(K, x, y, highlight ? 18 : 13, highlight ? C.redD : WARM, C.ink, 3);
      if (i > 0 && i < 4) {
        line(K, x, y + 19, x, y + 64, '#9d8066', 4);
        caps(K, String(i).padStart(2, '0'), x, y + 95, { align: 'center', size: 24 });
      }
    }
    line(K, 130, 1131, 950, 1131, '#9e8369', 4);
  }

  function routeMap(T, K, s) {
    const x = 87;
    const y = 649;
    fieldShadow(T, x, y, 911, 499, 0);
    shape(K, x, y, 911, 499, 12, WARM, C.ink, 4);
    const routeY = y + 477;
    const dots = [206, 421, 637, 852];
    for (const [i, px] of dots.entries()) {
      const active = s.index === i + 1;
      const dy = Math.sin(s.t * 2.5 + i) * (active ? 4 : 1);
      const col = active ? C.redD : '#a88e73';
      rule(K, px, routeY - 52, px, routeY + dy, col, active ? 6 : 3);
      circle(K, px, routeY + dy, active ? 15 : 9, active ? C.redD : OAT, C.ink, 3);
      dotted(K, px, y + 23, px, y + 111, '#b6a08a');
    }
    rule(K, dots[0], routeY, dots.at(-1), routeY, '#927258', 4);
  }

  function browserPocket(T, K, s) {
    const x = 87;
    const y = 640;
    fieldShadow(T, x, y, 895, 509, 0);
    shape(K, x, y, 895, 509, 24, '#e7dac5', C.ink, 5);
    shape(K, x + 21, y + 27, 852, 457, 16, WARM, '#92735d', 3);
    for (const [i, x2] of [124, 147, 170].entries()) {
      circle(K, x2, y + 50, 7, s.index === i ? C.redD : '#b39d83', C.ink, 2);
    }
    caps(K, 'THIS DEVICE', 943, y + 59, { align: 'right', size: 24 });
    dotted(K, x + 49, y + 461, x + 845, y + 461, '#b29982');
  }

  function benchGrid(T, K, s) {
    const x = 99;
    const y = 644;
    const bottom = 1145;
    paper(T, x + 11, y + 13, 878, 502, C.k45, 25);
    paper(K, x, y, 878, 502, '#f3e4cb', 25);
    for (let ix = 123; ix < 962; ix += 47) {
      for (let iy = 663; iy < bottom - 13; iy += 45) {
        const selected = (ix + iy) % 5 === s.index;
        circle(K, ix, iy, selected ? 3 : 2, selected ? '#b98b70' : '#c6b198');
      }
    }
    deskTape(K, 180, 665, 107, -0.22);
    deskTape(K, 906, 1118, 107, 0.21);
    starterBadge(T, K, s);
  }

  function branchTrack(T, K, s) {
    const x = 87;
    const y = 650;
    fieldShadow(T, x, y, 914, 493, 0);
    shape(K, x, y, 914, 493, 17, WARM, C.ink, 4);
    const fork = [[119, 1120], [207, 1120], [207, 1063], [523, 1063], [523, 1119], [950, 1119]];
    path(K, fork, '#9d8267', 5);
    for (const [i, [px, py]] of fork.entries()) {
      const active = i <= s.index + 2;
      circle(K, px, py, 9, active ? C.redD : WARM, C.ink, 3);
    }
    caps(K, 'PAIRAVI / COLLABORATE', 117, 690, { size: 24, color: C.redD });
  }

  function questionSlip(T, K, s) {
    const foldY = 1113 + 5 * Math.sin(s.t * 2.1);
    fieldShadow(T, 95, 654, 881, 474, 0);
    paper(K, 95, 654, 881, 474, WARM, 41);
    dotted(K, 143, 711, 935, 711, '#af997c');
    marginFold(K, 144, foldY, 782, 33, '#e3d1b7');
    deskTape(K, 147, 665, 111, -0.23);
    deskTape(K, 890, 676, 109, 0.20);
  }

  function starterBadge(T, K, s) {
    const y = 632 + Math.sin(s.t * 2.5) * 3;
    hatched(T, 123, y + 9, 164, 46, C.k30);
    shape(K, 115, y, 164, 46, 6, WARM, C.ink, 3);
    caps(K, 'VERSION 0.1', 197, y + 32, { align: 'center', size: 24 });
  }

  function pinMark(K, x, y, tone, active) {
    if (active) {
      circle(K, x, y, 17, '#efd7bf', tone, 4);
      circle(K, x, y, 6, tone);
    } else {
      circle(K, x, y, 12, WARM, OUT, 3);
    }
  }

  function caseRail(T, K, s, kind) {
    const y = 1398;
    const begin = 103;
    const end = 687;
    const ticks = kind === 'steps' ? [154, 348, 546] : [163, 353, 547];
    const railProgress = clamp(s.routeProgress);
    const tip = lerp(begin, end, railProgress);
    hatched(T, begin, y + 6, end - begin, 17, C.k45);
    line(K, begin, y, end, y, '#a48a6f', 5);
    if (tip > begin) line(K, begin, y, tip, y, C.redD, 7);
    for (const [i, x] of ticks.entries()) {
      pinMark(K, x, y, C.redD, x <= tip);
      const words = kind === 'steps' ? ['CASE', 'LETTER', 'DATES'] : ['SENT', 'CHECK', 'NEXT'];
      caps(K, words[i], x, y + 41, { size: 22, align: 'center', color: x <= tip ? C.ink : OUT });
    }
    const angle = 0.045 * Math.sin(s.t * 3);
    K.save();
    K.translate(tip, y - 46);
    K.rotate(angle);
    envelope(K, -34, -25, 68, 43, { color: WARM });
    K.restore();
  }

  function badgeRail(T, K, s) {
    const y = 1395;
    const width = 437;
    const x = 98;
    hatched(T, x + 7, y + 8, width, 51, C.k30);
    shape(K, x, y, width, 51, 6, WARM, OUT, 3);
    for (let j = 0; j < s.count; j++) {
      const cx = x + 32 + (width - 66) * ((j + 0.5) / s.count);
      const open = j <= s.index;
      circle(K, cx, y + 25, open ? 11 : 8, open ? C.redD : WARM, '#947d65', 2);
    }
  }

  function demoTag(T, K, s) {
    const text = s.index === 4 ? 'ACTUAL FORM' : 'EXAMPLE CASE';
    const y = 616;
    hatched(T, 677, y + 7, 279, 52, C.k30);
    shape(K, 671, y, 279, 52, 7, '#ead9bc', C.ink, 3);
    caps(K, text, 811, y + 36, { size: 24, align: 'center' });
  }

  function footerRule(K, y, w) {
    line(K, 103, y, 103 + w, y, '#8e7358', 3);
    for (const offset of [0, 18, w - 18, w]) {
      line(K, 103 + offset, y - 4, 103 + offset, y + 5, '#8e7358', 2);
    }
  }

  const backdrops = {
    '01-stall': inboxPanel,
    '02-door': shutterHousing,
    '03-prompt': promptSheet,
    '04-nogame': branchSurface,
    '05-reveal': revealFolds,
    '06-form': blankSettingFrame,
    '07-why': caseFold,
    '08-type': paperRoll,
    '09-move': paperRoll,
    '10-clauses': (T, K, s) => {
      paperRoll(T, K, s);
      ruledDeck(T, K, s);
    },
    '11-idea': archivePile,
    '12-stamina': batteryBench,
    '13-quit': incidentPins,
    '14-ladders': routeMap,
    '15-phone': browserPocket,
    '16-demo': benchGrid,
    '17-collab': branchTrack,
    '18-think': questionSlip,
  };

  return {
    backdrops, caps, dotted, rivet, hatched, caseRail, badgeRail, demoTag, footerRule,
  };
})();
