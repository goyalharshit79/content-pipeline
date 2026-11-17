SCENE_FILES = ['scenes/kharch-art.js', 'scenes/mcp-art.js', 'scenes/kharch-story.js'];
const KH_PART = 2;
const KH_CUTS = [
  [
    "pain",
    0,
    "CAN\u2019T TRACK IT?"
  ],
  [
    "emails",
    4,
    "THE INPUT ALREADY EXISTS"
  ],
  [
    "callback",
    13,
    "KHARCH AI / PART 02"
  ],
  [
    "outline",
    24,
    "HERE\u2019S THE PIPELINE"
  ],
  [
    "gmail",
    27,
    "01 / TRANSACTION EMAILS"
  ],
  [
    "backend",
    32,
    "02 / THE BACKEND"
  ],
  [
    "extract",
    37,
    "EXTRACT THE DETAILS"
  ],
  [
    "amount",
    41,
    "AMOUNT AND MERCHANT"
  ],
  [
    "category",
    44,
    "ASSIGN A CATEGORY"
  ],
  [
    "save",
    48,
    "03 / SAVE THE TRANSACTION"
  ],
  [
    "dashboard",
    52,
    "04 / THE DASHBOARD"
  ],
  [
    "stored",
    61,
    "SAME SAVED TRANSACTIONS"
  ],
  [
    "chat",
    67,
    "POWER THE ASSISTANT"
  ],
  [
    "mcp",
    75,
    "MCP / CONNECTED AI APPS"
  ],
  [
    "tools",
    80,
    "REAL TRANSACTION TOOLS"
  ],
  [
    "problem",
    84,
    "YOUR EVERYDAY PROBLEM"
  ],
  [
    "message",
    89,
    "MESSAGE ME"
  ],
  [
    "third",
    91,
    "UP NEXT / PART 03"
  ],
  [
    "stack",
    94,
    "THE TECH STACK"
  ],
  [
    "auth",
    97,
    "AUTHENTICATION"
  ],
  [
    "deep",
    100,
    "MCP TOOL CALLS / PART 03"
  ]
];
const KH_END = wiE(WORDS.length - 1) + 0.9;
const KH_SHOTS = KH_CUTS.map(([key, word, label], i) => ({
  key, word, label,
  start: word ? wi(word) : 0,
  end: i + 1 < KH_CUTS.length ? wi(KH_CUTS[i + 1][1]) : KH_END,
}));
TIMELINE = () => KH_SHOTS.map(s => [s.key, s.start]);
END_AT = KH_END;
PHRASES = null;
READOUT = null;
ASSETS.push(
  ['landing', 'assets/landing-hero.jpg'],
  ['sync', 'assets/gmail-sync.jpg'],
  ['ledger', 'assets/ledger-chat.jpg'],
  ['comparison', 'assets/weekly-comparison.jpg'],
  ['report', 'assets/ai-report.jpg'],
  ['mcp-setup', 'assets/mcp-setup.jpg'],
);
for (const n of [4, 13, 24, 32, 48, 61, 75, 84, 91]) cue(wi(n), 'whoosh', -9);
for (const n of [3, 6, 12, 19, 26, 30, 35, 38, 41, 43, 47, 49, 54, 58, 63, 68, 71, 75, 77, 80, 83, 86, 89, 93, 96, 97, 100, 101]) cue(wi(n), 'thud', -13);
wipe(wi(24), 3);
wipe(wi(91), 0);
