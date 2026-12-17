/* 3D-Tiere: echte CC0-Modelle (GLB) mit Three.js, von hinten gerendert und als Sprite ins 2D-Spiel gezeichnet.
   Fällt das Laden oder WebGL aus, zeichnet das Spiel automatisch die 2D-Version der Tiere. */
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';

const SZ=384;                       // Kantenlänge des 3D-Bildes in Pixeln
let renderer=null,scene,camera,key,rim,pivot=null,failed=false;
const models={},loading={},failedIds={};let lastErr='';

function init(){
  if(renderer||failed)return !!renderer;
  try{
    const cv=document.createElement('canvas');cv.width=cv.height=SZ;
    renderer=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true,premultipliedAlpha:true});
    renderer.setPixelRatio(1);renderer.setSize(SZ,SZ,false);renderer.outputColorSpace=THREE.SRGBColorSpace;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
    scene=new THREE.Scene();
    camera=new THREE.OrthographicCamera(-1,1,1,-1,-20,20);
    scene.add(new THREE.HemisphereLight(0xdfe8ff,0x4a3a30,1.05));
    key=new THREE.DirectionalLight(0xfff1dc,2.1);key.position.set(-2.5,4,2.5);scene.add(key);
    rim=new THREE.DirectionalLight(0xffd2f0,.9);rim.position.set(3,2.5,-1);scene.add(rim);
    pivot=new THREE.Group();scene.add(pivot);
    return true;
  }catch(e){failed=true;lastErr='WebGL: '+(e&&e.message||e);renderer=null;return false}
}

function load(id,cfg){
  if(models[id]||loading[id]||failed)return;
  if(!init())return;
  loading[id]=true;
  // Die Modelle liegen als Base64-Text vor (wird überall ausgeliefert, auch wo .glb nicht erlaubt ist)
  const onFail=e=>{delete loading[id];models[id]={bad:true};failedIds[id]=String(e&&e.message||e||'Fehler').slice(0,60);lastErr=id+': '+failedIds[id]};
  fetch(cfg.url).then(r=>{if(!r.ok)throw new Error('http '+r.status);return r.text()}).then(t=>{
    const bin=atob(t.trim()),buf=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)buf[i]=bin.charCodeAt(i);
    new GLTFLoader().parse(buf.buffer,'',onModel,onFail);
  }).catch(onFail);
  const onModel=g=>{
    const root=g.scene;
    root.updateMatrixWorld(true);
    // Modell ausrichten: Hinterteil zur Kamera (+Z), Füße auf y=0, mittig
    const holder=new THREE.Group();holder.add(root);holder.rotation.y=cfg.yaw||0;holder.updateMatrixWorld(true);
    const box=new THREE.Box3().setFromObject(holder),size=box.getSize(new THREE.Vector3()),ctr=box.getCenter(new THREE.Vector3());
    root.position.x-=ctr.x;root.position.z-=ctr.z;root.position.y-=box.min.y;
    holder.updateMatrixWorld(true);
    const b2=new THREE.Box3().setFromObject(holder),s2=b2.getSize(new THREE.Vector3());
    root.traverse(o=>{if(o.isMesh){o.frustumCulled=false;if(o.material){o.material.side=THREE.FrontSide;if(o.material.map)o.material.map.anisotropy=4}}});
    if(cfg.tint!=null)root.traverse(o=>{if(o.isMesh&&o.material){o.material=o.material.clone();o.material.color.setHex(cfg.tint)}});
    // Kamera hinter dem Tier, leicht von oben; Bildausschnitt aus den 8 Ecken der Hülle berechnen
    const tilt=.2,hh=s2.y,cam=new THREE.OrthographicCamera(-1,1,1,-1,-30,30);
    cam.position.set(0,hh*.5+Math.sin(tilt)*10,Math.cos(tilt)*10);cam.lookAt(0,hh*.5,0);cam.updateMatrixWorld(true);cam.updateProjectionMatrix();
    const inv=cam.matrixWorldInverse,pts=[];const bx=new THREE.Box3().setFromObject(holder);
    for(const x of[bx.min.x,bx.max.x])for(const y of[bx.min.y,bx.max.y])for(const z of[bx.min.z,bx.max.z])pts.push(new THREE.Vector3(x,y,z).applyMatrix4(inv));
    const minX=Math.min(...pts.map(q=>q.x)),maxX=Math.max(...pts.map(q=>q.x)),minY=Math.min(...pts.map(q=>q.y)),maxY=Math.max(...pts.map(q=>q.y));
    const fsz=Math.max(maxY-minY,maxX-minX)/(cfg.fit||.9),cx=(minX+maxX)/2,bottom=minY-fsz*.05;
    models[id]={holder,h:s2.y,size:fsz,cam:{pos:cam.position.clone(),l:cx-fsz/2,r:cx+fsz/2,b:bottom,t:bottom+fsz,hh},cfg};
    delete loading[id];
  };
}

/* Zeichnet ein Bild des Tiers; liefert das Canvas oder null */
function frame(id,o){
  const m=models[id];if(!m||m.bad||!renderer)return null;
  o=o||{};const ph=o.ph||0,air=!!o.air,t=o.t||0;
  pivot.clear();pivot.add(m.holder);
  const cfg=m.cfg,C=m.cam;
  camera.position.copy(C.pos);camera.lookAt(0,C.hh*.5,0);camera.left=C.l;camera.right=C.r;camera.bottom=C.b;camera.top=C.t;camera.updateProjectionMatrix();
  // Lauf-Animation (die Modelle sind starr): Auf und Ab, Seitenneigung, leichtes Nicken
  const k=cfg.bob==null?1:cfg.bob;
  m.holder.position.y=(air?m.h*.04:Math.abs(Math.cos(ph))*m.h*.035)*k;
  m.holder.rotation.z=Math.sin(ph)*.045*k;
  m.holder.rotation.x=(air?-.08:Math.sin(ph*2)*.03)*k;
  m.holder.rotation.y=(cfg.yaw||0)+Math.sin(ph)*.03*k;
  m.holder.scale.x=(cfg.mirror&&Math.sin(ph)<0)?-1:1;      // starre Laufpose: links/rechts spiegeln wirkt wie Schritte
  renderer.render(scene,camera);
  return renderer.domElement;
}

const status=()=>{const n=Object.values(models).filter(m=>m&&!m.bad).length,ld=Object.keys(loading).length,bad=Object.keys(failedIds).length;return failed?'nicht verfügbar ('+lastErr+')':!renderer?'bereit':ld?'lädt … ('+n+' fertig)':bad?n+' geladen, '+bad+' Fehler ('+lastErr+')':n+' Modell(e) geladen'};
const info=id=>{const m=models[id];return m&&!m.bad?{size:m.size,h:m.h}:null};
window.Beast3D={load,frame,info,status,ok:()=>!!renderer&&!failed,has:id=>!!(models[id]&&!models[id].bad),SZ,_models:models,_THREE:THREE};
window.dispatchEvent(new Event('beast3d-ready'));
