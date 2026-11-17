// Custom two-laptop artwork. Subparts are alpha-isolated for safe reuse.
function tlLidShadow(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  fillRR(T, -229, -169, 480, 302, 24, C.k45);
  line(K, -223, 132, 234, 132, C.ink, 5);
  K.restore();
  T.restore();
}
function tlLidShell(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  fillRR(T, -240, -182, 480, 300, 24, C.k20);
  strokeRR(K, -240, -182, 480, 300, 24, C.ink, 5);
  K.restore();
  T.restore();
}
function tlScreenGlass(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  fillRR(K, -224, -163, 448, 262, 13, C.paper);
  strokeRR(K, -224, -163, 448, 262, 13, C.ink, 3);
  K.restore();
  T.restore();
}
function tlCameraLens(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  circle(K, 0, -172, 3, C.ink);
  circle(K, 0, -172, 1, C.paper);
  K.restore();
  T.restore();
}
function tlWindowBar(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  fillRR(K, -223, -162, 446, 32, 9, C.k10);
  line(K, -224, -129, 224, -129, C.ink, 2);
  K.restore();
  T.restore();
}
function tlTrafficLights(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  for (let i = 0; i < 3; i++) {
    circle(K, -204 + i * 16, -147, 4, i === 0 ? C.red : C.k45);
  }
  line(K, -135, -147, -83, -147, C.k45, 3);
  K.restore();
  T.restore();
}
function tlMachineTitle(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  text(K, q.role || 'PRIMARY', 185, -138, {
    font: F.mono,
    size: 19,
    weight: 700,
    align: 'right',
    color: C.ink
  });
  K.restore();
  T.restore();
}
function tlDisplayInset(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  fillRR(K, -210, -115, 420, 198, 7, C.paper);
  line(K, -210, 84, 210, 84, C.k45, 2);
  K.restore();
  T.restore();
}
function tlDeckShadow(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  K.beginPath();
  K.moveTo(-244, 125);
  K.lineTo(-278, 173);
  K.lineTo(278, 173);
  K.lineTo(244, 125);
  K.closePath();
  K.fillStyle = C.ink;
  K.fill();
  K.restore();
  T.restore();
}
function tlKeyboardDeck(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  K.beginPath();
  K.moveTo(-240, 118);
  K.lineTo(-272, 162);
  K.lineTo(272, 162);
  K.lineTo(240, 118);
  K.closePath();
  K.fillStyle = C.k20;
  K.fill();
  K.lineWidth = 4;
  K.strokeStyle = C.ink;
  K.stroke();
  K.restore();
  T.restore();
}
function tlKeyRows(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 13; c++) {
      const x = -210 + c * 33 - r * 3;
      const y = 124 + r * 9;
      fillRR(K, x, y, 25, 5, 1, C.k60);
    }
  }
  K.restore();
  T.restore();
}
function tlTrackpad(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  fillRR(K, -44, 150, 88, 9, 3, C.k10);
  strokeRR(K, -44, 150, 88, 9, 3, C.k60, 1);
  K.restore();
  T.restore();
}
function tlHinge(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  line(K, -188, 118, 188, 118, C.ink, 7);
  line(K, -188, 120, 188, 120, C.k45, 2);
  K.restore();
  T.restore();
}
function tlPowerLED(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  const a = .55 + .45 * Math.sin(t * 3);
  K.globalAlpha *= a;
  circle(K, 243, 151, 3, q.active ? C.red : C.ink);
  K.globalAlpha /= a;
  K.restore();
  T.restore();
}
function tlLaptopBadge(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  fillRR(K, -88, 183, 176, 50, 5, q.active ? C.red : C.ink);
  text(K, q.role || 'PRIMARY', 0, 218, {
    font: F.voice,
    size: 35,
    weight: 700,
    color: C.paper
  });
  K.restore();
  T.restore();
}
function tlWorkSidebar(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  fillRR(K, -202, -104, 64, 178, 4, C.k10);
  for (let i = 0; i < 5; i++) {
    fillRR(K, -191, -88 + i * 30, 43, 7, 2, i === Math.floor(t) % 5 ? C.ink : C.k45);
  }
  K.restore();
  T.restore();
}
function tlWorkDocument(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  fillRR(K, -124, -104, 314, 178, 4, C.paper);
  for (let i = 0; i < 7; i++) {
    const w = [232, 184, 247, 156, 219, 238, 168][i];
    line(K, -108, -75 + i * 20, -108 + w, -75 + i * 20, i === 0 ? C.ink : C.k45, i === 0 ? 8 : 5);
  }
  K.restore();
  T.restore();
}
function tlWorkSelection(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  const row = Math.floor(t * .7) % 5;
  K.globalAlpha *= .14;
  fillRR(K, -115, -51 + row * 20, 235, 14, 2, C.red);
  K.restore();
  T.restore();
}
function tlWorkCursor(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  const x = 120 + Math.sin(t * .9) * 45;
  const y = -10 + Math.cos(t * .8) * 35;
  cursor(K, x, y, .5, P(t % 2, .1, .3));
  K.restore();
  T.restore();
}
function tlFilmFrame(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  fillRR(K, -200, -106, 400, 178, 8, C.k10);
  strokeRR(K, -200, -106, 400, 178, 8, C.ink, 2);
  K.restore();
  T.restore();
}
function tlFilmPreview(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  fillRR(K, -115, -94, 230, 113, 3, C.ink);
  const sweep = (t * 35) % 190;
  fillRR(K, -100 + sweep, -80, 18, 83, 2, C.k45);
  K.restore();
  T.restore();
}
function tlFilmPicture(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  const phase = .5 + .5 * Math.sin(t * 1.7);
  K.beginPath();
  K.moveTo(-82, -3);
  K.lineTo(-35, -65 + phase * 15);
  K.lineTo(8, -18);
  K.lineTo(55, -73);
  K.lineTo(91, -3);
  K.closePath();
  K.fillStyle = C.paper;
  K.fill();
  K.restore();
  T.restore();
}
function tlFilmSun(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  circle(K, 55 + Math.sin(t) * 5, -66, 12, C.red);
  line(K, -98, 10, 98, 10, C.k45, 2);
  K.restore();
  T.restore();
}
function tlFilmPerforationLeft(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  for (let i = 0; i < 5; i++) {
    fillRR(K, -190, -90 + i * 28, 12, 15, 2, C.ink);
  }
  K.restore();
  T.restore();
}
function tlFilmPerforationRight(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  for (let i = 0; i < 5; i++) {
    fillRR(K, 178, -90 + i * 28, 12, 15, 2, C.ink);
  }
  K.restore();
  T.restore();
}
function tlFilmTimeline(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  fillRR(K, -146, 35, 292, 22, 3, C.k45);
  for (let i = 0; i < 7; i++) {
    fillRR(K, -141 + i * 41, 39, 34, 14, 2, i % 2 ? C.paper : C.k20);
  }
  K.restore();
  T.restore();
}
function tlFilmPlayhead(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  const x = -140 + ((t * 32) % 280);
  line(K, x, 29, x, 61, C.red, 4);
  circle(K, x, 29, 4, C.red);
  K.restore();
  T.restore();
}
function tlFilmWaveform(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  for (let i = 0; i < 26; i++) {
    const h = 3 + 4 * Math.sin(i * 2.1 + t * 3);
    line(K, -140 + i * 11, 68 - h, -140 + i * 11, 68 + h, C.ink, 2);
  }
  K.restore();
  T.restore();
}
function tlFilmExportArrow(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  line(K, 145, -70, 145, -18, C.ink, 4);
  line(K, 131, -33, 145, -18, C.ink, 4);
  line(K, 159, -33, 145, -18, C.ink, 4);
  K.restore();
  T.restore();
}
function tlFilmRenderRing(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  K.beginPath();
  K.arc(145, -44, 25, t * 2, t * 2 + 4.5);
  K.strokeStyle = C.red;
  K.lineWidth = 4;
  K.stroke();
  K.restore();
  T.restore();
}
function tlFilmTimecode(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  text(K, 'REEL / RENDER', -160, -118, {
    font: F.mono,
    size: 19,
    weight: 700,
    align: 'left',
    color: C.ink
  });
  K.restore();
  T.restore();
}
function tlFilmProgressRail(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  fillRR(K, -160, 85, 320, 8, 4, C.k20);
  const amount = .2 + .65 * ((t * .12) % 1);
  fillRR(K, -160, 85, 320 * amount, 8, 4, C.red);
  K.restore();
  T.restore();
}
function tlFilmLiveIndicator(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  const radius = 3 + Math.sin(t * 3) * .6;
  circle(K, 173, -118, radius, C.red);
  text(K, 'LIVE', 160, -112, {font:F.mono,size:16,align:'right',color:C.ink});
  K.restore();
  T.restore();
}
function tlNeuralBoard(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  fillRR(K, -200, -107, 400, 186, 8, C.k10);
  line(K, -185, -75, 185, -75, C.k45, 1);
  K.restore();
  T.restore();
}
function tlNeuralHeading(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  text(K, 'CNN TRAINING', -181, -84, {
    font:F.mono,
    weight:700,
    size:21,
    align:'left',
    color:C.ink
  });
  K.restore();
  T.restore();
}
function tlNeuralInput(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      const hot = (r + c + Math.floor(t * 2)) % 5 === 0;
      fillRR(K, -178+c*10, -41+r*10, 8, 8, 1, hot ? C.ink : C.k30);
    }
  }
  K.restore();
  T.restore();
}
function tlNeuralInputEdges(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  for (let i=0;i<3;i++) {
    line(K,-122,-18,-70,-49+i*36,C.k45,2);
  }
  K.restore();
  T.restore();
}
function tlNeuralHiddenEdges(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  for (let i=0;i<3;i++) {
    for (let j=0;j<4;j++) {
      line(K,-63,-49+i*36,12,-57+j*27,C.k45,1.5);
    }
  }
  K.restore();
  T.restore();
}
function tlNeuralOutputEdges(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  for (let i=0;i<4;i++) {
    for (let j=0;j<2;j++) {
      line(K,20,-57+i*27,92,-28+j*46,C.k45,1.5);
    }
  }
  K.restore();
  T.restore();
}
function tlNeuralFirstLayer(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  for (let i=0;i<3;i++) {
    circle(K,-65,-49+i*36,9,C.paper,C.ink,2);
  }
  K.restore();
  T.restore();
}
function tlNeuralSecondLayer(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  for (let i=0;i<4;i++) {
    circle(K,16,-57+i*27,8,C.paper,C.ink,2);
  }
  K.restore();
  T.restore();
}
function tlNeuralOutputLayer(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  for (let i=0;i<2;i++) {
    circle(K,97,-28+i*46,11,C.paper,C.ink,2);
  }
  K.restore();
  T.restore();
}
function tlNeuralSignal(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  const u = (t * .85) % 1;
  const x = lerp(-120,98,u);
  const y = -20 + Math.sin(u*Math.PI*3)*22;
  circle(K,x,y,6,C.red);
  circle(K,x-9,y+2,3,C.red);
  K.restore();
  T.restore();
}
function tlNeuralLossAxes(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  line(K,125,-48,125,44,C.k45,2);
  line(K,125,44,184,44,C.k45,2);
  K.restore();
  T.restore();
}
function tlNeuralLossCurve(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  K.beginPath();
  for (let i=0;i<=20;i++) {
    const x=127+i*2.7;
    const y=-35+70*(1-Math.exp(-i*.14))+Math.sin(i*1.7+t)*3;
    if (i===0) K.moveTo(x,y); else K.lineTo(x,y);
  }
  K.strokeStyle=C.ink;
  K.lineWidth=3;
  K.stroke();
  K.restore();
  T.restore();
}
function tlNeuralBatchStrip(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  for (let i=0;i<15;i++) {
    const active=i===Math.floor(t*4)%15;
    fillRR(K,-178+i*23,61,17,7,2,active?C.red:C.k45);
  }
  K.restore();
  T.restore();
}
function tlNeuralActivity(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  const u=(t*1.5)%1;
  K.beginPath();
  K.arc(166,-86,9,u*TAU,u*TAU+4.8);
  K.lineWidth=3;
  K.strokeStyle=C.red;
  K.stroke();
  K.restore();
  T.restore();
}
function tlCodeBoard(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  fillRR(K,-200,-107,400,186,8,C.ink);
  strokeRR(K,-200,-107,400,186,8,C.ink,2);
  K.restore();
  T.restore();
}
function tlCodeHeader(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  fillRR(K,-199,-106,398,27,6,C.k20);
  text(K,'PERSONAL / BUILD',-181,-87,{font:F.mono,size:18,align:'left',color:C.ink});
  K.restore();
  T.restore();
}
function tlCodeFileTree(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  for(let i=0;i<7;i++) {
    const y=-60+i*17;
    fillRR(K,-188,y,7,7,1,C.k45);
    line(K,-176,y+3,-130+(i%3)*6,y+3,C.k30,3);
  }
  K.restore();
  T.restore();
}
function tlCodeGutter(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  line(K,-111,-73,-111,53,C.k45,1);
  for(let i=0;i<7;i++) {
    text(K,String(i+1),-119,-53+i*16,{font:F.mono,size:12,align:'right',color:C.k45});
  }
  K.restore();
  T.restore();
}
function tlCodeFunction(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  text(K,'function workspace() {',-99,-54,{
    font:F.mono,
    size:17,
    align:'left',
    color:C.paper
  });
  K.restore();
  T.restore();
}
function tlCodeDefinition(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  text(K,'const project = app();',-85,-35,{
    font:F.mono,
    size:16,
    align:'left',
    color:C.k20
  });
  K.restore();
  T.restore();
}
function tlCodeReturn(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  text(K,'return project.build();',-85,-16,{
    font:F.mono,
    size:16,
    align:'left',
    color:C.k20
  });
  K.restore();
  T.restore();
}
function tlCodeBrace(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  text(K,'}',-99,4,{
    font:F.mono,
    size:17,
    align:'left',
    color:C.paper
  });
  K.restore();
  T.restore();
}
function tlCodeActiveLine(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  K.globalAlpha*=.16;
  fillRR(K,-104,-45,286,18,2,C.paper);
  K.globalAlpha/=.16;
  K.restore();
  T.restore();
}
function tlCodeCaret(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  if(Math.sin(t*5)>-.2) {
    line(K,83,-29,83,-15,C.red,3);
  }
  K.restore();
  T.restore();
}
function tlCodeDiff(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  for(let i=0;i<3;i++) {
    text(K,'+',-99,28+i*13,{font:F.mono,size:14,color:C.red});
    line(K,-82,24+i*13,65+i*23,24+i*13,C.k45,3);
  }
  K.restore();
  T.restore();
}
function tlCodeTerminal(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  fillRR(K,-192,65,384,26,3,C.k60);
  text(K,'> agent working',-182,83,{font:F.mono,size:17,align:'left',color:C.paper});
  K.restore();
  T.restore();
}
function tlCodeSpinner(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  K.beginPath();
  K.arc(168,78,7,t*3,t*3+4.5);
  K.strokeStyle=C.paper;
  K.lineWidth=2;
  K.stroke();
  K.restore();
  T.restore();
}
function tlCodeBuildRail(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  const u=(t*.15)%1;
  fillRR(K,-192,96,384,4,1,C.k45);
  fillRR(K,-192,96,384*u,4,1,C.red);
  K.restore();
  T.restore();
}
function tlGlobeShadow(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  circle(T,12,13,240,C.k30);
  circle(T,0,0,240,C.k10);
  K.restore();
  T.restore();
}
function tlGlobeRim(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  circle(K,0,0,240,null,C.ink,4);
  circle(K,0,0,231,null,C.k45,1);
  K.restore();
  T.restore();
}
function tlGlobeEquator(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  K.beginPath();
  K.ellipse(0,0,240,65,0,0,TAU);
  K.strokeStyle=C.k45;
  K.lineWidth=2;
  K.stroke();
  K.restore();
  T.restore();
}
function tlGlobeMeridian(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  K.beginPath();
  K.ellipse(0,0,82,240,0,0,TAU);
  K.strokeStyle=C.k45;
  K.lineWidth=2;
  K.stroke();
  K.restore();
  T.restore();
}
function tlGlobeLatitudeNorth(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  K.beginPath();
  K.ellipse(0,-115,209,38,0,0,TAU);
  K.strokeStyle=C.k45;
  K.lineWidth=1.5;
  K.stroke();
  K.restore();
  T.restore();
}
function tlGlobeLatitudeSouth(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  K.beginPath();
  K.ellipse(0,115,209,38,0,0,TAU);
  K.strokeStyle=C.k45;
  K.lineWidth=1.5;
  K.stroke();
  K.restore();
  T.restore();
}
function tlGlobeCoastWest(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  K.beginPath();
  K.moveTo(-170,-80);
  K.lineTo(-130,-125);
  K.lineTo(-80,-100);
  K.lineTo(-62,-52);
  K.lineTo(-96,-10);
  K.lineTo(-80,50);
  K.lineTo(-112,110);
  K.lineTo(-139,64);
  K.lineTo(-146,8);
  K.closePath();
  K.fillStyle=C.k30;
  K.fill();
  K.restore();
  T.restore();
}
function tlGlobeCoastEast(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  K.beginPath();
  K.moveTo(12,-142);
  K.lineTo(74,-155);
  K.lineTo(145,-102);
  K.lineTo(178,-51);
  K.lineTo(130,-12);
  K.lineTo(88,-21);
  K.lineTo(45,20);
  K.lineTo(14,-12);
  K.lineTo(38,-72);
  K.closePath();
  K.fillStyle=C.k30;
  K.fill();
  K.restore();
  T.restore();
}
function tlGlobeCoastSouth(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  K.beginPath();
  K.moveTo(18,18);
  K.lineTo(74,37);
  K.lineTo(91,88);
  K.lineTo(50,143);
  K.lineTo(25,90);
  K.lineTo(4,53);
  K.closePath();
  K.fillStyle=C.k30;
  K.fill();
  K.restore();
  T.restore();
}
function tlGlobeIsland(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  K.beginPath();
  K.ellipse(144,123,39,20,-.3,0,TAU);
  K.fillStyle=C.k30;
  K.fill();
  K.restore();
  T.restore();
}
function tlGlobePinA(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  circle(K,-108,-53,14,C.ink);
  circle(K,-108,-53,5,C.paper);
  text(K,'A',-108,-77,{font:F.voice,size:40,weight:700,color:C.ink});
  K.restore();
  T.restore();
}
function tlGlobePinB(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  circle(K,125,47,14,C.red);
  circle(K,125,47,5,C.paper);
  text(K,'B',125,102,{font:F.voice,size:40,weight:700,color:C.ink});
  K.restore();
  T.restore();
}
function tlGlobeRoute(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  K.beginPath();
  K.moveTo(-108,-53);
  K.quadraticCurveTo(60,-230,125,47);
  K.strokeStyle=C.red;
  K.lineWidth=5;
  K.stroke();
  K.restore();
  T.restore();
}
function tlGlobePacket(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  const u=(t*.45)%1;
  const x=(1-u)*(1-u)*-108+2*(1-u)*u*60+u*u*125;
  const y=(1-u)*(1-u)*-53+2*(1-u)*u*-230+u*u*47;
  circle(K,x,y,8,C.paper,C.red,3);
  K.restore();
  T.restore();
}
function tlChatShell(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  card(T,K,-410,-125,820,250,{r:20,lw:4});
  line(K,-410,-65,410,-65,C.ink,2);
  K.restore();
  T.restore();
}
function tlChatHeading(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  text(K,'MY AI CONTROL DESK',-380,-85,{
    font:F.voice,
    size:35,
    weight:700,
    align:'left',
    color:C.ink
  });
  K.restore();
  T.restore();
}
function tlChatProviderOne(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  fillRR(K,-382,-40,210,48,6,C.k10);
  text(K,'ChatGPT',-277,-7,{font:F.grot,size:31,weight:700,color:C.ink});
  K.restore();
  T.restore();
}
function tlChatProviderTwo(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  fillRR(K,-157,-40,165,48,6,C.k10);
  text(K,'Codex',-74,-7,{font:F.grot,size:31,weight:700,color:C.ink});
  K.restore();
  T.restore();
}
function tlChatPromptField(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  fillRR(K,-382,26,660,63,9,C.paper);
  strokeRR(K,-382,26,660,63,9,C.k45,2);
  K.restore();
  T.restore();
}
function tlChatPromptText(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  const phrase='Send this job to B';
  const n=Math.floor(phrase.length*P(t,q.start||0,1));
  text(K,phrase.slice(0,n),-360,69,{font:F.mono,size:31,align:'left',color:C.ink});
  K.restore();
  T.restore();
}
function tlChatSendButton(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  fillRR(K,298,27,80,63,9,C.red);
  line(K,323,59,353,59,C.paper,4);
  line(K,341,47,353,59,C.paper,4);
  line(K,341,71,353,59,C.paper,4);
  K.restore();
  T.restore();
}
function tlChatToolConnector(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  line(K,120,-15,165,-15,C.ink,3);
  line(K,155,-24,165,-15,C.ink,3);
  line(K,155,-6,165,-15,C.ink,3);
  K.restore();
  T.restore();
}
function tlChatToolBox(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  fillRR(K,180,-41,198,48,6,C.ink);
  text(K,'REMOTE TOOLS',279,-8,{font:F.voice,size:25,weight:700,color:C.paper});
  K.restore();
  T.restore();
}
function tlChatStatus(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  circle(K,359,-92,5,C.red);
  text(K,'CONNECTED',340,-85,{font:F.mono,size:20,align:'right',color:C.ink});
  K.restore();
  T.restore();
}
function tlChatPromptCaret(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  if(Math.sin(t*5)>0) {
    const n=Math.floor(18*P(t,q.start||0,1));
    line(K,-360+n*18,44,-360+n*18,75,C.red,3);
  }
  K.restore();
  T.restore();
}
function tlChatToolPortA(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  circle(K,-250,127,12,C.paper,C.ink,3);
  text(K,'A',-250,133,{font:F.mono,size:16,color:C.ink});
  K.restore();
  T.restore();
}
function tlChatToolPortB(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  circle(K,250,127,12,C.red,C.ink,3);
  text(K,'B',250,133,{font:F.mono,size:16,color:C.paper});
  K.restore();
  T.restore();
}
function tlChatConfirmation(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  const amount=P(t,q.start||0,1);
  line(K,-100,110,-100+180*amount,110,C.k45,3);
  check(K,101,109,14,amount,C.ink,2);
  K.restore();
  T.restore();
}
function tlChecklistPaper(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  card(T,K,-365,-235,730,480,{r:17,lw:4});
  line(K,-290,-235,-290,245,C.red,2);
  K.restore();
  T.restore();
}
function tlChecklistTitle(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  text(K,'TWO-LAPTOP KIT',-255,-164,{
    font:F.voice,
    size:53,
    weight:700,
    align:'left',
    color:C.ink
  });
  K.restore();
  T.restore();
}
function tlChecklistSpine(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  for(let i=0;i<6;i++) {
    circle(K,-332,-190+i*76,7,C.k45);
    line(K,-372,-190+i*76,-333,-190+i*76,C.ink,3);
  }
  K.restore();
  T.restore();
}
function tlChecklistNetwork(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  strokeRR(K,-254,-108,37,37,6,C.ink,3);
  check(K,-235,-89,24,P(t,wi(109),.4),C.red,4);
  text(K,'PRIVATE CONNECTION',-194,-79,{
    font:F.voice,
    size:39,
    weight:600,
    align:'left',
    color:C.ink
  });
  K.restore();
  T.restore();
}
function tlChecklistAccess(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  strokeRR(K,-254,-24,37,37,6,C.ink,3);
  check(K,-235,-5,24,P(t,wi(110),.4),C.red,4);
  text(K,'REMOTE COMMANDS',-194,5,{
    font:F.voice,
    size:39,
    weight:600,
    align:'left',
    color:C.ink
  });
  K.restore();
  T.restore();
}
function tlChecklistOwnership(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  strokeRR(K,-254,60,37,37,6,C.ink,3);
  check(K,-235,79,24,P(t,wi(113),.4),C.red,4);
  text(K,'PROJECT MAP',-194,89,{
    font:F.voice,
    size:39,
    weight:600,
    align:'left',
    color:C.ink
  });
  K.restore();
  T.restore();
}
function tlChecklistJobs(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  strokeRR(K,-254,144,37,37,6,C.ink,3);
  check(K,-235,163,24,P(t,wi(115),.4),C.red,4);
  text(K,'BACKGROUND JOBS',-194,173,{
    font:F.voice,
    size:39,
    weight:600,
    align:'left',
    color:C.ink
  });
  K.restore();
  T.restore();
}
function tlCommentShell(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  card(T,K,-365,-44,730,95,{r:18,lw:3});
  circle(K,-317,3,19,C.k20,C.ink,2);
  K.restore();
  T.restore();
}
function tlCommentGlyph(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  line(K,-324,-3,-310,-3,C.ink,2);
  line(K,-324,4,-313,4,C.ink,2);
  line(K,-324,11,-317,11,C.ink,2);
  K.restore();
  T.restore();
}
function tlCommentKeyword(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  text(K,'LAPTOP',-270,21,{
    font:F.anton,
    size:52,
    weight:800,
    align:'left',
    color:C.red
  });
  K.restore();
  T.restore();
}
function tlCommentSend(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  fillRR(K,218,-23,120,53,8,C.ink);
  text(K,'POST',278,13,{font:F.voice,size:30,weight:600,color:C.paper});
  K.restore();
  T.restore();
}
function tlCommentCaret(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  if(Math.sin(t*4)>0) {
    line(K,-100,-17,-100,24,C.red,3);
  }
  K.restore();
  T.restore();
}
function tlChecklistClip(T, K, t, q = {}) {
  const opacity = q.alpha ?? 1;
  if (opacity <= 0) return;
  T.save();
  K.save();
  T.globalAlpha *= opacity;
  K.globalAlpha *= opacity;
  fillRR(T,-55,-256,122,49,7,C.k45);
  fillRR(K,-60,-265,120,48,7,C.ink);
  fillRR(K,-39,-255,78,20,3,C.paper);
  K.restore();
  T.restore();
}

const TL = {};
function tlPlace(T,K,x,y,s,r,draw) {
  X([T,K],x,y,s,r,draw);
}
function tlLaptop(T,K,t,q={}) {
  tlLidShadow(T,K,t,q);
  tlLidShell(T,K,t,q);
  tlScreenGlass(T,K,t,q);
  tlCameraLens(T,K,t,q);
  tlWindowBar(T,K,t,q);
  tlTrafficLights(T,K,t,q);
  tlMachineTitle(T,K,t,q);
  tlDisplayInset(T,K,t,q);
  if(q.content) q.content(T,K,t,q);
  tlDeckShadow(T,K,t,q);
  tlKeyboardDeck(T,K,t,q);
  tlKeyRows(T,K,t,q);
  tlTrackpad(T,K,t,q);
  tlHinge(T,K,t,q);
  tlPowerLED(T,K,t,q);
  tlLaptopBadge(T,K,t,q);
}
function tlWork(T,K,t,q={}) {
  tlWorkSidebar(T,K,t,q);
  tlWorkDocument(T,K,t,q);
  tlWorkSelection(T,K,t,q);
  tlWorkCursor(T,K,t,q);
}
function tlFilm(T,K,t,q={}) {
  tlFilmFrame(T,K,t,q);
  tlFilmPreview(T,K,t,q);
  tlFilmPicture(T,K,t,q);
  tlFilmSun(T,K,t,q);
  tlFilmPerforationLeft(T,K,t,q);
  tlFilmPerforationRight(T,K,t,q);
  tlFilmTimeline(T,K,t,q);
  tlFilmPlayhead(T,K,t,q);
  tlFilmWaveform(T,K,t,q);
  tlFilmExportArrow(T,K,t,q);
  tlFilmRenderRing(T,K,t,q);
  tlFilmTimecode(T,K,t,q);
  tlFilmProgressRail(T,K,t,q);
  tlFilmLiveIndicator(T,K,t,q);
}
function tlNeural(T,K,t,q={}) {
  tlNeuralBoard(T,K,t,q);
  tlNeuralHeading(T,K,t,q);
  tlNeuralInput(T,K,t,q);
  tlNeuralInputEdges(T,K,t,q);
  tlNeuralHiddenEdges(T,K,t,q);
  tlNeuralOutputEdges(T,K,t,q);
  tlNeuralFirstLayer(T,K,t,q);
  tlNeuralSecondLayer(T,K,t,q);
  tlNeuralOutputLayer(T,K,t,q);
  tlNeuralSignal(T,K,t,q);
  tlNeuralLossAxes(T,K,t,q);
  tlNeuralLossCurve(T,K,t,q);
  tlNeuralBatchStrip(T,K,t,q);
  tlNeuralActivity(T,K,t,q);
}
function tlCode(T,K,t,q={}) {
  tlCodeBoard(T,K,t,q);
  tlCodeHeader(T,K,t,q);
  tlCodeFileTree(T,K,t,q);
  tlCodeGutter(T,K,t,q);
  tlCodeFunction(T,K,t,q);
  tlCodeDefinition(T,K,t,q);
  tlCodeReturn(T,K,t,q);
  tlCodeBrace(T,K,t,q);
  tlCodeActiveLine(T,K,t,q);
  tlCodeCaret(T,K,t,q);
  tlCodeDiff(T,K,t,q);
  tlCodeTerminal(T,K,t,q);
  tlCodeSpinner(T,K,t,q);
  tlCodeBuildRail(T,K,t,q);
}
function tlGlobe(T,K,t,q={}) {
  tlGlobeShadow(T,K,t,q);
  tlGlobeRim(T,K,t,q);
  tlGlobeEquator(T,K,t,q);
  tlGlobeMeridian(T,K,t,q);
  tlGlobeLatitudeNorth(T,K,t,q);
  tlGlobeLatitudeSouth(T,K,t,q);
  tlGlobeCoastWest(T,K,t,q);
  tlGlobeCoastEast(T,K,t,q);
  tlGlobeCoastSouth(T,K,t,q);
  tlGlobeIsland(T,K,t,q);
  tlGlobeRoute(T,K,t,q);
  tlGlobePinA(T,K,t,q);
  tlGlobePinB(T,K,t,q);
  tlGlobePacket(T,K,t,q);
}
function tlChat(T,K,t,q={}) {
  tlChatShell(T,K,t,q);
  tlChatHeading(T,K,t,q);
  tlChatProviderOne(T,K,t,q);
  tlChatProviderTwo(T,K,t,q);
  tlChatPromptField(T,K,t,q);
  tlChatPromptText(T,K,t,q);
  tlChatSendButton(T,K,t,q);
  tlChatToolConnector(T,K,t,q);
  tlChatToolBox(T,K,t,q);
  tlChatStatus(T,K,t,q);
  tlChatPromptCaret(T,K,t,q);
  tlChatToolPortA(T,K,t,q);
  tlChatToolPortB(T,K,t,q);
  tlChatConfirmation(T,K,t,q);
}
function tlChecklist(T,K,t,q={}) {
  tlChecklistPaper(T,K,t,q);
  tlChecklistTitle(T,K,t,q);
  tlChecklistSpine(T,K,t,q);
  tlChecklistNetwork(T,K,t,q);
  tlChecklistAccess(T,K,t,q);
  tlChecklistOwnership(T,K,t,q);
  tlChecklistJobs(T,K,t,q);
  tlChecklistClip(T,K,t,q);
}
function tlComment(T,K,t,q={}) {
  tlCommentShell(T,K,t,q);
  tlCommentGlyph(T,K,t,q);
  tlCommentKeyword(T,K,t,q);
  tlCommentSend(T,K,t,q);
  tlCommentCaret(T,K,t,q);
}
function tlRibbon(T,K,t,x0,y0,x1,y1,q={}) {
  const bend=q.bend??65;
  const P0=[x0,y0];
  const P1=[x0+(x1-x0)*.35,y0-bend];
  const P2=[x0+(x1-x0)*.65,y1-bend];
  const P3=[x1,y1];
  K.beginPath();
  K.moveTo(...P0);
  K.bezierCurveTo(...P1,...P2,...P3);
  K.strokeStyle=q.hot?C.red:C.ink;
  K.lineWidth=4;
  K.stroke();
  for(let i=0;i<4;i++) {
    const u=(t*.55+i*.25)%1;
    const v=1-u;
    const x=v*v*v*P0[0]+3*v*v*u*P1[0]+3*v*u*u*P2[0]+u*u*u*P3[0];
    const y=v*v*v*P0[1]+3*v*v*u*P1[1]+3*v*u*u*P2[1]+u*u*u*P3[1];
    fillRR(K,x-9,y-6,18,12,3,q.hot?C.red:C.ink);
  }
  circle(K,x0,y0,6,C.paper,C.ink,2);
  circle(K,x1,y1,6,C.red,C.ink,2);
}
function tlMachineRail(T,K,t,n) {
  line(K,140,530,940,530,C.k45,2);
  for(let i=0;i<7;i++) {
    const x=140+i*800/6;
    circle(K,x,530,i===n?8:4,i<=n?C.red:C.k45);
  }
  text(K,'PRIMARY  A',140,494,{font:F.mono,size:23,align:'left',color:C.ink});
  text(K,'B  WORKER',940,494,{font:F.mono,size:23,align:'right',color:C.ink});
}
function tlTag(T,K,t,label,x,y,w,hot=false) {
  const yy=y+Math.sin(t*1.4+x*.01)*3;
  card(T,K,x-w/2,yy-36,w,72,{r:9,lw:3,sh:8});
  text(K,label,x,yy+15,{font:F.voice,size:43,weight:600,color:hot?C.red:C.ink});
}
function tlDesk(T,K,t,q={}) {
  const a=q.a||tlWork;
  const b=q.b||tlFilm;
  const s=q.scale||.79;
  const y=q.y||850;
  tlPlace(T,K,290,y+Math.sin(t*1.1)*5,s,-1.2,()=>tlLaptop(T,K,t,{role:'PRIMARY',active:false,content:a}));
  tlPlace(T,K,790,y+Math.sin(t*1.1+1)*5,s,1.2,()=>tlLaptop(T,K,t,{role:'WORKER',active:true,content:b}));
  tlRibbon(T,K,t,480,y+35,600,y+35,{hot:true,bend:-95});
}
function tlSceneCam(t,n) {
  const a=TL_CUTS[n];
  const b=TL_CUTS[n+1]||DUR_END();
  const edge=win(t,a,b,.6,.45);
  return {x:Math.sin(t*.55)*5*edge,y:Math.sin(t*.42)*6*edge,z:1+.018*edge};
}
function tlHost(t,n,focus) {
  const at=TL_CUTS[n];
  const gestures=[[at+.2,at+1,'L',n===6?'thumb':n===2||n===4?'shrug':'present']];
  return act(t,{focus:()=>focus,beats:gestures,faces:[[at,at+1.4,{brow:n===2||n===4?.5:.15,smile:n===6?.9:.4}]]});
}
TL.laptop=tlLaptop;
TL.work=tlWork;
TL.film=tlFilm;
TL.neural=tlNeural;
TL.code=tlCode;
TL.globe=tlGlobe;
TL.chat=tlChat;
TL.checklist=tlChecklist;
TL.comment=tlComment;
TL.desk=tlDesk;
TL.tag=tlTag;
TL.rail=tlMachineRail;
TL.ribbon=tlRibbon;
TL.cam=tlSceneCam;
TL.host=tlHost;
TL.place=tlPlace;

// An enlarged live inspection pane makes background work visible at phone size.
function tlActivityPane(T,K,t,n) {
  const indexSets=[[0,2,6,8,11,16],[18,21,27,30,35],[39,40,43,47],[49,51,54,59,64,68],[70,72,75,80],[82,84,89,91,93,97,103,106],[109,110,113,115,117]];
  const ids=indexSets[n];
  let phase=0;
  for(let i=0;i<ids.length;i++) if(t>=wi(ids[i])) phase=i;
  const hit=wi(ids[phase]);
  const pulse=Math.max(0,ring(t-hit,2,.9));
  const x=540+Math.sin(t*.85)*10;
  const y=850+Math.sin(t*.7)*8;
  const popScale=1+.07*pulse;
  const scenes=[['CONTROL','PRIMARY','WORKER'],['REELS','WORK','RENDER'],['TASKS','VIDEO','CODE'],['PARALLEL','CNN','MY APP'],['REMOTE','HERE','THERE'],['ROUTING','CHAT','TOOLS'],['SETUP','CONNECT','RUN']];
  const labels=scenes[n];
  X([T,K],x,y,popScale,Math.sin(t*.7)*.8,()=>{
    card(T,K,-427,-218,854,436,{r:18,lw:4,tone:C.k20});
    fillRR(K,-415,-206,830,48,8,C.ink);
    text(K,labels[0]+' / LIVE ACTIVITY',-388,-171,{font:F.voice,size:35,weight:600,align:'left',color:C.paper});
    const content=n===1||n===0?tlFilm:n===2||n===3||n===5?tlCode:n===4?tlNeural:tlWork;
    X([T,K],0,26,1.8,0,()=>content(T,K,t,{start:hit}));
    tlActivitySignal(T,K,t,phase,n);
    tlActivityTimeline(T,K,t,phase,n);
  });
}
function tlActivitySignal(T,K,t,phase,n) {
  const y=175;
  const speed=1.1;
  for(let i=0;i<32;i++) {
    const a=.5+.5*Math.sin(t*4+i*.65);
    const h=10+36*a;
    const x=-385+i*24;
    fillRR(K,x,y-h,13,h,3,i%5===phase%5?C.red:C.ink);
  }
  line(K,-386,179,386,179,C.ink,2);
}
function tlActivityTimeline(T,K,t,phase,n) {
  const ids=[[0,2,6,8,11,16],[18,21,27,30,35],[39,40,43,47],[49,51,54,59,64,68],[70,72,75,80],[82,84,89,91,93,97,103,106],[109,110,113,115,117]][n];
  const at=wi(ids[phase]);
  const dx=80*Math.sin((t-at)*1.3);
  fillRR(K,-382+dx,-140,764,8,3,C.k45);
  fillRR(K,-382+dx,-140,100+phase*58,8,3,C.red);
}
function tlInspectDesk(T,K,t,q={}) {
  const a=q.a||tlWork;
  const b=q.b||tlFilm;
  const s=.45;
  const y=1265;
  X([T,K],270,y+Math.sin(t*1.3)*6,s,-1,()=>tlLaptop(T,K,t,{role:'PRIMARY',content:a}));
  X([T,K],810,y+Math.sin(t*1.3+1)*6,s,1,()=>tlLaptop(T,K,t,{role:'WORKER',active:true,content:b}));
  tlRibbon(T,K,t,390,y+15,690,y+15,{hot:true,bend:30});
}
TL.activity=tlActivityPane;
TL.inspectDesk=tlInspectDesk;
