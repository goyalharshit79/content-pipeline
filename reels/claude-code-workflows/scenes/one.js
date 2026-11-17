// ═════════════ 03 · WORKFLOW ONE  [one → mistake] ═════════════
// "So let's start small. Workflow one is a single session, plan first. For one clear job, like a bug fix,
//  ask for the plan before the code."
// Beats: the wipe clears on a small session window rising · "Workflow one" the 01 · ONE SESSION tab slams in ·
//   "single session" the window grows to full size · "plan first" a PLAN FIRST sticky note slaps on its corner ·
//   "clear job" the prompt types "fix the login bug" · "bug" a bug crawls in over the window (accent) ·
//   "plan before" Claude answers with a 3-step plan, one row at a time · "code" the bug is squashed, FIXED seal, kick.
// Keeps moving: caret, the token counter in the status bar, the bug's legs, the sticky note's flutter.
(() => {
  const S0 = wfCut('one'), S1 = wfNext('one');
  const T_SMALL = wi(39), T_WF = wi(40), T_SINGLE = wi(44), T_PLAN = wi(46), T_JOB = wi(50), T_BUG = wi(54);
  const T_ASK = wi(56), T_PLAN2 = wi(59), T_CODE = wi(62);
  const WIN = { x: 80, y: 680, w: 840, h: 640 };
  const PROMPT = 'fix the login bug';
  const STEPS = [
    { txt: 'find the login check', t: T_PLAN2 - 0.25 },
    { txt: 'fix the token expiry', t: T_PLAN2 + 0.05 },
    { txt: 'run the tests', t: T_PLAN2 + 0.35 },
  ];

  kick(T_CODE + 0.05, 1.2, 1);
  kick(T_SINGLE + 0.05, 0.45, 0.3);
  kick(T_PLAN + 0.05, 0.45, 0.3);
  kick(T_BUG + 0.1, 0.4, 0.3);
  cue(T_WF, 'thud', -6);
  cue(T_PLAN, 'pop', -4);
  cue(T_JOB, 'type', -8);
  cue(T_BUG, 'swoosh', -8);
  cue(T_PLAN2 - 0.25, 'tick', -6);
  cue(T_CODE, 'stamp', -3);

  const winScale = t => wfGlide(t, [[S0, 0.72], [T_SINGLE, 1]]) * clamp(pop(t - S0 - 0.05, 1.8, 0.6), 0, 1.1);

  // the status bar at the bottom of the window: one session, a slowly ticking token count
  function oneStatus(K, x, y, w, h, t) {
    fillRR(K, x, y + h - 56, w, 56, 0, '#F3F1EC');
    line(K, x, y + h - 56, x + w, y + h - 56, HAIR, 3);
    liveDot(K, x + 34, y + h - 28, 7, t);
    wfMono(K, t > T_CODE + 0.6 ? 'SESSION 1 · JOB DONE' : 'SESSION 1 · ONE JOB', x + 56, y + h - 20, 20, t > T_CODE + 0.6 ? C.red : C.ink);
    const k = 3.1 + 0.6 * clamp((t - S0) / 8);
    wfMono(K, k.toFixed(1) + 'k tokens', x + w - 300, y + h - 20, 20, WF_GREY, 'right');
  }

  // after "code": a RUNNING strip under the plan, then ALL STEPS DONE
  function oneRun(K, x, y, t) {
    if (t < T_CODE + 0.1) return;
    const p = clamp((t - T_CODE - 0.1) / 0.5);
    fillRR(K, x, y, 360, 40, 20, p >= 1 ? C.ink : '#F3F1EC');
    if (p < 1) {
      spinner(K, x + 24, y + 20, 10, t);
      wfMono(K, 'running step ' + (1 + Math.floor(p * 3)) + ' of 3', x + 48, y + 27, 18, C.ink);
    } else {
      check(K, x + 24, y + 20, 16, 1, '#FFFFFF', 4);
      wfMono(K, 'all steps done', x + 48, y + 27, 18, '#FFFFFF');
    }
  }

  // Claude's plan reply: three rows that tick in
  function onePlan(K, x, y, t) {
    if (t < T_ASK) return;
    const a = clamp(pop(t - T_ASK, 2, 0.6));
    K.save();
    K.globalAlpha = a;
    wfLabel(K, 'PLAN', x, y, 30, C.red);
    STEPS.forEach((s, i) => {
      if (t < s.t) return;
      const ry = y + 62 + i * 66, p = clamp((t - s.t) / 0.25);
      fillRR(K, x, ry - 32, 44, 44, 12, t > s.t + 0.25 ? C.ink : '#FFFFFF');
      strokeRR(K, x, ry - 32, 44, 44, 12, C.ink, 3);
      check(K, x + 22, ry - 10, 24, p, '#FFFFFF', 5);
      wfBody(K, (i + 1) + '. ' + s.txt, x + 64, ry, 38, C.ink, 'left', 600);
      wfMono(K, '~' + ((i + 1) * 0.4).toFixed(1) + 'k', x + 690, ry - 4, 16, '#B8B1A6', 'right');
    });
    K.restore();
  }

  // Claude Code's plan mode switch, lit on "plan first"
  function onePlanMode(K, x, y, t) {
    const on = t >= T_PLAN;
    const a = on ? clamp(pop(t - T_PLAN, 2.4, 0.6), 0, 1.1) : 1;
    X([K], x, y, a, 0, () => {
      fillRR(K, -82, -16, 164, 32, 16, on ? C.red : '#E6E3DC');
      circle(K, -62, 0, 7, on ? '#FFFFFF' : '#B8B1A6');
      text(K, 'PLAN MODE', 8, 7, { font: F.mono, weight: 700, size: 16, color: on ? '#FFFFFF' : WF_GREY });
    });
  }

  // a file tab under the title bar
  function oneFileTab(K, x, y, t) {
    fillRR(K, x, y, 200, 40, 0, '#FFFFFF');
    line(K, x, y + 40, x + 200, y + 40, C.red, 4);
    wfMono(K, 'auth.js', x + 22, y + 27, 18, C.ink);
    circle(K, x + 180, y + 20, 5, t > T_CODE ? C.ink : C.red);
    fillRR(K, x + 200, y, 200, 40, 0, '#F7F5F1');
    wfMono(K, 'plan.md', x + 222, y + 27, 18, WF_GREY);
  }

  // the code diff that streams in under the plan when the code is written
  function oneDiff(K, x, y, w, t) {
    if (t < T_CODE - 0.05) return;
    const rows = [['-', 0.55], ['+', 0.7], ['+', 0.45]];
    rows.forEach(([sign, f], i) => {
      const p = clamp((t - T_CODE - i * 0.12) / 0.25);
      if (p <= 0) return;
      const ry = y + i * 32;
      fillRR(K, x, ry, w, 30, 6, sign === '+' ? '#EAF3E6' : '#F9E3DC');
      text(K, sign, x + 14, ry + 23, { font: F.mono, weight: 700, size: 22, color: sign === '+' ? '#3C7A3A' : C.red, align: 'left' });
      fillRR(K, x + 44, ry + 9, (w - 70) * f * p, 12, 6, sign === '+' ? '#9DC79A' : '#F0A994');
    });
  }

  // a context meter in the status bar: barely used
  function oneContext(K, x, y, t) {
    const p = 0.08 + 0.02 * clamp((t - S0) / 8);
    fillRR(K, x, y, 120, 12, 6, '#E6E3DC');
    fillRR(K, x, y, 120 * p, 12, 6, C.ink);
    wfMono(K, 'CONTEXT', x - 12, y + 11, 16, WF_GREY, 'right');
  }

  function oneBody(K, x, y, w, h, t) {
    oneFileTab(K, x, y, t);
    wdGutter(K, x, y + 40, h - 96, 11);
    wdScrollThumb(K, x + w - 16, y + 50, h - 120, clamp((t - T_ASK) / 2));
    oneDiff(K, x + 70, y + 420, w - 120, t);
    const typed = typedStr(PROMPT, t, T_JOB, 16);
    if (t >= T_JOB - 0.1) wfPrompt(K, typed, x + 70, y + 100, t, false, 32);
    else wfMono(K, 'start a new chat…', x + 70, y + 100, 28, '#CFCBC2');
    onePlan(K, x + 70, y + 190, t);
    oneRun(K, x + w - 420, y + 122, t);
    oneStatus(K, x, y, w, h, t);
    oneContext(K, x + w - 160, y + h - 34, t);
  }

  function oneWindow(T, K, t) {
    const s = winScale(t);
    if (s <= 0.01) return;
    const cx = WIN.x + WIN.w / 2, cy = WIN.y + WIN.h / 2, idle = idleSway(t, 11, 0.4);
    X([T, K], cx + idle.dx, cy + idle.dy, s, idle.r * 0.4, () => {
      wfWindow(T, K, -WIN.w / 2, -WIN.h / 2, WIN.w, WIN.h, { title: 'claude · session 1' }, (K, x, y, w, h) => oneBody(K, x, y, w, h, t));
      onePlanMode(K, -WIN.w / 2 + 230, -WIN.h / 2 + 32, t);
    });
  }

  // the PLAN FIRST sticky note on the window's top-right corner
  function oneSticky(T, K, t) {
    const a = clamp(pop(t - T_PLAN, 2.2, 0.5), 0, 1.25);
    if (a <= 0) return;
    const flutter = Math.sin(t * 3.1) * 1.5 + ring(t - T_PLAN, 3, 6) * 8;
    X([T, K], 810, 680, a, 7 + flutter, () => {
      fillRR(T, -116, -76, 240, 160, 6, C.k45);
      fillRR(K, -124, -84, 240, 160, 6, '#FFE38A');
      wdFold(K, 116, 76, 30);
      wdTape(K, -4, -84, 90, -4);
      text(K, 'PLAN', -4, -10, { font: F.anton, weight: 800, size: 64, color: C.ink });
      text(K, 'FIRST', -4, 52, { font: F.anton, weight: 800, size: 64, color: C.red });
    });
  }

  // a flat splat under the squashed bug
  function oneSplat(K, x, y, t) {
    const g = clamp((t - T_CODE) / 0.12);
    const R = rng(41);
    K.save();
    K.globalAlpha = 0.5;
    for (let i = 0; i < 7; i++) {
      const a = i / 7 * TAU + R() * 0.5, d = (30 + R() * 30) * g;
      circle(K, x + Math.cos(a) * d, y + Math.sin(a) * d * 0.6, 6 + R() * 6, C.red);
    }
    K.restore();
  }

  // the bug's dotted trail across the window
  function oneTrail(K, t) {
    if (t < T_BUG) return;
    const n = Math.floor(clamp((t - T_BUG) / 0.9) * 10);
    for (let i = 0; i < n; i++) {
      const w = i / 10;
      const x = lerp(1060, 700, E.outCubic(w));
      const y = lerp(1180, 1130, w) + (i % 2 ? 10 : -10);
      circle(K, x, y + 40, 4, accentA(0.6));
    }
  }

  // the bug: crawls in from the right on "bug", wanders on the window, is squashed on "code"
  function oneBug(T, K, t) {
    if (t < T_BUG - 0.05) return;
    const walk = clamp((t - T_BUG) / 0.9);
    const x = lerp(1060, 700, E.outCubic(walk)) + Math.sin(t * 4) * 12 * (t < T_CODE ? 1 : 0);
    const y = lerp(1180, 1130, walk) + Math.cos(t * 3) * 8 * (t < T_CODE ? 1 : 0);
    const squash = clamp((t - T_CODE) / 0.08);
    X([T, K], x, y, 1.5, -70 + Math.sin(t * 5) * 10 * (1 - squash), () => wfBug(T, K, t, 1, squash, true));
    if (t >= T_CODE) {
      oneSplat(K, x, y, t);
      impact(T, K, x, y, t - T_CODE - 0.03, 0.8, 5);
      seal(K, 'FIXED', x - 30, y - 190, t - T_CODE - 0.1, { size: 80, rot: -10 });
    }
  }

  const focusAt = t => t < T_PLAN ? [450, 900] : t < T_JOB ? [800, 690] : t < T_BUG ? [400, 820] : t < T_ASK ? [640, 1060] : t < T_CODE ? [400, 960] : [600, 980];
  const OUT = S1 - 0.25;
  const MOODS = [['thinking', T_ASK, T_CODE - 0.1, { bubble: [880, 1260] }], ['celebrate', T_CODE + 0.05, OUT]];

  SC.one = {
    label: '// 03 — workflow one',
    cam: t => wfCam(t, S0, S1, ({ x: 0, y: 0, z: 1 + 0.025 * win(t, T_SINGLE, S1 - 0.3, 0.8, 0.3), r: 0 })),
    top: (T, K, t) => wfTracker(T, K, t, false),
    draw(T, K, t) {
      moodFx(T, K, t, MOODS);
      oneWindow(T, K, t);
      oneSticky(T, K, t);
      oneTrail(K, t);
      oneBug(T, K, t);
      wfTab(T, K, t, T_WF, '01', 'ONE SESSION');
    },
    guy: t => act(t, mood(t, MOODS, {
      focus: t => focusAt(t),
      faces: [
        [wi(36), wi(39) + 0.3, { smile: 0.6, brow: 0.3 }],
        [wi(40), wi(45) + 0.3, { smile: 0.4, brow: 0.6 }],
        [wi(46), wi(47) + 0.3, { smile: 0.7, brow: 0.8 }],
        [wi(48), wi(55) + 0.3, { smile: 0.2, brow: 0.4, browTilt: 0.3 }],
      ],
      beats: [[wi(46) - 0.05, wi(47) + 0.4, 'L', 'present']],
    })),
  };
})();
