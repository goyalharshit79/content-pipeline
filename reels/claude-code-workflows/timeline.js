// ───────────── timeline: Claude Code workflows ─────────────
// Ten scenes, cut on the first word of each section (indices from build/word_index.txt). Slower than earlier reels on purpose:
// each scene runs 4.5-12 s and builds only 3-5 pieces.

SCENE_FILES = [
  'scenes/props.js', 'scenes/details.js',
  'scenes/hook.js', 'scenes/trick.js', 'scenes/one.js', 'scenes/mistake.js', 'scenes/two.js',
  'scenes/popular.js', 'scenes/orch.js', 'scenes/fifteen.js', 'scenes/rule.js', 'scenes/cta.js',
];

const KEYWORD = String((REEL.cta && REEL.cta.keyword) || 'REEL').toUpperCase();
const WF_CUTS = [
  ['hook', 0], ['trick', 23], ['one', 36], ['mistake', 63], ['two', 89],
  ['popular', 116], ['orch', 129], ['fifteen', 149], ['rule', 164], ['cta', 189],
];
const wfCut = key => { const c = WF_CUTS.find(q => q[0] === key); return c[1] ? wi(c[1]) - 0.1 : 0; };
const wfNext = key => { const i = WF_CUTS.findIndex(q => q[0] === key); return i + 1 < WF_CUTS.length ? wfCut(WF_CUTS[i + 1][0]) : DUR_END(); };
const CUT_CTA = wfCut('cta');

TIMELINE = () => WF_CUTS.map(([key]) => [key, wfCut(key)]);
END_AT = wiE(WORDS.length - 1) + Number(REEL.tail || 1.0);
// captions: short phrases (3-6 words) so a viewer can read each one before the next; one key word per phrase
// [firstWordIdx, lastWordIdx, [emphasised idxs]]
PHRASES = [
  [0, 3, [3]],
  [4, 6, [6]],
  [7, 10, [9]],
  [11, 15, [13]],
  [16, 19, [19]],
  [20, 22, [22]],
  [23, 28, [28]],
  [29, 32, [31]],
  [33, 35, [35]],
  [36, 39, [39]],
  [40, 45, [44]],
  [46, 47, [46]],
  [48, 51, [50]],
  [52, 55, [54]],
  [56, 59, [59]],
  [60, 62, [62]],
  [63, 66, [66]],
  [67, 70, [70]],
  [71, 75, [72]],
  [76, 78, [77]],
  [79, 83, [82]],
  [84, 88, [85]],
  [89, 93, [92]],
  [94, 99, [95]],
  [100, 103, [101]],
  [104, 107, [105]],
  [108, 111, [110]],
  [112, 115, [115]],
  [116, 119, [118]],
  [120, 125, [125]],
  [126, 128, [128]],
  [129, 133, [133]],
  [134, 136, [135]],
  [137, 142, [139]],
  [143, 148, [148]],
  [149, 153, [150]],
  [154, 157, [156]],
  [158, 163, [159]],
  [164, 167, [167]],
  [168, 169, [168]],
  [170, 171, [171]],
  [172, 173, [172]],
  [174, 175, [175]],
  [176, 177, [176]],
  [178, 182, [181]],
  [183, 188, [185]],
  [189, 193, [190]],
  [194, 197, [196]],
  [198, 201, [201]],
  [202, 204, []],
];

// the readout top-right: how much of the week is used, scene by scene (the reel's through-line)
const WF_USED = [
  [0, 12], [wfCut('one') + 0.5, 14], [wi(72), 22], [wi(84), 46],
  [wfCut('two') + 0.6, 18], [wi(122), 70], [wi(128), 100], [wfCut('orch') + 0.4, 38], [wi(148), 62],
  [wi(156), 100], [wfCut('rule') + 0.5, 21],
];
function wfUsedAt(t) {
  let v = WF_USED[0][1];
  for (const [k, val] of WF_USED) if (t >= k) v = val;
  return v;
}
READOUT = t => ({ k: 'WEEK USED', v: Math.round(springTo(t, WF_USED.map(([k, v]) => [k, v]), 1.4, 0.7)) + '%', hot: wfUsedAt(t) >= 60 });

// transitions: a shutter wipe into each workflow's section and into the CTA; whooshes into the cuts
for (const key of ['one', 'two', 'orch', 'rule', 'cta']) wipe(wfCut(key), key === 'cta' ? 0 : 3);
for (const key of ['trick', 'mistake', 'popular', 'fifteen']) cue(wfCut(key) - 0.08, 'whoosh', -8);
for (const key of ['one', 'two', 'orch', 'rule', 'cta']) cue(wfCut(key) - 0.12, 'whoosh', -5);
