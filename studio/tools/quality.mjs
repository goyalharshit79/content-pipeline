import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';

export const OPENING_HOLD = 1;
export const FPS = 30;

export function digest(file) {
  const hash = createHash('sha256');
  const buffer = Buffer.alloc(1024 * 1024);
  const fd = fs.openSync(file, 'r');
  try {
    for (let bytes; (bytes = fs.readSync(fd, buffer)) > 0;) {
      hash.update(buffer.subarray(0, bytes));
    }
    return hash.digest('hex');
  } finally {
    fs.closeSync(fd);
  }
}

function listFiles(dir, skip = new Set()) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    if (skip.has(entry.name) || entry.name === '__pycache__') return [];
    const file = path.join(dir, entry.name);
    if (entry.isSymbolicLink()) throw new Error(`Use a local copy instead of a symlink for reel inputs: ${file}`);
    return entry.isDirectory() ? listFiles(file) : [file];
  });
}

export function sourceDigest(reel, studio) {
  const project = listFiles(reel.dir, new Set([
    '.git', 'build', 'out', 'stills', 'vo_raw', 'quality-review.json',
  ]));
  for (const name of ['words.json', 'face.json']) {
    const file = path.join(reel.dir, 'build', name);
    if (fs.existsSync(file)) project.push(file);
  }
  if (reel.cfg.music) project.push(path.resolve(reel.dir, reel.cfg.music));
  const mode = path.join(studio, 'modes', reel.cfg.style);
  const inputs = [
    ...project,
    ...listFiles(path.join(mode, 'runtime')),
    ...listFiles(path.join(mode, 'parts')),
    ...listFiles(path.join(studio, 'fonts')),
    ...listFiles(path.join(studio, 'tools')),
    path.join(studio, 'package-lock.json'),
  ];
  return createHash('sha256').update(JSON.stringify(
    [...new Set(inputs)].sort().map(file => [file, digest(file)]),
  )).digest('hex');
}

export function readReceipt(file, nextStep) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    throw new Error(nextStep);
  }
}

export function writeReceipt(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
}

export function matches(file, hash) {
  return typeof hash === 'string' && fs.existsSync(file) && digest(file) === hash;
}

export function draftRevision(draft) {
  return createHash('sha256').update(JSON.stringify([draft.inputs, draft.video, draft.mask])).digest('hex');
}

export function validateEditorial(review, draft) {
  if (review?.draftRevision !== draftRevision(draft)) {
    throw new Error('Editorial review must cite the revision printed for the current draft.');
  }
  for (const field of ['hookAndPayoff', 'claimsAndSources', 'visualFlow', 'captionsAndFraming', 'audio']) {
    if (typeof review[field] !== 'string' || !review[field].trim()) {
      throw new Error(`Editorial review needs a finding for ${field}.`);
    }
  }
  if (review.verdict !== 'pass') throw new Error('Resolve editorial findings and record a passing review.');
}

export function validateRelease(file, sceneFrames) {
  const result = spawnSync('ffprobe', [
    '-v', 'error', '-show_streams', '-show_format', '-of', 'json', file,
  ], { encoding: 'utf8' });
  if (result.status !== 0) throw new Error('ffprobe could not read the encoded release.');
  const { streams, format } = JSON.parse(result.stdout);
  const video = streams.find(stream => stream.codec_type === 'video');
  const audio = streams.find(stream => stream.codec_type === 'audio');
  const totalFrames = sceneFrames + OPENING_HOLD * FPS;
  const duration = totalFrames / FPS;
  const audioDuration = Number(audio?.duration);
  const containerDuration = Number(format?.duration);
  if (video?.codec_name !== 'h264' || video.width !== 1080 || video.height !== 1920 ||
      video.avg_frame_rate !== `${FPS}/1` || Number(video.nb_frames) !== totalFrames ||
      audio?.codec_name !== 'aac' || !Number.isFinite(audioDuration) || !Number.isFinite(containerDuration) ||
      Math.abs(audioDuration - duration) > 1 / FPS || Math.abs(containerDuration - duration) > 1 / FPS) {
    throw new Error('Encoded release must have 1080×1920 H.264 at 30 fps, AAC audio, and the expected duration.');
  }
}
