
(() => {
  const N=1;
  const START=TL_CUTS[N];
  const FINISH=TL_CUTS[N+1];
  const T_WORK=wi(21);
  const T_WORKER=wi(27);
  const T_RENDER=wi(30);
  const T_APPROVAL=wi(35);
  cue(T_RENDER,'click',-12);
  cue(T_APPROVAL,'tick',-12);
  function renderWorkLabel(T,K,t) {
    TL.tag(T,K,t,'MY WORK',260,1120,300,false);
  }
  function renderJobLabel(T,K,t) {
    const y=1120+35*(1-pop(t-T_WORKER,2,.6));
    TL.tag(T,K,t,'REEL RENDER',760,y,330,true);
  }
  function renderApproval(T,K,t) {
    const a=P(t,T_APPROVAL,.5);
    K.save();
    T.save();
    K.globalAlpha*=a;
    T.globalAlpha*=a;
    TL.tag(T,K,t,'I APPROVE THE CUT',540,598,550,false);
    check(K,326,664,28,a,C.red,4);
    K.restore();
    T.restore();
  }
  function renderDesk(T,K,t) {
    TL.inspectDesk(T,K,t,{});
  }
  function renderMovingJob(T,K,t) {
    if(t<T_WORKER||t>T_RENDER+.8) return;
    const u=P(t,T_WORKER,T_RENDER-T_WORKER+.7);
    const x=lerp(470,635,u);
    const y=1020-Math.sin(u*Math.PI)*32;
    fillRR(K,x-25,y-18,50,36,5,C.red);
    text(K,'JOB',x,y+8,{font:F.mono,size:18,weight:700,color:C.paper});
  }
  SC.render={
    label:'02 / REELS ON THE WORKER',
    cam:t=>TL.cam(t,N),
    draw:(T,K,t)=>{
      TL.rail(T,K,t,N);
      TL.activity(T,K,t,1);
      renderDesk(T,K,t);
      renderWorkLabel(T,K,t);
      renderJobLabel(T,K,t);
      renderMovingJob(T,K,t);
      renderApproval(T,K,t);
    },
    guy:t=>TL.host(t,N,t<T_WORKER?[290,930]:t<T_APPROVAL?[790,930]:[540,598])
  };
})();
