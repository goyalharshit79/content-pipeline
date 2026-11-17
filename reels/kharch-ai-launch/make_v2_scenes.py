from pathlib import Path
import json
import re

ROOT = Path(__file__).resolve().parents[2]

TAIL_ONE = r'''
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
'''

TAIL_TWO = r'''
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
      khFooter(T, K, t, 'MESSAGE @AIBUILDROOM', wi(89), true);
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
      X([T, K], 496, 916, .88, -.5,
        () => khTechnicalBoard(T, K, t, wi(100), 2));
      X([T, K], 442, 1210, .71, -1,
        () => khMcpCallBadge(T, K, t, wi(101), 'search_transactions', 'How the AI calls a real tool'));
      khFooter(T, K, t, 'CONTINUE IN PART 3', wi(101), true);
      khDrawingNote(K, t, wi(100), 'STACK · AUTHENTICATION · MCP TOOL CALLS', 110, 645);
      khWordHit(K, t, wi(101), 726, 1220);
    };
    const target = t => t < wi(101) ? [488, 1090] : [443, 1210];
    register('deep', draw, target, [['lean', 100, 101], ['thumbs', 102, 102]]);
    kick(wi(101), .5, .3, .55);
  }
})();
'''

CHANGES = {
    1: [('mcp',61,'ALSO: AN MCP SERVER'),('clients',71,'ASK FROM YOUR AI APP'),('teaser',77,'UP NEXT / PART 02'),('build',80,'THE APP + MCP'),('end',88,'CONTINUE IN PART 02')],
    2: [('mcp',75,'MCP / CONNECTED AI APPS'),('tools',80,'REAL TRANSACTION TOOLS'),('problem',84,'YOUR EVERYDAY PROBLEM'),('message',89,'MESSAGE ME'),('third',91,'UP NEXT / PART 03'),('stack',94,'THE TECH STACK'),('auth',97,'AUTHENTICATION'),('deep',100,'MCP TOOL CALLS / PART 03')],
}

for part in (1,2):
    project = ROOT/'reels'/f'kharch-ai-part-{part}'
    archive = project/'build/revisions/v1'
    story = (archive/'scenes/kharch-story.js').read_text(encoding='utf-8')
    marker = "  {\n    const s = shot('proof');" if part==1 else "  {\n    const s = shot('problem');"
    assert marker in story
    prefix = story.split(marker)[0]
    prefix = prefix.replace("v: '01 / 02'", "v: '01 / 03'").replace("v: '02 / 02'", "v: '02 / 03'")
    (project/'scenes/kharch-story.js').write_text(prefix+(TAIL_ONE if part==1 else TAIL_TWO),encoding='utf-8')
    timeline = (archive/'timeline.js').read_text(encoding='utf-8')
    cuts = json.loads(re.search(r'const KH_CUTS = (.*?);\nconst KH_END',timeline,re.S).group(1))
    cutoff = 61 if part==1 else 75
    cuts = [entry for entry in cuts if entry[1]<cutoff]+CHANGES[part]
    timeline = re.sub(r'const KH_CUTS = .*?;\nconst KH_END',lambda _: 'const KH_CUTS = '+json.dumps(cuts,indent=2)+';\nconst KH_END',timeline,flags=re.S)
    timeline = timeline.replace("['scenes/kharch-art.js', 'scenes/kharch-story.js']","['scenes/kharch-art.js', 'scenes/mcp-art.js', 'scenes/kharch-story.js']")
    timeline = timeline.replace("['report', 'assets/ai-report.jpg'],","['report', 'assets/ai-report.jpg'],\n  ['mcp-setup', 'assets/mcp-setup.jpg'],")
    timeline = timeline.split('for (const n of ')[0]
    cues = [5,16,26,37,45,61,77] if part==1 else [4,13,24,32,48,61,75,84,91]
    hits = [3,7,13,21,28,33,34,36,40,44,53,57,64,65,71,73,79,85,88] if part==1 else [3,6,12,19,26,30,35,38,41,43,47,49,54,58,63,68,71,75,77,80,83,86,89,93,96,97,100,101]
    wipes = [26,77] if part==1 else [24,91]
    timeline += 'for (const n of '+json.dumps(cues)+") cue(wi(n), 'whoosh', -9);\n"
    timeline += 'for (const n of '+json.dumps(hits)+") cue(wi(n), 'thud', -13);\n"
    timeline += f'wipe(wi({wipes[0]}), 3);\nwipe(wi({wipes[1]}), 0);\n'
    (project/'timeline.js').write_text(timeline,encoding='utf-8')
    words = json.loads((project/'build/words.json').read_text())
    cards = ['\n## Revision 2: MCP and three-part continuity\n',
        'The unchanged opening, mascot, visual style, screenshots and voice prefix are preserved. Part 1 now shows the live MCP guide and the saved-expenses-to-Claude/ChatGPT bridge. Part 2 shows MCP tools and ends with a specific Part 3 promise: stack, authentication, and MCP tool calls. No setup, account connection or external tool invocation is performed. The third reel itself is not rendered in this revision.\n',
        'Source review: server/mcp_server.py exposes search_transactions, get_dashboard and get_spending_by_category; server/main.py mounts the hosted MCP app; server/routers/oauth.py and the live https://kharchai.in/mcp-setup explain authentication and supported clients. New diagrams are explanatory illustrations, not fabricated app screenshots.\n']
    for i,(key,start,label) in enumerate(cuts):
        if start<cutoff:continue
        stop=cuts[i+1][1] if i+1<len(cuts) else len(words)
        end=words[stop]['s'] if stop<len(words) else words[-1]['e']+.9
        cards.append(f'### {key}: w {start}-{stop-1}, {words[start]["s"]:.2f}-{end:.2f}s\nOn stage: {label}; carry the same saved receipt, connector or technical board across the cut.\nOn the beat: the named server, client, tool, stack or auth field changes on its exact wi cue.\nAlive: connector status pins, routed dots, typed query, tool-result receipt, crop pan and underline.\nHost: exact Pairavi mascot, gaze follows the named endpoint, lean/nod/thumbs per phrase.\nCamera: restrained entry/exit push and one meaningful word-cued kick.\nNew props: MCP pins and bridge, real guide capture, tool rack and call token, authenticated lock, technical board and Part 03 ticket.\nHits: cut, named endpoint selection, plug/tool reveal, result transfer.\n')
    (project/'STORYBOARD.md').write_text((archive/'STORYBOARD.md').read_text(encoding='utf-8')+'\n'.join(cards),encoding='utf-8')
    print('Updated only requested sections in Part',part)
