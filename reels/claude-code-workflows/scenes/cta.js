// ═════════════ 10 · CTA  [cta → end] ═════════════
// "Comment WORKFLOW and I'll send you my cheat sheet, with the exact commands for each one."
// Beats: the wipe clears on a comment sheet rising under the captions · "Comment" the composer focuses ·
//   "WORKFLOW" the keyword types in and posts, a big WORKFLOW pill slams (the one kick) · "send" a DM bubble springs out of the
//   presenter · "cheat sheet" the CHEAT SHEET booklet slides out of the DM and fans open: three pages, one per workflow ·
//   "commands" each page's command line types in · last beat: thumbs-up + wink, held while the pages breathe.
// The booklet is the real deliverable (the PDF in the DM), drawn with the same three workflow cards the reel used.
(() => {
  const S0 = CUT_CTA, S1 = DUR_END();
  const kwI = wordIndex(KEYWORD, S0 - 0.2);
  const T_TYPE = kwI >= 0 ? WORDS[kwI].s - 0.05 : S0 + 0.45;
  const T_SEND = Math.max(T_TYPE + KEYWORD.length / 16 + 0.1, kwI >= 0 ? WORDS[kwI].e + 0.06 : T_TYPE + 0.6);
  const T_DM = Math.max(T_SEND + 0.45, cueAny(['send'], T_SEND, T_SEND + 0.6));
  const T_SHEET = Math.max(T_DM + 0.4, cueAny(['cheat'], T_DM, T_DM + 0.5));
  const T_CMD = Math.max(T_SHEET + 0.5, cueAny(['commands'], T_SHEET, T_SHEET + 0.8));
  const T_THUMB = Math.max(T_CMD + 0.5, VO_END - 0.45);
  const SHEET = { x: 90, y: 540, w: 900 };
  const BIG = { x: 540, y: 1000 };
  const BOOK = { x: 400, y: 1080 };
  const PAGES = [
    { n: '01', title: 'ONE SESSION', cmd: 'shift+tab', glyph: 1 },
    { n: '02', title: 'SEPARATE SESSIONS', cmd: '/clear', glyph: 2 },
    { n: '03', title: 'WORKERS', cmd: 'model: haiku', glyph: 3 },
  ];
  const REPLIES = [0, 1, 2, 3].map(k => T_SEND + 0.35 + k * 0.3);

  cue(T_TYPE, 'type', -8);
  cue(T_SEND, 'click', 0);
  cue(T_SEND + 0.05, 'pop', -2);
  cue(T_DM, 'pop', -4);
  cue(T_SHEET, 'swoosh', -6);
  cue(T_CMD, 'type', -10);
  cue(T_THUMB, 'shimmer', -6);
  kick(T_SEND + 0.04, 0.6, 0.45);
  kick(T_SHEET + 0.1, 0.45, 0.3);

  const sheetY = t => SHEET.y + (1 - clamp(pop(t - S0 - 0.08, 2.0, 0.64), 0, 1.2)) * 1300;
  const bookOut = t => clamp(pop(t - T_SHEET, 1.9, 0.62), 0, 1.1);
  const fan = t => wfGlide(t, [[0, 0], [T_SHEET + 0.35, 1]]);

  // one page of the cheat sheet
  function ctPage(T, K, t, pg, i) {
    const w = 250, h = 330;
    fillRR(T, -w / 2 + 10, -h / 2 + 12, w, h, 14, C.k45);
    fillRR(K, -w / 2, -h / 2, w, h, 14, '#FFFFFF');
    strokeRR(K, -w / 2, -h / 2, w, h, 14, C.ink, 4);
    fillRR(K, -w / 2, -h / 2, w, 70, 14, C.ink);
    fillRR(K, -w / 2, -h / 2 + 50, w, 20, 0, C.ink);
    text(K, pg.n, -w / 2 + 24, -h / 2 + 50, { font: F.anton, weight: 800, size: 42, color: C.red, align: 'left' });
    wfMono(K, 'WORKFLOW', w / 2 - 20, -h / 2 + 44, 16, '#FFFFFF', 'right');
    ctDiagram(K, pg.glyph, 0, -h / 2 + 128, t);
    const f = { font: F.voice, weight: 700, size: pg.title.length > 12 ? 24 : 30, color: C.ink };
    text(K, pg.title, 0, -h / 2 + 200, f);
    ctCmd(K, t, pg, i, -w / 2 + 18, -h / 2 + 240, w - 36);
    for (let k = 0; k < 2; k++) fillRR(K, -w / 2 + 24, h / 2 - 50 + k * 20, (w - 48) * (k ? 0.6 : 0.9), 9, 4, '#E6E3DC');
    ctPageFoot(K, w, h, i);
  }

  // a tiny drawing of the workflow on each page
  function ctDiagram(K, kind, x, y, t) {
    if (kind === 1) ctDiaOne(K, x, y, t);
    if (kind === 2) ctDiaTwo(K, x, y, t);
    if (kind === 3) ctDiaTree(K, x, y, t);
  }

  function ctMiniWin(K, x, y, w, h, hot) {
    fillRR(K, x, y, w, h, 6, '#FFFFFF');
    strokeRR(K, x, y, w, h, 6, C.ink, 3);
    fillRR(K, x, y, w, 12, 6, hot ? C.red : '#E6E3DC');
    fillRR(K, x + 8, y + 22, w * 0.6, 5, 2, '#CFCBC2');
    fillRR(K, x + 8, y + 32, w * 0.4, 5, 2, '#CFCBC2');
  }

  function ctDiaOne(K, x, y, t) {
    ctMiniWin(K, x - 50, y - 34, 100, 68, true);
    check(K, x + 34, y + 20, 18, 1, C.red, 4);
  }

  function ctDiaTwo(K, x, y, t) {
    ctMiniWin(K, x - 78, y - 34, 70, 60, true);
    ctMiniWin(K, x + 8, y - 26, 70, 60, false);
  }

  function ctDiaTree(K, x, y, t) {
    fillRR(K, x - 16, y - 40, 32, 28, 8, C.red);
    [-44, 0, 44].forEach((dx, i) => {
      line(K, x, y - 12, x + dx, y + 16, C.ink, 3);
      fillRR(K, x + dx - 13, y + 14, 26, 24, 7, '#FFFFFF');
      strokeRR(K, x + dx - 13, y + 14, 26, 24, 7, C.ink, 3);
    });
  }

  // page number and a folded corner
  function ctPageFoot(K, w, h, i) {
    wfMono(K, 'p.' + (2 + i * 2), w / 2 - 20, h / 2 - 14, 14, '#B8B1A6', 'right');
    K.beginPath();
    K.moveTo(w / 2, h / 2 - 34);
    K.lineTo(w / 2 - 34, h / 2);
    K.lineTo(w / 2 - 34, h / 2 - 34);
    K.closePath();
    K.fillStyle = '#E6E3DC';
    K.fill();
    K.strokeStyle = C.ink;
    K.lineWidth = 2;
    K.stroke();
  }

  // a page's command line, typed in on "commands"
  function ctCmd(K, t, pg, i, x, y, w) {
    fillRR(K, x, y, w, 46, 10, WF_DARK);
    const s = typedStr(pg.cmd, t, T_CMD + i * 0.15, 18);
    text(K, '$', x + 14, y + 31, { font: F.mono, weight: 700, size: 20, color: C.red, align: 'left' });
    text(K, s, x + 36, y + 31, { font: F.mono, weight: 700, size: 20, color: '#F3F1EC', align: 'left' });
  }

  // a ribbon bookmark hanging from the middle page
  function ctRibbon(K, t) {
    const sw = Math.sin(t * 2.2) * 4;
    K.beginPath();
    K.moveTo(60, 160);
    K.lineTo(84, 160);
    K.lineTo(84 + sw, 230);
    K.lineTo(72 + sw, 218);
    K.lineTo(60 + sw, 230);
    K.closePath();
    K.fillStyle = C.red;
    K.fill();
  }

  // the booklet cover (on top until it fans open)
  function ctCover(T, K, t) {
    const w = 270, h = 350;
    fillRR(T, -w / 2 + 12, -h / 2 + 14, w, h, 16, C.k45);
    fillRR(K, -w / 2, -h / 2, w, h, 16, C.red);
    strokeRR(K, -w / 2, -h / 2, w, h, 16, C.ink, 4);
    wfMono(K, 'PDF · 8 PAGES', 0, -h / 2 + 50, 18, '#FFFFFF', 'center');
    text(K, 'CHEAT', 0, -20, { font: F.anton, weight: 800, size: 78, color: '#FFFFFF' });
    text(K, 'SHEET', 0, 54, { font: F.anton, weight: 800, size: 78, color: C.ink });
    wfMono(K, 'CLAUDE CODE WORKFLOWS', 0, h / 2 - 40, 16, '#FFFFFF', 'center');
  }

  function ctBook(T, K, t) {
    if (t < T_SHEET - 0.02) return;
    const a = bookOut(t), f = fan(t);
    const x = lerp(PRESENTER_DOCK.x - 160, BOOK.x, clamp(a)), y = lerp(1500, BOOK.y, clamp(a));
    X([T, K], x, y, lerp(0.2, 1, clamp(a)) * 0.92, Math.sin(t * 1.3) * 1.2, () => {
      PAGES.forEach((pg, i) => {
        const k = i - 1;
        X([T, K], k * 190 * f + 40 * f, -20 * f * (1 - Math.abs(k)), 1, k * 9 * f + Math.sin(t * 1.6 + i) * f, () => ctPage(T, K, t, pg, i));
      });
      if (f > 0.9) X([K], 40, -20, 1, 0, () => ctRibbon(K, t));
      if (f < 0.98) X([T, K], 0, 0, 1, -4 * (1 - f), () => {
        K.save();
        K.globalAlpha = 1 - f;
        T.save();
        T.globalAlpha = 1 - f;
        ctCover(T, K, t);
        T.restore();
        K.restore();
      });
    });
  }

  // a little PDF file chip under the DM text
  function ctPdfIcon(K, x, y, t) {
    if (t < T_DM + 0.4) return;
    const a = clamp(pop(t - T_DM - 0.4, 2.4, 0.6), 0, 1.1);
    X([K], x, y, a, 0, () => {
      fillRR(K, 0, -18, 210, 40, 10, '#FFFFFF');
      strokeRR(K, 0, -18, 210, 40, 10, C.ink, 2);
      fillRR(K, 8, -12, 40, 28, 4, C.red);
      text(K, 'PDF', 28, 7, { font: F.mono, weight: 700, size: 13, color: '#FFFFFF' });
      text(K, 'cheat-sheet.pdf', 58, 8, { font: F.mono, weight: 700, size: 15, color: C.ink, align: 'left' });
    });
  }

  // the posted keyword, big
  function ctBig(T, K, t) {
    if (t < T_SEND) return;
    const s = clamp(pop(t - T_SEND - 0.02, 2.6, 0.5), 0, 1.25), f = { font: F.grot, weight: 800, size: 120, ls: -2 };
    const shrink = wfGlide(t, [[0, 0], [T_SHEET, 1]]);
    impact(T, K, BIG.x, BIG.y, t - T_SEND - 0.06, 1.1, 6);
    X([T, K], lerp(BIG.x, 760, shrink), lerp(BIG.y, 820, shrink), lerp(0.35, 1, clamp(s)) * lerp(1, 0.55, shrink), lerp(-9, -3, clamp(s)), () => {
      const w = measure(K, KEYWORD, f) + 120;
      fillRR(T, -w / 2 + 18, -76, w, 184, 92, C.k60);
      fillRR(K, -w / 2, -92, w, 184, 92, C.red);
      text(K, KEYWORD, 0, 44, Object.assign({}, f, { color: '#FFFFFF' }));
    });
  }

  // the DM bubble out of the presenter
  function ctDM(T, K, t) {
    if (t < T_DM) return;
    const a = pop(t - T_DM, 2.2, 0.58), q = clamp(a);
    const away = wfGlide(t, [[0, 0], [T_SHEET, 1]]);
    X([T, K], lerp(PRESENTER_DOCK.x - 100, 420, a), lerp(1500, 1330 - 30 * away, a), lerp(0.15, 0.9, a), lerp(10, 0, q), () => {
      const h = dmBubble(T, K, -280, -60, [{ txt: uiText('sentLink'), t0: T_DM + 0.12 }], { t, w: 560, title: uiText('newMessage') });
      ctPdfIcon(K, -240, -60 + h + 26, t);
      const cp = pop(t - T_DM - 0.5, 3, 0.45);
      if (cp > 0) X([K], 230, -60 + h / 2 + 10, cp, 0, () => {
        circle(K, 0, 0, 24, C.red);
        check(K, 1, 1, 28, clamp((t - T_DM - 0.52) / 0.2), '#FFFFFF', 7);
      });
    });
  }

  const MOODS = [['celebrate', T_SEND + 0.02, T_DM - 0.06]];

  SC.cta = {
    label: '// 10 — get the cheat sheet',
    readout: t => ({ k: uiText('comments'), v: KEYWORD, hot: t >= T_SEND }),
    cam: t => wfCam(t, S0, S1 + 1, { z: 1 + 0.03 * win(t, T_TYPE - 0.2, T_SEND + 0.3, 0.4, 0.5) + 0.004 * Math.max(0, t - T_SEND), y: -12 * win(t, T_SEND, S1 + 1, 0.4, 0.1) }, 0.5),
    draw(T, K, t) {
      moodFx(T, K, t, MOODS);
      const sy = sheetY(t);
      const lift = wfGlide(t, [[0, 0], [T_SHEET, 1]]);
      X([T, K], 0, -lift * 60, 1, 0, () => commentSheet(T, K, SHEET.x, sy, { t, w: SHEET.w, keyword: KEYWORD, tType: T_TYPE, tSend: T_SEND, replies: REPLIES }));
      ctBig(T, K, t);
      ctBook(T, K, t);
      ctDM(T, K, t);
    },
    guy: t => act(t, mood(t, MOODS, {
      focus: [[S0 + 0.2, T_SEND + 0.1, SHEET.x + 300, t => sheetY(t) + 380], [T_SEND + 0.1, T_SHEET - 0.05, BIG.x - 120, BIG.y - 40], [T_SHEET, S1 + 1, BOOK.x, BOOK.y - 60]],
      beats: [[T_DM, T_THUMB - 0.1, 'R', 'hold'], [T_THUMB, S1 + 1, 'R', 'thumb']],
      faces: [[T_DM, T_THUMB, { smile: 0.9, brow: 0.5 }], [T_THUMB, S1 + 1, { smile: 0.95 }], [T_THUMB + 0.14, S1 + 1, { wink: 1 }]],
      gestures: false,
    })),
  };
})();
