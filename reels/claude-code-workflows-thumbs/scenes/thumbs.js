// ═════════════ Claude Code workflows · cover options (render: kit frames <project> 1 --only thA|thB|thC|thD) ═════════════
// Screen-space layout (1080 × 1920). Instagram's grid shows the centre 3:4 (y ≈ 240–1680): headline + face stay inside it.
// None of the covers gives away the rule (which workflow fits which job).
ASSETS.push(['me', 'assets/me_cut.png']);
ASSETS.push(['meSad', 'assets/me_sad_cut.png']);

function thHead(K, lines, y0, size, o = {}) {
  lines.forEach((ln, i) => {
    const y = y0 + i * size * 0.98;
    const parts = ln.split(/(\*[^*]+\*)/).filter(Boolean);
    const f = { font: F.anton, size, ls: 1 };
    const widths = parts.map(p => measure(K, p.replace(/\*/g, ''), f));
    let x = (o.x || 540) - widths.reduce((a, b) => a + b, 0) / 2;
    parts.forEach((p, k) => {
      const hot = p.startsWith('*');
      const s = p.replace(/\*/g, '');
      if (hot) fillRR(K, x - 6, y + size * 0.05, widths[k] + 12, size * 0.09, 6, C.ink);
      text(K, s, x, y, { ...f, align: 'left', color: hot ? C.red : (o.color || C.ink) });
      x += widths[k];
    });
  });
}

function thPhoto(K, key, x, y, w, rot = 0) {
  const im = IMG[key];
  if (!im) return;
  const h = w * im.height / im.width;
  stickerDraw(K, k => { k.save(); k.translate(x + w / 2, y + h / 2); k.rotate(rot * D2R); k.drawImage(im, -w / 2, -h / 2, w, h); k.restore(); }, 14);
}

function thPill(K, str, cx, cy, o = {}) {
  const f = { font: F.voice, size: o.size || 34, ls: 2 };
  const w = measure(K, str, f) + 52, h = (o.size || 34) + 30;
  fillRR(K, cx - w / 2 + 6, cy - h / 2 + 7, w, h, h / 2, C.ink);
  fillRR(K, cx - w / 2, cy - h / 2, w, h, h / 2, o.fill || C.ink);
  if (o.fill && o.fill !== C.ink) strokeRR(K, cx - w / 2, cy - h / 2, w, h, h / 2, C.ink, 3);
  text(K, str, cx, cy + (o.size || 34) * 0.36, { ...f, color: o.color || '#FFFDF9' });
}

function thHandle(K, y, color) {
  text(K, 'AI WITH HARSHIT', 540, y, { font: F.voice, size: 26, color: color || '#8a8076', ls: 4 });
}

const thBase = { noHeadline: t => true, noChrome: true, guy: t => null };

// ── A · THE NUMBER: everything on the $20 plan, never maxed ──
SC.thA = { ...thBase,
  draw: (T, K, t) => {
    X([T, K], 540, 820, 1.25, -4, () => wfPass(T, K, 2, { p: 0.12 }));
  },
  top: (T, K, t) => {
    thHead(K, ['MY WHOLE LIFE ON', 'THE *$20* PLAN'], 330, 128);
    thPill(K, 'JOB · SIDE PROJECTS · INSTAGRAM', 540, 530, { size: 30 });
    stamp(K, T, 'NEVER MAXED', 770, 1080, 1, { size: 72, rot: -8 });
    thPhoto(K, 'me', 190, 1160, 700, 0);
    thHandle(K, 1880);
  } };

// ── B · THE WARNING: the popular workflow burns your week (which one? watch) ──
SC.thB = { ...thBase,
  back: (T, K, t) => { K.fillStyle = WF_DARK; K.fillRect(0, 0, W, H); },
  draw: (T, K, t) => {
    X([T, K], 700, 760, 1.5, 6, () => {
      wfCard(T, K, 2, { num: '?', hot: true, w: 240, h: 330 });
      X([T, K], 0, -150, 1.1, 0, () => wfFlame(T, K, 2.2, 1));
    });
  },
  top: (T, K, t) => {
    thHead(K, ['THIS WORKFLOW', '*BURNS* YOUR WEEK'], 330, 122, { color: '#F3F1EC' });
    thPhoto(K, 'meSad', -40, 980, 720, 2);
    thPill(K, 'AND IT’S THE POPULAR ONE', 680, 1160, { size: 30, fill: '#FFFDF9', color: C.ink });
    thHandle(K, 1880, '#F3F1EC');
  } };

// ── C · THE COUNT: three workflows, face down ──
SC.thC = { ...thBase,
  draw: (T, K, t) => {
    [1, 2, 3].forEach((n, i) => X([T, K], 250 + i * 290, 720, 1.15, (i - 1) * 7, () => wfCard(T, K, 2, { num: n, hot: n === 3, w: 240, h: 330 })));
  },
  top: (T, K, t) => {
    thHead(K, ['3 CLAUDE CODE', '*WORKFLOWS*'], 330, 160);
    thPill(K, 'WHICH ONE FITS YOUR JOB?', 540, 1060, { size: 34, fill: '#FFFDF9', color: C.ink });
    thPhoto(K, 'me', 190, 1150, 700, -2);
    thHandle(K, 1880);
  } };

// ── D · STOP HITTING THE LIMIT: the week strip burning out ──
SC.thD = { ...thBase,
  draw: (T, K, t) => {
    X([T, K], 540, 760, 1.05, -3, () => wfWeek(T, K, 2, i => (i < 3 ? 1 : i === 3 ? 0.6 : 0)));
  },
  top: (T, K, t) => {
    thHead(K, ['STOP HITTING YOUR', 'CLAUDE *LIMIT*'], 330, 124);
    thPhoto(K, 'meSad', 120, 1010, 780, 0);
    stamp(K, T, 'LIMIT HIT', 250, 1040, 1, { size: 64, rot: -10 });
    thPill(K, 'ON THE $20 PLAN', 540, 540, { size: 32 });
    thHandle(K, 1880);
  } };
