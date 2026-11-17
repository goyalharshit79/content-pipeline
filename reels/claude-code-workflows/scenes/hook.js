// ═════════════ 01 · HOOK  [0 → trick] ═════════════
// "I run my job, my side projects and this Instagram page on Claude's twenty dollar plan. And I almost never hit the limit."
// Beats: t 0 the $20 PASS drops in (already falling) · "job" a JOB tag swings onto the rail · "side projects" SIDE PROJECTS tag ·
//   "Instagram" INSTAGRAM tag (accent) · each tag sends a few dots of usage down a cable into the pass (bar barely moves) ·
//   "twenty" the $20 on the pass flashes · "never" NEVER MAXED stamp, kick · "limit" the LIMIT line pulses, presenter thumbs up.
// Calm: one new piece per phrase, soft springs, every state holds ≥ 1 s.
(() => {
  const S0 = 0, S1 = wfNext('hook');
  const T_JOB = wi(3), T_SIDE = wi(5), T_IG = wi(9), T_20 = wi(13), T_NEVER = wi(19), T_LIMIT = wi(22);
  const PASS = { x: 440, y: 1030, s: 1.18 };
  const TAGS = [
    { id: 'job', label: 'JOB', glyph: 'job', t: T_JOB, x: 240, y: 590 },
    { id: 'side', label: 'SIDE PROJECTS', glyph: 'side', t: T_SIDE, x: 660, y: 590 },
    { id: 'ig', label: 'INSTAGRAM', glyph: 'ig', t: T_IG, x: 420, y: 720 },
  ];
  const USED = [[0, 0.03], [T_JOB + 0.5, 0.06], [T_SIDE + 0.5, 0.09], [T_IG + 0.5, 0.12]];

  kick(T_NEVER + 0.04, 1.2, 1);
  kick(T_SIDE + 0.05, 0.45, 0.3);
  kick(T_IG + 0.05, 0.45, 0.3);
  cue(T_NEVER, 'stamp', -2);
  cue(T_LIMIT, 'tick', -6);
  cue(T_20, 'cash', -8);

  // the rail the tags hang from
  function hkRail(T, K, t) {
    const a = clamp(P(t, 0.2, 0.6, E.outCubic));
    fillRR(T, 128, 528, 840 * a, 8, 4, C.k30);
    line(K, 120, 520, 120 + 840 * a, 520, C.ink, 6);
    [180, 470, 760, 940].forEach(x => { if (120 + 840 * a > x) circle(K, x, 520, 8, '#FFFFFF', C.ink, 3); });
  }

  // after a tag lands, one small token coin drops from it into the pass (the bar ticks up a little)
  function hkDrop(T, K, t, tag) {
    const t0 = tag.t + 0.45, p = P(t, t0, 0.5, E.inQuad);
    if (p <= 0 || p >= 1) return;
    const x = lerp(tag.x, PASS.x - 150, p), y = lerp(tag.y + 120, PASS.y + 110, p);
    wfCoin(T, K, x, y, 26, true);
  }

  // wall brackets at each end of the rail
  function hkBracket(K, x, t) {
    fillRR(K, x - 16, 498, 32, 44, 6, '#FFFFFF');
    strokeRR(K, x - 16, 498, 32, 44, 6, C.ink, 3);
    circle(K, x, 510, 4, C.ink);
    circle(K, x, 530, 4, C.ink);
  }

  function hkBrackets(K, t) {
    const a = clamp(P(t, 0.2, 0.6, E.outCubic));
    hkBracket(K, 120, t);
    if (a > 0.98) hkBracket(K, 960, t);
  }

  // a small "+3%" that floats up from the pass when a tag's coin lands in it
  function hkPlus(K, t, tag) {
    const t0 = tag.t + 0.95, p = clamp((t - t0) / 0.9);
    if (p <= 0 || p >= 1) return;
    const a = p < 0.2 ? p / 0.2 : 1 - (p - 0.2) / 0.8;
    K.save();
    K.globalAlpha = clamp(a);
    text(K, '+3%', PASS.x - 150, PASS.y + 40 - p * 90, { font: F.anton, weight: 800, size: 52, color: C.red });
    K.restore();
  }

  // a little heart that floats off the INSTAGRAM tag when it lands
  function hkHeart(K, t) {
    const t0 = T_IG + 0.3, p = clamp((t - t0) / 1.1);
    if (p <= 0 || p >= 1) return;
    const x = 600 + Math.sin(p * 6) * 14, y = 760 - p * 150;
    K.save();
    K.globalAlpha = 1 - p;
    K.translate(x, y);
    K.scale(1 + p * 0.3, 1 + p * 0.3);
    K.beginPath();
    K.moveTo(0, 10);
    K.bezierCurveTo(-26, -8, -12, -28, 0, -14);
    K.bezierCurveTo(12, -28, 26, -8, 0, 10);
    K.fillStyle = C.red;
    K.fill();
    K.restore();
  }

  // the stamp
  function hkStamp(T, K, t) {
    impact(T, K, 0, 0, t - T_NEVER - 0.04, 0.9, 3);
    stamp(K, T, 'NEVER MAXED', 0, 0, t - T_NEVER, { size: 84, rot: -8, sub: 'SINCE I SWITCHED WORKFLOWS' });
  }

  // a little "ME" flag that stands on the bar's fill end, far from the LIMIT line
  function hkMe(T, K, t, p) {
    if (t < T_NEVER - 0.1) return;
    const a = clamp(pop(t - T_NEVER + 0.1, 2.2, 0.55), 0, 1.15);
    const x = -260 + 520 * p + 20;
    X([T, K], x, 120, a, Math.sin(t * 3) * 3, () => {
      line(K, 0, 0, 0, -56, C.ink, 4);
      K.beginPath();
      K.moveTo(0, -56);
      K.lineTo(56, -44);
      K.lineTo(0, -32);
      K.closePath();
      K.fillStyle = C.red;
      K.fill();
      text(K, 'ME', 20, -38, { font: F.voice, weight: 700, size: 14, color: '#FFFFFF' });
    });
  }

  // the pass with its live bar and the "$20" flash
  function hkPass(T, K, t) {
    const p = springTo(t, USED, 1.6, 0.6) + 0.004 * Math.sin(t * 5);
    const flash = win(t, T_20, T_20 + 0.7, 0.05, 0.3);
    if (flash > 0) glow(T, -150, -70, 220, 120, 0.5 * flash);
    wfPass(T, K, t, { p, hot: false });
    hkMe(T, K, t, p);
    if (t > T_LIMIT) {
      const pulse = 0.5 + 0.5 * Math.sin((t - T_LIMIT) * 9);
      glow(T, 256, 150, 40, 90, 0.5 * pulse);
    }
  }

  const ST = buildStage([
    { id: 'pass', t: 0.06, x: PASS.x, y: PASS.y, s: PASS.s, enter: 'drop', sfx: 'thud', idle: 0.4, focus: [0, -40], draw: (T, K, t) => hkPass(T, K, t) },
    ...TAGS.map(g => ({ id: g.id, t: g.t, x: g.x, y: g.y, enter: 'swing', idle: 0.7, focus: [0, 40], gain: -8,
      draw: (T, K, t, e) => {
        const sw = pendulum(t - g.t, 10, 1.1, 1.6) + Math.sin(t * 1.8 + g.x) * 1.4;
        X([T, K], 0, 0, 1, sw, () => wfTag(T, K, t, g.label, e.newest && t < T_NEVER, g.glyph));
      } })),
    { id: 'stamp', t: T_NEVER, x: 360, y: 1235, enter: 'none', idle: 0, nudge: 0, sfx: null, focus: [0, 0], draw: (T, K, t) => hkStamp(T, K, t) },
  ]);

  const OUT = S1 - 0.25;
  const MOODS = [['lean', T_20 - 0.1, T_NEVER - 0.1], ['thumbs', T_NEVER + 0.3, OUT]];

  SC.hook = {
    label: '// 01 — my $20 setup',
    cam: t => wfCam(t, S0, S1, stageCam(t, ST, { release: S1 - 0.35, k: 0.06, z: 0.025 })),
    draw(T, K, t) {
      hkRail(T, K, t);
      hkBrackets(K, t);
      TAGS.forEach(g => hkPlus(K, t, g));
      hkHeart(K, t);
      TAGS.forEach(g => hkDrop(T, K, t, g));
      moodFx(T, K, t, MOODS);
      ST.draw(T, K, t);
    },
    guy: t => act(t, mood(t, MOODS, {
      focus: t => ST.focus(t),
      faces: [
        [wi(0), wi(3) + 0.3, { smile: 0.6, brow: 0.3 }],
        [wi(4), wi(6) + 0.3, { smile: 0.4, brow: 0.5 }],
        [wi(7), wi(10) + 0.3, { smile: 0.8, brow: 0.6 }],
        [wi(11), wi(15) + 0.3, { smile: 0.5, brow: 0.8 }],
        [wi(16), wi(22) + 0.5, { smile: 0.9, brow: 0.2 }],
      ],
      at: t => ({ x: PRESENTER_DOCK.x, y: PRESENTER_DOCK.y + enterY(t, -0.1, 700), s: PRESENTER_DOCK.s }),
    })),
  };
})();
