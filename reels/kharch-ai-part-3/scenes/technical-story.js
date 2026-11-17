// The Part 2 promise paid off: stack, authenticated account context, actual tool schema.
(() => {
  const shot=key=>KH_SHOTS.find(s=>s.key===key);
  const entrance=(t,s)=>pop(t-s.start,2.7,.64);
  function register(key,draw,target,moods=[]) {
    const s=shot(key);
    const gaze=t=>target(t,s);
    const host=t=>act(t,mood(t,moods.map(([name,a,b])=>[name,wi(a),wiE(b)]),{
      focus:gaze,
      at:PRESENTER_DOCK,
    }));
    SC[key]={
      label:s.label,
      draw:(T,K,t)=>{
        draw(T,K,t,s);
        khStageLine(K,t);
      },
      guy:host,
      cam:t=>{
        const on=win(t,s.start,s.end,.28,.23);
        const focus=gaze(t);
        return {x:(540-focus[0])*.045*on,y:(920-focus[1])*.025*on,
          z:1+.045*on,r:0};
      },
      readout:()=>({k:'PART',v:'03 / 03',hot:true}),
    };
  }
  function note(K,t,at,label) {
    khDrawingNote(K,t,at,label,112,623);
  }
  function receipt(T,K,t,x,y,scale=.8) {
    X([T,K],x,y+Math.sin(t*2.1)*4,scale,-3,
      ()=>khReceiptMini(T,K,t,{merchant:'BLINKIT',amount:'₹320',category:'GROCERIES'}));
  }
  {
    const draw=(T,K,t,s)=>{
      X([T,K],494,820,1.05,-1,
        ()=>ktQuestion(T,K,t,wi(2),true));
      const transfer=P(t,wi(6),.6,E.inOutCubic);
      receipt(T,K,t,240+transfer*154,1114,.96+transfer*.18);
      X([T,K],735,1114,.86,2,
        ()=>khMcpConnector(T,K,t,wi(6),false));
      khRoute(K,t,wi(3),[492,956],[355,1042],-35);
      khRoute(K,t,wi(6),[421,1114],[613,1114],0);
      khWordHit(K,t,wi(6),394,1114);
      khFooter(T,K,t,'FOLLOW ONE QUESTION TO ITS ANSWER',0);
    };
    register('question',draw,t=>t<wi(6)?[493,820]:[292,1114],[['thinking',0,5],['lean',6,7]]);
    SC.question.noHeadline=()=>true;
    SC.question.top=(T,K,t)=>{
      khCaps(K,'HOW DOES CLAUDE KNOW',540,346,81);
      khCaps(K,'WHERE MY MONEY WENT?',540,450,87,C.red);
      khFocusUnderline(K,t,0,204,478,674);
    };
    kick(wi(6),.5,.25,.45);
  }
  {
    const draw=(T,K,t,s)=>{
      const p=P(t,wi(12),.55,E.inOutCubic);
      X([T,K],493,869,1+.035*p,0,
        ()=>khMcpBridge(T,K,t,s.start,0));
      const transfer=P(t,wi(9),.6,E.inOutCubic);
      const relay=P(t,wi(12),.6,E.inOutCubic);
      receipt(T,K,t,778-transfer*285-relay*253,1164,.85);
      X([T,K],493,1250,.92,0,
        ()=>ktRequestTrail(K,t,s.start));
      note(K,t,s.start,'CONNECTED CLAUDE CALLS KHARCH AI’S TOOLS');
      khFocusBox(K,t,wi(14),379,773,245,206);
      khWordHit(K,t,wi(14),493,930);
      khFooter(T,K,t,'THE BRIDGE FROM PART 2',wi(14),true);
    };
    register('bridge',draw,t=>[t<wi(12)?780:493,t<wi(12)?806:928],[['lean',8,14]]);
    kick(wi(12),.5,.3,.5);
  }
  {
    const draw=(T,K,t,s)=>{
      const p=entrance(t,s);
      X([T,K],493,913,p,0,
        ()=>ktStack(T,K,t,s.start,0));
      receipt(T,K,t,751,1196,.7);
      khFocusBox(K,t,wi(18),111,671,758,144);
      khWordHit(K,t,wi(15),185,751);
      note(K,t,s.start,'WHAT YOU SEE → WHAT RUNS → WHAT’S SAVED');
      khFooter(T,K,t,'REACT / THE INTERFACE',wi(18));
    };
    register('react',draw,()=>[470,752],[['nod',15,18]]);
    kick(wi(15),.5,.28,.5);
  }
  {
    const draw=(T,K,t,s)=>{
      X([T,K],493,913,entrance(t,s),0,
        ()=>ktStack(T,K,t,s.start,1));
      const move=P(t,wi(22),.45,E.inOutCubic);
      receipt(T,K,t,751-move*94,1196-move*254,.7);
      khFocusBox(K,t,wi(22),111,836,758,144);
      khWordHit(K,t,wi(19),185,917);
      note(K,t,s.start,'THE REQUEST REACHES THE BACKEND');
      khFooter(T,K,t,'FASTAPI / THE SERVER',wi(22));
    };
    register('api',draw,()=>[470,918],[['thinking',19,22]]);
    kick(wi(19),.5,.28,.5);
  }
  {
    const draw=(T,K,t,s)=>{
      X([T,K],493,913,entrance(t,s),0,
        ()=>ktStack(T,K,t,wi(24),2));
      const move=P(t,wi(25),.55,E.inOutCubic);
      receipt(T,K,t,657,943+move*161,.7);
      khLedgerCheck(K,t,wi(27),837,1196);
      khWordHit(K,t,wi(24),185,1080);
      note(K,t,s.start,'A TRANSACTION IS STORED WITH ITS USER ID');
      khFooter(T,K,t,'SUPABASE / SAVED EXPENSES',wi(27),true);
    };
    register('database',draw,()=>[470,1080],[['nod',23,27]]);
    kick(wi(24),.5,.3,.5);
  }
  {
    const draw=(T,K,t,s)=>{
      const p=entrance(t,s);
      X([T,K],493,938,p,-1,
        ()=>ktEmailFields(T,K,t,wi(29),false));
      X([T,K],269,658,.52,-5,
        ()=>khEnvelope(T,K,t,s.start,true));
      khRoute(K,t,wi(29),[270,698],[270,727],0);
      khFocusBox(K,t,wi(29),569,920,264,92);
      khWordHit(K,t,wi(29),777,967);
      khFooter(T,K,t,'GEMINI / EXTRACT THE FIELDS',wi(29));
    };
    register('parser',draw,()=>[605,948],[['thinking',28,30]]);
    kick(wi(29),.5,.28,.5);
  }
  {
    const draw=(T,K,t,s)=>{
      const p=P(t,wi(34),.6,E.inOutCubic);
      receipt(T,K,t,270+p*224,662+p*564,.75);
      X([T,K],493,938,entrance(t,s),-1,
        ()=>ktEmailFields(T,K,t,s.start,true));
      khFocusBox(K,t,wi(31),569,1009,264,86);
      khWordHit(K,t,wi(31),775,1048);
      note(K,t,wi(33),'EMAIL → EXTRACT → CATEGORIZE → SAVE');
      khFooter(T,K,t,'CATEGORIZE BEFORE SAVING',wi(34),true);
    };
    register('category',draw,t=>t<wi(34)?[626,1050]:[494,1226],[['lean',31,33],['nod',34,34]]);
    kick(wi(31),.55,.3,.5);
  }
  {
    const draw=(T,K,t,s)=>{
      X([T,K],493,943,entrance(t,s),0,
        ()=>ktToolSocket(T,K,t,s.start));
      note(K,t,s.start,'THE HOSTED MCP ENDPOINT: KHARCHAI.IN/MCP');
      khFocusBox(K,t,wi(38),141,851,704,78);
      khWordHit(K,t,wi(38),798,891);
      receipt(T,K,t,253,1237,.66);
      khFooter(T,K,t,'FASTMCP / THE TOOL INTERFACE',wi(38),true);
    };
    register('interface',draw,()=>[493,889],[['lean',35,38]]);
    kick(wi(38),.5,.3,.5);
  }
  {
    const draw=(T,K,t,s)=>{
      const connect=P(t,wi(42),.6,E.inOutCubic);
      X([T,K],467-connect*40,879-connect*33,1.08*entrance(t,s),-2+connect*5,
        ()=>ktPass(T,K,t,wi(40),false));
      X([T,K],494,1190,.96*pop(t-wi(42),2.7,.64),1,
        ()=>ktTokenStrip(T,K,t,wi(42)));
      khRoute(K,t,wi(43),[466,1088],[466,1114],0);
      khWordHit(K,t,wi(40),461,847);
      note(K,t,s.start,'AUTHORIZE THE REMOTE TOOL CONNECTION');
      khFooter(T,K,t,'OAUTH / PERMISSION TO CONNECT',wi(43));
    };
    register('permission',draw,t=>t<wi(42)?[467,845]:[494,1190],[['nod',39,43]]);
    kick(wi(40),.5,.28,.5);
  }
  {
    const draw=(T,K,t,s)=>{
      X([T,K],492,938,entrance(t,s),-1,
        ()=>ktVerifier(T,K,t,wi(46)));
      X([T,K],493,643,.67,0,
        ()=>ktTokenStrip(T,K,t,s.start));
      khRoute(K,t,wi(46),[493,697],[493,716],0);
      khWordHit(K,t,wi(48),806,1070);
      khFooter(T,K,t,'VERIFIED TOKEN → ACCOUNT CONTEXT',wi(48),true);
    };
    register('token',draw,t=>t<wi(46)?[492,643]:[492,962],[['thinking',44,47],['nod',48,48]]);
    kick(wi(46),.5,.3,.5);
  }
  {
    const draw=(T,K,t,s)=>{
      const account=P(t,wi(54),.5,E.inOutCubic);
      X([T,K],493,946-account*40,entrance(t,s)*(1+account*.08),0,
        ()=>ktAccountFilter(T,K,t,wi(50)));
      khFocusBox(K,t,wi(54),144,812,698,95);
      khWordHit(K,t,wi(55),814,860);
      note(K,t,s.start,'THE SERVER ADDS THE USER FILTER');
      receipt(T,K,t,260+account*180,1239,.72+account*.22);
      khFooter(T,K,t,'ONLY THIS ACCOUNT’S MATCHING ROWS',wi(55),true);
    };
    register('filter',draw,()=>[480,861],[['lean',49,55]]);
    kick(wi(50),.55,.3,.5);
    kick(wi(55),.4,.22,.4);
  }
  {
    const draw=(T,K,t,s)=>{
      const change=P(t,wi(61),.55,E.inOutCubic);
      X([T,K],493,760-change*75,1-change*.2,-1,
        ()=>ktQuestion(T,K,t,wi(58),false));
      X([T,K],493,1062,change,0,
        ()=>ktCall(T,K,t,wi(61)));
      khRoute(K,t,wi(63),[493,791],[493,844],0);
      khWordHit(K,t,wi(61),500,1000);
      note(K,t,s.start,'ONE EXAMPLE: SEARCH THE BLINKIT PAYMENTS');
      khFooter(T,K,t,'QUESTION → SEARCH_TRANSACTIONS',wi(63));
    };
    register('call',draw,t=>t<wi(61)?[493,760]:[493,1044],[['thinking',56,60],['lean',61,63]]);
    kick(wi(61),.55,.3,.5);
  }
  {
    const draw=(T,K,t,s)=>{
      const change=P(t,wi(67),.4,E.inOutCubic);
      X([T,K],493-change*90,926-change*106,1-change*.18,-2,
        ()=>ktResult(T,K,t,wi(66)));
      X([T,K],641,1144,.76*change,2,
        ()=>ktClaudeAnswer(T,K,t,wi(67)));
      khRoute(K,t,wi(68),[711,906],[808,1007],29);
      khWordHit(K,t,wi(70),785,1144);
      note(K,t,s.start,'STRUCTURED RESULT → THE AI’S ANSWER');
      khFooter(T,K,t,'THE ANSWER COMES FROM THE TOOL RESULT',wi(70),true);
    };
    register('result',draw,t=>t<wi(68)?[490,948]:[641,1144],[['nod',64,70]]);
    kick(wi(66),.5,.28,.5);
  }
  {
    const draw=(T,K,t,s)=>{
      const p=entrance(t,s);
      const fan=P(t,wi(77),.6,E.inOutCubic);
      X([T,K],493,929,p*(1+fan*.03),0,
        ()=>ktShared(T,K,t,wi(75),.92));
      receipt(T,K,t,493-fan*222,971+fan*165,.65+fan*.1);
      khFocusBox(K,t,wi(75),322,652,340,310);
      khWordHit(K,t,wi(76),490,812);
      note(K,t,s.start,'THE SAME SAVED BLINKIT RECORD');
      khFooter(T,K,t,'ONE RECORD → TWO WAYS TO USE IT',wi(77));
    };
    register('shared',draw,()=>[493,800],[['nod',71,78]]);
    kick(wi(75),.5,.28,.5);
  }
  {
    const draw=(T,K,t,s)=>{
      const p=P(t,wi(82),.5,E.inOutCubic);
      X([T,K],493,929,entrance(t,s),0,
        ()=>ktShared(T,K,t,s.start,.92));
      khFocusBox(K,t,wi(79),88,1014,368,246);
      if(t>=wi(82)) khFocusBox(K,t,wi(82),533,1014,368,246);
      khWordHit(K,t,wi(83),723,1139);
      note(K,t,s.start,'THE DASHBOARD AND CHAT QUERY SAVED DATA');
      khFooter(T,K,t,'THAT’S HOW CLAUDE KNOWS',wi(83),true);
    };
    register('two',draw,t=>t<wi(82)?[270,1139]:[723,1139],[['lean',79,83]]);
    kick(wi(82),.45,.25,.45);
  }
  {
    const draw=(T,K,t,s)=>{
      X([T,K],463,807,1.13*entrance(t,s),-2,
        ()=>khProblemSlip(T,K,t,s.start,'CAN’T TRACK SPENDING',1));
      X([T,K],502,1041,1.12*pop(t-wi(85),2.7,.64),2,
        ()=>khProblemSlip(T,K,t,wi(85),'WHAT NEEDS FIXING?',2));
      khRollingQuestion(K,t,wi(87),764,1200,122);
      khRoute(K,t,wi(87),[491,1115],[491,1206],0);
      note(K,t,s.start,'A USEFUL BUILD STARTS WITH A REAL PROBLEM');
      khFooter(T,K,t,'NEED A SOLUTION LIKE THIS?',wi(87));
    };
    register('problem',draw,t=>t<wi(85)?[463,807]:[502,1041],[['shrug',84,85],['lean',86,87]]);
    kick(wi(85),.5,.28,.5);
  }
  {
    const draw=(T,K,t,s)=>{
      const send=P(t,wi(91),.6,E.inOutCubic);
      X([T,K],491+send*45,909-send*25,entrance(t,s),-2+send*3,
        ()=>khMessagePaper(T,K,t,s.start,'Here’s a problem','I keep running into…'));
      X([T,K],325+send*160,1181-send*55,.79+send*.15,-3+send*6,
        ()=>khEnvelope(T,K,t,s.start,false));
      khRoute(K,t,wi(91),[648,1040],[430,1169],0);
      khWordHit(K,t,wi(91),757,1033);
      note(K,t,s.start,'LET’S BUILD SOMETHING THAT HELPS');
      khFooter(T,K,t,'MESSAGE @AIWITHHARSHIT',wi(89),true);
    };
    register('message',draw,()=>[491,911],[['lean',88,90],['thumbs',91,91]]);
    kick(wi(88),.55,.3,.5);
  }
})();
