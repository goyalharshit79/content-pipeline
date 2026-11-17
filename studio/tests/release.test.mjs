import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const kit = fileURLToPath(new URL('../tools/kit.mjs', import.meta.url));
const env = { ...process.env, PYTHONUTF8: '1' };

function run(program, args) {
  const result = spawnSync(program, args, { env, maxBuffer: 4 * 1024 * 1024 });
  if (result.error) throw result.error;
  return result;
}

test('releases require a current passing review and open with a silent thumbnail', t => {
  const temp = fs.realpathSync(os.tmpdir());
  const project = fs.mkdtempSync(path.join(temp, 'content-pipeline-release-'));
  assert.equal(path.dirname(fs.realpathSync(project)), temp);
  t.after(() => fs.rmSync(project, { recursive: true, force: true }));
  const file = name => path.join(project, name);
  function save(name, content) {
    fs.mkdirSync(path.dirname(file(name)), { recursive: true });
    fs.writeFileSync(file(name), typeof content === 'string' ? content : JSON.stringify(content));
  }
  function command(verb, args = [], expectedError) {
    const result = run(process.execPath, [kit, verb, project, ...args]);
    const output = String(result.stdout) + String(result.stderr);
    if (expectedError) {
      assert.notEqual(result.status, 0, output);
      assert.match(output, expectedError);
    } else {
      assert.equal(result.status, 0, output);
    }
    return output;
  }

  save('reel.json', { name: 'fixture', style: 'print', presenter: false });
  save('build/words.json', [{ w: 'Fixture', s: 0, e: 2.4 }]);
  save('assets/motion.txt', 'off');
  save('index.html', '<canvas id="c" width="1080" height="1920"></canvas><script src="fixture.js"></script>');
  const helpers = Array.from({ length: 14 }, (_, i) => `
function fixtureStripe${i}(t) {
  const x = ${i} * 75;
  const phase = t * 12 + ${i};
  const angle = phase / 4;
  const height = 500 + Math.sin(angle) * 350;
  const y = 1400 - height;
  ink.fillStyle = ${i} % 2 ? '#eee' : '#333';
  ink.fillRect(x, y, 60, height);
  ink.strokeStyle = '#f60';
  ink.lineWidth = 5;
  ink.strokeRect(x, y, 60, height);
}
`);
  const calls = helpers.map((_, i) => `fixtureStripe${i}(t);`).join('\n');
  save('fixture.js', `
const ink = document.getElementById('c').getContext('2d');
let animate = false;
${helpers.join('\n')}
window.studio = {
  length: 3,
  ready: fetch('assets/motion.txt').then(response => response.text()).then(value => { animate = value === 'on'; }),
  show(t) {
    ink.fillStyle = animate && Math.floor(t * 3) % 2 ? '#111' : '#eee';
    ink.fillRect(0, 0, 1080, 1920);
    ${calls.replaceAll('(t)', '(animate ? t : 0)')}
  },
};
`);
  fs.mkdirSync(file('audio'));
  const voice = run('ffmpeg', ['-v', 'error', '-f', 'lavfi', '-i', 'sine=frequency=440:duration=3',
    '-af', 'afade=t=in:d=0.04', file('audio/vo.mp3')]);
  assert.equal(voice.status, 0, String(voice.stderr));

  const out = file('out/fixture.mp4');
  command('render', ['--final'], /Render a full draft/);
  command('render', ['--out', 'out/unchecked.mp4'], /Preview renders must/);
  command('export', [], /Render a full draft/);
  command('render', ['--to', '0.2']);
  command('review', [], /Render a full draft/);

  function editorial(draftRevision) {
    save('quality-review.json', {
      draftRevision, verdict: 'pass',
      hookAndPayoff: 'Synthetic waveform and visual timing fixture.',
      claimsAndSources: 'No external claims in the fixture.',
      visualFlow: 'Stripes move over alternating backgrounds.',
      captionsAndFraming: 'Synthetic canvas contains no captions.',
      audio: 'A reference tone makes the audio onset measurable.',
    });
  }

  const draftRevision = () => command('render').match(/Draft revision: ([a-f0-9]{64})/)[1];
  editorial(draftRevision());
  command('review', [], /pace.py failed/);
  command('export', [], /Run kit review/);
  assert.equal(fs.existsSync(out), false);

  save('assets/motion.txt', 'on');
  const original = fs.readFileSync(file('fixture.js'), 'utf8');
  save('fixture.js', original.replaceAll('\n', ' '));
  editorial(draftRevision());
  command('review', [], /effort.py failed/);
  assert.equal(fs.existsSync(out), false);

  save('fixture.js', original);
  const hash = draftRevision();
  command('review', [], /Editorial review must cite/);
  editorial(hash);
  command('review');
  command('export', [], /Run kit render --final/);
  command('render', ['--final']);
  save('assets/motion.txt', 'changed');
  command('export', [], /Draft is stale/);
  assert.equal(fs.existsSync(out), false);
  save('assets/motion.txt', 'on');
  command('export');

  const pixels = run('ffmpeg', ['-v', 'error', '-i', out, '-frames:v', '42', '-vf', 'scale=1:1,format=gray',
    '-f', 'rawvideo', '-pix_fmt', 'gray', 'pipe:1']);
  assert.equal(pixels.status, 0, String(pixels.stderr));
  assert.equal(pixels.stdout.length, 42);
  assert.ok(pixels.stdout.subarray(0, 30).every(pixel => pixel === pixels.stdout[0]));
  assert.ok(pixels.stdout.subarray(30).some(pixel => pixel !== pixels.stdout[0]));

  function audio(start, duration) {
    const samples = run('ffmpeg', ['-v', 'error', '-ss', start, '-i', out, '-vn', '-t', duration,
      '-ac', '1', '-ar', '8000', '-f', 's16le', 'pipe:1']);
    assert.equal(samples.status, 0, String(samples.stderr));
    return Array.from({ length: samples.stdout.length / 2 }, (_, i) => samples.stdout.readInt16LE(i * 2));
  }
  assert.ok(audio('0', '1').every(sample => Math.abs(sample) < 8));
  assert.ok(audio('1.1', '0.2').some(sample => Math.abs(sample) > 100));
});
