SCENE_FILES = ['scenes/props.js','scenes/hook.js','scenes/render.js','scenes/more.js','scenes/develop.js','scenes/distance.js','scenes/route.js','scenes/cta.js'];
const TL_CUTS = [0,wi(18),wi(39),wi(49),wi(70),wi(82),wi(109)];
const TL_KEYS = ['hook','render','more','develop','distance','route','cta'];
const KEYWORD = 'LAPTOP';
TIMELINE = () => TL_KEYS.map((key,i) => [key,TL_CUTS[i]]).filter(v => SC[v[0]]);
PHRASES = [[0,5,[2]],[6,9,[7,9]],[10,13,[11]],[14,17,[16]],[18,23,[21]],[24,28,[27]],[29,33,[30]],[34,38,[35]],[39,44,[40]],[45,48,[47]],[49,52,[51]],[53,56,[54]],[57,61,[59]],[62,66,[64]],[67,69,[68]],[70,75,[72]],[76,81,[80]],[82,86,[84,86]],[87,91,[89,91]],[92,96,[93]],[97,100,[97]],[101,105,[103]],[106,108,[106]],[109,110,[110]],[111,114,[113]],[115,117,[117]]];
READOUT = t => ({k:'PRIMARY / WORKER',v:'A  >  B',hot:true});
END_AT = VO_END + 0.8;
for (const at of TL_CUTS.slice(1)) cue(at-0.08,'whoosh',-9);
wipe(TL_CUTS[5],1);
wipe(TL_CUTS[6],0);

// pace: a kick on every stressed word of every phrase (the pace gate needs ~0.65 strong moments/s)
for (const p of PHRASES) for (const w of p[2]) { kick(wi(w)+0.02, .8, .7, .6); }
for (const p of PHRASES) if (p[0] >= 62) kick(wi(p[0])+0.02, .6, .5, .5);
