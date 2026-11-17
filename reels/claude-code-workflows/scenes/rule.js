// ═════════════ 09 · THE RULE  [rule → cta] ═════════════
// "So here's my rule. Small job? One session. Separate jobs? Separate sessions. Big research? Workers, on a cheaper model.
//  That's how twenty dollars covers everything."
// Beats: hard cut onto an empty MY RULE board · "rule" its header stamps on · each question word deals a question chip in on the
//   left (accent while it is asked) · each answer slides its answer pill in on the right with an arrow drawn between them, and the
//   row ticks · "cheaper model" a small HAIKU / SONNET chip clips onto the workers answer · "That's" the board steps back up and
//   the $20 PASS rises again, its bar low · "covers" COVERED slams on the pass (kick) · then the wipe into the CTA.
// Calm: one row per question, each row holds about 1.6 s before the next one starts.
(() => {
  const S0 = wfCut('rule'), S1 = wfNext('rule');
  const T_RULE = wi(167), T_THATS = wi(183), T_20 = wi(185), T_COVERS = wi(187);
  const ROWS = [
    { q: 'SMALL JOB?', a: 'ONE SESSION', tq: wi(168), ta: wi(170), glyph: 1, cost: 1 },
    { q: 'SEPARATE JOBS?', a: 'SEPARATE SESSIONS', tq: wi(172), ta: wi(174), glyph: 2, cost: 1 },
    { q: 'BIG RESEARCH?', a: 'WORKERS', tq: wi(176), ta: wi(178), glyph: 3, cost: 4, sub: 'on a cheaper model', tsub: wi(181) },
  ];
  const BOARD = { x: 60, y: 560, w: 940, h: 600 };

  kick(T_COVERS + 0.05, 1.3, 1);
  kick(T_RULE + 0.05, 0.5, 0.35);
  ROWS.forEach(r => kick(r.ta + 0.05, 0.4, 0.3));
  cue(T_RULE, 'stamp', -8);
  ROWS.forEach(r => { cue(r.tq, 'swoosh', -12); cue(r.ta, 'tick', -6); });
  cue(T_THATS, 'swoosh', -8);
  cue(T_COVERS, 'stamp', -1);

  const boardStep = t => wfGlide(t, [[0, 0], [T_THATS, 1]]);

  // a question chip: a white pill with the question, accent while it is the one being asked
  function ruQuestion(T, K, t, r, y) {
    const a = clamp(pop(t - r.tq, 2.0, 0.62), 0, 1.12);
    if (a <= 0) return;
    const asking = t >= r.tq && t < r.ta + 0.4;
    X([T, K], 90 + 200 + (1 - clamp(a)) * -600, y, 1, 0, () => {
      fillRR(T, -190, -42, 390, 92, 46, C.k45);
      fillRR(K, -200, -50, 390, 92, 46, asking ? C.red : '#FFFFFF');
      strokeRR(K, -200, -50, 390, 92, 46, C.ink, 4);
      text(K, r.q, -5, 13, { font: F.voice, weight: 700, size: r.q.length > 12 ? 32 : 38, color: asking ? '#FFFFFF' : C.ink, ls: 1 });
    });
  }

  // token cost hint under a question: filled coins = how much of the week it eats
  function ruCost(K, t, r, y) {
    if (t < r.ta + 0.2) return;
    for (let k = 0; k < 4; k++) {
      const a = clamp(pop(t - r.ta - 0.2 - k * 0.06, 2.4, 0.6), 0, 1.1);
      if (a <= 0) continue;
      const x = 150 + k * 34;
      K.save();
      K.translate(x, y + 70);
      K.scale(a, a);
      circle(K, 0, 0, 12, k < r.cost ? (r.cost > 2 ? C.red : C.ink) : '#FFFFFF', C.ink, 2.5);
      K.restore();
    }
  }

  // a pencil at the tip of the arrow while it is being drawn
  function ruPencil(K, t, r, y) {
    const p = clamp((t - r.ta + 0.05) / 0.2);
    if (p <= 0 || p >= 1) return;
    X([K], lerp(495, 540, p), y - 4, 1, -35, () => {
      fillRR(K, -6, -60, 12, 50, 3, '#FFC24B');
      strokeRR(K, -6, -60, 12, 50, 3, C.ink, 2);
      K.beginPath();
      K.moveTo(-6, -10);
      K.lineTo(6, -10);
      K.lineTo(0, 4);
      K.closePath();
      K.fillStyle = C.ink;
      K.fill();
    });
  }

  // the answer pill with an arrow drawn from the question, plus the tick
  function ruAnswer(T, K, t, r, y) {
    if (t < r.ta - 0.05) return;
    arrow(K, 495, y, 540, y, clamp((t - r.ta + 0.05) / 0.2), { col: C.ink, lw: 6, bend: 0, head: 18 });
    const a = clamp(pop(t - r.ta, 2.1, 0.6), 0, 1.12);
    X([T, K], 760 + (1 - clamp(a)) * 300, y, a, 0, () => {
      fillRR(T, -200, -42, 410, 92, 20, C.k45);
      fillRR(K, -210, -50, 410, 92, 20, C.ink);
      text(K, r.a, 20, 13, { font: F.voice, weight: 700, size: r.a.length > 12 ? 30 : 40, color: '#FFFFFF', ls: 1 });
      wdGlyph(K, r.glyph, -170, 0, '#FFFFFF');
      circle(K, 195, -50, 26, C.red, C.ink, 3);
      check(K, 195, -50, 26, clamp((t - r.ta - 0.15) / 0.2), '#FFFFFF', 5);
    });
    if (r.sub && t >= r.tsub - 0.05) {
      const q = clamp(pop(t - r.tsub, 2.2, 0.55), 0, 1.15);
      X([T, K], 760, y + 82, q, -3 + Math.sin(t * 2) * 1, () => {
        fillRR(K, -170, -26, 340, 52, 26, '#FFFFFF');
        strokeRR(K, -170, -26, 340, 52, 26, C.red, 4);
        text(K, r.sub, 0, 10, { font: F.grot, weight: 700, size: 28, color: C.red });
      });
    }
  }

  // a hand-drawn wavy underline under the MY RULE badge
  function ruWave(K, t, x, y) {
    const p = clamp((t - T_RULE - 0.2) / 0.4);
    if (p <= 0) return;
    K.save();
    K.strokeStyle = C.red;
    K.lineWidth = 4;
    K.lineCap = 'round';
    K.beginPath();
    for (let i = 0; i <= 20 * p; i++) {
      const px = x - 110 + i * 11, py = y + Math.sin(i * 1.2) * 5;
      if (i === 0) K.moveTo(px, py);
      else K.lineTo(px, py);
    }
    K.stroke();
    K.restore();
  }

  // a chalk tray along the board's bottom edge with a marker and an eraser
  function ruTray(K, t) {
    const y = BOARD.y + BOARD.h - 10;
    fillRR(K, BOARD.x + 120, y, BOARD.w - 240, 22, 6, '#E6E3DC');
    strokeRR(K, BOARD.x + 120, y, BOARD.w - 240, 22, 6, C.ink, 3);
    X([K], BOARD.x + 300, y - 6, 1, -4, () => {
      fillRR(K, -60, -10, 120, 20, 10, C.red);
      fillRR(K, 40, -10, 20, 20, 4, C.ink);
    });
    X([K], BOARD.x + BOARD.w - 300, y - 10, 1, 3, () => {
      fillRR(K, -50, -16, 100, 32, 6, '#FFFFFF');
      strokeRR(K, -50, -16, 100, 32, 6, C.ink, 3);
      fillRR(K, -50, 4, 100, 12, 0, '#CFCBC2');
    });
  }

  // a soft highlight band behind the row being answered
  function ruBand(K, t, i, y) {
    const r = ROWS[i];
    const on = win(t, r.tq - 0.1, (ROWS[i + 1] ? ROWS[i + 1].tq : T_THATS) - 0.1, 0.25, 0.25);
    if (on <= 0) return;
    K.save();
    K.globalAlpha = on;
    fillRR(K, BOARD.x + 20, y - 66, BOARD.w - 40, 132, 18, accentA(0.1));
    fillRR(K, BOARD.x + 20, y - 66, 8, 132, 4, C.red);
    K.restore();
  }

  function ruBoard(T, K, t) {
    const a = wfIn(t, S0 + 0.02, 2.2);
    if (a <= 0) return;
    const st = boardStep(t);
    const s = lerp(1, 0.66, st);
    const cy = lerp(BOARD.y + BOARD.h / 2, 690, st);
    const idle = idleSway(t, 91, 0.3);
    X([T, K], BOARD.x + BOARD.w / 2 + idle.dx, cy + idle.dy + (1 - clamp(a)) * 800, s, idle.r * 0.3, () => {
      const ox = -BOARD.w / 2 - BOARD.x, oy = -BOARD.h / 2 - BOARD.y;
      X([T, K], ox, oy, 1, 0, () => {
        uiCard(T, K, BOARD.x, BOARD.y, BOARD.w, BOARD.h, { r: 30, lw: 4 });
        wdScrews(K, BOARD.x, BOARD.y, BOARD.w, BOARD.h);
        ruTray(K, t);
        wfMono(K, '// HOW I PICK A WORKFLOW', BOARD.x + 40, BOARD.y + 56, 22, WF_GREY);
        if (t >= T_RULE) {
          const q = clamp(pop(t - T_RULE, 2.4, 0.5), 0, 1.2);
          X([T, K], BOARD.x + BOARD.w - 170, BOARD.y + 48, q, -6, () => {
            fillRR(K, -120, -32, 240, 64, 12, C.red);
            text(K, 'MY RULE', 0, 13, { font: F.voice, weight: 700, size: 36, color: '#FFFFFF', ls: 2 });
          });
        }
        ruWave(K, t, BOARD.x + BOARD.w - 170, BOARD.y + 100);
        ROWS.forEach((r, i) => {
          const y = BOARD.y + 190 + i * 150;
          if (i > 0) wfDash(K, BOARD.x + 40, y - 85, BOARD.x + BOARD.w - 40, y - 85, HAIR, 3, [10, 8]);
          ruBand(K, t, i, y);
          ruQuestion(T, K, t, r, y);
          ruAnswer(T, K, t, r, y);
          ruCost(K, t, r, y);
          ruPencil(K, t, r, y);
        });
      });
    });
  }

  // the $20 pass rises again on "That's", COVERED slams on "covers"
  function ruPass(T, K, t) {
    const a = wfIn(t, T_THATS, 2.0);
    if (a <= 0) return;
    const idle = idleSway(t, 97, 0.5);
    X([T, K], 440 + idle.dx, 1080 + idle.dy + (1 - clamp(a)) * 800, 1.0, -2 + idle.r, () => {
      const glowA = win(t, T_20, T_20 + 0.8, 0.05, 0.3);
      if (glowA > 0) glow(T, -150, -70, 220, 120, 0.5 * glowA);
      wfPass(T, K, t, { p: 0.21 + 0.003 * Math.sin(t * 4), hot: false });
    });
    if (t >= T_COVERS) {
      impact(T, K, 470, 1160, t - T_COVERS - 0.04, 1.0, 13);
      stamp(K, T, 'COVERED', 470, 1160, t - T_COVERS, { size: 110, rot: -8, sub: 'JOB · APPS · INSTAGRAM' });
    }
  }

  // JOB / SIDE PROJECTS / INSTAGRAM icons that pop around the pass once it is covered
  function ruCovered(T, K, t) {
    const items = [['job', 140, 920], ['side', 760, 900], ['ig', 160, 1300]];
    items.forEach(([g, x, y], i) => {
      const a = clamp(pop(t - T_COVERS - 0.25 - i * 0.12, 2.4, 0.55), 0, 1.15);
      if (a <= 0) return;
      X([T, K], x, y + Math.sin(t * 2 + i) * 6, a, (i - 1) * 6, () => {
        circle(T, 6, 8, 44, C.k45);
        circle(K, 0, 0, 44, '#FFFFFF', C.ink, 4);
        wfGlyph(K, g, 0, 0, C.ink);
        circle(K, 32, -32, 14, C.red);
        check(K, 32, -32, 14, clamp((t - T_COVERS - 0.4 - i * 0.12) / 0.2), '#FFFFFF', 3);
      });
    });
  }

  // carry-over from the last scene: the fifteen-coin tower topples off as the board slides in
  function ruTopple(T, K, t) {
    if (t > S0 + 1.2) return;
    for (let i = 0; i < 15; i++) {
      const f = gravityFall(t, S0 + 0.02 + i * 0.015, 700 + hash(i) * 500, -300 - hash(i + 3) * 400, (hash(i + 6) - 0.5) * 900, 5200);
      if (f.dy > 1400) continue;
      X([T, K], 630 + f.dx, 1110 - i * 29 + f.dy, 1, f.r, () => wfCoin(T, K, 0, 0, 80, true));
    }
  }

  const rowY = i => BOARD.y + 190 + i * 150;
  const focusAt = t => {
    if (t >= T_THATS) return [440, 1040];
    let f = [500, 640];
    ROWS.forEach((r, i) => { if (t >= r.tq) f = [t >= r.ta ? 760 : 290, rowY(i)]; });
    return f;
  };
  const OUT = S1 - 0.27;
  const MOODS = [['nod', ROWS[2].ta, T_THATS - 0.1], ['celebrate', T_COVERS + 0.05, OUT]];

  SC.rule = {
    label: '// 09 — my rule',
    cam: t => wfCam(t, S0, S1, ({ x: 0, y: 0, z: 1 + 0.02 * win(t, T_RULE, S1 - 0.3, 1, 0.3), r: 0 })),
    top: (T, K, t) => wfTracker(T, K, t, false),
    draw(T, K, t) {
      moodFx(T, K, t, MOODS);
      ruTopple(T, K, t);
      ruBoard(T, K, t);
      ruPass(T, K, t);
      ruCovered(T, K, t);
    },
    guy: t => act(t, mood(t, MOODS, {
      focus: t => focusAt(t),
      faces: [
        [wi(164), wi(167) + 0.3, { smile: 0.6, brow: 0.6 }],
        [wi(168), wi(171) + 0.3, { smile: 0.7, brow: 0.4 }],
        [wi(172), wi(175) + 0.3, { smile: 0.7, brow: 0.4 }],
        [wi(176), wi(178) + 0.3, { smile: 0.5, brow: 0.7 }],
        [wi(183), wi(186), { smile: 0.95, brow: 0.5 }],
      ],
    })),
  };
})();
