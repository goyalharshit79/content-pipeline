import json, shutil, subprocess
from pathlib import Path
p=Path('reels/content-factory-series/01-overview/vo_raw')
backup=p/'original-2026-11-17'
backup.mkdir(exist_ok=False)
for name in ['raw.mp3','words_raw.json']:
    shutil.copy2(p/name,backup/name)
a,b,tempo=16.05,18.08,.82
graph=f'[0:a]atrim=end={a},asetpts=PTS-STARTPTS[a];[0:a]atrim=start={a}:end={b},asetpts=PTS-STARTPTS,atempo={tempo}[b];[0:a]atrim=start={b},asetpts=PTS-STARTPTS[c];[a][b][c]concat=n=3:v=0:a=1[out]'
subprocess.run(['ffmpeg','-y','-v','error','-i',str(backup/'raw.mp3'),'-filter_complex',graph,'-map','[out]','-b:a','192k',str(p/'raw.mp3')],check=True)
delta=(b-a)/tempo-(b-a)
def mapped(t):
    if t<=a: return t
    if t>=b: return t+delta
    return a+(t-a)/tempo
words=json.loads((backup/'words_raw.json').read_text())
for word in words:
    word[1],word[2]=mapped(word[1]),mapped(word[2])
(p/'words_raw.json').write_text(json.dumps(words))
(p/'timing-adjustment.json').write_text(json.dumps({'reason':'Approval sentence rushed at1.46x; pitch-preserving slowdown of that sentence only, wording unchanged.','start_seconds':a,'end_seconds':b,'tempo':tempo,'originals':str(backup)},indent=2))