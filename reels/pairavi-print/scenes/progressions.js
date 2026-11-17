const PAIR_PROGRESS = (() => {
  const { art, envelope, paper, check } = PAIR_ART;
  const { shape, path, disk } = art;
  const { caps, dotted, rivet, hatched } = PAIR_DESK;
  const STOCK = '#fff3dd';
  const LINE = '#a1856c';

  function pressRoute() {
    const x = [113, 320, 499, 704];
    const y = 1401;
    const points = [[x[0], y - 29], [x[1], y - 29], [x[1], y], [x[2], y], [x[3], y - 54]];
    const times = [PAIR_TIMES[7].start, wi(71), wi(79), wi(82), wi(93)];
    return { points, times, stops: x, y };
  }

  function followTrack(t, route) {
    const { points, times } = route;
    let i = times.findLastIndex(mark => mark <= t);
    i = Math.max(0, Math.min(points.length - 2, i));
    const u = P(t, times[i], times[i + 1] - times[i], E.inOutSine);
    const [ax, ay] = points[i];
    const [bx, by] = points[i + 1];
    return {
      x: lerp(ax, bx, u),
      y: lerp(ay, by, u) - 7 * Math.sin(u * Math.PI),
      lean: 0.14 * Math.sin(u * Math.PI) * Math.sign(by - ay),
      i,
    };
  }

  function bindGuide(T, K, route, carrier) {
    const { points } = route;
    path(T, points.map(([x, y]) => [x + 4, y + 8]), C.k45, 14);
    path(K, points, LINE, 4);
    const travelled = points.slice(0, carrier.i + 1);
    travelled.push([carrier.x, carrier.y + 3]);
    path(K, travelled, C.redD, 6);
  }

  function docketPlate(T, K, x, y, title, printed) {
    const h = 34;
    const w = 145;
    const face = printed ? '#ecd2b8' : '#f3e9d5';
    const points = [[x, y], [x + w - 14, y], [x + w, y + h / 2],
      [x + w - 14, y + h], [x, y + h]];
    path(T, points.map(([a, b]) => [a + 4, b + 5]), null, 0, C.k45);
    path(K, points, '#8e7460', 2, face);
    caps(K, title, x + 12, y + 25, {
      size: 21,
      color: printed ? C.redD : '#675749',
      ls: 0.8,
    });
    disk(K, x + w - 19, y + h / 2, 4, STOCK, '#8e7460', 2);
  }

  function pressDockets(T, K, t, route) {
    const phases = [
      { title: 'INTAKE', at: wi(71), x: route.stops[0] },
      { title: 'DRAFT', at: wi(82), x: route.stops[1] },
      { title: 'DATES', at: wi(86), x: route.stops[2] },
    ];
    for (const phase of phases) {
      const p = P(t, phase.at, 0.35, E.outCubic);
      const y = route.y + 29 + (1 - p) * 8;
      docketPlate(T, K, phase.x, y, phase.title, p >= 0.6);
    }
  }

  function ledgerCarrier(K, carrier, t) {
    const travel = 1.5 * Math.sin(t * 4.2);
    K.save();
    K.translate(carrier.x, carrier.y - 33 + travel);
    K.rotate(carrier.lean);
    envelope(K, -39, -24, 78, 48, { color: STOCK });
    K.restore();
  }

  function printProgress(T, K, t) {
    const route = pressRoute();
    const carrier = followTrack(t, route);
    bindGuide(T, K, route, carrier);
    pressDockets(T, K, t, route);
    ledgerCarrier(K, carrier, t);
  }

  function rollerMotor(T, K, s) {
    const mx = 946;
    const my = 1067;
    const scale = 1 + 0.07 * s.load;
    K.save();
    K.translate(mx, my);
    K.scale(scale, scale);
    fillRR(T, mx - 31, my - 24, 65, 61, 9, C.k45);
    shape(K, -35, -30, 65, 61, 9, '#b8a18d', C.ink, 3);
    disk(K, -3, 0, 20, '#e8d5bd', C.ink, 3);
    const spin = 3 * s.progress + s.load * Math.PI;
    for (const a of [0, 2.1, 4.2]) {
      const x = Math.cos(a + spin) * 13;
      const y = Math.sin(a + spin) * 13;
      line(K, -3, 0, x - 3, y, '#7e6958', 3);
    }
    disk(K, -3, 0, 5, C.redD);
    K.restore();
  }

  function stripEdge(K, s) {
    const x = 146;
    const edge = 1110;
    const offset = (s.t * 15 + 138 * s.load) % 43;
    K.save();
    K.beginPath();
    K.rect(x - 3, 708, 14, edge - 708);
    K.clip();
    for (let i = -1; i < 12; i++) {
      const y = 712 + i * 43 + offset;
      shape(K, x, y, 7, 16, 2, '#9b7e63', null, 0);
    }
    K.restore();
  }

  function stripIndex(K, s, chapter) {
    const labels = ['INTAKE', 'LETTER', 'DATES'];
    const i = chapter - 7;
    const y = 634;
    const x = 104;
    shape(K, x, y, 221, 45, 8, C.ink, null, 0);
    caps(K, labels[i], x + 18, y + 30, { size: 24, color: STOCK });
    for (let n = 0; n < labels.length; n++) {
      const cx = x + 142 + n * 24;
      const tint = n === i ? '#ed9d72' : '#938372';
      circle(K, cx, y + 22, n === i ? 6 + s.load : 5, tint);
    }
  }

  function stampReader(K, t, cue, x, y, label) {
    const p = P(t, cue, 0.36, E.outCubic);
    if (!p) return;
    K.save();
    K.globalAlpha *= p;
    K.translate(x, y - 34 * (1 - p));
    K.rotate(-0.075 * p);
    shape(K, 0, 0, 183, 39, 6, '#e8c9ae', C.redD, 2);
    caps(K, label, 12, 29, { size: 24, color: C.redD, ls: 0.65 });
    K.restore();
  }

  function feedHardware(T, K, s, chapter) {
    stripIndex(K, s, chapter);
    stripEdge(K, s);
    rollerMotor(T, K, s);
    if (chapter === 9) {
      stampReader(K, s.t, wi(87), 785, 627, 'SOURCE LINK');
    }
  }

  function sealTrack(T, K, t) {
    const c0 = wi(2);
    const c1 = wi(5);
    const enter = P(t, c0, Math.max(0.36, c1 - c0), E.inOutSine);
    const x = 894;
    const y = 652;
    dotted(K, 770, y - 44, 944, y - 44, '#b19679', [6, 10]);
    if (!enter) return;
    const drop = 66 * enter;
    const tip = x - 103 * enter;
    K.save();
    K.translate(tip, y - 58 + drop);
    K.rotate(0.08 * Math.sin(enter * Math.PI));
    hatched(T, tip - 39, y - 80 + drop, 90, 51, C.k30);
    envelope(K, -44, -26, 88, 57, { color: STOCK });
    K.restore();
  }

  function windowTimeline(T, K, t) {
    const start = wi(5) - 0.075;
    const open = wi(7);
    const close = wi(15);
    const y = 625;
    const left = 617;
    const right = 926;
    const p = P(t, open, Math.max(0.5, close - open), E.inOutSine);
    const reveal = P(t, start, 0.39, E.outCubic);
    const pos = lerp(left, right, p);
    if (!reveal) return;
    K.save();
    K.globalAlpha *= reveal;
    hatched(T, left - 7, y + 9, right - left + 27, 8, C.k30);
    line(K, left, y, right, y, '#a0876e', 4);
    for (const x of [left, right]) rivet(K, x, y, 7);
    disk(K, pos, y, 13, p > 0.95 ? C.ink : C.redD, C.ink, 3);
    caps(K, 'FILE', left, y - 16, { size: 22 });
    caps(K, 'CLOSES', right, y - 16, { size: 22, align: 'right' });
    K.restore();
  }

  function bankExampleFoot(K) {
    const x = 103;
    const y = 1359;
    const w = 475;
    dotted(K, x, y, x + w, y, '#a78e73', [6, 8]);
    caps(K, 'EXAMPLE  /  STANDARD BANK WAIT', x, y + 31, {
      color: '#6b5848', size: 23,
    });
  }

  function questionSeal(T, K, t) {
    const x = 872;
    const y = 621;
    const release = P(t, wi(59), 0.6, E.inOutSine);
    const tilt = -0.1 + 0.13 * Math.sin(release * Math.PI);
    const pos = y + 32 * release;
    disk(T, x + 11, pos + 10, 46, C.k30);
    K.save();
    K.translate(x, pos);
    K.rotate(tilt);
    disk(K, 0, 0, 46, '#e2b896', C.ink, 3);
    disk(K, 0, 0, 36, null, '#a06751', 2);
    caps(K, release > 0.81 ? 'OPEN' : '?', 0, 12, {
      size: release > 0.81 ? 25 : 42,
      align: 'center',
      color: C.redD,
    });
    K.restore();
  }

  function caseReceiptMarks(T, K, t) {
    const start = wi(113);
    const show = P(t, start, 0.43, E.outCubic);
    if (!show) return;
    const x = 101;
    const y = 1367;
    const w = 415;
    const h = 58;
    K.save();
    K.globalAlpha *= show;
    shape(T, x + 5, y + 8, w, h, 8, C.k45, null, 0);
    paper(K, x, y, w, h, STOCK, 19);
    caps(K, '₹4,999  /  EVIDENCE ON FILE', x + 15, y + 40, {
      size: 27,
      color: C.ink,
    });
    check(K, x + w - 45, y + 31, 27, C.redD);
    K.restore();
  }

  function holdUpTag(T, K, text, x, y, p) {
    if (!p) return;
    const w = 164;
    const h = 39;
    const roll = 0.07 * Math.sin(p * Math.PI);
    const pos = y - 48 * (1 - p);
    hatched(T, x + 5, pos + 7, w, h, C.k30);
    K.save();
    K.translate(x, pos);
    K.rotate(roll);
    K.globalAlpha *= p;
    shape(K, 0, 0, w, h, 6, STOCK, C.ink, 3);
    caps(K, text, w / 2, 28, { align: 'center', size: 23, color: C.redD });
    K.restore();
  }

  function collectedObstacles(T, K, t) {
    const labels = [
      ['NO REPLY', wi(119)],
      ['EXTRA FORM', wi(121)],
      ['TIME LIMIT', wi(125)],
    ];
    for (const [i, [label, at]] of labels.entries()) {
      const p = P(t, at, 0.42, E.outCubic);
      holdUpTag(T, K, label, 105 + i * 176, 1360, p);
    }
  }

  function routePins(T, K, t) {
    const y = 1375;
    const trunk = 114;
    const stages = [
      ['BANK', wi(132)], ['INSURER', wi(135)], ['SELLER', wi(136)], ['RTI', wi(138)],
    ];
    const reached = stages.findLastIndex(([, cue]) => cue <= t);
    const stopX = reached < 0 ? trunk : trunk + 25 + reached * 134;
    const nextAt = stages[reached + 1]?.[1] ?? wiE(138);
    const currentAt = stages[reached]?.[1] ?? wi(129);
    const glide = reached < 0 ? 0 : 46 * P(t, currentAt, Math.max(0.24, nextAt - currentAt), E.inOutSine);
    hatched(T, trunk, y + 5, 505, 13, C.k30);
    line(K, trunk, y, 629, y, LINE, 4);
    if (reached >= 0) line(K, trunk, y, stopX + glide, y, C.redD, 5);
    for (const [i, [label, at]] of stages.entries()) {
      const x = trunk + 25 + i * 134;
      const shown = P(t, at, 0.31, E.outCubic);
      circle(K, x, y, 8 + shown * 5, shown ? '#e2b896' : STOCK, C.ink, 2);
      line(K, x, y + 13, x, y + 30, LINE, 3);
      caps(K, label, x, y + 58, {
        size: 21,
        align: 'center',
        color: shown ? C.redD : '#8b7464',
      });
    }
  }

  function prototypeTabs(T, K, t) {
    const cuts = [wi(152), wi(153), wi(156)];
    const tabs = ['WORKING CORE', 'ROOM TO BUILD', 'OPEN FOR HELP'];
    const active = Math.max(0, cuts.findLastIndex(time => time <= t));
    const y = 1396;
    const x = 103;
    hatched(T, x + 7, y + 8, 524, 49, C.k30);
    shape(K, x, y, 524, 49, 7, '#eaddc7', C.ink, 3);
    for (let i = 0; i <= active; i++) {
      const bx = x + 12 + i * 167;
      caps(K, tabs[i], bx, y + 34, { size: 20, color: i === active ? C.redD : '#695549' });
    }
  }

  function drawSecondary(T, K, scene, s) {
    switch (scene.key) {
      case '01-stall':
        sealTrack(T, K, s.t);
        return true;
      case '02-door':
        windowTimeline(T, K, s.t);
        bankExampleFoot(K);
        return true;
      case '07-why':
        questionSeal(T, K, s.t);
        return true;
      case '08-type':
      case '09-move':
      case '10-clauses': {
        const chapter = PAIR_TIMES.indexOf(scene);
        feedHardware(T, K, s, chapter);
        printProgress(T, K, s.t);
        return true;
      }
      case '12-stamina':
        caseReceiptMarks(T, K, s.t);
        return true;
      case '13-quit':
        collectedObstacles(T, K, s.t);
        return true;
      case '14-ladders':
        routePins(T, K, s.t);
        return true;
      case '16-demo':
        prototypeTabs(T, K, s.t);
        return true;
      default:
        return false;
    }
  }

  return { drawSecondary };
})();
