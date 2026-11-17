// ═════════════ 07 · WORKFLOW THREE  [orch → fifteen] ═════════════
// "Workflow three is an orchestrator with worker agents. One Claude splits a big job, and the workers research in parallel."
// Beats: the wipe clears on a calm stage · "Workflow three" the 03 tab slams in · "orchestrator" the LEAD node drops in (accent) ·
//   "worker agents" three WORKER nodes pop in below, cables draw from the lead to each · "One Claude" a BIG JOB ticket slides in
//   next to the lead · "splits" the ticket tears into three chips that ride the cables down · "workers research" each worker's
//   spinner starts and its bar fills · "parallel" all three bars race together, and short summaries start riding back up.
// Keeps moving: blinking faces, spinners, power dots on the cables, bars, idle float.
(() => {
  const S0 = wfCut('orch'), S1 = wfNext('orch');
  const T_WF = wi(129), T_ORCH = wi(133), T_WORK = wi(135), T_ONE = wi(137), T_SPLIT = wi(139), T_BIG = wi(141);
  const T_WORKERS = wi(145), T_RES = wi(146), T_PAR = wi(148);
  const LEAD = { x: 430, y: 830, r: 105 };
  const WORKERS = [
    { x: 170, y: 1100, n: 'A', part: '1–10' },
    { x: 430, y: 1115, n: 'B', part: '11–20' },
    { x: 690, y: 1100, n: 'C', part: '21–30' },
  ];
  const TICKET = { x: 790, y: 800, w: 300, h: 190 };

  kick(T_ORCH + 0.05, 0.7, 0.5);
  kick(T_SPLIT + 0.05, 1.2, 1);
  kick(T_RES + 0.05, 0.45, 0.3);
  kick(T_WORK + 0.1, 0.45, 0.3);
  kick(T_PAR + 0.05, 0.4, 0.3);
  cue(T_WF, 'thud', -6);
  cue(T_ORCH, 'thud', -3);
  cue(T_WORK, 'pop', -6);
  cue(T_ONE, 'swoosh', -8);
  cue(T_SPLIT, 'impact', -6);
  cue(T_WORKERS, 'riser', -10);
  cue(T_PAR, 'shimmer', -6);
  cue(T_RES, 'swoosh', -12);
  cue(T_PAR + 0.7, 'pop', -6);

  const workerIn = (t, i) => clamp(pop(t - T_WORK - i * 0.18, 2.0, 0.6), 0, 1.15);
  const cablePath = w => [[LEAD.x, LEAD.y + LEAD.r], [LEAD.x, LEAD.y + 180], [w.x, w.y - 200], [w.x, w.y - 82]];

  function orCables(T, K, t) {
    WORKERS.forEach((w, i) => {
      const p = clamp((t - T_WORK - 0.1 - i * 0.18) / 0.45);
      if (p <= 0) return;
      const hotCable = t > T_WORKERS && t < T_PAR + 0.4;
      if (hotCable) cable(K, cablePath(w), 1, accentA(0.35), 14);
      cable(K, cablePath(w), p, C.ink, 5);
      if (t > T_SPLIT) flow(T, K, cablePath(w), t, T_SPLIT, { r: 7, gap: 0.3, speed: 0.6, a: 0.9 });
    });
  }

  function orLead(T, K, t) {
    const a = wfIn(t, T_ORCH - 0.08, 2.2);
    if (a <= 0) return;
    const idle = idleSway(t, 71, 0.5);
    X([T, K], LEAD.x + idle.dx, LEAD.y + idle.dy - (1 - clamp(a)) * 700, 1 + ring(t - T_SPLIT, 4, 8) * 0.06, idle.r, () => {
      wfNode(T, K, t, { r: LEAD.r, lead: true, label: '', seed: 2 });
      fillRR(K, -88, -LEAD.r - 62, 176, 50, 25, C.ink);
      text(K, 'LEAD', 0, -LEAD.r - 25, { font: F.voice, weight: 700, size: 30, color: '#FFFFFF', ls: 2 });
    });
  }

  // a worker's progress bar under its node
  function orBar(K, t, i) {
    const t0 = T_WORKERS - 0.1 + i * 0.12;
    const p = clamp(springTo(t, [[0, 0], [t0, 0.35 + 0.1 * i], [T_PAR, 1]], 1.6, 0.7));
    fillRR(K, -90, 120, 180, 22, 11, '#EFEBE2');
    if (t > t0) fillRR(K, -90, 120, Math.max(22, 180 * p), 22, 11, p >= 0.98 ? C.red : C.ink);
    strokeRR(K, -90, 120, 180, 22, 11, C.ink, 3);
  }

  // what Claude Code calls the workers
  function orAlias(K, t) {
    const a = clamp((t - T_WORK - 0.2) / 0.3);
    if (a <= 0) return;
    K.save();
    K.globalAlpha = a;
    wfMono(K, 'workers = subagents in Claude Code', 100, 680, 20, WF_GREY, 'left');
    K.restore();
  }

  // a small model badge on each worker's shoulder
  function orBadge(K, t, i) {
    const a = clamp(pop(t - T_WORK - 0.3 - i * 0.1, 2.4, 0.6), 0, 1.1);
    if (a <= 0) return;
    X([K], 66, 62, a, 8, () => {
      fillRR(K, -40, -15, 80, 30, 15, C.ink);
      text(K, 'HAIKU', 0, 7, { font: F.mono, weight: 700, size: 16, color: '#FFFFFF' });
    });
  }

  // a worker's status line under its bar: what it is reading right now
  function orStatus(K, t, i) {
    const t0 = T_WORKERS - 0.1 + i * 0.12;
    if (t < t0) return;
    const n = Math.min(10, 1 + Math.floor((t - t0) * (9 / Math.max(0.3, T_PAR - t0))));
    const done = n >= 10 && t > T_PAR;
    wfMono(K, done ? 'DONE' : 'reading ' + n + '/10', 0, 176, 18, done ? C.red : WF_GREY, 'center');
  }

  // the lead's thought before it splits the job: "assigning…"
  function orAssign(K, t) {
    if (t < T_ONE + 0.2 || t > T_SPLIT + 0.3) return;
    const dots = '.'.repeat(1 + Math.floor(t * 4) % 3);
    fillRR(K, LEAD.x + 80, LEAD.y - 210, 190, 50, 25, '#FFFFFF');
    strokeRR(K, LEAD.x + 80, LEAD.y - 210, 190, 50, 25, C.ink, 3);
    text(K, 'assigning' + dots, LEAD.x + 102, LEAD.y - 176, { font: F.mono, weight: 700, size: 20, color: C.ink, align: 'left' });
  }

  function orWorkers(T, K, t) {
    WORKERS.forEach((w, i) => {
      const a = workerIn(t, i);
      if (a <= 0) return;
      const idle = idleSway(t, 80 + i * 5, 0.5);
      const busy = t >= T_WORKERS - 0.1 + i * 0.12 && t < T_PAR + 0.4;
      X([T, K], w.x + idle.dx, w.y + idle.dy, a * 0.95, idle.r, () => {
        wfNode(T, K, t, { r: 80, lead: false, spin: busy, seed: i * 1.7 + 0.4 });
        wfMono(K, 'WORKER ' + w.n, 0, -96, 22, WF_GREY, 'center');
        orBadge(K, t, i);
        if (t > T_WORKERS - 0.2) orBar(K, t, i);
        orStatus(K, t, i);
      });
    });
  }

  // the BIG JOB ticket that tears into three chips on "splits"
  function orTicket(T, K, t) {
    const a = wfIn(t, T_ONE, 2.2);
    if (a <= 0 || t > T_SPLIT + 0.12) return;
    const shake = t > T_SPLIT - 0.15 ? noise1(t * 40) * 5 : 0;
    X([T, K], TICKET.x + (1 - clamp(a)) * 500 + shake, TICKET.y, 1, 4, () => {
      uiCard(T, K, -TICKET.w / 2, -TICKET.h / 2, TICKET.w, TICKET.h, { r: 18, lw: 4, border: C.red });
      wfMono(K, 'BIG JOB', -TICKET.w / 2 + 26, -TICKET.h / 2 + 44, 22, C.red);
      wfBody(K, 'Research', -TICKET.w / 2 + 26, -TICKET.h / 2 + 100, 40, C.ink, 'left', 800);
      wfBody(K, '30 sources', -TICKET.w / 2 + 26, -TICKET.h / 2 + 150, 40, C.ink, 'left', 800);
    });
  }

  // the three chips: fly from the ticket along each cable to their worker
  function orChips(T, K, t) {
    if (t < T_SPLIT) return;
    WORKERS.forEach((w, i) => {
      const p = clamp((t - T_SPLIT - i * 0.08) / 0.75);
      const path = cablePath(w);
      let x, y;
      if (p < 0.3) {
        const q = E.outCubic(p / 0.3);
        x = lerp(TICKET.x + (i - 1) * 90, LEAD.x, q);
        y = lerp(TICKET.y, LEAD.y + LEAD.r, q);
      } else {
        const b = bez(path, E.inOutCubic((p - 0.3) / 0.7));
        x = b[0];
        y = b[1];
      }
      if (p >= 1) return;
      X([T, K], x, y, 1, (i - 1) * 6 + Math.sin(t * 2 + i) * 2, () => {
        fillRR(T, -66, -22, 140, 52, 12, C.k45);
        fillRR(K, -72, -28, 140, 52, 12, '#FFFFFF');
        strokeRR(K, -72, -28, 140, 52, 12, C.red, 4);
        text(K, w.part, -2, 9, { font: F.mono, weight: 700, size: 24, color: C.ink });
      });
    });
  }

  // the lead's clipboard: a task list that ticks as the summaries come back
  function orClipboard(T, K, t) {
    const a = wfIn(t, T_ORCH + 0.3, 2.0);
    if (a <= 0) return;
    X([T, K], LEAD.x - 220, LEAD.y - 10, a * 0.9, -6 + Math.sin(t * 1.4) * 1.5, () => {
      fillRR(T, -66, -84, 140, 180, 12, C.k45);
      fillRR(K, -74, -92, 140, 180, 12, '#FFFFFF');
      strokeRR(K, -74, -92, 140, 180, 12, C.ink, 4);
      fillRR(K, -30, -106, 52, 26, 6, C.ink);
      for (let i = 0; i < 3; i++) {
        const done = t > T_PAR + 0.5 + i * 0.07;
        const y = -50 + i * 46;
        strokeRR(K, -56, y - 14, 26, 26, 6, C.ink, 3);
        if (done) check(K, -43, y - 1, 18, clamp((t - T_PAR - 0.5 - i * 0.07) / 0.2), C.red, 4);
        fillRR(K, -20, y - 6, 60, 10, 5, done ? '#CFCBC2' : '#E6E3DC');
      }
    });
  }

  // little pages that stack beside a worker while it researches
  function orPages(K, t, w, i) {
    const t0 = T_WORKERS + i * 0.12;
    const n = Math.floor(clamp((t - t0) / (T_PAR - t0 + 0.01)) * 4);
    for (let k = 0; k < n; k++) {
      X([K], w.x + 92 + k * 3, w.y + 20 - k * 8, 1, 8 - k * 3, () => {
        fillRR(K, -20, -26, 40, 52, 4, '#FFFFFF');
        strokeRR(K, -20, -26, 40, 52, 4, C.ink, 2.5);
        line(K, -12, -12, 12, -12, '#CFCBC2', 3);
        line(K, -12, 0, 8, 0, '#CFCBC2', 3);
      });
    }
  }

  // plugs where each cable meets a worker
  function orPlug(K, w) {
    fillRR(K, w.x - 14, w.y - 96, 28, 18, 4, C.ink);
    line(K, w.x - 6, w.y - 78, w.x - 6, w.y - 70, C.ink, 3);
    line(K, w.x + 6, w.y - 78, w.x + 6, w.y - 70, C.ink, 3);
  }

  // the lead's own context: it stays small, because the workers only send back summaries
  function orLeadContext(K, t) {
    if (t < T_WORK + 0.4) return;
    const p = 0.12 + 0.06 * clamp((t - T_PAR) / 0.8);
    const x = LEAD.x - 90, y = LEAD.y + LEAD.r + 18;
    fillRR(K, x, y, 180, 14, 7, '#E6E3DC');
    fillRR(K, x, y, 180 * p, 14, 7, C.ink);
    wfMono(K, 'LEAD CONTEXT', LEAD.x, y + 36, 16, WF_GREY, 'center');
  }

  // a token meter beside the lead that climbs fast while three workers read
  function orMeter(T, K, t) {
    const a = wfIn(t, T_WORK + 0.4, 2.0);
    if (a <= 0) return;
    const v = springTo(t, [[0, 4], [T_SPLIT, 9], [T_WORKERS, 24], [T_PAR, 58]], 1.5, 0.7);
    const hot = t > T_WORKERS + 0.3;
    X([T, K], LEAD.x + 250, LEAD.y + 30, a, 3, () => {
      fillRR(T, -86, -46, 180, 100, 18, C.k45);
      fillRR(K, -94, -54, 180, 100, 18, '#FFFFFF');
      strokeRR(K, -94, -54, 180, 100, 18, hot ? C.red : C.ink, 4);
      wfMono(K, 'TOKENS', -70, -22, 18, WF_GREY);
      odometer(K, v, 70, 30, { size: 44, suffix: 'k', align: 'right', color: hot ? C.red : C.ink });
      if (hot) liveDot(K, 60, -28, 6, t);
    });
  }

  // source documents flying in from the edges to the workers while they research
  function orSources(T, K, t) {
    if (t < T_RES - 0.1 || t > T_PAR + 0.6) return;
    for (let k = 0; k < 9; k++) {
      const w = WORKERS[k % 3];
      const t0 = T_RES - 0.1 + k * 0.1;
      const p = clamp((t - t0) / 0.55);
      if (p <= 0 || p >= 1) continue;
      const fromX = k % 2 ? 1120 : -60, fromY = 560 + hash(k) * 300;
      const x = lerp(fromX, w.x, E.inCubic(p)), y = lerp(fromY, w.y, E.inCubic(p)) - Math.sin(p * Math.PI) * 80;
      X([T, K], x, y, lerp(1, 0.4, p), (hash(k + 3) - 0.5) * 40, () => orDoc(K, k));
    }
  }

  // one source document: a web page or a PDF
  function orDoc(K, k) {
    fillRR(K, -30, -38, 60, 76, 6, '#FFFFFF');
    strokeRR(K, -30, -38, 60, 76, 6, C.ink, 3);
    if (k % 3 === 0) {
      fillRR(K, -30, -38, 60, 14, 6, C.ink);
      circle(K, -20, -31, 3, C.red);
    } else {
      fillRR(K, -14, -24, 28, 12, 3, C.red);
      text(K, 'PDF', 0, -14, { font: F.mono, weight: 700, size: 9, color: '#FFFFFF' });
    }
    for (let i = 0; i < 4; i++) fillRR(K, -20, -2 + i * 10, 40 - (i % 2) * 12, 5, 2, '#CFCBC2');
  }

  // the merged answer: once the summaries are home, a single ANSWER card pops beside the lead
  function orAnswer(T, K, t) {
    const t0 = T_PAR + 0.7;
    const a = clamp(pop(t - t0, 2.2, 0.6), 0, 1.15);
    if (a <= 0) return;
    X([T, K], LEAD.x + 250, LEAD.y - 150, a, 5, () => {
      fillRR(T, -82, -32, 170, 70, 16, C.k45);
      fillRR(K, -90, -40, 170, 70, 16, C.red);
      text(K, '1 ANSWER', -5, 8, { font: F.voice, weight: 700, size: 28, color: '#FFFFFF', ls: 1 });
    });
  }

  // summaries ride back up to the lead once the bars are full
  function orSummaries(T, K, t) {
    if (t < T_PAR + 0.05) return;
    WORKERS.forEach((w, i) => {
      const p = clamp((t - T_PAR - 0.05 - i * 0.07) / 0.6);
      const b = bez(cablePath(w), 1 - E.inOutCubic(p));
      X([K], b[0], b[1], 1, 0, () => {
        fillRR(K, -40, -18, 80, 36, 8, C.red);
        line(K, -24, -4, 24, -4, '#FFFFFF', 4);
        line(K, -24, 7, 10, 7, '#FFFFFF', 4);
      });
    });
  }

  const focusAt = t => t < T_WORK ? [LEAD.x, LEAD.y] : t < T_ONE ? [470, 1120] : t < T_SPLIT + 0.3 ? [TICKET.x - 100, TICKET.y] : [470, 1120];
  const OUT = S1 - 0.2;
  const MOODS = [['lean', T_WORKERS, OUT]];

  SC.orch = {
    label: '// 07 — workflow three',
    cam: t => wfCam(t, S0, S1, ({ x: 0, y: 0, z: 1 + 0.02 * win(t, T_ORCH, S1 - 0.2, 0.8, 0.2), r: 0 })),
    top: (T, K, t) => wfTracker(T, K, t, false),
    draw(T, K, t) {
      moodFx(T, K, t, MOODS);
      orCables(T, K, t);
      if (t > T_WORK + 0.5) WORKERS.forEach(w => orPlug(K, w));
      orClipboard(T, K, t);
      if (t > T_WORKERS) WORKERS.forEach((w, i) => orPages(K, t, w, i));
      orLead(T, K, t);
      orWorkers(T, K, t);
      orTicket(T, K, t);
      orAssign(K, t);
      orMeter(T, K, t);
      orLeadContext(K, t);
      orSources(T, K, t);
      orAnswer(T, K, t);
      orChips(T, K, t);
      orSummaries(T, K, t);
      wfTab(T, K, t, T_WF, '03', 'ORCHESTRATOR + WORKERS');
      orAlias(K, t);
    },
    guy: t => act(t, mood(t, MOODS, {
      focus: t => focusAt(t),
      faces: [
        [wi(129), wi(136) + 0.3, { smile: 0.6, brow: 0.5 }],
        [wi(137), wi(142) + 0.3, { smile: 0.4, brow: 0.8 }],
      ],
      beats: [[wi(139) - 0.05, wi(142) + 0.3, 'L', 'frame']],
    })),
  };
})();
