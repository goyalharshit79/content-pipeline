(() => {
  const B = Buildroom;
  const bounds = { x: 121, y: 645, w: 818, h: 575 };

  function studioMonitor(T, K, t, dramaAt) {
    const { x, y, w, h } = bounds;
    B.paper(T, K, x, y, w, h, C.ink, 32);
    fillRR(K, x + 26, y + 33, w - 52, h - 101, 27, C.paper);
    B.screw(K, x + 29, y + h - 31, 10, t);
    B.screw(K, x + w - 29, y + h - 31, 10, -t);
    B.label(K, 'HARSHIT BROADCAST', x + 51, y + h - 21, 27, C.paper);
    const flash = Math.floor(t * 6) % 2 === 0 && t > dramaAt;
    circle(K, x + w - 60, y + h - 33, 12, flash ? C.paper : C.red);
  }

  function radialSet(K, t, dramaAt) {
    const p = P(t, dramaAt, 0.38, E.outCubic);
    const x = 528;
    const y = 943;
    for (let i = 0; i < 22; i++) {
      const theta = i * Math.PI / 11 + p * 0.23 + t * 0.08;
      const start = 185 + Math.sin(i * 1.9 + t * 7) * 18;
      const end = 580 + p * 30;
      const color = i % 3 ? HAIR : accentA(0.28 + p * 0.42);
      line(K, x + Math.cos(theta) * start, y + Math.sin(theta) * start,
        x + Math.cos(theta) * end, y + Math.sin(theta) * end, color, i % 2 ? 7 : 13);
    }
  }

  function gooseBody(K) {
    K.beginPath();
    K.moveTo(-175, 141);
    K.bezierCurveTo(-193, 58, -80, 44, -33, 81);
    K.bezierCurveTo(12, 103, 54, 102, 84, 76);
    K.bezierCurveTo(109, 52, 87, 12, 58, -44);
    K.bezierCurveTo(32, -106, 44, -175, 98, -193);
    K.bezierCurveTo(159, -215, 222, -168, 221, -115);
    K.bezierCurveTo(217, -64, 160, -41, 133, -53);
    K.bezierCurveTo(139, 6, 188, 77, 145, 131);
    K.bezierCurveTo(87, 207, -147, 216, -175, 141);
    K.closePath();
    K.fillStyle = CARD;
    K.fill();
    K.strokeStyle = C.ink;
    K.lineWidth = 7;
    K.stroke();
  }

  function feather(K, t) {
    const flap = Math.sin(t * 9) * 9;
    K.beginPath();
    K.moveTo(-132, 112);
    K.quadraticCurveTo(-72, 72 + flap, 39, 117);
    K.quadraticCurveTo(-2, 169, -101, 158 + flap);
    K.quadraticCurveTo(-132, 145, -132, 112);
    K.fillStyle = C.paper;
    K.fill();
    K.strokeStyle = C.ink;
    K.lineWidth = 5;
    K.stroke();
    line(K, -109, 138, -32, 137 + flap * 0.2, C.ink, 4);
  }

  function face(K, t, voiceAt, dramaAt) {
    const blink = t % 1.83 > 1.70;
    const gape = t >= voiceAt ? (4 + Math.abs(Math.sin(t * 22)) * 21) : 0;
    if (blink) {
      line(K, 157, -142, 181, -142, C.ink, 5);
    } else {
      circle(K, 172, -143, t >= dramaAt ? 16 : 12, C.ink);
      circle(K, 176, -147, 4, C.paper);
    }
    B.shape(K, [[200, -118], [252, -126], [289, -105], [223, -94]], C.red, C.ink, 5);
    B.shape(K, [[207, -105], [277, -101 + gape], [251, -89 + gape], [213, -89]], C.red, C.ink, 4);
    line(K, 186, -172, 157, -181, C.ink, 5);
  }

  function bowTie(K, t) {
    const wobble = Math.sin(t * 10) * 4;
    B.shape(K, [[108, 33], [63, 12 + wobble], [67, 69], [108, 52]], C.red);
    B.shape(K, [[109, 33], [151, 14 - wobble], [155, 65], [110, 54]], C.red);
    fillRR(K, 99, 30, 19, 29, 5, C.ink);
  }

  function drawGoose(T, K, t, entry, voiceAt, dramaAt) {
    const pop = P(t, entry, 0.46, E.outBack);
    const drama = P(t, dramaAt, 0.43, E.outBack);
    const hop = Math.sin(t * 8) * 7;
    const nod = Math.sin(t * 7) * 0.028;
    const x = 459 - drama * 39;
    const y = 933 + (1 - pop) * 318 + hop + drama * 49;
    B.transform(T, K, x, y, nod - drama * 0.12, 0.84 + 0.38 * drama, () => {
      gooseBody(K);
      feather(K, t);
      face(K, t, voiceAt, dramaAt);
      bowTie(K, t);
    });
  }

  function waveform(K, t, at) {
    const energy = P(t, at, 0.25);
    for (let i = 0; i < 17; i++) {
      const x = 711 + i * 9;
      const noise = Math.abs(Math.sin(i * 1.1 + t * 19) * Math.cos(i * 0.48 - t * 9));
      const height = 6 + noise * 45 * energy;
      line(K, x, 739 - height / 2, x, 739 + height / 2, C.redD, 5);
    }
  }

  function onAir(K, t, at) {
    const active = t >= at;
    const live = !active || Math.floor(t * 4) % 3 !== 0;
    fillRR(K, 179, 705, 151, 55, 7, active ? C.red : C.ink);
    circle(K, 203, 733, 8, live ? C.paper : C.ink);
    B.label(K, 'ON AIR', 225, 744, 29, C.paper);
  }

  function lowerThird(T, K, t, newsAt, dramaAt) {
    const p = P(t, newsAt, 0.34, E.outBack);
    const drama = P(t, dramaAt, 0.25, E.outBack);
    const x = 150 - (1 - p) * 720;
    const y = 1038 + drama * 10;
    fillRR(K, x, y, 760, 70, 3, C.ink);
    const punchLine = t >= dramaAt;
    B.label(K, punchLine ? 'BREAKING: THE GOOSE DEMANDS A SECOND TAKE' : 'LIVE FROM THE GOOSE DESK',
      x + 24, y + 47, punchLine ? 27 : 32, C.paper);
  }

  function honkBurst(K, t, at) {
    if (t < at) return;
    const p = P(t, at, 0.29, E.outBack);
    K.save();
    K.translate(781 + 51 * (1 - p), 871);
    K.rotate(0.16 + ring(t - at, 4.5, 6) * 0.1);
    K.scale(p, p);
    const outline = [];
    for (let i = 0; i < 22; i++) {
      const angle = i * Math.PI / 11;
      const r = i % 2 ? 0.77 : 1;
      outline.push([Math.cos(angle) * 99 * r, Math.sin(angle) * 65 * r]);
    }
    B.shape(K, outline, C.red, C.ink, 4);
    B.title(K, 'HONK!', 0, 19, 52, C.ink, 'center');
    K.restore();
  }

  function broadcast(T, K, t, [entry, newsAt, voiceAt, dramaAt]) {
    studioMonitor(T, K, t, dramaAt);
    K.save();
    K.beginPath();
    K.roundRect(147, 678, 766, 474, 27);
    K.clip();
    radialSet(K, t, dramaAt);
    drawGoose(T, K, t, entry, voiceAt, dramaAt);
    onAir(K, t, newsAt);
    waveform(K, t, voiceAt);
    lowerThird(T, K, t, newsAt, dramaAt);
    honkBurst(K, t, dramaAt);
    K.restore();
    B.appear(T, K, t, dramaAt, { y: 130, x: 70, angle: 0.045 }, () => {
      B.strip(T, K, 151, 1227, 736, 'THE WEIRD STUFF', 'Images • Voices • Video', true);
    });
  }

  cue(wi(32), 'stamp', -5);
  B.register('goose', {
    tag: 'CREATIVE AI EXPERIMENTS',
    title: 'Goose. On the news.',
    number: '03 / 07',
    acts: ['shock', 'lean', 'celebrate'],
  }, [wi(22), wi(25), wi(29), wi(32)], broadcast, () => [511, 900]);
})();
