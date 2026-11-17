// ═════════════ 05 · WORKFLOW TWO  [two → popular] ═════════════
// "Which is why workflow two is separate sessions for separate work. My reels in one, my app in another,
//  and a fresh start when a job's done."
// Beats: the long chat from the last scene is still there (carry-over) · "workflow two" the 02 tab slams in · "separate" a pair of
//   scissors cuts across the chat · "sessions" the pieces fly apart into short windows · "reels" the REELS window lights up
//   (accent bar, its own small token count) · "app" the APP window lights up · "fresh start" a NEW SESSION window springs in, empty,
//   0 tokens · "done" a DONE seal lands on REELS.
// Keeps moving: carets, each window's token count, idle float, the scissors' snip.
(() => {
  const S0 = wfCut('two'), S1 = wfNext('two');
  const T_WF = wi(92), T_SEP = wi(95), T_SESS = wi(96), T_REELS = wi(101), T_APP = wi(105), T_FRESH = wi(110), T_DONE = wi(115);
  const LONG = { x: 80, y: 600, w: 560, h: 720 };
  const WINS = [
    { id: 'reels', title: 'session · REELS', prompt: 'write my hook', k: 2.1, x: 70, y: 650, w: 460, h: 400, hot: T_REELS, from: 0 },
    { id: 'app', title: 'session · APP', prompt: 'add dark mode', k: 3.4, x: 550, y: 650, w: 450, h: 400, hot: T_APP, from: 1 },
    { id: 'new', title: 'session · NEW', prompt: '', k: 0, x: 220, y: 1075, w: 540, h: 300, hot: T_FRESH, from: 2 },
  ];

  kick(T_SESS + 0.05, 1.1, 0.9);
  kick(T_FRESH + 0.05, 0.6, 0.4);
  kick(T_SEP + 0.05, 0.45, 0.3);
  kick(T_REELS + 0.05, 0.4, 0.3);
  kick(T_APP + 0.05, 0.4, 0.3);
  cue(T_WF, 'thud', -6);
  cue(T_SEP, 'click', -4);
  cue(T_SESS, 'swoosh', -4);
  cue(T_REELS, 'pop', -6);
  cue(T_APP, 'pop', -6);
  cue(T_FRESH, 'shimmer', -6);
  cue(T_DONE, 'stamp', -6);
  cue(wi(98), 'thud', -10);

  // the long chat (carried over) until it is cut; a faint ghost of its messages
  function twLong(T, K, t) {
    if (t > T_SESS + 0.05) return;
    wfWindow(T, K, LONG.x, LONG.y, LONG.w, LONG.h, { title: 'claude · one long chat' }, (K, x, y, w, h) => {
      for (let i = 0; i < 7; i++) {
        const my = y + 24 + i * 92;
        fillRR(K, i % 2 ? x + 24 : x + w - 24 - (w - 48) * 0.78, my, (w - 48) * 0.78, 76, 20, i % 2 ? '#F3F1EC' : C.ink);
      }
    });
  }

  // the scissors snipping across the chat on "separate"
  function twScissors(K, t) {
    const p = clamp((t - T_SEP) / (T_SESS - T_SEP));
    if (t < T_SEP - 0.05 || t > T_SESS + 0.1) return;
    const cy = LONG.y + LONG.h * 0.48, x = lerp(LONG.x - 40, LONG.x + LONG.w + 20, E.inOutCubic(p));
    wfDash(K, LONG.x, cy, x, cy, C.red, 5, [16, 10]);
    const snip = Math.abs(Math.sin(t * 22)) * 22;
    X([K], x, cy, 1.2, 0, () => {
      K.save();
      K.rotate(-snip * D2R);
      line(K, 0, 0, 70, -6, C.ink, 9);
      circle(K, -24, -16, 16, '#FFFFFF', C.ink, 6);
      K.restore();
      K.save();
      K.rotate(snip * D2R);
      line(K, 0, 0, 70, 6, C.ink, 9);
      circle(K, -24, 16, 16, '#FFFFFF', C.red, 6);
      K.restore();
    });
  }

  // REELS window content: three little storyboard frames
  function twStoryboard(K, x, y, t) {
    for (let i = 0; i < 3; i++) {
      const fx = x + i * 118;
      fillRR(K, fx, y, 104, 150, 10, i === 1 ? C.red : '#F3F1EC');
      strokeRR(K, fx, y, 104, 150, 10, C.ink, 3);
      circle(K, fx + 52, y + 56, 18, null, i === 1 ? '#FFFFFF' : C.ink, 3);
      fillRR(K, fx + 18, y + 98, 68, 10, 5, i === 1 ? '#FFFFFF' : '#CFCBC2');
      fillRR(K, fx + 18, y + 118, 44, 10, 5, i === 1 ? '#FFFFFF' : '#CFCBC2');
    }
  }

  // APP window content: a few code lines and a toggle for dark mode
  function twCode(K, x, y, w, t) {
    wdCodeLines(K, x, y, w - 120, t, T_APP - 0.2, 4, 17);
    const on = t > T_APP + 0.5;
    fillRR(K, x + w - 100, y + 30, 84, 44, 22, on ? C.ink : '#E6E3DC');
    circle(K, x + w - 100 + (on ? 62 : 22), y + 52, 17, '#FFFFFF', C.ink, 2);
  }

  // NEW window content: an empty-state box with a sparkle
  function twEmpty(K, x, y, t) {
    strokeRR(K, x, y, 90, 70, 12, '#CFCBC2', 3);
    line(K, x, y + 22, x + 90, y + 22, '#CFCBC2', 3);
    sparkle4(K, x + 70, y - 6, 12 + 3 * Math.sin(t * 5), C.red);
  }

  // "/clear" typed in the new session, then a little wipe of clean
  function twClear(K, x, y, t) {
    const t0 = T_FRESH + 0.25;
    if (t < t0) return;
    const typed = typedStr('/clear', t, t0, 14);
    text(K, '>', x, y, { font: F.mono, weight: 700, size: 28, color: C.red, align: 'left' });
    text(K, typed, x + 30, y, { font: F.mono, weight: 700, size: 28, color: C.ink, align: 'left' });
    const done = t0 + 0.6;
    if (t > done) {
      const p = clamp((t - done) / 0.3);
      K.save();
      K.globalAlpha = 1 - clamp((t - done - 0.4) / 0.4);
      fillRR(K, x - 10, y - 30, 300 * p, 40, 8, accentA(0.2));
      K.restore();
      wfMono(K, 'context cleared', x + 140, y, 18, WF_GREY, 'left');
    }
  }

  // a short brick wall that rises between the REELS and APP windows: they never share a chat
  function twWall(T, K, t) {
    const t0 = wi(98);
    const h = 230 * clamp(pop(t - t0, 2.0, 0.6), 0, 1.05);
    if (h <= 2) return;
    const x = 535, yb = 1060;
    K.save();
    K.beginPath();
    K.rect(x - 14, yb - h, 28, h);
    K.clip();
    for (let r = 0; r < 12; r++) {
      const y = yb - (r + 1) * 22;
      const off = r % 2 ? 0 : 7;
      fillRR(K, x - 14 + off - 7, y, 20, 18, 2, r % 3 ? '#FFFFFF' : '#F3F1EC');
      strokeRR(K, x - 14 + off - 7, y, 20, 18, 2, C.ink, 2);
    }
    K.restore();
  }

  // zig-zag cut edges on the windows that came out of the long chat
  function twCutEdge(K, x, y, w) {
    K.save();
    K.strokeStyle = C.red;
    K.lineWidth = 3;
    K.beginPath();
    for (let i = 0; i <= 12; i++) {
      const px = x + i * w / 12, py = y + (i % 2 ? 6 : -2);
      if (i === 0) K.moveTo(px, py);
      else K.lineTo(px, py);
    }
    K.stroke();
    K.restore();
  }

  // paper bits that fall where the scissors cut
  function twDebris(K, t) {
    if (t < T_SESS) return;
    for (let i = 0; i < 9; i++) {
      const f = gravityFall(t, T_SESS + i * 0.02, (hash(i) - 0.5) * 500, -200 - hash(i + 4) * 200, (hash(i + 8) - 0.5) * 600, 3400);
      if (f.dy > 900) continue;
      X([K], LONG.x + 60 + i * 55 + f.dx, LONG.y + LONG.h * 0.48 + f.dy, 1, f.r, () => fillRR(K, -10, -6, 20, 12, 2, i % 3 ? '#FFFFFF' : C.red));
    }
  }

  // a small "was 46k" chip, struck through, next to a window's token count
  function twWas(K, x, y, t, t0) {
    const a = clamp(pop(t - t0, 2.2, 0.6), 0, 1.1);
    if (a <= 0) return;
    X([K], x, y, a, -4, () => {
      fillRR(K, -78, -22, 156, 44, 22, '#FFFFFF');
      strokeRR(K, -78, -22, 156, 44, 22, C.red, 3);
      text(K, 'was 46k', 0, 9, { font: F.mono, weight: 700, size: 22, color: C.red });
      line(K, -58, 0, 58 * clamp((t - t0 - 0.25) / 0.25) * 2 - 58, 0, C.red, 4);
    });
  }

  // a small session clock on each window's title bar
  function twAge(K, x, y, w, s, t) {
    const mins = s.id === 'new' ? 0 : (s.id === 'reels' ? 12 : 7) + Math.floor((t - S0) * 0.5);
    wfMono(K, mins + 'm', x + w - 24, y - 22, 16, WF_GREY, 'right');
  }

  // one short session window: its prompt, a caret, and its own small token count
  function twBody(K, x, y, w, h, t, s) {
    if (s.id === 'reels') twStoryboard(K, x + 30, y + 110, t);
    if (s.id === 'app') twCode(K, x + 30, y + 120, w - 60, t);
    if (s.id === 'new') {
      twEmpty(K, x + w - 150, y + 60, t);
      twClear(K, x + 30, y + 128, t);
    }
    if (s.prompt) wfPrompt(K, s.prompt, x + 30, y + 70, t, false, 32);
    else {
      wfMono(K, 'new chat · clean slate', x + 30, y + 64, 24, '#B8B1A6');
      if (Math.floor(t * 2.4) % 2 === 0) fillRR(K, x + 30, y + 86, 16, 30, 2, C.ink);
    }
    twAge(K, x, y, w, s, t);
    fillRR(K, x, y + h - 54, w, 54, 0, '#F3F1EC');
    line(K, x, y + h - 54, x + w, y + h - 54, HAIR, 3);
    const k = s.k + (s.k ? 0.15 * Math.sin(t * 0.8 + s.from) + 0.05 * (t - S0) : 0);
    wfMono(K, 'TOKENS', x + 28, y + h - 18, 20, WF_GREY);
    if (s.id !== 'new') twWas(K, x + w - 210, y + h - 27, t, s.hot + 0.35);
    text(K, k.toFixed(1) + 'k', x + w - 28, y + h - 14, { font: F.grot, weight: 800, size: 40, color: C.ink, align: 'right' });
  }

  // a window flying out of the cut chat into its spot
  function twWin(T, K, t, s) {
    const appear = s.id === 'new' ? T_FRESH - 0.05 : T_SESS;
    if (t < appear) return;
    const p = clamp(pop(t - appear - s.from * 0.08, 1.9, 0.62), 0, 1.08);
    const src = s.id === 'new' ? { x: s.x + s.w / 2 - 20, y: s.y + s.h / 2 - 20, w: 40, h: 40 } : { x: LONG.x, y: LONG.y + s.from * LONG.h / 2, w: LONG.w, h: LONG.h / 2 };
    const r = morphRect(src, s, clamp(p), 80);
    const idle = idleSway(t, 40 + s.from * 7, 0.5);
    const lit = t >= s.hot;
    const bump = 1 + ring(t - s.hot, 3, 7) * 0.05 * (lit ? 1 : 0);
    X([T, K], r.x + r.w / 2 + idle.dx, r.y + r.h / 2 + idle.dy, bump, idle.r * 0.4, () => {
      wfWindow(T, K, -r.w / 2, -r.h / 2, r.w, r.h, { title: s.title, hot: lit && s.id !== 'new' && t < (WINS.find(q => q.hot > s.hot) || { hot: 99 }).hot + 0.0 }, (K, x, y, w, h) => twBody(K, x, y, w, h, t, s));
      if (s.id === 'new') sparkle4(K, r.w / 2 - 10, -r.h / 2 + 4, 26 + 6 * Math.sin(t * 6), C.red);
      if (s.id !== 'new' && t < T_REELS) twCutEdge(K, -r.w / 2 + 20, r.h / 2 - 4, r.w - 40);
      if (s.id === 'reels' && t >= T_DONE) seal(K, 'DONE', r.w / 2 - 90, r.h / 2 - 70, t - T_DONE, { size: 56, rot: -10 });
    });
  }

  const focusAt = t => t < T_SEP ? [360, 900] : t < T_REELS ? [520, 860] : t < T_APP ? [300, 860] : t < T_FRESH ? [760, 860] : t < T_DONE ? [500, 1180] : [300, 900];
  const OUT = S1 - 0.25;
  const MOODS = [['nod', T_REELS, T_APP + 0.6], ['thumbs', T_DONE + 0.05, OUT]];

  SC.two = {
    label: '// 05 — workflow two',
    cam: t => wfCam(t, S0, S1, ({ x: 0, y: 0, z: 1 + 0.02 * win(t, T_SESS, S1 - 0.3, 0.6, 0.3), r: 0 })),
    top: (T, K, t) => wfTracker(T, K, t, false),
    draw(T, K, t) {
      moodFx(T, K, t, MOODS);
      twLong(T, K, t);
      twScissors(K, t);
      twDebris(K, t);
      WINS.forEach(s => twWin(T, K, t, s));
      twWall(T, K, t);
      wfTab(T, K, t, T_WF, '02', 'SEPARATE SESSIONS');
    },
    guy: t => act(t, mood(t, MOODS, {
      focus: t => focusAt(t),
      faces: [
        [wi(89), wi(93) + 0.3, { smile: 0.5, brow: 0.5 }],
        [wi(94), wi(99) + 0.3, { smile: 0.7, brow: 0.7 }],
        [wi(108), wi(111) + 0.3, { smile: 0.9, brow: 0.4 }],
      ],
    })),
  };
})();
