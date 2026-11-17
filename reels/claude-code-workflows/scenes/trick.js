// ═════════════ 02 · TRICK  [trick → one] ═════════════
// "The trick is the right workflow, because the popular one burns your week."
// Beats: "trick" three face-down workflow cards deal in from the left, one after another (1, 2, 3) · "workflow" they settle and
//   breathe · "popular" card 3 lifts out of the row, turns accent, a POPULAR sticker slaps on · "burns" it catches fire (kick) ·
//   "week" a THIS WEEK strip slides in under it and the fire eats the days from Monday on.
(() => {
  const S0 = wfCut('trick'), S1 = wfNext('trick');
  const T_TRICK = wi(24), T_WF = wi(28), T_POP = wi(31), T_BURN = wi(33), T_WEEK = wi(35);
  const CARDS = [
    { n: 1, x: 220, t: S0 + 0.05 },
    { n: 2, x: 500, t: S0 + 0.3 },
    { n: 3, x: 780, t: S0 + 0.55 },
  ];
  const ROW_Y = 780;

  kick(T_BURN + 0.05, 1.3, 1);
  kick(T_POP + 0.05, 0.45, 0.3);
  cue(T_BURN, 'boom', -6);
  cue(T_POP, 'swoosh', -6);
  cue(T_WEEK, 'thud', -8);
  CARDS.forEach(c => cue(c.t, 'swoosh', -12));

  // where each card sits: dealt from off-screen left, card 3 lifts on "popular"
  function trCardPos(t, c) {
    const a = wfIn(t, c.t, 2.6);
    let x = lerp(-200, c.x, clamp(a)) + (a - clamp(a)) * 60, y = ROW_Y, r = lerp(-14, (c.n - 2) * 4, clamp(a)), s = 1;
    if (c.n === 3) {
      const l = wfGlide(t, [[0, 0], [T_POP, 1]]);
      x = lerp(x, 760, l);
      y = lerp(y, 700, l);
      r = lerp(r, -6, l);
      s = lerp(1, 1.12, l);
    } else {
      const d = wfGlide(t, [[0, 0], [T_POP, 1]]);
      x -= 30 * d;
      s = lerp(1, 0.88, d);
    }
    return { x, y, r, s };
  }

  // the table the cards are dealt on: a felt strip with a stitched edge
  function trTable(T, K, t) {
    const a = clamp(P(t, S0, 0.35, E.outCubic));
    const w = 980 * a;
    fillRR(T, 60, ROW_Y + 150, w, 60, 18, C.k30);
    fillRR(K, 50, ROW_Y + 140, w, 56, 18, '#FFFFFF');
    strokeRR(K, 50, ROW_Y + 140, w, 56, 18, C.ink, 4);
    if (a > 0.9) wfDash(K, 74, ROW_Y + 168, 50 + w - 24, ROW_Y + 168, '#CFCBC2', 3, [10, 8]);
  }

  // little felt specks on the table
  function trFelt(K, t) {
    const R = rng(23);
    for (let i = 0; i < 40; i++) {
      const x = 70 + R() * 940, y = ROW_Y + 150 + R() * 36;
      if (x > 50 + 980 * clamp(P(t, S0, 0.35, E.outCubic))) continue;
      circle(K, x, y, 1.6, '#CFCBC2');
    }
  }

  // a soft shadow pool under each dealt card on the table
  function trPools(T, t) {
    CARDS.forEach(c => {
      if (t < c.t + 0.2) return;
      const q = trCardPos(t, c);
      fillRR(T, q.x - 110, ROW_Y + 150, 220, 18, 9, C.k20);
    });
  }

  // the rest of the deck, fanned on the left edge
  function trDeck(T, K, t) {
    for (let i = 4; i >= 0; i--) {
      X([T, K], 40 + i * 6, ROW_Y + 10 - i * 4, 0.55, -18 + i * 3, () => {
        fillRR(K, -120, -165, 240, 330, 26, C.ink);
        strokeRR(K, -120, -165, 240, 330, 26, '#FFFFFF', 3);
      });
    }
  }

  // question marks that float over cards 1 and 2 until card 3 is picked
  function trQuestions(K, t) {
    const fade = 1 - clamp((t - T_POP) / 0.3);
    if (fade <= 0 || t < T_WF - 0.1) return;
    [CARDS[0], CARDS[1]].forEach((c, i) => {
      const y = ROW_Y - 230 + Math.sin(t * 2.4 + i) * 10;
      K.save();
      K.globalAlpha = fade * clamp((t - T_WF) / 0.3);
      text(K, '?', c.x, y, { font: F.anton, weight: 800, size: 80, color: C.ink });
      K.restore();
    });
  }

  // the POPULAR sticker that slaps onto card 3
  function trSticker(T, K, t) {
    const a = clamp(pop(t - T_POP - 0.08, 2.4, 0.5), 0, 1.3);
    if (a <= 0) return;
    X([T, K], 0, 205, a, -6 + ring(t - T_POP, 3, 6) * 6, () => {
      fillRR(T, -110, -26, 236, 66, 33, C.k45);
      fillRR(K, -118, -34, 236, 66, 33, '#FFFFFF');
      strokeRR(K, -118, -34, 236, 66, 33, C.ink, 4);
      text(K, 'POPULAR', 0, 13, { font: F.voice, weight: 700, size: 36, color: C.red, ls: 2 });
    });
  }

  // a glint that sweeps across a card back now and then
  function trGlint(K, t, c) {
    const k = ((t + c.n * 0.7) * 0.45) % 1;
    if (k > 0.35) return;
    const x = lerp(-180, 180, k / 0.35);
    K.save();
    rr(K, -120, -165, 240, 330, 26);
    K.clip();
    K.globalAlpha = 0.25;
    K.translate(x, 0);
    K.rotate(0.35);
    fillRR(K, -16, -260, 32, 520, 0, '#FFFFFF');
    K.restore();
  }

  function trCards(T, K, t) {
    CARDS.forEach(c => {
      if (t < c.t - 0.02) return;
      const q = trCardPos(t, c), idle = idleSway(t, c.n * 3, 0.6);
      const hot = c.n === 3 && t >= T_POP;
      const dim = c.n !== 3 ? 0.35 * clamp((t - T_POP) / 0.4) : 0;
      X([T, K], q.x + idle.dx, q.y + idle.dy, q.s, q.r + idle.r, () => {
        K.save();
        K.globalAlpha = 1 - dim;
        wfCard(T, K, t, { num: c.n, hot, w: 240, h: 330 });
        if (!hot) trGlint(K, t, c);
        K.restore();
        if (c.n === 3) {
          trSticker(T, K, t);
          if (t >= T_BURN) {
            const g = clamp(pop(t - T_BURN, 2.2, 0.5), 0, 1.2);
            X([T, K], 0, -150, g * 1.1, 0, () => wfFlame(T, K, t, 1.0));
            wfEmbers(K, t, T_BURN + 0.1, 8, 200);
          }
        }
      });
    });
  }

  // the week strip: slides in on "week", days char from Monday on
  function trWeek(T, K, t) {
    const a = wfIn(t, T_BURN + 0.1, 2.2);
    if (a <= 0) return;
    const burn = i => clamp((t - T_WEEK + 0.1 - i * 0.07) / 0.3);
    X([T, K], 470 + (1 - clamp(a)) * 900, 1180, 0.95, 0, () => {
      wfWeek(T, K, t, burn);
      if (t > T_WEEK + 0.2) wfEmbers(K, t, T_WEEK + 0.2, 10, 700);
    });
  }

  const focusAt = t => t < T_POP ? [520, ROW_Y] : t < T_BURN + 0.2 ? [760, 600] : [420, 1180];
  const OUT = S1 - 0.25;
  const MOODS = [['shock', T_BURN + 0.02, Math.min(T_BURN + 0.6, OUT)]];

  SC.trick = {
    label: '// 02 — the trick',
    cam: t => wfCam(t, S0, S1, ({ x: 0, y: 0, z: 1 + 0.02 * win(t, T_POP, S1 - 0.2, 0.5, 0.2), r: 0 })),
    top: (T, K, t) => wfTracker(T, K, t, false),
    draw(T, K, t) {
      moodFx(T, K, t, MOODS);
      if (t >= T_BURN) glow(T, 760, 620, 380, 300, 0.25 + 0.08 * Math.sin(t * 11));
      trTable(T, K, t);
      trFelt(K, t);
      trPools(T, t);
      trDeck(T, K, t);
      trCards(T, K, t);
      trQuestions(K, t);
      trWeek(T, K, t);
    },
    guy: t => act(t, mood(t, MOODS, {
      focus: t => focusAt(t),
      faces: [
        [wi(23), wi(28) + 0.2, { smile: 0.5, brow: 0.6 }],
        [wi(29), wi(32) + 0.1, { smile: -0.2, brow: 0.7, browTilt: 0.4 }],
        [wi(33) + 0.6, S1, { smile: -0.5, brow: 0.9 }],
      ],
    })),
  };
})();
