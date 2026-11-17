(() => {
  const B = Buildroom;

  function ticketNotches(K, y, h) {
    for (let i = 0; i < 8; i++) {
      const notch = y + 22 + i * (h - 44) / 7;
      circle(K, 133, notch, 8, C.paper);
      circle(K, 439, notch, 8, C.paper);
    }
  }

  function modelTicket(T, K, t, drop, run) {
    const fall = P(t, drop - 0.2, 0.47, E.outBack);
    const feed = P(t, run, 0.46, E.inOutCubic);
    const angle = lerp(-0.16, 0.045, fall) + Math.sin(t * 5) * 0.014;
    B.transform(T, K, feed * 149 - (1 - fall) * 115, (1 - fall) * -78 + feed * 47, angle, 1 - feed * 0.12, () => {
      B.paper(T, K, 133, 709, 306, 372, C.red, 9);
      ticketNotches(K, 709, 372);
      B.label(K, 'INCOMING', 166, 768, 33);
      B.title(K, 'NEW', 165, 851, 93);
      B.title(K, 'MODEL', 165, 927, 85);
      B.perforation(K, 159, 951, 252);
      barcode(K, 170, 979);
    });
  }

  function barcode(K, x, y) {
    const widths = [5, 3, 10, 4, 3, 12, 7, 3, 6, 11, 3, 12, 4, 8, 6, 3, 6];
    let cursor = x;
    for (const width of widths) {
      fillRR(K, cursor, y, width, 42, 0, C.ink);
      cursor += width + 5;
    }
  }

  function testChassis(T, K, t, testAt, finishAt) {
    B.paper(T, K, 428, 653, 508, 514, C.ink, 27);
    B.label(K, 'TOOL TEST', 473, 722, 40, C.paper);
    fillRR(K, 463, 753, 437, 348, 16, C.paper);
    line(K, 463, 816, 900, 816, C.ink, 4);
    B.screw(K, 453, 681, 9, t);
    B.screw(K, 910, 681, 9, -t);
    statusLights(K, t, finishAt);
    sampleDocument(K);
    testResult(K, t, testAt, finishAt);
    testRail(K, t, testAt, finishAt);
  }

  function statusLights(K, t, finishAt) {
    for (let i = 0; i < 3; i++) {
      const hot = t >= finishAt ? i === 2 : Math.floor(t * 7) % 3 === i;
      circle(K, 811 + i * 34, 703, 11, hot ? C.red : C.paper);
    }
  }

  function sampleDocument(K) {
    B.label(K, 'INPUT', 489, 800, 28);
    B.label(K, 'MEETING NOTES', 878, 800, 27, C.ink, 'right');
    const lines = [333, 257, 306, 207];
    lines.forEach((width, i) => {
      const y = 850 + i * 22;
      fillRR(K, 492, y, width, 8, 4, i === 1 ? C.redD : HAIR);
    });
  }

  function testResult(K, t, start, finish) {
    const p = P(t, start, Math.max(finish - start, 0.25), E.outCubic);
    line(K, 483, 948, 876, 948, C.ink, 3);
    B.label(K, 'ASK', 489, 990, 25, C.redD);
    B.body(K, 'Find the next action', 489, 1032, 38);
    if (t < start) return;
    const width = 386 * Math.max(0.035, p);
    fillRR(K, 489, 1065, width, 9, 4, C.red);
    if (t >= finish) B.checkMark(K, 815, 993, 0.9, P(t, finish, 0.34));
  }

  function testRail(K, t, start, finish) {
    const p = P(t, start, Math.max(finish - start, 0.25));
    const x = lerp(487, 884, p);
    line(K, 488, 1128, 883, 1128, C.paper, 4);
    circle(K, x, 1128, 15, C.red);
    for (let i = 0; i <= 8; i++) {
      const mark = 488 + i * 395 / 8;
      line(K, mark, 1128, mark, 1140, C.paper, 2);
    }
  }

  function incomingArrows(K, t) {
    for (let i = 0; i < 3; i++) {
      const shift = (t * 92 + i * 76) % 228;
      const x = 139 + shift;
      B.arrow(K, x, 1119, 37, 1, i === 1 ? C.redD : C.ink);
    }
  }

  function resultSlip(T, K, t, at) {
    B.appear(T, K, t, at, { y: 144, x: 60, angle: 0.05, duration: 0.38 }, () => {
      B.strip(T, K, 135, 1197, 788, 'ONE TEST YOU CAN FOLLOW', 'What can it actually do?', true);
    });
  }

  function testScene(T, K, t, [drop, run, finish]) {
    modelTicket(T, K, t, drop, run);
    incomingArrows(K, t);
    testChassis(T, K, t, run, finish);
    resultSlip(T, K, t, finish);
  }

  B.register('test', {
    tag: 'AI NEWS & TOOL TESTS',
    title: 'New model? Run it',
    number: '02 / 07',
    acts: ['shock', 'lean', 'thumbs'],
  }, [wi(13), wi(15), wi(18)], testScene, () => [678, 910]);
})();
