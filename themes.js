/* =========================================================
   Skins, Maps, Wahrzeichen, Figuren-Zeichnung
========================================================= */
const SKINS=[
 {id:'max',name:'Max',g:'m',price:0,hood:'#ffb703',hood2:'#d98200',trim:'#ffffff',pants:'#3c4db5',pants2:'#232f80',shoe:'#ff4d6d',sole:'#ffffff',pack:'#12c2a5',pack2:'#0a8f78',skin:'#f1c27d',skin2:'#d49c58',hair:'#4a2e1a',hair2:'#74492a',style:'short',acc:'cap',accc:'#e63946'},
 {id:'mia',name:'Mia',g:'f',price:0,hood:'#2ec4b6',hood2:'#16857c',trim:'#ffffff',pants:'#2b2d5e',pants2:'#181a40',shoe:'#ff7eb6',sole:'#ffffff',pack:'#ff7eb6',pack2:'#cf4a86',skin:'#f6cfa0',skin2:'#deaa72',hair:'#6a3a1c',hair2:'#a2602f',style:'ponytail',acc:'none',tie:'#ff7eb6',skirt:'#1f6f9c'},
 {id:'luna',name:'Luna',g:'f',price:150,hood:'#a259ff',hood2:'#6a2bd0',trim:'#ffd6ff',pants:'#2a1d5a',pants2:'#170f38',shoe:'#ffd23f',sole:'#ffffff',pack:'#ff5ca8',pack2:'#c23b7e',skin:'#ecb98a',skin2:'#cf9764',hair:'#1b1230',hair2:'#4a3a86',style:'long',acc:'bow',accc:'#ff5ca8',skirt:'#6a2bd0'},
 {id:'kai',name:'Kai',g:'m',price:200,hood:'#2fa8e6',hood2:'#1a74a8',trim:'#ffffff',pants:'#1c2f4d',pants2:'#0f1c30',shoe:'#ffd23f',sole:'#ffffff',pack:'#ff8f1f',pack2:'#c05f00',skin:'#c68642',skin2:'#a36a2c',hair:'#14110f',hair2:'#38302a',style:'spiky',acc:'phones',accc:'#ffffff'},
 {id:'sakura',name:'Sakura',g:'f',price:300,hood:'#ff9ec7',hood2:'#e0589a',trim:'#ffffff',pants:'#4a3a6a',pants2:'#2d2244',shoe:'#ffffff',sole:'#ff9ec7',pack:'#ffd23f',pack2:'#d29b00',skin:'#f8dcc0',skin2:'#e3b996',hair:'#3a1f3d',hair2:'#8a5a90',style:'buns',acc:'none',skirt:'#e0589a'},
 {id:'ninja',name:'Ninja',g:'m',price:350,hood:'#2a2a33',hood2:'#14141a',trim:'#e63946',pants:'#1d1d25',pants2:'#0e0e13',shoe:'#e63946',sole:'#14141a',pack:'#3b3b48',pack2:'#e63946',skin:'#e8b88a',skin2:'#c99565',hair:'#14141a',hair2:'#2a2a33',style:'short',acc:'mask',accc:'#e63946'},
 {id:'kunoichi',name:'Kunoichi',g:'f',price:400,hood:'#4b2a78',hood2:'#2a1650',trim:'#ff4d6d',pants:'#1d1530',pants2:'#0e0a1a',shoe:'#ff4d6d',sole:'#14101f',pack:'#ff4d6d',pack2:'#b52a47',skin:'#f1c9a0',skin2:'#d6a678',hair:'#17101f',hair2:'#3b2a5e',style:'braid',acc:'mask',accc:'#ff4d6d'},
 {id:'neongirl',name:'Neon-Girl',g:'f',price:450,hood:'#ff2fb0',hood2:'#b21480',trim:'#00f0ff',pants:'#1a1040',pants2:'#0b0724',shoe:'#00f0ff',sole:'#ff2fb0',pack:'#00f0ff',pack2:'#00a0b0',skin:'#f1c27d',skin2:'#d49c58',hair:'#00e5ff',hair2:'#8affff',style:'bob',acc:'visor',accc:'#00f0ff',skirt:'#6a1fa0'},
 {id:'robo',name:'Robo',g:'m',price:500,hood:'#9aa7bd',hood2:'#66748c',trim:'#2ee59d',pants:'#4a5670',pants2:'#2e3750',shoe:'#2ee59d',sole:'#2e3750',pack:'#2ee59d',pack2:'#14a06a',skin:'#c5cfdf',skin2:'#8d9ab0',hair:'#4a5670',hair2:'#66748c',style:'none',acc:'robot',accc:'#2ee59d'},
 {id:'astro',name:'Astronaut',g:'m',price:600,space:true,hood:'#f4f4f8',hood2:'#bfc3d8',trim:'#ff6b35',pants:'#e6e8f2',pants2:'#b8bcd2',shoe:'#8a8fa8',sole:'#ffffff',pack:'#c9cde0',pack2:'#8a8fa8',skin:'#f1c27d',skin2:'#d49c58',hair:'#4a2e1a',hair2:'#74492a',style:'none',acc:'helmet',accc:'#ffd23f'},
 {id:'astrof',name:'Astronautin',g:'f',price:600,space:true,hood:'#f7f4fb',hood2:'#c5bddb',trim:'#ff5ca8',pants:'#ebe6f5',pants2:'#bbb2d2',shoe:'#a79fc0',sole:'#ffffff',pack:'#d4cde6',pack2:'#9890b4',skin:'#f6cfa0',skin2:'#deaa72',hair:'#ffb703',hair2:'#ffd77a',style:'ponytail',acc:'helmet',accc:'#ff9ed2',tie:'#ff5ca8'},
 {id:'king',name:'König',g:'m',price:900,hood:'#ffd23f',hood2:'#cf9a00',trim:'#e63946',pants:'#7a2cff',pants2:'#4b17a8',shoe:'#ffd23f',sole:'#7a2cff',pack:'#e63946',pack2:'#9c1f2b',skin:'#f1c27d',skin2:'#d49c58',hair:'#5a3a1a',hair2:'#8a5e30',style:'short',acc:'crown',accc:'#ffd23f'},
 {id:'queen',name:'Königin',g:'f',price:900,hood:'#7a2cff',hood2:'#4b17a8',trim:'#ffd23f',pants:'#2a1260',pants2:'#170a38',shoe:'#ffd23f',sole:'#4b17a8',pack:'#ffd23f',pack2:'#cf9a00',skin:'#f0bf94',skin2:'#d29a6a',hair:'#f2c94c',hair2:'#fff0a0',style:'long',acc:'tiara',accc:'#ffd23f',skirt:'#4b17a8'}
];
const skinById=id=>SKINS.find(s=>s.id===id)||SKINS[0];

function rrc(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
const OUT='rgba(20,10,40,.45)';

/* Figur von hinten; Füße im Ursprung, u = Pixel pro Welt-Einheit */
function paintRunner(c,u,sk,o){
  o=o||{};const ph=o.ph||0,air=!!o.air,tm=o.t||0;
  const sw=Math.sin(ph),sw2=Math.sin(ph+Math.PI),f=sk.g==='f';
  const bob=air?0:Math.abs(Math.cos(ph))*.04,tw=f?.37:.45,lw=Math.max(1,u*.014);
  c.lineCap='round';c.lineJoin='round';
  const limb=(pts,w,col,hi)=>{
    c.strokeStyle=OUT;c.lineWidth=w*u+lw*2;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0]*u,-p[1]*u):c.moveTo(p[0]*u,-p[1]*u));c.stroke();
    c.strokeStyle=col;c.lineWidth=w*u;c.stroke();
    if(hi){c.strokeStyle=hi;c.lineWidth=w*u*.35;c.beginPath();pts.forEach((p,i)=>i?c.lineTo((p[0]-w*.18)*u,-p[1]*u):c.moveTo((p[0]-w*.18)*u,-p[1]*u));c.stroke()}
  };
  /* Beine */
  for(const[dx,a]of[[-.1,sw],[.1,sw2]]){
    const l=air?(dx<0?.26:.12):Math.max(0,a)*.27;
    limb([[dx,.52+bob],[dx*1.06,.3+l*.55+bob*.5],[dx*1.12,.07+l]],.15,sk.pants,sk.pants2);
    c.fillStyle=sk.shoe;c.strokeStyle=OUT;c.lineWidth=lw;c.beginPath();c.ellipse(dx*1.14*u,-(.06+l)*u,.105*u,.062*u,0,0,7);c.fill();c.stroke();
    c.fillStyle=sk.sole;c.beginPath();c.ellipse(dx*1.14*u,-(.025+l)*u,.1*u,.025*u,0,0,7);c.fill();
    c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse((dx*1.14-.03)*u,-(.075+l)*u,.035*u,.018*u,0,0,7);c.fill();
  }
  if(sk.skirt){ // Rock
    const sway=Math.sin(ph)*.02;
    const g=c.createLinearGradient(-.25*u,0,.25*u,0);g.addColorStop(0,sk.skirt);g.addColorStop(.5,sk.hood);g.addColorStop(1,sk.skirt);
    c.fillStyle=g;c.strokeStyle=OUT;c.lineWidth=lw;c.beginPath();c.moveTo(-.18*u,-(.55+bob)*u);c.lineTo(-.27*u+sway*u,-(.34+bob)*u);c.quadraticCurveTo(0,-(.28+bob)*u,.27*u+sway*u,-(.34+bob)*u);c.lineTo(.18*u,-(.55+bob)*u);c.closePath();c.fill();c.stroke();
  }
  /* Arme (hinter dem Torso) */
  const arm=(sx,sv)=>{
    const hand=.55+sv*.13+(air?.32:0)+bob;
    limb([[sx*(tw/2),.87+bob],[sx*(tw/2+.08),.7+bob+(air?.1:sv*.03)],[sx*(tw/2+.11),hand]],.1,sk.hood,sk.hood2);
    c.fillStyle=sk.head==='robot'?'#7d8aa3':sk.skin;c.beginPath();c.arc(sx*(tw/2+.11)*u,-hand*u,.058*u,0,7);c.fill();
    c.strokeStyle=sk.trim;c.lineWidth=.025*u;c.beginPath();c.moveTo(sx*(tw/2+.1)*u,-(hand+.06)*u);c.lineTo(sx*(tw/2+.13)*u,-(hand+.06)*u);c.stroke();
  };
  arm(-1,sw);arm(1,sw2);
  /* Torso */
  const ty=.92+bob,tb=.46+bob;
  const tg=c.createLinearGradient(-tw/2*u,0,tw/2*u,0);tg.addColorStop(0,sk.hood2);tg.addColorStop(.3,sk.hood);tg.addColorStop(.7,sk.hood);tg.addColorStop(1,sk.hood2);
  c.fillStyle=tg;c.strokeStyle=OUT;c.lineWidth=lw;
  c.beginPath();c.moveTo(-tw/2*u,-ty*u+.06*u);c.quadraticCurveTo(-tw/2*u,-ty*u,-tw*.38*u,-ty*u);c.lineTo(tw*.38*u,-ty*u);c.quadraticCurveTo(tw/2*u,-ty*u,tw/2*u,-ty*u+.06*u);
  c.lineTo((f?tw*.44:tw/2)*u,-tb*u);c.lineTo((f?-tw*.44:-tw/2)*u,-tb*u);c.closePath();c.fill();c.stroke();
  c.fillStyle=sk.trim;c.fillRect(-(f?tw*.44:tw/2)*u,-(tb+.045)*u,(f?tw*.88:tw)*u,.045*u); // Saum
  c.fillStyle='rgba(255,255,255,.18)';c.fillRect(-tw/2*u+.02*u,-ty*u+.07*u,.05*u,(ty-tb-.1)*u); // Glanz
  c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=lw;c.beginPath();c.moveTo(0,-ty*u+.1*u);c.lineTo(0,-(tb+.05)*u);c.stroke(); // Naht
  /* Kapuze / Kragen */
  c.fillStyle=sk.hood2;c.beginPath();c.ellipse(0,-(ty+.005)*u,.15*u,.05*u,0,0,7);c.fill();
  /* Rucksack */
  const pw=f?.24:.29;
  const pg=c.createLinearGradient(0,-(ty-.05)*u,0,-(tb+.02)*u);pg.addColorStop(0,sk.pack);pg.addColorStop(1,sk.pack2);
  c.fillStyle=pg;c.strokeStyle=OUT;c.lineWidth=lw;rrc(c,-pw/2*u,-(ty-.04)*u,pw*u,.34*u,.07*u);c.fill();c.stroke();
  c.fillStyle='rgba(0,0,0,.2)';rrc(c,-pw*.34*u,-(ty-.17)*u,pw*.68*u,.1*u,.03*u);c.fill();
  c.fillStyle=sk.trim;c.fillRect(-pw/2*u,-(ty-.115)*u,pw*u,.02*u);
  /* Kopf */
  const hyc=-(1.07+bob)*u,r=.152*u;
  c.fillStyle=sk.skin2;c.fillRect(-.04*u,hyc+r*.7,.08*u,.07*u);
  c.fillStyle=sk.skin;c.strokeStyle=OUT;c.lineWidth=lw;c.beginPath();c.arc(0,hyc,r,0,7);c.fill();c.stroke();
  c.fillStyle=sk.skin2;c.beginPath();c.ellipse(-r*.98,hyc+r*.12,r*.16,r*.24,0,0,7);c.fill();c.beginPath();c.ellipse(r*.98,hyc+r*.12,r*.16,r*.24,0,0,7);c.fill();
  const hairCap=()=>{
    c.fillStyle=sk.hair;c.beginPath();c.arc(0,hyc-r*.02,r*1.04,Math.PI*.04,Math.PI*.96,true);c.closePath();c.fill();
    c.beginPath();c.arc(0,hyc,r*1.03,0,7);c.fill();c.strokeStyle=OUT;c.lineWidth=lw;c.stroke();
    c.fillStyle=sk.hair2;c.beginPath();c.ellipse(-r*.3,hyc-r*.45,r*.4,r*.18,-.5,0,7);c.fill();
    c.fillStyle=sk.skin2;c.beginPath();c.ellipse(0,hyc+r*.92,r*.5,r*.22,0,0,Math.PI);c.fill(); // Nacken
  };
  const noHair=sk.acc==='helmet'||sk.acc==='robot';
  if(sk.style==='buns'&&!noHair){c.fillStyle=sk.hair;for(const sx of[-1,1]){c.beginPath();c.arc(sx*r*.85,hyc-r*.95,r*.42,0,7);c.fill();c.strokeStyle=OUT;c.lineWidth=lw;c.stroke();c.fillStyle=sk.hair2;c.beginPath();c.arc(sx*r*.78,hyc-r*1.05,r*.16,0,7);c.fill();c.fillStyle=sk.hair}}
  if(!noHair){hairCap();
    if(sk.style==='spiky'){c.fillStyle=sk.hair;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*r*.38-r*.2,hyc-r*.8);c.lineTo(i*r*.38,hyc-r*1.45+Math.abs(i)*r*.18);c.lineTo(i*r*.38+r*.2,hyc-r*.8);c.closePath();c.fill()}}
    if(sk.style==='bob'){c.fillStyle=sk.hair;c.strokeStyle=OUT;c.lineWidth=lw;rrc(c,-r*1.12,hyc-r*.3,r*2.24,r*1.5,r*.6);c.fill();c.stroke();c.fillStyle=sk.hair2;c.fillRect(-r*.5,hyc+r*.1,r*.3,r*.9)}
  }
  /* Zubehör */
  const A=sk.accc;
  switch(sk.acc){
    case 'cap':c.fillStyle=A;c.beginPath();c.arc(0,hyc-r*.04,r*1.14,Math.PI,0);c.closePath();c.fill();c.strokeStyle=OUT;c.lineWidth=lw;c.stroke();c.fillStyle='rgba(0,0,0,.18)';c.fillRect(-r*1.14,hyc-r*.06,r*2.28,r*.12);c.fillStyle='rgba(255,255,255,.3)';c.beginPath();c.ellipse(-r*.35,hyc-r*.7,r*.3,r*.13,-.4,0,7);c.fill();break;
    case 'bow':c.fillStyle=A;c.strokeStyle=OUT;c.lineWidth=lw;for(const sx of[-1,1]){c.beginPath();c.moveTo(sx*r*.12,hyc-r*1.0);c.lineTo(sx*r*.8,hyc-r*1.35);c.lineTo(sx*r*.8,hyc-r*.65);c.closePath();c.fill();c.stroke()}c.beginPath();c.arc(0,hyc-r*1.0,r*.17,0,7);c.fill();break;
    case 'phones':c.strokeStyle='#222';c.lineWidth=r*.2;c.beginPath();c.arc(0,hyc-r*.1,r*1.12,Math.PI,0);c.stroke();c.fillStyle=A;c.strokeStyle=OUT;c.lineWidth=lw;for(const sx of[-1,1]){rrc(c,sx*r*1.12-r*.2,hyc-r*.3,r*.4,r*.7,r*.15);c.fill();c.stroke()}c.fillStyle='#ff4d6d';for(const sx of[-1,1]){c.beginPath();c.arc(sx*r*1.12,hyc+r*.05,r*.08,0,7);c.fill()}break;
    case 'visor':c.fillStyle=A;c.globalAlpha=.9;c.fillRect(-r*1.06,hyc-r*.2,r*2.12,r*.3);c.globalAlpha=1;c.fillStyle='rgba(255,255,255,.55)';c.fillRect(-r*.9,hyc-r*.15,r*.9,r*.06);break;
    case 'mask':c.fillStyle=A;c.fillRect(-r*1.06,hyc-r*.32,r*2.12,r*.26);c.strokeStyle=A;c.lineWidth=r*.18;c.beginPath();c.moveTo(r*.9,hyc-r*.2);c.quadraticCurveTo(r*1.7+Math.sin(tm*9)*r*.3,hyc-r*.1,r*2.2+Math.sin(tm*9+1)*r*.4,hyc+r*.5+Math.sin(tm*7)*r*.2);c.stroke();break;
    case 'crown':case 'tiara':{const tall=sk.acc==='crown'?1.75:1.35;c.fillStyle=A;c.strokeStyle=OUT;c.lineWidth=lw;c.beginPath();c.moveTo(-r*.95,hyc-r*.72);c.lineTo(-r*.9,hyc-r*tall);c.lineTo(-r*.45,hyc-r*(tall-.5));c.lineTo(0,hyc-r*(tall+.2));c.lineTo(r*.45,hyc-r*(tall-.5));c.lineTo(r*.9,hyc-r*tall);c.lineTo(r*.95,hyc-r*.72);c.closePath();c.fill();c.stroke();c.fillStyle='#e63946';c.beginPath();c.arc(0,hyc-r*.95,r*.14,0,7);c.fill();c.fillStyle='#4cc9f0';c.beginPath();c.arc(-r*.5,hyc-r*.88,r*.09,0,7);c.fill();c.beginPath();c.arc(r*.5,hyc-r*.88,r*.09,0,7);c.fill();break}
    case 'helmet':{const R=r*1.38;const g=c.createRadialGradient(-R*.3,hyc-R*.4,R*.1,0,hyc,R);g.addColorStop(0,'#ffffff');g.addColorStop(1,sk.hood2);c.fillStyle=g;c.strokeStyle=OUT;c.lineWidth=lw;c.beginPath();c.arc(0,hyc,R,0,7);c.fill();c.stroke();c.fillStyle=sk.hood2;c.fillRect(-R*.55,hyc+R*.55,R*1.1,R*.4);c.fillStyle=sk.trim;c.fillRect(-R,hyc-R*.08,R*2,R*.1);c.fillStyle=A;rrc(c,-R*.3,hyc-R*.5,R*.6,R*.3,R*.1);c.fill();c.strokeStyle=sk.hood2;c.lineWidth=R*.07;c.beginPath();c.moveTo(R*.6,hyc-R*.7);c.lineTo(R*.85,hyc-R*1.15);c.stroke();c.fillStyle='#ff4d6d';c.beginPath();c.arc(R*.85,hyc-R*1.15,R*.09,0,7);c.fill();break}
    case 'robot':c.fillStyle='#b9c4d9';c.strokeStyle=OUT;c.lineWidth=lw;rrc(c,-r*1.12,hyc-r*1.1,r*2.24,r*2.2,r*.3);c.fill();c.stroke();c.fillStyle='#8592ad';c.fillRect(-r*1.12,hyc+r*.2,r*2.24,r*.16);c.fillStyle=A;c.fillRect(-r*.5,hyc-r*.45,r,r*.18);c.strokeStyle='#8592ad';c.lineWidth=r*.12;c.beginPath();c.moveTo(0,hyc-r*1.1);c.lineTo(0,hyc-r*1.7);c.stroke();c.fillStyle='#ff4d6d';c.beginPath();c.arc(0,hyc-r*1.7,r*.2,0,7);c.fill();break;
  }
  /* hängende Haare (nach dem Zubehör) */
  const sway=Math.sin(tm*9+ph*.5)*.06+(air?-.05:0);
  const hairPath=(w,len,col,col2)=>{c.fillStyle=col;c.strokeStyle=OUT;c.lineWidth=lw;c.beginPath();c.moveTo(-w*u,hyc+r*.25);c.quadraticCurveTo(-(w+.05)*u+sway*u,hyc+len*u*.55,(sway*1.8)*u-w*.5*u,hyc+len*u);c.lineTo(sway*1.8*u+w*.5*u,hyc+len*u);c.quadraticCurveTo((w+.05)*u+sway*u,hyc+len*u*.55,w*u,hyc+r*.25);c.closePath();c.fill();c.stroke();c.fillStyle=col2;c.beginPath();c.ellipse((-w*.35+sway*.6)*u,hyc+len*u*.5,w*.18*u,len*u*.32,.05,0,7);c.fill()};
  if(sk.style==='long')hairPath(r/u*.95,.3,sk.hair,sk.hair2);
  if(sk.style==='ponytail'){
    const hel=sk.acc==='helmet',y0=hel?hyc+r*1.15:hyc-r*.1,tx=sway*1.6*u+(air?-.08*u:0),ty2=hyc+r*(hel?3.2:2.6);
    c.strokeStyle=OUT;c.lineWidth=.13*u+lw*2;c.beginPath();c.moveTo(0,y0);c.quadraticCurveTo(r*(hel?.5:.9)+tx*.5,(y0+ty2)/2,tx,ty2);c.stroke();
    c.strokeStyle=sk.hair;c.lineWidth=.13*u;c.stroke();c.strokeStyle=sk.hair2;c.lineWidth=.04*u;c.beginPath();c.moveTo(-.02*u,y0);c.quadraticCurveTo(r*(hel?.5:.85)+tx*.5,(y0+ty2)/2,tx-.02*u,ty2);c.stroke();
    c.fillStyle=sk.tie||sk.accc||'#fff';c.beginPath();c.arc(r*.06,y0,r*.22,0,7);c.fill();
  }
  if(sk.style==='braid'){
    c.fillStyle=sk.hair;c.strokeStyle=OUT;c.lineWidth=lw;
    for(let i=0;i<5;i++){const bx=Math.sin(tm*7+i*.7)*.03*u*(i+1)*.6,by=hyc+r*.5+i*r*.52;c.beginPath();c.ellipse(bx,by,r*.3,r*.3,0,0,7);c.fill();c.stroke();c.fillStyle=i%2?sk.hair:sk.hair2}
    c.fillStyle=sk.trim;c.beginPath();c.arc(Math.sin(tm*7+3.5)*.12*u,hyc+r*.5+5*r*.52,r*.18,0,7);c.fill();
  }
}

/* ---------- Wahrzeichen (Silhouetten mit Licht) ---------- */
function lattice(c,x,y,h,w,col,lit,steps){ // Gitterstreben
  c.strokeStyle=lit;c.globalAlpha=.35;c.lineWidth=Math.max(1,w*.006);c.beginPath();
  for(let i=0;i<steps;i++){const t0=i/steps,t1=(i+1)/steps,w0=w*(.34*(1-t0)+.02),w1=w*(.34*(1-t1)+.02);c.moveTo(x-w0/2,y-h*.38-t0*h*.5);c.lineTo(x+w1/2,y-h*.38-t1*h*.5);c.moveTo(x+w0/2,y-h*.38-t0*h*.5);c.lineTo(x-w1/2,y-h*.38-t1*h*.5)}
  c.stroke();c.globalAlpha=1;
}
const LAND={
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
const MAP_ORDER=['city','shanghai','seoul','paris','vegas','newyork','london','synth','moon'];

/* Niveau → grobes Sprachniveau (GER) */
function cefrFor(level){
  const m=/(\d+)\. Klasse/.exec(level);
  if(/Kindergarten/i.test(level))return'A1 (nur ganz einfache Wörter und Sätze)';
  if(/Uni|Hochschule/i.test(level))return'B2–C1';
  if(/Berufsschule|Ausbildung/i.test(level))return'B1';
  const n=m?+m[1]:5;
  return n<=4?'A1':n<=6?'A1–A2':n<=8?'A2':n<=10?'B1':'B1–B2';
}
