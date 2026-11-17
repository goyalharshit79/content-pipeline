SCENE_FILES = [
  'scenes/drawings.js',
  'scenes/opening-art.js',
  'scenes/workflow-art.js',
  'scenes/closing-art.js',
  'scenes/mechanisms-art.js',
  'scenes/desk.js',
  'scenes/progressions.js',
  'scenes/staging.js',
];

const PAIR_CUTS = [
  ['01-stall', 0, 'BANK INBOX'],
  ['02-door', 5, 'ESCALATION'],
  ['03-prompt', 19, 'THE BRIEF'],
  ['04-nogame', 35, 'THE OPTIONS'],
  ['05-reveal', 40, 'THE REVEAL'],
  ['06-form', 43, 'THE CHOICE'],
  ['07-why', 57, 'THE REASON'],
  ['08-type', 65, '01 / OPEN A CASE'],
  ['09-move', 74, '02 / WRITE TO THE BANK'],
  ['10-clauses', 84, '03 / TRACK THE DATES'],
  ['11-idea', 94, 'WHERE IT GETS HARD'],
  ['12-stamina', 106, 'THE STAMINA COST'],
  ['13-quit', 118, 'THREE WAYS TO GET STUCK'],
  ['14-ladders', 129, 'FOUR ROUTES'],
  ['15-phone', 139, 'ON-DEVICE STORAGE'],
  ['16-demo', 146, 'THE STARTER DEMO'],
  ['17-collab', 158, 'BUILD WITH ME'],
  ['18-think', 170, 'YOUR TAKE'],
  ['19-ask', 181, 'THE GITHUB LINK'],
];

const PAIR_END = wiE(WORDS.length - 1) + 1.25;
const PAIR_TIMES = PAIR_CUTS.map(([key, word, label]) => ({
  key, word, label, start: word === 0 ? 0 : wi(word) - 0.075,
}));
PAIR_TIMES.forEach((scene, i) => {
  scene.end = PAIR_TIMES[i + 1]?.start ?? PAIR_END;
});

TIMELINE = () => PAIR_TIMES.map(({key, start}) => [key, start]);
END_AT = PAIR_END;
ASSETS.push(
  ['pairIntake', 'assets/pairavi-real-intake.png'],
  ['pairNext', 'assets/pairavi-real-next.png'],
  ['pairLetter', 'assets/pairavi-real-letter.png'],
);
