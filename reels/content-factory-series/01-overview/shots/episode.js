import * as THREE from 'three';
import { makeFactory, animateMechanisms, lights, workshop as h } from './factory.js';
import { animateDetails } from './machines.js';

const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>{const u=clamp(x);return u*u*(3-2*u);};
const mix=(a,b,u)=>a+(b-a)*u;
const lerp=(a,b,u)=>a.map((v,i)=>mix(v,b[i],u));
const between=(t,a,b)=>clamp((t-a)/Math.max(.001,b-a));
const moving=(t,a,b)=>{const u=between(t,a,b);return .82*u+.18*ease(u);};

function episodeCues(k) {
  const cues = {
    free:k.at('free'),parts:k.at('Across nine parts'),
    intake:k.at('First'),research:k.at('research'),filter:k.at('filters'),
    transfer:k.at('then'),brief:k.at('brief'),scriptTravel:k.at('That brief'),
    script:k.at('script'),question:k.at('But the machines'),
    owner:k.at('I approve'),approve:k.at('approve',1),
    voice:k.at('narration'),clock:k.at('Its word timings'),
    plan:k.at('scene plan'),build:k.at('and that plan'),animation:k.at('animation'),
    rendered:k.at('But a rendered'),video:k.at('video'),fail:k.at('fail'),
    review:k.at('Review'),fix:k.at('fixes',1),posting:k.at('after posting'),
    results:k.at('results'),idea:k.at('next idea'),follow:k.at('Follow'),
    finale:k.at('At the end'),gift:k.at('get the entire'),lastFree:k.at('free',1)
  };
  for(const [name,value] of Object.entries(cues)) {
    if(value===null||!Number.isFinite(value)) throw new Error(`Missing narration cue: ${name}`);
  }
  for(const word of k.words) {
    if(!(word.e>word.s)) throw new Error(`Caption word has no display interval: ${word.text}`);
  }
  const ordered=['intake','research','filter','transfer','brief','scriptTravel','script','question','owner','approve','voice','clock','plan','build','animation','rendered','video','fail','review','fix','posting','results','idea','follow','finale','gift','lastFree'];
  for(let i=1;i<ordered.length;i++) {
    const before=ordered[i-1],after=ordered[i];
    if(cues[after]<=cues[before]) throw new Error(`Narration cue order is wrong: ${before} -> ${after}`);
  }
  return cues;
}

function portraitArtifact(parent,p,name) {
  const g=h.group(parent);
  h.rounded(g,.26,.38,.035,p.dark,0,0,0,.025);
  h.rounded(g,.22,.3,.012,p.paper,0,.015,.024,.015);
  if(name==='script') {
    for(let i=0;i<5;i++) h.rounded(g,.15-(i%2)*.025,.012,.008,p.teal,0,.11-i*.044,.034,.003);
  } else {
    h.rounded(g,.17,.2,.012,p.teal,0,.035,.035,.01);
    const tri=h.mesh(g,new THREE.ConeGeometry(.045,.065,3),p.brass,0,.04,.05);
    tri.rotation.z=-Math.PI/2;
    for(let i=0;i<4;i++) h.rounded(g,.025,.018,.008,p.brass,-.075+i*.05,-.13,.033,.003);
  }
  return g;
}

function wordArtifact(parent,p) {
  const g=h.group(parent);
  for(let i=0;i<3;i++) {
    h.rounded(g,.115,.085,.075,p.paper,(i-1)*.14,0,0,.014);
    h.rounded(g,.075,.012,.008,p.teal,(i-1)*.14,.005,.045,.003);
    h.rounded(g,.045,.008,.008,p.copper,(i-1)*.14,-.023,.045,.002);
  }
  return g;
}

function blueprint(parent,p,x) {
  const g=h.group(parent,x,0,0);
  h.rounded(g,.2,.34,.012,p.paper,0,0,0,.008);
  for(let i=0;i<4;i++) {
    h.rounded(g,.12,.009,.007,p.teal,0,.105-i*.045,.013,.002);
  }
  h.ring(g,.03,.006,p.brass,0,-.1,.02);
  return g;
}

function giftCase(state) {
  const p=state.p;
  const g=h.group(state.root,0,.54,2.65);
  g.rotation.y=-.12;
  h.rounded(g,1.27,.33,.7,p.teal,0,0,0,.05);
  h.rounded(g,1.15,.04,.58,p.dark,0,.17,0,.018);
  const lid=h.group(g,0,.17,-.32);
  h.rounded(lid,1.27,.065,.7,p.walnut,0,0,.32,.032);
  for(const x of [-.42,.42]) {
    h.rounded(g,.08,.36,.028,p.brass,x,0,.36,.012);
    h.rounded(lid,.075,.07,.69,p.brass,x,.003,.32,.012);
  }
  h.label(g,'PIPELINE KIT',.87,.14,0,.015,.371);
  const handle=h.ring(g,.12,.026,p.brass,0,-.025,.41);
  handle.scale.y=.5;
  const papers=h.group(g,0,.18,.03);
  for(let i=0;i<3;i++) {
    const sheet=blueprint(papers,p,(i-1)*.28);
    sheet.rotation.y=(i-1)*.08;
  }
  h.label(lid,'AT SERIES END',.96,.17,0,.038,.33,'#356b65','#fff0d1').rotation.x=-Math.PI/2;
  const seal=h.sphere(g,.064,p.glow.clone(),.47,.02,.38);
  return {root:g,lid,papers,seal};
}

function buildEpisodeArtifacts(state) {
  const p=state.p;
  state.token.children[0].material=state.token.children[0].material.clone();
  state.story={
    script:portraitArtifact(state.root,p,'script'),
    reel:portraitArtifact(state.root,p,'reel'),
    words:wordArtifact(state.root,p),
    gift:giftCase(state)
  };
  const cue=state.cue;
  state.story.approval=h.group(state.root,-1.65,4.13,.59);
  h.rounded(state.story.approval,.8,.19,.06,p.teal,0,0,0,.02);
  h.label(state.story.approval,'APPROVED',.73,.14,0,0,.036,'#356b65','#fff0d1');
  state.story.approval.visible=false;
  state.reviewMachine=state.details.find(d=>d.kind==='review');
  state.reviewMachine.repair.visible=false;
  state.story.keys=cameraKeys(cue);
}

function positionOn(curve,u) {
  return curve.getPointAt(clamp(u));
}

function animateStory(state,t) {
  const c=state.cue;
  const token=state.token;
  const {script,reel,words,gift,approval}=state.story;
  [script,reel,words].forEach(g=>{g.visible=false;});
  token.visible=true;
  token.material?.color?.setHex(0xffb631);
  let point=new THREE.Vector3(-2.59,1.16,0);
  let active=token;
  if(t<c.intake) {
    point=new THREE.Vector3(-2.59+.25*Math.sin(t*.7),1.16,.12);
  } else if(t<c.transfer) {
    const u=ease(between(t,c.intake,c.transfer));
    point=new THREE.Vector3(mix(-2.59,-.71,u),1.16+.23*Math.sin(u*Math.PI),.12);
  } else if(t<c.brief) {
    point=positionOn(state.routes[0],between(t,c.transfer,c.brief));
  } else if(t<c.scriptTravel) {
    active=script;
    point=new THREE.Vector3(1.65,1.27+.07*Math.sin(t*2),.37);
  } else if(t<c.script) {
    active=script;
    point=positionOn(state.routes[1],between(t,c.scriptTravel,c.script));
    active.scale.setScalar(.7);
  } else if(t<c.question) {
    const u=ease(between(t,c.script,c.question));
    point=new THREE.Vector3(mix(-2.59,-.99,u),2.94,mix(0,.51,u));
  } else if(t<c.approve) {
    point=new THREE.Vector3(-.99,2.94,.51);
  } else if(t<c.voice) {
    active=script;
    const u=ease(between(t,c.approve,c.voice));
    point=new THREE.Vector3(mix(-.99,-.4,u),3.0,mix(.51,0,u));
    active.scale.setScalar(.8);
  } else if(t<c.clock) {
    active=script;
    point=positionOn(state.routes[2],between(t,c.voice,c.clock));
  } else if(t<c.plan) {
    active=words;
    point=new THREE.Vector3(1.65,3.25+.04*Math.sin(t*5),.3);
  } else if(t<c.build) {
    active=words;
    point=positionOn(state.routes[3],between(t,c.plan,c.build));
    active.scale.setScalar(.5);
  } else if(t<c.animation) {
    active=script;
    point=positionOn(state.routes[4],between(t,c.build,c.animation));
    active.scale.setScalar(.7);
  } else if(t<c.rendered) {
    active=reel;
    point=new THREE.Vector3(1.65,4.87,.42);
  } else if(t<c.video) {
    active=reel;
    point=positionOn(state.routes[5],between(t,c.rendered,c.video));
    active.scale.setScalar(.55);
  } else if(t<c.fail) {
    active=reel;
    point=new THREE.Vector3(mix(-2.15,-1.02,ease(between(t,c.video,c.fail))),6.62,.34);
    active.scale.setScalar(1);
  } else if(t<c.review) {
    active=reel;
    point=new THREE.Vector3(-1.02,6.47,-.2);
    active.scale.setScalar(.65);
  } else if(t<c.fix) {
    point=positionOn(state.reviewMachine.returnCurve,between(t,c.review,c.fix));
    point.add(new THREE.Vector3(-1.65,5.99,0));
  } else if(t<c.posting) {
    active=reel;
    const u=ease(between(t,c.fix,c.posting));
    point=new THREE.Vector3(mix(-2.1,-.86,u),6.69,.37);
    active.scale.setScalar(1.05);
  } else if(t<c.results) {
    point=positionOn(state.routes[6],between(t,c.posting,c.results));
  } else if(t<c.follow) {
    point=positionOn(state.returnRoute,between(t,c.results,c.follow));
  } else {
    point=new THREE.Vector3(-2.59,1.16,.03);
  }
  if(active!==token) token.visible=false;
  active.visible=true;
  active.position.copy(point);
  active.rotation.y=.08*Math.sin(t*1.2);
  if(active===token) {
    active.scale.setScalar(1.15+.07*Math.sin(t*5));
    const red=t>=c.fail&&t<c.fix;
    const green=t>=c.posting&&t<c.follow;
    active.children[0].material.color.setHex(red?0xe46c42:green?0x78cfa6:0xffb631);
    active.children[0].material.emissive.setHex(red?0xe46c42:green?0x78cfa6:0xffb631);
  }
  approval.visible=t>=c.approve&&t<c.clock;
  approval.position.y=4.13-.12*ease(between(t,c.approve,c.approve+.3));
  approval.scale.setScalar(.88+.12*ease(between(t,c.approve,c.approve+.3)));
  const fail=t>=c.fail&&t<c.fix;
  const reviewer=state.reviewMachine;
  reviewer.signal.material.color.setHex(fail?0xe47b4e:0x72c184);
  reviewer.signal.material.emissive.setHex(fail?0xe47b4e:0x72c184);
  reviewer.signal.material.emissiveIntensity=fail?1.2:.6;
  reviewer.diverter.rotation.y=fail?.8:0;
  reviewer.repair.visible=false;
  reviewer.output.visible=t>=c.fix&&t<c.posting;
  reviewer.cards[0].visible=!(t>=c.rendered&&t<c.posting);
  for(const f of state.flows) {
    f.root.visible=!(f.index===2&&t>=c.question&&t<c.approve);
  }
  const giftOpen=ease(between(t,c.gift,c.lastFree));
  gift.lid.rotation.x=-giftOpen*1.05;
  gift.papers.position.y=.18+giftOpen*.23;
  gift.seal.material.emissiveIntensity=.65+.15*Math.sin(t*4)+giftOpen*.35;
}

function installEpisodeChrome() {
  const style=document.createElement('style');
  style.textContent=`
    #episode-chrome{position:absolute;inset:0;pointer-events:none;color:#fff0d1;font-family:Inter,sans-serif}
    .ep-byline{position:absolute;top:112px;left:74px;font-size:28px;font-weight:700;letter-spacing:2px}
    .ep-part{position:absolute;right:128px;top:115px;font-size:25px;font-weight:700;letter-spacing:2px}
    .ep-title{position:absolute;left:74px;top:169px;font-size:57px;font-weight:800;letter-spacing:-1px}
    .ep-state{position:absolute;left:76px;top:285px;padding:14px 20px;border-radius:8px;background:#24332de8;border:1px solid #c9985080;font-size:26px;font-weight:700;letter-spacing:2px}
    .ep-rail{position:absolute;left:132px;top:1330px;width:736px;display:flex;justify-content:space-between}
    .ep-rail:before{content:'';position:absolute;left:18px;right:18px;top:21px;height:2px;background:#b58b5188}
    .ep-rail span{position:relative;display:flex;align-items:center;justify-content:center;width:43px;height:43px;border-radius:50%;background:#27362f;border:2px solid #a68350;color:#d5c4a5;font-size:20px;font-weight:700}
    .ep-rail .on{background:#ffbd51;color:#283834;border-color:#ffcf7d;box-shadow:0 0 18px #ffae4840}
    #ov .tiles{top:1416px!important;left:80px!important;right:125px!important}
    #ov .tiles span{font-family:Inter,sans-serif!important;font-size:65px!important;font-weight:700!important;padding:15px 23px 18px!important;background:#24332de8!important;box-shadow:none!important;color:#fff0d1!important;border-radius:9px!important;text-shadow:none!important}
    #ov .tiles span.key{background:#efbd6a!important;color:#283834!important}
    #ov .band{top:1360px!important;background:linear-gradient(transparent,#211c1980,transparent)!important}
  `;
  document.head.appendChild(style);
  const chrome=document.createElement('div');
  chrome.id='episode-chrome';
  chrome.innerHTML=`<div class="ep-byline">@aiwithharshit</div><div class="ep-part">PART 1 / 9</div><div class="ep-title">MY AI REEL PIPELINE</div><div class="ep-state"></div><div class="ep-rail">${Array.from({length:8},(_,i)=>`<span>${i+1}</span>`).join('')}</div>`;
  document.getElementById('stage').appendChild(chrome);
}

function updateEpisodeChrome(t,c) {
  let index=0;
  let text='ONE IDEA → A FINISHED REEL';
  if(t>=c.research){index=0;text='01 / RESEARCH FILTERS CANDIDATES';}
  if(t>=c.brief){index=1;text='02 / AUDIENCE + PROMISE';}
  if(t>=c.script){index=2;text='03 / THE SCRIPT PRESS';}
  if(t>=c.question){index=2;text='OWNER APPROVAL REQUIRED';}
  if(t>=c.approve){index=2;text='APPROVED → READY FOR VOICE';}
  if(t>=c.clock){index=3;text='04 / VOICE + WORD TIMINGS';}
  if(t>=c.build){index=4;text='05 / THE SCENE PLAN';}
  if(t>=c.animation){index=5;text='06 / ANIMATION ASSEMBLY';}
  if(t>=c.rendered){index=6;text='RENDERED ≠ READY';}
  if(t>=c.fail){index=6;text='07 / THIS CUT NEEDS A FIX';}
  if(t>=c.review){index=6;text='REPAIR → RESCAN → EXPORT';}
  if(t>=c.fix){index=6;text='PASS / READY TO POST';}
  if(t>=c.posting){index=7;text='08 / LEARN FROM POSTED RESULTS';}
  if(t>=c.follow){index=0;text='NEXT: PART 2 / FINDING IDEAS';}
  document.querySelector('.ep-state').textContent=text;
  document.querySelectorAll('.ep-rail span').forEach((node,i)=>node.classList.toggle('on',i===index));
}

function cameraKeys(c) {
  const wide=[0,3.65,0];
  const research=[-1.65,1.25,.1];
  const brief=[1.65,1.25,.1];
  const script=[-1.45,3.15,.2];
  const voice=[1.65,3.15,.1];
  const review=[-1.65,6.72,.1];
  const feedback=[1.65,6.72,.1];
  return [
    {t:0,pos:[10.7,7.4,19.9],look:wide},
    {t:c.intake,pos:[-.8,6.4,17.8],look:wide},
    {t:c.research+.2,pos:[-2.7,2.15,5.9],look:research},
    {t:c.transfer,pos:[-1.2,2,5.5],look:research},
    {t:c.brief+.15,pos:[3.2,2,5.6],look:brief},
    {t:c.scriptTravel,pos:[2.2,1.9,5.2],look:brief},
    {t:c.script,pos:[-1.3,3.5,5.5],look:script},
    {t:c.question,pos:[-.7,3.6,5.1],look:script},
    {t:c.owner,pos:[-.1,3.9,4.8],look:[-1.15,3.13,.28]},
    {t:c.voice,pos:[-2.2,3.7,5.6],look:script},
    {t:c.clock+.1,pos:[2.8,3.65,5.8],look:voice},
    {t:c.plan,pos:[1.2,3.55,5.3],look:voice},
    {t:c.build,pos:[1.7,6.1,10.7],look:[0,4.95,0]},
    {t:c.animation+.2,pos:[2.6,5.6,5.8],look:[1.65,4.95,.1]},
    {t:c.rendered,pos:[2.0,5.5,5.4],look:[1.65,4.95,.1]},
    {t:c.video,pos:[-2.8,7.5,6.3],look:review},
    {t:c.fail,pos:[-1.3,7.35,5.7],look:review},
    {t:c.review,pos:[-.6,7.2,5.2],look:review},
    {t:c.fix,pos:[-2.3,7.7,5.8],look:review},
    {t:c.posting,pos:[-1.1,7.3,7.7],look:review},
    {t:c.results,pos:[3.0,7.6,6.1],look:feedback},
    {t:c.idea,pos:[4.0,7.3,7.4],look:feedback},
    {t:c.follow,pos:[7.3,6.8,17.3],look:wide},
    {t:c.finale,pos:[4.2,6.6,17.8],look:[0,3.4,.15]},
    {t:39,pos:[-1,6.3,18.1],look:[0,3.3,.2]}
  ];
}

function episodeCamera(state,t) {
  const keys=state.story.keys;
  let i=keys.findIndex((key,n)=>n<keys.length-1&&t>=key.t&&t<keys[n+1].t);
  if(i<0)i=keys.length-2;
  const a=keys[i],b=keys[i+1];
  const u=moving(t,a.t,b.t);
  const pos=lerp(a.pos,b.pos,u);
  const look=lerp(a.look,b.look,u);
  return {pos,look,focus:look,fov:36,ap:.00015,kick:[0,0,0]};
}

export function build(k,shot) {
  if(!k.factoryEpisode) {
    const cue=episodeCues(k);
    const state=makeFactory(k,shot.root,cue);
    buildEpisodeArtifacts(state);
    installEpisodeChrome();
    for(const t of [cue.intake,cue.question,cue.clock,cue.build,cue.rendered,cue.review,cue.follow]) k.sound(t,'whoosh',-23);
    k.sound(cue.filter,'click',-24);
    k.sound(cue.script,'type',-24);
    k.sound(cue.approve,'stamp',-21);
    k.sound(cue.fail,'thud',-23);
    k.sound(cue.fix,'click',-23);
    k.sound(cue.gift,'click',-24);
    k.factoryEpisode=state;
  }
  shot.factory=k.factoryEpisode;
}

export function frame(k,t,shot) {
  const state=shot.factory;
  if(state.root.parent!==shot.root)shot.root.add(state.root);
  animateMechanisms(state,t);
  animateDetails(state,t);
  animateStory(state,t);
  updateEpisodeChrome(t,state.cue);
}

export function view(k,t,shot) {
  return episodeCamera(shot.factory,t);
}

export {lights};
