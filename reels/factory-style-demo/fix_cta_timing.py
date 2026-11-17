import json, shutil, subprocess
from pathlib import Path
p=Path('reels/factory-style-demo/vo_raw')
backup=p/'original-2026-11-17'
backup.mkdir(exist_ok=False)
for name in ['raw.mp3','words_raw.json']:
    shutil.copy2(p/name,backup/name)
cut=9.9
tempo=0.75
graph=f'[0:a]atrim=end={cut},asetpts=PTS-STARTPTS[a];[0:a]atrim=start={cut},asetpts=PTS-STARTPTS,atempo={tempo}[b];[a][b]concat=n=2:v=0:a=1[out]'
subprocess.run(['ffmpeg','-y','-v','error','-i',str(backup/'raw.mp3'),'-filter_complex',graph,'-map','[out]','-b:a','192k',str(p/'raw.mp3')],check=True)
words=json.loads((backup/'words_raw.json').read_text())
def mapped(t): return t if t<=cut else cut+(t-cut)/tempo
for w in words:
    w[1],w[2]=mapped(w[1]),mapped(w[2])
(p/'words_raw.json').write_text(json.dumps(words))
(p/'timing-adjustment.json').write_text(json.dumps({'reason':'CTA measured rushed at 1.49x; unchanged wording, pitch-preserving slowdown of final line only','start_seconds':cut,'tempo':tempo,'originals':str(backup)},indent=2))