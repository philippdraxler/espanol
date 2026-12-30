/* ===================== Wischgesten =====================
   Rechts = zurück bzw. Saß, links = weiter bzw. Nochmal. Eine Geste drückt immer nur einen vorhandenen Knopf (oder goTo zum nächsten Kapitel),
   eigene Logik für Planung oder Navigation gibt es hier nicht. Schalter je Profil in q.extras: swq (Karten bewerten), swn (blättern und zurück).
   Ausgelöst wird erst beim Loslassen und nur über der Schwelle: Zurückziehen bricht ab. */
const SW_LOCK=12;                                            // ab so vielen px steht fest: waagerecht oder senkrecht
const swMin=()=>Math.min(110,innerWidth*.26);                // Schwelle zum Auslösen
const SW_KEEP='.tqcard,.tbready,.tbclock,.spclock,.spaudio,.chat';   // laufende Übung, Aufnahme: Zurück nur über den Knopf
const swCalm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const swBadge=document.createElement('div'); swBadge.id='swb'; swBadge.hidden=true; swBadge.setAttribute('aria-hidden','true'); document.body.appendChild(swBadge);

const swBtn=(b,label,o)=>b&&!b.disabled&&b.getClientRects().length?{label:label||b.textContent.trim(),btn:b,run:()=>b.click(),...o}:null;
/* Was bedeutet Wischen hier? → {el: bewegtes Element, r: Aktion nach rechts, l: Aktion nach links} oder null */
function swActs(target){
  if(target.closest('nav,.bigs,#flame,.upd,input,textarea,select,audio')) return null;
  const S=xs(), trip=document.querySelector('.tripl');
  if(trip) return S.swn&&trip.contains(target)?{el:trip.firstChild,r:swBtn(trip.querySelector('.back'))}:null;
  if(VIEW[tab]){
    const V=VIEW[tab]; if(!S.swn || !V.sec || searching()) return null;
    const n=V.chap&&swNext(V);
    return {el:ref,r:swBtn(secBar.firstChild),l:n?{label:n,run:()=>{ if(TTS) speechSynthesis.cancel(); goTo(V.sec,n); }}:null};
  }
  if(tab==='vt') return S.swn?{el:vtEl().firstChild,l:swBtn(document.getElementById('vtnext'))}:null;
  if(tab!=='quiz') return null;
  if(!$('play').hidden) return S.swq&&!$('rowJudge').hidden?{el:$('card'),full:true,r:swBtn($('got'),'Saß',{cls:'ok'}),l:swBtn($('again'),'Nochmal',{cls:'bad'})}:null;
  if(!S.swn) return null;
  if(!$('empty').hidden) return {el:$('empty'),r:swBtn($('back2'))};
  if(!xEl.hidden) return {el:xEl,r:xEl.querySelector(SW_KEEP)?null:swBtn(xEl.querySelector('.back')),l:swBtn($('tqn'))};
  return null;
}
function swNext(V){                                          // nächstes Kapitel im selben Bereich
  const L=[...document.querySelectorAll('#ref > details.'+tab)].filter(d=>d.dataset.sec===V.sec), i=L.findIndex(d=>d.dataset.t===V.chap);
  return i>=0&&L[i+1]?L[i+1].dataset.t:null;
}
function swScrolls(n){                                       // breite Tabellen und Leisten behalten ihr eigenes Verschieben
  for(;n&&n!==document.body;n=n.parentElement) if(n.scrollWidth>n.clientWidth+1&&/auto|scroll/.test(getComputedStyle(n).overflowX)) return true;
  return false;
}

let SW=null;                                                 // laufende Geste {x,y,A,on,dx,act,armed}
let swBusy=false;                                            // Karte fliegt gerade hinaus
function swClear(){
  if(!SW) return;
  const {A}=SW; SW=null; swBadge.hidden=true;
  ['r','l'].forEach(k=>{ const b=A[k]&&A[k].btn; if(b) b.classList.remove('swarm'); });
  const e=A.el; e.style.transition=swCalm()?'':'transform .16s ease-out'; e.style.transform='';
  setTimeout(()=>{ if(!SW||SW.A.el!==e) e.style.transition=''; },180);
}
document.addEventListener('touchstart',e=>{
  if(e.touches.length>1){ swClear(); return; }               // zweiter Finger: Zoomen
  const p=e.touches[0], sel=getSelection();
  if(swBusy || !(e.target instanceof Element) || (sel&&!sel.isCollapsed)) return;
  if(!navigator.standalone && (p.clientX<20||p.clientX>innerWidth-20)) return;       // im Browser gehört der Rand Safari
  if(swScrolls(e.target)) return;
  const A=swActs(e.target); if(!A || !A.el || !(A.r||A.l)) return;
  SW={x:p.clientX,y:p.clientY,A,on:false,dx:0,act:null,armed:false};
},{passive:true});
document.addEventListener('touchmove',e=>{
  if(!SW) return;
  const p=e.touches[0], dx=p.clientX-SW.x, dy=p.clientY-SW.y;
  if(!SW.on){
    if(Math.abs(dx)<SW_LOCK && Math.abs(dy)<SW_LOCK) return;
    if(!e.cancelable || Math.abs(dx)<Math.abs(dy)*1.4){ SW=null; return; }           // Scrollen
    SW.on=true; SW.A.el.classList.remove('enter');
  }
  if(e.cancelable) e.preventDefault();                       // kein Scrollen, kein Klick nach dem Loslassen
  SW.dx=dx;
  const {A}=SW, act=dx>0?A.r:A.l, armed=!!act&&Math.abs(dx)>=swMin();
  ['r','l'].forEach(k=>{ const b=A[k]&&A[k].btn; if(b) b.classList.toggle('swarm',armed&&A[k]===act); });
  SW.act=act; SW.armed=armed;
  const m=!act?dx*.12:A.full?dx:dx*.45;                      // ohne Aktion nur ein kurzes Nachgeben
  A.el.style.transition='none'; A.el.style.transform=swCalm()?'':'translateX('+m.toFixed(1)+'px)'+(A.full&&act?' rotate('+(dx/40).toFixed(2)+'deg)':'');
  swBadge.hidden=!act;
  if(act){ swBadge.textContent=act.label; swBadge.className=(dx>0?'r':'l')+(act.cls?' '+act.cls:'')+(armed?' on':''); swBadge.style.opacity=Math.min(1,Math.abs(dx)/swMin()).toFixed(2); }
},{passive:false});
document.addEventListener('touchend',()=>{
  if(!SW) return;
  const {on,armed,act,A,dx}=SW;
  if(!on || !armed){ swClear(); return; }
  if(!A.full || swCalm()){ swClear(); A.el.style.transition=''; act.run(); return; }
  const c=R.queue[0], e=A.el; SW=null; swBusy=true;          // Karte hinausschieben, dann bewerten
  e.style.transition='transform .14s ease-in,opacity .14s'; e.style.transform='translateX('+(dx>0?1:-1)*innerWidth+'px)'; e.style.opacity='0';
  setTimeout(()=>{
    swBusy=false; swBadge.hidden=true; act.btn.classList.remove('swarm'); e.style.transition=e.style.transform=e.style.opacity='';
    if(R && R.queue[0]===c && !$('play').hidden && !$('rowJudge').hidden) act.run();
  },150);
});
document.addEventListener('touchcancel',swClear);
