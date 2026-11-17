from pathlib import Path
import json,re,shutil

ROOT=Path(__file__).resolve().parents[2]
for part in (1,2):
    project=ROOT/'reels'/f'kharch-ai-part-{part}'
    backup=project/'build/revisions/v2-approved'
    backup.mkdir(parents=True,exist_ok=True)
    for name in ['script.txt','reel.json','timeline.js','STORYBOARD.md','PRODUCTION.md','quality-review.json','caption.txt']:
        if (project/name).exists() and not (backup/name).exists():shutil.copy2(project/name,backup/name)
    for name in ['audio','scenes']:
        if not (backup/name).exists():shutil.copytree(project/name,backup/name)
    for name in ['words.json','word_index.txt']:
        if not (backup/name).exists():shutil.copy2(project/'build'/name,backup/name)
    original=(backup/'script.txt').read_text(encoding='utf-8')
    natural=re.sub(r'<[^>]+>','',original)
    pauses=["And there's an MCP server",'In part two,'] if part==1 else ['Need a solution like this?','In part three:']
    for phrase in pauses:
        assert natural.count(phrase)==1
        natural=natural.replace(phrase,'<pauses>'+phrase)
    assert re.sub(r'<[^>]+>','',natural)==re.sub(r'<[^>]+>','',original)
    (project/'script.txt').write_text(natural,encoding='utf-8')
    cfg=json.loads((project/'reel.json').read_text(encoding='utf-8-sig'))
    cfg['name']=f'kharch-ai-part-{part}-v3'
    (project/'reel.json').write_text(json.dumps(cfg,indent=2),encoding='utf-8')
    with (project/'STORYBOARD.md').open('a',encoding='utf-8') as f:
        f.write('\n## Revision 3: natural voice direction\nUser approved the story and visuals and requested correction of misplaced voice tags. Keep all spoken words, scene order, props, mascot, screenshots and CTA. Remove excitement and slow delivery directives. Use only two section pauses: '+', '.join(pauses)+'. Native punctuation carries emphasis. Re-voice the full narration because the performance directions changed throughout; retime the existing word-cued shots to that take. This explicit user preference supersedes the writing playbook\'s five-to-eight tag quota.\n')
    with (project/'PRODUCTION.md').open('a',encoding='utf-8') as f:
        f.write('\nRevision 3: natural delivery, no excited/slow/whisper/laughter tags. Two purposeful section pauses; approved words and visual design preserved. Original v1 and v2 releases remain; corrected take exports to out/v3/.\n')
    output=project/'out/v3'
    output.mkdir(parents=True,exist_ok=True)
    shutil.copy2(project/'caption.txt',output/'caption.txt')
    shutil.copytree(project/'out/v2/covers',output/'covers',dirs_exist_ok=True)
print('Prepared approved scripts with exactly two purposeful pause tags each; spoken words unchanged.')
