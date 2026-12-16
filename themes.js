/* =========================================================
   Skins, Maps, Wahrzeichen, Figuren-Zeichnung
========================================================= */
function rrc(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}

/* ---------- Wahrzeichen (Silhouetten mit Licht) ---------- */
function lattice(c,x,y,h,w,col,lit,steps){ // Gitterstreben
  c.strokeStyle=lit;c.globalAlpha=.35;c.lineWidth=Math.max(1,w*.006);c.beginPath();
  for(let i=0;i<steps;i++){const t0=i/steps,t1=(i+1)/steps,w0=w*(.34*(1-t0)+.02),w1=w*(.34*(1-t1)+.02);c.moveTo(x-w0/2,y-h*.38-t0*h*.5);c.lineTo(x+w1/2,y-h*.38-t1*h*.5);c.moveTo(x+w0/2,y-h*.38-t0*h*.5);c.lineTo(x-w1/2,y-h*.38-t1*h*.5)}
  c.stroke();c.globalAlpha=1;
}
const LAND={
  lake(c,x,y,h,w,col,lit){ // See mit Strand, Palmen, Sonnenschirmen und Badenden (das Ziel, zu dem alle wollen)
    const bw=w*3.2,bh=h*.13,g=c.createLinearGradient(0,y-bh,0,y);g.addColorStop(0,'#5fe0e8');g.addColorStop(1,'#1e8ed4');c.fillStyle=g;c.fillRect(x-bw/2,y-bh,bw,bh);
    c.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<40;i++){const px=x-bw/2+((i*37)%100)/100*bw,py=y-bh+((i*53)%100)/100*bh;c.fillRect(px,py,2.2,1)}
    c.fillStyle='#f2dfae';c.fillRect(x-bw/2,y-bh*.2,bw,bh*.2);
    c.fillStyle='#7fc4c0';c.beginPath();c.moveTo(x-bw/2,y-bh);c.quadraticCurveTo(x-bw*.3,y-bh-h*.16,x-bw*.12,y-bh);c.quadraticCurveTo(x+bw*.2,y-bh-h*.1,x+bw/2,y-bh);c.fill();
    for(const dx of[-.42,-.2,.22,.4]){const px=x+dx*bw;c.strokeStyle='#6a4a2a';c.lineWidth=2;c.beginPath();c.moveTo(px,y-bh*.2);c.quadraticCurveTo(px+3,y-bh-h*.05,px+1,y-bh-h*.1);c.stroke();c.strokeStyle='#2f8a4a';c.lineWidth=2.4;for(let k=0;k<5;k++){const a=-Math.PI*(.1+k*.2);c.beginPath();c.moveTo(px+1,y-bh-h*.1);c.quadraticCurveTo(px+1+Math.cos(a)*h*.05,y-bh-h*.1+Math.sin(a)*h*.05-3,px+1+Math.cos(a)*h*.09,y-bh-h*.1+Math.sin(a)*h*.04+6);c.stroke()}}
    ['#ff7a3d','#ffd23f','#ff6f91','#3ec6e0','#ffffff'].forEach((col,i)=>{const px=x-bw*.34+i*bw*.15,py=y-bh*.25;c.fillStyle=col;c.beginPath();c.moveTo(px-6,py);c.quadraticCurveTo(px,py-9,px+6,py);c.fill();c.fillStyle='#fff';c.fillRect(px-.5,py,1,4)});
    for(let i=0;i<22;i++){const px=x-bw/2+((i*61)%100)/100*bw,py=y-bh*(.2+((i*29)%100)/130);c.fillStyle=['#ff6f91','#ffd23f','#3ec6e0','#fff','#ff8a3d'][i%5];c.fillRect(px,py-3,2,3);c.fillStyle='#e0b890';c.fillRect(px,py-5,2,2)}
    c.fillStyle='#fff';c.fillRect(x+bw*.05,y-bh-h*.04,3,h*.05);c.fillStyle='#e05a5a';c.fillRect(x+bw*.05-3,y-bh-h*.04,9,3);
  },
  pagoda(c,x,y,h,w,col,lit){let hw=w*.34,yy=y;c.fillStyle=col;for(let i=0;i<5;i++){const th=h*.13;c.fillRect(x-hw*.62,yy-th,hw*1.24,th);c.beginPath();c.moveTo(x-hw*1.15,yy-th);c.quadraticCurveTo(x-hw*.7,yy-th-h*.018,x-hw*.45,yy-th-h*.05);c.lineTo(x+hw*.45,yy-th-h*.05);c.quadraticCurveTo(x+hw*.7,yy-th-h*.018,x+hw*1.15,yy-th);c.closePath();c.fill();yy-=th+h*.045;hw*=.82}c.fillRect(x-w*.01,yy-h*.12,w*.02,h*.12);c.fillStyle=lit;c.globalAlpha=.7;for(let i=0;i<5;i++)c.fillRect(x-w*.03,y-h*.075-i*h*.175,w*.06,h*.03);c.globalAlpha=1},
  church(c,x,y,h,w,col,lit){c.fillStyle=col;c.fillRect(x-w*.32,y-h*.32,w*.64,h*.32);c.fillRect(x-w*.1,y-h*.62,w*.2,h*.32);c.beginPath();c.moveTo(x-w*.12,y-h*.62);c.lineTo(x,y-h*.97);c.lineTo(x+w*.12,y-h*.62);c.closePath();c.fill();c.fillRect(x-w*.012,y-h*1.04,w*.024,h*.1);c.fillRect(x-w*.04,y-h*1.0,w*.08,h*.02);c.beginPath();c.moveTo(x-w*.36,y-h*.32);c.lineTo(x,y-h*.5);c.lineTo(x+w*.36,y-h*.32);c.closePath();c.fill();c.fillStyle=lit;c.globalAlpha=.85;c.beginPath();c.arc(x,y-h*.5,w*.04,0,7);c.fill();for(const dx of[-.2,.2])c.fillRect(x+dx*w-w*.02,y-h*.22,w*.04,h*.12);c.fillRect(x-w*.015,y-h*.4,w*.03,h*.07);c.globalAlpha=1},
  eiffel(c,x,y,h,w,col,lit){
    c.fillStyle=col;c.beginPath();c.moveTo(x-w*.5,y);c.lineTo(x-w*.4,y);c.quadraticCurveTo(x-w*.22,y-h*.14,x-w*.17,y-h*.38);c.lineTo(x-w*.065,y-h*.72);c.lineTo(x-w*.02,y-h*.95);c.lineTo(x,y-h);c.lineTo(x+w*.02,y-h*.95);c.lineTo(x+w*.065,y-h*.72);c.lineTo(x+w*.17,y-h*.38);c.quadraticCurveTo(x+w*.22,y-h*.14,x+w*.4,y);c.lineTo(x+w*.5,y);c.lineTo(x+w*.36,y);c.quadraticCurveTo(x,y-h*.34,x-w*.36,y);c.closePath();c.fill();
    c.fillRect(x-w*.19,y-h*.4,w*.38,h*.028);c.fillRect(x-w*.1,y-h*.72,w*.2,h*.02);c.fillRect(x-w*.03,y-h*.9,w*.06,h*.015);
    c.fillStyle=lit;c.globalAlpha=.8;for(let i=0;i<14;i++){const t=i/13;c.fillRect(x-w*(.34*(1-t)+.02)/2+((i%2)?w*(.34*(1-t)+.02)-2:0),y-h*.1-t*h*.8,2,2)}c.globalAlpha=1;
    lattice(c,x,y,h,w,col,lit,6);
  },
  arc(c,x,y,h,w,col,lit){c.fillStyle=col;c.fillRect(x-w*.5,y-h*.55,w,h*.55);c.fillRect(x-w*.55,y-h*.62,w*1.1,h*.08);c.fillStyle=lit;c.globalAlpha=.25;c.beginPath();c.moveTo(x-w*.16,y);c.lineTo(x-w*.16,y-h*.28);c.arc(x,y-h*.28,w*.16,Math.PI,0);c.lineTo(x+w*.16,y);c.closePath();c.fill();c.globalAlpha=1},
  bigben(c,x,y,h,w,col,lit){c.fillStyle=col;c.fillRect(x-w*.11,y-h*.78,w*.22,h*.78);c.fillRect(x-w*.13,y-h*.8,w*.26,h*.04);c.beginPath();c.moveTo(x-w*.12,y-h*.8);c.lineTo(x,y-h);c.lineTo(x+w*.12,y-h*.8);c.closePath();c.fill();
    c.fillRect(x-w*1.1,y-h*.26,w*.98,h*.26);c.fillRect(x+w*.11,y-h*.2,w*.9,h*.2);for(let i=0;i<5;i++)c.fillRect(x-w*1.05+i*w*.2,y-h*.38,w*.08,h*.14);
    c.fillStyle=lit;c.beginPath();c.arc(x,y-h*.64,w*.085,0,7);c.fill();c.strokeStyle=col;c.lineWidth=1.5;c.beginPath();c.moveTo(x,y-h*.64);c.lineTo(x,y-h*.7);c.moveTo(x,y-h*.64);c.lineTo(x+w*.05,y-h*.62);c.stroke();
    c.fillStyle=lit;c.globalAlpha=.7;for(let i=0;i<6;i++)c.fillRect(x-w*.03,y-h*.1-i*h*.05,w*.06,h*.025);c.globalAlpha=1},
  shard(c,x,y,h,w,col,lit){c.fillStyle=col;c.beginPath();c.moveTo(x-w*.12,y);c.lineTo(x,y-h);c.lineTo(x+w*.12,y);c.closePath();c.fill();c.strokeStyle=lit;c.globalAlpha=.4;c.lineWidth=1;c.beginPath();for(let i=1;i<7;i++){c.moveTo(x-w*.12*(1-i/7),y-h*i/7);c.lineTo(x+w*.12*(1-i/7),y-h*i/7)}c.stroke();c.globalAlpha=1},
  eye(c,x,y,h,w,col,lit){const R=h*.4;c.strokeStyle=col;c.lineWidth=Math.max(1.5,w*.018);c.beginPath();c.arc(x,y-R-h*.1,R,0,7);c.stroke();c.lineWidth=1;c.beginPath();for(let i=0;i<12;i++){const a=i/12*Math.PI*2;c.moveTo(x,y-R-h*.1);c.lineTo(x+Math.cos(a)*R,y-R-h*.1+Math.sin(a)*R)}c.stroke();c.fillStyle=lit;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;c.fillRect(x+Math.cos(a)*R-1.5,y-R-h*.1+Math.sin(a)*R-1.5,3,3)}c.fillStyle=col;c.beginPath();c.moveTo(x-w*.14,y);c.lineTo(x,y-R-h*.1);c.lineTo(x+w*.14,y);c.closePath();c.fill()},
  pearl(c,x,y,h,w,col,lit){
    c.fillStyle=col;c.fillRect(x-w*.025,y-h*.92,w*.05,h*.92);c.fillRect(x-w*.012,y-h,w*.024,h*.12);
    for(const[cy,rr]of[[.22,.2],[.6,.115],[.86,.065]]){const g=c.createRadialGradient(x-rr*w*.4,y-h*cy-rr*w*.4,rr*w*.1,x,y-h*cy,rr*w);g.addColorStop(0,lit);g.addColorStop(1,col);c.fillStyle=g;c.beginPath();c.arc(x,y-h*cy,rr*w,0,7);c.fill()}
    c.fillStyle=col;for(const sx of[-1,0,1]){c.beginPath();c.moveTo(x+sx*w*.28,y);c.lineTo(x+sx*w*.06,y-h*.12);c.lineTo(x+sx*w*.06+w*.04,y-h*.12);c.lineTo(x+sx*w*.28+w*.05,y);c.fill()}
    c.fillStyle=lit;c.globalAlpha=.6;for(let i=0;i<10;i++)c.fillRect(x-w*.03,y-h*.3-i*h*.055,w*.06,2);c.globalAlpha=1},
  tiers(c,x,y,h,w,col,lit){c.fillStyle=col;let hw=w*.3,yy=y;for(let i=0;i<7;i++){const th=h*.12;c.fillRect(x-hw/2,yy-th,hw,th);c.fillRect(x-hw/2-w*.03,yy-th-2,hw+w*.06,3);yy-=th;hw*=.86}c.fillRect(x-w*.01,yy-h*.12,w*.02,h*.12);c.fillStyle=lit;c.globalAlpha=.55;for(let i=0;i<7;i++)c.fillRect(x-w*.04,y-h*.06-i*h*.12,w*.08,2);c.globalAlpha=1},
  nseoul(c,x,y,h,w,col,lit){c.fillStyle=col;c.beginPath();c.moveTo(x-w*.055,y);c.lineTo(x-w*.022,y-h*.58);c.lineTo(x+w*.022,y-h*.58);c.lineTo(x+w*.055,y);c.closePath();c.fill();
    const g=c.createLinearGradient(0,y-h*.7,0,y-h*.58);g.addColorStop(0,lit);g.addColorStop(1,col);c.fillStyle=g;c.beginPath();c.ellipse(x,y-h*.64,w*.17,h*.05,0,0,7);c.fill();c.fillStyle=col;c.fillRect(x-w*.1,y-h*.69,w*.2,h*.025);c.fillRect(x-w*.012,y-h,w*.024,h*.32);c.fillStyle='#ff4d4d';c.beginPath();c.arc(x,y-h,w*.025,0,7);c.fill();c.fillStyle=col;c.beginPath();c.moveTo(x-w*.22,y);c.lineTo(x-w*.13,y-h*.1);c.lineTo(x+w*.13,y-h*.1);c.lineTo(x+w*.22,y);c.fill()},
  taper(c,x,y,h,w,col,lit){c.fillStyle=col;c.beginPath();c.moveTo(x-w*.12,y);c.lineTo(x-w*.045,y-h*.9);c.lineTo(x,y-h);c.lineTo(x+w*.045,y-h*.9);c.lineTo(x+w*.12,y);c.closePath();c.fill();c.fillStyle=lit;c.globalAlpha=.45;for(let i=0;i<14;i++)c.fillRect(x-w*.03,y-h*.06-i*h*.06,w*.06,2);c.globalAlpha=1},
  empire(c,x,y,h,w,col,lit){c.fillStyle=col;c.fillRect(x-w*.26,y-h*.5,w*.52,h*.5);c.fillRect(x-w*.19,y-h*.66,w*.38,h*.17);c.fillRect(x-w*.12,y-h*.8,w*.24,h*.15);c.fillRect(x-w*.07,y-h*.9,w*.14,h*.11);c.fillRect(x-w*.03,y-h*.95,w*.06,h*.06);c.fillRect(x-w*.01,y-h,w*.02,h*.07);
    c.fillStyle=lit;c.globalAlpha=.85;c.fillRect(x-w*.07,y-h*.9,w*.14,h*.025);c.fillRect(x-w*.12,y-h*.8,w*.24,h*.02);c.fillRect(x-w*.19,y-h*.66,w*.38,h*.02);c.globalAlpha=1;
    c.globalAlpha=.4;for(let i=0;i<9;i++)c.fillRect(x-w*.2+(i%3)*w*.15,y-h*.45+Math.floor(i/3)*h*.12,w*.07,h*.04);c.globalAlpha=1},
  liberty(c,x,y,h,w,col,lit){c.fillStyle=col;c.fillRect(x-w*.18,y-h*.28,w*.36,h*.28);c.beginPath();c.moveTo(x-w*.12,y-h*.28);c.lineTo(x-w*.07,y-h*.72);c.lineTo(x+w*.07,y-h*.72);c.lineTo(x+w*.12,y-h*.28);c.closePath();c.fill();c.beginPath();c.arc(x,y-h*.78,w*.06,0,7);c.fill();
    c.strokeStyle=col;c.lineWidth=Math.max(2,w*.035);c.beginPath();c.moveTo(x+w*.05,y-h*.7);c.lineTo(x+w*.16,y-h*.88);c.lineTo(x+w*.16,y-h*1.0);c.stroke();c.fillStyle=lit;c.beginPath();c.ellipse(x+w*.16,y-h*1.04,w*.03,h*.05,0,0,7);c.fill();
    c.fillStyle=col;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(x+i*w*.025-w*.012,y-h*.83);c.lineTo(x+i*w*.05,y-h*.93);c.lineTo(x+i*w*.025+w*.012,y-h*.83);c.fill()}},
  strato(c,x,y,h,w,col,lit){c.fillStyle=col;c.beginPath();c.moveTo(x-w*.05,y);c.lineTo(x-w*.022,y-h*.8);c.lineTo(x+w*.022,y-h*.8);c.lineTo(x+w*.05,y);c.closePath();c.fill();c.beginPath();c.ellipse(x,y-h*.82,w*.2,h*.035,0,0,7);c.fill();c.fillRect(x-w*.07,y-h*.87,w*.14,h*.055);c.fillRect(x-w*.01,y-h,w*.02,h*.14);c.fillStyle=lit;c.globalAlpha=.9;c.fillRect(x-w*.2,y-h*.83,w*.4,2);c.globalAlpha=1},
  luxor(c,x,y,h,w,col,lit){c.fillStyle=col;c.beginPath();c.moveTo(x-w*.4,y);c.lineTo(x,y-h*.7);c.lineTo(x+w*.4,y);c.closePath();c.fill();c.fillStyle=lit;c.globalAlpha=.18;c.beginPath();c.moveTo(x-w*.03,y-h*.7);c.lineTo(x-w*.35,y-h*3);c.lineTo(x+w*.35,y-h*3);c.lineTo(x+w*.03,y-h*.7);c.closePath();c.fill();c.globalAlpha=1},
  lander(c,x,y,h,w,col,lit){c.fillStyle=col;rrc(c,x-w*.14,y-h*.5,w*.28,h*.3,6);c.fill();c.fillRect(x-w*.1,y-h*.2,w*.2,h*.07);c.strokeStyle=col;c.lineWidth=Math.max(1.5,w*.012);c.beginPath();for(const s of[-1,1]){c.moveTo(x+s*w*.1,y-h*.14);c.lineTo(x+s*w*.26,y);c.moveTo(x+s*w*.26,y);c.lineTo(x+s*w*.3,y)}c.stroke();c.fillStyle=lit;c.fillRect(x-w*.07,y-h*.42,w*.14,h*.08)},
  flag(c,x,y,h,w,col,lit){c.strokeStyle=col;c.lineWidth=Math.max(1.5,w*.01);c.beginPath();c.moveTo(x,y);c.lineTo(x,y-h);c.stroke();c.fillStyle=lit;c.fillRect(x,y-h,w*.2,h*.22);c.fillStyle='#e63946';c.fillRect(x,y-h+h*.08,w*.2,h*.05)}
};

/* ---------- Maps ---------- */
const MAPS={
 city:{name:'Stadt',sub:'Standard',emoji:'🏙️',price:0,
  sky:['#18206a','#6c4fb8','#ff9eb5'],fog:[255,166,190],glow:'255,230,160',clouds:'255,200,220',
  road:'rail',g:['rgb(210,130,170)','rgb(70,64,110)','rgb(40,38,74)'],t:['rgb(225,150,180)','rgb(92,92,132)','rgb(72,72,108)'],sleep:[128,100,92],curb:'rgba(255,210,63,.8)',
  styles:['glass','brick','haussmann'],bc:[[84,70,170],[52,120,170],[160,78,140],[70,150,140],[205,120,100],[100,100,190],[60,70,140],[230,150,90]],
  win:[255,226,140],lit:.55,hmin:3,hmax:12,lamp:{col:[255,230,160]},tree:'plane',treeCols:[[80,160,90],[110,190,100],[60,130,80]],
  veh:[[66,165,245],[102,200,110],[255,128,60],[170,100,220]],vehKind:'train',land:[],lm:'rgba(70,40,110,.8)',lmLit:'rgba(255,230,160,.9)'},
 shanghai:{name:'Shanghai',sub:'China',emoji:'🇨🇳',price:500,night:true,
  sky:['#070f2c','#1b3f86','#ff8fb3'],fog:[196,130,180],glow:'255,160,220',
  road:'road',asphalt:['rgb(120,90,140)','rgb(34,36,64)','rgb(22,24,46)'],g:['rgb(170,110,170)','rgb(30,36,70)','rgb(18,22,48)'],sidewalk:[96,96,140],lineCol:'rgba(255,220,120,.9)',curb:'rgba(0,240,255,.8)',
  styles:['glass','neon','glass'],bc:[[30,70,120],[40,100,140],[70,60,130],[20,50,90],[90,60,140],[24,90,110],[120,50,110],[50,60,160]],
  win:[120,240,255],win2:[255,110,200],lit:.8,hmin:6,hmax:20,lamp:{col:[255,170,230],red:true},tree:'plane',treeCols:[[60,130,100],[80,160,120],[50,110,90]],
  neonCols:[[255,60,140],[0,230,255],[255,200,60],[140,90,255]],lanterns:true,
  veh:[[240,240,250],[60,80,140],[220,50,70],[40,40,56]],vehKind:'car',land:['tiers','pearl'],lm:'rgba(16,24,70,.95)',lmLit:'rgba(255,140,220,.95)'},
 seoul:{name:'Seoul',sub:'Südkorea',emoji:'🇰🇷',price:500,night:true,
  sky:['#241648','#8f4a98','#ffc1a8'],fog:[250,176,180],glow:'255,210,200',clouds:'255,200,210',
  road:'road',asphalt:['rgb(180,130,150)','rgb(58,52,84)','rgb(38,34,62)'],g:['rgb(220,150,170)','rgb(58,50,88)','rgb(36,30,62)'],sidewalk:[150,120,150],lineCol:'rgba(255,255,255,.85)',curb:'rgba(255,150,200,.9)',
  styles:['neon','brick','glass'],bc:[[170,120,150],[120,130,170],[200,140,150],[90,100,150],[150,90,130],[230,170,170],[110,150,170],[190,110,120]],
  win:[255,240,170],win2:[255,150,210],lit:.65,hmin:4,hmax:14,lamp:{col:[255,230,200]},tree:'blossom',treeCols:[[255,170,200],[255,200,220],[240,140,180]],
  neonCols:[[255,90,160],[90,220,255],[255,230,90],[170,120,255],[120,255,170]],
  veh:[[240,240,245],[30,30,40],[190,190,205],[255,210,80]],vehKind:'car',land:['nseoul','taper'],lm:'rgba(60,30,90,.9)',lmLit:'rgba(255,220,180,.95)'},
 paris:{name:'Paris',sub:'Frankreich',emoji:'🇫🇷',price:600,
  sky:['#3d68b8','#e8a07c','#ffe3b8'],fog:[255,222,190],glow:'255,240,200',clouds:'255,245,230',
  road:'cobble',asphalt:['rgb(200,170,140)','rgb(120,112,118)','rgb(96,90,98)'],g:['rgb(225,190,150)','rgb(110,100,110)','rgb(84,78,92)'],sidewalk:[176,164,150],lineCol:'rgba(255,255,255,.7)',curb:'rgba(255,255,255,.85)',
  styles:['haussmann','haussmann','haussmann','brick'],bc:[[232,214,178],[220,200,164],[206,186,152],[238,222,192],[196,176,142],[224,196,160],[212,190,170],[200,205,215]],
  win:[255,214,130],lit:.45,hmin:4,hmax:6.5,lamp:{col:[255,220,150],ornate:true},tree:'plane',treeCols:[[88,150,70],[120,176,84],[70,126,64]],
  veh:[[40,70,140],[220,220,225],[170,40,50],[240,200,60]],vehKind:'car',land:['eiffel','arc'],lm:'rgba(80,60,100,.85)',lmLit:'rgba(255,225,150,.95)'},
 vegas:{name:'Las Vegas',sub:'USA',emoji:'🎰',price:700,night:true,
  sky:['#08011c','#3a0a5a','#ff3d9a'],fog:[190,56,142],glow:'255,110,190',
  road:'road',asphalt:['rgb(130,50,120)','rgb(30,22,52)','rgb(16,12,32)'],g:['rgb(120,40,110)','rgb(28,18,48)','rgb(14,10,30)'],sidewalk:[90,56,110],lineCol:'rgba(255,230,60,.95)',curb:'rgba(255,230,60,.95)',
  styles:['neon','neon','glass'],bc:[[40,20,70],[60,30,90],[30,40,90],[70,20,80],[90,30,60],[20,30,70],[110,40,110],[50,24,100]],
  win:[255,60,200],win2:[0,240,255],lit:.85,hmin:5,hmax:17,lamp:{col:[255,200,120]},tree:'palm',treeCols:[[40,130,70],[30,100,60],[60,150,80]],
  neonCols:[[255,50,150],[0,240,255],[255,230,60],[255,120,30],[160,90,255]],searchlights:true,
  veh:[[255,60,140],[20,20,30],[240,240,250],[255,200,40]],vehKind:'car',land:['luxor','strato'],lm:'rgba(28,8,56,.95)',lmLit:'rgba(255,220,120,.95)'},
 newyork:{name:'New York',sub:'USA',emoji:'🗽',price:600,
  sky:['#18214c','#c06848','#ffc384'],fog:[255,194,146],glow:'255,225,160',clouds:'255,210,170',
  road:'road',asphalt:['rgb(200,150,120)','rgb(70,64,80)','rgb(46,42,58)'],g:['rgb(220,150,110)','rgb(70,62,80)','rgb(44,40,58)'],sidewalk:[140,128,128],lineCol:'rgba(255,205,50,.95)',curb:'rgba(255,255,255,.7)',
  styles:['brick','glass','brick','brick'],bc:[[156,72,60],[116,84,82],[136,112,100],[92,92,112],[176,104,82],[120,70,62],[104,96,120],[150,120,90]],
  win:[255,225,150],lit:.6,hmin:6,hmax:19,lamp:{col:[255,225,160]},tree:null,fireEsc:true,waterTower:true,
  veh:[[255,200,0],[255,200,0],[30,30,36],[230,230,235]],vehKind:'taxi',land:['liberty','empire'],lm:'rgba(60,34,60,.9)',lmLit:'rgba(255,230,150,.95)'},
 london:{name:'London',sub:'Großbritannien',emoji:'🇬🇧',price:600,
  sky:['#46567a','#8592ad','#dcdce2'],fog:[204,208,218],glow:'240,240,250',clouds:'240,240,248',
  road:'road',asphalt:['rgb(190,194,204)','rgb(78,82,96)','rgb(56,60,74)'],g:['rgb(176,180,190)','rgb(78,82,96)','rgb(56,60,74)'],sidewalk:[150,150,160],lineCol:'rgba(255,230,80,.9)',curb:'rgba(230,60,60,.9)',
  styles:['brick','brick','haussmann'],bc:[[128,88,76],[104,104,114],[146,114,92],[84,88,104],[158,124,102],[120,96,90],[170,150,120],[96,110,120]],
  win:[255,230,160],lit:.4,hmin:3.5,hmax:8,lamp:{col:[255,228,170]},tree:'plane',treeCols:[[72,126,70],[96,150,84],[60,110,66]],chimneys:true,
  veh:[[210,40,40],[210,40,40],[30,30,36],[230,230,235]],vehKind:'bus',land:['bigben','eye','shard'],lm:'rgba(70,76,100,.88)',lmLit:'rgba(255,230,160,.95)'},
 synth:{name:'Synthwave',sub:'Neon-Ästhetik',emoji:'🌆',price:800,night:true,
  sky:['#0a0120','#46108c','#ff2e88'],fog:[255,60,150],glow:'255,120,200',
  road:'neon',g:['rgb(255,46,136)','rgb(28,6,58)','rgb(14,4,36)'],t:['rgb(255,80,160)','rgb(40,12,80)','rgb(26,8,60)'],sleep:[160,40,140],curb:'rgba(0,240,255,.95)',sun:true,grid:'rgba(0,240,255,.55)',neon:'rgba(0,240,255,.9)',
  styles:['neon','glass'],bc:[[30,10,60],[50,10,90],[20,20,70],[70,12,90],[16,30,80],[90,16,100]],win:[0,240,255],win2:[255,46,136],lit:.7,hmin:4,hmax:14,lamp:null,tree:'palm',treeCols:[[255,46,136],[0,240,255],[160,90,255]],
  neonCols:[[255,46,136],[0,240,255],[255,230,90],[160,90,255]],
  veh:[[255,46,136],[0,240,255],[160,90,255],[255,230,90]],vehKind:'car',land:['mountains'],lm:'rgba(40,10,80,.9)',lmLit:'rgba(0,240,255,.9)'},
 moon:{name:'Mond',sub:'nur mit Astronaut(in)-Skin',emoji:'🌙',price:1000,moon:true,night:true,
  sky:['#000000','#04050d','#171a30'],fog:[30,32,52],glow:'120,130,200',road:'dust',stars:true,earth:true,craters:true,
  g:['rgb(60,62,86)','rgb(136,138,156)','rgb(116,118,138)'],t:['rgb(70,72,98)','rgb(156,158,174)','rgb(134,136,154)'],sleep:[100,102,120],curb:'rgba(200,200,225,.5)',
  styles:['rock'],bc:[[124,126,140],[100,102,118],[146,148,156],[92,94,110],[132,120,112],[108,110,128]],win:null,lit:0,hmin:.7,hmax:2.6,wmin:1.2,wmax:3,lamp:null,tree:null,
  veh:[[230,230,240],[210,210,225],[255,210,80],[190,190,205]],vehKind:'rover',land:['lander','flag'],lm:'rgba(210,212,230,.9)',lmLit:'rgba(255,220,120,.9)'}
};
MAPS.spring={name:'Frühling',sub:'Sakura & Orchideen',emoji:'🌸',price:700,
  sky:['#5fa8f5','#b4d8ff','#ffe6ee'],fog:[255,234,240],fogD:82,glow:'255,240,236',clouds:'255,255,255',
  road:'road',asphalt:['rgb(214,196,206)','rgb(112,108,124)','rgb(86,82,98)'],g:['rgb(210,236,200)','rgb(124,176,112)','rgb(88,140,88)'],sidewalk:[214,204,204],lineCol:'rgba(255,255,255,.92)',curb:'rgba(255,255,255,.92)',
  styles:['haussmann','brick','glass'],bc:[[248,228,216],[238,208,202],[222,232,238],[252,242,222],[234,216,228],[212,226,216],[242,222,192],[228,212,238]],
  win:[255,240,200],lit:.3,hmin:3.5,hmax:8,lamp:{col:[255,236,200]},tree:'sakura',treeCols:[[255,183,206],[255,208,224],[244,150,186],[255,228,238]],props:['orchid','tulip'],weather:'petals',
  veh:[[255,255,255],[255,170,190],[120,190,255],[250,230,120]],vehKind:'car',land:['pagoda'],lm:'rgba(130,96,140,.75)',lmLit:'rgba(255,205,225,.9)',sunDisc:{x:.34,y:.6,r:.05,col:'255,246,226'}};
MAPS.summer={name:'Sommer',sub:'Sonne & Sonnenblumen',emoji:'☀️',price:700,
  sky:['#2a86f5','#78c2ff','#fff2c4'],fog:[255,246,216],fogD:90,glow:'255,244,204',clouds:'255,255,255',
  road:'road',asphalt:['rgb(206,196,176)','rgb(108,108,116)','rgb(78,78,88)'],g:['rgb(204,228,154)','rgb(112,162,86)','rgb(80,128,66)'],sidewalk:[226,216,192],lineCol:'rgba(255,255,255,.92)',curb:'rgba(255,255,255,.9)',
  styles:['haussmann','brick','glass'],bc:[[250,230,192],[240,202,162],[202,232,242],[255,216,172],[232,238,212],[255,242,212],[226,192,152],[192,222,238]],
  win:[255,246,210],lit:.22,hmin:3.5,hmax:9,lamp:{col:[255,240,204]},tree:'summer',treeCols:[[70,150,60],[96,178,74],[52,128,52],[122,192,86]],props:['sunflower','lemonade','umbrella','icecream','sign'],weather:null,sunny:true,birds:true,crowd:true,
  veh:[[255,90,60],[60,140,255],[255,255,255],[255,210,60]],vehKind:'car',land:['lake'],lm:'rgba(120,150,190,.6)',lmLit:'rgba(255,240,200,.9)',sunDisc:{x:.66,y:.42,r:.12,col:'255,252,232'}};
MAPS.autumn={name:'Herbst',sub:'Fallendes Laub',emoji:'🍂',price:700,
  sky:['#3a4e88','#e0864e','#ffd9a2'],fog:[255,216,164],fogD:76,glow:'255,204,136',clouds:'255,206,164',
  road:'road',asphalt:['rgb(194,154,124)','rgb(86,78,86)','rgb(60,54,64)'],g:['rgb(224,174,112)','rgb(134,98,72)','rgb(98,72,56)'],sidewalk:[180,154,132],lineCol:'rgba(255,226,170,.9)',curb:'rgba(255,204,124,.85)',
  styles:['brick','haussmann','brick'],bc:[[172,102,72],[202,132,82],[152,102,88],[212,162,112],[132,92,78],[192,122,92],[222,182,132],[122,98,92]],
  win:[255,212,142],lit:.5,hmin:3.5,hmax:9,lamp:{col:[255,212,142]},tree:'autumn',treeCols:[[226,120,36],[200,60,30],[242,182,52],[172,72,32],[232,152,42]],props:['pumpkin'],weather:'leaves',
  veh:[[170,60,40],[240,200,80],[60,70,90],[230,230,225]],vehKind:'car',land:['church'],lm:'rgba(100,60,70,.8)',lmLit:'rgba(255,214,140,.9)',sunDisc:{x:.5,y:.8,r:.09,col:'255,214,150'}};
MAPS.winter={name:'Winter',sub:'Schnee & Weihnachten',emoji:'❄️',price:700,night:true,
  sky:['#22386c','#7a90cc','#ffd8e2'],fog:[228,234,248],fogD:72,glow:'255,228,232',clouds:'236,242,255',
  road:'road',asphalt:['rgb(156,166,196)','rgb(72,78,98)','rgb(50,54,72)'],g:['rgb(238,242,252)','rgb(212,222,242)','rgb(188,200,228)'],sidewalk:[228,234,248],lineCol:'rgba(255,255,255,.8)',curb:'rgba(255,255,255,.96)',
  styles:['brick','haussmann'],bc:[[152,112,102],[112,122,142],[172,142,122],[122,132,152],[162,122,112],[202,192,182],[132,112,122],[98,112,132]],
  win:[255,216,142],win2:[255,162,92],lit:.85,hmin:3.5,hmax:9,lamp:{col:[255,216,152]},tree:'bareSnow',treeCols:[[200,210,230]],sparse:{0:['xmas',-1],3:['snowman',-1],6:['xmas',1],9:['snowman',1]},weather:'snow',snow:true,
  veh:[[220,60,60],[240,240,246],[60,90,170],[30,30,40]],vehKind:'car',land:['church'],lm:'rgba(70,84,130,.85)',lmLit:'rgba(255,220,150,.95)'};
const MAP_ORDER=['city','shanghai','seoul','paris','vegas','newyork','london','synth','moon','spring','summer','autumn','winter'];

/* Niveau → grobes Sprachniveau (GER) */
function cefrFor(level){
  const m=/(\d+)\. Klasse/.exec(level);
  if(/Kindergarten/i.test(level))return'A1 (nur ganz einfache Wörter und Sätze)';
  if(/Uni|Hochschule/i.test(level))return'B2–C1';
  if(/Berufsschule|Ausbildung/i.test(level))return'B1';
  const n=m?+m[1]:5;
  return n<=4?'A1':n<=6?'A1–A2':n<=8?'A2':n<=10?'B1':'B1–B2';
}
