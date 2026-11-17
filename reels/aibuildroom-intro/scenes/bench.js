const Buildroom = (() => {
  const left = 96;
  const right = 974;
  const width = right - left;
  const center = (left + right) / 2;

  function title(K, value, x, y, size = 83, color = C.ink, align = 'left') {
    text(K, value, x, y, { font: F.anton, size, color, align });
  }

  function label(K, value, x, y, size = 33, color = C.ink, align = 'left') {
    text(K, value, x, y, { font: F.voice, size, color, align, ls: 1.1 });
  }

  function body(K, value, x, y, size = 38, color = C.ink) {
    text(K, value, x, y, { font: F.grot, size, color, align: 'left' });
  }

  function paper(T, K, x, y, w, h, fill = CARD, radius = 15) {
    fillRR(T, x + 16, y + 17, w, h, radius, C.k45);
    fillRR(K, x, y, w, h, radius, fill);
    strokeRR(K, x, y, w, h, radius, C.ink, 4);
  }

  function shape(K, points, fill, stroke = C.ink, weight = 4) {
    K.beginPath();
    K.moveTo(...points[0]);
    for (const point of points.slice(1)) K.lineTo(...point);
    K.closePath();
    K.fillStyle = fill;
    K.fill();
    if (stroke) {
      K.lineWidth = weight;
      K.strokeStyle = stroke;
      K.lineJoin = 'round';
      K.stroke();
    }
  }

  function transform(T, K, x, y, angle, scale, draw) {
    for (const layer of [T, K]) {
      layer.save();
      layer.translate(x, y);
      layer.rotate(angle);
      layer.scale(scale, scale);
    }
    draw();
    K.restore();
    T.restore();
  }

  function appear(T, K, t, start, { x = 0, y = 90, angle = 0, scale = 1, duration = 0.36 } = {}, draw) {
    if (t < start) return;
    const p = P(t, start, duration, E.outBack);
    transform(T, K, x * (1 - p), y * (1 - p), angle * (1 - p), lerp(scale, 1, p), draw);
  }

  function screw(K, x, y, radius, t = 0) {
    circle(K, x, y, radius, C.ink);
    const offsetX = Math.cos(t) * radius * 0.65;
    const offsetY = Math.sin(t) * radius * 0.65;
    line(K, x - offsetX, y - offsetY, x + offsetX, y + offsetY, C.paper, 3);
  }

  function bolt(K, x, y, scale, color = C.red) {
    const contour = [[0, -39], [-24, 6], [-3, 6], [-13, 40], [28, -10], [5, -10]];
    const points = contour.map(([px, py]) => [x + px * scale, y + py * scale]);
    shape(K, points, color, C.ink, 3);
  }

  function checkMark(K, x, y, scale, progress = 1, color = C.ink) {
    const a = Math.min(1, progress * 2);
    const b = Math.max(0, (progress - 0.5) * 2);
    if (a > 0) line(K, x, y, x + 22 * scale * a, y + 19 * scale * a, color, 7 * scale);
    if (b > 0) line(K, x + 22 * scale, y + 19 * scale, x + (22 + 38 * b) * scale, y + (19 - 52 * b) * scale, color, 7 * scale);
  }

  function arrow(K, x, y, length, direction = 1, color = C.ink) {
    const end = x + length * direction;
    line(K, x, y, end, y, color, 6);
    line(K, end, y, end - 16 * direction, y - 14, color, 6);
    line(K, end, y, end - 16 * direction, y + 14, color, 6);
  }

  function envelope(K, x, y, w, h, fill = C.paper, outline = C.ink) {
    fillRR(K, x, y, w, h, 8, fill);
    strokeRR(K, x, y, w, h, 8, outline, 4);
    line(K, x + 4, y + 7, x + w / 2, y + h * 0.61, outline, 3);
    line(K, x + w - 4, y + 7, x + w / 2, y + h * 0.61, outline, 3);
    line(K, x + 5, y + h - 7, x + w * 0.34, y + h * 0.45, outline, 3);
    line(K, x + w - 5, y + h - 7, x + w * 0.66, y + h * 0.45, outline, 3);
  }

  function perforation(K, x, y, length, ink = C.ink) {
    K.save();
    K.setLineDash([8, 9]);
    line(K, x, y, x + length, y, ink, 3);
    K.restore();
  }

  function ruler(T, K, t, start, end) {
    const y = 1350;
    const progress = P(t, start, end - start);
    line(T, left, y, right, y, C.k45, 3);
    for (let i = 0; i <= 40; i++) {
      const x = left + i * width / 40;
      const major = i % 5 === 0;
      line(T, x, y, x, y + (major ? 23 : 10), C.k65, 3);
    }
    const marker = lerp(left, right, progress);
    shape(K, [[marker - 11, y - 12], [marker + 11, y - 12], [marker, y + 5]], C.red, null);
  }

  function heading(K, tag, headline, number, size = 84) {
    label(K, tag, left, 495, 33, C.redD);
    label(K, number, right, 495, 33, C.ink, 'right');
    title(K, headline, left, 574, size);
    line(K, left, 602, right, 602, C.ink, 4);
  }

  function strip(T, K, x, y, w, header, message, accent = false) {
    paper(T, K, x, y, w, 120, accent ? C.red : C.ink, 10);
    const ink = accent ? C.ink : C.paper;
    label(K, header, x + 26, y + 42, 28, ink);
    title(K, message, x + 26, y + 92, 55, ink);
  }

  function segment(id) {
    const index = INTRO_CUTS.findIndex(([key]) => key === id);
    const start = INTRO_CUTS[index][1];
    const end = INTRO_CUTS[index + 1]?.[1] ?? END_AT;
    return { index, start, end };
  }

  function camera(t, start, end, times, direction) {
    const curve = Math.sin(Math.PI * P(t, start, end - start));
    const nudge = times.reduce((total, at, index) => {
      const life = (t - at) / 0.41;
      if (life <= 0 || life >= 1) return total;
      return total + Math.sin(Math.PI * life) * (index % 2 ? 0.043 : 0.061);
    }, 0);
    return {
      z: 1 + 0.029 * curve + nudge,
      x: 15 * curve * direction,
      y: -22 * curve + nudge * 98,
    };
  }

  function presenter(t, start, end, times, focus, moodNames) {
    const acts = times.map((at, index) => [
      moodNames[index % moodNames.length], at, Math.min(at + 0.66, end),
    ]);
    return act(t, mood(t, acts, {
      at: { x: 826, y: 2010, s: 0.63 },
      focus: () => focus(t, start, end),
    }));
  }

  function register(id, meta, moments, draw, focus = () => [460, 915]) {
    const { index, start, end } = segment(id);
    const times = moments.map((word) => typeof word === 'number' ? word : wordAt(word, Math.max(0, start - 0.02)));
    if (index) cue(start, index === 6 ? 'stamp' : 'swoosh', -8);
    times.forEach((at, i) => {
      if (i % 2 === 0) cue(at, i === 0 ? 'thud' : 'tick', -8);
    });
    SC[id] = {
      label: '// AI WITH HARSHIT',
      back: (T, K, t) => WorkbenchInk.back(K, t, index, start),
      cam: t => camera(t, start, end, times, index % 2 ? 1 : -1),
      draw(T, K, t) {
        heading(K, meta.tag, meta.title, meta.number, meta.size);
        draw(T, K, t, times, start, end);
        ruler(T, K, t, start, end);
      },
      guy: t => presenter(t, start, end, times, focus, meta.acts || ['lean', 'thinking', 'thumbs']),
      front: (T, K, t) => WorkbenchInk.front(K, t, index, start, times),
    };
    return { start, end, times };
  }

  return {
    left, right, width, center, title, label, body, paper, shape, transform,
    appear, screw, bolt, checkMark, arrow, envelope, perforation, strip, segment, register,
  };
})();
