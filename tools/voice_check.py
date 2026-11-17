#!/usr/bin/env python3
"""voice_check.py · did the voice come out the way the script asked? Run it right after voice.py, before any shot is built.

  python tools/voice_check.py <project>

Nobody on the build side can hear the take, so this measures it, sentence by sentence, from audio/vo.mp3,
build/words.json and script.txt:
  rate      letters per second against the reel's median: a line read 1.4x faster is "rushed", 0.6x "dragging"
  level     loudness against the median (a whisper that is no quieter did nothing; a line 4 dB off sticks out)
  air       real silence in the audio at every section change (blank line in script.txt) and at every <pauses>
  tags      <slow> has to slow its sentence; <pauses> has to leave a gap

Exit code 0 = clean, 3 = findings (fix the lines in script.md, get the change approved, voice again), 1 = usage.
Needs ffmpeg on PATH. No other dependencies.
"""
import array, json, math, re, statistics, subprocess, sys
from pathlib import Path

RATE = 8000
FRAME = 80                      # 10 ms
SILENT_DB = -38.0               # a frame under this (the take is levelled to about -14 LUFS) is silence
RUSHED, DRAGGING = 1.40, 0.60
MIN_SECTION_AIR, MIN_PAUSE = 0.22, 0.28
TAG_RE = re.compile(r'<([^<>]+)>')


def load_audio(path):
    pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-ac', '1', '-ar', str(RATE), '-f', 's16le', '-'],
                         capture_output=True).stdout
    if not pcm:
        sys.exit(f'voice_check: ffmpeg could not read {path}')
    samples = array.array('h')
    samples.frombytes(pcm[:len(pcm) // 2 * 2])
    frames = []
    for i in range(0, len(samples) - FRAME, FRAME):
        chunk = samples[i:i + FRAME]
        frames.append(sum(x * x for x in chunk) / FRAME)
    return frames                                   # mean square per 10 ms


def level_db(frames, s, e):
    part = [f for f in frames[int(s * 100):max(int(s * 100) + 1, int(e * 100))] if 10 * math.log10(f / 32768 ** 2 + 1e-12) > SILENT_DB]
    return 10 * math.log10(sum(part) / len(part) / 32768 ** 2 + 1e-12) if part else -99.0


def silence_near(frames, t, reach=0.45):
    """Longest run of silent frames within `reach` seconds of t, in seconds."""
    best = run = 0
    for f in frames[max(0, int((t - reach) * 100)):int((t + reach) * 100)]:
        run = run + 1 if 10 * math.log10(f / 32768 ** 2 + 1e-12) < SILENT_DB else 0
        best = max(best, run)
    return best / 100


def script_plan(text):
    """→ sentences [{i0, i1, tags, section_start}], pauses [word index a <pauses> sits before], n words.
    Word indices count the same tokens voice.py times: whitespace-separated, tags removed, at least one letter or digit."""
    sentences, pauses, idx = [], [], 0
    current, pending = None, []
    for s_no, section in enumerate(p for p in re.split(r'\n\s*\n', text.replace('\r\n', '\n')) if p.strip()):
        first = True
        for piece in re.split(r'(<[^<>]+>)', section):
            tag = TAG_RE.fullmatch(piece.strip())
            if tag:
                (pauses if tag.group(1) == 'pauses' else pending).append(idx if tag.group(1) == 'pauses' else tag.group(1))
                continue
            for token in piece.split():
                if not any(c.isalnum() for c in token):
                    continue
                if current is None:
                    current = {'i0': idx, 'tags': pending, 'section_start': first and s_no > 0}
                    pending, first = [], False
                elif pending:
                    current['tags'] += pending
                    pending = []
                idx += 1
                if re.search(r'[.?!]["\')\]]*$', token):
                    current['i1'] = idx - 1
                    sentences.append(current)
                    current = None
        if current:
            current['i1'] = idx - 1
            sentences.append(current)
            current = None
    return sentences, pauses, idx


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if not args:
        print(__doc__)
        raise SystemExit(1)
    project = Path(args[0]).resolve()
    need = {n: project / p for n, p in (('script', 'script.txt'), ('words', 'build/words.json'), ('audio', 'audio/vo.mp3'))}
    for name, path in need.items():
        if not path.exists():
            sys.exit(f'voice_check: {path} is missing (voice the script first)')
    words = json.loads(need['words'].read_text(encoding='utf-8'))
    sentences, pauses, n_script = script_plan(need['script'].read_text(encoding='utf-8'))
    if n_script != len(words):
        sys.exit(f'voice_check: script.txt has {n_script} words but build/words.json has {len(words)}. '
                 'The script changed after voicing: voice it again (after approval).')
    frames = load_audio(need['audio'])

    rows = []
    for s in sentences:
        ws = words[s['i0']:s['i1'] + 1]
        span = max(0.05, ws[-1]['e'] - ws[0]['s'])
        letters = sum(sum(c.isalnum() for c in w['w']) for w in ws)
        rows.append({**s, 's': ws[0]['s'], 'e': ws[-1]['e'], 'rate': letters / span, 'n': len(ws),
                     'db': level_db(frames, ws[0]['s'], ws[-1]['e']), 'text': ' '.join(w['w'] for w in ws)})
    long_rows = [r for r in rows if r['n'] >= 5] or rows
    med_rate = statistics.median(r['rate'] for r in long_rows)
    med_db = statistics.median(r['db'] for r in long_rows)
    total = words[-1]['e']
    wpm = len(words) / total * 60

    findings = []
    print(f'voice check · {total:.1f} s · {len(words)} words · {wpm:.0f} wpm · median {med_rate:.1f} letters/s, {med_db:.1f} dB')
    print('    start   rate   level  air-before  line')
    for r in rows:
        rel, off = r['rate'] / med_rate, r['db'] - med_db
        air = silence_near(frames, r['s']) if r['s'] > 0.2 else 0.0
        marks = []
        if 'slow' in r['tags']:
            if rel > 0.88:
                marks.append('<slow> did not slow this line')
        elif rel >= RUSHED and r['n'] >= 3:
            marks.append(f'RUSHED ({rel:.2f}x): join it to the next sentence, or reword')
        elif rel <= DRAGGING and r['n'] >= 4:
            marks.append(f'dragging ({rel:.2f}x)')
        if 'whispers' in r['tags'] and off > -2.5:
            marks.append('<whispers> is no quieter than normal (check by ear; drop the tag if it does nothing)')
        elif 'whispers' not in r['tags'] and abs(off) >= 4:
            marks.append(f'level {off:+.1f} dB against the rest')
        if r['section_start'] and air < MIN_SECTION_AIR:
            marks.append(f'no air at this section change ({air:.2f} s): start the section with <pauses>')
        findings += [(r, m) for m in marks]
        tags = ''.join(f'<{t}>' for t in r['tags'])
        print(f'  {r["s"]:6.2f}  {rel:4.2f}x  {off:+5.1f}  {air:6.2f} s {"§" if r["section_start"] else " "}  {tags}{r["text"][:58]}')
        for m in marks:
            print(f'            ✗ {m}')
    for k in pauses:
        if 0 < k < len(words):
            gap = silence_near(frames, (words[k - 1]['e'] + words[k]['s']) / 2, 0.6)
            if gap < MIN_PAUSE:
                findings.append((None, 'pause'))
                print(f'  ✗ <pauses> before "{words[k]["w"]}" at {words[k]["s"]:.1f} s left only {gap:.2f} s of silence')
    if wpm > 195 or wpm < 150:
        findings.append((None, 'wpm'))
        print(f'  ✗ overall pace {wpm:.0f} wpm is outside 150–195')
    if findings:
        print(f'FINDINGS: {len(findings)}. Fix the lines in the script, show the user the change, approve, voice again. '
              'Send the user audio/vo.mp3 with this table either way.')
        raise SystemExit(3)
    print('PASS · send the user audio/vo.mp3 for a listen before building')


if __name__ == '__main__':
    main()
