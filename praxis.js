/* ===================== Freies Üben =====================
   Sprechaufgabe des Tages, Lesetexte (mit eigenen Karten) und Umschreibe-Spiel. Daten in textos.js, Gerüst (xOpen, xClose, Schalter) in extras.js.
   Neben der Vokabelplanung: kein q.log, kein day(), keine Serie. Stand: SRS.sp {kennung:[Male,Tag,Bewertung 0–2]}, SRS.rd {text:Tag}, SRS.my (eigene Karten, siehe app.js);
   alle drei in mergeInto. Aufnahmen bleiben nur bis zum Verlassen der Seite im Arbeitsspeicher. */
const pxLv=()=>levelsOn();
function pxLevel(){                       // gewählte Stufe der Übungen: gemerkt, sonst die der Abfrage
  const v=xs().plv, ok=l=>pxLv().some(L=>L.id===l); return ok(v)?v:ok(level)?level:'a2'; }
const pxSeg=()=>'<div class="setrow"><span class="seglabel">Stufe</span><div class="seg" id="plv">'+pxLv().map(L=>'<button type="button" data-v="'+L.id+'" aria-pressed="'+(pxLevel()===L.id)+'">'+L.name+'</button>').join('')+'</div></div>';
const pxSegOn=again=>xEl.querySelectorAll('#plv button').forEach(b=>b.onclick=()=>{ setX('plv',b.dataset.v); again(); });
const mmss=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');

/* ---------- Sprechaufgabe des Tages ---------- */
const SP=SPRECH.map(q=>({lv:q[0],es:q[1],de:q[2],help:q[3],mes:q[4],mde:q[5],id:hashStr(q[1]).toString(36)}));
const SP_SEC=60, SP_RATE=['Stockend','Ging so','Flüssig'];
let spShift=0;                            // „Andere Frage“ blättert ab der Aufgabe des Tages weiter
function spOpen(){
  const L=SP.filter(q=>q.lv===pxLevel()), q=L[(today()+spShift)%L.length], S=SRS.sp||{}, r=S[q.id], n=L.filter(x=>S[x.id]).length;
  xOpen('Sprechen','<h2 class="xh">'+(spShift?'Noch eine Sprechaufgabe':'Sprechaufgabe des Tages')+'</h2><p class="xp">Lies die Frage, sprich eine Minute frei und vergleich dann mit der Musterantwort. '+n+' von '+L.length+' Aufgaben dieser Stufe gesprochen.</p>'+pxSeg()+
    '<div class="spq"><button type="button" class="es" id="spsay">'+esc(q.es)+'</button><p>'+esc(q.de)+'</p>'+(r?'<p class="shint">Zuletzt am '+fmtDay(r[1])+': '+SP_RATE[r[2]].toLowerCase()+'.</p>':'')+'</div>'+
    '<details class="sphelp"><summary>Satzanfänge als Hilfe</summary><div class="body">'+q.help.map(h=>'<p><button type="button" class="es say">'+esc(h[0])+'</button> <span class="gloss">'+esc(h[1])+'</span></p>').join('')+'</div></details>'+
    '<div class="turn" id="turn"><div class="stack">'+(spCanRec()?'<button class="act pri" type="button" id="sprec">Aufnehmen und sprechen</button><button class="act" type="button" id="spgo">Ohne Aufnahme</button>':'<button class="act pri" type="button" id="spgo">Los, eine Minute sprechen</button>')+
    '<button class="skipbtn" type="button" id="spnext">Andere Frage</button></div>'+(spCanRec()?'<p class="shint">Die Aufnahme bleibt auf diesem Gerät und wird gelöscht, sobald du die Seite verlässt.</p>':'')+'</div>');
  pxSegOn(()=>{ spShift=0; spOpen(); });
  $('spsay').onclick=()=>speak(q.es,$('spsay'));
  xEl.querySelectorAll('.sphelp .say').forEach(b=>b.onclick=()=>speak(b.textContent,b));
  $('spnext').onclick=()=>{ spShift++; spOpen(); };
  $('spgo').onclick=()=>spRun(q,null);
  if($('sprec')) $('sprec').onclick=async()=>{
    const b=$('sprec'); b.disabled=true; if(TTS) speechSynthesis.cancel();
    let str=null; try{ str=await navigator.mediaDevices.getUserMedia({audio:true}); }catch(e){}
    if(!document.body.contains(b)){ if(str) str.getTracks().forEach(t=>t.stop()); return; }      // inzwischen verlassen
    if(!str){ b.disabled=false; b.insertAdjacentHTML('afterend','<p class="shint err" role="status">Kein Zugriff aufs Mikrofon. Erlaube es in den iPhone-Einstellungen oder sprich ohne Aufnahme.</p>'); return; }
    spRun(q,str); };
}
function spCanRec(){ return !!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder); }
function spRun(q,str){
  let rec=null, url=null, parts=[], over=false, iv=0; const t0=Date.now(), T=$('turn');
  const free=()=>{ clearInterval(iv); if(str) str.getTracks().forEach(t=>t.stop()); str=null; };
  XSTOP=()=>{ over=true; if(rec&&rec.state!=='inactive'){ rec.onstop=null; rec.stop(); } free(); if(url) URL.revokeObjectURL(url); };
  if(str){ try{ rec=new MediaRecorder(str); rec.ondataavailable=e=>{ if(e.data&&e.data.size) parts.push(e.data); }; rec.start(); }catch(e){ rec=null; } }
  T.innerHTML='<div class="spclock'+(rec?' rec':'')+'"><b id="spsec" role="timer">'+mmss(SP_SEC)+'</b><span>'+(rec?'Aufnahme läuft':'Sprich jetzt')+'</span></div><button class="act pri" type="button" id="spend">Fertig</button>';
  T.scrollIntoView({block:'nearest'});
  const stop=()=>{ if(over) return; over=true; clearInterval(iv);
    if(rec&&rec.state!=='inactive'){ rec.onstop=()=>{ free(); if(parts.length) url=URL.createObjectURL(new Blob(parts,{type:rec.mimeType||'audio/mp4'})); done(); }; rec.stop(); }
    else { free(); done(); } };
  iv=setInterval(()=>{ const left=Math.max(0,SP_SEC-Math.floor((Date.now()-t0)/1000)), s=$('spsec'); if(!s){ XSTOP&&XSTOP(); return; } s.textContent=mmss(left); if(!left) stop(); },250);
  $('spend').onclick=stop;
  function done(){
    T.innerHTML=(url?'<div class="spaudio"><span class="seglabel">Deine Aufnahme</span><audio controls playsinline src="'+url+'"></audio></div>':'')+
      '<div class="spmodel"><span class="seglabel">Musterantwort</span><p class="es" id="spmes">'+esc(q.mes)+'</p><button class="act" type="button" id="spms">Anhören</button><button class="act" type="button" id="spmd">Übersetzung</button><p class="gloss" id="spmde" hidden>'+esc(q.mde)+'</p></div>'+
      '<p class="xp">Wie lief es bei dir?</p><div class="btnrow" id="sprate">'+SP_RATE.map((x,i)=>'<button class="act'+(i===2?' pri':'')+'" type="button" data-r="'+i+'">'+x+'</button>').join('')+'</div>';
    $('spms').onclick=()=>speak(q.mes,$('spmes'));
    $('spmd').onclick=()=>{ $('spmde').hidden=!$('spmde').hidden; };
    T.querySelectorAll('#sprate button').forEach(b=>b.onclick=()=>{
      const D=SRS.sp=SRS.sp||{}, o=D[q.id]; D[q.id]=[(o?o[0]:0)+1,today(),+b.dataset.r]; saveQ(); scheduleSync(); xRender();
      $('sprate').outerHTML='<div class="stack"><p class="shint" role="status">Gespeichert. '+['Dieselbe Frage morgen noch einmal hilft am meisten.','Sprich sie gleich ein zweites Mal, das geht fast immer flüssiger.','Sehr gut. Versuch als Nächstes eine Stufe höher oder ohne Satzanfänge.'][+b.dataset.r]+'</p><button class="act pri" type="button" id="spre">Noch einmal sprechen</button><button class="act" type="button" id="spn2">Andere Frage</button></div>';
      $('spre').onclick=spOpen; $('spn2').onclick=()=>{ spShift++; spOpen(); }; });
    T.scrollIntoView({block:'start'});
  }
}

/* ---------- Lesetexte ---------- */
const LW_RE=/\{([^|}]+)\|([^|}]+)\|([^}]+)\}|([\p{L}]+)|([^\p{L}{]+)/gu;
const lwPlain=s=>s.replace(/\{([^|}]+)\|[^}]+\}/g,'$1');
let LWIX=null;
function lwIndex(){                       // Wortform → {es,de,key,deck}: Karten samt Mehrzahl/weiblich, Verbformen aus den Tabellen, regelmäßige Formen der übrigen Verben
  if(LWIX) return LWIX; const M=new Map(), F=new Map();
  const add=(f,v)=>{ f=f.toLowerCase(); if(!M.has(f)) M.set(f,v); const g=norm(f); if(!F.has(g)) F.set(g,v); };
  const cards=WORD_DECKS.flatMap(d=>cardsRaw(d)), byEs=new Map(), flex=[];
  cards.forEach(c=>{ const v={es:c.it[1],de:c.it[0],key:c.key,deck:c.deck};
    c.it[1].split(/\s*[\/,]\s*/).forEach(x=>{ const w=x.replace(/^(el|la|los|las) /,'').replace(/[¿?¡!.…]/g,'').trim(); if(!w||/\s/.test(w)) return;
      if(!byEs.has(w)) byEs.set(w,v); add(w,v); flex.push([w,v,/^(el|la|los|las) /.test(c.it[1])]); }); });
  vtAll().forEach(c=>{ const v=byEs.get(c.verb)||{es:c.verb,de:c.sub,key:null}; c.items.forEach(it=>it.answers.forEach(a=>{ if(!/\s/.test(a)) add(a,{...v,verb:true}); })); add(c.verb,v); });
  flex.forEach(([w,v,noun])=>{
    add(w+(/[aeiouáéó]$/.test(w)?'s':'es'),v); if(/z$/.test(w)) add(w.slice(0,-1)+'ces',v); if(/ión$/.test(w)) add(w.slice(0,-2)+'ones',v);
    if(!noun&&/o$/.test(w)) ['a','os','as'].forEach(e=>add(w.slice(0,-1)+e,v));
    const m=w.match(/^(.+)(ar|er|ir)(se)?$/); if(!m||noun) return; const [,s,k]=m, A=k==='ar', E=k==='er';
    [...(A?['o','as','a','amos','an','é','aste','ó','aron','aba','ábamos','aban','ando','ado','ada','e','en','emos']:['o','es','e',E?'emos':'imos','en','í','iste','ió','ieron','ía','íamos','ían','iendo','ido','ida','a','an','amos'])].forEach(e=>add(s+e,{...v,verb:true}));
    ['é','á','emos','án','ía','ías','ían','íamos'].forEach(e=>add(s+k+e,{...v,verb:true})); });
  return LWIX={M,F};
}
function lwLook(w){                       // Wort aus dem Text: kleines Wort, eigene Karte, Karte oder Verbform; sonst null
  const l=w.toLowerCase(); if(LWORT[l]) return {es:l,de:LWORT[l],small:true};
  if(LWFORM[l]){ const [es,de]=LWFORM[l].split('|'); return {es,de}; }
  const {M,F}=lwIndex(); return M.get(l)||F.get(norm(l))||null;
}
function rdList(){
  const D=SRS.rd||{}, my=MY_DECK.items.length;
  xOpen('Lesen','<h2 class="xh">Kurze Texte</h2><p class="xp">Tipp auf ein Wort, um es nachzuschlagen. Neue Wörter kannst du als eigene Karte übernehmen'+(my?', bisher '+my:'')+'.</p><div id="xl"></div>');
  const X=$('xl'); pxLv().forEach(L=>LESE.filter(t=>t.lv===L.id).forEach((t,i)=>{ if(!i) X.appendChild(lvHead(L.id));
    const b=document.createElement('button'); b.className='deck'; b.dataset.id=t.id;
    b.innerHTML='<div class="drow"><span class="dname">'+esc(t.t)+'</span><span class="duebadge none">'+(D[t.id]?'✓':'')+'</span></div><div class="dmeta">'+esc(t.d)+' · '+t.z.reduce((n,z)=>n+lwPlain(z[0]).split(/\s+/).length,0)+' Wörter</div>';
    b.onclick=()=>rdOpen(t); X.appendChild(b); }));
}
function rdOpen(t){
  const word=(f,d)=>'<span class="lw" role="button" tabindex="0"'+(d?' data-l="'+esc(d[0])+'" data-d="'+esc(d[1])+'"':'')+'>'+esc(f)+'</span>';
  const line=s=>[...s.matchAll(LW_RE)].map(m=>m[1]?word(m[1],[m[2],m[3]]):m[4]?word(m[4]):esc(m[5])).join('');
  xOpen('Lesen','<h2 class="xh es">'+esc(t.t)+'</h2><p class="xp">'+esc(t.d)+'</p><div class="btnrow rdbar">'+(TTS?'<button class="act" type="button" id="rdplay">Vorlesen</button>':'')+'<button class="act" type="button" id="rdtr" aria-pressed="false">Übersetzung</button></div>'+
    '<div class="rdtext">'+t.z.map((z,i)=>'<div class="rs" data-i="'+i+'"><p class="es">'+line(z[0])+'</p><p class="gloss" hidden>'+esc(z[1])+'</p></div>').join('')+'</div><div id="rdq"></div><div class="lwsheet" id="lws" role="dialog" aria-label="Wort nachschlagen" hidden></div>',rdList,'Texte');
  const rows=[...xEl.querySelectorAll('.rs')]; let playing=false;
  const mark=i=>rows.forEach((r,j)=>r.classList.toggle('now',j===i));
  const stop=()=>{ playing=false; mark(-1); if(TTS) speechSynthesis.cancel(); const b=$('rdplay'); if(b) b.textContent='Vorlesen'; };
  XSTOP=()=>{ playing=false; };
  const play=i=>{ if(!playing||!document.body.contains(rows[0])) return; if(i>=rows.length) return stop(); mark(i); rows[i].scrollIntoView({block:'nearest',behavior:'smooth'}); speak(lwPlain(t.z[i][0]).replace(/^—/,''),null,.85,()=>setTimeout(()=>play(i+1),250)); };
  if($('rdplay')) $('rdplay').onclick=()=>{ if(playing) return stop(); playing=true; $('rdplay').textContent='Stopp'; play(0); };
  $('rdtr').onclick=()=>{ const on=$('rdtr').getAttribute('aria-pressed')!=='true'; $('rdtr').setAttribute('aria-pressed',on); rows.forEach(r=>r.lastChild.hidden=!on); };
  const box=xEl.querySelector('.rdtext');
  box.onclick=e=>{ const w=e.target.closest('.lw'); if(w){ if(playing) stop(); lwShow(w,t); } };
  box.onkeydown=e=>{ if((e.key==='Enter'||e.key===' ')&&e.target.matches('.lw')){ e.preventDefault(); lwShow(e.target,t); } };
  rdAsk(t);
}
function lwShow(el,t){
  const i=+el.closest('.rs').dataset.i, z=t.z[i], f=el.textContent, S=$('lws');
  const g=el.dataset.l?{es:el.dataset.l,de:el.dataset.d}:lwLook(f)||{es:f.toLowerCase(),de:''}, key='w:'+g.es;
  const card=g.key||(WORD_DECKS.some(d=>d.items.some(it=>it[1]===g.es))?key:null), own=(SRS.my||{})[key], mine=own&&!own.x;
  xEl.querySelectorAll('.lw.on').forEach(x=>x.classList.remove('on')); el.classList.add('on');
  const deck=card&&(g.deck||(WORD_DECKS.find(d=>d.items.some(it=>it[1]===g.es))||{}).name);
  S.innerHTML='<div class="lwtop"><div><b class="es">'+esc(g.es)+'</b><span>'+(g.de?esc(g.de):'nicht im Wörterbuch der App')+'</span>'+(norm(f)!==norm(g.es.replace(/^(el|la|los|las) /,''))?'<small>im Text: '+esc(f)+'</small>':'')+'</div><button type="button" class="lwx" aria-label="Schließen">×</button></div>'+
    '<p class="gloss">'+esc(z[1])+'</p><div class="btnrow">'+(TTS?'<button class="act" type="button" data-a="w">Wort</button><button class="act" type="button" data-a="s">Satz</button>':'')+
    (g.small||!g.de||card?'':'<button class="act pri" type="button" data-a="add">'+(mine?'Karte entfernen':'Als Karte übernehmen')+'</button>')+'</div>'+(card?'<p class="shint">Schon in deinen Karten: '+esc(deck)+'.</p>':'');
  S.hidden=false;
  { const d=el.getBoundingClientRect().bottom+14-S.getBoundingClientRect().top; if(d>0) scrollBy({top:d,behavior:'smooth'}); }      // das Wort nicht verdecken
  S.onclick=e=>{ const b=e.target.closest('button'); if(!b) return;
    if(b.classList.contains('lwx')){ S.hidden=true; el.classList.remove('on'); el.focus({preventScroll:true}); return; }
    if(b.dataset.a==='w') speak(g.es,S.querySelector('.es')); else if(b.dataset.a==='s') speak(lwPlain(z[0]).replace(/^—/,''));
    else { const M=SRS.my=SRS.my||{}, marked=[...el.parentNode.childNodes].map(n=>n===el?'['+f+']':n.textContent).join('').replace(/^—/,'');
      M[key]=mine?{...own,x:1,u:Date.now()}:{es:g.es,de:g.de,s:marked,t:z[1],u:Date.now()};
      saveQ(); scheduleSync(); lwShow(el,t); if(!mine) S.insertAdjacentHTML('beforeend','<p class="shint" role="status">Kommt als neue Karte in deine nächste Runde.</p>'); } };
}
function rdAsk(t){                        // Verständnisfragen; danach gilt der Text als gelesen
  let i=0, ok=0; const Q=$('rdq');
  const next=()=>{
    if(i>=t.f.length){ const D=SRS.rd=SRS.rd||{}; D[t.id]=today(); saveQ(); scheduleSync();
      const L=LESE.filter(x=>x.lv===t.lv), n=L[(L.indexOf(t)+1)%L.length];
      Q.innerHTML='<div class="sumcard"><div class="sumbig">'+ok+'<span> / '+t.f.length+'</span></div><div class="sumtxt">Fragen beim ersten Versuch richtig</div></div><div class="stack">'+(n!==t?'<button class="act pri" type="button" id="rdn">Nächster Text</button>':'')+'<button class="act" type="button" id="rdl">Alle Texte</button></div>';
      if($('rdn')) $('rdn').onclick=()=>rdOpen(n); $('rdl').onclick=rdList; return; }
    const f=t.f[i]; let first=true;
    Q.innerHTML='<h3 class="th">Verstanden?</h3><p class="rdf">'+esc(f[0])+'</p><div class="tqo"></div>';
    shuffle(f[1].map((o,k)=>({o,k}))).forEach(o=>{ const b=document.createElement('button'); b.type='button'; b.className='act'; b.textContent=o.o; b.dataset.i=o.k;
      b.onclick=()=>{ b.disabled=true; if(o.k){ b.classList.add('wrong'); first=false; return; }
        b.classList.add('good'); if(first) ok++; Q.querySelectorAll('.tqo button').forEach(x=>x.disabled=true); Q.insertAdjacentHTML('beforeend','<div class="turn"><button class="act pri" type="button" id="rdw">Weiter</button></div>'); $('rdw').onclick=()=>{ i++; next(); }; };
      Q.querySelector('.tqo').appendChild(b); });
  };
  next();
}

/* ---------- Umschreiben zu zweit ---------- */
const TB_SEC=60, TB_ROUNDS=3;
function tbNames(){ const n=PROFILES.map(p=>p.name).filter(Boolean); return n.length>1?n.slice(0,2):['Person 1','Person 2']; }
function tbHome(){
  xOpen('Umschreiben','<h2 class="xh">Umschreiben zu zweit</h2><p class="xp">Einer hält das Handy und erklärt das Wort auf Spanisch, der andere rät. Verboten sind das Wort selbst und die drei Wörter darunter. Jeder ist '+TB_ROUNDS+'-mal dran, je '+TB_SEC+' Sekunden.</p>'+pxSeg()+
    '<details class="sphelp"><summary>Sätze zum Umschreiben</summary><div class="body">'+[['Es una cosa para …','Das ist ein Ding zum …'],['Es una persona que …','Das ist jemand, der …'],['Es un lugar donde …','Das ist ein Ort, wo …'],['Es lo contrario de …','Das ist das Gegenteil von …'],['Se usa cuando …','Man benutzt es, wenn …'],['Casi, pero más grande.','Fast, aber größer.']].map(h=>'<p><span class="es">'+h[0]+'</span> <span class="gloss">'+h[1]+'</span></p>').join('')+'</div></details>'+
    '<div class="turn"><button class="act pri" type="button" id="tbgo">Spiel starten</button></div>');
  pxSegOn(tbHome); $('tbgo').onclick=()=>tbGame(pxLevel());
}
function tbGame(lv){
  const N=tbNames(), score=[0,0], pool=shuffle(TABU.filter(w=>w[0]===lv)); let k=0, turn=0;
  const word=()=>{ if(k&&k%pool.length===0) shuffle(pool); return pool[k++%pool.length]; };
  const pts=()=>'<div class="tbscore"><span>'+esc(N[0])+' <b>'+score[0]+'</b></span><span>'+esc(N[1])+' <b>'+score[1]+'</b></span></div>';
  function ready(){
    if(turn>=TB_ROUNDS*2) return end(); const w=turn%2;
    xOpen('Umschreiben','<p class="xp">Durchgang '+(turn+1)+' von '+TB_ROUNDS*2+'</p>'+pts()+'<div class="tbready"><b>'+esc(N[w])+' erklärt</b><p>'+esc(N[1-w])+' rät und schaut nicht aufs Handy.</p></div><div class="turn"><button class="act pri" type="button" id="tbr">Los</button></div>',tbHome,'Beenden');
    $('tbr').onclick=()=>play(w); }
  function play(w){
    const t0=Date.now(); let iv=0, cur=null, got=0; const seen=[];
    xOpen('Umschreiben','<div class="tbclock"><b id="tbs" role="timer">'+mmss(TB_SEC)+'</b><span id="tbn">0 erraten</span></div><div class="tbcard" id="tbc"></div><div class="btnrow tbbtn"><button class="act" type="button" id="tbskip">Überspringen</button><button class="act pri" type="button" id="tbok">Erraten</button></div>',tbHome,'Beenden');
    XSTOP=()=>clearInterval(iv);
    const show=()=>{ cur=word(); $('tbc').innerHTML='<b class="es">'+esc(cur[1])+'</b><span class="gloss">'+esc(cur[2])+'</span><ul>'+cur[3].map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'; };
    const step=ok=>{ seen.push([cur,ok]); if(ok){ got++; $('tbn').textContent=got+' erraten'; } show(); };
    $('tbok').onclick=()=>step(true); $('tbskip').onclick=()=>step(false); show();
    iv=setInterval(()=>{ const s=$('tbs'); if(!s) return clearInterval(iv); const left=Math.max(0,TB_SEC-Math.floor((Date.now()-t0)/1000)); s.textContent=mmss(left); s.classList.toggle('low',left<=10); if(!left){ clearInterval(iv); over(); } },250);
    function over(){ score[w]+=got; turn++;       // Punkte zählen für den, der erklärt hat
      xOpen('Umschreiben','<h2 class="xh">Zeit!</h2>'+pts()+'<ul class="sumlist tblist">'+seen.map(([c,ok])=>'<li class="'+(ok?'ok':'')+'"><span class="es">'+esc(c[1])+'</span> <span class="gloss">'+esc(c[2])+'</span></li>').join('')+(seen.length?'':'<li>Diesmal kein Wort geschafft.</li>')+'</ul><div class="turn"><button class="act pri" type="button" id="tbn2">Weiter</button></div>',tbHome,'Beenden');
      $('tbn2').disabled=true; setTimeout(()=>{ if($('tbn2')) $('tbn2').disabled=false; },900); $('tbn2').onclick=ready; }   // letzter Tipp auf „Erraten“ soll nicht weiterschalten
  }
  function end(){ const d=score[0]-score[1];
    xOpen('Umschreiben','<h2 class="xh">'+(d?esc(N[d>0?0:1])+' gewinnt':'Unentschieden')+'</h2>'+pts()+'<p class="xp">Gemeinsam habt ihr '+(score[0]+score[1])+' Wörter erklärt.</p><div class="stack"><button class="act pri" type="button" id="tbag">Noch ein Spiel</button><button class="act" type="button" id="tbho">Andere Stufe</button></div>',xClose,'Themen');
    $('tbag').onclick=()=>tbGame(lv); $('tbho').onclick=tbHome; }
  ready();
}

/* Subjuntivo Imperfecto unter den Verbtabellen: aus denselben Karten wie im Trainer */
document.querySelectorAll('#ref details.verb').forEach(d=>{ const c=vtAll().find(x=>x.verb===d.dataset.t&&x.form==='simp'); if(!c) return;
  const p=document.createElement('p'); p.className='simpline'; p.innerHTML='<b>Subjuntivo Imperfecto</b><br>'+c.items.map(i=>'<span class="es">'+i.answers[0]+'</span>').join(' · '); d.querySelector('.body').appendChild(p); });
xRender();
