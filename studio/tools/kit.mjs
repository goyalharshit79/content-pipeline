#!/usr/bin/env node
// kit.mjs · the one command for making a reel. `node tools/kit.mjs` alone prints the verbs (from the COMMANDS table below).
// What a mode's page has to publish is in tools/session.mjs and modes/MODE-RULES.md. Renders queue: one at a time per machine.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { once } from 'node:events';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { spawn, spawnSync } from 'node:child_process';
import { serve, SKILL } from './server.mjs';
import { exclusive, openReel } from './session.mjs';
import {
  FPS, OPENING_HOLD, digest, draftRevision, matches, readReceipt, sourceDigest, validateEditorial,
  validateRelease, writeReceipt,
} from './quality.mjs';

const MODES_DIR = path.join(SKILL, 'modes');
const MODES = fs.readdirSync(MODES_DIR).filter((m) => fs.existsSync(path.join(MODES_DIR, m, 'starter')));
const PY = os.platform() === 'win32' ? 'python' : 'python3';
const NUMBER = /^-?\d+(\.\d+)?$/;

/* ── the command line: verb, reel folder, then --flags (a flag takes the next word as its value unless that is a flag too) ── */
const [verb, target, ...rest] = process.argv.slice(2);
const flags = {}, loose = [];
for (let i = 0; i < rest.length; i++) {
  if (!rest[i].startsWith('--')) { loose.push(rest[i]); continue; }
  const next = rest[i + 1], takesValue = next !== undefined && !next.startsWith('--');
  flags[rest[i].slice(2)] = takesValue ? next : true;
  if (takesValue) i++;
}
const text = (name) => (typeof flags[name] === 'string' ? flags[name] : null);
const num = (name, fallback) => (name in flags ? Number(flags[name]) : fallback);

const die = (message) => { console.error(`kit: ${message}`); process.exit(1); };
const readJSON = (file, fallback) => { try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return fallback; } };
const rel = (reel, file) => path.relative(reel.dir, file);

function ffmpeg(args) {
  if (spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' }).status !== 0) die(`ffmpeg failed: ${args.join(' ').slice(0, 300)}`);
}
function runPython(tool, args, required = false) {
  const status = spawnSync(PY, [path.join(SKILL, 'tools', tool), ...args], { stdio: 'inherit' }).status;
  if (required && status !== 0) die(`${tool} failed`);
  process.exitCode = status ?? 1;
}

// the reel in <dir>: its folder, its reel.json and its name; stops with a plain-words reason when it isn't one
function reelAt(dir) {
  if (!dir) die('which reel? give its folder');
  const full = path.resolve(dir), cfg = readJSON(path.join(full, 'reel.json'));
  if (!cfg) die(`${full} has no reel.json, so it isn't a reel yet. Start one: node tools/kit.mjs start ${dir} --style print`);
  if (!MODES.includes(cfg.style)) die(`reel.json asks for style "${cfg.style}", but the kit has: ${MODES.join(', ')}`);
  return { dir: full, cfg, name: cfg.name || path.basename(full) };
}

// the buyer's saved look (host, theme, brand) from ~/.config/content-pipeline/config.json, laid over a new reel's reel.json
function applySavedLook(reel, style) {
  const saved = readJSON(path.join(os.homedir(), '.config', 'content-pipeline', 'config.json'), {});
  const host = saved.host ?? saved.presenter;
  if (host !== undefined && ('host' in reel || 'presenter' in reel || style === 'print')) reel['host' in reel ? 'host' : 'presenter'] = host;
  if (saved.theme && (style === 'print' || style === 'talking'))
    reel.theme = typeof saved.theme === 'string' ? saved.theme : { ...(typeof reel.theme === 'string' ? { preset: reel.theme } : reel.theme || {}), ...saved.theme };
  if (saved.brand && !reel.brand?.handle) reel.brand = { ...reel.brand, ...saved.brand };
  return reel;
}

/* ── verbs ──────────────────────────────────────────────────────────────────────────────────────────────────────────── */
function start() {
  const style = text('style') ?? 'print';
  if (!MODES.includes(style)) die(`--style takes one of: ${MODES.join(', ')}`);
  if (!target) die('usage: kit start <dir> --style <style>');
  const dir = path.resolve(target);
  if (fs.existsSync(path.join(dir, 'reel.json'))) die(`${dir} already holds a reel (reel.json is there)`);
  fs.cpSync(path.join(MODES_DIR, style, 'starter'), dir, { recursive: true });
  for (const sub of ['build', 'audio', 'stills', 'out', 'assets']) fs.mkdirSync(path.join(dir, sub), { recursive: true });
  const reel = applySavedLook({ ...readJSON(path.join(dir, 'reel.json'), {}), style, name: text('name') ?? path.basename(dir) }, style);
  fs.writeFileSync(path.join(dir, 'reel.json'), JSON.stringify(reel, null, 2));
  const next = style === 'talking'
    ? `record your take, then  ${PY} ${path.join(SKILL, 'tools', 'take.py')} ${dir} --video <your-take.mov>`
    : `write script.txt, then  ${PY} ${path.join(SKILL, 'tools', 'voice.py')} ${dir}`;
  console.log(`new ${style} reel: ${dir}\nnext: ${next}`);
}

// a grid of stills, 4 across, for looking at before any video exists
function stillSheet(reel, files, folder) {
  const cols = Math.min(4, files.length), rows = Math.ceil(files.length / cols);
  const list = path.join(folder, '.list.txt'), sheet = path.join(folder, 'sheet.jpg');
  fs.writeFileSync(list, files.map((f) => `file '${f.replace(/'/g, "'\\''")}'`).join('\n'));
  ffmpeg(['-f', 'concat', '-safe', '0', '-i', list, '-vf', `scale=360:640,tile=${cols}x${rows}:padding=6:color=white`, '-frames:v', '1', sheet]);
  fs.rmSync(list);
  console.log(`sheet: ${rel(reel, sheet)}   (open it and LOOK before rendering video)`);
}

async function frames() {
  const reel = reelAt(target);
  const moments = loose.filter((x) => NUMBER.test(x)).map(Number);
  if (!moments.length) die('which moments? e.g.  kit frames <dir> 0.5 2 4.5');
  const folder = path.join(reel.dir, 'stills', text('out') ?? '');   // a builder may ask for its own folder, so nobody overwrites anybody
  fs.mkdirSync(folder, { recursive: true });
  await exclusive(async () => {
    const view = await openReel(reel, { scale: num('scale', 0.5), writeMetadata: false, query: flags.only ? `?only=${flags.only}` : '', page: text('page') ?? 'index.html', fail: die });
    const files = [];
    for (const t of moments) {
      const file = path.join(folder, `t${t.toFixed(2)}.jpg`);
      fs.writeFileSync(file, await view.frameAt(t));
      files.push(file);
    }
    await view.close();
    console.log('frames:', files.map((f) => rel(reel, f)).join(' '));
    if (files.length > 1 || flags.sheet) stillSheet(reel, files, folder);
  });
}

// the ffmpeg process that turns piped JPEG frames into an H.264 file
function encoder({ fps, sub, w, h, final, out }) {
  const blend = sub > 1 ? `tmix=frames=${sub},select='not(mod(n\\,${sub}))',setpts=N/(${fps}*TB),` : '';
  return spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(fps * sub), '-i', '-',
    '-vf', `${blend}scale=${w}:${h}:flags=lanczos,format=yuv420p`, '-r', String(fps), '-c:v', 'libx264',
    '-preset', final ? 'medium' : 'veryfast', '-crf', String(final ? 16 : 22), '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
}

const buildFile = (reel, name) => path.join(reel.dir, 'build', name);

function currentDraft(reel, inputs) {
  const draft = readReceipt(buildFile(reel, 'draft-receipt.json'), 'Render a full draft with kit render first.');
  if (draft.inputs !== inputs ||
      !matches(buildFile(reel, 'draft.mp4'), draft.video) ||
      !matches(buildFile(reel, 'draft-motion-mask.json'), draft.mask)) {
    throw new Error('Draft is stale or changed. Render a new full draft.');
  }
  return draft;
}

async function reviewDraft() {
  const reel = reelAt(target);
  await exclusive(async () => {
    const inputs = sourceDigest(reel, SKILL);
    const draft = currentDraft(reel, inputs);
    const reviewFile = path.join(reel.dir, 'quality-review.json');
    const review = readReceipt(reviewFile, 'Complete quality-review.json for the current draft. See studio/KIT.md.');
    const editorialHash = digest(reviewFile);
    validateEditorial(review, draft);
    runPython('pace.py', [reel.dir, buildFile(reel, 'draft.mp4'), '--mask', buildFile(reel, 'draft-motion-mask.json')], true);
    runPython('effort.py', [reel.dir], true);
    if (inputs !== sourceDigest(reel, SKILL) || !matches(reviewFile, editorialHash)) {
      throw new Error('Inputs changed during review. Render and review the current reel.');
    }
    currentDraft(reel, inputs);
    writeReceipt(buildFile(reel, 'quality-pass.json'), {
      inputs, draft: draft.video, mask: draft.mask, editorial: editorialHash,
    });
    console.log('Quality gates passed for the current draft.');
  });
}

function currentReview(reel, inputs) {
  const draft = currentDraft(reel, inputs);
  const reviewFile = path.join(reel.dir, 'quality-review.json');
  const approved = readReceipt(buildFile(reel, 'quality-pass.json'), 'Run kit review on the current draft before release.');
  if (approved.inputs !== inputs || approved.draft !== draft.video || approved.mask !== draft.mask ||
      !matches(reviewFile, approved.editorial)) {
    throw new Error('Quality review is stale. Review the current draft with kit review.');
  }
  validateEditorial(readReceipt(reviewFile, 'Editorial review is missing.'), draft);
  return approved;
}

async function render() {
  const reel = reelAt(target);
  const final = Boolean(flags.final);
  const preview = ['from', 'to', 'scale', 'fps', 'blur', 'out'].some(flag => flag in flags);
  if (final && preview) throw new Error('Use kit render --final without preview flags.');
  const scale = num('scale', final ? 1 : 0.5);
  const fps = num('fps', FPS);
  const sub = num('blur', 1);
  const name = final ? 'video.mp4' : preview ? 'preview.mp4' : 'draft.mp4';
  const out = path.resolve(reel.dir, text('out') ?? 'build/' + name);
  const relative = rel(reel, out).toLowerCase();
  if (preview && (relative === 'out' || relative.startsWith('out' + path.sep) ||
      ['draft.mp4', 'video.mp4'].some(file => relative === path.join('build', file)))) {
    throw new Error('Preview renders must use a separate file outside out/ and the canonical renders.');
  }

  await exclusive(async () => {
    const inputs = preview ? null : sourceDigest(reel, SKILL);
    const approval = final ? currentReview(reel, inputs) : null;
    const receipt = buildFile(reel, final ? 'final-receipt.json' : 'draft-receipt.json');
    if (!preview) fs.rmSync(receipt, { force: true });
    fs.mkdirSync(path.dirname(out), { recursive: true });
    const view = await openReel(reel, { scale, fail: die, writeMetadata: false });
    const from = num('from', 0);
    const to = Math.min(num('to', view.info.seconds), view.info.seconds);
    const w = Math.round((1080 * scale) / 2) * 2;
    const h = Math.round((1920 * scale) / 2) * 2;
    const frames = Math.round((to - from) * fps);
    const began = Date.now();
    const elapsed = () => Math.round((Date.now() - began) / 1000);

    async function* capture() {
      for (let k = 0; k < frames * sub; k++) {
        yield await view.frameAt(from + k / (fps * sub), final ? 0.95 : 0.88);
        if (k % 30 === 0) process.stdout.write(`\r${Math.round((100 * k) / (frames * sub))}%  ${elapsed()}s `);
      }
    }

    try {
      if (!(frames > 0 && fps > 0 && Number.isInteger(sub) && sub > 0 && w > 0 && h > 0)) {
        throw new Error('Render needs a positive frame count, scale, frame rate, and blur sample count.');
      }
      const pipe = encoder({ fps, sub, w, h, final, out });
      const done = once(pipe, 'close');
      try {
        const [, [status]] = await Promise.all([pipeline(Readable.from(capture()), pipe.stdin), done]);
        if (status !== 0) throw new Error('FFmpeg could not encode the render.');
      } catch (error) {
        pipe.kill();
        await done.catch(() => {});
        throw error;
      }
    } finally {
      await view.close();
    }
    if (process.exitCode) throw new Error('Resolve page or frame errors before using this render.');
    if (!preview) {
      if (sourceDigest(reel, SKILL) !== inputs) throw new Error('Inputs changed during render. Render again.');
      const video = digest(out);
      if (final) {
        if (JSON.stringify(currentReview(reel, inputs)) !== JSON.stringify(approval)) {
          throw new Error('Review changed during final render. Render again.');
        }
        const cues = buildFile(reel, 'sfx.json');
        writeReceipt(cues, view.info.cues ?? []);
        writeReceipt(receipt, { inputs, approval, video, cues: digest(cues), frames });
      } else {
        const mask = buildFile(reel, 'draft-motion-mask.json');
        writeReceipt(mask, view.info.mask ?? []);
        writeReceipt(buildFile(reel, 'motion_mask.json'), view.info.mask ?? []);
        writeReceipt(buildFile(reel, 'sfx.json'), view.info.cues ?? []);
        const draft = { inputs, video, mask: digest(mask) };
        writeReceipt(receipt, draft);
        fs.rmSync(buildFile(reel, 'quality-pass.json'), { force: true });
        fs.rmSync(buildFile(reel, 'final-receipt.json'), { force: true });
        console.log(`\nDraft revision: ${draftRevision(draft)}`);
      }
    }
    console.log(`\nrender: ${rel(reel, out)}  (${(to - from).toFixed(2)} s, ${w}x${h}, ${fps} fps, ${elapsed()} s)`);
  });
}

function sound() { runPython('sound.py', [reelAt(target).dir, ...rest], true); }

async function exportReel() {
  const reel = reelAt(target);
  await exclusive(async () => {
    const inputs = sourceDigest(reel, SKILL);
    const approval = currentReview(reel, inputs);
    const picture = buildFile(reel, 'video.mp4');
    const cues = buildFile(reel, 'sfx.json');
    const final = readReceipt(buildFile(reel, 'final-receipt.json'), 'Run kit render --final before export.');
    if (final.inputs !== inputs || JSON.stringify(final.approval) !== JSON.stringify(approval) ||
        !matches(picture, final.video) || !matches(cues, final.cues) ||
        !Number.isSafeInteger(final.frames) || final.frames <= 0) {
      throw new Error('Final render is stale or changed. Run kit render --final again.');
    }
    runPython('sound.py', [reel.dir], true);
    const mix = buildFile(reel, 'mix.wav');
    const staged = buildFile(reel, 'release-preview.mp4');
    const out = path.join(reel.dir, 'out', reel.name + '.mp4');
    if (path.dirname(out) !== path.join(reel.dir, 'out')) throw new Error('Reel name must be a filename.');
    try {
      ffmpeg(['-i', picture, '-i', mix, '-map', '0:v', '-map', '1:a',
        '-vf', `tpad=start=${OPENING_HOLD * FPS}:start_mode=clone,format=yuv420p`,
        '-af', `adelay=${OPENING_HOLD * 1000}:all=1,apad`,
        '-t', (final.frames / FPS + OPENING_HOLD).toFixed(6),
        '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-maxrate', '12M', '-bufsize', '24M',
        '-profile:v', 'high', '-r', String(FPS), '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
        '-movflags', '+faststart', staged]);
      validateRelease(staged, final.frames);
      if (sourceDigest(reel, SKILL) !== inputs || !matches(picture, final.video) || !matches(cues, final.cues) ||
          JSON.stringify(currentReview(reel, inputs)) !== JSON.stringify(approval)) {
        throw new Error('The reel changed during export. Rebuild the current revision.');
      }
      fs.mkdirSync(path.dirname(out), { recursive: true });
      fs.renameSync(staged, out);
      console.log('export:', path.relative(process.cwd(), out));
    } finally {
      fs.rmSync(staged, { force: true });
    }
  });
}

async function live() {
  const reel = reelAt(target);
  const { url } = await serve(reel.dir, reel.cfg.style, num('port', 0));
  console.log(`live: ${url}/index.html?play     one frame: ${url}/index.html?t=3.5     (Ctrl+C to stop)`);
}

const COMMANDS = {
  start: [start, '<dir> --style print|depth|talking [--name n]', 'a new reel from that mode\'s starter'],
  frames: [frames, '<dir> 1.2 3.4 … [--scale 0.5] [--only <shot>] [--out <folder>] [--page other.html]',
    'stills → <dir>/stills[/<folder>]/ + sheet.jpg (--only presenter: the print presenter sheet)'],
  render: [render, '<dir> [--final] [--from s --to s] [--fps 30] [--blur 2] [--out file]', 'half-size draft → build/draft.mp4 · --final (1080x1920) → build/video.mp4'],
  pace: [() => runPython('pace.py', [reelAt(target).dir, ...rest]), '<dir>', 'does it keep moving? a score and the still stretches'],
  effort: [() => runPython('effort.py', [reelAt(target).dir]), '<dir>', 'built for THIS script, or from ready-made pieces?'],
  review: [reviewDraft, '<dir>', 'record a passing editorial and automated review for the current draft'],
  sound: [sound, '<dir>', 'voice + effects (+ music) → build/mix.wav'],
  export: [exportReel, '<dir>', 'verify and export the current approved reel with a one-second silent opener'],
  live: [live, '<dir> [--port n]', 'serve the reel and print a link to watch it play'],
};

if (!COMMANDS[verb]) {
  console.log('kit · start a reel, look at it, render it, check it, ship it\n');
  for (const [name, [, usage, what]] of Object.entries(COMMANDS)) console.log(`  node tools/kit.mjs ${name} ${usage}\n      ${what}`);
  process.exit(verb ? 1 : 0);
}
try {
  await COMMANDS[verb][0]();
} catch (error) {
  console.error('kit:', error.message);
  process.exitCode = 1;
}
