(() => {
const { C, art, arrow, cardWindow, check, envelope, ladder, paper, phone, stamp } = PAIR_ART;
const { shape, disk, path, type, rule, perforation, printLines, pill } = art;
const ink = C.ink;
const white = C.white;

function casePocket(g) {
  phone(g, 249, 5, 190, 315, (ctx, x, y, w) => {
    for (let i = 0; i < 3; i++) {
      const row = y + 14 + 64 * i;
      shape(ctx, x, row, w, 49, 10, i ? C.white : C.softTeal, '#aa9276', 2);
      rule(ctx, x + 17, row + 18, x + w - 20, row + 18, C.muted, 4);
      rule(ctx, x + 17, row + 33, x + w - 46, row + 33, '#a89374', 3);
    }
  });
  envelope(g, 117, 192, 130, 77);
  arrow(g, 163, 153, 63, C.coral);
}

function padlock(g) {
  const x = 342;
  const y = 171;
  g.beginPath();
  g.arc(x, y - 56, 68, Math.PI, 0);
  g.lineTo(x + 68, y + 21);
  g.moveTo(x - 68, y - 56);
  g.lineTo(x - 68, y + 21);
  g.strokeStyle = ink;
  g.lineWidth = 31;
  g.stroke();
  g.strokeStyle = '#879ca2';
  g.lineWidth = 19;
  g.stroke();
  shape(g, x - 116, y - 27, 232, 143, 23, C.teal, ink, 5);
  disk(g, x, y + 25, 18, white);
  rule(g, x, y + 34, x, y + 71, white, 13);
}

function browserStorage(g) {
  cardWindow(g, 90, 39, 511, 243, 'Browser storage');
  g.save();
  g.translate(54, 104);
  g.scale(0.42, 0.42);
  localStorageKey(g);
  g.restore();
  arrow(g, 316, 179, 75);
  disk(g, 486, 177, 60, C.softTeal, C.teal, 4);
  check(g, 486, 178, 50);
}

function localStorageKey(g) {
  const x = 315;
  const y = 160;
  disk(g, x - 92, y, 76, C.gold, ink, 6);
  disk(g, x - 92, y, 28, C.white, ink, 5);
  path(g, [[x - 20, y - 23], [x + 193, y - 23], [x + 214, y], [x + 190, y + 23],
    [x + 154, y + 23], [x + 154, y + 52], [x + 114, y + 52], [x + 114, y + 23], [x - 20, y + 23]], ink, 6, C.gold);
  rule(g, x - 3, y, x + 187, y, '#a06824', 4);
  stamp(g, 'LOCAL', 526, 243, 144, C.teal);
}

function prototypeBox(g) {
  const corners = [[142, 95], [347, 41], [555, 95], [555, 241], [347, 293], [142, 241]];
  path(g, corners, ink, 5, C.pale);
  path(g, [[142, 95], [347, 146], [555, 95]], ink, 4, C.coral);
  rule(g, 347, 146, 347, 293, ink, 4);
  type(g, 'v0.1', 236, 200, { size: 45, max: 156, align: 'center', face: 'JetBrains Mono' });
  stamp(g, 'DEMO', 445, 213, 133);
}

function scopeBlocks(g) {
  const labels = ['ROUTES', 'LETTERS', 'DATES'];
  const fills = [C.sky, C.coral, C.softTeal];
  for (const [i, label] of labels.entries()) {
    const y = 218 - i * 71;
    const x = 105 + 59 * i;
    shape(g, x + 17, y + 11, 376, 62, 9, '#403733', ink, 4);
    shape(g, x, y, 376, 64, 9, fills[i], ink, 4);
    type(g, label, x + 23, y + 43, { size: 33, max: 234 });
    check(g, x + 323, y + 34, 34);
  }
}

function openBlueprint(g) {
  cardWindow(g, 75, 35, 536, 258, 'Prototype / Workbench', true);
  for (let i = 0; i < 3; i++) {
    const x = 108 + 155 * i;
    g.save();
    g.setLineDash([8, 7]);
    shape(g, x, 126, 139, 117, 13, i === 0 ? C.softTeal : null, C.sky, 3);
    g.restore();
    if (i === 0) check(g, x + 70, 183, 58);
    else type(g, '+', x + 70, 203, { size: 67, max: 94, align: 'center', color: C.sky });
  }
}

function missingRung(g) {
  ladder(g, 101, 37, 144, 248, 6, 3, C.rust);
  paper(g, 322, 47, 234, 225, C.white);
  type(g, 'NEXT', 351, 121, { size: 48, max: 176, face: 'Playfair Display' });
  for (const y of [142, 176, 210]) {
    shape(g, 352, y, 19, 19, 3, null, '#b0977e', 3);
    rule(g, 390, y + 9, 511, y + 9, '#b0977e', 3);
  }
  arrow(g, 256, 169, 49, C.rust);
}

function shippingTag(g) {
  const corners = [[83, 69], [529, 69], [611, 165], [529, 264], [83, 264]];
  path(g, corners, ink, 5, C.coral);
  disk(g, 560, 166, 13, C.pale, ink, 3);
  type(g, 'STARTER DEMO', 119, 160, { size: 63, max: 403, face: 'Playfair Display' });
  rule(g, 122, 188, 502, 188, C.rust, 4);
  type(g, 'OPEN TO CONTRIBUTIONS', 122, 229, { size: 27, max: 376 });
}

function repoLabel(g) {
  cardWindow(g, 58, 38, 574, 251, 'GitHub / Repository', true);
  type(g, 'goyalharshit79 /', 93, 157, { size: 32, max: 488, color: C.sky, face: 'JetBrains Mono' });
  type(g, 'pairavi', 89, 233, { size: 78, max: 357, color: white, face: 'Playfair Display' });
  pill(g, 'PUBLIC', 468, 217, 117, C.teal);
}

function branchFork(g) {
  const blue = '#415776';
  path(g, [[92, 249], [184, 249], [184, 131], [286, 131], [286, 68], [571, 68]], blue, 13);
  path(g, [[184, 249], [391, 249], [391, 166], [578, 166]], C.rust, 13);
  for (const [x, y, c] of [[92, 249, C.sky], [286, 131, C.sky], [571, 68, C.sky], [391, 249, C.coral], [578, 166, C.coral]]) {
    disk(g, x, y, 18, c, ink, 4);
  }
  type(g, 'FORK', 425, 215, { size: 34, max: 158 });
}

function coBuilder(g) {
  shape(g, 72, 78, 544, 185, 25, C.white, ink, 4);
  disk(g, 218, 158, 55, C.softTeal, C.teal, 4);
  disk(g, 470, 158, 55, C.coral, C.rust, 4);
  type(g, 'H', 218, 177, { size: 51, max: 94, align: 'center' });
  type(g, '+', 470, 177, { size: 62, max: 94, align: 'center' });
  rule(g, 287, 158, 399, 158, C.pale, 7);
  type(g, 'YOU?', 470, 241, { size: 30, max: 121, align: 'center' });
}

function contributionTicket(g) {
  paper(g, 106, 29, 460, 270, C.white);
  type(g, 'OPEN A PULL REQUEST', 140, 86, { size: 34, max: 390 });
  perforation(g, 141, 113, 370);
  for (const [i, label] of ['Improve a flow', 'Check a source', 'Test a deadline'].entries()) {
    const y = 151 + i * 51;
    check(g, 166, y - 8, 26);
    type(g, label, 202, y, { size: 29, max: 300 });
  }
  stamp(g, 'WELCOME', 542, 256, 190, C.teal);
}

function questionCover(g) {
  paper(g, 178, 26, 336, 267, C.coral);
  type(g, '?', 346, 227, { size: 172, max: 237, align: 'center', face: 'Playfair Display' });
  disk(g, 207, 54, 8, C.rust);
  disk(g, 482, 54, 8, C.rust);
}

function whatWorked(g) {
  paper(g, 122, 27, 449, 266, C.white);
  pill(g, 'KEEP', 155, 52, 119, C.teal);
  type(g, 'What worked?', 152, 169, { size: 64, max: 379, face: 'Playfair Display' });
  printLines(g, 156, 206, [240, 182, 205], { color: '#a89374', step: 21 });
  check(g, 514, 237, 44);
}

function whatsMissing(g) {
  paper(g, 127, 28, 448, 265, C.coral);
  pill(g, 'BUILD NEXT', 160, 51, 183, C.rust);
  type(g, 'What’s missing?', 156, 161, { size: 57, max: 372, face: 'Playfair Display' });
  for (let i = 0; i < 3; i++) {
    const x = 161 + 113 * i;
    shape(g, x, 198, 89, 51, 9, null, '#b27060', 3);
    type(g, '+', x + 44, 234, { size: 35, max: 55, align: 'center', color: C.rust });
  }
}

PAIR_ART.closing = [
  {
    chapter: 'PAIRAVI DEMO  /  PRIVACY',
    width: 710,
    x: -29,
    y: 476,
    beats: [
      { title: 'Your case stays here', detail: 'Stored in the browser on your device.', draw: casePocket, ink: 'dark' },
      { cue: 'stays', title: 'On-device storage', detail: 'The standalone app saves locally.', draw: padlock },
      { cue: 'phone', title: 'On your phone', detail: 'Your own device holds the case history.', draw: browserStorage, ink: 'dark' },
    ],
  },
  {
    chapter: 'WHAT YOU CAN BUILD ON  /  V0.1',
    beats: [
      { title: 'Here’s what exists', detail: 'A starter you can run today.', draw: prototypeBox },
      { cue: 'honest', title: 'The core pieces', detail: 'Complaint routes, letters and dates.', draw: scopeBlocks, ink: 'dark' },
      { cue: 'starter', title: 'It’s an early build', detail: 'The repo includes the rules and tests.', draw: openBlueprint },
      { cue: 'demo', title: 'Room to improve', detail: 'Check edge cases and expand the routes.', draw: missingRung, ink: 'dark' },
      { cue: 'finished', title: 'A starter demo', detail: 'The next version is open to collaborators.', draw: shippingTag },
    ],
  },
  {
    chapter: 'BUILD IT WITH ME  /  GITHUB',
    y: 475,
    beats: [
      { title: 'The repo is public', detail: 'You can see how it works.', draw: repoLabel, ink: 'dark' },
      { cue: 'build', title: 'Fork it and try it', detail: 'Start with a sample case.', draw: branchFork },
      { cue: 'open', title: 'Build it with me', detail: 'What would you add or improve?', draw: coBuilder, ink: 'dark' },
      { cue: 'collaborating', title: 'Contributions welcome', detail: 'Pick a flow, source or deadline to test.', draw: contributionTicket },
    ],
  },
  {
    chapter: 'YOUR TAKE  /  THE EXPERIMENT',
    beats: [
      { title: 'What’s your take?', detail: 'Fable chose a tool for consumer complaints.', draw: questionCover },
      { cue: 'Fable', title: 'What did Fable get right?', detail: 'What would you keep?', draw: whatWorked, ink: 'dark' },
      { cue: "what's", title: 'What did it miss?', detail: 'What would you build next?', draw: whatsMissing },
    ],
  },
];
})();
