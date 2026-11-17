(() => {
  const B = Buildroom;
  const slots = [
    { x: 256, title: 'PLAN', subtitle: 'Pick a step', mark: 'plan' },
    { x: 528, title: 'USE A TOOL', subtitle: 'Take action', mark: 'tool' },
    { x: 800, title: 'CHECK', subtitle: 'Read result', mark: 'check' },
  ];

  function planMark(K, x, y) {
    for (let i = 0; i < 3; i++) {
      const yy = y - 20 + i * 19;
      circle(K, x - 24, yy, 4, C.ink);
      line(K, x - 10, yy, x + 28 - i * 8, yy, C.ink, 4);
    }
  }

  function toolMark(K, x, y, spin) {
    for (let i = 0; i < 6; i++) {
      const theta = spin + i * Math.PI / 3;
      line(K, x + Math.cos(theta) * 13, y + Math.sin(theta) * 13,
        x + Math.cos(theta) * 31, y + Math.sin(theta) * 31, C.ink, 11);
    }
    circle(K, x, y, 23, C.ink);
    circle(K, x, y, 9, C.paper);
  }

  function checkLens(K, x, y, t) {
    circle(K, x - 6, y - 5, 23, C.ink);
    circle(K, x - 6, y - 5, 17, C.paper);
    line(K, x + 12, y + 12, x + 29, y + 30, C.ink, 8);
    circle(K, x - 6 + Math.sin(t * 5) * 6, y - 5, 5, C.redD);
  }

  function diagramNode(T, K, t, slot, on) {
    const { x, title, subtitle, mark } = slot;
    const y = 1053;
    B.paper(T, K, x - 114, y - 106, 228, 184, on ? C.red : C.paper, 10);
    if (mark === 'plan') planMark(K, x, y - 59);
    if (mark === 'tool') toolMark(K, x, y - 59, t * 4);
    if (mark === 'check') checkLens(K, x, y - 59, t);
    B.title(K, title, x, y + 13, 43, C.ink, 'center');
    B.label(K, subtitle, x, y + 51, 26, C.ink, 'center');
  }

  function loopPipe(K, t, at) {
    const y = 1165;
    const x0 = 257;
    const x1 = 800;
    line(K, x1, 1132, x1, y, C.paper, 5);
    line(K, x1, y, x0, y, C.paper, 5);
    line(K, x0, y, x0, 1132, C.paper, 5);
    B.arrow(K, 562, y, 45, -1, C.paper);
    if (t >= at) {
      const x = lerp(x1, x0, ((t - at) * 1.8) % 1);
      circle(K, x, y, 10, C.red);
    }
  }

  function machineBody(T, K, t, activeAt) {
    B.paper(T, K, 110, 752, 827, 460, C.ink, 24);
    fillRR(K, 141, 792, 765, 123, 13, C.paper);
    B.label(K, 'INSTRUCTION IN', 175, 841, 29);
    B.perforation(K, 173, 872, 700);
    for (let i = 0; i < 4; i++) {
      const hot = t > activeAt && Math.floor(t * 12) % 4 === i;
      circle(K, 749 + i * 36, 838, 10, hot ? C.red : C.ink);
    }
  }

  function openHood(T, K, t, at, agentAt) {
    const lift = P(t, at, 0.47, E.outBack);
    const flip = P(t, agentAt, 0.35, E.inOutCubic);
    const y = lerp(1050, 719, lift) - 21 * flip;
    B.transform(T, K, 526, y, -0.075 * lift + 0.045 * flip, 1 - 0.03 * flip, () => {
      B.paper(T, K, -405, -74, 810, 144, C.red, 12);
      B.screw(K, -375, -39, 13, lift);
      B.screw(K, 375, -39, 13, -lift);
      B.title(K, lift > 0.65 ? 'UNDER THE HOOD' : 'OPEN ME', 0, 37, 72, C.ink, 'center');
      fillRR(K, -56, 70, 112, 18, 6, C.ink);
    });
  }

  function promptSlip(T, K, t, at) {
    B.appear(T, K, t, at, { y: -123, x: -155, angle: -0.095 }, () => {
      B.paper(T, K, 164, 791, 715, 125, C.paper, 5);
      B.label(K, 'PROMPT  /  YOUR INSTRUCTION', 191, 830, 25, C.redD);
      B.body(K, 'Summarize this meeting.', 191, 882, 42);
      B.perforation(K, 757, 805, 94);
    });
  }

  function processNodes(T, K, t, at) {
    const active = t >= at ? Math.floor((t - at) * 4.4) % 3 : -1;
    for (const [i, slot] of slots.entries()) {
      diagramNode(T, K, t, slot, active === i);
      if (i < slots.length - 1) B.arrow(K, slot.x + 123, 1040, 24, 1, C.paper);
    }
    loopPipe(K, t, at);
  }

  function lesson(T, K, t, [hood, prompt, agent]) {
    machineBody(T, K, t, agent);
    processNodes(T, K, t, agent);
    promptSlip(T, K, t, prompt);
    openHood(T, K, t, hood, agent);
    B.appear(T, K, t, agent, { y: 132, x: -51, duration: 0.43 }, () => {
      B.strip(T, K, 112, 1214, 827, 'AN AGENT CAN TAKE MULTIPLE STEPS', 'Plan → Act → Check');
    });
  }

  B.register('lesson', {
    tag: 'AI EXPLAINED',
    title: 'What makes it an agent?',
    size: 78,
    number: '04 / 07',
    acts: ['lean', 'thinking', 'thumbs'],
  }, [wi(35), wi(40), wi(44)], lesson, t => t < wi(44) ? [470, 840] : [519, 1053]);
})();
