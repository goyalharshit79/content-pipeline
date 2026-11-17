// ───────────────────────── captions: kinetic headline built word by word from the voice ─────────────────────────
// Look (content-pipeline): Anton, UPPERCASE, 80 px, ink, CENTRED on x 540, first baseline y 330, wrap 840 px, line height ~1.16.
// Emphasised words sit on an accent "tape" block (tilted -1.6°, wipes on left → right) in paper-coloured type, with a small
// spring pop when they land. reel.json captions.align "left" gives a left-aligned block at captions.x; captions.upper false keeps case.
// Timing: each word appears 0.15 s BEFORE it is spoken (0.07 s fade + 18 px drop-in); the old phrase fades 0.2 s and lifts 40 px
// when the next phrase starts. A phrase never crosses a scene cut.
// PHRASES (optional, set in timeline.js): [[firstWordIdx, lastWordIdx, [emphasised word idxs], {size, maxW, swap: {idx: 'text'}}], ...]
// If PHRASES is null the engine phrases automatically (punctuation, pauses, ≤ 6 words, scene cuts) and emphasises words from
// reel.json captions.emphasize (or, failing that, numbers and the strongest content word of each phrase). Stop words and the
// "comment" words come from reel.json "language" (core/words.js LEX); an unknown language uses the word-length heuristic only.
let PHRASES = null, PHRASE_LIST = [], EMPH_TIMES = [];
const CAP = { size: 80, maxW: 840, x: 130, y: 330, lead: 0.15, maxWords: 6, color: null, emphasis: null, align: 'center', upper: true };

function autoPhrases(cuts) {
  const em = new Set(((REEL.captions && REEL.captions.emphasize) || []).map(norm));
  const kw = REEL.cta && REEL.cta.keyword ? norm(REEL.cta.keyword) : null;     // the CTA keyword is always emphasised
  const out = [];
  let i0 = 0;
  const cutBefore = i => cuts.some(c => WORDS[i].s >= c - 0.02 && WORDS[i - 1].s < c - 0.02);
  for (let i = 0; i < WORDS.length; i++) {
    const w = WORDS[i].w, n = i - i0 + 1, last = i === WORDS.length - 1;
    let toEnd = 0; for (let k = i + 1; k < WORDS.length && k <= i + 3; k++) { toEnd++; if (/[.?!,;:]["”)]*$/.test(WORDS[k].w)) break; if (k === i + 3) toEnd = 9; }
    const full = n >= CAP.maxWords && !(toEnd <= 2 && n < CAP.maxWords + 2);   // never strand a 1-2 word tail ("a week.")
    const stop = /[.?!:;]["”)]*$/.test(w) || (/,$/.test(w) && n >= 3) || full || last
      || (WORDS[i + 1] && WORDS[i + 1].s - WORDS[i].e > 0.35) || (WORDS[i + 1] && cutBefore(i + 1));
    if (!stop) continue;
    // never leave a dangling 1-word phrase if the next sentence continues it (merge tiny tails into the next phrase)
    out.push([i0, i, []]); i0 = i + 1;
  }
  for (const p of out) {
    const idx = []; for (let i = p[0]; i <= p[1]; i++) idx.push(i);
    // the CTA keyword: when spoken in CAPS (any cased script) or within 3 words after a "comment" word of the reel's language
    const caps = w => { const c = w.replace(/[^\p{L}\p{N}]/gu, ''); return c.length >= 2 && c === c.toUpperCase() && c !== c.toLowerCase(); };
    const afterComment = i => { for (let k = Math.max(0, i - 3); k < i; k++) if (isCommentWord(WORDS[k].w)) return true; return false; };
    let pick = idx.filter(i => em.has(norm(WORDS[i].w)) || (kw && norm(WORDS[i].w) === kw && (caps(WORDS[i].w) || afterComment(i))));
    if (!pick.length && !em.size) {
      const nums = idx.filter(i => /\d/.test(WORDS[i].w));
      if (nums.length) pick = nums.slice(0, 1);
      else {
        const cand = idx.filter(i => !isStopWord(WORDS[i].w) && norm(WORDS[i].w).replace(/'/g, '').length >= 4);
        cand.sort((a, b) => (norm(WORDS[b].w).length + (b - p[0]) * 0.8) - (norm(WORDS[a].w).length + (a - p[0]) * 0.8));
        if (cand.length && idx.length >= 2) pick = cand.slice(0, 1);
      }
    }
    p[2] = pick;
  }
  return out;
}

let HL = null;
function layoutPhrases() {
  HL = PHRASE_LIST.map((p, n) => {
    const o = p.o || {};
    const size = o.size || CAP.size, maxW = o.maxW || CAP.maxW;
    const words = [];
    for (let i = p.i0; i <= p.i1; i++) {
      const w = WORDS[i]; if (!w) continue;
      const em = p.em.includes(i);
      const disp = (o.swap && o.swap[i] !== undefined) ? o.swap[i] : w.w.replace(/["“”]/g, '');
      if (!disp) continue;
      let shown = CAP.upper && o.upper !== false ? disp.toLocaleUpperCase(REEL.language || undefined) : disp;
      if (em) shown = shown.replace(/[,;:]+$/, '');            // a taped word never carries a trailing comma
      const f = { font: F.anton, weight: 400, size, ls: size * 0.01 };
      words.push({ ...w, disp: shown, em, f, wd: measure(K, shown, f) });
    }
    const pad = size * 0.16, sp = size * 0.24, lh = size * 1.02 + pad * 0.9;
    let x = 0, line = 0;
    for (const w of words) { const ww = w.wd + (w.em ? pad * 2 : 0); if (x > 0 && x + ww > maxW) { x = 0; line++; } w.x = x + (w.em ? pad : 0); w.line = line; x += ww + sp; }
    // right-to-left scripts (Arabic, Hebrew, Persian, Urdu): same line breaks, words placed from the right edge leftwards
    if (words.some(w => /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/.test(w.disp))) for (const w of words) w.x = maxW - w.x - w.wd;
    // centring: each line shifts by half its free width (align 'left' keeps the block flush at x)
    const lineW = []; for (const w of words) lineW[w.line] = Math.max(lineW[w.line] || 0, w.x + w.wd + (w.em ? pad : 0));
    const center = (o.align || CAP.align) !== 'left';
    for (const w of words) w.cx = center ? (maxW - lineW[w.line]) / 2 : 0;
    return { words, lines: line + 1, lh, size, pad, center, maxW, s: p.s, end: p.end, o };
  });
}
function headline(ctx, t, sc) {
  if (REEL.captions === false || !PHRASE_LIST.length) return;
  if (!HL) layoutPhrases();
  if (sc.noHeadline && sc.noHeadline(t)) return;
  let ph = null;                                  // newest phrase that has started wins
  for (const p of HL) if (t >= p.s - CAP.lead && t < p.end + 0.2 && sceneAt(p.s + 0.12) === sc) ph = p;
  if (!ph || ph.s < sc.start - 0.12) return;      // never let a phrase from the previous scene bleed across a cut
  const ex = clamp((t - ph.end) / 0.2);
  const base = sc.hl ? sc.hl(t) || {} : {};
  const x0 = base.x ?? (ph.center ? (W - ph.maxW) / 2 : CAP.x), y0 = base.y ?? CAP.y;
  const col = base.color || CAP.color || C.ink, emc = base.em || CAP.emphasis || C.red;
  const onTape = base.emText || (emc === C.paper ? C.ink : C.paper);
  ctx.save(); ctx.globalAlpha = (base.alpha ?? 1) * (1 - E.inCubic(ex));
  for (const w of ph.words) {
    const dt = t - w.s + CAP.lead;                // lead the voice slightly so the word is readable as it's spoken
    if (dt < 0) continue;
    const a = clamp(dt / 0.07), drop = (1 - E.outCubic(clamp(dt / 0.18))) * -18;
    const bx = x0 + w.cx + w.x, by = y0 + w.line * ph.lh + drop - ex * 40;
    ctx.save(); ctx.globalAlpha *= a;
    if (w.em) {                                   // the accent tape: wipes on left → right over 0.14 s, then a small spring pop
      // content-pipeline key word: the word itself turns accent and a thick marker stroke swipes in UNDER it (left → right, 0.16 s)
      const p = E.outCubic(clamp(dt / 0.16)), s = 1 + ring(dt - 0.08, 2.4, 6) * 0.06, mh = ph.size * 0.16;
      ctx.translate(bx + w.wd / 2, by - ph.size * 0.36); ctx.scale(s, s);
      fillRR(ctx, -w.wd / 2 - ph.pad * 0.3, ph.size * 0.44, (w.wd + ph.pad * 0.6) * p, mh, mh / 2, C.ink);
      text(ctx, w.disp, -w.wd / 2, ph.size * 0.36, Object.assign({}, w.f, { align: 'left', color: emc }));
    } else {
      ctx.translate(bx, by);
      text(ctx, w.disp, 0, 0, Object.assign({}, w.f, { align: 'left', color: col }));
    }
    ctx.restore();
  }
  ctx.restore();
}
// the phrase on screen at t: { n, i0, i1, s, end, em }
function phraseAt(t) { let r = null; for (const p of PHRASE_LIST) if (t >= p.s - 0.15) r = p; return r && t < r.end + 0.2 ? r : r; }
// bottom of the caption block (canvas y) for the phrase at t - place hero objects below this
function captionBottom(t) { if (!HL) layoutPhrases(); let ph = null; for (const p of HL) if (t >= p.s - 0.15) ph = p; return ph ? CAP.y + (ph.lines - 1) * ph.lh + ph.size * 0.3 : CAP.y; }
