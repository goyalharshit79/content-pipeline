// ═════════════ 08 · FIFTEEN TIMES  [fifteen → rule] ═════════════
// "But Anthropic says multi-agent setups use about fifteen times the tokens of a normal chat."   (a <slow> line)
// Beats: hard cut onto two empty plates · "Anthropic" a SOURCE card swings in up top (Anthropic engineering blog) ·
//   "multi-agent" one token coin lands on each plate, the right plate labelled MULTI-AGENT, the left NORMAL CHAT ·
//   "fifteen" coins pour onto the right plate until the tower stands fifteen high (kick) · "times" a big 15× slams in ·
//   "tokens" a TOKENS label ticks under it · "normal chat" the lone coin on the left lights up for scale.
// Slow line, so the stage stays simple: two stacks, one number, one source.
(() => {
  const S0 = wfCut('fifteen'), S1 = wfNext('fifteen');
  const T_ANTH = wi(150), T_MULTI = wi(152), T_FIF = wi(156), T_TIMES = wi(157), T_TOK = wi(159), T_NORM = wi(162);
  const LEFT = { x: 230, y: 1110 }, RIGHT = { x: 630, y: 1110 };
  const R = 80;
  const FILL = 0.95;

  kick(T_FIF + 0.6, 1.4, 1.1);
  kick(T_ANTH + 0.05, 0.45, 0.3);
  kick(T_MULTI + 0.05, 0.45, 0.3);
  cue(T_ANTH, 'swoosh', -8);
  cue(T_MULTI, 'thud', -6);
  cue(T_FIF, 'cash', -4);
  cue(T_FIF + 0.6, 'impact', -2);
  cue(T_TOK, 'tick', -6);
  for (let k = 1; k < 6; k++) cue(T_FIF + k * 0.11, 'tick', -14);

  // a plate the coins stand on, with its label
  function ffPlate(T, K, t, x, y, label, hot) {
    fillRR(T, x - 140 + 10, y + 20, 280, 34, 17, C.k45);
    fillRR(K, x - 140, y + 10, 280, 34, 17, hot ? C.red : C.ink);
    text(K, label, x, y + 110, { font: F.voice, weight: 700, size: 36, color: hot ? C.red : C.ink, ls: 1 });
  }

  // carry-over from workflow three: the three workers drop in and become the first coins of the tower
  function ffCarry(T, K, t) {
    const pts = [[170, 1100], [430, 1115], [690, 1100]];
    pts.forEach(([x0, y0], i) => {
      const p = clamp((t - S0 - i * 0.06) / 0.6);
      if (p >= 1) return;
      const x = lerp(x0, RIGHT.x, E.inOutCubic(p)), y = lerp(y0, RIGHT.y - 40, E.inOutCubic(p)) - Math.sin(p * Math.PI) * 220;
      const s = lerp(0.95, 0.35, p);
      X([T, K], x, y, s, p * 180, () => wfNode(T, K, t, { r: 80, lead: false, seed: i }));
    });
  }

  // wooden grain on a plate
  function ffGrain(K, x, y) {
    for (let i = 0; i < 3; i++) {
      K.save();
      K.strokeStyle = 'rgba(255,255,255,0.25)';
      K.lineWidth = 2;
      K.beginPath();
      K.moveTo(x - 120, y + 18 + i * 7);
      K.bezierCurveTo(x - 40, y + 14 + i * 7, x + 40, y + 24 + i * 7, x + 120, y + 18 + i * 7);
      K.stroke();
      K.restore();
    }
  }

  // a counter badge that rolls with the coins on the right
  function ffBadge(T, K, t) {
    const n = Math.round(Math.min(15, ffCount(t)));
    if (n < 1) return;
    const hot = t >= T_FIF;
    X([T, K], RIGHT.x + 150, RIGHT.y - 40, 1 + ring(t - T_FIF - 0.6, 4, 8) * 0.1, 4, () => {
      fillRR(K, -56, -30, 112, 60, 30, hot ? C.red : C.ink);
      text(K, '×' + n, 0, 14, { font: F.grot, weight: 800, size: 36, color: '#FFFFFF' });
    });
  }

  // a warning sign that blinks next to the tower once it is tall
  function ffWarn(K, t) {
    if (t < T_FIF + 0.75) return;
    const on = Math.floor(t * 3) % 2 === 0;
    const top = RIGHT.y - 14 * R * 0.36;
    X([K], RIGHT.x + 150, top + 20, on ? 1 : 0.9, 0, () => warn(K, 0, 0, 0.45, on ? C.red : C.ink));
  }

  // a soft spotlight on the lone coin when "normal chat" is said
  function ffSpot(T, t) {
    const a = win(t, T_NORM - 0.05, S1 + 1, 0.3, 0.1);
    if (a <= 0) return;
    glow(T, LEFT.x, LEFT.y - 20, 170, 90, 0.35 * a);
  }

  // a dashed guide at the lone coin's height, across to the tower: one chat's worth vs fifteen
  function ffGuide(K, t) {
    if (t < T_FIF + 0.7) return;
    const p = clamp((t - T_FIF - 0.7) / 0.4);
    wfDash(K, LEFT.x + 90, LEFT.y - 8, lerp(LEFT.x + 90, RIGHT.x - 90, p), LEFT.y - 8, C.red, 3, [8, 8]);
  }

  // a single label over the lone coin on the left
  function ffOneLabel(K, t) {
    if (t < T_MULTI + 0.3) return;
    const a = clamp((t - T_MULTI - 0.3) / 0.3);
    K.save();
    K.globalAlpha = a;
    text(K, '×1', LEFT.x + 130, LEFT.y - 30, { font: F.grot, weight: 800, size: 36, color: t >= T_NORM ? C.red : C.ink });
    K.restore();
  }

  // the source card up top
  function ffSource(T, K, t) {
    if (t < T_ANTH - 0.05) return;
    const sw = pendulum(t - T_ANTH, 9, 1.1, 1.8) + Math.sin(t * 1.7) * 1;
    X([T, K], 540, 530, clamp(pop(t - T_ANTH, 2.1, 0.6), 0, 1.15), sw, () => {
      line(K, 0, -40, 0, 0, C.ink, 4);
      circle(K, 0, -40, 9, C.red, C.ink, 3);
      uiCard(T, K, -330, 0, 660, 120, { r: 22, lw: 4 });
      wfMono(K, 'SOURCE', -300, 44, 20, WF_GREY);
      wfBody(K, 'Anthropic · multi-agent research', -300, 92, 34, C.ink, 'left', 800);
      wfMono(K, 'ENGINEERING BLOG', 300, 44, 18, WF_GREY, 'right');
    });
  }

  // how many coins stand on the right plate
  function ffCount(t) {
    if (t < T_MULTI) return 0;
    const one = clamp(pop(t - T_MULTI, 2.2, 0.6));
    if (t < T_FIF) return one;
    return 1 + 14 * E.outCubic(clamp((t - T_FIF) / 0.65 / FILL));
  }

  // dust and a shine where the first coins of the pour land
  function ffLandings(T, K, t) {
    if (t < T_FIF) return;
    for (let k = 0; k < 5; k++) {
      const tl = T_FIF + 0.65 * FILL * (k + 1) / 15 * 3;
      const dt = t - tl;
      if (dt < 0 || dt > 0.6) continue;
      puff(T, RIGHT.x, RIGHT.y - (k + 1) * R * 0.36, dt, 0.5, k % 2 ? 1 : -1);
    }
    const top = RIGHT.y - Math.min(14, ffCount(t) - 1) * R * 0.36;
    if (t > T_FIF + 0.7) sparkle4(K, RIGHT.x + R * 0.6, top - 20, 14 + 4 * Math.sin(t * 6), C.red);
  }

  function ffStacks(T, K, t) {
    const a = wfIn(t, S0, 2.2);
    if (a <= 0) return;
    X([T, K], 0, (1 - clamp(a)) * 400, 1, 0, () => {
      ffPlate(T, K, t, LEFT.x, LEFT.y, 'NORMAL CHAT', t >= T_NORM);
      ffPlate(T, K, t, RIGHT.x, RIGHT.y, 'MULTI-AGENT', t >= T_FIF && t < T_NORM);
      wdPlateRim(K, LEFT.x, LEFT.y, 280);
      wdPlateRim(K, RIGHT.x, RIGHT.y, 280);
      ffGrain(K, LEFT.x, LEFT.y);
      ffGrain(K, RIGHT.x, RIGHT.y);
      if (t >= T_FIF) wdRuler(K, RIGHT.x - 150, RIGHT.y, R * 0.36, 15, Math.min(15, ffCount(t)), t < T_NORM);
      if (t >= T_MULTI) {
        const l = clamp(pop(t - T_MULTI, 2.2, 0.6));
        X([T, K], LEFT.x, LEFT.y - (1 - l) * 300, 1, 0, () => wfCoinStack(T, K, t, 1, R, t >= T_NORM));
      }
      const n = ffCount(t);
      const sway = Math.sin(t * 2.2) * clamp(n - 8, 0, 7) * 0.25;
      if (n > 0) X([T, K], RIGHT.x, RIGHT.y, 1, sway, () => wfCoinStack(T, K, t, Math.min(15, n), R, t >= T_FIF && t < T_NORM));
    });
  }

  // the big 15× and its TOKENS label
  function ffNumber(T, K, t) {
    if (t < T_TIMES - 0.05) return;
    const s = clamp(pop(t - T_TIMES + 0.05, 2.4, 0.5), 0, 1.25);
    impact(T, K, 270, 830, t - T_TIMES, 1.0, 12);
    X([T, K], 270, 880, s, -6 + Math.sin(t * 1.5) * 1, () => {
      text(T, '15×', 10, 14, { font: F.anton, weight: 800, size: 260, color: C.k45 });
      text(K, '15×', 0, 0, { font: F.anton, weight: 800, size: 260, color: C.red });
      if (t >= T_TOK) {
        const q = clamp(pop(t - T_TOK, 2.4, 0.55), 0, 1.15);
        X([K], 0, 80, q, 0, () => text(K, 'THE TOKENS', 0, 0, { font: F.voice, weight: 700, size: 46, color: C.ink, ls: 3 }));
      }
    });
  }

  const focusAt = t => t < T_MULTI ? [540, 640] : t < T_TIMES ? [RIGHT.x - 60, RIGHT.y - 300] : t < T_NORM ? [270, 820] : [LEFT.x, LEFT.y - 60];
  const OUT = S1 - 0.2;
  const MOODS = [['thinking', T_ANTH + 0.1, T_FIF - 0.1, { bubble: [880, 1250] }], ['shock', T_FIF + 0.55, T_FIF + 1.3], ['shrug', T_NORM, OUT]];

  SC.fifteen = {
    label: '// 08 — the cost',
    cam: t => wfCam(t, S0, S1, ({ x: 0, y: -40 * win(t, T_FIF, T_TOK, 0.6, 0.6), z: 1 + 0.025 * win(t, T_FIF, S1 - 0.2, 0.8, 0.2), r: 0 })),
    top: (T, K, t) => wfTracker(T, K, t, false),
    draw(T, K, t) {
      moodFx(T, K, t, MOODS);
      ffSpot(T, t);
      ffSource(T, K, t);
      ffCarry(T, K, t);
      ffStacks(T, K, t);
      ffLandings(T, K, t);
      ffBadge(T, K, t);
      ffOneLabel(K, t);
      ffGuide(K, t);
      ffWarn(K, t);
      ffNumber(T, K, t);
    },
    guy: t => act(t, mood(t, MOODS, {
      focus: t => focusAt(t),
      faces: [
        [wi(149), wi(151) + 0.3, { smile: 0.1, brow: 0.6 }],
        [wi(158), wi(163) + 0.3, { smile: -0.3, brow: 0.7, browTilt: 0.4 }],
      ],
    })),
  };
})();
