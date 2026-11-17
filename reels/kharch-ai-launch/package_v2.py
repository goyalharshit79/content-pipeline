from pathlib import Path
import json
import shutil
import subprocess
import zipfile
from PIL import Image,ImageDraw,ImageFont

ROOT = Path(__file__).resolve().parents[2]
LAUNCH = Path(__file__).resolve().parent
OUT = LAUNCH/'v2'
OUT.mkdir(parents=True,exist_ok=True)

readme = '''# Kharch AI — revised Parts 1 and 2

Part 1 (30.4 seconds) now explicitly covers the MCP server and shows the live setup guide plus its connection to Claude/ChatGPT. Its ending points to how the app and MCP connection work in Part 2.

Part 2 (39.9 seconds) now shows connected AI apps calling the transaction tools. It retains the direct-message invitation, then ends with a clear Part 3 promise: the tech stack, authentication, and how MCP tools work.

The original mascot, visual style, source screenshots and narration prefixes are preserved. Only the requested closing narration was replaced. Both revised releases passed editorial, pace and effort checks, and their final 1080x1920 / 30 fps H.264 + AAC files and silent opening holds were verified. Original releases remain in each project's out/ folder; revised exports are in out/v2/.

Each Part folder contains its v2 MP4, revised caption, three cover options numbered as a three-part series, and verification. Cover option 1 is recommended. The Part 3 outline records the promised technical topics; there is no rendered Part 3 video in this revision.

The MCP implementation and client support were checked in server/mcp_server.py, server/main.py, server/routers/oauth.py, client/src/pages/McpSetup.jsx, and the live https://kharchai.in/mcp-setup page. Client/tool diagrams are illustrations, not recordings of an authenticated external client session. No external account connection, tool invocation, message sending, or publishing was performed.
'''
(OUT/'README.md').write_text(readme,encoding='utf-8')
shutil.copy2(LAUNCH/'part-3-technical-outline.md',OUT/'part-3-technical-outline.md')
reports=[]
for part in (1,2):
    project=ROOT/'reels'/f'kharch-ai-part-{part}'
    output=project/'out/v2'
    report=json.loads((output/'release-verification.json').read_text())
    reports.append(report)
    (output/'DELIVERY.md').write_text(
        f'# Kharch AI — Part {part}, revision 2\n\n'
        f'Ready: kharch-ai-part-{part}-v2.mp4 ({report["seconds"]:.1f} seconds). '
        'Editorial, pace and effort gates passed; encoded format, opening hold and audio silence verified. '
        'Revised captions and three covers are included. Original releases are preserved one folder above.\n\n'
        +('MCP and the Claude/ChatGPT connection are shown; ending leads to the app/MCP walkthrough in Part 2.\n' if part==1 else
          'MCP transaction tools are shown; the direct-message invitation is followed by the Part 3 technical teaser. Live playback of this revised ending was observed.\n'),encoding='utf-8')
(OUT/'release-verification.json').write_text(json.dumps(reports,indent=2),encoding='utf-8')

images=[]
samples=[
    (1,False,24.3,'PART 1 / PREVIOUS'),
    (1,True,24.4,'PART 1 / MCP ADDED'),
    (2,False,32.5,'PART 2 / PREVIOUS ENDING'),
    (2,True,39.3,'PART 2 / PART 3 TEASER'),
]
for part,new,time,label in samples:
    project=ROOT/'reels'/f'kharch-ai-part-{part}'
    video=project/'out/v2'/f'kharch-ai-part-{part}-v2.mp4' if new else project/'out'/f'kharch-ai-part-{part}.mp4'
    frame=OUT/f'comparison-{part}-{int(new)}.jpg'
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(time),'-i',str(video),'-frames:v','1',str(frame)],check=True)
    im=Image.open(frame)
    im.thumbnail((360,640))
    panel=Image.new('RGB',(360,680),(245,239,230))
    panel.paste(im,(0,40))
    draw=ImageDraw.Draw(panel)
    ff=ImageFont.truetype(str(ROOT/'studio/fonts/BarlowCondensed-ExtraBold.ttf'),24)
    draw.text((16,7),label,font=ff,fill=(25,22,20))
    images.append(panel)
sheet=Image.new('RGB',(720,1360),(245,239,230))
for i,panel in enumerate(images):sheet.paste(panel,((i%2)*360,(i//2)*680))
sheet.save(OUT/'before-after.jpg')
preview=Image.new('RGB',(720,680),(245,239,230))
preview.paste(images[1],(0,0))
preview.paste(images[3],(360,0))
preview.save(OUT/'revised-preview.jpg')

bundle=OUT/'Kharch-AI-Reels-v2.zip'
with zipfile.ZipFile(bundle,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=3) as z:
    for file in [OUT/'README.md',OUT/'part-3-technical-outline.md',OUT/'before-after.jpg',OUT/'revised-preview.jpg',OUT/'cover-options.jpg',OUT/'release-verification.json']:
        z.write(file,file.name)
    for part in (1,2):
        output=ROOT/'reels'/f'kharch-ai-part-{part}/out/v2'
        for file in sorted(output.rglob('*')):
            if file.is_file():z.write(file,str(Path(f'Part-{part}')/file.relative_to(output)))
with zipfile.ZipFile(bundle) as z:
    assert z.testzip() is None
print('Ready:',bundle)
print('Bundle MB:',round(bundle.stat().st_size/1000000,1))
print('Durations:',[r['seconds'] for r in reports])
