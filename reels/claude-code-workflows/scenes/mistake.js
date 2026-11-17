// ═════════════ 04 · THE MISTAKE  [mistake → two] ═════════════
// "But here's the mistake I made for months. Claude rereads the whole chat on every message.
//  So one long, messy chat costs more with every reply."
// Beats: a long chat window rises on the left, three mixed-up jobs already in it · "mistake" presenter facepalms, a MY MISTAKE tag
//   swings onto the window · "months" more jobs pile into the same chat (it scrolls) · "rereads" a scanner beam sweeps the WHOLE
//   chat top to bottom and a receipt slides in on the right · "every message" a new message lands and the beam sweeps again ·
//   "long, messy" the chat keeps growing · "costs more" the receipt total rolls up hard (accent, kick) · "reply" one more sweep.
// Keeps moving: the chat scroll, the beam, the receipt odometer, typing dots at the bottom of the chat.
(() => {
  const S0 = wfCut('mistake'), S1 = wfNext('mistake');
  const T_MIST = wi(66), T_MONTHS = wi(70), T_REREAD = wi(72), T_EVERY = wi(77), T_LONG = wi(81), T_MESSY = wi(82);
  const T_COSTS = wi(84), T_MORE = wi(85), T_REPLY = wi(88);
  const CHAT = { x: 80, y: 600, w: 560, h: 720 };
  const MSGS = [
    { who: 'you', tag: 'REEL', body: 'write my hook', t: S0 - 1 },
    { who: 'ai', tag: 'CLAUDE', body: 'Here are 3 hooks…', t: S0 - 1 },
    { who: 'you', tag: 'BUG', body: 'fix the login bug', t: S0 - 1 },
    { who: 'ai', tag: 'CLAUDE', body: 'Fixed in auth.js', t: T_MONTHS - 0.4 },
    { who: 'you', tag: 'EMAIL', body: 'reply to my boss', t: T_MONTHS + 0.1 },
    { who: 'ai', tag: 'CLAUDE', body: 'Draft: Hi team…', t: T_REREAD - 0.3 },
    { who: 'you', tag: 'APP', body: 'add dark mode', t: T_EVERY + 0.05 },
    { who: 'ai', tag: 'CLAUDE', body: 'Sure, first…', t: T_LONG },
    { who: 'you', tag: 'TAXES', body: 'sum my receipts', t: T_MESSY + 0.1 },
    { who: 'ai', tag: 'CLAUDE', body: 'Total: 48,200', t: T_REPLY - 0.2 },
  ];
  const SWEEPS = [T_REREAD, T_EVERY + 0.25, T_MESSY + 0.3, T_REPLY];
  const ROWS = [
    { k: 'msg 1', v: '2k', t: T_REREAD + 0.6 },
    { k: 'msg 2', v: '6k', t: T_EVERY + 0.8 },
    { k: 'msg 3', v: '12k', t: T_MESSY + 0.6 },
    { k: 'msg 4', v: '20k', t: T_MORE + 0.1 },
  ];
  const TOTAL = [[S0, 0], [T_REREAD + 0.6, 2], [T_EVERY + 0.8, 8], [T_MESSY + 0.6, 20], [T_MORE, 40]];

  kick(T_MORE + 0.05, 1.3, 1);
  kick(T_REREAD + 0.05, 0.45, 0.3);
  kick(T_EVERY + 0.3, 0.4, 0.3);
  cue(T_MIST, 'thud', -6);
  cue(T_COSTS, 'cash', -4);
  cue(T_MORE, 'impact', -4);
  SWEEPS.forEach(s => cue(s, 'swoosh', -10));

  // how far the chat has scrolled: it keeps the newest message in view
  function msScroll(t) {
    const n = MSGS.filter(m => t >= m.t).length;
    return wfGlide(t, [[0, 0], ...MSGS.map((m, i) => [m.t, Math.max(0, (i + 1) * 92 - (CHAT.h - 180))])]) + 0 * n;
  }

  // Claude "typing…" in the slot of a reply that is about to land
  function msTyping(K, x, y, w, t, sc) {
    MSGS.forEach((m, i) => {
      if (m.who !== 'ai') return;
      if (t < m.t - 0.45 || t >= m.t) return;
      const my = y + 24 + i * 92 - sc;
      fillRR(K, x + 24, my + 14, 110, 54, 27, '#F3F1EC');
      typingDots(K, x + 56, my + 46, t, WF_GREY, 7);
    });
  }

  // how bright the re-read flash is on a message at screen row my
  function msFlash(t, y, h, my) {
    let f = 0;
    SWEEPS.forEach(s => {
      const p = (t - s) / 0.75;
      if (p < 0 || p > 1.3) return;
      const by = y + E.inOutCubic(clamp(p)) * h;
      const d = Math.abs(by - (my + 40));
      f = Math.max(f, clamp(1 - d / 70) * (p <= 1 ? 1 : 1 - (p - 1) / 0.3));
    });
    return f;
  }

  function msFlashBox(K, x, my, w, f) {
    if (f <= 0.02) return;
    K.save();
    K.globalAlpha = f;
    strokeRR(K, x + 16, my - 6, w - 32, 92, 22, C.red, 5);
    K.restore();
  }

  function msMessages(K, x, y, w, h, t) {
    const sc = msScroll(t);
    msTyping(K, x, y, w, t, sc);
    MSGS.forEach((m, i) => {
      if (t < m.t) return;
      const a = clamp(pop(t - m.t, 2.2, 0.6));
      const my = y + 24 + i * 92 - sc + (1 - a) * 40;
      if (my < y - 90 || my > y + h) return;
      K.save();
      K.globalAlpha = clamp(a);
      wfMsg(K, x + 24, my, w - 48, m.who, m.tag, m.body, false);
      K.restore();
      msFlashBox(K, x, my, w, msFlash(t, y, h, my));
    });
    if (t > T_LONG) typingDots(K, x + 60, y + h - 40, t);
  }

  // the scanner beam that re-reads every line of the chat
  function msBeam(K, x, y, w, h, t) {
    SWEEPS.forEach((s, k) => {
      const p = (t - s) / 0.75;
      if (p < 0 || p > 1) return;
      const by = y + E.inOutCubic(p) * h;
      K.save();
      K.globalAlpha = 0.85;
      fillRR(K, x, by - 28, w, 56, 0, accentA(0.22));
      line(K, x, by, x + w, by, C.red, 6, 'butt');
      K.restore();
      wfMono(K, 'RE-READING', x + w - 20, by - 12, 18, C.red, 'right');
    });
  }

  // a "more above" arrow at the top of the chat once older messages scroll out of view
  function msMoreAbove(K, x, y, w, t) {
    if (msScroll(t) < 30) return;
    const b = Math.sin(t * 5) * 3;
    fillRR(K, x + w / 2 - 70, y + 6 + b, 140, 30, 15, C.ink);
    text(K, '↑ 3 older', x + w / 2, y + 27 + b, { font: F.mono, weight: 700, size: 16, color: '#FFFFFF' });
  }

  // a scroll bar that shrinks as the chat grows
  function msScrollBar(K, x, y, h, t) {
    const n = Math.max(3, MSGS.filter(m => t >= m.t).length);
    const bh = h * clamp(6 / n, 0.25, 1);
    const by = y + (h - bh) * clamp((n - 6) / 4);
    fillRR(K, x, y, 10, h, 5, '#EFEBE2');
    fillRR(K, x, by, 10, bh, 5, C.ink);
  }

  function msChat(T, K, t) {
    const a = wfIn(t, S0 + 0.02, 2.2);
    if (a <= 0) return;
    const idle = idleSway(t, 21, 0.4);
    X([T, K], CHAT.x + CHAT.w / 2 + idle.dx, CHAT.y + CHAT.h / 2 + idle.dy + (1 - clamp(a)) * 700, 1, idle.r * 0.3, () => {
      wfWindow(T, K, -CHAT.w / 2, -CHAT.h / 2, CHAT.w, CHAT.h, { title: 'claude · one long chat' }, (K, x, y, w, h) => {
        msMessages(K, x, y + 50, w - 20, h - 106, t);
        msJobRow(K, x, y, w, t);
        msMoreAbove(K, x, y + 52, w - 20, t);
        msContext(K, x, y + h - 56, w, t);
        msBeam(K, x, y, w, h, t);
        msScrollBar(K, x + w - 22, y + 10, h - 20, t);
      });
      msMistakeTag(T, K, t);
    });
  }

  // the context meter at the bottom of the chat: it fills as the chat grows
  function msContext(K, x, y, w, t) {
    const n = MSGS.filter(m => t >= m.t).length;
    const p = wfGlide(t, [[0, 0.28], ...MSGS.map((m, i) => [m.t, 0.1 + 0.085 * (i + 1)])]);
    fillRR(K, x, y, w, 56, 0, '#F3F1EC');
    line(K, x, y, x + w, y, HAIR, 3);
    wfMono(K, 'CONTEXT', x + 24, y + 36, 18, WF_GREY);
    fillRR(K, x + 130, y + 22, w - 260, 14, 7, '#E6E3DC');
    fillRR(K, x + 130, y + 22, (w - 260) * clamp(p), 14, 7, p > 0.7 ? C.red : C.ink);
    wfMono(K, n + ' msgs', x + w - 24, y + 36, 18, C.ink, 'right');
  }

  // how many times the whole chat has been re-read so far
  function msRereads(K, t) {
    const n = SWEEPS.filter(s => t >= s).length;
    if (!n) return;
    fillRR(K, -75, -372, 150, 40, 20, '#FFFFFF');
    strokeRR(K, -75, -372, 150, 40, 20, C.ink, 3);
    text(K, 're-read ×' + n, 0, -345, { font: F.mono, weight: 700, size: 20, color: n > 2 ? C.red : C.ink });
  }

  // a staple at the receipt's top edge
  function msStaple(K, y) {
    line(K, -24, y, 24, y, '#8a8076', 5);
    line(K, -24, y, -24, y + 8, '#8a8076', 5);
    line(K, 24, y, 24, y + 8, '#8a8076', 5);
  }

  // receipt paper curling out below the receipt as the total climbs
  function msTape(T, K, t, h) {
    const len = 20 + 50 * clamp((t - T_COSTS) / 1.2);
    if (t < T_COSTS) return;
    K.save();
    K.beginPath();
    K.moveTo(-120, h / 2 + 10);
    K.lineTo(120, h / 2 + 10);
    K.quadraticCurveTo(140, h / 2 + len * 0.6, 100, h / 2 + len);
    K.lineTo(-140, h / 2 + len);
    K.quadraticCurveTo(-100, h / 2 + len * 0.6, -120, h / 2 + 10);
    K.closePath();
    K.fillStyle = '#FFFFFF';
    K.fill();
    K.strokeStyle = C.ink;
    K.lineWidth = 3;
    K.stroke();
    for (let i = 0; i < 3; i++) fillRR(K, -90, h / 2 + 34 + i * 30, 120 + 40 * Math.sin(i * 2), 10, 5, '#E6E3DC');
    K.restore();
  }

  // carry-over from workflow one: its session window slides over and folds into the top of the long chat
  function msCarry(T, K, t) {
    const p = clamp((t - S0) / 0.55);
    if (p >= 1) return;
    const src = { x: 80, y: 680, w: 840, h: 640 };
    const dst = { x: CHAT.x + 20, y: CHAT.y + 70, w: CHAT.w - 40, h: 90 };
    const r = morphRect(src, dst, E.inOutCubic(p), 40);
    K.save();
    K.globalAlpha = 1 - clamp((p - 0.7) / 0.3);
    T.save();
    T.globalAlpha = K.globalAlpha;
    wfWindow(T, K, r.x, r.y, r.w, r.h, { title: 'claude · session 1' }, (K, x, y, w, h) => {
      wfPrompt(K, 'fix the login bug', x + 30, y + Math.min(60, h - 10), t, false, 26);
    });
    T.restore();
    K.restore();
  }

  // the job chips row under the chat's title bar: every job mixed into one chat
  function msJobRow(K, x, y, w, t) {
    const jobs = ['REEL', 'BUG', 'EMAIL', 'APP', 'TAXES'];
    let cx = x + 16;
    jobs.forEach((j, i) => {
      const seen = MSGS.some(m => m.tag === j && t >= m.t);
      const f = { font: F.mono, weight: 700, size: 16 };
      const jw = measure(K, j, f) + 24;
      fillRR(K, cx, y + 10, jw, 30, 15, seen ? C.ink : '#F3F1EC');
      text(K, j, cx + jw / 2, y + 31, Object.assign({ color: seen ? '#FFFFFF' : '#B8B1A6' }, f));
      cx += jw + 8;
    });
    line(K, x, y + 50, x + w, y + 50, HAIR, 2);
  }

  // MY MISTAKE tag that swings onto the chat window's top edge
  function msMistakeTag(T, K, t) {
    if (t < T_MIST) return;
    const sw = pendulum(t - T_MIST, 16, 1.2, 1.6) + Math.sin(t * 2) * 1.2;
    X([T, K], 140, -CHAT.h / 2 - 10, clamp(pop(t - T_MIST, 2.4, 0.5), 0, 1.2), sw, () => {
      line(K, 0, 0, 0, 40, C.ink, 4);
      circle(K, 0, 0, 9, C.red, C.ink, 3);
      fillRR(T, -116, 52, 240, 74, 37, C.k45);
      fillRR(K, -124, 44, 240, 74, 37, C.red);
      strokeRR(K, -124, 44, 240, 74, 37, C.ink, 4);
      text(K, 'MY MISTAKE', -4, 94, { font: F.voice, weight: 700, size: 34, color: '#FFFFFF', ls: 1 });
    });
  }

  function msReceiptBox(T, K, t) {
    const a = wfIn(t, T_REREAD + 0.25, 2.0);
    if (a <= 0) return;
    const total = springTo(t, TOTAL, 1.8, 0.55);
    const hot = t >= T_COSTS;
    const shake = ring(t - T_MORE, 5, 8) * 10;
    X([T, K], 840 + (1 - clamp(a)) * 500 + shake, 840, 1, 3 + Math.sin(t * 1.6) * 1.2, () => {
      msTape(T, K, t, 460);
      msRereads(K, t);
      wfReceipt(T, K, t, { rows: ROWS, total, hot, h: 460 });
      msStaple(K, -230 + 6);
      if (t >= T_MORE) {
        const g = clamp(pop(t - T_MORE, 2.6, 0.5), 0, 1.2);
        X([T, K], 0, -300, g, -8, () => {
          fillRR(K, -120, -38, 240, 76, 38, C.ink);
          text(K, '× EVERY REPLY', 0, 12, { font: F.voice, weight: 700, size: 30, color: '#FFFFFF' });
        });
      }
    });
  }

  const focusAt = t => t < T_REREAD ? [360, 700] : t < T_COSTS ? [360, 960] : [840, 980];
  const OUT = S1 - 0.27;
  const MOODS = [['facepalm', T_MIST - 0.05, T_MONTHS + 0.35], ['shock', T_MORE, Math.min(T_MORE + 0.6, OUT)]];

  SC.mistake = {
    label: '// 04 — the mistake',
    cam: t => wfCam(t, S0, S1, ({ x: 0, y: 0, z: 1 + 0.02 * win(t, T_REREAD, S1 - 0.3, 0.6, 0.3) + 0.015 * win(t, T_COSTS, S1 - 0.3, 0.3, 0.3), r: 0 })),
    top: (T, K, t) => wfTracker(T, K, t, false),
    draw(T, K, t) {
      moodFx(T, K, t, MOODS);
      msChat(T, K, t);
      msCarry(T, K, t);
      msReceiptBox(T, K, t);
    },
    guy: t => act(t, mood(t, MOODS, {
      focus: t => focusAt(t),
      faces: [
        [wi(71), wi(78) + 0.3, { smile: -0.3, brow: 0.6, browTilt: 0.5 }],
        [wi(79), wi(83) + 0.3, { smile: -0.5, brow: 0.8 }],
      ],
    })),
  };
})();
