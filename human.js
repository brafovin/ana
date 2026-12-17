/* =========================================================
   Realistischere Figuren: Menschen, Superhelden, Tiere und Verfolger
   (Halb-realistischer Stil: natürliche Proportionen, weiche Schattierung, keine Umrisse)
========================================================= */
const _cc={};
function hx(h){let v=_cc[h];if(v)return v;const n=parseInt(h.slice(1),16);v=_cc[h]=[(n>>16)&255,(n>>8)&255,n&255];return v}
function shade(h,k,a){const c=hx(h);return 'rgba('+Math.min(255,c[0]*k|0)+','+Math.min(255,c[1]*k|0)+','+Math.min(255,c[2]*k|0)+','+(a==null?1:a)+')'}
function mixc(a,b,t){const A=hx(a),B=hx(b);return 'rgb('+((A[0]+(B[0]-A[0])*t)|0)+','+((A[1]+(B[1]-A[1])*t)|0)+','+((A[2]+(B[2]-A[2])*t)|0)+')'}
function hexShade(h,k){const c=hx(h);const f=v=>Math.max(0,Math.min(255,v*k|0)).toString(16).padStart(2,'0');return '#'+f(c[0])+f(c[1])+f(c[2])}
const hh=n=>{n=Math.imul(n^(n>>>15),2246822519);n^=n>>>13;n=Math.imul(n,3266489917);return((n^(n>>>16))>>>0)/4294967296};

/* ---------- Skins ---------- */
const HUMAN_BASE={h:1.45,build:'m',skin:'#d8a47a',hair:'#2a1c12',hairHi:'#5b3f28',style:'short',top:'#4a6fa5',trim:'#ffffff',topType:'tee',bot:'#2b3a55',botType:'jeans',shoe:'#e8e8e8',sole:'#ffffff'};
const H=(o)=>Object.assign({},HUMAN_BASE,o,{kind:'human'});
const A=(o)=>Object.assign({scale:1,tail:'long',pattern:'none'},o,{kind:'animal'});
const SKINS=[
 // --- Menschen ---
 H({id:'max',name:'Max',cat:'human',price:0,skin:'#d9a67c',hair:'#3a281a',hairHi:'#6a4a2e',style:'short',top:'#2f6f9f',topType:'hoodie',topD:'#1f4d73',bot:'#2c3548',botType:'jeans',shoe:'#d33a3a',sole:'#f2f2f2',pack:'#2e3b34'}),
 H({id:'mia',name:'Mia',cat:'human',price:0,build:'f',h:1.4,skin:'#e8b894',hair:'#7a4a28',hairHi:'#b07a48',style:'ponytail',top:'#cf5a64',topType:'hoodie',topD:'#9c3b45',bot:'#28303f',botType:'leggings',shoe:'#f4f4f4',sole:'#e86a7a',pack:'#3a3f55'}),
 H({id:'luna',name:'Luna',cat:'human',price:150,build:'f',h:1.42,skin:'#c68a62',hair:'#17100c',hairHi:'#3f2c22',style:'long',top:'#6a4fb0',topType:'jacket',topD:'#47337f',bot:'#1f2433',botType:'leggings',shoe:'#f4d03f',sole:'#ffffff'}),
 H({id:'kai',name:'Kai',cat:'human',price:200,skin:'#8a5a3a',hair:'#0f0b08',hairHi:'#2c2118',style:'buzz',top:'#e8e8ea',topType:'tee',topD:'#b9bac0',bot:'#1d2a3f',botType:'jeans',shoe:'#f08a1f',sole:'#ffffff',pack:'#3b3b40'}),
 H({id:'sakura',name:'Sakura',cat:'human',price:300,build:'f',h:1.4,skin:'#f0cdb0',hair:'#14100f',hairHi:'#3a302c',style:'bun',top:'#e9edf5',topType:'blouse',topD:'#b8c2d6',bot:'#273354',botType:'skirt',shoe:'#1c1c22',sole:'#101014',pack:'#8a3b3b'}),
 H({id:'ninja',name:'Ninja',cat:'human',price:350,top:'#1c1d22',topType:'jacket',topD:'#0e0f12',bot:'#17181c',botType:'pants',shoe:'#0e0f12',sole:'#303036',skin:'#d2a07a',hair:'#111',style:'hood',mask:'#c0392b'}),
 H({id:'kunoichi',name:'Kunoichi',cat:'human',price:400,build:'f',h:1.42,top:'#3a2b4f',topType:'jacket',topD:'#231a33',bot:'#16121f',botType:'leggings',shoe:'#12101a',sole:'#2b2638',skin:'#efc9a8',hair:'#120d17',hairHi:'#3c2f54',style:'braid',mask:'#b83a52'}),
 H({id:'astro',name:'Astronaut',cat:'human',price:600,space:true,top:'#f2f3f7',topType:'astro',topD:'#c3c6d4',bot:'#eceef4',botType:'astro',shoe:'#8d92a6',sole:'#d4d7e2',style:'helmet',pack:'#d9dce8',trim:'#d4492a'}),
 H({id:'astrof',name:'Astronautin',cat:'human',price:600,space:true,build:'f',h:1.4,top:'#f5f2f8',topType:'astro',topD:'#c9c3d8',bot:'#eeeaf4',botType:'astro',shoe:'#938da8',sole:'#d6d2e2',style:'helmet',pack:'#dcd7e8',trim:'#d0407a',hair:'#d9a441',hairHi:'#f0cd7a',tail:true}),
 // --- 3D-Menschen (echte Modelle, siehe beast3d.js) ---
 H({id:'jogger',name:'Jogger Tom',cat:'human',price:300,build:'m',h:1.7,skin:'#d9a67c',hair:'#4a3020',style:'short',top:'#d8d8dc',topType:'tee',bot:'#2a2a30',botType:'shorts',shoe:'#4aa8e8',sole:'#fff',glb:{url:'models/jogger.b64.txt',yaw:Math.PI,h3:1.7,mirror:true,bob:.8}}),
 H({id:'joggerin',name:'Joggerin Lea',cat:'human',price:300,build:'f',h:1.62,skin:'#e8b894',hair:'#1c1410',style:'ponytail',top:'#f07a6a',topType:'tank',bot:'#1c1c22',botType:'leggings',shoe:'#f4f4f4',sole:'#fff',glb:{url:'models/joggerin.b64.txt',yaw:Math.PI,h3:1.62,mirror:true,bob:.8}}),
 H({id:'sprinter',name:'Sprinter Ben',cat:'human',price:350,build:'m',h:1.75,skin:'#d2a07a',hair:'#2a1c12',style:'short',top:'#2a7ad8',topType:'tee',bot:'#16161c',botType:'shorts',shoe:'#e8501c',sole:'#fff',glb:{url:'models/sprinter.b64.txt',yaw:Math.PI,h3:1.75,mirror:true,bob:.8}}),
 H({id:'zopf',name:'Anna',cat:'human',price:300,build:'f',h:1.62,skin:'#e8bd98',hair:'#6a4028',style:'ponytail',top:'#b8bcc4',topType:'hoodie',bot:'#1c1c22',botType:'leggings',shoe:'#f4f4f4',sole:'#fff',glb:{url:'models/zopf.b64.txt',yaw:Math.PI,h3:1.62,mirror:true,bob:.8}}),
 H({id:'sana',name:'Sana',cat:'human',price:300,build:'f',h:1.6,skin:'#d0a07c',hair:'#14100f',style:'hood',top:'#1f9a8a',topType:'hoodie',bot:'#16161c',botType:'leggings',shoe:'#f4f4f4',sole:'#fff',glb:{url:'models/sana.b64.txt',yaw:Math.PI,h3:1.6,mirror:true,bob:.8}}),
 H({id:'kicker',name:'Kicker Leo',cat:'human',price:350,build:'m',h:1.76,skin:'#e0b090',hair:'#2a1c12',style:'short',top:'#d82a2a',topType:'tee',bot:'#f2f2f2',botType:'shorts',shoe:'#16161c',sole:'#fff',glb:{url:'models/kicker.b64.txt',yaw:Math.PI,h3:1.75,mirror:true,bob:.8}}),
 H({id:'futsal',name:'Futsal Ali',cat:'human',price:350,build:'m',h:1.74,skin:'#b98258',hair:'#14100f',style:'short',top:'#d82a2a',topType:'tee',bot:'#16161c',botType:'shorts',shoe:'#16161c',sole:'#fff',glb:{url:'models/futsal.b64.txt',yaw:Math.PI,h3:1.74,mirror:true,bob:.8}}),
 H({id:'briefbote',name:'Briefträger',cat:'human',price:300,build:'m',h:1.74,skin:'#e0b090',hair:'#2a1c12',style:'cap',top:'#7aa8d8',topType:'tee',bot:'#2a2f3a',botType:'shorts',shoe:'#3a3a40',sole:'#222',glb:{url:'models/briefbote.b64.txt',yaw:Math.PI,h3:1.74,mirror:true,bob:.8}}),
 H({id:'hockey',name:'Hockey-Spieler',cat:'human',price:350,build:'m',h:1.74,skin:'#e0b090',hair:'#2a1c12',style:'short',top:'#2a6ad8',topType:'tee',bot:'#e8eaee',botType:'shorts',shoe:'#2a3fa0',sole:'#fff',glb:{url:'models/hockey.b64.txt',yaw:Math.PI,h3:1.74,mirror:true,bob:.8}}),
 H({id:'rugby',name:'Rugby Eva',cat:'human',price:350,build:'f',h:1.66,skin:'#e8bd98',hair:'#4a3020',style:'ponytail',top:'#1f4a9c',topType:'tee',bot:'#16161c',botType:'shorts',shoe:'#16161c',sole:'#fff',glb:{url:'models/rugby.b64.txt',yaw:Math.PI,h3:1.66,mirror:true,bob:.8}}),
 H({id:'footballer',name:'Football-Läufer',cat:'human',price:400,build:'m',h:1.8,skin:'#d9a67c',hair:'#2a1c12',style:'helmet',top:'#f2f2f4',topType:'tee',bot:'#16161c',botType:'pants',shoe:'#16161c',sole:'#222',glb:{url:'models/footballer.b64.txt',yaw:Math.PI,h3:1.8,mirror:true,bob:.8}}),
 // --- 3D-Helden und Bösewichte ---
 H({id:'heldteal',name:'Teal-Held',cat:'hero',price:1000,build:'hero',h:1.55,top:'#1f9aa0',topType:'hero',topD:'#0f6a70',bot:'#16403f',botType:'hero',shoe:'#d8d8e0',sole:'#888',skin:'#d9a67c',hair:'#2a1c12',style:'cowl',cape:'#e8e8ee',capeD:'#b0b0ba',emblem:'#ffffff',mask:'#1f9aa0',belt:'#d9b13b',gloves:'#d8d8e0',glb:{url:'models/heldteal.b64.txt',yaw:Math.PI,h3:1.7,mirror:true,bob:.8,bob:.6}}),
 H({id:'heldin',name:'Heldin Nova',cat:'hero',price:1000,build:'hero',f:true,h:1.5,top:'#7a3ac8',topType:'hero',topD:'#4a1f88',bot:'#2a1650',botType:'hero',shoe:'#e8e8ee',sole:'#888',skin:'#eec3a0',hair:'#1c1410',hairHi:'#5a3a7a',style:'long',cape:'#e8e8ee',capeD:'#b0b0ba',emblem:'#ffffff',mask:'#7a3ac8',belt:'#d9b13b',gloves:'#e8e8ee',glb:{url:'models/heldin.b64.txt',yaw:Math.PI,h3:1.6,mirror:true,bob:.8,bob:.6}}),
 H({id:'cyberninja',name:'Cyber-Ninja',cat:'hero',price:1100,build:'hero',h:1.55,top:'#2a2f3a',topType:'hero',topD:'#14161c',bot:'#1c1f28',botType:'hero',shoe:'#14161c',sole:'#000',skin:'#d9a67c',hair:'#111',style:'hood',emblem:'#3ae8ff',mask:'#14161c',belt:'#3ae8ff',gloves:'#2a2f3a',plates:'#3ae8ff',glb:{url:'models/cyberninja.b64.txt',yaw:Math.PI,h3:1.7,mirror:true,bob:.8,bob:.6}}),
 H({id:'schattenninja',name:'Schatten-Ninja',cat:'hero',price:900,build:'hero',h:1.55,top:'#16161c',topType:'hero',topD:'#08080c',bot:'#101014',botType:'hero',shoe:'#0a0a0d',sole:'#000',skin:'#d2a07a',hair:'#111',style:'hood',mask:'#16161c',belt:'#3a3a44',gloves:'#16161c',glb:{url:'models/schattenninja.b64.txt',yaw:Math.PI,h3:1.7,mirror:true,bob:.8,bob:.6}}),
 H({id:'kunoichi3d',name:'Nacht-Kunoichi',cat:'hero',price:900,build:'hero',f:true,h:1.5,top:'#1a1a2a',topType:'hero',topD:'#0a0a16',bot:'#12121e',botType:'hero',shoe:'#0a0a12',sole:'#000',skin:'#efc9a8',hair:'#120d17',style:'hood',mask:'#1a1a2a',belt:'#3a3a5a',gloves:'#1a1a2a',glb:{url:'models/kunoichi3d.b64.txt',yaw:Math.PI,h3:1.62,mirror:true,bob:.8,bob:.6}}),
 H({id:'vampirjaeger',name:'Vampirjäger',cat:'hero',price:1000,build:'m',h:1.78,top:'#5a3a22',topType:'jacket',topD:'#3a2414',bot:'#2a2018',botType:'pants',shoe:'#1c1410',sole:'#000',skin:'#d9a67c',hair:'#2a1c12',style:'hat',cap:'#3a2a1c',hatBand:'#b8902f',glb:{url:'models/vampirjaeger.b64.txt',yaw:Math.PI,h3:1.8,mirror:true,bob:.8,bob:.6}}),
 H({id:'superschurke',name:'Superschurke',cat:'villain',price:1200,build:'hero',h:1.7,top:'#15151c',topType:'hero',topD:'#08080c',bot:'#101016',botType:'hero',shoe:'#0a0a0d',sole:'#000',skin:'#d9d2d6',hair:'#0c0c10',style:'cowl',cape:'#1a1a22',capeD:'#08080c',emblem:'#ff3b3b',mask:'#15151c',belt:'#7a1020',gloves:'#7a1020',glb:{url:'models/superschurke.b64.txt',yaw:Math.PI,h3:1.8,mirror:true,bob:.8,bob:.6}}),
 H({id:'clown3d',name:'Zirkusclown',cat:'villain',price:1000,build:'m',h:1.7,top:'#f2f2f4',topType:'jacket',topD:'#c4c4cc',bot:'#e8e2d0',botType:'pants',shoe:'#d92b2b',sole:'#7a1010',skin:'#f4f0ea',hair:'#ff7a1a',hairHi:'#ffb04a',style:'short',tie:'#e8c53a',glb:{url:'models/clown3d.b64.txt',yaw:Math.PI,h3:1.75,mirror:true,bob:.8,bob:.6}}),
 // --- Einfarbige Looks ---
 H({id:'pinky',name:'Pinky',cat:'human',price:150,build:'f',h:1.42,skin:'#f0c8a8',hair:'#ff4d9a',hairHi:'#ff9ccd',style:'long',top:'#ff5fa8',topD:'#d63c85',topType:'hoodie',bot:'#ff7fbb',botType:'leggings',shoe:'#ff9ccd',sole:'#ffffff',pack:'#ff8fc0'}),
 H({id:'shadow',name:'Shadow',cat:'human',price:150,skin:'#caa07c',hair:'#0b0b0d',hairHi:'#26262c',style:'short',top:'#17181c',topD:'#0c0d10',topType:'hoodie',bot:'#101114',botType:'pants',shoe:'#1c1d22',sole:'#08080a',pack:'#1a1b20'}),
 H({id:'snow',name:'Snow',cat:'human',price:200,build:'f',h:1.4,skin:'#f3d3b8',hair:'#f2e6c6',hairHi:'#fff7e0',style:'ponytail',top:'#f6f8fb',topD:'#c9d0dc',topType:'jacket',bot:'#eceff4',botType:'leggings',shoe:'#ffffff',sole:'#d8dde6',pack:'#e4e8ef'}),
 H({id:'crimson',name:'Crimson',cat:'human',price:200,skin:'#d2a07a',hair:'#1a0f0c',hairHi:'#3c2a22',style:'short',top:'#c4262e',topD:'#8f1a20',topType:'hoodie',bot:'#8f1c22',botType:'pants',shoe:'#e03a42',sole:'#ffffff',pack:'#a8202a'}),
 H({id:'azure',name:'Azure',cat:'human',price:200,build:'f',h:1.42,skin:'#e8b894',hair:'#12305e',hairHi:'#3a6ab8',style:'bun',top:'#2f6fe0',topD:'#1f4fb0',topType:'jacket',bot:'#1f4fb0',botType:'leggings',shoe:'#7fb0ff',sole:'#ffffff',pack:'#2a5fc8'}),
 H({id:'sunny',name:'Sunny',cat:'human',price:250,skin:'#8a5a3a',hair:'#0f0b08',hairHi:'#2c2118',style:'buzz',top:'#f5c518',topD:'#c49a0c',topType:'tee',bot:'#e0b010',botType:'pants',shoe:'#ffe066',sole:'#ffffff'}),
 // --- Vielfalt: weitere Menschen mit verschiedenen Hautfarben ---
 H({id:'amara',name:'Amara',cat:'human',price:200,build:'f',h:1.41,skin:'#5a3826',hair:'#0c0806',hairHi:'#2a1d16',style:'bun',top:'#e8a21a',topD:'#b97c0c',topType:'hoodie',bot:'#2a3350',botType:'leggings',shoe:'#f4f4f4',sole:'#e8a21a',pack:'#3a2a1c'}),
 H({id:'malik',name:'Malik',cat:'human',price:200,skin:'#6b4430',hair:'#0b0806',hairHi:'#241a14',style:'buzz',top:'#2e8f6a',topD:'#1f6a4d',topType:'jacket',bot:'#222a38',botType:'jeans',shoe:'#f2f2f2',sole:'#2e8f6a',pack:'#1f2a2a'}),
 H({id:'zara',name:'Zara',cat:'human',price:250,build:'f',h:1.4,skin:'#8a5a3c',hair:'#150d09',hairHi:'#3a281d',style:'braid',top:'#c84b7a',topD:'#962f58',topType:'tee',bot:'#2c3a55',botType:'jeans',shoe:'#ffffff',sole:'#c84b7a'}),
 H({id:'rohan',name:'Rohan',cat:'human',price:250,skin:'#b4764a',hair:'#14100d',hairHi:'#3b2e25',style:'short',top:'#e8e8ea',topD:'#b6b8c0',topType:'hoodie',bot:'#2a3f66',botType:'jeans',shoe:'#ee7b1f',sole:'#ffffff',pack:'#33333a'}),
 H({id:'priya',name:'Priya',cat:'human',price:300,build:'f',h:1.4,skin:'#b9794c',hair:'#110b08',hairHi:'#33241b',style:'long',top:'#e0642c',topD:'#b04a1c',topType:'blouse',bot:'#2a2e45',botType:'skirt',shoe:'#f0d9a8',sole:'#ffffff'}),
 H({id:'omar',name:'Omar',cat:'human',price:250,skin:'#c89a6e',hair:'#16100c',hairHi:'#3c2e24',style:'short',top:'#3b5d8a',topD:'#2a4468',topType:'jacket',bot:'#2b2f3a',botType:'pants',shoe:'#e8e8e8',sole:'#3b5d8a',pack:'#4a3d2c'}),
 H({id:'layla',name:'Layla',cat:'human',price:300,build:'f',h:1.4,skin:'#cfa478',hair:'#1a110c',hairHi:'#46342a',style:'ponytail',top:'#2f8f8f',topD:'#206868',topType:'hoodie',bot:'#26303f',botType:'leggings',shoe:'#fafafa',sole:'#2f8f8f'}),
 H({id:'hiro',name:'Hiro',cat:'human',price:250,skin:'#efcfa8',hair:'#0d0b0b',hairHi:'#2c2828',style:'short',top:'#c43a3a',topD:'#8f2828',topType:'tee',bot:'#1f2638',botType:'jeans',shoe:'#fefefe',sole:'#c43a3a',pack:'#222831'}),
 H({id:'mei',name:'Mei',cat:'human',price:300,build:'f',h:1.4,skin:'#f1d3b0',hair:'#0b0a0c',hairHi:'#2a272c',style:'ponytail',top:'#f0f0f4',topD:'#c4c6d2',topType:'jacket',bot:'#c4455f',botType:'skirt',shoe:'#fefefe',sole:'#c4455f',pack:'#c4455f'}),
 H({id:'lars',name:'Lars',cat:'human',price:200,skin:'#f3d6bc',hair:'#d9b36a',hairHi:'#f2d896',style:'short',top:'#375a7a',topD:'#264059',topType:'hoodie',bot:'#2b3342',botType:'jeans',shoe:'#e6e6e6',sole:'#ffffff',pack:'#3a4a38'}),
 H({id:'emma',name:'Emma',cat:'human',price:250,build:'f',h:1.4,skin:'#f6dfca',hair:'#b4521f',hairHi:'#d98048',style:'long',top:'#3f7a4a',topD:'#2c5835',topType:'tee',bot:'#1f2a3d',botType:'jeans',shoe:'#f5f5f5',sole:'#3f7a4a'}),
 H({id:'sofia',name:'Sofia',cat:'human',price:300,build:'f',h:1.41,skin:'#d9aa84',hair:'#2a160d',hairHi:'#5e3a26',style:'braid',top:'#e3c14a',topD:'#b0932c',topType:'jacket',bot:'#242c3e',botType:'leggings',shoe:'#fafafa',sole:'#e3c14a'}),
 H({id:'diego',name:'Diego',cat:'human',price:250,skin:'#a8704a',hair:'#1b110b',hairHi:'#463226',style:'short',top:'#d6d6dc',topD:'#a2a4b0',topType:'tee',bot:'#3a2c24',botType:'pants',shoe:'#d33a3a',sole:'#ffffff',pack:'#2a3a52'}),
 // --- Superhelden (Originalfiguren) ---
 H({id:'falke',name:'Sturmfalke',cat:'hero',price:900,build:'hero',h:1.5,top:'#1f4a9c',topType:'hero',topD:'#12306a',bot:'#163a7c',botType:'hero',shoe:'#c8cbd6',sole:'#7a7e8c',skin:'#d9a67c',hair:'#2b1d12',hairHi:'#5a3f27',style:'cowl',cape:'#c8d0e0',capeD:'#8d97ad',emblem:'#e8eaf0',mask:'#14306e',belt:'#d9b13b',gloves:'#c8cbd6'}),
 H({id:'schatten',name:'Nachtwächter',cat:'hero',price:1000,build:'hero',h:1.52,top:'#202228',topType:'hero',topD:'#101116',bot:'#17181d',botType:'hero',shoe:'#0d0e12',sole:'#2a2c33',skin:'#caa07c',hair:'#0f0f12',style:'cowl',cape:'#16171d',capeD:'#08090c',emblem:'#d9b13b',mask:'#0f0f13',belt:'#b8902f',gloves:'#15161b',ears:true}),
 H({id:'blitz',name:'Blitzläufer',cat:'hero',price:900,build:'hero',h:1.48,top:'#b8202a',topType:'hero',topD:'#7c1219',bot:'#a01a24',botType:'hero',shoe:'#e8c53a',sole:'#9a7e18',skin:'#c68a62',hair:'#1a120c',style:'cowl',emblem:'#f2cf3f',mask:'#b8202a',belt:'#e8c53a',gloves:'#e8c53a',bolt:true}),
 H({id:'netz',name:'Netzläufer',cat:'hero',price:1100,build:'hero',h:1.5,top:'#3a1f6a',topType:'hero',topD:'#20103e',bot:'#2a1650',botType:'hero',shoe:'#ff8a2a',sole:'#a04a10',skin:'#c68a62',hair:'#15110e',style:'cowl',emblem:'#ff8a2a',mask:'#1a0e30',belt:'#ff8a2a',gloves:'#ff8a2a',web:'#ff9a4a'}),
 H({id:'gruenhuene',name:'Gammahüne',cat:'hero',price:1200,build:'m',h:1.82,top:'#3fa88f',topType:'tee',topD:'#2a7a68',bot:'#6a4a2a',botType:'shorts',shoe:'#3fa88f',sole:'#2a7a68',skin:'#3fa88f',hair:'#d9b36a',hairHi:'#f2d896',style:'short',bare:true}),
 H({id:'eisenritter',name:'Eisenritter',cat:'hero',price:1300,build:'hero',h:1.55,top:'#2a3f6a',topType:'hero',topD:'#16233f',bot:'#1c2a48',botType:'hero',shoe:'#b8c0d0',sole:'#6a7284',skin:'#d9a67c',hair:'#1a120c',style:'cowl',emblem:'#ff9a3a',mask:'#c8d0e0',belt:'#b8c0d0',gloves:'#b8c0d0',plates:'#b8c0d0'}),
 H({id:'sternwaechter',name:'Sternwächter',cat:'hero',price:1100,build:'hero',h:1.58,top:'#1f8f8a',topType:'hero',topD:'#0f5a58',bot:'#16403f',botType:'hero',shoe:'#e8c53a',sole:'#8a7210',skin:'#e8bd98',hair:'#d9b36a',style:'cowl',emblem:'#ffd84a',mask:'#1f8f8a',belt:'#e8c53a',gloves:'#e8c53a',plates:'#e8c53a'}),
 H({id:'donnerfuerst',name:'Donnerfürst',cat:'hero',price:1300,build:'hero',h:1.68,top:'#8a93a6',topType:'hero',topD:'#5a6274',bot:'#2a2f3c',botType:'hero',shoe:'#3a3f4c',sole:'#1c1f28',skin:'#e8bd98',hair:'#e0b84a',hairHi:'#f6dc82',style:'long',cape:'#b01f2a',capeD:'#701018',emblem:'#8fd0ff',belt:'#caa43a',gloves:'#3a3f4c',plates:'#c0c8d8',bolt:true}),
 // --- Bösewichte ---
 H({id:'harlekin',name:'Der Harlekin',cat:'villain',price:1200,build:'m',h:1.78,top:'#b8202a',topType:'jacket',topD:'#7c1219',bot:'#16161c',botType:'pants',shoe:'#e8c53a',sole:'#222',skin:'#f4f0ea',hair:'#ff6a00',hairHi:'#ffa04a',style:'short',tie:'#e8c53a'}),
 H({id:'schattenbaron',name:'Schattenbaron',cat:'villain',price:1300,build:'hero',h:1.7,top:'#15151c',topType:'hero',topD:'#08080c',bot:'#101016',botType:'hero',shoe:'#0a0a0d',sole:'#000',skin:'#d9d2d6',hair:'#0c0c10',style:'cowl',cape:'#5a0f1c',capeD:'#2a050c',emblem:'#d0303c',mask:'#15151c',belt:'#7a1020',gloves:'#7a1020',ears:true}),
 H({id:'metalltyrann',name:'Metalltyrann',cat:'villain',price:1400,build:'hero',h:1.72,top:'#8a8f9a',topType:'hero',topD:'#555a66',bot:'#6a6f7a',botType:'hero',shoe:'#3a3d46',sole:'#1c1e24',skin:'#8a8f9a',hair:'#8a8f9a',style:'cowl',cape:'#2a3f2a',capeD:'#142014',emblem:'#ff3b3b',mask:'#a8adb8',belt:'#ff3b3b',gloves:'#555a66',plates:'#b8bdc8'}),
 H({id:'hexenmeisterin',name:'Hexenmeisterin',cat:'villain',price:1200,build:'f',h:1.62,top:'#2a1a48',topType:'hero',topD:'#160c2c',bot:'#241440',botType:'hero',shoe:'#120a24',sole:'#000',skin:'#7fc07a',hair:'#14101c',hairHi:'#4a3a6a',style:'long',cape:'#3a1f66',capeD:'#1a0c36',emblem:'#b6ff5a',belt:'#b6ff5a',gloves:'#160c2c'}),
 H({id:'dieb',name:'Der Maskierte',cat:'villain',price:1000,build:'m',h:1.74,top:'#f2f2f4',topType:'tee',topD:'#c4c4cc',bot:'#16161c',botType:'pants',shoe:'#16161c',sole:'#000',skin:'#d2a07a',hair:'#111',style:'hood',mask:'#16161c',pack:'#8a6a2a'}),
 H({id:'titan',name:'Titan',cat:'hero',price:1200,build:'hero',h:1.58,wide:true,top:'#8a6a2a',topType:'hero',topD:'#5a4318',bot:'#3a2f1a',botType:'hero',shoe:'#4a3a1c',sole:'#2a2010',skin:'#b98258',hair:'#1c1208',style:'short',cape:'#7a1f24',capeD:'#4d1216',emblem:'#f0d070',belt:'#c9a03a',gloves:'#8a6a2a'}),
 H({id:'aurora',name:'Aurora',cat:'hero',price:1000,build:'hero',f:true,h:1.46,top:'#f4f1e8',topType:'hero',topD:'#c9c2ae',bot:'#e9e2cf',botType:'hero',shoe:'#d9b13b',sole:'#8a6c1c',skin:'#eec3a0',hair:'#e8c36a',hairHi:'#fbe2a0',style:'long',cape:'#e2b94a',capeD:'#a8812a',emblem:'#d9b13b',mask:'#f4f1e8',belt:'#d9b13b',gloves:'#d9b13b',tiara:true}),
 H({id:'phoenix',name:'Phönix',cat:'hero',price:1100,build:'hero',f:true,h:1.46,top:'#c9381e',topType:'hero',topD:'#8a2412',bot:'#e0801f',botType:'hero',shoe:'#f2c53a',sole:'#8a5a10',skin:'#d9a67c',hair:'#5a1a0e',hairHi:'#d9571e',style:'ponytail',cape:'#e0601f',capeD:'#a63c12',emblem:'#ffd23f',mask:'#c9381e',belt:'#f2c53a',gloves:'#f2c53a'}),
 H({id:'wellenreiter',name:'Wellenreiter',cat:'hero',price:1000,build:'hero',h:1.55,top:'#1b8fb8',topType:'hero',topD:'#0f5f80',bot:'#0e3f66',botType:'hero',shoe:'#e8f4fa',sole:'#7ab8d0',skin:'#c68a62',hair:'#10202c',hairHi:'#2c4a5c',style:'cowl',emblem:'#e8f8ff',mask:'#0e3f66',belt:'#e8f8ff',gloves:'#e8f4fa',plates:'#7fd6f0'}),
 H({id:'flammenwaechter',name:'Flammenwächter',cat:'hero',price:1100,build:'hero',h:1.6,top:'#1c1c22',topType:'hero',topD:'#0c0c10',bot:'#2a1410',botType:'hero',shoe:'#ff7a1a',sole:'#8a3a08',skin:'#d9a67c',hair:'#ff7a1a',hairHi:'#ffc04a',style:'short',cape:'#d9461a',capeD:'#8a280c',emblem:'#ffb02e',belt:'#ff7a1a',gloves:'#ff7a1a',plates:'#ff7a1a'}),
 H({id:'eiskoenigin',name:'Eiskönigin',cat:'hero',price:1200,build:'hero',f:true,h:1.48,top:'#cfe9ff',topType:'hero',topD:'#8fb8e0',bot:'#e8f4ff',botType:'hero',shoe:'#b0d4f4',sole:'#6a9acc',skin:'#f3dccb',hair:'#e8f6ff',hairHi:'#ffffff',style:'long',cape:'#8ec4f4',capeD:'#5a8cc0',emblem:'#ffffff',mask:'#cfe9ff',belt:'#8ec4f4',gloves:'#e8f4ff',tiara:true}),
 H({id:'waldhueter',name:'Waldhüter',cat:'hero',price:1000,build:'hero',h:1.56,top:'#3f7a3a',topType:'hero',topD:'#264f22',bot:'#4a3a22',botType:'hero',shoe:'#4a3a22',sole:'#2a2010',skin:'#b98258',hair:'#2a1c10',style:'hood',cape:'#2e5a2a',capeD:'#173014',emblem:'#b6e86a',mask:'#264f22',belt:'#8a6a2a',gloves:'#4a3a22'}),
 H({id:'sandsturm',name:'Sandsturm',cat:'hero',price:1000,build:'hero',h:1.58,top:'#d9b36a',topType:'hero',topD:'#a8823a',bot:'#6a4a22',botType:'hero',shoe:'#3a2a14',sole:'#1c1408',skin:'#a8724a',hair:'#1a120a',style:'cowl',cape:'#f2e2b0',capeD:'#c9b078',emblem:'#8a3a14',mask:'#d9b36a',belt:'#8a3a14',gloves:'#6a4a22',plates:'#8a3a14'}),
 H({id:'quantenfuchs',name:'Quantenfuchs',cat:'hero',price:1200,build:'hero',f:true,h:1.46,top:'#ff4db0',topType:'hero',topD:'#b0206f',bot:'#1c1c28',botType:'hero',shoe:'#ff4db0',sole:'#6a0e44',skin:'#f0cdb0',hair:'#14101c',hairHi:'#7a4aff',style:'ponytail',emblem:'#7af0ff',mask:'#1c1c28',belt:'#7af0ff',gloves:'#1c1c28',web:'#7af0ff',ears:true}),
 H({id:'kosmoswaechter',name:'Kosmoswächter',cat:'hero',price:1400,build:'hero',h:1.62,top:'#2a1f6a',topType:'hero',topD:'#150e3e',bot:'#1a1448',botType:'hero',shoe:'#6a5aff',sole:'#2a2080',skin:'#d9a67c',hair:'#0f0b1c',style:'cowl',cape:'#4a3ac8',capeD:'#241a78',emblem:'#ffe066',mask:'#150e3e',belt:'#ffe066',gloves:'#6a5aff',plates:'#6a5aff',bolt:true}),
 // --- Tiere ---
 A({id:'hund',name:'Golden Retriever',cat:'animal',body:'cat',price:500,base:'#d9a24c',dark:'#9a6a2a',light:'#f0d79a',ear:'#b5792f',ears:'floppy',pattern:'none',tailBush:true,tailThick:1.15,tipCol:'#f0d79a',big:.88,headLow:.97,scale:.95,glb:{url:'models/dog.b64.txt',yaw:Math.PI,h3:.9}}),
 A({id:'kitten',name:'Kätzchen',cat:'animal',body:'cat',price:250,base:'#b9824a',dark:'#5a3a1c',light:'#f0e2c8',ear:'#8a5c32',pattern:'tabby',tailRings:true,kitten:true,socks:true,tail:'curve',scale:.62,glb:{url:'models/kitten.b64.txt',yaw:Math.PI,h3:.55}}),
 A({id:'hauskatze',name:'Hauskatze',cat:'animal',body:'cat',price:350,base:'#8f8f98',dark:'#4a4a54',light:'#e6e6ea',ear:'#6e6e78',pattern:'tabby',tailRings:true,socks:true,tail:'curve',scale:.8,glb:{url:'models/cattux.b64.txt',yaw:Math.PI,h3:.75}}),
 A({id:'siam',name:'Siamkatze',cat:'animal',body:'cat',price:450,base:'#ecdcc0',dark:'#4a3426',light:'#f7efdf',ear:'#3a2a20',earBack:'#4a3426',tipCol:'#4a3426',tailRings:false,pattern:'none',tail:'curve',scale:.82,glb:{url:'models/catrag.b64.txt',yaw:Math.PI,h3:.8}}),
 A({id:'katze',name:'Tiger',cat:'animal',body:'cat',price:700,base:'#d9822b',dark:'#1d1209',light:'#f4e8d0',ear:'#6a4420',earBack:'#16100a',pattern:'stripes',tailRings:true,big:.98,tailThick:1.1,tailLen:1,headLow:.97,roundEars:true,tail:'curve',scale:1.25,glb:{url:'models/tiger.b64.txt',yaw:Math.PI,h3:1.0}}),
 A({id:'schwarztiger',name:'Schwarzer Tiger',cat:'animal',body:'cat',price:1100,base:'#2b2420',dark:'#08070a',light:'#5a4c42',ear:'#1a1512',earBack:'#0a0908',pattern:'stripes',tailRings:true,big:.98,tailThick:1.1,tailLen:1,headLow:.97,roundEars:true,sheen:true,tail:'curve',scale:1.25,glb:{url:'models/tiger.b64.txt',yaw:Math.PI,h3:1.0,tint:0x3a2c26}}),
 A({id:'wolf',name:'Wolf',cat:'animal',body:'cat',price:800,base:'#8a8d93',dark:'#3f4249',light:'#d4d7dc',ear:'#5f6268',earBack:'#2c2e33',earH:1.25,pattern:'none',tailBush:true,tailThick:1.1,tipCol:'#2f3136',big:.9,headLow:.95,scale:1.02,glb:{url:'models/wolf.b64.txt',yaw:Math.PI,h3:1.0}}),
 A({id:'fuchs',name:'Rotfuchs',cat:'animal',body:'cat',price:700,base:'#cf5a1e',dark:'#7a300f',light:'#f4ebdc',ear:'#2a1a12',earH:1.45,legCol:'#2a1a12',pattern:'none',tailBush:true,tailThick:1.15,tipCol:'#f8f3e8',big:.8,headLow:.97,scale:.7,glb:{url:'models/fox.b64.txt',yaw:Math.PI,h3:.75}}),
 // --- Zoo-Tiere ---
 A({id:'loewe',name:'Löwe',cat:'animal',body:'beast',beast:'lion',price:900,base:'#cc9a52',dark:'#7a5424',light:'#ecd3a0',ear:'#8a5c2c',maneCol:'#6a3f1a',tuft:'#2a160a',scale:1.15,glb:{url:'models/lion.b64.txt',yaw:Math.PI,h3:1.05}}),
 A({id:'zebra',name:'Zebra',cat:'animal',body:'beast',beast:'zebra',price:900,base:'#f2f1ed',dark:'#14141a',light:'#ffffff',ear:'#f2f1ed',pattern:'stripes',scale:1.1,glb:{url:'models/zebra.b64.txt',yaw:Math.PI,h3:1.3}}),
 A({id:'panda',name:'Panda',cat:'animal',body:'beast',beast:'panda',price:1000,base:'#f6f4f0',dark:'#1a1a1c',light:'#ffffff',ear:'#1a1a1c',legCol:'#1c1c1e',band:'#1c1c1e',scale:1.05}),
 A({id:'eisbaer',name:'Eisbär',cat:'animal',body:'beast',beast:'polar',price:1000,base:'#f2efe4',dark:'#cfc8b4',light:'#ffffff',ear:'#e0dac8',scale:1.2,glb:{url:'models/polar.b64.txt',yaw:Math.PI,h3:1.1}}),
 A({id:'gorilla',name:'Gorilla',cat:'animal',body:'ape',price:1100,base:'#2c2c31',dark:'#101013',light:'#5a5a64',ear:'#1c1c20',saddle:true,scale:1.15}),
 A({id:'elefant',name:'Elefant',cat:'animal',body:'beast',beast:'elephant',price:1300,base:'#8f949e',dark:'#5a5f68',light:'#b8bec8',ear:'#7c828c',scale:1.45,glb:{url:'models/elephant.b64.txt',yaw:Math.PI,h3:1.65}}),
 A({id:'giraffe',name:'Giraffe',cat:'animal',body:'beast',beast:'zebra',price:1200,base:'#d9a24a',dark:'#7a4a1a',light:'#f0d79a',ear:'#d9a24a',scale:1.4,glb:{url:'models/giraffe.b64.txt',yaw:Math.PI,h3:1.85}}),
 A({id:'nashorn',name:'Nashorn',cat:'animal',body:'beast',beast:'polar',price:1200,base:'#9a9a9e',dark:'#5a5a60',light:'#c4c4c8',ear:'#8a8a90',scale:1.2,glb:{url:'models/rhino.b64.txt',yaw:Math.PI,h3:1.4}}),
 A({id:'nilpferd',name:'Nilpferd',cat:'animal',body:'beast',beast:'panda',price:1100,base:'#8a8494',dark:'#5a566a',light:'#b0aabc',ear:'#7a7486',scale:1.15,glb:{url:'models/hippo.b64.txt',yaw:Math.PI,h3:1.15}}),
 A({id:'kaenguru',name:'Känguru',cat:'animal',body:'beast',beast:'zebra',price:1000,base:'#c4825a',dark:'#7a4a2a',light:'#e8c4a0',ear:'#c4825a',scale:1.2,glb:{url:'models/kangaroo.b64.txt',yaw:Math.PI,h3:1.5,bob:2.6}}),
 A({id:'kamel',name:'Kamel',cat:'animal',body:'beast',beast:'zebra',price:1000,base:'#d4b27a',dark:'#8a6a3a',light:'#ecd9b0',ear:'#d4b27a',scale:1.3,glb:{url:'models/camel.b64.txt',yaw:Math.PI,h3:1.55}}),
 A({id:'grizzly',name:'Grizzlybär',cat:'animal',body:'beast',beast:'polar',price:1100,base:'#6a4a32',dark:'#3a2818',light:'#8a6a4a',ear:'#5a3e2a',scale:1.2,glb:{url:'models/grizzly.b64.txt',yaw:Math.PI,h3:1.35}}),
 A({id:'panther',name:'Schwarzer Panther',cat:'animal',body:'cat',price:1000,pattern:'rosette',big:.95,headLow:.88,tailRings:false,base:'#17181c',dark:'#07070a',light:'#33363f',ear:'#0c0c0f',tail:'curve',scale:1.05,sheen:true,glb:{url:'models/jaguar.b64.txt',yaw:Math.PI,h3:.95,tint:0x26262c}}),
 A({id:'gepard',name:'Gepard',cat:'animal',body:'cat',big:.85,headLow:.9,roundEars:true,earBack:'#2c1d0c',price:1100,tailRings:true,base:'#d6a95a',dark:'#2c1d0c',light:'#f0dcae',ear:'#7a5a2a',pattern:'spots',tail:'curve',scale:1.05,glb:{url:'models/cheetah.b64.txt',yaw:Math.PI,h3:.95}})
];
const skinById=id=>SKINS.find(s=>s.id===id)||SKINS[0];

/* ---------- Verfolger ---------- */
const CHASERS=[
 {id:'lehrer',name:'Lehrer',lines:['Stehen bleiben! Test!','Heft raus!','Hausaufgaben vergessen?'],sp:H({build:'m',h:1.78,skin:'#dcae8a',hair:'#5a4a3c',hairHi:'#8a7a6a',style:'short',top:'#585e6b',topD:'#3c414c',topType:'suit',trim:'#ffffff',bot:'#6a6556',botType:'pants',shoe:'#2a1d14',sole:'#14100c',tie:'#9a2a2a'})},
 {id:'lehrerin',name:'Lehrerin',lines:['Stehen bleiben!','Ich warte nicht ewig!','Setz dich hin und lerne!'],sp:H({build:'f',h:1.68,skin:'#eec6a4',hair:'#6b4426',hairHi:'#9a6a40',style:'bun',top:'#7c3347',topD:'#54222f',topType:'jacket',bot:'#26293a',botType:'skirt',shoe:'#22181a',sole:'#120c0e'})},
 {id:'mutter',name:'Mama',lines:['Komm sofort lernen!','Hast du schon gelernt?','Kein Handy, bevor du fertig bist!'],sp:H({build:'f',h:1.66,skin:'#edc29e',hair:'#c99a4a',hairHi:'#e8c47a',style:'ponytail',top:'#d9847c',topD:'#a85a54',topType:'hoodie',bot:'#3a4f78',botType:'jeans',shoe:'#e9e1d4',sole:'#ffffff'})},
 {id:'vater',name:'Papa',lines:['Bleib stehen!','Erst lernen, dann spielen!','Ich hab’s gesehen!'],sp:H({build:'m',h:1.82,skin:'#d2a27c',hair:'#33261b',hairHi:'#5a4332',style:'short',top:'#3f6d54',topD:'#2a4a38',topType:'tee',bot:'#6e6450',botType:'pants',shoe:'#4a3624',sole:'#241a10',wide:true})},
  {id:'polizist',name:'Polizist',lines:['Polizei! Stehen bleiben!','Du rennst zu schnell!','Ausweis, bitte!'],sp:H({build:'m',h:1.82,wide:true,skin:'#d4a07a',hair:'#2a1f16',hairHi:'#4a3a2a',style:'cap',cap:'#16203a',top:'#1f2d52',topD:'#14203c',topType:'jacket',trim:'#d9d9d9',bot:'#16203a',botType:'pants',shoe:'#0c0c10',sole:'#000'})},
 {id:'oma',name:'Oma',lines:['Du bist zu dünn! Iss was!','Erst Hausaufgaben, Schatz!','Bleib stehen, ich hab Kuchen!'],sp:H({build:'f',h:1.55,skin:'#e8c4a4',hair:'#c9c9d2',hairHi:'#f0f0f5',style:'bun',top:'#8a5aa0',topD:'#5e3a70',topType:'jacket',bot:'#4a4458',botType:'skirt',shoe:'#3a2a2a',sole:'#1a1212'})},
 {id:'hausmeister',name:'Hausmeister',lines:['Nicht auf dem Flur rennen!','Wer hat die Tür offen gelassen?','Stehen bleiben, junger Freund!'],sp:H({build:'m',h:1.74,skin:'#d4a07a',hair:'#8a8a8a',hairHi:'#bdbdbd',style:'short',top:'#3a6a8a',topD:'#264a62',topType:'jacket',bot:'#3a6a8a',botType:'pants',shoe:'#2a2018',sole:'#100c08'})},
 {id:'schulleiterin',name:'Schulleiterin',lines:['Sofort ins Büro!','Das kommt in die Akte!','Ich sehe alles!'],sp:H({build:'f',h:1.7,skin:'#ecc4a2',hair:'#4a4a52',hairHi:'#8a8a94',style:'bun',top:'#1d2a46',topD:'#121b30',topType:'suit',bot:'#1d2a46',botType:'skirt',shoe:'#14141a',sole:'#000'})},
 {id:'direktor',name:'Direktor',lines:['Zu spät! Ins Büro!','Das gibt einen Eintrag!','Stehen geblieben!'],sp:H({build:'m',h:1.8,skin:'#d9aa86',hair:'#b9b3aa',hairHi:'#d8d2c8',style:'bald',top:'#1b2030',topD:'#0f1220',topType:'suit',bot:'#1b2030',botType:'pants',shoe:'#0e0e12',sole:'#000',tie:'#6a1f2a'})}
];
const chaserById=id=>CHASERS.find(c=>c.id===id)||CHASERS[0];

/* ---------- Körperteile ---------- */
function tube(c,u,ax,ay,aw,bx,by,bw,col){
  const X0=ax*u,Y0=-ay*u,X1=bx*u,Y1=-by*u,dx=X1-X0,dy=Y1-Y0,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,w0=aw*u/2,w1=bw*u/2,da=Math.atan2(dy,dx);
  const g=c.createLinearGradient(X0+nx*w0,Y0+ny*w0,X0-nx*w0,Y0-ny*w0);
  g.addColorStop(0,shade(col,.58));g.addColorStop(.3,shade(col,1.1));g.addColorStop(.65,shade(col,.92));g.addColorStop(1,shade(col,.52));
  c.fillStyle=g;c.beginPath();c.moveTo(X0+nx*w0,Y0+ny*w0);c.lineTo(X1+nx*w1,Y1+ny*w1);c.arc(X1,Y1,w1,da+Math.PI/2,da-Math.PI/2,true);c.lineTo(X0-nx*w0,Y0-ny*w0);c.arc(X0,Y0,w0,da-Math.PI/2,da+Math.PI/2,true);c.closePath();c.fill();
}
function blob(c,u,x,y,rx,ry,col,rot){const g=c.createRadialGradient((x-rx*.3)*u,-(y+ry*.3)*u,rx*u*.1,x*u,-y*u,Math.max(rx,ry)*u);g.addColorStop(0,shade(col,1.15));g.addColorStop(1,shade(col,.62));c.fillStyle=g;c.beginPath();c.ellipse(x*u,-y*u,rx*u,ry*u,rot||0,0,7);c.fill()}

function hand(c,u,x,y,sc,col,side){
  blob(c,u,x,y-.016*sc,.027*sc,.031*sc,col);
  for(let i=0;i<4;i++){const fx=x+(i-1.5)*.0115*sc,fy=y-.04*sc,len=.034*sc+(i===1||i===2?.008*sc:0)-(i===3?.006*sc:0);tube(c,u,fx,fy+.014*sc,.0115*sc,fx+side*.002*sc,fy-len+.014*sc,.0095*sc,col)}
  tube(c,u,x-side*.022*sc,y-.012*sc,.0125*sc,x-side*.03*sc,y-.04*sc,.0095*sc,col);
}
/* ---------- Mensch (von hinten) ---------- */
function paintHuman(c,u,sp,o){
  o=o||{};const ph=o.ph||0,air=!!o.air,tm=o.t||0,Hh=sp.h,f=sp.build==='f'||sp.f,hero=sp.build==='hero',sit=!!o.sit;
  if(sit){c.save();c.translate(0,.2*Hh*u)} // sitzende Figur: Beine weglassen, Körper tiefer
  const sw=Math.sin(ph),sw2=Math.sin(ph+Math.PI),bob=air?0:Math.abs(Math.cos(ph))*.022*Hh;
  const shW=(f?.2:hero?(sp.wide?.34:.29):.255)*Hh,waist=(f?.14:hero?.17:.19)*Hh,hipW=(f?.19:.17)*Hh;
  const yS=.82*Hh+bob,yW=.62*Hh+bob,yH=.5*Hh+bob;
  const U=(x)=>x*u;
  const top=sp.top,topD=sp.topD||hexShade(sp.top,.7),bot=sp.bot;
  const sleeveSkin=sp.topType==='tee'||sp.topType==='blouse'&&false;
  /* Bodenkontakt (weicher Schatten übernimmt die Szene) */
  /* Beine */
  const botCol=sp.botType==='jeans'?bot:sp.botType==='hero'||sp.botType==='astro'?bot:bot;
  for(const[dx,a]of(sit?[]:[[-1,sw],[1,sw2]])){
    const lift=air?(dx<0?.2:.1)*Hh:Math.max(0,a)*.22*Hh;
    const hx0=dx*hipW*.28,kx=dx*hipW*.3,fx=dx*hipW*.32;
    const hipY=yH,kneeY=.28*Hh+lift*.35+bob*.4,footY=.045*Hh+lift;
    const bare=(sp.botType==='shorts')&&false;
    if(sp.botType==='shorts'||sp.bare){ // kurze Hose / Kleid: Beine sind nackt
      const mx=hx0+(kx-hx0)*.4,my=hipY+(kneeY-hipY)*.4;
      tube(c,u,hx0,hipY,hipW*.78,mx,my,hipW*.7,sp.botType==='shorts'?botCol:sp.skin);
      tube(c,u,mx,my,hipW*.7,kx,kneeY,hipW*.6,sp.skin);tube(c,u,kx,kneeY,hipW*.6,fx,footY+.03*Hh,hipW*.42,sp.skin);
      c.fillStyle='rgba(255,255,255,.1)';c.beginPath();c.ellipse(U(kx-dx*hipW*.08),-U((my+kneeY)/2),U(hipW*.1),U((my-kneeY)*.3),0,0,7);c.fill();
    }else{
    tube(c,u,hx0,hipY,hipW*.78,kx,kneeY,hipW*.6,botCol);
    tube(c,u,kx,kneeY,hipW*.6,fx,footY+.03*Hh,hipW*.42,botCol);
    }
    if(sp.botType==='hero'||sp.botType==='astro'){ // Stiefel
      tube(c,u,kx,kneeY-.02*Hh,hipW*.5,fx,footY+.02*Hh,hipW*.4,sp.shoe);
    }
    c.strokeStyle='rgba(0,0,0,.2)';c.lineWidth=Math.max(1,u*.006);c.beginPath();c.arc(U(kx),-U(kneeY+.01*Hh),U(hipW*.26),.4,Math.PI-.4);c.moveTo(U(kx-hipW*.2),-U(kneeY-.02*Hh));c.quadraticCurveTo(U(kx),-U(kneeY-.035*Hh),U(kx+hipW*.2),-U(kneeY-.02*Hh));c.stroke();
    if(sp.botType==='jeans'||sp.botType==='pants'){c.fillStyle='rgba(255,255,255,.07)';c.beginPath();c.ellipse(U(hx0-dx*hipW*.05),-U((hipY+kneeY)/2),U(hipW*.14),U((hipY-kneeY)*.3),0,0,7);c.fill();c.strokeStyle=sp.botType==='jeans'?'rgba(230,170,70,.5)':'rgba(0,0,0,.25)';c.lineWidth=Math.max(1,u*.004);c.beginPath();c.moveTo(U(hx0+dx*hipW*.3),-U(hipY));c.lineTo(U(kx+dx*hipW*.25),-U(kneeY));c.lineTo(U(fx+dx*hipW*.18),-U(footY+.03*Hh));c.stroke()}
    if(sp.skeleton){c.strokeStyle='#f2efe2';c.lineWidth=Math.max(1.4,u*.016);c.lineCap='round';c.beginPath();c.moveTo(U(hx0),-U(hipY));c.lineTo(U(kx),-U(kneeY));c.lineTo(U(fx),-U(footY+.03*Hh));c.stroke();c.fillStyle='#f2efe2';c.beginPath();c.arc(U(kx),-U(kneeY),Math.max(1.5,u*.014),0,7);c.fill()}
    // Schuh
    const sx=fx,sy=footY;
    c.fillStyle=shade(sp.sole,.9);c.beginPath();c.ellipse(U(sx),-U(sy-.006*Hh),U(.062*Hh),U(.024*Hh),0,0,7);c.fill();
    const sg=c.createLinearGradient(0,-U(sy+.04*Hh),0,-U(sy-.01*Hh));sg.addColorStop(0,shade(sp.shoe,1.2));sg.addColorStop(1,shade(sp.shoe,.65));
    c.fillStyle=sg;c.beginPath();c.ellipse(U(sx),-U(sy+.012*Hh),U(.058*Hh),U(.034*Hh),0,0,7);c.fill();
    c.fillStyle='rgba(255,255,255,.28)';c.fillRect(U(sx-.026*Hh),-U(sy+.045*Hh),U(.052*Hh),U(.008*Hh));c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=Math.max(1,u*.004);c.beginPath();c.moveTo(U(sx-.05*Hh),-U(sy+.008*Hh));c.lineTo(U(sx+.05*Hh),-U(sy+.008*Hh));c.stroke();
    if(lift>.02*Hh){c.fillStyle=shade(sp.sole,.8);c.beginPath();c.ellipse(U(sx),-U(sy-.012*Hh),U(.048*Hh),U(.018*Hh),0,0,7);c.fill()}
  }
  if(sp.botType==='skirt'&&!sit){
    const swy=Math.sin(ph)*.012*Hh,g=c.createLinearGradient(-U(hipW),0,U(hipW),0);g.addColorStop(0,shade(bot,.6));g.addColorStop(.4,shade(bot,1.1));g.addColorStop(1,shade(bot,.55));
    c.fillStyle=g;c.beginPath();const hem=sp.long?.1:.37;c.moveTo(-U(waist*.5),-U(yW-.02*Hh));c.lineTo(-U(hipW*(sp.long?.75:.9)+swy),-U(hem*Hh));c.quadraticCurveTo(0,-U((hem-.03)*Hh),U(hipW*(sp.long?.75:.9)+swy),-U(hem*Hh));c.lineTo(U(waist*.5),-U(yW-.02*Hh));c.closePath();c.fill();
    c.strokeStyle=shade(bot,.5,.5);c.lineWidth=Math.max(1,u*.006);c.beginPath();for(let i=-2;i<=2;i++){c.moveTo(U(i*hipW*.2),-U(yW-.04*Hh));c.lineTo(U(i*hipW*.34),-U(.36*Hh))}c.stroke();
  }else{
    // Gesäß / Hüfte
    const g=c.createLinearGradient(-U(hipW*.6),0,U(hipW*.6),0);g.addColorStop(0,shade(bot,.6));g.addColorStop(.5,shade(bot,1.08));g.addColorStop(1,shade(bot,.55));
    c.fillStyle=g;c.beginPath();c.moveTo(-U(waist*.5),-U(yW));c.quadraticCurveTo(-U(hipW*.62),-U(yH+.02*Hh),-U(hipW*.55),-U(yH-.07*Hh));c.lineTo(U(hipW*.55),-U(yH-.07*Hh));c.quadraticCurveTo(U(hipW*.62),-U(yH+.02*Hh),U(waist*.5),-U(yW));c.closePath();c.fill();
    c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=Math.max(1,u*.008);c.beginPath();c.moveTo(0,-U(yH+.02*Hh));c.lineTo(0,-U(yH-.07*Hh));c.stroke();
  }
  /* Oberkörper-Gegenbewegung beim Laufen */
  c.save();c.translate(0,-U(yH));c.rotate(Math.sin(ph)*.03*(air?0:1));c.translate(0,U(yH));
  /* Torso */
  const tg=c.createLinearGradient(-U(shW/2),0,U(shW/2),0);tg.addColorStop(0,shade(top,.6));tg.addColorStop(.28,shade(top,1.14));tg.addColorStop(.7,shade(top,.95));tg.addColorStop(1,shade(top,.55));
  c.fillStyle=tg;c.beginPath();c.moveTo(-U(shW/2),-U(yS-.02*Hh));c.quadraticCurveTo(-U(shW/2),-U(yS+.005*Hh),-U(shW*.32),-U(yS+.01*Hh));c.lineTo(U(shW*.32),-U(yS+.01*Hh));c.quadraticCurveTo(U(shW/2),-U(yS+.005*Hh),U(shW/2),-U(yS-.02*Hh));
  c.quadraticCurveTo(U(shW*.5),-U(yW+.05*Hh),U(waist/2+.012*Hh),-U(yW));c.lineTo(U(hipW*.5),-U(yH-.02*Hh));c.lineTo(-U(hipW*.5),-U(yH-.02*Hh));c.lineTo(-U(waist/2+.012*Hh),-U(yW));c.quadraticCurveTo(-U(shW*.5),-U(yW+.05*Hh),-U(shW/2),-U(yS-.02*Hh));c.closePath();c.fill();
  // Seitenverschattung (Umgebungsverdeckung) + Schultern/Trapez
  for(const sd of[-1,1]){const gx=c.createLinearGradient(sd*U(shW/2),0,sd*U(shW/2-.05*Hh),0);gx.addColorStop(0,'rgba(0,0,0,.34)');gx.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gx;c.fillRect(Math.min(sd*U(shW/2),sd*U(shW/2-.05*Hh)),-U(yS),U(.05*Hh),U(yS-yH))}
  const ug=c.createLinearGradient(0,-U(yH+.1*Hh),0,-U(yH-.02*Hh));ug.addColorStop(0,'rgba(0,0,0,0)');ug.addColorStop(1,'rgba(0,0,0,.28)');c.fillStyle=ug;c.fillRect(-U(hipW*.5),-U(yH+.1*Hh),U(hipW),U(.12*Hh));
  c.fillStyle=tg;c.beginPath();c.moveTo(-U(shW*.44),-U(yS-.012*Hh));c.quadraticCurveTo(-U(shW*.22),-U(yS+.012*Hh),-U(.032*Hh),-U(yS+.05*Hh));c.lineTo(U(.032*Hh),-U(yS+.05*Hh));c.quadraticCurveTo(U(shW*.22),-U(yS+.012*Hh),U(shW*.44),-U(yS-.012*Hh));c.closePath();c.fill();
  // Volumen (Schulterblätter / Wirbelsäule)
  c.strokeStyle='rgba(0,0,0,.2)';c.lineWidth=Math.max(1,u*.008);c.beginPath();c.moveTo(0,-U(yS-.01*Hh));c.lineTo(0,-U(yH));c.stroke();
  c.fillStyle='rgba(255,255,255,.07)';c.beginPath();c.ellipse(-U(shW*.2),-U(yS-.09*Hh),U(shW*.16),U(.06*Hh),-.3,0,7);c.fill();c.beginPath();c.ellipse(U(shW*.2),-U(yS-.09*Hh),U(shW*.16),U(.06*Hh),.3,0,7);c.fill();
  c.fillStyle='rgba(0,0,0,.1)';c.beginPath();c.ellipse(0,-U(yS-.14*Hh),U(shW*.3),U(.05*Hh),0,0,7);c.fill();
  if(sp.skeleton){ // Skelett-Kostüm: Wirbelsäule und Rippen
    c.strokeStyle='#f2efe2';c.lineWidth=Math.max(1.2,u*.012);c.lineCap='round';
    for(let i=0;i<6;i++){const y=yS-.07*Hh-i*.03*Hh,wd=(shW*.36)*(1-i*.06);c.beginPath();c.moveTo(-U(wd),-U(y+.01*Hh));c.quadraticCurveTo(0,-U(y-.012*Hh),U(wd),-U(y+.01*Hh));c.stroke()}
    c.fillStyle='#f2efe2';for(let i=0;i<9;i++){c.beginPath();c.arc(0,-U(yS-.03*Hh-i*.027*Hh),Math.max(1,u*.008),0,7);c.fill()}
    c.beginPath();c.ellipse(0,-U(yH+.02*Hh),U(hipW*.34),U(.025*Hh),0,0,7);c.stroke();
  }
  // Falten
  c.strokeStyle='rgba(0,0,0,.13)';c.lineWidth=Math.max(1,u*.007);c.beginPath();for(let i=0;i<4;i++){const y=yW+(i-1)*.035*Hh,xx=(hh(i+(sp.id?sp.id.length:1))-.5)*waist*.5;c.moveTo(-U(waist*.45)+U(xx),-U(y));c.quadraticCurveTo(U(xx),-U(y-.012*Hh),U(waist*.45)+U(xx),-U(y+.006*Hh))}c.stroke();
  if(sp.topType==='hoodie'){blob(c,u,0,yS+.005*Hh,shW*.3,.04*Hh,topD);c.strokeStyle=shade(top,.55,.7);c.lineWidth=Math.max(1,u*.01);c.beginPath();c.moveTo(-U(.015*Hh),-U(yS-.04*Hh));c.lineTo(-U(.02*Hh),-U(yS-.12*Hh));c.moveTo(U(.015*Hh),-U(yS-.04*Hh));c.lineTo(U(.02*Hh),-U(yS-.12*Hh));c.stroke();c.fillStyle=shade(top,.7);c.fillRect(-U(hipW*.5),-U(yH+.045*Hh),U(hipW),U(.05*Hh))}
  if(sp.topType==='jacket'||sp.topType==='suit'){c.fillStyle=shade(top,.6,.55);c.fillRect(-U(.004*Hh),-U(yH+.02*Hh),U(.008*Hh),U(.22*Hh));if(sp.topType==='suit'){c.fillStyle='rgba(0,0,0,.18)';c.fillRect(-U(hipW*.5),-U(yH+.02*Hh),U(hipW),U(.01*Hh));blob(c,u,0,yS,shW*.28,.028*Hh,'#f2f2f4')}else blob(c,u,0,yS,shW*.3,.03*Hh,topD)}
  if(sp.topType==='blouse'){blob(c,u,0,yS,shW*.26,.025*Hh,'#ffffff');c.fillStyle=shade(top,.9);c.fillRect(-U(waist*.5),-U(yW-.02*Hh),U(waist),U(.012*Hh))}
  if(sp.obi){c.fillStyle=sp.obi;c.fillRect(-U(waist*.58),-U(yW+.05*Hh),U(waist*1.16),U(.11*Hh));c.fillStyle=shade(sp.obi,.72);rrc(c,-U(.075*Hh),-U(yW+.03*Hh),U(.15*Hh),U(.13*Hh),U(.02*Hh));c.fill();c.fillStyle=shade(sp.obi,1.25);c.fillRect(-U(.05*Hh),-U(yW-.1*Hh),U(.1*Hh),U(.14*Hh));c.fillStyle='rgba(255,255,255,.25)';c.fillRect(-U(waist*.58),-U(yW+.045*Hh),U(waist*1.16),U(.012*Hh))}
  if(sp.topType==='astro'){c.fillStyle='rgba(0,0,0,.12)';c.fillRect(-U(shW*.5),-U(yH+.1*Hh),U(shW),U(.012*Hh));blob(c,u,0,yS,shW*.3,.035*Hh,topD)}
  if(sp.topType==='hero'){ // Anzug-Panels
    c.strokeStyle=shade(top,.45,.55);c.lineWidth=Math.max(1,u*.008);c.beginPath();c.moveTo(-U(shW*.42),-U(yS-.03*Hh));c.quadraticCurveTo(-U(waist*.3),-U(yW),-U(waist*.2),-U(yH));c.moveTo(U(shW*.42),-U(yS-.03*Hh));c.quadraticCurveTo(U(waist*.3),-U(yW),U(waist*.2),-U(yH));c.stroke();
    c.fillStyle='rgba(255,255,255,.1)';c.beginPath();c.ellipse(-U(shW*.18),-U(yS-.2*Hh),U(shW*.12),U(.07*Hh),.2,0,7);c.fill();c.beginPath();c.ellipse(U(shW*.18),-U(yS-.2*Hh),U(shW*.12),U(.07*Hh),-.2,0,7);c.fill();
    if(sp.web){c.strokeStyle=sp.web;c.globalAlpha=.7;c.lineWidth=Math.max(.8,u*.006);c.beginPath();for(let k=-3;k<=3;k++){c.moveTo(U(k*shW*.14),-U(yS-.04*Hh));c.lineTo(U(k*waist*.1),-U(yH))}for(let r=1;r<6;r++){const yy=yS-.04*Hh-(yS-yH-.04*Hh)*r/6,w=(shW*.42-(shW*.42-waist*.3)*r/6);c.moveTo(-U(w),-U(yy));c.quadraticCurveTo(0,-U(yy-.012*Hh),U(w),-U(yy))}c.stroke();c.globalAlpha=1}
    if(sp.plates){c.fillStyle=sp.plates;c.globalAlpha=.85;c.beginPath();c.ellipse(-U(shW*.2),-U(yS-.17*Hh),U(shW*.17),U(.075*Hh),.2,0,7);c.fill();c.beginPath();c.ellipse(U(shW*.2),-U(yS-.17*Hh),U(shW*.17),U(.075*Hh),-.2,0,7);c.fill();c.globalAlpha=1}
    if(sp.belt){c.fillStyle=sp.belt;c.fillRect(-U(hipW*.5),-U(yH+.03*Hh),U(hipW),U(.03*Hh));c.fillStyle=shade(sp.belt,1.3);c.fillRect(-U(.018*Hh),-U(yH+.035*Hh),U(.036*Hh),U(.04*Hh))}
  }
  /* Rucksack */
  if(sp.pack&&!sp.cape){
    const pw=(f?.16:.2)*Hh,ph0=.26*Hh,py=yS-.05*Hh;
    const g=c.createLinearGradient(-U(pw/2),0,U(pw/2),0);g.addColorStop(0,shade(sp.pack,.6));g.addColorStop(.4,shade(sp.pack,1.2));g.addColorStop(1,shade(sp.pack,.6));
    c.fillStyle=g;rrc(c,-U(pw/2),-U(py),U(pw),U(ph0),U(.03*Hh));c.fill();
    c.fillStyle='rgba(0,0,0,.25)';c.fillRect(-U(pw/2),-U(py-ph0*.4),U(pw),U(.01*Hh));c.fillStyle=shade(sp.pack,.5);c.fillRect(-U(pw*.3),-U(py-ph0*.6),U(pw*.6),U(ph0*.22));
    c.strokeStyle=shade(sp.pack,.45);c.lineWidth=Math.max(1,u*.012);c.beginPath();c.moveTo(-U(pw*.38),-U(py));c.lineTo(-U(shW*.36),-U(yS-.01*Hh));c.moveTo(U(pw*.38),-U(py));c.lineTo(U(shW*.36),-U(yS-.01*Hh));c.stroke();
  }
  if(sp.topType==='astro'&&sp.pack){const pw=shW*.8,py=yS-.03*Hh,pH=.3*Hh;const g=c.createLinearGradient(-U(pw/2),0,U(pw/2),0);g.addColorStop(0,shade(sp.pack,.7));g.addColorStop(.4,shade(sp.pack,1.15));g.addColorStop(1,shade(sp.pack,.65));c.fillStyle=g;rrc(c,-U(pw/2),-U(py),U(pw),U(pH),U(.03*Hh));c.fill();c.fillStyle='rgba(0,0,0,.16)';c.fillRect(-U(pw*.4),-U(py-pH*.3),U(pw*.8),U(.012*Hh));c.fillRect(-U(pw*.4),-U(py-pH*.6),U(pw*.8),U(.012*Hh));c.fillStyle=sp.trim;c.fillRect(-U(pw*.3),-U(py-pH*.82),U(pw*.18),U(.02*Hh));c.fillStyle='#4cc9f0';c.beginPath();c.arc(U(pw*.22),-U(py-pH*.82),U(.012*Hh),0,7);c.fill()}
  /* Umhang */
  if(sp.cape){
    const wave=Math.sin(tm*5+ph*.6)*.025*Hh,wave2=Math.sin(tm*5+ph*.6+1.6)*.03*Hh,len=air?.3*Hh:.34*Hh;
    const g=c.createLinearGradient(-U(shW/2),0,U(shW/2),0);g.addColorStop(0,shade(sp.cape,.55));g.addColorStop(.3,shade(sp.cape,1.1));g.addColorStop(.6,shade(sp.cape,.8));g.addColorStop(1,shade(sp.cape,.5));
    c.fillStyle=g;c.beginPath();c.moveTo(-U(shW*.42),-U(yS-.005*Hh));c.lineTo(U(shW*.42),-U(yS-.005*Hh));
    c.bezierCurveTo(U(shW*.5+wave2),-U(yW),U(shW*.6+wave),-U(len+.1*Hh),U(shW*.5+wave2),-U(len));
    c.quadraticCurveTo(U(shW*.2),-U(len-.03*Hh+wave),U(-shW*.1+wave),-U(len+.012*Hh));c.quadraticCurveTo(-U(shW*.4),-U(len-.03*Hh-wave2),-U(shW*.5+wave),-U(len));
    c.bezierCurveTo(-U(shW*.6+wave2),-U(len+.1*Hh),-U(shW*.5+wave),-U(yW),-U(shW*.42),-U(yS-.005*Hh));c.closePath();c.fill();
    c.strokeStyle='rgba(0,0,0,.22)';c.lineWidth=Math.max(1,u*.008);c.beginPath();for(let i=-3;i<=3;i++){c.moveTo(U(i*shW*.12),-U(yS-.04*Hh));c.quadraticCurveTo(U(i*shW*.17+wave),-U(yW),U(i*shW*.19+wave2),-U(len+.012*Hh))}c.stroke();
    c.strokeStyle='rgba(255,255,255,.12)';c.beginPath();c.moveTo(-U(shW*.25),-U(yS-.04*Hh));c.quadraticCurveTo(-U(shW*.3+wave),-U(yW),-U(shW*.28+wave2),-U(len+.02*Hh));c.stroke();
    if(sp.emblem){c.fillStyle=sp.emblem;c.globalAlpha=.9;c.beginPath();if(sp.bolt){c.moveTo(U(.012*Hh),-U(yS-.08*Hh));c.lineTo(-U(.03*Hh),-U(yS-.17*Hh));c.lineTo(U(0),-U(yS-.17*Hh));c.lineTo(-U(.012*Hh),-U(yS-.25*Hh));c.lineTo(U(.034*Hh),-U(yS-.14*Hh));c.lineTo(U(.004*Hh),-U(yS-.14*Hh));c.closePath()}else{c.moveTo(0,-U(yS-.07*Hh));c.lineTo(-U(.05*Hh),-U(yS-.15*Hh));c.lineTo(0,-U(yS-.24*Hh));c.lineTo(U(.05*Hh),-U(yS-.15*Hh));c.closePath()}c.fill();c.globalAlpha=1}
  }else if(sp.emblem&&sp.topType==='hero'){c.fillStyle=sp.emblem;c.globalAlpha=.9;c.beginPath();if(sp.bolt){c.moveTo(U(.012*Hh),-U(yS-.08*Hh));c.lineTo(-U(.03*Hh),-U(yS-.17*Hh));c.lineTo(U(0),-U(yS-.17*Hh));c.lineTo(-U(.012*Hh),-U(yS-.25*Hh));c.lineTo(U(.034*Hh),-U(yS-.14*Hh));c.lineTo(U(.004*Hh),-U(yS-.14*Hh));c.closePath()}else{c.moveTo(0,-U(yS-.07*Hh));c.lineTo(-U(.05*Hh),-U(yS-.15*Hh));c.lineTo(0,-U(yS-.24*Hh));c.lineTo(U(.05*Hh),-U(yS-.15*Hh));c.closePath()}c.fill();c.globalAlpha=1}
  /* Arme */
  const longSleeve=!(sp.topType==='tee'||sp.topType==='tank');
  for(const[sx,a]of[[-1,sw],[1,sw2]]){
    const shx=sx*shW*.5,shy=yS-.035*Hh,elx=sx*(shW*.55+.012*Hh),ely=.64*Hh+bob+(air?.08*Hh:a*.018*Hh),hax=sx*(shW*.56+.02*Hh),hay=(.5+a*.07)*Hh+(air?.2*Hh:0)+bob;
    const armW=(hero?(sp.wide?.1:.075):f?.052:.066)*Hh;
    tube(c,u,shx,shy,armW*1.15,elx,ely,armW,sp.topType==='tank'?sp.skin:top);
    tube(c,u,elx,ely,armW,hax,hay,armW*.78,longSleeve?(sp.gloves&&sp.topType==='hero'?top:top):sp.skin);
    if(sp.gloves&&sp.topType==='hero'){tube(c,u,(elx+hax)/2,(ely+hay)/2,armW*.82,hax,hay,armW*.8,sp.gloves)}
    if(sp.skeleton){c.strokeStyle='#f2efe2';c.lineWidth=Math.max(1.2,u*.012);c.lineCap='round';c.beginPath();c.moveTo(U(shx),-U(shy));c.lineTo(U(elx),-U(ely));c.lineTo(U(hax),-U(hay));c.stroke()}
    // Hand
    hand(c,u,hax,hay,Hh,sp.gloves||(sp.topType==='astro'?'#d9dce8':sp.skin),sx);
    c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=Math.max(1,u*.006);c.beginPath();c.arc(U(elx),-U(ely),U(armW*.5),.3,Math.PI-.3);c.stroke(); // Ellbogenfalte
    if(sp.topType==='hoodie'||sp.topType==='jacket'){c.fillStyle=shade(top,.6);c.beginPath();c.ellipse(U(hax),-U(hay+.008*Hh),U(armW*.42),U(.012*Hh),0,0,7);c.fill()}
  }
  /* Kopf */
  const hy0=.92*Hh+bob*.5,hr=.062*Hh,hv=.075*Hh;
  tube(c,u,0,yS+.005*Hh,.052*Hh,0,hy0-.03*Hh,.048*Hh,sp.skin); // Hals
  c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.ellipse(0,-U(hy0-.04*Hh),U(.034*Hh),U(.016*Hh),0,0,7);c.fill();
  const hg=c.createRadialGradient(-U(hr*.3),-U(hy0+hv*.3),U(hr*.2),0,-U(hy0),U(hv*1.2));hg.addColorStop(0,shade(sp.skin,1.1));hg.addColorStop(1,shade(sp.skin,.7));
  c.fillStyle=hg;c.beginPath();c.ellipse(0,-U(hy0),U(hr),U(hv),0,0,7);c.fill();
  for(const sx of[-1,1]){c.fillStyle=shade(sp.skin,.82);c.beginPath();c.ellipse(sx*U(hr*.98),-U(hy0-hv*.08),U(hr*.2),U(hv*.28),0,0,7);c.fill()}
  const hc=sp.hair,hhi=sp.hairHi||shade(sp.hair,1.7);
  const strands=(cx,cy,rx,ry,n,len)=>{n=Math.round(n*2.4);c.strokeStyle=hhi;c.globalAlpha=.3;c.lineWidth=Math.max(.8,u*.004);c.beginPath();for(let i=0;i<n;i++){const a=(i/n)*Math.PI*1.1+Math.PI*.05,x0=cx+Math.cos(a)*rx*.2,y0=cy-Math.sin(a)*ry*.8,x1=cx+Math.cos(a)*rx,y1=cy-Math.sin(a)*ry+len;c.moveTo(U(x0),-U(y0)+0);c.quadraticCurveTo(U((x0+x1)/2+hh(i)*.01),-U((y0+y1)/2),U(x1),-U(y1))}c.stroke();c.globalAlpha=1};
  const hairCap=(ex)=>{ex=ex||0;const g=c.createRadialGradient(-U(hr*.3),-U(hy0+hv*.5),U(hr*.2),0,-U(hy0),U(hv*1.3));g.addColorStop(0,shade(hc,1.5));g.addColorStop(1,shade(hc,.65));c.fillStyle=g;c.beginPath();c.ellipse(0,-U(hy0+hv*.04),U(hr*1.07+ex),U(hv*1.04+ex),0,0,7);c.fill();c.fillStyle=shade(sp.skin,.78);c.beginPath();c.ellipse(0,-U(hy0-hv*.78),U(hr*.55),U(hv*.18),0,0,Math.PI);c.fill();strands(0,hy0,hr*1.05,hv*1.0,22,0);c.fillStyle='rgba(255,255,255,.16)';c.beginPath();c.ellipse(-U(hr*.28),-U(hy0+hv*.62),U(hr*.55),U(hv*.12),-.35,0,7);c.fill();c.strokeStyle=hhi;c.globalAlpha=.4;c.lineWidth=Math.max(.6,u*.003);c.beginPath();for(let i=0;i<5;i++){const ax=(hh(i*3+7)-.5)*hr*2.1;c.moveTo(U(ax),-U(hy0+hv*.9));c.quadraticCurveTo(U(ax*1.15+.01*Hh),-U(hy0+hv*1.08),U(ax*1.3+(hh(i)-.5)*.02*Hh),-U(hy0+hv*1.18))}c.stroke();c.globalAlpha=1};
  const sway=Math.sin(tm*7+ph*.5)*.012*Hh+(air?-.01*Hh:0);
  switch(sp.style){
    case 'bald':c.fillStyle='rgba(255,255,255,.12)';c.beginPath();c.ellipse(-U(hr*.3),-U(hy0+hv*.4),U(hr*.35),U(hv*.22),-.4,0,7);c.fill();c.fillStyle=hc;c.globalAlpha=.7;c.beginPath();c.ellipse(0,-U(hy0-hv*.55),U(hr*.95),U(hv*.3),0,0,Math.PI);c.fill();c.globalAlpha=1;break;
    case 'buzz':hairCap(-.002*Hh);break;
    case 'flowers':{hairCap();const fcl=['#ff4d9a','#ffb02e','#ff6f3c','#7c4dff','#ffd23f'];for(let i=0;i<9;i++){const a=Math.PI*(1.05+i*.113),fx2=Math.cos(a)*hr*1.05,fy2=-U(hy0+hv*.2)+Math.sin(a)*hv*.95*u;c.fillStyle=fcl[i%5];c.beginPath();c.arc(U(fx2),fy2,U(.026*Hh),0,7);c.fill();c.fillStyle='#fff3a8';c.beginPath();c.arc(U(fx2),fy2,U(.009*Hh),0,7);c.fill()}c.fillStyle='#ff4d9a';c.beginPath();c.arc(U(hr*.9),-U(hy0+hv*.8),U(.04*Hh),0,7);c.fill();c.fillStyle='#ffb02e';c.beginPath();c.arc(-U(hr*.9),-U(hy0+hv*.8),U(.04*Hh),0,7);c.fill();break}
    case 'hat':{hairCap();const hc2=sp.cap||'#f2d99a';const g2=c.createRadialGradient(-U(hr*.4),-U(hy0+hv*.9),U(hr*.2),0,-U(hy0+hv*.5),U(hr*2.4));g2.addColorStop(0,shade(hc2,1.25));g2.addColorStop(1,shade(hc2,.7));c.fillStyle=g2;c.beginPath();c.ellipse(0,-U(hy0+hv*.55),U(hr*2.5),U(hv*.42),0,0,7);c.fill();c.beginPath();c.ellipse(0,-U(hy0+hv*.8),U(hr*1.2),U(hv*.75),0,Math.PI,0);c.fill();c.fillStyle=sp.hatBand||'#e05a5a';c.fillRect(-U(hr*1.2),-U(hy0+hv*.62),U(hr*2.4),U(hv*.14));c.strokeStyle='rgba(0,0,0,.12)';c.lineWidth=Math.max(1,u*.004);c.beginPath();for(let i=-4;i<=4;i++){c.moveTo(U(i*hr*.55),-U(hy0+hv*.55));c.lineTo(U(i*hr*.6),-U(hy0+hv*.5-hv*.14))}c.stroke();break}
    case 'cap':{hairCap();const cc=sp.cap||'#1b2a4a';const g=c.createRadialGradient(-U(hr*.3),-U(hy0+hv*.8),U(hr*.2),0,-U(hy0+hv*.4),U(hv*1.3));g.addColorStop(0,shade(cc,1.5));g.addColorStop(1,shade(cc,.6));c.fillStyle=g;c.beginPath();c.ellipse(0,-U(hy0+hv*.35),U(hr*1.16),U(hv*.85),0,Math.PI,0);c.fill();c.fillStyle=shade(cc,.55);c.fillRect(-U(hr*1.16),-U(hy0+hv*.33),U(hr*2.32),U(hv*.14));c.fillStyle=sp.capBadge||'#d9b13b';c.beginPath();c.arc(0,-U(hy0+hv*.62),U(.012*Hh),0,7);c.fill();c.fillStyle=shade(cc,.5);c.fillRect(-U(hr*.5),-U(hy0+hv*.4),U(hr),U(hv*.18));break}
    case 'short':hairCap();break;
    case 'long':{hairCap(.003*Hh);const L=.36*Hh;const g=c.createLinearGradient(-U(hr),0,U(hr),0);g.addColorStop(0,shade(hc,.6));g.addColorStop(.4,shade(hc,1.3));g.addColorStop(1,shade(hc,.6));c.fillStyle=g;c.beginPath();c.moveTo(-U(hr*1.1),-U(hy0));c.quadraticCurveTo(-U(hr*1.3+sway),-U(hy0-L*.6),-U(hr*.9+sway*2),-U(hy0-L));c.quadraticCurveTo(U(sway*2),-U(hy0-L-.02*Hh),U(hr*.9+sway*2),-U(hy0-L));c.quadraticCurveTo(U(hr*1.3+sway),-U(hy0-L*.6),U(hr*1.1),-U(hy0));c.closePath();c.fill();strands(0,hy0-L*.5,hr*1.1,L*.6,18,-L*.4);break}
    case 'ponytail':{hairCap();const tl=.3*Hh;c.strokeStyle=shade(hc,.55);c.lineWidth=.036*Hh*u;c.lineCap='round';c.beginPath();c.moveTo(0,-U(hy0+hv*.3));c.quadraticCurveTo(U(hr*.4+sway*2),-U(hy0-hv*.5),U(sway*4),-U(hy0-tl));c.stroke();c.strokeStyle=hc;c.lineWidth=.028*Hh*u;c.stroke();c.strokeStyle=hhi;c.globalAlpha=.35;c.lineWidth=.008*Hh*u;c.beginPath();c.moveTo(-U(.006*Hh),-U(hy0+hv*.3));c.quadraticCurveTo(U(hr*.4+sway*2),-U(hy0-hv*.5),U(sway*4-.004*Hh),-U(hy0-tl));c.stroke();c.globalAlpha=1;c.fillStyle='#d94b6a';c.beginPath();c.arc(U(.002*Hh),-U(hy0+hv*.35),U(.014*Hh),0,7);c.fill();break}
    case 'bun':{hairCap();blob(c,u,0,hy0+hv*.95,.04*Hh,.034*Hh,hc);c.fillStyle='#c9c9d0';c.fillRect(-U(.004*Hh),-U(hy0+hv*1.08),U(.008*Hh),U(.04*Hh));break}
    case 'braid':{hairCap();for(let i=0;i<6;i++){const bx=Math.sin(tm*6+i*.6)*.01*Hh*(i+1)*.5;blob(c,u,bx,hy0-hv*.5-i*.04*Hh,.026*Hh,.028*Hh,i%2?hc:(sp.hairHi||hc))}break}
    case 'hood':{c.fillStyle=shade(top,.8);const g=c.createRadialGradient(0,-U(hy0),U(hr*.4),0,-U(hy0),U(hv*1.5));g.addColorStop(0,shade(top,.9));g.addColorStop(1,shade(top,.5));c.fillStyle=g;c.beginPath();c.ellipse(0,-U(hy0+.003*Hh),U(hr*1.22),U(hv*1.2),0,0,7);c.fill();c.fillStyle=shade(top,.45);c.beginPath();c.ellipse(0,-U(hy0-hv*.7),U(hr*.9),U(hv*.35),0,0,Math.PI);c.fill();break}
    case 'cowl':{ // Maske mit Haube
      const mk=sp.mask||'#111';const g=c.createRadialGradient(-U(hr*.3),-U(hy0+hv*.3),U(hr*.2),0,-U(hy0),U(hv*1.3));g.addColorStop(0,shade(mk,1.4));g.addColorStop(1,shade(mk,.55));c.fillStyle=g;c.beginPath();c.ellipse(0,-U(hy0+hv*.02),U(hr*1.07),U(hv*1.05),0,0,7);c.fill();
      c.fillStyle=shade(mk,.5);c.beginPath();c.ellipse(0,-U(hy0-hv*.8),U(hr*.6),U(hv*.2),0,0,Math.PI);c.fill();
      if(sp.ears){c.fillStyle=shade(mk,.8);for(const sx of[-1,1]){c.beginPath();c.moveTo(sx*U(hr*.75),-U(hy0+hv*.7));c.lineTo(sx*U(hr*.95),-U(hy0+hv*1.6));c.lineTo(sx*U(hr*.25),-U(hy0+hv*.95));c.closePath();c.fill()}}
      if(sp.hair&&sp.style==='cowl'&&sp.f){}
      break}
    case 'helmet':{const R=hv*1.3;const g=c.createRadialGradient(-U(R*.3),-U(hy0+R*.4),U(R*.1),0,-U(hy0),U(R*1.1));g.addColorStop(0,'#ffffff');g.addColorStop(.7,mixc('#e8eaf2','#9aa0b8',.4));g.addColorStop(1,'#7c829c');c.fillStyle=g;c.beginPath();c.arc(0,-U(hy0),U(R),0,7);c.fill();c.fillStyle='rgba(0,0,0,.14)';c.fillRect(-U(R),-U(hy0-R*.15),U(R*2),U(R*.07));c.fillStyle='rgba(180,184,204,.9)';c.fillRect(-U(R*.5),-U(hy0-R*.8),U(R),U(R*.3));c.strokeStyle='#9aa0b8';c.lineWidth=Math.max(1,u*.01);c.beginPath();c.moveTo(U(R*.5),-U(hy0+R*.7));c.lineTo(U(R*.7),-U(hy0+R*1.15));c.stroke();c.fillStyle='#e04a4a';c.beginPath();c.arc(U(R*.7),-U(hy0+R*1.15),U(.01*Hh),0,7);c.fill();
      if(sp.tail){c.strokeStyle=sp.hair;c.lineWidth=.04*Hh*u;c.lineCap='round';c.beginPath();c.moveTo(0,-U(hy0-R*.95));c.quadraticCurveTo(U(sway*3),-U(hy0-R*1.4),U(sway*5),-U(hy0-R*2.2));c.stroke()}break}
  }
  // Maske (Ninja) / Stirnband
  if(sp.mask&&sp.style!=='cowl'){c.fillStyle=sp.mask;c.fillRect(-U(hr*1.1),-U(hy0+hv*.15),U(hr*2.2),U(hv*.28));c.strokeStyle=sp.mask;c.lineWidth=.028*Hh*u;c.lineCap='round';c.beginPath();c.moveTo(U(hr*.9),-U(hy0+hv*.05));c.quadraticCurveTo(U(hr*2+Math.sin(tm*8)*.03*Hh),-U(hy0-hv*.2),U(hr*3.2+Math.sin(tm*8+1)*.05*Hh),-U(hy0-hv*.9+Math.sin(tm*7)*.04*Hh));c.stroke()}
  if(sp.tiara){c.fillStyle='#e8c53a';c.beginPath();c.moveTo(-U(hr*.6),-U(hy0+hv*.95));c.lineTo(0,-U(hy0+hv*1.45));c.lineTo(U(hr*.6),-U(hy0+hv*.95));c.closePath();c.fill()}
  if(sp.tie&&sp.topType==='suit'){c.fillStyle=sp.tie;c.beginPath();c.moveTo(U(shW*.2),-U(yS-.01*Hh));c.quadraticCurveTo(U(shW*.5+Math.sin(tm*8)*.03*Hh),-U(yS-.05*Hh),U(shW*.62),-U(yS-.02*Hh+Math.sin(tm*9)*.03*Hh));c.lineTo(U(shW*.3),-U(yS-.04*Hh));c.closePath();c.fill()}
  c.restore();
  if(sit)c.restore();
}

/* ---------- Tiere (von hinten, galoppierend) ---------- */
function paintAnimal(c,u,sp,o){
  o=o||{};const ph=o.ph||0,air=!!o.air,tm=o.t||0,S=sp.scale||1;
  const sw=Math.sin(ph),sw2=Math.sin(ph+Math.PI),bob=air?0:Math.abs(Math.cos(ph))*.04*S;
  const base=sp.base,dark=sp.dark,light=sp.light;
  const U=x=>x*u;
  const fur=(cx,cy,rx,ry,n,seed,col,al)=>{c.strokeStyle=col;c.globalAlpha=al;c.lineWidth=Math.max(.8,u*.006);c.beginPath();for(let i=0;i<n;i++){const a=hh(seed+i)*6.28,r=Math.sqrt(hh(seed*3+i)),x=cx+Math.cos(a)*rx*r,y=cy+Math.sin(a)*ry*r;c.moveTo(U(x),-U(y));c.lineTo(U(x+(hh(i+seed)-.5)*.02*S),-U(y-.03*S))}c.stroke();c.globalAlpha=1};
  /* Vorderbeine (hinter dem Körper) */
  for(const[dx,a]of[[-1,sw2],[1,sw]]){const lift=air?.1*S:Math.max(0,a)*.14*S;tube(c,u,dx*.13*S,.34*S+bob,.1*S,dx*.15*S,.06*S+lift,.07*S,sp.legCol||base);blob(c,u,dx*.15*S,.04*S+lift,.055*S,.035*S,sp.legCol||light)}
  /* Kopf & Ohren (lugen über die Schultern) */
  const hx0=Math.sin(tm*3)*.01*S;
  blob(c,u,hx0,.82*S+bob,.1*S,.09*S,base);
  if(sp.ears==='floppy'){for(const sx of[-1,1]){blob(c,u,hx0+sx*.105*S,.76*S+bob,.04*S,.075*S,sp.ear,sx*.25)}}
  else if(sp.bigEars){}
  else if(sp.roundEars){for(const sx of[-1,1]){blob(c,u,hx0+sx*.085*S,.88*S+bob,.038*S,.038*S,sp.ear)}}
  else for(const sx of[-1,1]){c.fillStyle=shade(sp.ear,.9);c.beginPath();c.moveTo(U(sx*.04*S+hx0),-U(.86*S+bob));c.lineTo(U(sx*.1*S+hx0),-U(1.0*S+bob));c.lineTo(U(sx*.125*S+hx0),-U(.84*S+bob));c.closePath();c.fill();c.fillStyle='rgba(230,150,150,.35)';c.beginPath();c.moveTo(U(sx*.065*S+hx0),-U(.87*S+bob));c.lineTo(U(sx*.1*S+hx0),-U(.96*S+bob));c.lineTo(U(sx*.112*S+hx0),-U(.86*S+bob));c.closePath();c.fill()}
  if(sp.bigEars){const fl=Math.sin(tm*2.4)*.03*S;for(const sx of[-1,1]){c.save();c.translate(U(hx0+sx*.1*S),-U(.8*S+bob));c.rotate(sx*(.2+fl*3));const g=c.createRadialGradient(0,0,0,0,0,U(.2*S));g.addColorStop(0,shade(sp.ear,1.1));g.addColorStop(1,shade(sp.ear,.6));c.fillStyle=g;c.beginPath();c.ellipse(U(sx*.09*S),U(.02*S),U(.12*S),U(.17*S),sx*.25,0,7);c.fill();c.fillStyle='rgba(240,170,170,.28)';c.beginPath();c.ellipse(U(sx*.09*S),U(.03*S),U(.07*S),U(.11*S),sx*.25,0,7);c.fill();c.restore()}}
  /* Rücken / Schultern */
  const g1=c.createLinearGradient(-U(.2*S),0,U(.2*S),0);g1.addColorStop(0,shade(base,.55));g1.addColorStop(.4,shade(base,1.12));g1.addColorStop(1,shade(base,.5));
  c.fillStyle=g1;c.beginPath();c.ellipse(0,-U(.62*S+bob),U(.2*S),U(.18*S),0,0,7);c.fill();
  /* Rumpf / Hinterteil */
  const g2=c.createRadialGradient(-U(.08*S),-U(.58*S+bob),U(.04*S),0,-U(.5*S+bob),U(.34*S));g2.addColorStop(0,shade(base,1.2));g2.addColorStop(.6,shade(base,.85));g2.addColorStop(1,shade(base,.5));
  c.fillStyle=g2;c.beginPath();c.ellipse(0,-U(.46*S+bob),U(.28*S),U(.25*S),0,0,7);c.fill();
  c.strokeStyle='rgba(0,0,0,.2)';c.lineWidth=Math.max(1,u*.012);c.beginPath();c.moveTo(0,-U(.72*S+bob));c.lineTo(0,-U(.46*S+bob));c.stroke();
  if(sp.band){c.fillStyle=sp.band;c.beginPath();c.ellipse(0,-U(.66*S+bob),U(.235*S),U(.065*S),0,0,7);c.fill();for(const sx of[-1,1]){c.beginPath();c.ellipse(U(sx*.2*S),-U(.5*S+bob),U(.06*S),U(.13*S),sx*.3,0,7);c.fill()}}
  // Muster
  if(sp.pattern==='stripes'){c.strokeStyle=dark;c.lineWidth=Math.max(1.2,u*.022*S);c.lineCap='round';for(let i=0;i<7;i++){const y=.68*S-i*.055*S+bob,wd=.16*S+Math.sin(i/6*3)*.1*S;c.beginPath();c.moveTo(-U(wd),-U(y+.02*S));c.quadraticCurveTo(0,-U(y-.025*S),U(wd),-U(y+.02*S));c.stroke()}}
  if(sp.pattern==='spots'){c.fillStyle=dark;for(let i=0;i<34;i++){const a=hh(i*7)*6.28,r=Math.sqrt(hh(i*13)),x=Math.cos(a)*.25*S*r,y=.5*S+Math.sin(a)*.22*S*r+bob;c.beginPath();c.ellipse(U(x),-U(y),U(.016*S),U(.014*S),0,0,7);c.fill()}}
  fur(0,.5*S+bob,.26*S,.24*S,70,3,dark,.22);fur(-.05*S,.58*S+bob,.2*S,.18*S,60,9,light,.2);
  if(sp.sheen){c.fillStyle='rgba(120,140,190,.22)';c.beginPath();c.ellipse(-U(.1*S),-U(.58*S+bob),U(.05*S),U(.11*S),-.3,0,7);c.fill()}
  /* Hinterbeine */
  for(const[dx,a]of[[-1,sw],[1,sw2]]){
    const lift=air?(dx<0?.16:.08)*S:Math.max(0,a)*.22*S;
    tube(c,u,dx*.17*S,.42*S+bob,.17*S,dx*.2*S,.2*S+lift*.4+bob*.4,.1*S,sp.legCol||base);
    tube(c,u,dx*.2*S,.2*S+lift*.4+bob*.4,.1*S,dx*.19*S,.05*S+lift,.065*S,sp.legCol||base);
    blob(c,u,dx*.19*S,.035*S+lift,.065*S,.04*S,sp.legCol||(sp.pattern==='spots'||sp.light?light:base));
    c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.ellipse(U(dx*.19*S),-U(.02*S+lift),U(.05*S),U(.012*S),0,0,7);c.fill();
  }
  /* Schwanz */
  const tw=Math.sin(tm*6)*.05*S+Math.sin(ph)*.02*S;
  c.lineCap='round';
  if(sp.tail==='bush'){c.strokeStyle=shade(base,.6);c.lineWidth=U(.14*S);c.beginPath();c.moveTo(0,-U(.5*S+bob));c.quadraticCurveTo(U(.25*S+tw),-U(.4*S),U(.2*S+tw*2),-U(.12*S));c.stroke();c.strokeStyle=base;c.lineWidth=U(.11*S);c.stroke();c.strokeStyle=light;c.lineWidth=U(.07*S);c.beginPath();c.moveTo(U(.22*S+tw),-U(.3*S));c.quadraticCurveTo(U(.23*S+tw*2),-U(.18*S),U(.2*S+tw*2),-U(.12*S));c.stroke()}
  else if(sp.tail==='plume'){c.strokeStyle=shade(base,.7);c.lineWidth=U(.11*S);c.beginPath();c.moveTo(0,-U(.55*S+bob));c.quadraticCurveTo(U(.1*S+tw),-U(.9*S),U(.2*S+tw*2),-U(.78*S));c.stroke();c.strokeStyle=light;c.lineWidth=U(.07*S);c.stroke()}
  else{c.strokeStyle=shade(base,.8);c.lineWidth=U(.07*S);c.beginPath();c.moveTo(0,-U(.52*S+bob));c.quadraticCurveTo(U(.28*S+tw),-U(.5*S),U(.2*S+tw*2),-U(.88*S));c.stroke();c.strokeStyle=dark;c.lineWidth=U(.075*S);c.beginPath();c.moveTo(U(.22*S+tw*2),-U(.8*S));c.lineTo(U(.2*S+tw*2),-U(.88*S));c.stroke()}
}


/* ---------- Katzenartige (Hauskatze, Kätzchen, Tiger) von hinten ---------- */
function paintCat(c,u,sp,o){
  o=o||{};const ph=o.ph||0,air=!!o.air,tm=o.t||0,S=sp.scale||1,kit=sp.kitten?1:0;
  const sw=Math.sin(ph),sw2=Math.sin(ph+Math.PI);
  const bob=air?0:Math.abs(Math.cos(ph))*.05*S,spine=Math.sin(ph*2)*.025*S; // Rücken streckt und krümmt sich beim Galopp
  const base=sp.base,dark=sp.dark,light=sp.light,U=x=>x*u;
  const bw=(sp.big||1)*(kit?.9:1);           // Körperbreite (Tiger kräftiger)
  const hs=kit?1.35:1;                        // Kätzchen: Kopf im Verhältnis größer
  const ln=(x0,y0,x1,y1,w,col,al)=>{c.strokeStyle=col;c.globalAlpha=al==null?1:al;c.lineWidth=Math.max(.8,w);c.lineCap='round';c.beginPath();c.moveTo(U(x0),-U(y0));c.lineTo(U(x1),-U(y1));c.stroke();c.globalAlpha=1};
  const fur=(cx,cy,rx,ry,n,seed,col,al)=>{c.strokeStyle=col;c.globalAlpha=al;c.lineWidth=Math.max(.7,u*.005);c.beginPath();for(let i=0;i<n;i++){const a=hh(seed+i)*6.28,r=Math.sqrt(hh(seed*3+i)),x=cx+Math.cos(a)*rx*r,y=cy+Math.sin(a)*ry*r;c.moveTo(U(x),-U(y));c.lineTo(U(x+(hh(i+seed)-.5)*.018*S),-U(y-.022*S))}c.stroke();c.globalAlpha=1};
  /* Schwanz hinter dem Körper: lang, mit Ringen, S-förmig nach oben */
  const tw=Math.sin(tm*4.2)*.045*S+Math.sin(ph)*.02*S;
  const tl=sp.tailLen||1,tt=sp.tailThick||1;
  const tp=(t)=>{ // Punkt auf der Schwanzkurve
    const x=(Math.sin(t*3.1)*.11*t+tw*t*2)*S*tl,y=(.5+t*.62*tl+Math.sin(t*2.4)*.04)*S;return[x,y+bob]};
  const lg=sp.legCol||base;
  const bushTail=()=>{ // Buschiger Schwanz von hinten: dicker Pinsel mit hellerer Spitze
    const tx=tw*1.6*S,ty=.47*S+bob,rx=.095*S*tt,ry=.125*S*tt;
    blob(c,u,tx,ty,rx,ry,base);
    c.strokeStyle=shade(base,.7);c.globalAlpha=.5;c.lineWidth=Math.max(.7,u*.006);c.beginPath();for(let i=0;i<46;i++){const aa=hh(i*7)*6.28,r=Math.sqrt(hh(i*3+1));c.moveTo(U(tx+Math.cos(aa)*rx*r),-U(ty+Math.sin(aa)*ry*r));c.lineTo(U(tx+Math.cos(aa)*rx*r*1.06),-U(ty+Math.sin(aa)*ry*r*1.06-.02*S))}c.stroke();c.globalAlpha=1;
    c.fillStyle=sp.tipCol||light;c.beginPath();c.ellipse(U(tx),-U(ty-ry*.28),U(rx*.62),U(ry*.5),0,0,7);c.fill();
  };
  if(!sp.tailBush)
  {const N=16;let pts=[];for(let i=0;i<=N;i++)pts.push(tp(i/N));
   for(let pass=0;pass<2;pass++){c.strokeStyle=pass?base:shade(base,.55);c.lineCap='round';
     for(let i=0;i<N;i++){const t=i/N,w=(pass?.052:.062)*S*tt*(1-.25*t)*(kit?.8:1);c.lineWidth=U(w);c.beginPath();c.moveTo(U(pts[i][0]),-U(pts[i][1]));c.lineTo(U(pts[i+1][0]),-U(pts[i+1][1]));c.stroke()}}
   if(sp.tailRings){for(let i=2;i<N;i+=2){const p=pts[i],q=pts[i+1],X=U(p[0]),Y=-U(p[1]),dx=U(q[0])-X,dy=-U(q[1])-Y,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,w=U(.034*S*tt);c.strokeStyle=dark;c.lineWidth=U(.018*S*tt);c.beginPath();c.moveTo(X-nx*w,Y-ny*w);c.lineTo(X+nx*w,Y+ny*w);c.stroke()}}
   const e=pts[N],e2=pts[N-2];c.strokeStyle=sp.tipCol||dark;c.lineWidth=U(.05*S*tt);c.beginPath();c.moveTo(U(e2[0]),-U(e2[1]));c.lineTo(U(e[0]),-U(e[1]));c.stroke()}
  /* Vorderbeine (hinter dem Körper, strecken sich nach vorn) */
  for(const[dx,a]of[[-1,sw2],[1,sw]]){const lift=air?.11*S:Math.max(0,a)*.15*S;tube(c,u,dx*.1*S*bw,.36*S+bob,.085*S*bw,dx*.12*S*bw,.07*S+lift,.06*S*bw,lg);blob(c,u,dx*.12*S*bw,.04*S+lift,.048*S*bw,.032*S,sp.socks?light:lg)}
  /* Kopf & Ohren: spitze, aufrechte Katzenohren */
  const hx0=Math.sin(tm*3)*.012*S,hy=.78*S*(kit?.9:1)*(sp.headLow||1)+bob+spine*(sp.headLow?.5:1);
  if(sp.mane)blob(c,u,hx0,hy-.015*S,.15*S,.14*S,sp.maneCol);
  blob(c,u,hx0,hy,.088*S*hs,.078*S*hs,base);
  if(sp.roundEars){for(const sx of[-1,1]){const ex=hx0+sx*.07*S,ey=hy+.05*S;blob(c,u,ex,ey,.034*S,.036*S,sp.ear);c.fillStyle=sp.earBack||'#f2eee4';c.beginPath();c.ellipse(U(ex),-U(ey+.004*S),U(.017*S),U(.02*S),0,0,7);c.fill()}}
  else if(sp.ears==='floppy'){for(const sx of[-1,1]){blob(c,u,hx0+sx*.1*S,hy-.03*S,.036*S,.07*S,sp.ear,sx*.3)}}
  else for(const sx of[-1,1]){const ex=hx0+sx*.062*S*hs,ey=hy+.04*S*hs;
    c.fillStyle=shade(sp.ear||base,.85);c.beginPath();c.moveTo(U(ex-sx*.045*S*hs),-U(ey-.02*S*hs));c.lineTo(U(ex+sx*.012*S*hs),-U(ey+.115*S*hs*(kit?1.1:1)*(sp.earH||1)));c.lineTo(U(ex+sx*.058*S*hs),-U(ey-.02*S*hs));c.closePath();c.fill();
    c.fillStyle='rgba(235,160,165,.45)';c.beginPath();c.moveTo(U(ex-sx*.02*S*hs),-U(ey-.01*S*hs));c.lineTo(U(ex+sx*.012*S*hs),-U(ey+.08*S*hs*(sp.earH||1)));c.lineTo(U(ex+sx*.04*S*hs),-U(ey-.01*S*hs));c.closePath();c.fill();
    if(sp.earBack){c.fillStyle=sp.earBack;c.beginPath();c.ellipse(U(ex+sx*.012*S*hs),-U(ey+.045*S*hs),U(.012*S*hs),U(.018*S*hs),0,0,7);c.fill()}}
  // Nackenfell / Kopfzeichnung
  if(sp.pattern==='stripes'||sp.pattern==='tabby'){for(let i=-1;i<=1;i++)ln(hx0+i*.028*S*hs,hy+.06*S*hs,hx0+i*.022*S*hs,hy-.02*S*hs,u*.012*S*hs,dark,.8)}
  /* Rumpf: schlank, Schultern schmal, Hüfte breiter, leicht gebogener Rücken */
  const g1=c.createLinearGradient(-U(.16*S*bw),0,U(.16*S*bw),0);g1.addColorStop(0,shade(base,.55));g1.addColorStop(.42,shade(base,1.13));g1.addColorStop(1,shade(base,.5));
  c.fillStyle=g1;c.beginPath();c.moveTo(-U(.075*S),-U(.76*S+bob+spine));c.bezierCurveTo(-U(.19*S*bw),-U(.66*S+bob),-U(.17*S*bw),-U(.5*S+bob),-U(.2*S*bw),-U(.4*S+bob));c.lineTo(U(.2*S*bw),-U(.4*S+bob));c.bezierCurveTo(U(.17*S*bw),-U(.5*S+bob),U(.19*S*bw),-U(.66*S+bob),U(.075*S),-U(.76*S+bob+spine));c.closePath();c.fill();
  /* Hüfte / Hinterteil */
  const g2=c.createRadialGradient(-U(.07*S),-U(.5*S+bob),U(.03*S),0,-U(.46*S+bob),U(.28*S*bw));g2.addColorStop(0,shade(base,1.2));g2.addColorStop(.6,shade(base,.88));g2.addColorStop(1,shade(base,.5));
  c.fillStyle=g2;c.beginPath();c.ellipse(0,-U(.44*S+bob),U(.215*S*bw),U(.19*S),0,0,7);c.fill();
  /* Muster */
  c.save();c.beginPath();c.ellipse(0,-U(.44*S+bob),U(.216*S*bw),U(.192*S),0,0,7);c.moveTo(-U(.075*S),-U(.76*S+bob+spine));c.bezierCurveTo(-U(.19*S*bw),-U(.66*S+bob),-U(.17*S*bw),-U(.5*S+bob),-U(.2*S*bw),-U(.4*S+bob));c.lineTo(U(.2*S*bw),-U(.4*S+bob));c.bezierCurveTo(U(.17*S*bw),-U(.5*S+bob),U(.19*S*bw),-U(.66*S+bob),U(.075*S),-U(.76*S+bob+spine));c.closePath();c.clip();
  if(sp.pattern==='stripes'){ // Tiger: spitz zulaufende, unregelmäßige Streifen quer über Rücken und Flanken
    c.fillStyle=dark;for(let i=0;i<13;i++){const y=.74*S-i*.04*S+bob,w=(.1+Math.min(i,6)*.026)*S*bw,j=hh(i*5+3)*.02*S,k=hh(i*9+1)*.03*S;
      for(const sx of[-1,1]){c.beginPath();c.moveTo(U(sx*(.012*S+j)),-U(y+.006*S));c.quadraticCurveTo(U(sx*w*.55),-U(y+.026*S+k),U(sx*(w+.04*S)),-U(y-.03*S-k));c.quadraticCurveTo(U(sx*w*.6),-U(y-.004*S),U(sx*(.012*S+j)),-U(y-.014*S));c.closePath();c.fill()}}}
  else if(sp.pattern==='tabby'){ // Hauskatze: Rückenstreifen plus Querstreifen an den Flanken
    c.strokeStyle=dark;c.lineCap='round';c.lineWidth=Math.max(1,u*.018*S);ln(0,.76*S+bob,0,.38*S+bob,u*.026*S,dark,.8);
    for(const sx of[-1,1]){ln(sx*.045*S,.72*S+bob,sx*.04*S,.4*S+bob,u*.012*S,dark,.6);for(let i=0;i<7;i++){const y=.7*S-i*.045*S+bob;ln(sx*.07*S,y,sx*(.15+Math.min(i,4)*.012)*S*bw,y-.03*S,u*.014*S,dark,.7)}}}
  else if(sp.pattern==='spots'){c.fillStyle=dark;for(let i=0;i<40;i++){const a=hh(i*7)*6.28,r=Math.sqrt(hh(i*13)),x=Math.cos(a)*.2*S*bw*r,y=.5*S+Math.sin(a)*.26*S*r+bob;c.beginPath();c.ellipse(U(x),-U(y),U(.014*S),U(.012*S),0,0,7);c.fill()}}
  else if(sp.pattern==='rosette'){c.strokeStyle=sp.dark;c.lineWidth=Math.max(.8,u*.01*S);for(let i=0;i<22;i++){const a=hh(i*7)*6.28,r=Math.sqrt(hh(i*13)),x=Math.cos(a)*.2*S*bw*r,y=.52*S+Math.sin(a)*.26*S*r+bob;c.beginPath();c.ellipse(U(x),-U(y),U(.022*S),U(.017*S),hh(i)*3,0,7);c.stroke()}}
  c.restore();
  if(sp.mane){blob(c,u,0,.64*S+bob,.2*S*bw,.13*S,sp.maneCol);c.strokeStyle=shade(sp.maneCol,.6);c.globalAlpha=.5;c.lineWidth=Math.max(.8,u*.006);c.beginPath();for(let i=0;i<70;i++){const aa=hh(i*5)*6.28,r=Math.sqrt(hh(i*3+2)),x0=Math.cos(aa)*.2*S*bw*r,y0=.64*S+Math.sin(aa)*.12*S*r+bob;c.moveTo(U(x0),-U(y0));c.lineTo(U(x0+(hh(i)-.5)*.03*S),-U(y0-.045*S))}c.stroke();c.globalAlpha=1}
  fur(0,.5*S+bob,.2*S*bw,.24*S,160,3,dark,.16);fur(-.04*S,.6*S+bob,.15*S*bw,.16*S,120,9,light,.22);fur(.03*S,.45*S+bob,.18*S*bw,.18*S,90,17,shade(base,1.25),.18);
  if(sp.big){ // Schulterblätter und Oberschenkelmuskeln
    for(const sx of[-1,1]){const g=c.createRadialGradient(U(sx*.09*S*bw),-U(.66*S+bob),0,U(sx*.09*S*bw),-U(.66*S+bob),U(.1*S));g.addColorStop(0,'rgba(255,240,210,.2)');g.addColorStop(1,'rgba(255,240,210,0)');c.fillStyle=g;c.beginPath();c.ellipse(U(sx*.09*S*bw),-U(.66*S+bob),U(.1*S),U(.11*S),0,0,7);c.fill();
      c.strokeStyle='rgba(0,0,0,.22)';c.lineWidth=Math.max(1,u*.012);c.beginPath();c.moveTo(U(sx*.03*S*bw),-U(.5*S+bob));c.quadraticCurveTo(U(sx*.12*S*bw),-U(.46*S+bob),U(sx*.17*S*bw),-U(.38*S+bob));c.stroke()}}
  if(sp.sheen){c.fillStyle='rgba(130,150,200,.2)';c.beginPath();c.ellipse(-U(.07*S),-U(.58*S+bob),U(.04*S),U(.12*S),-.3,0,7);c.fill()}
  // Randlicht auf dem Rücken
  c.strokeStyle='rgba(255,255,255,.14)';c.lineWidth=Math.max(1,u*.01);c.beginPath();c.moveTo(U(.02*S),-U(.76*S+bob+spine));c.bezierCurveTo(U(.18*S*bw),-U(.64*S+bob),U(.17*S*bw),-U(.52*S+bob),U(.2*S*bw),-U(.4*S+bob));c.stroke();
  /* Hinterbeine: kräftige Oberschenkel, Sprunggelenk, schmale Pfote */
  for(const[dx,a]of[[-1,sw],[1,sw2]]){
    const lift=air?(dx<0?.17:.08)*S:Math.max(0,a)*.23*S;
    tube(c,u,dx*.145*S*bw,.42*S+bob,.15*S*bw,dx*.17*S*bw,.2*S+lift*.4+bob*.4,.075*S*bw,lg);
    tube(c,u,dx*.17*S*bw,.2*S+lift*.4+bob*.4,.075*S*bw,dx*.16*S*bw,.05*S+lift,.05*S*bw,lg);
    if(sp.pattern==='stripes'||sp.pattern==='tabby'){for(let k=0;k<3;k++){const yy=(.34-k*.07)*S+lift*.3;ln(dx*.17*S*bw-.04*S*bw,yy,dx*.17*S*bw+.04*S*bw,yy-.008*S,u*.012*S,dark,.7)}}
    if(sp.big){c.fillStyle='rgba(244,236,214,.3)';c.beginPath();c.ellipse(U(dx*.12*S*bw),-U(.3*S+lift*.3+bob*.4),U(.022*S),U(.1*S),dx*.12,0,7);c.fill()}
    blob(c,u,dx*.16*S*bw,.032*S+lift,.056*S*bw,.036*S,sp.socks?light:lg);
    c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.ellipse(U(dx*.16*S*bw),-U(.02*S+lift),U(.045*S),U(.01*S),0,0,7);c.fill();
  }
  if(sp.tailBush)bushTail();
}


/* ---------- Große Tiere (Löwe, Zebra, Panda, Eisbär, Elefant): ein durchgehender Körper statt zwei Kugeln ---------- */
const BEAST={
  lion:{f:{nw:.08,ny:.84,sw:.19,sy:.73,ww:.125,wy:.58,hw:.175,hy:.47,by:.37},leg:{f:.095,h:.14,len:.36},head:.88},
  zebra:{f:{nw:.07,ny:1.0,sw:.145,sy:.9,ww:.13,wy:.76,hw:.17,hy:.66,by:.54},leg:{f:.062,h:.11,len:.5},head:1.07},
  panda:{f:{nw:.1,ny:.76,sw:.19,sy:.68,ww:.205,wy:.52,hw:.225,hy:.4,by:.27},leg:{f:.115,h:.145,len:.27},head:.8},
  polar:{f:{nw:.09,ny:.86,sw:.15,sy:.76,ww:.145,wy:.6,hw:.2,hy:.46,by:.32},leg:{f:.1,h:.135,len:.33},head:.89},
  elephant:{f:{nw:.12,ny:1.0,sw:.19,sy:.9,ww:.215,wy:.66,hw:.255,hy:.48,by:.31},leg:{f:.125,h:.165,len:.36},head:1.0}
};
function paintBeast(c,u,sp,o){
  o=o||{};const ph=o.ph||0,air=!!o.air,tm=o.t||0,S=sp.scale||1,K=sp.beast,B=BEAST[K],F=B.f;
  const sw=Math.sin(ph),sw2=Math.sin(ph+Math.PI),bob=(air?0:Math.abs(Math.cos(ph))*.045)*S,base=sp.base,dark=sp.dark,light=sp.light,U=x=>x*u,legC=sp.legCol||base;
  const P=(x,y)=>[U(x*S),-U(y*S+bob)];
  const fur=(cx,cy,rx,ry,n,seed,col,al,ln)=>{c.strokeStyle=col;c.globalAlpha=al;c.lineWidth=Math.max(.7,u*.005);c.beginPath();for(let i=0;i<n;i++){const a=hh(seed+i)*6.28,r=Math.sqrt(hh(seed*3+i)),x=cx+Math.cos(a)*rx*r,y=cy+Math.sin(a)*ry*r;c.moveTo(U(x*S),-U(y*S+bob));c.lineTo(U((x+(hh(i+seed)-.5)*.02)*S),-U((y-(ln||.025))*S+bob))}c.stroke();c.globalAlpha=1};
  const bodyPath=()=>{c.beginPath();let p=P(-F.nw,F.ny);c.moveTo(p[0],p[1]);
    for(const m of[-1,1]){const seq=m<0?[[F.sw,F.sy],[F.ww,F.wy],[F.hw,F.hy]]:[[F.hw,F.hy],[F.ww,F.wy],[F.sw,F.sy]];
      if(m<0){let px=F.nw,py=F.ny;for(const[w,y]of seq){const a=P(-px,py-(py-y)*.55),b2=P(-w,y+(py-y)*.45),e=P(-w,y);c.bezierCurveTo(a[0],a[1],b2[0],b2[1],e[0],e[1]);px=w;py=y}
        const a=P(-F.hw,F.hy-.08),b2=P(-F.hw*.86,F.by+.02),e=P(-F.hw*.6,F.by);c.bezierCurveTo(a[0],a[1],b2[0],b2[1],e[0],e[1]);c.lineTo(...P(F.hw*.6,F.by))}
      else{const a=P(F.hw*.86,F.by+.02),b2=P(F.hw,F.hy-.08),e=P(F.hw,F.hy);c.bezierCurveTo(a[0],a[1],b2[0],b2[1],e[0],e[1]);let px=F.hw,py=F.hy;for(const[w,y]of seq.slice(1)){const a2=P(px,py+(y-py)*.45),b3=P(w,y-(y-py)*.45),e2=P(w,y);c.bezierCurveTo(a2[0],a2[1],b3[0],b3[1],e2[0],e2[1]);px=w;py=y}
        const a3=P(F.nw,F.ny-.03),b3=P(F.nw,F.ny-.01),e3=P(F.nw,F.ny);c.bezierCurveTo(a3[0],a3[1],b3[0],b3[1],e3[0],e3[1])}}
    c.closePath()};
  /* Schwanz (hinter dem Körper) */
  const tw=Math.sin(tm*4)*.05*S+Math.sin(ph)*.02*S;
  if(K==='lion'){c.lineCap='round';c.strokeStyle=shade(base,.7);c.lineWidth=U(.035*S);c.beginPath();c.moveTo(...P(0,F.hy-.02));c.bezierCurveTo(U(.14*S+tw),-U(.4*S+bob),U(-.08*S+tw),-U(.5*S+bob),U(.05*S+tw*2),-U(.62*S+bob));c.stroke();blob(c,u,.05*S+tw*2,.64*S+bob,.03*S,.055*S,sp.tuft||'#3a2210')}
  else if(K==='zebra'){c.lineCap='round';c.strokeStyle=shade(base,.7);c.lineWidth=U(.028*S);c.beginPath();c.moveTo(...P(0,F.hy-.01));c.quadraticCurveTo(U((.04*S+tw)),-U(.52*S+bob),U(.03*S+tw*2),-U(.36*S+bob));c.stroke();blob(c,u,.03*S+tw*2,.34*S+bob,.035*S,.11*S,'#16161a')}
  else if(K==='elephant'){c.lineCap='round';c.strokeStyle=shade(base,.7);c.lineWidth=U(.03*S);c.beginPath();c.moveTo(...P(0,F.hy-.04));c.quadraticCurveTo(U(.03*S+tw),-U(.34*S+bob),U(.02*S+tw*2),-U(.26*S+bob));c.stroke();blob(c,u,.02*S+tw*2,.25*S+bob,.018*S,.04*S,'#3a3d44')}
  else{blob(c,u,0,F.hy-.03,.05*S/S*S,.045*S,base)}
  /* Vorderbeine (hinter dem Körper) */
  const legs=(front)=>{for(const[dx,a]of(front?[[-1,sw2],[1,sw]]:[[-1,sw],[1,sw2]])){
      const lift=air?(front?.11:(dx<0?.17:.08))*S:Math.max(0,a)*(front?.14:.2)*S,lf=B.leg,sd=front?F.sw*.62:F.hw*.82,ty=front?F.sy-.2:F.hy-.01,w0=front?lf.f:lf.h;
      const kx=dx*(sd+.015)*S,ky=(ty*.52+.02)*S+lift*.35;
      tube(c,u,dx*sd*S,ty*S+bob,w0*S*1.1,kx,ky+bob*.5,w0*.7*S,legC);
      tube(c,u,kx,ky+bob*.5,w0*.7*S,dx*(sd+.005)*S,.045*S+lift,w0*.62*S,legC);
      const fx=dx*(sd+.005)*S,fy=.03*S+lift;
      if(K==='zebra'){blob(c,u,fx,fy,.05*S,.035*S,'#1a1a1e');if(lift>.02*S){c.fillStyle='#2a2a30';c.beginPath();c.ellipse(U(fx),-U(fy-.03*S),U(.035*S),U(.012*S),0,0,7);c.fill()}}
      else if(K==='elephant'){blob(c,u,fx,fy,.1*S,.05*S,base);c.fillStyle='rgba(235,225,205,.85)';for(let n2=-1;n2<=1;n2++){c.beginPath();c.ellipse(U(fx+n2*.04*S),-U(fy-.015*S),U(.012*S),U(.009*S),0,0,7);c.fill()}}
      else{blob(c,u,fx,fy,w0*.62*S,.04*S,legC);if(lift>.02*S){c.fillStyle='rgba(30,20,20,.55)';c.beginPath();c.ellipse(U(fx),-U(fy-.015*S),U(w0*.38*S),U(.018*S),0,0,7);c.fill()}}
      c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.ellipse(U(fx),-U(.01*S),U(.07*S),U(.012*S),0,0,7);c.fill();
    }};
  legs(true);
  /* Hals und Kopf (hinter dem Körper, ragen oben heraus) */
  const hx0=Math.sin(tm*3)*.01*S,hy=B.head*S*(K==='polar'?.96:1),hr=(K==='elephant'?.12:K==='panda'?.115:K==='polar'?.095:K==='lion'?.085:.065)*S;
  tube(c,u,0,F.ny*S+bob,F.nw*2*S,hx0,hy-hr*.4+bob,hr*1.5,base);
  blob(c,u,hx0,hy+bob,hr,hr*(K==='zebra'?1.15:.95),base);
  if(K==='zebra'){for(const sx of[-1,1]){c.fillStyle='#f2f1ed';c.beginPath();c.ellipse(U(hx0+sx*.055*S),-U(hy+hr*1.55+bob),U(.026*S),U(.062*S),sx*.25,0,7);c.fill();c.strokeStyle='#14141a';c.lineWidth=Math.max(1,u*.012);c.stroke();c.fillStyle='rgba(235,170,170,.45)';c.beginPath();c.ellipse(U(hx0+sx*.056*S),-U(hy+hr*1.5+bob),U(.012*S),U(.035*S),sx*.25,0,7);c.fill()}
    c.fillStyle='#16161a';c.fillRect(U(hx0-.012*S),-U(hy+hr*1.1+bob),U(.024*S),U((hy-F.ny*S)*1+hr*1.1+.02*S));}
  else if(K==='elephant'){const fl=Math.sin(tm*2.4)*.04;for(const sx of[-1,1]){c.save();c.translate(U(hx0+sx*.09*S),-U(hy+.01*S+bob));c.rotate(sx*(.18+fl));const g=c.createRadialGradient(0,0,0,0,0,U(.24*S));g.addColorStop(0,shade(sp.ear,1.12));g.addColorStop(1,shade(sp.ear,.62));c.fillStyle=g;c.beginPath();c.ellipse(U(sx*.1*S),U(.02*S),U(.15*S),U(.19*S),sx*.28,0,7);c.fill();c.fillStyle='rgba(235,160,160,.28)';c.beginPath();c.ellipse(U(sx*.1*S),U(.03*S),U(.09*S),U(.12*S),sx*.28,0,7);c.fill();c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=Math.max(1,u*.006);for(let k=0;k<4;k++){c.beginPath();c.moveTo(U(sx*.02*S),U((-.1+k*.06)*S));c.quadraticCurveTo(U(sx*.1*S),U((-.08+k*.06)*S),U(sx*.2*S),U((-.12+k*.07)*S));c.stroke()}c.restore()}}
  else{const er=(K==='lion'?.03:K==='polar'?.028:.04)*S;for(const sx of[-1,1])blob(c,u,hx0+sx*(hr*.72),hy+hr*.72+bob,er,er,sp.ear)}
  /* Körper */
  const g1=c.createLinearGradient(-U(F.hw*S),0,U(F.hw*S),0);g1.addColorStop(0,shade(base,.5));g1.addColorStop(.3,shade(base,1.15));g1.addColorStop(.62,shade(base,.92));g1.addColorStop(1,shade(base,.45));
  bodyPath();c.fillStyle=g1;c.fill();
  c.save();bodyPath();c.clip();
  // Rumpf-Schatten und Aufhellung
  const g2=c.createLinearGradient(0,-U((F.sy+.05)*S+bob),0,-U(F.by*S+bob));g2.addColorStop(0,'rgba(255,255,255,.12)');g2.addColorStop(.55,'rgba(0,0,0,0)');g2.addColorStop(1,'rgba(0,0,0,.3)');c.fillStyle=g2;c.fillRect(-U(.4*S),-U(1.2*S),U(.8*S),U(1.2*S));
  if(sp.pattern==='stripes'){c.strokeStyle='#14141a';c.lineCap='butt';
    for(let i=0;i<14;i++){const yy=F.sy+.03-i*.036,wd=(F.hw+F.sw)/2+.01;c.lineWidth=U((.016+((i*7)%3)*.008)*S);c.beginPath();c.moveTo(-U(wd*S),-U(yy*S+bob));c.quadraticCurveTo(0,-U((yy+.045-i*.002)*S+bob),U(wd*S),-U(yy*S+bob));c.stroke()}
    c.lineWidth=U(.022*S);c.beginPath();c.moveTo(0,-U((F.sy+.1)*S+bob));c.lineTo(0,-U(F.by*S+bob));c.stroke()}
  if(sp.band){c.fillStyle=sp.band;c.beginPath();c.ellipse(0,-U((F.sy-.02)*S+bob),U((F.sw+.02)*S),U(.075*S),0,0,7);c.fill()}
  fur(0,(F.sy+F.by)/2,F.hw,(F.sy-F.by)/2,K==='lion'||K==='zebra'?90:150,5,dark,.18);fur(-.04,F.sy-.08,F.sw*.8,.09,70,11,light,.22);
  c.restore();
  // Oberschenkel-Muskeln
  c.strokeStyle='rgba(0,0,0,.22)';c.lineWidth=Math.max(1,u*.012);for(const sx of[-1,1]){c.beginPath();c.moveTo(...P(sx*F.hw*.18,F.hy+.02));c.quadraticCurveTo(...P(sx*F.hw*.72,F.hy-.0),...P(sx*F.hw*.9,F.hy-.12));c.stroke()}
  c.strokeStyle='rgba(255,255,255,.13)';c.lineWidth=Math.max(1,u*.01);c.beginPath();c.moveTo(...P(-F.nw*.2,F.sy+.04));c.bezierCurveTo(...P(F.hw*.9,F.sy),...P(F.hw*.95,F.hy+.06),...P(F.hw,F.hy));c.stroke();
  /* Hinterbacken: kräftige Oberschenkel gehen weich in die Beine über */
  for(const sx of[-1,1]){
    const cx=sx*F.hw*.64*S,cy=(F.hy-.065)*S,rx=F.hw*.5*S,ry=(K==='elephant'?.21:K==='zebra'?.15:.17)*S;
    const gh=c.createRadialGradient(U(cx-sx*rx*.25),-U(cy+ry*.4+bob),U(rx*.08),U(cx),-U(cy+bob),U(Math.max(rx,ry)*1.05));
    gh.addColorStop(0,shade(base,1.25));gh.addColorStop(.55,shade(base,.95));gh.addColorStop(1,shade(base,.48));
    c.save();c.fillStyle=gh;c.beginPath();c.ellipse(U(cx),-U(cy+bob),U(rx),U(ry),sx*.14,0,7);c.fill();
    c.clip();
    if(sp.pattern==='stripes'){c.strokeStyle='#14141a';c.lineCap='round';for(let i=0;i<6;i++){c.lineWidth=U((.017+(i%2)*.012)*S);c.beginPath();c.moveTo(U((cx-sx*rx*1.1)),-U(cy+(.12-i*.05)*S+bob));c.quadraticCurveTo(U(cx+sx*rx*.1),-U(cy+(.19-i*.05)*S+bob),U(cx+sx*rx*1.1),-U(cy+(.1-i*.05)*S+bob));c.stroke()}}
    if(K==='elephant'){c.strokeStyle='rgba(0,0,0,.22)';c.lineWidth=Math.max(.8,u*.006);for(let i=0;i<7;i++){c.beginPath();c.moveTo(U(cx-rx),-U(cy+(.14-i*.045)*S+bob));c.quadraticCurveTo(U(cx),-U(cy+(.12-i*.045)*S+bob),U(cx+rx),-U(cy+(.15-i*.045)*S+bob));c.stroke()}}
    c.strokeStyle=dark;c.globalAlpha=.2;c.lineWidth=Math.max(.7,u*.005);c.beginPath();for(let i=0;i<60;i++){const a=hh(i*5+sx)*6.28,r=Math.sqrt(hh(i*3+7)),x=cx+Math.cos(a)*rx*r,y=cy+Math.sin(a)*ry*r;c.moveTo(x,-U(y+bob));c.lineTo(x,-U(y+bob)+U(.03*S))}c.stroke();c.globalAlpha=1;
    c.restore();
  }
  bodyPath();c.strokeStyle='rgba(0,0,0,.28)';c.lineWidth=Math.max(1,u*.01);c.stroke();
  /* Hinterbeine */
  legs(false);
  if(sp.legCol&&K==='panda'){/* Panda: dunkle Beine sind schon über legC */}
  /* Löwenmähne über Hals und Schultern */
  if(K==='lion'){const mc=sp.maneCol,mx=hx0,my=hy+.0;
    const mg=c.createRadialGradient(U(mx),-U(my*1+bob+.02*S),U(.02*S),U(mx),-U(my+bob),U(.24*S));mg.addColorStop(0,shade(mc,1.25));mg.addColorStop(.7,shade(mc,.85));mg.addColorStop(1,shade(mc,.4));
    c.fillStyle=mg;c.beginPath();c.ellipse(U(mx),-U(my+bob-.07*S),U(.2*S),U(.2*S),0,0,7);c.fill();
    c.beginPath();c.ellipse(0,-U((F.sy+.01)*S+bob),U((F.sw+.035)*S),U(.15*S),0,0,7);c.fill();
    c.fillStyle=shade(mc,.5);for(let i=0;i<46;i++){const a=hh(i*5)*6.28,rx=(.2+hh(i)*.04)*S,x=mx+Math.cos(a)*rx,y=my-.07*S+bob+Math.sin(a)*.2*S;c.beginPath();c.moveTo(U(x-.012*S),-U(y));c.lineTo(U(x+Math.cos(a)*.035*S),-U(y+Math.sin(a)*.035*S));c.lineTo(U(x+.012*S),-U(y));c.closePath();c.fill()}
    c.strokeStyle=shade(mc,.45);c.globalAlpha=.55;c.lineWidth=Math.max(.8,u*.006);c.beginPath();for(let i=0;i<110;i++){const a=hh(i*3)*6.28,r=Math.sqrt(hh(i*7+1)),x=mx+Math.cos(a)*.19*S*r,y=my-.07*S+bob+Math.sin(a)*.19*S*r;c.moveTo(U(x),-U(y));c.lineTo(U(x+Math.cos(a)*.03*S),-U(y+Math.sin(a)*.03*S-.015*S))}c.stroke();c.globalAlpha=1;
    c.lineCap='round';for(let i=0;i<46;i++){const x0=(hh(i*3)-.5)*.34*S,y0=my+bob-.02*S+hh(i*7)*.12*S,len=(.16+hh(i*11)*.2)*S,sw2=(hh(i*13)-.5)*.08*S;c.strokeStyle=i%3?shade(mc,.62):shade(mc,1.1);c.globalAlpha=.75;c.lineWidth=Math.max(1,u*(.006+hh(i)*.006));c.beginPath();c.moveTo(U(mx+x0),-U(y0));c.quadraticCurveTo(U(mx+x0+sw2),-U(y0-len*.55),U(mx+x0*1.25+sw2*1.6),-U(y0-len));c.stroke()}c.globalAlpha=1;
    for(const sx of[-1,1])blob(c,u,mx+sx*.075*S,my+.115*S+bob,.032*S,.032*S,sp.ear)}
  c.strokeStyle='rgba(0,0,0,.001)';
}

/* ---------- Gorilla: läuft aufrecht auf zwei Beinen ---------- */
function paintApe(c,u,sp,o){
  o=o||{};const ph=o.ph||0,air=!!o.air,tm=o.t||0,S=sp.scale||1,sw=Math.sin(ph),sw2=Math.sin(ph+Math.PI),bob=(air?0:Math.abs(Math.cos(ph))*.05)*S;
  const base=sp.base,dark=sp.dark,light=sp.light,U=x=>x*u,P=(x,y)=>[U(x*S),-U(y*S+bob)];
  const lift=(a)=>air?.1*S:Math.max(0,a)*.2*S;
  // Beine (kurz, kräftig)
  for(const[dx,a]of[[-1,sw],[1,sw2]]){const l=lift(a);
    tube(c,u,dx*.1*S,.58*S+bob,.21*S,dx*.12*S,.3*S+l*.5+bob*.4,.16*S,base);tube(c,u,dx*.12*S,.3*S+l*.5+bob*.4,.16*S,dx*.12*S,.05*S+l,.12*S,base);
    blob(c,u,dx*.12*S,.035*S+l,.075*S,.04*S,dark);c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.ellipse(U(dx*.12*S),-U(.01*S),U(.07*S),U(.012*S),0,0,7);c.fill()}
  // Arme (lang, pendeln gegengleich)
  const arm=(dx,a)=>{const fw=a*.16*S;tube(c,u,dx*.27*S,.98*S+bob,.14*S,dx*(.33+Math.abs(a)*.03)*S,.7*S+bob+fw*.4,.12*S,base);tube(c,u,dx*(.33+Math.abs(a)*.03)*S,.7*S+bob+fw*.4,.12*S,dx*.36*S,.42*S+bob+fw,.11*S,base);blob(c,u,dx*.36*S,.4*S+bob+fw,.075*S,.06*S,dark);for(let k=-1;k<=1;k++)blob(c,u,dx*.36*S+k*.025*S,.35*S+bob+fw,.018*S,.03*S,dark)};
  arm(-1,sw2);arm(1,sw);
  // Kopf: kleine Kuppel mit Scheitelkamm, fast ohne Hals
  const hx0=Math.sin(tm*3)*.008*S;
  blob(c,u,hx0,1.18*S+bob,.1*S,.11*S,base);c.fillStyle=shade(base,1.0);c.beginPath();c.ellipse(U(hx0),-U(1.27*S+bob),U(.06*S),U(.07*S),0,0,7);c.fill();
  for(const sx of[-1,1])blob(c,u,hx0+sx*.1*S,1.17*S+bob,.025*S,.035*S,sp.ear);
  // Rumpf: breite Schultern, schmalere Hüfte, silbriger Rücken
  const t=(a,b)=>P(a,b);
  const g=c.createLinearGradient(-U(.3*S),0,U(.3*S),0);g.addColorStop(0,shade(base,.5));g.addColorStop(.35,shade(base,1.2));g.addColorStop(.7,shade(base,.9));g.addColorStop(1,shade(base,.45));
  const body=()=>{c.beginPath();c.moveTo(...t(-.12,1.12));c.bezierCurveTo(...t(-.26,1.12),...t(-.34,1.04),...t(-.33,.92));c.bezierCurveTo(...t(-.31,.8),...t(-.2,.72),...t(-.2,.58));c.lineTo(...t(.2,.58));c.bezierCurveTo(...t(.2,.72),...t(.31,.8),...t(.33,.92));c.bezierCurveTo(...t(.34,1.04),...t(.26,1.12),...t(.12,1.12));c.closePath()};
  body();c.fillStyle=g;c.fill();
  c.save();body();c.clip();
  if(sp.saddle){const sg=c.createLinearGradient(0,-U(.9*S+bob),0,-U(.58*S+bob));sg.addColorStop(0,'rgba(160,160,170,0)');sg.addColorStop(.4,'rgba(170,170,180,.55)');sg.addColorStop(1,'rgba(150,150,160,.7)');c.fillStyle=sg;c.fillRect(-U(.3*S),-U(.95*S+bob),U(.6*S),U(.4*S))}
  c.strokeStyle=light;c.globalAlpha=.25;c.lineWidth=Math.max(.7,u*.005);c.beginPath();for(let i=0;i<190;i++){const x=(hh(i*3)-.5)*.62,y=.58+hh(i*7+1)*.54;c.moveTo(U(x*S),-U(y*S+bob));c.lineTo(U((x+(hh(i)-.5)*.03)*S),-U((y-.04)*S+bob))}c.stroke();c.globalAlpha=1;
  c.restore();
  c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=Math.max(1,u*.01);c.beginPath();c.moveTo(...t(-.02,1.1));c.bezierCurveTo(...t(.28,1.08),...t(.28,.9),...t(.2,.62));c.stroke();
  // Schulter-Muskulatur
  for(const sx of[-1,1]){const rg=c.createRadialGradient(U(sx*.22*S),-U(.98*S+bob),0,U(sx*.22*S),-U(.98*S+bob),U(.14*S));rg.addColorStop(0,'rgba(255,255,255,.16)');rg.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=rg;c.beginPath();c.ellipse(U(sx*.22*S),-U(.98*S+bob),U(.14*S),U(.13*S),0,0,7);c.fill()}
}

/* ---------- 3D-Tiere (echte GLB-Modelle, siehe beast3d.js); solange sie laden oder wenn WebGL fehlt: 2D-Version ---------- */
function glbUnits(sk){const B=window.Beast3D,inf=B&&B.info&&B.info(sk.id);return (inf?inf.size/inf.h:1.4)*sk.glb.h3}
function paintGLB(c,u,sk,o){
  const B=window.Beast3D;if(!B)return false;
  if(!B.has(sk.id)){if(!(o&&o.noload))B.load(sk.id,{url:sk.glb.url,yaw:sk.glb.yaw,tint:sk.glb.tint,fit:sk.glb.fit,bob:sk.glb.bob,mirror:sk.glb.mirror});return false}
  if(!B.ok())return false;
  const inf=B.info(sk.id),f=B.frame(sk.id,{ph:(o&&o.ph)||0,air:!!(o&&o.air),t:(o&&o.t)||0});if(!f||!inf)return false;
  const px=inf.size/inf.h*sk.glb.h3*u;
  c.drawImage(f,-px/2,-px*.95,px,px);
  return true;
}
/* Einheitliche Zeichenfunktion (Menschen und Tiere) */
function paintSkin(c,u,sk,o){if(sk.glb&&paintGLB(c,u,sk,o))return;sk.kind==='animal'?(sk.body==='beast'?paintBeast(c,u,sk,o):sk.body==='ape'?paintApe(c,u,sk,o):sk.body==='cat'?paintCat(c,u,sk,o):paintAnimal(c,u,sk,o)):paintHuman(c,u,sk,o)}
function skinHeight(sk){if(sk.glb&&window.Beast3D&&window.Beast3D.has&&window.Beast3D.has(sk.id))return glbUnits(sk);return sk.kind==='animal'?(sk.body==='ape'?1.3:sk.body==='beast'?1.1:.95)*(sk.scale||1):sk.h}
