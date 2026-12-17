/* =========================================================
   Profil, Pro-Abo, Werbung, Shop (wird nach dem Hauptskript geladen)
========================================================= */
const CONFIG={
  // Hier einen Stripe-Payment-Link (oder anderen Checkout-Link) eintragen, z. B. 'https://buy.stripe.com/…'.
  // Solange das leer ist, läuft Pro nur als Testmodus (30 Tage, keine echte Zahlung).
  checkoutUrl:'',
  creatorBuy:true, // Ersteller-Test: Klick auf „Pro kaufen“ schaltet Pro frei, solange es keine echte Bezahlung gibt. Vor dem Livegang auf false setzen!
  priceText:'1,50 € / Monat'
};
/* Entwicklermodus: nur für den Entwickler. Aktivieren: Logo im Menü 7× antippen oder die Seite mit #dev öffnen.
   Nur im Entwicklermodus gibt es „Pro gratis“ und Dev-Coins. Normale Nutzer sehen das nicht. */
const devOn=()=>{try{return localStorage.getItem('lernlauf.dev')==='1'}catch(e){return false}};
function setDev(v){try{localStorage.setItem('lernlauf.dev',v?'1':'0')}catch(e){}}
if(location.hash==='#dev')setDev(true);
const FREE_RUNS=3,FREE_TOPICS=3,MAXQ_FREE=30,MAXQ_PRO=45;
const LEVELS=['Kindergarten','1. Klasse','2. Klasse','3. Klasse','4. Klasse','5. Klasse','6. Klasse','7. Klasse','8. Klasse','9. Klasse','10. Klasse','11. Klasse','12. Klasse','13. Klasse','Berufsschule / Ausbildung','Uni / Hochschule'];

function loadProfile(){
  const d={coins:0,skins:['max','mia'],skin:'max',maps:['city'],map:'city',level:'5. Klasse',diff:'normal',pro:0,proDev:false,usage:{day:'',runs:0,topics:[]}};
  try{const j=JSON.parse(localStorage.getItem('lernlauf.profile.v1')||'null');if(j&&typeof j==='object')Object.assign(d,j)}catch(e){}
  const mig={classic:'max',ocean:'kai',neon:'luna',neongirl:'luna',gold:'max',king:'max',queen:'mia',robo:'max'};
  d.skins=[...new Set(d.skins.map(i=>mig[i]||i).concat(['max','mia']))].filter(i=>SKINS.some(k=>k.id===i));
  d.skin=mig[d.skin]||d.skin;if(!d.chaser)d.chaser='random';if(!d.livesMode)d.livesMode='3';if(d.keySwap==null)d.keySwap='0';if(!d.assist)d.assist='auto';if(!d.skins.includes(d.skin))d.skin='max';
  if(!d.maps.includes('city'))d.maps.push('city');
  if(d.proDev&&!devOn()){d.pro=0;d.proDev=false} // Gratis-Pro gilt nur im Entwicklermodus
  if(devOn()&&d.pro<=Date.now()){d.pro=Date.now()+365*864e5;d.proDev=true} // Entwicklermodus = Pro automatisch, ohne Bezahlung
  return d;
}
let P=loadProfile();
function saveProfile(){try{localStorage.setItem('lernlauf.profile.v1',JSON.stringify(P))}catch(e){}}
const isPro=()=>P.pro>Date.now();
function today(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function usage(){if(P.usage.day!==today())P.usage={day:today(),runs:0,topics:[]};return P.usage}
const maxQ=()=>isPro()?MAXQ_PRO:MAXQ_FREE;

/* ---------- Modal ---------- */
function closeModal(){$('#modal').classList.add('hidden')}
function modal(o){
  const m=$('#modal');m.replaceChildren();
  const c=el('div','ocard');c.append(el('div','e',o.e||''),el('h2',null,o.t));
  if(o.p)c.append(el('p',null,o.p));
  if(o.node)c.append(o.node);
  const row=el('div','row');
  (o.btns||[{b:'OK'}]).forEach(x=>{
    let b;
    if(x.href){b=el('a','btn'+(x.ghost?' ghost':''),x.b);b.href=x.href;b.target='_blank';b.rel='noopener'}
    else{b=el('button','btn'+(x.ghost?' ghost':''),x.b);b.onclick=()=>{closeModal();x.on&&x.on()}}
    row.append(b);
  });
  c.append(row);m.append(c);m.classList.remove('hidden');
}

/* ---------- Pro ---------- */
function openPro(reason){
  const tbl=el('div','cmp');
  [['','Gratis','Pro ⭐'],['Läufe pro Tag',String(FREE_RUNS),'unbegrenzt'],['Themen','max. '+FREE_TOPICS+' pro Tag','beliebig viele'],['Fragen pro Lauf','bis '+MAXQ_FREE,'bis '+MAXQ_PRO],['Werbung','vor jedem Lauf','keine']].forEach((r,i)=>{
    r.forEach((t,j)=>tbl.append(el('div','c'+(i===0?' h':'')+(j===2?' pro':''),t)));
  });
  const wrap=el('div');wrap.append(tbl);
  let btns=[{b:'Schließen'}],note='';
  if(isPro()){note='Pro ist aktiv'+(P.proDev?' (Entwickler)':' bis '+new Date(P.pro).toLocaleDateString('de-DE'))+'.'}
  else if(CONFIG.checkoutUrl){btns=[{b:'⭐ Abonnieren – '+CONFIG.priceText,href:CONFIG.checkoutUrl},{b:'Später',ghost:true}]}
  else if(CONFIG.creatorBuy){
    btns=[{b:'⭐ Pro kaufen – '+CONFIG.priceText,on:()=>{setDev(true);P.pro=Date.now()+365*864e5;P.proDev=true;saveProfile();refreshTop();applyCaps();devSync();try{toast('⭐ Pro ist aktiv!')}catch(e){}}},{b:'Später',ghost:true}];
    note='Ersteller-Test: Der Kauf ist noch nicht echt, du bekommst Pro gratis.';
  }
  else{note='Die Bezahlung wird gerade eingerichtet – Pro ist bald verfügbar.'}
  if(devOn())btns.unshift({b:isPro()?'🛠️ Pro beenden (Dev)':'🛠️ Pro gratis (Dev)',on:()=>{if(isPro()){P.pro=0;P.proDev=false}else{P.pro=Date.now()+365*864e5;P.proDev=true}saveProfile();refreshTop();applyCaps();devSync()}});
  if(note)wrap.append(el('p','fine',note));
  modal({e:'⭐',t:'Lernläufer Pro – '+CONFIG.priceText,p:reason||'Lerne ohne Limits und ohne Werbung.',node:wrap,btns});
}

/* ---------- Werbung (Platzhalter) ---------- */
function showAd(cb){
  const a=$('#ad');a.replaceChildren();a.classList.remove('hidden');
  const c=el('div','ocard');
  c.append(el('div','adtag','Anzeige'),el('div','e','📣'),el('h2',null,'Lernen ohne Werbung?'),
    el('p',null,'Mit Lernläufer Pro: keine Werbung, 45 Fragen pro Lauf und unbegrenzt viele Themen – '+CONFIG.priceText+'.'),
    el('p','fine','Platzhalter-Anzeige. Hier kann später ein Werbenetzwerk eingebunden werden.'));
  const row=el('div','row');
  const more=el('button','btn blue','⭐ Pro ansehen');more.onclick=()=>openPro();
  const skip=el('button','btn ghost','Überspringen in 5');skip.disabled=true;
  row.append(more,skip);c.append(row);a.append(c);
  let n=5;const t=setInterval(()=>{n--;if(n>0)skip.textContent='Überspringen in '+n;else{clearInterval(t);skip.disabled=false;skip.textContent='▶ Weiter zum Lauf'}},1000);
  skip.onclick=()=>{clearInterval(t);a.classList.add('hidden');cb()};
}

/* ---------- Zugang zum Lauf prüfen ---------- */
function gate(key,cb){
  if(P.map==='moon'&&!skinById(P.skin).space){
    modal({e:'🌙',t:'Mond-Map',p:'Die Mond-Map ist nur mit einem Astronaut- oder Astronautin-Skin spielbar. Rüste ihn im Shop aus oder wähle eine andere Map.',btns:[{b:'Zum Shop',on:()=>openShop('skins')},{b:'Abbrechen',ghost:true}]});
    return;
  }
  if(!isPro()&&key!=='demo'){
    const u=usage();
    if(u.runs>=FREE_RUNS){openPro('Du hast heute schon '+FREE_RUNS+' Läufe gespielt. Mit Pro rennst du unbegrenzt.');return}
    if(!u.topics.includes(key)&&u.topics.length>=FREE_TOPICS){openPro('Gratis kannst du pro Tag höchstens '+FREE_TOPICS+' verschiedene Themen lernen.');return}
    u.runs++;if(!u.topics.includes(key))u.topics.push(key);saveProfile();refreshTop();
  }
  if(isPro())cb();else showAd(cb);
}

/* ---------- Menü-Kopf, Limits ---------- */
function refreshTop(){
  $('#coinPill').textContent='🪙 '+P.coins;
  const sk=skinById(P.skin),mp=MAPS[P.map]||MAPS.city;
  if(isPro()){$('#planLine').textContent='⭐ Pro aktiv · '+sk.name+' · '+mp.name;$('#btnPro').textContent='⭐ Pro'}
  else{const u=usage();$('#planLine').textContent='Gratis · heute '+u.runs+'/'+FREE_RUNS+' Läufe · '+u.topics.length+'/'+FREE_TOPICS+' Themen · '+sk.name+' · '+mp.name;$('#btnPro').textContent='⭐ Pro holen'}
  const sc=$('#shopCoins');if(sc)sc.textContent='🪙 '+P.coins;
}
function applyCaps(){
  const A=$('#nA'),B=$('#nB'),cap=maxQ();
  A.max=isPro()?35:30;B.max=15;
  if(+A.value+ +B.value>cap){B.value=Math.max(0,cap-A.value);if(+A.value>cap)A.value=cap}
  $('#nAv').textContent=A.value;$('#nBv').textContent=B.value;
  $('#capNote').textContent=isPro()?'Pro: bis zu '+MAXQ_PRO+' Fragen pro Lauf.':'Gratis: bis zu '+MAXQ_FREE+' Fragen pro Lauf (Pro: '+MAXQ_PRO+').';
}
$('#nA').oninput=e=>{const cap=maxQ();if(+e.target.value+ +$('#nB').value>cap)$('#nB').value=Math.max(0,cap-e.target.value);applyCaps()};
$('#nB').oninput=e=>{const cap=maxQ();if(+e.target.value+ +$('#nA').value>cap)$('#nA').value=Math.max(0,cap-e.target.value);applyCaps()};

/* ---------- Shop ---------- */
let shopTab='skins',skinCat='human';
const CATS=[['human','🧑 Menschen'],['hero','🦸 Helden'],['villain','🦹 Bösewichte'],['animal','🐾 Tiere']];
function openShop(tab){if(tab)shopTab=tab;show('shop');renderShop();$('#shop').scrollTop=0}
function needCoins(price){modal({e:'🪙',t:'Zu wenig Coins',p:'Dir fehlen '+(price-P.coins)+' Coins. Sammle sie beim Rennen: Wechsle die Spur mit ← → (Wischen oder Tippen links/rechts).',btns:[{b:'OK'}]})}
function renderShop(){
  $('#tabSkins').classList.toggle('on',shopTab==='skins');$('#tabMaps').classList.toggle('on',shopTab==='maps');
  const B=$('#shopBody');B.replaceChildren();refreshTop();
  if(shopTab==='skins'){
    const bar=el('div','catbar');CATS.forEach(([id,lb])=>{const b=el('button','tab'+(skinCat===id?' on':''),lb);b.onclick=()=>{skinCat=id;renderShop()};bar.append(b)});B.append(bar);
    SKINS.filter(sk=>sk.cat===skinCat).forEach(sk=>{
      const card=el('div','scard'+(P.skin===sk.id?' on':''));
      const cv=document.createElement('canvas');cv.width=160;cv.height=200;cv.className='prev';
      const c=cv.getContext('2d');c.scale(2,2);c.translate(40,98);paintSkin(c,sk.kind==='animal'?74:(sk.cat==='hero'||sk.cat==='villain'?56:58),sk,{ph:.9,t:1,noload:true});
      const owned=P.skins.includes(sk.id);
      card.append(cv,el('div','nm',sk.name));
      const b=el('button','btn'+(owned?' ghost':''),P.skin===sk.id?'✓ Ausgerüstet':owned?'Ausrüsten':'🪙 '+sk.price);
      b.onclick=()=>{
        if(owned){P.skin=sk.id;saveProfile();renderShop()}
        else if(P.coins>=sk.price){P.coins-=sk.price;P.skins.push(sk.id);P.skin=sk.id;saveProfile();renderShop()}
        else needCoins(sk.price);
      };
      card.append(b);B.append(card);
    });
  }else{
    MAP_ORDER.forEach(id=>{
      const m=MAPS[id],owned=P.maps.includes(id);
      const card=el('div','scard'+(P.map===id?' on':''));
      const sw=el('div','swatch');sw.style.background='linear-gradient(180deg,'+m.sky[0]+','+m.sky[1]+' 55%,'+m.sky[2]+' 56%,'+m.g[1]+')';
      sw.append(el('span',null,m.emoji));card.append(sw,el('div','nm',m.name),el('div','sub',m.sub));
      const b=el('button','btn'+(owned?' ghost':''),P.map===id?'✓ Aktiv':owned?'Auswählen':'🪙 '+m.price);
      b.onclick=()=>{
        if(owned){P.map=id;saveProfile();renderShop();
          if(id==='moon'&&!skinById(P.skin).space)modal({e:'🌙',t:'Hinweis',p:(P.skins.includes('astro')||P.skins.includes('astrof'))?'Rüste einen Astronaut(in)-Skin aus, um auf dem Mond zu rennen.':'Für den Mond brauchst du den Astronauten- oder Astronautin-Skin (🪙 '+skinById('astro').price+').',btns:[{b:'OK'}]})}
        else if(P.coins>=m.price){P.coins-=m.price;P.maps.push(id);P.map=id;saveProfile();renderShop()}
        else needCoins(m.price);
      };
      card.append(b);B.append(card);
    });
  }
}
$('#btnShop').onclick=()=>openShop();
$('#btnPro').onclick=()=>openPro();
$('#shopBack').onclick=()=>{show('menu');refreshTop()};
$('#tabSkins').onclick=()=>{shopTab='skins';renderShop()};
$('#tabMaps').onclick=()=>{shopTab='maps';renderShop()};

/* ---------- Steuerung ---------- */
function openControls(){
  const sw=P.keySwap==='1',t=el('div','ctl');
  const rows=[['← / A','Spur nach links'],['→ / D','Spur nach rechts'],[sw?'S  (oder ↑ / Leertaste)':'W  (oder ↑ / Leertaste)','Springen'],[sw?'W  (oder ↓)':'S  (oder ↓)','Gleiten'],['1–4 oder A–D','Antwort bei einer Frage'],['P / Esc','Pause'],['Handy','Wischen ← → ↑ ↓']];
  rows.forEach(([k,v])=>{t.append(el('span','kbd',k),el('span',null,v))});
  modal({e:'⌨️',t:'Steuerung',p:'So rennst du mit der Tastatur:',node:t,btns:[
    {b:'Tutorial beim nächsten Lauf',on:()=>{P.tutDone=false;saveProfile();modal({e:'✅',t:'Okay!',p:'Beim nächsten Lauf zeige ich dir Schritt für Schritt die Tasten.',btns:[{b:'OK'}]})}},
    {b:sw?'Standard-Tasten (W springen)':'Tasten tauschen: S springen',ghost:true,on:()=>{P.keySwap=sw?'0':'1';saveProfile();openControls()}},
    {b:'Schließen',ghost:true}]});
}
$('#btnKeys').onclick=openControls;

/* ---------- Niveau / Schwierigkeit / Chips ---------- */
const lv=$('#level');LEVELS.forEach(l=>{const o=document.createElement('option');o.value=o.textContent=l;lv.append(o)});
lv.value=LEVELS.includes(P.level)?P.level:'5. Klasse';$('#diff').value=P.diff||'normal';
lv.onchange=()=>{P.level=lv.value;saveProfile();renderChips()};
const chs=$('#chaser');[['random','🎲 Zufällig']].concat(CHASERS.map(c=>[c.id,c.name])).forEach(([v,t])=>{const o=document.createElement('option');o.value=v;o.textContent=t;chs.append(o)});chs.value=P.chaser||'random';chs.onchange=()=>{P.chaser=chs.value;saveProfile()};
const asx=$('#assist');asx.value=P.assist||'auto';asx.onchange=()=>{P.assist=asx.value;saveProfile()};
const lm=$('#livesMode');lm.value=P.livesMode||'3';lm.onchange=()=>{P.livesMode=lm.value;saveProfile()};
$('#diff').onchange=e=>{P.diff=e.target.value;saveProfile()};
/* ---------- Fächer je Stufe ---------- */
const SUBJ={
  kita:[['🎨','Farben und Formen'],['🔢','Zählen und Zahlen bis 10'],['🐶','Tiere und ihre Laute'],['🔤','Buchstaben und Wörter'],['🚦','Verkehr und Sicherheit'],['🍎','Gesundes Essen'],['🌦️','Jahreszeiten und Wetter'],['🧍','Mein Körper'],['🎵','Lieder und Musik']],
  prim:[['📖','Deutsch'],['➗','Mathe'],['🌳','Sachunterricht'],['🇬🇧','Englisch'],['🎵','Musik'],['🎨','Kunst'],['⚽','Sport'],['🕊️','Religion / Ethik'],['🚲','Verkehrserziehung'],['✂️','Werken / Textiles Gestalten']],
  sek:[['📖','Deutsch'],['➗','Mathe'],['🇬🇧','Englisch'],['🧬','Biologie'],['⚗️','Chemie'],['⚡','Physik'],['🏛️','Geschichte'],['🗺️','Erdkunde / Geografie'],['🏛️','Politik / Sozialkunde'],['🕊️','Religion / Ethik'],['🎨','Kunst'],['🎵','Musik'],['⚽','Sport'],['💻','Informatik'],['💶','Wirtschaft'],['🛠️','Technik'],['🏠','Hauswirtschaft / Ernährung']],
  ober:[['📖','Deutsch / Literatur'],['➗','Mathematik'],['🇬🇧','Englisch'],['🧬','Biologie'],['⚗️','Chemie'],['⚡','Physik'],['🏛️','Geschichte'],['🗺️','Geografie'],['🏛️','Politik / Sozialkunde'],['💶','Wirtschaft / BWL'],['🧠','Psychologie'],['🤔','Philosophie'],['💻','Informatik'],['🎨','Kunst'],['🎵','Musik'],['🕊️','Religion / Ethik'],['👶','Pädagogik'],['📊','Statistik / Stochastik']],
  beruf:[['💶','Betriebswirtschaft'],['🧾','Rechnungswesen'],['⚖️','Recht'],['🏢','Wirtschaft und Verwaltung'],['🏛️','Politik / Gesellschaft'],['📖','Deutsch'],['🇬🇧','Englisch'],['➗','Mathe'],['🛠️','Fachtheorie / Technik'],['🦺','Arbeitssicherheit']],
  uni:[['💻','Informatik'],['💶','BWL'],['📈','VWL'],['⚖️','Jura'],['🩺','Medizin'],['🧠','Psychologie'],['⚡','Physik'],['⚗️','Chemie'],['🧬','Biologie'],['➗','Mathematik (Analysis, Lineare Algebra)'],['📊','Statistik'],['🏛️','Geschichte'],['🤔','Philosophie'],['⚙️','Maschinenbau'],['🔌','Elektrotechnik'],['🏗️','Bauingenieurwesen']]
};
const LANGS=['Spanisch','Englisch','Französisch','Russisch','Portugiesisch','Italienisch','Latein','Türkisch','Japanisch','Chinesisch','Koreanisch','Arabisch','Polnisch'];
function subjGroup(l){
  if(/Kindergarten/i.test(l))return'kita';if(/Uni|Hochschule/i.test(l))return'uni';if(/Berufsschule|Ausbildung/i.test(l))return'beruf';
  const n=+((/(\d+)\./.exec(l)||[])[1]||5);return n<=4?'prim':n<=10?'sek':'ober';
}
function renderChips(){
  const g=subjGroup($('#level').value||P.level),box=$('#subjChips'),lb=$('#langChips');box.replaceChildren();lb.replaceChildren();
  const add=(root,label,text)=>{const b=el('button','cp',label);b.type='button';b.onclick=()=>{$('#topic').value=text};root.append(b)};
  SUBJ[g].forEach(([e,n])=>add(box,e+' '+n,n));
  add(box,'🎲 Gemischt (alle Fächer)','Gemischt: Fragen aus allen Fächern dieser Stufe');
  if(g!=='kita')LANGS.forEach(n=>add(lb,n,n+' lernen: Vokabeln und Grammatik'));
  else add(lb,'Erste Wörter Englisch','Englisch: erste Wörter, Farben, Tiere, Zahlen');
}

function devSync(){
  const on=devOn();$('#devBar').classList.toggle('hidden',!on);
  $('#btnDevPro').textContent=isPro()?'🛠️ Pro: AN':'🛠️ Pro: aus';
}
/* DAUERHAFT: Der +500-Coins-Button ist immer sichtbar (Menü und Shop) und wird nicht entfernt. */
const addCoins=()=>{P.coins+=500;saveProfile();refreshTop()};
$('#btnDev').onclick=addCoins;$('#btnDev2').onclick=()=>{addCoins();renderShop()};
$('#btnDevPro').onclick=()=>{if(isPro()){P.pro=0;P.proDev=false}else{P.pro=Date.now()+365*864e5;P.proDev=true}saveProfile();refreshTop();applyCaps();devSync()};
$('#btnDevOff').onclick=()=>{setDev(false);if(P.proDev){P.pro=0;P.proDev=false;saveProfile()}refreshTop();applyCaps();devSync()};
let logoTaps=0,logoT=0;
document.querySelector('#menu .logo .emo').onclick=()=>{const n=Date.now();logoTaps=n-logoT<1500?logoTaps+1:1;logoT=n;if(logoTaps>=7){logoTaps=0;const on=!devOn();setDev(on);if(on){P.pro=Date.now()+365*864e5;P.proDev=true}else if(P.proDev){P.pro=0;P.proDev=false}saveProfile();devSync();refreshTop();applyCaps();modal({e:on?'⭐':'🔒',t:on?'Pro aktiv (Entwickler)':'Entwicklermodus aus',p:on?'Du hast jetzt Pro ohne Bezahlung: keine Werbung, 45 Fragen, unbegrenzt Läufe und Themen.':'Pro ist wieder aus.',btns:[{b:'OK'}]})}};
renderChips();refreshTop();applyCaps();devSync();

/* Statusanzeige für die 3D-Tiere (hilft bei der Fehlersuche) */
setInterval(()=>{const e=document.getElementById('d3status');if(!e)return;const B=window.Beast3D;e.textContent='3D-Figuren: '+(B&&B.status?B.status():'Modul nicht geladen')},1500);
