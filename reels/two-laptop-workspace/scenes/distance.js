
(() => {
  const N=4;
  const START=TL_CUTS[N];
  const T_LAPTOPS=wi(72);
  const T_PLACE=wi(81);
  function distanceGlobe(T,K,t) {
    const a=P(t,START,.65);
    TL.place(T,K,540,875,.77*a,Math.sin(t*.6)*1.2,()=>TL.globe(T,K,t));
  }
  function distanceLeft(T,K,t) {
    const u=P(t,START,.6,E.inOutCubic);
    const x=lerp(290,270,u);
    const y=lerp(930,1220,u);
    const s=lerp(.79,.55,u);
    TL.place(T,K,x,y,s,-2,()=>TL.laptop(T,K,t,{role:'PRIMARY',content:TL.neural}));
  }
  function distanceRight(T,K,t) {
    const u=P(t,START,.6,E.inOutCubic);
    const x=lerp(790,800,u);
    const y=lerp(930,1220,u);
    const s=lerp(.79,.55,u);
    TL.place(T,K,x,y,s,2,()=>TL.laptop(T,K,t,{role:'WORKER',active:true,content:TL.code}));
  }
  function distanceConnections(T,K,t) {
    if(t<START+.45) return;
    TL.ribbon(T,K,t,270,1110,452,835,{hot:false,bend:10});
    TL.ribbon(T,K,t,636,911,800,1110,{hot:true,bend:10});
  }
  function distanceLabel(T,K,t) {
    TL.tag(T,K,t,'DIFFERENT PLACES',540,620,530,false);
  }
  SC.distance={
    label:'05 / LOCATION IS NOT THE DESK',
    cam:t=>TL.cam(t,N),
    draw:(T,K,t)=>{
      TL.rail(T,K,t,N);
      distanceGlobe(T,K,t);
      distanceConnections(T,K,t);
      distanceLeft(T,K,t);
      distanceRight(T,K,t);
      distanceLabel(T,K,t);
    },
    guy:t=>TL.host(t,N,[540,860])
  };
})();
