#!/usr/bin/env python3
"""script_check.py · is this script built to hold viewers, and has the user approved it?

  python tools/script_check.py <project>                     check script.md (or script.txt when there is no script.md)
  python tools/script_check.py <project> --approve "<what the user said>"
                                                             only after the user said yes in chat: writes script.txt
                                                             (labels stripped) and approval.json; voice.py needs both
  python tools/script_check.py <project> --max-seconds 60    allow a longer reel (default 50)

script.md is the labelled draft. Rules and the reasons for them: studio/playbook/writing.md.

    keyword: WORKFLOW

    [HOOK]
    <excited> One or two short sentences.
    [BEAT]
    ...
    [REHOOK]
    ...
    [PEAK]
    ...
    [ASK]
    Comment WORKFLOW and I'll send you ...

    ## Sources
    - claim, URL, date checked      (or "none: no external claims")

Exit code 0 = no errors (warnings may remain), 3 = errors, 1 = usage.
"""
import hashlib, json, re, sys
from datetime import datetime, timezone
from pathlib import Path

WPM = 175                      # measured on Harshad (timbre-v3.0, speed 1.0): 170-183 wpm across three reels
LABELS = ('HOOK', 'BEAT', 'REHOOK', 'PEAK', 'ASK')
ANCHORS = ('HOOK', 'REHOOK', 'PEAK')
TAGS = {'laugh', 'giggle', 'sigh', 'exhales', 'sniffles', 'yawns', 'coughs', 'clears throat',
        'whispers', 'shouting', 'excited', 'slow', 'pauses'}
DELIVERY = {'whispers', 'shouting', 'excited', 'slow'}        # stay on until the next tag (Gnani docs)
ASK_FIRST = {'laugh', 'giggle', 'shouting', 'sniffles', 'yawns', 'coughs', 'clears throat', 'exhales'}
ALLOWED_IN = {'excited': {'HOOK', 'PEAK', 'ASK'}, 'slow': {'PEAK', 'REHOOK', 'BEAT'},
              'whispers': {'REHOOK'}, 'sigh': {'REHOOK', 'BEAT'}}
MAX_TAGS, MAX_CARRY_WORDS = 6, 30
BANNED = [
    (r"^(hey|hi|hello)\b", 'greeting opener'),
    (r"\bin this (video|reel)\b", '"in this video"'),
    (r"\b(let'?s|let us) (dive|get started|start small|begin|jump)\b", 'warm-up line'),
    (r"\bfirst,? what (is|does|are)\b", 'definition before value ("First, what is it?")'),
    (r"\b(in conclusion|to sum up|to recap|so to summari[sz]e|in short)\b", 'recap line'),
    (r"\bthat'?s how\b", 'recap line ("That\'s how ...")'),
    (r"\b(game[- ]changer|seamless|leverage|revolutioni[sz]e|unlock the power)\b", 'ad word'),
    (r"\b(pov:|hot take:|quick tip:)", 'tired opener'),
    (r"\bhave you ever\b", '"Have you ever"'),
    (r"\b(before we start|stick around|keep watching|watch till the end)\b", 'begging for retention'),
]
TAG_RE = re.compile(r'<([^<>]+)>')


def words_in(text):
    return re.findall(r"[A-Za-z0-9][A-Za-z0-9'’%.-]*", TAG_RE.sub(' ', text))


def sentences(text):
    plain = re.sub(r'\s+', ' ', TAG_RE.sub(' ', text)).strip()
    return [s.strip() for s in re.split(r'(?<=[.?!])\s+', plain) if s.strip()]


def seconds(text):
    return len(words_in(text)) / WPM * 60 + 0.4 * len(re.findall(r'<pauses>', text))


def parse(path):
    """→ (sections [(label, text)], meta {keyword, sources}, labelled?)"""
    raw = path.read_text(encoding='utf-8').replace('\r\n', '\n')
    meta = {'sources': None}
    m = re.search(r'^keyword:\s*(\S+)', raw, re.M | re.I)
    if m:
        meta['keyword'] = m.group(1).upper()
    src = re.search(r'^##\s*Sources\s*\n(.*?)(?=^##\s|\Z)', raw, re.M | re.S | re.I)
    if src:
        meta['sources'] = src.group(1).strip()
    if not re.search(r'^\[(%s)[^\]]*\]\s*$' % '|'.join(LABELS), raw, re.M):
        body = re.split(r'^##\s', raw, flags=re.M)[0]
        return [('?', re.sub(r'\s+', ' ', p).strip()) for p in re.split(r'\n\s*\n', body) if p.strip()], meta, False
    sections, label, buf = [], None, []
    for line in raw.split('\n'):
        head = re.match(r'^\[([A-Za-z]+)[^\]]*\]\s*$', line.strip())
        if head or line.startswith('## ') or line.strip() == '---':
            if label and ' '.join(buf).strip():
                sections.append((label, re.sub(r'\s+', ' ', ' '.join(buf)).strip()))
            label, buf = (head.group(1).upper() if head else None), []
        elif label:
            buf.append(line)
    if label and ' '.join(buf).strip():
        sections.append((label, re.sub(r'\s+', ' ', ' '.join(buf)).strip()))
    return sections, meta, True


def check(sections, meta, labelled, keyword, max_seconds, talking=False):
    errors, warns = [], []
    err, warn = errors.append, warns.append
    full = ' '.join(t for _, t in sections)
    total_words, total_s = len(words_in(full)), sum(seconds(t) for _, t in sections) + 0.3 * (len(sections) - 1)

    # ── length ──
    if total_s > max_seconds:
        err(f'too long: {total_words} words ≈ {total_s:.0f} s (limit {max_seconds} s ≈ {int(max_seconds * WPM / 60)} words). '
            'Cut a beat; do not trim words from every line.')
    elif total_s < 15:
        warn(f'very short: ≈ {total_s:.0f} s')

    # ── structure (labelled drafts only) ──
    if labelled:
        labels = [l for l, _ in sections]
        for l in labels:
            if l not in LABELS:
                err(f'unknown label [{l}] (use {", ".join(LABELS)})')
        if labels[0] != 'HOOK':
            err('the script must open with [HOOK]')
        if labels[-1] != 'ASK':
            err('the script must end on [ASK]; nothing comes after it')
        if labels.count('PEAK') != 1:
            err(f'exactly one [PEAK] (the payoff the hook promised); found {labels.count("PEAK")}')
        elif 'ASK' in labels and labels.index('PEAK') != len(labels) - 2:
            err('[PEAK] must sit directly before [ASK]: no recap, rule summary or sign-off between the payoff and the ask')
        beats = labels.count('BEAT')
        if not 1 <= beats <= 3:
            err(f'{beats} [BEAT] sections; use 1–3 (one idea each). More points = lower completion.')
        t, last_anchor, first_beat_at = 0.0, 0.0, None
        for label, text in sections:
            if label == 'BEAT' and first_beat_at is None:
                first_beat_at = t
            if label in ('REHOOK', 'PEAK') and t - last_anchor > 14:
                err(f'{t - last_anchor:.0f} s with no rehook before [{label}] at ≈ {t:.0f} s (limit 14 s): '
                    'add a [REHOOK] or shorten the beat before it')
            if label in ANCHORS:
                last_anchor = t + seconds(text)
            t += seconds(text) + 0.3
        if first_beat_at is not None and first_beat_at > 8:
            err(f'the first [BEAT] starts at ≈ {first_beat_at:.0f} s; real value has to start by 8 s')
        for label, text in sections:
            n, sents = len(words_in(text)), sentences(text)
            if label == 'HOOK':
                if len(words_in(sents[0])) > 13:
                    err(f'hook sentence 1 is {len(words_in(sents[0]))} words; 13 at most (it must land inside 3 s and fit on screen)')
                if n > 30:
                    err(f'[HOOK] is {n} words; 30 at most (hook + promise by ≈ 8 s)')
                if not re.search(r'\byou(r|\'re|\'ll)?\b|\bI\b|\bmy\b', text):
                    warn('[HOOK] names neither "you" nor "I": who is this for, and what do they get or lose?')
            if label == 'BEAT' and n > 45:
                err(f'a [BEAT] is {n} words (≈ {seconds(text):.0f} s); 45 at most. Split it with a [REHOOK] or cut.')
            if label == 'REHOOK':
                if n > 22:
                    err(f'a [REHOOK] is {n} words; 22 at most (one or two sentences that reopen the question)')
                if not re.search(r"\?|\bbut\b|\bexcept\b|\buntil\b|\bcatch\b|\bmistake\b|\bworse\b|\bnobody\b|\bmost people\b|"
                                 r"\bhere'?s (the|where|why|what)\b|\bthe (real|actual|one)\b|\bwait\b|\bnot the\b", text, re.I):
                    warn(f'[REHOOK] "{text[:50]}…" opens no visible question or tension (no "but", question, catch, mistake …)')
            if label == 'ASK':
                if n > 18:
                    err(f'[ASK] is {n} words; 18 at most. Viewers leave the moment a reel sounds finished.')
                if keyword and keyword.upper() not in text:
                    err(f'[ASK] does not contain the keyword {keyword}')
                if not re.search(r'\bcomment\b', text, re.I):
                    warn('[ASK] has no "Comment KEYWORD"')
        if meta['sources'] is None:
            err('no "## Sources" section. List each claim with its URL and the date checked, or write "none: no external claims".')
        elif len(meta['sources']) < 4:
            err('"## Sources" is empty')

    # ── wording ──
    shorts = []
    for label, text in sections:
        for sent in sentences(text):
            n = len(words_in(sent))
            if n > 24:
                warn(f'{n}-word sentence (aim for 8–18): "{sent[:60]}…"')
            if n <= 4 and not sent.endswith('?') and label not in ('ASK',):
                shorts.append(sent)
            for pattern, name in BANNED:
                if re.search(pattern, sent, re.I):
                    err(f'{name}: "{sent[:70]}"')
        digits = re.search(r'[^.?!]*(?<![A-Za-z])\d[^.?!]*', TAG_RE.sub('', text))
        if digits:
            warn(f'digits in [{label}]: write numbers as words so captions match the voice ("{digits.group(0).strip()[:50]}")')
    if shorts:
        warn('short standalone sentences (the voice sometimes rushes these to 300+ wpm; join to the next sentence with a '
             'comma or colon, or keep and let voice_check measure them): ' + ' · '.join(f'"{s}"' for s in shorts))
    if sections and re.match(r'\s*(so|and|now|well|okay|ok)\b', TAG_RE.sub('', sections[0][1]), re.I):
        err('the hook opens on a filler word ("So", "And", "Now" …)')

    # ── voice tags ──
    stream = []                                   # (label, kind, value): the script as words and tags, in order
    for label, text in sections:
        for piece in re.split(r'(<[^<>]+>)', text):
            m = TAG_RE.fullmatch(piece.strip())
            if m:
                stream.append((label, 'tag', m.group(1)))
            else:
                stream.extend((label, 'word', w) for w in words_in(piece))
    tags = [(i, l, v) for i, (l, k, v) in enumerate(stream) if k == 'tag']
    if talking and tags:
        err('voice tags in a talking reel: you say these lines yourself, so remove every <tag> (write a note in the retention map instead)')
        tags = []
    for i, label, tag in tags:
        if tag not in TAGS:
            err(f'<{tag}> is not a Gnani v3 tag; it would be dropped silently')
            continue
        if tag in ASK_FIRST:
            err(f'<{tag}> in [{label}]: only when the user asked for it by name')
        if labelled and tag in ALLOWED_IN and label not in ALLOWED_IN[tag]:
            err(f'<{tag}> in [{label}]: allowed only in {", ".join(sorted(ALLOWED_IN[tag]))}')
        if i + 1 < len(stream) and stream[i + 1][1] == 'tag':
            err(f'<{tag}> sits directly against <{stream[i + 1][2]}>: one tag at a time')
        if tag in DELIVERY:
            carried = 0
            for _, kind, _ in stream[i + 1:]:
                if kind == 'tag':
                    break
                carried += 1
            if carried > MAX_CARRY_WORDS:
                err(f'<{tag}> in [{label}] stays on for {carried} words. A tag runs until the next tag: '
                    f'put <pauses> (or the next tone) where the {tag} delivery should stop, within {MAX_CARRY_WORDS} words.')
    if len(tags) > MAX_TAGS:
        err(f'{len(tags)} tags; {MAX_TAGS} at most. Past that the read turns theatrical.')
    for tag in DELIVERY:
        if sum(1 for _, _, v in tags if v == tag) > 2:
            err(f'<{tag}> used more than twice')
    if labelled and not tags and not talking:
        warn('no voice tags: at least a <pauses> before the strongest rehook and <slow> on the peak line')
    return errors, warns, total_words, total_s


def canonical(sections):
    return '\n\n'.join(text for _, text in sections) + '\n'


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    flags = sys.argv[1:]
    if not args:
        print(__doc__)
        raise SystemExit(1)
    project = Path(args[0]).resolve()
    max_seconds = float(flags[flags.index('--max-seconds') + 1]) if '--max-seconds' in flags else 50.0
    approve = '--approve' in flags
    note = flags[flags.index('--approve') + 1] if approve and flags.index('--approve') + 1 < len(flags) else ''
    if note in args:
        args.remove(note)
    draft = project / 'script.md'
    source = draft if draft.exists() else project / 'script.txt'
    if not source.exists():
        sys.exit(f'script_check: no script.md or script.txt in {project}')
    reel = json.loads((project / 'reel.json').read_text(encoding='utf-8')) if (project / 'reel.json').exists() else {}
    sections, meta, labelled = parse(source)
    if not sections:
        sys.exit(f'script_check: {source.name} has no script text')
    keyword = meta.get('keyword') or (reel.get('cta') or {}).get('keyword')
    errors, warns, n_words, total_s = check(sections, meta, labelled, keyword, max_seconds, reel.get('style') == 'talking')

    print(f'script check · {source.name} · {n_words} words ≈ {total_s:.0f} s at {WPM} wpm · {len(sections)} sections'
          + ('' if labelled else ' · UNLABELLED (structure not checked: write script.md with [HOOK] [BEAT] [REHOOK] [PEAK] [ASK])'))
    t = 0.0
    for label, text in sections:
        print(f'  {t:5.1f} s  [{label:<6}] {len(words_in(text)):3d} w  {TAG_RE.sub("", text)[:64].strip()}')
        t += seconds(text) + 0.3
    for e in errors:
        print('  ✗ ' + e)
    for w in warns:
        print('  ! ' + w)
    if errors:
        print(f'FAIL: {len(errors)} to fix before this goes to the user' + (' (nothing approved)' if approve else ''))
        raise SystemExit(3)
    print('PASS' + (f' with {len(warns)} warnings' if warns else ''))
    if approve:
        if not note.strip() or note.startswith('--'):
            sys.exit('script_check: --approve needs the user\'s own words, e.g. --approve "approved, go ahead"')
        text = canonical(sections)
        (project / 'script.txt').write_text(text, encoding='utf-8', newline='\n')
        (project / 'approval.json').write_text(json.dumps({
            'script_sha256': hashlib.sha256(re.sub(r'\s+', ' ', text).strip().encode('utf-8')).hexdigest(),
            'approved_at': datetime.now(timezone.utc).isoformat(timespec='seconds'),
            'user_said': note, 'words': n_words, 'estimated_seconds': round(total_s, 1),
            'source': source.name, 'labelled': labelled,
        }, indent=2) + '\n', encoding='utf-8')
        print('approved: script.txt written, approval.json records it. Any later edit to script.txt needs a new approval.')


if __name__ == '__main__':
    main()
