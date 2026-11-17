SCENE_FILES = ['scenes/media.js', 'scenes/field-notebook.js'];
const CUTS = [
  ['cold', 0], ['cover', 9], ['games', 32], ['saltline', 43],
  ['receipt', 54], ['boat', 70], ['boat-tools', 82], ['video', 91],
  ['higgs', 111], ['renewal', 124], ['science', 134], ['black-hole', 143],
  ['fermat', 153], ['lean', 166], ['bench', 173], ['devices', 187],
  ['os', 198], ['desktop', 208], ['business', 216], ['jobs', 232],
  ['prebid', 243], ['leads', 251], ['starter', 266], ['cta', 282]
];
TIMELINE = () => CUTS.map(([key, word]) => [key, word ? Math.max(0, wi(word) - 0.09) : 0]);
END_AT = wiE(WORDS.length - 1) + Number(REEL.tail || 1.25);
PHRASES = null;
for (const word of [9, 32, 91, 134, 173, 216, 266]) cue(wi(word) - 0.10, 'whoosh', -8);
for (const word of [6, 43, 59, 66, 79, 83, 88, 110, 115, 129, 146, 154, 168, 171, 182, 193, 194, 206, 215, 229, 236, 239, 241, 249, 257, 259, 283, 290]) cue(wi(word), 'stamp', -12);

for (const word of [9, 32, 91, 134, 173, 216, 266, 282]) wipe(wi(word)-.09,3,'#211a17');
