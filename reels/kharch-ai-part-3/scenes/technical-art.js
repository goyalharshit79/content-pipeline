// Paper tool-call workbench. The request and response are labeled illustrations.
function ktBolt(K,x,y,t) {
  circle(K,x,y,6,C.paper,C.ink,2);
  const d=Math.sin(t)*2;
  line(K,x-3,y-d,x+3,y+d,C.ink,2);
}
function ktLamp(K,x,y,t,hot=true) {
  const r=5+Math.sin(t*4)*1.4;
  circle(K,x,y,r,hot?C.red:C.paper,C.ink,2);
}
function ktCode(K,value,x,y,size=36,color=C.ink,align='left') {
  text(K,value,x,y,{font:F.mono,weight:650,size,color,align});
}
function ktHeader(K,title,sub,w=740) {
  fillRR(K,-w/2,-220,w,62,12,C.ink);
  khCaps(K,title,-w/2+26,-176,40,CARD,'left');
  khMeta(K,sub,-w/2+26,-126);
}
function ktMeter(K,t,at,x,y,w=230) {
  line(K,x,y,x+w,y,HAIR,5);
  const p=P(t,at,.8,E.outCubic);
  line(K,x,y,x+w*p,y,C.red,5);
  circle(K,x+w*p,y,6,CARD,C.ink,2);
}
function ktStackRow(T,K,t,at,index,hot) {
  const names=['REACT','FASTAPI','SUPABASE'];
  const roles=['THE APP','THE BACKEND','SAVED EXPENSES'];
  const y=-160+index*164;
  khBorder(T,K,-365,y-66,730,132,14);
  fillRR(K,-365,y-66,17,132,5,hot?C.red:C.ink);
  khCaps(K,names[index],-320,y-4,53,hot?C.red:C.ink,'left');
  khMeta(K,roles[index],-318,y+36);
  ktLamp(K,318,y-26,t,hot);
  if(hot) ktMeter(K,t,at,55,y+34,260);
  else line(K,55,y+34,315,y+34,HAIR,4);
  ktBolt(K,339,y+46,t);
}
function ktStack(T,K,t,at,selected) {
  for(let n=0;n<3;n++) {
    const hot=n===selected;
    const bump=hot?ring(t-at,3,9)*.014:0;
    const activeScale=hot?1.1:.9;
    const settle=hot?pop(t-at,2.7,.68)*.1:0;
    X([T,K],hot?-8:12,Math.sin(t*1.2+n)*2,activeScale+settle+bump,0,
      ()=>ktStackRow(T,K,t,at,n,hot));
    if(n<2) {
      const yy=-160+n*164+66;
      line(K,-12,yy,-12,yy+32,C.ink,3);
      circle(K,-12,yy+16+Math.sin(t*4+n)*10,4,C.red);
    }
  }
}
function ktEmailFields(T,K,t,at,category=false) {
  khBorder(T,K,-370,-220,740,440,16);
  ktHeader(K,'GEMINI / EMAIL PARSER','TRANSACTION ALERT → SAVED RECORD');
  const rows=[['merchant','BLINKIT'],['amount','₹320'],['category','GROCERIES']];
  rows.forEach(([key,value],n)=>{
    const y=-65+n*91;
    const hot=category?n===2:n===1;
    line(K,-337,y+32,337,y+32,HAIR,2);
    ktCode(K,key,-330,y,29);
    const visible=category||n<2&&t>=at+n*.33;
    const shown=visible?value:'…';
    const reveal=visible?pop(t-at-n*.23,2.7,.64):1;
    X([T,K],317,y+2,Math.max(.2,reveal),0,
      ()=>khCaps(K,shown,0,0,44,hot?C.red:C.ink,'right'));
    if(hot) khFocusUnderline(K,t,at,105,y+17,210);
  });
  const sy=-93+((t-at)*110%290+290)%290;
  line(K,-350,sy,350,sy,C.red,2);
  ktLamp(K,330,-189,t);
  ktBolt(K,-345,199,t);
}
function ktToolSocket(T,K,t,at) {
  khBorder(T,K,-380,-240,760,480,18);
  ktHeader(K,'FASTMCP','HOSTED TOOL INTERFACE  /mcp',760);
  const rows=['search_transactions','get_dashboard','get_spending_by_category'];
  rows.forEach((value,n)=>{
    const y=-54+n*88;
    const hot=n===0;
    const p=pop(t-at-n*.42,2.7,.68);
    X([T,K],(1-p)*170,0,p,0,()=>{
      fillRR(K,-344,y-37,688,72,8,hot?C.ink:C.paper);
      ktCode(K,value,-321,y+8,n===2?30:36,hot?CARD:C.ink);
      ktLamp(K,315,y,t,hot);
    });
  });
  ktMeter(K,t,at,-325,213,650);
  for(const x of [-395,395]) {
    for(let n=0;n<4;n++) line(K,x,-79+n*49,x+(x<0?-24:24),-79+n*49,C.ink,5);
  }
}
function ktPassEdge(K,x,y) {
  for(let n=0;n<8;n++) circle(K,x,y+n*30,5,C.paper,C.ink,1.5);
}
function ktPass(T,K,t,at,verified=false) {
  khBorder(T,K,-310,-188,620,376,18);
  fillRR(K,-310,-188,620,77,12,C.ink);
  khCaps(K,verified?'TOKEN CHECK':'OAUTH',0,-133,48,CARD);
  ktPassEdge(K,-284,-83);
  khCaps(K,verified?'VALID TOKEN':'AUTHORIZE',0,-35,65,C.red);
  khType(K,verified?'Recover account context':'Connect Claude to Kharch',0,28,35);
  ktCode(K,verified?'client_id → user_id':'scope: mcp',0,91,31,C.ink,'center');
  if(verified) check(K,204,132,27,P(t,at,.4),C.red,5);
  else {
    const p=P(t,at,.55,E.outCubic);
    line(K,-180,140,-180+360*p,140,C.red,5);
    circle(K,-180+360*p,140,7,CARD,C.ink,2);
  }
  ktBolt(K,283,161,t);
  ktLamp(K,265,-150,t);
}
function ktTokenStrip(T,K,t,at) {
  khBorder(T,K,-330,-77,660,154,12);
  khMeta(K,'ILLUSTRATIVE ACCESS TOKEN',-300,-39);
  ktCode(K,'•••• •••• •••• ••••',-297,24,36,C.red);
  const p=P(t,at,.6,E.outCubic);
  line(K,-298,51,-298+588*p,51,C.ink,3);
  ktLamp(K,292,16,t);
}
function ktVerifier(T,K,t,at) {
  khBorder(T,K,-370,-220,740,440,16);
  ktHeader(K,'McpTokenVerifier','VERIFY → RECOVER THE ACCOUNT');
  const checks=['TOKEN HASH LOOKUP','NOT EXPIRED / NOT REVOKED','ACCOUNT CONTEXT'];
  checks.forEach((value,n)=>{
    const y=-62+n*94;
    const when=[wi(46),wi(47),wi(48)][n];
    const p=P(t,when,.3,E.outCubic);
    fillRR(K,-333,y-35,666*p,70,6,C.ink);
    khCaps(K,value,-309,y+10,n===1?35:40,p>.8?CARD:C.ink,'left');
    check(K,313,y,21,p,C.red,4);
    line(K,-322,y+41,330,y+41,HAIR,2);
  });
  ktLamp(K,333,-190,t);
  ktMeter(K,t,at,-315,199,630);
}
function ktAccountRow(T,K,t,at,n) {
  const y=-84+n*105;
  const hot=n===0;
  const shut=hot?0:P(t,at,.6,E.inOutCubic);
  khBorder(T,K,-339,y-44,678,88,10);
  khCaps(K,hot?'YOUR ACCOUNT':'OTHER ACCOUNT',-310,y+9,35,hot?C.red:C.ink,'left');
  khCaps(K,hot?'BLINKIT / ₹320':'OTHER ROW',314,y+9,hot?34:29,C.ink,'right');
  if(!hot&&shut>0) {
    fillRR(K,-337,y-42,674*shut,84,7,C.ink);
    if(shut>.9) khCaps(K,'OUTSIDE THIS QUERY',0,y+11,36,CARD);
  }
  if(hot) {
    const sx=-332+((t-at)*92%640+640)%640;
    line(K,sx,y+32,Math.min(sx+35,330),y+32,C.red,4);
  }
}
function ktAccountFilter(T,K,t,at) {
  khBorder(T,K,-380,-244,760,488,18);
  fillRR(K,-380,-244,760,78,12,C.ink);
  ktCode(K,'.eq("user_id", uid)',0,-191,41,CARD,'center');
  for(let n=0;n<3;n++) ktAccountRow(T,K,t,at,n);
  khMeta(K,'ILLUSTRATIVE ACCOUNT LABELS',-337,220);
  ktBolt(K,354,219,t);
}
function ktQuestion(T,K,t,at,full=false) {
  khBorder(T,K,-352,-121,704,242,16);
  khMeta(K,'CLAUDE / EXPENSE QUESTION',-320,-80);
  khType(K,full?'Where did my money go?':'What did I spend at Blinkit?',0,-2,43);
  ktMeter(K,t,at,-316,75,630);
  ktLamp(K,322,-81,t);
}
function ktCall(T,K,t,at) {
  khBorder(T,K,-380,-208,760,416,18);
  fillRR(K,-380,-208,760,68,12,C.ink);
  khMeta(K,'ILLUSTRATIVE TOOL REQUEST',-346,-164,CARD);
  ktCode(K,'search_transactions',0,-65,43,C.ink,'center');
  ktCode(K,'({ query: "Blinkit" })',0,10,39,C.red,'center');
  khType(K,'Account comes from the verified token',0,91,31);
  ktMeter(K,t,at,-330,159,660);
  ktLamp(K,344,-177,t);
  ktBolt(K,-354,182,t);
}
function ktResultRow(K,key,value,y,hot=false) {
  ktCode(K,key,-318,y,32);
  khCaps(K,value,315,y+2,45,hot?C.red:C.ink,'right');
  line(K,-320,y+22,320,y+22,HAIR,2);
}
function ktResult(T,K,t,at) {
  khBorder(T,K,-370,-229,740,458,16);
  ktHeader(K,'TOOL RESULT','ILLUSTRATIVE MATCH TO THE BLINKIT RECORD');
  ktResultRow(K,'results[0]','BLINKIT',-54);
  ktResultRow(K,'amount','₹320',28,true);
  ktResultRow(K,'count','1',110);
  ktResultRow(K,'total_amount','₹320',192,true);
  ktLamp(K,331,-189,t);
  const x=-345+P(t,at,.75,E.outCubic)*690;
  line(K,x,-91,x,213,C.red,2);
}
function ktClaudeAnswer(T,K,t,at) {
  khBorder(T,K,-340,-180,680,360,18);
  fillRR(K,-340,-180,680,67,12,C.ink);
  khCaps(K,'CLAUDE',-305,-132,43,CARD,'left');
  khMeta(K,'FROM THE RETURNED RECORD',-304,-78);
  khCaps(K,typedStr('₹320 at Blinkit',t,at,26),0,14,65,C.red);
  khType(K,'Groceries · 1 transaction',0,80,36);
  ktMeter(K,t,at,-300,135,600);
  ktLamp(K,303,-147,t);
}
function ktAppView(T,K,t,at,chat=false) {
  khBorder(T,K,-180,-119,360,238,16);
  khCaps(K,chat?'AI CHAT':'DASHBOARD',0,-67,43);
  if(chat) {
    khCaps(K,typedStr('Blinkit: ₹320',t,at,24),0,11,45,C.red);
    line(K,-137,61,137,61,HAIR,3);
    ktLamp(K,140,82,t);
  } else {
    const heights=[38,84,57,105];
    for(let n=0;n<4;n++) {
      const h=heights[n]*(.95+Math.sin(t*2+n)*.05);
      fillRR(K,-120+n*65,87-h,40,h,4,n===1?C.red:C.ink);
    }
  }
  ktBolt(K,-157,97,t);
}
function ktShared(T,K,t,at,spread=1) {
  X([T,K],0,-126,1.02,-1,()=>khMcpStore(T,K,t,at));
  const y=210;
  const x=242*spread;
  khRoute(K,t,at,[-67,20],[-x,y-128],-36);
  khRoute(K,t,at,[67,20],[x,y-128],36);
  X([T,K],-x,y,.98,-1,()=>ktAppView(T,K,t,at,false));
  X([T,K],x,y,.98,1,()=>ktAppView(T,K,t,at,true));
}
function ktRequestTrail(K,t,at) {
  const marks=['QUESTION','TOOL','RESULT'];
  marks.forEach((label,n)=>{
    const x=-260+n*260;
    khCaps(K,label,x,0,33,n===Math.floor((t-at)*1.7)%3?C.red:C.ink);
    if(n<2) khRoute(K,t,at,[x+90,-11],[x+161,-11],0);
  });
}
