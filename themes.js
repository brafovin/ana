/* =========================================================
   Skins, Maps, Figuren-Zeichnung (wird vor dem Hauptskript geladen)
========================================================= */
const SKINS=[
 {id:'classic',name:'Classic',price:0,hood:'#ffb703',arm:'#e89a00',pants:'#2d3a8c',shoe:'#ff4d6d',pack:'#12c2a5',skin:'#f1c27d',hair:'#3b2a20',head:'cap',hc:'#e63946'},
 {id:'ocean',name:'Ozean',price:120,hood:'#2fa8e6',arm:'#1b7fb8',pants:'#16324f',shoe:'#ffd23f',pack:'#ff5ca8',skin:'#e0ac69',hair:'#2a1a10',head:'cap',hc:'#ffd23f'},
 {id:'neon',name:'Neon',price:250,hood:'#ff2fb0',arm:'#c4157f',pants:'#1a1040',shoe:'#00f0ff',pack:'#00f0ff',skin:'#f1c27d',hair:'#00f0ff',head:'cap',hc:'#8a5cff'},
 {id:'ninja',name:'Ninja',price:350,hood:'#2a2a33',arm:'#16161c',pants:'#1c1c24',shoe:'#e63946',pack:'#e63946',skin:'#f1c27d',hair:'#16161c',head:'ninja',hc:'#e63946'},
 {id:'robot',name:'Robo',price:500,hood:'#9aa7bd',arm:'#6c7a92',pants:'#4a5670',shoe:'#2ee59d',pack:'#2ee59d',skin:'#c5cfdf',hair:'#4a5670',head:'robot',hc:'#2ee59d'},
 {id:'astro',name:'Astronaut',price:600,hood:'#f4f4f8',arm:'#d4d7e6',pants:'#e6e8f2',shoe:'#8a8fa8',pack:'#b0b5cc',skin:'#f1c27d',hair:'#f4f4f8',head:'helmet',hc:'#ffd23f'},
 {id:'gold',name:'Gold-König',price:900,hood:'#ffd23f',arm:'#e0a800',pants:'#7a2cff',shoe:'#ffd23f',pack:'#e63946',skin:'#f1c27d',hair:'#5a3a1a',head:'crown',hc:'#ffd23f'}
];
const skinById=id=>SKINS.find(s=>s.id===id)||SKINS[0];

function rrc(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}

/* Figur von hinten; Füße im Ursprung, u = Pixel pro Welt-Einheit */
function paintRunner(c,u,sk,o){
  o=o||{};const ph=o.ph||0,sw=Math.sin(ph),sw2=Math.sin(ph+Math.PI),air=!!o.air;
  const l1=air?.2:Math.max(0,sw)*.22,l2=air?.1:Math.max(0,sw2)*.22,bob=air?0:Math.abs(Math.cos(ph))*.035;
  c.lineCap='round';
  for(const[dx,l]of[[-.1,l1],[.1,l2]]){
    c.strokeStyle=sk.pants;c.lineWidth=.15*u;c.beginPath();c.moveTo(dx*u,-(.5+bob)*u);c.lineTo(dx*1.1*u,-(.04+l)*u);c.stroke();
    c.fillStyle=sk.shoe;c.beginPath();c.ellipse(dx*1.1*u,-(.04+l)*u,.095*u,.055*u,0,0,7);c.fill();
  }
  const arm=(sx,sv)=>{const hx=sx*.34,hyv=.55+bob+sv*.1+(air?.3:0);
    c.strokeStyle=sk.arm;c.lineWidth=.11*u;c.beginPath();c.moveTo(sx*.2*u,-(.84+bob)*u);c.lineTo(hx*u,-hyv*u);c.stroke();
    c.fillStyle=sk.head==='robot'?'#6c7a92':sk.skin;c.beginPath();c.arc(hx*u,-hyv*u,.06*u,0,7);c.fill()};
  arm(-1,sw);arm(1,sw2);
  c.fillStyle=sk.hood;rrc(c,-.22*u,-(.92+bob)*u,.44*u,.47*u,.1*u);c.fill();
  c.fillStyle=sk.pack;rrc(c,-.15*u,-(.88+bob)*u,.3*u,.36*u,.06*u);c.fill();
  c.fillStyle='rgba(0,0,0,.25)';c.fillRect(-.15*u,-(.7+bob)*u,.3*u,.03*u);
  const hyc=-(1.06+bob)*u,r=.15*u;
  switch(sk.head){
    case 'helmet':
      c.fillStyle='#f4f4f8';c.beginPath();c.arc(0,hyc,.2*u,0,7);c.fill();
      c.fillStyle='#c9ccdd';c.beginPath();c.arc(0,hyc,.2*u,0,Math.PI);c.fill();
      c.fillStyle=sk.hc;rrc(c,-.07*u,hyc-.04*u,.14*u,.1*u,.03*u);c.fill();
      c.strokeStyle='#c9ccdd';c.lineWidth=.03*u;c.beginPath();c.moveTo(.12*u,hyc-.14*u);c.lineTo(.2*u,hyc-.3*u);c.stroke();
      c.fillStyle='#ff4d6d';c.beginPath();c.arc(.2*u,hyc-.3*u,.03*u,0,7);c.fill();break;
    case 'robot':
      c.fillStyle='#b8c3d8';rrc(c,-.17*u,hyc-.16*u,.34*u,.32*u,.05*u);c.fill();
      c.fillStyle='#6c7a92';c.fillRect(-.17*u,hyc+.05*u,.34*u,.04*u);
      c.fillStyle=sk.hc;c.fillRect(-.05*u,hyc-.08*u,.1*u,.04*u);
      c.strokeStyle='#6c7a92';c.lineWidth=.025*u;c.beginPath();c.moveTo(0,hyc-.16*u);c.lineTo(0,hyc-.3*u);c.stroke();
      c.fillStyle='#ff4d6d';c.beginPath();c.arc(0,hyc-.3*u,.035*u,0,7);c.fill();break;
    case 'ninja':
      c.fillStyle='#16161c';c.beginPath();c.arc(0,hyc,r*1.02,0,7);c.fill();
      c.fillStyle=sk.hc;c.fillRect(-r*1.02,hyc-.025*u,r*2.04,.05*u);
      c.fillRect(r*.7,hyc-.01*u,.16*u,.03*u);c.fillRect(r*.7,hyc+.03*u,.13*u,.03*u);break;
    case 'crown':
      c.fillStyle=sk.skin;c.beginPath();c.arc(0,hyc,r,0,7);c.fill();
      c.fillStyle=sk.hair;c.beginPath();c.arc(0,hyc,r,0,Math.PI);c.fill();
      c.fillStyle=sk.hc;c.beginPath();c.moveTo(-r,hyc-r*.6);c.lineTo(-r*.9,hyc-r*1.7);c.lineTo(-r*.4,hyc-r*1.05);c.lineTo(0,hyc-r*1.9);c.lineTo(r*.4,hyc-r*1.05);c.lineTo(r*.9,hyc-r*1.7);c.lineTo(r,hyc-r*.6);c.closePath();c.fill();
      c.fillStyle='#e63946';c.beginPath();c.arc(0,hyc-r*.85,r*.14,0,7);c.fill();break;
    default:
      c.fillStyle=sk.skin;c.beginPath();c.arc(0,hyc,r,0,7);c.fill();
      c.fillStyle=sk.hair;c.beginPath();c.arc(0,hyc,r,0,Math.PI);c.fill();
      c.fillStyle=sk.hc;c.beginPath();c.arc(0,hyc-.01*u,r*1.12,Math.PI,0);c.fill();c.fillRect(-r*1.12,hyc-.012*u,r*2.24,.03*u);
  }
}

/* ---------- Wahrzeichen (Silhouetten am Horizont) ---------- */
const LAND={
  eiffel(c,x,y,h,w){c.beginPath();c.moveTo(x-w*.5,y);c.lineTo(x-w*.18,y-h*.42);c.lineTo(x-w*.07,y-h*.72);c.lineTo(x-w*.015,y-h*.97);c.lineTo(x,y-h);c.lineTo(x+w*.015,y-h*.97);c.lineTo(x+w*.07,y-h*.72);c.lineTo(x+w*.18,y-h*.42);c.lineTo(x+w*.5,y);c.lineTo(x+w*.22,y);c.quadraticCurveTo(x,y-h*.3,x-w*.22,y);c.closePath();c.fill();c.fillRect(x-w*.2,y-h*.43,w*.4,h*.03)},
  bigben(c,x,y,h,w){c.fillRect(x-w*.12,y-h*.78,w*.24,h*.78);c.beginPath();c.moveTo(x-w*.15,y-h*.78);c.lineTo(x,y-h);c.lineTo(x+w*.15,y-h*.78);c.closePath();c.fill();c.fillRect(x-w*.9,y-h*.28,w*.78,h*.28);c.fillRect(x+w*.12,y-h*.22,w*.7,h*.22);c.fillStyle='rgba(255,230,160,.9)';c.beginPath();c.arc(x,y-h*.62,w*.075,0,7);c.fill()},
  pearl(c,x,y,h,w){c.fillRect(x-w*.03,y-h*.9,w*.06,h*.9);c.beginPath();c.arc(x,y-h*.24,w*.17,0,7);c.fill();c.beginPath();c.arc(x,y-h*.58,w*.1,0,7);c.fill();c.beginPath();c.arc(x,y-h*.84,w*.055,0,7);c.fill();c.fillRect(x-w*.012,y-h,w*.024,h*.12);c.beginPath();c.moveTo(x-w*.22,y);c.lineTo(x-w*.03,y-h*.15);c.lineTo(x+w*.03,y-h*.15);c.lineTo(x+w*.22,y);c.closePath();c.fill()},
  nseoul(c,x,y,h,w){c.beginPath();c.moveTo(x-w*.06,y);c.lineTo(x-w*.025,y-h*.6);c.lineTo(x+w*.025,y-h*.6);c.lineTo(x+w*.06,y);c.closePath();c.fill();c.beginPath();c.ellipse(x,y-h*.64,w*.16,h*.045,0,0,7);c.fill();c.fillRect(x-w*.012,y-h,w*.024,h*.38);c.beginPath();c.moveTo(x-w*.2,y);c.lineTo(x-w*.12,y-h*.12);c.lineTo(x+w*.12,y-h*.12);c.lineTo(x+w*.2,y);c.closePath();c.fill()},
  empire(c,x,y,h,w){c.fillRect(x-w*.26,y-h*.5,w*.52,h*.5);c.fillRect(x-w*.18,y-h*.68,w*.36,h*.2);c.fillRect(x-w*.11,y-h*.82,w*.22,h*.15);c.fillRect(x-w*.06,y-h*.92,w*.12,h*.11);c.fillRect(x-w*.012,y-h,w*.024,h*.1)},
  strato(c,x,y,h,w){c.beginPath();c.moveTo(x-w*.05,y);c.lineTo(x-w*.025,y-h*.8);c.lineTo(x+w*.025,y-h*.8);c.lineTo(x+w*.05,y);c.closePath();c.fill();c.beginPath();c.ellipse(x,y-h*.82,w*.2,h*.035,0,0,7);c.fill();c.fillRect(x-w*.07,y-h*.86,w*.14,h*.05);c.fillRect(x-w*.012,y-h,w*.024,h*.16)}
};

/* ---------- Maps ---------- */
const MAPS={
 city:{name:'Stadt',sub:'Standard',emoji:'🏙️',price:0,
  sky:['#1d2a72','#7b4fb5','#ff9eb5'],fog:[255,166,190],glow:'255,230,160',g:['rgb(210,130,170)','rgb(70,64,110)','rgb(40,38,74)'],t:['rgb(225,150,180)','rgb(92,92,132)','rgb(72,72,108)'],
  sleep:[128,100,92],curb:'rgba(255,210,63,.75)',sk:'rgba(120,70,150,',lm:'rgba(70,40,110,.8)',land:[],
  bc:[[84,70,170],[52,120,170],[160,78,140],[70,150,140],[205,120,100],[100,100,190],[60,70,140]],win:[255,226,140],lit:.55,hmin:3,hmax:12},
 shanghai:{name:'Shanghai',sub:'China',emoji:'🇨🇳',price:500,
  sky:['#0b1d3a','#1f4f8f','#ff8fb3'],fog:[214,150,190],glow:'255,190,230',g:['rgb(170,110,170)','rgb(40,50,90)','rgb(24,30,60)'],t:['rgb(190,130,180)','rgb(60,70,110)','rgb(46,54,90)'],
  sleep:[90,90,130],curb:'rgba(0,240,255,.8)',sk:'rgba(40,60,120,',lm:'rgba(20,30,70,.92)',land:['pearl'],
  bc:[[30,70,120],[40,100,140],[70,60,130],[20,50,90],[90,60,140]],win:[120,240,255],win2:[255,120,200],lit:.75,hmin:5,hmax:17},
 seoul:{name:'Seoul',sub:'Südkorea',emoji:'🇰🇷',price:500,
  sky:['#2a1b4d','#a14f9e','#ffc1a8'],fog:[255,190,185],glow:'255,220,200',g:['rgb(220,150,170)','rgb(70,60,100)','rgb(44,38,70)'],t:['rgb(235,170,185)','rgb(96,88,130)','rgb(76,70,110)'],
  sleep:[140,100,110],curb:'rgba(255,150,200,.85)',sk:'rgba(110,60,130,',lm:'rgba(60,30,90,.85)',land:['nseoul'],
  bc:[[170,120,150],[120,130,170],[200,140,150],[90,100,150],[150,90,130]],win:[255,240,170],win2:[255,160,210],lit:.6,hmin:4,hmax:13},
 paris:{name:'Paris',sub:'Frankreich',emoji:'🇫🇷',price:600,
  sky:['#4a6fb5','#f0a77f','#ffe0b5'],fog:[255,215,180],glow:'255,240,200',g:['rgb(225,190,150)','rgb(110,100,110)','rgb(84,78,92)'],t:['rgb(235,205,165)','rgb(128,120,130)','rgb(104,98,112)'],
  sleep:[150,130,110],curb:'rgba(255,255,255,.8)',sk:'rgba(150,110,120,',lm:'rgba(90,70,100,.8)',land:['eiffel'],
  bc:[[226,205,170],[210,190,160],[196,176,150],[232,214,185],[180,160,140]],win:[255,210,120],lit:.5,hmin:3.5,hmax:6.5},
 vegas:{name:'Las Vegas',sub:'USA',emoji:'🎰',price:700,
  sky:['#0a0220','#3b0a5c','#ff3d9a'],fog:[200,60,150],glow:'255,120,200',g:['rgb(130,40,120)','rgb(34,22,56)','rgb(18,12,34)'],t:['rgb(150,50,130)','rgb(48,34,76)','rgb(34,24,58)'],
  sleep:[90,50,110],curb:'rgba(255,230,60,.9)',sk:'rgba(80,20,100,',lm:'rgba(30,10,60,.95)',land:['strato'],
  bc:[[40,20,70],[60,30,90],[30,40,90],[70,20,80]],win:[255,60,200],win2:[0,240,255],lit:.85,hmin:5,hmax:16},
 newyork:{name:'New York',sub:'USA',emoji:'🗽',price:600,
  sky:['#1a2550','#c26a4a','#ffc080'],fog:[255,190,140],glow:'255,220,150',g:['rgb(220,150,110)','rgb(70,62,80)','rgb(44,40,58)'],t:['rgb(235,170,125)','rgb(92,86,104)','rgb(72,68,88)'],
  sleep:[120,96,86],curb:'rgba(255,200,60,.85)',sk:'rgba(110,60,70,',lm:'rgba(60,34,60,.9)',land:['empire'],
  bc:[[150,70,60],[110,80,80],[130,110,100],[90,90,110],[170,100,80]],win:[255,225,150],lit:.6,hmin:6,hmax:19},
 london:{name:'London',sub:'Großbritannien',emoji:'🇬🇧',price:600,
  sky:['#4b5a78','#8794ad','#d8d8dc'],fog:[200,204,214],glow:'235,235,245',g:['rgb(176,180,190)','rgb(80,84,96)','rgb(58,62,74)'],t:['rgb(190,194,204)','rgb(100,104,118)','rgb(80,84,98)'],
  sleep:[110,104,100],curb:'rgba(230,60,60,.85)',sk:'rgba(100,110,130,',lm:'rgba(60,66,86,.85)',land:['bigben'],
  bc:[[120,85,75],[100,100,110],[140,110,90],[80,85,100],[150,120,100]],win:[255,230,160],lit:.4,hmin:3,hmax:8},
 synth:{name:'Synthwave',sub:'Neon-Ästhetik',emoji:'🌆',price:800,
  sky:['#0b0221','#4a0e8f','#ff2e88'],fog:[255,60,150],glow:'255,120,200',g:['rgb(255,46,136)','rgb(30,8,60)','rgb(16,4,40)'],t:['rgb(255,80,160)','rgb(44,14,84)','rgb(30,8,64)'],
  sleep:[160,40,140],curb:'rgba(0,240,255,.95)',sk:'rgba(90,20,120,',lm:'rgba(40,10,80,.9)',land:[],sun:true,grid:'rgba(0,240,255,.5)',neon:'rgba(0,240,255,.9)',
  bc:[[30,10,60],[50,10,90],[20,20,70]],win:[0,240,255],win2:[255,46,136],lit:.7,hmin:4,hmax:14},
 moon:{name:'Mond',sub:'nur mit Astronaut-Skin',emoji:'🌙',price:1000,moon:true,
  sky:['#000000','#05060f','#1a1d33'],fog:[30,32,52],glow:'120,130,200',g:['rgb(60,62,86)','rgb(130,132,150)','rgb(112,114,134)'],t:['rgb(70,72,98)','rgb(150,152,168)','rgb(128,130,148)'],
  sleep:[100,102,120],curb:'rgba(200,200,225,.5)',sk:'rgba(60,62,90,',lm:'rgba(0,0,0,0)',land:[],stars:true,earth:true,craters:true,
  bc:[[120,122,135],[100,102,118],[140,142,150],[90,92,108]],win:null,lit:0,hmin:.6,hmax:2.4,wmin:1.2,wmax:3}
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
