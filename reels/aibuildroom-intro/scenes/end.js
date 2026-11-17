(() => {
  const B = Buildroom;

  function portraitMat(T, K, t, start) {
    const p = P(t, start - 0.12, 0.53, E.outBack);
    const angle = -0.075 + (1 - p) * -0.11;
    B.transform(T, K, 270, 836 - (1 - p) * 210, angle, 1, () => {
      B.paper(T, K, -136, -187, 272, 359, C.paper, 9);
      portrait(K);
      photoBorder(K);
      photoTape(K);
    });
  }

  function portrait(K) {
    const img = IMG.profile;
    if (!img) return;
    K.save();
    K.beginPath();
    K.roundRect(-113, -163, 226, 264, 4);
    K.clip();
    const ratio = 236 / img.width;
    K.drawImage(img, -118, -181, img.width * ratio, img.height * ratio);
    K.restore();
  }

  function photoBorder(K) {
    strokeRR(K, -114, -164, 228, 266, 4, C.ink, 3);
    B.label(K, 'YOUR BUILDER', 0, 147, 27, C.ink, 'center');
  }

  function photoTape(K) {
    K.save();
    K.translate(-13, -181);
    K.rotate(0.1);
    fillRR(K, -54, -18, 108, 42, 3, C.red);
    for (let i = 0; i < 7; i++) {
      const x = -46 + i * 14;
      line(K, x, 14, x + 12, -11, accentA(0.5), 3);
    }
    K.restore();
  }

  function brandPlate(T, K, t, at) {
    const p = P(t, at - 0.12, 0.43, E.outBack);
    const x = 424 + (1 - p) * 444;
    B.paper(T, K, x, 655, 499, 355, C.ink, 15);
    B.bolt(K, x + 428, 715, 0.75);
    B.label(K, 'AI WITH', x + 30, 732, 59, C.paper);
    B.title(K, 'HARSHIT', x + 28, 838, 83, C.paper);
    B.perforation(K, x + 30, 868, 438, C.paper);
    B.label(K, '@aiwithharshit', x + 31, 928, 42, C.paper);
    const w = 436 * P(t, at, 0.42, E.outCubic);
    fillRR(K, x + 30, 953, w, 10, 4, C.red);
  }

  function followControl(T, K, t, at, end) {
    const arrive = P(t, at - 0.15, 0.36, E.outBack);
    if (t < at - 0.15) return;
    const push = Math.sin(Math.PI * P(t, at + 0.2, 0.32)) * 16;
    const x = 422 + (1 - arrive) * 296;
    const y = 1018 + push;
    const following = t > at + 0.38;
    const w = 501;
    B.paper(T, K, x, y, w, 78, following ? C.paper : C.red, 8);
    const value = following ? 'TOOLS • GUIDES • EXPERIMENTS' : 'FOLLOW FOR MORE';
    B.label(K, value, x + w / 2, y + 52, 34, C.ink, 'center');
    if (!following) clickStar(K, t, at, x + w - 51, y + 32, end);
  }

  function clickStar(K, t, at, x, y, end) {
    const age = P(t, at, 0.52);
    if (!age || age >= 1 || t >= end) return;
    for (let i = 0; i < 8; i++) {
      const theta = i * Math.PI / 4;
      const a = 20 + age * 39;
      const b = a + 21 * (1 - age);
      line(K, x + Math.cos(theta) * a, y + Math.sin(theta) * a,
        x + Math.cos(theta) * b, y + Math.sin(theta) * b, C.ink, 5);
    }
  }

  function serviceLine(K, x, y) {
    B.label(K, 'CUSTOM AI AGENTS & AUTOMATION', x, y, 29, C.redD);
  }

  function dmEnvelope(K, t, at, x, y) {
    const p = P(t, at, 0.38, E.outBack);
    const wobble = Math.sin(t * 7) * 0.04;
    K.save();
    K.translate(x, y);
    K.rotate((1 - p) * -0.41 + wobble);
    B.envelope(K, -49, -33, 98, 66, t >= at ? C.red : C.paper);
    K.restore();
  }

  function draftCaret(K, x, y, t) {
    if (Math.floor(t * 6) % 2) line(K, x, y - 35, x, y + 2, C.redD, 4);
  }

  function dmComposer(T, K, t, at, send) {
    const reveal = P(t, at - 0.25, 0.43, E.outBack);
    const confirmed = P(t, send, 0.44, E.outBack);
    const x = 127;
    const y = 1120 + (1 - reveal) * 94;
    const w = 796;
    B.paper(T, K, x, y, w, 204, C.paper, 13);
    serviceLine(K, x + 30, y + 50);
    B.title(K, 'DM me a workflow', x + 30, y + 120, 70);
    const message = t >= at ? '“I want to automate…”' : 'Tell me where your team gets stuck';
    B.body(K, message, x + 32, y + 169, 33);
    if (t > at && t < send) draftCaret(K, x + 362, y + 168, t);
    dmEnvelope(K, t, at, x + w - 85, y + 109 - 9 * confirmed);
  }

  function endCard(T, K, t, [brand, follow, dm, send], start, end) {
    portraitMat(T, K, t, start);
    brandPlate(T, K, t, brand);
    followControl(T, K, t, follow, end);
    dmComposer(T, K, t, dm, send);
  }

  cue(wi(85), 'stamp', -5);
  cue(wi(90), 'tick', -5);
  cue(wi(97), 'pop', -7);
  B.register('end', {
    tag: 'COME BUILD WITH ME',
    title: 'Welcome to Build Mode',
    size: 80,
    number: '07 / 07',
    acts: ['celebrate', 'wave', 'lean', 'thumbs'],
  }, [wi(85), wi(86), wi(90), wi(97)], endCard,
  t => t < wi(90) ? [550, 837] : [491, 1214]);
})();
