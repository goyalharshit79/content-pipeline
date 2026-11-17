(() => {
const { C, art, arrow, cardWindow, check, clock, envelope, flag, ladder, paper, phone, stamp } = PAIR_ART;
const { shape, disk, path, type, rule, perforation, printLines, pill } = art;
const white = C.white;
const ink = C.ink;

function missingRefund(g) {
  const x = 78;
  const y = 11;
  paper(g, x + 28, y + 13, 432, 236, C.coral);
  paper(g, x, y, 432, 236);
  type(g, 'UPI REFUND', x + 31, y + 55, { size: 36 });
  rule(g, x + 30, y + 77, x + 400, y + 77, C.pale, 3);
  type(g, '₹4,999', x + 27, y + 168, { size: 92, face: 'Playfair Display' });
  printLines(g, x + 35, y + 199, [148, 108], { color: '#a89374', step: 16 });
  envelope(g, 467, 179, 159, 102);
  stamp(g, 'NO REPLY', 368, 253, 210);
}

function sentReceipt(g) {
  envelope(g, 126, 105, 422, 204, { sealed: false });
  paper(g, 200, 20, 275, 215);
  type(g, 'TO YOUR BANK', 227, 69, { size: 30, max: 221 });
  perforation(g, 228, 87, 210);
  type(g, '12 OCT 2026', 226, 130, { size: 30, max: 222, face: 'JetBrains Mono' });
  printLines(g, 229, 157, [172, 141, 154], { color: '#a89374', step: 18 });
  pill(g, 'SENT', 285, 247, 107);
  check(g, 571, 97, 51);
}

function waitingClock(g) {
  const x = 381;
  const y = 155;
  paper(g, 87, 48, 395, 232, C.pale);
  type(g, 'BANK INBOX', 112, 101, { size: 34 });
  perforation(g, 112, 120, 231);
  printLines(g, 112, 150, [153, 167, 120], { color: '#aa9072', step: 29 });
  clock(g, x + 66, y, 128, 0.76);
  disk(g, 522, 254, 40, C.rust, ink, 3);
  type(g, '0', 522, 269, { size: 44, color: white, align: 'center', max: 72 });
}

function unansweredInbox(g) {
  shape(g, 57, 89, 569, 183, 22, '#a87756', ink, 4);
  shape(g, 76, 104, 533, 119, 10, '#392a26', null, 0);
  envelope(g, 138, 130, 206, 107, { color: C.pale });
  shape(g, 63, 203, 557, 72, 16, '#b88a64', ink, 4);
  shape(g, 245, 219, 203, 35, 8, C.white, ink, 2);
  type(g, 'REPLIES', 345, 244, { align: 'center', size: 25, max: 180 });
  stamp(g, 'EMPTY', 514, 120, 160);
}

function waitingCalendar(g) {
  const x = 161;
  const y = 35;
  shape(g, x + 19, y + 14, 364, 252, 16, C.coral, ink, 4);
  shape(g, x, y, 364, 252, 14, C.white, ink, 4);
  shape(g, x, y, 364, 63, [14, 14, 0, 0], C.rust, null, 0);
  for (const pin of [x + 72, x + 291]) rule(g, pin, 15, pin, 54, ink, 11);
  type(g, '30', x + 182, y + 202, {
    size: 132, color: C.rust, align: 'center', max: 350, face: 'Playfair Display',
  });
  stamp(g, 'STILL WAITING', 487, 245, 258);
}

function gateOpens(g) {
  shape(g, 136, 24, 416, 287, 19, '#2a3c43', ink, 5);
  shape(g, 166, 48, 356, 236, 11, '#d8d4a5', ink, 5);
  shape(g, 161, 44, 107, 249, 5, '#566a6b', ink, 4);
  shape(g, 421, 44, 107, 249, 5, '#566a6b', ink, 4);
  rule(g, 228, 141, 228, 190, C.pale, 8);
  rule(g, 461, 141, 461, 190, C.pale, 8);
  arrow(g, 285, 168, 119);
  pill(g, 'RBI', 285, 218, 119);
}

function ninetyDayTicket(g) {
  const x = 53;
  const y = 51;
  shape(g, x, y, 582, 215, 20, C.coral, ink, 4);
  disk(g, x, y + 108, 21, '#eae0c9', ink, 3);
  disk(g, x + 582, y + 108, 21, '#eae0c9', ink, 3);
  g.save();
  g.setLineDash([6, 9]);
  rule(g, x + 183, y + 12, x + 183, y + 203, C.rust, 3);
  g.restore();
  type(g, 'RBI', x + 36, y + 109, { size: 41, max: 130 });
  type(g, 'FILE', x + 37, y + 153, { size: 30, max: 130 });
  type(g, '90 DAYS', x + 219, y + 131, { size: 81, max: 313, face: 'Playfair Display' });
  printLines(g, x + 230, y + 171, [230, 170], { color: C.rust, step: 12, width: 3 });
}

function mailboxEscalates(g) {
  ladder(g, 91, 61, 110, 221, 4, 4, C.teal);
  envelope(g, 84, 31, 130, 74);
  arrow(g, 260, 155, 129);
  const x = 435;
  path(g, [[x - 30, 111], [x + 61, 51], [x + 152, 111]], ink, 4, C.softTeal);
  shape(g, x - 14, 113, 152, 112, 4, C.white, ink, 4);
  for (const col of [x + 17, x + 61, x + 104]) rule(g, col, 131, col, 207, C.teal, 11);
  rule(g, x - 26, 236, x + 151, 236, ink, 11);
  type(g, 'RBI OMBUDSMAN', x + 61, 286, { size: 27, max: 260, align: 'center' });
}

function shutterLocked(g) {
  shape(g, 101, 30, 484, 272, 16, '#a69883', ink, 5);
  shape(g, 131, 51, 425, 234, 6, '#393d49', ink, 4);
  for (let i = 0; i < 7; i++) {
    const y = 58 + i * 32;
    shape(g, 133, y, 421, 29, 1, i % 2 === 0 ? '#858a8e' : '#6d737a', ink, 2);
    rule(g, 136, y + 4, 551, y + 4, '#a7a8a4', 2);
  }
  rule(g, 147, 53, 147, 285, C.pale, 6);
  rule(g, 537, 53, 537, 285, C.pale, 6);
  shape(g, 231, 129, 229, 64, 7, white, ink, 4);
  stamp(g, 'CLOSED', 345, 161, 198);
}

function lastCommunication(g) {
  paper(g, 70, 61, 415, 239, C.sky);
  envelope(g, 107, 138, 266, 134, { color: C.white });
  clock(g, 474, 155, 132, 0.42, C.teal);
  stamp(g, 'CHECK THE DATE', 405, 262, 294);
}

function blankBrief(g) {
  cardWindow(g, 75, 35, 538, 246, 'New conversation', true);
  type(g, 'Fable 5.2', 105, 145, { color: white, size: 65 });
  printLines(g, 109, 184, [280, 223], { color: C.sky, step: 20, width: 5 });
  rule(g, 111, 217, 111, 248, C.coral, 8);
  pill(g, 'ONE PROMPT', 402, 212, 180, C.rust);
}

function promptCursor(g) {
  cardWindow(g, 37, 37, 613, 260, 'Open brief', true);
  type(g, 'Make the one thing', 66, 154, { color: white, size: 45, max: 559 });
  type(g, 'the world needs', 66, 211, { color: white, size: 45, max: 559 });
  type(g, 'right now.', 66, 263, { color: C.coral, size: 45, max: 559 });
  rule(g, 305, 227, 305, 267, C.coral, 6);
}

function globeBrief(g) {
  const cx = 346;
  const cy = 155;
  const r = 136;
  disk(g, cx, cy, r, C.sky, ink, 4);
  g.strokeStyle = C.blue;
  g.lineWidth = 3;
  for (const radius of [48, 97]) {
    g.beginPath();
    g.ellipse(cx, cy, radius, r - 2, 0, 0, 2 * Math.PI);
    g.stroke();
  }
  for (const y of [-62, 0, 62]) {
    const l = Math.sqrt(r * r - y * y);
    rule(g, cx - l + 2, cy + y, cx + l - 2, cy + y, C.blue, 3);
  }
  disk(g, 459, 113, 28, C.rust, ink, 3);
  type(g, '?', 459, 123, { size: 35, color: white, align: 'center', max: 48 });
}

function outboxPrompt(g) {
  shape(g, 69, 131, 451, 151, 13, C.blue, ink, 4);
  paper(g, 108, 29, 321, 206, C.white);
  type(g, 'ANY DOMAIN', 139, 83, { size: 34, max: 255 });
  type(g, 'ANY PURPOSE', 139, 132, { size: 34, max: 255 });
  printLines(g, 142, 162, [152, 167], { color: '#a89374', width: 4 });
  arrow(g, 440, 146, 145, C.rust);
  check(g, 557, 226, 58, white);
  pill(g, 'SENT TO FABLE', 173, 230, 226, C.teal);
}

function controller(g) {
  const outline = [[136, 210], [165, 106], [229, 77], [459, 77], [522, 109], [551, 212],
    [539, 257], [505, 269], [430, 221], [258, 221], [181, 269], [147, 254]];
  path(g, outline, ink, 6, C.sky);
  path(g, [[135, 213], [164, 119], [225, 96], [461, 96], [518, 121], [548, 210]], '#e3edf0', 6);
  rule(g, 243, 134, 243, 196, C.blue, 15);
  rule(g, 213, 165, 273, 165, C.blue, 15);
  [[444, 131, C.rust], [474, 162, C.teal], [414, 162, C.gold], [444, 191, '#596d93']].forEach(([x, y, c]) => disk(g, x, y, 12, c, ink, 2));
  stamp(g, 'RULED OUT', 342, 247, 221);
}

function filmStrip(g) {
  shape(g, 43, 77, 602, 191, 14, C.ink, '#68645f', 4);
  for (let x = 63; x < 620; x += 36) {
    shape(g, x, 87, 18, 11, 2, C.pale, null, 0);
    shape(g, x, 246, 18, 11, 2, C.pale, null, 0);
  }
  for (const [i, c] of [C.sky, C.coral, C.softTeal].entries()) {
    const x = 64 + i * 188;
    shape(g, x, 112, 168, 119, 3, c, null, 0);
    path(g, [[x + 68, 143], [x + 68, 199], [x + 115, 172]], ink, 4, white);
  }
  stamp(g, 'PASSED OVER', 349, 272, 233);
}

function somethingElse(g) {
  paper(g, 167, 19, 351, 278, C.coral);
  shape(g, 189, 51, 272, 52, 10, ink, null, 0);
  type(g, 'BUILD RESULT', 211, 87, { size: 30, color: white, max: 228 });
  type(g, '?', 343, 241, {
    size: 136, color: ink, align: 'center', max: 260, face: 'Playfair Display',
  });
  perforation(g, 203, 266, 268);
}

function bootPhone(g) {
  phone(g, 252, 7, 192, 315, (ctx, x, y, w) => {
    shape(ctx, x, y + 18, w, 177, 20, C.blue, null, 0);
    disk(ctx, x + w / 2, y + 104, 33, null, C.sky, 4);
    rule(ctx, x + w / 2, y + 67, x + w / 2, y + 107, C.coral, 7);
  });
  rule(g, 204, 152, 167, 140, C.teal, 6);
  rule(g, 483, 137, 522, 119, C.teal, 6);
  rule(g, 486, 182, 533, 184, C.teal, 6);
}

function productMark(g) {
  const x = 129;
  const y = 45;
  paper(g, x + 37, y + 22, 375, 214, C.softTeal);
  paper(g, x, y, 415, 225, white);
  type(g, 'Pairavi', 336, 174, {
    size: 108, align: 'center', max: 366, face: 'Playfair Display',
  });
  rule(g, 228, 213, 294, 213, '#e18b41', 8);
  rule(g, 300, 213, 367, 213, '#ddd1ad', 8);
  rule(g, 373, 213, 439, 213, '#4d855a', 8);
  check(g, 553, 227, 52);
}

function emptyFields(g) {
  cardWindow(g, 72, 27, 549, 278, 'Prompt settings');
  const labels = ['COUNTRY', 'INDUSTRY', 'BRIEF'];
  labels.forEach((label, i) => {
    const y = 109 + i * 58;
    type(g, label, 102, y + 27, { size: 26, max: 164 });
    shape(g, 282, y, 305, 38, 6, '#ede8da', '#b39d80', 2);
    rule(g, 304, y + 20, 330, y + 20, C.muted, 3);
  });
}

function noHintStamp(g) {
  paper(g, 127, 16, 420, 267);
  type(g, 'LOCATION', 169, 89, { size: 35, max: 300 });
  perforation(g, 167, 115, 310);
  printLines(g, 170, 148, [171, 217, 124], { color: '#ae977d', step: 24 });
  stamp(g, 'LEFT BLANK', 434, 200, 247);
  rule(g, 166, 241, 476, 241, '#a89374', 2);
}

function loosePin(g) {
  shape(g, 66, 46, 553, 246, 14, C.sky, C.ink, 4);
  for (const y of [104, 163, 222]) rule(g, 78, y, 607, y, '#97afbb', 3);
  for (const x of [172, 282, 391, 497]) rule(g, x, 55, x, 285, '#97afbb', 3);
  const pin = [[342, 267], [280, 171], [270, 131], [284, 96], [312, 75], [347, 69],
    [383, 79], [407, 103], [415, 138], [406, 171]];
  path(g, pin, C.ink, 5, C.rust);
  disk(g, 343, 134, 32, C.white, C.ink, 3);
  disk(g, 343, 134, 12, C.rust);
}

function indiaDispatch(g) {
  paper(g, 106, 20, 476, 280, C.white);
  flag(g, 188, 48, 311);
  stamp(g, 'MADE FOR INDIA', 435, 255, 288, C.teal);
  perforation(g, 134, 267, 186);
}

function caseSeal(g) {
  envelope(g, 114, 71, 459, 215);
  disk(g, 344, 189, 72, C.rust, C.ink, 4);
  disk(g, 344, 189, 59, null, '#f3b3a2', 3);
  type(g, '?', 344, 222, { size: 89, max: 116, align: 'center', color: white, face: 'Playfair Display' });
}

function halfOpened(g) {
  envelope(g, 130, 126, 430, 162, { sealed: false, color: C.pale });
  paper(g, 195, 24, 300, 220, C.coral);
  type(g, 'THE REASON', 221, 82, { size: 36, max: 247 });
  perforation(g, 220, 104, 238);
  printLines(g, 222, 142, [181, 158, 201], { color: '#895749', step: 20, width: 7 });
  shape(g, 132, 219, 426, 68, [0, 0, 12, 12], C.pale, ink, 3);
}

function deadlineAndLetter(g) {
  clock(g, 162, 143, 104, 0.4);
  paper(g, 266, 34, 287, 248);
  type(g, 'DRAFT', 303, 89, { size: 37, max: 164 });
  printLines(g, 306, 122, [172, 204, 144, 193], { color: '#9b8064', step: 24 });
  check(g, 503, 238, 45);
  arrow(g, 55, 282, 157, C.rust);
}

function intakeDoor(g) {
  phone(g, 252, 4, 191, 321, (ctx, x, y, w) => {
    shape(ctx, x + 1, y + 23, w - 2, 188, 11, C.white, '#b59e7d', 2);
    type(ctx, 'NEW CASE', x + 11, y + 60, { size: 24, max: w - 20 });
    printLines(ctx, x + 11, y + 88, [99, 107, 70], { color: '#b59e7d', step: 23 });
    pill(ctx, 'START', x + 10, y + 159, w - 20);
  });
  arrow(g, 121, 160, 98, white);
  arrow(g, 473, 160, 98, white);
}

PAIR_ART.opening = [
  {
    chapter: 'CASE FILE 01  /  BANK',
    y: 400,
    beats: [
      { title: 'No reply from the bank', detail: 'The ₹4,999 refund is still missing.', draw: missingRefund },
      { cue: 'bank', title: 'Complaint sent', detail: 'The bank has your written complaint.', draw: sentReceipt, ink: 'dark' },
      { cue: 'ignores', title: 'Days pass', detail: 'Your refund is still stuck.', draw: waitingClock },
      { cue: 'your', title: 'The inbox stays empty', detail: 'You still have the receipt.', draw: unansweredInbox, ink: 'dark' },
      { cue: 'complaint', title: 'No reply', detail: 'Example with the standard 30-day wait.', draw: waitingCalendar },
    ],
  },
  {
    chapter: 'CASE FILE 01  /  ESCALATION',
    y: 465,
    beats: [
      { title: 'The next door opens', detail: 'Your next stop can be the RBI Ombudsman.', draw: gateOpens, ink: 'dark' },
      { cue: 'ninety', title: '90 days to file', detail: 'From the wait ending or last reply, if later.', draw: ninetyDayTicket },
      { cue: 'escalate', title: 'Take it to the RBI', detail: 'The complaint can move up a rung.', draw: mailboxEscalates, ink: 'dark' },
      { cue: 'shuts', title: 'The window closes', detail: 'This example assumes a 30-day wait.', draw: shutterLocked },
      { cue: 'Nobody', title: 'Which date starts the clock?', detail: 'Some disputes have a longer initial wait.', draw: lastCommunication, ink: 'dark' },
    ],
  },
  {
    chapter: 'THE EXPERIMENT  /  OPEN BRIEF',
    y: 467,
    beats: [
      { title: 'I asked Fable 5.2', detail: 'One open-ended brief.', draw: blankBrief, ink: 'dark' },
      { cue: 'Fable', title: 'Make one thing', detail: 'Anything, in any domain.', draw: promptCursor },
      { cue: 'build', title: 'What does the world need?', detail: 'The choice was Fable’s.', draw: globeBrief, ink: 'dark' },
      { cue: 'right', title: 'The brief goes out', detail: 'No country or use case specified.', draw: outboxPrompt },
    ],
  },
  {
    chapter: 'THE EXPERIMENT  /  RESULT',
    y: 430,
    beats: [
      { title: 'A game?', detail: 'It had the option.', draw: controller },
      { cue: "didn't", title: 'A video?', detail: 'It could have built that, too.', draw: filmStrip, ink: 'dark' },
      { cue: 'game', title: 'It chose something else', detail: 'Here’s what came back.', draw: somethingElse },
    ],
  },
  {
    chapter: 'THE EXPERIMENT  /  REVEAL',
    width: 746,
    shade: 0.31,
    y: 511,
    x: -28,
    beats: [
      { title: 'Here’s what it built', detail: 'A tool you can use on your phone.', draw: bootPhone, ink: 'dark' },
      { cue: 'this', title: 'Pairavi', detail: 'A next step for complaints that get stuck.', draw: productMark },
    ],
  },
  {
    chapter: 'THE CHOICE  /  INDIA',
    beats: [
      { title: 'No country specified', detail: 'The prompt left the choice open.', draw: emptyFields, ink: 'dark' },
      { cue: 'country', title: 'Location left blank', detail: 'No regional brief to follow.', draw: noHintStamp },
      { cue: 'hints', title: 'No hints, either', detail: 'Fable picked the problem and the place.', draw: loosePin, ink: 'dark' },
      { cue: 'India', title: 'Built for India', detail: 'Starting with consumer complaints.', draw: indiaDispatch },
    ],
  },
  {
    chapter: 'THE CHOICE  /  WHY THIS?',
    y: 430,
    beats: [
      { title: 'Why this problem?', detail: 'A complaint is just the first step.', draw: caseSeal, ink: 'dark' },
      { cue: 'reason', title: 'There’s more after “send”', detail: 'Who do you turn to when nobody answers?', draw: halfOpened },
      { cue: 'nobody', title: 'The paperwork piles up', detail: 'Letters to write. Dates to track.', draw: deadlineAndLetter, ink: 'dark' },
      { cue: 'expects', title: 'Start with what happened', detail: 'Follow one refund through the demo.', draw: intakeDoor },
    ],
  },
];
})();
