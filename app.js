/* ===================== Speicher mit Rückfallebene ===================== */
const mem={};
const raw={
  get(k){try{return localStorage.getItem(k)}catch(e){return mem[k]??null}},
  set(k,v){try{localStorage.setItem(k,v)}catch(e){mem[k]=v; storeFull()}},
  del(k){try{localStorage.removeItem(k)}catch(e){delete mem[k]}},
  keys(){try{return Object.keys(localStorage)}catch(e){return Object.keys(mem)}}
};
/* Lernende: Jedes Profil hat eigenen Lernstand. Profil 1 nutzt die bisherigen Schlüssel
   (keine Migration nötig), weitere Profile einen Präfix. Globale Schlüssel beginnen nicht mit „q.". */
let PROFILES=null; try{PROFILES=JSON.parse(raw.get('app.profiles')||'null')}catch(e){}
if(!Array.isArray(PROFILES)||!PROFILES.length) PROFILES=[{id:'p1',name:'Ich'}];
let CUR=raw.get('app.current')||PROFILES[0].id;
if(!PROFILES.some(x=>x.id===CUR)) CUR=PROFILES[0].id;
const pfx=id=>id==='p1'?'':'P:'+id+':';
const nsk=k=>/^q\./.test(k)?pfx(CUR)+k:k;
const store={ get:k=>raw.get(nsk(k)), set:(k,v)=>raw.set(nsk(k),v) };

/* ===================== Thema ===================== */
const html=document.documentElement;
const saved=store.get('theme');
if(saved) html.dataset.theme=saved;
document.getElementById('theme').onclick=()=>{
  const cur=html.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
  const next=cur==='dark'?'light':'dark';
  html.dataset.theme=next; store.set('theme',next);
  document.querySelector('meta[name=theme-color]').content=next==='dark'?'#232427':'#F7F6F3';
};

/* ===================== Aufbau ===================== */
const ref=document.getElementById('ref');
/* Bereich eines Kapitels: Gruppen „Bereich: Zwischentitel“ (tipps.js) bilden zusammen einen Bereich, im Wortschatz steht die Stufe getrennt vom Namen */
const TT='Tipps & Tricks', FS='Frei sprechen', MULTI=[TT,FS];
const secOf=g=>MULTI.find(m=>g.startsWith(m+': '))||g;
function build(list,cls){
  let group=null;
  list.forEach(s=>{
    if(s.g!==group){
      group=s.g;
      const h=document.createElement('div');
      h.className='parthead'; h.textContent=group.replace(secOf(group)+': ',''); h.dataset.head=cls; h.dataset.sec=secOf(group);
      ref.appendChild(h);
    }
    const d=document.createElement('details');
    d.className=cls; d.dataset.t=s.t; d.dataset.sec=secOf(group);
    d.innerHTML='<summary>'+(cls==='verb'?'<span class="num inf">'+s.t+'</span><span class="vsub">'+s.sub+'</span>':s.t)+'</summary><div class="body">'+s.h+'</div>';
    if(cls==='voc') d.querySelectorAll('p.words').forEach(wordList);
    ref.appendChild(d);
  });
}
/* Wörter als Liste: Spanisch links, Deutsch rechts. Nur Anzeige — die Karten liest wordsFrom weiter aus den Daten. */
function wordList(p){
  const segs=p.innerHTML.split(' · ').map(h=>{ const t=document.createElement('div'); t.innerHTML=h; return t; });
  if(!segs.every(t=>t.querySelector('span'))) return;              // unbekannte Form: Fließtext lassen
  const box=document.createElement('div'); let ul=null, short=true;
  segs.forEach(t=>{
    const lead=[...t.querySelectorAll('b')].find(b=>/:\s*$/.test(b.textContent));
    if(lead){ const h=document.createElement('p'); h.innerHTML='<b>'+lead.textContent.replace(/:\s*$/,'')+'</b>'; box.appendChild(h); lead.remove(); ul=null; }
    if(!ul){ ul=document.createElement('ul'); ul.className='words wl'; box.appendChild(ul); }
    const sp=t.querySelector('span'), li=document.createElement('li'), b=document.createElement('b'); sp.remove(); t.querySelectorAll('br').forEach(x=>x.remove());
    b.textContent=t.textContent.replace(/\s+/g,' ').trim(); if(sp.textContent.length>5) short=false;
    li.append(b,' ',sp); ul.appendChild(li);
  });
  if(short) box.querySelectorAll('ul').forEach(u=>u.classList.add('two'));      // Zahlen: zwei Paare je Zeile
  p.replaceWith(...box.childNodes);
}
build(GRAM,'gram');
if(typeof TIPPS!=='undefined') build(TIPPS,'gram');      // fehlt nur bei einem noch zwischengespeicherten alten index.html
build(VOC,'voc');
build(VERBS,'verb');

/* ===================== Aussprache ===================== */
const TTS=('speechSynthesis' in window)&&('SpeechSynthesisUtterance' in window);
let esVoice=null, esVoices=[], utt=null, ttsUnlocked=false, ttsLast=null, ttsCancelAt=0, ttsTimer=null;
function pickVoice(){
  if(!TTS) return;
  esVoices=speechSynthesis.getVoices().filter(x=>/^es/i.test(x.lang));
  const pref=['es-CR','es-MX','es-419','es-US','es-CO','es-ES'];
  esVoice=pref.map(l=>esVoices.find(x=>x.lang.replace('_','-')===l)).find(Boolean)||esVoices[0]||null;
}
if(TTS){
  pickVoice();
  if(speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged',pickVoice);
  else speechSynthesis.onvoiceschanged=pickVoice;
  setTimeout(pickVoice,1000); setTimeout(pickVoice,3000);     // iOS meldet Stimmen oft verspätet und ohne Ereignis
  document.body.classList.add('tts');
}
/* iOS gibt die Sprachausgabe erst nach einer Berührung frei: einmal lautlos „sprechen" */
function unlockTTS(){
  if(!TTS||ttsUnlocked) return; ttsUnlocked=true;
  try{ const u=new SpeechSynthesisUtterance(' '); u.volume=0; u.lang='es-MX'; speechSynthesis.speak(u); }catch(e){}
}
document.addEventListener('touchend',unlockTTS,{passive:true});
document.addEventListener('click',unlockTTS);
function speak(text,el,rate,cb){            // cb: nach dem regulären Ende (Vorlesen Satz für Satz)
  if(!TTS||!text) return;
  if(!esVoice) pickVoice();
  const t=text.replace(/\s*[\/·]\s*/g,', ').replace(/\s+/g,' ').trim();   // „a / b" → „a, b": kurze Sprechpause
  const go=()=>{
    const u=new SpeechSynthesisUtterance(t);
    utt=u;                                                   // Referenz halten: Safari verwirft sonst mitten im Satz
    u.lang=esVoice?esVoice.lang:'es-MX'; if(esVoice) u.voice=esVoice;
    u.rate=rate||.9; u.volume=1; u.pitch=1;
    let started=false;
    const done=()=>{ if(el) el.classList.remove('speaking'); if(utt===u) utt=null; };
    u.onstart=()=>{ started=true; ttsLast={ok:true,msg:esVoice?esVoice.name+' ('+esVoice.lang+')':'Standardstimme (es-MX)'}; };
    u.onend=()=>{ const mine=utt===u; done(); if(cb&&mine) cb(); };
    u.onerror=e=>{ ttsLast={ok:false,msg:'Fehler: '+(e&&e.error||'unbekannt')}; done(); };
    if(el) el.classList.add('speaking');
    speechSynthesis.speak(u);
    setTimeout(()=>{ if(!started && utt===u){ ttsLast={ok:false,msg:'iOS hat die Wiedergabe nicht gestartet'}; done(); } },3000);
  };
  if(speechSynthesis.paused) speechSynthesis.resume();
  // Safari verschluckt speak() kurz nach cancel(): nur abbrechen, wenn nötig, und mindestens 80 ms Abstand halten.
  // Ein noch wartender Aufruf wird ersetzt — der zuletzt angetippte Text gewinnt.
  clearTimeout(ttsTimer);
  if(speechSynthesis.speaking||speechSynthesis.pending){ speechSynthesis.cancel(); ttsCancelAt=Date.now(); }
  const gap=80-(Date.now()-ttsCancelAt);
  if(gap>0) ttsTimer=setTimeout(go,gap); else go();
}
function ttsInfo(){
  const el=$('ttsStat'); if(!el) return;
  if(!TTS){ el.textContent='vom Browser nicht unterstützt'; el.className='warn'; return; }
  pickVoice();
  if(ttsLast){ el.textContent=(ttsLast.ok?'läuft · ':'')+ttsLast.msg; el.className=ttsLast.ok?'ok':'warn'; return; }
  el.textContent=esVoices.length ? esVoices.length+' span. Stimme'+(esVoices.length>1?'n':'')+' · '+esVoice.name : 'Stimmenliste noch leer';
  el.className=esVoices.length?'':'warn';
}
// Antippen im Nachschlageteil
ref.querySelectorAll('.vt td.mono, table td.mono').forEach(td=>{
  const t=td.textContent.trim(); if(t.length>1 && !/^-/.test(t) && !/[+=→]/.test(t)) td.classList.add('say');
});
ref.addEventListener('click',e=>{
  if(!TTS) return;
  const el=e.target.closest('.es, .words b, td.mono.say');
  if(!el || e.target.closest('summary')) return;
  const c=el.cloneNode(true); c.querySelectorAll('.gloss').forEach(x=>x.remove());     // deutsche Glosse in der Zelle nicht mitlesen
  speak(c.textContent.trim(),el);
});

/* Klinik-Spanisch eingeschaltet? Steht so früh, weil schon die Kapitelübersicht danach fragt; Rest bei MEDL */
let MED=(()=>{ try{ return !!(JSON.parse(store.get('q.extras')||'{}')||{}).med; }catch(e){ return false; } })();

/* ===================== Bereiche und Kapitel =====================
   Grammatik und Wortschatz haben drei Ebenen: Übersicht (#secs) → Bereich → Kapitel. VIEW merkt je Tab, wo man ist.
   Alle Kapitel stehen immer als <details> in #ref; applyFilter blendet ein, was zur Ebene gehört. Bei der Suche gilt die Ebene nicht. */
const VIEW={gram:{sec:null,chap:null,y:[0,0]},voc:{sec:null,chap:null,y:[0,0]}};
const TABNAME={gram:'Grammatik',voc:'Wortschatz'};
const SECSUB={'Grundlagen':'Aussprache, Personalpronomen','Verben':'Präsens, Vergangenheit, Imperativ','Substantive & Adjektive':'Artikel, Plural, Steigerung','Satzbau':'Objektpronomen, gustar, por/para',[TT]:'Faustregeln, Redewendungen, falsche Freunde',[FS]:'Umschreiben, nachfragen, Akzent, Alltag',
  'A1 · Grundwortschatz':'Begrüßung, Ort, Zeit, Farben','A1 · Zahlen, Datum, Uhrzeit':'Auch Jahreszeiten und Wetter','A1–A2 · Situationen':'Restaurant, Unterkunft, Notfall','A2 · Ausdrucksweise':'Redewendungen, Tico-Spanisch',
  'Aufbau A2 · Menschen & Alltag':'Gefühle, Beruf, Wohnen, Küche','Aufbau B1 · Reise & Gespräch':'Mietwagen, Tiere, Probleme lösen',
  'Aufbau B1 · Alltag & Welt':'Kleidung, Studium, Nachrichten, Kultur','Aufbau B2 · Diskutieren & Nuancen':'Argumente, Verantwortung, Gefühle','Med · Anästhesie & Notfall':'Anamnese, Aufklärung, OP, Intensiv'};
const secName=g=>g.replace(/^.*? · /,''), secLvl=g=>g.includes(' · ')?g.split(' · ')[0]:'';
const secsEl=document.createElement('div'); secsEl.id='secs'; ref.before(secsEl);
const secBar=document.createElement('div'); secBar.className='secbar'; secBar.hidden=true; secBar.innerHTML='<button type="button" class="back"></button>';
document.querySelector('header .wrap').appendChild(secBar);
const refTitle=document.createElement('h2'); refTitle.className='xh reft'; refTitle.tabIndex=-1; refTitle.hidden=true; ref.before(refTitle);
const searching=()=>!!qEl.value.trim();
function paintView(){ applyFilter(); renderJump(); }
function goTo(sec,chap,y){                 // eine Ebene tiefer oder zurück; merkt sich die Scrollstelle der verlassenen Ebene
  const V=VIEW[tab], from=V.chap?2:V.sec?1:0; if(from<2) V.y[from]=scrollY;
  V.sec=sec; V.chap=chap; paintView(); scrollTo({top:y||0});
  if(!refTitle.hidden) refTitle.focus({preventScroll:true});
}
secBar.firstChild.onclick=()=>{ if(TTS) speechSynthesis.cancel(); const V=VIEW[tab]; if(V.chap) goTo(V.sec,null,V.y[1]); else goTo(null,null,V.y[0]); };
ref.addEventListener('click',e=>{          // Kapitelzeile im Bereich öffnet die Kapitelseite statt aufzuklappen
  const s=e.target.closest('summary'); if(!s || !VIEW[tab] || searching() || s.parentNode.parentNode!==ref) return;
  e.preventDefault(); goTo(s.parentNode.dataset.sec,s.parentNode.dataset.t);
});
const jumpEl=document.getElementById('jump');
function renderJump(){
  const V=VIEW[tab], term=searching(), deep=V&&!term&&V.sec;
  /* Verben: Sprungknöpfe wie bisher */
  const heads=[...document.querySelectorAll('.parthead')].filter(h=>h.dataset.head===tab);
  jumpEl.innerHTML='';
  if(tab==='verb') heads.forEach(h=>{const b=document.createElement('button');b.textContent=h.textContent;
    b.onclick=()=>{const top=h.getBoundingClientRect().top+scrollY-document.querySelector('header').offsetHeight-6;scrollTo({top,behavior:'smooth'})};
    jumpEl.appendChild(b)});
  jumpEl.hidden = tab!=='verb' || term || heads.length<2;
  /* Übersicht der Bereiche */
  secsEl.hidden = !V || term || !!V.sec;
  if(!secsEl.hidden){
    secsEl.innerHTML='';
    [...new Set(heads.map(h=>h.dataset.sec))].filter(g=>MED||!/^Med ·/.test(g)).forEach(g=>{
      const n=document.querySelectorAll('#ref > details.'+tab+'[data-sec="'+g+'"]').length, b=document.createElement('button'), l=secLvl(g);
      b.type='button'; b.className='secrow'; b.dataset.sec=g;
      b.innerHTML='<span class="secn"><b>'+secName(g)+'</b><small>'+(SECSUB[g]||'')+'</small></span><span class="secc">'+(l?l+' · ':'')+n+'</span>';
      b.setAttribute('aria-label',secName(g)+(l?', Stufe '+l:'')+', '+n+' Kapitel');
      b.onclick=()=>goTo(g,null); secsEl.appendChild(b);
    });
  }
  /* Bereich oder Kapitel: großer Zurück-Knopf im Kopf, Titel über dem Inhalt */
  secBar.hidden=!deep; refTitle.hidden=!deep;
  if(deep){ secBar.firstChild.textContent=V.chap?secName(V.sec):TABNAME[tab]; refTitle.innerHTML=V.chap?document.querySelector('#ref > details.show > summary').innerHTML:secName(V.sec); }
  document.querySelector('.searchrow').style.display = tab==='quiz'||tab==='vt'||(deep&&V.chap)?'none':'block';
  const tripB=document.getElementById('tripBtn'); if(tripB) tripB.hidden = tab!=='voc' || !!deep || term;
  document.getElementById('ttshint').hidden = !TTS || !(tab==='verb' || (tab==='voc' && (term || (deep&&V.chap))));
}

/* ===================== Tabs ===================== */
let tab='gram';
const quizEl=document.getElementById('quiz');
document.querySelectorAll('nav button').forEach(b=>{
  b.onclick=()=>{
    if(b.dataset.tab===tab && VIEW[tab]) VIEW[tab].sec=VIEW[tab].chap=null;      // noch einmal auf den Tab: zurück zur Übersicht
    tab=b.dataset.tab;
    document.querySelectorAll('nav button').forEach(x=>x.setAttribute('aria-selected',x===b));
    ref.style.display = tab==='quiz'||tab==='vt'?'none':'block';
    quizEl.style.display = tab==='quiz'?'block':'none';
    const vtEl0=document.getElementById('vtrain'); if(vtEl0) vtEl0.style.display = tab==='vt'?'block':'none';   // fehlt in einem noch zwischengespeicherten alten index.html
    document.getElementById('q').placeholder = tab==='verb'
      ? 'Verb suchen — z. B. volver oder schlafen'
      : 'Suchen — deutsch oder spanisch';
    if(tab==='quiz') quizEnter();
    if(tab==='vt' && typeof vtEnter==='function') vtEnter();
    applyFilter(); renderJump();
    scrollTo({top:0});
  };
});

/* ===================== Suche ===================== */
const qEl=document.getElementById('q'), clearBtn=document.getElementById('clear');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
let empty=null;

let lastTerm='';
function applyFilter(){
  if(tab==='quiz') return;
  const term=norm(qEl.value.trim());
  const cleared = lastTerm && !term, V=VIEW[tab]; lastTerm=term;
  clearBtn.style.display=qEl.value?'block':'none';
  let hits=0;
  document.querySelectorAll('#ref > details').forEach(d=>{
    d.classList.remove('show');
    const inTab = d.classList.contains(tab);
    if(!inTab || (!MED && /^Med ·/.test(d.dataset.sec))){d.style.display='none';return}
    if(cleared) d.querySelectorAll('details').forEach(x=>x.open=false);
    if(!term && V){                                     // nur, was zur Ebene gehört
      const on = V.chap ? d.dataset.t===V.chap : d.dataset.sec===V.sec;
      d.style.display=on?'':'none'; d.open=on&&!!V.chap; d.classList.toggle('show',d.open); hits++; return;
    }
    if(!term){d.style.display=''; if(cleared) d.open=false; hits++; return}   // Tabwechsel lässt Geöffnetes offen
    const match=norm(d.textContent).includes(term);
    d.style.display=match?'':'none';
    if(match){d.open=true;hits++; d.querySelectorAll('details').forEach(x=>x.open=norm(x.textContent).includes(term));}
  });
  document.querySelectorAll('.parthead').forEach(h=>{
    const multi=V && !V.chap && h.dataset.sec===V.sec && MULTI.includes(V.sec);      // Zwischentitel nur in den Bereichen aus tipps.js
    h.style.display=(h.dataset.head===tab && !term && (!V || multi))?'':'none';
  });
  if(!empty){empty=document.createElement('div');empty.className='empty';ref.appendChild(empty)}
  empty.style.display=hits?'none':'block';
  empty.textContent='Nichts gefunden. Versuch ein kürzeres Stichwort.';
}
qEl.addEventListener('input',()=>{applyFilter();if(typeof renderJump==='function')renderJump()});
clearBtn.onclick=()=>{qEl.value='';applyFilter();renderJump();qEl.focus()};
applyFilter(); renderJump();

/* ===================== Abfrage ===================== */
/*  Planung nach FSRS-6 (Free Spaced Repetition Scheduler, wie in Anki).
    Jede Karte hat Stabilität s (Tage, bis die Abrufwahrscheinlichkeit auf 90 % fällt) und Schwierigkeit d (1–10).
    Der nächste Termin ergibt sich aus der Zielretention. Die Stufe b (0–8) wird nur noch aus s abgeleitet
    und steuert Anzeige und Abfragerichtung:
    Stufe 0 = neu · 1–2 Lernphase · 3–4 gefestigt · 5–8 sicher
    Stufe 0–1: Spanisch → Deutsch (wiedererkennen), ab Stufe 2: Deutsch → Spanisch (selbst abrufen)        */
const $=id=>document.getElementById(id);
/* Rueda: Rad mit n Speichen (Blütenblättern); die ersten `filled` sind gefüllt. classes[i] färbt einzelne Blätter (ok/bad).
   Ohne label ist das Rad Schmuck (aria-hidden); mit label liest der Screenreader es vor. */
/* Blattform und Bogenstück werden fest in die Koordinaten gerechnet (kein transform-Attribut): Safari auf dem iPhone setzt gedrehte Blätter sonst manchmal falsch */
const f1=v=>(Math.round(v*10)/10).toString();
function petalD(i,n,w,sc=1,r0=6,r1=31,th=i*2*Math.PI/n){
  const c=Math.cos(th), s=Math.sin(th), P=(x,y)=>f1(sc*(x*c-y*s))+' '+f1(sc*(x*s+y*c));
  const m=r0+(r1-r0)*.28, q=r0+(r1-r0)*.72;
  return 'M'+P(0,-r0)+'C'+P(w,-m)+' '+P(w,-q)+' '+P(0,-r1)+'C'+P(-w,-q)+' '+P(-w,-m)+' '+P(0,-r0)+'Z';
}
const petW=n=>Math.min(10,72/n).toFixed(1)*1;                    // Blätter berühren sich: je mehr Blätter, desto schmaler
const arcPt=(r,a)=>f1(r*Math.sin(a))+' '+f1(-r*Math.cos(a));
function arcSeg(r0,r1,a,hw){ return 'M'+arcPt(r1,a-hw)+'A'+r1.toFixed(1)+' '+r1.toFixed(1)+' 0 0 1 '+arcPt(r1,a+hw)+'L'+arcPt(r0,a+hw)+'A'+r0.toFixed(1)+' '+r0.toFixed(1)+' 0 0 0 '+arcPt(r0,a-hw)+'z'; }
function ruedaSvg(filled,total,o={}){
  const w=petW(total);
  const pet=Array.from({length:total},(_,i)=>'<path class="p'+(o.pet?(o.pet[i]?' '+o.pet[i]:''):i<filled?' '+(o.classes&&o.classes[i]||'on'):'')+'" style="--i:'+i+'" d="'+petalD(i,total,w)+'"/>').join('');
  return '<svg class="rueda'+(o.cls?' '+o.cls:'')+'" viewBox="-36 -36 72 72"'+(o.label?' role="img" aria-label="'+o.label+'"':' aria-hidden="true"')+'><circle class="rim" r="34"/>'+(o.lamp?'<circle class="lamp" r="46"/>':'')+pet+(o.lamp?'<circle class="core" r="15"/>':'')+'<circle class="hub" r="4"/></svg>';
}
const RUEDA_BUNT=['c0','c1','c2','c3','c0','c1','c2','c3'];   // Blattfarben wie im App-Symbol
$('brandmark').innerHTML=ruedaSvg(8,8,{classes:RUEDA_BUNT});
$('kFlame').innerHTML=ruedaSvg(8,8,{classes:RUEDA_BUNT});          // Serien-Symbol: das ganze Rad, grau bis heute gelernt ist
/* Tagesrad: Zustand je Blatt: open (Holz mit Umriss) · gap (Holz, wartet auf Wiederholung) · ok (gemalt) · fix (nachgebessert, Bermellón) */
const CYC=['c0','c1','c3'];                                          // Añil, Safran, Selva; Bermellón gehört der Nachbesserung
const petClass=(s,i)=>s==='ok'?CYC[i%3]:s==='fix'?'c2':s==='gap'?'gap':'';
const capPet=(a,max=24)=>a.length<=max?a:Array.from({length:max},(_,i)=>{ const g=a.slice(Math.floor(i*a.length/max),Math.floor((i+1)*a.length/max));
  return g.includes('open')?'open':g.includes('gap')?'gap':g.includes('fix')?'fix':'ok'; });
/* Dialog: innen das Rad der Runde, außen ein Ring aus den letzten 7 Tagen (letzter Tag = heute) */
function dayWheelSvg(st,wk,lit){
  const n=st.length, w=petW(n);
  const inner=st.map((x,i)=>'<path class="p '+petClass(x,i)+'" style="--i:'+i+'" d="'+petalD(i,n,w,1.12)+'"/>').join('');
  const ring=wk.map((on,i)=>'<path class="p'+(on?(i===6?' c1':' '+CYC[i%3]+' past'):'')+(i===6?'':' still')+'" style="--i:'+(n+3)+'" d="'+arcSeg(46,70,i*2*Math.PI/7,22*Math.PI/180)+'"/>').join('');
  return '<svg class="rueda spin'+(lit?' lit':'')+'" style="--n:'+n+'" viewBox="-80 -80 160 160" role="img" aria-label="Tagesrad und letzte 7 Tage: '+wk.filter(Boolean).length+' von 7 gelernt"><circle class="rim" r="41"/><circle class="lamp" r="55"/>'+inner+ring+'<circle class="core" r="20"/><circle class="hub" r="4.5"/></svg>';
}
/* Bild des Tages: in der Mitte die Szene (escenas.js), darum ein Strich je Karte der Runde, außen die letzten 7 Tage (letzter = heute) */
function daySceneHtml(D,st,wk){
  const n=st.length, q=2*Math.PI/Math.max(1,n), hw=Math.min(.3,q*.38);
  const beads=st.map((x,i)=>'<path class="p bead '+petClass(x,i)+'" style="--i:'+i+'" d="'+arcSeg(101,110,i*q,hw)+'"/>').join('');
  const ring=wk.map((on,i)=>'<path class="p wk'+(on?(i===6?' c1 bead':' '+CYC[i%3]+' past'):'')+'" style="--i:'+n+'" d="'+arcSeg(119,136,i*2*Math.PI/7,22*Math.PI/180)+'"/>').join('');
  return '<div class="esc d'+D.dir+'" style="--n:'+n+'"><div class="escpic">'+escenaSvg(D.e)+'</div></div>'+
    '<svg class="rueda escring" viewBox="-140 -140 280 280" role="img" aria-label="Bild des Tages: '+D.e.de+'. Letzte 7 Tage: '+wk.filter(Boolean).length+' von 7 gelernt">'+beads+ring+'</svg>';
}
/* Kopf- und Tableistenhöhe als CSS-Variablen: Tastenleiste, Hinweise und Seitenrand richten sich danach */
{ const bars=()=>{ const r=html.style; r.setProperty('--hdr',document.querySelector('header').offsetHeight+'px'); r.setProperty('--nav',document.querySelector('nav').offsetHeight+'px'); };
  bars(); if(window.ResizeObserver){ const ro=new ResizeObserver(bars); ro.observe(document.querySelector('header')); ro.observe(document.querySelector('nav')); } else addEventListener('resize',bars); }
const loadJ=(k,d)=>{try{const v=JSON.parse(store.get(k)||'null');return v??d}catch(e){return d}};
const INT=[0,1,3,7,14,30,60,120,240];  // Stufengrenzen in Tagen Stabilität (früher feste Intervalle)
const MAX=8, REDO_MAX=5, LEECH=4, LEECH_OUT=5, LEECH_OK=3;     // Fehler: bis zu 5× ans Rundenende, bis die Karte einmal sitzt
// Problemkarte: ab LEECH Fehlern, solange die Karte unter Stufe LEECH_OUT (30 Tage Stabilität) liegt
// und noch nicht LEECH_OK-mal in Folge gewusst wurde (k: Abfragen an verschiedenen Tagen, erster Versuch, kein Fehler dazwischen)
const today=()=>{const n=Date.now();return Math.floor((n-new Date(n).getTimezoneOffset()*6e4)/864e5)};
const stageOf=b=>b===0?0:b<=2?1:b<=4?2:3;
const STAGE=['Neu','Lernphase','Gefestigt','Sicher'];

/* ---- FSRS-6, Standardparameter (py-fsrs 6.3) — eigene Parameter, falls vorhanden, in SRS.w ---- */
const W_DEF=[0.212,1.2931,2.3065,8.2956,6.4133,0.8334,3.0194,0.001,1.8722,0.1666,0.796,1.4835,0.0614,0.2629,1.6483,0.6014,1.8729,0.5425,0.0912,0.0658,0.1542];
const MAX_IVL=1095;
let RET=loadJ('q.ret',0.9);                                   // Zielretention: so sicher soll eine Karte beim Termin noch sitzen
const fw=()=>(SRS&&Array.isArray(SRS.w)&&SRS.w.length===21)?SRS.w:W_DEF;
const clampD=d=>Math.min(10,Math.max(1,d));
const D0=(w,G)=>w[4]-Math.exp(w[5]*(G-1))+1;                  // Anfangsschwierigkeit je Bewertung
function retr(t,s,w=fw()){ const dec=-w[20], f=Math.pow(.9,1/dec)-1; return Math.pow(1+f*Math.max(0,t)/s,dec); }
function nextD(w,d,G){ const d2=d+(10-d)*(-w[6]*(G-3))/9; return clampD(w[7]*D0(w,4)+(1-w[7])*d2); }
const stageOfS=s=>{ let b=1; for(let i=2;i<=MAX;i++) if(s>=INT[i]) b=i; return b; };
/* Gedächtniszustand einer begonnenen Karte. Ältere Daten (Leitner) oder Karten, die eine ältere App-Version
   zuletzt geplant hat (fr ≠ r), werden aus Stufe und Fehlerzahl geschätzt:
   Stabilität = Leitner-Intervall der Stufe; Schwierigkeit so, dass die nächste pünktliche richtige Abfrage
   den bisherigen Leitner-Schritt nachbildet (≈ ×2) — die Karte hat bisher nur dieses Tempo bewiesen.
   (Anki übernimmt SM-2-Karten nach demselben Prinzip.) Jeder frühere Fehler macht sie schwerer. */
function memOf(x){
  if(x.s!==undefined && x.fr===x.r) return {s:x.s,d:x.d};
  const w=fw(), b=Math.max(1,Math.min(MAX,x.b||1)), s=Math.max(.5,INT[b]);
  const grow=b<MAX?INT[b+1]/INT[b]:2, k=Math.exp(w[8])*Math.pow(s,-w[9])*(Math.exp(.1*w[10])-1);
  let d=clampD(11-(grow-1)/k);
  for(let i=0;i<(x.l||0);i++) d=nextD(w,d,1);
  return {s,d};
}
/* Neuer Gedächtniszustand nach Bewertung G (1 Nochmal · 2 Knapp · 3 Saß) am Tag t */
function fsrsNext(x,G,t){
  return x.b>0 ? fsrsStep(fw(),memOf(x),G,t-lastRev(x)) : fsrsStep(fw(),null,G,0);
}
/* Ein FSRS-Schritt mit beliebigen Parametern w — Planung und Gütetest der eigenen Parameter rechnen identisch.
   m = bisheriger Zustand {s,d} oder null (neue Karte), el = Tage seit der letzten Abfrage. */
function fsrsStep(w,m,G,el){
  if(!m) return {s:Math.max(.001,w[G-1]),d:clampD(D0(w,G))};
  let s;
  if(el<1){                                                    // am selben Tag erneut: Kurzzeitformel
    let inc=Math.exp(w[17]*(G-3+w[18]))*Math.pow(m.s,-w[19]); if(G>1) inc=Math.max(inc,1); s=m.s*inc;
  } else {
    const r=retr(el,m.s,w);
    s = G===1 ? Math.min(w[11]*Math.pow(m.d,-w[12])*(Math.pow(m.s+1,w[13])-1)*Math.exp((1-r)*w[14]), m.s/Math.exp(w[17]*w[18]))
              : m.s*(1+Math.exp(w[8])*(11-m.d)*Math.pow(m.s,-w[9])*(Math.exp((1-r)*w[10])-1)*(G===2?w[15]:1));
  }
  return {s:Math.max(.001,s),d:nextD(w,m.d,G)};
}
/* Intervall aus Stabilität und Zielretention, mit kleiner Streuung (wie Anki), damit gemeinsam gelernte
   Karten nicht alle am selben Tag fällig werden. Streuung pro Karte und Tag fest → Vorschau = Ergebnis. */
/* Kartenzustand nach Bewertung G (1–3) am Tag t — gemeinsam für Vokabeln (grade) und Verben (vtGrade).
   Fehlerzähler l und Wiederholung in der Runde regeln die Aufrufer. */
function reviewState(x,G,t,key){
  const m=fsrsNext(x,G,t), y={...x,s:+m.s.toFixed(3),d:+m.d.toFixed(3)};
  y.b=stageOfS(y.s); y.r=y.fr=t; y.due=G===1?t:t+ivlOf(y.s,key,t);
  return y;
}
function ivlOf(s,key,t){
  const w=fw(), dec=-w[20], f=Math.pow(.9,1/dec)-1;
  let n=Math.min(MAX_IVL,Math.max(1,Math.round(s/f*(Math.pow(RET,1/dec)-1))));
  if(n<3) return n;
  const delta=1+.15*Math.max(Math.min(n,7)-2.5,0)+.1*Math.max(Math.min(n,20)-7,0)+.05*Math.max(n-20,0);
  const hi=Math.min(Math.round(n+delta),MAX_IVL), lo=Math.min(Math.max(2,Math.round(n-delta)),hi);
  return lo+Math.floor(hashStr(key+'|'+t+'|f')/4294967296*(hi-lo+1));
}

let roundSize=loadJ('q.size',10), newPerDay=loadJ('q.newcap',10);
let SRS=loadJ('q.srs',null);
if(!SRS){ const t=today(); SRS={c:{},day:{d:t,n:0,ok:0,nw:0}}; }       // neues Profil oder Gerät: leerer Lernstand
if(!SRS.hist) SRS.hist={};
if(!SRS.ok) SRS.ok={};                   // richtige Antworten je Tag (erster Versuch, inkl. neuer Karten), gleiche Tage wie hist
if(!SRS.rn) SRS.rn={};                   // Wiederholungen je Tag (ohne neue Karten, ohne freies Üben)
if(!SRS.rok) SRS.rok={};                 // davon beim ersten Versuch gewusst → Trefferquote für die Zielretention
const saveQ=()=>store.set('q.srs',JSON.stringify(SRS));
/* ---- Abfrageprotokoll: jede Bewertung, Grundlage für eigene FSRS-Parameter.
   Bleibt auf dem Gerät (und in der Sicherungsdatei), nicht im Cloud-Abgleich — es wächst mit der Zeit.
   Eintrag: [Tag, Karten-Nr. in k, Bewertung 1–3, Tage seit letzter Abfrage (−1 = neu),
             Art 0 Plan · 1 Wiederholung in der Runde · 2 freies Üben · 3 Zusatzrunde, Richtung 1 = ins Spanische, ms] */
let LOG=null, LOGIX=null;
function logLoad(){
  if(!LOG){ LOG=loadJ('q.log',null); if(!LOG||!Array.isArray(LOG.k)||!Array.isArray(LOG.e)) LOG={k:[],e:[]};
    LOGIX=new Map(LOG.k.map((k,i)=>[k,i])); }
  return LOG;
}
function logSave(){
  const L=logLoad();
  const put=()=>{ try{ localStorage.setItem(nsk('q.log'),JSON.stringify(L)); return true; }catch(e){ return false; } };
  if(put()) return;
  for(let sn=loadJ('q.snaps',[]); sn.length>1;){             // Speicher voll: zuerst ältere Wiederherstellungspunkte opfern (einer bleibt)
    sn=sn.slice(0,-1); try{ localStorage.setItem(nsk('q.snaps'),JSON.stringify(sn)); }catch(e){} if(put()) return; }
  for(let i=0;i<8 && L.e.length>=200;i++){ L.e.splice(0,Math.ceil(L.e.length*.1)); if(put()) return; }   // dann die ältesten 10 %
  storeFull();                                               // nie still verlieren
}
function logReview(key,t,G,el,mode,toEs,ms){
  const L=logLoad(); let ki=LOGIX.get(key);
  if(ki===undefined){ ki=L.k.length; L.k.push(key); LOGIX.set(key,ki); }
  L.e.push([t,ki,G,el,mode,toEs?1:0,Math.min(600000,Math.max(0,Math.round(ms)))]);
  logSave();
}
/* Protokoll aus einer Datei ergänzen (Sicherung .json oder Export .csv): nur q.log, Karten und Planung bleiben unberührt.
   Nötig, weil q.log nicht in die Cloud geht — neues Gerät oder neue Adresse der App heißt sonst: Vorgeschichte weg. */
function logParse(text){                  // → [[Kartenschlüssel, Tag, Bewertung, Abstand, Art, Richtung, ms], …]
  const M=['plan','redo','frei','zusatz']; let rows;
  if(/^\s*\{/.test(text)){
    const d=JSON.parse(text), raw=d.app==='espanol-de-bolsillo' && d.store && d.store['q.log'];
    if(!raw) throw new Error('In dieser Datei steckt kein Abfrageprotokoll');
    const L=JSON.parse(raw); if(!L||!Array.isArray(L.k)||!Array.isArray(L.e)) throw new Error('Protokoll in der Datei ist beschädigt');
    rows=L.e.map(e=>[L.k[e[1]],e[0],e[2],e[3],e[4],e[5],e[6]]);
  }else{
    const Z=text.replace(/^\uFEFF/,'').split(/\r?\n/); if(!/^card_id,card,day,date,rating,elapsed_days,mode,/.test(Z[0])) throw new Error('Das ist weder eine Sicherung noch ein Protokoll dieser App');
    rows=Z.slice(1).filter(Boolean).map(z=>{ const m=z.match(/^\d+,"((?:[^"]|"")*)",(\d+),[^,]*,(\d+),(-?\d+),(\w+),(\d+),(-?\d+)$/);
      return m?[m[1].replace(/""/g,'"'),+m[2],+m[3],+m[4],M.includes(m[5])?M.indexOf(m[5]):+m[5],+m[6],+m[7]]:[]; });
  }
  const t=today();
  if(!rows.length || rows.some(r=>typeof r[0]!=='string' || !r.slice(1).every(Number.isInteger) || r[1]>t+1 || r[2]<1 || r[2]>3 || r[3]<-1))
    throw new Error('Protokoll in der Datei ist leer oder beschädigt');
  return rows;
}
function logMerge(rows){                  // Vereinigung ohne Doppelte, nach Tagen geordnet; gibt die Zahl neuer Einträge zurück
  const L=logLoad(), id=r=>JSON.stringify(r), have=new Map();
  const mine=L.e.map(e=>[L.k[e[1]],e[0],e[2],e[3],e[4],e[5],e[6]]);
  mine.forEach(r=>have.set(id(r),(have.get(id(r))||0)+1));
  const add=rows.filter(r=>{ const k=id(r), n=have.get(k)||0; if(n){ have.set(k,n-1); return false; } return true; });
  if(!add.length) return 0;
  // ms = −1: aus dem Cloud-Verlauf nachgerechnet. Gibt es für Karte und Tag echte Einträge, gelten nur die.
  const real=new Set(); add.concat(mine).forEach(r=>{ if(r[6]>=0) real.add(r[1]+'|'+r[0]); });
  const keep=r=>r[6]>=0||!real.has(r[1]+'|'+r[0]), before=mine.length;
  const all=add.concat(mine).filter(keep).sort((a,b)=>a[1]-b[1] || (a[3]===0)-(b[3]===0));     // am selben Tag: erst die Abfrage, dann die Wiederholungen
  const ix=new Map(), N={k:[],e:[]};
  all.forEach(([k,...r])=>{ let i=ix.get(k); if(i===undefined){ i=N.k.length; N.k.push(k); ix.set(k,i); } N.e.push([r[0],i,...r.slice(1)]); });
  localStorage.setItem(nsk('q.log'),JSON.stringify(N));      // wirft bei vollem Speicher: dann bleibt das alte Protokoll
  LOG=N; LOGIX=ix; return Math.max(0,N.e.length-before);
}
let deckKind=loadJ('q.kind','s'), autoSpeak=loadJ('q.auto',false), dirMode=loadJ('q.dir','auto');
const DIR_HINT={
  auto:'Neue Karten: erst Spanisch → Deutsch, ab der ersten Wiederholung ins Spanische. Ab Stufe 4 gelegentlich zurück.',
  es:'Immer Deutsch → Spanisch: selbst formulieren. Am anspruchsvollsten.',
  de:'Immer Spanisch → Deutsch: verstehen. Gut zum Einstieg in ein neues Kapitel.',
  mix:'Jede Karte zufällig in eine der beiden Richtungen.'};
/* Beispielsätze (examples.js): Abfrageform pro Profil. Die Karte und ihre Planung bleiben dieselben —
   nur die Darstellung ändert sich. word = nur Wort · show = Satz nach dem Aufdecken · cloze = im Satz abfragen */
let exMode=loadJ('q.exmode','word'); if(!['word','show','cloze'].includes(exMode)) exMode='word';
const EX_HINT={
  word:'Abgefragt wird nur das Wort.',
  show:'Wie bisher; nach dem Aufdecken erscheint ein Beispielsatz mit Übersetzung.',
  cloze:'Ins Spanische: deutscher Satz mit markiertem Wort — selbst ins Spanische übersetzen, der spanische Satz erscheint erst nach dem Aufdecken. Ins Deutsche: spanischer Satz, das markierte Wort übersetzen. Zwei Sätze pro Wort wechseln sich ab.'};
const EXD=typeof EX==='object'?EX:{};
const myEx=k=>{ const m=(SRS.my||{})[k]; return m&&m.s?[[m.s,m.t+' · ['+m.de+']']]:null; };      // eigene Karte aus einem Lesetext: ihr Satz
function exPick(c){                       // abwechselnd nach Zahl der Lerntage dieser Karte; am selben Tag immer derselbe Satz
  const L=EXD[c.key]||myEx(c.key); if(!L||!L.length) return null;
  const Lg=logLoad(), ki=LOGIX.get(c.key), t=today(), days=new Set();
  if(ki!==undefined) for(const e of Lg.e) if(e[1]===ki && e[0]<t) days.add(e[0]);
  const n=days.size;
  return L[n%L.length];
}
const esc=t=>t.replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
const exPlain=t=>t.replace(/[\[\]]/g,'');
const exTarget=t=>{ const m=t.match(/\[([^\]]+)\]/); return m?m[1]:''; };
function exHtml(t,gap){                   // markiertes Wort hervorheben oder als Lücke zeigen
  return esc(t).replace(/\[([^\]]+)\]/,(_,w)=>gap?'<span class="gap" aria-label="Lücke">&nbsp;</span>':'<mark>'+w+'</mark>');
}
const fold=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[¿?¡!.,]/g,'').replace(/^(el|la|los|las|un|una) /,'').trim();

function hashStr(t){ let h=2166136261; for(let i=0;i<t.length;i++){ h^=t.charCodeAt(i); h=Math.imul(h,16777619); } return h>>>0; }
function chooseDir(c,x){                   // true = Deutsch → Spanisch
  const r=hashStr(c.key+'|'+today());      // pro Karte und Tag fest, damit Wiederholungen stabil bleiben
  if(dirMode==='es') return true;
  if(dirMode==='de') return false;
  if(dirMode==='mix') return r%2===0;
  if(x.b===0) return false;                // neu: erst verstehen
  // ab der ersten Wiederholung selbst bilden: Die Planung soll auf der schwereren Richtung beruhen,
  // sonst trägt eine leicht verdiente Stabilität (wiedererkennen) lange Abstände fürs Bilden
  if(x.b<=3) return true;
  return r%4!==0;                          // ab Stufe 4: meist bilden, gelegentlich zurück
}
/* Tippkarten: ein Teil der Wortkarten (Deutsch → Spanisch, ab Stufe 1) wird getippt statt aufgedeckt.
   Nur Darstellung und Bewertungsvorschlag — Karte, Planung, Protokoll bleiben gleich. */
const TIP_N={rare:4,often:2};
const loadTip=()=>{ const v=loadJ('q.tip','rare'); return ['off','rare','often'].includes(v)?v:'rare'; };
let tipMode=loadTip();
const TIP_HINT={
  off:'Es wird nie getippt.',
  rare:'Etwa jede vierte passende Karte: Wort eintippen, die App prüft und schlägt die Bewertung vor. Nur Einzelwörter ab der zweiten Abfrage, Richtung → ES. Im Modus „Im Satz“ tippst du das Wort so, wie es im Satz steht. Ob Akzente zählen, steht unter Konjugieren („Akzente müssen stimmen“).',
  often:'Etwa jede zweite passende Karte: Wort eintippen, die App prüft und schlägt die Bewertung vor. Nur Einzelwörter ab der zweiten Abfrage, Richtung → ES. Im Modus „Im Satz“ tippst du das Wort so, wie es im Satz steht. Ob Akzente zählen, steht unter Konjugieren („Akzente müssen stimmen“).'};
function tipAnswer(c){                    // was getippt wird: im Modus „Im Satz“ die Form aus dem spanischen Satz, sonst das Wort der Karte
  const E=exMode==='cloze'?exPick(c):null;
  return (E&&exTarget(E[0]))||c.it[1];
}
function tipWanted(c,x,toEs){             // pro Karte und Tag fest, wie chooseDir
  if(tipMode==='off' || !toEs || !c.key.startsWith('w:') || !(x.b>0) || !tipEligible(tipAnswer(c))) return false;
  return hashStr(c.key+'|tip|'+today())%TIP_N[tipMode]===0;
}
let level=loadJ('q.level','basis');
function streak(){
  let t=today(), n=0;
  if(!SRS.hist[t]) t--;                       // heute noch nicht geübt → Serie zählt bis gestern
  while(SRS.hist[t]){ n++; t--; }
  return n;
}
const day=()=>{ if(SRS.day.d!==today()) SRS.day={d:today(),n:0,ok:0,nw:0,rn:0,rok:0}; return SRS.day; };
const st=k=>SRS.c[k]||{b:0,due:0,l:0};
const isNew=c=>st(c.key).b===0;
const isDue=c=>{const x=st(c.key);return x.b>0&&x.due<=today()};
/* Serie k für den Ausstieg aus „Problemkarte“: Fehler → 0, gewusst an einem neuen Tag (≥ 1 Tag seit der letzten Abfrage) → +1.
   Nur erste Versuche; Erfolge im freien Üben zählen nicht (sie planen nichts). */
const nextK=(k,G,el)=>G===1?0:el>=1?(k||0)+1:(k||0);
const isLeech=x=>(x.l||0)>=LEECH&&x.b<LEECH_OUT&&(x.k||0)<LEECH_OK;
const isWeak=c=>{const x=st(c.key);return x.b>0&&((x.l>0&&x.b<=2)||isLeech(x))};
const newLeft=()=>Math.max(0,newPerDay-day().nw);
/* ---- Tagesplan: Zeitbudget statt „alles Fällige" ----
   Budget = Minuten × 60 / gemessenes Tempo. Neue Karten nur, wenn die Wiederholungen in den Plan passen
   und die nächsten Tage nicht schon voll sind. Rückstand wird auf die Folgetage verteilt. */
let minutes=loadJ('q.minutes',10);
const PACE_DEF=10, NEW_LOAD=6;           // ~6 Abfragen zieht eine neue Karte im ersten Monat nach sich
const pace=()=>Math.min(30,Math.max(4,SRS.pace||PACE_DEF));
const budgetRaw=()=>Math.max(10,Math.round(minutes*60/pace()));
// Budget des Tages: beim ersten Verteilen festgehalten (day().B) — das Tempo ändert sich mit jeder Antwort,
// sonst wüchse oder schrumpfte der Tagesplan im Lauf des Tages. Neues Tempo gilt ab morgen.
const budgetCards=()=>day().B||budgetRaw();
const sustainNew=()=>Math.max(1,Math.round(budgetCards()/NEW_LOAD));
const lastRev=x=>x.r!==undefined?x.r:x.due-INT[Math.max(0,x.b)];  // Tag der letzten Abfrage (ältere Daten: geschätzt)
const riskOf=c=>{ const x=st(c.key); if(!(x.b>0)) return 0; return 1-retr(today()-lastRev(x),memOf(x).s); };   // geschätzte Vergessenswahrscheinlichkeit
function load7(){ const t=today(); let n=0; allCards().forEach(c=>{const x=st(c.key); if(x.b>0&&x.due>t&&x.due<=t+7) n++;}); return n; }
function plan(cards){
  const d=day(), B=budgetCards(), left=Math.max(0,B-d.n);
  const due=cards.filter(isDue).sort((a,b)=>riskOf(b)-riskOf(a));
  const fresh=cards.filter(isNew);
  const backlog=due.length>left, heavy=load7()/7>B*.8;
  const cap=Math.max(0,Math.min(newPerDay,sustainNew())-d.nw);
  const reviews=Math.min(due.length,left);
  const newOk=(backlog||heavy)?0:Math.max(0,Math.min(fresh.length,cap,left-reviews));
  return {B,left,due,fresh,reviews,newOk,backlog,heavy,cap};
}
/* Rückstand verteilen: einmal täglich, profilweit. Was heute nicht ins Budget passt, rückt auf die Folgetage —
   das Riskanteste bleibt heute. */
function spreadBacklog(){
  const t=today(); if(SRS.spreadDay===t) return 0;
  SRS.spreadDay=t;
  const B=day().B=budgetRaw(), left=Math.max(0,B-day().n);
  const due=allCards().filter(isDue).sort((a,b)=>riskOf(b)-riskOf(a));
  const excess=due.slice(left); if(!excess.length){ saveQ(); return 0; }
  const perDay=Math.max(5,Math.round(B*.4)), now=Date.now();
  excess.forEach((c,i)=>{ const x={...st(c.key)}; x.due=t+1+Math.floor(i/perDay); x.u=now; SRS.c[c.key]=x; });
  saveQ(); if(typeof scheduleSync==='function') scheduleSync();
  return excess.length;
}

/* Neuberechnung aus dem Abfrageprotokoll: spielt für jede seit Protokollbeginn abgefragte Karte alle Bewertungen
   mit den aktuellen Regeln (und Parametern) erneut durch. Ausgangszustand: neu, oder — bei Karten aus der
   Leitner-Zeit — geschätzt aus dem Abstand zur vorherigen Abfrage. Karten, deren letzter Stand nicht von
   diesem Gerät stammt, bleiben unberührt; ebenso Karten mit Lücke im Protokoll (Vorgeschichte oder Zwischenstück
   fehlt, z. B. nach Umzug der App): Ihr gespeicherter Zustand ist besser als eine Schätzung. Gibt die Zahl geänderter Karten zurück. */
const FSRS_DAY=Math.floor(Date.UTC(2026,9,15)/864e5);         // Beginn von FSRS und Protokoll
function rescheduleFromLog(){
  const L=logLoad(); if(!L.e.length) return 0;
  const by=new Map(); L.e.forEach(e=>{ const k=L.k[e[1]]; if(!by.has(k)) by.set(k,[]); by.get(k).push(e); });
  let n=0; const now=Date.now();
  by.forEach((E,key)=>{
    const cur=SRS.c[key], last=E[E.length-1];
    if(!cur || !(cur.b>0) || cur.r!==last[0] || cur.fr!==cur.r) return;
    const first=E[0]; if(first[3]>=0 && first[0]-first[3]>=FSRS_DAY) return;
    const lapsesIn=E.filter(e=>e[2]===1&&e[4]!==1).length;
    let x;
    if(first[3]<0) x={b:0,due:0,l:0};
    else { let b=1; for(let i=2;i<=MAX;i++) if(INT[i]<=first[3]) b=i;
      x={b,due:first[0],l:Math.max(0,(cur.l||0)-lapsesIn),r:first[0]-first[3]}; }
    let due=cur.due, touched=false, gap=false;
    E.forEach(([t,,G,el,mode])=>{
      if(mode===2 && G>1) return;                          // freies Üben: Erfolg plant nichts
      if(touched && el!==t-x.r) gap=true;
      const m=fsrsNext(x,G,t);
      x={...x,s:+m.s.toFixed(3),d:+m.d.toFixed(3),b:stageOfS(m.s),r:t,fr:t};
      if(G===1 && mode!==1) x.l=(x.l||0)+1;
      due = G===1 ? t+1 : t+ivlOf(x.s,key,t); touched=true;          // Fehler: morgen (wie grade)
    });
    if(!touched || gap) return;
    if(x.s!==cur.s || x.d!==cur.d || due!==cur.due){
      SRS.c[key]={...cur,s:x.s,d:x.d,b:x.b,due,r:x.r,fr:x.r,u:now}; n++; }
  });
  if(n){ SRS.spreadDay=null; saveQ(); }                     // was jetzt fällig wird, verteilt der Tagesplan
  return n;
}

/* ---- Eigene Parameter: FSRS-Optimierer im Hintergrund ----
   fsrs-browser (fsrs-rs als WebAssembly, derselbe Optimierer wie in Anki) rechnet aus dem Abfrageprotokoll
   eigene Parameter — in einem Worker, erst bei Bedarf geladen. Das WASM ist auf nicht-geteilten Speicher
   umgestellt (fsrs/LIESMICH.md), damit es ohne Cross-Origin-Isolation läuft (GitHub Pages setzt die Header nicht).
   Ablauf: Gütetest — Training nur mit den früheren Tagen, Vergleich mit den aktuellen Parametern an den letzten
   ~20 % der Wiederholungen. Nur wenn die neuen dort nicht schlechter vorhersagen: Training mit allem, übernehmen,
   alle Karten aus dem Protokoll neu planen.
   Auslöser: ab OPT_MIN Bewertungen, dann bei jeder Verdopplung oder nach OPT_DAYS Tagen (+200 Bewertungen).
   SRS.w Parameter · SRS.wu Zeitpunkt der Änderung (entscheidet beim Abgleich) · SRS.wauto false = Automatik aus ·
   SRS.wi Angaben zur letzten Übernahme (Anzeige). Auslöserstand je Gerät in q.opt {day,n,err,ok}. */
const OPT_MIN=1000, OPT_DAYS=30, OPT_EV=100, OPT_EV_CMP=200;    // OPT_EV auswertbare Wiederholungen, OPT_EV_CMP für den Vergleich mit eigenen Werten
let optBusy=false;
const validW=w=>Array.isArray(w)&&w.length===21&&w.every(Number.isFinite);
function optSeqs(){                       // vollständige Kartenverläufe (erste Abfrage im Protokoll = neue Karte)
  const L=logLoad(), by=new Map();
  L.e.forEach(e=>{ if(e[4]===2 && e[2]>1) return;            // freies Üben: Erfolg zählt nicht (wie in der Planung)
    let a=by.get(e[1]); if(!a){ a=[]; by.set(e[1],a); } a.push(e); });
  const seqs=[];
  by.forEach((E,ci)=>{ let q=null;                            // vor dem Protokoll begonnen: Vorgeschichte fehlt
    E.forEach(([d,,G,el])=>{
      if(el<0) seqs.push(q={ci,days:[],g:[]});                // neu (oder zurückgesetzt): neuer Verlauf
      else if(q && el!==d-q.days[q.days.length-1]) q=null;    // Lücke im Protokoll: ab hier unbrauchbar
      if(q){ q.days.push(d); q.g.push(G); } }); });
  return seqs;
}
const optNeed=()=>validW(SRS.w)?OPT_EV_CMP:OPT_EV;
function optEvN(seqs=optSeqs()){          // auswertbare Wiederholungen: über eine Tagesgrenze, Vorgeschichte bekannt
  return seqs.reduce((a,q)=>a+q.days.filter((d,i)=>i&&d-q.days[i-1]>=1).length,0); }
const optLost=()=>validW(SRS.w) && (SRS.wi||{}).src!=='hand' && (SRS.wi||{}).n>logLoad().e.length;   // Protokoll kürzer als bei der Übernahme: Umzug, neues Gerät
function optItems(seqs,maxDay){           // Eingabe für computeParameters: jeder Verlauf bis zu einer Wiederholung über eine Tagesgrenze
  const r=[],t=[],l=[],c=[];
  seqs.forEach(q=>{ const dt=q.days.map((d,i)=>i?d-q.days[i-1]:0);
    for(let i=1;i<q.g.length;i++){ if(dt[i]<1 || q.days[i]>=maxDay) continue;
      for(let j=0;j<=i;j++){ r.push(q.g[j]); t.push(dt[j]); } l.push(i+1); c.push(q.ci); } });
  return {r,t,l,c};
}
function optLoss(w,seqs,fromDay){         // mittlerer Log-Loss der Vorhersagen über Tagesgrenzen ab fromDay (kleiner = besser)
  let sum=0,n=0;
  seqs.forEach(q=>{ let m=null;
    for(let i=0;i<q.g.length;i++){ const el=i?q.days[i]-q.days[i-1]:0, G=q.g[i];
      if(i && el>=1 && q.days[i]>=fromDay){ const p=Math.min(1-1e-4,Math.max(1e-4,retr(el,m.s,w))); sum-=Math.log(G>1?p:1-p); n++; }
      m=fsrsStep(w,m,G,el); } });
  return {ll:n?sum/n:NaN,n};
}
async function optFitHere(D){             // Rückfallebene ohne Worker
  const m=await import('./fsrs/fsrs_browser.js'); await m.default();
  return Array.from(new m.Fsrs().computeParameters(Uint32Array.from(D.r),Uint32Array.from(D.t),Uint32Array.from(D.l),
    null,true,BigInt64Array.from(D.c,BigInt)));
}
function optFit(D){
  return new Promise((res,rej)=>{
    let wk; try{ wk=new Worker('opt-worker.js',{type:'module'}); }catch(e){ optFitHere(D).then(res,rej); return; }
    let done=false; const end=()=>{ done=true; clearTimeout(to); wk.terminate(); };
    const to=setTimeout(()=>{ if(!done){ end(); rej(new Error('Zeitüberschreitung')); } },120000);
    wk.onmessage=e=>{ if(done) return; end(); e.data&&e.data.err?rej(new Error(e.data.err)):res(e.data.w); };
    wk.onerror=e=>{ if(done) return; end(); if(e&&e.preventDefault) e.preventDefault(); optFitHere(D).then(res,rej); };
    wk.postMessage(D);
  });
}
function optDue(){
  const N=logLoad().e.length, t=today(), o=loadJ('q.opt',{});
  if(SRS.wauto===false || (N<OPT_MIN && !optLost())) return false;     // nach Protokollverlust nicht erst wieder 1000 abwarten
  if(o.err && o.day===t) return false;                                     // Fehler: frühestens morgen erneut
  if(!o.n) return optEvN()>=optNeed();
  return N>=2*o.n || (t-o.day>=OPT_DAYS && N>=o.n+200);
}
/* Rechnet und übernimmt, wenn besser. Ergebnis: {ok, ll0, ll1, test, n, items, moved} oder Fehler */
async function optimize(src){
  if(optBusy) return null;
  optBusy=true; optRender();
  const t=today(), N=logLoad().e.length;
  try{
    const seqs=optSeqs(), cur=fw().slice();
    const ds=[]; seqs.forEach(q=>q.days.forEach((d,i)=>{ if(i && d-q.days[i-1]>=1) ds.push(d); })); ds.sort((a,b)=>a-b);
    if(ds.length<OPT_EV) throw new Error('erst '+ds.length+' auswertbare Wiederholungen, nötig sind '+optNeed());
    const cut=ds[Math.floor(ds.length*.8)], nTest=ds.filter(d=>d>=cut).length;
    let ll0=null, ll1=null, test=0, ok=true;
    const tol=ds.length<((SRS.wi||{}).items||0)?0:.002;       // weniger Daten als bei der letzten Übernahme: nur bei echter Verbesserung
    if(nTest>=40 && ds.length-nTest>=100){
      const wT=await optFit(optItems(seqs,cut));
      if(!validW(wT)) throw new Error('Optimierer lieferte ungültige Werte');
      const a=optLoss(cur,seqs,cut), b=optLoss(wT,seqs,cut);
      ll0=a.ll; ll1=b.ll; test=a.n; ok=b.ll<=a.ll+tol;
    }else if(validW(SRS.w)) throw new Error('erst '+ds.length+' auswertbare Wiederholungen, für den Vergleich mit deinen jetzigen Werten sind etwa '+OPT_EV_CMP+' nötig');
    let w=null;
    if(ok){
      w=await optFit(optItems(seqs,Infinity));
      if(!validW(w)) throw new Error('Optimierer lieferte ungültige Werte');
      w=w.map(x=>+x.toFixed(4));
      if(ll0===null){ const a=optLoss(cur,seqs,-Infinity), b=optLoss(w,seqs,-Infinity); ll0=a.ll; ll1=b.ll; ok=b.ll<a.ll; }
    }
    const info={day:t,n:N,items:ds.length,test,ll0:+ll0.toFixed(4),ll1:+ll1.toFixed(4),src};
    store.set('q.opt',JSON.stringify({day:t,n:N,ok,ll0:info.ll0,ll1:info.ll1,test,ts:Date.now()}));
    if(ok){
      snapshot('vor Anpassung der Abstände');
      SRS.w=w; SRS.wu=Date.now(); SRS.wi=info; saveQ();
      info.moved=rescheduleFromLog(); saveQ(); scheduleSync();
    }
    return {...info,ok};
  }catch(e){
    store.set('q.opt',JSON.stringify({...loadJ('q.opt',{}),day:t,err:String(e&&e.message||e),ts:Date.now()}));
    throw e;
  }finally{ optBusy=false; optRender(); if(!$('pick').hidden) renderPick(); }
}
function optAuto(){ if(optDue()) optimize('auto').catch(()=>{}); }

/* --- Vokabelstapel aus den Wortschatzblöcken --- */
function wordsFrom(html,withPhr){
  const box=document.createElement('div'); box.innerHTML=html;
  const pairs=[];
  if(withPhr) box.querySelectorAll('ul.phr li:not(.nr)').forEach(li=>{      // Aufbau: Beispielsätze mit abfragen (.nr = Hinweis dazwischen)
    const es=li.querySelector('.es'), de=li.querySelector('.gloss');
    if(es&&de) pairs.push([de.textContent.trim(),es.textContent.trim()]);
  });
  box.querySelectorAll('p.words').forEach(p=>{
    p.innerHTML.split(' · ').forEach(seg=>{
      const t=document.createElement('div'); t.innerHTML=seg;
      t.querySelectorAll('b').forEach(b=>{ if(/:\s*$/.test(b.textContent)) b.remove(); });
      const sp=t.querySelector('span'); if(!sp) return;
      const de=sp.textContent.trim(); sp.remove();
      t.querySelectorAll('br').forEach(x=>x.remove());
      const es=t.textContent.replace(/\s+/g,' ').trim();
      if(es && de && !/^\d+$/.test(es)) pairs.push([de,es]);
    });
  });
  box.querySelectorAll('table tr').forEach(tr=>{
    const td=[...tr.children];
    for(let i=0;i+1<td.length;i++){
      if(td[i].classList.contains('mono') && td[i+1].classList.contains('de')){
        const es=td[i].textContent.trim(), de=td[i+1].textContent.trim();
        if(es && de) pairs.push([de,es]); i++;
      }
    }
  });
  const seen=new Set();
  return pairs.filter(p=>!seen.has(p[1])&&seen.add(p[1]));
}
const nk=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[¿?¡!.,]/g,'').trim();
const SENT_KEYS=new Set(SENT_DECKS.flatMap(d=>d.items.map(it=>nk(it[1]))));
/* Lernstufen A1–B2. Die Stufe eines Kapitels steht im Gruppennamen („Aufbau B1 · …“). Kapitel der Gruppe „A1–A2“ und
   Satzstapel gehören zu A1, außer sie stehen in LV_A2. Reihenfolge = Reihenfolge, in der die Tagesrunde „Alle" Neues bringt. */
const LEVELS=[
  {id:'a1',name:'A1',sub:'Einstieg'},
  {id:'a2',name:'A2',sub:'Alltag'},
  {id:'b1',name:'B1',sub:'Selbstständig'},
  {id:'b2',name:'B2',sub:'Fortgeschritten'},
];
/* Klinik-Spanisch (Gruppen „Med · …“) ist eine Zusatzstufe und nur mit dem Schalter q.extras.med da: Karten, Kapitel, Szenen.
   Ausgeschaltet bleibt der Lernstand erhalten. MED wird von setX (extras.js) nachgeführt. */
const MEDL={id:'med',name:'Med',sub:'Klinik'};
const levelsOn=()=>MED?[...LEVELS,MEDL]:LEVELS;
const lvOf=id=>[...LEVELS,MEDL,{id:'my',name:'Eigene',sub:'aus den Lesetexten'}].find(l=>l.id===id);
const LV_A2=new Set(['Natur & Ausflüge','Gesundheit & Notfall','Hochzeitsreise',                                          // Wörter
  'Ausflüge & Natur','Hochzeitsreise & Smalltalk','Grammatik-Muster','Redewendungen & Tico']);                            // Sätze
const levelOf=(g,name)=>{ if(/^Med ·/.test(g)) return 'med'; const m=/\b(?:A1|A2|B1|B2)\b(?!–)/.exec(g.replace(/A1–A2/,'')); return m?m[0].toLowerCase():LV_A2.has(name)?'a2':'a1'; };
const levelRank=id=>id==='med'?LEVELS.length+1:LEVELS.findIndex(L=>L.id===id)+1;
/* Gespeicherte Stufe prüfen. Bis v53 gab es nur basis (A1–A2) und aufbau (A2–B1): basis → alle, damit nichts Begonnenes
   aus der Tagesrunde fällt (Neues kommt auch dort A1 zuerst), aufbau → a2. Ohne Lernstand beginnt man bei a1. */
function normLevel(l){ return l==='alle'||levelsOn().some(L=>L.id===l)?l:l==='med'?'alle':l==='aufbau'?'a2':Object.keys(SRS.c||{}).length?'alle':'a1'; }
level=normLevel(level);
const WORD_DECKS=VOC.map((b,i)=>{const lv=levelOf(b.g,b.t), adv=/^(Aufbau|Med)/.test(b.g); return {id:'w'+i,name:b.t,kind:'w',lv,lvl:levelRank(lv),
  items:wordsFrom(b.h,adv)
    .filter(([de,es])=>!SENT_KEYS.has(nk(es)))            // steht schon als Satzkarte
    .map(([de,es])=>[de.split(' — ')[0],es])}})            // Erklärung nach „—" gehört nicht in die Frage
  .filter(d=>d.items.length>=4);
SENT_DECKS.forEach(d=>{d.kind='s'; d.lv=levelOf('',d.name); d.lvl=levelRank(d.lv);});
/* Eigene Karten: beim Lesen übernommene Wörter, SRS.my {kartenschlüssel:{es,de,s Satz,t Übersetzung,u Zeit,x entfernt}}.
   Schlüssel wie bei Wortkarten (w:…): Kommt das Wort später in den Wortschatz, läuft derselbe Lernstand dort weiter. */
const MY_DECK={id:'my',name:'Meine Wörter',kind:'w',lv:'my',lvl:0,
  get items(){ return Object.values(SRS.my||{}).filter(m=>!m.x).sort((a,b)=>a.u-b.u).map(m=>[m.de,m.es]); }};
const ALL=[...SENT_DECKS,...WORD_DECKS,MY_DECK];
const decksOn=()=>MED?ALL:ALL.filter(d=>d.lv!=='med');
/* Lernpfad: feste Reihenfolge, in der neue Karten kommen (statt zufällig). Stapel als 'Art:Name',
   Wörter eines Themas vor den passenden Sätzen. Jeder Stapel wird in Lektionen zu höchstens PATH_LES Karten
   geteilt (gleich groß, Reihenfolge wie im Wortschatz). Nicht aufgeführte Stapel kommen ans Ende ihrer Stufe —
   neue Kapitel gehen so nie verloren, gehören aber hier eingetragen. Ändert nur die Auswahl neuer Karten,
   nicht Lernstand, Planung oder Abgleich. */
const PATH_ORDER=[
  'w:Begrüßung & Höflichkeit','s:Begrüßung & Kennenlernen',
  'w:Reagieren','w:Bindewörter','s:Verständigung',
  'w:Die wichtigsten Verben','s:Grammatik-Muster',
  'w:Zahlen','w:Uhrzeit','w:Wochentage, Monate, Datum','w:Zeit','w:Jahreszeiten & Wetter','s:Zeit, Datum, Wetter',
  'w:Ort','w:Menge & Grad','w:Häufige Adjektive','w:Farben',
  'w:Restaurant','s:Restaurant',
  'w:Unterkunft','s:Unterkunft',
  'w:Unterwegs','s:Unterwegs',
  'w:Einkaufen & Geld','s:Einkaufen & Geld',
  'w:Familie & Menschen','w:Hochzeitsreise','s:Hochzeitsreise & Smalltalk',
  'w:Natur & Ausflüge','s:Ausflüge & Natur',
  'w:Gesundheit & Notfall','s:Gesundheit & Notfall',
  'w:Redewendungen','w:Tico-Spanisch','s:Redewendungen & Tico',
  'w:Zeitangaben & Häufigkeit','w:Gefühle & Stimmung','w:Menschen beschreiben','w:Freizeit & Sport',
  'w:Küche & Speisen','w:Wohnen & Haushalt','w:In der Stadt','w:Handy & Technik','w:Beruf & Arbeitsalltag',
  'w:Mit dem Mietwagen','w:Tiere & Natur Costa Ricas','w:Probleme lösen','w:Meinung & Gespräch',
  'w:Kleidung & Mode','w:Schule & Studium','w:Beziehungen & Feste','w:Kultur & Medien','w:Bank, Post & Behörden','w:Wichtige Verben B1','w:Gedanken verknüpfen','w:Nachrichten & Gesellschaft','w:Umwelt & Klima',
  'w:Wichtige Verben B2','w:Argumentieren & Abwägen','w:Gefühle & Zwischentöne','w:Verantwortung im Beruf',
  'w:Anamnese','w:Prämedikation & Aufklärung','w:OP & Aufwachraum','w:Notfall & Intensivstation'];
const PATH_LES=12;
const PATH=(()=>{                                   // {les:[{deck,part,parts,lv,keys}], at:Map key→{pos,les}}
  const id=d=>d.kind+':'+d.name, rank=d=>{const i=PATH_ORDER.indexOf(id(d)); return i<0?PATH_ORDER.length:i;};
  const decks=ALL.filter(d=>d!==MY_DECK).sort((a,b)=>(a.lvl||1)-(b.lvl||1)||rank(a)-rank(b));
  const les=[], at=new Map(); let pos=0;
  decks.forEach(d=>{
    const keys=d.items.map(it=>d.kind+':'+it[1]).filter(k=>!at.has(k));   // doppelte Karten zählen beim ersten Stapel
    keys.forEach(k=>at.set(k,null));
    const parts=Math.ceil(keys.length/PATH_LES)||0, size=keys.length/parts;
    for(let p=0;p<parts;p++){
      const ks=keys.slice(Math.round(p*size),Math.round((p+1)*size));
      ks.forEach(k=>at.set(k,{pos:pos++,les:les.length}));
      les.push({deck:d.name,kind:d.kind,part:p+1,parts,lv:d.lv||'a1',keys:ks});
    }
  });
  return {les,at};
})();
const pathPos=c=>{if(c.lv==='my') return -1;                  // selbst ausgesucht: kommt vor dem Lernpfad
  const p=PATH.at.get(c.key); return p?p.pos:1e9;};
/* Reihenfolge pro Profil: path = Lernpfad · mix = zufällig innerhalb der Stufe (A1 vor A2 vor B1 vor B2) */
let orderMode=loadJ('q.order','path'); if(!['path','mix'].includes(orderMode)) orderMode='path';
const ORDER_HINT={
  path:'Neue Karten kommen Lektion für Lektion: erst die Wörter eines Themas, dann die Sätze dazu, von A1 bis B2. Begonnene Karten bleiben, wie sie sind.',
  mix:'Neue Karten kommen zufällig aus allen Stapeln der gewählten Stufe, leichtere Stufen zuerst.'};
const orderNew=list=>orderMode==='path'
  ? list.slice().sort((a,b)=>pathPos(a)-pathPos(b))
  : shuffle(list.slice()).sort((a,b)=>a.lvl-b.lvl);
/* Aktuelle Lektion im Bereich: erste Lektion mit noch neuen Karten darin */
function pathNow(cards){
  const inScope=new Set(cards.map(c=>c.key)), fresh=new Set(cards.filter(isNew).map(c=>c.key));
  const L=PATH.les.map((l,i)=>({...l,i,keys:l.keys.filter(k=>inScope.has(k))})).filter(l=>l.keys.length);
  const k=L.findIndex(l=>l.keys.some(x=>fresh.has(x)));
  if(k<0) return {done:true,n:L.length};
  const l=L[k];
  return {done:false,no:k+1,n:L.length,deck:l.deck,kind:l.kind,part:l.part,parts:l.parts,
          begun:l.keys.filter(x=>!fresh.has(x)).length,size:l.keys.length};
}
const cardsRaw=d=>d.items.map(it=>({it,key:d.kind+':'+it[1],deck:d.name,lvl:d.lvl??1,lv:d.lv||'a1'}));
/* „Brauche ich nicht": Karte mit x=1 im Lernstand. Sie fällt aus allen Kartenlisten heraus — keine Abfrage,
   keine Fälligkeit, zählt nirgends mit. Ihr Lernstand bleibt erhalten; Zurückholen in den Einstellungen. */
const isSkipped=key=>!!(SRS.c[key]&&SRS.c[key].x);
const cardsOf=d=>cardsRaw(d).filter(c=>!isSkipped(c.key));
// Gleiche Karte in mehreren Stapeln (z. B. „la cuenta") nur einmal zählen und abfragen
const allCards=()=>{const seen=new Set();return decksOn().flatMap(cardsOf).filter(c=>!seen.has(c.key)&&seen.add(c.key))};
const skippedCards=()=>{const seen=new Set();return decksOn().flatMap(cardsRaw).filter(c=>isSkipped(c.key)&&!seen.has(c.key)&&seen.add(c.key))};
const begunN=c=>Object.entries(c||{}).filter(([k,x])=>x&&x.b>0&&!x.x&&!k.startsWith('vb:')).length;   // begonnene Karten ohne ausgeblendete

/* --- Rundenzusammenstellung --- */
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function buildRound(cards,mode){
  const P=plan(cards);
  if(mode==='extra')                                     // freiwillig über das Budget hinaus: riskanteste Wiederholungen
    return P.due.slice(0,roundSize);
  const fresh=orderNew(P.fresh);                         // Lernpfad oder zufällig (leichtere Stufen zuerst)
  if(mode==='more') return fresh.slice(0,roundSize);
  // Tagesplan: Wiederholungen zuerst; Neues nur, wenn der Plan es zulässt — dann ein Drittel der Runde eingestreut
  let nNew=Math.min(P.newOk, P.reviews?Math.ceil(roundSize*.3):roundSize);
  const nDue=Math.min(P.reviews,roundSize-nNew);
  nNew=Math.min(P.newOk,roundSize-nDue);
  const A=P.due.slice(0,nDue), N=fresh.slice(0,nNew), out=[];
  while(A.length||N.length){ if(A.length)out.push(A.shift()); if(A.length)out.push(A.shift()); if(N.length)out.push(N.shift()); }
  return out;
}
function cramRound(cards){
  return cards.filter(c=>st(c.key).b>0)
    .sort((x,y)=>st(x.key).b-st(y.key).b||st(x.key).due-st(y.key).due).slice(0,roundSize);
}

/* --- Themenwahl --- */
function stageBar(cards){
  const n=[0,0,0,0]; cards.forEach(c=>n[stageOf(st(c.key).b)]++);
  const t=cards.length||1;
  return '<div class="sbar">'+n.map((v,i)=>v?'<i class="s'+i+'" style="width:'+(v/t*100)+'%"></i>':'').join('')+'</div>';
}
function deckRow(name,getCards,opts={}){
  const cards=getCards(), due=cards.filter(isDue).length, fresh=cards.filter(isNew).length;
  const learned=cards.length-fresh;
  const b=document.createElement('button');
  b.className='deck'+(opts.hi?' hi':'');
  if(!cards.length) b.disabled=true;
  const badge = due ? '<span class="duebadge">'+due+' fällig</span>' : '<span class="duebadge none">'+(fresh?'':'✓')+'</span>';
  b.innerHTML='<div class="drow"><span class="dname">'+name+'</span>'+badge+'</div>'+
    '<div class="dmeta">'+(opts.meta || (fresh+' neu · '+learned+' gelernt'))+'</div>'+stageBar(cards);
  b.onclick=()=>startRound(name,getCards,'normal');
  return b;
}
const scopeCards=()=>allCards().filter(c=>level==='alle'||c.lv===level||c.lv==='my');      // eigene Wörter gehören zu jeder Stufe
const levelName=()=>level==='alle'?'Alle Stufen':lvOf(level).name;
function lvHead(id){                          // Zwischentitel „A1 Einstieg“; auch in „Tipps üben“
  const L=lvOf(id), h=document.createElement('h3'); h.className='th lvh'; h.innerHTML=L.name+' <small>'+L.sub+'</small>'; return h;
}
function deckGroups(){                       // Sätze und Wörter der gewählten Stufe; bei „Alle“ nach Stufe sortiert
  const F=D=>D.filter(d=>d.lv===level||(level==='alle'&&(MED||d.lv!=='med'))).sort((a,b)=>a.lvl-b.lvl);
  return [{k:'s',name:'Sätze',decks:F(SENT_DECKS)},{k:'w',name:'Wörter',decks:[...(MY_DECK.items.length?[MY_DECK]:[]),...F(WORD_DECKS)]}].filter(g=>g.decks.length);
}
/* --- Lernende --- */
const curProfile=()=>PROFILES.find(x=>x.id===CUR);
const initial=n=>(n||'?').trim().charAt(0).toUpperCase();
const saveProfiles=()=>raw.set('app.profiles',JSON.stringify(PROFILES));
function streakOf(hist){ let t=today(), n=0; if(!hist[t]) t--; while(hist[t]){ n++; t--; } return n; }
function summaryOf(srs,name,src){
  const h=(srs&&srs.hist)||{};
  return {name,src,streak:streakOf(h),today:h[today()]||0,begun:begunN(srs&&srs.c)};
}
const lastDay=h=>Math.max(-1,...Object.keys(h||{}).map(Number));
const isDefaultName=n=>/^ich$/i.test((n||'').trim());
function peerEntries(){                                // alle anderen Lernenden mit Herkunft, für Anzeige und Diagnose
  const mine=(SYNC&&SYNC.gist)?myFile():null, out=[];
  PROFILES.filter(x=>x.id!==CUR).forEach(x=>{ let srs=null; try{srs=JSON.parse(raw.get(pfx(x.id)+'q.srs')||'null')}catch(e){}
    const f=fileOfProfile(x.id); if(f&&f===mine) return;
    out.push({name:x.name,file:f,src:'lokal',hist:(srs&&srs.hist)||{},begun:begunN(srs&&srs.c)}); });
  let remote=[]; try{remote=JSON.parse(raw.get('app.peers')||'[]')}catch(e){}
  remote.forEach(r=>{ if(!r.hist||!r.file||r.file===mine) return;
    out.push({name:r.name,file:r.file,src:'cloud',hist:r.hist,begun:r.begun||0}); });
  // pro Name nur der aktuellste Stand
  const me=curProfile().name.toLowerCase(), best=new Map();
  out.forEach(e=>{ const k=e.name.toLowerCase(); const o=best.get(k);
    if(!o || lastDay(e.hist)>lastDay(o.hist) || (lastDay(e.hist)===lastDay(o.hist)&&e.begun>o.begun)) best.set(k,e); });
  out.forEach(e=>{ const k=e.name.toLowerCase();
    e.same = k===me;
    // gleichnamig mit mir: nur zeigen, solange die Serie läuft (aktive Person) — verwaiste Kopien ausblenden
    e.shown = best.get(k)===e && (!e.same || streakOf(e.hist)>0);
    e.why = best.get(k)!==e ? 'ältere Kopie' : e.same ? (e.shown?'gleicher Name wie du':'gleicher Name, inaktiv') : 'angezeigt'; });
  return out;
}
function peerList(){
  return peerEntries().filter(e=>e.shown).map(e=>Object.assign(summaryOf({hist:e.hist,c:{}},e.name,''),{begun:e.begun}));
}
function renderWho(){
  const me=curProfile();
  $('whoAva').textContent=initial(me.name); $('whoName').textContent=me.name;
  $('whoSub').textContent=PROFILES.length>1?'Profil wechseln':'Profil hinzufügen';
  const flame=$('kFlame').innerHTML.replace(/kf(\d)/g,'pk$1');
  $('peers').innerHTML='';
  peerList().forEach(x=>{ const el=document.createElement('div'); el.className='peer';
    el.innerHTML='<span class="ava"></span><span class="pt"><span class="nm"></span><small>'+(x.today?'heute '+x.today+' Karten':'heute noch nichts')+'</small></span><span class="pf'+(x.today?' on':'')+'">'+flame+'</span><b>'+x.streak+'</b>';
    el.querySelector('.ava').textContent=initial(x.name); el.querySelector('.nm').textContent=x.name;
    el.title=x.name+': '+x.streak+' Tage in Folge, heute '+x.today+' Karten, '+x.begun+' begonnen';
    $('peers').appendChild(el); });
  const L=$('whoList'); L.innerHTML='';
  PROFILES.forEach(x=>{ let n=0; try{n=Object.keys(JSON.parse(raw.get(pfx(x.id)+'q.srs')||'{"c":{}}').c).length}catch(e){}
    const b=document.createElement('button'); b.className='prow'+(x.id===CUR?' cur':'');
    b.innerHTML='<span class="ava"></span><span></span><small>'+(x.id===CUR?'aktiv':n+' Karten')+'</small>';
    b.children[0].textContent=initial(x.name); b.children[1].textContent=x.name;
    b.onclick=()=>{ if(x.id!==CUR) switchProfile(x.id); }; L.appendChild(b); });
  $('whoDel').disabled=PROFILES.length<2;
}
function switchProfile(id){
  raw.set('app.current',id);
  if(TTS) speechSynthesis.cancel();
  location.reload();                                   // sauberer Neustart mit dem Lernstand des Profils
}
$('whoBtn').onclick=()=>{ $('whoPanel').hidden=!$('whoPanel').hidden; renderWho(); };
$('whoAdd').onclick=()=>{
  const name=(prompt('Name des neuen Profils:')||'').trim(); if(!name) return;
  if(PROFILES.some(x=>x.name.toLowerCase()===name.toLowerCase())){ alert('Dieses Profil gibt es schon.'); return; }
  const id='p'+Date.now().toString(36);
  PROFILES.push({id,name}); saveProfiles();
  if(SYNC&&SYNC.token) raw.set(pfx(id)+'q.sync',JSON.stringify({token:SYNC.token}));   // Cloud-Zugang vormerken
  raw.set(pfx(id)+'q.level',JSON.stringify('a1'));
  switchProfile(id);
};
$('whoRen').onclick=()=>{
  const me=curProfile(), name=(prompt('Neuer Name:',me.name)||'').trim(); if(!name||name===me.name) return;
  if(PROFILES.some(x=>x.id!==CUR&&x.name.toLowerCase()===name.toLowerCase())){ alert('Dieser Name ist vergeben.'); return; }
  me.name=name; saveProfiles(); renderWho(); scheduleSync();
};
$('whoDel').onclick=()=>{
  if(PROFILES.length<2) return;
  const me=curProfile();
  if(!confirm('Profil „'+me.name+'" mit seinem Lernstand auf diesem Gerät löschen? Eine Cloud-Kopie bleibt auf GitHub erhalten.')) return;
  raw.keys().filter(k=> me.id==='p1' ? /^q\./.test(k) : k.startsWith(pfx(me.id))).forEach(raw.del);
  PROFILES=PROFILES.filter(x=>x.id!==me.id); saveProfiles();
  switchProfile(PROFILES[0].id);
};

/* --- Lernstatistik --- */
const wdMon=d=>(d+3)%7;                                  // Tag 0 (1.1.1970) war ein Donnerstag; Montag = 0
const fmt1=x=>x.toFixed(1).replace('.',',');
function longestRun(h){ let best=0,run=0,prev=null; Object.keys(h).map(Number).filter(d=>h[d]).sort((a,b)=>a-b)
  .forEach(d=>{ run=(prev!==null&&d===prev+1)?run+1:1; prev=d; if(run>best) best=run; }); return best; }
function gaussSvg(vals,todayN){                           // Histogramm der Tageswerte + angepasste Normalverteilung
  const N=vals.length, mu=vals.reduce((a,b)=>a+b,0)/N, sd=Math.sqrt(vals.reduce((a,b)=>a+(b-mu)*(b-mu),0)/N);
  const mx=Math.max(...vals,todayN||0), w=[5,10,20,25,50,100].find(x=>Math.ceil((mx+1)/x)<=10)||100, nb=Math.ceil((mx+1)/w);
  const bins=Array(nb).fill(0); vals.forEach(v=>bins[Math.min(nb-1,Math.floor(v/w))]++);
  const pdf=x=>Math.exp(-((x-mu)**2)/(2*sd*sd))/(sd*Math.sqrt(2*Math.PI));
  const curve=sd>=.5, peak=curve?N*w*pdf(mu):0, ymax=Math.max(...bins,peak,1)*1.12;
  const X0=8,X1=312,Y0=96,Y1=8, sx=x=>X0+(X1-X0)*x/(nb*w), sy=y=>Y0-(Y0-Y1)*y/ymax;
  let g='';
  if(curve) g+='<rect class="gs" x="'+sx(Math.max(0,mu-sd))+'" y="'+Y1+'" width="'+(sx(Math.min(nb*w,mu+sd))-sx(Math.max(0,mu-sd)))+'" height="'+(Y0-Y1)+'"/>';
  bins.forEach((c,i)=>{ if(c) g+='<rect class="gb" x="'+(sx(i*w)+1)+'" y="'+sy(c)+'" width="'+(sx(w)-sx(0)-2)+'" height="'+(Y0-sy(c))+'" rx="2"/>'; });
  if(curve){ const pts=[]; for(let x=0;x<=nb*w;x+=w/12) pts.push(sx(x).toFixed(1)+','+sy(N*w*pdf(x)).toFixed(1));
    g+='<polyline class="gc" points="'+pts.join(' ')+'"/><line class="gm" x1="'+sx(mu)+'" x2="'+sx(mu)+'" y1="'+Y1+'" y2="'+Y0+'"/>'; }
  if(todayN) g+='<line class="gt" x1="'+sx(todayN)+'" x2="'+sx(todayN)+'" y1="'+Y1+'" y2="'+Y0+'"/><text x="'+Math.min(X1-26,sx(todayN)+3)+'" y="'+(Y1+8)+'">heute</text>';
  g+='<line x1="'+X0+'" x2="'+X1+'" y1="'+Y0+'" y2="'+Y0+'" stroke="var(--rule)"/>';
  for(let i=0;i<=nb;i+=Math.ceil(nb/5)) g+='<text x="'+sx(i*w)+'" y="'+(Y0+12)+'" text-anchor="middle">'+i*w+'</text>';
  return {svg:'<svg viewBox="0 0 320 112" role="img" aria-label="Verteilung der Karten pro Lerntag">'+g+'</svg>',mu,sd,N};
}
function renderStats(){
  const H=SRS.hist, OK=SRS.ok||{}, t=today(), B=$('statsBody'), days=Object.keys(H).map(Number).filter(d=>H[d]>0);
  if(!days.length){ B.innerHTML='<p class="st-note">Noch keine Daten. Nach der ersten Runde füllt sich die Statistik.</p>'; return; }
  const tot=days.reduce((a,d)=>a+H[d],0), bestDay=Math.max(...days.map(d=>H[d]));
  const best=Math.max(SRS.best||0,streak(),longestRun(H));
  const kp=(v,l,c)=>'<div><b'+(c?' style="color:var(--'+c+')"':'')+'>'+v+'</b><span>'+l+'</span></div>';
  let h='<div class="st-k">'+kp(streak(),'Serie aktuell','gold')+kp(best,'Längste Serie','gold')+kp(days.length,'Lerntage')
    +kp(tot,'Karten')+kp(Math.round(tot/days.length),'Ø pro Lerntag')+kp(bestDay,'Bester Tag')+'</div>'
    +'<p class="st-note">Karten und Lerntage zählen die letzten 365 Tage.</p>';
  // Lernkalender: 16 Wochen als Ringe, innen die älteste, außen die aktuelle; Montag oben, im Uhrzeigersinn bis Sonntag
  const start=t-wdMon(t)-15*7, vmax=Math.max(1,...days.map(d=>H[d]));
  const HW=22*Math.PI/180;
  let ring='', nd=0; for(let i=0;i<16*7;i++){ const d=start+i; if(d>t) break; const v=H[d]||0, k=Math.floor(i/7), a=(i%7)*2*Math.PI/7, r0=15+k*5.2, r1=r0+4.4;
    const lv=v?Math.min(4,1+Math.floor(v/vmax*3.999)):0; if(v) nd++;
    ring+='<path class="d'+(v?' '+CYC[k%3]+' l'+lv:'')+(d===t?' now':'')+'" d="'+arcSeg(r0,r1,a,HW)+'"><title>'+v+' Karten</title></path>'; }
  h+='<h4>Lernkalender<small>16 Wochen · kräftiger = mehr Karten</small></h4><div class="st-ring"><svg viewBox="-104 -104 208 208" role="img" aria-label="Lernkalender: '+nd+' Lerntage in 16 Wochen">'+ring+'<circle class="hub" r="8"/><text y="-99" text-anchor="middle">Mo</text></svg></div>'
    +'<p class="st-note">Jeder Ring ist eine Woche, innen die älteste, außen die aktuelle. Montag liegt oben, die Tage laufen im Uhrzeigersinn.</p>';
  // Wissensstand je Stufe
  h+='<h4>Wissensstand</h4>';
  const uniq=f=>{const seen=new Set();return allCards().filter(c=>f(c)&&!seen.has(c.key)&&seen.add(c.key))};
  [...levelsOn(),...(MY_DECK.items.length?[lvOf('my')]:[])].forEach(L=>{ const cs=uniq(c=>c.lv===L.id), n=[0,0,0,0]; cs.forEach(c=>n[stageOf(st(c.key).b)]++);
    h+='<div class="st-lv"><div><span><b>'+L.name+'</b> · '+(cs.length-n[0])+' / '+cs.length+' begonnen</span><span>'
      +'Sicher '+n[3]+' · Gefestigt '+n[2]+' · Lernphase '+n[1]+'</span></div>'+stageBar(cs)+'</div>'; });
  // Trefferquote je Woche: nur Wiederholungen (ohne neue Karten, ohne freies Üben) — Vergleich mit der Zielretention
  const RN=SRS.rn||{}, ROK=SRS.rok||{};
  const W=[]; for(let k=7;k>=0;k--){ const mon=t-wdMon(t)-k*7; let n=0,ok=0;
    for(let d=mon;d<mon+7;d++){ if(RN[d]){ n+=RN[d]; ok+=Math.min(ROK[d]||0,RN[d]); } }
    W.push({mon,n,r:n>=5?ok/n:null}); }
  h+='<h4>Trefferquote<small>Wiederholungen beim ersten Versuch, pro Woche · Ziel '+Math.round(RET*100)+' %</small></h4>';
  if(W.some(x=>x.r!==null)) h+='<div class="st-bars">'+W.map((x,i)=>{ const dt=new Date(x.mon*864e5), lab=dt.getUTCDate()+'.'+(dt.getUTCMonth()+1)+'.';
    return '<div title="'+(x.r===null?'zu wenige Daten':Math.round(x.r*100)+' % von '+x.n+' Karten')+'"><em>'+(x.r===null?'–':Math.round(x.r*100))+'</em>'
      +'<i class="'+(x.r===null?'none':i===7?'now':'')+'" style="height:'+(x.r===null?3:Math.max(4,x.r*62))+'px"></i><span>'+lab+'</span></div>'; }).join('')+'</div>';
  else h+='<p class="st-note">Gezählt werden nur Wiederholungen (keine neuen Karten). Die Quote erscheint, sobald eine Woche genug davon hat.</p>';
  { const rec=W.filter(x=>x.r!==null).slice(-4), n=rec.reduce((a,x)=>a+x.n,0), r=n?rec.reduce((a,x)=>a+x.r*x.n,0)/n:null;
    if(r!==null && n>=40) h+='<p class="st-note">Letzte Wochen: <b>'+Math.round(r*100)+' %</b> bei Ziel '+Math.round(RET*100)+' % — '
      +(r>RET+.05?'deutlich darüber: Die Abstände könnten länger sein (eigene Parameter würden das korrigieren).'
       :r<RET-.08?'deutlich darunter: Die Abstände sind für dich eher zu lang (eigene Parameter würden das korrigieren).'
       :'passt zum Ziel.')+'</p>'; }
  { const L=logLoad(); if(L.e.length) h+='<p class="st-note">Abfrageprotokoll: <b>'+L.e.length+'</b> Bewertungen seit '
      +new Date(L.e[0][0]*864e5).toLocaleDateString('de-DE',{timeZone:'UTC'})+'. '+(validW(SRS.w)?'Die Abstände sind an dich angepasst (Einstellungen).':L.e.length<OPT_MIN?'Ab '+OPT_MIN+' rechnet die App eigene Abstände für dich aus.':'Eigene Abstände: siehe Einstellungen.')+'</p>'; }
  // Vorschau 14 Tage
  const A=allCards(), due0=A.filter(isDue).length, F=[]; for(let i=1;i<=14;i++) F.push(A.filter(c=>{const x=st(c.key);return x.b>0&&x.due===t+i}).length);
  const fm=Math.max(1,due0,...F);
  h+='<h4>Fällig in den nächsten 14 Tagen</h4><div class="st-bars">'+[due0,...F].map((v,i)=>
    '<div title="'+v+' Karten"><em>'+v+'</em><i class="'+(i===0?'now':v?'':'none')+'" style="height:'+(v?Math.max(4,v/fm*62):3)+'px"></i><span>'+(i===0?'heute':'+'+i)+'</span></div>').join('')+'</div>';
  // Normalverteilung der Karten pro Lerntag
  const past=days.filter(d=>d<t).map(d=>H[d]);
  h+='<h4>Typischer Lerntag<small>Karten pro Tag, Normalverteilung</small></h4>';
  if(past.length<6) h+='<p class="st-note">Ab 6 abgeschlossenen Lerntagen zeigt sich hier die Verteilung — bisher '+past.length+'.</p>';
  else { const todayN=H[t]||0, G=gaussSvg(past,todayN), lo=Math.max(0,Math.round(G.mu-G.sd)), hi=Math.round(G.mu+G.sd);
    const inside=past.filter(v=>Math.abs(v-G.mu)<=G.sd).length;
    let z=''; if(G.sd>=.5 && todayN){ const zz=(todayN-G.mu)/G.sd;
      z='Heute <b>'+todayN+'</b> Karten: <b>'+(zz>=0?'+':'−')+fmt1(Math.abs(zz))+' σ</b> — '+(zz>.5?'über deinem Schnitt. ':zz<-.5?'unter deinem Schnitt. ':'im Bereich deines Schnitts. '); }
    else if(!todayN) z='Heute noch nicht gelernt. ';
    h+='<div class="st-g">'+G.svg+'</div><p class="st-note">'+z+'Ø <b>'+Math.round(G.mu)+'</b> Karten, σ <b>'+fmt1(G.sd)+'</b>. '
      +'Bei einer Normalverteilung liegen gut zwei Drittel der Tage zwischen <b>'+lo+'</b> und <b>'+hi+'</b> (gelb hinterlegt) — bei dir waren es '+Math.round(inside/past.length*100)+' %. '
      +'Die gelbe Kurve gehört zu Ø und σ; lernst du sehr unterschiedlich viel, weicht sie von den Balken ab.</p>'; }
  B.innerHTML=h;
}
document.getElementById('stats').addEventListener('toggle',e=>{ if(e.target.open) renderStats(); });

function setLevel(id){ level=id; store.set('q.level',JSON.stringify(id)); renderPick(); scrollTo({top:0}); }
function renderPick(){
  const all=scopeCards(), due=all.filter(isDue).length, fresh=all.filter(isNew).length;
  const nNew=Math.min(fresh,newLeft()), sk=streak(), t=today();
  // Stufenkacheln
  const uniq=f=>{const seen=new Set();return allCards().filter(c=>f(c)&&!seen.has(c.key)&&seen.add(c.key))};
  const tiles=[...levelsOn().map(L=>({id:L.id,name:L.name,sub:L.sub,cards:uniq(c=>c.lv===L.id)})),
               {id:'alle',name:'Alle',sub:'gemischt',cards:allCards()}];
  $('levels').innerHTML='';
  tiles.forEach(T=>{const b=document.createElement('button');b.className='lvl';b.setAttribute('aria-pressed',T.id===level);
    const begun=T.cards.filter(c=>!isNew(c)).length, dn=T.cards.filter(isDue).length;
    b.innerHTML='<b>'+T.name+'</b><small>'+T.sub+'</small>'+stageBar(T.cards)+
      '<div class="lnum"><span>'+begun+'/'+T.cards.length+'</span>'+(dn?'<em>'+dn+' fällig</em>':'<span>&nbsp;</span>')+'</div>';
    b.onclick=()=>setLevel(T.id); $('levels').appendChild(b)});
  // Hinweis auf nächste Stufe
  const cur=LEVELS.findIndex(l=>l.id===level), nxt=LEVELS[cur+1];
  if(cur>=0 && nxt){
    const c=tiles[cur].cards, begun=c.filter(x=>!isNew(x)).length, nx=tiles[cur+1].cards;
    const ready=begun/c.length>=.8 && nx.every(isNew);
    $('lvhint').hidden=!ready;
    if(ready){ $('lvhintT').textContent=Math.round(begun/c.length*100)+' % von '+LEVELS[cur].name+' begonnen — bereit für '+nxt.name+'?';
      $('lvhintB').textContent='Zu '+nxt.name; $('lvhintB').onclick=()=>setLevel(nxt.id); }
  } else $('lvhint').hidden=true;
  if($('lvhint').hidden && level!=='alle'){                              // sonst bliebe Fälliges anderer Stufen unbemerkt liegen
    const o=allCards().filter(isDue).length-due;
    if(o>0){ $('lvhint').hidden=false; $('lvhintT').textContent='In anderen Stufen '+(o===1?'ist 1 Karte':'sind '+o+' Karten')+' fällig.';
      $('lvhintB').textContent='Alle zeigen'; $('lvhintB').onclick=()=>setLevel('alle'); }
  }
  // Kopfkarte (für die gewählte Stufe)
  $('kDue').textContent=due; $('kNew').textContent=plan(all).newOk;
  $('kStreak').textContent=sk; $('kStreakL').textContent=sk===1?'Tag in Folge':'Tage in Folge';
  $('kFlame').classList.toggle('on',!!SRS.hist[t]);
  const risk=sk>0 && !SRS.hist[t] && new Date().getHours()>=18;        // Abends, Serie läuft, heute noch nichts
  $('kFlame').classList.toggle('risk',risk); if(risk) $('kStreakL').textContent='Serie heute sichern';
  const P=plan(all), d0=day(), todo=P.reviews+P.newOk, target=d0.n+todo;
  const T=$('todayBtn'), tname='Tagesrunde · '+levelName();
  const minsLeft=Math.max(1,Math.round(todo*pace()/60));
  if(todo){ T.innerHTML='<b>'+tname+'</b><span>noch '+todo+' Karten · ≈ '+minsLeft+' Min</span>'; T.disabled=false;
    T.onclick=()=>startRound(tname,scopeCards,'normal'); }
  else if(P.due.length){ T.innerHTML='<b>Tagesziel erreicht ✓</b><span>Zusatzrunde: '+P.due.length+' weitere Wiederholungen (freiwillig)</span>'; T.disabled=false;
    T.onclick=()=>startRound('Zusatzrunde · '+levelName(),scopeCards,'extra'); }
  else { T.innerHTML='<b>Für heute erledigt ✓</b><span>'+levelName()+' — mehr Neues über die Stapel unten</span>'; T.disabled=true; }
  const gp=target?Math.min(100,Math.round(d0.n/target*100)):100;
  { const N=Math.min(24,target), lit=!todo&&d0.n>0, pn=target?Math.round(Math.min(d0.n,target)/target*N):0;
    $('dayRad').innerHTML=N?ruedaSvg(0,N,{pet:Array.from({length:N},(_,i)=>i<pn?CYC[i%3]:''),cls:lit?'lit':'',lamp:true,label:'Tagesrad: '+Math.min(d0.n,target)+' von '+target+' Karten'}):''; }
  $('goalFill').style.width=gp+'%'; document.querySelector('.goal').classList.toggle('done',!todo);
  $('goalTxt').textContent=todo?d0.n+' / '+target+' Karten':'Tagesziel '+d0.n+' ✓';
  const full = !P.newOk && P.fresh.length && P.cap>0 && P.reviews && P.reviews>=P.left;
  const note = P.backlog ? 'Mehr fällig, als in '+minutes+' Min passt — Neues pausiert, der Rest wird auf die nächsten Tage verteilt.'
    : P.heavy ? 'Die nächsten Tage sind gut gefüllt — neue Karten pausieren kurz, damit es in deiner Lernzeit bleibt.'
    : full ? 'Heute füllen Wiederholungen deine '+minutes+' Min — Neues pausiert bis morgen.' : '';
  $('planNote').textContent=note; $('planNote').hidden=!note;
  // Lernpfad: aktuelle Lektion im gewählten Bereich
  const PN=orderMode==='path'?pathNow(all):null;
  $('pathInfo').hidden=!PN;
  if(PN) $('pathInfo').innerHTML=PN.done?'Lernpfad: alle '+PN.n+' Lektionen begonnen ✓'
    :'Lektion <b>'+PN.no+'</b> / '+PN.n+' · '+(PN.kind==='s'?'Sätze: ':'')+PN.deck+(PN.parts>1?' '+PN.part+'/'+PN.parts:'')
     +' · '+PN.begun+' von '+PN.size+' begonnen';
  $('ovleft').textContent=(all.length-fresh)+' / '+all.length;
  $('ovbar').outerHTML=stageBar(all).replace('class="sbar"','class="sbar" id="ovbar"');
  // Wochengrafik (Lernserie gilt stufenübergreifend)
  const days=[...Array(7)].map((_,i)=>t-6+i), mx=Math.max(1,...days.map(x=>SRS.hist[x]||0));
  const WD=['So','Mo','Di','Mi','Do','Fr','Sa'];
  $('week').innerHTML=days.map(x=>{const v=SRS.hist[x]||0, dt=new Date(x*864e5);
    return '<div class="'+(x===t?'now':'')+'" title="'+v+' Karten"><i class="'+(v?'':'zero')+'" style="height:'+(v?Math.max(12,v/mx*100):10)+'%"></i><span>'+WD[dt.getUTCDay()]+'</span></div>'}).join('');
  // Vorschau
  const dueOn=(lo,hi)=>all.filter(c=>{const x=st(c.key);return x.b>0&&x.due>lo&&x.due<=hi}).length;
  $('fc1').textContent=dueOn(t,t+1); $('fc7').textContent=dueOn(t,t+7);
  // Wackelkandidaten (innerhalb der Stufe)
  const W=$('weakslot'); W.innerHTML='';
  const weakGet=()=>scopeCards().filter(isWeak), nw=weakGet().length;
  if(nw) W.appendChild(deckRow('Wackelkandidaten',weakGet,{hi:true,meta:nw+(nw===1?' Karte':' Karten')+' · Fehler in der Lernphase oder Problemkarte'}));
  // Stapelgruppen
  const G=deckGroups();
  const dkNow=G.some(g=>g.k===deckKind)?deckKind:G[0].k;                 // Stufen ohne Sätze zeigen Wörter, die Wahl bleibt gemerkt
  const dueIn=list=>{const seen=new Set();return list.flatMap(cardsOf).filter(c=>!seen.has(c.key)&&seen.add(c.key)&&isDue(c)).length};
  const K=$('kindseg'); K.innerHTML=''; K.hidden=G.length<2;
  G.forEach(g=>{const b=document.createElement('button');const n=dueIn(g.decks);
    b.innerHTML=g.name+(n?' <em>· '+n+'</em>':''); b.setAttribute('aria-pressed',g.k===dkNow); b.dataset.k=g.k;
    b.onclick=()=>{deckKind=g.k;store.set('q.kind',JSON.stringify(deckKind));renderPick()}; K.appendChild(b)});
  const L=$('decklist'); L.innerHTML='';
  let lvNow='';
  G.find(g=>g.k===dkNow).decks.forEach(dk=>{
    if(level==='alle' && dk.lv!==lvNow){ lvNow=dk.lv; L.appendChild(lvHead(lvNow)); }
    L.appendChild(deckRow(dk.name,()=>cardsOf(dk))); });
  document.querySelectorAll('#seg button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===roundSize));
  document.querySelectorAll('#segnew button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===newPerDay));
  document.querySelectorAll('#segmin button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===minutes));
  $('planHint').textContent='≈ '+budgetCards()+' Karten in '+minutes+' Min (Ø '+Math.round(pace())+' s pro Karte, gemessen) · '
    +'davon bis zu '+Math.min(newPerDay,sustainNew())+' neue — mehr würde die Wiederholungen der nächsten Wochen über dein Budget treiben.';
  $('autoSpeak').checked=autoSpeak; $('autoRow').hidden=!TTS;
  document.querySelectorAll('#segdir button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.d===dirMode));
  $('dirHint').textContent=DIR_HINT[dirMode]||'';
  document.querySelectorAll('#segord button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.o===orderMode));
  $('ordHint').textContent=ORDER_HINT[orderMode]+' Gilt nur für dieses Profil.';
  document.querySelectorAll('#segex button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.x===exMode));
  $('exHint').textContent=EX_HINT[exMode]+' Gilt nur für dieses Profil.';
  document.querySelectorAll('#segtip button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===tipMode));
  $('tipHint').textContent=TIP_HINT[tipMode]+' Gilt nur für dieses Profil.';
  document.querySelectorAll('#segret button').forEach(b=>b.setAttribute('aria-pressed',Math.abs(+b.dataset.r-RET)<.001));
  $('retHint').textContent='So sicher soll eine Karte am Fälligkeitstag noch sitzen. '+(RET>=.95?'95 %: kaum Vergessen, aber deutlich mehr Wiederholungen.'
    :RET<=.85?'85 %: weniger Wiederholungen, dafür häufiger „Nochmal".':'90 %: der übliche Kompromiss.')
    +' Gilt ab der nächsten Abfrage jeder Karte.';
  optRender(); renderSkips();
  if(typeof xRender==='function') xRender();
  if(typeof bkStatus==='function') bkStatus();
  renderWho();
  if($('stats').open) renderStats();
}
document.querySelector('details.settings').addEventListener('toggle',e=>{ if(e.target.open){ askPersist(); renderSnaps(); syncStatus(); ttsInfo(); renderDiag(); optRender(); renderSkips(); } });

/* Einstellungen: ausgeblendete Karten */
function renderSkips(){
  const L=skippedCards(), ul=$('skipUl');
  $('skipN').textContent=L.length?L.length+' Karte'+(L.length===1?'':'n'):'keine';
  $('skipList').hidden=!L.length;
  ul.innerHTML='';
  L.sort((a,b)=>a.it[1].localeCompare(b.it[1],'es')).forEach(c=>{
    const li=document.createElement('li');
    li.innerHTML='<div><b></b><span></span></div><button class="act">Zurückholen</button>';
    li.querySelector('b').textContent=c.it[1]; li.querySelector('span').textContent=c.it[0]+' · '+c.deck;
    li.querySelector('button').onclick=()=>{
      const x={...SRS.c[c.key]}; delete x.x; x.u=Date.now(); SRS.c[c.key]=x;
      saveQ(); scheduleSync(); renderPick(); };
    ul.appendChild(li); });
}

/* Einstellungen: eigene Parameter */
// Funktionsdeklarationen (nicht const): renderPick ruft optRender schon beim Start auf, bevor diese Zeilen laufen
function fmtDay(d){ return new Date(d*864e5).toLocaleDateString('de-DE',{timeZone:'UTC',day:'numeric',month:'numeric',year:'2-digit'}); }
function fmtLL(x){ return x.toFixed(3).replace('.',','); }
function llText(a,b){ return fmtLL(a)+' → '+fmtLL(b)+', '+Math.abs(Math.round((1-b/a)*100))+' % '+(b<=a?'besser':'schlechter'); }
function optMsg(t,err){ const m=$('optMsg'); m.textContent=t; m.className='shint'+(err?' err':''); m.hidden=!t; }
function optRender(){
  if(!$('optStat')) return;
  const own=validW(SRS.w), o=loadJ('q.opt',{}), N=logLoad().e.length, wi=SRS.wi||{}, auto=SRS.wauto!==false;
  $('optStat').textContent=optBusy?'rechnet …':own?'eigenen Werten':'Standardwerten';
  $('optStat').className=optBusy?'':own?'ok':'';
  const s=[];
  if(own && wi.src==='hand') s.push('Von Hand eingetragen am '+fmtDay(wi.day)+'.');
  else if(own && wi.ll0!=null) s.push('Berechnet am '+fmtDay(wi.day)+' aus '+wi.n+' Bewertungen ('+wi.items+' Wiederholungen über Tagesgrenzen). '
    +'Vorhersagefehler'+(wi.test?' an den letzten Lerntagen':'')+' (Log-Loss): '+llText(wi.ll0,wi.ll1)+'.');
  else if(own) s.push('Eigene Werte (übernommen'+(wi.day!==undefined?' am '+fmtDay(wi.day):'')+').');
  else s.push(N<OPT_MIN ? 'Ab '+OPT_MIN+' Bewertungen rechnet die App aus deinem Abfrageprotokoll eigene Werte aus (jetzt '+N+').'
    : 'Dein Protokoll hat '+N+' Bewertungen — genug für eigene Werte.');
  const fresh=(o.ts||0)>(SRS.wu||0);
  const lost=optLost(), ev=optEvN(), few=ev<optNeed() && (lost || N>=OPT_MIN);
  if(lost) s.push('Das Protokoll auf diesem Gerät '+(N?'beginnt erst am '+fmtDay(logLoad().e[0][0]):'ist noch leer')+', das frühere fehlt. Deine Werte gelten weiter.');
  if(few) s.push('Stand jetzt: '+N+' Bewertungen, davon '+ev+' von '+optNeed()+' nötigen auswertbar. Es zählen nur Wiederholungen an einem späteren Tag bei Karten, deren erste Abfrage im Protokoll steht'
    +(lost?'. Schneller geht es unten mit „Protokoll aus der Cloud“ oder „aus Datei“.':'.'));
  if(o.err && fresh && !/auswertbare/.test(o.err)) s.push('Letzte Berechnung am '+fmtDay(o.day)+' nicht möglich: '+o.err+'.');
  else if(o.ok===false && o.ll0!=null && fresh) s.push('Letzte Berechnung am '+fmtDay(o.day)+': keine Verbesserung ('+llText(o.ll0,o.ll1)+'), Werte behalten.');
  if(!auto) s.push('Automatik aus.');
  else if(o.n && N>=OPT_MIN && !few) s.push('Nächste Berechnung bei '+(2*o.n)+' Bewertungen oder ab '+fmtDay(o.day+OPT_DAYS)+'.');
  $('optHint').textContent=s.join(' ');
  $('optAuto').checked=auto;
  $('optNow').disabled=optBusy; $('optDef').disabled=optBusy||!own;
  if(document.activeElement!==$('optW')) $('optW').value=fw().join(', ');
}
function optChanged(){ saveQ(); const n=rescheduleFromLog(); saveQ(); scheduleSync(); renderPick(); return n; }
$('optNow').onclick=async()=>{
  optMsg('Rechne …');
  try{ const r=await optimize('hand');
    if(!r) return;
    optMsg(r.ok ? 'Übernommen. '+(r.moved?r.moved+' Karten neu eingeplant.':'Keine Karte musste verschoben werden.')
      : 'Keine Verbesserung gegenüber den jetzigen Werten — sie bleiben.');
  }catch(e){ optMsg('Nicht möglich: '+(e&&e.message||e),true); }
};
$('optDef').onclick=()=>{
  if(!confirm('Zurück zu den Standardwerten? Die automatische Berechnung wird dabei ausgeschaltet.')) return;
  snapshot('vor Rückkehr zu den Standardwerten');
  delete SRS.w; SRS.wauto=false; SRS.wu=Date.now(); SRS.wi={day:today(),src:'standard'};
  const n=optChanged(); optMsg('Standardwerte gelten.'+(n?' '+n+' Karten neu eingeplant.':''));
};
$('optAuto').onchange=()=>{
  SRS.wauto=$('optAuto').checked; SRS.wu=Date.now(); saveQ(); scheduleSync(); optMsg(''); optRender();
  if(!SRS.wauto) return;
  if(validW(SRS.w)) optAuto();
  else if(logLoad().e.length>=OPT_MIN){ optMsg('Rechne …');                   // zurück aus „Standardwerte": gleich neu rechnen
    optimize('auto').then(r=>optMsg(r&&r.ok?'Eigene Werte übernommen.':'Keine Verbesserung gegenüber den Standardwerten.'))
      .catch(e=>optMsg('Nicht möglich: '+(e&&e.message||e),true)); }
};
$('optSet').onclick=()=>{
  const w=$('optW').value.split(/[\s,;]+/).filter(Boolean).map(x=>+x.replace(/^\[|\]$/g,''));
  if(!validW(w) || w.slice(0,4).some(x=>x<=0) || w[20]<=0) { optMsg('Bitte genau 21 Zahlen eingeben, getrennt durch Kommas.',true); return; }
  snapshot('vor Eintrag eigener Parameter');
  SRS.w=w; SRS.wu=Date.now(); SRS.wi={day:today(),n:logLoad().e.length,src:'hand'};
  const n=optChanged(); $('optW').blur(); optRender();
  optMsg('Übernommen.'+(n?' '+n+' Karten neu eingeplant.':''));
};
document.querySelectorAll('#segret button').forEach(b=>b.onclick=()=>{
  RET=+b.dataset.r; store.set('q.ret',JSON.stringify(RET)); renderPick(); });
document.querySelectorAll('#segord button').forEach(b=>b.onclick=()=>{
  orderMode=b.dataset.o; store.set('q.order',JSON.stringify(orderMode)); renderPick(); });
document.querySelectorAll('#segex button').forEach(b=>b.onclick=()=>{
  exMode=b.dataset.x; store.set('q.exmode',JSON.stringify(exMode)); renderPick(); });
document.querySelectorAll('#segtip button').forEach(b=>b.onclick=()=>{
  tipMode=b.dataset.t; store.set('q.tip',JSON.stringify(tipMode)); renderPick(); });
document.querySelectorAll('#segdir button').forEach(b=>b.onclick=()=>{
  dirMode=b.dataset.d; store.set('q.dir',JSON.stringify(dirMode)); renderPick(); });
$('ttsTest').onclick=()=>{
  ttsLast=null; $('ttsStat').textContent='spreche …'; $('ttsStat').className='';
  speak('Hola, ¿cómo está? Pura vida.');
  setTimeout(()=>{ if(!ttsLast) ttsLast={ok:true,msg:esVoice?esVoice.name+' ('+esVoice.lang+')':'Standardstimme'}; ttsInfo(); },3200);
};
$('autoSpeak').onchange=e=>{autoSpeak=e.target.checked;store.set('q.auto',JSON.stringify(autoSpeak))};
document.querySelectorAll('#seg button').forEach(b=>b.onclick=()=>{roundSize=+b.dataset.n;store.set('q.size',JSON.stringify(roundSize));renderPick()});
document.querySelectorAll('#segnew button').forEach(b=>b.onclick=()=>{newPerDay=+b.dataset.n;store.set('q.newcap',JSON.stringify(newPerDay));renderPick()});
document.querySelectorAll('#segmin button').forEach(b=>b.onclick=()=>{minutes=+b.dataset.n;store.set('q.minutes',JSON.stringify(minutes));SRS.spreadDay=null;spreadBacklog();renderPick()});
function show(id){['pick','play','sum','empty','xtra'].forEach(x=>{ if($(x)) $(x).hidden=(x!==id); }); scrollTo({top:0});}

/* --- Runde --- */
let R=null;
function startRound(name,getCards,mode){
  const cards=getCards();
  const list = mode==='cram' ? cramRound(cards) : buildRound(cards, mode);
  R={name,getCards,mode,queue:list.map(c=>({...c,redo:0})),total:list.length,first:0,missed:[],pet:list.map(c=>({k:c.key,s:'open'}))};
  if(!list.length) return showEmpty(name,cards);
  $('pdeck').textContent=name+(mode==='cram'?' · freies Üben':mode==='extra'?' · Zusatzrunde':'');
  show('play'); nextCard();
}
function showEmpty(name,cards){
  const P=plan(cards), fresh=P.fresh.length, learned=cards.length-fresh, due=P.due.length;
  const nextDue=cards.filter(c=>st(c.key).b>0&&st(c.key).due>today()).map(c=>st(c.key).due).sort((a,b)=>a-b)[0];
  $('edeck').textContent=name;
  $('etitle').textContent=due?'Tagesziel erreicht':'Für heute erledigt';
  $('etext').textContent = due ? due+' weitere Wiederholungen wären fällig — freiwillig. Was liegen bleibt, verteilt die App auf die nächsten Tage.'
    : (fresh ? (P.backlog||P.heavy ? 'Neue Karten pausieren, damit die Wiederholungen der nächsten Tage in deine Lernzeit passen. ' : 'Das Tageskontingent für neue Karten ist aufgebraucht. ') : 'Alle Karten dieses Stapels sind gelernt. ')
      + (nextDue!==undefined ? 'Nächste Fälligkeit in '+(nextDue-today())+' Tag'+(nextDue-today()===1?'':'en')+'.' : '');
  $('extra').hidden=!due; $('moreNew').hidden=!fresh; $('cram').hidden=!learned;
  $('extra').onclick=()=>startRound(name,R.getCards,'extra');
  $('moreNew').onclick=()=>startRound(name,R.getCards,'more');
  $('cram').onclick=()=>startRound(name,R.getCards,'cram');
  show('empty');
}
function drawRw(){
  const v=R.pet.filter(q=>!q.skip), st=capPet(v.map(q=>q.s)), fi=v.length===st.length?v.findIndex(q=>q.k===R.fresh):-1; R.fresh=null;
  const done=v.filter(q=>q.s==='ok'||q.s==='fix').length;
  $('rw').innerHTML=st.length?ruedaSvg(0,st.length,{pet:st.map((x,i)=>petClass(x,i)+(i===fi?' fresh':'')),label:'Rad der Runde: '+done+' von '+v.length+' Karten gemalt'}):'';
}
function nextCard(){
  if(!R.queue.length) return finish();
  const c=R.queue[0], x=st(c.key);
  R.shownAt=Date.now();
  if(c.hear===undefined) c.hear=typeof hearWanted==='function'&&hearWanted(c,x);     // Hörkarte: einmal je Karte entschieden, Richtung immer → DE
  R.hearP=null; if($('qhint')) $('qhint').hidden=true;
  const toEs = c.redo ? c.toEs : c.hear ? false : chooseDir(c,x); // Wiederholung in derselben Richtung wie der Fehlversuch
  R.toEs=toEs;
  if(c.tip===undefined) c.tip=tipWanted(c,x,toEs);                     // einmal je Karte entschieden; Wiederholungen erben es
  R.tipSug=null;
  ['again','hard','got'].forEach(id=>$(id).classList.remove('sug'));
  const [de,es]=c.it;
  const E=exMode!=='word'?exPick(c):null, cloze=!!E&&exMode==='cloze';
  R.say=es;                                                   // was die Sprachausgabe vorliest
  $('qchip').textContent=toEs?'Ins Spanische':'Ins Deutsche';
  $('qchip').className=toEs?'qchip':'qchip rev';
  $('qstage').innerHTML=ruedaSvg(x.b,MAX,{classes:RUEDA_BUNT})+(x.b===0?'Neu':'Stufe '+x.b);
  $('qredo').hidden=!c.redo;
  $('qleech').hidden=!isLeech(x);
  $('qprompt').textContent=toEs?de:es;
  const pl=(toEs?de:es).length;                               // Länge bestimmt die Schriftgröße: Wort groß, Satz kleiner
  $('qprompt').className='qprompt'+(toEs?'':' esdir')+(pl>40?' xl':pl>14?' long':'');
  $('qans').className=toEs?'qans':'qans dedir';
  $('qanstxt').textContent=toEs?es:de;
  $('qpex').hidden=true; $('qaex').hidden=true; $('qaex').innerHTML='';
  if(cloze){
    const [sEs,sDe]=E, tgt=exTarget(sEs);
    R.say=exPlain(sEs); $('qprompt').classList.add('sent');
    if(toEs){                                                 // deutscher Satz → ganzen Satz ins Spanische; spanischer Satz erst nach dem Aufdecken
      $('qprompt').innerHTML=exHtml(sDe);
      $('qanstxt').innerHTML=exHtml(sEs);
      if(fold(tgt)!==fold(es)){ $('qaex').innerHTML='<span class="base">Wörterbuchform: '+esc(es)+'</span>'; $('qaex').hidden=false; }
    } else {                                                  // spanischer Satz → markiertes Wort übersetzen
      $('qprompt').innerHTML=exHtml(sEs);
      $('qanstxt').textContent=de;
      $('qaex').innerHTML='<span class="de">'+exHtml(sDe)+'</span>'+(fold(tgt)!==fold(es)?'<span class="base">Wörterbuchform: '+esc(es)+'</span>':'');
      $('qaex').hidden=false;
    }
  } else if(E){                                               // „Zeigen": Satz nach dem Aufdecken
    $('qaex').innerHTML='<span class="es">'+exHtml(E[0])+'</span><span class="de">'+exHtml(E[1])+'</span>'; $('qaex').hidden=false;
  }
  const alts=toEs&&typeof SYN==='object'?(SYN.find(g=>g.includes(es))||[]).filter(w=>w!==es):[];
  if(alts.length){                                            // echte Synonyme (SYN): beim Selbstbewerten auch als richtig zählen
    $('qaex').insertAdjacentHTML('beforeend','<span class="base">Auch richtig: '+alts.map(esc).join(', ')+'</span>'); $('qaex').hidden=false;
  }
  $('qans').hidden=true; $('qtap').hidden=!!c.tip;
  $('qtip').hidden=!c.tip; $('qres').hidden=true;
  if(c.tip){ const f=$('qtipin'); f.value=''; f.disabled=false; f.placeholder=cloze?'Wort so, wie es im Satz steht':''; f.focus(); }
  $('rowJudge').hidden=true;
  // Lautsprecher: Spanisch nur hörbar, wenn es schon sichtbar ist
  $('qspk').hidden=!TTS; $('qspk').disabled=toEs;
  $('qspk').onclick=e=>{e.stopPropagation(); speak(R.say,toEs?$('qanstxt'):$('qprompt'))};
  if(c.hear) hearCard();
  else if(autoSpeak && !toEs) speak(R.say,$('qprompt'));
  [0,1,2].forEach(g=>$('iv'+g).textContent=fmtIvl(nextIvl(c,g)));
  const card=$('card'); card.classList.remove('enter'); void card.offsetWidth; card.classList.add('enter');
  const done=R.total-R.queue.filter(q=>!q.redo).length;
  $('fill').style.width=Math.round(done/R.total*100)+'%'; drawRw();
  $('qcount').textContent=Math.min(done+1,R.total)+' / '+R.total;
}
function nextIvl(c,g){                    // spiegelt die Logik in grade()
  const x=st(c.key), t=today();
  if(g===0) return 0;
  if(R.mode==='cram' && !c.redo) return null;
  return ivlOf(fsrsNext(x,g+1,t).s,c.key,t);
}
function fmtIvl(n){
  if(n===null) return 'unverändert';
  if(n===0) return 'gleich';
  if(n===1) return 'morgen';
  if(n<30) return n+' Tage';
  return Math.round(n/30)+' Mon.';
}
function reveal(){
  if(!$('qans').hidden) return;
  if(R && R.queue[0] && R.queue[0].tip && R.tipSug===null) return;     // Tippkarte: erst prüfen, dann aufdecken
  if(R.hearP) hearShow();
  if(typeof hintShow==='function') hintShow(R.queue[0],st(R.queue[0].key));
  $('qans').hidden=false; $('qtap').hidden=true;
  $('qspk').disabled=false;
  if(autoSpeak && R.toEs) speak(R.say||R.queue[0].it[1],$('qanstxt'));
  $('rowJudge').hidden=false;
}
$('card').onclick=reveal;
/* Tippkarte: Ergebnis zeigen, Lösung aufdecken, passende Bewertung vorwählen (die Knöpfe bleiben frei wählbar) */
function tipSubmit(giveUp){
  if(!R || !R.queue.length || R.tipSug!==null) return;
  const c=R.queue[0], inp=$('qtipin');
  const ans=tipAnswer(c), res=giveUp?'wrong':tipCheck(inp.value,ans,vtSettings().strict,tipAlts(c.it[1],ans));
  R.tipSug={ok:2,alt:2,near:1,wrong:0}[res];
  inp.disabled=true; $('qtip').hidden=true;
  const r=$('qres'); r.className='qres '+(res==='wrong'?'bad':res==='alt'?'ok':res);
  const typed=inp.value.trim();                                        // getippter Text bleibt sichtbar: beim Vergleich lernt man am meisten
  r.textContent=res==='ok'?'Richtig':res==='alt'?'Auch richtig — gesucht war: '+ans:!typed||giveUp?'Nicht gewusst':(res==='near'?'Fast richtig':'Falsch')+' — du: '+typed; r.hidden=false;
  reveal();
  $(['again','hard','got'][R.tipSug]).classList.add('sug');
}
$('qtip').onsubmit=e=>{ e.preventDefault(); tipSubmit(false); };
$('qtipno').onclick=()=>tipSubmit(true);
$('qtip').onclick=e=>{                                                  // Akzenttaste: am Cursor einfügen; Klicks im Formular decken die Karte nie auf
  e.stopPropagation();
  const b=e.target.closest('#qtipkeys button'), i=$('qtipin');
  if(b && !i.disabled){ i.setRangeText(b.dataset.ch,i.selectionStart??i.value.length,i.selectionEnd??i.value.length,'end'); i.focus(); }
};
$('qtip').onmousedown=e=>{ if(e.target.closest('#qtipkeys button')) e.preventDefault(); };      // Fokus im Feld behalten

/* g: 0 = Nochmal · 1 = Knapp · 2 = Saß */
function grade(g){
  if(!R || !R.queue.length || $('play').hidden) return;
  if(SRS.snapDay!==today()){ if(Object.keys(SRS.c).length) snapshot('Tagesbeginn'); SRS.snapDay=today(); }   // Stand vor dem ersten Lernen des Tages
  const c=R.queue.shift(), t=today(), x={...st(c.key)}, d=day();
  const firstTry=!c.redo, wasB=x.b, ms=R.shownAt?Date.now()-R.shownAt:0;
  if(firstTry && R.shownAt){                            // Tempo messen: gleitender Mittelwert, Ausreißer ignorieren
    const sec=ms/1000;
    if(sec>=1.5 && sec<=90) SRS.pace=+(.85*(SRS.pace||PACE_DEF)+.15*Math.min(40,Math.max(3,sec))).toFixed(2);
  }
  logReview(c.key,t,g+1,wasB>0?t-lastRev(x):-1,c.redo?1:R.mode==='cram'?2:R.mode==='extra'?3:0,R.toEs,ms);
  { const pt=R.pet.find(q=>q.k===c.key); if(pt){ pt.s=firstTry?(g>0?'ok':'gap'):(g>0?'fix':pt.s); R.fresh=c.key; } }     // Blatt der Runde malen
  if(firstTry){ d.n++; if(g>0) d.ok++; if(x.b===0) d.nw++; if(g>0) R.first++;
    SRS.hist[t]=(SRS.hist[t]||0)+1; SRS.ok[t]=(SRS.ok[t]||0)+(g>0?1:0);
    if(wasB>0 && R.mode!=='cram'){                      // Trefferquote nur über echte Wiederholungen
      d.rn=(d.rn||0)+1; SRS.rn[t]=(SRS.rn[t]||0)+1;
      if(g>0){ d.rok=(d.rok||0)+1; SRS.rok[t]=(SRS.rok[t]||0)+1; } }
    { const sk=streak(); if(sk>(SRS.best||0)) SRS.best=sk; }
    if(SYNC&&SYNC.gist&&!SYNC.pending){ SYNC.pending=true; store.set('q.sync',JSON.stringify(SYNC)); }   // Verlassen der App lädt den Tagesstand hoch
    Object.keys(SRS.hist).forEach(k=>{ if(+k<t-365){ delete SRS.hist[k]; delete SRS.ok[k]; } });   // ein Jahr Verlauf
    Object.keys(SRS.rn).forEach(k=>{ if(+k<t-365){ delete SRS.rn[k]; delete SRS.rok[k]; } });
  }
  if(R.mode==='cram' && firstTry && g>0){
    /* freies Üben: Erfolg verschiebt nichts — die Abfrage war außerhalb des Plans */
  } else {
    const el=wasB>0?t-lastRev(x):-1;
    Object.assign(x,reviewState(x,g+1,t,c.key));
    if(firstTry) x.k=nextK(x.k,g+1,el);
    if(g===0){
      x.due=t+1;      // nicht heute: die Wiederholung läuft in dieser Runde; bricht sie ab, bleibt der Tagesplan trotzdem stabil
      if(firstTry){ x.l=(x.l||0)+1; R.missed.push(c); }
      // Successive Relearning: ans Rundenende, bis die Karte einmal sitzt (Sicherung gegen Endlosschleife)
      if(c.redo<REDO_MAX) R.queue.push({...c,redo:c.redo+1,toEs:R.toEs});
    }
  }
  const prev=SRS.c[c.key];
  if(!prev || prev.b!==x.b || prev.due!==x.due || prev.l!==x.l || prev.r!==x.r || prev.s!==x.s){   // nur echte Änderungen zählen beim Abgleich
    x.u=Date.now(); SRS.c[c.key]=x; saveQ();
  } else saveQ();                                                // Tagesstatistik trotzdem sichern
  nextCard();
}
/* „Brauche ich nicht": Karte ausblenden, aus der Runde nehmen (auch Wiederholungen), 6 s Rückgängig */
let skipUndo=null;
function skipCard(){
  if(!R || !R.queue.length || $('play').hidden) return;
  const c=R.queue[0], prev=SRS.c[c.key], removed=R.queue.filter(q=>q.key===c.key), pt=R.pet.find(q=>q.k===c.key);
  R.queue=R.queue.filter(q=>q.key!==c.key); if(pt) pt.skip=true;
  const counted=!c.redo;                                   // noch nicht beantwortet → zählt nicht mehr zur Runde
  if(counted) R.total=Math.max(0,R.total-1);
  SRS.c[c.key]={...st(c.key),x:1,u:Date.now()}; saveQ(); scheduleSync();
  showSkipToast(c,()=>{                                    // Rückgängig
    if(prev) SRS.c[c.key]={...prev,u:Date.now()}; else delete SRS.c[c.key];
    saveQ(); scheduleSync();
    if(pt) pt.skip=false;
    if(R && !$('play').hidden){ R.queue.unshift(...removed); if(counted) R.total++; nextCard(); }
  });
  if(!R.queue.length && R.total===0){ show('pick'); renderPick(); return; }   // Runde bestand nur aus dieser Karte
  nextCard();
}
function showSkipToast(c,undo){
  if(skipUndo) skipUndo.el.remove();
  const el=document.createElement('div'); el.className='upd skiptoast';
  el.innerHTML='<span></span><button>Rückgängig</button>';
  el.querySelector('span').textContent='„'+c.it[1]+'“ ausgeblendet';
  const t=setTimeout(()=>{ el.remove(); if(skipUndo&&skipUndo.el===el) skipUndo=null; },6000);
  el.querySelector('button').onclick=()=>{ clearTimeout(t); el.remove(); skipUndo=null; undo(); };
  document.body.appendChild(el); skipUndo={el};
}
$('qskip').onclick=e=>{ e.stopPropagation(); skipCard(); };
$('again').onclick=()=>grade(0);
$('hard').onclick=()=>grade(1);
$('got').onclick=()=>grade(2);

function finish(){
  $('fill').style.width='100%';
  $('sumbig').innerHTML=R.first+'<span> / '+R.total+'</span>';
  $('sumtxt').textContent=R.first===R.total?'Alles beim ersten Versuch gewusst.':'beim ersten Versuch gewusst';
  const all=scopeCards(), d=day(), t=today();
  $('sToday').textContent=d.n;
  $('sRate').textContent=d.rn?Math.round((d.rok||0)/d.rn*100)+' %':'–';
  $('sLeft').textContent=all.filter(isDue).length;
  $('sTomorrow').textContent=all.filter(c=>{const x=st(c.key);return x.b>0&&x.due===t+1}).length;
  const L=$('sumlist'); L.innerHTML='';
  R.missed.forEach(c=>{const li=document.createElement('li');
    li.innerHTML='<span class="es"></span> <span class="gloss"></span>';
    li.children[0].textContent=c.it[1]; li.children[1].textContent='— '+c.it[0]; L.appendChild(li)});
  show('sum');
  maybeFlame();
  scheduleSync();
}

/* --- Flamme: einmal pro Tag nach der ersten abgeschlossenen Runde --- */
const MILESTONES={3:'Drei Tage — die Gewohnheit entsteht.',7:'Eine ganze Woche! ¡Qué bien!',14:'Zwei Wochen am Stück. ¡Excelente!',
  21:'Drei Wochen — jetzt ist es Routine.',30:'Ein Monat! ¡Pura vida!',50:'50 Tage. ¡Increíble!',75:'75 Tage. Costa Rica kann kommen.',100:'100 Tage! ¡Felicidades!'};
function flameMsg(n){
  if(MILESTONES[n]) return MILESTONES[n];
  if(n===1) return SRS.everBroken ? 'Neue Serie gestartet. ¡Vamos!' : 'Der erste Tag deiner Serie. ¡Vamos!';
  const next=Object.keys(MILESTONES).map(Number).find(m=>m>n);
  return next ? 'Noch '+(next-n)+(next-n===1?' Tag':' Tage')+' bis '+next+'.' : '¡Sigue así!';
}
function maybeFlame(){
  const t=today();
  if(!SRS.hist[t] || SRS.flame===t) return;
  if(SRS.flame!==undefined && SRS.flame<t-1 && !SRS.hist[t-1]) SRS.everBroken=true;
  SRS.flame=t; saveQ();
  const n=streak();
  $('fn0').textContent=Math.max(0,n-1); $('fn1').textContent=n;
  $('fnum').classList.remove('up');
  $('flbl').textContent=n===1?'Tag in Folge':'Tage in Folge';
  $('fmsg').textContent=flameMsg(n);
  const pst=capPet(R&&R.pet?R.pet.filter(q=>!q.skip).map(q=>q.s):['ok']);
  $('flame').hidden=false;
  paintDay(t,n,pst);
  setTimeout(()=>$('fnum').classList.add('up'),pst.length*BEAD+900);
}
/* Fenster füllen: an Meilensteinen (3, 7, 14 … Tage) das große Carreta-Rad, sonst das Bild des Tages */
const BEAD=80;                                                          // ms je Karte beim Malen, wie --bead in style.css
function paintDay(t,n,pst){
  const wk=[...Array(7)].map((_,i)=>!!SRS.hist[t-6+i]), box=$('fbig'), cap=$('fcap');
  const D=!MILESTONES[n] && typeof escenaOf==='function' ? escenaOf(t) : null;
  box.classList.toggle('pic',!!D);
  box.innerHTML=D ? daySceneHtml(D,pst,wk) : dayWheelSvg(pst,wk,true);
  if(cap){ cap.hidden=!D; if(D) cap.innerHTML='<p><b class="es">'+D.e.es+'</b> <span class="gloss">'+D.e.de+'</span></p><p><span class="es">'+D.e.s+'</span> <span class="gloss">'+D.e.sd+'</span></p>'; }
  const N=D?18:26, start=pst.length*(D?BEAD:110)+(D?500:350), kind=D?D.burst:t%5;      // Funken, wenn das Bild fertig gemalt ist
  for(let i=0;i<N;i++){ const sp=document.createElement('i'); sp.className='spark b'+kind+' k'+i%4;
    const an=Math.PI*2*i/N+Math.random()*.3, r=box.offsetWidth*.5+(D?16:0)+Math.random()*46;
    sp.style.setProperty('--dx',(Math.cos(an)*r)+'px'); sp.style.setProperty('--dy',(Math.sin(an)*r)+'px'); sp.style.setProperty('--r',(Math.random()*360|0)+'deg');
    sp.style.animationDelay=(start/1000+Math.random()*.25)+'s'; box.appendChild(sp); }
}
/* Tagesrad auf der Startseite antippen: Bild von heute noch einmal ansehen (sobald es heute schon dran war) */
$('dayRad').onclick=()=>{
  const t=today(); if(SRS.flame!==t) return;
  const n=streak(); $('fn0').textContent=n; $('fn1').textContent=n; $('fnum').classList.remove('up');
  $('flbl').textContent=n===1?'Tag in Folge':'Tage in Folge'; $('fmsg').textContent=flameMsg(n);
  $('flame').hidden=false; paintDay(t,n,['ok','ok','ok','ok','ok','ok','ok','ok']);
};
if($('fcap')) $('fcap').onclick=e=>{ const el=e.target.closest('.es'); if(el && TTS) speak(el.textContent,el); };
$('fok').onclick=()=>{$('flame').hidden=true};

/* ===================== Speichern ===================== */
/* 1. Dauerhaften Speicher anfordern, damit iOS die Daten nicht bei Platzmangel räumt */
async function askPersist(){
  const el=$('stPersist');
  try{
    if(!(navigator.storage && navigator.storage.persist)){ el.textContent='nicht abfragbar'; return; }
    const p=(await navigator.storage.persisted()) || (await navigator.storage.persist());
    el.textContent=p?'dauerhaft geschützt':'kann bei Platzmangel geräumt werden'; el.className=p?'ok':'warn';
  }catch(e){ el.textContent='nicht abfragbar'; }
}

/* 2. Wiederherstellungspunkte: automatisch, lokal, die letzten 7 */
const SNAP_MAX=7;
function snapshot(reason){
  const list=loadJ('q.snaps',[]);
  list.unshift({t:Date.now(),r:reason,n:Object.keys(SRS.c).length,s:JSON.stringify(SRS)});
  for(let keep=SNAP_MAX; keep>=1; keep--){                 // bei vollem Speicher ältere Punkte opfern
    try{ localStorage.setItem(nsk('q.snaps'),JSON.stringify(list.slice(0,keep))); return; }catch(e){}
  }
}
function renderSnaps(){
  const list=loadJ('q.snaps',[]), sel=$('snapSel');
  $('snapN').textContent=list.length?list.length+' gespeichert':'noch keine';
  sel.innerHTML=list.map((x,i)=>'<option value="'+i+'">'+new Date(x.t).toLocaleString('de-DE',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})+' · '+x.r+' · '+x.n+' Karten</option>').join('');
  sel.hidden=$('snapGo').hidden=!list.length;
}
$('snapGo').onclick=()=>{
  const list=loadJ('q.snaps',[]), x=list[+$('snapSel').value]; if(!x) return;
  if(!confirm('Lernstand auf '+new Date(x.t).toLocaleString('de-DE')+' zurücksetzen? Der jetzige Stand wird vorher als Punkt gesichert.')) return;
  snapshot('vor Zurücksetzen');
  const gen=(SRS.gen||0)+1;
  SRS=JSON.parse(x.s); if(!SRS.hist) SRS.hist={}; if(!SRS.ok) SRS.ok={}; if(!SRS.rn) SRS.rn={}; if(!SRS.rok) SRS.rok={};
  SRS.gen=gen;                                               // neue Generation: gilt auf allen Geräten
  saveQ(); renderPick(); renderSnaps(); scheduleSync(true);
};

/* 3. Cloud-Sync über ein geheimes GitHub-Gist */
const GH='https://api.github.com', LEARN_RE=/^espanol-lernstand.*\.json$/;
const slug=n=>n.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss')
  .normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'profil';
const fileFor=n=>'espanol-lernstand-'+slug(n)+'.json';
const myFile=()=>(SYNC&&SYNC.file)||'espanol-lernstand.json';      // alte Einzeldatei bleibt gültig
const payload=()=>JSON.stringify({app:'espanol-de-bolsillo',v:3,name:curProfile().name,saved:new Date().toISOString(),srs:SRS});
function learnerFiles(g){
  return Object.entries(g.files||{}).filter(([f])=>LEARN_RE.test(f)).map(([f,v])=>{
    let d={}; try{d=JSON.parse(v.content||'{}')}catch(e){}
    return {file:f,name:d.name||'Profil ohne Namen',n:d.srs?begunN(d.srs.c):0,srs:d.srs}; });
}
let SYNC=loadJ('q.sync',null), syncTimer=null, syncing=false;
async function ghList(path){                              // alle Seiten einer Liste (100 je Seite)
  // shortcut: höchstens 10 Seiten (1000 Gists), bei mehr Gists die ID von Hand eintragen lassen
  const all=[];
  for(let p=1;p<=10;p++){ const r=await gh(path+'?per_page=100&page='+p); all.push(...r); if(r.length<100) break; }
  return all;
}
async function gh(path,opt={}){
  const r=await fetch(GH+path,{...opt,cache:'no-store',headers:{Authorization:'Bearer '+SYNC.token,Accept:'application/vnd.github+json',
    ...(opt.body?{'Content-Type':'application/json'}:{})}});
  if(r.status===401) throw new Error('Token ungültig oder abgelaufen');
  if(r.status===404) throw new Error('Gist nicht gefunden');
  if(!r.ok) throw new Error('GitHub antwortet '+r.status);
  if(r.status===204) return null;
  return r.json();
}
/* Pro Karte gewinnt zuerst die spätere echte Abfrage (r), erst bei gleichem Tag der spätere Zeitstempel (u).
   Nur u zu vergleichen ließ ein offline gebliebenes Gerät, das beim Rückstand-Verteilen u neu setzt, eine Abfrage vom anderen Gerät überschreiben. */
const cardNewer=(a,b)=>(a.r||0)!==(b.r||0) ? (a.r||0)>(b.r||0) : (a.u||0)>(b.u||0);
function mergeInto(T,rem){               // pro Karte gewinnt der neuere Stand, Lerntage werden vereinigt
  let n=0; T.c=T.c||{}; T.hist=T.hist||{};
  for(const [k,r] of Object.entries(rem.c||{})){ const l=T.c[k]; if(!l || cardNewer(r,l)){ T.c[k]=r; n++; } }
  for(const [d,v] of Object.entries(rem.hist||{})){ if((T.hist[d]||0)<v){ T.hist[d]=v; n++; } }
  T.ok=T.ok||{};
  for(const [d,v] of Object.entries(rem.ok||{})){ if(T.ok[d]===undefined||T.ok[d]<v){ T.ok[d]=v; n++; } }
  T.rn=T.rn||{}; T.rok=T.rok||{};
  for(const [d,v] of Object.entries(rem.rn||{})){ if((T.rn[d]||0)<v){ T.rn[d]=v; n++; } }
  for(const [d,v] of Object.entries(rem.rok||{})){ if((T.rok[d]||0)<v){ T.rok[d]=v; n++; } }
  if((rem.wu||0)>(T.wu||0)){                                 // eigene FSRS-Parameter: der neuere Stand gilt, auch „zurück auf Standard"
    if(Array.isArray(rem.w)) T.w=rem.w; else delete T.w;
    T.wu=rem.wu; if(rem.wi) T.wi=rem.wi; if(rem.wauto!==undefined) T.wauto=rem.wauto; else delete T.wauto; n++; }
  if((rem.best||0)>(T.best||0)){ T.best=rem.best; n++; }
  if(rem.flame!==undefined && (T.flame===undefined || rem.flame>T.flame)) T.flame=rem.flame;
  if(rem.everBroken) T.everBroken=true;
  if(rem.vnw && (!T.vnw || rem.vnw.d>T.vnw.d || (rem.vnw.d===T.vnw.d && rem.vnw.n>T.vnw.n))){ T.vnw=rem.vnw; n++; }   // neue Verbkarten heute
  for(const [k,r] of Object.entries(rem.dlg||{})){ const l=(T.dlg=T.dlg||{})[k]; if(!l||r.b>l.b||r.c>l.c){ T.dlg[k]={b:Math.max(r.b,l?l.b:0),c:Math.max(r.c,l?l.c:0)}; n++; } }   // Szenen: bestes Ergebnis
  for(const [k,r] of Object.entries(rem.my||{})){ const l=(T.my=T.my||{})[k]; if(!l||(r.u||0)>(l.u||0)){ T.my[k]=r; n++; } }                                                            // eigene Karten: letzte Änderung
  for(const [k,r] of Object.entries(rem.sp||{})){ const l=(T.sp=T.sp||{})[k]; if(!l||r[1]>l[1]||(r[1]===l[1]&&r[0]>l[0])){ T.sp[k]=r; n++; } }                                     // Sprechaufgaben: [Male,Tag,Bewertung]
  for(const [k,r] of Object.entries(rem.rd||{})){ if(((T.rd=T.rd||{})[k]||0)<r){ T.rd[k]=r; n++; } }                                                                               // Lesetexte: Tag
  for(const [k,r] of Object.entries(rem.tq||{})){ const l=(T.tq=T.tq||{})[k]; if(!l||r[1]>l[1]||(r[1]===l[1]&&r[0]>l[0])){ T.tq[k]=r; n++; } }                                     // Tipps-Fragen: späterer Tag
  return n;
}
const mergeRemote=rem=>mergeInto(SRS,rem);
const fileOfProfile=id=>{ let x=null; try{x=JSON.parse(raw.get(pfx(id)+'q.sync')||'null')}catch(e){}
  return x&&x.gist ? (x.file||'espanol-lernstand.json') : null; };
const trimHist=h=>{ const t=today(), o={}; Object.entries(h||{}).forEach(([d,v])=>{ if(+d>t-400) o[d]=v; }); return o; };
function syncStatus(msg,err){
  const el=$('syStat'), on=!!(SYNC&&SYNC.gist&&!SYNC.choosing);
  $('syOffBox').hidden=on; $('syOnBox').hidden=!on;
  if(msg){ el.textContent=msg; el.className=err?'warn':''; return; }
  if(SYNC&&SYNC.choosing){ el.textContent='Profil zuordnen'; el.className=''; return; }
  if(!on){ el.textContent='aus'; el.className='';
    let shared=null; try{shared=JSON.parse(raw.get('app.gh')||'null')}catch(e){}
    const tk=(SYNC&&SYNC.token)||(shared&&shared.token);
    if(tk&&!$('syToken').value) $('syToken').value=tk;       // Zugang eines anderen Profils auf diesem Gerät
    return; }
  const m=SYNC.last?Math.round((Date.now()-SYNC.last)/6e4):null;
  el.textContent=m===null?'verbunden':'abgeglichen '+(m<1?'gerade eben':m<60?'vor '+m+' Min.':m<1440?'vor '+Math.round(m/60)+' Std.':'vor '+Math.round(m/1440)+' Tagen');
  el.className=SYNC.pending?'warn':'ok';
  if(SYNC.pending) el.textContent+=' · Änderungen offen';
}
async function syncNow(){
  if(!SYNC||!SYNC.gist||SYNC.choosing||syncing) return;   // ohne Zuordnung nie schreiben
  syncing=true; syncStatus('gleiche ab …');
  try{
    const g=await gh('/gists/'+SYNC.gist), f=g.files&&g.files[myFile()];
    for(const [fn,v] of Object.entries(g.files||{}))      // große Dateien liefert die API nur gekürzt
      if(fn!==myFile()&&LEARN_RE.test(fn)&&v.truncated){ try{ v.content=await (await fetch(v.raw_url)).text(); }catch(e){} }
    if(f){
      const txt=f.truncated ? await (await fetch(f.raw_url)).text() : f.content;
      const rem=JSON.parse(txt).srs, lg=SRS.gen||0, rg=(rem&&rem.gen)||0;
      if(rem && rg>lg){                       // anderes Gerät hat zurückgesetzt oder eine Datei geladen: das gilt
        snapshot('vor Übernahme vom anderen Gerät');
        const keepDay=SRS.day; SRS=rem; SRS.day=keepDay; if(!SRS.hist) SRS.hist={}; if(!SRS.ok) SRS.ok={}; if(!SRS.rn) SRS.rn={}; if(!SRS.rok) SRS.rok={};
        saveQ(); if(!$('pick').hidden) renderPick(); if(typeof vtRefresh==='function') vtRefresh();
      } else if(rem && rg===lg && mergeRemote(rem)){ saveQ(); if(!$('pick').hidden) renderPick(); if(typeof vtRefresh==='function') vtRefresh(); }
      // rg<lg: dieses Gerät hat zurückgesetzt → nur hochladen
    }
    // Lernpartner: Lerntage roh merken — Serie und „heute" werden erst beim Anzeigen berechnet
    const others=learnerFiles(g).filter(x=>x.file!==myFile());
    raw.set('app.peers',JSON.stringify(others.map(x=>({name:x.name,file:x.file,
      hist:trimHist(x.srs&&x.srs.hist),begun:x.n}))));
    if(!$('pick').hidden) renderWho();                       // Partner sofort zeigen, auch wenn der Upload gleich scheitert
    // inaktive Profile auf diesem Gerät, die mit einer dieser Dateien verbunden sind, gleich mit auffrischen
    PROFILES.filter(q=>q.id!==CUR).forEach(q=>{
      const f=fileOfProfile(q.id), x=f&&others.find(o=>o.file===f); if(!x||!x.srs) return;
      let loc=null; try{loc=JSON.parse(raw.get(pfx(q.id)+'q.srs')||'null')}catch(e){}
      if(!loc){ loc={c:{},hist:{}}; }
      if((x.srs.gen||0)>(loc.gen||0)){ const day=loc.day; loc=JSON.parse(JSON.stringify(x.srs)); if(day) loc.day=day; }
      else if((x.srs.gen||0)===(loc.gen||0)) mergeInto(loc,x.srs); else return;
      raw.set(pfx(q.id)+'q.srs',JSON.stringify(loc));
    });
    await gh('/gists/'+SYNC.gist,{method:'PATCH',body:JSON.stringify({files:{[myFile()]:{content:payload()}}})});
    if(!$('pick').hidden){ renderWho(); if(document.querySelector('details.settings').open) renderDiag(); }
    SYNC.last=Date.now(); SYNC.pending=false; store.set('q.sync',JSON.stringify(SYNC)); syncStatus();
  }catch(e){
    SYNC.pending=true; store.set('q.sync',JSON.stringify(SYNC));
    syncStatus(navigator.onLine===false?'offline · wird nachgeholt':e.message,true);
  }finally{ syncing=false; if(typeof bkStatus==='function') bkStatus(); }
}
function scheduleSync(now){
  if(!SYNC||!SYNC.gist) return;
  SYNC.pending=true; store.set('q.sync',JSON.stringify(SYNC));
  clearTimeout(syncTimer); syncTimer=setTimeout(syncNow, now?0:2500);
}
$('syConnect').onclick=async()=>{
  const token=$('syToken').value.trim(); if(!token) return;
  if(isDefaultName(curProfile().name)){                   // „Ich" ist für Lernpartner nicht unterscheidbar
    const n=(prompt('Wie heißt du? Dein Lernpartner sieht diesen Namen.')||'').trim();
    if(n && !PROFILES.some(x=>x.id!==CUR&&x.name.toLowerCase()===n.toLowerCase())){ curProfile().name=n; saveProfiles(); renderWho(); }
  }
  SYNC={token}; syncStatus('verbinde …');
  try{
    const list=await ghList('/gists');
    const hit=list.find(x=>x.files&&Object.keys(x.files).some(f=>LEARN_RE.test(f)));
    if(!hit){                                             // erster Lernender überhaupt: Gist anlegen
      const file=fileFor(curProfile().name);
      const g=await gh('/gists',{method:'POST',body:JSON.stringify({description:'Español de bolsillo – Lernstand',public:false,
        files:{[file]:{content:payload()}}})});
      const dup=(await ghList('/gists')).filter(x=>x.id!==g.id&&x.files&&Object.keys(x.files).some(f=>LEARN_RE.test(f)))
        .sort((p,q)=>(p.created_at+p.id<q.created_at+q.id?-1:1))[0];
      if(dup && (dup.created_at+dup.id) < (g.created_at+g.id)){   // anderes Gerät war schneller: dessen Gist nehmen
        await gh('/gists/'+g.id,{method:'DELETE'});
        SYNC.gist=dup.id; SYNC.choosing=true; return chooseLearner(learnerFiles(await gh('/gists/'+dup.id)));
      }
      SYNC.gist=g.id; SYNC.file=file; return finishConnect();
    }
    SYNC.gist=hit.id; SYNC.choosing=true;
    chooseLearner(learnerFiles(await gh('/gists/'+hit.id)));
  }catch(e){ SYNC=null; store.set('q.sync','null'); syncStatus(e.message,true); $('syOffBox').hidden=false; }
};
function chooseLearner(L){                              // Wer lernt auf diesem Profil?
  const box=$('syChoose'); box.innerHTML=''; box.hidden=false; $('syOffBox').hidden=true;
  syncStatus('Profil zuordnen');
  const h=document.createElement('p'); h.className='shint'; h.textContent='Im Cloud-Speicher gefunden. Wer lernt auf diesem Profil?'; box.appendChild(h);
  const mk=(html,cls,fn)=>{const b=document.createElement('button');b.className='act '+cls;b.innerHTML=html;b.onclick=fn;box.appendChild(b);return b;};
  const meN=curProfile().name.toLowerCase();
  L.sort((a,b)=>(b.name.toLowerCase()===meN)-(a.name.toLowerCase()===meN));
  L.forEach(x=>{ const same=x.name.toLowerCase()===meN;
    const b=mk('Das bin ich: <b></b> <small></small>',same?'pri':'',()=>{SYNC.file=x.file; finishConnect();});
    b.querySelector('b').textContent=x.name; b.querySelector('small').textContent='· '+x.n+' Karten'; });
  const me=curProfile().name;
  if(L.some(x=>x.name.toLowerCase()===meN)){ const w=document.createElement('p'); w.className='shint';
    w.textContent='Es gibt schon einen Lernstand „'+curProfile().name+'". Bist du das, nimm ihn — sonst entsteht eine zweite, getrennte Datei.'; box.appendChild(w); }
  const nb=mk('',L.some(x=>x.name.toLowerCase()===meN)?'':'pri',()=>{ let f=fileFor(me),i=2; while(L.some(x=>x.file===f)) f=fileFor(me+'-'+(i++)); SYNC.file=f; finishConnect(); });
  nb.textContent='Neu anlegen als „'+me+'"';
  mk('Abbrechen','',()=>{ SYNC=null; store.set('q.sync','null'); box.hidden=true; syncStatus(); });
}
async function finishConnect(){
  delete SYNC.choosing; $('syChoose').hidden=true;
  if(Object.keys(SRS.c).length) snapshot('vor erstem Abgleich');
  store.set('q.sync',JSON.stringify(SYNC)); $('syToken').value='';
  raw.set('app.gh',JSON.stringify({token:SYNC.token}));      // Zugang für weitere Profile auf diesem Gerät merken
  await syncNow();
}
$('syNow').onclick=()=>syncNow();
const APP_VERSION='2026-12-30 · 56';
function relDay(d){ if(d<0) return 'noch nie gelernt'; const n=today()-d; return n===0?'heute gelernt':n===1?'gestern gelernt':'zuletzt vor '+n+' Tagen'; }
function renderDiag(){
  $('verInfo').textContent='App '+APP_VERSION;
  if(window.caches&&caches.keys) caches.keys().then(k=>{ if(k.length) $('verInfo').textContent='App '+APP_VERSION+' · Offline-Speicher '+k.join(', '); }).catch(()=>{});
  const on=!!(SYNC&&SYNC.gist&&!SYNC.choosing); $('diagBox').hidden=!on; if(!on) return;
  const L=$('diagList'); L.innerHTML='';
  const row=(name,sub,tag,me,off,del)=>{ const r=document.createElement('div'); r.className='drow2'+(me?' me':'');
    r.innerHTML='<span class="ava"></span><span class="dn"><b></b><small></small></span><span class="tag2'+(off?' off':'')+'"></span>';
    r.querySelector('.ava').textContent=initial(name); r.querySelector('b').textContent=name; r.querySelector('small').textContent=sub;
    r.querySelector('.tag2').textContent=tag;
    if(del){ const b=document.createElement('button'); b.textContent='Löschen'; b.onclick=del; r.appendChild(b); }
    L.appendChild(r); };
  row(curProfile().name,myFile()+' · '+relDay(lastDay(SRS.hist))+' · Serie '+streak(),'du',true,false);
  const E=peerEntries().filter(e=>e.src==='cloud');
  $('diagN').textContent=E.length?E.length+(E.length===1?' Datei':' Dateien'):'keine';
  if(!E.length){ const p=document.createElement('p'); p.className='shint';
    p.textContent='Noch keine andere Person in diesem Gist. Auf dem anderen iPhone denselben Token eingeben und „Neu anlegen" wählen.'; L.appendChild(p); }
  E.forEach(e=>row(e.name,e.file+' · '+relDay(lastDay(e.hist))+' · Serie '+streakOf(e.hist),e.why,false,!e.shown,
    (e.shown&&!e.same)?null:async()=>{
      if(!confirm('Veraltete Datei „'+e.file+'" aus der Cloud löschen? Der aktuellere Lernstand von „'+e.name+'" bleibt erhalten.')) return;
      try{ await gh('/gists/'+SYNC.gist,{method:'PATCH',body:JSON.stringify({files:{[e.file]:null}})}); await syncNow(); renderDiag(); }
      catch(err){ syncStatus(err.message,true); }
    }));
}
$('syOff').onclick=()=>{
  if(!confirm('Cloud-Sync trennen? Das Gist bleibt auf GitHub erhalten, dieses Gerät gleicht nur nicht mehr ab.')) return;
  SYNC=null; store.set('q.sync','null'); syncStatus(); bkStatus();
};
// Abgleich beim Öffnen, beim Zurückkehren in die App und wenn das Netz wiederkommt
document.addEventListener('visibilitychange',()=>{
  if(!SYNC||!SYNC.gist) return;
  if(document.visibilityState==='visible' && (!SYNC.last || Date.now()-SYNC.last>6e4 || SYNC.pending)) syncNow();
  if(document.visibilityState==='hidden' && SYNC.pending) syncNow();
});
addEventListener('online',()=>{ if(SYNC&&SYNC.pending) syncNow(); });
if(SYNC&&SYNC.gist) setTimeout(syncNow,800);

/* --- Lernstand sichern / wiederherstellen --- */
const BK_KEYS=['q.srs','q.size','q.newcap','q.kind','q.auto','q.level','q.dir','q.minutes','q.ret','q.log','q.exmode','q.order','q.tip','q.vbforms','q.vbsize','q.vbnew','q.vbacc','q.extras','q.trip'];
function bkStatus(){
  const last=loadJ('q.backup',null), started=Object.keys(SRS.c).length;
  const days=last===null?null:today()-last;
  const el=$('bkLast');
  el.textContent = last===null ? 'noch nie gesichert' : days===0 ? 'heute gesichert' : 'vor '+days+(days===1?' Tag':' Tagen');
  const synced = SYNC && SYNC.last && Date.now()-SYNC.last < 14*864e5;
  const stale = started>=20 && !synced && (last===null || days>=14);     // Erinnerung erst bei nennenswertem Stand
  el.className = stale ? 'warn' : '';
  document.querySelector('details.settings').classList.toggle('nudge',stale);
}
function bkMsg(t,err){ const m=$('bkMsg'); m.textContent=t; m.className='bkmsg'+(err?' err':''); m.hidden=false; }
$('bkOut').onclick=async()=>{
  const data={app:'espanol-de-bolsillo',v:1,saved:new Date().toISOString(),store:{}};
  BK_KEYS.forEach(k=>{const v=store.get(k); if(v!==null) data.store[k]=v;});
  data.store['q.srs']=JSON.stringify(SRS);
  const name='espanol-lernstand-'+slug(curProfile().name)+'-'+new Date().toISOString().slice(0,10)+'.json';
  const done=()=>{store.set('q.backup',JSON.stringify(today())); bkStatus();};
  await giveFile(name,JSON.stringify(data),'application/json','Español – Lernstand',done,'Gesichert. Am besten in „Dateien" oder iCloud Drive ablegen.');
};
/* Datei übergeben: Teilen-Menü (iPhone), sonst Download, sonst Zwischenablage */
async function giveFile(name,text,type,title,done,okMsg){
  try{
    const file=new File([text],name,{type});
    if(navigator.canShare && navigator.canShare({files:[file]})){
      await navigator.share({files:[file],title}); done(); bkMsg(okMsg); return;
    }
    const a=document.createElement('a'); a.href=URL.createObjectURL(file); a.download=name;
    document.body.appendChild(a); a.click(); a.remove(); done();
    bkMsg('Datei „'+name+'" wurde erzeugt.');
  }catch(e){
    if(e && e.name==='AbortError') return;                     // Teilen abgebrochen
    try{ await navigator.clipboard.writeText(text); done(); bkMsg('Als Text in die Zwischenablage kopiert.'); }
    catch(_){ bkMsg('Export nicht möglich: '+(e&&e.message||e),true); }
  }
}
/* Abfrageprotokoll als CSV — Eingabe für die Anpassung der FSRS-Parameter */
function logCsv(){
  const L=logLoad(), q=v=>'"'+String(v).replace(/"/g,'""')+'"', M=['plan','redo','frei','zusatz'];
  return 'card_id,card,day,date,rating,elapsed_days,mode,to_spanish,duration_ms\n'+L.e.map(e=>
    [e[1],q(L.k[e[1]]),e[0],new Date(e[0]*864e5).toISOString().slice(0,10),e[2],e[3],M[e[4]]||e[4],e[5],e[6]].join(',')).join('\n')+'\n';
}
$('logOut').onclick=async()=>{
  const L=logLoad(); if(!L.e.length){ bkMsg('Noch keine Abfragen protokolliert — das beginnt mit diesem Update.'); return; }
  const name='espanol-protokoll-'+slug(curProfile().name)+'-'+new Date().toISOString().slice(0,10)+'.csv';
  await giveFile(name,logCsv(),'text/csv','Español – Abfrageprotokoll',()=>{},L.e.length+' Bewertungen exportiert.');
};
async function logGrown(n,msg){            // nach dem Ergänzen: melden und, wenn genug da ist, gleich neu rechnen
  bkMsg(msg);
  if(!n || SRS.wauto===false || optEvN()<optNeed()) return;
  bkMsg(msg+' Abstände werden neu berechnet …');
  try{ const r=await optimize('auto'); if(r) bkMsg(msg+(r.ok?' Neue Werte übernommen'+(r.moved?', '+r.moved+' Karten neu eingeplant.':'.'):' Keine Verbesserung gegenüber den jetzigen Werten, sie bleiben.')); }
  catch(x){ bkMsg(msg+' Berechnung nicht möglich: '+(x&&x.message||x)+'.'); }
}
/* ---- Protokoll aus dem Verlauf des Gists nachrechnen ----
   GitHub bewahrt jede Fassung des Gists. Zwischen zwei Fassungen ändern sich s und d einer Karte nur durch Bewertungen;
   welche es waren, ergibt sich durch Durchprobieren mit denselben Formeln (gdSolve). Eine Fassung je Tag reicht meist,
   bei offenen Karten werden alle Fassungen des Tages geholt. Nicht eindeutige Karten bleiben weg (Lücke, siehe optSeqs). */
const GD_SEQ=(()=>{ const L=[[3],[2],[1]]; for(let n=0,a=[1];n<REDO_MAX;n++){ L.push([...a,3],[...a,2]); a=[...a,1]; L.push(a); } return L; })();   // ein Durchgang: gewusst, oder Fehler + Wiederholungen
function gdRun(m,seq,el,w){               // wie reviewState, mit denselben Rundungen
  seq.forEach((G,i)=>{ const y=fsrsStep(w,m,G,i?0:Math.max(0,el)); m={s:+y.s.toFixed(3),d:+y.d.toFixed(3)}; });
  return m;
}
function gdSolve(m0,r0,B,w,lo,dl){        // → [[Tag, Folge], …] oder null. m0 = Zustand davor (null = neu), r0 = letzte Abfrage, dl = neue Fehler
  const hit=m=>Math.abs(m.s-B.s)<=.0011 && Math.abs(m.d-B.d)<=.0011, err=q=>q[0]===1?1:0;
  for(const q of GD_SEQ) if(err(q)===dl && hit(gdRun(m0,q,m0?B.r-r0:0,w))) return [[B.r,q]];
  let one=null;                                              // zwei Durchgänge: Tag ohne Abgleich, oder zweimal am selben Tag
  for(let t=Math.max(lo,m0?r0:lo);t<=B.r;t++) for(const q of GD_SEQ){
    const m=gdRun(m0,q,m0?t-r0:0,w);
    for(const p of GD_SEQ){ if(t===B.r && p[0]!==1) continue;   // zweiter Durchgang am selben Tag ändert nur bei Fehler etwas
      if(err(q)+err(p)===dl && hit(gdRun(m,p,B.r-t,w))){ if(one) return null; one=[[t,q],[B.r,p]]; } } }
  return one;
}
function gdDiff(A,B,lo,hist){             // Bewertungen zwischen zwei Lernständen; hist: bisher Nachgerechnetes je Karte
  const rows=[]; let open=0; const wA=validW(A.w)?A.w:W_DEF, wB=validW(B.w)?B.w:W_DEF, same=wA.join()===wB.join();
  Object.entries(B.c||{}).forEach(([key,b])=>{
    if(key.startsWith('vb:') || !(b.b>0) || b.s===undefined || b.fr!==b.r) return;
    const a=(A.c||{})[key], old=!!(a && a.b>0);
    if(old && (b.r<a.r || (b.r===a.r && ((b.s===a.s && b.d===a.d) || !same)))) return;     // nichts passiert oder nur neu geplant
    if(old && (a.s===undefined || a.fr!==a.r)) return;       // Leitner-Zeit: Vorgeschichte ohnehin unbekannt
    const dl=(b.l||0)-(old?a.l||0:0), r0=old?a.r:null, tries=[];
    tries.push([old?{s:a.s,d:a.d}:null,wA]);
    if(!same){ tries.push([old?{s:a.s,d:a.d}:null,wB]);
      const h=hist.get(key); if(old && h){ let m=null, r=0; h.forEach(([t,q])=>{ m=gdRun(m,q,m?t-r:0,wB); r=t; }); if(r===a.r) tries.push([m,wB]); } }   // Werte an diesem Tag gewechselt
    let sol=null; for(const [m,w] of tries){ sol=gdSolve(m,r0,b,w,lo,dl); if(sol) break; }
    if(!sol){ open++; return; }
    let r=r0; sol.forEach(([t,q],n)=>{ q.forEach((G,i)=>{ rows.push([key,t,G,r===null?-1:t-r,i?1:n&&t===r?2:0,1,-1]); r=t; }); });
    rows.sols=(rows.sols||[]).concat([[key,!old,sol]]);
  });
  return {rows,open};
}
async function gdRebuild(say){            // → {rows, open, from, days}
  const vers=[]; for(let p=1;p<=30;p++){ const r=await gh('/gists/'+SYNC.gist+'/commits?per_page=100&page='+p); vers.push(...r); if(r.length<100) break; }
  const dayOf=v=>{ const n=new Date(v.committed_at); return Math.floor((n-n.getTimezoneOffset()*6e4)/864e5); };
  vers.sort((a,b)=>a.committed_at<b.committed_at?-1:1);
  const by=new Map(); vers.forEach(v=>{ const d=Math.max(FSRS_DAY-1,dayOf(v)); if(!by.has(d)) by.set(d,[]); by.get(d).push(v.version); });
  const name=curProfile().name, load=async ver=>{            // Lernstand dieser Person in einer Fassung
    const g=await gh('/gists/'+SYNC.gist+'/'+ver), F=g.files||{};
    for(const [fn,v] of Object.entries(F)) if(LEARN_RE.test(fn)&&v.truncated&&v.raw_url) v.content=await (await fetch(v.raw_url)).text();
    const L=learnerFiles(g), f=L.find(x=>x.file===myFile())||L.find(x=>x.name===name); return f&&f.srs&&f.srs.c?f.srs:null; };
  const days=[...by.keys()].sort((a,b)=>a-b), ends=[]; const rows=[], hist=new Map(); let open=0, prev=null, prevDay=0, from=null;
  for(let i=0;i<days.length;i+=4){
    say('Verlauf wird gelesen … '+Math.min(days.length,i+4)+' von '+days.length+' Tagen');
    ends.push(...await Promise.all(days.slice(i,i+4).map(d=>load(by.get(d)[by.get(d).length-1]))));
  }
  const keep=D=>{ rows.push(...D.rows); (D.rows.sols||[]).forEach(([k,neu,sol])=>{ if(neu) hist.set(k,[]); if(hist.has(k)) hist.get(k).push(...sol); }); };
  for(let i=0;i<days.length;i++){ const d=days[i], cur=ends[i]; if(!cur) continue;
    if(!prev){ prev=cur; prevDay=d; from=d; continue; }
    const D=gdDiff(prev,cur,prevDay-1,hist), V=by.get(d);
    if(D.open && V.length>1){                                // Tag genauer ansehen
      say('Tag '+(i+1)+' von '+days.length+' wird genau geprüft …');
      let p=prev, pd=prevDay, o=0; for(const ver of V){ const c=ver===V[V.length-1]?cur:await load(ver); if(!c) continue;
        const E=gdDiff(p,c,pd-1,hist); keep(E); o+=E.open; p=c; pd=d; }
      open+=o;
    }else{ keep(D); open+=D.open; }
    prev=cur; prevDay=d;
  }
  return {rows,open,from,days:days.length};
}
let gdBusy=false;
$('logCloud').onclick=async()=>{
  if(gdBusy) return;
  if(!SYNC||!SYNC.gist||SYNC.choosing){ bkMsg('Dafür muss der Cloud-Sync verbunden sein.',true); return; }
  gdBusy=true; $('logCloud').disabled=true;
  try{
    const R=await gdRebuild(m=>bkMsg(m));
    if(!R.rows.length){ bkMsg(R.from===null?'Im Cloud-Verlauf steht kein Lernstand von dir.':'Der Cloud-Verlauf beginnt am '+fmtDay(R.from)+' und enthält keine nachrechenbaren Bewertungen.',true); return; }
    const n=logMerge(R.rows), N=logLoad().e.length; optRender();
    await logGrown(n,'Cloud-Verlauf ab '+fmtDay(R.from)+': '+(n?n+' Bewertungen ergänzt, jetzt '+N+' ('+optEvN()+' auswertbar).':'nichts Neues gefunden.')
      +(R.open?' '+R.open+' Änderungen waren nicht eindeutig und fehlen.':''));
  }catch(e){ bkMsg('Cloud-Verlauf nicht lesbar: '+(e&&e.message||e),true); }
  finally{ gdBusy=false; $('logCloud').disabled=false; }
};
$('logIn').onclick=()=>$('logFile').click();
$('logFile').onchange=async e=>{
  const f=e.target.files[0]; e.target.value=''; if(!f) return;
  try{
    const rows=logParse(await readText(f)), d=rows.map(r=>r[1]).sort((a,b)=>a-b);
    if(!confirm(rows.length+' Bewertungen vom '+fmtDay(d[0])+' bis '+fmtDay(d[d.length-1])+' in das Protokoll von „'+curProfile().name+'“ übernehmen? Karten und Lernstand bleiben, wie sie sind.')) return;
    const n=logMerge(rows), N=logLoad().e.length; optRender();
    await logGrown(n,n?n+' Bewertungen ergänzt, jetzt '+N+'.':'Alles schon vorhanden, nichts ergänzt.');
  }catch(err){ bkMsg('Protokoll nicht ergänzt: '+(err&&err.message||err),true); }
};
const readText=f=>f.text?f.text():new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=()=>rej(r.error);r.readAsText(f)});
$('bkIn').onclick=()=>$('bkFile').click();
$('bkFile').onchange=async e=>{
  const f=e.target.files[0]; e.target.value=''; if(!f) return;
  try{
    const data=JSON.parse(await readText(f));
    const srs=JSON.parse(data.store['q.srs']);
    if(data.app!=='espanol-de-bolsillo' || !srs || typeof srs.c!=='object') throw new Error('keine gültige Sicherung');
    const n=Object.keys(srs.c).length, when=new Date(data.saved).toLocaleDateString('de-DE');
    if(!confirm('Sicherung vom '+when+' mit '+n+' begonnenen Karten laden? Der aktuelle Stand wird ersetzt.')) return;
    snapshot('vor Laden einer Datei');
    Object.entries(data.store).forEach(([k,v])=>{ if(BK_KEYS.includes(k)) store.set(k,v); });
    const gen=(SRS.gen||0)+1;
    SRS=srs; if(!SRS.hist) SRS.hist={}; if(!SRS.ok) SRS.ok={}; if(!SRS.rn) SRS.rn={}; if(!SRS.rok) SRS.rok={};
    SRS.gen=gen;                                             // neue Generation: gilt auf allen Geräten
    saveQ(); scheduleSync(true);
    LOG=null; RET=loadJ('q.ret',0.9);
    roundSize=loadJ('q.size',10); newPerDay=loadJ('q.newcap',10); minutes=loadJ('q.minutes',10); deckKind=loadJ('q.kind','s'); autoSpeak=loadJ('q.auto',false); level=normLevel(loadJ('q.level','basis')); dirMode=loadJ('q.dir','auto'); exMode=loadJ('q.exmode','word'); orderMode=loadJ('q.order','path'); tipMode=loadTip();
    renderPick(); bkStatus(); bkMsg('Lernstand vom '+when+' geladen ('+n+' Karten).');
  }catch(err){ bkMsg('Datei konnte nicht gelesen werden: '+err.message,true); }
};
$('flame').onclick=e=>{if(e.target.id==='flame')$('flame').hidden=true};
$('nextround').onclick=()=>startRound(R.name,R.getCards,R.mode==='cram'?'cram':'normal');
$('topick').onclick=()=>{renderPick();show('pick')};
$('back').onclick=()=>{if(TTS)speechSynthesis.cancel();renderPick();show('pick')};
$('back2').onclick=()=>{renderPick();show('pick')};
/* Einmalig je Profil: Serie k für bestehende Problemkarten aus dem Abfrageprotokoll nachtragen,
   damit Karten, die seit ihrem letzten Fehler schon mehrfach gewusst wurden, das Etikett sofort verlieren.
   Nur Karten, deren letzter Stand von diesem Gerät stammt (r = letzter Protokolltag). */
function fixLeechK(){
  if(loadJ('q.fixk',0)) return;
  const L=logLoad(), by=new Map(), now=Date.now(); let n=0;
  L.e.forEach(e=>{ const k=L.k[e[1]]; if(!by.has(k)) by.set(k,[]); by.get(k).push(e); });
  by.forEach((E,key)=>{
    const cur=SRS.c[key]; if(!cur || cur.k!==undefined || (cur.l||0)<LEECH || cur.r!==E[E.length-1][0]) return;
    let k=0; E.forEach(([,,G,el,mode])=>{ if(mode===1 || (mode===2&&G>1)) return; k=nextK(k,G,el); });
    SRS.c[key]={...cur,k,u:now}; n++;
  });
  store.set('q.fixk','1');
  if(n){ saveQ(); scheduleSync(); }
}
function quizEnter(){ fixLeechK(); spreadBacklog();
   if($('xtra') && !$('xtra').hidden) return;                 // offene Szene, Tipps-Runde … nicht verlassen
   if(!R || !$('pick').hidden || !$('sum').hidden || !$('empty').hidden){ renderPick(); show('pick'); } }

/* Eigene Parameter: im Hintergrund prüfen, ob eine Neuberechnung fällig ist — nicht mitten in einer Runde */
function optWhenIdle(){ if($('play').hidden) optAuto(); else setTimeout(optWhenIdle,6e4); }
setTimeout(optWhenIdle,4000);
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible') setTimeout(optWhenIdle,4000); });

/* ===================== Hinweise ===================== */
const tip=document.createElement('div'); tip.className='tip'; tip.hidden=true; document.body.appendChild(tip);
let tipTimer=null;
document.addEventListener('click',e=>{                    // Werte aus title-Attributen per Tipp zeigen (iPhone hat keinen Mauszeiger)
  const el=e.target.closest&&e.target.closest('#statsBody [title], #peers [title], #week [title]');
  if(!el) return;
  tip.textContent=el.getAttribute('title'); tip.hidden=false;
  clearTimeout(tipTimer); tipTimer=setTimeout(()=>tip.hidden=true,2600);
});

/* localStorage voll: raw.set hält den Wert nur im Arbeitsspeicher — einmal warnen, sonst geht Fortschritt beim Neuladen unbemerkt verloren */
function storeFull(){
  if(storeFull.shown) return; storeFull.shown=true;
  const u=document.createElement('div'); u.className='upd storefull';
  u.innerHTML='<span>Speicher voll: Fortschritt bleibt nur bis zum Schließen erhalten. Bitte Lernstand sichern.</span><button>OK</button>';
  u.querySelector('button').onclick=()=>u.remove(); document.body.appendChild(u);
}

/* ===================== Offline ===================== */
if('serviceWorker' in navigator){
  const hadCtl=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{    // neue Version hat übernommen: Neustart anbieten
    if(!hadCtl) return;
    const u=document.createElement('div'); u.className='upd';
    u.innerHTML='<span>Neue Version geladen</span><button>Neu starten</button>';
    u.querySelector('button').onclick=()=>location.reload(); document.body.appendChild(u);
  });
  addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
}
