
(() => {
  const S0=0;
  const S1=TL_CUTS[1];
  const T_TWO=wi(6);
  const T_ONE=wi(8);
  const T_CONTROL=wi(11);
  cue(T_TWO,'thud',-10);
  cue(T_CONTROL,'click',-11);
  kick(T_ONE,.3,.2,.65);
  function hookTitle(T,K,t) {
    TL.tag(T,K,t,'ONE WORKSPACE',540,598,440,true);
  }
  function hookMachines(T,K,t) {
    TL.inspectDesk(T,K,t,{});
  }
  function hookJob(T,K,t) {
    const start=wi(2);
    const amount=P(t,start,.7);
    K.save();
    T.save();
    K.globalAlpha*=amount;
    T.globalAlpha*=amount;
    TL.tag(T,K,t,'WORK',260,1120,220,false);
    K.restore();
    T.restore();
  }
  function hookWorkerJob(T,K,t) {
    const start=wi(7);
    const amount=P(t,start,.65);
    K.save();
    T.save();
    K.globalAlpha*=amount;
    T.globalAlpha*=amount;
    TL.tag(T,K,t,'CREATE',800,1120,240,true);
    K.restore();
    T.restore();
  }
  function hookControl(T,K,t) {
    if(t<T_CONTROL) return;
    const x=lerp(345,665,P(t,T_CONTROL,.8));
    cursor(K,x,1088,.8,0);
  }
  SC.hook={
    label:'01 / TWO LAPTOPS',
    noHeadline:t=>t<wi(1),
    top:(T,K,t)=>{
      if(t>=wi(1)) return;
      text(K,'TWO LAPTOPS',540,315,{font:F.anton,size:82,weight:800,color:C.ink});
      text(K,'ONE WORKSPACE',540,405,{font:F.anton,size:82,weight:800,color:C.red});
    },
    cam:t=>TL.cam(t,0),
    draw:(T,K,t)=>{
      TL.rail(T,K,t,0);
      TL.activity(T,K,t,0);
      hookTitle(T,K,t);
      hookMachines(T,K,t);
      hookJob(T,K,t);
      hookWorkerJob(T,K,t);
      hookControl(T,K,t);
    },
    guy:t=>TL.host(t,0,t<T_CONTROL?[300,900]:[790,900])
  };
  SC.props={
    label:'CUSTOM PROP SHEET',
    noHeadline:()=>true,
    guy:()=>null,
    draw:(T,K,t)=>{
      TL.place(T,K,280,690,.65,0,()=>TL.laptop(T,K,t,{role:'PRIMARY',content:TL.neural}));
      TL.place(T,K,790,690,.65,0,()=>TL.laptop(T,K,t,{role:'WORKER',active:true,content:TL.code}));
      TL.place(T,K,280,1130,.7,0,()=>TL.globe(T,K,t));
      TL.place(T,K,760,1110,.5,0,()=>TL.chat(T,K,t,{start:0}));
      TL.place(T,K,290,1610,.65,0,()=>TL.checklist(T,K,t));
      TL.place(T,K,790,1560,.7,0,()=>TL.film(T,K,t));
    }
  };
})();
