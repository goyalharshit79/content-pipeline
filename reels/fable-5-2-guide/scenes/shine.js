// ═════════════ 04 · SHINE  [FB_CUT.shine → FB_CUT.catch] ═════════════
// "So where does it shine? Long, open-ended work: big code migrations, multi-agent builds, deep research."
// Beats (build/word_index.txt 95-109):
//   carry     fbUnit at x 300 y 760 s 0.6 (left on top of the FABLE tower by scores)
//   So        the house lights go down (the paper prints darker), the machine's fan winds down
//   where     a stage spotlight drops in on its cable and its beam searches the stage (presenter thinking)
//   shine     the beam locks on: the machine springs to centre stage (x 540 y 800 s 0.8), sparkles, kick
//   (gap)     a WORK ORDER roll drops in top-left
//   Long      the roll unrolls a long paper strip across the whole top band · open-ended: it rolls off the right edge, OPEN-ENDED stamp
//   work      the tasks on the strip tick one by one while it keeps scrolling
//   big       a forklift drives in bottom-left with a crate · code: the crate lid pops, code files peek out
//   migrations the forks lift and the crate drives from OLD to NEW, every file flips v1 → v2 (kick)
//   multi-agent a scaffold drops in on the right, three little agent robots pop onto its planks · builds: they hammer, floors rise
//   deep      a stack of papers thuds down · research: a magnifier swoops over it
//   end       fbUnit at x 540 y 800 s 0.8 (dial MAX, lamp on), presenter docked
// A cable runs from the machine to each new job and power dots flow along it. Helpers prefixed sh.
(() => {
  const S0 = FB_CUT.shine, S1 = FB_CUT.catch;
  const T_SO = wordAt('so', S0, 1, wi(95));
  const T_WHERE = wordAt('where', S0, 1, wi(96));
  const T_SHINE = wordAt('shine', S0, 1, wi(99));
  const T_ROLL = wiE(99) + 0.3;
  const T_LONG = wordAt('long', S0, 1, wi(100));
  const T_OPEN = wordAt('open', S0, 1, wi(101));
  const T_WORK = wordAt('work', T_OPEN, 1, wi(102));
  const T_BIG = wordAt('big', S0, 1, wi(103));
  const T_CODE = wordAt('code', S0, 1, wi(104));
  const T_MIG = wordAt('migrations', S0, 1, wi(105));
  const T_MULTI = wordAt('multi', S0, 1, wi(106));
  const T_BUILDS = wordAt('builds', S0, 1, wi(107));
  const T_DEEP = wordAt('deep', S0, 1, wi(108));
  const T_RES = wordAt('research', S0, 1, wi(109));
  const T_SETTLE = S1 - 0.3;

  const UNIT_A = { x: 300, y: 760, s: 0.6 }, UNIT_B = { x: 540, y: 800, s: 0.8 };
  const LAMP_X = 540, LAMP_Y = 455;
  const STRIP_X = 120, STRIP_Y = 565, STRIP_H = 92, STRIP_LEN = 880;
  const TASKS = ['migrate auth', 'port tests', 'map schema', 'refactor api', 'read the docs', 'plan rollout', 'fix flaky ci', 'split monolith', 'audit deps', 'draft spec'];
  const FILES = 3;
  const FORK_A = 210, FORK_B = 370, FORK_Y = 1205;
  const SCAF_X = 900, SCAF_Y = 900;
  const STACK_X = 710, STACK_Y = 1185;

  // ── helpers ──
  function shXf(cs, x, y, sx, sy, r, fn) {
    for (const c of cs) { c.save(); c.translate(x, y); c.rotate(r * D2R); c.scale(sx, sy); }
    fn();
    for (const c of cs) c.restore();
  }
  function shAlpha(cs, a, fn) {
    if (a <= 0.002) return;
    for (const c of cs) { c.save(); c.globalAlpha *= clamp(a); }
    fn();
    for (const c of cs) c.restore();
  }
  const shLights = t => 0.2 * win(t, T_SO, T_LONG + 0.2, 0.35, 0.6);

  // ════════ the machine (carried) ════════
  const shUnitAt = t => springObj(t, [[-1e9, UNIT_A], [T_SHINE + 0.02, UNIT_B]], 2.0, 0.6);
  function shUnitDraw(T, K, t) {
    const u = shUnitAt(t), hop = t >= T_SHINE ? ring(t - T_SHINE - 0.3, 4, 8) * 0.05 * clamp((t - T_SHINE) / 0.3) : 0;
    const fan = t < T_SO ? 2 : t < T_SHINE ? lerp(2, 0.4, clamp((t - T_SO) / 0.6)) : 2;
    shXf([T, K], u.x, u.y, u.s * (1 + hop), u.s * (1 - hop), 0, () =>
      fbUnit(T, K, t, { dial: 4, hot: true, fan, lamp: t < T_SO || t >= T_SHINE ? 1 : (Math.sin(t * 23) > 0.2 ? 1 : 0) }));
  }
  function shSparkles(K, t) {
    if (t < T_SHINE) return;
    const u = shUnitAt(t), d = t - T_SHINE;
    for (let i = 0; i < 7; i++) {
      const R = rng(i * 13 + 2), a = R() * TAU, r = 230 + R() * 90;
      const tw = Math.max(0, Math.sin(t * (3 + R() * 3) + i * 1.7));
      const grow = clamp(d * 4 - i * 0.12);
      shAlpha([K], grow, () => sparkle4(K, u.x + Math.cos(a) * r * u.s * 1.3, u.y + Math.sin(a) * r * u.s * 0.9, (10 + 14 * tw) * grow, i % 3 ? C.ink : C.red));
    }
  }

  // ════════ prop 1 · the spotlight ════════
  const shLampY = t => LAMP_Y - (1 - pop(t - T_WHERE, 2.4, 0.5)) * 420;
  function shBeamTarget(t) {
    const u = shUnitAt(t), seek = [540 + Math.sin((t - T_WHERE) * 5.2) * 330, 930 + Math.cos((t - T_WHERE) * 3.1) * 90];
    const k = E.inOutCubic(clamp((t - T_SHINE + 0.05) / 0.18));
    return [lerp(seek[0], u.x, k), lerp(seek[1], u.y + 40, k)];
  }
  function shLampAng(t) {
    const [tx, ty] = shBeamTarget(t);
    return Math.atan2(ty - shLampY(t), tx - LAMP_X) * 180 / Math.PI - 90 + pendulum(t - T_WHERE, 10, 1.1, 1.8);
  }
  function shBeam(T, t) {
    if (t < T_WHERE + 0.1) return;
    const [tx, ty] = shBeamTarget(t), ly = shLampY(t) + 30;
    const lock = clamp((t - T_SHINE) / 0.2), hw = lerp(170, 300, lock), flick = 0.9 + 0.1 * Math.sin(t * 40);
    const ang = Math.atan2(ty - ly, tx - LAMP_X), nx = -Math.sin(ang), ny = Math.cos(ang);
    const poly = c => { c.beginPath(); c.moveTo(LAMP_X - nx * 34, ly - ny * 34); c.lineTo(LAMP_X + nx * 34, ly + ny * 34);
      c.lineTo(tx + nx * hw, ty + ny * hw); c.lineTo(tx - nx * hw, ty - ny * hw); c.closePath(); };
    T.save(); poly(T); T.fillStyle = '#FFFFFF'; T.fill();
    poly(T); T.fillStyle = `rgba(255,0,0,${(0.08 + 0.1 * lock) * flick})`; T.fill(); T.restore();
    T.save(); T.translate(tx, ty); T.scale(1, 0.32);
    T.beginPath(); T.arc(0, 0, hw, 0, TAU); T.fillStyle = `rgba(255,0,0,${0.12 + 0.12 * lock})`; T.fill(); T.restore();
  }
  function shLamp(T, K, t) {
    if (t < T_WHERE - 0.05) return;
    const y = shLampY(t);
    line(K, LAMP_X, 300, LAMP_X, y - 40, C.ink, 4);
    shXf([T, K], LAMP_X, y, 1, 1, shLampAng(t), () => {
      fillRR(T, -50, -34, 112, 86, 14, C.k40);
      K.beginPath(); K.moveTo(-40, -40); K.lineTo(40, -40); K.lineTo(62, 40); K.lineTo(-62, 40); K.closePath();
      K.fillStyle = FB_DARK; K.fill(); K.lineWidth = 4; K.strokeStyle = C.ink; K.stroke();
      fillRR(K, -64, 34, 128, 16, 6, t >= T_SHINE ? C.red : '#F3E3A6'); strokeRR(K, -64, 34, 128, 16, 6, C.ink, 3);
      for (let i = 0; i < 3; i++) line(K, -24 + i * 24, -30, -24 + i * 24, 20, '#3A3B42', 4);
      circle(K, 0, -46, 10, '#DAD7CF', C.ink, 3);
    });
  }
  function shLightsDown(T, t) {
    const a = shLights(t);
    if (a <= 0.004) return;
    T.fillStyle = `rgba(0,0,0,${a})`; T.fillRect(-500, -500, W + 1000, H + 1000);
  }

  // ════════ prop 2 · the WORK ORDER roll ════════
  const shRollX = t => STRIP_LEN * E.inOutCubic(P(t, T_LONG, 0.55)) + 340 * E.inCubic(P(t, T_OPEN, 0.45));
  const shScroll = t => Math.max(0, t - T_OPEN) * 70 + 40 * E.outCubic(P(t, T_WORK, 0.4));
  function shTaskRow(K, x, i, t) {
    const tick = T_WORK + 0.05 + ((i % TASKS.length) % 6) * 0.13, done = i < 6 && t >= tick;
    fillRR(K, x, -18, 36, 36, 8, done ? C.red : '#FFFDF9'); strokeRR(K, x, -18, 36, 36, 8, C.ink, 3);
    if (done) check(K, x + 18, 0, 18, clamp((t - tick) / 0.15), '#FFFDF9', 5);
    text(K, TASKS[i % TASKS.length], x + 48, 9, { font: F.mono, weight: 700, size: 22, color: done ? '#8a8076' : C.ink, align: 'left' });
    if (done) line(K, x + 48, 1, x + 48 + 150 * clamp((t - tick - 0.1) / 0.2), 1, C.ink, 2.5);
  }
  function shStrip(T, K, t, rx) {
    if (rx <= 4) return;
    fillRR(T, 10, -STRIP_H / 2 + 12, rx, STRIP_H, 4, C.k30);
    K.save(); K.beginPath(); K.rect(0, -STRIP_H / 2 - 4, rx, STRIP_H + 8); K.clip();
    fillRR(K, 0, -STRIP_H / 2, rx + 30, STRIP_H, 2, '#FFFDF9');
    line(K, 0, -STRIP_H / 2, rx + 30, -STRIP_H / 2, C.ink, 3); line(K, 0, STRIP_H / 2, rx + 30, STRIP_H / 2, C.ink, 3);
    const off = shScroll(t) % 230;
    for (let k = 0; k < 14; k++) circle(K, -off + k * 80, -STRIP_H / 2 + 10, 3, HAIR);
    const first = Math.floor(shScroll(t) / 230);
    for (let k = 0; k < 7; k++) shTaskRow(K, 30 + k * 230 - off, first + k, t);
    K.restore();
  }
  function shRollCyl(T, K, x, t, rot) {
    fillRR(T, x - 10, -66, 52, 148, 20, C.k40);
    fillRR(K, x - 22, -64, 44, 128, 18, '#F3E3A6'); strokeRR(K, x - 22, -64, 44, 128, 18, C.ink, 4);
    for (let k = 0; k < 4; k++) { const yy = -54 + ((rot * 40 + k * 32) % 116); line(K, x - 18, yy, x + 18, yy, 'rgba(25,22,20,0.3)', 2); }
    circle(K, x, -64, 9, FB_DARK); circle(K, x, 64, 9, FB_DARK);
  }
  function shScrollEl(T, K, t, e) {
    const rx = shRollX(t);
    shStrip(T, K, t, rx);
    fillRR(T, -100, -46, 110, 104, 10, C.k40);
    fillRR(K, -110, -54, 112, 108, 10, FB_DARK); strokeRR(K, -110, -54, 112, 108, 10, C.ink, 4);
    text(K, 'WORK', -54, -6, { font: F.voice, size: 30, color: '#FFFDF9', ls: 2 });
    text(K, 'ORDER', -54, 30, { font: F.voice, size: 30, color: e.newest ? C.red : '#FFFDF9', ls: 2 });
    if (rx < STRIP_LEN + 300) shRollCyl(T, K, rx + 10, t, rx / 60);
    if (t >= T_OPEN + 0.12) stamp(K, T, 'OPEN-ENDED', 420, 2, t - T_OPEN - 0.12, { size: 46, rot: -5, pad: 18 });
    if (t >= T_LONG && rx > 400) speedLines(K, Math.min(rx, 1000), 0, 0, clamp(1 - (t - T_OPEN - 0.4) / 0.3), { n: 3, len: 90, gap: 26, lw: 4, seed: 8 });
  }

  // ════════ prop 3 · the forklift moving a crate of code (OLD → NEW) ════════
  const shLift = t => springTo(t, [[-1e9, 0], [T_CODE, 18], [T_MIG, 42]], 2.4, 0.45);
  const shFlip = (t, i) => t - (T_MIG + 0.16 + i * 0.1);
  function shFile(K, x, y, i, t) {
    const d = shFlip(t, i), sx = d >= 0 && d < 0.18 ? Math.abs(Math.cos(Math.PI * d / 0.18)) : 1, nu = d >= 0.09;
    const peek = E.outBack(P(t, T_CODE + i * 0.06, 0.3)) * 26;
    shXf([K], x, y - peek, Math.max(0.06, sx), 1, (i - 1) * 6, () => {
      K.beginPath(); K.moveTo(-30, -40); K.lineTo(14, -40); K.lineTo(30, -24); K.lineTo(30, 40); K.lineTo(-30, 40); K.closePath();
      K.fillStyle = nu ? C.red : '#E6E3DC'; K.fill(); K.lineWidth = 3; K.strokeStyle = C.ink; K.lineJoin = 'round'; K.stroke();
      text(K, '</>', 0, 4, { font: F.mono, weight: 700, size: 20, color: nu ? '#FFFDF9' : C.ink });
      text(K, nu ? 'v2' : 'v1', 0, 30, { font: F.mono, weight: 700, size: 18, color: nu ? '#FFFDF9' : '#8a8076' });
    });
  }
  function shCrate(T, K, t, newest) {
    const nu = t >= T_MIG + 0.36, lid = E.outBack(P(t, T_CODE, 0.3));
    fillRR(T, -98, -64, 210, 138, 6, C.k40);
    for (let i = 0; i < FILES; i++) shFile(K, -62 + i * 62, -52, i, t);
    fillRR(K, -105, -70, 210, 140, 6, '#E9D9B4'); strokeRR(K, -105, -70, 210, 140, 6, C.ink, 4);
    for (let k = 1; k < 4; k++) line(K, -105, -70 + k * 35, 105, -70 + k * 35, 'rgba(25,22,20,0.35)', 2);
    line(K, -105, -70, 105, 70, C.ink, 3); line(K, -105, 70, 105, -70, C.ink, 3);
    fillRR(K, -62, -20, 124, 44, 8, nu ? C.red : FB_DARK); strokeRR(K, -62, -20, 124, 44, 8, C.ink, 3);
    text(K, nu ? 'NEW' : 'OLD', 0, 14, { font: F.anton, size: 38, color: '#FFFDF9', ls: 3 });
    shXf([K], -105, -70, 1, 1, -lid * 70, () => { fillRR(K, 0, -12, 210, 14, 4, '#D9C59A'); strokeRR(K, 0, -12, 210, 14, 4, C.ink, 3); });
  }
  // rotating amber beacon on the cab roof + a reverse-beep ring while it drives OLD → NEW
  function shBeacon(T, K, x, y, t) {
    const on = Math.sin(t * 14) > 0, a = t * 9;
    fillRR(K, x - 14, y - 6, 28, 10, 3, FB_DARK);
    circle(K, x, y - 16, 13, on ? C.red : '#F3E3A6', C.ink, 3);
    if (on) for (const s of [-1, 1]) line(K, x + s * 20, y - 16 + Math.sin(a) * 4, x + s * 38, y - 22 + Math.sin(a) * 6, C.red, 4);
  }
  function shBeep(K, x, y, t) {
    const d = t - T_MIG;
    if (d < 0 || d > 0.7) return;
    for (let k = 0; k < 2; k++) {
      const dd = (d - k * 0.2);
      if (dd < 0 || dd > 0.4) continue;
      K.save(); K.globalAlpha *= 1 - dd / 0.4; K.lineWidth = 4; K.strokeStyle = C.ink;
      K.beginPath(); K.arc(x, y, 20 + dd * 120, Math.PI * 0.75, Math.PI * 1.25); K.stroke(); K.restore();
    }
  }
  function shTracks(K, e, t) {
    const n = Math.floor((e.x - FORK_A) / 14);
    for (let k = 0; k < n; k++) line(K, -95 - 40 - k * 14, 98, -95 - 30 - k * 14, 98, '#CFCBC2', 4);
  }
  function shWheel(K, x, y, r, rot) {
    circle(K, x, y, r, FB_DARK, C.ink, 3); circle(K, x, y, r * 0.45, '#8a8076', C.ink, 2);
    line(K, x + Math.cos(rot) * r * 0.45, y + Math.sin(rot) * r * 0.45, x - Math.cos(rot) * r * 0.45, y - Math.sin(rot) * r * 0.45, C.ink, 3);
  }
  function shForklift(T, K, t, e) {
    const lift = shLift(t), rot = e.x / 30, bounce = Math.sin(t * 22) * (t > T_MIG && t < T_MIG + 0.5 ? 2 : 0.6);
    fillRR(T, -150, 30, 300, 70, 10, C.k30);
    // mast + forks
    fillRR(K, 70, -170, 16, 230, 4, '#5A5C63'); strokeRR(K, 70, -170, 16, 230, 4, C.ink, 3);
    fillRR(K, 88, 40 - lift, 120, 12, 3, FB_DARK);
    shXf([T, K], 150, -30 - lift + bounce, 1, 1, 0, () => shCrate(T, K, t, e.newest));
    // body + cab
    fillRR(K, -150, -30 + bounce, 225, 80, 14, e.newest ? C.red : '#F3E3A6'); strokeRR(K, -150, -30 + bounce, 225, 80, 14, C.ink, 4);
    K.save(); K.lineWidth = 6; K.strokeStyle = C.ink; K.beginPath(); K.moveTo(-110, -30 + bounce); K.lineTo(-90, -140 + bounce); K.lineTo(40, -140 + bounce); K.lineTo(60, -30 + bounce); K.stroke(); K.restore();
    fillRR(K, -150, -70 + bounce, 52, 44, 8, FB_DARK);
    text(K, 'FORKLIFT', -38, 22 + bounce, { font: F.mono, weight: 700, size: 18, color: C.ink });
    shWheel(K, -95, 62, 34, rot); shWheel(K, 40, 62, 34, rot);
    shTracks(K, e, t);
    shBeacon(T, K, -25, -140 + bounce, t);
    shBeep(K, -160, -10, t);
    if (t > T_MIG - 0.05 && t < T_MIG + 0.6) puff(T, -170, 20, t - T_MIG + 0.05, 0.6, -1);
  }
  function shDock(K, t) {
    const a = clamp((t - T_BIG) / 0.2);
    if (a <= 0) return;
    shAlpha([K], a, () => {
      line(K, 70, FORK_Y + 98, 640, FORK_Y + 98, C.ink, 4);
      const on = t >= T_MIG + 0.36;
      text(K, 'OLD', FORK_A + 150, FORK_Y + 132, { font: F.voice, size: 24, color: on ? '#8a8076' : C.ink });
      text(K, '→', FORK_A + 235, FORK_Y + 132, { font: F.voice, size: 24, color: C.ink });
      text(K, 'NEW', FORK_B + 150, FORK_Y + 132, { font: F.voice, size: 24, color: on ? C.red : '#8a8076' });
    });
  }

  // ════════ prop 4 · the scaffold with agent robots ════════
  const ROBOT_T = [T_MULTI + 0.08, T_MULTI + 0.24, T_MULTI + 0.4];
  const FLOOR_T = [T_BUILDS + 0.02, T_BUILDS + 0.16, T_BUILDS + 0.3];
  const PLANK = [-120, 20, 160];
  function shRobot(K, t, i, hammer) {
    const d = t - ROBOT_T[i];
    if (d < 0) return;
    const s = Math.max(0, pop(d, 3, 0.45)), bob = Math.sin(t * 6 + i * 2) * 2;
    const sw = hammer ? Math.sin((t - T_BUILDS) * 18 + i) * 40 - 20 : Math.sin(t * 3 + i) * 8;
    X([K], 0, bob, s, 0, () => {
      line(K, 0, -88, 0, -104, C.ink, 3);
      circle(K, 0, -108, 6, Math.sin(t * 8 + i * 2) > 0 ? C.red : '#DAD7CF', C.ink, 2);
      fillRR(K, -28, -88, 56, 44, 10, '#FFFDF9'); strokeRR(K, -28, -88, 56, 44, 10, C.ink, 3);
      fillRR(K, -20, -76, 40, 16, 6, FB_DARK);
      circle(K, -9, -68, 4, C.red); circle(K, 9, -68, 4, C.red);
      fillRR(K, -22, -42, 44, 38, 8, i === 1 ? C.red : '#E6E3DC'); strokeRR(K, -22, -42, 44, 38, 8, C.ink, 3);
      line(K, -12, -4, -12, 0, C.ink, 5); line(K, 12, -4, 12, 0, C.ink, 5);
      shXf([K], 22, -32, 1, 1, sw, () => { line(K, 0, 0, 30, 0, C.ink, 4); fillRR(K, 26, -12, 14, 24, 3, '#5A5C63'); strokeRR(K, 26, -12, 14, 24, 3, C.ink, 2); });
      text(K, `agent ${i + 1}`, 0, 22, { font: F.mono, weight: 700, size: 16, color: '#8a8076' });
    });
  }
  function shFloors(T, K, t) {
    for (let i = 0; i < 3; i++) {
      const d = t - FLOOR_T[i];
      if (d < -0.15) continue;
      const y = 150 - i * 58 - (d < 0 ? Math.pow(-d / 0.15, 2) * 240 : 0), sq = d >= 0 ? ring(d, 4, 9) * 0.1 : 0;
      shXf([T, K], 0, y + 25, 1 + sq, 1 - sq, 0, () => {
        fillRR(T, -40, -40, 92, 54, 4, C.k30);
        fillRR(K, -46, -50, 92, 54, 4, i === 2 && t < S1 ? C.red : '#F3F1EC'); strokeRR(K, -46, -50, 92, 54, 4, C.ink, 3);
        for (let w = 0; w < 3; w++) fillRR(K, -36 + w * 28, -38, 16, 18, 2, i === 2 ? '#FFFDF9' : '#CFCBC2');
      });
    }
  }
  function shScaffold(T, K, t, e) {
    fillRR(T, -96, -196, 210, 400, 6, C.k20);
    for (const px of [-100, 100]) { fillRR(K, px - 6, -200, 12, 400, 4, '#8a8076'); strokeRR(K, px - 6, -200, 12, 400, 4, C.ink, 3); }
    for (let k = 0; k < 3; k++) { line(K, -94, -200 + k * 140, 94, -60 + k * 140, '#8a8076', 3); line(K, 94, -200 + k * 140, -94, -60 + k * 140, '#8a8076', 3); }
    shFloors(T, K, t);
    PLANK.forEach((py, i) => {
      fillRR(K, -116, py, 232, 14, 3, '#D9C59A'); strokeRR(K, -116, py, 232, 14, 3, C.ink, 3);
      X([K], i % 2 ? 66 : -66, py, 1, 0, () => shRobot(K, t, i, t >= T_BUILDS));
    });
    fillRR(K, -90, -246, 180, 38, 8, FB_DARK);
    text(K, 'MULTI-AGENT', 0, -219, { font: F.voice, size: 22, color: e.newest ? C.red : '#FFFDF9', ls: 2 });
    if (t >= T_BUILDS) for (let i = 0; i < 3; i++) {
      const hx = (i % 2 ? 66 : -66) + 52, hy = PLANK[i] - 40, ph = (t - T_BUILDS) * 9 + i * 2;
      if (Math.sin(ph) > 0.85) burst(K, hx, hy, 0.05, { n: 5, r0: 8, r1: 22, color: C.red, lw: 3, dur: 0.2 });
    }
  }

  // ════════ prop 5 · the research stack + magnifier ════════
  function shSheet(K, w, h, i, t) {
    fillRR(K, -w / 2, -h / 2, w, h, 4, '#FFFDF9'); strokeRR(K, -w / 2, -h / 2, w, h, 4, C.ink, 2.5);
    if (i === 0) {
      text(K, 'RESEARCH', 0, -h / 2 + 34, { font: F.voice, size: 26, color: C.ink, ls: 2 });
      for (let k = 0; k < 6; k++) line(K, -w / 2 + 18, -h / 2 + 56 + k * 18, w / 2 - 18 - (k % 3) * 24, -h / 2 + 56 + k * 18, '#CFCBC2', 5);
    }
  }
  function shStack(T, K, t, e) {
    const n = 7, w = 180, h = 150;
    fillRR(T, -w / 2 + 10, -h / 2 + 20, w, h + 30, 6, C.k40);
    for (let i = n - 1; i >= 0; i--) {
      const R = rng(i * 5 + 1), flut = i === 0 ? Math.sin(t * 5) * 1.5 : 0;
      shXf([K], (R() - 0.5) * 14, i * 6, 1, 1, (R() - 0.5) * 6 + flut, () => shSheet(K, w, h, i, t));
    }
    text(K, '// deep', 0, h / 2 + 64, { font: F.mono, weight: 700, size: 18, color: '#8a8076' });
  }
  function shMagnifier(T, K, t, e) {
    const r = 70, dx = Math.sin(t * 3.2) * 16, dy = Math.cos(t * 2.6) * 10;
    shXf([T, K], dx, dy, 1, 1, -18, () => {
      line(K, r * 0.72, r * 0.72, r * 1.6, r * 1.6, FB_DARK, 18);
      line(K, r * 0.72, r * 0.72, r * 1.6, r * 1.6, C.ink, 3);
      K.save(); K.beginPath(); K.arc(0, 0, r, 0, TAU); K.clip();
      K.fillStyle = '#FFFDF9'; K.fillRect(-r, -r, r * 2, r * 2);
      for (let k = 0; k < 4; k++) line(K, -r + 14, -34 + k * 24, r - 20 - (k % 2) * 30, -34 + k * 24, k === 1 ? C.red : '#8a8076', 9);
      K.restore();
      circle(K, 0, 0, r, null, C.ink, 7);
      circle(K, -24, -26, 10, 'rgba(255,255,255,0.8)');
    });
  }

  // ════════ prop 6 · the run clock: hours fly on "open-ended" ════════
  const T_CLOCK = T_LONG + 0.25;
  const shClockPh = t => phaseAt(t, [[T_CLOCK, 0.4], [T_OPEN, 6], [T_WORK + 0.6, 2.5]]);
  function shClockHand(K, ang, len, lw, col) {
    K.save(); K.rotate(ang); line(K, 0, 8, 0, -len, col, lw); K.restore();
  }
  function shClockFace(K, r, t) {
    circle(K, 0, 0, r, '#FFFDF9', C.ink, 5);
    circle(K, 0, 0, r - 12, null, HAIR, 2);
    for (let i = 0; i < 12; i++) {
      const a = i * TAU / 12, maj = i % 3 === 0;
      line(K, Math.sin(a) * (r - 14), -Math.cos(a) * (r - 14), Math.sin(a) * (r - (maj ? 30 : 22)), -Math.cos(a) * (r - (maj ? 30 : 22)), C.ink, maj ? 5 : 2.5);
    }
  }
  function shClockBells(K, r, t) {
    const sh = t >= T_OPEN && t < T_OPEN + 0.8 ? Math.sin(t * 60) * 4 : 0;
    for (const s of [-1, 1]) {
      shXf([K], s * r * 0.62, -r * 0.86, 1, 1, s * 25 + sh, () => {
        K.beginPath(); K.arc(0, 0, r * 0.3, Math.PI, 0); K.closePath();
        K.fillStyle = FB_DARK; K.fill(); K.lineWidth = 3; K.strokeStyle = C.ink; K.stroke();
      });
    }
    line(K, -r * 0.4, r * 0.82, -r * 0.6, r * 1.05, C.ink, 6); line(K, r * 0.4, r * 0.82, r * 0.6, r * 1.05, C.ink, 6);
  }
  function shClock(T, K, t, e) {
    const r = 92, ph = shClockPh(t), open = t >= T_OPEN;
    const jit = open && t < T_OPEN + 0.8 ? Math.sin(t * 70) * 3 : 0;
    shXf([T, K], jit, 0, 1, 1, 0, () => {
      circle(T, 12, 14, r + 6, C.k40);
      shClockBells(K, r, t);
      shClockFace(K, r, t);
      text(K, open ? '∞' : 'HRS', 0, open ? 44 : 40, { font: open ? F.anton : F.voice, size: open ? 52 : 22, color: open ? C.red : '#8a8076' });
      shClockHand(K, ph * TAU / 12, r * 0.5, 7, C.ink);
      shClockHand(K, ph * TAU, r * 0.76, 4, open ? C.red : C.ink);
      circle(K, 0, 0, 8, C.red, C.ink, 2);
    });
    if (open) speedLines(K, 0, -r - 10, -Math.PI / 2, clamp(1 - (t - T_OPEN) / 0.7), { n: 3, len: 50, gap: 30, lw: 4, seed: 3 });
    text(K, '// run time', 0, r + 66, { font: F.mono, weight: 700, size: 18, color: '#8a8076' });
  }

  // ════════ cables: the machine powers every job ════════
  function shCablePts(t, tx, ty) {
    const u = shUnitAt(t), sx = u.x + (tx > u.x ? 1 : -1) * 150 * u.s, sy = u.y + 60 * u.s;
    return [[sx, sy], [sx + (tx - sx) * 0.3, sy + 140], [tx - (tx - sx) * 0.2, ty + 120], [tx, ty]];
  }
  function shCables(T, K, t) {
    const jobs = [[T_LONG, 300, STRIP_Y + 50], [T_BIG + 0.2, () => ST.at('fork', t) ? ST.at('fork', t).x : FORK_A, FORK_Y - 20],
      [T_MULTI + 0.1, SCAF_X - 110, SCAF_Y + 40], [T_DEEP + 0.15, STACK_X, STACK_Y - 90]];
    for (const [t0, x, y] of jobs) {
      if (t < t0) continue;
      const Pp = shCablePts(t, typeof x === 'function' ? x() : x, y);
      cable(K, Pp, E.outCubic(P(t, t0, 0.3)), C.ink, 4);
      flow(T, K, Pp, t, t0 + 0.2, { r: 3, gap: 40, speed: 300, a: 0.9 });
    }
  }

  // ── the stage ──
  const ST = buildStage([
    { id: 'scroll', t: T_ROLL, x: STRIP_X, y: STRIP_Y, enter: 'pop', idle: 0.3, nudge: 0.3, draw: shScrollEl, focus: [260, 0], gain: -7 },
    { id: 'clock', t: T_CLOCK, x: 165, y: 820, s: 0.95, enter: 'pop', nudge: 0.5, draw: shClock, gain: -8 },
    { id: 'fork', t: T_BIG, x: FORK_A, y: FORK_Y, enter: 'slide', from: -1, nudge: 0.4, moves: [[T_MIG, { x: FORK_B }]], draw: shForklift, focus: [150, -60] },
    { id: 'scaf', t: T_MULTI, x: SCAF_X, y: SCAF_Y, enter: 'drop', nudge: 0.4, draw: shScaffold, focus: [0, -120] },
    { id: 'stack', t: T_DEEP, x: STACK_X, y: STACK_Y, s: 0.95, enter: 'drop', nudge: 0.3, draw: shStack, sfx: null },
    { id: 'lens', t: T_RES, x: STACK_X + 30, y: STACK_Y - 60, enter: 'slide', from: 1, idle: 0, draw: shMagnifier, sfx: null },
  ], {
    focus: [
      [S0, T_WHERE - 0.05, t => { const u = shUnitAt(t); return [u.x, u.y]; }],
      [T_WHERE, T_SHINE - 0.05, t => shBeamTarget(t)],
      [T_SHINE, T_ROLL - 0.05, t => { const u = shUnitAt(t); return [u.x, u.y - 40]; }],
      [T_LONG + 0.1, T_WORK + 0.5, t => [Math.min(STRIP_X + shRollX(t), 900), STRIP_Y + 30]],
    ],
  });
  kick(T_SHINE + 0.02, 0.6, 0.6);
  kick(T_MIG + 0.05, 0.5, 0.5);
  cue(T_SO, 'swoosh', -10);
  cue(T_WHERE, 'swoosh', -6);
  cue(T_SHINE, 'shimmer', -2);
  cue(T_LONG, 'swoosh', -6);
  cue(T_OPEN + 0.12, 'stamp', -5);
  cue(T_WORK + 0.05, 'tick', -6);
  cue(T_MIG + 0.02, 'thud', -4);
  cue(T_MIG + 0.36, 'pop', -6);
  cue(T_BUILDS, 'tick', -5);
  cue(T_DEEP, 'thud', -4);
  cue(T_RES + 0.02, 'swoosh', -8);

  const MOODS = [
    ['thinking', T_WHERE - 0.15, T_SHINE - 0.02],
    ['lean', T_SHINE, T_SHINE + 0.85],
    ['nod', T_WORK, T_WORK + 0.5],
    ['shock', T_MIG + 0.05, T_MIG + 0.55],
    ['thumbs', T_BUILDS, T_BUILDS + 0.55, { side: 'L' }],
    ['nod', T_RES, T_SETTLE - 0.02],
  ];

  SC.shine = {
    label: '// 04 — shine',
    readout: t => t < T_SHINE ? { k: 'BEST AT', v: '?', hot: false }
      : t < T_BIG ? { k: 'BEST AT', v: 'LONG WORK', hot: true }
      : t < T_MULTI ? { k: 'BEST AT', v: 'MIGRATIONS', hot: true }
      : t < T_DEEP ? { k: 'BEST AT', v: 'AGENTS', hot: true }
      : { k: 'BEST AT', v: 'RESEARCH', hot: true },
    cam: t => stageCam(t, ST, { release: T_SETTLE }),
    draw: (T, K, t) => {
      shLightsDown(T, t);
      shBeam(T, t);
      moodFx(T, K, t, MOODS);
      shLamp(T, K, t);
      shDock(K, t);
      shCables(T, K, t);
      shUnitDraw(T, K, t);
      shSparkles(K, t);
      ST.draw(T, K, t);
    },
    guy: t => act(t, mood(t, MOODS, { focus: t => ST.focus(t) })),
  };
})();
