"""Keep the original takes before the revision points; splice only the newly requested sentences."""
from pathlib import Path
import json
import shutil
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT/'studio/tools'))
from kitcore import write_words


def merge_acronym(words):
    result = []
    i = 0
    while i < len(words):
        if i+2 < len(words) and [w['w'].strip('.,:?!').upper() for w in words[i:i+3]] == ['M','C','P']:
            result.append({'w':'MCP','s':words[i]['s'],'e':words[i+2]['e']})
            i += 3
        else:
            result.append(words[i])
            i += 1
    return result


for part, cut, prefix_count in [(1,20.24,61),(2,25.72,75)]:
    project = ROOT/'reels'/f'kharch-ai-part-{part}'
    original = project/'build/revisions/v1'
    segment = project/'build/revisions/v2-narration'
    prefix = json.loads((original/'words.json').read_text())[:prefix_count]
    tail = merge_acronym(json.loads((segment/'build/words.json').read_text()))
    words = prefix + [{'w':w['w'],'s':round(cut+w['s'],3),'e':round(cut+w['e'],3)} for w in tail]
    mixed = project/'audio/vo-v2.mp3'
    graph = f'[0:a]atrim=end={cut},asetpts=PTS-STARTPTS[a];[1:a]asetpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=0:a=1,aresample=44100[out]'
    subprocess.run(['ffmpeg','-v','error','-y','-i',str(original/'audio/vo.mp3'),'-i',str(segment/'audio/vo.mp3'),
        '-filter_complex',graph,'-map','[out]','-ac','1','-c:a','libmp3lame','-b:a','192k',str(mixed)],check=True)
    shutil.copy2(mixed,project/'audio/vo.mp3')
    write_words(project,words)
    report = {
        'revision':2,
        'preserved_prefix_seconds':cut,
        'preserved_prefix_words':prefix_count,
        'replacement_segment':str(segment/'audio/vo.mp3'),
        'replacement_word_alignment':json.loads((segment/'vo_raw/gnani-alignment.json').read_text()),
        'speed':1.0,
        'internal_pauses_removed':0,
        'caption_acronyms':'M C P joined as MCP without changing the audio',
        'last_spoken_word_end':words[-1]['e'],
        'expected_export_seconds':round(words[-1]['e']+.9+1,3),
    }
    (project/'audio/revision-v2.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
    print(f'Part {part}: prefix kept to {cut}s; expected release {report["expected_export_seconds"]}s')
