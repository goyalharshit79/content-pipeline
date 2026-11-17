"""Extract exact shot middles and cut-adjacent frames from existing drafts."""
from pathlib import Path
import json, re, subprocess, sys
from PIL import Image, ImageDraw

ROOT=Path(__file__).resolve().parents[2]
for part in map(int,sys.argv[1:] or [1,2]):
    p=ROOT/'reels'/f'kharch-ai-part-{part}'
    words=json.loads((p/'build/words.json').read_text(encoding='utf-8'))
    if isinstance(words,dict): words=words['words']
    timeline=(p/'timeline.js').read_text(encoding='utf-8')
    cuts=json.loads(re.search(r'const KH_CUTS = (\[.*?\]);',timeline,re.S)[1])
    end=words[-1]['e']+.9
    out=p/'build'/'inspection-current'
    out.mkdir(exist_ok=True)
    times=[0.0]
    for n,(_,idx,_) in enumerate(cuts):
        start=words[idx]['s'] if idx else 0
        stop=words[cuts[n+1][1]]['s'] if n+1<len(cuts) else end
        times.extend([max(0,start-.07),start+.1,start+.4,(start+stop)/2])
    times.append(end-.2)
    times=sorted(set(round(min(t,end-.06),3) for t in times))
    for page in range(0,len(times),18):
        batch=times[page:page+18]
        sheet=Image.new('RGB',(270*6,510*3),'#e8e4de')
        d=ImageDraw.Draw(sheet)
        for j,t in enumerate(batch):
            file=out/f'{t:.3f}.jpg'
            subprocess.run(['ffmpeg','-v','error','-y','-ss',str(t),'-i',str(p/'build/draft.mp4'),'-frames:v','1',str(file)],check=True)
            im=Image.open(file).resize((270,480))
            x=j%6*270;y=j//6*510
            sheet.paste(im,(x,y+25));d.text((x+8,y+5),f'{t:.2f}s',fill='black')
        target=out/f'sheet-{page//18+1}.jpg'
        sheet.save(target,quality=88)
        print(target)
