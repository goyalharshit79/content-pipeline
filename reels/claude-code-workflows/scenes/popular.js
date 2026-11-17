// ═════════════ 06 · THE POPULAR ONE (rehook)  [popular → orch] ═════════════
// "Now, the popular one. It can eat your whole week in one afternoon."
// Beats: the page floods dark (the reel's one palette switch) · "popular" card 3 drops back in, accent, and flips to MULTI-AGENT ·
//   "It" a wall clock swings in on the right, its hands start racing · "eat" the THIS WEEK strip slides in under the card ·
//   "whole week" the days drain one by one, Monday to Sunday · "afternoon" the clock lands on 4 PM and LIMIT HIT slams (kick).
// Keeps moving: the clock's hands, the card's flame, embers, the strip's burn, the presenter's shock.
(() => {
  const S0 = wfCut('popular'), S1 = wfNext('popular');
  const T_NOW = wi(116), T_POP = wi(118), T_IT = wi(120), T_EAT = wi(122), T_WHOLE = wi(124), T_WEEK = wi(125), T_AFT = wi(128);
  const CARD = { x: 330, y: 760 };
  const CLOCK = { x: 790, y: 720, r: 130 };
  const STRIP = { x: 440, y: 1090 };

  kick(T_AFT + 0.05, 1.1, 1);
  kick(T_EAT + 0.05, 0.5, 0.35);
  cue(T_POP, 'thud', -4);
  cue(T_IT, 'swoosh', -8);
  cue(T_EAT, 'riser', -8);
  cue(T_AFT, 'stamp', 0);
  cue(T_WHOLE + 0.2, 'swoosh', -12);

  // the card: drops in on "popular", flips from 3 to MULTI-AGENT, burns
  function ppCard(T, K, t) {
    const a = wfIn(t, S0 + 0.12, 2.2);
    if (a <= 0) return;
    const flip = clamp((t - T_POP) / 0.4);
    const idle = idleSway(t, 61, 0.6);
    X([T, K], CARD.x + idle.dx, CARD.y + idle.dy - (1 - clamp(a)) * 900, 1.25, -4 + idle.r, () => {
      wfCard(T, K, t, { num: 3, hot: true, flip, title: 'MULTI\nAGENT', sub: 'WORKFLOW 3', w: 300, h: 380 });
      if (flip >= 0.5) ppGauge(K, t);
      ppSticker(T, K, t);
      if (t > T_POP + 0.8) {
        const grow = 0.8 + 0.5 * clamp((t - T_WHOLE) / Math.max(0.5, T_AFT - T_WHOLE));
        X([T, K], 0, -190 - 30 * (grow - 0.8), grow, 0, () => wfFlame(T, K, t, 0.9));
        wfEmbers(K, t, T_POP + 0.9, 8, 240);
      }
    });
  }

  // the clock: swings in on "It", hands race from 9 AM to 4 PM by "afternoon"
  function ppClock(T, K, t) {
    if (t < T_IT - 0.05) return;
    const hours = 9 + 7 * E.inOutCubic(clamp((t - T_IT) / (T_AFT - T_IT))) + (t > T_AFT ? 0.02 * Math.sin(t * 30) * Math.exp(-(t - T_AFT) * 4) : 0);
    const sw = pendulum(t - T_IT, 14, 1.2, 1.8);
    const shake = ring(t - T_AFT, 6, 8) * 8;
    X([T, K], CLOCK.x + shake, CLOCK.y, clamp(pop(t - T_IT, 2.2, 0.55), 0, 1.15), sw, () => {
      line(K, 0, -CLOCK.r - 50, 0, -CLOCK.r, '#F3F1EC', 4);
      circle(K, 0, -CLOCK.r - 50, 9, C.red, '#F3F1EC', 3);
      ppStreaks(K, t, hours);
      wfClock(T, K, t, CLOCK.r, hours);
      const pm = hours >= 12;
      text(K, (Math.floor(hours + 0.03) % 12 || 12) + (pm ? ' PM' : ' AM'), 0, CLOCK.r + 70, { font: F.anton, weight: 800, size: 64, color: t >= T_AFT ? C.red : '#F3F1EC' });
    });
  }

  // streaks behind the minute hand while the clock races
  function ppStreaks(K, t, hours) {
    const speed = (t > T_IT && t < T_AFT) ? 1 : 0;
    if (!speed) return;
    for (let k = 1; k <= 4; k++) {
      const ma = ((hours - k * 0.04) % 1) * TAU;
      K.save();
      K.globalAlpha = 0.35 - k * 0.07;
      line(K, 0, 0, Math.sin(ma) * CLOCK.r * 0.75, -Math.cos(ma) * CLOCK.r * 0.75, C.red, 6);
      K.restore();
    }
  }

  // a puff of smoke over the strip when the limit hits
  function ppSmoke(T, K, t) {
    if (t < T_AFT) return;
    for (let i = 0; i < 6; i++) {
      const dt = t - T_AFT - i * 0.05;
      if (dt < 0 || dt > 1.4) continue;
      const x = STRIP.x - 250 + i * 100, y = STRIP.y - 60 - dt * 120;
      circle(K, x + Math.sin(dt * 3 + i) * 20, y, 20 + dt * 40, `rgba(140,132,124,${0.4 * (1 - dt / 1.4)})`);
    }
  }

  // the week strip: drains Monday → Sunday between "whole" and "afternoon"
  function ppWeek(T, K, t) {
    const a = wfIn(t, T_EAT - 0.1, 2.2);
    if (a <= 0) return;
    const span = Math.max(0.6, T_AFT - T_WHOLE);
    const burn = i => clamp((t - T_WHOLE - i * span / 7) / (span / 7 + 0.15));
    X([T, K], STRIP.x - (1 - clamp(a)) * 1000, STRIP.y, 0.98, 0, () => {
      wfWeek(T, K, t, burn, { title: 'THIS WEEK · USAGE' });
      if (t > T_WHOLE) wfEmbers(K, t, T_WHOLE, 12, 720);
    });
  }

  // the POPULAR sticker that was slapped on in scene 2, still stuck to the card's foot
  function ppSticker(T, K, t) {
    X([T, K], 0, 222, 1, -6 + Math.sin(t * 1.8) * 1.5, () => {
      fillRR(K, -118, -34, 236, 66, 33, '#FFFFFF');
      strokeRR(K, -118, -34, 236, 66, 33, C.ink, 4);
      text(K, 'POPULAR', 0, 13, { font: F.voice, weight: 700, size: 36, color: C.red, ls: 2 });
    });
  }

  // a faint calendar grid on the dark wall behind everything
  function ppGrid(K, t) {
    const a = paletteOn(t, S0 - 0.05) * 0.5;
    if (a <= 0) return;
    K.save();
    K.globalAlpha = a;
    for (let c = 0; c < 8; c++) line(K, 60 + c * 137, 480, 60 + c * 137, 1400, '#2A2B31', 3);
    for (let r = 0; r < 7; r++) line(K, 60, 480 + r * 150, 1019, 480 + r * 150, '#2A2B31', 3);
    for (let i = 0; i < 28; i++) wfMono(K, String(i + 1), 60 + (i % 7) * 137 + 14, 480 + Math.floor(i / 7) * 150 + 30, 18, '#3A3B42');
    K.restore();
  }

  // a token gauge on the burning card: the needle swings to the red end
  function ppGauge(K, t) {
    const v = springTo(t, [[0, 0.2], [T_EAT, 0.55], [T_AFT, 1.02]], 1.8, 0.4) + (t > T_AFT ? noise1(t * 30) * 0.02 : 0);
    const r = 70;
    K.save();
    K.translate(0, 110);
    K.beginPath();
    K.arc(0, 0, r, Math.PI, 0);
    K.strokeStyle = C.ink;
    K.lineWidth = 5;
    K.stroke();
    K.beginPath();
    K.arc(0, 0, r, -0.35 * Math.PI, 0);
    K.strokeStyle = C.red;
    K.lineWidth = 9;
    K.stroke();
    const a = Math.PI + v * Math.PI;
    line(K, 0, 0, Math.cos(a) * r * 0.85, Math.sin(a) * r * 0.85, C.ink, 5);
    circle(K, 0, 0, 8, C.red);
    K.restore();
  }

  // each burnt day tears off as a little calendar page and tumbles down
  function ppTearOffs(T, K, t) {
    const span = Math.max(0.6, T_AFT - T_WHOLE);
    const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
    days.forEach((d, i) => {
      const t0 = T_WHOLE + (i + 1) * span / 7;
      if (t < t0) return;
      const f = gravityFall(t, t0, (hash(i) - 0.3) * 300, -380 - hash(i + 2) * 200, (hash(i + 5) - 0.5) * 500, 3000);
      if (f.dy > 1100) return;
      const x0 = STRIP.x - 330 + i * 104;
      X([T, K], x0 + f.dx, STRIP.y - 40 + f.dy, 0.8, f.r, () => {
        fillRR(K, -46, -40, 92, 80, 8, '#F3F1EC');
        fillRR(K, -46, -40, 92, 24, 8, C.red);
        text(K, d, 0, -22, { font: F.mono, weight: 700, size: 16, color: '#FFFFFF' });
        text(K, String(10 + i), 0, 30, { font: F.anton, weight: 800, size: 40, color: C.ink });
        strokeRR(K, -46, -40, 92, 80, 8, C.ink, 3);
      });
    });
  }

  function ppStamp(T, K, t) {
    if (t < T_AFT) return;
    impact(T, K, 560, 900, t - T_AFT - 0.04, 1.3, 9);
    stamp(K, T, 'LIMIT HIT', 560, 900, t - T_AFT, { size: 96, rot: -8, sub: 'IN ONE AFTERNOON' });
  }

  const focusAt = t => t < T_IT ? [CARD.x, CARD.y] : t < T_EAT ? [CLOCK.x, CLOCK.y] : t < T_AFT ? [STRIP.x - 200, STRIP.y] : [560, 900];
  const OUT = S1 - 0.27;
  const MOODS = [['panic', T_WHOLE, T_AFT - 0.05], ['shock', T_AFT, OUT]];

  SC.popular = {
    label: '// 06 — the popular one',
    back: (T, K, t) => paletteFlood(T, K, t, S0 - 0.05, S1 + 0.5, { col: WF_DARK, x: 540, y: 900 }),
    hl: t => ({ color: '#F3F1EC' }),
    noChrome: true,
    cam: t => wfCam(t, S0, S1, ({ x: 0, y: 0, z: 1 + 0.03 * win(t, T_EAT, S1 - 0.3, 1, 0.3), r: 0 })),
    top: (T, K, t) => wfTracker(T, K, t, true),
    draw(T, K, t) {
      ppGrid(K, t);
      glow(T, CARD.x, CARD.y - 120, 300, 260, 0.2 + 0.08 * Math.sin(t * 9));
      moodFx(T, K, t, MOODS);
      ppCard(T, K, t);
      ppClock(T, K, t);
      ppWeek(T, K, t);
      ppTearOffs(T, K, t);
      ppSmoke(T, K, t);
      ppStamp(T, K, t);
    },
    guy: t => act(t, mood(t, MOODS, {
      focus: t => focusAt(t),
      faces: [
        [wi(116), wi(119) + 0.3, { smile: -0.2, brow: 0.9, browTilt: 0.6 }],
        [wi(120), wi(123), { smile: -0.4, brow: 0.7 }],
      ],
    })),
  };
})();
