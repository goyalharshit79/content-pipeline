SCENE_FILES = ['scenes/kharch-art.js', 'scenes/mcp-art.js', 'scenes/kharch-story.js'];
const KH_PART = 1;
const KH_CUTS = [
  [
    "pain",
    0,
    "WHERE DID IT GO?"
  ],
  [
    "reveal",
    5,
    "THE THING I BUILT"
  ],
  [
    "manual",
    12,
    "WITHOUT THE LOGGING"
  ],
  [
    "connect",
    16,
    "START WITH GMAIL"
  ],
  [
    "sync",
    20,
    "TRANSACTION EMAILS"
  ],
  [
    "category",
    26,
    "LET AI SORT IT"
  ],
  [
    "labels",
    33,
    "YOUR CATEGORIES"
  ],
  [
    "ledger",
    37,
    "SCATTERED TO SORTED"
  ],
  [
    "breakdown",
    43,
    "SEE THE BREAKDOWN"
  ],
  [
    "ask",
    45,
    "ASK ABOUT IT"
  ],
  [
    "compare",
    54,
    "THIS WEEK vs LAST"
  ],
  [
    "mcp",
    61,
    "ALSO: AN MCP SERVER"
  ],
  [
    "clients",
    71,
    "ASK FROM YOUR AI APP"
  ],
  [
    "teaser",
    77,
    "UP NEXT / PART 02"
  ],
  [
    "build",
    80,
    "THE APP + MCP"
  ],
  [
    "end",
    88,
    "CONTINUE IN PART 02"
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
for (const n of [5, 16, 26, 37, 45, 61, 77]) cue(wi(n), 'whoosh', -9);
for (const n of [3, 7, 13, 21, 28, 33, 34, 36, 40, 44, 53, 57, 64, 65, 71, 73, 79, 85, 88]) cue(wi(n), 'thud', -13);
wipe(wi(26), 3);
wipe(wi(77), 0);
