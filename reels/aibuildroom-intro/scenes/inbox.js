(() => {
  const B = Buildroom;
  const messages = [
    { title: 'Quote for 200 units', kind: 'SALES', rot: -0.24, x: 250, y: 933 },
    { title: 'Where is my order?', kind: 'SUPPORT', rot: 0.15, x: 472, y: 995 },
    { title: 'Update our invoice', kind: 'BILLING', rot: -0.13, x: 711, y: 927 },
    { title: 'Quick follow-up', kind: 'SALES', rot: 0.20, x: 657, y: 787 },
    { title: 'Can you help?', kind: 'SUPPORT', rot: -0.11, x: 391, y: 799 },
  ];

  function trayBack(T, K, t, drowning) {
    B.paper(T, K, 120, 657, 814, 539, C.ink, 25);
    B.label(K, 'TEAM INBOX', 162, 728, 40, C.paper);
    B.screw(K, 146, 681, 9, t * 3);
    B.screw(K, 908, 681, 9, -t * 3);
    const count = 1 + Math.floor(28 * P(t, drowning - 0.18, 0.7, E.outCubic));
    fillRR(K, 743, 684, 144, 60, 8, C.red);
    B.title(K, String(count) + ' NEW', 814, 730, 42, C.ink, 'center');
    fillRR(K, 143, 764, 769, 341, 15, C.paper);
  }

  function trayLip(K, t, drowning) {
    const move = Math.sin(t * 8) * (t > drowning ? 6 : 2);
    B.shape(K, [[141, 1035 + move], [913, 1035 + move], [885, 1162], [170, 1162]], C.paper);
    for (let i = 0; i < 16; i++) {
      const x = 182 + i * 45;
      line(K, x, 1132, x + 13, 1114, HAIR, 4);
    }
    B.title(K, 'INBOX OVERFLOW', 527, 1107, 68, C.ink, 'center');
  }

  function messageCard(T, K, value, x, y, active, size) {
    B.paper(T, K, x, y, 270, 115, active ? C.red : C.paper, 8);
    B.envelope(K, x + 14, y + 15, 54, 38, C.paper);
    B.label(K, value.kind, x + 80, y + 45, 25, C.ink);
    B.body(K, value.title, x + 14, y + 90, size);
  }

  function fallingMail(T, K, t, start, drowning, emails) {
    messages.forEach((msg, i) => {
      const at = i === 0 ? start - 0.35 : drowning - 0.24 + (i - 1) * 0.16;
      if (t < at) return;
      const p = P(t, at, 0.55, E.outBack);
      const pitch = msg.rot + 0.025 * Math.sin(t * 12 + i);
      const y = msg.y - 375 * (1 - p) + 12 * Math.sin(t * 9 + i);
      B.transform(T, K, msg.x, y, pitch, 0.91, () => {
        messageCard(T, K, msg, -135, -57, i === 1 && t >= emails, 26);
      });
    });
  }

  function chute(K, t, x, y, phase) {
    const hot = Math.floor(t * 12 + phase) % 3;
    for (let i = 0; i < 3; i++) {
      const xx = x + i * 27;
      const color = i === hot ? C.red : C.paper;
      B.shape(K, [[xx, y - 12], [xx + 17, y], [xx, y + 12]], color, null);
    }
  }

  function trayBadge(K, number, x, y, active) {
    fillRR(K, x, y, 57, 57, 7, active ? C.red : C.paper);
    B.title(K, number, x + 28, y + 42, 36, C.ink, 'center');
  }

  function sortingRow(T, K, t, y, number, name, value, at, start) {
    const active = t >= at;
    const enter = P(t, start, 0.46, E.outBack);
    const x = 149 + (1 - enter) * (number === '02' ? -398 : 386);
    B.paper(T, K, x, y, 758, 127, active ? C.paper : C.ink, 11);
    const ink = active ? C.ink : C.paper;
    trayBadge(K, number, x + 22, y + 34, active);
    B.label(K, name, x + 103, y + 49, 32, ink);
    B.body(K, value, x + 104, y + 98, 38, ink);
    if (!active) chute(K, t, x + 625, y + 65, Number(number));
    if (active && number !== '03') B.checkMark(K, x + 660, y + 65, 0.83, P(t, at, 0.34));
  }

  function approvalButton(K, t, at) {
    if (t < at) return;
    const p = P(t, at, 0.32, E.outBack);
    const width = 195 * Math.min(1, p);
    const x = 874 - width;
    fillRR(K, x, 1059, width, 60, 7, C.red);
    if (p > 0.85) B.label(K, 'REVIEW', x + width / 2, 1101, 31, C.ink, 'center');
  }

  function automationRack(T, K, t, agent, sorts, drafts, approve) {
    const levels = [
      { y: 697, number: '01', label: 'SORT THE REQUEST', value: 'Order question → Support', at: sorts },
      { y: 856, number: '02', label: 'DRAFT A REPLY', value: 'Pull the order status', at: drafts },
      { y: 1015, number: '03', label: 'HUMAN APPROVAL', value: 'Check before sending', at: approve },
    ];
    B.paper(T, K, 119, 645, 816, 547, C.ink, 19);
    B.label(K, 'EXAMPLE  /  CUSTOM AI WORKFLOW', 154, 683, 28, C.paper);
    for (const [i, level] of levels.entries()) {
      const { y, number, label, value, at } = level;
      sortingRow(T, K, t, y, number, label, value, at, agent + i * 0.1);
      if (i < levels.length - 1) {
        line(K, 525, y + 130, 525, y + 156, C.paper, 6);
        circle(K, 525, y + 130 + ((t * 44) % 23), 6, C.red);
      }
    }
    approvalButton(K, t, approve);
  }

  function businessOffer(T, K, t, build, approve) {
    B.appear(T, K, t, build, { y: 155, x: 91, angle: 0.025 }, () => {
      const color = t >= approve ? C.red : C.ink;
      const ink = t >= approve ? C.ink : C.paper;
      B.paper(T, K, 121, 1212, 813, 116, color, 10);
      B.label(K, 'FREELANCE DESIGN & BUILD', 153, 1251, 28, ink);
      B.title(K, 'Custom agents + automation', 152, 1303, 53, ink);
    });
  }

  function inbox(T, K, t, [drowning, emails, build, agent, sorts, drafts, approve], start) {
    const switchToRack = P(t, build, 0.42, E.inOutCubic);
    if (switchToRack < 1) {
      B.transform(T, K, -switchToRack * 906, switchToRack * 52, 0, 1, () => {
        trayBack(T, K, t, drowning);
        fallingMail(T, K, t, start, drowning, emails);
        trayLip(K, t, drowning);
      });
    }
    if (switchToRack > 0) {
      B.transform(T, K, (1 - switchToRack) * 928, 0, 0, 1, () => {
        automationRack(T, K, t, agent, sorts, drafts, approve);
      });
    }
    businessOffer(T, K, t, build, approve);
  }

  B.register('inbox', {
    tag: 'CUSTOM AI FOR BUSINESSES',
    title: 'From inbox to agent',
    number: '06 / 07',
    acts: ['panic', 'shock', 'lean', 'thinking', 'thumbs'],
  }, [wi(65), wi(67), wi(69), wi(71), wi(73), wi(76), wi(81)], inbox,
  t => [510, t >= wi(81) ? 1094 : 920]);
})();
