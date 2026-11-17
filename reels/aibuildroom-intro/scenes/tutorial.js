(() => {
  const B = Buildroom;
  const frame = { x: 132, y: 663, w: 786, h: 543 };

  function editorFrame(T, K) {
    const { x, y, w, h } = frame;
    B.paper(T, K, x, y, w, h, C.paper, 20);
    fillRR(K, x, y, w, 86, 18, C.ink);
    fillRR(K, x, y + 55, w, 32, 0, C.ink);
    for (let i = 0; i < 3; i++) circle(K, x + 33 + i * 30, y + 43, 9, i ? C.paper : C.red);
    B.label(K, 'PROMPT WORKSHOP', x + 142, y + 56, 32, C.paper);
    B.label(K, 'EXAMPLE', x + w - 33, y + 55, 26, C.paper, 'right');
  }

  function pageSpine(K) {
    const x = 181;
    const y = 788;
    line(K, x, y, x, y + 341, HAIR, 5);
    for (const [index, tick] of [0, 122, 244].entries()) {
      circle(K, x, y + tick, 16, C.ink);
      B.label(K, String(index + 1), x, y + tick + 9, 22, C.paper, 'center');
    }
  }

  function promptCard(K, t, typing, done) {
    fillRR(K, 216, 764, 669, 103, 9, CARD);
    strokeRR(K, 216, 764, 669, 103, 9, t < done ? C.redD : C.ink, 3);
    B.label(K, 'WRITE AN INSTRUCTION', 239, 798, 24, C.redD);
    const instruction = 'Summarize these notes';
    const n = Math.floor(P(t, typing, 0.75, E.outCubic) * instruction.length);
    const draft = instruction.slice(0, n);
    B.body(K, draft, 239, 843, 39);
    if (t < done && Math.floor(t * 6) % 2) {
      K.font = '500 39px ' + F.grot;
      const cursorX = 242 + K.measureText(draft).width;
      line(K, cursorX, 814, cursorX, 848, C.redD, 4);
    }
  }

  function chooseFormat(K, t, at) {
    const p = P(t, at, 0.32, E.outBack);
    fillRR(K, 216, 885, 669, 102, 9, CARD);
    strokeRR(K, 216, 885, 669, 102, 9, C.ink, 3);
    B.label(K, 'CHOOSE A FORMAT', 240, 923, 24);
    B.label(K, 'PARAGRAPH', 243, 968, 29);
    const x = 436 - p * 20;
    fillRR(K, x, 935, 178 + p * 30, 40, 6, t >= at ? C.red : C.paper);
    B.label(K, 'BULLETS', x + 85 + p * 15, 965, 29, C.ink, 'center');
    if (t >= at) B.checkMark(K, x + 143, 953, 0.55, Math.min(p, 1));
  }

  function runButton(K, t, at) {
    const p = P(t, at, 0.31);
    const y = 1010 + Math.sin(p * Math.PI) * 12;
    fillRR(K, 216, y, 178, 82, 11, p ? C.ink : C.red);
    B.title(K, p ? 'DONE' : 'RUN', 305, y + 56, 51, p ? C.paper : C.ink, 'center');
  }

  function outputLines(K, t, at) {
    const y = 1010;
    fillRR(K, 422, y, 464, 155, 11, CARD);
    strokeRR(K, 422, y, 464, 155, 11, C.ink, 3);
    B.label(K, 'EXAMPLE OUTPUT', 449, y + 37, 25, C.redD);
    for (const [index, value] of ['Agree on scope', 'Send the first draft'].entries()) {
      const progress = P(t, at + 0.12 + 0.13 * index, 0.2);
      if (progress <= 0) continue;
      K.save();
      K.globalAlpha = progress;
      const baseline = y + 86 + 45 * index;
      circle(K, 456, baseline - 11, 6, C.red);
      B.body(K, value, 479, baseline + 8 * (1 - progress), 35);
      K.restore();
    }
  }

  function pointerGraphic(K, x, y, scale) {
    const outline = [[0, 0], [0, 64], [17, 48], [30, 75], [42, 68], [28, 41], [54, 40]];
    const points = outline.map(([px, py]) => [x + px * scale, y + py * scale]);
    B.shape(K, points, C.ink, C.paper, 4);
  }

  function clickRipple(K, t, at, x, y) {
    const life = P(t, at, 0.46);
    if (life <= 0 || life >= 1) return;
    K.beginPath();
    K.arc(x, y, 9 + life * 46, 0, Math.PI * 2);
    K.lineWidth = 7 * (1 - life) + 1;
    K.strokeStyle = accentA(0.9 * (1 - life));
    K.stroke();
  }

  function cursorPath(K, t, tools, click, run) {
    const first = P(t, tools, 0.56, E.inOutCubic);
    const last = P(t, click, Math.max(run - click, 0.2), E.inOutCubic);
    const x = lerp(767, 530, first) + (303 - 530) * last;
    const y = lerp(1126, 961, first) + (1050 - 961) * last;
    const press = Math.sin(Math.PI * P(t, run, 0.23)) * 0.18;
    pointerGraphic(K, x, y, 0.92 - press);
    clickRipple(K, t, click, 530, 961);
    clickRipple(K, t, run, 303, 1050);
  }

  function stepsStrip(T, K, t, at) {
    B.appear(T, K, t, at, { y: 113, x: 75 }, () => {
      B.strip(T, K, 134, 1224, 782, 'FOLLOW ALONG', 'Write it. Run it. See why.');
    });
  }

  function tutorial(T, K, t, [tryAt, tools, click, run]) {
    B.appear(T, K, t, tryAt - 0.11, { x: -154, y: 100, angle: -0.03, duration: 0.47 }, () => {
      editorFrame(T, K);
      pageSpine(K);
      promptCard(K, t, tryAt, click);
      chooseFormat(K, t, click);
      runButton(K, t, run);
      outputLines(K, t, run);
      cursorPath(K, t, tools, click, run);
    });
    stepsStrip(T, K, t, tools);
  }

  cue(wi(57), 'tick', -6);
  cue(wi(59), 'tick', -6);
  B.register('tutorial', {
    tag: 'HANDS-ON TOOL GUIDES',
    title: 'Click by click',
    number: '05 / 07',
    acts: ['lean', 'thinking', 'thumbs'],
  }, [wi(49), wi(56), wi(57), wi(59)], tutorial, () => [510, 955]);
})();
