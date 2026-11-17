SCENE_FILES = [
  'scenes/ink-motion.js',
  'scenes/bench.js',
  'scenes/press.js',
  'scenes/test.js',
  'scenes/goose.js',
  'scenes/lesson.js',
  'scenes/tutorial.js',
  'scenes/inbox.js',
  'scenes/end.js',
];

const INTRO_CUTS = [
  ['press', 0],
  ['test', wi(9)],
  ['goose', wi(19)],
  ['lesson', wi(33)],
  ['tutorial', wi(47)],
  ['inbox', wi(60)],
  ['end', wi(82)],
];
TIMELINE = () => INTRO_CUTS;
PHRASES = null;
END_AT = VO_END + 0.95;
ASSETS.push(['profile', 'assets/profile.png']);
