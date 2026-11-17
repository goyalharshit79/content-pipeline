import * as THREE from 'three';

const TAU = Math.PI * 2;
const fraction = x => ((x % 1) + 1) % 1;
const clamp = x => Math.max(0, Math.min(1, x));
const ease = x => { const u=clamp(x); return u*u*(3-2*u); };

// Local coordinates: machine deck y=0; inlet and outlet are x=+/-0.94,y=0.51.
// Every station exposes the material it transforms and its moving mechanism.
function fixture(h, parent, p, name, index) {
  const g=h.group(parent);
  h.rounded(g,1.87,.12,1.13,p.dark,0,.07,0,.035);
  h.rounded(g,1.83,.025,1.08,p.brass,0,.143,0,.014);
  for (const x of [-.77,.77]) {
    h.rounded(g,.12,.13,.9,p.copper,x,.02,0,.02);
  }
  h.label(g,name,1.25,.16,0,.12,.577);
  h.rounded(g,.46,.24,.06,p.brass,0,1.36,-.35,.04);
  h.label(g,String(index+1).padStart(2,'0'),.39,.18,0,1.36,-.313);
  return g;
}

function upright(h,g,p,x,height=1.13,z=-.35) {
  h.rounded(g,.09,height,.1,p.teal,x,.15+height/2,z,.022);
  h.rounded(g,.13,.06,.16,p.brass,x,.18,z,.012);
  for(const y of [.32,.72,1.1]) h.bolt(g,x,y,z+.065,p);
}

function conveyor(h,g,p,x,y,z,length=.95,width=.48) {
  const body=h.group(g,x,y,z);
  h.rounded(body,length,.065,width,p.teal,0,0,0,.025);
  const rollers=[];
  for(let i=0;i<9;i++) {
    const roller=h.cylinder(body,.035,width-.04,p.steel,-length/2+.065+i*(length-.13)/8,.06,0);
    roller.rotation.x=Math.PI/2;
    rollers.push(roller);
  }
  for(const s of [-1,1]) h.rounded(body,length,.06,.035,p.brass,0,.09,s*width*.5,.01);
  return {root:body,rollers,length};
}

function card(h,parent,p,w=.3,height=.38,type='source') {
  const g=h.group(parent);
  h.rounded(g,w,height,.018,p.paper,0,0,0,.015);
  if(type==='scene') {
    h.rounded(g,w*.8,height*.63,.012,p.teal,0,.025,.016,.015);
    const sun=h.sphere(g,.035,p.brass,-w*.2,height*.18,.036);
    const mountain=h.mesh(g,new THREE.ConeGeometry(w*.3,height*.32,3),p.copper,w*.14,0,.04);
    mountain.rotation.z=.12;
  } else {
    for(let i=0;i<4;i++) h.rounded(g,w*(i===0?.65:.77),.013,.008,i===0?p.copper:p.teal,0,height*.3-i*height*.16,.016,.004);
  }
  return g;
}

function driveWheel(h,g,p,x,y,z,r=.17) {
  const w=h.wheel(g,x,y,z,r,p);
  const pin=h.sphere(w,.025,p.steel,r*.6,0,.11);
  return w;
}

function machinePort(h,g,p,x) {
  h.flange(g,x,.51,0,p,Math.PI/2);
  const pulse=h.ring(g,.125,.016,p.glow.clone(),x,.51,0);
  pulse.rotation.y=Math.PI/2;
  return pulse;
}

function piston(h,g,p,x,y,z,stroke=.2) {
  const root=h.group(g,x,y,z);
  h.cylinder(root,.075,.26,p.teal,0,.16,0);
  h.cylinder(root,.083,.035,p.brass,0,.3,0);
  const shaft=h.group(root,0,-.03,0);
  h.cylinder(shaft,.025,.29,p.steel,0,.03,0);
  h.rounded(shaft,.19,.045,.16,p.copper,0,-.13,0,.015);
  return {shaft,stroke};
}

function research(h,parent,p,state) {
  const g=fixture(h,parent,p,'RESEARCH / SORT',0);
  const d={kind:'research',cards:[],reject:[],pistons:[],wheels:[]};
  upright(h,g,p,-.72);
  upright(h,g,p,.72);
  h.rounded(g,1.56,.1,.14,p.copper,0,1.23,-.35,.03);
  // A powered intake line, a rotating evidence drum and a physical reject chute.
  d.belt=conveyor(h,g,p,0,.33,.22,1.65,.49);
  const drum=h.group(g,0,.74,.05);
  const cage=h.cylinder(drum,.31,.55,p.glass,0,0,0);
  cage.rotation.x=Math.PI/2;
  for(const z of [-.3,.3]) h.ring(drum,.31,.026,p.brass,0,0,z);
  for(let i=0;i<8;i++) {
    const a=i*TAU/8;
    h.rodBetween(drum,[Math.cos(a)*.3,Math.sin(a)*.3,-.29],[Math.cos(a)*.3,Math.sin(a)*.3,.29],.012,p.copper);
  }
  d.drum=drum;
  for(let i=0;i<5;i++) {
    const item=card(h,g,p,.2,.27);
    item.rotation.x=-.35;
    d.cards.push(item);
  }
  h.label(g,'SOURCES',.62,.13,-.49,1.12,-.25);
  h.label(g,'EVIDENCE',.65,.13,.45,1.12,-.25);
  // Discarded candidates fall into a separate tray, never masquerade as evidence.
  const chute=h.rounded(g,.32,.05,.6,p.copper,-.62,.26,-.22,.025);
  chute.rotation.x=.45;
  h.rounded(g,.45,.12,.34,p.dark,-.62,.19,-.4,.035);
  const rejected=card(h,g,p,.17,.22);
  d.reject.push(rejected);
  d.wheels.push(driveWheel(h,g,p,.77,.8,.3,.2));
  d.pistons.push(piston(h,g,p,-.55,.72,-.1,.12));
  state.details.push(d);
  return g;
}

function brief(h,parent,p,state) {
  const g=fixture(h,parent,p,'BRIEF / ASSEMBLE',1);
  const d={kind:'brief',cards:[],pistons:[],wheels:[]};
  // Three evidence trays feed a binder. The visible output is one bounded brief.
  for(let i=0;i<3;i++) {
    const tray=h.group(g,(i-1)*.48,.54,-.06);
    h.rounded(tray,.41,.08,.56,p.teal,0,0,0,.025);
    const input=card(h,tray,p,.27,.33);
    input.position.set(0,.22,.07);
    input.rotation.x=-.22;
    d.cards.push(input);
    h.label(tray,['AUDIENCE','PROMISE','SOURCES'][i],.4,.09,0,.04,.295);
  }
  upright(h,g,p,-.77,1.06);
  upright(h,g,p,.77,1.06);
  h.rounded(g,1.65,.12,.35,p.cream,0,1.2,-.18,.05);
  for(const x of [-.58,.58]) d.pistons.push(piston(h,g,p,x,.82,-.03,.2));
  d.binder=h.rounded(g,1.08,.07,.42,p.copper,0,.78,.04,.025);
  d.output=card(h,g,p,.5,.37);
  d.output.position.set(0,.35,.41);
  d.output.rotation.x=-.45;
  d.wheels.push(driveWheel(h,g,p,.83,.86,.17,.16));
  state.details.push(d);
  return g;
}

function voice(h,parent,p,state) {
  const g=fixture(h,parent,p,'VOICE / WORD CLOCK',3);
  const d={kind:'voice',membranes:[],ticks:[],wheels:[]};
  // Acoustic resonator: the voice is a moving membrane and the output is timed words.
  upright(h,g,p,-.73,1.05,-.34);
  upright(h,g,p,.73,1.05,-.34);
  h.rounded(g,1.57,.13,.2,p.teal,0,1.2,-.32,.035);
  const shell=h.cylinder(g,.32,1.19,p.glass,0,.75,.04);
  shell.rotation.z=Math.PI/2;
  for(const x of [-.61,.61]) {
    const cap=h.cylinder(g,.35,.085,p.copper,x,.75,.04);
    cap.rotation.z=Math.PI/2;
    const collar=h.ring(g,.29,.025,p.brass,x,.75,.04);
    collar.rotation.y=Math.PI/2;
  }
  for(let i=0;i<7;i++) {
    const disc=h.ring(g,.22,.013,i%2?p.brass:p.teal,-.45+i*.15,.75,.04);
    disc.rotation.y=Math.PI/2;
    d.membranes.push(disc);
  }
  const curve=new THREE.CatmullRomCurve3(Array.from({length:60},(_,i)=>new THREE.Vector3(-.53+i*.018,.75+Math.sin(i*.55)*.12,.23)));
  d.wave=h.mesh(g,new THREE.TubeGeometry(curve,100,.014,6,false),p.glow);
  d.output=conveyor(h,g,p,0,.23,.38,1.4,.29);
  for(let i=0;i<6;i++) {
    const tick=h.rounded(g,.13,.09,.07,p.paper,0,.35,.4,.016);
    d.ticks.push(tick);
  }
  h.label(g,'WORDS + TIME',.9,.12,0,1.11,.15);
  d.wheels.push(driveWheel(h,g,p,-.75,.48,.35,.14));
  state.details.push(d);
  return g;
}

function design(h,parent,p,state) {
  const g=fixture(h,parent,p,'DESIGN / SHOT PLAN',4);
  const d={kind:'design',cards:[],wheels:[]};
  // A drawing gantry works over portrait storyboard cards, with a shared-prop rack.
  upright(h,g,p,-.76,1.02,-.32);
  upright(h,g,p,.76,1.02,-.32);
  h.rounded(g,1.58,.08,.12,p.steel,0,1.15,-.2,.02);
  const tabletop=h.group(g,0,.53,.1);
  tabletop.rotation.x=-.18;
  h.rounded(tabletop,1.47,.06,.72,p.teal,0,0,0,.025);
  for(let i=0;i<3;i++) {
    const frame=card(h,g,p,.35,.49,'scene');
    frame.position.set((i-1)*.46,.78,.24);
    frame.rotation.x=-.22;
    d.cards.push(frame);
  }
  d.carriage=h.group(g,0,1.13,-.15);
  h.rounded(d.carriage,.2,.15,.23,p.copper,0,0,0,.025);
  d.stylus=h.group(d.carriage,0,-.17,.12);
  h.cylinder(d.stylus,.018,.28,p.brass,0,0,0);
  h.mesh(d.stylus,new THREE.ConeGeometry(.022,.07,12),p.dark,0,-.16,0);
  const wheel=driveWheel(h,g,p,.81,1.11,-.12,.1);
  d.wheels.push(wheel);
  for(let i=0;i<3;i++) h.sphere(g,.045,[p.copper,p.teal,p.paper][i],-.58+i*.14,.25,.36);
  h.label(g,'SHARED PROPS',.72,.1,-.25,.22,.45);
  state.details.push(d);
  return g;
}

function animation(h,parent,p,state) {
  const g=fixture(h,parent,p,'ANIMATION / BUILD',5);
  const d={kind:'animation',cards:[],reels:[],wheels:[]};
  // Film transport, frame-by-frame assembly and a mechanical scene placer.
  upright(h,g,p,-.76,1.04,-.35);
  upright(h,g,p,.76,1.04,-.35);
  d.belt=conveyor(h,g,p,0,.3,.2,1.59,.58);
  for(const x of [-.49,.49]) d.reels.push(h.filmReel(g,x,1.08,-.02,p));
  h.rodBetween(g,[-.49,.93,-.01],[.49,.93,-.01],.027,p.dark);
  for(let i=0;i<8;i++) h.rounded(g,.055,.035,.015,p.paper,-.43+i*.12,.93,.02,.005);
  for(let i=0;i<3;i++) {
    const f=card(h,g,p,.28,.4,'scene');
    d.cards.push(f);
  }
  d.arm=h.group(g,.67,.46,-.23);
  h.cylinder(d.arm,.1,.16,p.copper,0,0,0);
  const upper=h.group(d.arm,0,.08,0);
  upper.rotation.z=.65;
  h.rounded(upper,.08,.45,.1,p.teal,0,.2,0,.025);
  h.sphere(upper,.075,p.brass,0,.43,0);
  const fore=h.group(upper,0,.43,0);
  fore.rotation.z=-1.2;
  h.rounded(fore,.07,.34,.08,p.steel,0,.15,0,.015);
  for(const x of [-.05,.05]) h.rounded(fore,.025,.12,.04,p.copper,x,.36,0,.006);
  d.upper=upper;
  d.fore=fore;
  h.label(g,'FRAME ASSEMBLY',1.0,.11,0,.21,.52);
  state.details.push(d);
  return g;
}

function review(h,parent,p,state) {
  const g=fixture(h,parent,p,'REVIEW / EXPORT',6);
  const d={kind:'review',cards:[],wheels:[]};
  // A scanner portal, a physical reject fork and a finished video at the output.
  d.belt=conveyor(h,g,p,0,.28,.12,1.72,.62);
  for(const x of [-.46,.46]) h.rounded(g,.13,.82,.22,p.teal,x,.71,-.05,.04);
  h.rounded(g,1.03,.16,.3,p.cream,0,1.14,-.05,.05);
  h.label(g,'QUALITY GATE',.8,.12,0,1.14,.11);
  const scanMat=new THREE.MeshBasicMaterial({color:0x78dfbf,transparent:true,opacity:.24,side:THREE.DoubleSide,depthWrite:false});
  d.scan=h.mesh(g,new THREE.PlaneGeometry(.78,.65),scanMat,0,.73,.12);
  d.scanEdge=h.rounded(g,.78,.018,.02,p.glow.clone(),0,.74,.14,.006);
  d.output=card(h,g,p,.26,.43,'scene');
  d.output.position.set(.65,.58,.28);
  const reel=card(h,g,p,.26,.43,'scene');
  d.cards.push(reel);
  d.diverter=h.group(g,.49,.4,.18);
  h.rounded(d.diverter,.4,.075,.075,p.copper,.13,0,0,.02);
  const returnPipe=h.pipe(g,[[.63,.48,-.2],[.9,.75,-.4],[.25,1.05,-.52],[-.7,.6,-.4]],p,true);
  d.returnCurve=returnPipe;
  d.repair=h.sphere(g,.05,p.glow.clone(),0,0,0);
  d.signal=h.sphere(g,.052,p.green.clone(),.36,1.28,.02);
  h.label(g,'FIX',.24,.1,-.67,.9,-.24);
  h.label(g,'MP4',.26,.1,.7,.26,.46);
  state.details.push(d);
  return g;
}

function feedback(h,parent,p,state) {
  const g=fixture(h,parent,p,'INSIGHTS / FEEDBACK',7);
  const d={kind:'feedback',wheels:[],bars:[]};
  // A mechanical plotter maps watch-time observations back into the next brief.
  upright(h,g,p,-.73,1.08,-.35);
  upright(h,g,p,.73,1.08,-.35);
  h.rounded(g,1.57,.12,.15,p.copper,0,1.23,-.33,.035);
  const board=h.group(g,0,.73,.03);
  board.rotation.x=-.14;
  h.rounded(board,1.25,.74,.045,p.paper,0,0,0,.035);
  for(let i=0;i<5;i++) h.rounded(board,1.08,.008,.008,p.brass,0,-.24+i*.12,.03,.002);
  for(let i=0;i<6;i++) h.rounded(board,.008,.59,.008,p.brass,-.5+i*.2,0,.03,.002);
  const points=Array.from({length:18},(_,i)=>[-.5+i/17, .22-Math.pow(i/17,.65)*.4,.05]);
  const curve=new THREE.CatmullRomCurve3(points.map(a=>new THREE.Vector3(...a)));
  h.mesh(board,new THREE.TubeGeometry(curve,44,.014,6,false),p.teal);
  d.plotter=h.group(board,-.4,.1,.07);
  h.rounded(d.plotter,.07,.58,.035,p.copper,0,0,0,.01);
  h.sphere(d.plotter,.034,p.teal,0,-.13,.04);
  for(const x of [-.72,.72]) d.wheels.push(driveWheel(h,g,p,x,.54,.19,.17));
  h.label(g,'WATCH TIME',.83,.11,0,1.15,.04);
  h.label(g,'NEXT BRIEF',.81,.11,0,.25,.36);
  state.details.push(d);
  return g;
}

export function buildMachine(index,h,parent,p,state) {
  const builders={0:research,1:brief,3:voice,4:design,5:animation,6:review,7:feedback};
  const g=builders[index](h,parent,p,state);
  const d=state.details.at(-1);
  d.index=index;
  d.ports=[machinePort(h,g,p,-.94),machinePort(h,g,p,.94)];
  return g;
}

export function detailPress(h,g,p,state) {
  const d={kind:'press',index:2,ports:[],wheels:[],pistons:[]};
  // Exposed flywheel, connecting rod, paired pneumatic rams and a feed spool.
  for(const x of [-.52,.52]) d.pistons.push(piston(h,g,p,x,.94,.47,.17));
  d.platen=h.rounded(g,1.07,.06,.25,p.copper,0,.8,-.03,.015);
  const spool=h.cylinder(g,.16,.95,p.paper,0,1.06,-.16);
  spool.rotation.z=Math.PI/2;
  d.spool=spool;
  for(const x of [-.5,.5]) {
    const end=h.cylinder(g,.185,.035,p.brass,x,1.06,-.16);
    end.rotation.z=Math.PI/2;
  }
  d.motor=driveWheel(h,g,p,.92,.75,-.13,.24);
  d.crank=h.group(g,.92,.75,.17);
  h.rounded(d.crank,.045,.44,.035,p.steel,0,-.19,0,.012);
  h.sphere(d.crank,.035,p.brass,0,.02,.02);
  d.output=card(h,g,p,.23,.32);
  d.output.position.set(.75,.42,.52);
  d.output.visible=false;
  d.ports=[machinePort(h,g,p,-.94),machinePort(h,g,p,1.25)];
  state.details.push(d);
}

function flowPhase(t,index) {
  return fraction(t/2.8-index*.23);
}

function driveDetails(d,t,approve) {
  // Incoming pipe packets arrive at phase wraps. The machine answers that arrival.
  const phase=fraction(flowPhase(t,d.index-1)*3);
  const stroke=Math.pow(Math.sin(phase*Math.PI),2);
  const pulse=Math.pow(1-phase,5);
  const cycle=t*2.2-d.index*.48;
  (d.ports||[]).forEach((port,i)=> {
    port.material.emissiveIntensity=.25+(i?stroke:pulse)*1.5;
    port.scale.setScalar(1+.08*(i?stroke:pulse));
  });
  (d.wheels||[]).forEach((g,i)=>{g.rotation.z=cycle*(i%2?-1:1);});
  (d.pistons||[]).forEach((v)=>{v.shaft.position.y=-.03-stroke*v.stroke;});
  for(const roller of d.belt?.rollers||[]) roller.rotation.set(Math.PI/2,t*3,0,'XYZ');
  if(d.kind==='research') {
    d.drum.rotation.z=-cycle*.5;
    d.cards.forEach((g,i)=>{
      const u=fraction(t*.37+i/5);
      g.position.set(-.8+u*1.6,.58+.015*Math.sin(cycle+i),.4);
      g.scale.setScalar(u>.78?.78:1);
    });
    const r=fraction(t*.48);
    d.reject[0].position.set(-.64,.78-r*.5,-.17-r*.25);
    d.reject[0].rotation.z=-r*.5;
  }
  if(d.kind==='brief') {
    d.binder.position.y=.86-stroke*.19;
    d.cards.forEach((g,i)=>{
      g.position.y=.24+.025*Math.sin(cycle+i);
      g.rotation.z=.04*Math.sin(cycle+i);
    });
    d.output.position.x=-.55+fraction(t*.34)*1.12;
    d.output.rotation.z=.03*Math.sin(cycle);
  }
  if(d.kind==='voice') {
    d.membranes.forEach((g,i)=>{
      g.scale.setScalar(.82+.18*Math.sin(cycle*2+i*.7));
      g.position.x=-.45+i*.15+.018*Math.sin(cycle*3+i);
    });
    d.wave.scale.y=1+.08*Math.sin(cycle*2);
    d.ticks.forEach((g,i)=>{
      g.position.x=-.65+fraction(t*.4+i/6)*1.3;
      g.scale.y=.7+.3*Math.sin(cycle+i);
    });
  }
  if(d.kind==='design') {
    d.carriage.position.x=.58*Math.sin(cycle*.8);
    d.stylus.position.y=-.17+.04*Math.sin(cycle*2);
    d.cards.forEach((g,i)=>{g.rotation.y=.035*Math.sin(cycle+i);});
  }
  if(d.kind==='animation') {
    d.reels.forEach((g,i)=>{g.rotation.z=-cycle*(i?1.1:1);});
    d.cards.forEach((g,i)=>{
      g.position.set(-.66+fraction(t*.34+i/3)*1.32,.58,.32);
      g.rotation.x=-.14;
    });
    d.upper.rotation.z=.65+.2*Math.sin(cycle);
    d.fore.rotation.z=-1.2+.22*Math.cos(cycle);
  }
  if(d.kind==='review') {
    const u=fraction(t*.32);
    d.cards[0].position.set(-.67+u*1.34,.61,.28);
    d.scanEdge.position.y=.48+fraction(t*.65)*.58;
    d.scan.material.opacity=.1+.1*stroke;
    d.diverter.rotation.y=.5*Math.sin(cycle);
    d.repair.position.copy(d.returnCurve.getPointAt(fraction(t*.34)));
    d.output.position.x=.68+.05*Math.sin(cycle);
    d.signal.material.emissive.setHex(0x72c184);
    d.signal.material.emissiveIntensity=.3+pulse;
  }
  if(d.kind==='feedback') {
    d.plotter.position.x=-.5+fraction(t*.22);
    d.plotter.position.y=.04+.08*Math.sin(cycle*.5);
  }
  if(d.kind==='press') {
    d.motor.rotation.z=-cycle*1.1;
    d.crank.rotation.z=.12*Math.sin(cycle);
    d.crank.position.y=.74+.08*Math.cos(cycle);
    d.platen.position.y=.85-stroke*.14;
    d.spool.rotation.set(0,t*1.2,Math.PI/2,'ZYX');
    const u=ease((t-approve-.2)/1.4);
    d.output.visible=t>=approve+.2;
    d.output.position.set(.57+u*.6,.42,.52);
    d.output.scale.setScalar(.8+.2*u);
  }
}

export function animateDetails(state,t) {
  for(const d of state.details) driveDetails(d,t,state.cue.approve);
  for(const flow of state.flows) {
    const u=fraction(t/2.8-flow.index*.23+flow.offset);
    flow.root.position.copy(flow.curve.getPointAt(u));
    const tangent=flow.curve.getTangentAt(u);
    flow.root.quaternion.setFromUnitVectors(new THREE.Vector3(1,0,0),tangent);
    flow.root.scale.setScalar(.9+.07*Math.sin(t*6+flow.offset));
  }
}

export function addFlows(h,state) {
  const p=state.p;
  state.flows=[];
  state.routes.forEach((curve,index)=>{
    for(let i=0;i<3;i++) {
      const root=h.group(state.root);
      const mat=new THREE.MeshStandardMaterial({color:0xf19a16,emissive:0xe76b05,emissiveIntensity:.42,metalness:.24,roughness:.3});
      const body=h.mesh(root,new THREE.CapsuleGeometry(.078,.18,4,12),mat);
      body.rotation.z=Math.PI/2;
      for(let j=1;j<4;j++) {
        const trailMat=new THREE.MeshBasicMaterial({color:0xffcc78,transparent:true,opacity:.32/j,depthWrite:false});
        h.sphere(root,.043-j*.005,trailMat,-.08-j*.08,0,0);
      }
      state.flows.push({root,curve,index,offset:i/3});
    }
  });
  // A returning insight physically traverses the feedback line toward the intake.
  if(state.returnRoute) {
    for(let i=0;i<5;i++) {
      const root=h.group(state.root);
      const mat=p.glow.clone();
      mat.color.setHex(0x80cfac);
      mat.emissive.setHex(0x80cfac);
      mat.emissiveIntensity=.55;
      h.mesh(root,new THREE.CapsuleGeometry(.055,.1,4,10),mat).rotation.z=Math.PI/2;
      state.flows.push({root,curve:state.returnRoute,index:7,offset:i/5});
    }
  }
}
