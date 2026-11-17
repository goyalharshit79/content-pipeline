// Kharch Part 1: the receipt trail becomes a real, readable spending picture.
(() => {
  const shot = key => KH_SHOTS.find(s => s.key === key);
  const easeIn = (t, s) => pop(t - s.start, 2.6, 0.65);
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
      z: 1 + 0.018 * win(t, s.start, s.end, 0.3, 0.25),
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
      readout: () => ({k: 'PART', v: '01 / 03', hot: true}),
    };
  }
  {
    const s = shot('pain');
    const draw = (T, K, t) => {
      X([T, K], 493, 958, 1.2, -3, () => khWallet(T, K, t, wi(3)));
      X([T, K], 220, 676 + Math.sin(t * 3) * 9, 0.83, -13, () => khReceiptMini(T, K, t));
      X([T, K], 797, 725 + Math.sin(t * 3 + 2) * 8, 0.82, 10, () => khReceiptMini(T, K, t, {
        merchant: 'BAGUNDHI',
        amount: '₹327',
        category: 'DINING',
      }));
      X([T, K], 535, 1135, 0.88, 4, () => khReceiptGhost(T, K, t, 'ANOTHER PAYMENT', 2));
      khRollingQuestion(K, t, wi(3), 522, 750, 172);
      khWordHit(K, t, wi(3), 510, 775);
      khDrawingNote(K, t, s.start, 'REAL PAYMENTS. LOST TRACK.', 126, 1232);
    };
    const target = t => [510 + Math.sin(t * 2) * 12, t < wi(3) ? 830 : 730];
    register('pain', draw, target, [['facepalm', 0, 4]]);
    SC.pain.noHeadline = () => true;
    SC.pain.top = (T, K, t) => {
      khCaps(K, 'WHERE DID MY', 540, 355, 94);
      khCaps(K, 'MONEY GO?', 540, 465, 116, C.red);
      khFocusUnderline(K, t, 0, 291, 489, 498);
    };
    kick(wi(3), 0.55, 0.35, 0.45);
  }
  {
    const s = shot('reveal');
    const draw = (T, K, t) => {
      const p = easeIn(t, s);
      X([T, K], 505, 912 + (1 - p) * 110, p, -1.3, () => khCaptureLanding(T, K, t, s.start));
      X([T, K], 208, 1174, 0.69, -8, () => khReceiptMini(T, K, t));
      khFooter(T, K, t, 'I BUILT KHARCH AI', wi(7), true);
      khWordHit(K, t, wi(8), 775, 721);
      khDrawingNote(K, t, wi(10), 'THE RECEIPTS BECOME THE ANSWER', 140, 1280);
    };
    const target = t => [470, t < wi(7) ? 1000 : 815];
    register('reveal', draw, target, [['lean', 5, 8], ['thumbs', 9, 11]]);
    kick(wi(7), 0.5, 0.4, 0.55);
  }
  {
    const s = shot('manual');
    const draw = (T, K, t) => {
      const p = P(t, s.start, 0.5, E.outCubic);
      X([T, K], 490, 930, 0.9, -2, () => khLedgerSheet(T, K, t, s.start));
      X([T, K], 300, 700, 0.74, -7, () => khMoneyTag(T, K, t, s.start, '₹320', 'ONE PAYMENT'));
      khCursor(K, t, wi(13), 315 + 190 * p, 1010);
      if (t >= wi(13)) {
        line(K, 225, 1050, 749, 872, C.red, 12);
        khCaps(K, 'NO MANUAL LOGGING', 490, 1196, 56, C.red);
      }
      khFooter(T, K, t, 'START WITH YOUR EMAILS', wi(15));
    };
    const target = t => [t < wi(13) ? 425 : 490, 1010];
    register('manual', draw, target, [['no', 12, 15]]);
    kick(wi(13), 0.45, 0.35, 0.5);
  }
  {
    const s = shot('connect');
    const draw = (T, K, t) => {
      const p = easeIn(t, s);
      X([T, K], 499, 999, p, 0, () => khInbox(T, K, t, s.start));
      X([T, K], 493, 691, 0.6, -4, () => khEnvelope(T, K, t, s.start, true));
      khRoute(K, t, wi(17), [490, 802], [490, 947], 30);
      khSectionNumber(K, t, wi(16), '01', 142, 638);
      khFooter(T, K, t, 'CONNECT GMAIL', wi(17), true);
    };
    const target = t => [480, 880 + Math.sin(t * 2) * 9];
    register('connect', draw, target, [['nod', 16, 19]]);
    kick(wi(17), 0.4, 0.25, 0.45);
  }
  {
    const s = shot('sync');
    const draw = (T, K, t) => {
      const p = easeIn(t, s);
      X([T, K], 500, 930, p, -0.5, () => khCaptureSync(T, K, t, s.start));
      khFocusBox(K, t, wi(21), 143, 916, 709, 142);
      khCursor(K, t, wi(24), 780, 1031);
      X([T, K], 303, 1233, 0.73, -2, () => khReceiptMini(T, K, t));
      khDrawingNote(K, t, wi(24), 'AMOUNT + MERCHANT + CATEGORY', 104, 659);
      khFooter(T, K, t, 'EMAILS BECOME EXPENSES', wi(25));
    };
    const target = t => [t < wi(24) ? 444 : 301, t < wi(24) ? 964 : 1230];
    register('sync', draw, target, [['thinking', 20, 23], ['nod', 24, 25]]);
    kick(wi(21), 0.45, 0.3, 0.6);
  }
  {
    const s = shot('category');
    const draw = (T, K, t) => {
      const p = easeIn(t, s);
      X([T, K], 468, 886, 1.35 * p, -3, () => khReceipt(T, K, t));
      khRoute(K, t, wi(28), [665, 916], [721, 1012], -25);
      X([T, K], 563, 1165, 0.95, 0, () => khCategoryBadge(T, K, t, 'GROCERIES', wi(31)));
      khSectionNumber(K, t, wi(27), '02', 151, 642);
      khDrawingNote(K, t, wi(28), 'ONE RECEIPT, ONE CATEGORY', 108, 1280);
      khFooter(T, K, t, 'AI SORTS THE PAYMENTS', wi(31));
    };
    const target = t => t < wi(31) ? [465, 900] : [530, 1155];
    register('category', draw, target, [['thinking', 26, 29], ['thumbs', 30, 32]]);
    kick(wi(31), 0.5, 0.3, 0.6);
  }
  {
    const s = shot('labels');
    const draw = (T, K, t) => {
      const entries = [
        [33, 'FOOD / DINING', 'BAGUNDHI · ₹327', 730],
        [34, 'SHOPPING', 'ITS OWN CATEGORY', 941],
        [36, 'TRANSPORT', 'ITS OWN CATEGORY', 1152],
      ];
      entries.forEach(([word, label, value, y]) => {
        const p = pop(t - wi(word), 2.8, 0.58);
        if (p <= 0) return;
        X([T, K], 469, y + (1 - p) * 65, p, 0,
          () => khCategoryTray(T, K, t, label, value, t < wi(word) + 0.9));
      });
      khFooter(T, K, t, 'CATEGORIES YOU CAN READ', wi(34));
    };
    const target = t => [470, t >= wi(36) ? 1152 : t >= wi(34) ? 941 : 730];
    register('labels', draw, target, [['nod', 33, 34], ['thumbs', 35, 36]]);
    kick(wi(34), 0.4, 0.3, 0.45);
  }
  {
    const s = shot('ledger');
    const draw = (T, K, t) => {
      const p = easeIn(t, s);
      X([T, K], 498, 879, p, 0, () => khCaptureLedger(T, K, t, s.start));
      khSourceNote(K, t, 105, 1149);
      khFocusBox(K, t, wi(40), 133, 799, 735, 115);
      khLedgerCheck(K, t, wi(41), 841, 1125);
      X([T, K], 477, 1218, 0.88, 0, () => khCategoryRail(T, K, t, s.start, 2));
      khFooter(T, K, t, 'SCATTERED → SORTED', wi(41), true);
    };
    const target = t => [t < wi(40) ? 420 : 592, 841];
    register('ledger', draw, target, [['celebrate', 37, 40], ['nod', 41, 42]]);
    kick(wi(40), 0.6, 0.35, 0.6);
  }
  {
    const s = shot('breakdown');
    const draw = (T, K, t) => {
      X([T, K], 501, 921, 1, 0, () => khCaptureComparison(T, K, t, s.start));
      khFocusBox(K, t, wi(44), 114, 755, 759, 420);
      khFooter(T, K, t, 'SEE WHERE IT ADDS UP', wi(44));
      khDrawingNote(K, t, s.start, 'SAME SPENDING. CLEARER PICTURE.', 112, 1236);
      khWordHit(K, t, wi(44), 800, 1040);
    };
    const target = t => [437 + Math.sin(t) * 15, 984];
    register('breakdown', draw, target, [['lean', 43, 44]]);
    kick(wi(44), 0.5, 0.3, 0.5);
  }
  {
    const s = shot('ask');
    const draw = (T, K, t) => {
      X([T, K], 498, 839, 0.95, -2, () => khQuery(T, K, t, s.start));
      X([T, K], 332, 1168, 0.83, -3, () => khReceiptMini(T, K, t));
      khAskConnector(K, t, wi(50), [396, 1084], [535, 968]);
      khDrawingNote(K, t, wi(50), 'USE PLAIN ENGLISH', 116, 666);
      khFooter(T, K, t, 'ASK THE DETAILS', wi(53), true);
      khCursor(K, t, wi(53), 792, 844, true);
    };
    const target = t => [t < wi(50) ? 414 : 552, 840];
    register('ask', draw, target, [['thinking', 45, 50], ['lean', 51, 53]]);
    kick(wi(53), 0.45, 0.35, 0.5);
  }
  {
    const s = shot('compare');
    const draw = (T, K, t) => {
      X([T, K], 500, 792, 1, 0, () => khCaptureComparison(T, K, t, s.start, true));
      X([T, K], 488, 1119, 0.8, -1, () => khComparisonKey(T, K, t, s.start));
      khFocusBox(K, t, wi(57), 665, 802, 178, 93);
      khFooter(T, K, t, 'THIS WEEK vs LAST WEEK', wi(57));
      khDrawingNote(K, t, s.start, 'ASK ABOUT YOUR SPENDING', 117, 634);
    };
    const target = t => t < wi(57) ? [378, 824] : [746, 843];
    register('compare', draw, target, [['lean', 54, 57], ['nod', 58, 60]]);
    kick(wi(57), 0.55, 0.4, 0.6);
  }

  {
    const s = shot('mcp');
    const draw = (T, K, t) => {
      const p = easeIn(t, s);
      X([T, K], 499, 914, .94 * p, -.5,
        () => khMcpGuide(T, K, t, s.start));
      const plug = pop(t - wi(64), 2.7, .62);
      X([T, K], 333, 1216, .66 * plug, -3,
        () => khMcpConnector(T, K, t, wi(64)));
      khDrawingNote(K, t, wi(65), 'YOUR SPENDING, FROM YOUR AI APP', 111, 656);
      khFooter(T, K, t, 'IT ALSO HAS AN MCP SERVER', wi(64), true);
      khWordHit(K, t, wi(64), 333, 1198);
    };
    const target = t => t < wi(64) ? [480, 887] : [333, 1200];
    register('mcp', draw, target, [['lean', 61, 65], ['thumbs', 66, 70]]);
    kick(wi(64), .55, .3, .5);
  }
  {
    const s = shot('clients');
    const draw = (T, K, t) => {
      const p = easeIn(t, s);
      const selected = t < wi(73) ? 0 : 1;
      X([T, K], 493, 941, p, 0,
        () => khMcpBridge(T, K, t, s.start, selected));
      khFocusBox(K, t, wi(73), 632, 987, 289, 151);
      khDrawingNote(K, t, s.start, 'AFTER CONNECTING KHARCH AI', 109, 657);
      khFooter(T, K, t, 'ASK CLAUDE OR CHATGPT', wi(73), true);
      khWordHit(K, t, wi(73), 792, 1065);
    };
    const target = t => [778, t < wi(73) ? 828 : 1065];
    register('clients', draw, target, [['lean', 71, 73], ['nod', 74, 76]]);
    kick(wi(73), .5, .3, .5);
  }
  {
    const s = shot('teaser');
    const draw = (T, K, t) => {
      const p = easeIn(t, s);
      X([T, K], 493, 848, p, -2, () => khNextPart(T, K, t, s.start));
      X([T, K], 305, 1140, .74, -4, () => khReceiptMini(T, K, t));
      khRoute(K, t, wi(79), [418, 1140], [700, 1056], -25);
      khFooter(T, K, t, 'PART 2: THE APP + MCP', wi(79), true);
      khDrawingNote(K, t, s.start, 'THE APP WAS ONLY ONE WAY TO ASK', 128, 641);
    };
    const target = t => [461, 825];
    register('teaser', draw, target, [['lean', 77, 79]]);
    kick(wi(79), .55, .3, .5);
  }
  {
    const s = shot('build');
    const draw = (T, K, t) => {
      X([T, K], 499, 935, .95, -1,
        () => khMcpArchitecture(T, K, t, s.start, 0));
      khWrench(K, 825, 649, .55, 24, t);
      khFooter(T, K, t, 'NEXT: HOW BOTH SIDES WORK', wi(85));
      khDrawingNote(K, t, s.start, 'THE APP AND THE MCP CONNECTION', 116, 1266);
    };
    const target = t => [t < wi(85) ? 290 : 638, 827];
    register('build', draw, target, [['thinking', 80, 84], ['thumbs', 85, 87]]);
    kick(wi(85), .5, .3, .5);
  }
  {
    const s = shot('end');
    const draw = (T, K, t) => {
      X([T, K], 499, 935, .95, -1,
        () => khMcpArchitecture(T, K, t, s.start, 1));
      khFooter(T, K, t, 'CONTINUE IN PART 2', wi(88), true);
      khWordHit(K, t, wi(88), 619, 1020);
      khDrawingNote(K, t, wi(88), 'SAVED EXPENSES → APP + MCP', 128, 646);
    };
    const target = t => [619, 1020];
    register('end', draw, target, [['thumbs', 88, 89]]);
    kick(wi(88), .45, .25, .55);
  }
})();
