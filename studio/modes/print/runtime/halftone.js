// ───────────────────────── riso compositor (WebGL) ─────────────────────────
// Composites the two 2D layers into the output canvas, like a two-drum riso print on warm stock:
//   T (tone)  → printed as an engraved LINE screen: grey/black = key-ink lines (45°), pure red #FF0000 = accent-ink lines (-45°, with a
//               small mis-registration), pure green #00FF00 = second-ink lines (0°). Where two inks overlap they crosshatch. White = paper.
//               Cell 6 px: one line per cell, its thickness carries the tone.
//   K (ink)   → crisp, composited on top untouched (lines, type, UI, the presenter).
// Paper: the theme colour with a soft accent-tinted bloom in two corners and a static fibre mottle.
// Plus: a SHUTTER WIPE between scenes (diagonal blinds that close, then open on the new scene) and paper grain re-seeded at 24 fps.
function makeHalftone(out, toneC, inkC) {
  const gl = out.getContext('webgl', { preserveDrawingBuffer: true, antialias: false, premultipliedAlpha: false });
  if (!gl) throw new Error('WebGL is not available in this browser');
  const VS = `attribute vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`;
  const FS = `
precision highp float;
uniform sampler2D uTone, uInk;
uniform vec2 uRes;
uniform float uTime, uWipe, uMode, uCell, uAngK, uAngR, uAng2, uSq, uGrain, uBloom;
uniform vec2 uMis;
uniform vec3 uWipeCol, uPaper, uBlush, uRedInk, uInk2, uInkK;
// tone encoding: black = 1 - max(rgb); accent = r - max(g,b); second ink = g - max(r,b)
float dens(vec4 s, float ch) { return ch < 0.5 ? 1.0 - max(s.r, max(s.g, s.b)) : ch < 1.5 ? s.r - max(s.g, s.b) : s.g - max(s.r, s.b); }
// the engraved line screen: parallel lines at angle ang, one per cell, whose thickness carries the tone (a hairline in the
// light areas, merging into solid in the dark), with a slight hand wobble along each line like a burin cut
float screen(vec2 px, float ang, float cell, float ch) {
  float c = cos(ang), s = sin(ang);
  vec2 q = vec2(c*px.x + s*px.y, -s*px.x + c*px.y) / cell;
  float cov = 0.0;
  for (int j = -1; j <= 1; j++) {
    float row = floor(q.y) + float(j) + 0.5;
    vec2 w = vec2(q.x, row) * cell;
    vec2 cp = vec2(c*w.x - s*w.y, s*w.x + c*w.y);
    float d = clamp(dens(texture2D(uTone, cp / uRes), ch), 0.0, 1.0);
    d = smoothstep(0.04, 0.96, d);
    float wob = sin(q.x * 0.9 + row * 1.7) * 0.05 * d;
    float hw = d * 0.56 + wob;
    float dist = abs(q.y - row);
    cov = max(cov, clamp((hw - dist) * cell + 0.5, 0.0, 1.0) * step(0.02, d));
  }
  return cov;
}
float wipeField(vec2 uv) {
  if (uMode < 0.5) return (uv.x * 0.55 + uv.y * 0.9) / 1.45;
  if (uMode < 1.5) return length((uv - 0.5) * vec2(0.5625, 1.0)) * 1.75;
  if (uMode < 2.5) return 1.0 - uv.y;
  return uv.x;
}
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float vnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }
void main() {
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 uv = px / uRes;
  // warm stock: two soft blooms (top-right, bottom-left) + a static fibre mottle
  vec2 a = (uv - vec2(0.9, 0.04)) * vec2(1.0, 1.7778), b = (uv - vec2(0.06, 0.96)) * vec2(1.0, 1.7778);
  float bloom = max(1.0 - smoothstep(0.0, 0.62, length(a)), 0.8 * (1.0 - smoothstep(0.0, 0.52, length(b)))) * uBloom;
  vec3 col = mix(uPaper, uBlush, bloom);
  float fib = vnoise(px / 140.0) * 0.6 + vnoise(px / 38.0) * 0.4;
  col *= 1.0 - (fib - 0.5) * 0.035;
  col = mix(col, uRedInk, screen(px + uMis, uAngR, uCell, 1.0));
  col = mix(col, uInk2, screen(px, uAng2, uCell, 2.0));
  col = mix(col, uInkK, screen(px, uAngK, uCell, 0.0));
  vec4 ink = texture2D(uInk, uv);
  col = mix(col, ink.rgb, ink.a);
  if (uWipe > 0.0 && uWipe < 2.0) {
    // shutter: diagonal blinds, each closes from its upper edge, staggered along the wipe direction; then opens on the new scene
    float band = uRes.y / 7.0;
    float s = (px.x * 0.5 + px.y) / band;
    float k = floor(s), fr = fract(s);
    vec2 cuv = vec2(uv.x, clamp((k + 0.5) * band / uRes.y, 0.0, 1.0));
    float f = clamp(wipeField(mix(uv, cuv, 0.65)), 0.0, 1.0);
    float cover = uWipe <= 1.0 ? clamp(uWipe * 2.0 - f * 0.68, 0.0, 1.0) : 1.0 - clamp((uWipe - 1.0) * 2.0 - f * 0.68, 0.0, 1.0);
    float edge = 1.5 / band;
    float cov = uWipe <= 1.0 ? 1.0 - smoothstep(cover - edge, cover + edge, fr) : smoothstep(1.0 - cover - edge, 1.0 - cover + edge, fr);
    col = mix(col, uWipeCol, cov);
  }
  col += (hash(px + fract(uTime * 7.13) * 100.0) - 0.5) * uGrain;
  gl_FragColor = vec4(col, 1.0);
}`;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog); gl.useProgram(prog);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(prog, n);
  const tex = unit => {
    const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  };
  const texTone = tex(0), texInk = tex(1);
  gl.uniform1i(U('uTone'), 0); gl.uniform1i(U('uInk'), 1);
  gl.uniform2f(U('uRes'), out.width, out.height);
  gl.viewport(0, 0, out.width, out.height);
  const rgb = hex => { const n = parseInt(hex.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
  // o: { t, paper, accent, ink2, ink, wipe: {p, mode, col}, cell, angK, angR, ang2, sq, grain, bloom, mis: [dx, dy] }
  return function draw(o) {
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, texTone);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, toneC);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, texInk);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, inkC);
    const pa = rgb(o.paper), ac = rgb(o.accent);
    gl.uniform3f(U('uPaper'), ...pa); gl.uniform3f(U('uRedInk'), ...ac);
    gl.uniform3f(U('uBlush'), ...pa.map((v, i) => v + (ac[i] - v) * 0.08)); gl.uniform1f(U('uBloom'), o.bloom ?? 1);
    gl.uniform2f(U('uMis'), ...(o.mis || [1.6, -1.2]));
    gl.uniform3f(U('uInk2'), ...rgb(o.ink2)); gl.uniform3f(U('uInkK'), ...rgb(o.ink || '#111111'));
    gl.uniform1f(U('uWipe'), o.wipe ? o.wipe.p : 0); gl.uniform1f(U('uMode'), o.wipe ? o.wipe.mode : 0);
    gl.uniform3f(U('uWipeCol'), ...rgb(o.wipe ? o.wipe.col : '#111111'));
    gl.uniform1f(U('uTime'), Math.floor(o.t * 24) / 24);
    gl.uniform1f(U('uCell'), o.cell ?? 6); gl.uniform1f(U('uAngK'), o.angK ?? 0.785); gl.uniform1f(U('uAngR'), o.angR ?? -0.785);
    gl.uniform1f(U('uAng2'), o.ang2 ?? 0.0); gl.uniform1f(U('uSq'), o.sq ?? 0.45); gl.uniform1f(U('uGrain'), o.grain ?? 0.03);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
}
