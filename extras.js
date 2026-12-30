/* ===================== Zusätzliche Übungen =====================
   Hörmodus, Merkhilfe, Szenen, Tipps üben, Reisesätze, Album. Alles je Profil wählbar (q.extras), Daten in uebungen.js.
   Hörmodus und Merkhilfe ändern in der Abfrage nur die Darstellung; app.js ruft hearWanted/hearCard/hearShow/hintHtml auf.
   Szenen und Tipps-Fragen laufen neben der Vokabelplanung: eigene Felder SRS.dlg und SRS.tq (Abgleich in mergeInto), kein q.log, kein day(), keine Serie. */
const X_DEF={hear:'off',hint:'leech',dlg:true,tipq:true,album:true,dtxt:'show',sp:true,rd:true,tabu:true,med:false,plv:'',swq:true,swn:true};
let XSTOP=null;                           // räumt den offenen Bildschirm auf (Aufnahme, Uhr), bevor ein anderer kommt
const xs=()=>({...X_DEF,...loadJ('q.extras',{})});
function setX(k,v){
  store.set('q.extras',JSON.stringify({...loadJ('q.extras',{}),[k]:v}));
  if(k==='med'){ MED=!!v; level=normLevel(level); if(!v&&VIEW.voc.sec&&/^Med ·/.test(VIEW.voc.sec)) VIEW.voc.sec=VIEW.voc.chap=null; renderPick(); return; }      // renderPick ruft xRender auf
  xRender(); }
const xEl=$('xtra');
const XI={ dlg:'<path d="M4 5h11v8H8l-4 3z"/><path d="M18 9h2v10l-3-2h-6v-1"/>', tipq:'<path d="M9 18h6M10 21h4"/><path d="M8 15a6 6 0 1 1 8 0z"/>',
  trip:'<path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>', album:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="m4 16 5-5 4 4 2-2 5 5"/><circle cx="15" cy="9" r="1.4"/>',
  sp:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4M9 21h6"/>', rd:'<path d="M12 6.5C10 5 7 4.500 4 5v13c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V5c-3-.5-6 0-8 1.500zM12 6.500V19.500"/>',
  tabu:'<circle cx="8" cy="8" r="3"/><path d="M2.500 19c0-3.500 2.500-5.500 5.500-5.500s5.500 2 5.500 5.500"/><path d="M14 4h7v6h-3l-2.500 2V10H14z"/>',
  play:'<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>' };
const xIcon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+XI[k]+'</svg>';
const xPlain=h=>{ const d=document.createElement('div'); d.innerHTML=h; return d.textContent; };

/* ---------- Startseite und Einstellungen ---------- */
const X_ROW=[['sp','Sprechen',()=>{ spShift=0; spOpen(); }],['dlg','Szenen',()=>dlgList()],['rd','Lesen',()=>rdList()],['tabu','Umschreiben',()=>tbHome()],['tipq','Tipps üben',()=>tqList()],['album','Album',()=>albumOpen()]];
const X_HINT={
  hear:{off:'Aus: Karten werden nur gelesen.',
    rare:'Etwa jede vierte begonnene Karte kommt als Hörkarte: Du hörst das Spanische, der Text bleibt verdeckt, und du sagst, was es heißt.',
    often:'Etwa jede zweite begonnene Karte kommt als Hörkarte: Du hörst das Spanische, der Text bleibt verdeckt, und du sagst, was es heißt.',
    all:'Alle begonnenen Karten kommen als Hörkarte. Gut unterwegs mit Kopfhörern; selbst bilden übst du dabei nicht.'},
  hint:{off:'Aus: keine Merkhilfe.',leech:'Bei Problemkarten erscheint nach dem Aufdecken eine Merkhilfe: ein Bild, ein passendes Kapitel oder ein leicht zu verwechselndes Wort.',
    miss:'Merkhilfe bei Problemkarten und bei jeder Karte, die du in der Runde falsch hattest.'}};
function xRender(){
  const S=xs(), row=$('xrow'); if(!row) return;
  const on=X_ROW.filter(r=>S[r[0]]);
  row.hidden=!on.length; row.innerHTML=''; row.classList.toggle('two',on.length>3);
  on.forEach(r=>{ const b=document.createElement('button'); b.type='button'; b.innerHTML=xIcon(r[0])+'<span>'+r[1]+'</span>'; b.dataset.x=r[0]; b.onclick=r[2]; row.appendChild(b); });
  document.querySelectorAll('.seg[data-xk] button').forEach(b=>b.setAttribute('aria-pressed',S[b.parentNode.dataset.xk]===b.dataset.v));
  document.querySelectorAll('input[data-xk]').forEach(i=>i.checked=!!S[i.dataset.xk]);
  $('hearHint').textContent=(TTS?'':'Dieser Browser hat keine Sprachausgabe. ')+X_HINT.hear[S.hear]+(S.hear==='off'?'':' Neue Karten zeigen beim ersten Mal immer den Text. Im Modus „Im Satz“ hörst du den ganzen Satz.')+' Gilt nur für dieses Profil.';
  $('hintHint').textContent=X_HINT.hint[S.hint]+' Gilt nur für dieses Profil.';
  document.querySelectorAll('.tqlink').forEach(b=>b.hidden=!S.tipq);
}
document.querySelectorAll('.seg[data-xk] button').forEach(b=>b.onclick=()=>setX(b.parentNode.dataset.xk,b.dataset.v));
document.querySelectorAll('input[data-xk]').forEach(i=>i.onchange=()=>setX(i.dataset.xk,i.checked));

/* Gerüst für die eigenen Bildschirme: Kopf mit Zurück, darunter der Inhalt */
function xStop(){ const f=XSTOP; XSTOP=null; if(f) f(); }
function xOpen(title,html,back,label){
  xStop(); if(TTS) speechSynthesis.cancel();
  xEl.innerHTML='<div class="playtop"><button class="back" type="button">'+(label||'Themen')+'</button><div class="pdeck">'+title+'</div></div>'+html;
  xEl.querySelector('.back').onclick=()=>{ if(TTS) speechSynthesis.cancel(); (back||xClose)(); };
  show('xtra');
}
function xClose(){ xStop(); xEl.innerHTML=''; renderPick(); show('pick'); }
/* Kapitel im Tab Grammatik öffnen */
function openTip(title){
  qEl.value=''; document.querySelector('nav [data-tab=gram]').click();
  const d=[...document.querySelectorAll('#ref details.gram')].find(x=>x.dataset.t===title); if(!d) return;
  VIEW.gram.y=[0,0]; goTo(d.dataset.sec,title);
}

/* ---------- 1. Hörmodus ---------- */
const HEAR_N={rare:4,often:2,all:1};
function hearWanted(c,x){                 // pro Karte und Tag fest, wie chooseDir; neue Karten nie
  const m=xs().hear; if(!TTS || !HEAR_N[m] || !(x.b>0)) return false;
  return hashStr(c.key+'|hear|'+today())%HEAR_N[m]===0;
}
function hearCard(){                      // nach dem normalen Aufbau (Richtung → DE): spanischen Text verdecken und vorlesen
  const p=$('qprompt'); R.hearP={h:p.innerHTML,c:p.className};
  p.className='qprompt hearp';
  p.innerHTML='<button type="button" class="hearbig" aria-label="Noch einmal anhören">'+xIcon('play')+'</button><div class="hearbtns"><button type="button" data-h="slow">Langsam</button><button type="button" data-h="text">Text zeigen</button></div>';
  $('qchip').textContent='Hören';
  p.onclick=e=>{ const b=e.target.closest('button'); if(!b || !R.hearP) return; e.stopPropagation();
    if(b.dataset.h==='text') hearShow(); else speak(R.say,p.querySelector('.hearbig'),b.dataset.h==='slow'?.6:.9); };
  speak(R.say,p.querySelector('.hearbig'));
}
function hearShow(){ if(!R.hearP) return; const p=$('qprompt'); p.innerHTML=R.hearP.h; p.className=R.hearP.c; R.hearP=null; }

/* ---------- 4. Merkhilfe ---------- */
function editDist(a,b,max){               // Levenshtein mit Abbruch
  if(Math.abs(a.length-b.length)>max) return max+1;
  let p=Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){ const q=[i]; let lo=i;
    for(let j=1;j<=b.length;j++){ q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1)); lo=Math.min(lo,q[j]); }
    if(lo>max) return max+1; p=q; }
  return p[b.length];
}
function lookalikes(c){                   // ähnlich geschriebene Wortkarten mit anderer Bedeutung
  const es=c.it[1], a=fold(es); if(!c.key.startsWith('w:') || a.length<4 || /[\/,]/.test(es)) return [];
  const max=a.length>=7?2:1, seen=new Set([c.key]);
  return WORD_DECKS.flatMap(cardsRaw).filter(o=>!seen.has(o.key)&&seen.add(o.key)).map(o=>{ const b=fold(o.it[1]);
      return {o,d:/[\/,]/.test(o.it[1])||b.length<4||o.it[0]===c.it[0]?99:editDist(a,b,max)}; })
    .filter(x=>x.d<=max).sort((x,y)=>x.d-y.d).slice(0,2).map(x=>x.o);
}
function hintFor(c){                      // {h: HTML, t: Kapitel oder ''} oder null
  const es=c.it[1], L=TIPLINK.find(l=>l[0].test(es)); if(L) return {h:L[1],t:L[2]};
  const S=lookalikes(c); if(S.length) return {h:'Leicht zu verwechseln mit '+S.map(o=>'<b>'+esc(o.it[1])+'</b> ('+esc(o.it[0])+')').join(' und ')+'.',t:''};
  const E=EXD[c.key]; if(E&&E.length&&exMode==='word') return {h:'Merk dir das Wort im Satz: <span class="es">'+exHtml(E[0][0])+'</span> '+exHtml(E[0][1]),t:''};
  return null;
}
function hintShow(c,x){                   // nach dem Aufdecken
  const el=$('qhint'), m=xs().hint; el.hidden=true; el.innerHTML='';
  if(m==='off' || !(isLeech(x) || (m==='miss' && c.redo))) return;
  const H=hintFor(c); if(!H) return;
  el.innerHTML='<span class="tag">Merkhilfe</span>'+H.h+(H.t?' <button type="button">Mehr dazu</button>':''); el.hidden=false;
  if(H.t) el.querySelector('button').onclick=e=>{ e.stopPropagation(); openTip(H.t); };
}

/* ---------- 2. Szenen ---------- */
function dlgList(){
  const S=xs(), D=SRS.dlg||{};
  xOpen('Szenen','<h2 class="xh">Szenen durchspielen</h2><p class="xp">Die App spielt dein Gegenüber. Antworte laut, dann vergleich mit der Musterlösung.</p>'+
    (TTS?'<div class="setrow"><span class="seglabel">Dein Gegenüber</span><div class="seg" id="dtxt"><button data-v="show">Text zeigen</button><button data-v="hear">Erst hören</button></div></div>':'')+'<div id="xl"></div>');
  const L=xEl.querySelector('#xl');
  let g0='';
  DIALOGE.filter(d=>MED||d.g!=='Klinik').forEach(d=>{ const g=d.g||'Unterwegs'; if(g!==g0){ g0=g; const h=document.createElement('h3'); h.className='th'; h.textContent=g; L.appendChild(h); }
    const r=D[d.id], n=d.z.filter(z=>z[0]==='u').length, b=document.createElement('button'); b.className='deck'; b.dataset.d=d.id;
    b.innerHTML='<div class="drow"><span class="dname">'+d.t+'</span><span class="duebadge none">'+(r?(r.b>=n?'✓ ':'')+r.b+' / '+n:'')+'</span></div><div class="dmeta">'+d.s+' · '+n+' Antworten</div>';
    b.onclick=()=>dlgStart(d); L.appendChild(b); });
  xEl.querySelectorAll('#dtxt button').forEach(b=>{ b.setAttribute('aria-pressed',S.dtxt===b.dataset.v); b.onclick=()=>{ setX('dtxt',b.dataset.v); dlgList(); }; });
}
function dlgStart(d){
  const hear=TTS&&xs().dtxt==='hear', n=d.z.filter(z=>z[0]==='u').length; let i=0, ok=0; const miss=[];
  xOpen(d.t,'<div class="chat" id="chat" aria-live="polite"></div><div class="turn" id="turn"></div>',dlgList,'Szenen');
  const chat=$('chat'), turn=$('turn');
  const down=()=>requestAnimationFrame(()=>scrollTo({top:document.body.scrollHeight,behavior:'smooth'}));
  const bubble=(who,es,de,extra)=>{ const b=document.createElement('div'); b.className='bub '+who;
    b.innerHTML='<div class="bes"><span class="es">'+esc(es)+'</span></div>'+(de?'<div class="bde" hidden>'+esc(de)+'</div>':'')+(extra||'')+
      '<div class="bact">'+(TTS?'<button type="button" data-a="say">Anhören</button>':'')+(who==='t'&&hear?'<button type="button" data-a="txt">Text</button>':'')+(de?'<button type="button" data-a="de">Übersetzung</button>':'')+'</div>';
    if(who==='t'&&hear) b.querySelector('.bes').hidden=true;
    b.onclick=e=>{ const a=e.target.closest('button'); if(!a) return;
      if(a.dataset.a==='say') speak(es,b.querySelector('.es')); else { const x=b.querySelector(a.dataset.a==='de'?'.bde':'.bes'); x.hidden=!x.hidden; } };
    chat.appendChild(b); return b; };
  function step(){
    if(i>=d.z.length) return end();
    const z=d.z[i++];
    if(z[0]==='t'){ const b=bubble('t',z[1],z[2]); speak(z[1],b.querySelector('.es'));
      if(i<d.z.length && d.z[i][0]==='u') step(); else if(i<d.z.length) step(); else { turn.innerHTML='<button class="act pri" type="button">Szene abschließen</button>'; turn.firstChild.onclick=end; down(); }
      return; }
    turn.innerHTML='<div class="task"><span class="tag">Du bist dran</span>'+esc(z[1])+'</div><button class="act pri" type="button" id="dsol">Lösung zeigen</button>'; down();
    $('dsol').onclick=()=>{
      const b=bubble('u',z[2],'','<div class="balt">'+esc(z[1])+'</div>'+(z[3]&&z[3].length?'<div class="balt">Auch gut: '+z[3].map(esc).join(' · ')+'</div>':'')); speak(z[2],b.querySelector('.es'));
      turn.innerHTML='<div class="btnrow"><button class="act warn" type="button" id="dno">Noch nicht</button><button class="act pri" type="button" id="dok">Konnte ich</button></div>'; down();
      $('dok').onclick=()=>{ ok++; b.classList.add('ok'); step(); };
      $('dno').onclick=()=>{ miss.push(z); b.classList.add('no'); step(); };
    };
  }
  function end(){
    const D=SRS.dlg=SRS.dlg||{}, o=D[d.id]||{b:0,c:0}; D[d.id]={b:Math.max(o.b,ok),c:o.c+1}; saveQ(); scheduleSync();
    turn.innerHTML='<div class="sumcard"><div class="sumbig">'+ok+'<span> / '+n+'</span></div><div class="sumtxt">'+(ok===n?'Die ganze Szene geschafft. ¡Qué bien!':'Antworten, die du schon konntest')+'</div>'+
      (miss.length?'<ul class="sumlist">'+miss.map(z=>'<li><span class="es">'+esc(z[2])+'</span><br><span class="gloss">'+esc(z[1])+'</span></li>').join('')+'</ul>':'')+'</div>'+
      '<div class="stack"><button class="act pri" type="button" id="dre">Noch einmal</button><button class="act" type="button" id="dli">Andere Szene</button></div>';
    $('dre').onclick=()=>dlgStart(d); $('dli').onclick=dlgList; down();
  }
  step();
}

/* ---------- 3. Tipps üben ---------- */
const TQ_IV=[0,1,3,7,16,35], TQ_N=8;       // Kästen: Tage bis zur nächsten Abfrage
const TQ=TIPQ.flatMap(c=>c.q.map(q=>({t:c.t,q,id:hashStr(c.t+q[0]).toString(36)})));
const tqSt=x=>(SRS.tq||{})[x.id];
const tqDue=x=>{ const s=tqSt(x); return s?s[1]+TQ_IV[s[0]]:null; };
function tqPick(){                        // fällige zuerst, dann neue, dann die am längsten zurückliegenden
  const t=today(), r=x=>{ const d=tqDue(x); return d===null?1:d<=t?0:2; };
  return shuffle(TQ.slice()).sort((a,b)=>r(a)-r(b)||(tqDue(a)||0)-(tqDue(b)||0)).slice(0,TQ_N);
}
const tqSafe=L=>L.filter(x=>{ const s=tqSt(x); return s&&s[0]>=3; }).length;
function tqList(){
  const t=today(), due=TQ.filter(x=>{ const d=tqDue(x); return d!==null&&d<=t; }).length;
  xOpen('Tipps üben','<h2 class="xh">Tipps üben</h2><p class="xp">Kurze Fragen zu den Kapiteln aus „Tipps &amp; Tricks“ und „Frei sprechen“, nach jeder Antwort mit Begründung.</p>'+
    '<button class="today" type="button" id="tqmix"><b>Gemischte Runde</b><span>'+TQ_N+' Fragen'+(due?' · '+due+' zur Wiederholung fällig':'')+'</span></button><div id="xl"></div>');
  $('tqmix').onclick=()=>tqRun(tqPick(),'Gemischte Runde',()=>tqPick());
  const lvOf=c=>Object.keys(TIPLV).find(k=>TIPLV[k].includes(c.t))||'a2';
  LEVELS.forEach(lv=>TIPQ.filter(c=>lvOf(c)===lv.id).forEach((c,i)=>{ if(!i) $('xl').appendChild(lvHead(lv.id));
    const L=TQ.filter(x=>x.t===c.t), n=tqSafe(L), sn=L.filter(tqSt).length, b=document.createElement('button'); b.className='deck'; b.dataset.t=c.t;
    b.innerHTML='<div class="drow"><span class="dname">'+c.t+'</span><span class="duebadge none">'+(n===L.length?'✓':'')+'</span></div><div class="dmeta">'+L.length+' Fragen'+(sn?' · '+n+' sicher':'')+'</div>';
    b.onclick=()=>tqChapter(c.t); $('xl').appendChild(b); }));
}
function tqChapter(t){ const L=()=>shuffle(TQ.filter(x=>x.t===t)); tqRun(L(),t,L); }
function tqRun(list,name,again){
  const Q=list.map(x=>({x,redo:false})), total=list.length, miss=[]; let first=0;
  function next(){
    if(!Q.length) return end();
    const {x,redo}=Q[0], q=x.q, opts=shuffle(q[2].map((o,i)=>({o,i}))), gap=q[0].includes('___');
    xOpen(name,'<div class="qtop"><div class="track"><div class="fill" style="width:'+Math.round((total-Q.filter(y=>!y.redo).length)/total*100)+'%"></div></div><div class="qcount">'+(redo?'Wiederholung':(total-Q.filter(y=>!y.redo).length+1)+' / '+total)+'</div></div>'+
      '<div class="qcard tqcard"><div class="tqs">'+esc(q[0]).replace('___','<span class="gap" aria-label="Lücke">&nbsp;</span>')+'</div><div class="tqd">'+esc(q[1])+'</div><div class="tqo"></div><div class="tqw" role="status" hidden></div></div><div class="turn"></div>',tqList,'Kapitel');
    const O=xEl.querySelector('.tqo');
    opts.forEach(o=>{ const b=document.createElement('button'); b.type='button'; b.className='act'; b.textContent=o.o; b.dataset.i=o.i; b.onclick=()=>pick(o,b); O.appendChild(b); });
    function pick(o,b){
      const right=o.i===0; Q.shift();
      O.querySelectorAll('button').forEach(z=>{ z.disabled=true; if(z.dataset.i==='0') z.classList.add('good'); }); if(!right) b.classList.add('wrong');
      if(!redo){ const S=SRS.tq=SRS.tq||{}, s=S[x.id]; S[x.id]=[right?Math.min(5,(s?s[0]:0)+(s&&s[1]===today()?0:1)):0,today()]; saveQ(); if(right) first++; else miss.push(x); }
      if(!right) Q.push({x,redo:true});
      if(gap){ xEl.querySelector('.tqs').innerHTML=esc(q[0]).replace('___','<mark>'+esc(q[2][0])+'</mark>');
        if(!/[«→]/.test(q[0])) speak(q[0].replace('___',q[2][0]).replace(/\(.*?\)/g,''),xEl.querySelector('.tqs')); }
      const w=xEl.querySelector('.tqw'); w.innerHTML='<b class="'+(right?'okc':'badc')+'">'+(right?'Richtig.':'Nicht ganz.')+'</b> '+q[3]; w.hidden=false;
      const T=xEl.querySelector('.turn'); T.innerHTML='<button class="act pri" type="button" id="tqn">Weiter</button><button class="skipbtn" type="button" id="tqk">Zum Kapitel</button>';
      $('tqn').onclick=next; $('tqk').onclick=()=>openTip(x.t); $('tqn').scrollIntoView({block:'nearest'});
    }
  }
  function end(){
    scheduleSync();
    xOpen(name,'<div class="sumcard"><div class="sumbig">'+first+'<span> / '+total+'</span></div><div class="sumtxt">beim ersten Versuch richtig</div>'+
      (miss.length?'<ul class="sumlist">'+miss.map(x=>'<li><span class="es">'+esc(x.q[0].replace('___',x.q[2][0]))+'</span><br><span class="gloss">'+x.q[3]+'</span></li>').join('')+'</ul>':'')+'</div>'+
      '<div class="stack"><button class="act pri" type="button" id="tqr">Nächste Runde</button><button class="act" type="button" id="tql">Kapitel wählen</button></div>',tqList,'Kapitel');
    $('tqr').onclick=()=>tqRun(again(),name,again); $('tql').onclick=tqList;
  }
  next();
}
/* „Dazu üben“ am Ende jedes Tipps-Kapitels */
document.querySelectorAll('#ref details.gram').forEach(d=>{ const t=d.dataset.t; if(!TIPQ.some(c=>c.t===t)) return;
  const b=document.createElement('button'); b.type='button'; b.className='act tqlink'; b.textContent='Dazu üben ('+TIPQ.find(c=>c.t===t).q.length+' Fragen)';
  b.onclick=()=>{ document.querySelector('nav [data-tab=quiz]').click(); tqChapter(t); }; d.querySelector('.body').appendChild(b); });

/* ---------- 5. Reisesätze ----------
   Nachschlagen, keine Übung: Knopf #tripBtn im Tab Wortschatz (sichtbar über renderJump), eigene Ebene über der Seite. */
const STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/></svg>';
function tripOpen(){
  const all=REISE.flatMap(g=>g.s), fav=loadJ('q.trip',[]).filter(k=>all.some(s=>s[0]===k));
  const li=s=>'<li><button type="button" class="trow" data-s="'+esc(s[0])+'"><span class="es">'+esc(s[0])+'</span><span class="gloss">'+esc(s[1])+'</span></button><button type="button" class="star" data-f="'+esc(s[0])+'" aria-pressed="'+fav.includes(s[0])+'" aria-label="Merken: '+esc(s[0])+'">'+STAR+'</button></li>';
  const grp=(t,L,al)=>'<h3 class="th'+(al?' al':'')+'">'+t+'</h3><ul class="trip">'+L.map(li).join('')+'</ul>';
  let o=document.querySelector('.tripl'); const y=o?o.scrollTop:0, was=!!o;
  if(!o){ o=document.createElement('div'); o.className='tripl'; o.setAttribute('role','dialog'); o.setAttribute('aria-label','Reisesätze'); document.body.appendChild(o); document.documentElement.classList.add('noscroll'); }
  o.innerHTML='<div class="wrap"><div class="playtop"><button class="back" type="button">Wortschatz</button></div><h2 class="xh">Reisesätze</h2><p class="xp">Antippen zeigt den Satz groß zum Vorzeigen und liest ihn vor. Der Stern holt ihn nach oben. Geht auch ohne Internet.</p>'+
    grp(REISE[0].t,REISE[0].s,true)+(fav.length?grp('Meine Sätze',fav.map(k=>all.find(s=>s[0]===k))):'')+REISE.slice(1).map(g=>grp(g.t,g.s)).join('')+'</div>';
  o.scrollTop=y;
  const back=o.querySelector('.back'); back.onclick=()=>{ if(TTS) speechSynthesis.cancel(); o.remove(); document.documentElement.classList.remove('noscroll'); $('tripBtn').focus({preventScroll:true}); };
  if(!was) back.focus();
  o.querySelectorAll('.trow').forEach(b=>b.onclick=()=>bigOpen(all.find(s=>s[0]===b.dataset.s)));
  o.querySelectorAll('.star').forEach(b=>b.onclick=()=>{ const F=loadJ('q.trip',[]), k=b.dataset.f; store.set('q.trip',JSON.stringify(F.includes(k)?F.filter(x=>x!==k):[...F,k])); tripOpen(); [...o.querySelectorAll('.star')].find(x=>x.dataset.f===k).focus({preventScroll:true}); });
}
if($('tripBtn')){ $('tripBtn').innerHTML=xIcon('trip')+'<span><b>Reisesätze</b><small>Zum Vorzeigen und Vorlesen</small></span>'; $('tripBtn').onclick=tripOpen; }
function bigOpen(s){
  const o=document.createElement('div'); o.className='bigs'; o.setAttribute('role','dialog'); o.setAttribute('aria-label',s[0]);
  o.innerHTML='<div class="bigt"><div class="es">'+esc(s[0])+'</div><div class="gloss">'+esc(s[1])+'</div></div><div class="stack">'+
    (TTS?'<div class="btnrow"><button class="act" type="button" data-r=".9">Vorlesen</button><button class="act" type="button" data-r=".6">Langsam</button></div>':'')+'<button class="act pri" type="button">Schließen</button></div>';
  o.onclick=e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.r) speak(s[0],null,+b.dataset.r); else { if(TTS) speechSynthesis.cancel(); o.remove(); } };
  document.body.appendChild(o); o.querySelector('.pri').focus(); speak(s[0]);
}

/* ---------- 7. Album ----------
   Nichts wird gespeichert: Welche Bilder gesammelt sind, folgt aus den Lerntagen (SRS.hist) seit Einführung der Tagesbilder. */
const ALB0=Date.UTC(2026,11,28)/864e5;
function albumData(){
  const M=new Map();
  Object.keys(SRS.hist||{}).map(Number).filter(d=>d>=ALB0&&d<=today()&&SRS.hist[d]).sort((a,b)=>a-b).forEach(d=>{ const k=escenaOf(d).e.k, m=M.get(k)||{n:0}; m.n++; m.last=d; M.set(k,m); });
  return M;
}
function albumOpen(){
  const M=albumData(), best=Math.max(SRS.best||0,streak());
  xOpen('Album','<h2 class="xh">Sammelalbum</h2><p class="xp">'+M.size+' von '+ESCENAS.length+' Bildern gesammelt. Jeder Lerntag bringt sein Tagesbild.</p><div class="alb">'+
    ESCENAS.map((e,i)=>M.has(e.k)?'<button type="button" data-i="'+i+'"><span class="esc still"><span class="escpic">'+escenaSvg(e)+'</span></span><b class="es">'+e.es+'</b></button>'
      :'<div class="todo"><span class="esc still"></span><b>noch offen</b></div>').join('')+'</div>'+
    '<h3 class="th">Meilensteine</h3><div class="miles">'+Object.keys(MILESTONES).map(Number).map(n=>'<div class="'+(best>=n?'on':'')+'">'+ruedaSvg(8,8,{classes:RUEDA_BUNT,label:n+' Tage in Folge'+(best>=n?', erreicht':', noch offen')})+'<span>'+n+'</span></div>').join('')+'</div>'+
    '<p class="shint">Tage in Folge, längste Serie bisher: '+best+'.</p>');
  xEl.querySelectorAll('.alb button').forEach(b=>b.onclick=()=>albumShow(+b.dataset.i));
}
function albumShow(i){
  const e=ESCENAS[i], m=albumData().get(e.k);
  xOpen('Album','<div class="albbig"><div class="esc d'+i%3+'" style="--n:4"><div class="escpic">'+escenaSvg(e)+'</div></div></div><div class="fcap"><p><b class="es">'+e.es+'</b> <span class="gloss">'+e.de+'</span></p><p><span class="es">'+e.s+'</span> <span class="gloss">'+e.sd+'</span></p></div>'+
    '<p class="shint" style="text-align:center">'+(m.n===1?'Einmal gesammelt, am ':m.n+'-mal gesammelt, zuletzt am ')+fmtDay(m.last)+'.</p>',albumOpen,'Album');
  xEl.querySelector('.fcap').onclick=ev=>{ const s=ev.target.closest('.es'); if(s) speak(s.textContent,s); };
  speak(e.es);
}
xRender();
