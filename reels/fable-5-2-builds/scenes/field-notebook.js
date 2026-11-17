const CHAPTERS = [
  ['01', 'GAMES', 'Games & worlds'],
  ['02', 'VIDEO', 'Video & motion'],
  ['03', 'SCIENCE', 'Science'],
  ['04', 'ENGINEERING', 'Engineering'],
  ['05', 'BUSINESS', 'Business']
];

const SHOTS = {
  cold: { cover: true },
  cover: { cover: true, contents: true },
  games: {
    ch: 0, title: 'Saltline', type: 'ORIGINAL GAMEPLAY', source: 'Felix Rieseberg · Anthropic',
    media: 'salt-warehouse', offset: 0, kicker: 'INSIDE ANTHROPIC',
    tags: [[36,'Felix Rieseberg'], [40,'One starting prompt']], rail: '01 / A PLAYABLE SHOOTER'
  },
  saltline: {
    ch: 0, title: 'Saltline', type: 'ORIGINAL GAMEPLAY', source: 'Felix Rieseberg · Anthropic',
    media: 'salt-docks', offset: 0, kicker: 'CARGO PORT / FIRST-PERSON',
    tags: [[46,'Rain-soaked cargo port'], [50,'Playable in browser']], rail: 'BROWSER PROTOTYPE'
  },
  receipt: {
    ch: 0, title: 'What one run took', type: 'ORIGINAL GAMEPLAY', source: 'Felix Rieseberg · Anthropic',
    media: 'salt-docks', offset: 3.3, kicker: 'BUILDER-REPORTED ESTIMATE',
    receipt: [[59,'8 HOURS'], [66,'~$550']], cues: [57,63,68], rail: 'ESTIMATED AT API RATES'
  },
  boat: {
    ch: 0, title: 'What the Water Keeps', type: 'ORIGINAL GAMEPLAY', source: 'Kevin Ngo',
    media: 'boat-sun', swap: [79,'boat-blossom'], kicker: 'OUTSIDE ANTHROPIC',
    tags: [[76,'Browser boat ride'],[79,'Eight worlds']], cues: [72,74,76,79], rail: 'CREATOR DEMO'
  },
  'boat-tools': {
    ch: 0, title: 'Behind the boat ride', type: 'ORIGINAL GAMEPLAY', source: 'Kevin Ngo',
    media: 'boat-night', kicker: 'CREATOR TOOL STACK',
    tags: [[83,'Tripo · 3D models'], [88,'Suno · music']], rail: 'FABLE + SPECIALIST TOOLS'
  },
  video: {
    ch: 1, title: 'The Convex explainer', type: 'ORIGINAL MOTION GRAPHICS', source: 'Rasmic',
    media: 'convex', swap: [101,'convex-detail'], kicker: 'CODE-MADE PRODUCT EXPLAINER',
    tags: [[96,'Animated diagrams'],[110,'Convex']], cues: [96,100,101,107,110], rail: '02 / VIDEO & MOTION'
  },
  higgs: {
    ch: 1, title: 'A Bombay bazaar', type: 'ORIGINAL THREE.JS CLIP', source: 'Higgsfield',
    media: 'bazaar', kicker: 'HIGGSFIELD SHOWCASE',
    tags: [[115,'3 days free'],[122,'MCP inside Claude']], cues: [112,115,117,122], rail: 'LIMITED CONNECTOR OFFER'
  },
  renewal: {
    ch: 1, title: 'The three-day offer', type: 'PROMOTION TERMS', source: 'Higgsfield launch announcement',
    media: 'bazaar', offset: 4.3, kicker: 'HIGGSFIELD MCP',
    receipt: [[124,'72 HOURS'], [128,'PAID ULTRA']], cues: [125,128,132], rail: 'AUTO-RENEWS UNLESS CANCELED'
  },
  science: {
    ch: 2, title: 'Black-hole physics', type: 'ORIGINAL PREPRINT', source: 'Anthropic · Hexagon',
    image: 'physics', crop: [25,92,1370,720], kicker: 'HAWKING–PAGE TRANSITION',
    tags: [[137,'Anthropic'],[141,'Research calculation']], cues: [136,137,141], rail: '03 / SCIENCE'
  },
  'black-hole': {
    ch: 2, title: 'When black holes form', type: 'CONCEPT DIAGRAM', source: 'Based on the Hawking–Page preprint',
    kicker: 'TINY MODEL UNIVERSES', diagram: 'black-hole',
    tags: [[146,'Black-hole formation'],[150,'Model universe']], cues: [146,148,150], rail: 'REPORTED RESULT / ABRUPT TRANSITION'
  },
  fermat: {
    ch: 2, title: 'Fermat’s Last Theorem', type: 'ORIGINAL RESEARCH WRITE-UP', source: 'Anthropic',
    image: 'fermat', crop: [440,0,810,560], kicker: 'EXISTING PROOF',
    tags: [[154,'1,000 agents'],[161,'Formalization']], cues: [154,156,161,163], rail: 'MATH / PRERELEASE TEST'
  },
  lean: {
    ch: 2, title: 'A proof Lean can check', type: 'WORKFLOW SUMMARY', source: 'Anthropic research',
    kicker: 'FORMALIZATION IN LEAN', diagram: 'lean',
    tags: [[168,'Computer-checkable'],[171,'~30 hours']], cues: [168,171], rail: 'REPORTED EXPERIMENT'
  },
  bench: {
    ch: 3, title: 'From board to build', type: 'OFFICIAL DEMO', source: 'Anthropic + Diode',
    media: 'hardware', kicker: 'ELECTRONICS PROTOTYPING',
    tags: [[182,'Circuit boards'],[183,'Enclosures'],[185,'Firmware']], cues: [178,180,182,185], rail: '04 / HARDWARE & SOFTWARE'
  },
  devices: {
    ch: 3, title: 'Three working devices', type: 'OFFICIAL PROTOTYPES', source: 'Anthropic + Diode',
    image: 'devices', kicker: 'DESIGNED BY FABLE / BUILT BY DIODE',
    tags: [[187,'Speakerphone'],[189,'Voice hub'],[192,'Virtual pet']], cues: [187,191,194], rail: 'PHYSICAL PROTOTYPES'
  },
  os: {
    ch: 3, title: 'From an empty folder', type: 'OFFICIAL LAPTOP DEMO', source: 'Anthropic',
    media: 'os', kicker: 'INTERNAL SOFTWARE EXPERIMENT',
    tags: [[202,'Agent team'],[206,'Eight days']], rail: 'PROTOTYPE OPERATING SYSTEM'
  },
  desktop: {
    ch: 3, title: 'A prototype OS boots', type: 'OFFICIAL LAPTOP DEMO', source: 'Anthropic',
    media: 'os', offset: 4.0, kicker: 'RUNNING ON A LAPTOP',
    tags: [[211,'Windowed interface'],[215,'Runs on hardware']], rail: 'OFFICIAL DEMO / ANTHROPIC'
  },
  business: {
    ch: 4, title: 'Jump Trading', type: 'ORIGINAL LAUNCH REPORT', source: 'Anthropic',
    image: 'jump', kicker: 'QUANT RESEARCH',
    tags: [[225,'Early tester'],[229,'Proxy evaluation']], cues: [222,225,229], rail: '05 / BUSINESS'
  },
  jobs: {
    ch: 4, title: 'A research workflow', type: 'WORKFLOW SUMMARY', source: 'Anthropic · Jump Trading',
    kicker: 'ONE REPORTED TEST RUN', diagram: 'jobs',
    tags: [[236,'Plan'],[239,'Code'],[241,'Submit']], cues: [236,239,241], rail: 'QUANT RESEARCH PROXY TEST'
  },
  prebid: {
    ch: 4, title: 'Prebid Brief', type: 'LIVE SITE CAPTURE', source: 'Ethan Mollick',
    image: 'prebid', crop: [165,38,1110,700], kicker: 'BUSINESS PROTOTYPE',
    tags: [[244,'Ethan Mollick'],[248,'Public demo']], cues: [244,248], rail: 'EXTERNAL EARLY ACCESS'
  },
  leads: {
    ch: 4, title: 'From agendas to leads', type: 'LIVE SITE CAPTURE', source: 'Ethan Mollick',
    image: 'prebid-detail', crop: [142,58,1156,760], kicker: 'SAMPLE SALES INTELLIGENCE',
    tags: [[257,'Public agendas'],[259,'Sample leads'],[262,'Stopped at demo']], cues: [252,257,259,262], rail: 'PREBID BRIEF / PROTOTYPE'
  },
  starter: {
    ch: 4, title: 'Make one small thing', type: 'STARTER EXERCISE', source: 'AI Build Room',
    kicker: 'A FIRST BUILD YOU CAN TEST', diagram: 'starter',
    tags: [[274,'Pick a tiny workflow'],[277,'Start with sample data']], cues: [271,274,277,281], rail: 'THE PDF HAS THE PROMPT'
  },
  cta: { cta: true },
};

const NOTE = {
  x: 88,
  right: 952,
  w: 864,
  top: 674,
  videoH: 486,
  footer: 1490
};

const INK = {
  dark: '#211a17',
  rust: '#a43320',
  white: '#fff5e7',
  brown: '#674835',
  beige: '#dcc3a8',
  page: '#f5ebdc',
  salmon: '#f3ccb2',
  brass: '#e9aa72',
  soft: '#e9dac9',
  grey: '#bda794'
};

const STATIC_ART = {
  physics: 'assets/physics.jpg',
  fermat: 'assets/fermat.jpg',
  jump: 'assets/jump.jpg',
  prebid: 'assets/prebid.jpg',
  'prebid-detail': 'assets/prebid-detail.jpg',
  devices: 'assets/devices.jpg',
  guide: 'assets/guide-cover.png'
};

for (const [key, src] of Object.entries(STATIC_ART)) ASSETS.push([key, src]);
for (const [key, clip] of Object.entries(FILM_CLIPS)) {
  for (let i = 1; i <= clip.atlases; i++) {
    const atlas = key + '-' + String(i).padStart(2,'0');
    ASSETS.push([atlas,'assets/film/' + atlas + '.jpg']);
  }
}

const slide = (t,start,d=.3) => 1 - (1 - clamp((t-start)/d)) ** 3;
const showAt = (t,word,d=.28) => slide(t,wi(word),d);
const secondsFor = (frame, fps) => frame / fps;

function serif(K, value, x, y, size, color = INK.dark, align = 'left') {
  K.save();
  K.fillStyle = color;
  K.textAlign = align;
  K.font = 'bold ' + size + 'px Georgia';
  K.fillText(value,x,y);
  K.restore();
}

function notebookLabel(K, value, x, y, size=28, color=INK.dark, align='left') {
  text(K,value,x,y,{font:F.voice,weight:500,size,color,align,ls:1.7});
}

function large(K, value, x, y, size=56, color=INK.dark, align='left') {
  text(K,value,x,y,{font:F.anton,weight:400,size,color,align});
}

function thin(K, x0, y0, x1, y1, color=INK.brown, width=2) {
  line(K,x0,y0,x1,y1,color,width);
}

function clipped(K, x, y, w, h, paint) {
  K.save();
  K.beginPath();
  K.rect(x,y,w,h);
  K.clip();
  paint();
  K.restore();
}

function film(K, key, time, x, y, w, h) {
  const spec = FILM_CLIPS[key];
  if (!spec) return;
  const f = Math.floor(clamp(time / secondsFor(spec.frames, spec.fps)) * (spec.frames - 1));
  const sheet = IMG[key + '-' + String(1 + Math.floor(f / 16)).padStart(2,'0')];
  if (!sheet?.naturalWidth) return;
  const row = Math.floor((f % 16) / 4);
  const col = f % 4;
  K.drawImage(sheet,col * spec.w,row * spec.h,spec.w,spec.h,x,y,w,h);
}

function photo(K,key,x,y,w,h,crop,t=0) {
  const im=IMG[key];
  if (!im?.naturalWidth) return;
  if (!crop) {
    const scale=Math.min(w/im.naturalWidth,h/im.naturalHeight);
    const iw=im.naturalWidth*scale;
    const ih=im.naturalHeight*scale;
    K.drawImage(im,x+(w-iw)/2,y+(h-ih)/2,iw,ih);
    return;
  }
  const [sx,sy,sw,sh]=crop;
  const scale=Math.max(w/sw,h/sh);
  const offset=(1+Math.sin(t*.63))*0.5;
  const dw=sw*scale;
  const dh=sh*scale;
  clipped(K,x,y,w,h,() => K.drawImage(im,sx,sy,sw,sh,x+(w-dw)*.5,y+(h-dh)*offset,dw,dh));
}

function baseStock(T,K,t) {
  K.fillStyle=INK.page;
  K.fillRect(0,0,W,H);
  const glow=K.createRadialGradient(830,790,40,770,840,800);
  glow.addColorStop(0,'#f6dfca');
  glow.addColorStop(1,INK.page);
  K.fillStyle=glow;
  K.fillRect(0,0,W,H);
  K.save();
  K.globalAlpha=.22;
  for(let i=0;i<29;i++){
    const y=542+i*34;
    thin(K,NOTE.x,y,NOTE.right,y,INK.beige,1);
  }
  K.restore();
}

function masthead(K,t,ch) {
  notebookLabel(K,'AI BUILD ROOM',NOTE.x,145,28);
  notebookLabel(K,'FABLE 5.2 / LAUNCH FILE',NOTE.right,145,26,INK.brown,'right');
  thin(K,NOTE.x,172,NOTE.right,172,INK.dark,3);
  const positions = [88,250,407,565,781];
  const widths = [148,143,143,201,171];
  for(let i=0;i<5;i++){
    const on=ch===i;
    const x=positions[i];
    const w=widths[i];
    fillRR(K,x,189,w,42,3,on?INK.rust:INK.soft);
    notebookLabel(K,CHAPTERS[i][0]+' '+CHAPTERS[i][1],x+12,217,19,on?INK.white:INK.brown);
  }
  const total = NOTE.w * clamp(t / END_AT);
  K.fillStyle=INK.rust;
  K.fillRect(NOTE.x,250,total,4);
}

function footnote(K,t,start,s) {
  const y=NOTE.footer;
  thin(K,NOTE.x,y,NOTE.right,y,INK.dark,2);
  notebookLabel(K,s.rail || 'LAUNCH FIELD NOTES',NOTE.x,y+39,24,INK.brown);
  notebookLabel(K,'@AIBUILDROOM',NOTE.right,y+39,22,INK.brown,'right');
}

function evidenceType(K,x,y,w,label,source) {
  K.fillStyle=INK.dark;
  K.fillRect(x,y,w,55);
  notebookLabel(K,label,x+18,y+36,24,INK.white);
  notebookLabel(K,source,x+w-18,y+36,24,INK.white,'right');
}

function viewerFocus(t,s) {
  const cues=s.cues || s.tags?.map(([word])=>word) || [];
  let word;
  let index=-1;
  for(let i=0;i<cues.length;i++){
    if(t>=wi(cues[i])-.06){word=cues[i];index=i;}
  }
  if(word===undefined) return {scale:1, x:0, y:0, slide:0};
  const elapsed=t-wi(word)+.06;
  const move=slide(t,wi(word)-.06,.34);
  const settle=slide(t,wi(word)+.44,1.20);
  const amount=move*(1-.60*settle);
  const flip=index%2===0?1:-1;
  return {scale:1+amount*(s.image?.26:.18),x:flip*55*amount,y:-34*amount,slide:amount,elapsed};
}

function evidenceWindow(K,t,start,s,x,y,w,h) {
  const measured=viewerFocus(t,s);
  const focus=s.diagram && s.diagram!=='black-hole'
    ? {scale:1+.17*measured.slide, x:0, y:0}
    : measured;
  clipped(K,x,y,w,h,() => {
    K.save();
    K.translate(x+w*.5,y+h*.5);
    K.scale(focus.scale,focus.scale);
    K.translate(-x-w*.5+focus.x,-y-h*.5+focus.y);
    if(s.media){
      const swap=s.swap&&t>=wi(s.swap[0]);
      const current=swap?s.swap[1]:s.media;
      const now=swap?t-wi(s.swap[0]):t-start+(s.offset||0);
      const a=FILM_CLIPS[current];
      film(K,current,Math.min(now,secondsFor(a.frames-1,a.fps)),x,y,w,h);
    } else if(s.image) {
      photo(K,s.image,x,y,w,h,s.crop,t);
    } else if(s.diagram==='black-hole') {
      phaseDiagram(K,t,x,y,w,h);
    } else if(s.diagram==='lean') {
      proofDiagram(K,t,x,y,w,h);
    } else if(s.diagram==='jobs') {
      jobDiagram(K,t,x,y,w,h);
    } else if(s.diagram==='starter') {
      starterDiagram(K,t,x,y,w,h);
    }
    K.restore();
  });
}

function frameMarks(K,t,x,y,w,h) {
  const active=(t*2.25)%1;
  const col=INK.brass;
  const m=23;
  for(const [px,py,dx,dy] of [[x,y,1,1],[x+w,y,-1,1],[x,y+h,1,-1],[x+w,y+h,-1,-1]]){
    thin(K,px,py,px+dx*m,py,col,3);
    thin(K,px,py,px,py+dy*m,col,3);
  }
  K.globalAlpha=.35+.4*active;
  K.fillStyle=col;
  K.fillRect(x+w-96,y+h-20,74,4);
  K.globalAlpha=1;
}

function tags(K,t,tags) {
  const y=1313;
  const width=tags.length===3?278:425;
  const gap=13;
  tags.forEach(([word,label],i) => {
    const q=showAt(t,word);
    if(!q) return;
    const x=NOTE.x+(width+gap)*i;
    const off=(1-q)*66;
    K.save();
    K.translate(0,off);
    K.globalAlpha=q;
    fillRR(K,x+6,y+8,width,108,5,INK.beige);
    fillRR(K,x,y,width,108,4,i===0?INK.rust:INK.white);
    strokeRR(K,x,y,width,108,4,INK.dark,2);
    notebookLabel(K,'FIELD NOTE '+String(i+1).padStart(2,'0'),x+17,y+36,20,i===0?INK.salmon:INK.brown);
    large(K,label,x+17,y+83,label.length>19?35:42,i===0?INK.white:INK.dark);
    K.restore();
  });
}

function drawProofTicket(K,t,start,mode,rows) {
  const y=1046;
  const entrance=slide(t,start+.06,.40);
  const renewal=rows[1][0]===128;
  const fold=showAt(t,renewal?132:68,.44);
  const x=NOTE.x+62+610*(1-entrance)-44*fold;
  const w=734;
  K.save();
  K.translate(x,y);
  K.rotate(-.028 * entrance + .044*fold);
  fillRR(K,10,13,w,233,5,'#0008');
  fillRR(K,0,0,w,233,5,INK.white);
  for(let j=0;j<22;j++) {
    const dx=19+j*32;
    circle(K,dx,232,5,INK.dark);
  }
  thin(K,22,52,w-22,52,INK.brown,2);
  notebookLabel(K,mode,25,39,25,INK.brown);
  for(let i=0;i<rows.length;i++) {
    const [word,label]=rows[i];
    const q=showAt(t,word,.30);
    if(!q) continue;
    const col=i?INK.rust:INK.dark;
    const px=28+i*355;
    K.save();
    K.globalAlpha=q;
    large(K,label,px+(1-q)*24,159,69,col);
    K.restore();
    if(i===1) thin(K,px-13,69,px-13,196,INK.beige,2);
  }
  K.restore();
}

function grid(K,x,y,w,h) {
  fillRR(K,x,y,w,h,3,INK.dark);
  K.save();
  K.globalAlpha=.34;
  for(let i=1;i<14;i++) thin(K,x+i*w/14,y,x+i*w/14,y+h,INK.brown,2);
  for(let i=1;i<8;i++) thin(K,x,y+i*h/8,x+w,y+i*h/8,INK.brown,2);
  K.restore();
}

function arrowLine(K,x,y,w,q,col) {
  if(q<.01) return;
  thin(K,x,y,x+w*q,y,col,4);
  if(q>.9) {
    thin(K,x+w-15,y-11,x+w,y,col,4);
    thin(K,x+w-15,y+11,x+w,y,col,4);
  }
}

function phaseDiagram(K,t,x,y,w,h) {
  grid(K,x,y,w,h);
  const center=x+w*.55;
  const middle=y+h*.5;
  const r=55+44*showAt(t,148,.6);
  const turn=t*.9;
  K.save();
  K.translate(center,middle);
  K.rotate(-.30);
  for(let i=0;i<10;i++){
    K.beginPath();
    K.ellipse(0,0,119+i*14,39+i*9,0,0,Math.PI*2);
    K.strokeStyle=i<4?INK.brass:INK.brown;
    K.lineWidth=i===2?4:2;
    K.stroke();
    const a=turn+i*.84;
    circle(K,Math.cos(a)*(119+i*14),Math.sin(a)*(39+i*9),i<4?6:4,INK.salmon);
  }
  circle(K,0,0,r,'#120d0c',INK.brass,4);
  K.restore();
  const q=showAt(t,150,.48);
  thin(K,x+70,y+h-66,x+w-75,y+h-66,INK.beige,2);
  fillRR(K,x+70,y+h-70,(w-145)*q,8,3,INK.brass);
  notebookLabel(K,'ILLUSTRATION OF THE TRANSITION',x+58,y+52,27,INK.salmon);
}

function checkMark(K,x,y,color,q) {
  if(!q)return;
  thin(K,x,y,x+15*q,y+16*q,color,5);
  if(q>.5) thin(K,x+15,y+16,x+51*(q-.5)*2,y-21*(q-.5)*2,color,5);
}

function proofDiagram(K,t,x,y,w,h) {
  grid(K,x,y,w,h);
  const names=['Existing proof','Lean steps','Machine check'];
  const rows=[168,168,169];
  const marks=['a','b','c'];
  for(let i=0;i<3;i++){
    const yy=y+82+i*125;
    const q=i===0?1:slide(t,wi(rows[i])+.13*i,.3);
    K.globalAlpha=.22+.78*q;
    fillRR(K,x+59,yy,w-118,92,5,INK.white);
    notebookLabel(K,marks[i].toUpperCase(),x+83,yy+58,31,INK.rust);
    large(K,names[i],x+153,yy+60,51);
    checkMark(K,x+w-148,yy+45,INK.rust,q);
    K.globalAlpha=1;
  }
}

function jobGlyph(K,x,y,i,q) {
  K.save();
  K.translate(x,y);
  K.globalAlpha=q;
  if(i===0) {
    for(let j=0;j<3;j++){
      circle(K,-50,j*28-28,6,INK.rust);
      thin(K,-30,j*28-28,58,j*28-28,INK.brown,3);
    }
  } else if(i===1) {
    large(K,'{ }',0,35,76,INK.rust,'center');
  } else {
    thin(K,-25,13,34,-29,INK.rust,7);
    thin(K,4,-28,34,-29,INK.rust,5);
    thin(K,34,-29,30,0,INK.rust,5);
    thin(K,-49,28,46,28,INK.brown,4);
  }
  K.restore();
}

function jobDiagram(K,t,x,y,w,h) {
  grid(K,x,y,w,h);
  const steps=[[236,'PLAN'],[239,'CODE'],[241,'SUBMIT']];
  for(let i=0;i<3;i++) {
    const [word,name]=steps[i];
    const q=showAt(t,word,.36);
    const xx=x+56+257*i;
    const yy=y+124+(1-q)*90;
    const op=.28+.72*q;
    K.globalAlpha=op;
    fillRR(K,xx,yy,224,239,8,q>.7?INK.salmon:INK.white);
    notebookLabel(K,'0'+(i+1),xx+17,yy+39,25,INK.brown);
    jobGlyph(K,xx+111,yy+100,i,.7+.3*q);
    large(K,name,xx+111,yy+198,51,INK.dark,'center');
    K.globalAlpha=1;
    if(i<2)arrowLine(K,xx+223,yy+108,35,q,INK.brass);
  }
}

function starterDiagram(K,t,x,y,w,h) {
  K.fillStyle=INK.dark;
  K.fillRect(x,y,w,h);
  const pageX=x+52;
  const pageY=y+48;
  fillRR(K,pageX,pageY,w-104,h-96,8,INK.white);
  notebookLabel(K,'SAMPLE APP / LEAD TRACKER',pageX+31,pageY+46,26,INK.brown);
  thin(K,pageX+31,pageY+63,x+w-83,pageY+63,INK.beige);
  const select=showAt(t,278,.55);
  fillRR(K,pageX+31,pageY+81,247,56,5,select?INK.rust:INK.soft);
  notebookLabel(K,select?'PLANNING':'ALL STAGES',pageX+48,pageY+118,26,select?INK.white:INK.dark);
  const rows=[['Lakeside Park','PLANNING'],['North Street Pump','DESIGN'],['Community Courts','PLANNING']];
  for(let i=0;i<rows.length;i++){
    const yy=pageY+168+i*59;
    K.globalAlpha=i===1?1-.82*select:1;
    large(K,rows[i][0],pageX+31,yy+34,37);
    notebookLabel(K,rows[i][1],x+w-85,yy+35,23,INK.brown,'right');
    thin(K,pageX+31,yy+43,x+w-83,yy+43,INK.beige);
    K.globalAlpha=1;
  }
}

function projectedScene(K,t,start,s) {
  const duration=NOTE.videoH;
  const x=NOTE.x;
  const y=NOTE.top;
  const w=NOTE.w;
  const entrance=slide(t,start,.36);
  const delay=(1-entrance);
  const pulse=delay*47;
  const paperExhibit=Boolean(s.image);
  const editorialPlate=Boolean(s.diagram || s.receipt);
  if(paperExhibit || editorialPlate){
    K.fillStyle=editorialPlate?INK.salmon:INK.soft;
    K.fillRect(0,505,W,937);
  }
  notebookLabel(K,s.kicker,x,532,25,INK.rust);
  K.save();
  K.translate(0,35*delay);
  K.globalAlpha=.72+.28*entrance;
  K.font='bold 82px Georgia';
  const width=K.measureText(s.title).width;
  const titleSize=Math.min(82,Math.floor(82*NOTE.w/Math.max(width,NOTE.w)));
  serif(K,s.title,x,626,titleSize);
  K.restore();

  fillRR(K,x+12,y+13,w,duration+55,8,INK.beige);
  K.save();
  K.translate(pulse,0);
  K.fillStyle=INK.dark;
  K.fillRect(x,y,w,duration);
  evidenceWindow(K,t,start,s,x,y,w,duration);
  frameMarks(K,t,x+8,y+8,w-16,duration-16);
  evidenceType(K,x,y+duration,w,s.type,s.source);
  K.restore();

  if(delay>.04){
    const q=Math.min(1,delay*1.25);
    K.fillStyle=INK.rust;
    K.fillRect(x,y,w*q,duration+55);
    K.fillStyle=INK.brass;
    K.fillRect(x+w*q-6,y,6,duration+55);
  }
  if(s.receipt) {
    drawProofTicket(K,t,start,s.kicker,s.receipt);
    notebookLabel(K,s.source,x,1396,28,INK.brown);
  }
  else tags(K,t,s.tags);
  footnote(K,t,start,s);
}

function tape(K,value,x,y,w,color=INK.rust) {
  fillRR(K,x,y,w,53,4,color);
  notebookLabel(K,value,x+18,y+35,25,INK.white);
}

function showReel(K,t) {
  const parts=[
    [9,'boat-sun','A BROWSER BOAT RIDE','Kevin Ngo',.3],
    [16,'hardware','FROM CIRCUIT TO DEVICE','Anthropic + Diode',2.4],
    [20,'os','A PROTOTYPE OS','Anthropic',4.2],
  ];
  let part=parts[0];
  for(const entry of parts) if(t>=wi(entry[0])-.12) part=entry;
  const [word,key,caption,credit,offset]=part;
  const age=Math.max(0,t-wi(word)+.12);
  const y=782;
  const x=NOTE.x;
  const w=NOTE.w;
  const h=514;
  K.fillStyle=INK.dark;
  K.fillRect(x,y,w,h);
  clipped(K,x,y,w,h,() => {
    const zoom=1.16-.08*slide(t,wi(word),.7);
    film(K,key,offset+age,x-(zoom-1)*w/2,y-(zoom-1)*h/2,w*zoom,h*zoom);
  });
  evidenceType(K,x,y+h,w,caption,credit);
}

function splitScreen(K,t) {
  const width=NOTE.w;
  const early=showAt(t,6,.29);
  const x=NOTE.x;
  const y=794;
  const lift=showAt(t,3,.31);
  const topH=288+71*(1-early)+40*lift*(1-early);
  const lowerH=280;
  clipped(K,x,y,width,topH,() => film(K,'salt-open',t,x-38*lift,y-64-18*lift,width+76*lift,(width+76*lift)*9/16));
  clipped(K,x,y+topH+13,width,lowerH,() => film(K,'os',.55+Math.max(0,t-wi(4)),x,y+topH-80,width,width*9/16));
  tape(K,'SALTLINE / FELIX RIESEBERG',x+20,y+topH-65,390);
  tape(K,'PROTOTYPE OS / ANTHROPIC',x+20,y+topH+lowerH-62,405,INK.dark);
}

function coverContents(K,t) {
  const x=NOTE.x;
  const top=791;
  const pivot=wi(24);
  const clips=['salt-docks','bazaar',null,'hardware',null];
  for(let i=0;i<CHAPTERS.length;i++){
    const [n,,name]=CHAPTERS[i];
    const q=slide(t,pivot+i*.34,.39);
    const yy=top+127*i;
    const y=yy+38*(1-q);
    const shift=94*(1-q);
    if(!q) continue;
    const left=x+shift;
    const width=NOTE.w-shift;
    K.save();
    K.globalAlpha=.74+.26*q;
    fillRR(K,left+5,y+6,width,100,6,INK.beige);
    fillRR(K,left,y,width,100,5,INK.white);
    fillRR(K,left+17,y+18,64,64,3,INK.rust);
    notebookLabel(K,n,left+49,y+61,29,INK.white,'center');
    serif(K,name,left+102,y+67,49);
    if(clips[i]) {
      film(K,clips[i],Math.max(0,t-pivot-i*.48),NOTE.right-185,y+4,181,92);
    } else {
      photo(K,i===2?'physics':'prebid',NOTE.right-185,y+4,181,92,i===2?[25,91,1000,500]:[160,165,850,430],t);
    }
    K.restore();
  }
}

function cover(K,t,s) {
  masthead(K,t,-1);
  const x=NOTE.x;
  const y=s.contents?513:461;
  const col=INK.dark;
  notebookLabel(K,'NOVEMBER 2026 / THE BUILD GUIDE',x,y,25,INK.rust);
  serif(K,'What people built',x,y+108,90,col);
  serif(K,'with Fable 5.2',x,y+206,90,col);
  if(s.contents) {
    if(t<wi(24)) showReel(K,t);
    else {
      const spread=showAt(t,24,.58);
      K.fillStyle=INK.soft;
      K.fillRect(0,763,W,677*spread);
      coverContents(K,t);
    }
    footnote(K,t,wi(9),{rail:'FIVE CATEGORIES / LAUNCH BUILDS'});
  } else {
    splitScreen(K,t);
    footnote(K,t,0,{rail:'GAMES, VIDEO, SCIENCE & MORE'});
  }
}

function cta(K,t,start) {
  masthead(K,t,-1);
  const x=NOTE.x;
  const q=showAt(t,283,.35);
  const grab=showAt(t,290,.4);
  const y=567;
  notebookLabel(K,'YOUR FIRST BUILD',x,y-33,26,INK.rust);
  serif(K,'Comment',x,y+76,93);
  fillRR(K,x,y+115,NOTE.w,210,8,INK.rust);
  large(K,'FABLE',x+NOTE.w/2,y+279,185,INK.white,'center');
  const coverX=x+43;
  const coverY=y+378;
  const tilt=-.055+(1-grab)*-.065;
  K.save();
  K.translate(coverX+113,coverY+146+(1-grab)*78);
  K.rotate(tilt);
  K.globalAlpha=.58+.42*grab;
  fillRR(K,-117,-151,253,322,8,INK.beige);
  photo(K,'guide',-124,-159,250,318);
  K.restore();
  notebookLabel(K,'IN THE PDF',x+355,coverY+56,27,INK.rust);
  for(const [i,label] of ['Project demos','Source links','Starter prompt'].entries()){
    const yy=coverY+124+i*65;
    const show=i===0?grab:i===1?showAt(t,293):showAt(t,296);
    K.globalAlpha=.58+.42*show;
    serif(K,label,x+354+(1-show)*22,yy,44);
    K.globalAlpha=1;
    thin(K,x+355,yy+18,NOTE.right-18,yy+18,INK.beige);
  }
  if(q) thin(K,x+60,y+301,x+60+(NOTE.w-120)*q,y+301,INK.brass,5);
  footnote(K,t,start,{rail:'PICK ONE SMALL BUILD TO TRY'});
}

for(const [key,word] of CUTS) {
  const start = word ? wi(word)-.09 : 0;
  const s = SHOTS[key];
  SC[key] = {
    label:key,
    noChrome:true,
    noHeadline:t => key==='cold'&&t<.25,
    back:baseStock,
    top:(T,K,t) => {
      if(s.cover) {
        cover(K,t,s);
      } else if(s.cta) {
        cta(K,t,start);
      } else {
        masthead(K,t,s.ch);
        projectedScene(K,t,start,s);
      }
    }
  };
}
