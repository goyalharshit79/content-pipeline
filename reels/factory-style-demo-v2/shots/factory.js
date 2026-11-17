import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { buildMachine, detailPress, addFlows, animateDetails } from './machines.js';

// Every mechanism uses the same factory coordinate space and narration clock.
const TAU = Math.PI * 2;
const clamp = (x) => Math.min(1, Math.max(0, x));
const smooth = (x) => { const u = clamp(x); return u * u * (3 - 2 * u); };
const mix = (a, b, u) => a + (b - a) * u;
const lerp3 = (a, b, u) => a.map((v, i) => mix(v, b[i], u));
const C = {
  cream: 0xeee0bf, copper: 0xa96132, brass: 0xc99850,
  walnut: 0x513121, wood: 0x876044, teal: 0x356b65,
  dark: 0x283834, paper: 0xffefd0, amber: 0xffb631,
  steel: 0x8c9b97, green: 0x72c184, red: 0xc87343
};

function surface(color, metalness = 0, roughness = 0.5) {
  return new THREE.MeshStandardMaterial({color, metalness, roughness});
}

function workshopTexture(kind) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  let seed = 71;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  ctx.fillStyle = kind === 'wood' ? '#806044' : '#9d9d9d';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1100; i++) {
    const y = random() * 512;
    const shade = Math.floor(110 + random() * 65);
    ctx.strokeStyle = kind === 'wood'
      ? (i%2 ? '#2b140c20' : '#d0a77428')
      : `rgba(${shade},${shade},${shade},0.16)`;
    ctx.lineWidth = kind === 'wood' ? .4 + random() * 2 : .4;
    ctx.beginPath();
    for (let x = 0; x <= 512; x += 16) {
      const yy = y + Math.sin(x*.018 + i*.3) * (kind === 'wood' ? 5 : .3);
      if (!x) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(kind === 'wood' ? 2 : 3, 2);
  texture.colorSpace = kind === 'wood' ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  return texture;
}

function makePalette() {
  const copper = surface(C.copper, 0.82, 0.29);
  const brass = surface(C.brass, 0.78, 0.27);
  const cream = new THREE.MeshPhysicalMaterial({
    color: C.cream, metalness: 0.12, roughness: 0.3,
    clearcoat: 0.35, clearcoatRoughness: 0.24
  });
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0xdbe9dc, transmission: 0.45, thickness: 0.04,
    roughness: 0.12, metalness: 0, ior: 1.45,
    transparent: true, opacity: 0.58, depthWrite: false
  });
  const glow = surface(C.amber, 0.22, 0.2);
  glow.emissive.set(C.amber);
  glow.emissiveIntensity = 1.1;
  copper.roughnessMap = workshopTexture('metal');
  brass.roughnessMap = copper.roughnessMap;
  const woodMap = workshopTexture('wood');
  const walnut = surface(0x9b7959, 0.03, 0.67);
  walnut.map = woodMap;
  const wood = surface(0xc29c70, 0.05, 0.53);
  wood.map = woodMap;
  return {
    copper, brass, cream, glass, glow,
    walnut,
    wood,
    teal: surface(C.teal, 0.3, 0.37),
    dark: surface(C.dark, 0.15, 0.55),
    paper: surface(C.paper, 0, 0.88),
    steel: surface(C.steel, 0.86, 0.27),
    green: surface(C.green, 0.1, 0.35),
    red: surface(C.red, 0.15, 0.4)
  };
}

function group(parent, x = 0, y = 0, z = 0) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  parent.add(g);
  return g;
}

function mesh(parent, geometry, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

function rounded(parent, w, h, d, mat, x = 0, y = 0, z = 0, r = 0.06) {
  return mesh(parent, new RoundedBoxGeometry(w, h, d, 3, r), mat, x, y, z);
}

function cylinder(parent, r, h, mat, x = 0, y = 0, z = 0, rb = r) {
  return mesh(parent, new THREE.CylinderGeometry(r, rb, h, 32), mat, x, y, z);
}

function sphere(parent, r, mat, x, y, z) {
  return mesh(parent, new THREE.SphereGeometry(r, 20, 14), mat, x, y, z);
}

function ring(parent, r, tube, mat, x, y, z) {
  return mesh(parent, new THREE.TorusGeometry(r, tube, 10, 40), mat, x, y, z);
}

function rodBetween(parent, a, b, radius, mat) {
  const av = new THREE.Vector3(...a);
  const bv = new THREE.Vector3(...b);
  const delta = bv.clone().sub(av);
  const object = cylinder(parent, radius, delta.length(), mat);
  object.position.copy(av.add(bv).multiplyScalar(0.5));
  object.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), delta.normalize());
  return object;
}

function label(parent, text, w, h, x, y, z, background = '#eee0bf', ink = '#283834') {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, 768, 192);
  ctx.strokeStyle = '#b58b51';
  ctx.lineWidth = 7;
  ctx.strokeRect(8, 8, 752, 176);
  ctx.fillStyle = ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 78px Inter';
  ctx.fillText(text, 384, 99, 716);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const mat = new THREE.MeshStandardMaterial({map: tex, roughness: 0.72});
  const plate = mesh(parent, new THREE.PlaneGeometry(w, h), mat, x, y, z);
  return plate;
}

function bolt(parent, x, y, z, p) {
  const head = cylinder(parent, 0.028, 0.018, p.brass, x, y, z);
  head.rotation.x = Math.PI / 2;
  rounded(parent, 0.032, 0.006, 0.005, p.dark, x, y, z + 0.013, 0.001);
  return head;
}

function flange(parent, x, y, z, p, yaw = 0) {
  const g = group(parent, x, y, z);
  g.rotation.y = yaw;
  const body = cylinder(g, 0.145, 0.055, p.copper);
  body.rotation.x = Math.PI / 2;
  ring(g, 0.113, 0.018, p.brass, 0, 0, 0.036);
  for (let i = 0; i < 6; i++) {
    const a = i * TAU / 6;
    bolt(g, Math.cos(a) * 0.116, Math.sin(a) * 0.116, 0.035, p);
  }
  return g;
}

function pipe(parent, points, p, transparent = false) {
  const curve = new THREE.CatmullRomCurve3(points.map(a => new THREE.Vector3(...a)));
  const body = mesh(parent, new THREE.TubeGeometry(curve, 56, 0.115, 12, false), transparent ? p.glass : p.copper);
  body.castShadow = !transparent;
  for (const f of [0.04, 0.48, 0.94]) {
    const at = curve.getPointAt(f);
    const tangent = curve.getTangentAt(f);
    const collar = ring(parent, 0.121, 0.024, p.brass, ...at.toArray());
    collar.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tangent);
  }
  return curve;
}

function wheel(parent, x, y, z, r, p) {
  const g = group(parent, x, y, z);
  const face = cylinder(g, r, 0.08, p.copper);
  face.rotation.x = Math.PI / 2;
  ring(g, r * 0.77, 0.026, p.brass, 0, 0, 0.06);
  for (let i = 0; i < 8; i++) {
    const tooth = rounded(g, r * 0.22, r * 0.3, 0.1, p.brass, 0, 0, 0, 0.009);
    const a = i * TAU / 8;
    tooth.position.set(Math.cos(a) * r, Math.sin(a) * r, 0);
    tooth.rotation.z = a - Math.PI / 2;
  }
  sphere(g, r * 0.16, p.steel, 0, 0, 0.09);
  return g;
}

function gauge(parent, x, y, z, p) {
  const g = group(parent, x, y, z);
  const body = cylinder(g, 0.14, 0.06, p.brass);
  body.rotation.x = Math.PI / 2;
  const dial = cylinder(g, 0.119, 0.02, p.paper, 0, 0, 0.04);
  dial.rotation.x = Math.PI / 2;
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI * 0.8 + i * Math.PI * 1.6 / 8;
    const tick = rounded(g, 0.008, 0.024, 0.006, p.dark, Math.sin(a) * 0.09, Math.cos(a) * 0.09, 0.057, 0.001);
    tick.rotation.z = -a;
  }
  const needle = group(g, 0, 0, 0.068);
  rounded(needle, 0.009, 0.09, 0.008, p.red, 0, 0.037, 0, 0.002);
  sphere(g, 0.015, p.dark, 0, 0, 0.08);
  return needle;
}

function lamp(parent, x, y, z, p) {
  cylinder(parent, 0.07, 0.06, p.brass, x, y, z);
  const bulb = sphere(parent, 0.053, p.glow.clone(), x, y + 0.055, z);
  bulb.castShadow = false;
  return bulb;
}

function platform(parent, x, y, p) {
  const g = group(parent, x, y, 0);
  rounded(g, 2.62, 0.13, 1.85, p.walnut, 0, -0.07, 0, 0.07);
  rounded(g, 2.65, 0.055, 1.88, p.brass, 0, -0.15, 0, 0.04);
  for (let i = 0; i < 9; i++) {
    rounded(g, 0.008, 0.004, 1.69, p.wood, -1.15 + i * 0.29, 0, 0, 0.001);
  }
  for (const x of [-1.16, -0.58, 0, 0.58, 1.16]) {
    rodBetween(g, [x, 0, 0.87], [x, 0.29, 0.87], 0.018, p.brass);
  }
  rodBetween(g, [-1.17, 0.29, 0.87], [1.17, 0.29, 0.87], 0.022, p.brass);
  rodBetween(g, [-1.17, 0.13, 0.87], [1.17, 0.13, 0.87], 0.012, p.brass);
  return g;
}

function chassis(parent, name, index, p, body = p.cream) {
  const g = group(parent);
  rounded(g, 1.66, 0.95, 0.86, body, 0, 0.53, -0.16, 0.13);
  rounded(g, 1.8, 0.12, 1.04, p.dark, 0, 0.08, -0.08, 0.035);
  for (const sx of [-1, 1]) {
    rounded(g, 0.12, 0.11, 0.76, p.copper, sx * 0.66, 0.03, -0.09, 0.018);
    for (const sy of [0.18, 0.88]) bolt(g, sx * 0.68, sy, 0.285, p);
  }
  rounded(g, 0.5, 0.27, 0.07, p.brass, 0, 1.17, -0.11, 0.045);
  label(g, String(index).padStart(2, '0'), 0.43, 0.2, 0, 1.18, -0.069);
  label(g, name, 1.15, 0.2, 0, 0.18, 0.385);
  return g;
}

function sourceCard(parent, x, y, z, p, index) {
  const g = group(parent, x, y, z);
  rounded(g, 0.29, 0.39, 0.025, p.paper, 0, 0, 0, 0.018);
  if (index === 0) {
    ring(g, 0.072, 0.012, p.teal, 0, 0.04, 0.02);
    rodBetween(g, [-0.072, 0.04, 0.02], [0.072, 0.04, 0.02], 0.006, p.teal);
    rodBetween(g, [0, -0.032, 0.02], [0, 0.112, 0.02], 0.006, p.teal);
  } else {
    for (let i = 0; i < 3; i++) rounded(g, 0.18, 0.014, 0.01, p.teal, 0, 0.07 - i * 0.065, 0.02, 0.003);
  }
  return g;
}

function researchStation(parent, p, state) {
  const g = chassis(parent, 'RESEARCH', 1, p);
  for (let i = 0; i < 3; i++) {
    cylinder(g, 0.18, 0.22, p.brass, (i - 1) * 0.47, 1.01, 0.16, 0.055);
    const card = sourceCard(g, (i - 1) * 0.47, 0.6, 0.32, p, i);
    state.cards.push(card);
  }
  state.wheels.push(wheel(g, 0.77, 0.56, 0.42, 0.18, p));
  return g;
}

function briefStation(parent, p, state) {
  const g = chassis(parent, 'BRIEF', 2, p, p.teal);
  rounded(g, 1.15, 0.59, 0.035, p.paper, 0, 0.65, 0.305, 0.03);
  for (let i = 0; i < 3; i++) {
    rounded(g, 0.5 - i * 0.07, 0.025, 0.012, p.teal, -0.1, 0.82 - i * 0.14, 0.331, 0.005);
    rounded(g, 0.06, 0.06, 0.012, p.brass, -0.43, 0.82 - i * 0.14, 0.331, 0.006);
  }
  state.needles.push(gauge(g, 0.68, 0.78, 0.38, p));
  return g;
}

function scriptPaper(parent, p) {
  const g = group(parent, 0, 0.57, 0.58);
  g.rotation.x = -0.22;
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff0d1';
  ctx.fillRect(0, 0, 768, 1024);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const lines = ['HOOK', 'BEAT', 'REHOOK', 'PEAK', 'ASK'];
  for (let i = 0; i < lines.length; i++) {
    ctx.strokeStyle = '#cba977';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(40, 150 + i * 175);
    ctx.lineTo(728, 150 + i * 175);
    ctx.stroke();
    ctx.fillStyle = '#283834';
    ctx.font = '800 88px Inter';
    ctx.fillText(lines[i], 384, 80 + i * 175);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.MeshStandardMaterial({map: texture, roughness: 0.95, side: THREE.DoubleSide});
  mesh(g, new THREE.PlaneGeometry(0.78, 0.94), material);
  return g;
}

function approvalGate(parent, p, state) {
  const g = group(parent, 0.98, 0.05, 0.49);
  rounded(g, 0.19, 0.58, 0.23, p.teal, 0, 0.3, 0, 0.035);
  const hinge = group(g, 0, 0.59, 0.025);
  rounded(hinge, 0.6, 0.075, 0.08, p.cream, -0.26, 0, 0, 0.025);
  for (let i = 0; i < 3; i++) {
    const stripe = rounded(hinge, 0.065, 0.079, 0.006, p.copper, -0.45 + i * 0.15, 0, 0.045, 0.003);
    stripe.rotation.z = -0.25;
  }
  const signal = sphere(g, 0.055, p.glow.clone(), 0, 0.82, 0.015);
  ring(g, 0.074, 0.013, p.brass, 0, 0.82, 0.015);
  state.gate = hinge;
  state.signal = signal;
  return g;
}

function scriptStation(parent, p, state) {
  const g = group(parent);
  rounded(g, 1.77, 0.12, 1.05, p.dark, 0, 0.08, 0, 0.045);
  for (const sx of [-1, 1]) {
    rounded(g, 0.22, 1.07, 0.76, p.cream, sx * 0.69, 0.65, -0.12, 0.09);
    rounded(g, 0.1, 1.02, 0.06, p.copper, sx * 0.69, 0.65, 0.29, 0.025);
    bolt(g, sx * 0.69, 0.22, 0.335, p);
    bolt(g, sx * 0.69, 1.05, 0.335, p);
  }
  rounded(g, 1.62, 0.24, 0.76, p.cream, 0, 1.18, -0.12, 0.1);
  rounded(g, 0.49, 0.29, 0.07, p.brass, 0, 1.4, -0.1, 0.05);
  label(g, '03', 0.42, 0.21, 0, 1.41, -0.058);
  rounded(g, 1.14, 0.84, 0.1, p.teal, 0, 0.66, -0.44, 0.06);
  for (const y of [0.94, 0.69]) {
    const roller = cylinder(g, 0.105, 1.05, p.steel, 0, y, 0.25);
    roller.rotation.z = Math.PI / 2;
    state.rollers.push(roller);
    for (const sx of [-1, 1]) {
      sphere(g, 0.13, p.copper, sx * 0.56, y, 0.25);
    }
  }
  state.paper = scriptPaper(g, p);
  state.wheels.push(wheel(g, 0.87, 0.84, 0.26, 0.22, p));
  state.wheels.push(wheel(g, 0.89, 0.43, 0.26, 0.14, p));
  state.needles.push(gauge(g, -0.69, 0.68, 0.38, p));
  approvalGate(g, p, state);
  state.pressLamp = lamp(g, -0.45, 1.31, -0.03, p);
  label(g, 'SCRIPT PRESS', 1.13, 0.17, 0, 0.13, 0.55);
  flange(g, -0.93, 0.5, 0, p, Math.PI / 2);
  flange(g, 1.25, 0.5, 0, p, Math.PI / 2);
  return g;
}

function voiceStation(parent, p, state) {
  const g = chassis(parent, 'VOICE', 4, p, p.teal);
  rounded(g, 1.22, 0.52, 0.04, p.dark, 0, 0.63, 0.3, 0.04);
  for (let i = 0; i < 23; i++) {
    const bar = rounded(g, 0.024, 0.24, 0.01, p.paper, -0.52 + i * 0.047, 0.63, 0.33, 0.006);
    state.wave.push(bar);
  }
  for (const x of [-0.42, 0.42]) {
    const dial = wheel(g, x, 0.3, 0.36, 0.075, p);
    state.wheels.push(dial);
  }
  return g;
}

function designStation(parent, p, state) {
  const g = chassis(parent, 'DESIGN', 5, p);
  rounded(g, 1.2, 0.66, 0.05, p.dark, 0, 0.64, 0.31, 0.035);
  for (let i = 0; i < 3; i++) {
    rounded(g, 0.3, 0.43, 0.02, p.paper, (i - 1) * 0.37, 0.64, 0.35, 0.012);
    sphere(g, 0.065, i === 1 ? p.teal : p.copper, (i - 1) * 0.37, 0.68, 0.38);
    rounded(g, 0.18, 0.02, 0.01, p.brass, (i - 1) * 0.37, 0.49, 0.38, 0.004);
  }
  state.needles.push(gauge(g, 0.65, 0.95, 0.34, p));
  return g;
}

function filmReel(parent, x, y, z, p) {
  const g = group(parent, x, y, z);
  const disc = cylinder(g, 0.19, 0.04, p.steel);
  disc.rotation.x = Math.PI / 2;
  for (let i = 0; i < 5; i++) {
    const a = i * TAU / 5;
    const hole = cylinder(g, 0.045, 0.045, p.dark, Math.cos(a) * 0.11, Math.sin(a) * 0.11, 0.025);
    hole.rotation.x = Math.PI / 2;
  }
  sphere(g, 0.03, p.brass, 0, 0, 0.05);
  return g;
}

function animationStation(parent, p, state) {
  const g = chassis(parent, 'ANIMATION', 6, p, p.teal);
  rounded(g, 0.76, 0.45, 0.06, p.dark, 0, 0.64, 0.32, 0.035);
  label(g, 'PLAY', 0.49, 0.18, 0, 0.65, 0.361, '#283834', '#eee0bf');
  for (const x of [-0.43, 0.43]) {
    state.reels.push(filmReel(g, x, 1.05, 0.28, p));
  }
  return g;
}

function reviewStation(parent, p, state) {
  const g = chassis(parent, 'REVIEW + EXPORT', 7, p);
  rounded(g, 1.08, 0.52, 0.04, p.dark, 0, 0.66, 0.31, 0.035);
  label(g, 'CHECK', 0.82, 0.29, 0, 0.66, 0.34, '#356b65', '#fff0d1');
  for (let i = 0; i < 6; i++) {
    const roller = cylinder(g, 0.055, 0.62, p.steel, -0.47 + i * 0.18, 0.1, 0.6);
    roller.rotation.x = Math.PI / 2;
  }
  state.exportLamp = lamp(g, 0.62, 1.01, 0.07, p);
  return g;
}

function feedbackStation(parent, p, state) {
  const g = chassis(parent, 'FEEDBACK', 8, p, p.teal);
  const telescope = group(g, 0, 0.84, 0.1);
  telescope.rotation.z = -0.5;
  const barrel = cylinder(telescope, 0.11, 0.72, p.copper, 0, 0.1, 0);
  barrel.rotation.z = Math.PI / 2;
  for (const x of [-0.35, 0.35]) {
    const cap = cylinder(telescope, 0.14, 0.06, p.brass, x, 0.1, 0);
    cap.rotation.z = Math.PI / 2;
  }
  rodBetween(g, [-0.22, 0.24, 0], [0, 0.83, 0], 0.035, p.brass);
  rodBetween(g, [0.22, 0.24, 0], [0, 0.83, 0], 0.035, p.brass);
  state.telescope = telescope;
  return g;
}

function factoryBackdrop(k, root, p) {
  k.rooms.room(root, {wall: 'oat', width: 30, depth: 30, back: -4.1, side: 13, rail: false, lamps: false});
  rounded(root, 30, 10, .08, surface(0x8a7b61, 0, .98), 0, 13.9, -4.13, .01);
  for (const x of [-5, 0, 5]) {
    rounded(root, 3.7, 7.4, 0.09, p.dark, x, 4.4, -3.99, 0.06);
    const glassMat = new THREE.MeshStandardMaterial({color: 0x9caa9b, roughness: 0.7, emissive: 0x6b6550, emissiveIntensity: 0.12});
    rounded(root, 3.48, 7.18, 0.05, glassMat, x, 4.4, -3.92, 0.02);
    for (let j = 0; j < 3; j++) rounded(root, 0.055, 7.2, 0.06, p.walnut, x - 0.88 + j * 0.88, 4.4, -3.85, 0.01);
    for (let j = 0; j < 6; j++) rounded(root, 3.5, 0.055, 0.06, p.walnut, x, 1.45 + j * 1.18, -3.85, 0.01);
  }
  for (const x of [-5.6, 5.6]) {
    rodBetween(root, [x, 0, -2.8], [x, 8.5, -2.8], 0.085, p.copper);
  }
}

function factoryStructure(root, p) {
  cylinder(root, 3.65, 0.24, p.walnut, 0, 0.12, 0);
  cylinder(root, 3.68, 0.055, p.brass, 0, 0.25, 0);
  cylinder(root, 3.5, 0.035, p.wood, 0, 0.29, 0);
  for (const x of [-2.9, 2.9]) {
    for (const z of [-0.75, 0.68]) {
      rodBetween(root, [x, 0.3, z], [x, 7.45, z], 0.035, p.copper);
      cylinder(root, 0.085, 0.06, p.brass, x, 0.35, z);
    }
  }
  for (let row = 0; row < 4; row++) {
    rodBetween(root, [-2.9, 0.49 + row * 1.78, -0.75], [2.9, 0.49 + row * 1.78, -0.75], 0.027, p.brass);
  }
}

function buildRoutes(root, p, positions) {
  const routes = [];
  for (let i = 0; i < positions.length - 1; i++) {
    const a = positions[i];
    const b = positions[i + 1];
    const y0 = a[1] + 0.51;
    const y1 = b[1] + 0.51;
    const direction = b[0] > a[0] ? 1 : -1;
    const fromX = a[0] + direction * 0.94;
    const toX = b[0] - direction * 0.94;
    const points = [
      [fromX, y0, 0],
      [fromX + direction * 0.23, y0, 0.14],
      [(fromX + toX) / 2, (y0 + y1) / 2, 0.32],
      [toX - direction * 0.23, y1, 0.14],
      [toX, y1, 0]
    ];
    routes.push(pipe(root, points, p, true));
    for (const [x, y] of [[fromX, y0], [toX, y1]]) {
      flange(root, x, y, 0, p, Math.PI / 2);
    }
  }
  routes.returnRoute = pipe(root, [[2.6,6.5,0],[3.25,6.5,.1],[3.45,5.7,.12],[3.45,1.2,.12],[3.05,.6,.12],[-2.59,1.16,0]], p, true);
  return routes;
}

function capsule(parent, p) {
  const g = group(parent);
  const core = mesh(g, new THREE.CapsuleGeometry(0.065, 0.14, 5, 12), p.glow);
  core.rotation.z = Math.PI / 2;
  const haloMat = new THREE.MeshBasicMaterial({color: C.amber, transparent: true, opacity: 0.12, depthWrite: false});
  const halo = sphere(g, 0.17, haloMat, 0, 0, 0);
  halo.castShadow = false;
  return g;
}

function installChrome() {
  if (document.getElementById('factory-chrome')) return;
  const style = document.createElement('style');
  style.textContent = `
    #factory-chrome{position:absolute;inset:0;pointer-events:none;font-family:Inter,sans-serif;color:#fff0d1}
    .fc-title{position:absolute;left:74px;top:120px;font-size:27px;letter-spacing:6px;font-weight:700}
    .fc-title strong{display:block;font-size:58px;letter-spacing:-1px;margin-top:10px}
    .fc-state{position:absolute;left:76px;top:294px;font-size:25px;letter-spacing:3px;padding:14px 20px;border:1px solid #c9985080;border-radius:8px;background:#24332dd9}
    .fc-rail{position:absolute;left:132px;top:1330px;width:736px;display:flex;justify-content:space-between}
    .fc-rail:before{content:'';position:absolute;left:18px;right:18px;top:21px;height:2px;background:#b58b5188}
    .fc-rail span{position:relative;display:flex;align-items:center;justify-content:center;width:43px;height:43px;border-radius:50%;background:#27362f;border:2px solid #a68350;color:#d5c4a5;font-size:20px;font-weight:700}
    .fc-rail span.on{background:#ffbd51;color:#283834;box-shadow:0 0 22px #ffae4840;border-color:#ffcf7d}
    .fc-next{position:absolute;left:0;right:0;top:1210px;text-align:center;font-size:40px;font-weight:700;letter-spacing:3px;color:#fff0d1;text-shadow:0 2px 12px #1d221b}
    #ov .tiles{top:1416px!important;left:80px!important;right:125px!important}
    #ov .tiles span{font-family:Inter,sans-serif!important;font-size:65px!important;font-weight:700!important;padding:15px 23px 18px!important;background:#24332de8!important;box-shadow:none!important;color:#fff0d1!important;border-radius:9px!important;text-shadow:none!important}
    #ov .tiles span.key{background:#efbd6a!important;color:#283834!important}
    #ov .band{top:1360px!important;background:linear-gradient(transparent,#211c1980,transparent)!important}
  `;
  document.head.appendChild(style);
  const node = document.createElement('div');
  node.id = 'factory-chrome';
  node.innerHTML = `<div class="fc-title">A MINIATURE WORKFLOW<strong>CONTENT FACTORY</strong></div><div class="fc-state">ONE IDEA. EIGHT STATIONS.</div><div class="fc-next"></div><div class="fc-rail">${Array.from({length:8},(_,i)=>`<span>${i+1}</span>`).join('')}</div>`;
  document.getElementById('stage').appendChild(node);
}

function updateChrome(t, cue) {
  const current = t < cue.travel ? 0 : t < cue.follow ? 2 : 3;
  const status = t < cue.travel ? 'ONE IDEA · EIGHT STATIONS' : t < cue.question ? '03 / SCRIPT PRESS' : t < cue.approve ? '03 / WAITING FOR APPROVAL' : t < cue.follow ? '03 / APPROVED' : 'NEXT / THE VOICE CHAMBER';
  document.querySelector('.fc-state').textContent = status;
  document.querySelectorAll('.fc-rail span').forEach((node,i) => node.classList.toggle('on',i===current));
  document.querySelector('.fc-next').textContent = t >= cue.follow ? 'FOLLOW THE BUILD' : '';
}

function timeCues(k) {
  return {
    idea: k.at('idea'), travel: k.at('That idea'),
    script: k.at('script'), question: k.at('But can'),
    leave: k.at('leave'), peak: k.at('Only after'),
    approve: k.at('approve'), follow: k.at('Follow')
  };
}

function makeFactory(k, root) {
  const p = makePalette();
  const world = group(root);
  const state = {
    root: world, p, wheels: [], needles: [], cards: [],
    rollers: [], reels: [], wave: [], cue: timeCues(k), details: []
  };
  factoryBackdrop(k, world, p);
  factoryStructure(world, p);
  const positions = Array.from({length:8}, (_,i) => [i%2 ? 1.65 : -1.65, 0.65 + Math.floor(i/2)*1.78]);
  const helpers = {group,rounded,cylinder,sphere,ring,rodBetween,label,bolt,flange,wheel,gauge,pipe,mesh,filmReel};
  positions.forEach(([x,y], i) => {
    const deck = platform(world,x,y,p);
    if(i === 2) {
      const press=scriptStation(deck,p,state);
      detailPress(helpers,press,p,state);
    } else buildMachine(i,helpers,deck,p,state);
  });
  state.routes = buildRoutes(world,p,positions);
  state.returnRoute=state.routes.returnRoute;
  addFlows(helpers,state);
  state.token = capsule(world,p);
  state.positions = positions;
  installChrome();
  k.scene.environmentIntensity = 0.38;
  const approve = state.cue.approve;
  k.sound(state.cue.travel, 'whoosh', -20);
  k.sound(state.cue.script, 'type', -23);
  k.sound(approve, 'click', -19);
  k.sound(state.cue.follow, 'whoosh', -24);
  return state;
}

function animateToken(state, t) {
  const {cue, routes, token} = state;
  let route = routes[0];
  let u = smooth((t - cue.idea + 1.2) / 2.4);
  if (t >= cue.travel) {
    route = routes[1];
    u = smooth((t - cue.travel) / Math.max(.2, cue.script - cue.travel));
  }
  let point = route.getPointAt(u);
  if (t >= cue.script) {
    const progress = smooth((t - cue.script) / 1.1);
    point = new THREE.Vector3(mix(-2.59, -0.99, progress), 2.94, mix(0, .51, progress));
  }
  if (t >= cue.approve) {
    const progress = smooth((t - cue.approve - .12) / 1.4);
    point = new THREE.Vector3(mix(-.99, -.36, progress), 2.94, .51 * (1-progress));
  }
  if (t >= cue.follow) {
    route = routes[2];
    point = route.getPointAt(smooth((t - cue.follow) / 3.4));
  }
  token.position.copy(point);
  token.scale.setScalar(1 + .06 * Math.sin(t * 4.5));
}

function animateMechanisms(state, t) {
  state.wheels.forEach((g,i) => { g.rotation.z = t * (i%2 ? -.7 : .7) + i*.5; });
  state.reels.forEach((g,i) => { g.rotation.z = t * (.6 + i*.12); });
  state.needles.forEach((g,i) => { g.rotation.z = -.45 + .18*Math.sin(t*1.7+i); });
  state.cards.forEach((g,i) => {
    g.position.y = .62 + .025*Math.sin(t*2+i);
    g.rotation.z = .03*Math.sin(t+i);
  });
  state.rollers.forEach((g,i) => { g.rotation.set(0, t*1.3*(i ? -1 : 1), Math.PI/2, 'ZYX'); });
  state.wave.forEach((bar,i) => { bar.scale.y = .3 + .7*Math.abs(Math.sin(i*.6+t*2.6)); });
  const feed=(1-Math.cos(t*2.8))*.5;
  state.paper.position.y = .57 - .035*feed;
  state.paper.scale.y = 1+.075*feed;
  if(state.telescope) state.telescope.rotation.z = -.5 + .025*Math.sin(t*.8);
  const opening = smooth((t-state.cue.approve)/.45);
  state.gate.rotation.z = -opening * Math.PI/2;
  state.signal.material.color.set(t >= state.cue.approve ? C.green : C.amber);
  state.signal.material.emissive.set(t >= state.cue.approve ? C.green : C.amber);
  state.signal.material.emissiveIntensity = .7 + .12*Math.sin(t*4);
  state.pressLamp.material.emissiveIntensity = .9 + .13*Math.sin(t*3);
  if(state.exportLamp) state.exportLamp.material.emissiveIntensity = .5 + .1*Math.sin(t*2);
}

function cameraPose(cue, t) {
  const start = [10.7, 7.4, 19.9];
  const orbit = [5.8, 6.6, 18.1];
  const close = [-1.05, 3.6, 5.25];
  const inspect = [-.25, 3.48, 4.65];
  const gate = [-1.6, 3.65, 4.8];
  const exit = [4.5, 5.3, 13.8];
  const wideLook = [0, 3.65, 0];
  const pressLook = [-1.55, 3.17, .18];
  const gateLook = [-1.15, 3.13, .28];
  let pos, look;
  if (t < cue.travel) {
    const u=smooth(t/cue.travel);
    pos=lerp3(start,orbit,u);
    look=wideLook;
  } else if (t < cue.script) {
    const u=smooth((t-cue.travel)/(cue.script-cue.travel));
    pos=lerp3(orbit,close,u);
    look=lerp3(wideLook,pressLook,u);
  } else if (t < cue.question) {
    pos=lerp3(close,[-.9,3.58,5.15],smooth((t-cue.script)/(cue.question-cue.script)));
    look=pressLook;
  } else if (t < cue.peak) {
    const u=smooth((t-cue.question)/(cue.peak-cue.question));
    pos=lerp3([-.9,3.58,5.15],inspect,u);
    look=lerp3(pressLook,gateLook,u);
  } else if (t < cue.follow) {
    const u=smooth((t-cue.peak)/(cue.follow-cue.peak));
    pos=lerp3(inspect,gate,u);
    look=gateLook;
  } else {
    const u=smooth((t-cue.follow)/(14-cue.follow));
    pos=lerp3(gate,exit,u);
    look=lerp3(gateLook,[-.1,3.35,0],u);
  }
  return {pos, look, focus:look, fov:36, ap:.00018, kick:[0,0,0]};
}

export function build(k, shot) {
  if (!k.factoryWorld) k.factoryWorld = makeFactory(k, shot.root);
  shot.factory = k.factoryWorld;
}

export function frame(k, t, shot) {
  const state = shot.factory;
  if (state.root.parent !== shot.root) shot.root.add(state.root);
  animateToken(state,t);
  animateMechanisms(state,t);
  animateDetails(state,t);
  updateChrome(t,state.cue);
}

export function view(k, t, shot) {
  return cameraPose(shot.factory.cue,t);
}

export function lights(k, t, shot, rig, at) {
  rig.key.position.copy(at(-3.5,8.8,7));
  rig.key.target.position.copy(at(0,3.6,0));
  rig.key.intensity=24;
  rig.key.distance=30;
  rig.key.decay=1.6;
  rig.key.angle=1.0;
  rig.key.penumbra=.7;
  rig.accent.position.copy(at(4.2,7.2,-1));
  rig.accent.target.position.copy(at(0,3.8,0));
  rig.accent.intensity=18;
  rig.accent.distance=24;
  rig.accent.angle=.9;
  rig.fill.position.copy(at(0,6,9));
  rig.fill.target.position.copy(at(0,3.1,0));
  rig.fill.intensity=10;
  rig.fill.distance=28;
  rig.fill.angle=1.1;
  rig.rim.color.set(0xf7ce90);
  rig.rim.intensity=.7;
  rig.rim.position.copy(at(1,6,-4));
  rig.rim.target.position.copy(at(0,3,0));
  rig.sky.color.set(0xffebc9);
  rig.sky.groundColor.set(0x49301c);
  rig.sky.intensity=.6;
}
