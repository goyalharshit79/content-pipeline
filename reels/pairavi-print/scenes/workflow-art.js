(() => {
const { C, art, arrow, cardWindow, check, clock, envelope, ladder, paper, stamp } = PAIR_ART;
const { shape, disk, path, type, rule, perforation, printLines, pill } = art;
const ink = C.ink;
const white = C.white;

function intakeForm(g) {
  cardWindow(g, 77, 15, 535, 286, 'Pairavi / New case');
  type(g, 'What happened?', 103, 121, { size: 41, max: 470 });
  shape(g, 107, 143, 475, 70, 11, C.paper, '#a99076', 3);
  printLines(g, 130, 174, [282, 197], { color: '#b8a48d', step: 19 });
  pill(g, 'BANK / UPI', 107, 233, 165);
  arrow(g, 481, 256, 85);
}

function categoryStub(g) {
  const x = 62;
  const y = 65;
  shape(g, x, y, 562, 202, 17, C.sky, ink, 4);
  shape(g, x + 16, y + 16, 530, 171, 10, C.white, C.blue, 2);
  type(g, 'CATEGORY', x + 46, y + 62, { size: 27, max: 290 });
  type(g, 'Bank or UPI', x + 45, y + 132, { size: 64, max: 389, face: 'Playfair Display' });
  disk(g, x + 481, y + 101, 34, C.softTeal, C.teal, 3);
  check(g, x + 481, y + 101, 30);
}

function incidentReceipt(g) {
  paper(g, 83, 21, 400, 282, C.white);
  type(g, 'REFUND', 115, 78, { size: 33, max: 286 });
  perforation(g, 116, 96, 326);
  type(g, '₹4,999', 112, 186, { size: 88, max: 330, face: 'Playfair Display' });
  printLines(g, 119, 225, [210, 177], { color: '#b19c7d', step: 24 });
  stamp(g, 'MISSING', 514, 236, 199, C.rust);
}

function typedSummary(g) {
  cardWindow(g, 46, 34, 598, 261, 'Your description', true);
  type(g, 'My UPI refund', 79, 153, { size: 48, max: 527, color: white });
  type(g, 'never came.', 79, 211, { size: 48, max: 527, color: C.coral });
  rule(g, 371, 174, 371, 217, C.coral, 5);
  type(g, '₹4,999', 81, 267, { size: 32, max: 349, color: C.softTeal, face: 'JetBrains Mono' });
}

function moveSelector(g) {
  ladder(g, 112, 37, 127, 250, 5, 1);
  envelope(g, 97, 225, 154, 77);
  arrow(g, 267, 172, 129, C.rust);
  shape(g, 416, 113, 219, 125, 16, C.white, ink, 4);
  type(g, 'FIRST STEP', 439, 159, { size: 28, max: 173 });
  type(g, 'YOUR BANK', 438, 206, { size: 33, max: 175, color: C.teal });
}

function letterPress(g) {
  shape(g, 143, 39, 398, 120, 24, '#4f6574', ink, 5);
  shape(g, 160, 131, 369, 28, 9, '#241a1b', null, 0);
  paper(g, 193, 144, 298, 160, C.white, 26);
  type(g, 'COMPLAINT', 221, 199, { size: 31, max: 242 });
  printLines(g, 222, 225, [218, 189, 201], { color: '#a28770', step: 18, width: 4 });
  disk(g, 474, 88, 13, C.gold, ink, 3);
  disk(g, 505, 88, 11, C.softTeal, ink, 3);
}

function timelineSpool(g) {
  const stops = [99, 340, 583];
  rule(g, 93, 154, 595, 154, C.ink, 10);
  for (const [i, x] of stops.entries()) {
    disk(g, x, 154, 24, [C.teal, C.gold, C.rust][i], ink, 4);
    rule(g, x, 180, x, 216, '#876c56', 3);
    type(g, ['SENT', 'OPENS', 'FILE BY'][i], x, 256, { size: 32, align: 'center', max: 150 });
  }
  arrow(g, 237, 92, 200, C.rust);
}

function responseSlip(g) {
  paper(g, 101, 37, 469, 245, C.white);
  type(g, '30 DAYS', 135, 146, { size: 88, max: 401, face: 'Playfair Display' });
  perforation(g, 138, 168, 375);
  type(g, 'DEFAULT WAIT FOR A REPLY', 139, 210, { size: 30, max: 375 });
  pill(g, 'CLAUSE 10(1)(f)', 140, 223, 261, C.blue);
  clock(g, 533, 113, 76, 0.8, C.teal);
}

function filingSlip(g) {
  paper(g, 105, 33, 470, 253, C.white);
  type(g, '90 DAYS', 135, 148, { size: 88, max: 404, color: C.rust, face: 'Playfair Display' });
  perforation(g, 138, 173, 378);
  type(g, 'RBI FILING WINDOW', 140, 215, { size: 32, max: 376 });
  pill(g, 'CLAUSE 10(1)(g)', 140, 232, 264, C.blue);
  stamp(g, 'FILE BY', 544, 200, 169);
}

function anchoredSources(g) {
  const stops = [121, 224];
  shape(g, 62, 74, 182, 177, 17, C.softTeal, ink, 4);
  type(g, 'DATE', 152, 177, { size: 42, align: 'center', max: 148 });
  for (const y of stops) {
    path(g, [[244, 161], [312, 161], [359, y], [434, y]], C.teal, 7);
    disk(g, 360, y, 12, C.white, C.teal, 4);
  }
  paper(g, 432, 47, 187, 245, C.white);
  type(g, 'RBI RULE', 454, 115, { size: 30, max: 141 });
  printLines(g, 457, 153, [109, 127, 90, 116], { color: '#9a8167', step: 25 });
}

function officialRule(g) {
  cardWindow(g, 61, 40, 567, 239, 'Source / Reserve Bank of India', true);
  type(g, 'RB-IOS 2026', 89, 158, { size: 69, color: white, max: 492, face: 'Playfair Display' });
  type(g, 'Clause 10', 93, 215, { size: 35, color: C.coral, max: 306 });
  arrow(g, 488, 219, 84, C.softTeal);
}

function readme(g) {
  cardWindow(g, 61, 22, 563, 284, 'Pairavi / README', true);
  type(g, 'An advocate', 95, 151, { size: 55, color: white, max: 508, face: 'Playfair Display' });
  type(g, 'that doesn’t get tired.', 95, 221, { size: 55, color: C.coral, max: 508, face: 'Playfair Display' });
  printLines(g, 99, 260, [278, 191], { color: C.sky, step: 15 });
}

function unresolvedPile(g) {
  for (const [i, color] of [C.coral, C.sky, C.pale, C.white].entries()) {
    paper(g, 112 + i * 29, 52 + i * 16, 330, 188, color);
  }
  type(g, 'CASE OPEN', 230, 169, { size: 42, max: 245 });
  printLines(g, 231, 201, [200, 147, 168], { color: '#a48b6c', step: 18 });
  stamp(g, 'PENDING', 544, 261, 186);
}

function frictionRoute(g) {
  const route = [[81, 253], [159, 253], [159, 75], [310, 75], [310, 256], [459, 256], [459, 128], [613, 128]];
  path(g, route, '#5a473b', 17);
  path(g, route, C.coral, 5);
  for (const [i, [x, y]] of [[159, 75], [310, 256], [459, 128]].entries()) {
    disk(g, x, y, 27, C.rust, ink, 3);
    type(g, String(i + 1), x, y + 10, { size: 30, align: 'center', color: white, max: 43 });
  }
  envelope(g, 63, 211, 105, 62);
  arrow(g, 590, 128, 48, C.coral);
}

function evidenceWeight(g) {
  paper(g, 103, 25, 451, 259, C.white);
  type(g, 'PROOF OF PAYMENT', 136, 85, { size: 34, max: 379 });
  perforation(g, 137, 106, 361);
  type(g, '₹4,999', 136, 196, { size: 85, max: 338, face: 'Playfair Display' });
  printLines(g, 139, 229, [214, 175], { color: '#a89374', step: 18 });
  disk(g, 534, 226, 54, C.softTeal, C.teal, 4);
  check(g, 534, 226, 48);
}

function battery(g, amount) {
  shape(g, 101, 82, 448, 149, 25, C.ink, '#77706a', 5);
  shape(g, 546, 127, 38, 62, 10, C.ink, '#77706a', 4);
  shape(g, 115, 96, 418, 121, 15, '#554943', null, 0);
  for (let i = 0; i < 5; i++) {
    const fill = i < amount ? (amount > 2 ? C.teal : C.rust) : '#706961';
    shape(g, 129 + i * 79, 108, 66, 97, 10, fill, null, 0);
  }
  rule(g, 118, 252, 529, 252, C.pale, 3);
}

function fullBattery(g) {
  battery(g, 5);
  type(g, 'STAMINA', 326, 57, { size: 39, color: white, align: 'center', max: 321 });
  pill(g, 'DAY ONE', 251, 266, 155, C.teal);
}

function lowBattery(g) {
  battery(g, 2);
  type(g, 'STAMINA', 326, 57, { size: 39, align: 'center', max: 321 });
  clock(g, 538, 218, 67, 0.43);
  type(g, 'STILL WAITING', 116, 286, { size: 30, color: C.rust, max: 328 });
}

function emptyBattery(g) {
  battery(g, 0);
  type(g, '0%', 326, 196, { size: 100, color: white, align: 'center', max: 319, face: 'Playfair Display' });
  stamp(g, 'WORN DOWN', 471, 267, 235, '#ffb392');
}

function doubleLoad(g) {
  paper(g, 73, 45, 305, 219, C.white);
  type(g, 'FACTS', 102, 118, { size: 46, max: 230 });
  printLines(g, 105, 149, [177, 153, 168], { color: '#a58c75' });
  check(g, 327, 224, 48);
  disk(g, 505, 155, 92, C.coral, C.rust, 5);
  type(g, '!', 505, 196, { size: 120, align: 'center', max: 127, color: C.rust, face: 'Playfair Display' });
}

function silence(g) {
  envelope(g, 105, 98, 444, 181, { color: C.pale });
  disk(g, 499, 97, 59, C.ink, '#a99783', 4);
  type(g, '0', 499, 118, { size: 59, color: white, align: 'center', max: 92 });
  printLines(g, 141, 244, [132, 102], { color: '#997e66', step: 14 });
}

function missingForm(g) {
  paper(g, 187, 19, 314, 282, C.white);
  type(g, 'REQUIRED FORM', 215, 80, { size: 30, max: 258 });
  perforation(g, 218, 101, 243);
  for (const y of [125, 166, 207, 248]) {
    shape(g, 218, y, 23, 23, 3, null, '#a6927b', 3);
    rule(g, 260, y + 11, 443, y + 11, '#a6927b', 4);
  }
  stamp(g, 'MISSING', 485, 199, 200);
}

function missedWindow(g) {
  shape(g, 85, 60, 518, 220, 12, C.blue, ink, 4);
  for (let y = 74; y < 265; y += 33) {
    shape(g, 104, y, 480, 26, 3, C.sky, ink, 3);
    rule(g, 108, y + 4, 580, y + 4, '#d8e6ed', 2);
  }
  disk(g, 347, 171, 63, C.coral, ink, 4);
  rule(g, 314, 171, 380, 171, C.rust, 11);
}

function unfinishedCase(g) {
  paper(g, 93, 33, 502, 249, C.white);
  type(g, 'REFUND COMPLAINT', 128, 92, { size: 39, max: 420 });
  perforation(g, 132, 115, 408);
  printLines(g, 134, 150, [303, 266, 283, 181], { color: '#9d8266', step: 25 });
  stamp(g, 'STOPPED HERE', 445, 245, 256);
}

function bankingRung(g) {
  ladder(g, 90, 28, 125, 253, 5, 5);
  envelope(g, 78, 10, 145, 81);
  const x = 431;
  path(g, [[x - 128, 124], [x, 55], [x + 128, 124]], ink, 4, C.pale);
  shape(g, x - 108, 125, 216, 113, 7, C.sky, ink, 4);
  for (const col of [x - 65, x, x + 65]) rule(g, col, 147, col, 218, C.blue, 14);
  rule(g, x - 122, 248, x + 122, 248, ink, 10);
}

function insuranceRung(g) {
  ladder(g, 91, 30, 123, 253, 5, 4);
  const x = 437;
  const shield = [[x, 37], [x + 109, 82], [x + 104, 168], [x + 73, 229], [x, 276],
    [x - 73, 229], [x - 104, 168], [x - 109, 82]];
  path(g, shield, ink, 5, C.softTeal);
  path(g, [[x - 48, 150], [x - 10, 190], [x + 53, 115]], C.teal, 15);
  disk(g, 155, 113, 26, C.coral, ink, 3);
}

function sellerRung(g) {
  ladder(g, 92, 33, 117, 251, 5, 4, C.rust);
  const x = 420;
  const y = 155;
  path(g, [[x - 114, y - 39], [x, y - 101], [x + 114, y - 39], [x + 114, y + 83],
    [x, y + 143], [x - 114, y + 83]], ink, 5, C.pale);
  path(g, [[x - 114, y - 39], [x, y + 21], [x + 114, y - 39]], ink, 4, C.coral);
  rule(g, x, y + 21, x, y + 143, ink, 5);
  shape(g, x + 17, y + 44, 62, 30, 3, white, ink, 2);
}

function recordsRung(g) {
  ladder(g, 91, 27, 123, 258, 5, 3);
  paper(g, 317, 38, 255, 235, C.sky);
  paper(g, 294, 56, 255, 235, C.white);
  type(g, 'RTI', 334, 147, { size: 73, max: 167, face: 'Playfair Display' });
  printLines(g, 337, 179, [157, 123, 151, 112], { color: '#9d8266', step: 22 });
  check(g, 555, 222, 51);
}

function fourLadders(g) {
  const labels = ['BANK', 'INSURE', 'SELLER', 'RTI'];
  const colors = [C.teal, C.gold, C.rust, C.blue];
  for (const [i, label] of labels.entries()) {
    const x = 52 + 156 * i;
    ladder(g, x, 41 + 15 * i, 101, 196 - 15 * i, 4, 4, colors[i]);
    type(g, label, x + 51, 288, { size: 26, align: 'center', max: 139 });
  }
}

PAIR_ART.workflow = [
  {
    chapter: 'PAIRAVI DEMO  /  OPEN A CASE',
    y: 446,
    beats: [
      { title: 'Open a case', detail: 'Start with one complaint.', draw: intakeForm },
      { cue: 'what', title: 'Choose the complaint type', detail: 'This example starts with a bank.', draw: categoryStub, ink: 'dark' },
      { cue: 'do', title: 'Add the details', detail: 'The refund amount belongs in the case.', draw: incidentReceipt },
      { cue: 'type', title: 'Describe what happened', detail: 'Use your own words.', draw: typedSummary, ink: 'dark' },
      { cue: 'happened', title: 'One place for the case', detail: 'Pairavi demo · example case', capture: 'pairavi-real-intake.png', crop: [0, 0, 1000, 157] },
    ],
  },
  {
    chapter: 'PAIRAVI DEMO  /  NEXT MOVE',
    y: 448,
    beats: [
      { title: 'What do I do next?', detail: 'Pairavi uses the status of the case.', draw: moveSelector, ink: 'dark' },
      { cue: 'next', title: 'Write to your bank', detail: 'Pairavi demo · actual app screen', capture: 'pairavi-real-next.png', crop: [3, 13, 1000, 197] },
      { cue: 'writes', title: 'Drafting the letter', detail: 'The demo fills in your case details.', draw: letterPress, ink: 'dark' },
      { cue: 'letter', title: 'Review your draft', detail: 'Pairavi demo · actual letter excerpt', capture: 'pairavi-real-letter.png', crop: [3, 619, 845, 343] },
    ],
  },
  {
    chapter: 'PAIRAVI DEMO  /  DEADLINES',
    y: 478,
    beats: [
      { title: 'See when each step opens', detail: 'Track the wait and the filing date.', draw: timelineSpool, ink: 'dark' },
      { cue: 'counts', title: 'The wait for a reply', detail: 'A longer period can apply.', draw: responseSlip },
      { cue: 'deadline', title: 'Your filing window', detail: 'Use the later of the wait ending or last reply.', draw: filingSlip, ink: 'dark' },
      { cue: 'tied', title: 'Open the cited rule', detail: 'The app links dates to source clauses.', draw: anchoredSources },
      { cue: 'actual', title: 'Check the RBI source', detail: 'Integrated Ombudsman Scheme, 2026.', draw: officialRule, ink: 'dark' },
    ],
  },
  {
    chapter: 'THE REASON  /  FABLE’S READ',
    y: 446,
    beats: [
      { title: 'Why pick this?', detail: 'The idea is in Pairavi’s README.', draw: readme, ink: 'dark' },
      { cue: 'reason', title: 'The case is still open', detail: 'Getting the facts together was only step one.', draw: unresolvedPile },
      { cue: 'chose', title: 'Every hand-off adds work', detail: 'A letter here. A new office there.', draw: frictionRoute, ink: 'dark' },
      { cue: 'problem', title: 'The problem is staying with it', detail: 'That’s the part Pairavi tries to help with.', draw: doubleLoad },
    ],
  },
  {
    chapter: 'THE REASON  /  STAMINA',
    beats: [
      { title: 'You can have the proof', detail: 'The receipt is right there.', draw: evidenceWeight },
      { cue: 'lose', title: 'And start with energy', detail: 'You send the first complaint.', draw: fullBattery, ink: 'dark' },
      { cue: 'facts', title: 'The facts stay the same', detail: 'The case still takes time to pursue.', draw: doubleLoad },
      { cue: 'They', title: 'Waiting wears you down', detail: 'More chasing, more forms.', draw: lowBattery },
      { cue: 'stamina', title: 'Stamina runs out', detail: 'That’s where the system loses people.', draw: emptyBattery, ink: 'dark' },
    ],
  },
  {
    chapter: 'THE REASON  /  FRICTION',
    beats: [
      { title: 'The silence', detail: 'Nothing comes back.', draw: silence, ink: 'dark' },
      { cue: 'form', title: 'The missing form', detail: 'You only find out when you need it.', draw: missingForm },
      { cue: 'window', title: 'The clock keeps running', detail: 'The deadline can pass quietly.', draw: missedWindow, ink: 'dark' },
      { cue: 'closed', title: 'A complaint stalls', detail: 'The refund still hasn’t arrived.', draw: unfinishedCase },
    ],
  },
  {
    chapter: 'PAIRAVI DEMO  /  FOUR ROUTES',
    y: 476,
    beats: [
      { title: 'Four complaint routes', detail: 'Each has its own next steps.', draw: fourLadders },
      { cue: 'banks', title: 'Bank and UPI', detail: 'Start with the bank.', draw: bankingRung, ink: 'dark' },
      { cue: 'insurance', title: 'Insurance', detail: 'Start with the insurer.', draw: insuranceRung },
      { cue: 'sellers', title: 'Sellers and services', detail: 'Start with the company.', draw: sellerRung, ink: 'dark' },
      { cue: 'RTI', title: 'Right to Information', detail: 'Start with the public information officer.', draw: recordsRung },
    ],
  },
];
})();
