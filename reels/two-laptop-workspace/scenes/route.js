
(() => {
  const N=5;
  const START=TL_CUTS[N];
  const T_CONNECTED=wi(86);
  const T_CHAT=wi(89);
  const T_CODEX=wi(91);
  const T_TOOLS=wi(93);
  const T_JOBS=wi(97);
  const T_MANAGE=wi(103);
  cue(T_CHAT,'type',-14);
  cue(T_TOOLS,'click',-12);
  cue(T_JOBS,'pop',-13);
  function routeChat(T,K,t) {
    TL.place(T,K,540,763,.98,0,()=>TL.chat(T,K,t,{start:T_CHAT}));
  }
  function routePrimary(T,K,t) {
    TL.place(T,K,275,1160,.59,-1,()=>TL.laptop(T,K,t,{role:'PRIMARY',content:TL.neural}));
  }
  function routeWorker(T,K,t) {
    TL.place(T,K,805,1160,.59,1,()=>TL.laptop(T,K,t,{role:'WORKER',active:true,content:TL.code}));
  }
  function routeCables(T,K,t) {
    TL.ribbon(T,K,t,295,892,275,1045,{hot:false,bend:0});
    TL.ribbon(T,K,t,785,892,805,1045,{hot:true,bend:0});
  }
  function routeOnline(T,K,t) {
    if(t<T_CONNECTED) return;
    TL.tag(T,K,t,'BOTH ONLINE',540,987,360,false);
  }
  function routeJobTicket(T,K,t) {
    if(t<T_JOBS) return;
    const u=P(t,T_JOBS,.9);
    const x=lerp(785,805,u);
    const y=lerp(905,1025,u);
    fillRR(K,x-29,y-18,58,36,5,C.red);
    text(K,'JOB',x,y+9,{font:F.mono,size:21,weight:700,color:C.paper});
  }
  function routeControlLabel(T,K,t) {
    if(t<T_MANAGE) return;
    TL.tag(T,K,t,'CONTROL BOTH',350,1360,440,true);
  }
  SC.route={
    label:'06 / SEND THE JOB TO THE RIGHT LAPTOP',
    cam:t=>TL.cam(t,N),
    draw:(T,K,t)=>{
      TL.rail(T,K,t,N);
      routeCables(T,K,t);
      routePrimary(T,K,t);
      routeWorker(T,K,t);
      routeChat(T,K,t);
      routeOnline(T,K,t);
      routeJobTicket(T,K,t);
      routeControlLabel(T,K,t);
    },
    guy:t=>TL.host(t,N,t<T_JOBS?[540,763]:[805,1160])
  };
})();
