/* =========================================================
   Szene: Himmel, Straße, Gebäude, Requisiten, Hindernisse, Figur, Effekte
   (wird nach dem Hauptskript geladen; nutzt dessen Variablen W, Hc, focal, hy, camX, ctx, G …)
========================================================= */
let M=MAPS.city,FOG=M.fog,tNow=0;
function setMap(id){M=MAPS[id]||MAPS.city;M.id=MAPS[id]?id:'city';FOG=M.fog;TREEIMG=M.tree?[buildTree(M.tree,M.treeCols,1),buildTree(M.treeAlt||M.tree,M.treeColsAlt||M.treeCols,2)]:[];PROPIMG={};(M.props||[]).forEach(k=>{PROPIMG[k]=buildProp(k)});if(M.sparse){PROPIMG.xmas=buildXmas(1);PROPIMG.snowman=buildProp('snowman')}Object.values(M.sparseProps||{}).forEach(v=>{if(!PROPIMG[v[0]])PROPIMG[v[0]]=buildProp(v[0])})}
let PROPIMG={};
const GRADE={city:'rgba(255,150,120,.16)',shanghai:'rgba(60,120,255,.22)',seoul:'rgba(255,140,190,.16)',paris:'rgba(255,190,110,.2)',vegas:'rgba(190,60,255,.2)',newyork:'rgba(255,150,70,.2)',london:'rgba(120,150,200,.2)',synth:'rgba(255,40,160,.18)',moon:'rgba(120,150,255,.12)',spring:'rgba(255,200,230,.16)',summer:'rgba(255,220,120,.18)',autumn:'rgba(255,140,60,.22)',winter:'rgba(120,160,255,.2)',japan:'rgba(255,190,220,.14)',italy:'rgba(255,170,90,.2)',spain:'rgba(255,150,70,.22)',safrica:'rgba(255,190,90,.2)'};
const JD=()=>M.moon?1.5:.8,JH=()=>M.moon?2.4:1.25;

/* ---------- Grundfunktionen ---------- */
const PX=(x,z)=>W/2+(x-camX)*focal/z;
const PY=(y,z)=>hy+(CAMH-y)*focal/z;
function fc(c,z,k){k=k||1;const f=clamp((z-8)/(M.fogD||58),0,.85);
  return 'rgb('+Math.min(255,(c[0]*k*(1-f)+FOG[0]*f)|0)+','+Math.min(255,(c[1]*k*(1-f)+FOG[1]*f)|0)+','+Math.min(255,(c[2]*k*(1-f)+FOG[2]*f)|0)+')'}
const rgba=(c,a)=>'rgba('+c[0]+','+c[1]+','+c[2]+','+a+')';
function poly(pts,fill){
  ctx.beginPath();
  for(let i=0;i<pts.length;i++){const p=pts[i];i?ctx.lineTo(PX(p[0],p[2]),PY(p[1],p[2])):ctx.moveTo(PX(p[0],p[2]),PY(p[1],p[2]))}
  ctx.closePath();ctx.fillStyle=fill;ctx.fill();
}
function rr(x,y,w,h,r){r=Math.min(r,w/2,h/2);ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function glow(x,y,r,col,a){ // additives Leuchten
  if(LOWFX&&QUAL>=2&&r<W*.6)return;
  const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+col[0]+','+col[1]+','+col[2]+','+a+')');g.addColorStop(1,'rgba('+col[0]+','+col[1]+','+col[2]+',0)');
  ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.globalCompositeOperation='source-over';
}
/* einfacher Quader (Hindernisse) */
function box3(x0,x1,y0,y1,za,zb,c,k){
  if(zb<.45)return;za=Math.max(za,.45);if(zb<=za)return;k=k||1;
  if(x0>camX)poly([[x0,y0,za],[x0,y0,zb],[x0,y1,zb],[x0,y1,za]],fc(c,za,.66*k));
  else if(x1<camX)poly([[x1,y0,za],[x1,y0,zb],[x1,y1,zb],[x1,y1,za]],fc(c,za,.66*k));
  if(y1<CAMH)poly([[x0,y1,za],[x1,y1,za],[x1,y1,zb],[x0,y1,zb]],fc(c,za,1.2*k));
  const X0=PX(x0,za),X1=PX(x1,za),Yt=PY(y1,za),Yb=PY(y0,za);
  const g=ctx.createLinearGradient(0,Yt,0,Yb);g.addColorStop(0,fc(c,za,1.1*k));g.addColorStop(1,fc(c,za,.82*k));ctx.fillStyle=g;ctx.fillRect(X0,Yt,X1-X0,Yb-Yt);
}

/* ---------- Himmel ---------- */
function skyline(col,hmax,step,seed,par,dots){
  const n=Math.ceil(W/step)+4,sh=camX*par;
  ctx.fillStyle=col;
  for(let i=-2;i<n;i++){const hh=(hsh(i*7+seed)*.75+.25)*hmax,w=step*(.8+hsh(i*3+seed)*.7),x=i*step-sh;ctx.fillRect(x,hy-hh,w,hh+3);
    if(dots&&hh>hmax*.3){ctx.fillStyle=dots;for(let k=0;k<4;k++)ctx.fillRect(x+hsh(i*11+k+seed)*w*.8,hy-hh*(.2+hsh(i*5+k)*.7),2,2);ctx.fillStyle=col}}
}

/* ---------- Chinesische Drachen am Himmel ---------- */
function drawDragon(d,i){
  const N=46,len=W*(d.len||.95),R=hy*(d.r||.05),t=tNow;
  const spd=d.spd||34,cyc=W+len*1.5,hx=(((t*spd*d.dir+d.off)%cyc)+cyc)%cyc-(d.dir>0?len*.25:0);
  const hxx=d.dir>0?hx:W-hx+len*.25,y0=hy*d.y-camX*4;
  const pts=[];
  for(let k=0;k<N;k++){const u=k/(N-1),sw=Math.sin(u*(d.waves||6.2)-t*(d.wsp||2.6)+d.ph)*d.amp*hy*(.35+.65*u);pts.push([hxx-d.dir*u*len,y0+sw+u*hy*.03,R*(1-.55*u)*(.85+.15*Math.sin(u*9))])}
  ctx.save();ctx.globalAlpha=d.alpha==null?.96:d.alpha;
  // Leuchten
  glow(pts[2][0],pts[2][1],R*5,d.glow,.25);
  // Körper (von Schwanz zu Kopf)
  for(let k=N-1;k>=0;k--){const[px,py,r]=pts[k];ctx.fillStyle=d.dark;ctx.beginPath();ctx.arc(px,py+r*.08,r,0,7);ctx.fill();ctx.fillStyle=d.body;ctx.beginPath();ctx.arc(px,py,r*.88,0,7);ctx.fill();ctx.fillStyle=d.light;ctx.globalAlpha=.45;ctx.beginPath();ctx.arc(px-r*.15,py-r*.3,r*.5,0,7);ctx.fill();ctx.globalAlpha=d.alpha==null?.96:d.alpha;
    if(k%3===0){ctx.fillStyle=d.gold;ctx.beginPath();ctx.moveTo(px-r*.5,py-r*.92);ctx.lineTo(px,py-r*1.5);ctx.lineTo(px+r*.5,py-r*.92);ctx.closePath();ctx.fill()}   // Rückenstacheln
    if(k%2===0){ctx.strokeStyle='rgba(255,230,140,.5)';ctx.lineWidth=Math.max(1,r*.12);ctx.beginPath();ctx.arc(px,py+r*.15,r*.6,.4,2.7);ctx.stroke()}}   // Schuppen
  // Bauchband
  ctx.strokeStyle=d.belly;ctx.globalAlpha=.55;ctx.lineWidth=R*.28;ctx.lineCap='round';ctx.beginPath();for(let k=2;k<N-3;k++){const[px,py,r]=pts[k];k?ctx.lineTo(px,py+r*.5):ctx.moveTo(px,py+r*.5)}ctx.stroke();ctx.globalAlpha=d.alpha==null?.96:d.alpha;
  // Beine mit Krallen
  for(const k of[9,13,26,30]){const[px,py,r]=pts[k];ctx.strokeStyle=d.dark;ctx.lineWidth=Math.max(1.5,r*.28);ctx.lineCap='round';const sd=Math.sin(t*3+k)*r*.3;ctx.beginPath();ctx.moveTo(px,py+r*.6);ctx.lineTo(px+sd,py+r*2.1);ctx.stroke();ctx.strokeStyle=d.gold;ctx.lineWidth=Math.max(1,r*.12);for(const cx of[-.35,0,.35]){ctx.beginPath();ctx.moveTo(px+sd,py+r*2.1);ctx.lineTo(px+sd+cx*r+d.dir*r*.3,py+r*2.7);ctx.stroke()}}
  // Schwanzflosse
  {const[px,py,r]=pts[N-1];ctx.fillStyle=d.gold;ctx.beginPath();ctx.moveTo(px,py);ctx.quadraticCurveTo(px-d.dir*R*1.6,py-R*1.2,px-d.dir*R*2.6,py-R*.3);ctx.quadraticCurveTo(px-d.dir*R*1.4,py,px-d.dir*R*2.4,py+R*1.1);ctx.quadraticCurveTo(px-d.dir*R*1.0,py+R*.5,px,py);ctx.fill()}
  // Kopf
  {const[hx2,hy2,r]=pts[0],q=d.dir,L=R*1.5;
    // Mähne
    ctx.fillStyle=d.mane;for(let k=0;k<9;k++){const a=-1.2-k*.33,bx=hx2-q*r*.2,by=hy2-r*.2;ctx.beginPath();ctx.moveTo(bx+Math.cos(a)*r*.6*q*-1,by+Math.sin(a)*r*.6);ctx.quadraticCurveTo(bx-q*r*(1.4+k*.18),by-r*(1.4-k*.1)+Math.sin(t*5+k)*r*.2,bx-q*r*(2.4+k*.25),by-r*(.2+k*.2)+Math.sin(t*4+k)*r*.3);ctx.quadraticCurveTo(bx-q*r*1.2,by-r*.3,bx+Math.cos(a)*r*.6*q*-1,by+Math.sin(a)*r*.6+r*.3);ctx.fill()}
    ctx.fillStyle=d.body;
    ctx.beginPath();ctx.ellipse(hx2,hy2,r*1.25,r*1.05,0,0,7);ctx.fill();
    // Schnauze und Maul
    ctx.beginPath();ctx.ellipse(hx2+q*r*1.15,hy2+r*.35,r*1.1,r*.62,q*.12,0,7);ctx.fill();ctx.fillStyle='#2a0a0a';ctx.beginPath();ctx.ellipse(hx2+q*r*1.25,hy2+r*.75,r*.8,r*.2,q*.1,0,7);ctx.fill();
    ctx.fillStyle='#fff';for(let k=0;k<4;k++){ctx.beginPath();ctx.moveTo(hx2+q*(r*.6+k*r*.3),hy2+r*.62);ctx.lineTo(hx2+q*(r*.68+k*r*.3),hy2+r*.95);ctx.lineTo(hx2+q*(r*.76+k*r*.3),hy2+r*.62);ctx.fill()}
    ctx.fillStyle='#2a1a10';for(const dx of[.95,1.25])ctx.fillRect(hx2+q*r*1.75-(q>0?0:3),hy2+r*(.12+dx*.0),3,3);ctx.beginPath();ctx.arc(hx2+q*r*1.9,hy2+r*.3,r*.07,0,7);ctx.fill();
    // Auge
    ctx.fillStyle='#fff7d0';ctx.beginPath();ctx.ellipse(hx2+q*r*.5,hy2-r*.25,r*.3,r*.22,0,0,7);ctx.fill();ctx.fillStyle='#c4201a';ctx.beginPath();ctx.arc(hx2+q*r*.58,hy2-r*.25,r*.14,0,7);ctx.fill();ctx.fillStyle='#000';ctx.beginPath();ctx.arc(hx2+q*r*.6,hy2-r*.25,r*.06,0,7);ctx.fill();
    // Hörner
    ctx.strokeStyle=d.gold;ctx.lineWidth=Math.max(2,r*.22);ctx.lineCap='round';for(const o of[-.05,.35]){ctx.beginPath();ctx.moveTo(hx2+q*r*o,hy2-r*.85);ctx.quadraticCurveTo(hx2-q*r*(.4-o),hy2-r*1.9,hx2-q*r*(1.3-o),hy2-r*1.7);ctx.stroke()}
    // Schnurrhaare
    ctx.strokeStyle=d.gold;ctx.lineWidth=Math.max(1,r*.09);for(const o of[-1,1]){ctx.beginPath();ctx.moveTo(hx2+q*r*1.9,hy2+r*.45);for(let k=1;k<=10;k++)ctx.lineTo(hx2+q*r*(1.9+k*.28),hy2+r*(.45+o*.28*k*.35)+Math.sin(t*4+k*.8+o)*r*.28);ctx.stroke()}
    // Perle
    glow(hx2+q*r*2.7,hy2+r*.55,r*1.1,[255,230,120],.5);ctx.fillStyle='#fff3b0';ctx.beginPath();ctx.arc(hx2+q*r*2.7,hy2+r*.55,r*.3,0,7);ctx.fill();
  }
  ctx.restore();
}
const DRAGONS=[
  {y:.46,amp:.07,r:.12,len:.9,spd:36,dir:1,off:0,ph:0,waves:6.2,wsp:2.6,body:'#e02a2a',dark:'#7a0f14',light:'#ff7a5a',gold:'#ffd23f',mane:'#ffb02e',belly:'#ffe9a0',glow:[255,120,80]},
  {y:.24,amp:.05,r:.085,len:.75,spd:26,dir:-1,off:W0=>0,ph:2,waves:5.4,wsp:2.2,body:'#1fb88a',dark:'#0a5a4a',light:'#7affd0',gold:'#ffe066',mane:'#38e0ff',belly:'#d8fff0',glow:[80,255,210],alpha:.9}
];
function drawSky(){
  const g=ctx.createLinearGradient(0,0,0,hy+4);g.addColorStop(0,M.sky[0]);g.addColorStop(.5,M.sky[1]);g.addColorStop(1,M.sky[2]);
  ctx.fillStyle=g;ctx.fillRect(-30,-30,W+60,hy+34);
  if(M.stars){
    // Milchstraße
    ctx.save();ctx.translate(W*.55,hy*.38);ctx.rotate(-.52);let mg=ctx.createLinearGradient(0,-hy*.2,0,hy*.2);mg.addColorStop(0,'rgba(150,120,255,0)');mg.addColorStop(.5,'rgba(200,180,255,.2)');mg.addColorStop(1,'rgba(150,120,255,0)');ctx.fillStyle=mg;ctx.fillRect(-W,-hy*.2,W*2,hy*.4);
    mg=ctx.createLinearGradient(0,-hy*.07,0,hy*.07);mg.addColorStop(0,'rgba(255,220,255,0)');mg.addColorStop(.5,'rgba(255,235,255,.12)');mg.addColorStop(1,'rgba(255,220,255,0)');ctx.fillStyle=mg;ctx.fillRect(-W,-hy*.07,W*2,hy*.14);ctx.restore();
    const SC=['255,255,255','190,215,255','255,240,200','255,200,230','200,255,240'];
    for(let i=0;i<230;i++){
      const tw=.5+.5*Math.abs(Math.sin(tNow*(.6+hsh(i)*1.6)+i)),big=hsh(i+31)>.93,r=big?1.7+hsh(i+5)*1.5:.5+hsh(i)*hsh(i+2)*1.5,x0=hsh(i*3+1)*W,y0=hsh(i*7+2)*hy*.96,col=SC[Math.floor(hsh(i+77)*SC.length)];
      ctx.fillStyle='rgba('+col+','+Math.min(1,tw*(.55+hsh(i+9)*.45))+')';
      if(big){ // helle Sterne: Glanz und vier Strahlen
        glow(x0,y0,r*5.5,col.split(',').map(Number),.35*tw);
        ctx.strokeStyle='rgba('+col+','+.75*tw+')';ctx.lineWidth=1;ctx.beginPath();const L=r*(5+tw*3);ctx.moveTo(x0-L,y0);ctx.lineTo(x0+L,y0);ctx.moveTo(x0,y0-L);ctx.lineTo(x0,y0+L);ctx.stroke();
        ctx.beginPath();ctx.arc(x0,y0,r*.8,0,7);ctx.fill();
      }else ctx.fillRect(x0,y0,r,r);
    }
    // Sternschnuppe
    {const per=7,ph=(tNow%per)/per;if(ph<.14){const q=ph/.14,sx0=W*(.85-.2*Math.floor(tNow/per)%3*.2),sy0=hy*.08,dx=-W*.35*q,dy=hy*.3*q,gr=ctx.createLinearGradient(sx0+dx,sy0+dy,sx0+dx+W*.12,sy0+dy-hy*.1);gr.addColorStop(0,'rgba(255,255,255,'+(1-q)+')');gr.addColorStop(1,'rgba(255,255,255,0)');ctx.strokeStyle=gr;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(sx0+dx,sy0+dy);ctx.lineTo(sx0+dx+W*.12,sy0+dy-hy*.1);ctx.stroke()}}
  }
  else if(M.night){for(let i=0;i<40;i++){ctx.fillStyle='rgba(255,255,255,'+(.15+.4*hsh(i+3))+')';ctx.fillRect(hsh(i*3+5)*W,hsh(i*7+4)*hy*.55,1.2,1.2)}}
  if(M.earth){const ex=W*.76,ey=hy*.34,er=Math.max(18,hy*.17);const eg=ctx.createRadialGradient(ex-er*.35,ey-er*.35,er*.1,ex,ey,er);eg.addColorStop(0,'#9ad8ff');eg.addColorStop(.7,'#2a62b8');eg.addColorStop(1,'#10306c');ctx.fillStyle=eg;ctx.beginPath();ctx.arc(ex,ey,er,0,7);ctx.fill();
    ctx.fillStyle='rgba(80,180,100,.85)';ctx.beginPath();ctx.ellipse(ex-er*.25,ey,er*.36,er*.22,.5,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(ex+er*.3,ey+er*.36,er*.22,er*.14,0,0,7);ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.ellipse(ex+er*.1,ey-er*.4,er*.4,er*.07,-.3,0,7);ctx.fill();glow(ex,ey,er*2.2,[110,160,255],.22)}
  if(M.sun){const cx=W/2,cy=hy*.8,r=hy*.55;const sg=ctx.createLinearGradient(0,cy-r,0,cy+r);sg.addColorStop(0,'#fff08a');sg.addColorStop(.5,'#ff9a4d');sg.addColorStop(1,'#ff2e88');ctx.fillStyle=sg;ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fill();
    ctx.fillStyle=M.sky[1];for(let k=0;k<8;k++){const y=cy+r*(.02+k*.12);ctx.fillRect(cx-r,y,r*2,1.5+k*1.7)}glow(cx,cy,r*2,[255,100,180],.3)}
  if(M.sunDisc){const sd=M.sunDisc,sx=W*sd.x-camX*6,sy=hy*sd.y,r=W*sd.r;glow(sx,sy,r*(M.sunny?9:5),[255,240,200],M.sunny?.5:.35);const g=ctx.createRadialGradient(sx,sy,0,sx,sy,r);g.addColorStop(0,'rgba('+sd.col+',1)');g.addColorStop(.75,'rgba('+sd.col+',.95)');g.addColorStop(1,'rgba('+sd.col+',0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(sx,sy,r,0,7);ctx.fill()}
  const hg=ctx.createRadialGradient(W/2,hy,0,W/2,hy,W*.6);hg.addColorStop(0,'rgba('+M.glow+',.85)');hg.addColorStop(.25,'rgba('+M.glow+',.32)');hg.addColorStop(1,'rgba('+M.glow+',0)');
  ctx.fillStyle=hg;ctx.fillRect(-30,-30,W+60,hy+34);
  if(M.clouds){
    for(let i=0;i<8;i++){
      const cw=W*(.2+hsh(i+2)*.24),x=((hsh(i)*W*1.7+tNow*(3+hsh(i+3)*6))%(W*1.7))-W*.35,y=hy*(.1+hsh(i*5)*.5);
      for(let k=0;k<11;k++){
        const px=x+(k-5)*cw*.11+(hsh(i*9+k)-.5)*cw*.09,py=y+((k%3)-1)*cw*.025-Math.abs(k-5)*cw*.007,pr=cw*(.13+hsh(i*5+k)*.08);
        const g=ctx.createRadialGradient(px-pr*.15,py-pr*.25,pr*.05,px,py,pr);g.addColorStop(0,'rgba('+M.clouds+',.5)');g.addColorStop(.55,'rgba('+M.clouds+',.2)');g.addColorStop(1,'rgba('+M.clouds+',0)');
        ctx.fillStyle=g;ctx.fillRect(px-pr,py-pr,pr*2,pr*2);
        const g2=ctx.createRadialGradient(px,py+pr*.45,pr*.05,px,py+pr*.45,pr*.8);g2.addColorStop(0,'rgba(90,80,120,.12)');g2.addColorStop(1,'rgba(90,80,120,0)');ctx.fillStyle=g2;ctx.fillRect(px-pr,py-pr*.4,pr*2,pr*1.6);
      }
    }
  }
  if(M.fireworks){
    for(let k=0;k<4;k++){const per=3.4,t0=(tNow+k*.85)%per,sx=W*(.18+((Math.floor((tNow+k*.85)/per)*37+k*53)%64)/100),sy=hy*(.2+((k*29+Math.floor((tNow+k*.85)/per)*13)%30)/100),life=1.6;
      if(t0<life){const q=t0/life,R0=(hy*.2+k*6)*Math.sin(q*Math.PI/2),a=1-q*q,hue=((k*83+Math.floor((tNow+k*.85)/per)*47)%360);
        ctx.globalCompositeOperation='lighter';
        for(let i=0;i<30;i++){const an=i/30*6.283,rr=R0*(.75+.25*hsh(i+k*7)),px=sx+Math.cos(an)*rr,py=sy+Math.sin(an)*rr+q*q*hy*.08;ctx.fillStyle='hsla('+((hue+i*4)%360)+',100%,'+(60+20*hsh(i))+'%,'+a+')';ctx.beginPath();ctx.arc(px,py,2.2*(1-q*.5),0,7);ctx.fill();
          ctx.strokeStyle='hsla('+((hue+i*4)%360)+',100%,70%,'+a*.45+')';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(sx+Math.cos(an)*rr*.82,sy+Math.sin(an)*rr*.82+q*q*hy*.07);ctx.stroke()}
        ctx.globalCompositeOperation='source-over'}}
  }
  if(M.searchlights&&!LOWFX){ctx.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const a=Math.sin(tNow*.5+i*2)*.5,bx=W*(.2+i*.3);const gr=ctx.createLinearGradient(bx,hy,bx+a*W*.4,0);gr.addColorStop(0,'rgba(255,255,255,.25)');gr.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=gr;ctx.beginPath();ctx.moveTo(bx-6,hy);ctx.lineTo(bx+6,hy);ctx.lineTo(bx+a*W*.4+30,0);ctx.lineTo(bx+a*W*.4-30,0);ctx.fill()}ctx.globalCompositeOperation='source-over'}
  if(M.birds){for(let i=0;i<7;i++){const x=((hsh(i)*W*1.5+tNow*(14+hsh(i+3)*10))%(W*1.5))-W*.25,y=hy*(.16+hsh(i*5)*.4)+Math.sin(tNow*.8+i)*6,f=Math.sin(tNow*7+i*2)*.5;ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x-7,y-f*6);ctx.quadraticCurveTo(x-3,y-3-f*3,x,y);ctx.quadraticCurveTo(x+3,y-3-f*3,x+7,y-f*6);ctx.stroke()}}
  // Wahrzeichen
  const L=M.land;
  L.forEach((id,i)=>{
    const fn=LAND[id];if(!fn)return;
    const pos=M.landPos||(L.length===1?[.52]:L.length===2?[.38,.64]:[.2,.5,.8]);
    const sc=(id==='eiffel'||id==='bigben'||id==='empire'||id==='tiers'||id==='luxor'?1:.85)*((M.landScale&&M.landScale[i])||1);
    const x=W*pos[i]-camX*14,h=hy*.9*sc,w=hy*.62*sc;
    glow(x,hy-h*.45,h*.55,(M.lmLit.match(/\d+/g)||[255,220,150]).slice(0,3).map(Number),.18);
    ctx.fillStyle=M.lm;fn(ctx,x,hy+2,h,w,M.lm,M.lmLit);
  });
  // Skyline-Ebenen (Parallaxe)
  if(M.nature){
    const layer=(col,amp,fr,off,par)=>{ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-10,hy+2);for(let i=0;i<=26;i++){const xx=i/26*(W+20)-10,t=i/26*6.28*fr+off;ctx.lineTo(xx-camX*par,hy-amp*(.55+.3*Math.sin(t)+.15*Math.sin(t*2.3+1)))}ctx.lineTo(W+10,hy+2);ctx.fill()};
    layer('rgba('+((FOG[0]*.6+90*.4)|0)+','+((FOG[1]*.6+120*.4)|0)+','+((FOG[2]*.6+140*.4)|0)+',.9)',hy*.22,1.3,.4,10);
    layer('rgba('+((FOG[0]*.45+130*.55)|0)+','+((FOG[1]*.45+140*.55)|0)+','+((FOG[2]*.45+80*.55)|0)+',.95)',hy*.12,2.1,2.2,24);
  }else if(!M.moon){
    const b0=M.bc[0],b1=M.bc[1%M.bc.length];
    skyline(rgba([ (FOG[0]*.55+b0[0]*.45)|0,(FOG[1]*.55+b0[1]*.45)|0,(FOG[2]*.55+b0[2]*.45)|0 ],.9),hy*.2,W/30,3,18,M.night?'rgba(255,235,170,.7)':null);
    skyline(rgba([ (FOG[0]*.35+b1[0]*.65)|0,(FOG[1]*.35+b1[1]*.65)|0,(FOG[2]*.35+b1[2]*.65)|0 ],.95),hy*.14,W/20,11,34,M.night?'rgba(255,235,170,.85)':null);
  }else{
    ctx.fillStyle='rgba(60,62,86,.95)';ctx.beginPath();ctx.moveTo(-10,hy+2);for(let i=0;i<=16;i++)ctx.lineTo(i/16*(W+20)-10-camX*10,hy-hsh(i*5)*hy*.16-hy*.02);ctx.lineTo(W+10,hy+2);ctx.fill();
  }
}
LAND.mountains=function(c,x,y,h,w,col,lit){
  c.fillStyle=col;c.beginPath();c.moveTo(x-w*2.2,y);for(let i=0;i<=16;i++){const t=i/16;c.lineTo(x-w*2.2+t*w*4.4,y-h*.35*Math.abs(Math.sin(t*9+1))*(.4+.6*Math.sin(t*Math.PI)))}c.lineTo(x+w*2.2,y);c.fill();
  c.strokeStyle=lit;c.globalAlpha=.55;c.lineWidth=1.2;c.beginPath();for(let i=0;i<=16;i++){const t=i/16;const px=x-w*2.2+t*w*4.4,py=y-h*.35*Math.abs(Math.sin(t*9+1))*(.4+.6*Math.sin(t*Math.PI));i?c.lineTo(px,py):c.moveTo(px,py)}c.stroke();c.globalAlpha=1;
};

/* ---------- Boden / Straße ---------- */
function gradFor(col,top){const g=ctx.createLinearGradient(0,hy,0,Hc);g.addColorStop(0,top);g.addColorStop(.28,col[1]||col);g.addColorStop(1,col[2]||col);return g}
function drawNatureGround(){
  const FAR=85,NEAR=.45,TW=1.5;ensureNoise();
  const g=ctx.createLinearGradient(0,hy,0,Hc);g.addColorStop(0,M.g[0]);g.addColorStop(.25,M.g[1]);g.addColorStop(1,M.g[2]);ctx.fillStyle=g;ctx.fillRect(-30,hy,W+60,Hc-hy+30);
  if(!LOWFX){ctx.save();ctx.globalCompositeOperation='overlay';ctx.globalAlpha=.22;ctx.translate(0,hy);ctx.scale(1.6,1.6);ctx.fillStyle=NPAT;ctx.fillRect(0,0,W/1.6,(Hc-hy)/1.6);ctx.restore()}
  // unregelmäßiger Wildpfad aus festgetretener Erde (keine Straße)
  const wig=wz=>.2*Math.sin(wz*.33)+.1*Math.sin(wz*.87+1);
  const pg=ctx.createLinearGradient(0,hy,0,Hc);pg.addColorStop(0,'rgb(232,204,158)');pg.addColorStop(.3,'rgb(198,160,108)');pg.addColorStop(1,'rgb(170,130,84)');
  ctx.fillStyle=pg;ctx.beginPath();
  for(let z=FAR;z>=NEAR;z-=2.5){const wz=z-PZ+G.D;ctx.lineTo(PX(-TW+wig(wz),z),PY(0,z))}
  for(let z=NEAR;z<=FAR;z+=2.5){const wz=z-PZ+G.D;ctx.lineTo(PX(TW+wig(wz+9),z),PY(0,z))}
  ctx.closePath();ctx.fill();
  ctx.save();ctx.clip();if(!LOWFX){ctx.globalCompositeOperation='overlay';ctx.globalAlpha=.35;ctx.translate(0,hy);ctx.scale(1.3,1.3);ctx.fillStyle=NPAT;ctx.fillRect(0,0,W/1.3,(Hc-hy)/1.3)}ctx.restore();
  // Spuren und Staub
  for(const x of[-.45,.45])poly([[x-.12,0,FAR],[x+.12,0,FAR],[x+.12,0,NEAR],[x-.12,0,NEAR]],'rgba(110,76,40,.12)');
  for(let i=0;i<70;i++){const z=PZ+(((i*1.3-G.D)%70)+70)%70;if(z<NEAR+.3)continue;const x=(hsh(i*5)-.5)*2.8,s=focal/z;ctx.fillStyle='rgba(120,86,50,.25)';ctx.beginPath();ctx.ellipse(PX(x,z),PY(0,z),(.05+hsh(i)*.08)*s,.02*s,0,0,7);ctx.fill()}
  // Steine am Wegrand
  for(let i=0;i<46;i++){const z=PZ+(((i*2.1-G.D)%88)+88)%88;if(z<NEAR+.4||z>78)continue;const sd=hsh(i*3)<.5?-1:1,x=sd*(1.62+hsh(i*7)*.5),s=focal/z,rx=(.1+hsh(i)*.14)*s;ctx.fillStyle=fc([150,138,124],z,.9);ctx.beginPath();ctx.ellipse(PX(x,z),PY(0,z)-rx*.3,rx,rx*.55,0,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.18)';ctx.beginPath();ctx.ellipse(PX(x,z)-rx*.2,PY(0,z)-rx*.5,rx*.5,rx*.2,0,0,7);ctx.fill()}
  // Gras
  const GC=['#8a9a3a','#b8a848','#6a8a30','#c8b860','#a0a040'];
  for(let i=0;i<190;i++){
    const z=PZ+(((i*.43-G.D)%82)+82)%82;if(z<NEAR+.2)continue;const sd=hsh(i*3)<.5?-1:1,x=sd*(1.55+hsh(i*7)*8)+Math.sin(i)*0,s=focal/z,h=(.28+hsh(i*11)*.35)*s,X=PX(x,z),Y=PY(0,z),f=clamp((z-8)/(M.fogD||90),0,.85);
    ctx.lineWidth=Math.max(1,.02*s);ctx.lineCap='round';ctx.globalAlpha=1-f*.5;
    for(let b=0;b<5;b++){ctx.strokeStyle=GC[(i+b)%5];const bx=(b-2)*.05*s,sw=Math.sin(tNow*1.5+i+b)*.05*s;ctx.beginPath();ctx.moveTo(X+bx,Y);ctx.quadraticCurveTo(X+bx+sw,Y-h*.6,X+bx*2.4+sw*2,Y-h*(.8+hsh(i+b)*.3));ctx.stroke()}
  }
  ctx.globalAlpha=1;
}
function drawGround(){
  if(M.nature){drawNatureGround();return}
  const FAR=85,NEAR=.45,TW=1.62;
  const g=ctx.createLinearGradient(0,hy,0,Hc);g.addColorStop(0,M.g[0]);g.addColorStop(.25,M.g[1]);g.addColorStop(1,M.g[2]);
  ctx.fillStyle=g;ctx.fillRect(-30,hy,W+60,Hc-hy+30);
  if(M.grid){ctx.strokeStyle=M.grid;ctx.lineWidth=1.5;ctx.beginPath();
    for(let z=PZ-(G.D%3)-3;z<FAR;z+=3){if(z<NEAR)continue;const y=hy+CAMH*focal/z;ctx.moveTo(0,y);ctx.lineTo(W,y)}
    for(let x=-60;x<=60;x+=3){ctx.moveTo(PX(x,NEAR),PY(0,NEAR));ctx.lineTo(PX(x,FAR),PY(0,FAR))}ctx.stroke()}
  if(M.craters){ctx.fillStyle='rgba(30,32,52,.35)';
    for(let i=0;i<30;i++){const z=PZ+(((i*5.3-G.D)%130)+130)%130;if(z<1||z>80)continue;const side=hsh(i*3)<.5?-1:1,x=side*(2.2+hsh(i*7)*8),s=focal/z;
      ctx.beginPath();ctx.ellipse(PX(x,z),PY(0,z),(.5+hsh(i)*1.3)*s,(.15+hsh(i+5)*.3)*s*.35,0,0,7);ctx.fill();
      ctx.strokeStyle='rgba(255,255,255,.12)';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(PX(x,z),PY(0,z)-s*.02,(.5+hsh(i)*1.3)*s,(.15+hsh(i+5)*.3)*s*.35,0,Math.PI,Math.PI*2);ctx.stroke()}}
  // Gehweg
  if(M.sidewalk){
    const sg=ctx.createLinearGradient(0,hy,0,Hc);sg.addColorStop(0,fc(M.sidewalk,60,1));sg.addColorStop(.3,rgba(M.sidewalk,1));sg.addColorStop(1,rgba(M.sidewalk.map(v=>v*.8|0),1));
    for(const sd of[-1,1]){poly([[sd*TW,0,FAR],[sd*(TW+1.1),0,FAR],[sd*(TW+1.1),0,NEAR],[sd*TW,0,NEAR]],sg);
      for(let z=PZ-(G.D%1.3)-2.6;z<35;z+=1.3){if(z<NEAR)continue;poly([[sd*TW,0,z],[sd*(TW+1.1),0,z],[sd*(TW+1.1),0,z+.04],[sd*TW,0,z+.04]],'rgba(0,0,0,.14)')}}
  }
  // Fahrbahn
  const base=M.asphalt||M.t;
  const tg=ctx.createLinearGradient(0,hy,0,Hc);tg.addColorStop(0,base[0]);tg.addColorStop(.3,base[1]);tg.addColorStop(1,base[2]);
  poly([[-TW,0,FAR],[TW,0,FAR],[TW,0,NEAR],[-TW,0,NEAR]],tg);
  if(M.road==='road'||M.road==='cobble'){
    ensureNoise();
    ctx.save();ctx.beginPath();ctx.moveTo(PX(-TW,FAR),PY(0,FAR));ctx.lineTo(PX(TW,FAR),PY(0,FAR));ctx.lineTo(PX(TW,NEAR),PY(0,NEAR));ctx.lineTo(PX(-TW,NEAR),PY(0,NEAR));ctx.closePath();ctx.clip();
    if(!LOWFX){ctx.globalCompositeOperation='overlay';ctx.globalAlpha=.32;ctx.translate(0,hy);ctx.scale(1.4,1.4);ctx.fillStyle=NPAT;ctx.fillRect(0,0,W/1.4,(Hc-hy)/1.4)}ctx.restore();
    for(let x=-1;x<=1;x++)for(const d of[-.2,.2])poly([[x*LANE+d-.08,0,FAR],[x*LANE+d+.08,0,FAR],[x*LANE+d+.08,0,NEAR],[x*LANE+d-.08,0,NEAR]],'rgba(0,0,0,.1)');
    for(let i=0;i<6;i++){const z=PZ+(((12+i*19-G.D)%114)+114)%114;if(z<NEAR+.3||z>70)continue;const x=(hsh(i*7)-.5)*2.6;poly([[x-.5,0,z],[x+.5,0,z],[x+.5,0,z+1.6],[x-.5,0,z+1.6]],'rgba(255,255,255,.04)')}
    for(let i=0;i<5;i++){const z=PZ+(((18+i*21-G.D)%105)+105)%105;if(z<NEAR+.6||z>58)continue;const x=(hsh(i*3+1)-.5)*2.2,cx=PX(x,z),cyA=PY(0,z-.36),cyB=PY(0,z+.36),rx=.36*focal/z;
      ctx.fillStyle='rgba(22,22,28,.6)';ctx.beginPath();ctx.ellipse(cx,(cyA+cyB)/2,rx,Math.abs(cyA-cyB)/2,0,0,7);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.14)';ctx.lineWidth=1;ctx.stroke();
      ctx.strokeStyle='rgba(0,0,0,.35)';ctx.beginPath();for(let k=-2;k<=2;k++){ctx.moveTo(cx-rx*.8,(cyA+cyB)/2+k*Math.abs(cyA-cyB)*.14);ctx.lineTo(cx+rx*.8,(cyA+cyB)/2+k*Math.abs(cyA-cyB)*.14)}ctx.stroke()}
  }
  if(M.road==='rail'){
    const sp=1.3,off=G.D%sp;
    for(let z=PZ-off-sp*2;z<FAR;z+=sp){if(z<NEAR)continue;poly([[-TW,0,z],[TW,0,z],[TW,0,z+.34],[-TW,0,z+.34]],fc(M.sleep,z,1))}
    for(const x of[-.5,.5])poly([[x-.025,0,FAR],[x+.025,0,FAR],[x+.025,0,NEAR],[x-.025,0,NEAR]],'rgba(255,255,255,.28)');
    for(let l=-1;l<=1;l++)for(const d of[-.2,.2])poly([[l*LANE+d-.03,0,FAR],[l*LANE+d+.03,0,FAR],[l*LANE+d+.03,0,NEAR],[l*LANE+d-.03,0,NEAR]],'rgba(225,230,245,.85)');
  }else if(M.road==='road'||M.road==='cobble'){
    if(M.road==='cobble'){
      const sp=.45,off=G.D%sp;
      for(let z=PZ-off-sp*3,r=0;z<46;z+=sp,r++){if(z<NEAR)continue;poly([[-TW,0,z],[TW,0,z],[TW,0,z+.025],[-TW,0,z+.025]],'rgba(40,30,40,.28)');
        if(z<20)for(let x=-TW+((Math.floor((G.D-off)/sp)+r)%2)*.2;x<TW;x+=.4)poly([[x,0,z],[x+.02,0,z],[x+.02,0,z+sp],[x,0,z+sp]],'rgba(40,30,40,.2)')}
    }
    // Mittelstreifen gestrichelt
    const dl=4,off=G.D%dl;
    for(const x of[-.5,.5])for(let z=PZ-off-dl*2;z<FAR;z+=dl){if(z+1.6<NEAR)continue;poly([[x-.04,0,Math.max(z,NEAR)],[x+.04,0,Math.max(z,NEAR)],[x+.04,0,z+1.6],[x-.04,0,z+1.6]],M.lineCol||'rgba(255,255,255,.8)')}
    // Fußgängerüberweg
    const zc=PZ+(((46-G.D)%70)+70)%70;
    if(zc<70&&zc>NEAR){for(let x=-1.5;x<1.5;x+=.3)poly([[x,0,zc],[x+.16,0,zc],[x+.16,0,zc+.9],[x,0,zc+.9]],'rgba(255,255,255,.7)')}
  }else if(M.road==='neon'){
    for(const x of[-.5,.5])poly([[x-.03,0,FAR],[x+.03,0,FAR],[x+.03,0,NEAR],[x-.03,0,NEAR]],'rgba(0,240,255,.8)');
    for(const x of[-TW,TW])poly([[x-.05,0,FAR],[x+.05,0,FAR],[x+.05,0,NEAR],[x-.05,0,NEAR]],'rgba(255,46,136,.95)');
  }else if(M.road==='dust'){
    for(const x of[-TW+.08,TW-.08])poly([[x-.05,0,FAR],[x+.05,0,FAR],[x+.05,0,NEAR],[x-.05,0,NEAR]],'rgba(255,255,255,.25)');
    ctx.fillStyle='rgba(60,62,84,.25)';for(let i=0;i<40;i++){const z=PZ+(((i*3.1-G.D*1)%60)+60)%60;if(z<1)continue;const x=(hsh(i*5)-.5)*2.8,s=focal/z;ctx.beginPath();ctx.ellipse(PX(x,z),PY(0,z),s*.12,s*.035,0,0,7);ctx.fill()}
  }
  for(const sd of[-1,1])poly([[sd*TW,0,FAR],[sd*(TW+.14),0,FAR],[sd*(TW+.14),0,NEAR],[sd*TW,0,NEAR]],M.curb);
  if(M.weather==='leaves'){for(let i=0;i<90;i++){const z=PZ+(((i*1.9-G.D)%80)+80)%80;if(z<NEAR+.3)continue;const sd=hsh(i*3)<.5?-1:1,x=sd*(1.7+hsh(i*7)*1.8),s=focal/z,col=M.treeCols[i%M.treeCols.length];ctx.save();ctx.translate(PX(x,z),PY(0,z));ctx.scale(1,.38);ctx.rotate(hsh(i)*6.28);ctx.fillStyle='rgba('+col+',.9)';drawMaple(ctx,Math.max(2,.14*s));ctx.restore()}}
  if(M.snow){
    for(const sd of[-1,1])for(let k=0;k<28;k++){const z=PZ+(((k*3.1-G.D)%84)+84)%84;if(z<NEAR+.3||z>70)continue;const s=focal/z,x=sd*(1.72+hsh(k*5)*.3),rx=(.45+hsh(k)*.5)*s;ctx.fillStyle='rgba(170,190,230,.4)';ctx.beginPath();ctx.ellipse(PX(x,z),PY(0,z),rx,.05*s,0,0,7);ctx.fill();ctx.fillStyle='rgba(248,250,255,.97)';ctx.beginPath();ctx.ellipse(PX(x,z),PY(0,z),rx,.17*s,0,Math.PI,0);ctx.fill()}
    for(let i=0;i<60;i++){const z=PZ+(((i*1.7-G.D)%60)+60)%60;if(z<1)continue;const x=(hsh(i*3)-.5)*5.6,s=focal/z;ctx.fillStyle='rgba(255,255,255,'+(.3+.6*Math.abs(Math.sin(tNow*3+i)))+')';ctx.fillRect(PX(x,z),PY(0,z),Math.max(1,.02*s),Math.max(1,.02*s))}
  }
  // Schlagschatten der Gebäude + Kontaktschatten (macht die Straße plastisch)
  if(!M.moon&&M.road!=='neon'){
    const SP=6.5,n0=Math.floor((G.D-8)/SP),n1=Math.floor((G.D+62)/SP);
    for(let n=n1;n>=n0;n--)for(const sd of[-1,1]){
      const k=sd>0?1:2,hg=M.hmin+hsh(n*7+k)*(M.hmax-M.hmin),inner=2.25+hsh(n*31+k*3)*.8,za=PZ+n*SP-G.D;
      if(za<.5)continue;
      const shw=M.night?.15*hg*.3:(sd<0?clamp(hg*.3,.3,3.2):clamp(hg*.09,.1,1));
      poly([[sd*inner,0,za],[sd*(inner-shw-1.1),0,za+.6],[sd*(inner-shw-1.1),0,za+SP*.86+.6],[sd*inner,0,za+SP*.86]],'rgba(18,14,36,'+(M.night?.14:.2)+')');
      poly([[sd*inner,0,za],[sd*(inner-.5),0,za],[sd*(inner-.5),0,za+SP*.86],[sd*inner,0,za+SP*.86]],'rgba(10,8,24,.22)');
    }
  }
  // feuchter Glanz auf der Straße
  if(M.night&&M.road!=='dust'){const rg=ctx.createLinearGradient(0,hy,0,Hc);rg.addColorStop(0,'rgba(255,255,255,0)');rg.addColorStop(.35,'rgba(255,255,255,.05)');rg.addColorStop(1,'rgba(255,255,255,.02)');ctx.fillStyle=rg;ctx.fillRect(W*.3,hy,W*.4,Hc-hy)}
}

/* ---------- Texturen ---------- */
function makeTex(kind){
  const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');
  x.fillStyle='#c4c4c4';x.fillRect(0,0,64,64);
  if(kind==='brick'){for(let r=0;r<8;r++)for(let k=-1;k<5;k++){const off=(r%2)*8,v=(176+Math.random()*58)|0;x.fillStyle='rgb('+v+','+(v-8)+','+(v-10)+')';x.fillRect(k*16+off+1,r*8+1,14,6)}}
  else{for(let r=0;r<6;r++)for(let k=0;k<4;k++){const v=(190+Math.random()*40)|0;x.fillStyle='rgb('+v+','+v+','+(v-6)+')';x.fillRect(k*16+((r%2)*8)+1,r*10+1,15,9)}}
  for(let i=0;i<260;i++){const v=(Math.random()*255)|0;x.fillStyle='rgba('+v+','+v+','+v+',.12)';x.fillRect(Math.random()*64,Math.random()*64,1,1)}
  return c;
}
const TEX={};
function getTex(kind){if(!TEX[kind])TEX[kind]=ctx.createPattern(makeTex(kind),'repeat');return TEX[kind]}
function ensureNoise(){
  if(NPAT)return;
  NOISE=document.createElement('canvas');NOISE.width=NOISE.height=96;const nc=NOISE.getContext('2d'),id=nc.createImageData(96,96);
  for(let i=0;i<id.data.length;i+=4){const v=(Math.random()*255)|0;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=255}
  nc.putImageData(id,0,0);NPAT=ctx.createPattern(NOISE,'repeat');
}
function winDetail(x,y,w,h,lit,seed){
  if(w<6)return;
  if(lit){
    const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'rgba(255,255,255,.15)');g.addColorStop(1,'rgba(80,40,10,.38)');ctx.fillStyle=g;ctx.fillRect(x,y,w,h);
    if(hsh(seed)<.5){ctx.fillStyle='rgba(255,245,230,.55)';ctx.fillRect(x,y,w*.26,h);ctx.fillRect(x+w*.74,y,w*.26,h)}
    else if(hsh(seed+1)<.35){ctx.fillStyle='rgba(30,20,10,.6)';ctx.beginPath();ctx.ellipse(x+w*.5,y+h*.62,w*.14,h*.12,0,0,7);ctx.fill();ctx.fillRect(x+w*.38,y+h*.62,w*.24,h*.38)}
  }else{
    const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'rgba(200,220,245,.4)');g.addColorStop(1,'rgba(20,30,50,.12)');ctx.fillStyle=g;ctx.fillRect(x,y,w,h);
    ctx.fillStyle='rgba(255,255,255,.18)';ctx.beginPath();ctx.moveTo(x,y+h*.6);ctx.lineTo(x+w*.55,y);ctx.lineTo(x+w*.8,y);ctx.lineTo(x,y+h*.9);ctx.fill();
  }
  ctx.fillStyle='rgba(255,255,255,.13)';ctx.fillRect(x,y+h*.46,w,Math.max(1,h*.03));
}
const SHOPS={seoul:['편의점','치킨','PC방','노래방','카페','떡볶이','삼겹살','약국'],japan:['RAMEN','SUSHI','UDON','CAFE','24H'],italy:['PIZZERIA','TRATTORIA','GELATO','CAFFÈ','PASTA'],spain:['TAPAS','PAELLA','BAR','CHURROS','CAFÉ'],safrica:['BRAAI','CAFE','CURIO','SPAR','BISTRO'],paris:['BOULANGERIE','CAFÉ','PHARMACIE','FLEURISTE','BISTRO','LIBRAIRIE'],london:['PUB','BAKERY','BOOKS','TEA ROOMS','CHEMIST'],newyork:['DELI','PIZZA','COFFEE','24 HOUR','BAGELS'],seoul:['CAFE','BBQ','MART','24H','BAKERY'],shanghai:['HOTPOT','TEA','MART','NOODLES'],vegas:['CASINO','BAR','GOLD','HOTEL'],city:['SHOP','CAFE','BAKERY','MARKET']};
function shopSign(b){
  if(b.fl<13)return;
  const names=SHOPS[M.id]||SHOPS.city,nm=names[Math.floor(hsh(b.seed*7)*names.length)],w=b.w*.74,h=b.fl*.27,x=b.X0+(b.w-w)/2,y=b.Yb-b.fl*1.3;
  const cols=[['#16352a','#e8d9a0'],['#2a2a30','#f0e6c8'],['#5a1f24','#f2e3c0'],['#1d2b4a','#e8e8e8']],cc=cols[Math.floor(hsh(b.seed*3)*cols.length)];
  ctx.fillStyle=shade(cc[0],1);ctx.fillRect(x,y,w,h);ctx.fillStyle='rgba(255,255,255,.16)';ctx.fillRect(x,y,w,h*.12);ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(x,y+h*.9,w,h*.1);
  ctx.fillStyle=cc[1];ctx.font='700 '+Math.max(6,h*.6)+'px Arial,Helvetica,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(nm,x+w/2,y+h*.52,w*.92);
}

/* ---------- Gebäude ---------- */
function pseudoKanji(x0,y0,sz,col,seed){ctx.strokeStyle=col;ctx.lineWidth=Math.max(1,sz*.13);ctx.lineCap='round';ctx.beginPath();for(let i=0;i<5;i++){const a=hsh(seed*7+i*3),b2=hsh(seed*11+i*5),c2=hsh(seed*13+i*7),d=hsh(seed*17+i*9);if(i%2){ctx.moveTo(x0+a*sz,y0);ctx.lineTo(x0+b2*sz,y0+sz)}else{ctx.moveTo(x0,y0+c2*sz);ctx.lineTo(x0+sz,y0+d*sz)}}ctx.stroke()}
const STY={
  jpsign(b){
    STY.brick(b);
    const{X0,X1,Yt,Yb,w,fl,nf,za}=b;if(fl<10)return;
    const SC=['#e63946','#ffd23f','#2ec4b6','#ff4d9a','#6c5ce7','#ffffff','#ff8a3d','#3ec6e0'],nn=b.seed>>1,ns=(nn%8)===((b.seed&1)?2:6)?1:0; // nur ein Schild pro Seite, versetzt
    for(let k=0;k<ns;k++){
      const sw=fl*.46,sh=fl*(1.3+hsh(b.seed*5+k)*1.5),sx=k%2?X1-sw*(1+k*.45)-w*.02:X0+w*.03+k*sw*1.15,sy=Yb-fl*(2.0+hsh(b.seed*7+k)*Math.max(.5,(nf-2)))-sh*.2,col=SC[Math.floor(hsh(b.seed*9+k)*SC.length)],hc=hx(col);
      glow(sx+sw/2,sy+sh/2,sh*.7,[hc[0],hc[1],hc[2]],.22);
      ctx.fillStyle='#1c1820';ctx.fillRect(sx-sw*.06,sy-sw*.06,sw*1.12,sh+sw*.12);ctx.fillStyle=col;ctx.fillRect(sx,sy,sw,sh);
      const dk=(col==='#ffffff'||col==='#ffd23f'||col==='#3ec6e0')?'#1c1820':'#ffffff';
      for(let g=0;g<Math.floor(sh/(sw*.9));g++)pseudoKanji(sx+sw*.18,sy+sw*.1+g*sw*.9,sw*.64,dk,b.seed*31+k*7+g);
    }
    const nx=X0+w*.1,nyT=Yb-fl*.98,ncol=['#2a3f8a','#8a2a3a','#2a6a5a'][Math.floor(hsh(b.seed*2)*3)];
    for(let q=0;q<4;q++){ctx.fillStyle=ncol;ctx.fillRect(nx+q*w*.17,nyT,w*.15,fl*.4);ctx.fillStyle='rgba(255,255,255,.88)';ctx.beginPath();ctx.arc(nx+q*w*.17+w*.075,nyT+fl*.19,Math.max(1.5,fl*.06),0,7);ctx.fill()}
    const lx=X1-w*.1,ly=Yb-fl*.85;ctx.fillStyle='#d62a30';ctx.beginPath();ctx.ellipse(lx,ly,fl*.11,fl*.17,0,0,7);ctx.fill();glow(lx,ly,fl*.55,[255,120,90],.4);ctx.strokeStyle='rgba(0,0,0,.4)';ctx.lineWidth=1;ctx.beginPath();for(let q=-1;q<=1;q++){ctx.moveTo(lx-fl*.1,ly+q*fl*.06);ctx.lineTo(lx+fl*.1,ly+q*fl*.06)}ctx.stroke();
  },
  med(b){
    const{X0,X1,Yt,Yb,w,fl,nf,za}=b,kd=M.medStyle,sh=fc(hx(M.shutter||'#4a7a4a'),za,1);
    const cols=Math.max(2,Math.round(w/(fl*.95))),ww=Math.min(w/cols*.42,fl*.36),wh=fl*.72;
    for(let f=0;f<nf-1;f++){const y=Yb-fl*(f+2.15);
      for(let k=0;k<cols;k++){const x=X0+(k+.5)*w/cols-ww/2,lit=hsh(b.seed*17+f*5+k)<M.lit;
        if(kd!=='cape'){ctx.fillStyle=sh;ctx.fillRect(x-ww*.55,y,ww*.5,wh);ctx.fillRect(x+ww*1.05,y,ww*.5,wh);ctx.fillStyle='rgba(0,0,0,.18)';for(let q=1;q<5;q++){ctx.fillRect(x-ww*.55,y+q*wh/5,ww*.5,1);ctx.fillRect(x+ww*1.05,y+q*wh/5,ww*.5,1)}}
        ctx.fillStyle=kd==='cape'?fc([255,255,255],za,1):fc([250,246,236],za,1);ctx.fillRect(x-ww*.1,y-wh*.05,ww*1.2,wh*1.1);
        ctx.fillStyle=lit?b.lit:b.dark;ctx.fillRect(x,y,ww,wh);winDetail(x,y,ww,wh,lit,b.seed*13+f*3+k);
        if(kd==='italy'||kd==='spain'){ctx.fillStyle=fc([60,40,30],za,1);ctx.fillRect(x-ww*.2,y+wh*1.02,ww*1.4,Math.max(2,wh*.12));ctx.fillStyle=fc([60,150,70],za,1);ctx.fillRect(x-ww*.2,y+wh*.93,ww*1.4,Math.max(1,wh*.1));for(let q=0;q<5;q++){ctx.fillStyle=['#e63946','#ffd23f','#ff8fb0','#fff'][q%4];ctx.fillRect(x-ww*.1+q*ww*.28,y+wh*.88,Math.max(1.5,ww*.1),Math.max(1.5,ww*.1))}}
      }}
    ctx.fillStyle='rgba(60,30,20,.22)';ctx.fillRect(X0,Yb-fl*1.25,w,fl*1.25);
    const aw=kd==='italy'?[[200,50,50],[60,130,70],[240,240,240]]:kd==='spain'?[[220,150,40],[255,240,220],[200,60,60]]:[[240,200,60],[255,255,255],[60,160,200]],a1=fc(aw[Math.floor(hsh(b.seed)*aw.length)],za,1),a2=fc([250,250,250],za,.95),ns=Math.max(3,Math.round(w/Math.max(3,fl*.22)));
    for(let i=0;i<ns;i++){ctx.fillStyle=i%2?a2:a1;ctx.fillRect(X0+i*w/ns,Yb-fl*1.0,w/ns+.6,fl*.28)}
    ctx.fillStyle=b.lit;ctx.globalAlpha=.5;ctx.fillRect(X0+w*.1,Yb-fl*.72,w*.8,fl*.58);ctx.globalAlpha=1;
    ctx.fillStyle='rgba(50,34,28,.8)';ctx.beginPath();ctx.moveTo(X0+w*.44,Yb);ctx.lineTo(X0+w*.44,Yb-fl*.55);ctx.arc(X0+w*.5,Yb-fl*.55,w*.06,Math.PI,0);ctx.lineTo(X0+w*.56,Yb);ctx.fill();shopSign(b);
    if(kd==='cape'){ctx.fillStyle=fc([255,255,255],za,1);ctx.fillRect(X0-w*.02,Yt,w*1.04,Math.max(2,fl*.16));ctx.fillStyle='rgba(0,0,0,.12)';ctx.fillRect(X0,Yt+fl*.16,w,Math.max(1,fl*.04))}
    else{const rh=fl*.8,tc=kd==='spain'?[200,100,70]:[190,90,60];ctx.fillStyle=fc(tc,za,1);ctx.beginPath();ctx.moveTo(X0-w*.04,Yt);ctx.lineTo(X0+w*.05,Yt-rh);ctx.lineTo(X1-w*.05,Yt-rh);ctx.lineTo(X1+w*.04,Yt);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(60,20,10,.3)';ctx.lineWidth=1;ctx.beginPath();for(let q=1;q<5;q++){ctx.moveTo(X0+w*.03,Yt-rh*q/5);ctx.lineTo(X1-w*.03,Yt-rh*q/5)}ctx.stroke();ctx.fillStyle=fc([250,240,224],za,1);ctx.fillRect(X0-w*.04,Yt-Math.max(1,fl*.04),w*1.08,Math.max(2,fl*.1))}
  },
  haussmann(b){
    const{X0,X1,Yt,Yb,w,fl,nf,za}=b;
    ctx.fillStyle='rgba(60,40,30,.22)';ctx.fillRect(X0,Yb-fl*1.25,w,fl*1.25);
    const aw=[[190,50,50],[40,90,140],[40,120,80],[120,60,140]][Math.floor(hsh(b.seed)*4)],a1=fc(aw,za,1),a2=fc([245,245,245],za,.95);
    const ns=Math.max(3,Math.round(w/Math.max(3,fl*.22)));
    for(let i=0;i<ns;i++){ctx.fillStyle=i%2?a2:a1;ctx.fillRect(X0+i*w/ns,Yb-fl*1.0,w/ns+.6,fl*.28)}
    ctx.fillStyle=b.lit;ctx.globalAlpha=.5;ctx.fillRect(X0+w*.1,Yb-fl*.72,w*.8,fl*.58);ctx.globalAlpha=1;
    ctx.fillStyle='rgba(50,34,28,.8)';ctx.fillRect(X0+w*.46,Yb-fl*.74,w*.08,fl*.6);shopSign(b);
    const cols=Math.max(2,Math.round(w/(fl*.9))),ww=Math.min(w/cols*.5,fl*.42),wh=fl*.68,frame=fc([248,244,235],za,1);
    for(let f=0;f<nf-1;f++){const y=Yb-fl*(f+2.2);
      for(let k=0;k<cols;k++){const x=X0+(k+.5)*w/cols-ww/2,lit=hsh(b.seed*17+f*5+k)<M.lit;
        ctx.fillStyle=frame;ctx.fillRect(x-ww*.12,y-wh*.06,ww*1.24,wh*1.12);ctx.fillStyle=lit?b.lit:b.dark;ctx.fillRect(x,y,ww,wh);
        ctx.fillStyle='rgba(255,255,255,.18)';ctx.fillRect(x,y,ww*.35,wh);winDetail(x,y,ww,wh,lit,b.seed*13+f*3+k);
        if(f%2===0){ctx.fillStyle='rgba(30,30,40,.8)';ctx.fillRect(x-ww*.28,y+wh*.84,ww*1.56,Math.max(1,fl*.05))}}}
    ctx.fillStyle=fc([250,246,238],za,1);ctx.fillRect(X0-w*.02,Yt,w*1.04,Math.max(2,fl*.14));
    const rh=fl*1.15;ctx.fillStyle=fc([70,82,106],za,1);ctx.beginPath();ctx.moveTo(X0-w*.02,Yt);ctx.lineTo(X0+w*.07,Yt-rh);ctx.lineTo(X1-w*.07,Yt-rh);ctx.lineTo(X1+w*.02,Yt);ctx.closePath();ctx.fill();
    ctx.fillStyle=fc([92,106,134],za,1);ctx.fillRect(X0+w*.07,Yt-rh,w*.86,Math.max(1,fl*.06));
    for(let k=0;k<Math.floor(cols/2);k++){const x=X0+(k+.5)*w/Math.floor(cols/2)-ww*.4;ctx.fillStyle=fc([238,236,230],za,1);ctx.fillRect(x,Yt-rh*.8,ww*.8,rh*.55);ctx.fillStyle=hsh(b.seed+k)<M.lit?b.lit:b.dark;ctx.fillRect(x+ww*.1,Yt-rh*.72,ww*.6,rh*.42)}
    ctx.fillStyle=fc([150,110,95],za,.9);ctx.fillRect(X0+w*.2,Yt-rh-fl*.5,w*.07,fl*.5);ctx.fillRect(X0+w*.7,Yt-rh-fl*.5,w*.07,fl*.5);
  },
  brick(b){
    const{X0,X1,Yt,Yb,w,fl,nf,za}=b;
    if(fl>16){ctx.strokeStyle='rgba(0,0,0,.08)';ctx.lineWidth=1;ctx.beginPath();for(let y=Yt+fl*.2;y<Yb;y+=fl*.2){ctx.moveTo(X0,y);ctx.lineTo(X1,y)}ctx.stroke()}
    const cols=Math.max(2,Math.round(w/(fl*.85))),ww=Math.min(w/cols*.52,fl*.44),wh=fl*.62,frame=fc([232,222,208],za,1);
    for(let f=0;f<nf-1;f++){const y=Yb-fl*(f+2.1);
      for(let k=0;k<cols;k++){const x=X0+(k+.5)*w/cols-ww/2,lit=hsh(b.seed*19+f*5+k)<M.lit;
        ctx.fillStyle=frame;ctx.fillRect(x-ww*.14,y-wh*.08,ww*1.28,wh*1.16);ctx.fillStyle=lit?b.lit:b.dark;ctx.fillRect(x,y,ww,wh);
        ctx.fillStyle='rgba(255,255,255,.16)';ctx.fillRect(x,y,ww,wh*.22);winDetail(x,y,ww,wh,lit,b.seed*13+f*3+k);ctx.fillStyle=frame;ctx.fillRect(x-ww*.2,y+wh,ww*1.4,Math.max(1,fl*.06));
        ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(x+ww*.48,y,Math.max(1,ww*.05),wh)}}
    ctx.fillStyle='rgba(40,28,26,.4)';ctx.fillRect(X0,Yb-fl*1.25,w,fl*1.25);ctx.fillStyle=b.lit;ctx.globalAlpha=.5;ctx.fillRect(X0+w*.12,Yb-fl*.9,w*.34,fl*.7);ctx.globalAlpha=1;ctx.fillStyle='rgba(30,20,20,.85)';ctx.fillRect(X0+w*.6,Yb-fl*.95,w*.22,fl*.95);shopSign(b);
    ctx.fillStyle=fc([226,216,200],za,1);ctx.fillRect(X0-w*.02,Yt,w*1.04,Math.max(2,fl*.18));
    if(M.fireEsc&&hsh(b.seed*5)<.7&&fl>9){ctx.strokeStyle=fc([30,30,36],za,1);ctx.lineWidth=Math.max(1,fl*.05);ctx.beginPath();
      for(let f=0;f<nf-1;f++){const y=Yb-fl*(f+1.55);ctx.moveTo(X0+w*.06,y);ctx.lineTo(X0+w*.46,y);ctx.moveTo(X0+w*.06,y);ctx.lineTo(X0+w*.42,y-fl)}ctx.stroke()}
    if(M.waterTower&&hsh(b.seed*9)<.4&&fl>8){const x=X0+w*.3,y=Yt;ctx.fillStyle=fc([100,70,50],za,1);ctx.fillRect(x,y-fl*1.1,fl*.8,fl*.9);ctx.beginPath();ctx.moveTo(x-2,y-fl*1.1);ctx.lineTo(x+fl*.4,y-fl*1.6);ctx.lineTo(x+fl*.8+2,y-fl*1.1);ctx.fill();ctx.fillRect(x+fl*.1,y-fl*.2,2,fl*.2);ctx.fillRect(x+fl*.65,y-fl*.2,2,fl*.2)}
    if(M.chimneys&&fl>8){ctx.fillStyle=fc([120,70,60],za,1);for(const q of[.2,.5,.75]){ctx.fillRect(X0+w*q,Yt-fl*.7,w*.07,fl*.7);ctx.fillStyle=fc([190,100,70],za,1);ctx.fillRect(X0+w*q-1,Yt-fl*.8,w*.07+2,fl*.12);ctx.fillStyle=fc([120,70,60],za,1)}}
  },
  glass(b){
    const{X0,X1,Yt,Yb,w,fl,nf,za}=b;
    const gr=ctx.createLinearGradient(X0,Yt,X1,Yb);gr.addColorStop(0,'rgba(255,255,255,.22)');gr.addColorStop(.5,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(0,0,0,.18)');ctx.fillStyle=gr;ctx.fillRect(X0,Yt,w,Yb-Yt);
    const cw=fl*.72,cols=Math.max(2,Math.round(w/cw)),cwp=w/cols;
    for(let f=0;f<nf;f++){const y=Yb-fl*(f+1);
      for(let k=0;k<cols;k++){const lit=hsh(b.seed*23+f*7+k)<M.lit,two=M.win2&&hsh(b.seed*7+f+k*3)<.3;
        ctx.fillStyle=lit?(two?b.lit2:b.lit):'rgba(18,34,70,.5)';ctx.globalAlpha=lit?.88:1;ctx.fillRect(X0+k*cwp+1,y+fl*.1,cwp-2,fl*.78);}
      ctx.globalAlpha=1}
    ctx.strokeStyle='rgba(255,255,255,.13)';ctx.lineWidth=1;ctx.beginPath();for(let k=0;k<=cols;k++){ctx.moveTo(X0+k*cwp,Yt);ctx.lineTo(X0+k*cwp,Yb)}ctx.stroke();
    if(hsh(b.seed*3)<.6){const tw=w*.55;ctx.fillStyle=fc(b.col,za,1.05);ctx.fillRect(X0+(w-tw)/2,Yt-fl*1.5,tw,fl*1.5);ctx.fillStyle='rgba(255,255,255,.18)';ctx.fillRect(X0+(w-tw)/2,Yt-fl*1.5,tw*.3,fl*1.5)}
    ctx.fillStyle=fc([70,76,92],za,1);ctx.fillRect(X0+w*.5-1,Yt-fl*2.4,2,fl*1.2);
    ctx.fillStyle=Math.sin(tNow*3+b.seed)>0?'#ff3b3b':'#6a1b1b';ctx.fillRect(X0+w*.5-2,Yt-fl*2.5,4,4);
    if(M.win2&&hsh(b.seed)<.55){ctx.fillStyle=b.lit2;ctx.globalAlpha=.9;ctx.fillRect(X0,Yt+(Yb-Yt)*.32,w,Math.max(2,fl*.14));ctx.globalAlpha=1;glow(X0+w/2,Yt+(Yb-Yt)*.32,w*.8,M.win2,.18)}
    ctx.fillStyle=fc(b.col,za,.5);ctx.fillRect(X0,Yb-fl*.9,w,fl*.9);ctx.fillStyle=b.lit;ctx.globalAlpha=.4;ctx.fillRect(X0+w*.1,Yb-fl*.7,w*.8,fl*.55);ctx.globalAlpha=1;
  },
  billboard(b){ // New York: Times-Square-Look mit großen, bunten LED-Wänden
    const{X0,X1,Yt,Yb,w,h,fl,nf,za}=b,nc=M.neonCols||[[255,50,150],[0,240,255]];
    STY.brick(b);if(fl<7)return;
    const tt=tNow*3,WORDS=['BROADWAY','NYC','SHOW','PIZZA','HOTEL','MUSICAL','CAFE','DELI'],c1=nc[((b.seed%nc.length)+nc.length)%nc.length],c2=nc[(((b.seed>>1)+2)%nc.length+nc.length)%nc.length],c3=nc[(((b.seed>>2)+3)%nc.length+nc.length)%nc.length];
    const nP=h>fl*5?2:1;
    for(let p=0;p<nP;p++){
      const pw=w*.8,ph=Math.min(fl*2.2,h*.3),px=X0+(w-pw)/2,py=Yb-fl*(2.3+p*3.4)-ph;if(py<Yt+2)continue;
      ctx.fillStyle='rgba(8,6,20,.95)';ctx.fillRect(px-2,py-2,pw+4,ph+4);
      const nb=6;for(let k=0;k<nb;k++){const hue=(k*60+tt*40+p*90+b.seed*20)%360;ctx.fillStyle='hsl('+hue+',95%,'+(55+10*Math.sin(tt+k))+'%)';ctx.fillRect(px+k*pw/nb,py,pw/nb+1,ph)}
      ctx.fillStyle='rgba(0,0,0,.25)';for(let k=0;k<ph;k+=3)ctx.fillRect(px,py+k,pw,1);
      if(ph>12){const fs=ph*.5;ctx.font='700 '+fs+'px Fredoka,Arial,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';const wd=WORDS[(((b.seed+p*3)%WORDS.length)+WORDS.length)%WORDS.length];ctx.strokeStyle='rgba(0,0,0,.6)';ctx.lineWidth=fs*.2;ctx.strokeText(wd,px+pw/2,py+ph/2,pw*.9);ctx.fillStyle='#fff';ctx.fillText(wd,px+pw/2,py+ph/2,pw*.9)}
      if(za<30){ctx.fillStyle=rgba(c1,.12);ctx.fillRect(px-ph*.3,py-ph*.3,pw+ph*.6,ph*1.6)}
    }
    // Neonröhren an der Kante und bunte Lichterreihe am Erdgeschoss
    ctx.fillStyle=rgba(c2,1);ctx.fillRect(X0,Yt,Math.max(2,w*.03),h);ctx.fillRect(X1-Math.max(2,w*.03),Yt,Math.max(2,w*.03),h);
    const nbl=Math.max(4,Math.floor(w/(fl*.3))),bs=Math.max(2,fl*.09),tk=Math.floor(tNow*5);for(let i=0;i<nbl;i++){if((i+tk)%3===0)continue;ctx.fillStyle=rgba(nc[(i+b.seed+nc.length*4)%nc.length],1);ctx.fillRect(X0+(i+.5)*w/nbl-bs/2,Yb-fl*1.0,bs,bs)}
  },
  casino(b){ // Las Vegas: Hotel-Casino mit Marquee-Schild, Lichterketten und Neon (ohne teure Verläufe)
    const{X0,X1,Yt,Yb,w,h,fl,nf,za}=b,nc=M.neonCols||[[255,50,150],[0,240,255]];
    const c1=nc[Math.floor(hsh(b.seed*5)*nc.length)],c2=nc[Math.floor(hsh(b.seed*11)*nc.length)],c3=nc[Math.floor(hsh(b.seed*17)*nc.length)];
    ctx.fillStyle='rgba(8,4,24,.45)';ctx.fillRect(X0,Yt,w,h);
    for(let f=1;f<nf;f++){const y=Yb-fl*(f+1);if(hsh(b.seed*19+f)<.9){ctx.fillStyle=hsh(b.seed+f*3)<.35?b.lit2:b.lit;ctx.globalAlpha=.7;ctx.fillRect(X0+w*.07,y+fl*.24,w*.86,fl*.4)}}
    ctx.globalAlpha=1;
    const ew=Math.max(2,w*.035);ctx.fillStyle=rgba(c1,1);ctx.fillRect(X0,Yt,ew,h);ctx.fillRect(X1-ew,Yt,ew,h);
    const tt=Math.floor(tNow*6);
    if(fl>6){ // Lichterreihe an der Dachkante
      const nb=Math.max(4,Math.floor(w/(fl*.34))),bs=Math.max(2,fl*.12);
      for(let i=0;i<nb;i++){if((i+tt)%3===0)continue;ctx.fillStyle=rgba(nc[(((i+b.seed)%nc.length)+nc.length)%nc.length],1);ctx.fillRect(X0+(i+.5)*w/nb-bs/2,Yt-bs*1.4,bs,bs)}
    }
    if(fl>7){ // großes Marquee-Schild
      const WORDS=['CASINO','JACKPOT','SLOTS','777','HOTEL','POKER','VEGAS','BAR','WIN'],txt=WORDS[(((b.seed*3+(b.seed>>2))%WORDS.length)+WORDS.length)%WORDS.length];
      const sw=w*.86,sh=Math.min(fl*1.75,h*.3),sx=X0+(w-sw)/2,sy=Math.max(Yt+fl*.3,Yb-sh-fl*(1.05+hsh(b.seed*7)*.6)),blink=.7+.3*Math.sin(tNow*5+b.seed*3);
      if(za<34){ctx.fillStyle=rgba(c2,.1*blink);ctx.fillRect(sx-sh*.3,sy-sh*.3,sw+sh*.6,sh*1.6);ctx.fillStyle=rgba(c2,.12*blink);ctx.fillRect(sx-sh*.12,sy-sh*.12,sw+sh*.24,sh*1.24)}
      ctx.fillStyle='rgba(10,4,26,.92)';rr(sx,sy,sw,sh,sh*.18);ctx.fill();
      ctx.strokeStyle=rgba(c1,1);ctx.lineWidth=Math.max(1,sh*.06);rr(sx,sy,sw,sh,sh*.18);ctx.stroke();
      const bs=Math.max(2,sh*.075),nbx=Math.max(5,Math.floor(sw/(sh*.3))),nby=Math.max(2,Math.floor(sh/(sh*.3)));
      for(let i=0;i<=nbx;i++){const x=sx+i*sw/nbx;if((i+tt)%2){ctx.fillStyle=rgba(c3,1);ctx.fillRect(x-bs/2,sy-bs/2,bs,bs);ctx.fillRect(x-bs/2,sy+sh-bs/2,bs,bs)}}
      for(let j=1;j<nby;j++){const y=sy+j*sh/nby;if((j+tt)%2){ctx.fillStyle=rgba(c3,1);ctx.fillRect(sx-bs/2,y-bs/2,bs,bs);ctx.fillRect(sx+sw-bs/2,y-bs/2,bs,bs)}}
      if(sh>11){const fs=sh*.58;ctx.font='700 '+fs+'px Fredoka,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.strokeStyle=rgba(c2,.45*blink);ctx.lineWidth=fs*.18;ctx.lineJoin='round';ctx.strokeText(txt,sx+sw/2,sy+sh/2+1);ctx.fillStyle=blink>.8?'#fff':rgba(c2,1);ctx.fillText(txt,sx+sw/2,sy+sh/2+1)}
    }
    // Eingang mit Vordach und Lichtern
    const dw=w*.3,dx=X0+(w-dw)/2;
    ctx.fillStyle=fc(b.col,za,.5);ctx.fillRect(X0,Yb-fl*.95,w,fl*.95);
    ctx.fillStyle='rgba(255,214,120,.9)';ctx.fillRect(dx,Yb-fl*.8,dw,fl*.8);
    ctx.fillStyle=rgba(c1,1);ctx.fillRect(dx-w*.04,Yb-fl*.95,dw+w*.08,Math.max(2,fl*.1));
    if(fl>9){const bs=Math.max(2,fl*.08),nb=Math.max(3,Math.floor(dw/(fl*.3)));for(let i=0;i<=nb;i++){if((i+tt)%2===0)continue;ctx.fillStyle='#fff3b0';ctx.fillRect(dx-w*.04+i*(dw+w*.08)/nb-bs/2,Yb-fl*.95+fl*.14,bs,bs)}}
    // Seitliches Neon-Banner
    if(fl>9&&hsh(b.seed*13)<.5){const bw2=Math.max(3,w*.07),bx=hsh(b.seed*3)<.5?X0+w*.03:X1-w*.03-bw2;ctx.fillStyle=rgba(c3,.85*(.7+.3*Math.sin(tNow*7+b.seed)));ctx.fillRect(bx,Yt+h*.55,bw2,h*.3)}
  },
  neon(b){
    const{X0,X1,Yt,Yb,w,fl,nf,za}=b,nc=M.neonCols||[[255,50,150],[0,240,255]];
    ctx.fillStyle='rgba(8,4,24,.35)';ctx.fillRect(X0,Yt,w,Yb-Yt);
    const cw=fl*.62,cols=Math.max(2,Math.round(w/cw)),cwp=w/cols;
    {const pa=new Path2D(),pb=new Path2D();
    for(let f=0;f<nf;f++){const y=Yb-fl*(f+1);for(let k=0;k<cols;k++){if(hsh(b.seed*29+f*7+k)<M.lit){(hsh(b.seed+f+k)<.3&&M.win2?pb:pa).rect(X0+k*cwp+cwp*.2,y+fl*.2,cwp*.6,fl*.5)}}}
    ctx.globalAlpha=.85;ctx.fillStyle=b.lit;ctx.fill(pa);ctx.fillStyle=b.lit2;ctx.fill(pb);}
    ctx.globalAlpha=1;
    const c1=nc[Math.floor(hsh(b.seed*5)*nc.length)],c2=nc[Math.floor(hsh(b.seed*11)*nc.length)];
    ctx.fillStyle=rgba(c1,1);ctx.fillRect(X0,Yt,Math.max(2,w*.03),Yb-Yt);ctx.fillRect(X1-Math.max(2,w*.03),Yt,Math.max(2,w*.03),Yb-Yt);
    if(fl>8){
      const sy=Yt+(Yb-Yt)*(.22+hsh(b.seed*7)*.25),sh=fl*1.2,sw=w*.74,sx=X0+(w-sw)/2,blink=.65+.35*Math.sin(tNow*5+b.seed*3);
      if(za<18)glow(sx+sw/2,sy+sh/2,sw*.8,c2,.3*blink);ctx.fillStyle=rgba(c2,.9);rr(sx,sy,sw,sh,sh*.2);ctx.fill();ctx.fillStyle='rgba(8,4,24,.8)';rr(sx+sh*.12,sy+sh*.12,sw-sh*.24,sh-sh*.24,sh*.12);ctx.fill();
      if(M.neonWords){const wd=M.neonWords[((b.seed%M.neonWords.length)+M.neonWords.length)%M.neonWords.length],fs=sh*.62;ctx.font='700 '+fs+'px "Noto Sans KR","Malgun Gothic","Apple SD Gothic Neo",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.strokeStyle=rgba(c1,.5*blink);ctx.lineWidth=fs*.16;ctx.strokeText(wd,sx+sw/2,sy+sh/2,sw*.9);ctx.fillStyle=rgba(c1,blink);ctx.fillText(wd,sx+sw/2,sy+sh/2,sw*.9)}else{ctx.fillStyle=rgba(c1,blink);const nb=Math.max(2,Math.floor(sw/(fl*.35)));for(let i=0;i<nb;i++){ctx.fillRect(sx+sw*.1+i*(sw*.8/nb),sy+sh*.4,sw*.8/nb*.6,sh*.2)}}
      ctx.fillStyle=rgba(c2,blink);for(let i=0;i<14;i++){const px=sx+i*(sw/14),on=(i+Math.floor(tNow*4))%2;if(on)ctx.fillRect(px,sy-1,2,2),ctx.fillRect(px,sy+sh-1,2,2)}
    }
    ctx.fillStyle=fc(b.col,za,.5);ctx.fillRect(X0,Yb-fl*.9,w,fl*.9);ctx.fillStyle=rgba(c2,.7);ctx.fillRect(X0+w*.15,Yb-fl*.8,w*.7,fl*.5);
  }
};
function drawRock(xc,wd,hg,za,seed,col){
  za=Math.max(za,.6);const X0=PX(xc-wd/2,za),X1=PX(xc+wd/2,za),Yb=PY(0,za),Yt=PY(hg,za),w=X1-X0,h=Yb-Yt;
  const pts=[[0,1],[.04,.55],[.2+hsh(seed)*.1,.18],[.45,0+hsh(seed+1)*.1],[.7,.12+hsh(seed+2)*.12],[.96,.5],[1,1]];
  const g=ctx.createLinearGradient(X0,Yt,X1,Yb);g.addColorStop(0,fc(col,za,1.25));g.addColorStop(1,fc(col,za,.62));ctx.fillStyle=g;
  ctx.beginPath();pts.forEach((p,i)=>{const x=X0+p[0]*w,y=Yt+p[1]*h;i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.moveTo(X0+w*.55,Yt+h*.05);ctx.lineTo(X1,Yb);ctx.lineTo(X0+w*.5,Yb);ctx.closePath();ctx.fill();
}
function drawBuilding(x0,x1,hg,za,zb,col,style,seed){
  if(zb<.45)return;za=Math.max(za,.45);if(zb<=za)return;
  if(style==='rock'){drawRock((x0+x1)/2,x1-x0,hg,za,seed,col);return}
  const sx=x0>camX?x0:(x1<camX?x1:null);
  if(sx!==null){
    const Xa=PX(sx,za),Xb=PX(sx,zb),Ya0=PY(0,za),Ya1=PY(hg,za),Yb0=PY(0,zb),Yb1=PY(hg,zb);
    const g=ctx.createLinearGradient(Xa,0,Xb,0);g.addColorStop(0,fc(col,za,.68));g.addColorStop(1,fc(col,zb,.5));
    ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(Xa,Ya0);ctx.lineTo(Xb,Yb0);ctx.lineTo(Xb,Yb1);ctx.lineTo(Xa,Ya1);ctx.closePath();ctx.fill();
    if(za<22&&M.win){
      const rows=Math.min(10,Math.max(1,Math.floor(hg/1.15))),cols=Math.max(1,Math.round((zb-za)/1.1));
      ctx.beginPath();
      for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){
        if(hsh(seed*31+r*13+k*7)>=M.lit)continue;
        const z0=za+(zb-za)*(k+.25)/cols,z1=za+(zb-za)*(k+.7)/cols,y0=.55+r*1.15;
        ctx.moveTo(PX(sx,z0),PY(y0,z0));ctx.lineTo(PX(sx,z1),PY(y0,z1));ctx.lineTo(PX(sx,z1),PY(y0+.5,z1));ctx.lineTo(PX(sx,z0),PY(y0+.5,z0));ctx.closePath();
      }
      ctx.fillStyle=fc(M.win,(za+zb)/2,.85);ctx.fill(); // alle Fenster eines Hauses in einem Zug
    }
    if(style==='casino'&&za<42&&M.neonCols){ // Lichterbänder, Neon-Klingen und Schilder an der Straßenseite
      const nc=M.neonCols,L=nc.length,c1=nc[((seed%L)+L)%L],c2=nc[((((seed>>1)+2)%L)+L)%L],c3=nc[((((seed>>2)+4)%L)+L)%L],ph=Math.floor(tNow*4),zm=(za+zb)/2;
      for(let k=0;k<2;k++){const yy=2.6+k*1.5;if(yy+.3<hg)poly([[sx,yy,za],[sx,yy,zb],[sx,yy+.13,zb],[sx,yy+.13,za]],fc((ph+k)%2?c1:c2,zm,1))}
      if(hg>6){const top=Math.min(hg-.5,8.2),zz=za+(zb-za)*(.2+hsh(seed*3)*.2);poly([[sx,1.4,zz-.16],[sx,top,zz-.16],[sx,top,zz+.16],[sx,1.4,zz+.16]],fc(c3,zz,.95))}
      if(hg>4.5&&hsh(seed*5)<.8){const zs=za+(zb-za)*.45,ze=zb-(zb-za)*.08,y0=3.5,y1=4.9;poly([[sx,y0,zs],[sx,y0,ze],[sx,y1,ze],[sx,y1,zs]],'rgba(10,4,26,.9)');const bl=Math.sin(tNow*5+seed)>-.3;if(bl)poly([[sx,y0+.15,zs+.1],[sx,y0+.15,ze-.1],[sx,y1-.15,ze-.1],[sx,y1-.15,zs+.1]],fc(c1,zm,.55));poly([[sx,y0,zs],[sx,y0,ze],[sx,y0+.09,ze],[sx,y0+.09,zs]],fc(c2,zm,1));poly([[sx,y1-.09,zs],[sx,y1-.09,ze],[sx,y1,ze],[sx,y1,zs]],fc(c2,zm,1))}
    }
  }
  if(hg<CAMH)poly([[x0,hg,za],[x1,hg,za],[x1,hg,zb],[x0,hg,zb]],fc(col,za,1.2));
  const X0=PX(x0,za),X1=PX(x1,za),Yt=PY(hg,za),Yb=PY(0,za),w=X1-X0,h=Yb-Yt;
  const g=ctx.createLinearGradient(0,Yt,0,Yb);g.addColorStop(0,fc(col,za,1.14));g.addColorStop(1,fc(col,za,.84));ctx.fillStyle=g;ctx.fillRect(X0,Yt,w,h);
  const fl=focal/za*1.15,tk=(style==='brick'||style==='jpsign')?'brick':(style==='haussmann'||style==='med')?'stone':null;
  if(tk&&fl>14&&za<34){const k=fl/290;ctx.save();ctx.beginPath();ctx.rect(X0,Yt,w,h);ctx.clip();ctx.globalCompositeOperation='multiply';ctx.globalAlpha=clamp(1-(za-8)/32,.25,.62);ctx.translate(X0,Yt);ctx.scale(k,k);ctx.fillStyle=getTex(tk);ctx.fillRect(0,0,w/k,h/k);ctx.restore()}
  if(w>10&&fl>4&&za<48){
    const b={X0,X1,Yt,Yb,w,h,fl,nf:Math.max(1,Math.floor(hg/1.15)),za,col,seed,hg,
      lit:M.win?fc(M.win,za,1):'#fff',lit2:M.win2?fc(M.win2,za,1):(M.win?fc(M.win,za,1):'#fff'),dark:fc(col,za,.38)};
    (STY[style]||STY.brick)(b);
  }
  ctx.fillStyle='rgba(0,0,0,.14)';ctx.fillRect(X1-Math.max(1,w*.035),Yt,Math.max(1,w*.035),h);
  if(M.snow&&fl>4){ctx.fillStyle='rgba(250,252,255,.96)';ctx.fillRect(X0-w*.02,Yt-Math.max(2,fl*.14),w*1.04,Math.max(3,fl*.22));ctx.fillStyle='rgba(170,192,232,.55)';ctx.fillRect(X0-w*.02,Yt+Math.max(1,fl*.08),w*1.04,Math.max(1,fl*.05))}
  if(M.neon&&za<45){ctx.globalAlpha=1-clamp((za-8)/58,0,.85);ctx.strokeStyle=M.neon;ctx.lineWidth=Math.max(1,focal/za*.03);ctx.strokeRect(X0,Yt,w,h);ctx.globalAlpha=1}
}

/* ---------- Requisiten ---------- */
function drawLamp(side,z){
  if(!M.lamp||z<.9||z>55)return;
  const s=focal/z,X=PX(side*1.98,z),Yg=PY(0,z),Yt=PY(2.7,z),lc=M.lamp.col;
  ctx.strokeStyle=fc([36,36,50],z,1);ctx.lineWidth=Math.max(1,.07*s);ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(X,Yg);ctx.lineTo(X,Yt);ctx.quadraticCurveTo(X,Yt-.32*s,X-side*.45*s,Yt-.26*s);ctx.stroke();
  const lx=X-side*.45*s,ly=Yt-.2*s;
  ctx.fillStyle=M.lamp.red?'#ff4d4d':fc(lc,z,1.1);ctx.beginPath();ctx.ellipse(lx,ly,.14*s,.065*s,0,0,7);ctx.fill();
  if(M.lamp.ornate){ctx.beginPath();ctx.arc(X,Yt-.05*s,.07*s,0,7);ctx.fill()}
  if(M.night){const rx=PX(side*1.3,z),ry=PY(0,z),g=ctx.createLinearGradient(0,ry,0,ry+s*1.5);g.addColorStop(0,'rgba('+lc+',.28)');g.addColorStop(1,'rgba('+lc+',0)');ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.fillRect(rx-.1*s,ry,.2*s,s*1.5);ctx.globalCompositeOperation='source-over'}
  if(M.night||M.lampOn||M.sky[1]==='#8592ad')glow(lx,ly+.1*s,1.1*s,M.lamp.red?[255,80,80]:lc,M.night?.55:.3);
  if(M.night){ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba('+lc+',.08)';ctx.beginPath();ctx.moveTo(lx-.1*s,ly);ctx.lineTo(lx+.1*s,ly);ctx.lineTo(lx+.55*s*-side,Yg);ctx.lineTo(lx-.55*s*-side,Yg);ctx.fill();ctx.globalCompositeOperation='source-over'}
}
let TREEIMG=[];
function buildXmas(seed){
  const c=document.createElement('canvas');c.width=300;c.height=440;const x=c.getContext('2d'),R=i=>hsh(seed*733+i),lights=[];
  x.fillStyle='#4a3020';x.fillRect(138,392,24,48);
  const LC=[[255,70,70],[255,214,70],[90,170,255],[255,130,210],[255,255,255]];
  for(let i=0;i<6;i++){
    const top=34+i*56,bot=top+100,hw=34+i*17,g=x.createLinearGradient(150-hw,0,150+hw,0);g.addColorStop(0,'#123a24');g.addColorStop(.45,'#2f8a50');g.addColorStop(1,'#10321e');
    x.fillStyle=g;x.beginPath();x.moveTo(150,top);x.lineTo(150+hw,bot);for(let k=1;k<=7;k++)x.lineTo(150+hw-k*2*hw/7,bot+(k%2?-9:3));x.closePath();x.fill();
    x.strokeStyle='rgba(255,255,255,.92)';x.lineWidth=7;x.lineJoin='round';x.beginPath();x.moveTo(150+hw*.7,bot-30);for(let k=0;k<=7;k++)x.lineTo(150+hw-k*2*hw/7,bot+(k%2?-9:3));x.stroke();
    x.fillStyle='rgba(255,255,255,.85)';for(let k=0;k<6;k++){x.beginPath();x.ellipse(150+(R(i*5+k)-.5)*hw*1.1,top+30+R(i*7+k)*60,6+R(k+i)*6,3,0,0,7);x.fill()}
    for(let k=0;k<8;k++){const y=top+22+R(i*9+k)*(bot-top-34),span=(y-top)/(bot-top)*hw,xx=150+(R(i*17+k)*2-1)*span*.82,col=LC[(i+k)%5];lights.push([xx,y,col]);
      const rg=x.createRadialGradient(xx,y,0,xx,y,13);rg.addColorStop(0,'rgba('+col+',.85)');rg.addColorStop(1,'rgba('+col+',0)');x.fillStyle=rg;x.fillRect(xx-13,y-13,26,26);x.fillStyle='rgb('+col+')';x.beginPath();x.arc(xx,y,4.4,0,7);x.fill();x.fillStyle='rgba(255,255,255,.8)';x.beginPath();x.arc(xx-1.3,y-1.3,1.4,0,7);x.fill()}
    x.strokeStyle='rgba(255,214,90,.7)';x.lineWidth=2.5;x.beginPath();x.moveTo(150-hw*.8,top+(bot-top)*.55);x.quadraticCurveTo(150,top+(bot-top)*.8,150+hw*.8,top+(bot-top)*.55);x.stroke();
  }
  x.fillStyle='#ffd23f';x.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,r=k%2?9:20;x.lineTo(150+Math.cos(a)*r,24+Math.sin(a)*r)}x.closePath();x.fill();
  const sg=x.createRadialGradient(150,24,0,150,24,34);sg.addColorStop(0,'rgba(255,230,120,.8)');sg.addColorStop(1,'rgba(255,230,120,0)');x.fillStyle=sg;x.fillRect(110,0,80,70);
  c.lights=lights;return c;
}
function drawMaple(c,sz){
  c.beginPath();const pts=[];
  for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2===0?sz*(i===0?1:i===5?.55:.92):sz*.42;pts.push([Math.cos(a)*r,Math.sin(a)*r*(Math.sin(a)>.3?.85:1)])}
  c.moveTo(pts[0][0],pts[0][1]);
  for(let i=1;i<10;i++){const p=pts[i],q=pts[i-1];if(i%2===0){c.lineTo((p[0]+q[0])/2+(p[1]-q[1])*.08,(p[1]+q[1])/2-(p[0]-q[0])*.08)}c.lineTo(p[0],p[1])}
  c.closePath();c.fill();
  c.strokeStyle='rgba(70,25,8,.5)';c.lineWidth=Math.max(.6,sz*.055);c.beginPath();c.moveTo(0,sz*.5);c.lineTo(0,-sz*.92);
  for(const a of[-.95,-.5,.5,.95]){c.moveTo(0,-sz*.05);c.lineTo(Math.sin(a)*sz*.82,-Math.cos(a)*sz*.78)}c.stroke();
}
function drawLeaf(c,sz){
  c.beginPath();c.moveTo(0,0);c.bezierCurveTo(sz*.62,-sz*.12,sz*.6,-sz*.72,0,-sz);c.bezierCurveTo(-sz*.6,-sz*.72,-sz*.62,-sz*.12,0,0);c.fill();
  c.strokeStyle='rgba(255,255,255,.28)';c.lineWidth=Math.max(.5,sz*.05);c.beginPath();c.moveTo(0,0);c.lineTo(0,-sz*.93);
  for(const t of[.3,.55,.78]){c.moveTo(0,-sz*t);c.lineTo(sz*.34,-sz*(t+.17));c.moveTo(0,-sz*t);c.lineTo(-sz*.34,-sz*(t+.17))}c.stroke();
  c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=Math.max(.5,sz*.04);c.beginPath();c.moveTo(0,0);c.bezierCurveTo(sz*.62,-sz*.12,sz*.6,-sz*.72,0,-sz);c.stroke();
}
/* Echter Baum: Stamm, verzweigte Äste, einzelne Blätter / Blüten; im Winter kahl und beschneit */
function buildTree(kind,cols,seed){
  if(kind==='palm')return buildTreeLegacy(kind,cols,seed);
  if(kind==='xmas')return buildXmas(seed);
  if(kind==='blossom')kind='sakura';
  const c=document.createElement('canvas');c.width=400;c.height=520;const x=c.getContext('2d');
  if(kind==='cypress'){ // Zypresse: schlank, dicht, dunkelgrün
    const R2=i=>hsh(seed*881+i);x.fillStyle='#4a3626';x.fillRect(192,470,16,50);
    const g=x.createLinearGradient(140,0,260,0);g.addColorStop(0,'#15321f');g.addColorStop(.45,'#2c6a40');g.addColorStop(1,'#122a1a');x.fillStyle=g;
    x.beginPath();x.moveTo(200,14);x.bezierCurveTo(250,90,262,230,248,330);x.bezierCurveTo(244,410,226,470,200,476);x.bezierCurveTo(174,470,156,410,152,330);x.bezierCurveTo(138,230,150,90,200,14);x.closePath();x.fill();
    x.save();x.clip();for(let i=0;i<900;i++){const py=20+R2(i)*455,half=Math.sin(Math.min(1,py/260)*Math.PI/2)*(py<330?60:60-(py-330)*.3)*(py<330?1:1),px=200+(R2(i+900)*2-1)*half;x.strokeStyle=R2(i+1800)<.5?'rgba(70,150,90,.5)':'rgba(8,24,14,.55)';x.lineWidth=1.6;x.beginPath();x.moveTo(px,py);x.lineTo(px+(R2(i+30)-.5)*6,py+9+R2(i)*6);x.stroke()}x.restore();
    return c;
  }
  const flowery=(kind==='sakura'||kind==='shidare'||kind==='jacaranda'||kind==='magnolia');
  let ctr=0;const R=()=>hsh(seed*7919+(ctr++)*31+kind.length*7);
  const bark=(kind==='sakura'||kind==='shidare'||kind==='jacaranda'||kind==='magnolia')?'#4a3232':kind==='bareSnow'?'#6a5a52':'#5a4230',snow=kind==='bareSnow',clusters=[];
  const flat=(a,d)=>{if(kind!=='acacia'||d>4)return a;const tg=Math.cos(a)>=0?-.3:-Math.PI+.3;let df=tg-a;while(df>Math.PI)df-=2*Math.PI;while(df<-Math.PI)df+=2*Math.PI;return a+df*.5};
  const droop=(a,d)=>{if(kind!=='shidare'||d>4)return a;let df=Math.PI/2-a;while(df>Math.PI)df-=2*Math.PI;while(df<-Math.PI)df+=2*Math.PI;return a+Math.sign(df)*Math.min(Math.abs(df),.34)};
  function branch(x0,y0,ang,len,wd,depth){
    const x1=x0+Math.cos(ang)*len,y1=y0+Math.sin(ang)*len,nx=-Math.sin(ang),ny=Math.cos(ang),w0=wd/2,w1=wd*.34;
    const g=x.createLinearGradient(x0+nx*w0,y0+ny*w0,x0-nx*w0,y0-ny*w0);g.addColorStop(0,shade(bark,.5));g.addColorStop(.38,shade(bark,1.25));g.addColorStop(1,shade(bark,.45));
    x.fillStyle=g;x.beginPath();x.moveTo(x0+nx*w0,y0+ny*w0);x.lineTo(x1+nx*w1,y1+ny*w1);x.lineTo(x1-nx*w1,y1-ny*w1);x.lineTo(x0-nx*w0,y0-ny*w0);x.closePath();x.fill();
    if(wd>9){x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=1;x.beginPath();for(let i=0;i<6;i++){const t=(R()*2-1)*.8;x.moveTo(x0+nx*w0*t,y0+ny*w0*t);x.lineTo(x1+nx*w1*t,y1+ny*w1*t)}x.stroke();x.strokeStyle='rgba(255,255,255,.08)';x.beginPath();x.moveTo(x0+nx*w0*.45,y0+ny*w0*.45);x.lineTo(x1+nx*w1*.45,y1+ny*w1*.45);x.stroke()}
    if(snow&&depth<=5){x.strokeStyle='rgba(250,252,255,.97)';x.lineCap='round';x.lineWidth=Math.max(2.4,wd*.6);x.beginPath();
      if(Math.abs(Math.cos(ang))>.2){x.moveTo(x0,y0-wd*.42);x.lineTo(x1,y1-wd*.42)}else{x.moveTo(x0+nx*w0*.5,y0+ny*w0*.5);x.lineTo(x1+nx*w1*.5,y1+ny*w1*.5)}x.stroke();
      x.fillStyle='rgba(235,242,255,.9)';x.beginPath();x.ellipse(x1,y1-wd*.3,wd*.5,wd*.32,0,0,7);x.fill()}
    if(depth<=0||len<15){clusters.push([x1,y1,1]);return}
    const n=depth>=5?2:(R()<.42?3:2);
    for(let i=0;i<n;i++){const spread=(n===3?(i-1)*.62:(i?.42:-.42))+(R()-.5)*.4;branch(x1,y1,flat(droop(ang+spread,depth),depth),len*(.68+R()*.14),wd*.66,depth-1)}
    if(depth<=3)clusters.push([x0+(x1-x0)*.75,y0+(y1-y0)*.75,.55]);
  }
  // Wurzelanlauf
  x.fillStyle=shade(bark,.8);x.beginPath();x.moveTo(168,520);x.quadraticCurveTo(190,495,186,470);x.lineTo(214,470);x.quadraticCurveTo(210,495,232,520);x.closePath();x.fill();
  branch(200,516,-Math.PI/2+(R()-.5)*.06,150,30,6);
  if(!snow){
    const cnt=kind==='magnolia'?9:flowery?8:kind==='autumn'?6:12;
    for(const[cx0,cy,sc]of clusters){const cx=Math.max(34,Math.min(366,cx0));
      const sp=(kind==='autumn'?30:28)*sc;
      x.fillStyle=flowery?'rgba(120,40,70,.12)':'rgba(0,20,0,.16)';x.beginPath();x.ellipse(cx,cy+sp*.2,sp*1.05,sp*.85,0,0,7);x.fill();
      for(let k=0;k<Math.round(cnt*(sc<1?.7:1));k++){
        const px=cx+(R()-.5)*2*sp,py=cy+(R()-.5)*1.6*sp-sp*.15,col=cols[Math.floor(R()*cols.length)],f=.72+R()*.5+((cy-py)/160);
        x.save();x.translate(px,py);
        if(kind==='magnolia'){ // Tulpenförmige Blüten: außen lila, innen hell
          const rr=7+R()*4,ang=(R()-.5)*.9;x.rotate(ang);
          x.fillStyle='rgba(60,20,70,.2)';x.beginPath();x.ellipse(0,rr*.5,rr*.9,rr*.4,0,0,7);x.fill();
          for(const sx2 of[-1,0,1]){const g=x.createLinearGradient(0,-rr*1.5,0,rr*.4);g.addColorStop(0,'rgb(255,'+(225+R()*20|0)+',246)');g.addColorStop(.55,'rgb('+Math.min(255,col[0]*f|0)+','+Math.min(255,col[1]*f|0)+','+Math.min(255,col[2]*f|0)+')');g.addColorStop(1,'rgb(120,40,130)');
            x.fillStyle=g;x.beginPath();x.moveTo(sx2*rr*.55,rr*.45);x.bezierCurveTo(sx2*rr*1.25,-rr*.2,sx2*rr*.9,-rr*1.5,sx2*rr*.25,-rr*1.6);x.bezierCurveTo(-sx2*rr*.1,-rr*1.2,-sx2*rr*.4,-rr*.3,sx2*rr*.55,rr*.45);x.fill()}
        }else
        if(flowery){const rr=(kind==='jacaranda'?4:5)+R()*3;x.fillStyle=R()<.5?'rgb(255,'+(225+R()*25|0)+','+(236+R()*15|0)+')':'rgb('+Math.min(255,col[0]*f|0)+','+Math.min(255,col[1]*f|0)+','+Math.min(255,col[2]*f|0)+')';
          for(let q=0;q<5;q++){const a=q*1.2566+R()*2;x.beginPath();x.ellipse(Math.cos(a)*rr*.75,Math.sin(a)*rr*.75,rr*.62,rr*.45,a,0,7);x.fill()}x.fillStyle='#f4c24a';x.beginPath();x.arc(0,0,rr*.26,0,7);x.fill()}
        else{x.rotate(R()*6.28);x.fillStyle='rgb('+Math.min(255,col[0]*f|0)+','+Math.min(255,col[1]*f|0)+','+Math.min(255,col[2]*f|0)+')';
          if(kind==='autumn')drawMaple(x,9+R()*6);else drawLeaf(x,11+R()*6)}
        x.restore();
      }
      if(kind==='shidare'){for(let s2=0;s2<3;s2++){const sx0=cx+(R()-.5)*38,len=4+Math.floor(R()*5);for(let j=0;j<len;j++){const px=sx0+Math.sin(j*.9+s2)*3,py=cy+8+j*11,rr=Math.max(2.5,6.5-j*.35);
        x.fillStyle=R()<.6?'rgb(255,248,252)':'rgb(252,214,230)';for(let q=0;q<5;q++){const a=q*1.2566+R()*2;x.beginPath();x.ellipse(px+Math.cos(a)*rr*.75,py+Math.sin(a)*rr*.75,rr*.6,rr*.45,a,0,7);x.fill()}x.fillStyle='#d6397a';x.beginPath();x.arc(px,py,rr*.32,0,7);x.fill()}}}
    }
  }
  if(kind==='orange'){for(let i=0;i<34;i++){const px=200+(R()-.5)*300,py=200+(R()-.5)*200,rr=5+R()*2.5,g=x.createRadialGradient(px-rr*.3,py-rr*.3,1,px,py,rr);g.addColorStop(0,'#ffbe4a');g.addColorStop(1,'#e8730f');x.fillStyle=g;x.beginPath();x.arc(px,py,rr,0,7);x.fill()}}
  return c;
}
function buildTreeLegacy(kind,cols,seed){
  if(kind==='xmas')return buildXmas(seed);
  const c=document.createElement('canvas');c.width=300;c.height=440;const x=c.getContext('2d'),R=i=>hsh(seed*977+i);
  if(kind==='palm'){
    x.strokeStyle='#6b4f36';x.lineCap='round';x.lineWidth=18;x.beginPath();x.moveTo(150,440);x.quadraticCurveTo(180,300,140,150);x.stroke();
    x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=2;for(let i=0;i<22;i++){const t=i/22,px=150+30*Math.sin(t*2.2)-(t*10),py=440-t*290;x.beginPath();x.moveTo(px-9,py);x.lineTo(px+9,py-3);x.stroke()}
    for(let f=0;f<10;f++){const a=-Math.PI*(.02+f*.105)-.1,L=120+R(f)*30,ex=140+Math.cos(a)*L,ey=150+Math.sin(a)*L*.7+L*.35,mx=140+Math.cos(a)*L*.5,my=150+Math.sin(a)*L*.75-10;
      x.strokeStyle=cols[f%cols.length].length===3?'rgb('+cols[f%cols.length]+')':'#2f8a4a';x.lineWidth=3;x.beginPath();x.moveTo(140,150);x.quadraticCurveTo(mx,my,ex,ey);x.stroke();
      x.lineWidth=1.5;for(let k=1;k<22;k++){const t=k/22,px=(1-t)*(1-t)*140+2*t*(1-t)*mx+t*t*ex,py=(1-t)*(1-t)*150+2*t*(1-t)*my+t*t*ey;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.sin(a)*-16*(1-t*.5),py+10*(1-t*.4));x.moveTo(px,py);x.lineTo(px-Math.sin(a)*-16*(1-t*.5),py+10*(1-t*.4));x.stroke()}}
    x.fillStyle='#5a4028';for(let i=0;i<4;i++){x.beginPath();x.arc(132+i*7,160+(i%2)*4,6,0,7);x.fill()}
    return c;
  }
  // Stamm
  const tg=x.createLinearGradient(130,0,170,0);tg.addColorStop(0,'#3a2a1e');tg.addColorStop(.4,'#6e5238');tg.addColorStop(1,'#2e2018');x.fillStyle=tg;
  x.beginPath();x.moveTo(138,440);x.lineTo(146,270);x.lineTo(154,270);x.lineTo(166,440);x.closePath();x.fill();
  x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=1.2;for(let i=0;i<10;i++){x.beginPath();x.moveTo(140+i*2.5,440);x.lineTo(147+i*.9,280);x.stroke()}
  x.strokeStyle='#4a3626';x.lineWidth=8;x.beginPath();x.moveTo(150,300);x.lineTo(110,230);x.moveTo(150,300);x.lineTo(195,225);x.stroke();
  // Laub: viele Blätter in 3 Schichten
  const NL=kind==='sakura'?430:kind==='summer'?450:kind==='autumn'?270:340,pts=[];for(let i=0;i<NL;i++){if(kind==='autumn'&&R(i+55)>.8)continue;const a=R(i)*6.283,r=Math.sqrt(R(i+400));pts.push([150+Math.cos(a)*r*(kind==='sakura'?138:125),165+Math.sin(a)*r*(kind==='sakura'?98:105),(kind==='sakura'?5:6)+R(i+900)*(kind==='autumn'?14:11),i])}
  pts.sort((p,q)=>q[1]-p[1]);
  for(const[px,py,r,i]of pts){
    const lightK=1.15-(py-60)/260*.65,col=cols[i%cols.length];
    x.fillStyle='rgba('+(col[0]*lightK*.55|0)+','+(col[1]*lightK*.55|0)+','+(col[2]*lightK*.55|0)+',1)';x.beginPath();x.arc(px+1.5,py+2.5,r,0,7);x.fill();
    x.fillStyle='rgba('+Math.min(255,col[0]*lightK|0)+','+Math.min(255,col[1]*lightK|0)+','+Math.min(255,col[2]*lightK|0)+',1)';x.beginPath();x.arc(px,py,r*.92,0,7);x.fill();
    if(R(i+77)<.35){x.fillStyle='rgba(255,255,255,.14)';x.beginPath();x.arc(px-r*.25,py-r*.3,r*.4,0,7);x.fill()}
  }
  if(kind==='blossom'){x.fillStyle='rgba(255,236,242,.7)';for(let i=0;i<90;i++){x.beginPath();x.arc(150+(R(i+1300)-.5)*250,165+(R(i+1500)-.5)*200,2+R(i)*2.5,0,7);x.fill()}}
  if(kind==='sakura'){for(let i=0;i<170;i++){const bx=150+(R(i+1300)-.5)*270,by=165+(R(i+1500)-.5)*190,rr=3+R(i)*3.2;x.fillStyle=R(i+9)<.5?'rgba(255,240,246,.9)':'rgba(255,196,218,.9)';for(let k=0;k<5;k++){const a=k*1.2566+R(i)*3;x.beginPath();x.arc(bx+Math.cos(a)*rr*.7,by+Math.sin(a)*rr*.7,rr*.62,0,7);x.fill()}x.fillStyle='#f6c85a';x.beginPath();x.arc(bx,by,rr*.28,0,7);x.fill()}}
  return c;
}
function drawTree(side,z,seed){
  if(!M.tree||z<1||z>55)return;
  const img=TREEIMG[seed&1];if(!img)return;
  const s=focal/z,h=3.6*s,w=h*img.width/img.height,X=PX(side*2.1,z),Yg=PY(0,z),sw=Math.sin(tNow*1.2+seed)*.012;
  ctx.globalAlpha=clamp(1-(z-28)/30,.35,1);ctx.save();ctx.translate(X,Yg);ctx.transform(side,0,sw*side,1,0,0);
  ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(.2*s,0,.9*s,.12*s,0,0,7);ctx.fill();
  ctx.drawImage(img,-w/2,-h,w,h);ctx.restore();ctx.globalAlpha=1;
  if(img.lights&&z<30){for(let i=0;i<img.lights.length;i+=3){const L=img.lights[i],a=.35+.65*Math.abs(Math.sin(tNow*2.4+i*1.3));glow(X+((L[0]/img.width)-.5)*w*side,Yg-h+(L[1]/img.height)*h,.2*s,L[2],a*.55)}}
  if(G&&z<30&&(M.tree==='autumn'||M.tree==='sakura')&&Math.random()<.05)G.part.push(leafParticle(X+(Math.random()-.5)*w*.5,Yg-h*(.45+Math.random()*.35),M.tree));
}
function drawXmas(side,z,seed){
  const img=PROPIMG.xmas;if(!img||z<1||z>60)return;
  const s=focal/z,h=3.7*s,w=h*img.width/img.height,X=PX(side*2.35,z),Yg=PY(0,z);
  ctx.globalAlpha=clamp(1-(z-34)/24,.3,1);ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(X+.2*s,Yg,1.1*s,.14*s,0,0,7);ctx.fill();
  ctx.drawImage(img,X-w/2,Yg-h,w,h);ctx.globalAlpha=1;
  if(img.lights&&z<34){for(let i=0;i<img.lights.length;i+=2){const L=img.lights[i],a=.35+.65*Math.abs(Math.sin(tNow*2.4+i*1.3));glow(X+((L[0]/img.width)-.5)*w,Yg-h+(L[1]/img.height)*h,.2*s,L[2],a*.6)}}
}
function leafParticle(x,y,kind){const cols=M.treeCols;return{leaf:true,kind,x,y,vx:rnd(-5,5),vy:rnd(14,26),g:0,life:7,max:7,c:'rgb('+cols[Math.floor(Math.random()*cols.length)]+')',s:rnd(5,10),ph:rnd(0,6.28),rot:rnd(0,6.28)}}
function leafShape(sz){drawMaple(ctx,sz)}
/* ---------- Deko-Requisiten (Blumen, Schneemann, Kürbis) ---------- */
function rrcP(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();x.fill()}
function orchidFlower(x,cx,cy,sz,c1,c2){
  x.save();x.translate(cx,cy);
  const pet=(a,rx,ry)=>{x.save();x.rotate(a);const g=x.createRadialGradient(0,-ry*.5,1,0,-ry*.9,ry*1.1);g.addColorStop(0,'#ffffff');g.addColorStop(.5,c1);g.addColorStop(1,c2);x.fillStyle=g;x.beginPath();x.ellipse(0,-ry*.9,rx,ry,0,0,7);x.fill();x.restore()};
  pet(-2.2,sz*.24,sz*.42);pet(2.2,sz*.24,sz*.42);pet(-1.1,sz*.34,sz*.55);pet(1.1,sz*.34,sz*.55);pet(0,sz*.24,sz*.5);
  x.fillStyle=c2;x.beginPath();x.ellipse(0,sz*.1,sz*.2,sz*.27,0,0,7);x.fill();x.fillStyle='#fff3a8';x.beginPath();x.ellipse(0,sz*.02,sz*.07,sz*.09,0,0,7);x.fill();
  x.restore();
}
const BIGSHOP=k=>k==='teahouse'||k==='pizzeria'||k==='trattoria'||k==='taberna'||k==='conv'||k==='chicken'||k==='cafeparis'||k==='boulangerie';
function buildProp(kind){
  let animal=false;const big=BIGSHOP(kind),c=document.createElement('canvas');animal=['giraffe','elephant','zebra','lion','rhino','springbok','meerkat'].includes(kind);c.width=big?390:animal?260:170;c.height=big?230:animal?270:210;const x=c.getContext('2d'),R=i=>hsh(kind.length*131+i);
  const leaf=(cx,cy,len,a,col)=>{x.save();x.translate(cx,cy);x.rotate(a);x.fillStyle=col;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(len*.3,-len*.25,len,0);x.quadraticCurveTo(len*.3,len*.25,0,0);x.fill();x.restore()};
  const ell=(cx,cy,rx,ry,c1,c2,rot)=>{const g=x.createRadialGradient(cx-rx*.3,cy-ry*.4,Math.min(rx,ry)*.1,cx,cy,Math.max(rx,ry));g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.beginPath();x.ellipse(cx,cy,rx,ry,rot||0,0,7);x.fill()};
  const lg=(x0,y0,x1,y1,w,col)=>{x.strokeStyle=col;x.lineWidth=w;x.lineCap='round';x.beginPath();x.moveTo(x0,y0);x.lineTo(x1,y1);x.stroke()};
  if(animal){
    x.fillStyle='rgba(0,0,0,.22)';x.beginPath();x.ellipse(130,262,86,7,0,0,7);x.fill();
    if(kind==='giraffe'){
      for(const[lx,hh2]of[[78,0],[96,3],[146,0],[164,3]]){lg(lx,176,lx+(hh2?3:-2),256,9,'#d9a548');lg(lx+(hh2?3:-2),250,lx+(hh2?3:-2),258,10,'#3a2a1a')}
      ell(122,150,52,30,'#ecbc5a','#b8802c');x.fillStyle='#e0ac4c';x.beginPath();x.moveTo(150,138);x.lineTo(176,42);x.lineTo(194,46);x.lineTo(176,150);x.closePath();x.fill();
      ell(196,40,20,11,'#ecbc5a','#b8802c',.35);x.fillStyle='#d9a548';x.beginPath();x.ellipse(180,38,5,9,-.5,0,7);x.fill();
      x.strokeStyle='#5a3a18';x.lineWidth=2.4;x.beginPath();x.moveTo(190,28);x.lineTo(188,14);x.moveTo(198,28);x.lineTo(202,14);x.stroke();x.fillStyle='#5a3a18';x.beginPath();x.arc(188,13,3,0,7);x.arc(202,13,3,0,7);x.fill();
      x.fillStyle='#1a1008';x.beginPath();x.arc(202,38,2.2,0,7);x.fill();x.strokeStyle='#6a4a1a';x.lineWidth=3;x.beginPath();x.moveTo(178,46);x.lineTo(160,138);x.stroke();
      x.globalCompositeOperation='source-atop';for(let i=0;i<34;i++){const sx=84+R(i)*120,sy=24+R(i+40)*150;x.fillStyle='rgba(120,70,20,.75)';x.beginPath();x.moveTo(sx,sy);for(let k=0;k<6;k++){const a=k*1.047+R(i+k),r=4+R(i+9+k)*4;x.lineTo(sx+Math.cos(a)*r,sy+Math.sin(a)*r)}x.closePath();x.fill()}x.globalCompositeOperation='source-over';
      x.strokeStyle='#8a5a22';x.lineWidth=2.5;x.beginPath();x.moveTo(72,146);x.quadraticCurveTo(58,170,64,198);x.stroke();
    }else if(kind==='elephant'){
      for(const lx of[70,100,150,180]){x.fillStyle='#6e6e78';rrcP(x,lx-13,170,26,84,8);x.fillStyle='#d8d0c0';for(let k=0;k<3;k++){x.beginPath();x.ellipse(lx-8+k*8,254,3,2.4,0,0,7);x.fill()}}
      ell(124,150,70,56,'#a2a2ac','#5c5c66');ell(198,124,36,34,'#a8a8b2','#62626c');ell(170,128,24,40,'#8a8a94','#52525c',.1);
      x.strokeStyle='#8a8a94';x.lineWidth=17;x.lineCap='round';x.beginPath();x.moveTo(222,134);x.quadraticCurveTo(236,190,222,226);x.quadraticCurveTo(216,236,226,238);x.stroke();x.strokeStyle='rgba(0,0,0,.18)';x.lineWidth=1.5;for(let k=0;k<9;k++){x.beginPath();x.moveTo(214,150+k*8);x.lineTo(232,152+k*8);x.stroke()}
      x.strokeStyle='#f4eedc';x.lineWidth=6;x.beginPath();x.moveTo(214,148);x.quadraticCurveTo(236,164,242,150);x.stroke();
      x.fillStyle='#14140f';x.beginPath();x.arc(212,116,2.6,0,7);x.fill();x.strokeStyle='#6a6a74';x.lineWidth=4;x.beginPath();x.moveTo(58,138);x.quadraticCurveTo(48,170,56,196);x.stroke();
    }else if(kind==='zebra'){
      for(const[lx,sh2]of[[88,0],[104,3],[160,0],[176,3]]){lg(lx,168,lx+sh2,252,9,'#f4f4f0');lg(lx+sh2,246,lx+sh2,255,10,'#222')}
      ell(130,152,56,32,'#ffffff','#d8d8d2');x.fillStyle='#f4f4f0';x.beginPath();x.moveTo(168,138);x.lineTo(196,86);x.lineTo(214,96);x.lineTo(190,148);x.closePath();x.fill();ell(212,98,22,12,'#ffffff','#d8d8d2',.5);
      x.fillStyle='#f4f4f0';x.beginPath();x.moveTo(200,86);x.lineTo(196,68);x.lineTo(210,82);x.closePath();x.fill();
      x.globalCompositeOperation='source-atop';x.strokeStyle='#16161a';x.lineCap='round';for(let i=0;i<22;i++){x.lineWidth=4+R(i)*3;x.beginPath();x.moveTo(78+i*6.8,110+R(i+30)*8);x.quadraticCurveTo(92+i*6.8,150,70+i*6.8,208);x.stroke()}for(let i=0;i<9;i++){x.lineWidth=4;x.beginPath();x.moveTo(176+i*4.6,138-i*4.2);x.lineTo(196+i*4.6,106-i*4.2+10);x.stroke()}x.globalCompositeOperation='source-over';
      x.fillStyle='#16161a';x.beginPath();x.moveTo(176,92);x.quadraticCurveTo(190,72,206,70);x.lineTo(204,86);x.quadraticCurveTo(190,88,184,104);x.closePath();x.fill();x.beginPath();x.arc(218,96,2.2,0,7);x.fill();x.strokeStyle='#16161a';x.lineWidth=3;x.beginPath();x.moveTo(78,146);x.quadraticCurveTo(62,170,68,194);x.stroke();
    }else if(kind==='lion'){
      for(const[lx,sh2]of[[92,0],[110,3],[160,0],[176,3]]){lg(lx,200,lx+sh2,256,12,'#c8903f');x.fillStyle='#b07a2c';x.beginPath();x.ellipse(lx+sh2,255,9,4,0,0,7);x.fill()}
      ell(130,190,62,30,'#dcae62','#a8702a');x.strokeStyle='#b07a2c';x.lineWidth=5;x.beginPath();x.moveTo(70,186);x.quadraticCurveTo(46,196,50,234);x.stroke();x.fillStyle='#4a2c10';x.beginPath();x.ellipse(50,238,6,9,0,0,7);x.fill();
      ell(186,170,44,42,'#8a5a22','#3e2208');ell(194,176,24,22,'#e6bc70','#b8803a');
      x.fillStyle='#8a5a22';x.beginPath();x.arc(172,138,8,0,7);x.arc(204,138,8,0,7);x.fill();x.fillStyle='#e8a8a0';x.beginPath();x.arc(172,138,4,0,7);x.arc(204,138,4,0,7);x.fill();
      x.fillStyle='#1a1008';x.beginPath();x.arc(186,172,2.4,0,7);x.arc(204,172,2.4,0,7);x.fill();x.fillStyle='#3a2a2a';x.beginPath();x.moveTo(190,182);x.lineTo(200,182);x.lineTo(195,188);x.closePath();x.fill();x.strokeStyle='#3a2a2a';x.lineWidth=1.4;x.beginPath();x.moveTo(195,188);x.lineTo(195,194);x.moveTo(188,194);x.quadraticCurveTo(195,198,202,194);x.stroke();
    }else if(kind==='rhino'){
      for(const lx of[84,112,156,184]){x.fillStyle='#6a6a74';rrcP(x,lx-14,184,28,70,8)}
      ell(130,170,70,44,'#9494a0','#54545e');ell(200,176,36,26,'#9a9aa6','#5a5a64',.15);x.fillStyle='#8a8a96';x.beginPath();x.ellipse(176,148,8,12,-.3,0,7);x.fill();
      x.fillStyle='#e8dcc4';x.beginPath();x.moveTo(206,160);x.quadraticCurveTo(222,142,234,122);x.quadraticCurveTo(232,150,220,168);x.closePath();x.fill();x.beginPath();x.moveTo(190,160);x.quadraticCurveTo(196,148,202,140);x.quadraticCurveTo(204,152,198,166);x.closePath();x.fill();
      x.fillStyle='#14140f';x.beginPath();x.arc(196,168,2.4,0,7);x.fill();x.strokeStyle='rgba(0,0,0,.2)';x.lineWidth=1.5;x.beginPath();x.moveTo(150,130);x.quadraticCurveTo(166,170,150,206);x.moveTo(100,134);x.quadraticCurveTo(114,160,98,196);x.stroke();x.strokeStyle='#6a6a74';x.lineWidth=4;x.beginPath();x.moveTo(62,156);x.quadraticCurveTo(52,180,58,206);x.stroke();
    }else if(kind==='springbok'){
      for(const[lx,sh2]of[[94,0],[108,3],[152,0],[166,3]]){lg(lx,170,lx+sh2,252,6,'#d6a05c');lg(lx+sh2,246,lx+sh2,255,7,'#3a2a1a')}
      ell(130,156,50,22,'#dcaa66','#a87030');x.fillStyle='#fff';x.beginPath();x.ellipse(130,172,44,9,0,0,Math.PI);x.fill();x.strokeStyle='#6a3a14';x.lineWidth=5;x.beginPath();x.moveTo(90,160);x.lineTo(170,160);x.stroke();
      x.fillStyle='#dcaa66';x.beginPath();x.moveTo(166,146);x.lineTo(190,98);x.lineTo(204,104);x.lineTo(182,154);x.closePath();x.fill();ell(204,98,15,8,'#e6b878','#b07a38',.4);x.fillStyle='#fff';x.beginPath();x.ellipse(206,100,9,3.2,.4,0,7);x.fill();
      x.strokeStyle='#3a2a1a';x.lineWidth=3;x.beginPath();x.moveTo(198,92);x.quadraticCurveTo(190,68,200,52);x.moveTo(206,92);x.quadraticCurveTo(212,70,204,52);x.stroke();x.fillStyle='#14100c';x.beginPath();x.arc(210,98,2,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.ellipse(80,148,10,14,0,0,7);x.fill();
    }else if(kind==='meerkat'){
      for(const[mx,my,sc]of[[70,246,1],[130,250,1.2],[190,244,.9]]){x.save();x.translate(mx,my);x.scale(sc,sc);x.fillStyle='#b08a5a';x.beginPath();x.ellipse(0,-34,16,38,0,0,7);x.fill();x.fillStyle='#e6d2a8';x.beginPath();x.ellipse(0,-30,10,26,0,0,7);x.fill();x.fillStyle='#b08a5a';x.beginPath();x.ellipse(0,-74,12,13,0,0,7);x.fill();
        x.fillStyle='#d8bd8a';x.beginPath();x.ellipse(0,-70,8,9,0,0,7);x.fill();x.fillStyle='#2a1c10';x.beginPath();x.ellipse(-5,-76,4,5,0,0,7);x.ellipse(5,-76,4,5,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(-5,-77,1.2,0,7);x.arc(5,-77,1.2,0,7);x.fill();x.fillStyle='#14100c';x.beginPath();x.arc(0,-66,2,0,7);x.fill();
        x.strokeStyle='#8a6a40';x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(-12,-54);x.lineTo(-17,-40);x.moveTo(12,-54);x.lineTo(17,-40);x.stroke();x.beginPath();x.moveTo(-5,0);x.lineTo(-7,10);x.moveTo(5,0);x.lineTo(7,10);x.stroke();x.restore()}
    }
    return c;
  }
  if(kind==='pizzeria'||kind==='trattoria'){
    const pz=kind==='pizzeria',aw=pz?['#2e9a4a','#ffffff','#d8362a']:['#d8362a','#ffffff'];
    x.fillStyle='rgba(0,0,0,.18)';x.beginPath();x.ellipse(190,226,185,6,0,0,7);x.fill();
    const wl=x.createLinearGradient(0,40,0,210);wl.addColorStop(0,'#f1d9a8');wl.addColorStop(1,'#d8b87c');x.fillStyle=wl;x.fillRect(12,36,236,176);
    x.strokeStyle='rgba(120,80,40,.22)';x.lineWidth=1;for(let r=0;r<9;r++){x.beginPath();x.moveTo(12,50+r*18);x.lineTo(248,50+r*18);x.stroke();for(let k=0;k<8;k++){x.beginPath();x.moveTo(12+k*30+(r%2)*15,50+r*18);x.lineTo(12+k*30+(r%2)*15,68+r*18);x.stroke()}}
    x.fillStyle='#b8532e';x.fillRect(4,22,252,18);x.strokeStyle='rgba(60,20,10,.35)';for(let k=0;k<28;k++){x.beginPath();x.moveTo(4+k*9,22);x.lineTo(4+k*9,40);x.stroke()}x.fillStyle='#e8c9a0';x.fillRect(4,38,252,5);
    x.fillStyle=pz?'#1c4a2c':'#5a1c24';rrcP(x,38,48,184,34,4);x.strokeStyle='#e8c14a';x.lineWidth=2;x.strokeRect(41,51,178,28);
    x.fillStyle='#f4d46a';x.font='700 22px Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillText(pz?'PIZZERIA':'TRATTORIA',130,66);
    for(let k=0;k<13;k++){x.fillStyle=aw[k%aw.length];x.beginPath();x.moveTo(8+k*19.3,86);x.lineTo(27.3+k*19.3,86);x.lineTo(27.3+k*19.3,104);x.quadraticCurveTo(17.6+k*19.3,114,8+k*19.3,104);x.closePath();x.fill()}
    x.fillStyle='rgba(0,0,0,.18)';x.fillRect(8,86,250,4);
    // Tür
    x.fillStyle='#4a2c18';x.beginPath();x.moveTo(30,212);x.lineTo(30,140);x.arc(52,140,22,Math.PI,0);x.lineTo(74,212);x.closePath();x.fill();x.fillStyle='#e8c14a';x.beginPath();x.arc(66,176,2.5,0,7);x.fill();x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=1.5;x.beginPath();x.moveTo(52,118);x.lineTo(52,212);x.stroke();
    // Schaufenster mit Leuchten
    x.fillStyle='#3a2414';x.fillRect(100,122,134,70);const gl=x.createLinearGradient(0,126,0,190);gl.addColorStop(0,'#ffcf7a');gl.addColorStop(1,'#d6742a');x.fillStyle=gl;x.fillRect(104,126,126,62);
    if(pz){ // Holzofen mit Pizzen
      x.fillStyle='#7a3a22';x.beginPath();x.arc(140,186,30,Math.PI,0);x.fill();x.fillStyle='#14100c';x.beginPath();x.arc(140,186,14,Math.PI,0);x.fill();const fg=x.createRadialGradient(140,184,1,140,184,14);fg.addColorStop(0,'#fff0a0');fg.addColorStop(.5,'#ff8a2a');fg.addColorStop(1,'rgba(200,40,10,0)');x.fillStyle=fg;x.fillRect(124,168,32,18);
      for(let i=0;i<3;i++){const px=188+((i%2)*0),py=138+i*16;x.fillStyle='#e0a455';x.beginPath();x.ellipse(196,py+4,26,6,0,0,7);x.fill();x.fillStyle='#d8362a';x.beginPath();x.ellipse(196,py+3,21,4.6,0,0,7);x.fill();x.fillStyle='#fffaf0';for(let k=0;k<4;k++){x.beginPath();x.ellipse(184+k*8,py+3,3.2,1.6,0,0,7);x.fill()}x.fillStyle='#2f9a3a';x.fillRect(190,py+2,3,1.6);x.fillRect(204,py+3,3,1.6)}
    }else{ // Teller, Chili, Knoblauch, Wein
      for(let i=0;i<3;i++){const px=130+i*34;x.fillStyle='#f6f2ea';x.beginPath();x.ellipse(px,176,15,5,0,0,7);x.fill();x.fillStyle='#d8362a';x.beginPath();x.ellipse(px,174,10,3,0,0,7);x.fill();x.strokeStyle='#f3cf62';x.lineWidth=1.6;for(let k=0;k<5;k++){x.beginPath();x.arc(px,172,3+k*1.4,k,k+2);x.stroke()}x.fillStyle='#8a4a2a';x.beginPath();x.arc(px-3,170,3.2,0,7);x.arc(px+4,171,3.2,0,7);x.fill()}
      x.strokeStyle='#3a8a3a';x.lineWidth=2;x.beginPath();x.moveTo(110,126);x.lineTo(110,134);x.stroke();for(let k=0;k<5;k++){x.fillStyle='#fff';x.beginPath();x.ellipse(108+k*4,138,3,4,0,0,7);x.fill()}for(let k=0;k<4;k++){x.fillStyle='#d8362a';x.beginPath();x.ellipse(176+k*8,134,2.5,7,.2,0,7);x.fill()}
      for(let k=0;k<3;k++){x.fillStyle='#3a1020';x.fillRect(212+k*5,150,4,24)}
    }
    x.fillStyle='rgba(255,255,255,.25)';x.beginPath();x.moveTo(104,126);x.lineTo(150,126);x.lineTo(104,170);x.closePath();x.fill();
    x.fillStyle='#3a2414';x.fillRect(96,190,142,8);
    // Tafel A-Ständer
    x.fillStyle='#2a2a30';rrcP(x,196,150,52,54,3);x.fillStyle='#f4f0e6';x.font='700 9px Arial,sans-serif';x.fillText(pz?'PIZZA':'SPAGHETTI',222,162);x.fillText(pz?'MARGHERITA':'& POLPETTE',222,174);x.fillStyle='#e8c14a';x.fillRect(206,180,32,2);x.fillText('€ 7,50',222,192);
    // Sitzgruppe vor dem Laden: zwei Gäste essen italienische Gerichte
    {const tx=325;
      for(const[cx,flip]of[[284,1],[366,-1]]){x.fillStyle='#6a4a2a';x.fillRect(cx-16,166,32,5);x.fillRect(cx-14,171,4,40);x.fillRect(cx+10,171,4,40);x.fillStyle='#8a5a30';x.fillRect(cx-16,118,5,50)}
      x.fillStyle='rgba(0,0,0,.18)';x.beginPath();x.ellipse(tx,212,48,7,0,0,7);x.fill();
      x.fillStyle='#6a4524';x.fillRect(tx-3,166,6,46);x.fillRect(tx-22,208,44,4);
      x.fillStyle='#fffaf0';x.beginPath();x.ellipse(tx,164,50,12,0,0,7);x.fill();for(let i=0;i<9;i++){x.fillStyle=(i%2)?(pz?'#2e9a4a':'#d8362a'):'#fff';x.beginPath();x.ellipse(tx-44+i*11,170+(i%2),5.5,2.6,0,0,7);x.fill()}
      if(pz){x.fillStyle='#a8723a';x.beginPath();x.ellipse(tx-14,160,22,6.5,0,0,7);x.fill();x.fillStyle='#d8362a';x.beginPath();x.ellipse(tx-14,159,18,5,0,0,7);x.fill();x.fillStyle='#fffaf0';for(let k=0;k<4;k++){x.beginPath();x.ellipse(tx-24+k*7,159,2.8,1.4,0,0,7);x.fill()}x.fillStyle='#2f9a3a';x.fillRect(tx-16,158,3,1.5);x.fillRect(tx-6,159,3,1.5);
        x.fillStyle='rgba(200,60,80,.85)';x.beginPath();x.moveTo(tx+20,142);x.lineTo(tx+30,142);x.lineTo(tx+28,160);x.lineTo(tx+22,160);x.closePath();x.fill()}
      else{for(const px of[tx-22,tx+16]){x.fillStyle='#f6f2ea';x.beginPath();x.ellipse(px,160,15,5,0,0,7);x.fill();x.fillStyle='#d8362a';x.beginPath();x.ellipse(px,159,10,3,0,0,7);x.fill();x.strokeStyle='#f3cf62';x.lineWidth=1.5;for(let k=0;k<5;k++){x.beginPath();x.arc(px,158,2.4+k*1.3,k,k+2);x.stroke()}x.fillStyle='#8a4a2a';x.beginPath();x.arc(px-3,156,3,0,7);x.arc(px+4,157,3,0,7);x.fill()}
        x.fillStyle='rgba(180,30,50,.85)';x.beginPath();x.moveTo(tx-2,142);x.lineTo(tx+6,142);x.lineTo(tx+5,160);x.lineTo(tx-1,160);x.closePath();x.fill()}
      const gu=[SUMMER_PEDS[0],SUMMER_PEDS[1]];[[284,0],[366,1]].forEach(([cx,gi])=>{x.save();x.translate(cx,212);x.scale(gi?-1:1,1);paintHuman(x,52,gu[gi],{sit:true,ph:0,t:0,air:false});x.restore()});
    }
    // Blumenkübel
    for(const px of[86]){x.fillStyle='#b8744a';x.fillRect(px-8,198,16,14);x.fillStyle='#3f8a46';x.beginPath();x.arc(px,194,11,0,7);x.fill();x.fillStyle='#e63946';for(let k=0;k<5;k++){x.beginPath();x.arc(px-6+k*3,192+(k%2)*3,2,0,7);x.fill()}}
  }else if(kind==='taberna'){
    x.fillStyle='rgba(0,0,0,.18)';x.beginPath();x.ellipse(190,226,185,6,0,0,7);x.fill();
    const wl=x.createLinearGradient(0,40,0,210);wl.addColorStop(0,'#3ec6c8');wl.addColorStop(1,'#2a9ea4');x.fillStyle=wl;x.fillRect(12,36,236,176);
    x.fillStyle='#e8ca8a';x.fillRect(12,150,236,62);x.strokeStyle='rgba(120,60,30,.25)';for(let k=0;k<8;k++){x.beginPath();x.moveTo(12+k*30,150);x.lineTo(12+k*30,212);x.stroke()}
    x.fillStyle='#d85a2e';x.fillRect(4,22,252,18);x.strokeStyle='rgba(60,20,10,.35)';for(let k=0;k<28;k++){x.beginPath();x.moveTo(4+k*9,22);x.lineTo(4+k*9,40);x.stroke()}
    x.fillStyle='#c0286a';rrcP(x,38,48,184,34,4);x.strokeStyle='#ffd23f';x.lineWidth=2;x.strokeRect(41,51,178,28);x.fillStyle='#ffe066';x.font='700 22px Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillText('TABERNA',130,66);
    for(let k=0;k<13;k++){x.fillStyle=k%2?'#ff9a1f':'#c0286a';x.beginPath();x.moveTo(8+k*19.3,86);x.lineTo(27.3+k*19.3,86);x.lineTo(27.3+k*19.3,104);x.quadraticCurveTo(17.6+k*19.3,114,8+k*19.3,104);x.closePath();x.fill()}
    for(let k=0;k<12;k++){x.fillStyle=['#ff4d9a','#ffd23f','#7c4dff','#2ec4b6','#ff6f3c'][k%5];x.beginPath();x.moveTo(12+k*20,24);x.lineTo(28+k*20,24);x.lineTo(20+k*20,36);x.closePath();x.fill()}
    x.fillStyle='#4a2c18';x.beginPath();x.moveTo(30,212);x.lineTo(30,140);x.arc(52,140,22,Math.PI,0);x.lineTo(74,212);x.closePath();x.fill();x.fillStyle='#e8c14a';x.beginPath();x.arc(66,176,2.5,0,7);x.fill();
    x.fillStyle='#3a2414';x.fillRect(100,122,134,70);const gl=x.createLinearGradient(0,126,0,190);gl.addColorStop(0,'#ffcf7a');gl.addColorStop(1,'#d6742a');x.fillStyle=gl;x.fillRect(104,126,126,62);
    x.fillStyle='#e8c14a';x.beginPath();x.ellipse(140,178,26,9,0,0,7);x.fill();x.fillStyle='#d8362a';x.beginPath();x.ellipse(140,177,20,6,0,0,7);x.fill();x.fillStyle='#f6d96a';x.beginPath();x.ellipse(140,174,18,5,0,0,7);x.fill();x.fillStyle='#f08a5a';for(let k=0;k<4;k++){x.beginPath();x.ellipse(128+k*8,174,3,1.8,0,0,7);x.fill()}
    for(let k=0;k<3;k++){x.fillStyle='#8a2a1c';x.beginPath();x.ellipse(188+k*14,140,5,12,.15,0,7);x.fill();x.fillStyle='#e8a0a0';x.beginPath();x.ellipse(188+k*14,150,3,3,0,0,7);x.fill()}
    x.fillStyle='rgba(180,30,50,.85)';x.beginPath();x.moveTo(200,160);x.lineTo(222,160);x.lineTo(218,186);x.lineTo(204,186);x.closePath();x.fill();
    x.fillStyle='#2a2a30';rrcP(x,196,150,52,54,3);x.fillStyle='#f4f0e6';x.font='700 9px Arial,sans-serif';x.fillText('PAELLA',222,162);x.fillText('SANGRIA',222,174);x.fillStyle='#ffb02e';x.fillRect(206,180,32,2);x.fillText('TAPAS',222,192);
    x.fillStyle='#fff';x.beginPath();x.ellipse(70,98,0,0,0,0,7);x.fill();
    {const tx=325;for(const cx of[284,366]){x.fillStyle='#6a4a2a';x.fillRect(cx-16,166,32,5);x.fillRect(cx-14,171,4,40);x.fillRect(cx+10,171,4,40);x.fillStyle='#8a5a30';x.fillRect(cx-16,118,5,50)}
      x.fillStyle='rgba(0,0,0,.18)';x.beginPath();x.ellipse(tx,212,48,7,0,0,7);x.fill();x.fillStyle='#6a4524';x.fillRect(tx-3,166,6,46);x.fillRect(tx-22,208,44,4);
      x.fillStyle='#fffaf0';x.beginPath();x.ellipse(tx,164,50,12,0,0,7);x.fill();for(let i=0;i<9;i++){x.fillStyle=(i%2)?'#ff9a1f':'#c0286a';x.beginPath();x.ellipse(tx-44+i*11,170+(i%2),5.5,2.6,0,0,7);x.fill()}
      x.fillStyle='#3a3a40';x.beginPath();x.ellipse(tx-8,160,24,7,0,0,7);x.fill();x.fillStyle='#f6d96a';x.beginPath();x.ellipse(tx-8,159,20,5,0,0,7);x.fill();x.fillStyle='#d8362a';for(let k=0;k<6;k++){x.fillRect(tx-22+k*6,158,3,1.6)}x.fillStyle='#f08a5a';for(let k=0;k<3;k++){x.beginPath();x.ellipse(tx-16+k*8,159,3,1.8,0,0,7);x.fill()}
      x.fillStyle='rgba(190,30,60,.88)';x.beginPath();x.moveTo(tx+22,142);x.lineTo(tx+34,142);x.lineTo(tx+32,160);x.lineTo(tx+24,160);x.closePath();x.fill();x.fillStyle='#ffb02e';x.beginPath();x.arc(tx+34,142,5,0,7);x.fill();
      const gu=[MUERTOS_PEDS[1],MUERTOS_PEDS[0]];[[284,0],[366,1]].forEach(([cx,gi])=>{x.save();x.translate(cx,212);x.scale(gi?-1:1,1);paintHuman(x,52,gu[gi],{sit:true,ph:0,t:0,air:false});x.restore()});
    }
  }else if(kind==='phonebox'){ // Rote britische Telefonzelle
    x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(85,206,40,6,0,0,7);x.fill();
    const rg=x.createLinearGradient(50,0,120,0);rg.addColorStop(0,'#8a0f18');rg.addColorStop(.4,'#e0202c');rg.addColorStop(1,'#7a0c14');
    x.fillStyle=rg;x.beginPath();x.moveTo(52,206);x.lineTo(52,52);x.quadraticCurveTo(52,30,85,28);x.quadraticCurveTo(118,30,118,52);x.lineTo(118,206);x.closePath();x.fill();
    x.fillStyle='#f4e8c8';rrcP(x,62,44,46,10,2);x.fillStyle='#8a0f18';x.font='700 7px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('TELEPHONE',85,49);
    x.fillStyle='#ffe9a8';x.beginPath();x.arc(85,36,6,Math.PI,0);x.fill();
    for(let r=0;r<5;r++)for(let c=0;c<3;c++){x.fillStyle='#cfe6f2';x.fillRect(60+c*16,66+r*22,13,19);x.fillStyle='rgba(255,255,255,.45)';x.fillRect(60+c*16,66+r*22,3,19)}
    x.fillStyle='#e8c24a';x.fillRect(52,178,66,5);
  }else if(kind==='dumpling'){ // Dim-Sum-Stand mit Dämpfkörben
    x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(85,206,64,6,0,0,7);x.fill();
    x.fillStyle='#d6283a';x.beginPath();x.moveTo(8,64);x.lineTo(162,64);x.lineTo(146,30);x.lineTo(24,30);x.closePath();x.fill();for(let k=0;k<7;k++){x.fillStyle=k%2?'#ffd23f':'#d6283a';x.fillRect(8+k*22,64,22,10)}
    x.fillStyle='#6a3a1a';x.fillRect(20,64,6,142);x.fillRect(144,64,6,142);x.fillStyle='#b8793a';x.fillRect(20,150,130,56);x.fillStyle='#d9a066';x.fillRect(16,144,138,8);
    for(let b=0;b<3;b++){const bx=44+b*38;for(let l=0;l<3;l++){x.fillStyle=l%2?'#e8c07a':'#d4a458';x.beginPath();x.ellipse(bx,138-l*11,22,7,0,0,7);x.fill();x.fillStyle='rgba(0,0,0,.2)';x.fillRect(bx-22,136-l*11,44,2)}x.fillStyle='#f6e8c8';x.beginPath();x.ellipse(bx,100+6,22,7,0,0,Math.PI);x.fill()}
    x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=3;for(let k=0;k<4;k++){x.beginPath();x.moveTo(52+k*20,100);x.quadraticCurveTo(46+k*20,86,56+k*20,74);x.stroke()}
    x.fillStyle='#fffaf0';rrcP(x,40,78,90,22,4);x.fillStyle='#d6283a';x.font='700 16px "Noto Sans SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('小笼包',85,90);
    for(const lx of[12,158]){glow(lx,56,30,[255,90,60],.4);x.fillStyle='#e0202c';x.beginPath();x.ellipse(lx,56,9,13,0,0,7);x.fill();x.fillStyle='#ffd23f';x.fillRect(lx-4,41,8,3);x.fillRect(lx-4,68,8,3)}
  }else if(kind==='hotdog'){ // New Yorker Hotdog-Wagen
    x.fillStyle='rgba(0,0,0,.22)';x.beginPath();x.ellipse(85,206,58,6,0,0,7);x.fill();
    for(let k=0;k<8;k++){x.fillStyle=k%2?'#ffd23f':'#2a5fc8';x.beginPath();x.moveTo(85,26);x.lineTo(20+k*18.5,70);x.lineTo(38.5+k*18.5,70);x.closePath();x.fill()}
    x.fillStyle='#3a3a40';x.fillRect(83,26,4,140);
    x.fillStyle='#c4c8d0';rrcP(x,22,120,126,56,6);x.fillStyle='#9aa0aa';x.fillRect(22,150,126,4);x.fillStyle='#d6283a';rrcP(x,30,126,64,20,3);x.fillStyle='#fff';x.font='700 12px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('HOT DOGS',62,136);
    for(let k=0;k<3;k++){x.fillStyle='#e8c07a';rrcP(x,104+k*14,118,12,6,3);x.fillStyle='#c4452a';x.fillRect(106+k*14,119,8,3)}
    x.fillStyle='#2a2a30';for(const wx of[44,126]){x.beginPath();x.arc(wx,184,13,0,7);x.fill();x.fillStyle='#8a8f98';x.beginPath();x.arc(wx,184,6,0,7);x.fill();x.fillStyle='#2a2a30'}
  }else if(kind==='subway'){ // U-Bahn-Eingang mit grünen Laternen
    x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(85,206,64,6,0,0,7);x.fill();
    x.fillStyle='#3a3a42';x.beginPath();x.moveTo(24,206);x.lineTo(146,206);x.lineTo(128,150);x.lineTo(42,150);x.closePath();x.fill();
    for(let k=0;k<6;k++){x.fillStyle=k%2?'#4a4a54':'#2a2a32';x.fillRect(44+k*2-0,152+k*8,82-k*4,6)}
    x.strokeStyle='#1f8a4a';x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(30,200);x.lineTo(30,128);x.lineTo(44,112);x.moveTo(140,200);x.lineTo(140,128);x.lineTo(126,112);x.stroke();x.lineWidth=3;x.beginPath();x.moveTo(30,140);x.lineTo(44,124);x.moveTo(140,140);x.lineTo(126,124);x.stroke();
    for(const lx of[30,140]){glow(lx,96,30,[120,255,160],.45);x.fillStyle='#bfffd0';x.beginPath();x.arc(lx,96,11,0,7);x.fill();x.fillStyle='#1f8a4a';x.fillRect(lx-3,106,6,22);x.strokeStyle='#1f8a4a';x.lineWidth=2;x.beginPath();x.arc(lx,96,11,0,7);x.stroke()}
    x.fillStyle='#1f8a4a';rrcP(x,48,60,74,30,5);x.fillStyle='#fff';x.font='700 15px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('SUBWAY',85,75);
  }else if(kind==='macarons'){ // Macaron-Stand
    x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(85,206,62,6,0,0,7);x.fill();
    for(let k=0;k<8;k++){x.fillStyle=k%2?'#ffd0e0':'#ffffff';x.beginPath();x.moveTo(85,24);x.lineTo(20+k*18.5,66);x.lineTo(38.5+k*18.5,66);x.closePath();x.fill()}
    x.fillStyle='#e8a0b8';x.fillRect(22,66,126,6);x.fillStyle='#7a4a5a';x.fillRect(24,66,5,140);x.fillRect(141,66,5,140);
    x.fillStyle='#fff5f8';rrcP(x,28,150,114,56,5);x.fillStyle='#f4a8c0';x.fillRect(28,150,114,6);
    const MC=['#ff9ec4','#b8e8c0','#ffe08a','#c8a8ff','#ffb08a','#8ad8e8','#c4885a'];
    for(let r=0;r<3;r++)for(let c=0;c<5-r;c++){const mx=85+(c-(4-r)/2)*22,my=142-r*17,col=MC[(c*2+r*3)%MC.length];x.fillStyle=col;x.beginPath();x.ellipse(mx,my-4,10,5,0,Math.PI,0);x.fill();x.fillStyle='#fff7ec';x.fillRect(mx-9,my-4,18,3);x.fillStyle=col;x.beginPath();x.ellipse(mx,my-1,10,5,0,0,Math.PI);x.fill()}
    x.fillStyle='#fff';rrcP(x,38,80,94,24,5);x.fillStyle='#d6407a';x.font='700 15px Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillText('Macarons',85,92);
    for(let k=0;k<4;k++){x.fillStyle=MC[k+1];x.beginPath();x.arc(54+k*22,184,8,0,7);x.fill()}
  }else if(kind==='boulangerie'){ // Pariser Bäckerei
    x.fillStyle='rgba(0,0,0,.18)';x.beginPath();x.ellipse(130,226,125,6,0,0,7);x.fill();
    x.fillStyle='#f0dcb0';x.fillRect(10,40,240,172);x.fillStyle='#d8c08a';x.fillRect(10,40,240,6);
    for(let k=0;k<12;k++){x.fillStyle=k%2?'#fff5e0':'#c4452a';x.fillRect(10+k*20,46,20,22)}
    x.fillStyle='#3a2a1c';rrcP(x,40,24,180,26,5);x.fillStyle='#ffe08a';x.font='700 17px Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillText('BOULANGERIE',130,37);
    x.fillStyle='#fff0c8';x.fillRect(22,84,150,118);x.fillStyle='#e8cc90';x.fillRect(22,84,150,4);
    for(let b=0;b<7;b++){x.fillStyle='#d9a058';x.save();x.translate(36+b*20,196);x.rotate(-.12+((b%3)-1)*.05);rrcP(x,-6,-92,12,92,6);x.fillStyle='#b8782e';for(let q=0;q<4;q++)x.fillRect(-4,-80+q*18,8,2);x.restore()}
    for(let c=0;c<4;c++){x.fillStyle='#e0a050';x.beginPath();x.ellipse(40+c*34,140,15,9,.25,0,7);x.fill();x.strokeStyle='#a8682a';x.lineWidth=1.5;for(let q=-1;q<=1;q++){x.beginPath();x.arc(40+c*34+q*6,140,8,.3,2.8);x.stroke()}}
    x.fillStyle='#2b3b4e';x.fillRect(186,84,52,124);x.fillStyle='#bfe3f2';x.fillRect(190,88,44,116);x.fillStyle='rgba(255,255,255,.4)';x.fillRect(194,92,8,108);x.fillStyle='#c4452a';rrcP(x,196,138,30,14,3);x.fillStyle='#fff';x.font='700 8px Arial,sans-serif';x.fillText('OUVERT',211,145);
  }else if(kind==='cafeparis'){ // Pariser Café mit Gästen draußen
    x.fillStyle='rgba(0,0,0,.18)';x.beginPath();x.ellipse(190,226,185,6,0,0,7);x.fill();
    x.fillStyle='#2f5a3a';x.fillRect(12,40,236,172);x.fillStyle='#e8d8b0';x.fillRect(12,150,236,62);
    for(let k=0;k<12;k++){x.fillStyle=k%2?'#fff5e0':'#1f6a3a';x.fillRect(4+k*21,26,21,28)}x.fillStyle='rgba(0,0,0,.18)';x.fillRect(4,54,252,5);
    x.fillStyle='#fff5e0';rrcP(x,60,62,140,32,5);x.strokeStyle='#1f6a3a';x.lineWidth=2;x.strokeRect(63,65,134,26);x.fillStyle='#1f6a3a';x.font='700 20px Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillText('Café de Paris',130,79);
    x.fillStyle='#ffe9b0';x.fillRect(22,104,76,92);x.fillRect(110,104,76,92);x.fillStyle='rgba(255,255,255,.35)';x.fillRect(26,108,10,84);x.fillRect(114,108,10,84);
    x.fillStyle='#8a5a2a';for(const tx of[40,130]){x.fillRect(tx-14,170,28,4);x.fillRect(tx-2,174,4,22)}
    // Tisch draußen mit Baguette, Croissant und Café
    x.fillStyle='#3a2a1c';x.beginPath();x.ellipse(325,168,38,8,0,0,7);x.fill();x.fillRect(323,168,4,40);x.beginPath();x.ellipse(325,208,16,4,0,0,7);x.fill();
    x.fillStyle='#d9a058';x.save();x.translate(310,158);x.rotate(-.1);rrcP(x,-24,-5,48,10,5);x.restore();x.fillStyle='#e0a050';x.beginPath();x.ellipse(338,160,10,6,.2,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.ellipse(325,164,7,3,0,0,7);x.fill();x.fillStyle='#6a3a1c';x.beginPath();x.ellipse(325,163,5,2,0,0,7);x.fill();
    const gu=[PARIS_PEDS[0],PARIS_PEDS[1]];[[284,0],[366,1]].forEach(([cx,gi])=>{x.save();x.translate(cx,212);x.scale(gi?-1:1,1);paintHuman(x,52,gu[gi],{sit:true,ph:0,t:0,air:false});x.restore()});
  }else if(kind==='shishi'){ // Chinesischer Wächterlöwe aus Stein
    x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(85,206,52,6,0,0,7);x.fill();
    const sg=x.createLinearGradient(40,0,130,0);sg.addColorStop(0,'#8a8680');sg.addColorStop(.4,'#d4d0c8');sg.addColorStop(1,'#7a766f');
    x.fillStyle='#a8a49c';x.fillRect(36,168,98,38);x.fillStyle='#d4d0c8';x.fillRect(32,160,106,10);x.fillStyle='#c4a24a';for(let k=0;k<5;k++)x.fillRect(42+k*18,176,10,22);
    x.fillStyle=sg;x.beginPath();x.moveTo(52,162);x.bezierCurveTo(40,120,52,92,70,84);x.lineTo(100,84);x.bezierCurveTo(120,92,132,120,118,162);x.closePath();x.fill();
    x.beginPath();x.ellipse(85,72,34,32,0,0,7);x.fill();
    for(let k=0;k<12;k++){x.fillStyle='#c4c0b8';x.beginPath();x.arc(56+k*5.2,58+Math.sin(k*1.1)*4,6,0,7);x.fill()}
    x.fillStyle='#1c1a18';x.beginPath();x.ellipse(72,70,5,4,0,0,7);x.fill();x.beginPath();x.ellipse(98,70,5,4,0,0,7);x.fill();x.fillStyle='#2a2420';x.beginPath();x.ellipse(85,88,16,8,0,0,7);x.fill();x.fillStyle='#fff';for(let k=0;k<4;k++)x.fillRect(74+k*6,84,3,6);
    x.fillStyle='#8a8680';x.beginPath();x.arc(120,130,16,0,7);x.fill();x.strokeStyle='#d6283a';x.lineWidth=5;x.beginPath();x.moveTo(60,92);x.quadraticCurveTo(85,108,110,92);x.stroke();x.fillStyle='#d6283a';x.beginPath();x.arc(85,106,6,0,7);x.fill();
  }else if(kind==='teahouse'){ // Teehaus mit Pagodendach und Gästen draußen
    x.fillStyle='rgba(0,0,0,.18)';x.beginPath();x.ellipse(190,226,185,6,0,0,7);x.fill();
    x.fillStyle='#5a2a1c';x.fillRect(22,70,216,142);x.fillStyle='#f0dcb0';x.fillRect(22,150,216,62);
    // Pagodendach mit geschwungenen Ecken
    for(const[y0,wd,hh] of[[26,250,26],[52,236,22]]){x.fillStyle='#2a8a5a';x.beginPath();x.moveTo(130-wd/2-10,y0+hh);x.quadraticCurveTo(130-wd/2+6,y0+hh*.7,130-wd/2+20,y0);x.lineTo(130+wd/2-20,y0);x.quadraticCurveTo(130+wd/2-6,y0+hh*.7,130+wd/2+10,y0+hh);x.closePath();x.fill();x.fillStyle='rgba(255,255,255,.18)';for(let k=0;k<14;k++)x.fillRect(130-wd/2+20+k*(wd-40)/14,y0+2,2,hh-4);x.fillStyle='#ffd23f';x.fillRect(130-wd/2-10,y0+hh-3,wd+20,3)}
    x.fillStyle='#d6283a';for(const cx of[34,92,168,226])x.fillRect(cx-5,72,10,140);
    x.fillStyle='#ffe9b0';x.fillRect(46,100,40,96);x.fillRect(100,100,56,96);x.fillRect(178,100,40,96);x.fillStyle='rgba(120,60,20,.5)';for(let k=0;k<4;k++){x.fillRect(46,108+k*22,40,2);x.fillRect(178,108+k*22,40,2)}
    x.fillStyle='#1c1814';rrcP(x,104,76,48,22,3);x.fillStyle='#ffd23f';x.font='700 15px "Noto Sans SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('茶馆',128,87);
    for(const lx of[22,238]){glow(lx,96,30,[255,90,60],.4);x.fillStyle='#e0202c';x.beginPath();x.ellipse(lx,96,9,13,0,0,7);x.fill();x.fillStyle='#ffd23f';x.fillRect(lx-4,81,8,3);x.fillRect(lx-4,108,8,3)}
    // Tisch draußen mit Teekanne und Tassen
    x.fillStyle='#6a3a1a';x.beginPath();x.ellipse(325,168,38,8,0,0,7);x.fill();x.fillRect(323,168,4,40);x.beginPath();x.ellipse(325,208,16,4,0,0,7);x.fill();
    x.fillStyle='#e8e0d0';x.beginPath();x.ellipse(325,158,13,9,0,0,7);x.fill();x.fillRect(313,150,24,4);x.fillStyle='#2a8a5a';x.beginPath();x.arc(325,148,6,Math.PI,0);x.fill();x.fillStyle='#fff';for(const cx of[300,350]){x.beginPath();x.ellipse(cx,163,6,3,0,0,7);x.fill();x.fillStyle='#c4852a';x.beginPath();x.ellipse(cx,162,4,1.6,0,0,7);x.fill();x.fillStyle='#fff'}
    const gu=[CN_PEDS[1],CN_PEDS[0]];[[284,0],[366,1]].forEach(([cx,gi])=>{x.save();x.translate(cx,212);x.scale(gi?-1:1,1);paintHuman(x,52,gu[gi],{sit:true,ph:0,t:0,air:false});x.restore()});
  }else if(kind==='conv'){ // Koreanischer Convenience-Store (eigene Gestaltung: 24-Stunden-Laden mit dreifarbigem Streifen)
    x.fillStyle='rgba(0,0,0,.18)';x.beginPath();x.ellipse(130,226,125,6,0,0,7);x.fill();
    x.fillStyle='#f3f4f6';x.fillRect(10,40,240,172);
    x.fillStyle='#e8eaee';x.fillRect(10,40,240,6);
    const st=[['#f08a24',16],['#1f9e5a',12],['#d93a3a',12]];let yy=46;for(const[cc,hh2]of st){x.fillStyle=cc;x.fillRect(10,yy,240,hh2);yy+=hh2}
    x.fillStyle='#ffffff';rrcP(x,18,24,76,28,8);x.fillStyle='#1b2a3a';x.font='700 24px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('24',44,39);x.fillStyle='#d93a3a';x.fillRect(64,28,26,6);x.fillStyle='#1f9e5a';x.fillRect(64,36,26,6);x.fillStyle='#f08a24';x.fillRect(64,44,26,6);
    x.fillStyle='#1b2a3a';x.font='700 20px "Noto Sans KR","Malgun Gothic","Apple SD Gothic Neo",sans-serif';x.fillText('편의점',182,36);
    const gl=x.createLinearGradient(0,110,0,208);gl.addColorStop(0,'#ffe9b8');gl.addColorStop(1,'#ffd890');
    x.fillStyle='#2b3b4e';x.fillRect(22,104,164,104);x.fillStyle=gl;x.fillRect(26,108,156,96);
    for(let r=0;r<3;r++){x.fillStyle='rgba(120,90,50,.5)';x.fillRect(26,138+r*26,156,3);for(let k=0;k<12;k++){x.fillStyle=['#e63946','#2ec4b6','#ffd23f','#6c5ce7','#ff8a3d','#ffffff'][(k+r*2)%6];x.fillRect(30+k*13,120+r*26,9,16)}}
    x.fillStyle='#2b3b4e';x.fillRect(192,104,50,104);x.fillStyle='#bfe3f2';x.fillRect(196,108,42,96);x.fillStyle='rgba(255,255,255,.4)';x.fillRect(200,112,8,88);x.fillStyle='#d93a3a';rrcP(x,198,140,34,14,3);x.fillStyle='#fff';x.font='700 9px Arial,sans-serif';x.fillText('OPEN 24H',215,147);
    x.fillStyle='#8a8f98';x.fillRect(10,208,240,5);
  }else if(kind==='chicken'){ // Hähnchen-Restaurant (치킨 und Bier)
    x.fillStyle='rgba(0,0,0,.18)';x.beginPath();x.ellipse(130,226,125,6,0,0,7);x.fill();
    x.fillStyle='#3a2a22';x.fillRect(12,52,236,160);x.fillStyle='#ffd9a0';x.fillRect(18,108,224,98);
    x.fillStyle='#d92b2b';x.fillRect(4,28,252,22);for(let k=0;k<14;k++){x.fillStyle=k%2?'#fff3d6':'#d92b2b';x.fillRect(4+k*18,50,18,12)}
    x.fillStyle='#d92b2b';rrcP(x,40,58,180,40,6);x.strokeStyle='#ffd23f';x.lineWidth=2;x.strokeRect(43,61,174,34);x.fillStyle='#ffe066';x.font='700 26px "Noto Sans KR","Malgun Gothic","Apple SD Gothic Neo",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('치킨',90,79);x.font='700 20px Arial,sans-serif';x.fillText('& 맥주',165,79);
    // Eimer mit Hähnchen im Fenster
    x.fillStyle='#d92b2b';x.beginPath();x.moveTo(60,200);x.lineTo(150,200);x.lineTo(160,150);x.lineTo(50,150);x.closePath();x.fill();x.fillStyle='#fff';for(let k=0;k<4;k++)x.fillRect(62+k*20,152,9,46);
    for(let k=0;k<6;k++){ell(66+k*17,146-((k%2)*6),12,9,'#e8a23a','#a8601c');x.fillStyle='#f6e4c0';x.fillRect(60+k*17,140,3,10)}
    x.fillStyle='#f6c64a';x.fillRect(176,140,28,56);x.fillStyle='#fff';x.fillRect(176,140,28,10);x.fillStyle='rgba(255,255,255,.5)';x.fillRect(180,152,5,42);
    x.fillStyle='#2b3b4e';x.fillRect(210,120,26,86);x.fillStyle='#bfe3f2';x.fillRect(213,123,20,80);
    for(let k=0;k<9;k++){x.fillStyle=['#ff4d6d','#ffd23f','#3ec6e0'][k%3];x.beginPath();x.arc(14+k*28,26,4,0,7);x.fill()}
  }else if(kind==='pocha'){ // Straßenküche (포장마차) mit Tteokbokki und Fischkuchen-Spießen
    x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(85,206,66,6,0,0,7);x.fill();
    x.fillStyle='#e8601c';x.beginPath();x.moveTo(8,62);x.lineTo(162,62);x.lineTo(146,26);x.lineTo(24,26);x.closePath();x.fill();
    for(let k=0;k<6;k++){x.fillStyle=k%2?'#ffffff':'#e8601c';x.fillRect(8+k*25.7,62,25.7,12)}
    x.fillStyle='#6a4a2a';x.fillRect(20,62,6,144);x.fillRect(144,62,6,144);
    x.fillStyle='#c9a574';x.fillRect(20,150,130,56);x.fillStyle='#e8d0a0';x.fillRect(16,144,138,8);
    x.fillStyle='#2a2a30';x.beginPath();x.ellipse(60,140,32,9,0,0,7);x.fill();ell(60,138,28,7,'#e8321c','#a81810');for(let k=0;k<7;k++){x.fillStyle='#f6d9a8';x.fillRect(42+k*6,134+(k%2)*3,9,4)}
    x.fillStyle='#d9d9de';x.beginPath();x.ellipse(116,140,26,8,0,0,7);x.fill();x.fillStyle='#a8d8ee';x.beginPath();x.ellipse(116,139,22,6,0,0,7);x.fill();
    for(let k=0;k<5;k++){lg(100+k*8,112,102+k*8,138,2,'#8a6a3a');x.fillStyle='#e8c59a';x.fillRect(98+k*8,118,6,5);x.fillRect(98+k*8,126,6,5)}
    x.fillStyle='#fffaf0';rrcP(x,36,80,98,34,5);x.fillStyle='#d92b2b';x.font='700 20px "Noto Sans KR","Malgun Gothic","Apple SD Gothic Neo",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('떡볶이',85,97);
    x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=2;for(let k=0;k<3;k++){x.beginPath();x.moveTo(52+k*8,128);x.quadraticCurveTo(48+k*8,116,56+k*8,104);x.stroke()}
    x.fillStyle='#ffd23f';for(let k=0;k<6;k++){x.beginPath();x.arc(14+k*29,20,4,0,7);x.fill()}
  }else if(kind==='kpop'){ // LED-Werbewand mit K-Pop-Show
    x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(85,206,46,5,0,0,7);x.fill();
    x.fillStyle='#2a2a34';x.fillRect(78,150,14,56);x.fillStyle='#14141a';rrcP(x,16,14,138,150,8);
    const sg=x.createLinearGradient(0,22,0,156);sg.addColorStop(0,'#ff3b9a');sg.addColorStop(.5,'#7a3cff');sg.addColorStop(1,'#19d3ff');x.fillStyle=sg;x.fillRect(24,22,122,134);
    x.fillStyle='rgba(255,255,255,.9)';for(let k=0;k<5;k++){const sx=40+k*22,sy=40+((k*37)%30);x.beginPath();for(let q=0;q<10;q++){const rr=q%2?3:7,a=q*Math.PI/5-Math.PI/2;x.lineTo(sx+Math.cos(a)*rr,sy+Math.sin(a)*rr)}x.closePath();x.fill()}
    // vier Tänzer-Silhouetten
    for(let k=0;k<4;k++){const px=42+k*28;x.fillStyle='rgba(10,6,30,.85)';x.beginPath();x.arc(px,96,7,0,7);x.fill();x.fillRect(px-7,103,14,30);x.save();x.translate(px,108);x.rotate(k%2?-.9:.9);x.fillRect(0,-2,22,4);x.restore();x.fillRect(px-6,133,5,22);x.fillRect(px+1,133,5,22)}
    x.fillStyle='#fff';x.font='700 18px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('K-POP',85,148);
  }else if(kind==='calavera'){ // großer bunter Zuckerschädel auf Sockel
    x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(85,208,60,6,0,0,7);x.fill();
    const pg=x.createLinearGradient(0,170,0,208);pg.addColorStop(0,'#8a3aa8');pg.addColorStop(1,'#5a1f78');x.fillStyle=pg;x.fillRect(34,172,102,34);x.fillStyle='#ffb02e';x.fillRect(34,172,102,6);x.fillStyle='#ff5ca8';x.fillRect(34,198,102,8);
    for(let k=0;k<6;k++){x.fillStyle='#fff';x.beginPath();x.moveTo(44+k*16,188);x.lineTo(52+k*16,180);x.lineTo(60+k*16,188);x.lineTo(52+k*16,196);x.closePath();x.fill()}
    for(const cx of[22,148]){x.fillStyle='#f6f0e0';x.fillRect(cx-4,176,8,28);x.fillStyle='#ffd27a';x.beginPath();x.ellipse(cx,172,4,8,0,0,7);x.fill();glow(cx,172,26,[255,190,90],.55)}
    const sg=x.createRadialGradient(72,70,8,85,100,64);sg.addColorStop(0,'#ffffff');sg.addColorStop(1,'#e8e2d0');x.fillStyle=sg;x.beginPath();x.ellipse(85,92,50,54,0,0,7);x.fill();
    x.fillStyle='#f4eede';rrcP(x,56,128,58,40,12);
    x.fillStyle='#3a1f3a';x.fillRect(60,140,50,2);for(let k=0;k<7;k++){x.fillRect(61+k*7.4,134,1.6,16)}
    for(const ex of[63,107]){const ec=['#ff4d9a','#ffb02e'];for(let k=0;k<10;k++){const a=k/10*6.28;x.fillStyle=ec[k%2];x.beginPath();x.ellipse(ex+Math.cos(a)*22,96+Math.sin(a)*22,8,4.5,a,0,7);x.fill()}x.fillStyle='#fff';x.beginPath();x.arc(ex,96,17,0,7);x.fill();x.fillStyle='#1a1020';x.beginPath();x.arc(ex,96,13,0,7);x.fill();x.fillStyle='#7c4dff';x.beginPath();x.arc(ex,96,3,0,7);x.fill();x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.arc(ex-4,92,2.6,0,7);x.fill()}
    x.fillStyle='#1a1020';x.beginPath();x.moveTo(85,108);x.lineTo(79,122);x.quadraticCurveTo(85,126,91,122);x.closePath();x.fill();
    for(const sx of[-1,1]){x.fillStyle='#ff5ca8';x.beginPath();x.arc(85+sx*38,122,9,0,7);x.fill();x.fillStyle='#2ec4b6';x.beginPath();x.arc(85+sx*38,122,5,0,7);x.fill();x.fillStyle='#ffd23f';x.beginPath();x.arc(85+sx*38,122,2,0,7);x.fill()}
    x.fillStyle='#ff4d9a';for(const hx2 of[72,85,98]){x.beginPath();x.moveTo(hx2,60);x.bezierCurveTo(hx2-9,52,hx2-9,64,hx2,70);x.bezierCurveTo(hx2+9,64,hx2+9,52,hx2,60);x.fill()}
    for(let k=0;k<7;k++){const a=Math.PI*(1.1+k*.13),fx=85+Math.cos(a)*40,fy=62+Math.sin(a)*34;x.fillStyle=k%2?'#ff9a1f':'#ffc23a';x.beginPath();x.arc(fx,fy,9,0,7);x.fill();x.fillStyle='#e8750a';x.beginPath();x.arc(fx,fy,4.5,0,7);x.fill()}
  }else if(kind==='ofrenda'){ // Altar
    x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(85,208,62,6,0,0,7);x.fill();
    const tiers=[[16,150,138,56,'#ff9a1f'],[34,104,102,48,'#8a3aa8'],[52,62,66,40,'#ff5ca8']];
    tiers.forEach(([tx,ty,tw,th,col])=>{x.fillStyle=col;x.fillRect(tx,ty,tw,th);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(tx,ty,tw,5);for(let k=0;k<tw/9;k++){x.fillStyle=k%2?'#ffd23f':'#fff';x.beginPath();x.moveTo(tx+k*9,ty+th);x.lineTo(tx+k*9+9,ty+th);x.lineTo(tx+k*9+4.5,ty+th+8);x.closePath();x.fill()}});
    for(const[cx,cy]of[[30,148],[140,148],[46,102],[124,102],[62,60],[108,60]]){x.fillStyle='#f6f0e0';x.fillRect(cx-3,cy-18,6,18);x.fillStyle='#ffd27a';x.beginPath();x.ellipse(cx,cy-22,3,6,0,0,7);x.fill();glow(cx,cy-22,22,[255,190,90],.5)}
    x.fillStyle='#3a2414';rrcP(x,68,26,34,34,3);x.fillStyle='#d8c8a8';x.fillRect(72,30,26,26);x.fillStyle='#8a6a5a';x.beginPath();x.arc(85,40,6,0,7);x.fill();x.fillRect(79,46,12,10);
    for(const[sx,sy]of[[60,150],[100,150],[76,102],[96,102]]){x.fillStyle='#fff';x.beginPath();x.ellipse(sx,sy-6,6,7,0,0,7);x.fill();x.fillStyle='#1a1020';x.beginPath();x.arc(sx-2.4,sy-7,1.6,0,7);x.arc(sx+2.4,sy-7,1.6,0,7);x.fill();x.fillStyle=['#ff4d9a','#2ec4b6','#ffb02e','#7c4dff'][(sx|0)%4];x.fillRect(sx-4,sy-12,8,2)}
    x.fillStyle='#d8a05a';x.beginPath();x.ellipse(42,170,14,8,0,0,7);x.ellipse(128,170,14,8,0,0,7);x.fill();x.strokeStyle='#f6e8c8';x.lineWidth=2;x.beginPath();x.moveTo(34,170);x.lineTo(50,170);x.moveTo(120,170);x.lineTo(136,170);x.stroke();
    for(let k=0;k<16;k++){const a=Math.PI*(1.02+k*.062),fx=85+Math.cos(a)*68,fy=62+Math.sin(a)*52;x.fillStyle=k%2?'#ff9a1f':'#ffc23a';x.beginPath();x.arc(fx,fy,6.5,0,7);x.fill();x.fillStyle='#e8750a';x.beginPath();x.arc(fx,fy,3,0,7);x.fill()}
    for(let k=0;k<7;k++){x.fillStyle=['#ff4d9a','#ffb02e','#7c4dff','#2ec4b6'][k%4];x.beginPath();x.moveTo(20+k*22,8);x.lineTo(36+k*22,8);x.lineTo(28+k*22,24);x.closePath();x.fill()}
  }else if(kind==='marigold'){ // Cempasúchil
    x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(85,206,56,6,0,0,7);x.fill();
    for(const[px,w]of[[36,60],[96,56]]){x.fillStyle='#b8744a';x.beginPath();x.moveTo(px,170);x.lineTo(px+w,170);x.lineTo(px+w-8,206);x.lineTo(px+8,206);x.closePath();x.fill();x.fillStyle='#4a3626';x.fillRect(px-2,166,w+4,7)}
    for(let i=0;i<20;i++){const fx=34+R(i)*100,fy=96+R(i+9)*66,r=11+R(i+4)*6;x.strokeStyle='#3f8a46';x.lineWidth=2.5;x.beginPath();x.moveTo(fx,fy);x.lineTo(60+(i%3)*24,170);x.stroke();
      for(let q=0;q<12;q++){const a=q/12*6.28;x.fillStyle=q%2?'#ff9a1f':'#ffb84a';x.beginPath();x.ellipse(fx+Math.cos(a)*r*.55,fy+Math.sin(a)*r*.55,r*.5,r*.3,a,0,7);x.fill()}x.fillStyle='#e8750a';x.beginPath();x.arc(fx,fy,r*.35,0,7);x.fill()}
  }else if(kind==='orchid'){
    const pg=x.createLinearGradient(40,0,130,0);pg.addColorStop(0,'#b8afa2');pg.addColorStop(.5,'#f4efe6');pg.addColorStop(1,'#a0978a');x.fillStyle=pg;x.beginPath();x.moveTo(42,168);x.lineTo(128,168);x.lineTo(116,208);x.lineTo(54,208);x.closePath();x.fill();x.fillStyle='#4a3a2a';x.fillRect(44,164,82,8);
    for(const[a,b]of[[-40,-.5],[45,.4],[110,1.6]])leaf(85,166,52,-Math.PI/2+(a/90)*.9,'#3f8a46');
    const stems=[[85,166,60,60,30,34],[85,166,110,70,130,48],[85,166,85,40,70,16]],cols=[['#e8b8f0','#a83ac8'],['#fff0f8','#e060a8'],['#d8a0f4','#8a2ab0']];
    stems.forEach((st,si)=>{x.strokeStyle='#4a7a3a';x.lineWidth=3;x.beginPath();x.moveTo(st[0],st[1]);x.quadraticCurveTo(st[2],st[3],st[4],st[5]);x.stroke();
      for(let k=0;k<5;k++){const t=.35+k*.16,px=(1-t)*(1-t)*st[0]+2*t*(1-t)*st[2]+t*t*st[4],py=(1-t)*(1-t)*st[1]+2*t*(1-t)*st[3]+t*t*st[5];orchidFlower(x,px+(k%2?7:-7),py,17-k*1.1,cols[(si+k)%3][0],cols[(si+k)%3][1])}});
  }else if(kind==='tulip'){
    x.fillStyle='#4a3626';x.beginPath();x.ellipse(85,196,70,14,0,0,7);x.fill();
    const tc=[['#ff3b4a','#b0152a'],['#ffd23f','#c9930a'],['#ff7fb0','#c93a78'],['#ff9a3a','#c95a0a']];
    for(let i=0;i<9;i++){const bx=25+i*15,hgt=60+R(i)*55,col=tc[i%4];x.strokeStyle='#3f8a46';x.lineWidth=3;x.beginPath();x.moveTo(bx,196);x.quadraticCurveTo(bx+(R(i+3)-.5)*14,196-hgt*.5,bx,196-hgt);x.stroke();leaf(bx,194,46,-Math.PI/2+(i%2?.5:-.5),'#3f8a46');
      const g=x.createLinearGradient(bx-9,0,bx+9,0);g.addColorStop(0,col[1]);g.addColorStop(.5,col[0]);g.addColorStop(1,col[1]);x.fillStyle=g;x.beginPath();x.moveTo(bx-9,196-hgt+2);x.quadraticCurveTo(bx-10,196-hgt-22,bx-5,196-hgt-26);x.lineTo(bx,196-hgt-18);x.lineTo(bx+5,196-hgt-26);x.quadraticCurveTo(bx+10,196-hgt-22,bx+9,196-hgt+2);x.quadraticCurveTo(bx,196-hgt+10,bx-9,196-hgt+2);x.fill()}
  }else if(kind==='sunflower'){
    for(let i=0;i<3;i++){const bx=40+i*45,top=48+R(i)*40+(i===1?-14:0);x.strokeStyle='#3f7a32';x.lineWidth=5;x.beginPath();x.moveTo(bx,206);x.lineTo(bx,top);x.stroke();leaf(bx,170,34,-Math.PI/2-.9,'#4a9a3a');leaf(bx,150,30,-Math.PI/2+.9,'#4a9a3a');
      for(let k=0;k<26;k++){const a=k/26*6.283;x.fillStyle=k%2?'#ffc61a':'#ffdb3a';x.beginPath();x.ellipse(bx+Math.cos(a)*22,top+Math.sin(a)*22,13,5.5,a,0,7);x.fill()}
      const g=x.createRadialGradient(bx-3,top-3,1,bx,top,15);g.addColorStop(0,'#8a5a22');g.addColorStop(1,'#3a2410');x.fillStyle=g;x.beginPath();x.arc(bx,top,15,0,7);x.fill();x.fillStyle='rgba(255,255,255,.12)';for(let k=0;k<20;k++){x.fillRect(bx+(R(k+i*30)-.5)*24,top+(R(k+7+i*30)-.5)*24,1.6,1.6)}}
  }else if(kind==='snowman'){
    const ball=(cx,cy,r)=>{const g=x.createRadialGradient(cx-r*.35,cy-r*.4,r*.1,cx,cy,r);g.addColorStop(0,'#ffffff');g.addColorStop(.7,'#e4ecfa');g.addColorStop(1,'#a9bce0');x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,7);x.fill()};
    x.fillStyle='rgba(120,140,190,.3)';x.beginPath();x.ellipse(85,205,52,8,0,0,7);x.fill();
    ball(85,166,40);ball(85,112,30);ball(85,70,22);
    x.strokeStyle='#5a3a22';x.lineWidth=3.5;x.lineCap='round';x.beginPath();x.moveTo(58,106);x.lineTo(28,84);x.moveTo(40,92);x.lineTo(34,78);x.moveTo(112,106);x.lineTo(142,84);x.moveTo(130,92);x.lineTo(138,78);x.stroke();
    x.fillStyle='#d63a3a';x.fillRect(65,86,40,9);x.fillRect(96,90,10,28);x.fillStyle='#fff';for(let k=0;k<3;k++)x.fillRect(66+k*14,86,6,9);
    x.fillStyle='#17171c';x.fillRect(66,36,38,6);x.fillRect(72,10,26,28);x.fillStyle='#c0392b';x.fillRect(72,30,26,5);
    x.fillStyle='#1a1a20';x.beginPath();x.arc(77,66,2.6,0,7);x.arc(93,66,2.6,0,7);x.fill();for(let k=0;k<4;k++){x.beginPath();x.arc(80+k*3.4,76+Math.sin(k*1.1)*2,1.5,0,7);x.fill()}
    x.fillStyle='#ff8a1f';x.beginPath();x.moveTo(85,70);x.lineTo(105,75);x.lineTo(85,79);x.closePath();x.fill();
    x.fillStyle='#1a1a20';for(let k=0;k<3;k++){x.beginPath();x.arc(85,106+k*13,2.6,0,7);x.fill()}
  }else if(kind==='lemonade'){
    const wd=x.createLinearGradient(0,120,0,205);wd.addColorStop(0,'#c99a5e');wd.addColorStop(1,'#8a6234');x.fillStyle=wd;x.fillRect(18,128,134,78);x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=1.5;for(let i=1;i<6;i++){x.beginPath();x.moveTo(18+i*22,128);x.lineTo(18+i*22,206);x.stroke()}
    x.fillStyle='#6a4524';x.fillRect(12,122,146,9);
    for(let i=0;i<8;i++){x.fillStyle=i%2?'#fff8e8':'#ffd23f';x.beginPath();x.moveTo(8+i*19,48);x.lineTo(27+i*19,48);x.lineTo(27+i*19,76);x.quadraticCurveTo(17.5+i*19,86,8+i*19,76);x.closePath();x.fill()}
    x.fillStyle='#6a4524';x.fillRect(12,46,6,82);x.fillRect(152,46,6,82);
    x.fillStyle='#fff8e8';x.fillRect(46,92,78,24);x.strokeStyle='#e0a800';x.lineWidth=2;x.strokeRect(46,92,78,24);x.fillStyle='#d6a300';x.font='700 13px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('LIMONADE',85,105);
    for(let k=0;k<3;k++){const gx=36+k*40;x.fillStyle='rgba(255,246,170,.95)';x.fillRect(gx,98+k*0,22,24);x.fillStyle='rgba(255,255,255,.35)';x.fillRect(gx+2,100,5,20);x.fillStyle='#ffe34d';x.beginPath();x.arc(gx+11,104,6,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=1;x.strokeRect(gx,98,22,24)}
    x.fillStyle='#d8f4ff';for(let k=0;k<4;k++){x.fillRect(42+k*26,112,5,5)}
    x.fillStyle='#fff';for(let k=0;k<4;k++){x.beginPath();x.ellipse(40+k*30,134,6,8,0,0,7);x.fill();x.fillStyle=['#ff6f91','#ffd23f','#7fd8ff','#a8e6a1'][k];x.fillRect(35+k*30,138,10,14);x.fillStyle='#fff'}
  }else if(kind==='icecream'){
    x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(85,206,56,6,0,0,7);x.fill();
    x.strokeStyle='#8a8a92';x.lineWidth=5;x.beginPath();x.moveTo(85,20);x.lineTo(85,130);x.stroke();
    for(let i=0;i<8;i++){x.fillStyle=i%2?'#fff':'#4cc9f0';x.beginPath();x.moveTo(85,24);x.arc(85,78,62,Math.PI+i*Math.PI/8,Math.PI+(i+1)*Math.PI/8);x.closePath();x.fill()}
    x.fillStyle='#f8fbff';rrcP(x,28,128,116,60,8);x.fillStyle='#4cc9f0';x.fillRect(28,150,116,12);
    x.fillStyle='#fffdf4';x.fillRect(34,134,104,14);x.fillStyle='#e05a8a';x.font='700 11px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('EIS · COLD',86,141);
    for(const cx of[48,86,124]){x.fillStyle='#e8b86a';x.beginPath();x.moveTo(cx-9,168);x.lineTo(cx+9,168);x.lineTo(cx,186);x.closePath();x.fill();x.fillStyle=['#ff9ccd','#ffe066','#7fe0c0'][(cx/38|0)%3];x.beginPath();x.arc(cx,164,11,0,7);x.fill();x.fillStyle='rgba(255,255,255,.4)';x.beginPath();x.arc(cx-4,161,3.5,0,7);x.fill()}
    for(const cx of[44,128]){x.fillStyle='#333';x.beginPath();x.arc(cx,194,12,0,7);x.fill();x.fillStyle='#aaa';x.beginPath();x.arc(cx,194,5,0,7);x.fill()}
  }else if(kind==='umbrella'){
    x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(85,206,62,6,0,0,7);x.fill();
    x.strokeStyle='#d8d2c4';x.lineWidth=5;x.beginPath();x.moveTo(70,206);x.lineTo(88,40);x.stroke();
    for(let i=0;i<6;i++){x.fillStyle=i%2?'#ffffff':'#ff7a3d';x.beginPath();x.moveTo(88,26);x.arc(88,92,78,Math.PI*(1+i/6)-.2,Math.PI*(1+(i+1)/6)-.2);x.closePath();x.fill()}
    x.fillStyle='rgba(0,0,0,.08)';x.beginPath();x.ellipse(88,94,78,12,0,0,Math.PI);x.fill();
    x.fillStyle='#2e9fd8';x.beginPath();x.moveTo(96,176);x.lineTo(150,176);x.lineTo(160,200);x.lineTo(102,200);x.closePath();x.fill();x.fillStyle='#fff';for(let k=0;k<5;k++)x.fillRect(100+k*12,180,5,18);
    x.strokeStyle='#8a6234';x.lineWidth=3;x.beginPath();x.moveTo(104,176);x.lineTo(96,152);x.stroke();
  }else if(kind==='sign'){
    x.fillStyle='#6a4524';x.fillRect(80,40,12,166);
    const bd=[['POOL','#2e9fd8',50],['SEE','#27c4b8',92],['EIS','#ff7fa8',134]];
    bd.forEach(([t,col,y])=>{x.fillStyle=col;x.beginPath();x.moveTo(26,y);x.lineTo(124,y);x.lineTo(146,y+15);x.lineTo(124,y+30);x.lineTo(26,y+30);x.closePath();x.fill();x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=2;x.stroke();x.fillStyle='#fff';x.font='700 17px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t+' →',82,y+16)});
    x.fillStyle='#fff';x.font='700 11px Arial,sans-serif';x.fillText('300 m',86,196);
  }else if(kind==='nobori'){ // bunte Fahnen
    const fc2=[['#e63946','#fff'],['#2e5fd8','#fff'],['#ffd23f','#1c1820'],['#2ec4b6','#fff']];
    for(let i=0;i<3;i++){const px=34+i*46,col=fc2[(i+1)%4];x.fillStyle='#4a3a2a';x.fillRect(px-2,16,4,192);x.fillRect(px,16,34,3);
      x.fillStyle=col[0];x.beginPath();x.moveTo(px,19);x.lineTo(px+30,22);x.quadraticCurveTo(px+36,70,px+28,128);x.lineTo(px+2,124);x.closePath();x.fill();
      x.strokeStyle=col[1];x.lineWidth=3;x.lineCap='round';for(let g=0;g<3;g++){const gy=34+g*28;for(let q=0;q<4;q++){const a=hsh(i*50+g*7+q*3),b2=hsh(i*40+g*5+q*9);if(q%2){x.beginPath();x.moveTo(px+8+a*14,gy);x.lineTo(px+8+b2*14,gy+18);x.stroke()}else{x.beginPath();x.moveTo(px+7,gy+a*18);x.lineTo(px+21,gy+b2*18);x.stroke()}}}}
  }else if(kind==='yatai'){ // Ramen-Stand
    x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(85,206,64,6,0,0,7);x.fill();
    x.fillStyle='#6a4a2a';x.fillRect(26,60,8,146);x.fillRect(136,60,8,146);x.fillRect(26,150,118,56);
    x.fillStyle='rgba(0,0,0,.25)';for(let i=1;i<6;i++)x.fillRect(26+i*20,150,1.5,56);
    x.fillStyle='#2a2a34';x.beginPath();x.moveTo(14,60);x.lineTo(156,60);x.lineTo(140,32);x.lineTo(30,32);x.closePath();x.fill();x.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<7;i++)x.fillRect(32+i*18,34,1.5,26);
    x.fillStyle='#2a3f8a';for(let q=0;q<5;q++){x.fillRect(40+q*20,62,18,40);x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.arc(49+q*20,82,5,0,7);x.fill();x.fillStyle='#2a3f8a'}
    for(const lx of[28,142]){glow(lx,88,40,[255,120,80],.4);x.fillStyle='#d62a30';x.beginPath();x.ellipse(lx,88,9,14,0,0,7);x.fill();x.fillStyle='#1c1820';x.fillRect(lx-4,72,8,3);x.fillRect(lx-4,100,8,3)}
    x.fillStyle='#fffaf0';x.fillRect(46,112,78,30);x.fillStyle='#b01c2c';x.font='700 15px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('RAMEN',85,127);
    for(let i=0;i<3;i++){x.fillStyle='#fff';x.beginPath();x.ellipse(56+i*28,156,11,5,0,0,Math.PI);x.fill();x.fillStyle='#ffd48a';x.beginPath();x.ellipse(56+i*28,154,9,3,0,0,7);x.fill();x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=2;x.beginPath();x.moveTo(56+i*28,150);x.quadraticCurveTo(52+i*28,138,58+i*28,126);x.stroke()}
  }else if(kind==='maneki'){ // Glückskatze
    x.fillStyle='#c8a064';x.fillRect(48,182,74,24);x.fillStyle='#e8d0a0';x.fillRect(52,182,66,5);
    const body=x.createRadialGradient(80,150,6,85,150,50);body.addColorStop(0,'#ffffff');body.addColorStop(1,'#d8d4cc');x.fillStyle=body;x.beginPath();x.ellipse(85,150,38,40,0,0,7);x.fill();
    x.beginPath();x.ellipse(85,96,32,28,0,0,7);x.fill();for(const sx of[-1,1]){x.beginPath();x.moveTo(85+sx*28,84);x.lineTo(85+sx*22,56);x.lineTo(85+sx*8,74);x.closePath();x.fill();x.fillStyle='#ffb0c0';x.beginPath();x.moveTo(85+sx*23,80);x.lineTo(85+sx*20,64);x.lineTo(85+sx*13,76);x.closePath();x.fill();x.fillStyle=body}
    x.beginPath();x.ellipse(122,110,12,28,-.3,0,7);x.fill();x.fillStyle='#ffb0c0';x.beginPath();x.ellipse(124,90,5,6,-.3,0,7);x.fill();
    x.fillStyle='#14141a';x.beginPath();x.arc(74,94,2.6,0,7);x.arc(96,94,2.6,0,7);x.fill();x.fillStyle='#ff8a9a';x.beginPath();x.moveTo(85,100);x.lineTo(81,105);x.lineTo(89,105);x.closePath();x.fill();
    x.strokeStyle='#555';x.lineWidth=1.2;x.beginPath();for(const sx of[-1,1]){for(let k=0;k<2;k++){x.moveTo(85+sx*8,105+k*3);x.lineTo(85+sx*28,102+k*6)}}x.stroke();
    x.fillStyle='#d62a30';x.fillRect(60,119,50,8);x.fillStyle='#ffd23f';x.beginPath();x.arc(85,132,7,0,7);x.fill();x.fillStyle='#b8860b';x.fillRect(84,126,2,12);
    x.fillStyle='#ffd23f';x.beginPath();x.ellipse(70,150,14,18,0,0,7);x.fill();x.strokeStyle='#b8860b';x.lineWidth=1.5;x.stroke();x.strokeStyle='#b8860b';x.lineWidth=1.4;x.beginPath();x.moveTo(64,146);x.lineTo(76,146);x.moveTo(64,152);x.lineTo(76,152);x.moveTo(70,140);x.lineTo(70,160);x.stroke();
    x.fillStyle='#ffd23f';x.beginPath();x.ellipse(85,48,10,6,0,0,7);x.fill();
  }else if(kind==='toro'){ // Steinlaterne
    const sg=x.createLinearGradient(40,0,130,0);sg.addColorStop(0,'#8c8a86');sg.addColorStop(.5,'#c9c6bf');sg.addColorStop(1,'#7a7874');x.fillStyle=sg;
    x.fillRect(50,186,70,18);x.fillRect(72,120,26,68);x.fillRect(56,104,58,16);x.fillRect(60,64,50,40);
    x.fillStyle='#ffd27a';x.fillRect(70,74,30,22);x.fillStyle='rgba(255,230,160,.5)';x.beginPath();x.arc(85,85,34,0,7);x.fill();x.fillStyle=sg;x.fillRect(84,74,3,22);x.fillRect(70,84,30,3);
    x.beginPath();x.moveTo(40,64);x.lineTo(130,64);x.lineTo(108,36);x.lineTo(62,36);x.closePath();x.fill();x.beginPath();x.arc(85,30,9,0,7);x.fill();
    x.fillStyle='rgba(70,120,60,.5)';for(let i=0;i<14;i++)x.fillRect(52+R(i)*66,186+R(i+3)*16,4,3);
  }else if(kind==='vending'){
    const bg=x.createLinearGradient(30,0,140,0);bg.addColorStop(0,'#b01c2c');bg.addColorStop(.5,'#e8344a');bg.addColorStop(1,'#8a1422');x.fillStyle=bg;rrcP(x,34,34,102,170,8);
    x.fillStyle='rgba(255,255,255,.92)';x.fillRect(42,44,66,92);const cc=['#2e9fd8','#ffd23f','#7fd06a','#ff8a3d','#e8e8f0','#c05ae0'];
    for(let r=0;r<4;r++)for(let k=0;k<4;k++){x.fillStyle=cc[(r*4+k)%6];x.fillRect(47+k*15,50+r*22,10,17);x.fillStyle='rgba(255,255,255,.45)';x.fillRect(48+k*15,51+r*22,2,15)}
    x.fillStyle='#222';x.fillRect(114,50,16,50);x.fillStyle='#4cc9f0';x.fillRect(117,54,10,6);for(let i=0;i<6;i++){x.fillStyle=i%2?'#ff5ca8':'#ffd23f';x.fillRect(117+(i%2)*6,64+Math.floor(i/2)*10,5,7)}
    x.fillStyle='#14141c';x.fillRect(48,150,50,40);x.fillStyle='rgba(255,255,255,.25)';x.fillRect(48,150,50,4);x.fillStyle='#ffe066';x.fillRect(112,156,14,5);
    x.fillStyle='rgba(255,255,230,.18)';x.beginPath();x.arc(85,120,70,0,7);x.fill();
  }else if(kind==='spaghetti'){
    x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(85,204,62,6,0,0,7);x.fill();
    x.fillStyle='#6a4524';x.fillRect(46,150,6,56);x.fillRect(118,150,6,56);
    x.fillStyle='#fff';x.beginPath();x.ellipse(85,150,66,16,0,0,7);x.fill();
    for(let i=0;i<10;i++)for(let j=0;j<3;j++){x.fillStyle=(i+j)%2?'#d6283a':'#fff';x.beginPath();x.ellipse(28+i*12.6,140+j*8+(i%2),6.3,3.2,0,0,7);x.fill()}
    x.fillStyle='#f6f2ea';x.beginPath();x.ellipse(85,126,52,14,0,0,7);x.fill();x.strokeStyle='#d8d2c6';x.lineWidth=2;x.stroke();
    x.fillStyle='#d8362a';x.beginPath();x.ellipse(85,122,36,9,0,0,7);x.fill();
    x.strokeStyle='#f3cf62';x.lineWidth=2.6;x.lineCap='round';for(let i=0;i<22;i++){const a=i*.9,rr=8+R(i)*20;x.beginPath();x.arc(85+Math.cos(a)*rr*.5,118+Math.sin(a)*rr*.12,rr*.6,a,a+2.2);x.stroke()}
    const mb=[[66,108],[92,104],[108,114]];mb.forEach(([bx,by])=>{const g=x.createRadialGradient(bx-3,by-4,1,bx,by,11);g.addColorStop(0,'#b0623a');g.addColorStop(1,'#5a2a14');x.fillStyle=g;x.beginPath();x.arc(bx,by,10,0,7);x.fill();x.fillStyle='rgba(255,255,255,.3)';x.beginPath();x.arc(bx-3,by-4,3,0,7);x.fill()});
    x.fillStyle='#2f9a4a';for(const[lx,ly,a]of[[80,100,-.6],[100,102,.5],[72,114,.9]]){x.save();x.translate(lx,ly);x.rotate(a);x.beginPath();x.ellipse(0,0,7,3.4,0,0,7);x.fill();x.restore()}
    x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=2;for(let i=0;i<3;i++){x.beginPath();x.moveTo(70+i*16,90);x.quadraticCurveTo(66+i*16,70,74+i*16,52);x.stroke()}
    x.fillStyle='#c9ccd2';x.fillRect(142,116,3,26);x.fillRect(139,112,9,6);
  }else if(kind==='pizza'){
    x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(85,204,62,6,0,0,7);x.fill();
    x.fillStyle='#6a4524';x.fillRect(46,150,6,56);x.fillRect(118,150,6,56);
    x.fillStyle='#fff';x.beginPath();x.ellipse(85,150,66,16,0,0,7);x.fill();for(let i=0;i<10;i++)for(let j=0;j<3;j++){x.fillStyle=(i+j)%2?'#2e9a4a':'#fff';x.beginPath();x.ellipse(28+i*12.6,140+j*8+(i%2),6.3,3.2,0,0,7);x.fill()}
    x.fillStyle='#a8723a';x.beginPath();x.ellipse(85,128,60,18,0,0,7);x.fill();x.fillStyle='#8a5a2a';x.beginPath();x.ellipse(85,131,60,18,0,0,Math.PI);x.fill();
    const dg=x.createRadialGradient(80,120,4,85,126,56);dg.addColorStop(0,'#f6cf86');dg.addColorStop(1,'#d89a4a');x.fillStyle=dg;x.beginPath();x.ellipse(85,126,58,16,0,0,7);x.fill();
    x.fillStyle='#d8362a';x.beginPath();x.ellipse(85,126,48,12.5,0,0,7);x.fill();
    x.fillStyle='#fffaf0';for(let i=0;i<9;i++){const a=i/9*6.28,rr=i%3===0?0:22+R(i)*8;x.beginPath();x.ellipse(85+Math.cos(a)*rr*.9,126+Math.sin(a)*rr*.22,9+R(i+3)*4,3.6+R(i+5)*1.6,0,0,7);x.fill()}x.beginPath();x.ellipse(85,126,11,4.4,0,0,7);x.fill();
    x.fillStyle='#2f9a3a';for(let i=0;i<5;i++){const a=i/5*6.28+.4,rr=18+R(i)*12;x.save();x.translate(85+Math.cos(a)*rr,126+Math.sin(a)*rr*.24);x.rotate(R(i+9)*3);x.beginPath();x.ellipse(0,0,6.5,2.8,0,0,7);x.fill();x.restore()}
    x.fillStyle='rgba(60,20,10,.45)';for(let i=0;i<10;i++){x.beginPath();x.arc(85+Math.cos(i*.9)*52,126+Math.sin(i*.9)*13,1.8,0,7);x.fill()}
    x.strokeStyle='rgba(60,30,10,.25)';x.lineWidth=1.2;for(let i=0;i<4;i++){x.beginPath();x.moveTo(85,126);x.lineTo(85+Math.cos(i*.78)*58,126+Math.sin(i*.78)*15);x.stroke()}
    x.fillStyle='#fffaf0';rrcP(x,36,30,98,40,6);x.fillStyle='#2e9a4a';x.fillRect(36,30,9,40);x.fillStyle='#d8362a';x.fillRect(125,30,9,40);x.fillStyle='#b01c2c';x.font='700 11px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('PIZZA',85,42);x.fillStyle='#1d6a30';x.fillText('MARGHERITA',85,58,76);
    x.strokeStyle='#6a4524';x.lineWidth=4;x.beginPath();x.moveTo(60,68);x.lineTo(60,104);x.moveTo(110,68);x.lineTo(110,104);x.stroke();
  }else if(kind==='vespa'){
    x.fillStyle='rgba(0,0,0,.22)';x.beginPath();x.ellipse(85,204,64,6,0,0,7);x.fill();
    for(const cx of[40,132]){x.fillStyle='#1c1c22';x.beginPath();x.arc(cx,184,20,0,7);x.fill();x.fillStyle='#c9ccd2';x.beginPath();x.arc(cx,184,10,0,7);x.fill();x.fillStyle='#333';x.beginPath();x.arc(cx,184,3,0,7);x.fill()}
    const bg=x.createLinearGradient(0,110,0,190);bg.addColorStop(0,'#8fe0c8');bg.addColorStop(1,'#4fb69c');x.fillStyle=bg;
    x.beginPath();x.moveTo(22,170);x.quadraticCurveTo(20,130,52,122);x.lineTo(98,122);x.quadraticCurveTo(116,100,116,70);x.lineTo(128,64);x.lineTo(132,110);x.quadraticCurveTo(148,120,152,160);x.lineTo(150,176);x.lineTo(70,176);x.quadraticCurveTo(56,184,40,176);x.closePath();x.fill();
    x.fillStyle='#6a3a1c';rrcP(x,40,112,56,12,5);x.fillStyle='#d8d2c4';x.fillRect(110,62,38,6);x.fillStyle='#ffe9a0';x.beginPath();x.arc(126,92,8,0,7);x.fill();x.fillStyle='#fff';x.fillRect(150,150,10,6);x.strokeStyle='#8a8a92';x.lineWidth=3;x.beginPath();x.moveTo(126,66);x.lineTo(126,40);x.lineTo(142,40);x.stroke();
  }else if(kind==='paella'){
    x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(85,204,64,6,0,0,7);x.fill();
    x.strokeStyle='#555';x.lineWidth=5;x.beginPath();x.moveTo(52,204);x.lineTo(62,150);x.moveTo(118,204);x.lineTo(108,150);x.stroke();
    const pg=x.createLinearGradient(0,120,0,160);pg.addColorStop(0,'#555a62');pg.addColorStop(1,'#26282e');x.fillStyle=pg;x.beginPath();x.ellipse(85,142,68,26,0,0,7);x.fill();
    const rg=x.createRadialGradient(80,134,4,85,140,60);rg.addColorStop(0,'#ffe27a');rg.addColorStop(1,'#e0a62a');x.fillStyle=rg;x.beginPath();x.ellipse(85,138,58,20,0,0,7);x.fill();
    for(let i=0;i<40;i++){x.fillStyle=['#d8362a','#2f9a3a','#fff3b0','#8a5a2a'][i%4];x.fillRect(40+R(i)*90,128+R(i+4)*20,3,2.2)}
    for(let i=0;i<5;i++){const a=i/5*6.28,px=85+Math.cos(a)*34,py=138+Math.sin(a)*10;x.fillStyle='#f08a5a';x.beginPath();x.ellipse(px,py,9,5,a,0,7);x.fill();x.strokeStyle='#d8562a';x.lineWidth=1.5;x.stroke()}
    for(let i=0;i<4;i++){const a=i/4*6.28+.7,px=85+Math.cos(a)*18,py=138+Math.sin(a)*6;x.fillStyle='#1c2430';x.beginPath();x.ellipse(px,py,7,4,a,0,Math.PI);x.fill()}
    for(const[lx,ly]of[[58,128],[112,146],[84,150]]){x.fillStyle='#ffe34d';x.beginPath();x.arc(lx,ly,6,0,Math.PI);x.fill()}
    x.fillStyle='#fffaf0';rrcP(x,40,40,90,28,6);x.fillStyle='#d8362a';x.font='700 12px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('PAELLA',85,54);x.strokeStyle='#6a4524';x.lineWidth=4;x.beginPath();x.moveTo(60,68);x.lineTo(60,118);x.moveTo(110,68);x.lineTo(110,118);x.stroke();
    x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=2;for(let i=0;i<3;i++){x.beginPath();x.moveTo(70+i*16,116);x.quadraticCurveTo(66+i*16,98,74+i*16,84);x.stroke()}
  }else if(kind==='sangria'){
    x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(85,204,62,6,0,0,7);x.fill();x.fillStyle='#6a4524';x.fillRect(46,150,6,56);x.fillRect(118,150,6,56);
    x.fillStyle='#fffaf0';x.beginPath();x.ellipse(85,150,66,16,0,0,7);x.fill();for(let i=0;i<10;i++){x.fillStyle=i%2?'#e8a02a':'#2f6fa8';x.fillRect(22+i*12.6,142,6,12)}
    const jg=x.createLinearGradient(40,0,100,0);jg.addColorStop(0,'rgba(160,20,40,.95)');jg.addColorStop(.5,'rgba(220,50,70,.95)');jg.addColorStop(1,'rgba(130,16,32,.95)');x.fillStyle=jg;x.beginPath();x.moveTo(50,96);x.lineTo(98,96);x.quadraticCurveTo(110,124,98,144);x.lineTo(50,144);x.quadraticCurveTo(38,124,50,96);x.fill();
    x.fillStyle='rgba(255,255,255,.35)';x.fillRect(54,100,6,40);x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=2;x.beginPath();x.moveTo(104,104);x.quadraticCurveTo(128,110,106,132);x.stroke();
    for(const[ox,oy,col]of[[62,104,'#ffb02e'],[80,112,'#ffd23f'],[70,124,'#ff8a3d'],[88,102,'#e83a2a']]){x.fillStyle=col;x.beginPath();x.arc(ox,oy,7,0,7);x.fill();x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=1;x.stroke()}
    for(const gx of[118,140]){x.fillStyle='rgba(200,60,80,.85)';x.beginPath();x.moveTo(gx-9,112);x.lineTo(gx+9,112);x.lineTo(gx+6,138);x.lineTo(gx-6,138);x.closePath();x.fill();x.fillStyle='rgba(255,255,255,.35)';x.fillRect(gx-8,114,3,22);x.fillStyle='#ffb02e';x.beginPath();x.arc(gx+8,112,6,0,7);x.fill()}
    x.fillStyle='#fffaf0';rrcP(x,52,50,66,22,5);x.fillStyle='#b01c2c';x.font='700 11px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('SANGRIA',85,61);
  }else if(kind==='protea'){
    x.fillStyle='#b8744a';x.beginPath();x.moveTo(50,170);x.lineTo(120,170);x.lineTo(110,208);x.lineTo(60,208);x.closePath();x.fill();x.fillStyle='#4a3626';x.fillRect(48,166,74,8);
    const fl=[[85,70,38],[48,104,28],[124,96,30]];
    fl.forEach(([fx,fy,r])=>{x.strokeStyle='#4a7a3a';x.lineWidth=4;x.beginPath();x.moveTo(85,168);x.quadraticCurveTo((85+fx)/2,fy+60,fx,fy+r*.6);x.stroke();
      for(let ring=0;ring<3;ring++){const n=14-ring*2,rr=r*(1-ring*.25);for(let i=0;i<n;i++){const a=i/n*6.283+ring*.2;x.save();x.translate(fx,fy);x.rotate(a);const g=x.createLinearGradient(0,0,0,-rr);g.addColorStop(0,ring===0?'#f4a0b4':'#ffd2dc');g.addColorStop(1,ring===0?'#d8456a':'#f08aa6');x.fillStyle=g;x.beginPath();x.moveTo(-rr*.13,0);x.quadraticCurveTo(-rr*.18,-rr*.7,0,-rr);x.quadraticCurveTo(rr*.18,-rr*.7,rr*.13,0);x.closePath();x.fill();x.restore()}}
      x.fillStyle='#f4eadc';x.beginPath();x.arc(fx,fy,r*.34,0,7);x.fill();x.strokeStyle='#7a5a4a';x.lineWidth=1;for(let i=0;i<20;i++){const a=i/20*6.28;x.beginPath();x.moveTo(fx,fy);x.lineTo(fx+Math.cos(a)*r*.38,fy+Math.sin(a)*r*.38);x.stroke()}});
    x.fillStyle='#3f8a46';for(const[a,l]of[[-2.4,40],[-.7,36],[-1.9,30]]){x.save();x.translate(85,166);x.rotate(a);x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(l*.3,-9,l,0);x.quadraticCurveTo(l*.3,9,0,0);x.fill();x.restore()}
  }else if(kind==='penguin'){
    x.fillStyle='#8a8f98';x.beginPath();x.moveTo(10,208);x.lineTo(24,170);x.lineTo(70,160);x.lineTo(110,172);x.lineTo(160,206);x.closePath();x.fill();x.fillStyle='#6a6f78';x.beginPath();x.moveTo(40,208);x.lineTo(56,184);x.lineTo(100,190);x.lineTo(120,208);x.closePath();x.fill();
    const peng=(px,py,sc)=>{x.save();x.translate(px,py);x.scale(sc,sc);x.fillStyle='#14161c';x.beginPath();x.ellipse(0,-34,19,34,0,0,7);x.fill();x.beginPath();x.arc(0,-72,13,0,7);x.fill();
      x.fillStyle='#f4f4f4';x.beginPath();x.ellipse(0,-30,12,28,0,0,7);x.fill();x.beginPath();x.ellipse(0,-70,8,10,0,0,7);x.fill();
      x.strokeStyle='#14161c';x.lineWidth=3;x.beginPath();x.moveTo(-9,-50);x.quadraticCurveTo(-11,-20,0,-12);x.quadraticCurveTo(11,-20,9,-50);x.stroke();
      x.fillStyle='#f08aa0';x.beginPath();x.ellipse(-6,-74,4,3,0,0,7);x.ellipse(6,-74,4,3,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(-6,-75,1.6,0,7);x.arc(6,-75,1.6,0,7);x.fill();x.fillStyle='#14161c';x.beginPath();x.arc(-6,-75,.9,0,7);x.arc(6,-75,.9,0,7);x.fill();
      x.fillStyle='#2a2c32';x.beginPath();x.moveTo(-4,-70);x.lineTo(4,-70);x.lineTo(0,-62);x.closePath();x.fill();
      x.fillStyle='#14161c';x.beginPath();x.ellipse(-19,-36,5,18,.25,0,7);x.ellipse(19,-36,5,18,-.25,0,7);x.fill();x.fillStyle='#f08a5a';x.beginPath();x.ellipse(-8,2,9,4,0,0,7);x.ellipse(8,2,9,4,0,0,7);x.fill();x.restore()};
    peng(60,172,1.05);peng(118,184,.8);
  }else if(kind==='braai'){
    x.fillStyle='rgba(0,0,0,.22)';x.beginPath();x.ellipse(85,204,60,6,0,0,7);x.fill();
    x.strokeStyle='#2a2a30';x.lineWidth=5;x.beginPath();x.moveTo(56,204);x.lineTo(66,150);x.moveTo(114,204);x.lineTo(104,150);x.stroke();
    const bg=x.createLinearGradient(30,0,140,0);bg.addColorStop(0,'#2a2a30');bg.addColorStop(.5,'#5a5a62');bg.addColorStop(1,'#222228');x.fillStyle=bg;x.beginPath();x.ellipse(85,146,62,22,0,0,Math.PI);x.lineTo(23,146);x.closePath();x.fill();x.fillStyle='#14141a';x.beginPath();x.ellipse(85,146,62,18,0,0,7);x.fill();
    const fg=x.createRadialGradient(85,142,2,85,142,44);fg.addColorStop(0,'#ffe27a');fg.addColorStop(.5,'#ff8a2a');fg.addColorStop(1,'rgba(200,40,10,.2)');x.fillStyle=fg;x.beginPath();x.ellipse(85,142,48,14,0,0,7);x.fill();
    x.strokeStyle='#9aa0a8';x.lineWidth=1.4;for(let i=0;i<9;i++){x.beginPath();x.moveTo(42+i*11,132);x.lineTo(42+i*11,154);x.stroke()}
    x.strokeStyle='#8a2a1c';x.lineWidth=9;x.lineCap='round';for(let i=0;i<3;i++){x.beginPath();x.moveTo(50+i*6,136+i*5);x.quadraticCurveTo(85,130+i*5,120-i*6,138+i*5);x.stroke()}x.strokeStyle='#b8442a';x.lineWidth=5;for(let i=0;i<3;i++){x.beginPath();x.moveTo(52+i*6,135+i*5);x.quadraticCurveTo(85,129+i*5,118-i*6,137+i*5);x.stroke()}
    x.strokeStyle='rgba(220,220,230,.3)';x.lineWidth=3;for(let i=0;i<4;i++){x.beginPath();x.moveTo(60+i*14,118);x.bezierCurveTo(52+i*14,96,76+i*14,84,66+i*14,60);x.stroke()}
    x.fillStyle='#fffaf0';rrcP(x,52,28,66,24,5);x.fillStyle='#b01c2c';x.font='700 12px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('BRAAI',85,40);
  }else if(kind==='pumpkin'){
    const pump=(cx,cy,rx,ry)=>{const g=x.createRadialGradient(cx-rx*.3,cy-ry*.3,2,cx,cy,rx);g.addColorStop(0,'#ffb347');g.addColorStop(.7,'#f0791f');g.addColorStop(1,'#b84a0a');x.fillStyle=g;x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,7);x.fill();x.strokeStyle='rgba(120,50,5,.35)';x.lineWidth=2;for(let k=-2;k<=2;k++){x.beginPath();x.ellipse(cx,cy,rx*(.25+Math.abs(k)*.22),ry,0,-Math.PI/2,Math.PI/2,k<0);x.stroke()}x.fillStyle='#5a7a2a';x.fillRect(cx-3,cy-ry-7,6,10);leaf(cx+3,cy-ry-2,16,-.4,'#6a9a3a')};
    pump(55,170,40,32);pump(112,178,32,26);pump(86,130,26,22);
  }
  return c;
}
let PROPIMGX=0;
function drawProp(kind,side,z,seed){
  const img=PROPIMG[kind];if(!img||z<.9||z>46)return;
  const s=focal/z,hU=({giraffe:4.4,elephant:3.0,zebra:2.0,lion:1.5,rhino:1.9,springbok:1.6,meerkat:1.0,calavera:1.7,conv:2.2,chicken:2.2,cafeparis:2.2,boulangerie:2.2,phonebox:1.9,shishi:1.5,teahouse:2.4,dumpling:1.8,hotdog:1.6,subway:1.7,macarons:1.9,pocha:1.8,kpop:2.7,ofrenda:1.8,marigold:1.0,taberna:2.2,pizzeria:2.2,trattoria:2.2,nobori:2.0,yatai:1.9,maneki:1.15,snowman:1.9,sunflower:1.7,orchid:1.2,pumpkin:.7,lemonade:1.55,icecream:1.55,umbrella:1.95,sign:1.9,toro:1.2,vending:1.7,spaghetti:1.3,pizza:1.6,vespa:1.0,paella:1.5,sangria:1.3,protea:1.2,penguin:1.1,braai:1.5})[kind]||.8,h=hU*s*((kind==='pizzeria'||kind==='trattoria'||kind==='taberna'||M.nature)?1:.85),w=h*img.width/img.height,shop=BIGSHOP(kind),wild=!!M.nature,X=PX(side*(shop?3.85:wild?2.6+hsh(seed*7)*2.2:2.02+hsh(seed*7)*.1),z),Yg=PY(0,z);
  ctx.globalAlpha=clamp(1-(z-26)/20,.3,1);ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(X+.08*s,Yg,w*.34,.06*s,0,0,7);ctx.fill();
  ctx.save();ctx.translate(X,Yg);if((shop||wild)&&side>0)ctx.scale(-1,1);if(wild)ctx.translate(0,-Math.abs(Math.sin(tNow*1.6+seed*1.7))*.015*s);if(kind==='orchid'||kind==='sunflower')ctx.transform(1,0,Math.sin(tNow*1.3+seed)*.015,1,0,0);ctx.drawImage(img,-w/2,-h,w,h);ctx.restore();ctx.globalAlpha=1;
}
/* ---------- Wetter: Schnee, Blütenblätter, Herbstlaub (langsam wie im Anime) ---------- */
function drawWeather(){
  if(!M.weather)return;
  const t=tNow;
  if(M.weather==='snow'){ctx.fillStyle='#fff';for(let i=0;i<160;i++){const d=hsh(i*5+1),r=.7+d*2.8,fall=26+d*60,xx=((hsh(i)*W+Math.sin(t*.8+i)*(10+d*14)-camX*30*d)%W+W)%W,yy=(hsh(i*3)*Hc+t*fall)%Hc;ctx.globalAlpha=.45+d*.5;ctx.beginPath();ctx.arc(xx,yy,r,0,7);ctx.fill()}ctx.globalAlpha=1}
  else if(M.weather==='petals'){for(let i=0;i<70;i++){const d=hsh(i*5+1),fall=18+d*26,xx=((hsh(i)*W+Math.sin(t*.6+i)*30-camX*24*d+t*9)%W+W)%W,yy=(hsh(i*3)*Hc+t*fall)%Hc;ctx.save();ctx.translate(xx,yy);ctx.rotate(t*.8+i);ctx.globalAlpha=.55+d*.4;const pc=M.petalCols||['#ffc4d8','#ffe3ee'];ctx.fillStyle=pc[i%pc.length];ctx.beginPath();ctx.ellipse(0,0,3+d*4,2+d*2.2,0,0,7);ctx.fill();ctx.restore()}ctx.globalAlpha=1}
  else if(M.weather==='confetti'){const CC=['#ff4d6d','#ffd23f','#3ec6e0','#7cff6b','#b77aff','#ff8a3d','#ffffff'];for(let i=0;i<70;i++){const d=hsh(i*5+1),fall=40+d*70,xx=((hsh(i)*W+Math.sin(t*1.3+i)*20-camX*20*d)%W+W)%W,yy=(hsh(i*3)*Hc+t*fall)%Hc;ctx.save();ctx.translate(xx,yy);ctx.rotate(t*2+i);ctx.globalAlpha=.75;ctx.fillStyle=CC[i%CC.length];ctx.fillRect(-3,-1.6,6,3.2);ctx.restore()}ctx.globalAlpha=1}
  else if(M.weather==='leaves'){const lc=M.treeCols;for(let i=0;i<34;i++){const d=hsh(i*5+1),fall=15+d*16,xx=((hsh(i)*W+Math.sin(t*.55+i)*34-camX*26*d)%W+W)%W,yy=(hsh(i*3)*Hc+t*fall)%Hc;ctx.save();ctx.translate(xx,yy);ctx.rotate(Math.sin(t*.7+i)*1.1+i);ctx.globalAlpha=.6+d*.35;ctx.fillStyle='rgb('+lc[i%lc.length]+')';leafShape(9+d*10);ctx.restore()}ctx.globalAlpha=1}
}
function drawTorii(z){
  if(z<.9||z>70)return;
  const R2=[205,42,34],K=[30,26,32];
  box3(-2.2,-1.9,0,3.15,z,z+.5,R2);box3(1.9,2.2,0,3.15,z,z+.5,R2);
  box3(-2.35,2.35,2.55,2.78,z+.1,z+.4,R2);box3(-2.75,2.75,3.15,3.42,z,z+.5,K);box3(-2.6,2.6,3.0,3.15,z+.05,z+.45,R2);
  box3(-.28,.28,2.8,3.14,z+.15,z+.35,[240,200,60]);
  box3(-2.3,-1.8,0,.3,z-.05,z+.55,K);box3(1.8,2.3,0,.3,z-.05,z+.55,K);
}
function drawPaifang(z){
  if(z<.9||z>70)return;
  const R2=[205,36,36],G2=[236,190,40],K=[40,24,20],B=[28,60,130];
  for(const cx of[-2.1,-.7,.7,2.1])box3(cx-.17,cx+.17,0,3.1,z,z+.4,R2);
  box3(-2.5,2.5,2.45,2.7,z-.05,z+.45,B);box3(-2.5,2.5,2.7,2.78,z-.05,z+.45,G2);
  box3(-2.7,2.7,3.1,3.38,z-.25,z+.65,G2);box3(-2.9,2.9,3.38,3.52,z-.35,z+.75,[250,214,90]);box3(-1.5,1.5,3.5,3.82,z-.1,z+.5,G2);box3(-1.7,1.7,3.82,3.95,z-.2,z+.6,[250,214,90]);
  box3(-.8,.8,2.78,3.1,z+.1,z+.3,K);
  const zz=z+.32,sc=focal/zz,X=PX(0,zz),Y=PY(2.94,zz);ctx.font='700 '+clamp(sc*.26,8,60)+'px "Noto Sans SC","Noto Sans CJK SC","Microsoft YaHei",serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#ffd23f';ctx.fillText('上海',X,Y);
  for(const cx of[-1.4,1.4])box3(cx-.12,cx+.12,1.2,1.5,z+.05,z+.35,[255,120,60]);
}
function drawPicadoString(z,n){
  if(z<1.3||z>52)return;
  const s=focal/z,cols=['#ff4d9a','#ffb02e','#7c4dff','#2ec4b6','#ffd23f','#ff6f3c'],pts=[];
  for(let k=0;k<9;k++)pts.push([PX(-2.3+k*.575,z),PY(3.2-.34*Math.sin(k/8*Math.PI),z)]);
  ctx.strokeStyle=fc([60,40,40],z,1);ctx.lineWidth=Math.max(1,.02*s);ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(const p of pts)ctx.lineTo(p[0],p[1]);ctx.stroke();
  for(let k=0;k<8;k++){const a=pts[k],b2=pts[k+1],mx=(a[0]+b2[0])/2,my=(a[1]+b2[1])/2,fw=Math.abs(b2[0]-a[0])*.9,fh=.42*s,col=cols[(k+n)%6],sw=Math.sin(tNow*1.8+k+n)*fw*.04;
    ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(mx-fw/2,my);ctx.lineTo(mx+fw/2,my);ctx.lineTo(mx+fw/2+sw,my+fh*.9);for(let q=0;q<4;q++){ctx.lineTo(mx+fw/2-(q+.5)*fw/4+sw,my+fh);ctx.lineTo(mx+fw/2-(q+1)*fw/4+sw,my+fh*.9)}ctx.closePath();ctx.fill();
    if(fw>6){ctx.fillStyle='rgba(255,255,255,.7)';for(let q=0;q<3;q++){ctx.beginPath();ctx.ellipse(mx-fw*.25+q*fw*.25+sw*.5,my+fh*.45,fw*.07,fh*.1,0,0,7);ctx.fill()}ctx.beginPath();ctx.arc(mx+sw*.5,my+fh*.2,fw*.06,0,7);ctx.fill()}}
}
function drawBulbString(z,n){
  if(z<1.3||z>46)return;
  const s=focal/z,nc=M.neonCols||[[255,50,150],[0,240,255]],pts=[],N=13,tt=Math.floor(tNow*5);
  for(let k=0;k<N;k++){pts.push([PX(-2.5+k*(5/(N-1)),z),PY(3.4-.45*Math.sin(k/(N-1)*Math.PI),z)])}
  ctx.strokeStyle=fc([40,30,50],z,1);ctx.lineWidth=Math.max(1,.015*s);ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(const p of pts)ctx.lineTo(p[0],p[1]);ctx.stroke();
  const r=Math.max(1.5,.07*s);
  pts.forEach((p,k)=>{const on=(((k+tt+n)%3)+3)%3!==0,c=nc[(((k+n)%nc.length)+nc.length)%nc.length];
    if(on){if(z<20){ctx.fillStyle=rgba(c,.18);ctx.fillRect(p[0]-r*2.4,p[1]-r*2.4,r*4.8,r*4.8)}ctx.fillStyle=rgba(c,1)}else ctx.fillStyle=rgba(c,.28);
    ctx.beginPath();ctx.arc(p[0],p[1]+r,r,0,7);ctx.fill()});
}
function drawBunting(z,n){
  if(z<1.3||z>50)return;
  const s=focal/z,cols=M.bunting,N=14,pts=[];
  for(let k=0;k<N;k++)pts.push([PX(-2.5+k*(5/(N-1)),z),PY(3.6-.5*Math.sin(k/(N-1)*Math.PI),z)]);
  ctx.strokeStyle=fc([60,50,50],z,1);ctx.lineWidth=Math.max(1,.014*s);ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(const p of pts)ctx.lineTo(p[0],p[1]);ctx.stroke();
  const fw=.2*s,fh=.3*s,sway=Math.sin(tNow*2+n)*.02*s;
  for(let k=0;k<N-1;k++){const a=pts[k],b=pts[k+1],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,c=cols[(k+n)%cols.length];ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(a[0]+fw*.15,a[1]);ctx.lineTo(b[0]-fw*.15,b[1]);ctx.lineTo(mx+sway,my+fh);ctx.closePath();ctx.fill();ctx.fillStyle='rgba(255,255,255,.14)';ctx.beginPath();ctx.moveTo(a[0]+fw*.15,a[1]);ctx.lineTo(mx,a[1]);ctx.lineTo(mx+sway,my+fh);ctx.closePath();ctx.fill()}
}
function drawFlowerBeds(n,SP){
  const cols=M.flowerCols||['#ff5c8a','#ffd23f','#ffffff','#b77aff','#ff8a3d'];
  for(const sd of[-1,1]){
    const z0=PZ+n*SP-G.D,z1=z0+SP;if(z1<1.2||z0>44)continue;
    const zz0=Math.max(z0,1.2);
    // Beet: dunkelgrüne Fläche am Straßenrand
    poly([[sd*1.62,0,zz0],[sd*2.2,0,zz0],[sd*2.2,0,z1],[sd*1.62,0,z1]],fc([40,96,52],zz0,.8));
    for(let k=0;k<22;k++){
      const hz=hsh(n*61+k*7+(sd>0?3:0)),z=z0+hz*SP;if(z<1.3||z>42)continue;
      const x=sd*(1.7+hsh(n*37+k*11)*.45),s=focal/z,u=.12*s*(.8+hsh(k+n)*.5),X=PX(x,z),Y=PY(0,z),col=cols[Math.floor(hsh(n*13+k*5)*cols.length)];
      ctx.strokeStyle=fc([50,130,60],z,1);ctx.lineWidth=Math.max(1,u*.12);ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X+Math.sin(tNow+k)*u*.05,Y-u*1.1);ctx.stroke();
      const cx=X+Math.sin(tNow+k)*u*.05,cy=Y-u*1.15;ctx.fillStyle=col;
      if(u>7){for(let q=0;q<6;q++){const a=q*1.047+k;ctx.beginPath();ctx.ellipse(cx+Math.cos(a)*u*.34,cy+Math.sin(a)*u*.34,u*.28,u*.2,a,0,7);ctx.fill()}ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.arc(cx,cy,u*.2,0,7);ctx.fill()}
      else{ctx.beginPath();ctx.arc(cx,cy,Math.max(1.2,u*.5),0,7);ctx.fill()}
    }
  }
}
function drawLanternString(z,n){
  if(z<1.3||z>52)return;
  const s=focal/z,cols=['#e63946','#fff4e0','#ff7aa8','#ffd23f'],pts=[];
  for(let k=0;k<9;k++){pts.push([PX(-2.3+k*.575,z),PY(3.25-.38*Math.sin(k/8*Math.PI),z)])}
  ctx.strokeStyle=fc([50,36,36],z,1);ctx.lineWidth=Math.max(1,.02*s);ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(const p of pts)ctx.lineTo(p[0],p[1]);ctx.stroke();
  pts.forEach((p,k)=>{const r=.17*s,col=cols[(k+n)%4],hc=hx(col);
    if(z<28)glow(p[0],p[1]+r,r*3,[hc[0],hc[1],hc[2]],.32);
    const g=ctx.createRadialGradient(p[0]-r*.2,p[1]+r*.8,r*.1,p[0],p[1]+r,r*1.1);g.addColorStop(0,'rgba(255,255,230,.95)');g.addColorStop(.4,col);g.addColorStop(1,shade(col,.55));
    ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(p[0],p[1]+r,r*.72,r,0,0,7);ctx.fill();
    ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=Math.max(.6,r*.06);ctx.beginPath();for(let q=-2;q<=2;q++){ctx.moveTo(p[0]-r*.7,p[1]+r+q*r*.34);ctx.lineTo(p[0]+r*.7,p[1]+r+q*r*.34)}ctx.stroke();
    ctx.fillStyle='#1c1820';ctx.fillRect(p[0]-r*.3,p[1]+r*.02,r*.6,r*.16);ctx.fillRect(p[0]-r*.3,p[1]+r*1.84,r*.6,r*.16)});
}
function drawBuildings(){
  const SP=6.5,n0=Math.floor((G.D-8)/SP),n1=Math.floor((G.D+78)/SP),wmin=M.wmin||2.4,wmax=M.wmax||4.8;
  for(let n=n1;n>=n0;n--){
    for(const sd of(M.nature?[]:[-1,1])){
      const k=sd>0?1:2,h1=hsh(n*7+k),h2=hsh(n*13+k*5),h3=hsh(n*31+k*3),h4=hsh(n*17+k*9);
      const hg=M.hmin+h1*(M.hmax-M.hmin),wd=wmin+h2*(wmax-wmin),inner=2.25+h3*.8;
      const x0=sd<0?-inner-wd:inner,x1=sd<0?-inner:inner+wd,za=PZ+n*SP-G.D;
      drawBuilding(x0,x1,hg,za,za+SP*.86,M.bc[Math.floor(h2*M.bc.length)],M.styles[Math.floor(h4*M.styles.length)],n*2+(sd>0?1:0));
    }
    const zl=PZ+n*SP-G.D+SP*.15,zt=PZ+n*SP-G.D+SP*.6;
    drawLamp(1,zl);drawLamp(-1,zl+SP*.5);
    {const m=((n%12)+12)%12,it=M.sparse&&M.sparse[m];
      if(it){const zz=PZ+n*SP-G.D+SP*.5;if(it[0]==='xmas')drawXmas(it[1],zz,n);else drawProp(it[0],it[1],zz,n)}
      else drawTree(n%2?1:-1,zt,n)}
    {const m2=((n%12)+12)%12,sp2=M.sparseProps&&M.sparseProps[m2];if(sp2)drawProp(sp2[0],sp2[1],PZ+n*SP-G.D+SP*.45,n+11)}
    if(M.gates&&M.gates.includes(((n%12)+12)%12))(M.gateKind==='paifang'?drawPaifang:drawTorii)(PZ+n*SP-G.D+SP*.3);
    if(M.picado&&n%3===1)drawPicadoString(PZ+n*SP-G.D+SP*.55,n);
    if(M.lanternStrings&&n%4===1)drawLanternString(PZ+n*SP-G.D+SP*.55,n);
    if(M.bulbStrings&&n%2===1)drawBulbString(PZ+n*SP-G.D+SP*.55,n);
    if(M.bunting&&n%2===0)drawBunting(PZ+n*SP-G.D+SP*.55,n);
    if(M.flowerBeds)drawFlowerBeds(n,SP);
    if(M.props&&hsh(n*23)<(M.propDensity!=null?M.propDensity:.75))drawProp(M.props[n%M.props.length],n%2?-1:1,PZ+n*SP-G.D+SP*.45,n);
    if(M.props&&hsh(n*29)<(M.propDensity!=null?M.propDensity*.5:.5))drawProp(M.props[(n+1)%M.props.length],n%2?1:-1,PZ+n*SP-G.D+SP*.85,n+5);
    if(M.road!=='dust'&&M.road!=='neon'&&!M.nature){
      if((M.crowd||M.busy)&&hsh(n*41+3)<.6){const side=hsh(n*43)<.5?1:-1,zp=PZ+n*SP-G.D+SP*hsh(n*47);drawPed(side*(2.05+hsh(n*53)*.5),zp,n+7)}
      if(hsh(n*5+1)<((M.crowd||M.busy)?.95:.75)){const side=hsh(n*9)<.5?-1:1,zp=PZ+n*SP-G.D+SP*hsh(n*3);drawPed(side*(2.1+hsh(n*11)*.45),zp,n)}
      if(hsh(n*13+2)<.4){const side=hsh(n*9)<.5?1:-1,zp=PZ+n*SP-G.D+SP*hsh(n*17);drawPed(side*(2.2+hsh(n*19)*.4),zp,n+3)}
      if(n%6===2)drawTrafficLight(n%2?1:-1,PZ+n*SP-G.D+SP*.3);
    }
  }
}
const SKT=(o)=>H(Object.assign({shoe:'#c9a36a',sole:'#8a6a3a'},o));
const MUERTOS_PEDS=[
  SKT({build:'f',h:1.62,skin:'#f0cdb0',hair:'#14100f',hairHi:'#3a302c',style:'flowers',top:'#7a1f5a',topType:'blouse',bot:'#e04a8a',botType:'skirt',long:true,obi:'#ffb02e',shoe:'#8a2a4a',sole:'#4a1428'}),
  SKT({build:'m',h:1.78,skin:'#e0b090',hair:'#14100f',style:'hat',cap:'#1c1820',hatBand:'#d9b13b',top:'#16161c',topType:'suit',bot:'#16161c',botType:'pants',tie:'#e04a8a',shoe:'#0c0c10',sole:'#000'}),
  SKT({build:'m',h:1.76,skin:'#f2efe2',hair:'#f2efe2',style:'bald',top:'#16161c',topType:'tee',bot:'#16161c',botType:'pants',skeleton:true,shoe:'#16161c',sole:'#000'}),
  SKT({build:'f',h:1.64,skin:'#f2efe2',hair:'#14100f',style:'flowers',top:'#16161c',topType:'tank',bot:'#16161c',botType:'pants',skeleton:true,shoe:'#16161c',sole:'#000'}),
  SKT({build:'f',h:1.6,skin:'#e8bd98',hair:'#14100f',hairHi:'#3a302c',style:'braid',top:'#ff7a2a',topType:'blouse',bot:'#ff4d9a',botType:'skirt',long:true,obi:'#7c4dff',shoe:'#8a2a4a',sole:'#4a1428'}),
  SKT({build:'m',h:1.15,skin:'#f2efe2',hair:'#f2efe2',style:'bald',top:'#16161c',topType:'tee',bot:'#16161c',botType:'shorts',skeleton:true,shoe:'#16161c',sole:'#000'}),
  SKT({build:'m',h:1.8,skin:'#d9a67c',hair:'#14100f',style:'hat',cap:'#1c1820',hatBand:'#e8e8ee',top:'#1c1c24',topType:'jacket',bot:'#1c1c24',botType:'pants',shoe:'#0c0c10',sole:'#000'}),
  SKT({build:'f',h:1.64,skin:'#f0cdb0',hair:'#3a2418',hairHi:'#7a5438',style:'flowers',top:'#2ec4b6',topType:'blouse',bot:'#ffd23f',botType:'skirt',long:true,obi:'#ff4d9a',shoe:'#8a2a4a',sole:'#4a1428'})
];
const PARIS_PEDS=[
  SKT({build:'m',h:1.76,skin:'#e6bd98',hair:'#14100f',style:'hat',cap:'#16161c',hatBand:'#16161c',top:'#f4f4f6',topType:'tee',bot:'#1d2b5a',botType:'pants',shoe:'#3a2a1c',sole:'#222'}),
  SKT({build:'f',h:1.62,skin:'#f0cdb0',hair:'#3a2418',hairHi:'#7a5438',style:'bun',top:'#c8302c',topType:'blouse',bot:'#16161c',botType:'skirt',shoe:'#16161c',sole:'#000'}),
  SKT({build:'f',h:1.64,skin:'#f0cdb0',hair:'#14100f',style:'hat',cap:'#16161c',hatBand:'#c8302c',top:'#ffffff',topType:'tee',bot:'#1d2b5a',botType:'jeans',shoe:'#f4f4f4',sole:'#ddd'}),
  SKT({build:'m',h:1.78,skin:'#e0b890',hair:'#2a1c12',style:'short',top:'#d8c8a8',topType:'jacket',bot:'#2a2f3a',botType:'pants',shoe:'#3a2a1c',sole:'#222',pack:'#5a3a22'}),
  SKT({build:'f',h:1.6,skin:'#e8bd98',hair:'#6a4028',style:'ponytail',top:'#f4a0b8',topType:'blouse',bot:'#f4f4f6',botType:'skirt',shoe:'#f4d0d8',sole:'#ddd'}),
  SKT({build:'m',h:1.74,skin:'#d9a67c',hair:'#14100f',style:'hat',cap:'#16161c',hatBand:'#16161c',top:'#2a3f8a',topType:'jacket',bot:'#f2f2f2',botType:'pants',shoe:'#16161c',sole:'#000'})
];
const CN_PEDS=[
  SKT({build:'f',h:1.6,skin:'#f0cdb0',hair:'#14100f',hairHi:'#3a302c',style:'bun',top:'#d6283a',topType:'blouse',bot:'#d6283a',botType:'skirt',long:true,obi:'#ffd23f',shoe:'#8a2a3a',sole:'#4a1428'}),
  SKT({build:'m',h:1.74,skin:'#e6bd98',hair:'#14100f',style:'short',top:'#1f3a7a',topType:'jacket',bot:'#1f3a7a',botType:'pants',shoe:'#16161c',sole:'#000'}),
  SKT({build:'f',h:1.62,skin:'#f0cdb0',hair:'#14100f',style:'ponytail',top:'#7a3ac8',topType:'blouse',bot:'#7a3ac8',botType:'skirt',long:true,obi:'#ffe08a',shoe:'#2a1650',sole:'#000'}),
  SKT({build:'m',h:1.76,skin:'#e0b890',hair:'#14100f',style:'short',top:'#2a2e3a',topType:'suit',bot:'#2a2e3a',botType:'pants',tie:'#d6283a',shoe:'#14141a',sole:'#000'}),
  SKT({build:'f',h:1.6,skin:'#f0cdb0',hair:'#14100f',style:'long',top:'#ffe08a',topType:'tee',bot:'#ffffff',botType:'skirt',shoe:'#f4f4f4',sole:'#ddd'}),
  SKT({build:'f',h:1.58,skin:'#f0cdb0',hair:'#14100f',style:'bun',top:'#2ec4b6',topType:'blouse',bot:'#2ec4b6',botType:'skirt',long:true,obi:'#d6283a',shoe:'#1c1c22',sole:'#101014'})
];
const NY_PEDS=[
  SKT({build:'m',h:1.78,skin:'#e0b890',hair:'#2a1c12',style:'short',top:'#2a2e3a',topType:'suit',bot:'#2a2e3a',botType:'pants',tie:'#d6283a',shoe:'#14141a',sole:'#000',pack:'#3a3a3a'}),
  SKT({build:'f',h:1.64,skin:'#8a5a3a',hair:'#14100f',style:'ponytail',top:'#ffd23f',topType:'hoodie',bot:'#1c1c22',botType:'leggings',shoe:'#ffffff',sole:'#ddd'}),
  SKT({build:'m',h:1.74,skin:'#b98258',hair:'#14100f',style:'cap',cap:'#d6283a',top:'#f4f4f6',topType:'tee',bot:'#1d2b5a',botType:'jeans',shoe:'#d6283a',sole:'#fff'}),
  SKT({build:'f',h:1.62,skin:'#f0cdb0',hair:'#6a4028',style:'long',top:'#3ec6e0',topType:'jacket',bot:'#1c1c22',botType:'pants',shoe:'#f4f4f4',sole:'#ddd',pack:'#7a3ac8'}),
  SKT({build:'m',h:1.8,skin:'#6a4430',hair:'#0c0806',style:'buzz',top:'#7a3ac8',topType:'hoodie',bot:'#2a2f3a',botType:'jeans',shoe:'#ff8a3d',sole:'#fff'}),
  SKT({build:'f',h:1.66,skin:'#e8bd98',hair:'#14100f',style:'bun',top:'#ff4d9a',topType:'blouse',bot:'#2a2f3a',botType:'skirt',shoe:'#16161c',sole:'#000'})
];
const UK_PEDS=[
  SKT({build:'m',h:1.8,skin:'#e8bd98',hair:'#14100f',style:'hat',cap:'#1a1612',hatBand:'#1a1612',top:'#c4262e',topType:'jacket',bot:'#1d2b5a',botType:'pants',shoe:'#0c0c10',sole:'#000'}),
  SKT({build:'f',h:1.62,skin:'#f0cdb0',hair:'#8a5a2a',style:'long',top:'#3a5fb8',topType:'jacket',bot:'#c4262e',botType:'skirt',shoe:'#f4f4f4',sole:'#ddd'}),
  SKT({build:'m',h:1.76,skin:'#d9a67c',hair:'#14100f',style:'short',top:'#2a2e3a',topType:'suit',bot:'#2a2e3a',botType:'pants',tie:'#c4262e',shoe:'#14141a',sole:'#000'}),
  SKT({build:'f',h:1.64,skin:'#8a5a3a',hair:'#14100f',style:'bun',top:'#ffd23f',topType:'blouse',bot:'#3a5fb8',botType:'jeans',shoe:'#f4f4f4',sole:'#ddd'}),
  SKT({build:'m',h:1.74,skin:'#f0cdb0',hair:'#d9a64a',style:'short',top:'#2a8a4a',topType:'hoodie',bot:'#2a2f3a',botType:'jeans',shoe:'#f2f2f2',sole:'#ddd'}),
  SKT({build:'f',h:1.6,skin:'#f0cdb0',hair:'#14100f',style:'ponytail',top:'#c4262e',topType:'tee',bot:'#1d2b5a',botType:'shorts',shoe:'#f4f4f4',sole:'#ddd'})
];
const KR_PEDS=[
  SKT({build:'f',h:1.6,skin:'#f0cdb0',hair:'#14100f',hairHi:'#3a302c',style:'bun',top:'#ffc6d8',topType:'blouse',bot:'#5a6fe0',botType:'skirt',long:true,obi:'#ff6a9a',shoe:'#f4f4f4',sole:'#ddd'}),
  SKT({build:'m',h:1.74,skin:'#e6bd98',hair:'#14100f',style:'hat',cap:'#16161c',hatBand:'#16161c',top:'#efe6cc',topType:'jacket',bot:'#3a4f9a',botType:'pants',shoe:'#f2f2f2',sole:'#ddd'}),
  SKT({build:'f',h:1.6,skin:'#f0cdb0',hair:'#14100f',hairHi:'#3a302c',style:'long',top:'#ffffff',topType:'blouse',bot:'#1d2b5a',botType:'skirt',shoe:'#1c1c22',sole:'#101014',pack:'#2a3f8a'}),
  SKT({build:'m',h:1.72,skin:'#e6bd98',hair:'#14100f',style:'short',top:'#ffffff',topType:'tee',bot:'#1d2b5a',botType:'pants',shoe:'#1c1c22',sole:'#101014',pack:'#2a3f8a'}),
  SKT({build:'f',h:1.62,skin:'#f0cdb0',hair:'#3a2418',hairHi:'#7a5438',style:'ponytail',top:'#e8e2da',topType:'hoodie',bot:'#cfd6e4',botType:'jeans',shoe:'#ffffff',sole:'#ffffff'}),
  SKT({build:'m',h:1.78,skin:'#e8c4a0',hair:'#14100f',style:'short',top:'#d9cdb8',topType:'jacket',bot:'#2a2f3a',botType:'pants',shoe:'#f2f2f2',sole:'#ddd',pack:'#3a3a3a'}),
  SKT({build:'f',h:1.58,skin:'#f0cdb0',hair:'#14100f',hairHi:'#3a302c',style:'bun',top:'#ffe08a',topType:'blouse',bot:'#ffe08a',botType:'skirt',long:true,obi:'#e04a6a',shoe:'#f4f4f4',sole:'#ddd'}),
  SKT({build:'m',h:1.76,skin:'#e0b890',hair:'#14100f',style:'short',top:'#2a2e3a',topType:'suit',bot:'#2a2e3a',botType:'pants',tie:'#3a5fb8',shoe:'#14141a',sole:'#000'}),
  SKT({build:'f',h:1.64,skin:'#eec3a0',hair:'#14100f',hairHi:'#3a302c',style:'ponytail',top:'#c8d8f0',topType:'hoodie',bot:'#ffffff',botType:'skirt',shoe:'#f2f2f2',sole:'#ffffff'})
];
const JP_PEDS=[
  SKT({build:'f',h:1.6,skin:'#f0cdb0',hair:'#14100f',hairHi:'#3a302c',style:'bun',top:'#f4a0b8',topType:'blouse',bot:'#f4a0b8',botType:'skirt',long:true,obi:'#3a5fb8',shoe:'#8a5a2a',sole:'#4a3018'}),
  SKT({build:'m',h:1.74,skin:'#e6bd98',hair:'#14100f',style:'short',top:'#2a3f8a',topType:'jacket',bot:'#2a3f8a',botType:'skirt',long:true,obi:'#e8c46a',shoe:'#8a5a2a',sole:'#4a3018'}),
  SKT({build:'f',h:1.6,skin:'#f0cdb0',hair:'#14100f',hairHi:'#3a302c',style:'long',top:'#ffffff',topType:'blouse',bot:'#243a6a',botType:'skirt',shoe:'#1c1c22',sole:'#101014',pack:'#8a3b3b'}),
  SKT({build:'m',h:1.72,skin:'#e6bd98',hair:'#14100f',style:'short',top:'#1b2646',topType:'jacket',bot:'#1b2646',botType:'pants',shoe:'#1c1c22',sole:'#101014',pack:'#3a3a3a'}),
  SKT({build:'m',h:1.76,skin:'#e0b890',hair:'#14100f',style:'short',top:'#2a2e3a',topType:'suit',bot:'#2a2e3a',botType:'pants',tie:'#b02a3a',shoe:'#14141a',sole:'#000'}),
  SKT({build:'f',h:1.62,skin:'#f0cdb0',hair:'#3a2418',hairHi:'#7a5438',style:'ponytail',top:'#ffe08a',topType:'hoodie',bot:'#3a4f78',botType:'jeans',shoe:'#f2f2f2',sole:'#ffffff'}),
  SKT({build:'f',h:1.58,skin:'#f0cdb0',hair:'#14100f',hairHi:'#3a302c',style:'bun',top:'#e04a5a',topType:'blouse',bot:'#e04a5a',botType:'skirt',long:true,obi:'#ffe08a',shoe:'#8a5a2a',sole:'#4a3018'})
];
const SUMMER_PEDS=[
  SKT({build:'m',h:1.76,skin:'#d9a67c',hair:'#3a281a',style:'short',top:'#3ec6e0',topType:'tee',bot:'#f2f2f2',botType:'shorts'}),
  SKT({build:'f',h:1.64,skin:'#eec3a0',hair:'#7a4a28',hairHi:'#b07a48',style:'ponytail',top:'#ff6f91',topType:'tank',bot:'#ffffff',botType:'skirt',bare:true}),
  SKT({build:'m',h:1.8,skin:'#8a5a3a',hair:'#0f0b08',style:'hat',cap:'#f0d890',top:'#1f77d0',topType:'tank',bot:'#1f77d0',botType:'shorts'}),
  SKT({build:'f',h:1.66,skin:'#f0cdb0',hair:'#c9a24a',hairHi:'#f0d27a',style:'hat',cap:'#f6e2b0',hatBand:'#ff8fa8',top:'#ffd1dc',topType:'tank',bot:'#ffd1dc',botType:'skirt',bare:true}),
  SKT({build:'m',h:1.74,skin:'#e0b090',hair:'#5a4a30',style:'buzz',top:'#ff8a3d',topType:'tee',bot:'#2d4f7a',botType:'shorts'}),
  SKT({build:'f',h:1.62,skin:'#c68a62',hair:'#1a100c',hairHi:'#3c2a20',style:'long',top:'#a8e6a1',topType:'tee',bot:'#ffffff',botType:'shorts'}),
  SKT({build:'m',h:1.82,skin:'#6a4028',hair:'#0b0b0d',style:'short',top:'#f2f2f2',topType:'tank',bot:'#e8412c',botType:'shorts'}),
  SKT({build:'m',h:1.15,skin:'#e8b894',hair:'#8a5a2a',style:'short',top:'#ffcf3d',topType:'tee',bot:'#37b6ff',botType:'shorts'}),
  SKT({build:'f',h:1.12,skin:'#f0cdb0',hair:'#6a3a1c',style:'ponytail',top:'#ff9ccd',topType:'tank',bot:'#ffffff',botType:'skirt',bare:true})
];
const PEDS=[
  H({build:'m',h:1.74,skin:'#d9a67c',top:'#8a2f2f',topType:'jacket',bot:'#2a3345',botType:'jeans',shoe:'#222',style:'short',hair:'#2a1c12'}),
  H({build:'f',h:1.62,skin:'#eec3a0',top:'#e8e0cf',topType:'blouse',bot:'#2b2f40',botType:'skirt',shoe:'#3a2a22',style:'long',hair:'#4a3020',hairHi:'#7a5a3a'}),
  H({build:'m',h:1.78,skin:'#8a5a3a',top:'#2f4f7a',topType:'hoodie',bot:'#1d1d22',botType:'pants',shoe:'#e8e8e8',style:'buzz',hair:'#0f0b08',pack:'#333'}),
  H({build:'f',h:1.66,skin:'#c68a62',top:'#4a7a5a',topType:'jacket',bot:'#222a38',botType:'leggings',shoe:'#e8e8e8',style:'ponytail',hair:'#1a100c',hairHi:'#3c2a20'}),
  H({build:'m',h:1.8,skin:'#e0b090',top:'#c9c4b8',topType:'tee',bot:'#5a5a48',botType:'pants',shoe:'#4a3a28',style:'bald',hair:'#999'}),
  H({build:'f',h:1.6,skin:'#f0d0b0',top:'#a8456a',topType:'hoodie',bot:'#2c3a5a',botType:'jeans',shoe:'#f2f2f2',style:'bun',hair:'#2a1a12'})
];
/* Prüft, ob an dieser Stelle schon ein Objekt (Baum, Laterne, Requisit, Laden) steht – dort darf kein Passant stehen */
function blockedAt(side,zw){
  const SP=6.5,nc=Math.round(zw/SP);
  for(let n=nc-3;n<=nc+3;n++){
    const base=n*SP,m=((n%12)+12)%12,dens=M.propDensity!=null?M.propDensity:.75;
    if(M.props){
      if(hsh(n*23)<dens&&((n%2)?-1:1)===side&&Math.abs(base+SP*.45-zw)<2.2)return true;
      if(hsh(n*29)<(M.propDensity!=null?M.propDensity*.5:.5)&&((n%2)?1:-1)===side&&Math.abs(base+SP*.85-zw)<2.2)return true;
    }
    const sp=M.sparseProps&&M.sparseProps[m];
    if(sp&&sp[1]===side){const wide=(sp[0]==='pizzeria'||sp[0]==='trattoria'||sp[0]==='taberna');if(Math.abs(base+SP*.45-zw)<(wide?4.4:2.6))return true}
    const it=M.sparse&&M.sparse[m];
    if(it&&it[1]===side&&Math.abs(base+SP*.5-zw)<3)return true;
    if(M.tree&&((n%2)?1:-1)===side&&Math.abs(base+SP*.6-zw)<1.8)return true;
    if(M.lamp&&((side>0&&Math.abs(base+SP*.15-zw)<.8)||(side<0&&Math.abs(base+SP*.65-zw)<.8)))return true;
    if(M.gates&&M.gates.includes(m)&&Math.abs(base+SP*.3-zw)<1.4)return true;
  }
  return false;
}
function drawPed(x,z,n){
  if(z<2.2||z>40)return;
  if(blockedAt(x<0?-1:1,z-PZ+G.D))return;
  const arr=({muertos:MUERTOS_PEDS,kr:KR_PEDS,jp:JP_PEDS,paris:PARIS_PEDS,cn:CN_PEDS,ny:NY_PEDS,uk:UK_PEDS})[M.pedList]||(M.crowd?SUMMER_PEDS:PEDS),u=focal/z,X=PX(x,z),gy=PY(0,z),sp=arr[n%arr.length],f=clamp((z-8)/(M.fogD||58),0,.85)*.85;
  ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(X,gy,.28*u,.07*u,0,0,7);ctx.fill();
  sprite(X,gy,u,sp.h+.2,sx=>paintHuman(sx,u,sp,{ph:tNow*5+n*1.7,t:tNow,air:false}),f);
}
function drawTrafficLight(side,z){
  if(z<1.2||z>45)return;
  const s=focal/z,X=PX(side*1.88,z),Yg=PY(0,z),Yt=PY(3.1,z);
  ctx.fillStyle=fc([40,42,52],z,1);ctx.fillRect(X-.04*s,Yt,.08*s,Yg-Yt);
  const bx=X-side*.35*s,by=Yt-.05*s;ctx.fillRect(bx-.09*s,by,.18*s,.5*s);ctx.fillRect(Math.min(X,bx),by+.02*s,Math.abs(X-bx),.05*s);
  const ph=Math.floor(tNow/4+z*.01)%3,cols=['#ff3b3b','#ffc83b','#3bff6a'],act=[0,1,2][(ph===0?2:ph===1?2:ph===2?1:2)];
  for(let i=0;i<3;i++){ctx.fillStyle=i===act?cols[i]:'rgba(30,30,36,1)';ctx.beginPath();ctx.arc(bx,by+.12*s+i*.14*s,.05*s,0,7);ctx.fill();if(i===act)glow(bx,by+.12*s+i*.14*s,.35*s,[hx(cols[i])[0],hx(cols[i])[1],hx(cols[i])[2]],.5)}
}

/* ---------- Hindernisse (Fahrzeuge, Absperrungen) ---------- */
const VEH={train:{h:1.5},bus:{h:1.75},taxi:{h:1.25},car:{h:1.25},rover:{h:1.15}};
function natureBoulder(cx,zf,depth,dy,seed){
  const za=Math.max(zf,.45);if(za>70)return;
  drawRock(cx,.98,1.3,za,seed,[148,136,122]);drawRock(cx+.18,.6,.8,za+.15,seed+3,[162,150,134]);
  const X=PX(cx,za),Y=PY(0,za),s=focal/za;ctx.fillStyle='rgba(90,130,60,.55)';ctx.beginPath();ctx.ellipse(X-.1*s,Y-.95*s,.22*s,.07*s,0,0,7);ctx.fill();
}
function natureLog(x0,x1,zf,dy){
  box3(x0,x1,dy,.52+dy,zf,zf+.6,[112,76,44]);
  const za=Math.max(zf,.45),X0=PX(x0,za),X1=PX(x1,za),Yt=PY(.52+dy,za),Yb=PY(dy,za),h=Yb-Yt;
  ctx.strokeStyle='rgba(40,24,10,.45)';ctx.lineWidth=1.2;ctx.beginPath();for(let i=1;i<5;i++){ctx.moveTo(X0,Yt+h*i/5);ctx.lineTo(X1,Yt+h*i/5)}ctx.stroke();
  ctx.fillStyle='#c9a06a';ctx.beginPath();ctx.ellipse(X0+h*.1,(Yt+Yb)/2,h*.18,h*.46,0,0,7);ctx.fill();ctx.strokeStyle='#8a6030';ctx.lineWidth=1;for(let r=1;r<4;r++){ctx.beginPath();ctx.ellipse(X0+h*.1,(Yt+Yb)/2,h*.18*r/4,h*.46*r/4,0,0,7);ctx.stroke()}
  ctx.fillStyle='rgba(96,140,60,.7)';ctx.beginPath();ctx.ellipse((X0+X1)/2,Yt+h*.08,(X1-X0)*.18,h*.12,0,0,7);ctx.fill();
}
function natureBranch(zf,dy){
  box3(-1.62,-1.42,dy,2.4+dy,zf,zf+.4,[96,66,40]);box3(1.42,1.62,dy,2.4+dy,zf,zf+.4,[96,66,40]);box3(-1.62,1.62,.62+dy,1.02+dy,zf,zf+.4,[104,74,44]);
  const za=Math.max(zf,.45),X0=PX(-1.62,za),X1=PX(1.62,za),Yt=PY(1.02+dy,za),Yb=PY(.62+dy,za);
  for(let i=0;i<26;i++){const t=i/25,px=X0+(X1-X0)*t,py=Yt-(Yb-Yt)*.2+Math.sin(i*2.1)*(Yb-Yt)*.3;ctx.fillStyle=['#6a9a3a','#86b048','#4f7f2e','#9ab854'][i%4];ctx.beginPath();ctx.ellipse(px,py,(Yb-Yt)*.55,(Yb-Yt)*.3,Math.sin(i)*.8,0,7);ctx.fill()}
}
function natureObs(o,zf,dy){
  if(o.type==='jump')natureLog(-1.5,1.5,zf,dy);else if(o.type==='slide')natureBranch(zf,dy);
  else{for(let l=0;l<3;l++){if(l===o.target)continue;natureBoulder((l-1)*LANE,zf,o.depth,dy,l+Math.floor(o.pos))}}
}
function drawVehicle(cx,zf,depth,col,kind,dy){
  if(M.nature){natureBoulder(cx,zf,depth,dy,Math.floor(cx*3+zf));return}
  const v=VEH[kind]||VEH.car,hv=v.h,x0=cx-.46,x1=cx+.46,za=Math.max(zf,.45);
  box3(x0,x1,dy,hv+dy,zf,zf+depth,col);
  const X0=PX(x0,za),X1=PX(x1,za),Yt=PY(hv+dy,za),Yb=PY(dy,za),w=X1-X0,h=Yb-Yt;
  if(w<4)return;
  const sx=x0>camX?x0:(x1<camX?x1:null);
  if(sx!==null){poly([[sx,hv*.52+dy,zf+.3],[sx,hv*.52+dy,zf+depth-.3],[sx,hv*.9+dy,zf+depth-.3],[sx,hv*.9+dy,zf+.3]],'rgba(20,34,60,.7)')}
  // Frontscheibe
  ctx.fillStyle='rgba(20,34,60,.85)';ctx.fillRect(X0+w*.1,Yt+h*.14,w*.8,h*.32);ctx.fillStyle='rgba(255,255,255,.22)';ctx.fillRect(X0+w*.1,Yt+h*.14,w*.3,h*.32);
  // Scheinwerfer + Stoßstange
  const hl=Math.sin(tNow*2)>-2?'rgb(255,246,180)':'#fff';ctx.fillStyle='rgba(0,0,0,.45)';ctx.fillRect(X0,Yb-h*.17,w,h*.17);
  ctx.fillStyle=hl;ctx.fillRect(X0+w*.08,Yb-h*.36,w*.2,h*.12);ctx.fillRect(X1-w*.28,Yb-h*.36,w*.2,h*.12);
  if(zf<22)glow(X0+w*.18,Yb-h*.3,w*.5,[255,240,170],.3),glow(X1-w*.18,Yb-h*.3,w*.5,[255,240,170],.3);
  ctx.fillStyle='#14141c';ctx.fillRect(X0-w*.02,Yb-h*.1,w*.16,h*.1);ctx.fillRect(X1-w*.14,Yb-h*.1,w*.16,h*.1);
  if(kind==='taxi'){ctx.fillStyle='#fff7c0';ctx.fillRect(X0+w*.36,Yt-h*.1,w*.28,h*.1);ctx.fillStyle='#14141c';for(let i=0;i<8;i++)if(i%2===0)ctx.fillRect(X0+w*.04+i*w*.115,Yb-h*.5,w*.058,h*.06)}
  if(kind==='bus'){ctx.fillStyle='#14141c';ctx.fillRect(X0+w*.16,Yt+h*.02,w*.68,h*.1);ctx.fillStyle='#ffb02e';ctx.fillRect(X0+w*.2,Yt+h*.05,w*.3,h*.04)}
  if(kind==='rover'){ctx.fillStyle='#ffd23f';ctx.fillRect(X0+w*.15,Yt+h*.52,w*.7,h*.14);ctx.fillStyle='#d4d8e8';ctx.fillRect(X0+w*.42,Yt-h*.22,w*.04,h*.22)}
}
function drawObs(o){
  if(!o.final)return;
  const dz=o.pos-G.D,zf=PZ+dz;if(zf+o.depth<.45)return;
  const sm=o.smashed;if(sm>.45)return;
  ctx.globalAlpha=clamp(o.vis,0,1);
  const dy=0;let shrunk=false;
  if(sm){const k=Math.max(0,1-sm/.45),bx=PX(0,zf),by=PY(0,zf);ctx.save();ctx.translate(bx,by);ctx.scale(k,k);ctx.translate(-bx,-by);shrunk=true} // nach dem Aufprall wird das Hindernis kleiner statt durchsichtig
  if(M.nature){natureObs(o,zf,dy)}else if(o.type==='jump'){
    box3(-1.5,1.5,dy,.55+dy,zf,zf+.5,[255,170,40]);
    const za=Math.max(zf,.45),X0=PX(-1.5,za),X1=PX(1.5,za),Yt=PY(.55+dy,za),Yb=PY(dy,za),sw=(X1-X0)/10;
    ctx.fillStyle=fc([48,30,56],za);for(let k=0;k<10;k+=2){ctx.beginPath();ctx.moveTo(X0+k*sw,Yb);ctx.lineTo(X0+(k+1)*sw,Yb);ctx.lineTo(X0+(k+1.6)*sw,Yt);ctx.lineTo(X0+(k+.6)*sw,Yt);ctx.fill()}
    for(const x of[-1.3,1.3]){const lx=PX(x,za),ly=Yt-(Yb-Yt)*.3,on=Math.sin(tNow*7+x)>0;ctx.fillStyle=on?'#ffe66d':'#7a6a20';ctx.beginPath();ctx.arc(lx,ly,Math.max(2,(Yb-Yt)*.18),0,7);ctx.fill();if(on)glow(lx,ly,(Yb-Yt)*1.2,[255,220,90],.6)}
  }else if(o.type==='slide'){
    box3(-1.62,-1.42,dy,1.7+dy,zf,zf+.4,[205,206,222]);box3(1.42,1.62,dy,1.7+dy,zf,zf+.4,[205,206,222]);
    box3(-1.62,1.62,.62+dy,1.1+dy,zf,zf+.4,[236,62,86]);
    const za=Math.max(zf,.45),X0=PX(-1.62,za),X1=PX(1.62,za),Yt=PY(1.1+dy,za),Yb=PY(.62+dy,za),sw=(X1-X0)/12;
    ctx.fillStyle=fc([255,255,255],za);for(let k=0;k<12;k+=2){ctx.beginPath();ctx.moveTo(X0+k*sw,Yb);ctx.lineTo(X0+(k+1)*sw,Yb);ctx.lineTo(X0+(k+1.5)*sw,Yt);ctx.lineTo(X0+(k+.5)*sw,Yt);ctx.fill()}
    const on=Math.sin(tNow*6)>0;for(const x of[-1.52,1.52]){const lx=PX(x,za),ly=PY(1.8+dy,za);ctx.fillStyle=on?'#ff3b3b':'#6a1b1b';ctx.beginPath();ctx.arc(lx,ly,Math.max(2,(Yb-Yt)*.14),0,7);ctx.fill();if(on)glow(lx,ly,(Yb-Yt)*1.1,[255,60,60],.5)}
  }else{
    for(let l=0;l<3;l++){if(l===o.target)continue;
      const col=M.veh[(Math.abs(Math.floor(o.pos*7))+l*2)%M.veh.length];
      drawVehicle((l-1)*LANE,zf,o.depth,col,M.vehKind,dy);}
  }
  if(shrunk)ctx.restore();
  ctx.globalAlpha=1;
  if(!sm&&dz>-.2&&zf<46&&G.state!=='intro'&&assistOn()){
    const cx=o.type==='left'||o.type==='right'?(o.target-1)*LANE:0,z=Math.max(zf,.6);
    const X=PX(cx,z),Y=PY(2.1,z)+Math.sin(tNow*5)*focal/z*.03,fs=clamp(focal/z*.3,9,30);
    ctx.font='700 '+fs+'px Fredoka,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    const tw=ctx.measureText(ACT[o.type]).width+fs;
    ctx.fillStyle='rgba(18,10,46,.88)';rr(X-tw/2,Y-fs*.8,tw,fs*1.6,fs*.8);ctx.fill();
    ctx.lineWidth=Math.max(1,fs*.1);ctx.strokeStyle='#ffd23f';ctx.stroke();ctx.fillStyle='#ffd23f';ctx.fillText(ACT[o.type],X,Y+1);
  }
}

/* ---------- Figur, Münzen, Partikel ---------- */
const SPR=document.createElement('canvas'),SX=SPR.getContext('2d');
/* Figur in ein Zwischenbild zeichnen, an das Licht der Map anpassen und einsetzen */
function sprite(X,gy,u,hUnits,paint,fogA){
  const wC=Math.ceil(u*Math.max(hUnits*1.7,1.5)+30),hC=Math.ceil(u*(hUnits+.45)+24),d=DPR,wp=Math.ceil(wC*d),hp=Math.ceil(hC*d);
  if(SPR.width<wp||SPR.height<hp){SPR.width=Math.max(SPR.width,wp);SPR.height=Math.max(SPR.height,hp)}
  SX.setTransform(1,0,0,1,0,0);SX.globalCompositeOperation='source-over';SX.clearRect(0,0,wp,hp);
  SX.setTransform(d,0,0,d,0,0);SX.save();SX.translate(wC/2,hC-u*.08);paint(SX);SX.restore();
  SX.setTransform(1,0,0,1,0,0);SX.globalCompositeOperation='source-atop';
  SX.fillStyle='rgba('+M.glow+','+(M.night?.14:.1)+')';SX.fillRect(0,0,wp,hp);
  const g=SX.createLinearGradient(0,0,0,hp);g.addColorStop(0,'rgba(255,255,255,.09)');g.addColorStop(1,'rgba(0,0,0,.22)');SX.fillStyle=g;SX.fillRect(0,0,wp,hp);
  const rg=SX.createLinearGradient(0,0,wp*.55,0);rg.addColorStop(0,'rgba('+M.glow+',.17)');rg.addColorStop(.4,'rgba('+M.glow+',0)');SX.fillStyle=rg;SX.fillRect(0,0,wp,hp);
  if(fogA){SX.fillStyle='rgba('+FOG[0]+','+FOG[1]+','+FOG[2]+','+fogA+')';SX.fillRect(0,0,wp,hp)}
  SX.globalCompositeOperation='source-over';
  ctx.drawImage(SPR,0,0,wp,hp,X-wC/2,gy-(hC-u*.08),wC,hC);
}
function drawPlayer(){
  const sk=skinById(G.skinId),u=focal/PZ,wx=(G.laneX-1)*LANE,X=W/2+(wx-camX)*u,gy=hy+CAMH*u;
  const h=G.h||0,sl=G.slF||0;
  ctx.fillStyle='rgba(0,0,0,'+(.42/(1+h*1.6))+')';ctx.beginPath();ctx.ellipse(X,gy,.34*u*(1-.2*h),.085*u,0,0,7);ctx.fill();
  let crash=0,vis=1;
  if(G.crashT>=0){const t=G.crashT;crash=t<.3?t/.3:t<.9?1:Math.max(0,1-(t-.9)/.4);if(t<.9&&Math.floor(t*14)%2)vis=.55}
  if(G.inv>0&&Math.floor(tNow*12)%2)vis=Math.min(vis,.5);
  const lean=clamp((G.lane-G.laneX)*.3+G.lvx*.011,-.4,.4),sq=G.sq||0;
  ctx.globalAlpha=vis;
  sprite(X,gy-h*u,u,skinHeight(sk)+.15,sx=>{
    sx.rotate(lean+Math.sin((G.crashT||0)*28)*.16*crash);
    sx.scale((1+.25*crash)*(1-sq*.5),(1-.62*sl)*(1-.6*crash)*(1+sq));
    paintSkin(sx,u,sk,{ph:G.run,air:G.jumpT>=0,t:tNow});
  });
  ctx.globalAlpha=1;
}
function drawChaser(){
  if(G.chZ<1.6)return;
  const sp=G.chaserSp,caught=G.state==='caught',pu=focal/PZ,playerGy=hy+CAMH*pu;
  const lvl=G.lives<=0?3:Math.min(3,Math.max(1,G.heat));
  /* Wie bei Subway Surfers: Der Verfolger läuft klein am unteren Bildrand hinter dem Läufer und hält Abstand.
     Mit jedem Fehler wird er etwas größer (= näher). Erst beim Erwischtwerden greift er zu. */
  const psk=skinById(G.skinId),hT=Math.max(1.3,skinHeight(psk)),uSame=pu*hT/sp.h; // gleiche Größe wie der Läufer
  const topY=Hc*[.86,.81,.77][lvl-1]; // Oberkante des Kopfes: nur Kopf und Oberkörper sind sichtbar, Abstand zum Läufer bleibt
  let u=uSame,gy=topY+sp.h*u+(1-clamp(G.chA==null?1:G.chA,0,1))*Hc*.2-G.lunge*Hc*.025;
  if(caught){const k=clamp(G.caughtT/1.2,0,1);u=u+(pu*1.02-u)*k;gy=gy+(playerGy+3-gy)*k}
  let wx=(G.chX-1)*LANE+Math.sin(tNow*2.2)*.03;if(caught)wx=(G.laneX-1)*LANE;
  wx=clamp(wx,-1.45,1.45);
  const X=W/2+(wx-camX)*pu;
  ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(X,gy,.38*u,.09*u,0,0,7);ctx.fill();
  ctx.globalAlpha=clamp(G.chA==null?1:G.chA,0,1);
  sprite(X,gy,u,sp.h+.2,sx=>{if(G.lunge>0){sx.rotate(-.1*G.lunge);sx.scale(1+.06*G.lunge,1)}paintHuman(sx,u,sp,{ph:G.chPh+(G.lunge>0?1.5:0),t:tNow,air:G.lunge>.5})},0);
  ctx.globalAlpha=1;
  if(G.sayT>0&&G.say){
    const fs=clamp(Hc*.03,11,17),a=clamp(G.sayT/.4,0,1);
    ctx.globalAlpha=a;ctx.font='700 '+fs+'px Fredoka,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    const tw=ctx.measureText(G.say).width+fs*1.2,bx=clamp(X+(X<W/2?tw*.45:-tw*.45),tw/2+6,W-tw/2-6),by=Math.max(fs*3.2,topY-fs*1.6);
    ctx.fillStyle='rgba(255,255,255,.96)';rr(bx-tw/2,by-fs*.9,tw,fs*1.8,fs*.5);ctx.fill();
    ctx.beginPath();ctx.moveTo(X-fs*.3,by+fs*.9);ctx.lineTo(X+fs*.3,by+fs*.9);ctx.lineTo(X,by+fs*1.5);ctx.fill();
    ctx.fillStyle='#1b1030';ctx.fillText(G.say,bx,by+1);ctx.globalAlpha=1;
  }
}
function lowBarrier(x0,x1,zf,dy){
  if(M.nature){natureLog(x0,x1,zf,dy);return}
  box3(x0,x1,dy,.55+dy,zf,zf+.5,[255,170,40]);
  const za=Math.max(zf,.45),X0=PX(x0,za),X1=PX(x1,za),Yt=PY(.55+dy,za),Yb=PY(dy,za),n=Math.max(2,Math.round((x1-x0)/.3)),sw=(X1-X0)/n;
  ctx.fillStyle=fc([48,30,56],za);for(let k=0;k<n;k+=2){ctx.beginPath();ctx.moveTo(X0+k*sw,Yb);ctx.lineTo(X0+(k+1)*sw,Yb);ctx.lineTo(X0+(k+1.6)*sw,Yt);ctx.lineTo(X0+(k+.6)*sw,Yt);ctx.fill()}
  const lx=(X0+X1)/2,ly=Yt-(Yb-Yt)*.3,on=Math.sin(tNow*7+x0)>0;ctx.fillStyle=on?'#ffe66d':'#7a6a20';ctx.beginPath();ctx.arc(lx,ly,Math.max(2,(Yb-Yt)*.16),0,7);ctx.fill();if(on)glow(lx,ly,(Yb-Yt)*1.1,[255,220,90],.5);
}
function highGantry(zf,dy){
  if(M.nature){natureBranch(zf,dy);return}
  box3(-1.62,-1.42,dy,1.7+dy,zf,zf+.4,[205,206,222]);box3(1.42,1.62,dy,1.7+dy,zf,zf+.4,[205,206,222]);
  box3(-1.62,1.62,.62+dy,1.1+dy,zf,zf+.4,[236,62,86]);
  const za=Math.max(zf,.45),X0=PX(-1.62,za),X1=PX(1.62,za),Yt=PY(1.1+dy,za),Yb=PY(.62+dy,za),sw=(X1-X0)/12;
  ctx.fillStyle=fc([255,255,255],za);for(let k=0;k<12;k+=2){ctx.beginPath();ctx.moveTo(X0+k*sw,Yb);ctx.lineTo(X0+(k+1)*sw,Yb);ctx.lineTo(X0+(k+1.5)*sw,Yt);ctx.lineTo(X0+(k+.5)*sw,Yt);ctx.fill()}
  const on=Math.sin(tNow*6)>0;for(const x of[-1.52,1.52]){const lx=PX(x,za),ly=PY(1.8+dy,za);ctx.fillStyle=on?'#ff3b3b':'#6a1b1b';ctx.beginPath();ctx.arc(lx,ly,Math.max(2,(Yb-Yt)*.14),0,7);ctx.fill();if(on)glow(lx,ly,(Yb-Yt)*1.1,[255,60,60],.5)}
}
function drawHaz(hz){
  const dz=hz.pos-G.D,zf=PZ+dz;if(zf+hz.depth<.45||zf>70)return;
  const sm=hz.smashT||0;if(sm>.45)return;
  ctx.globalAlpha=1;const dy=0;let shrunk=false;
  if(sm){const k=Math.max(0,1-sm/.45),bx=PX(0,zf),by=PY(0,zf);ctx.save();ctx.translate(bx,by);ctx.scale(k,k);ctx.translate(-bx,-by);shrunk=true}
  if(hz.type==='block'){for(const l of hz.lanes){const col=M.veh[(Math.abs(Math.floor(hz.pos*3))+l*2)%M.veh.length];drawVehicle((l-1)*LANE,zf,hz.depth,col,M.vehKind,dy)}}
  else if(hz.type==='mixed'){for(const l of hz.blockL){const col=M.veh[(Math.abs(Math.floor(hz.pos*3))+l*2)%M.veh.length];drawVehicle((l-1)*LANE,zf,hz.depth,col,M.vehKind,dy)}for(const l of hz.lowL)lowBarrier((l-1)*LANE-.47,(l-1)*LANE+.47,zf,dy)}
  else if(hz.type==='low'){for(const l of hz.lanes)lowBarrier((l-1)*LANE-.47,(l-1)*LANE+.47,zf,dy)}
  else highGantry(zf,dy);
  if(shrunk)ctx.restore();
  ctx.globalAlpha=1;
  if(hz===G.hintHaz&&G.state==='run'&&!hz.hit){
    const txt=hz.type==='high'?'↓ GLEITEN':hz.type==='low'?'↑ SPRINGEN':hz.type==='mixed'?'↔ AUSWEICHEN / ↑':'↔ AUSWEICHEN';
    const z=Math.max(zf,.7),X=PX(0,z),Y=PY(2.15,z)+Math.sin(tNow*6)*focal/z*.03,fs=clamp(focal/z*.3,10,30);
    ctx.font='700 '+fs+'px Fredoka,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    const tw=ctx.measureText(txt).width+fs;ctx.fillStyle='rgba(18,10,46,.9)';rr(X-tw/2,Y-fs*.8,tw,fs*1.6,fs*.8);ctx.fill();ctx.lineWidth=Math.max(1,fs*.1);ctx.strokeStyle='#ff5ca8';ctx.stroke();ctx.fillStyle='#fff';ctx.fillText(txt,X,Y+1);
  }
}
function drawCoins(farSide){
  for(let i=G.coins.length-1;i>=0;i--){
    const c=G.coins[i],z=PZ+c.pos-G.D;
    if(z<.6||z>70||(z>PZ)!==farSide)continue;
    const s=focal/z,X=PX((c.lane-1)*LANE,z),Y=PY(.6+Math.sin(tNow*3+c.pos)*.04,z);
    ctx.globalAlpha=clamp(1-(z-35)/40,.15,1);
    if(c.kind==='heart'){
      const r=.26*s,pul=1+Math.sin(tNow*6)*.08;glow(X,Y,r*3,[255,70,110],.35);
      ctx.save();ctx.translate(X,Y);ctx.scale(pul,pul);const g=ctx.createLinearGradient(0,-r,0,r);g.addColorStop(0,'#ff6b8e');g.addColorStop(1,'#d01c4c');ctx.fillStyle=g;
      ctx.beginPath();ctx.moveTo(0,r*.8);ctx.bezierCurveTo(-r*1.5,-r*.1,-r*.7,-r*1.1,0,-r*.4);ctx.bezierCurveTo(r*.7,-r*1.1,r*1.5,-r*.1,0,r*.8);ctx.fill();
      ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.ellipse(-r*.45,-r*.4,r*.2,r*.12,-.6,0,7);ctx.fill();ctx.restore();continue;
    }
    const r=.2*s,sp=Math.max(.22,Math.abs(Math.cos(tNow*3.2+c.pos*.7)));
    if(z<30)glow(X,Y,r*2.6,[255,210,60],.22);
    ctx.fillStyle='#b97a00';ctx.beginPath();ctx.ellipse(X,Y,r*sp,r,0,0,7);ctx.fill();
    const g=ctx.createLinearGradient(X,Y-r,X,Y+r);g.addColorStop(0,'#fff2a8');g.addColorStop(1,'#ffb703');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,r*sp*.84,r*.84,0,0,7);ctx.fill();
    ctx.strokeStyle='#c98a00';ctx.lineWidth=Math.max(1,r*.12);ctx.beginPath();ctx.ellipse(X,Y,r*sp*.55,r*.55,0,0,7);ctx.stroke();
    ctx.fillStyle='rgba(255,255,255,.7)';ctx.beginPath();ctx.ellipse(X-r*sp*.3,Y-r*.32,r*sp*.12,r*.28,0,0,7);ctx.fill();
  }
  ctx.globalAlpha=1;
}
function drawParticles(){
  G.part.forEach(p=>{
    if(p.leaf){const a=clamp(p.life/.8,0,1)*clamp((p.max-p.life)/.4+.2,0,1);ctx.save();ctx.translate(p.x+Math.sin(tNow*1.4+p.ph)*14,p.y);ctx.rotate(p.rot+Math.sin(tNow*1.1+p.ph)*.9);ctx.globalAlpha=a;ctx.fillStyle=p.c;if(p.kind==='sakura'){ctx.beginPath();ctx.ellipse(0,0,p.s*.55,p.s*.32,0,0,7);ctx.fill()}else leafShape(p.s);ctx.restore();return}
    const a=clamp(p.life/p.max,0,1);
    if(p.r){ctx.globalAlpha=a*.5;ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.r*(1.6-a*.6),0,7);ctx.fill()}
    else{ctx.globalAlpha=a;ctx.fillStyle=p.c;ctx.fillRect(p.x,p.y,p.s,p.s*.6)}
  });
  ctx.globalAlpha=1;
}
function confetti(n,cols){
  cols=cols||['#ffd23f','#ff5ca8','#4cc9f0','#2ee59d','#fff'];
  const s=focal/PZ,X=W/2+((G.laneX-1)*LANE-camX)*s,Y=hy+(CAMH-.9)*s;
  for(let i=0;i<n;i++){const a=rnd(0,Math.PI*2),v=rnd(80,320);G.part.push({x:X,y:Y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-160,g:520,life:rnd(.6,1.3),max:1.3,c:cols[i%cols.length],s:rnd(4,9)})}
}
function dust(n,big){
  const s=focal/PZ,X=W/2+((G.laneX-1)*LANE-camX)*s,Y=hy+CAMH*s;
  const col=M.moon?'rgba(210,212,230,1)':'rgba(220,210,200,1)';
  for(let i=0;i<n;i++)G.part.push({x:X+rnd(-.2,.2)*s,y:Y+rnd(-.02,.02)*s,vx:rnd(-60,60)*(big?2:1),vy:rnd(-70,-10)*(big?1.6:1),g:30,life:rnd(.35,.7),max:.7,c:col,r:rnd(.05,.12)*s*(big?1.6:1),s:0});
}
function drawFX(){
  const slow=clamp(1-G.speed/VBASE,0,1)*(G.state==='ask'||G.state==='reveal'||G.nextHaz?1:.5);
  if(slow>.02){
    ctx.fillStyle='rgba(70,110,255,'+(.1*slow)+')';ctx.fillRect(0,0,W,Hc);
    const g=ctx.createRadialGradient(W/2,Hc*.55,Math.min(W,Hc)*.3,W/2,Hc*.55,Math.max(W,Hc)*.75);g.addColorStop(0,'rgba(20,10,60,0)');g.addColorStop(1,'rgba(20,10,60,'+(.6*slow)+')');
    ctx.fillStyle=g;ctx.fillRect(0,0,W,Hc);
  }
  if(G.speed>VBASE*.85){ctx.strokeStyle='rgba(255,255,255,.12)';ctx.lineWidth=2;ctx.beginPath();
    for(let i=0;i<14;i++){const a=rnd(0,Math.PI*2),r1=Math.max(W,Hc)*rnd(.25,.4),r2=r1+rnd(40,130);ctx.moveTo(W/2+Math.cos(a)*r1,hy+Math.sin(a)*r1*.7);ctx.lineTo(W/2+Math.cos(a)*r2,hy+Math.sin(a)*r2*.7)}ctx.stroke()}
  // sanfte Vignette immer
  const vg=ctx.createRadialGradient(W/2,Hc*.5,Math.min(W,Hc)*.5,W/2,Hc*.5,Math.max(W,Hc)*.85);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(10,4,30,.35)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,Hc);
  // Lichtstrahlen + Linsenreflexe (nur Tag)
  if(!M.night&&!M.moon){
    ctx.globalCompositeOperation='lighter';const sx=W/2-camX*14,sy=hy*.92;
    for(let i=0;i<5;i++){const a=-Math.PI*(.28+i*.11),L=Math.max(W,Hc);ctx.fillStyle='rgba('+M.glow+','+(M.sunny?.075:.035)+')';ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(sx+Math.cos(a-.03)*L,sy+Math.sin(a-.03)*L);ctx.lineTo(sx+Math.cos(a+.03)*L,sy+Math.sin(a+.03)*L);ctx.fill()}
    const cx=W/2,cy=Hc*.5;for(const[t,r,a]of(M.sunny?[[.3,.07,.11],[.55,.035,.13],[.8,.09,.08],[1.1,.05,.1],[1.45,.08,.07]]:[[.35,.05,.07],[.6,.025,.09],[.95,.07,.05],[1.3,.04,.06]])){ctx.fillStyle='rgba('+M.glow+','+a+')';ctx.beginPath();ctx.arc(sx+(cx-sx)*t,sy+(cy-sy)*t,W*r,0,7);ctx.fill()}
    ctx.globalCompositeOperation='source-over';
  }
  // Farbstimmung
  ctx.fillStyle=GRADE[M.id]||'rgba(255,170,90,.15)';ctx.globalAlpha=.7;ctx.fillRect(0,0,W,Hc);ctx.globalAlpha=1;
  // Filmkorn
  ensureNoise();
  if(!LOWFX){ctx.save();ctx.globalAlpha=.07;ctx.globalCompositeOperation='overlay';ctx.translate((Math.random()*96)|0,(Math.random()*96)|0);ctx.fillStyle=NPAT;ctx.fillRect(-96,-96,W+192,Hc+192);ctx.restore()}
  if(G.flash>0){ctx.fillStyle='rgba('+G.flashCol+','+(G.flash*.5)+')';ctx.fillRect(0,0,W,Hc)}
}
let NOISE=null,NPAT=null;
function render(){
  tNow=performance.now()/1000;
  const sp=clamp(G.speed/VBASE,0,1.1);
  focal=baseFocal*(1+.045*sp+(G.zoom||0));
  hy=.73*Hc-CAMH*focal/PZ+Math.sin(G.run*2)*1.4*sp*(G.jumpT<0?1:0);
  ctx.save();
  if(G.shake>0)ctx.translate(rnd(-1,1)*G.shake*14,rnd(-1,1)*G.shake*14);
  drawSky();drawGround();drawBuildings();
  if(M.dragons)DRAGONS.forEach((d,i)=>{if(typeof d.off==='function')d.off=W*.6;drawDragon(d,i)}); // Drachen fliegen vor der Skyline über der Straße
  const far=[],near=[];
  G.obs.forEach(o=>(PZ+o.pos-G.D>PZ?far:near).push(o));
  G.haz.forEach(o=>(PZ+o.pos-G.D>PZ?far:near).push(o));
  const dr=o=>o.lanes?drawHaz(o):drawObs(o);
  far.sort((a,b)=>b.pos-a.pos).forEach(dr);
  drawCoins(true);
  drawChaser();
  drawPlayer();
  drawCoins(false);
  near.sort((a,b)=>b.pos-a.pos).forEach(dr);
  drawParticles();
  drawWeather();
  ctx.restore();
  drawFX();
}
