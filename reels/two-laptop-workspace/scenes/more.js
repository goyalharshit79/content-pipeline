
(() => {
  const N=2;
  const START=TL_CUTS[N];
  const T_VIDEO=wi(40);
  const T_ONE=wi(43);
  const T_SECOND=wi(47);
  cue(T_ONE,'click',-12);
  function moreDesk(T,K,t) {
    TL.inspectDesk(T,K,t,{b:t<T_ONE?TL.film:TL.code});
  }
  function moreTaskTabs(T,K,t) {
    TL.tag(T,K,t,'VIDEO',300,598,230,t<T_ONE);
    TL.tag(T,K,t,'CODE',760,598,230,t>=T_ONE);
    const u=P(t,T_ONE,.55);
    const x=lerp(300,760,u);
    line(K,x-75,714,x+75,714,C.red,5);
  }
  function moreQuestion(T,K,t) {
    TL.tag(T,K,t,'SAME WORKER',540,1120,430,false);
  }
  function moreRouting(T,K,t) {
    if(t<T_ONE) return;
    const amount=P(t,T_ONE,.5);
    arrow(K,470,760,645,817,amount,{bend:-60,lw:4,col:C.red});
  }
  SC.more={
    label:'03 / MORE THAN VIDEO',
    cam:t=>TL.cam(t,N),
    draw:(T,K,t)=>{
      TL.rail(T,K,t,N);
      TL.activity(T,K,t,2);
      moreDesk(T,K,t);
      moreTaskTabs(T,K,t);
      moreQuestion(T,K,t);
      moreRouting(T,K,t);
    },
    guy:t=>TL.host(t,N,t<T_ONE?[300,598]:[790,930])
  };
})();
