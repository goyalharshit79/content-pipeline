"""Full, conversational Gnani take; sparse deliberate pauses, no emotional tag quota."""
from pathlib import Path
import json
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0,str(ROOT/'studio/tools'))
from gnani_tts import synthesize,align_to_script
from kitcore import voice_settings,whisper_words,write_words,media_length

project=Path(sys.argv[1]).resolve()
revision=sys.argv[2] if len(sys.argv)>2 else 'natural'
script=(project/'script.txt').read_text(encoding='utf-8')
opts=voice_settings(project)
raw=project/'vo_raw'/f'gnani-{revision}.wav'
spoken=re.sub(r'\bMCP\b','M C P',script)
raw=synthesize(re.sub(r'\s+',' ',spoken).strip(),opts,raw)
recognized=whisper_words(raw,{'language':'en'})
recognized=[w for w in recognized if w[2]-w[1]>=.045]
aligned,report=align_to_script(script,recognized)
(project/'vo_raw'/f'alignment-{revision}.json').write_text(json.dumps(dict(report,recognized=recognized),indent=2),encoding='utf-8')
audio=project/'audio/vo.mp3'
audio.parent.mkdir(exist_ok=True)
subprocess.run(['ffmpeg','-v','error','-y','-i',str(raw),'-af','loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100','-ac','1','-b:a','192k',str(audio)],check=True)
write_words(project,[{'w':w,'s':round(s,3),'e':round(e,3)} for w,s,e in aligned])
print('Alignment:',report)
print('Natural take:',round(media_length(audio),2),'seconds; expected release:',round(aligned[-1][2]+1.9,2))
print('Tags:',re.findall(r'<[^>]+>',script))
