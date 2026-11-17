from pathlib import Path
import json,re
p=Path(__file__).resolve().parent.parent/'kharch-ai-part-3'
words=json.loads((p/'build/words.json').read_text(encoding='utf-8'))
cuts=json.loads(re.search(r'const KH_CUTS = (\[.*?\]);',(p/'timeline.js').read_text(encoding='utf-8-sig'),re.S)[1])
plans=[
('Full question capsule, same Blinkit receipt, MCP connector, complete money hook at frame zero','Claude → capsule nod; money → receipt pulse; went → route opens','thinking → lean; focus question then receipt','question capsule / tool connection'),
('Question hands into the saved-expense / MCP / Claude route','calls → request arrow; tools → connector; MCP → bridge focus','lean; focus connector','MCP bridge with traveling data'),
('Receipt stays while the three-layer stack appears','React → top layer highlights; app → actual landing inset','nod; focus React row','React / FastAPI / Supabase stack'),
('Same stack retained; active row moves to backend','FastAPI → middle row; backend → receipt docks at server','thinking; focus backend','backend relay / receipt'),
('Same stack retained; record moves to saved storage','Supabase → lower row; stores → drawer; expenses → check','nod; focus stored record','saved transaction drawer'),
('Bank email enters Gemini field extractor','Gemini → parser; extracts → amount/merchant fields','thinking; focus extracted fields','Gemini email parser'),
('Same fields stay; category completes the saved record','categorizes → GROCERIES; bank-email → input proof; transactions → saved receipt','lean → nod; focus category','category field and completed receipt'),
('Saved-record route opens hosted FastMCP interface','FastMCP → socket; exposes → three tool rows; tools → search tool','lean; focus tool interface','hosted /mcp tool socket'),
('OAuth pass appears beside same MCP connection','OAuth → approval pass; authorizes → scope; connection → token strip','nod; focus authorization','OAuth pass and illustrative token'),
('Token passes verifier and resolves account context','server → verifier; verifies → checks; token → valid pass','thinking → nod; focus token verifier','token validation machine'),
('Verified account context carries into database query','filters → shutters hide other-account rows; user → ID filter; ID → your Blinkit row remains','lean; focus surviving account row','per-user query shutters'),
('Same expense question folds into a named request','question → question capsule; search → search_transactions; call → Blinkit query parameter','thinking → lean; focus request','illustrative tool request'),
('Request resolves into structured result and returns to Claude','result → results/count/total; back → return arrow; Claude → answer','nod; focus returned record','structured result and Claude answer'),
('Same Blinkit record fans out to two views','same → saved receipt; saved → data drawer; power → outgoing branches','nod; focus single saved record','shared-data fan-out'),
('Dashboard and AI-chat branches fill from that record','dashboard → chart; AI → chat; chat → amount appears','lean; focus chart then chat','dashboard and chat views'),
('Receipt becomes an everyday-problem slip','Need → spending problem; something → your problem; this → question','shrug → lean; focus problem slip','problem invitation'),
('Problem slip becomes message to @aibuildroom','Message → composer; me → handle; problem → send arrow','lean → thumbs; focus message','direct-message paper')]
base=(p/'STORYBOARD.md').read_text(encoding='utf-8').split('\n## Timed shot cards')[0]
base+='\n## Timed shot cards\n\nAll times use the active-story clock. The exported silent hold adds one second. The account, request, response, and app-view drawings are illustrations.\n'
for n,((key,idx,label),(stage,beats,host,props)) in enumerate(zip(cuts,plans)):
    last=cuts[n+1][1]-1 if n+1<len(cuts) else len(words)-1
    start=words[idx]['s'] if idx else 0
    end=words[last+1]['s'] if last+1<len(words) else words[-1]['e']+.9
    spoken=' '.join(w['w'] for w in words[idx:last+1])
    base+=f'\nshot {n+1:02} · "{spoken}" · w {idx}–{last} · {start:.2f}–{end:.2f}s\n  on stage: {stage}\n  on the beat: {beats}\n  alive: scanning line, moving route beads, typing caret, spring settling, gentle prop sway\n  host: {host}\n  camera: word-cued push; restrained kick on the key noun; carry-over composition or hard cut\n  new props: {props}\n  hits: word-cued entrances, changed active row, request/result transfer, cut; measure whole draft with kit pace\n'
(p/'STORYBOARD.md').write_text(base,encoding='utf-8')
print('17 exact shot cards written.')
