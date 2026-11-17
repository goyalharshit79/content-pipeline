#!/usr/bin/env python3
"""clips.py · a folder of filmed clips in, one clean take plus cutaway footage out (talking reels).

  python tools/clips.py <project> --clips <folder>
      <folder>/*.mp4 .mov .m4v .mkv .webm     clips of you talking, any order, retakes and flubs included
      <folder>/broll/*                        cutaways (laptops, screen recordings); their sound is ignored
  options: --no-script          no script to follow: keep everything in filename order, drop false starts only
           --min-score 0.80     how closely a spoken line must match its script line (0–1)
           --landscape blur     wide clips of you: fit on a blurred fill instead of cropping to the centre
           --broll-seconds 10   longest stretch kept from each cutaway
           --retranscribe       ignore the cached transcripts

What it does
  1. Transcribes every talking clip (local Whisper, cached per clip).
  2. Finds each line of script.txt in the clips. Where a line was said more than once, the LAST complete take wins.
     Flubs, false starts, chatter and anything not in the script are left out. Lines nobody said are reported.
  3. Joins the kept pieces in script order into vo_raw/assembled.mkv (1080x1920, 30 fps, levels matched per clip)
     and writes vo_raw/joins.json, so take.py can hide every join with its jump-cut zoom.
  4. Turns each cutaway into frames/broll/<name>/ and writes broll.js: broll(scene, '<name>') plays it in a scene.
  5. Writes ASSEMBLY.md: the cut list to show the user before going further.

Then:  python studio/tools/take.py <project> --video vo_raw/assembled.mkv --joins vo_raw/joins.json
Exit code 0 = assembled, 3 = script lines are missing from the footage (nothing assembled), 1 = usage.
"""
import difflib, json, re, shutil, subprocess, sys
from pathlib import Path

WORKSPACE = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(WORKSPACE / 'studio' / 'tools'))

FPS = 30
VIDEO = {'.mp4', '.mov', '.m4v', '.mkv', '.webm', '.avi'}
LEAD, TAIL = 0.10, 0.16          # air kept before the first and after the last word of a kept piece
MERGE_GAP = 1.2                  # consecutive lines closer than this in one clip stay one continuous piece
TARGET_MEAN_DB = -20.0


def arg(name, default=None):
    if f'--{name}' in sys.argv:
        i = sys.argv.index(f'--{name}')
        return sys.argv[i + 1] if i + 1 < len(sys.argv) and not sys.argv[i + 1].startswith('--') else True
    return default


def die(msg, code=1):
    print('clips: ' + msg)
    raise SystemExit(code)


def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True, encoding='utf-8', errors='replace')
    if r.returncode != 0:
        die('ffmpeg failed: ' + (r.stderr or '').strip()[-600:])
    return r


def probe(f):
    out = subprocess.run(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', str(f)],
                         capture_output=True, text=True, encoding='utf-8', errors='replace').stdout
    try:
        info = json.loads(out)
    except ValueError:
        return None
    v = next((s for s in info.get('streams', []) if s.get('codec_type') == 'video'), None)
    if not v:
        return None
    rot = 0
    for side in v.get('side_data_list', []) or []:
        rot = int(side.get('rotation', rot) or rot)
    rot = int((v.get('tags') or {}).get('rotate', rot) or rot)
    w, h = int(v['width']), int(v['height'])
    if abs(rot) % 180 == 90:
        w, h = h, w
    return {'seconds': float(info['format'].get('duration') or 0), 'w': w, 'h': h,
            'audio': any(s.get('codec_type') == 'audio' for s in info['streams'])}


ONES = dict(zip('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen '
                'eighteen nineteen'.split(), range(20)))
TENS = dict(zip('twenty thirty forty fifty sixty seventy eighty ninety'.split(), range(20, 100, 10)))


def norm(word):
    """A word reduced for matching: lower case, letters and digits only, and number words as digits
    (the script says "twenty", the transcriber writes "$20")."""
    w = ''.join(c for c in word.casefold() if c.isalnum())
    if w in ONES:
        return str(ONES[w])
    if w in TENS:
        return str(TENS[w])
    for tens, value in TENS.items():
        if w.startswith(tens) and w[len(tens):] in ONES and 0 < ONES[w[len(tens):]] < 10:
            return str(value + ONES[w[len(tens):]])
    return w


def alike(a, b):
    return difflib.SequenceMatcher(None, a, b).ratio()


def slug(name):
    return re.sub(r'[^a-z0-9]+', '-', name.lower()).strip('-') or 'clip'


def unique_slugs(files):
    """Keep readable names without letting two clips share a cache or frame folder."""
    reserved = {slug(f.stem) for f in files}
    used, names = set(), {}
    for f in files:
        base, name, suffix = slug(f.stem), slug(f.stem), 2
        if name in used:
            name = f'{base}-{suffix}'
            while name in used or name in reserved:
                suffix += 1
                name = f'{base}-{suffix}'
        used.add(name)
        names[f.name] = name
    return names


def mean_db(f):
    log = subprocess.run(['ffmpeg', '-hide_banner', '-nostdin', '-i', str(f), '-vn', '-af', 'volumedetect', '-f', 'null', '-'],
                         capture_output=True, text=True, encoding='utf-8', errors='replace').stderr
    m = re.search(r'mean_volume:\s*(-?[\d.]+) dB', log)
    return float(m.group(1)) if m else TARGET_MEAN_DB


def transcribe(clip, work, opts, fresh, name=None):
    from kitcore import whisper_words
    folder = work / (name or slug(clip.stem))
    folder.mkdir(parents=True, exist_ok=True)
    cache, stamp = folder / 'words.json', {'src': clip.name, 'size': clip.stat().st_size}
    if cache.exists() and not fresh:
        old = json.loads(cache.read_text(encoding='utf-8'))
        if old.get('src') == stamp['src'] and old.get('size') == stamp['size']:
            return old['words']
    wav = folder / 'a.wav'
    run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', str(clip), '-vn', '-ac', '1', '-ar', '16000', str(wav)])
    # Whisper sometimes repeats an earlier phrase at the end of a clip, with zero-length timings: those are not speech
    words = [[w, float(s), float(e)] for w, s, e in whisper_words(wav, opts) if norm(w) and float(e) - float(s) >= 0.02]
    cache.write_text(json.dumps(dict(stamp, words=words), ensure_ascii=False), encoding='utf-8')
    return words


def script_lines(project):
    text = (project / 'script.txt').read_text(encoding='utf-8')
    plain = re.sub(r'\s+', ' ', re.sub(r'<[^<>]+>', ' ', text)).strip()
    return [s.strip() for s in re.split(r'(?<=[.?!])\s+', plain) if norm(s)]


def find_line(tokens, clip_words):
    """Every complete saying of a script line in one clip → [(score, i, j)] word index ranges, best windows only."""
    n, got, loose = len(tokens), [], 0.0
    names = [norm(w[0]) for w in clip_words]
    for i in range(len(names)):
        best = None
        for length in range(max(1, n - 2), n + 4):
            window = names[i:i + length]
            if len(window) < max(1, n - 2):
                break
            score = difflib.SequenceMatcher(None, tokens, window, autojunk=False).ratio()
            loose = max(loose, score)
            # a complete take ends the way the line ends, and starts the way it starts
            tail_ok = alike(tokens[-1], window[-1]) >= 0.7 or alike(''.join(tokens[-2:]), ''.join(window[-2:])) >= 0.7
            head_ok = alike(tokens[0], window[0]) >= 0.6 or alike(''.join(tokens[:2]), ''.join(window[:2])) >= 0.6
            if tail_ok and head_ok and (best is None or score > best[0]):
                best = (score, i, i + len(window) - 1)
        if best:
            got.append(best)
    got.sort(reverse=True)
    kept = []
    for cand in got:                                    # the best window of each saying, no overlaps
        if all(cand[2] < k[1] or cand[1] > k[2] for k in kept):
            kept.append(cand)
    return kept, loose


def plan_from_script(lines, clips, min_score):
    """→ (picks [{line, text, clip, i, j, score, takes}], missing [{line, text, best}])"""
    picks, missing, prev = [], [], None
    for n, text in enumerate(lines):
        tokens = [norm(w) for w in text.split() if norm(w)]
        need = max(min_score, 0.9) if len(tokens) <= 3 else min_score
        found, closest = [], 0.0
        for order, clip in enumerate(clips):
            sayings, loose = find_line(tokens, clip['words'])
            closest = max(closest, loose)
            for score, i, j in sayings:
                found.append({'clip': clip['name'], 'order': order, 'i': i, 'j': j, 'score': round(score, 3),
                              's': clip['words'][i][1], 'e': clip['words'][j][2]})
        good = [f for f in found if f['score'] >= need]
        if not good:
            missing.append({'line': n, 'text': text, 'best': round(closest, 2)})
            continue
        top = max(f['score'] for f in good)
        usable = [f for f in good if f['score'] >= top - 0.1]
        pick = None
        if len(tokens) <= 3 and prev:                   # a very short line: prefer the one said right after the previous line
            near = [f for f in usable if f['clip'] == prev['clip'] and 0 <= f['s'] - prev['e'] < 4]
            pick = min(near, key=lambda f: f['s'] - prev['e']) if near else None
        pick = pick or max(usable, key=lambda f: (f['order'], f['s']))     # otherwise the last complete take wins
        pick.update(line=n, text=text, takes=len(good))
        picks.append(pick)
        prev = pick
    return picks, missing


def plan_free(clips):
    """No script: keep everything in clip order, drop phrases that are restarted straight afterwards."""
    picks, dropped = [], []
    for order, clip in enumerate(clips):
        W, phrases, start = clip['words'], [], 0
        for k in range(1, len(W) + 1):
            if k == len(W) or W[k][1] - W[k - 1][2] >= 0.6:
                phrases.append((start, k - 1))
                start = k
        for p, (i, j) in enumerate(phrases):
            mine = [norm(w[0]) for w in W[i:j + 1]]
            restarted = any(
                difflib.SequenceMatcher(None, mine, [norm(w[0]) for w in W[a:b + 1]][:len(mine) + 1], autojunk=False).ratio() >= 0.8
                for a, b in phrases[p + 1:p + 3] if b - a + 1 >= len(mine)) and len(mine) >= 2
            text = ' '.join(w[0] for w in W[i:j + 1])
            if restarted:
                dropped.append({'clip': clip['name'], 's': W[i][1], 'text': text})
            else:
                picks.append({'clip': clip['name'], 'order': order, 'i': i, 'j': j, 'score': 1.0, 's': W[i][1], 'e': W[j][2],
                              'line': len(picks), 'text': text, 'takes': 1})
    return picks, dropped


def to_spans(picks, by_name):
    """Kept lines → pieces to cut: [{clip, a, b, lines}], merging lines that follow each other in one clip."""
    spans = []
    for p in picks:
        W = by_name[p['clip']]['words']
        a = max(p['s'] - LEAD, (W[p['i'] - 1][2] + 0.02) if p['i'] else 0.0)
        b = min(p['e'] + TAIL, (W[p['j'] + 1][1] - 0.02) if p['j'] + 1 < len(W) else by_name[p['clip']]['seconds'])
        last = spans[-1] if spans else None
        if last and last['clip'] == p['clip'] and p['i'] == last['j'] + 1 and p['s'] - last['e_word'] < MERGE_GAP:
            last.update(b=b, j=p['j'], e_word=p['e'])
            last['lines'].append(p['line'])
        else:
            spans.append({'clip': p['clip'], 'a': max(0.0, a), 'b': b, 'j': p['j'], 'e_word': p['e'], 'lines': [p['line']]})
    return spans


def cut(spans, by_name, out, work, landscape):
    parts, joins, clock = [], [], 0.0
    fill = 'scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920'
    blur = ('split[bg][fg];[bg]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=28:4[b];'
            '[fg]scale=1080:-2:flags=lanczos[f];[b][f]overlay=0:(H-h)/2')
    for n, sp in enumerate(spans):
        clip = by_name[sp['clip']]
        frames = max(2, round((sp['b'] - sp['a']) * FPS))
        dur = frames / FPS
        vf = (blur if landscape == 'blur' and clip['w'] > clip['h'] else fill) + f',fps={FPS},setsar=1'
        gain = max(-12.0, min(12.0, TARGET_MEAN_DB - clip['mean_db']))
        af = f'volume={gain:.1f}dB,afade=t=in:d=0.01,afade=t=out:st={max(0, dur - 0.012):.3f}:d=0.01,apad,atrim=0:{dur:.4f},aresample=48000'
        part = work / f'part_{n:03d}.mkv'
        run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-ss', f'{sp["a"]:.3f}', '-i', str(clip['path']), '-t', f'{dur + 0.2:.3f}',
             '-filter_complex', f'[0:v]{vf}[v];[0:a]{af}[a]', '-map', '[v]', '-map', '[a]', '-frames:v', str(frames),
             '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '14', '-pix_fmt', 'yuv420p', '-c:a', 'pcm_s16le', '-ac', '1', str(part)])
        parts.append(part)
        sp.update(at=round(clock, 3), seconds=round(dur, 3))
        clock += dur
        if n < len(spans) - 1:
            joins.append(round(clock, 3))
    listing = work / 'parts.txt'
    listing.write_text('\n'.join("file '" + p.as_posix().replace("'", "'\\''") + "'" for p in parts), encoding='utf-8')
    run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(listing), '-c', 'copy', str(out)])
    for p in parts:
        p.unlink()
    return joins, clock


BROLL_JS = '''// Generated by tools/clips.py from the cutaway clips. Re-running clips.py rewrites this file.
// broll(scene, 'name', { x, y, w, h, fit, r, from, at, parent }) puts a cutaway in a scene and returns its element.
//   Full screen (the default): use a DARK scene with light captions, e.g.
//     { const s = TH.scene('laptops', T('two laptops') - 0.03, 'DARK', { voice: 'onface', cap: 1330 }); broll(s, 'laptops'); }
//   In a window: broll(s, 'screen', { x: 90, y: 260, w: 900, h: 506, fit: 'contain', r: 24 })
//   from = seconds into the clip to start at · at = when it starts playing (default: the scene's start). It holds its last frame.
const BROLL = %s;
function broll(s, name, o = {}) {
  const b = BROLL[name];
  if (!b) { console.error('broll: no clip "' + name + '" (have: ' + Object.keys(BROLL).join(', ') + ')'); return null; }
  const at = o.at ?? s.t0, from = o.from ?? 0;
  const el = TH.mk(o.parent || s.el, `<img class="ab" style="left:${o.x ?? 0}px;top:${o.y ?? 0}px;width:${o.w ?? 1080}px;height:${o.h ?? 1920}px;object-fit:${o.fit || 'cover'};border-radius:${o.r ?? 0}px;background:#000">`);
  TH.on(s, (t) => { const i = Math.min(b.n, Math.max(1, Math.floor((t - at + from) * b.fps + 1e-6) + 1)), src = `frames/broll/${name}/${String(i).padStart(4, '0')}.jpg`;
    if (el.dataset.s !== src) { el.dataset.s = src; el.src = src; } });
  return el;
}
'''


def cutaways(project, folder, limit):
    table = {}
    files = sorted(f for f in folder.iterdir() if f.suffix.lower() in VIDEO) if folder.is_dir() else []
    names = unique_slugs(files)
    for f in files:
        info = probe(f)
        if not info:
            print(f'  ! broll/{f.name}: not a readable video, skipped')
            continue
        name = names[f.name]
        out = project / 'frames' / 'broll' / name
        shutil.rmtree(out, ignore_errors=True)
        out.mkdir(parents=True)
        scale = 'scale=1080:-2:flags=lanczos' if info['h'] >= info['w'] else 'scale=-2:1080:flags=lanczos'
        run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', str(f), '-t', str(limit), '-an', '-vf', f'{scale},fps={FPS}',
             '-q:v', '4', '-start_number', '1', str(out / '%04d.jpg')])
        n = len(list(out.glob('*.jpg')))
        if n:
            table[name] = {'n': n, 'fps': FPS, 'seconds': round(n / FPS, 2), 'wide': info['w'] > info['h'], 'src': f.name}
    if table:
        (project / 'build').mkdir(exist_ok=True)
        (project / 'build' / 'broll.json').write_text(json.dumps(table, indent=1), encoding='utf-8')
        (project / 'broll.js').write_text(BROLL_JS % json.dumps(table, indent=1), encoding='utf-8')
        reel_file = project / 'reel.json'
        reel = json.loads(reel_file.read_text(encoding='utf-8'))
        scenes = reel.get('scenes') or ['scenes.js']
        if 'broll.js' not in scenes:
            reel['scenes'] = ['broll.js'] + scenes
            reel_file.write_text(json.dumps(reel, indent=2), encoding='utf-8')
    return table


def main():
    if len(sys.argv) < 2 or sys.argv[1].startswith('--'):
        print(__doc__)
        raise SystemExit(1)
    project = Path(sys.argv[1]).resolve()
    if not (project / 'reel.json').exists():
        die(f'{project} is not a reel project. Start one: node studio/tools/kit.mjs start <dir> --style talking')
    folder = arg('clips')
    if not folder or folder is True or not Path(folder).is_dir():
        die('give the folder of clips: --clips <folder>')
    folder = Path(folder).resolve()
    free = bool(arg('no-script'))
    if not free and not (project / 'script.txt').exists():
        die('no script.txt in the project. Approve the script first, or pass --no-script to keep everything that was said.')
    if not shutil.which('ffmpeg') or not shutil.which('ffprobe'):
        die('ffmpeg/ffprobe not found on PATH')
    min_score = float(arg('min-score', 0.80))
    work = project / 'vo_raw' / 'clips'
    work.mkdir(parents=True, exist_ok=True)
    reel = json.loads((project / 'reel.json').read_text(encoding='utf-8'))
    lines = [] if free else script_lines(project)
    # No script prompt for Whisper here: primed with the exact lines, it skips speech it thinks is already written down.
    opts = {'language': (arg('language') or reel.get('language') or 'en')}

    # ── talking clips ──
    clips, moved = [], []
    files = sorted(p for p in folder.iterdir() if p.suffix.lower() in VIDEO)
    names = unique_slugs(files)
    for f in files:
        info = probe(f)
        if not info:
            print(f'  ! {f.name}: not a readable video, skipped')
            continue
        if not info['audio']:
            moved.append(f.name)
            continue
        words = transcribe(f, work, opts, bool(arg('retranscribe')), names[f.name])
        if not words:
            moved.append(f.name)
            continue
        clips.append({'name': f.name, 'path': f, 'words': words, 'mean_db': mean_db(f), **info})
        print(f'  {f.name}: {info["seconds"]:.1f} s, {len(words)} words, {info["w"]}x{info["h"]}')
    for name in moved:
        print(f'  ! {name}: no speech in it. If it is a cutaway, move it into {folder.name}/broll/')
    if not clips:
        die('no clip with speech found in ' + str(folder))
    by_name = {c['name']: c for c in clips}

    # ── which words to keep ──
    if free:
        picks, dropped = plan_free(clips)
        missing = []
    else:
        picks, missing = plan_from_script(lines, clips, min_score)
        dropped = []
    report = ['# Cut list', '', f'Clips: {", ".join(c["name"] for c in clips)}', '']
    if missing:
        report += ['## Lines missing from the footage', '']
        report += [f'- line {m["line"] + 1}: "{m["text"]}" (closest match {m["best"]:.2f})' for m in missing]
        report += ['', 'Film these lines (or lower --min-score if they were said in other words), then run clips.py again.', '']
    report += ['## Kept, in script order', '', '| # | Line | Clip | At | Takes | Match |', '|---|---|---|---|---|---|']
    report += [f'| {p["line"] + 1} | {p["text"]} | {p["clip"]} | {p["s"]:.1f} s | {p["takes"]} | {p["score"]:.2f} |' for p in picks]
    weak = [p for p in picks if p['score'] < 0.9]
    if weak:
        report += ['', '## Said differently from the script (check these by ear)', '']
        for p in weak:
            said = ' '.join(w[0] for w in by_name[p['clip']]['words'][p['i']:p['j'] + 1])
            report += [f'- line {p["line"] + 1}: script "{p["text"]}" · said "{said}"']
    if dropped:
        report += ['', '## Dropped as false starts', ''] + [f'- {d["clip"]} at {d["s"]:.1f} s: "{d["text"]}"' for d in dropped]

    table = cutaways(project, folder / 'broll', float(arg('broll-seconds', 10)))

    if missing:
        (project / 'ASSEMBLY.md').write_text('\n'.join(report) + '\n', encoding='utf-8')
        print(f'clips: {len(missing)} of {len(lines)} script lines were not found in the footage. Nothing assembled. See ASSEMBLY.md.')
        for m in missing[:8]:
            print(f'  ✗ line {m["line"] + 1}: "{m["text"][:70]}" (closest {m["best"]:.2f})')
        raise SystemExit(3)

    spans = to_spans(picks, by_name)
    out = project / 'vo_raw' / 'assembled.mkv'
    joins, total = cut(spans, by_name, out, work, arg('landscape', 'crop'))
    (project / 'vo_raw' / 'joins.json').write_text(json.dumps(joins), encoding='utf-8')
    (project / 'vo_raw' / 'assembly.json').write_text(json.dumps({
        'spans': [{k: v for k, v in sp.items() if k not in ('j', 'e_word')} for sp in spans], 'joins': joins, 'seconds': round(total, 3),
        'picks': [{k: p[k] for k in ('line', 'text', 'clip', 's', 'e', 'score', 'takes')} for p in picks]}, indent=1), encoding='utf-8')
    report += ['', '## Joins', '', f'{len(joins)} joins in {total:.1f} s (before pauses are tightened). Each gets the jump-cut zoom. '
               'Where the framing or light changes across a join, cover it with a cutaway or a full-screen graphic.', '']
    for n, sp in enumerate(spans[:-1]):
        nxt = spans[n + 1]
        report += [f'- {joins[n]:.1f} s: {sp["clip"]} → {nxt["clip"]}' + ('  (different clips: cover this one)' if sp['clip'] != nxt['clip'] else '')]
    if table:
        report += ['', '## Cutaways', '', '| Name | Seconds | Shape | Use |', '|---|---|---|---|']
        report += [f'| {k} | {v["seconds"]} | {"wide" if v["wide"] else "tall"} | `broll(s, \'{k}\')` |' for k, v in table.items()]
    (project / 'ASSEMBLY.md').write_text('\n'.join(report) + '\n', encoding='utf-8')

    used = {p['clip'] for p in picks}
    retakes = sum(p['takes'] - 1 for p in picks)
    print(f'clips: {len(picks)} lines from {len(used)} clips → vo_raw/assembled.mkv {total:.1f} s, {len(joins)} joins, '
          f'{retakes} earlier takes left out' + (f', {len(dropped)} false starts dropped' if dropped else '')
          + (f' · {len(table)} cutaways → broll.js' if table else ''))
    print('  cut list for the user: ASSEMBLY.md')
    print(f'next: python studio/tools/take.py "{project}" --video vo_raw/assembled.mkv --joins vo_raw/joins.json')


if __name__ == '__main__':
    main()
