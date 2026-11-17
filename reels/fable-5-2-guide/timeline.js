// ───────────── timeline: Fable 5.2 field guide ─────────────
// One world: a tool-rental counter. FABLE 5.2 is the heavy-duty machine on loan until 16 Nov; OPUS 5.5 is the everyday driver.
// Cuts land on the BRIDGE sentence of every section (script flow rule), and each cut carries one element across (see STORYBOARD.md).

SCENE_FILES = ['scenes/props.js', 'scenes/hook.js', 'scenes/what.js', 'scenes/scores.js', 'scenes/shine.js',
  'scenes/catch.js', 'scenes/rule.js', 'scenes/advisor.js', 'scenes/effort.js', 'scenes/cta.js'];

const KEYWORD = String((REEL.cta && REEL.cta.keyword) || 'FABLE').toUpperCase();
const FB_CUT = {
  hook: 0,
  what: wi(28) - 0.1,      // "First, what is it?"
  scores: wi(65) - 0.1,    // "But speed is the easy part."
  shine: wi(95) - 0.1,     // "So where does it shine?"
  catch: wi(110) - 0.1,    // "Now, the catch."
  rule: wi(135) - 0.1,     // "So here's the rule."
  advisor: wi(161) - 0.02, // "Which brings us to the trick."
  effort: wi(191) - 0.1,   // "And try low effort first."
  cta: wi(212) - 0.1,      // "Spend your Fable time before the sixteenth."
};

TIMELINE = () => [
  ['hook', FB_CUT.hook],
  ['what', FB_CUT.what],
  ['scores', FB_CUT.scores],
  ['shine', FB_CUT.shine],
  ['catch', FB_CUT.catch],
  ['rule', FB_CUT.rule],
  ['advisor', FB_CUT.advisor],
  ['effort', FB_CUT.effort],
  ['cta', FB_CUT.cta],
];

PHRASES = null;
READOUT = t => ({ k: 'FABLE IN PLAN', v: 'TO 16 NOV', hot: false });
END_AT = wiE(WORDS.length - 1) + 2.2;

// transitions: soft whoosh into every bridge cut; the catch gets a palette flood (in its scene), the CTA a shutter wipe
for (const k of ['what', 'scores', 'shine', 'catch', 'rule', 'advisor', 'effort']) cue(FB_CUT[k] - 0.1, 'whoosh', -8);
cue(FB_CUT.cta - 0.12, 'whoosh', -4);
wipe(FB_CUT.cta, 0);
