SCENE_FILES = ['scenes/kharch-art.js', 'scenes/mcp-art.js', 'scenes/technical-art.js', 'scenes/technical-story.js'];
const KH_CUTS = [
  ["question",0,"WHERE DID MY MONEY GO?"],
  ["bridge",8,"THE ANSWER: MCP TOOLS"],
  ["react",15,"THE APP YOU SEE"],
  ["api",19,"THE BACKEND"],
  ["database",23,"SAVED EXPENSES"],
  ["parser",28,"EMAIL → STRUCTURED DATA"],
  ["category",31,"CATEGORIZE BEFORE SAVING"],
  ["interface",35,"EXPOSE THE TOOLS"],
  ["permission",39,"AUTHORIZE THE CONNECTION"],
  ["token",44,"VERIFY THE TOKEN"],
  ["filter",49,"SCOPE TO YOUR ACCOUNT"],
  ["call",56,"QUESTION → TOOL CALL"],
  ["result",64,"TOOL RESULT → CLAUDE"],
  ["shared",71,"THE SAME SAVED EXPENSES"],
  ["two",79,"DASHBOARD + AI CHAT"],
  ["problem",84,"YOUR EVERYDAY PROBLEM"],
  ["message",88,"MESSAGE @AIWITHHARSHIT"]
];
const KH_END = wiE(WORDS.length-1)+.9;
const KH_SHOTS = KH_CUTS.map(([key,word,label],i)=>({
  key,word,label,start:word?wi(word):0,
  end:i+1<KH_CUTS.length?wi(KH_CUTS[i+1][1]):KH_END,
}));
TIMELINE=()=>KH_SHOTS.map(s=>[s.key,s.start]);
END_AT=KH_END;
PHRASES=null;
READOUT=null;
ASSETS.push(['landing','assets/landing-hero.jpg'],['ledger','assets/ledger-chat.jpg'],['comparison','assets/weekly-comparison.jpg'],['mcp-setup','assets/mcp-setup.jpg']);
for(const n of [8,15,28,35,44,56,71,84]) cue(wi(n),'whoosh',-10);
for(const n of [2,6,12,14,18,19,24,27,29,31,34,35,38,39,43,46,48,50,54,55,58,61,63,66,70,75,79,83,87,88,91]) cue(wi(n),'thud',-14);
wipe(wi(35),3);
wipe(wi(84),0);
