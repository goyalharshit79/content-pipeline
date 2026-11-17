#!/usr/bin/env python3
"""shoot_list.py · the approved script in, a filming checklist out (talking reels).

  python tools/shoot_list.py <project>          writes <project>/SHOOT.md

Needs the approved script (script.txt + approval.json from script_check.py --approve). Cutaways and screenshots come
from the "Picture" column of the retention map in script.md: start a cell with
    face                         you talking (the default)
    broll: laptops, the two laptops side by side on the desk
    screen: hub, the status hub page scrolling
    shot: now-md, screenshot of NOW.md
The name before the comma becomes the file name to save the clip or image under.
"""
import hashlib, json, re, sys
from pathlib import Path

WPM = 150          # people read to camera slower than the TTS voice; used only for rough timings here


def main():
    if len(sys.argv) < 2 or sys.argv[1].startswith('--'):
        print(__doc__)
        raise SystemExit(1)
    project = Path(sys.argv[1]).resolve()
    script, approval = project / 'script.txt', project / 'approval.json'
    if not script.exists() or not approval.exists():
        sys.exit('shoot_list: the script is not approved yet. Show it to the user, then run script_check.py <project> --approve "<their words>".')
    text = script.read_text(encoding='utf-8')
    if json.loads(approval.read_text(encoding='utf-8')).get('script_sha256') != \
            hashlib.sha256(re.sub(r'\s+', ' ', text).strip().encode('utf-8')).hexdigest():
        sys.exit('shoot_list: script.txt changed after it was approved. Approve it again first.')

    labels = []
    draft = project / 'script.md'
    if draft.exists():
        labels = re.findall(r'^\[([A-Za-z]+)[^\]]*\]\s*$', draft.read_text(encoding='utf-8'), re.M)
    sections = [re.sub(r'\s+', ' ', re.sub(r'<[^<>]+>', ' ', p)).strip() for p in re.split(r'\n\s*\n', text) if p.strip()]

    out = [f'# Shoot list · {project.name}', '',
           '## Before you press record', '',
           '- Phone upright (vertical), at eye level, lens clean. Face a window or a lamp; no light behind you.',
           '- Same spot, same framing and same shirt for every talking clip, so the joins disappear.',
           '- Frame yourself from the chest up with a little space above your head. Captions sit on your chest.',
           '- Quiet room. Phone on Do Not Disturb.', '',
           '## How to say the lines', '',
           '- One clip per section is easiest, but any number of clips in any order works.',
           '- Say each sentence as written. If you fumble, stop, breathe, and say that **whole sentence** again from its first word. '
           'The last complete take of each sentence is the one that gets used; everything else is cut.',
           '- Leave a one-second silence between sentences. It gets tightened later.',
           '- Look into the lens, not at the screen.', '',
           '## Lines', '']
    n = 0
    for k, section in enumerate(sections):
        label = labels[k].upper() if k < len(labels) else f'SECTION {k + 1}'
        words = len(section.split())
        out += [f'### {label} · about {words / WPM * 60:.0f} s', '']
        for sentence in re.split(r'(?<=[.?!])\s+', section):
            if sentence.strip():
                n += 1
                out.append(f'- [ ] {n}. {sentence.strip()}')
        out.append('')

    extras = []
    if draft.exists():
        for row in re.findall(r'^\|(.+)\|\s*$', draft.read_text(encoding='utf-8'), re.M):
            cells = [c.strip() for c in row.split('|')]
            for cell in cells:
                m = re.match(r'(broll|screen|shot)\s*:\s*([^,]+),?\s*(.*)', cell, re.I)
                if m:
                    extras.append((m.group(1).lower(), re.sub(r'[^a-z0-9]+', '-', m.group(2).lower()).strip('-'), m.group(3) or m.group(2),
                                   cells[0], cells[1] if len(cells) > 1 else ''))
    out += ['## Cutaways and screens', '']
    if extras:
        out += ['| Save as | What to capture | For | How |', '|---|---|---|---|']
        how = {'broll': 'video, 6–10 s, hold the phone still or move slowly, no need for sound',
               'screen': 'screen recording, 6–10 s, zoom the window so text is large',
               'shot': 'screenshot, text large enough to read on a phone'}
        ext = {'broll': '.mp4', 'screen': '.mp4', 'shot': '.png'}
        for kind, name, what, at, section in extras:
            where = 'broll/' if kind != 'shot' else 'shots/'
            out.append(f'| `{where}{name}{ext[kind]}` | {what} | {section} at {at} | {how[kind]} |')
        out += ['', 'Each cutaway also covers a join between two talking clips, so more is better than fewer.']
    else:
        out += ['None planned. A talking reel with nothing but your face loses people: add `broll:`, `screen:` or `shot:` entries '
                'to the Picture column of the retention map in script.md and run this again.']
    out += ['', '## Where the files go', '',
            '```', 'clips/            every talking clip, any names', 'clips/broll/      cutaways and screen recordings',
            'clips/shots/      screenshots', '```', '',
            'Then: `python tools/clips.py <project> --clips <that clips folder>`', '']
    (project / 'SHOOT.md').write_text('\n'.join(out), encoding='utf-8')
    print(f'shoot list: {n} lines in {len(sections)} sections, {len(extras)} cutaways and screens → SHOOT.md')


if __name__ == '__main__':
    main()
