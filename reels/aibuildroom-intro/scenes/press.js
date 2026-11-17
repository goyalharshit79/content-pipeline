(() => {
  const B = Buildroom;

  function printedTag(K, value, x, y, w, active) {
    fillRR(K, x, y, w, 47, 5, active ? C.red : C.paper);
    strokeRR(K, x, y, w, 47, 5, C.ink, 3);
    B.label(K, value, x + w / 2, y + 33, 25, C.ink, 'center');
  }

  function workSurface(T, K, t, drive) {
    const x = 119;
    const y = 1113;
    const width = 822;
    B.paper(T, K, x, y, width, 126, C.ink, 26);
    fillRR(K, x + 23, y + 28, width - 46, 65, 31, C.paper);
    K.save();
    K.beginPath();
    K.roundRect(x + 23, y + 28, width - 46, 65, 31);
    K.clip();
    for (let i = -1; i <= 15; i++) {
      const stripe = x + i * 62 + (t * 138 + drive * 295) % 62;
      line(K, stripe, y + 91, stripe + 40, y + 28, C.ink, 8);
    }
    K.restore();
    conveyorRoller(K, x + 55, y + 61, t + drive * 10);
    conveyorRoller(K, x + width - 55, y + 61, t + drive * 10);
  }

  function conveyorRoller(K, x, y, rotation) {
    circle(K, x, y, 29, C.ink);
    circle(K, x, y, 22, C.paper);
    B.screw(K, x, y, 14, rotation * 4);
  }

  function consoleShell(T, K, pressure) {
    B.paper(T, K, 224, 663, 568, 398, C.ink, 28);
    shapeControlPlate(K);
    for (const x of [254, 761]) {
      for (const y of [693, 1031]) B.screw(K, x, y, 11, pressure * 2);
    }
    fillRR(K, 423, 995, 155, 155, 13, C.ink);
    strokeRR(K, 440, 1000, 121, 110, 8, C.paper, 4);
  }

  function shapeControlPlate(K) {
    B.shape(K, [
      [271, 726], [727, 726], [756, 761],
      [756, 940], [729, 965], [271, 965],
      [248, 939], [248, 764],
    ], C.paper, C.ink, 4);
    B.perforation(K, 285, 931, 428);
  }

  function lightArray(K, t, power) {
    const live = Math.floor(t * (power > 0 ? 10 : 3));
    for (let i = 0; i < 7; i++) {
      const x = 319 + i * 59;
      const active = (live + i) % 7 < 2;
      circle(K, x, 768, 13, C.ink);
      circle(K, x, 768, 8, active ? C.red : C.paper);
    }
  }

  function serialPlate(K) {
    fillRR(K, 277, 980, 128, 47, 5, C.paper);
    B.label(K, 'BENCH 01', 341, 1013, 26, C.ink, 'center');
  }

  function lever(T, K, t, at) {
    const swing = P(t, at, 0.36, E.outBack);
    const angle = -0.49 + swing * 1.06 + Math.sin(t * 5) * 0.025;
    const x = 822;
    const y = 961;
    B.transform(T, K, x, y, angle, 1, () => {
      line(K, 0, 0, 0, -178, C.ink, 30);
      line(K, -5, -11, -5, -166, C.paper, 5);
      circle(K, 0, -180, 47, C.ink);
      circle(K, 0, -180, 39, C.red);
      circle(K, -9, -192, 9, C.paper);
    });
    circle(K, x, y, 42, C.ink);
    B.screw(K, x, y, 23, angle);
  }

  function inkMeter(K, t, power) {
    const sweep = Math.min(1, 0.22 + power * 0.67 + Math.sin(t * 12) * 0.06);
    fillRR(K, 311, 892, 379, 16, 8, C.ink);
    fillRR(K, 314, 895, 372 * sweep, 10, 5, C.red);
  }

  function launchTray(T, K, t, at) {
    const open = P(t, at, 0.52, E.outBack);
    const slide = 30 * Math.sin(t * 1.8);
    B.transform(T, K, 206 + open * 72 + slide, 1074 - open * 38, -0.14 - open * 0.08, 1, () => {
      B.paper(T, K, -78, -64, 156, 128, C.paper, 8);
      B.bolt(K, 0, -2, 1.05);
    });
    B.transform(T, K, 712 + open * 80 + slide * 0.48, 1090, 0.14 + open * 0.12, 1, () => {
      B.envelope(K, -84, -50, 168, 100, C.paper);
    });
  }

  function inkSparks(K, t, at) {
    const progress = P(t, at, 0.78);
    if (!progress || progress >= 1) return;
    for (let i = 0; i < 12; i++) {
      const theta = i * Math.PI / 6;
      const radius = 88 + progress * 197;
      const x = 511 + radius * Math.cos(theta);
      const y = 1079 + radius * Math.sin(theta) * 0.46;
      const size = 16 * (1 - progress);
      B.shape(K, [[x, y - size], [x + size, y], [x, y + size], [x - size, y]], C.red, null);
    }
  }

  function openerTypography(K, t) {
    const x = 112;
    const strike = P(t, wi(2), 0.4, E.outCubic);
    const energy = P(t, wi(8), 0.31, E.outBack);
    const baseline = 326;
    K.save();
    K.translate(0, -8 * Math.sin(energy * Math.PI));
    B.title(K, 'HOW MUCH AI', x, baseline, 124);
    B.title(K, 'CAN WE FIT?', x, baseline + 101, 116);
    const end = x + 250 + strike * 350;
    line(K, x + 4, baseline + 121, end, baseline + 119, C.red, 11);
    K.translate(872, 342);
    K.rotate(-0.11 + energy * 0.13);
    B.bolt(K, 0, 0, 1.85 + energy * 0.3);
    K.restore();
  }

  function ignitionLines(K, t, at) {
    const p = P(t, at, 0.52, E.outCubic);
    if (!p || p >= 1) return;
    const length = 91 * Math.sin(p * Math.PI);
    for (let i = 0; i < 5; i++) {
      const y = 753 + i * 37 + p * 50;
      line(K, 119 + 20 * p, y, 119 + length, y - 7, C.redD, 5);
    }
  }

  function pressScene(T, K, t, [powerAt, leverAt, launchAt]) {
    const power = P(t, powerAt, 0.27, E.outCubic);
    const drive = P(t, leverAt, 0.7, E.inOutCubic);
    const recoil = ring(t - launchAt, 3.5, 5) * 13;
    workSurface(T, K, t, drive);
    B.transform(T, K, 0, recoil, 0, 1, () => {
      consoleShell(T, K, drive);
      lightArray(K, t, power);
      B.title(K, 'BUILD MODE', 501, 871, 109, C.ink, 'center');
      inkMeter(K, t, power);
      serialPlate(K);
    });
    lever(T, K, t, leverAt);
    launchTray(T, K, t, launchAt);
    inkSparks(K, t, launchAt);
    ignitionLines(K, t, leverAt);
    printedTag(K, 'AI TOOLS', 150, 1264, 172, power > 0);
    printedTag(K, 'EXPERIMENTS', 344, 1264, 234, drive > 0);
    printedTag(K, 'REAL BUILDS', 601, 1264, 283, t >= launchAt);
  }

  B.register('press', {
    tag: 'WELCOME TO THE WORKBENCH',
    title: 'Pull the lever',
    number: '01 / 07',
    acts: ['lean', 'shock', 'celebrate'],
  }, [wi(2), wi(5), wi(8)], pressScene, () => [519, 862]);
  SC.press.noHeadline = () => true;
  SC.press.top = (T, K, t) => openerTypography(K, t);
})();
