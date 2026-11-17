// Kharch Part 2 opens the back of Part 1's dashboard, then follows the same Blinkit receipt.
(() => {
  const shot = key => KH_SHOTS.find(s => s.key === key);
  const enter = (t, s) => pop(t - s.start, 2.6, 0.65);
  function register(key, draw, target, moods = []) {
    const s = shot(key);
    const gaze = t => target(t, s);
    const host = t => act(t, mood(t, moods.map(([name, first, last]) => [name, wi(first), wiE(last)]), {
      focus: gaze,
      at: PRESENTER_DOCK,
    }));
    const camera = t => ({
      x: 0,
      y: 0,
      z: 1 + 0.018 * win(t, s.start, s.end, 0.28, 0.23),
      r: 0,
    });
    const stage = (T, K, t) => {
      draw(T, K, t, s);
      khStageLine(K, t);
    };
    SC[key] = {
      label: s.label,
      draw: stage,
      cam: camera,
      guy: host,
      readout: () => ({k: 'PART', v: '02 / 03', hot: true}),
    };
  }
  {
    const s = shot('pain');
    const draw = (T, K, t) => {
      X([T, K], 493, 968, 1.2, -3, () => khWallet(T, K, t, wi(3)));
      X([T, K], 227, 688 + Math.sin(t * 3) * 9, 0.83, -13, () => khReceiptMini(T, K, t));
      X([T, K], 790, 726 + Math.sin(t * 3 + 2) * 8, 0.82, 10, () => khReceiptMini(T, K, t, {
        merchant: 'BAGUNDHI',
        amount: '₹327',
        category: 'DINING',
      }));
      khRollingQuestion(K, t, wi(3), 522, 762, 168);
      khWordHit(K, t, wi(3), 510, 775);
      khDrawingNote(K, t, s.start, 'LET’S OPEN THE BACK OF THE APP', 126, 1240);
    };
    const target = t => [510, t < wi(3) ? 830 : 745];
    register('pain', draw, target, [['facepalm', 0, 3]]);
    SC.pain.noHeadline = () => true;
    SC.pain.top = (T, K, t) => {
      khCaps(K, 'CAN’T TRACK', 540, 355, 100);
      khCaps(K, 'YOUR SPENDING?', 540, 468, 104, C.red);
      khFocusUnderline(K, t, 0, 245, 492, 589);
    };
    kick(wi(3), 0.5, 0.35, 0.5);
  }
  {
    const s = shot('emails');
    const draw = (T, K, t) => {
      const p = P(t, s.start, 0.8, E.outCubic);
      X([T, K], 483, 1023, 1.36, -2, () => khEnvelope(T, K, t, s.start, true));
      X([T, K], 489, 824 - p * 62, 1.03, -1, () => khReceipt(T, K, t));
      khRoute(K, t, wi(6), [202, 765], [277, 800], 0);
      khDrawingNote(K, t, wi(6), 'THE DATA WAS ALREADY THERE', 118, 1248);
      khFooter(T, K, t, 'YOUR TRANSACTION EMAILS', wi(8), true);
      khLedgerCheck(K, t, wi(12), 795, 1180);
      khWordHit(K, t, wi(12), 768, 1170);
      if (t >= wi(8)) {
        X([T, K], 775, 731, 0.57, 4,
          () => khMagnify(T, K, t, wi(8), 'AMOUNT IN EMAIL', '₹320'));
      }
      if (t >= wi(10)) {
        X([T, K], 243, 1205, 0.61, -4,
          () => khMagnify(T, K, t, wi(10), 'MERCHANT', 'BLINKIT'));
      }
    };
    const target = t => t < wi(6) ? [484, 1000] : [489, 768];
    register('emails', draw, target, [['thinking', 4, 6], ['lean', 7, 12]]);
    kick(wi(6), 0.5, 0.35, 0.6);
  }
  {
    const s = shot('callback');
    const draw = (T, K, t) => {
      const p = enter(t, s);
      const turn = P(t, wi(18), 0.7, E.inOutCubic);
      X([T, K], 488 - 75 * turn, 895 - 24 * turn, 0.87 * p * (1 + turn * 0.08), -1,
        () => khCaptureLanding(T, K, t, s.start));
      X([T, K], 255, 1200, 0.78, -4, () => khReceiptMini(T, K, t));
      X([T, K], 598, 1227, 0.88 * pop(t - wi(19), 2.7, 0.6), 1,
        () => khCaptureAppBadge(T, K, t, wi(19)));
      if (t >= wi(21)) khWrench(K, 813, 790, 0.55 * pop(t - wi(21), 2.7, 0.6), 27, t);
      khRoute(K, t, wi(18), [339, 1161], [476, 1106], 0);
      khFooter(T, K, t, 'FROM PART 1 → UNDER THE HOOD', wi(23));
    };
    const target = t => [t < wi(19) ? 408 : 570, 920];
    register('callback', draw, target, [['nod', 13, 18], ['thumbs', 19, 23]]);
    kick(wi(19), 0.5, 0.3, 0.5);
  }
  {
    const s = shot('outline');
    const draw = (T, K, t) => {
      X([T, K], 499, 935, 0.96, -1, () => khBlueprint(T, K, t, s.start, 0));
      khWrench(K, 823, 652, 0.6, 25, t);
      khDrawingNote(K, t, wi(26), 'THE SAME PIPELINE FROM PART 1', 117, 1268);
      khFooter(T, K, t, 'EMAIL → AI → SAVED → SCREEN', wi(26));
      khWordHit(K, t, wi(26), 282, 859);
    };
    const target = t => [282, 858];
    register('outline', draw, target, [['lean', 24, 26]]);
    kick(wi(26), 0.5, 0.3, 0.5);
  }
  {
    const s = shot('gmail');
    const draw = (T, K, t) => {
      const p = enter(t, s);
      X([T, K], 480, 1015, 1.05 * p, 0, () => khInbox(T, K, t, s.start));
      const fall = P(t, wi(30), 0.6, E.inOutCubic);
      X([T, K], 484, 680 + fall * 205, 0.56, -4 * (1 - fall), () => khReceipt(T, K, t));
      khSectionNumber(K, t, wi(27), '01', 145, 645);
      khFooter(T, K, t, 'THE INPUT: TRANSACTION ALERTS', wi(30), true);
      khDrawingNote(K, t, wi(31), 'NOT A MANUAL EXPENSE FORM', 114, 1263);
    };
    const target = t => [478, t < wi(30) ? 705 : 932];
    register('gmail', draw, target, [['nod', 27, 29], ['thinking', 30, 31]]);
    kick(wi(30), 0.45, 0.3, 0.6);
  }
  {
    const s = shot('backend');
    const draw = (T, K, t) => {
      const p = enter(t, s);
      X([T, K], 493, 955, 1.04 * p, 0, () => khScanner(T, K, t, s.start, 0));
      khSectionNumber(K, t, wi(33), '02', 138, 642);
      khFooter(T, K, t, 'AI READS THE TRANSACTION', wi(35), true);
      khDrawingNote(K, t, wi(35), 'EXTRACT → CATEGORIZE', 114, 1251);
      khWordHit(K, t, wi(35), 493, 782);
    };
    const target = t => [493 + Math.sin((t - s.start) * 2.4) * 150, 795];
    register('backend', draw, target, [['thinking', 32, 34], ['lean', 35, 36]]);
    kick(wi(35), 0.55, 0.3, 0.6);
  }
  {
    const s = shot('extract');
    const draw = (T, K, t) => {
      X([T, K], 495, 945, 1.09, 0, () => khScanner(T, K, t, s.start, 1));
      khFocusBox(K, t, wi(38), 222, 845, 546, 184);
      khCursor(K, t, wi(38), 712, 938);
      X([T, K], 485, 1230, 0.8, 0, () => khStepStrip(T, K, t, s.start, 1));
      khFooter(T, K, t, 'KEEP THE USEFUL FIELDS', wi(38));
      khDrawingNote(K, t, s.start, 'THE RECEIPT BECOMES STRUCTURED DATA', 104, 645);
    };
    const target = t => [546, 949];
    register('extract', draw, target, [['lean', 37, 40]]);
    kick(wi(38), 0.5, 0.3, 0.5);
  }
  {
    const s = shot('amount');
    const draw = (T, K, t) => {
      X([T, K], 463, 793, 1.14, -2, () => khMagnify(T, K, t, wi(41), 'AMOUNT', '₹320'));
      X([T, K], 504, 1054, 1.14, 2, () => khMagnify(T, K, t, wi(43), 'MERCHANT', 'BLINKIT'));
      khRoute(K, t, wi(43), [249, 849], [249, 998], -52);
      khDrawingNote(K, t, s.start, 'ONE PAYMENT. THREE USEFUL FIELDS.', 119, 1249);
      khFooter(T, K, t, 'AMOUNT + MERCHANT', wi(43));
    };
    const target = t => [t < wi(43) ? 432 : 474, t < wi(43) ? 790 : 1052];
    register('amount', draw, target, [['nod', 41, 43]]);
    kick(wi(43), 0.5, 0.3, 0.45);
  }
  {
    const s = shot('category');
    const draw = (T, K, t) => {
      X([T, K], 489, 876, 0.99, -2, () => khCodeLedger(T, K, t, s.start, 2));
      X([T, K], 503, 1215, 1.02, -2, () => khCategoryBadge(T, K, t, 'GROCERIES', wi(47)));
      khWordHit(K, t, wi(47), 757, 1215);
      khFooter(T, K, t, 'CATEGORIZED BEFORE IT’S SAVED', wi(47), true);
      khDrawingNote(K, t, s.start, 'AI PARSING + CATEGORY FALLBACK', 115, 641);
    };
    const target = t => t < wi(47) ? [547, 925] : [503, 1215];
    register('category', draw, target, [['thinking', 44, 46], ['thumbs', 47, 47]]);
    kick(wi(47), 0.55, 0.35, 0.5);
  }
  {
    const s = shot('save');
    const draw = (T, K, t) => {
      X([T, K], 491, 953, 1.07, 0, () => khStorage(T, K, t, wi(49)));
      khSectionNumber(K, t, wi(49), '03', 144, 650);
      khLedgerCheck(K, t, wi(51), 804, 1186);
      khDrawingNote(K, t, wi(51), 'THE APP NOW HAS A SAVED RECORD', 112, 1261);
      khFooter(T, K, t, 'SAVE THE CATEGORIZED TRANSACTION', wi(51));
    };
    const target = t => [480, 953 - (1 - P(t, wi(49), 0.6)) * 220];
    register('save', draw, target, [['nod', 48, 51]]);
    kick(wi(49), 0.5, 0.35, 0.5);
  }
  {
    const s = shot('dashboard');
    const draw = (T, K, t) => {
      const p = enter(t, s);
      const focusPush = P(t, wi(58), 0.65, E.inOutCubic);
      X([T, K], 497, 927 - focusPush * 26, p * (1 + focusPush * 0.1), 0,
        () => khCaptureComparison(T, K, t, s.start));
      khSectionNumber(K, t, wi(54), '04', 144, 639);
      khFocusBox(K, t, wi(58), 128, 806, 731, 355);
      khSourceNote(K, t, 111, 1250);
      khFooter(T, K, t, 'NOW YOU CAN SEE THE PATTERN', wi(58), true);
      khWordHit(K, t, wi(58), 747, 1077);
    };
    const target = t => [t < wi(58) ? 415 : 575, 990];
    register('dashboard', draw, target, [['lean', 52, 57], ['celebrate', 58, 60]]);
    kick(wi(54), 0.6, 0.35, 0.6);
  }
  {
    const s = shot('stored');
    const draw = (T, K, t) => {
      const p = P(t, s.start, 0.6, E.inOutCubic);
      X([T, K], 312, 949, 0.69, -2, () => khStorage(T, K, t, s.start));
      X([T, K], 736, 811, 0.62, 3, () => khQuery(T, K, t, wi(63), 'Where is my money\ngoing?'));
      khAskConnector(K, t, wi(63), [487, 938], [698, 893]);
      const queryTransfer = P(t, wi(63), 0.85, E.inOutCubic);
      X([T, K], 350 + queryTransfer * 284, 1120 - queryTransfer * 172,
        0.81 - queryTransfer * 0.18, -4 + queryTransfer * 7, () => khReceiptMini(T, K, t));
      khFooter(T, K, t, 'SAME RECORDS. ANOTHER WAY TO ASK.', wi(65));
      khDrawingNote(K, t, s.start, 'THE CHAT QUERIES SAVED TRANSACTIONS', 105, 638);
    };
    const target = t => [t < wi(63) ? 327 : 661, t < wi(63) ? 950 : 820];
    register('stored', draw, target, [['thinking', 61, 64], ['lean', 65, 66]]);
    kick(wi(63), 0.5, 0.35, 0.55);
  }
  {
    const s = shot('chat');
    const draw = (T, K, t) => {
      const explain = P(t, wi(71), 0.6, E.inOutCubic);
      X([T, K], 497, 944 - explain * 119, 1.03 - explain * 0.03, 0,
        () => khCaptureComparison(T, K, t, s.start, true));
      if (t >= wi(71)) {
        const reportIn = pop(t - wi(71), 2.7, 0.62);
        X([T, K], 491, 1100 + (1 - reportIn) * 115, reportIn, 0,
          () => khCaptureReport(T, K, t, s.start));
      }
      khFocusBox(K, t, wi(71), 126, 1050, 729, 135);
      khSourceNote(K, t, 111, 1250);
      khFooter(T, K, t, 'ASK → SEARCH → EXPLAIN', wi(71), true);
      khDrawingNote(K, t, wi(68), 'THE ANSWER COMES FROM YOUR EXPENSES', 108, 643);
    };
    const target = t => [t < wi(71) ? 398 : 479, t < wi(71) ? 850 : 1153];
    register('chat', draw, target, [['lean', 67, 71], ['nod', 72, 74]]);
    kick(wi(68), 0.5, 0.35, 0.5);
  }

  {
    const s = shot('mcp');
    const draw = (T, K, t) => {
      const p = enter(t, s);
      X([T, K], 493, 943, p, 0,
        () => khMcpBridge(T, K, t, s.start, 0));
      khFocusBox(K, t, wi(77), 382, 849, 225, 186);
      khDrawingNote(K, t, wi(77), 'MCP CONNECTS AI APPS TO KHARCH TOOLS', 111, 646);
      khFooter(T, K, t, 'CONNECTED AI APPS CAN CALL TOOLS', wi(79), true);
      khWordHit(K, t, wi(75), 493, 943);
    };
    const target = t => t < wi(77) ? [493, 943] : [778, 831];
    register('mcp', draw, target, [['lean', 75, 77], ['nod', 78, 79]]);
    kick(wi(77), .55, .35, .55);
  }
  {
    const s = shot('tools');
    const draw = (T, K, t) => {
      const selected = t < wi(82) ? 0 : 1;
      X([T, K], 493, 859, .86, 0,
        () => khMcpToolRack(T, K, t, s.start, selected));
      X([T, K], 491, 1165, .9 * pop(t - wi(83), 2.7, .62), 0,
        () => khMcpProofCrop(T, K, t, wi(83)));
      khDrawingNote(K, t, s.start, 'TOOLS QUERY THE SAME SAVED EXPENSES', 109, 645);
      khFooter(T, K, t, 'ASK → TOOL CALL → RESULT', wi(83), true);
      khWordHit(K, t, wi(83), 745, 1180);
    };
    const target = t => t < wi(83) ? [490, t < wi(82) ? 733 : 859] : [490, 1165];
    register('tools', draw, target, [['thinking', 80, 82], ['thumbs', 83, 83]]);
    kick(wi(83), .5, .3, .5);
  }
  {
    const s = shot('problem');
    const draw = (T, K, t) => {
      X([T, K], 453, 790, 1.08, -2,
        () => khProblemSlip(T, K, t, s.start, 'CAN’T TRACK SPENDING', 1));
      X([T, K], 505, 990, 1.08, 2,
        () => khProblemSlip(T, K, t, wi(86), 'WHAT NEEDS FIXING?', 2));
      khRollingQuestion(K, t, wi(86), 764, 1198, 131);
      khRoute(K, t, wi(86), [474, 1063], [474, 1192], 0);
      khFooter(T, K, t, 'NEED SOMETHING LIKE THIS?', wi(86));
      khDrawingNote(K, t, s.start, 'START WITH AN EVERYDAY PROBLEM', 109, 645);
    };
    const target = t => t < wi(86) ? [450, 787] : [505, 987];
    register('problem', draw, target, [['shrug', 84, 86], ['lean', 87, 88]]);
    kick(wi(86), .5, .3, .5);
  }
  {
    const s = shot('message');
    const draw = (T, K, t) => {
      const p = enter(t, s);
      X([T, K], 494, 920, p, -2,
        () => khMessagePaper(T, K, t, s.start, 'Here’s a problem', 'I keep running into…'));
      X([T, K], 337, 1197, .74, -4,
        () => khEnvelope(T, K, t, s.start, false));
      khRoute(K, t, wi(89), [645, 1054], [449, 1180], 0);
      khFooter(T, K, t, 'MESSAGE @AIWITHHARSHIT', wi(89), true);
      khWordHit(K, t, wi(89), 780, 1011);
    };
    const target = t => [428, 914];
    register('message', draw, target, [['lean', 89, 90]]);
    kick(wi(89), .6, .35, .55);
  }
  {
    const s = shot('third');
    const draw = (T, K, t) => {
      const p = enter(t, s);
      X([T, K], 493, 835, p, -2,
        () => khThirdPart(T, K, t, s.start));
      X([T, K], 328, 1157, .75, -3,
        () => khMcpConnector(T, K, t, wi(93)));
      khRoute(K, t, wi(93), [449, 1156], [739, 1060], -22);
      khFooter(T, K, t, 'NEXT: PART 3 / TECHNICAL DETAILS', wi(93), true);
      khDrawingNote(K, t, s.start, 'FROM WHAT IT DOES TO HOW IT’S WIRED', 109, 645);
    };
    const target = t => [480, 829];
    register('third', draw, target, [['lean', 91, 93]]);
    kick(wi(93), .55, .3, .5);
  }
  {
    const s = shot('stack');
    const draw = (T, K, t) => {
      X([T, K], 496, 942, .96, -.5,
        () => khTechnicalBoard(T, K, t, wi(95), 0));
      khFocusBox(K, t, wi(96), 156, 735, 676, 132);
      khFooter(T, K, t, 'PART 3: THE TECH STACK', wi(96));
      khWordHit(K, t, wi(96), 780, 820);
    };
    const target = t => [490, 803];
    register('stack', draw, target, [['thinking', 94, 96]]);
    kick(wi(96), .45, .3, .45);
  }
  {
    const s = shot('auth');
    const draw = (T, K, t) => {
      X([T, K], 496, 942, .96, -.5,
        () => khTechnicalBoard(T, K, t, wi(97), 1));
      X([T, K], 836, 1002, .49 * pop(t - wi(97), 2.8, .64), 5,
        () => khAuthLock(T, K, t, wi(97)));
      khFooter(T, K, t, 'PART 3: HOW ACCESS IS AUTHENTICATED', wi(97));
      khWordHit(K, t, wi(97), 795, 1008);
    };
    const target = t => [492, 986];
    register('auth', draw, target, [['lean', 97, 99]]);
    kick(wi(97), .5, .3, .5);
  }
  {
    const s = shot('deep');
    const draw = (T, K, t) => {
      X([T, K], 496, 865, .80, -.5,
        () => khTechnicalBoard(T, K, t, wi(100), 2));
      X([T, K], 442, 1198, .71, -1,
        () => khMcpCallBadge(T, K, t, wi(101), 'search_transactions', 'How the AI calls a real tool'));
      khFooter(T, K, t, 'CONTINUE IN PART 3', wi(101), true);
      khDrawingNote(K, t, wi(100), 'STACK · AUTHENTICATION · MCP TOOL CALLS', 110, 590);
      khWordHit(K, t, wi(101), 726, 1208);
    };
    const target = t => t < wi(101) ? [488, 1038] : [443, 1198];
    register('deep', draw, target, [['lean', 100, 101], ['thumbs', 102, 102]]);
    kick(wi(101), .5, .3, .55);
  }
})();
