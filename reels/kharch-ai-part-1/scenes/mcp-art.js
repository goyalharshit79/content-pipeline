// This series' new object: the saved expense drawer plugs into an MCP tool bridge.
function khMcpPins(K, t, side, y) {
  for (let n = 0; n < 5; n++) {
    const x = side * 126;
    const yy = y - 38 + n * 19;
    line(K, x, yy, x + side * 25, yy, C.ink, 5);
    circle(K, x + side * 28, yy, 4,
      Math.sin(t * 4 + n) > 0 ? C.red : C.paper, C.ink, 2);
  }
}

function khMcpConnector(T, K, t, at, hot = true) {
  khBorder(T, K, -126, -100, 252, 200, 20);
  fillRR(K, -126, -100, 252, 46, 10, C.ink);
  khMeta(K, 'TOOL BRIDGE', 0, -70, CARD, 'center');
  khCaps(K, 'MCP', 0, 21, 83, hot ? C.red : C.ink);
  khMcpPins(K, t, -1, 16);
  khMcpPins(K, t, 1, 16);
  const p = P(t, at, 0.65, E.outCubic);
  line(K, -93, 69, -93 + 186 * p, 69, C.red, 5);
  circle(K, -93 + 186 * p, 69, 6, CARD, C.ink, 2);
}

function khMcpClient(T, K, t, at, label, hot) {
  khBorder(T, K, -174, -80, 348, 160, 13);
  fillRR(K, -174, -80, 348, 38, 8, hot ? C.red : C.ink);
  khMeta(K, 'CONNECTED AI APP', -150, -54, CARD);
  khCaps(K, label, -150, 12, 57, hot ? C.red : C.ink, 'left');
  const message = typedStr('Ask about my spending', t, at, 32);
  text(K, message, -149, 50, {
    font: F.grot,
    weight: 600,
    size: 24,
    align: 'left',
    color: C.ink,
  });
  if (Math.floor(t * 2.5) % 2 === 0) {
    line(K, 144, 32, 144, 52, C.red, 3);
  }
}

function khMcpStore(T, K, t, at) {
  khBorder(T, K, -155, -142, 310, 284, 14);
  khCaps(K, 'KHARCH AI', 0, -84, 47);
  khMeta(K, 'SAVED EXPENSES', 0, -48, C.ink, 'center');
  khReceiptMini(T, K, t, {
    merchant: 'BLINKIT',
    amount: '₹320',
    category: 'GROCERIES',
  });
  khFocusUnderline(K, t, at, -115, 102, 230);
}

function khMcpBridge(T, K, t, at, selection = 0) {
  const turn = P(t, at, .7, E.inOutCubic);
  X([T, K], -265, 8, .79, -2,
    () => khMcpStore(T, K, t, at));
  X([T, K], 10, 0, .84, 0,
    () => khMcpConnector(T, K, t, at));
  khRoute(K, t, at, [-135, 8], [-118, 8], 0);
  const clients = [
    ['CLAUDE', 285, -116],
    ['CHATGPT', 285, 120],
  ];
  clients.forEach(([label, x, y], n) => {
    const popAt = at + n * .12;
    const p = pop(t - popAt, 2.6, .64);
    if (p <= 0) return;
    X([T, K], x, y + (1 - p) * 50, .79 * p, 0,
      () => khMcpClient(T, K, t, popAt, label, selection === n));
    khRoute(K, t, popAt, [149, y], [119, 0], n ? 34 : -34);
  });
  khMeta(K, 'CONNECT ONCE · ASK FROM YOUR AI APP', -388, 231);
  const x = -372 + 740 * turn;
  circle(K, x, 204, 5, C.red);
  line(K, -372, 204, 368, 204, HAIR, 2);
}

function khMcpGuide(T, K, t, at) {
  const lean = Math.sin(t * 1.1) * 3;
  khCapture(T, K, t, {
    image: 'mcp-setup',
    source: [82, 175, 575, 230],
    title: 'KHARCH AI / MCP SETUP',
    note: 'LIVE PRODUCT PAGE',
    w: 850,
    h: 440,
    zoom: 1.01,
    dx: lean,
  });
}

function khMcpCallBadge(T, K, t, at, label, sub) {
  const p = pop(t - at, 2.6, .62);
  if (p <= 0) return;
  X([T, K], 0, 0, p, -1.2, () => {
    khBorder(T, K, -350, -99, 700, 198, 12);
    fillRR(K, -350, -99, 14, 198, 4, C.red);
    khMeta(K, 'MCP TOOL CALL', -313, -57);
    text(K, label, -313, 6, {
      font: F.mono,
      weight: 700,
      size: 39,
      align: 'left',
      color: C.red,
    });
    khType(K, sub, -312, 61, 33, C.ink, 'left');
    khFastener(K, 323, -69, t);
  });
}

function khMcpToolRow(T, K, t, at, label, number, hot) {
  khBorder(T, K, -345, -53, 690, 106, 9);
  fillRR(K, -345, -53, 94, 106, 7, hot ? C.red : C.ink);
  khCaps(K, number, -298, 19, 52, CARD);
  khCaps(K, label, -221, 7, 41, hot ? C.red : C.ink, 'left');
  khMeta(K, hot ? 'CALLED BY THE AI APP' : 'AVAILABLE TOOL', -220, 34);
  const p = P(t, at, .55);
  if (hot) {
    circle(K, 304, 0, 13, C.red, C.ink, 2);
    line(K, 304, -8, 304 + p * 6, 0, CARD, 2);
  }
}

function khMcpToolRack(T, K, t, at, selected) {
  const rows = [
    'SEARCH TRANSACTIONS',
    'GET THE DASHBOARD',
    'SPENDING BY CATEGORY',
  ];
  rows.forEach((label, n) => {
    X([T, K], 0, -146 + n * 146, 1, 0,
      () => khMcpToolRow(T, K, t, at, label, '0' + (n + 1), n === selected));
  });
  khMeta(K, 'TOOLS READ THE SAME SAVED TRANSACTIONS', -342, 248);
}

function khMcpArchitecture(T, K, t, at, selected) {
  khBorder(T, K, -418, -285, 836, 570, 15);
  khBlueprintGrid(K, -390, -255, 780, 505, t);
  khCaps(K, 'ONE SET OF EXPENSES. TWO WAYS TO ASK.', 0, -214, 37);
  X([T, K], -209, -14, .87, 0,
    () => khMcpStore(T, K, t, at));
  X([T, K], 120, 84, .64, 0,
    () => khMcpConnector(T, K, t, at, true));
  X([T, K], 145, -111, .73, 0,
    () => khBuildNode(T, K, t, at, 'DASHBOARD', 'THE APP', selected === 0));
  khRoute(K, t, at, [-68, -53], [35, -111], -15);
  khRoute(K, t, at, [19, 84], [-68, 44], -8);
  khCaps(K, 'CONNECTED AI APP', 128, 217, 34, C.red);
  khRoute(K, t, at, [128, 179], [128, 153], 0);
  khMeta(K, 'MCP EXPOSES TOOLS, NOT A SECOND COPY OF THE DATA', -383, 264);
}

function khAuthShackle(K, t, at) {
  const p = P(t, at, .6, E.outCubic);
  K.save();
  K.translate(0, -14 * (1 - p));
  K.beginPath();
  K.moveTo(-37, -3);
  K.lineTo(-37, -35);
  K.bezierCurveTo(-37, -89, 37, -89, 37, -35);
  K.lineTo(37, -3);
  K.strokeStyle = C.ink;
  K.lineWidth = 13;
  K.stroke();
  K.restore();
}

function khAuthLock(T, K, t, at) {
  khAuthShackle(K, t, at);
  khBorder(T, K, -63, -6, 126, 102, 14);
  circle(K, 0, 30, 10, C.red);
  line(K, 0, 39, 0, 60, C.red, 7);
  khLedgerCheck(K, t, at + .2, 77, 74);
}

function khTechnicalRow(T, K, t, at, data, index, selected) {
  const hot = index === selected;
  khBorder(T, K, -347, -66, 694, 132, 11);
  fillRR(K, -347, -66, 103, 132, 8, hot ? C.red : C.ink);
  khCaps(K, '0' + (index + 1), -296, 19, 54, CARD);
  khCaps(K, data[0], -219, -13, 43, hot ? C.red : C.ink, 'left');
  khType(K, data[1], -219, 34, 29, C.ink, 'left');
  if (hot) {
    khFocusUnderline(K, t, at, -219, 51, 499);
  }
}

function khTechnicalBoard(T, K, t, at, selected) {
  khBorder(T, K, -417, -319, 834, 638, 17);
  khCaps(K, 'PART THREE / THE TECHNICAL BREAKDOWN', 0, -249, 35);
  const details = [
    ['THE TECH STACK', 'React · FastAPI · Supabase · Gemini'],
    ['AUTHENTICATION', 'OAuth and the user account'],
    ['MCP TOOL CALLS', 'AI app → tool → saved transactions'],
  ];
  details.forEach((data, index) => {
    X([T, K], 0, -132 + index * 174, 1, 0,
      () => khTechnicalRow(T, K, t, at, data, index, selected));
  });
  khWrench(K, 357, -271, .32, 28, t);
}

function khThirdPart(T, K, t, at) {
  khBorder(T, K, -367, -112, 734, 224, 16);
  fillRR(K, -367, -112, 190, 224, 12, C.red);
  text(K, '03', -272, 49, {
    font: F.anton,
    size: 119,
    color: CARD,
  });
  khCaps(K, 'THE TECHNICAL', -139, -30, 51, C.ink, 'left');
  khCaps(K, 'BREAKDOWN', -139, 28, 58, C.red, 'left');
  khMeta(K, 'STACK · AUTH · MCP TOOLS', -136, 76);
  khQuietArrow(K, t, 252, 13, 1);
}

function khMcpReturn(T, K, t, at, progress) {
  const u = P(t, at, .8, E.inOutCubic);
  X([T, K], lerp(250, -180, u), lerp(-120, 88, u), .72, 5 - u * 8,
    () => khReceiptMini(T, K, t));
  khMeta(K, progress ? 'TOOL RESULT → AI APP' : 'QUESTION → TOOL CALL', -330, 224);
  khRoute(K, t, at, [-255, 164], [254, 164], 0);
}

function khMcpProofCrop(T, K, t, at) {
  khCapture(T, K, t, {
    image: 'comparison',
    source: [42, 175, 765, 72],
    title: 'THE SPENDING ANSWER',
    note: 'MAR 2026 EXAMPLE',
    w: 840,
    h: 222,
    zoom: 1,
    dx: Math.sin(t) * 2,
  });
  khFocusBox(K, t, at, -391, -22, 780, 110);
}
