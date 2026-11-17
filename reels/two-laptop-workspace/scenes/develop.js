
(() => {
  const N=3;
  const START=TL_CUTS[N];
  const T_TRAIN=wi(51);
  const T_NEURAL=wi(53);
  const T_AGENT=wi(59);
  const T_BUILD=wi(66);
  cue(T_TRAIN,'click',-12);
  cue(T_AGENT,'click',-12);
  kick(T_AGENT,.3,.15,.7);
  function developmentScreens(T,K,t) {
    TL.inspectDesk(T,K,t,{a:t<T_TRAIN?TL.work:TL.neural,b:TL.code});
  }
  function developmentTitle(T,K,t) {
    TL.tag(T,K,t,'TWO DIFFERENT JOBS',540,598,560,false);
  }
  function developmentTraining(T,K,t) {
    const a=P(t,T_TRAIN,.5);
    K.save();
    T.save();
    K.globalAlpha*=a;
    T.globalAlpha*=a;
    TL.tag(T,K,t,'TRAIN CNN',260,1120,310,t<T_AGENT);
    K.restore();
    T.restore();
  }
  function developmentProject(T,K,t) {
    const a=P(t,T_AGENT,.5);
    K.save();
    T.save();
    K.globalAlpha*=a;
    T.globalAlpha*=a;
    TL.tag(T,K,t,'BUILD MY APP',800,1120,340,true);
    K.restore();
    T.restore();
  }
  function developmentActivity(T,K,t) {
    if(t<T_NEURAL) return;
    const u=(t*.8)%1;
    for(let i=0;i<3;i++) {
      const y=1100+((u+i/3)%1)*32;
      circle(K,280,y,2,C.ink);
      if(t>=T_AGENT) circle(K,760,y,2,C.red);
    }
  }
  SC.develop={
    label:'04 / WORK + PERSONAL PROJECTS',
    cam:t=>TL.cam(t,N),
    draw:(T,K,t)=>{
      TL.rail(T,K,t,N);
      TL.activity(T,K,t,3);
      developmentScreens(T,K,t);
      developmentTitle(T,K,t);
      developmentTraining(T,K,t);
      developmentProject(T,K,t);
      developmentActivity(T,K,t);
    },
    guy:t=>TL.host(t,N,t<T_AGENT?[290,930]:[790,930])
  };
})();
