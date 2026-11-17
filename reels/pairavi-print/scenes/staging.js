(() => {
  const { opening, workflow, closing, mechanisms, envelope, check, art } = PAIR_ART;
  const { backdrops, caps, dotted, rivet, hatched, caseRail, badgeRail, demoTag, footerRule } = PAIR_DESK;
  const { drawSecondary } = PAIR_PROGRESS;
  const { shape, path } = art;
  const specs = [...opening, ...workflow, ...closing];
  const PAPER_FACE = '#faf0df';
  const STAGE = { x: 95, y: 702, w: 892, h: 427 };
  const VIEWS = {
    '01-stall': { mode: 'feed', title: 'THE UNANSWERED REFUND', rail: 'case', focus: [435, 846], sound: 'stamp' },
    '02-door': { mode: 'slot', title: 'THE FILING WINDOW', rail: 'case', focus: [461, 850], sound: 'thud' },
    '03-prompt': { mode: 'print', title: 'AN OPEN BRIEF', focus: [410, 847], sound: 'type' },
    '04-nogame': { mode: 'across', title: 'WHAT COULD IT BUILD?', focus: [465, 865] },
    '05-reveal': { mode: 'fold', title: 'WHAT IT BUILT', focus: [454, 861], sound: 'shimmer' },
    '06-form': { mode: 'print', title: 'NO HINTS', focus: [458, 857], sound: 'pop' },
    '07-why': { mode: 'fold', title: 'WHY THIS PROBLEM?', rail: 'case', focus: [433, 850] },
    '08-type': { mode: 'feed', title: 'OPEN A CASE', rail: 'steps', focus: [470, 836], sound: 'type' },
    '09-move': { mode: 'feed', title: 'NEXT STEP AND DRAFT', rail: 'steps', focus: [460, 830], sound: 'stamp' },
    '10-clauses': { mode: 'feed', title: 'DATES WITH SOURCES', rail: 'steps', focus: [441, 842], sound: 'click' },
    '11-idea': { mode: 'print', title: 'THE CASE IS STILL OPEN', focus: [409, 866] },
    '12-stamina': { mode: 'print', title: 'THE COST OF FOLLOWING UP', focus: [451, 841], sound: 'click' },
    '13-quit': { mode: 'fold', title: 'HOW A CASE STALLS', focus: [449, 823], sound: 'thud' },
    '14-ladders': { mode: 'across', title: 'FOUR COMPLAINT ROUTES', rail: 'case', focus: [447, 831] },
    '15-phone': { mode: 'slot', title: 'STORED ON THIS DEVICE', focus: [443, 853], sound: 'click' },
    '16-demo': { mode: 'fold', title: 'A STARTER DEMO', focus: [434, 835], sound: 'thud' },
    '17-collab': { mode: 'across', title: 'BUILD IT WITH ME', rail: 'case', focus: [424, 840] },
    '18-think': { mode: 'print', title: 'WHAT DO YOU THINK?', focus: [445, 851] },
  };

  function eventWord(scene, cue, preferred, nth) {
    const firstWord = scene.word;
    const after = PAIR_TIMES.find(x => x.start === scene.end)?.word ?? WORDS.length;
    const matches = [];
    const clean = value => value.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
    const target = clean(cue ?? '');
    for (let i = firstWord; i < after; i++) {
      if (target && clean(WORDS[i].w) === target) matches.push(wi(i));
    }
    return matches[nth ?? 0] ?? lerp(scene.start, scene.end, preferred);
  }

  function beatPlan(scene, spec) {
    const length = scene.end - scene.start;
    const gap = Math.min(0.43, length / (spec.beats.length + 0.7));
    const hold = Math.min(0.64, length * 0.31);
    const transitions = spec.beats.map((beat, i) => {
      if (i === 0) return scene.start;
      const evenly = scene.start + (length - hold) * i / (spec.beats.length - 1);
      const onWord = eventWord(scene, beat.cue, i / spec.beats.length, beat.nth);
      const lead = scene.key === '06-form' && beat.cue === 'India' ? 0.31 : 0.12;
      return Math.min(scene.end - hold, lerp(evenly, onWord - lead, 0.70));
    });
    return transitions.reduce((times, cue, i) => {
      const latest = scene.end - hold - gap * (transitions.length - i - 1);
      times.push(i === 0 ? cue : Math.max(times.at(-1) + gap, Math.min(cue, latest)));
      return times;
    }, []);
  }

  function fields(scene, cues, spec, t) {
    const index = Math.max(0, cues.findLastIndex(time => t >= time));
    const elapsed = t - cues[index];
    const spacing = (cues[index + 1] ?? scene.end) - cues[index];
    const duration = Math.min(0.43, Math.max(0.18, spacing * 0.79));
    const transit = index === 0 ? 1 : P(t, cues[index], duration, E.inOutCubic);
    const p = clamp((t - scene.start) / (scene.end - scene.start));
    const sequence = PAIR_TIMES[10].start - PAIR_TIMES[7].start;
    const routeProgress = spec.rail === 'steps'
      ? clamp((t - PAIR_TIMES[7].start) / sequence)
      : clamp(t / PAIR_END);
    return {
      index, count: cues.length, elapsed, t, transit, progress: p,
      routeProgress, load: Math.sin(Math.PI * transit),
    };
  }

  function fitPrint(K, words, x, y, max, options) {
    if (!words) return;
    const o = { ...options };
    const measured = measure(K, words, o);
    if (measured > max) o.size = Math.max(19, o.size * max / measured);
    text(K, words, x, y, o);
  }

  function titleLine(K, title, s) {
    const x = 98;
    const y = 579;
    const w = Math.min(852, measure(K, title, { font: F.anton, size: 62, ls: -0.6 }));
    const left = x + Math.sin(s.t * 1.1) * 1.6;
    const shadowWidth = w * 0.91;
    fitPrint(K, title, left, y, 883, { font: F.anton, size: 62, ls: -0.6, align: 'left' });
    line(K, left, y + 18, left + shadowWidth, y + 18, C.redD, 4);
    circle(K, left + shadowWidth + 14, y + 18, 4, C.redD);
  }

  function maskArt(K, x, y, w, h) {
    K.beginPath();
    K.rect(x, y, Math.max(0, w), Math.max(0, h));
    K.clip();
  }

  function captureFrame(K, key, crop) {
    const img = IMG[key];
    if (!img?.naturalWidth) return;
    const [sx, sy, sw, sh] = crop;
    const width = Math.min(650, sw * 299 / sh);
    const height = width * sh / sw;
    const x = (688 - width) / 2;
    const y = (335 - height) / 2;
    shape(K, x + 10, y + 11, width, height, 8, '#ab927b', null, 0);
    shape(K, x - 6, y - 6, width + 12, height + 12, 7, '#fffefa', C.ink, 3);
    K.drawImage(img, sx, sy, sw, sh, x, y, width, height);
    rivet(K, x - 12, y - 14, 4);
  }

  const captureIds = {
    'pairavi-real-intake.png': 'pairIntake',
    'pairavi-real-next.png': 'pairNext',
    'pairavi-real-letter.png': 'pairLetter',
  };

  function illustration(K, beat, move, elapsed) {
    if (beat.capture) {
      captureFrame(K, captureIds[beat.capture], beat.crop);
      return;
    }
    if (!move) {
      beat.draw(K, C.ink, C.redD);
      return;
    }
    const blend = P(elapsed, 0.68, 0.18);
    if (blend < 1) {
      K.save();
      K.globalAlpha *= 1 - blend;
      move(K, Math.max(0, elapsed));
      K.restore();
    }
    if (blend > 0) {
      K.save();
      K.globalAlpha *= blend;
      beat.draw(K, C.ink, C.redD);
      K.restore();
    }
  }

  function imagePose(K, beats, actions, i, age, x, y, alpha, rotation = 0, zoom = 1) {
    if (i < 0 || i >= beats.length || alpha <= 0.001) return;
    K.save();
    K.globalAlpha *= alpha;
    K.translate(STAGE.x + STAGE.w / 2 + x, STAGE.y + STAGE.h / 2 + y);
    K.rotate(rotation);
    K.scale(STAGE.w / 688 * zoom, STAGE.h / 335 * zoom);
    K.translate(-344, -167.5);
    illustration(K, beats[i], actions[i], age);
    K.restore();
  }

  function inkRoll(K, s, draw) {
    const p = s.transit;
    const seam = STAGE.w * p;
    if (p >= 0.999) return draw(s.index, 0, 0, 1);
    K.save();
    maskArt(K, STAGE.x + seam, STAGE.y, STAGE.w - seam, STAGE.h);
    draw(s.index - 1, 0, 0, 1);
    K.restore();
    K.save();
    maskArt(K, STAGE.x, STAGE.y, seam, STAGE.h);
    draw(s.index, 0, 0, 1);
    K.restore();
    const x = STAGE.x + seam;
    line(K, x, STAGE.y + 19, x, STAGE.y + STAGE.h - 21, '#ad8b6e', 5);
    circle(K, x, STAGE.y + 13, 9, '#d3b095', C.ink, 2);
  }

  function feedForward(K, s, draw) {
    const p = s.transit;
    K.save();
    maskArt(K, STAGE.x, STAGE.y, STAGE.w, STAGE.h);
    const distance = STAGE.h * 0.86;
    if (p < 1) draw(s.index - 1, 0, distance * p, 1 - p * 0.32);
    draw(s.index, 0, -distance * (1 - p), 0.73 + 0.27 * p);
    K.restore();
    if (s.load > 0.1) {
      const y = STAGE.y + STAGE.h * p;
      dotted(K, STAGE.x + 36, y, STAGE.x + STAGE.w - 36, y, '#a68569', [3, 10]);
    }
  }

  function carryAcross(K, s, draw) {
    const p = s.transit;
    K.save();
    maskArt(K, STAGE.x, STAGE.y, STAGE.w, STAGE.h);
    if (p < 1) draw(s.index - 1, STAGE.w * 0.86 * p, 24 * p, 1 - 0.3 * p, 0.07 * p);
    draw(s.index, -STAGE.w * 0.86 * (1 - p), -24 * (1 - p), 0.7 + 0.3 * p, -0.09 * (1 - p));
    K.restore();
  }

  function liftFold(K, s, draw) {
    const p = s.transit;
    if (p < 1) draw(s.index - 1, 0, -147 * p, (1 - p) ** 1.35, -0.08 * p, 1 - p * 0.12);
    draw(s.index, 0, 61 * (1 - p), p, 0.04 * (1 - p), 0.91 + 0.09 * p);
    if (p < 1 && p > 0) {
      const edge = 56 * s.load;
      const y = STAGE.y + 363 + edge;
      path(K, [[235, y], [419, y + edge], [652, y + edge], [844, y]], '#ad8a70', 3);
    }
  }

  function passSlot(K, s, draw) {
    const p = s.transit;
    const y = STAGE.y + STAGE.h * p;
    K.save();
    maskArt(K, STAGE.x, y, STAGE.w, STAGE.y + STAGE.h - y);
    if (p < 1) draw(s.index - 1, 0, 0, 1);
    K.restore();
    K.save();
    maskArt(K, STAGE.x, STAGE.y, STAGE.w, STAGE.h * p);
    draw(s.index, 0, 43 * (1 - p), 1);
    K.restore();
    if (s.load > 0.15) line(K, STAGE.x + 18, y, STAGE.x + STAGE.w - 19, y, '#8c6952', 6);
  }

  const transitions = {
    print: inkRoll,
    feed: feedForward,
    across: carryAcross,
    fold: liftFold,
    slot: passSlot,
  };

  function statusStamp(T, K, scene, beat, s) {
    const y = 1213;
    const first = scene.key === '01-stall' && s.index === 0;
    const label = beat.title.toUpperCase();
    const width = Math.min(750, measure(K, label, { font: F.voice, size: 39, ls: 0.9 }) + 45);
    hatched(T, 110, y - 41, width, 57, C.k45);
    shape(K, 100, y - 48, width, 57, 6, first ? C.redD : '#f7e9d3', C.ink, 3);
    fitPrint(K, label, 120, y - 7, width - 35, {
      font: F.voice, size: 39, ls: 0.9, align: 'left', color: first ? '#fff6e7' : C.ink,
    });
  }

  function explanatoryNote(K, beat, scene, shown) {
    const copy = scene.key === '02-door' && (shown === 1 || shown === 2)
      ? ['Start at the end of the applicable wait', 'or the bank’s last reply, if later.']
      : [beat.detail];
    copy.forEach((part, i) => {
      fitPrint(K, part, 102, 1267 + i * 39, 782, {
        font: F.grot, size: 36, align: 'left', weight: 750, color: '#4e453c',
      });
    });
    footerRule(K, 1325, 525);
  }

  function rollerJoin(scene, t) {
    const index = PAIR_TIMES.indexOf(scene);
    if (index < 7 || index > 9) return null;
    const length = 0.22;
    const matchesIncoming = index > 7 && t < scene.start + length;
    const matchesOutgoing = index < 9 && t >= scene.end - length;
    if (!matchesIncoming && !matchesOutgoing) return null;
    const a = matchesIncoming ? index - 1 : index;
    const b = a + 1;
    const cut = PAIR_TIMES[b].start;
    return { a, b, p: P(t, cut - length, 2 * length, E.inOutSine) };
  }

  function drawJoinedStrip(K, join) {
    const { a, b, p } = join;
    const outgoing = specs[a].beats;
    const incoming = specs[b].beats;
    const nextMotion = mechanisms[PAIR_TIMES[b].key] || {};
    const distance = STAGE.h * 0.88;
    K.save();
    maskArt(K, STAGE.x, STAGE.y, STAGE.w, STAGE.h);
    imagePose(K, outgoing, {}, outgoing.length - 1, 2, 0, distance * p, 1 - p * 0.21);
    imagePose(K, incoming, nextMotion, 0, p * 0.22, 0, -distance * (1 - p), 0.72 + 0.28 * p);
    K.restore();
  }

  function printedSurround(T, K, scene, s) {
    const panels = {
      '02-door': { y: 620, h: 542, mark: '#e5cab1' },
      '04-nogame': { y: 637, h: 510, mark: '#e2d2b9' },
      '07-why': { y: 626, h: 503, mark: '#dfc8a9' },
      '11-idea': { y: 636, h: 498, mark: '#e7ccb0' },
      '13-quit': { y: 629, h: 511, mark: '#e6d6bd' },
    };
    const panel = panels[scene.key];
    if (!panel) return;
    const { y, h, mark } = panel;
    const drift = 20 * Math.sin(Math.PI * s.progress);
    shape(K, 40 + drift, y + 12, 1000 - 2 * drift, h - 28, 24, mark, null, 0);
    for (const ix of [60 + drift, 1010 - drift]) {
      line(K, ix, y + 56, ix, y + h - 58, '#9a7f69', 3);
      for (const dy of [69, h - 70]) {
        circle(K, ix, y + dy, 6, '#a18369');
      }
    }
  }

  function pageFigure(T, K, spec, scene, view, s, cues) {
    const actions = mechanisms[scene.key] || {};
    const draws = (i, x, y, a, r, z) => {
      const age = s.t - cues[i];
      imagePose(K, spec.beats, actions, i, age, x, y, a, r, z);
    };
    printedSurround(T, K, scene, s);
    const join = rollerJoin(scene, s.t);
    backdrops[scene.key](T, K, join ? { ...s, transit: 0.5, load: 1 } : s);
    if (join) drawJoinedStrip(K, join);
    else transitions[view.mode](K, s, draws);
    if (scene.key === '08-type') demoTag(T, K, s);
    const custom = drawSecondary(T, K, scene, s);
    if (view.rail === 'case' && !['02-door', '14-ladders'].includes(scene.key)) caseRail(T, K, s, view.rail);
    else if (!custom) badgeRail(T, K, s);
  }

  function stepCamera(t, scene, view, cues) {
    const start = scene.start;
    const end = scene.end;
    const progress = P(t, start, end - start);
    const last = cues.findLastIndex(cue => cue <= t);
    const pressure = last <= 0 ? 0 : Math.sin(Math.PI * P(t, cues[last], 0.51));
    const active = Math.sin(progress * Math.PI);
    const down = view.mode === 'feed';
    return {
      x: active * (view.mode === 'across' ? -42 : -13) * (0.34 + 0.66 * progress),
      y: active * (down ? 15 : -9) + pressure * 8,
      z: 1 + active * (down ? 0.052 : 0.072) + pressure * 0.028,
      r: (down ? 0.004 : -0.008) * active * Math.sin(progress * Math.PI * 2),
    };
  }

  function hostAt(t, scene, view) {
    const quiet = scene.key === '16-demo' || scene.key === '18-think';
    const [x, y] = view.focus;
    const look = [x + Math.sin(t * 1.9) * 29, y + Math.sin(t * 1.3) * 18];
    const gesture = quiet ? 'present' : undefined;
    return act(t, {
      focus: () => look,
      pose: gesture,
      faces: quiet ? [[scene.start, scene.end, { smile: 0.17, brow: 0.07 }]] : [],
    });
  }

  function stageCues(scene, view, cues) {
    if (!view.sound) return;
    const i = scene.key === '02-door' ? 3 : scene.key === '01-stall' ? 3 : 1;
    const accent = cues[Math.min(cues.length - 1, i)] + 0.13;
    cue(accent, view.sound, view.sound === 'thud' ? -7 : -11);
  }

  function registerScene(scene, spec, n) {
    const view = VIEWS[scene.key];
    const cues = beatPlan(scene, spec);
    stageCues(scene, view, cues);
    SC[scene.key] = {
      label: '// ' + String(n + 1).padStart(2, '0') + ' — ' + scene.label,
      noHeadline: t => scene.key === '01-stall' && t < 0.08,
      cam: t => stepCamera(t, scene, view, cues),
      guy: t => hostAt(t, scene, view),
      draw(T, K, t) {
        const s = fields(scene, cues, view, t);
        const shown = s.index && s.transit < 0.54 ? s.index - 1 : s.index;
        const beat = spec.beats[shown];
        X([T, K], 0, -78, 1, 0, () => {
          titleLine(K, view.title, s);
          pageFigure(T, K, spec, scene, view, s, cues);
          statusStamp(T, K, scene, beat, { ...s, index: shown });
          explanatoryNote(K, beat, scene, shown);
        });
      },
    };
  }

  function messageSheet(T, K, t, start, sent) {
    const x = 96;
    const y = 684;
    const w = 875;
    const h = 242;
    hatched(T, x + 14, y + 15, w, h, C.k45);
    shape(K, x, y, w, h, 16, PAPER_FACE, C.ink, 5);
    line(K, x + 28, y + 66, x + w - 29, y + 66, '#aa9176', 3);
    caps(K, 'COMMENT ON THIS REEL', x + 28, y + 47, { size: 31 });
    const demo = 'I’d try this';
    const typed = Math.floor(P(t, start, 0.52) * demo.length);
    const textY = y + 145;
    const shown = typed ? demo.slice(0, typed) : 'Add a comment…';
    const posted = t >= sent;
    circle(K, x + 60, textY - 15, 20, posted ? C.redD : '#bf9f82');
    fitPrint(K, shown, x + 102, textY, 560, {
      font: F.grot, size: 43, weight: 800, align: 'left', color: typed ? C.ink : '#726355',
    });
    shape(K, x + w - 154, y + 102, 120, 64, 11, posted ? '#d6c9b2' : C.redD, C.ink, 3);
    caps(K, posted ? 'SENT' : 'POST', x + w - 94, y + 143, {
      color: posted ? C.ink : '#fff8e9', size: 29, align: 'center',
    });
    caps(K, 'ANY COMMENT WORKS', x + 28, y + 215, { color: C.redD, size: 29 });
  }

  function githubReply(T, K, t, sent, link) {
    const y = 1052;
    const p = P(t, sent, 0.78, E.inOutCubic);
    const x = 161 + 409 * p;
    const landed = P(t, link, 0.5, E.outCubic);
    const points = [[122, 1014], [227, 1014], [227, 1055], [776, 1055]];
    path(T, points, C.k30, 16);
    path(K, points, '#a58a6f', 4);
    if (p > 0) {
      line(K, 228, 1055, Math.max(228, x), 1055, C.redD, 6);
    }
    K.save();
    K.translate(x, y + (1 - p) * 48 - 38 * Math.sin(p * Math.PI));
    K.rotate(-0.1 * Math.sin(p * Math.PI));
    envelope(K, -57, -38, 114, 71, { color: '#ffefd4' });
    K.restore();
    if (landed <= 0) return;
    const w = 547;
    const rectX = 371;
    const rectY = 1101 + (1 - landed) * 33;
    K.save();
    K.globalAlpha *= landed;
    shape(K, rectX, rectY, w, 108, 13, PAPER_FACE, C.ink, 4);
    caps(K, 'GITHUB LINK', rectX + 25, rectY + 45, { color: C.redD, size: 28 });
    text(K, 'goyalharshit79/pairavi', rectX + 24, rectY + 81, {
      font: F.grot, size: 34, weight: 800, align: 'left', color: C.ink,
    });
    check(K, rectX + w - 44, rectY + 48, 30, C.redD);
    K.restore();
  }

  function ctaMarks(K, t, start, comment, link) {
    const end = PAIR_END;
    const width = 562;
    const p = P(t, start, end - start, E.inOutSine);
    dotted(K, 110, 1325, 110 + width, 1325, '#ad9274', [4, 13]);
    if (p > 0.005) line(K, 110, 1325, 110 + p * width, 1325, C.redD, 5);
    const text = t >= link ? 'LINK BY DM' : t >= comment ? 'OPEN TO ANY REPLY' : 'SHARE YOUR TAKE';
    caps(K, text, 110, 1379, { size: 27, color: C.ink });
  }

  function registerAsk(scene) {
    const comment = eventWord(scene, 'comment', 0.20);
    const sent = eventWord(scene, 'send', 0.40);
    const link = eventWord(scene, 'GitHub', 0.60);
    cue(sent, 'click', -14);
    cue(link, 'pop', -16);
    SC[scene.key] = {
      label: '// 19 — THE GITHUB LINK',
      guy: t => act(t, {
        focus: () => [475, t < sent ? 822 : 1037],
        pose: 'present',
        gestures: false,
        jab: false,
        faces: [[scene.start, scene.end, { smile: 0.2, brow: 0.04 }]],
      }),
      draw(T, K, t) {
        X([T, K], 0, -78, 1, 0, () => {
          titleLine(K, 'LEAVE ANY COMMENT', { t });
          messageSheet(T, K, t, comment, sent);
          githubReply(T, K, t, sent, link);
          ctaMarks(K, t, scene.start, comment, link);
        });
      },
    };
  }

  for (const [i, scene] of PAIR_TIMES.entries()) {
    if (scene.key === '19-ask') registerAsk(scene);
    else registerScene(scene, specs[i], i);
  }
})();
