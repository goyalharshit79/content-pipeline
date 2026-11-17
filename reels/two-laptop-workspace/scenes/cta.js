
(() => {
  const N=6;
  const START=TL_CUTS[N];
  const T_KEYWORD=wi(110);
  const T_SHARE=wi(113);
  const T_CHECKLIST=wi(117);
  cue(T_KEYWORD,'type',-13);
  cue(T_SHARE,'click',-12);
  cue(T_CHECKLIST,'shimmer',-15);
  function ctaChecklist(T,K,t) {
    const y=903+18*(1-pop(t-START,2,.6));
    TL.place(T,K,540,y,.97,Math.sin(t*.65)*.6,()=>TL.checklist(T,K,t));
  }
  function ctaComposer(T,K,t) {
    const a=P(t,START,.45);
    const y=1270+35*(1-a);
    TL.place(T,K,540,y,.93,0,()=>TL.comment(T,K,t));
  }
  function ctaPosted(T,K,t) {
    if(t<T_SHARE) return;
    const u=P(t,T_SHARE,.4);
    circle(K,833,1270,19,C.red);
    check(K,833,1270,22,u,C.paper,3);
  }
  function ctaUnderline(T,K,t) {
    const amount=P(t,T_KEYWORD,.4);
    underline(K,284,1325,210,amount,C.red,5);
  }
  SC.cta={
    label:'07 / GET THE SETUP',
    cam:t=>TL.cam(t,N),
    draw:(T,K,t)=>{
      TL.rail(T,K,t,N);
      ctaChecklist(T,K,t);
      ctaComposer(T,K,t);
      ctaPosted(T,K,t);
      ctaUnderline(T,K,t);
    },
    guy:t=>TL.host(t,N,[450,1270])
  };
})();
