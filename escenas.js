/* ===================== Bild des Tages =====================
   Gemalte Szenen für das Tagesziel-Fenster (maybeFlame in app.js). Reine Zeichnung, kein Zugriff auf den Lernstand.
   Jede Szene: es/de = Vokabel zum Bild, s/sd = Satz dazu, svg = Inhalt für viewBox 0 0 200 200 (rund beschnitten).
   Bewegung kommt aus den e-Klassen in style.css. Drehpunkte stehen als px im 200er-Feld (transform-box:view-box);
   transform-Attribute vermeiden, Safari setzt sie zusammen mit CSS-Animationen falsch. Farben: --e-… in style.css. */
const ESCENAS=(()=>{
const n1=v=>Math.round(v*10)/10;
const P=(d,c,o)=>'<path d="'+d+'" style="fill:var(--e-'+c+')'+(o?';opacity:'+o:'')+'"/>';
const L=(d,c,w,o)=>'<path d="'+d+'" style="fill:none;stroke:var(--e-'+c+');stroke-width:'+w+';stroke-linecap:round;stroke-linejoin:round'+(o?';opacity:'+o:'')+'"/>';
const C=(x,y,r,c,o)=>'<circle cx="'+n1(x)+'" cy="'+n1(y)+'" r="'+n1(r)+'" style="fill:var(--e-'+c+')'+(o?';opacity:'+o:'')+'"/>';
const E=(x,y,a,b,c,o)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" style="fill:var(--e-'+c+')'+(o?';opacity:'+o:'')+'"/>';
/* Gruppe mit Bewegung: Klasse, Drehpunkt, Variablen (t Dauer, a Winkel/Weg, w Wartezeit) */
const M=(k,x,y,v,inner)=>'<g class="'+k+'" style="transform-origin:'+x+'px '+y+'px;'+(v||'')+'">'+inner+'</g>';
const bg=c=>'<rect width="200" height="200" style="fill:var(--e-'+c+')"/>';
/* Blatt vom Punkt (x,y) in Richtung a (Grad, 0 = oben), Länge l, halbe Breite w */
const leaf=(x,y,a,l,w,c,rib)=>{ const t=a*Math.PI/180, X=(u,v)=>n1(x+u*Math.cos(t)+v*Math.sin(t))+' '+n1(y+u*Math.sin(t)-v*Math.cos(t));
  return P('M'+X(0,0)+'C'+X(w,l*.25)+' '+X(w,l*.7)+' '+X(0,l)+'C'+X(-w,l*.7)+' '+X(-w,l*.25)+' '+X(0,0)+'Z',c)+(rib?L('M'+X(0,l*.08)+'L'+X(0,l*.86),rib,1.2,.6):''); };
const range=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const eye=(x,y,r)=>C(x,y,r,'ink')+C(x+r*.35,y-r*.35,r*.32,'cream');
const sun=(x,y,r,c1,c2)=>C(x,y,r*1.75,c1,.25)+C(x,y,r*1.36,c1,.35)+C(x,y,r,c2||c1);
const palm=(x,y,h,c,lc,v)=>M('e-sway',x,y,v||'--t:5s;--a:2deg',L('M'+x+' '+y+'Q'+(x-8)+' '+(y-h*.5)+' '+(x+4)+' '+(y-h),c,6)+[-115,-75,-35,20,65,105].map(a=>leaf(x+4,y-h,a,40,7,lc)).join(''));
const wave=(y,c,amp,o)=>{ let d='M-60 '+y; for(let x=-60;x<260;x+=40) d+='q10 '+(-amp)+' 20 0t20 0'; return P(d+'V210H-60Z',c,o); };

return [
{k:'colibri',es:'el colibrí',de:'der Kolibri',s:'El colibrí toma néctar de la flor.',sd:'Der Kolibri trinkt Nektar aus der Blüte.',svg:
  bg('deep')+C(100,96,84,'anil')+C(100,96,58,'teal',.45)+
  leaf(196,170,-62,96,17,'selva','leaf')+leaf(10,196,35,86,17,'selva','leaf')+leaf(70,206,-12,60,13,'leaf','selva')+leaf(188,30,-118,60,13,'selva','leaf')+
  M('e-sway',176,140,'--t:4s;--a:3deg',L('M196 178Q176 150 166 108','leaf',4)+range(5,i=>leaf(164,96,-90+i*72,34,15,i%2?'coral':'pink'))+C(164,96,8,'verm')+L('M164 96Q150 92 143 93','saf',2.4)+C(142,93,2.6,'saf')+C(144,89,2,'saf'))+
  M('e-hover',90,100,'--t:2.2s;--a:5px',
    P('M70 118C52 130 40 146 28 166C46 158 58 150 70 142Z','ink')+P('M76 122C62 138 54 152 48 172C64 160 76 146 84 132Z','anil')+
    P('M96 72C112 70 118 84 110 98C104 116 88 130 68 138C64 116 72 90 96 72Z','leaf')+P('M112 84C116 98 104 118 84 130C92 114 98 100 112 84Z','cream')+
    P('M112 82C113 94 106 102 97 104C98 94 102 86 112 82Z','verm')+C(101,80,13,'leaf')+P('M90 74C95 64 110 64 114 78C106 76 98 76 90 74Z','teal')+
    L('M113 81Q128 84 142 91','ink',2.6)+eye(105,79,3)+
    M('e-flap',86,104,'--t:.16s',P('M92 98C80 72 58 46 30 34C30 60 44 92 80 112Z','teal')+P('M88 100C74 82 56 62 40 52C42 72 54 94 80 110Z','cream',.35)))},

{k:'tucan',es:'el tucán',de:'der Tukan',s:'El tucán descansa en la rama.',sd:'Der Tukan ruht sich auf dem Ast aus.',svg:
  bg('selva')+sun(118,84,46,'saf','saf')+leaf(-4,60,75,70,15,'leaf','selva')+leaf(4,16,110,80,15,'leaf','selva')+leaf(204,176,-70,84,16,'leaf','selva')+leaf(190,206,-30,70,14,'deep')+
  P('M78 146L58 196L78 196L96 150Z','ink')+P('M66 176L58 196L78 196L82 178Z','verm')+
  P('M72 156C52 122 58 74 92 58C118 50 130 74 124 98C120 128 108 152 92 162Z','ink')+
  M('e-sway',98,96,'--t:3.4s;--a:4deg',
    P('M84 72C94 54 122 56 126 78C128 100 116 118 98 118C88 108 82 90 84 72Z','saf')+P('M78 82C80 56 104 46 122 60L124 70C108 62 96 74 94 96C88 98 80 94 78 82Z','ink')+
    P('M118 62C146 46 180 58 186 92C168 82 146 86 122 88Z','leaf')+P('M122 80C146 74 168 76 186 92C166 92 146 98 122 90Z','coral')+P('M174 68C182 74 187 84 186 92C180 88 176 86 171 85Z','verm')+
    C(108,72,8,'teal')+eye(108,72,4.6)+M('e-blink',108,72,'--t:4.5s',C(108,72,8.4,'leaf')))+
  P('M68 104C58 122 64 146 84 158C94 140 90 116 68 104Z','deep')+
  L('M-4 172Q90 150 206 166','wood',12)+L('M-4 169Q90 147 206 163','sand',2,.35)+L('M88 154v10M96 154v10','teal',4)+leaf(150,160,20,34,9,'leaf','selva')+leaf(28,166,-25,30,8,'leaf','selva')},

{k:'morfo',es:'la mariposa morfo',de:'der Morphofalter',s:'Las alas de la mariposa brillan.',sd:'Die Flügel des Schmetterlings leuchten.',svg:
  bg('night')+range(9,i=>leaf(100,100,i*40+10,118,17,i%2?'deep':'selva','leaf'))+C(100,100,50,'teal',.25)+
  M('e-hover',100,100,'--t:3s;--a:7px',
    M('e-wing',100,100,'--t:1.1s',
      P('M98 96C84 58 42 40 22 54C16 80 48 108 98 104Z','ink')+P('M96 97C82 66 48 50 31 60C30 78 56 100 96 102Z','blue')+P('M94 97C82 78 62 66 48 66C54 82 72 94 94 100Z','teal')+
      P('M98 102C70 104 44 122 46 146C64 164 94 142 100 108Z','ink')+P('M96 106C74 110 54 124 55 142C70 152 90 134 97 110Z','blue')+C(68,138,4,'cream')+C(80,130,2.6,'cream')+C(32,62,2.6,'cream')+C(30,72,2.2,'cream')+
      P('M102 96C116 58 158 40 178 54C184 80 152 108 102 104Z','ink')+P('M104 97C118 66 152 50 169 60C170 78 144 100 104 102Z','blue')+P('M106 97C118 78 138 66 152 66C146 82 128 94 106 100Z','teal')+
      P('M102 102C130 104 156 122 154 146C136 164 106 142 100 108Z','ink')+P('M104 106C126 110 146 124 145 142C130 152 110 134 103 110Z','blue')+C(132,138,4,'cream')+C(120,130,2.6,'cream')+C(168,62,2.6,'cream')+C(170,72,2.2,'cream'))+
    E(100,106,4.4,22,'ink')+C(100,84,5,'ink')+L('M98 80Q92 66 82 62M102 80Q108 66 118 62','ink',1.8))},

{k:'rana',es:'la rana de ojos rojos',de:'der Rotaugenlaubfrosch',s:'La rana se despierta de noche.',sd:'Der Frosch wacht nachts auf.',svg:
  bg('night')+C(150,44,20,'cream',.9)+C(158,40,17,'night')+leaf(-10,120,40,130,24,'deep')+leaf(210,130,-50,120,22,'deep')+
  P('M-10 150C50 120 150 120 210 150V210H-10Z','selva')+L('M-6 172Q100 138 206 172','leaf',3,.7)+L('M60 150L44 196M100 146V200M140 150L156 196','leaf',2,.45)+
  M('e-breathe',100,156,'--t:2.4s',
    P('M48 156C40 128 58 104 100 104C142 104 160 128 152 156C140 168 60 168 48 156Z','leaf')+P('M54 150C56 140 62 134 70 134L66 160C58 160 54 156 54 150ZM146 150C144 140 138 134 130 134L134 160C142 160 146 156 146 150Z','blue')+L('M60 140L58 156M66 138L64 158M140 140L142 156M134 138L136 158','saf',2.4)+
    P('M74 134C82 126 118 126 126 134C124 156 112 162 100 162C88 162 76 156 74 134Z','cream'))+
  P('M52 100C52 80 74 74 100 74C126 74 148 80 148 100C148 122 126 132 100 132C74 132 52 122 52 100Z','leaf')+L('M66 112Q100 130 134 112','selva',3)+C(93,98,1.6,'selva')+C(107,98,1.6,'selva')+
  [64,136].map(x=>C(x,80,20,'leaf')+C(x,80,15.5,'verm')+C(x,80,15.5,'coral',.25)+E(x,80,3.4,12,'ink')+C(x+5,74,3,'cream')+M('e-lid',x,60,'--t:5s',C(x,80,17,'leaf')+L('M'+(x-14)+' 86Q'+x+' 96 '+(x+14)+' 86','selva',2))).join('')+
  [[60,164,-1],[140,164,1]].map(([x,y,s])=>L('M'+(x+s*2)+' '+(y-10)+'L'+x+' '+y+'M'+x+' '+y+'l'+s*14+' 4M'+x+' '+y+'l'+s*6+' 10M'+x+' '+y+'l'+-s*6+' 10','coral',5)+C(x+s*14,y+4,4.4,'coral')+C(x+s*6,y+10,4.4,'coral')+C(x-s*6,y+10,4.4,'coral')).join('')},

{k:'perezoso',es:'el perezoso',de:'das Faultier',s:'El perezoso no tiene prisa.',sd:'Das Faultier hat es nicht eilig.',svg:
  bg('leaf')+C(100,110,78,'sand',.35)+C(100,110,52,'sand',.4)+leaf(-6,40,95,84,18,'selva','leaf')+leaf(206,34,-100,84,18,'selva','leaf')+leaf(20,206,18,70,15,'selva','leaf')+leaf(186,206,-22,76,16,'selva','leaf')+
  M('e-sway',100,40,'--t:6s;--a:5deg',
    L('M72 42C62 74 64 96 78 116','wood',17)+L('M128 42C138 74 136 96 122 116','wood',17)+E(100,134,37,40,'wood')+E(100,142,22,26,'sand',.35)+
    L('M80 164C70 172 62 166 60 154M120 164C130 172 138 166 140 154','wood',14)+
    C(100,96,29,'wood')+E(100,99,22,20,'sand')+P('M80 92C84 86 94 90 95 98C92 104 80 106 77 102ZM120 92C116 86 106 90 105 98C108 104 120 106 123 102Z','bark')+eye(88,97,3.4)+eye(112,97,3.4)+
    M('e-blink',100,97,'--t:5.5s',C(88,97,4.4,'bark')+C(112,97,4.4,'bark'))+E(100,104,5,3.6,'ink')+L('M90 110Q100 119 110 110','ink',2.2))+
  L('M-6 40Q100 26 206 42','bark',13)+L('M-6 37Q100 23 206 39','sand',2,.35)+L('M66 46v-13M72 46v-14M78 45v-14M122 45v-14M128 46v-14M134 46v-13','cream',3)},

{k:'volcan',es:'el volcán',de:'der Vulkan',s:'Antes se veía la lava de noche.',sd:'Früher sah man nachts die Lava.',svg:
  bg('night')+P('M0 0H200V118H0Z','anil')+C(100,64,78,'violet',.35)+C(100,64,50,'coral',.4)+
  range(12,i=>M('e-pulse',0,0,'--t:'+(2+i%4*.7)+'s;--w:-'+i*.4+'s',C((i*53+17)%200,(i*37+9)%62,1.4,'cream')))+
  range(5,i=>M('e-smoke',100,58,'--t:6s;--w:-'+(i*1.2)+'s',C(100+(i%2?4:-3),54,11+i%3*2,'sand',.55)))+
  M('e-pulse',100,62,'--t:2.2s',C(100,62,22,'saf',.55))+
  P('M12 152L84 64Q100 58 116 64L188 152Z','bark')+P('M84 64Q100 58 116 64L188 152H118C126 120 112 90 100 72Z','ink',.35)+
  P('M84 64Q100 58 116 64L112 74Q104 68 100 78Q94 66 86 74Z','verm')+
  '<path class="e-flow" d="M100 66C94 84 108 96 98 114S108 138 102 152" style="stroke:var(--e-saf);stroke-width:5"/>'+'<path class="e-flow" d="M110 68C116 84 124 98 126 118" style="stroke:var(--e-coral);stroke-width:4"/>'+
  P('M-4 150Q30 136 60 148T130 146T204 150V174H-4Z','selva')+range(9,i=>leaf(i*25,160,(i%3-1)*14,26+i%3*7,7,'deep'))+
  P('M0 164H200V200H0Z','deep')+M('e-pulse',100,176,'--t:2.2s',L('M84 172h32M78 180h42M90 188h22','coral',2.6,.8))+L('M20 176h26M150 180h30M40 190h20M140 192h18','teal',2,.6)},

{k:'tortuga',es:'la tortuga marina',de:'die Meeresschildkröte',s:'La tortuga vuelve al mar.',sd:'Die Schildkröte kehrt ins Meer zurück.',svg:
  bg('anil')+P('M30 -10L70 -10L46 210L-30 210ZM110 -10L132 -10L150 210L104 210ZM170 -10L200 -10L240 210L188 210Z','teal',.3)+
  P('M-10 176Q40 160 90 178T210 172V210H-10Z','sand',.8)+range(3,i=>M('e-sway',30+i*66,184,'--t:4s;--a:7deg;--w:-'+i+'s',leaf(30+i*66,186,-16,34,6,'coral')+leaf(30+i*66,186,14,42,6,'pink')))+
  range(6,i=>M('e-rise',0,0,'--t:'+(4+i%3)+'s;--w:-'+i*1.1+'s',C(26+i*30,180,2+i%3,'cream',.7)))+
  M('e-hover',100,96,'--t:4s;--a:6px',
    M('e-sway',124,70,'--t:2.6s;--a:12deg',P('M118 74C130 44 156 26 176 30C170 54 150 78 130 88Z','leaf'))+M('e-sway',84,60,'--t:2.6s;--a:-12deg',P('M92 66C76 38 52 26 34 34C42 56 64 78 84 84Z','leaf'))+
    M('e-sway',120,128,'--t:2.6s;--a:-9deg',P('M114 122C130 128 142 142 142 158C126 156 112 144 106 130Z','leaf'))+M('e-sway',82,126,'--t:2.6s;--a:9deg',P('M88 122C72 128 60 142 60 158C76 156 90 144 96 130Z','leaf'))+
    C(101,46,14,'leaf')+eye(95,42,2.4)+eye(107,42,2.4)+E(100,96,36,43,'bark')+E(100,95,32,38,'wood')+
    P('M100 72L116 82V104L100 114L84 104V82Z','saf')+L('M100 72V58M116 82L129 75M116 104L129 112M100 114V132M84 104L71 112M84 82L71 75','bark',2.6)+L('M100 72L116 82V104L100 114L84 104V82Z','bark',2.6)+C(100,93,6,'coral',.6))},

{k:'ballena',es:'la ballena jorobada',de:'der Buckelwal',s:'En Uvita se ven ballenas.',sd:'In Uvita sieht man Wale.',svg:
  bg('sand')+sun(138,64,24,'coral','coral')+P('M-10 106Q30 82 66 100T130 98T210 104V130H-10Z','selva',.55)+L('M30 44q7 -7 13 0q6 -7 13 0M58 58q5 -5 9 0q5 -5 9 0','ink',2.2,.7)+
  M('e-drift',0,0,'--t:7s',wave(116,'teal',9))+
  M('e-fluke',100,150,'--t:5s',P('M88 176C92 146 92 122 90 104C70 100 40 84 32 54C54 62 84 66 98 86C112 66 144 62 166 54C158 84 128 100 110 104C108 122 110 146 116 176Z','deep')+P('M98 86L100 108C96 102 92 98 90 104C70 100 46 86 38 62C58 74 84 76 98 86Z','anil')+L('M44 66l9 5M54 78l8 3M152 66l-8 5M144 78l-8 3','cream',2.2,.7))+
  range(6,i=>M('e-drop',0,0,'--t:2.6s;--w:-'+i*.43+'s;--a:'+(i-2.5)*9+'px',C(100+(i-2.5)*20,112,2.6,'cream')))+
  M('e-drift r',0,0,'--t:5s',wave(140,'anil',10))+M('e-drift',0,0,'--t:4s',wave(162,'deep',9))+L('M40 156h18M126 150h22M88 176h20','cream',2.4,.6)},

{k:'cafe',es:'el café chorreado',de:'der handgefilterte Kaffee',s:'El café chorreado huele rico.',sd:'Der handgefilterte Kaffee duftet köstlich.',svg:
  bg('coral')+C(100,92,80,'saf',.55)+C(100,92,54,'cream',.55)+P('M0 162H200V200H0Z','bark')+P('M0 162H200V168H0Z','wood')+
  P('M52 40H148V50H52ZM58 50H67V156H58ZM133 50H142V156H133ZM44 154H156V164H44Z','wood')+L('M62 60V146M137 60V146','bark',1.4,.6)+
  E(100,46,25,7,'bark')+P('M76 48H124C122 76 110 98 100 104C90 98 78 76 76 48Z','cream')+P('M81 66H119C115 84 107 97 100 101C93 97 85 84 81 66Z','bark',.75)+
  range(3,i=>M('e-drip',0,0,'--t:1.5s;--w:-'+i*.5+'s',P('M100 102C103 107 103.5 111 100 112C96.5 111 97 107 100 102Z','bark')))+
  P('M78 124H122V148Q122 156 114 156H86Q78 156 78 148Z','anil')+E(100,124,22,4.5,'cream')+E(100,124.6,19,3.2,'bark')+L('M122 130C136 130 136 148 121 147','anil',5)+range(5,i=>leaf(100,141,i*72,10,4,i%2?'verm':'saf'))+C(100,141,2.4,'cream')+
  range(3,i=>M('e-steam',0,0,'--t:3.6s;--w:-'+i*1.2+'s',L('M'+(74+i*26)+' 118q-6 -9 0 -17t0 -17','cream',3.4)))+
  [[24,180,20],[42,188,-30],[164,182,40],[180,190,-10]].map(([x,y,a])=>leaf(x,y+6,a,14,7,'ink','wood')).join('')},

{k:'atardecer',es:'el atardecer',de:'der Sonnenuntergang',s:'Vemos el atardecer en la playa.',sd:'Wir sehen uns am Strand den Sonnenuntergang an.',svg:
  bg('verm')+P('M0 0H200V44Q100 30 0 48Z','violet')+P('M0 46Q100 28 200 42V78Q100 62 0 80Z','coral',.75)+P('M0 78Q100 60 200 76V124H0Z','saf',.7)+
  M('e-sink',100,96,'--t:9s',C(100,88,46,'cream',.25)+C(100,88,34,'cream',.95))+
  P('M0 118H200V200H0Z','anil')+range(5,i=>M('e-shim',100,0,'--t:'+(2+i*.3)+'s;--w:-'+i*.5+'s',L('M'+(72+i*4)+' '+(124+i*8)+'H'+(128-i*4),'cream',3,.8)))+
  M('e-drift',0,0,'--t:6s',wave(166,'teal',7))+P('M-10 184Q80 166 210 188V210H-10Z','sand')+
  L('M60 40q6 -6 11 0q5 -6 11 0M88 54q4 -4 8 0q4 -4 8 0','ink',2.2)+palm(168,192,112,'ink','ink')+palm(186,196,78,'ink','ink','--t:4.2s;--a:-2deg')+
  P('M34 188C30 162 34 140 42 130C50 140 52 164 48 189Z','pink')+L('M42 134L41 188','cream',2)},

{k:'guaria',es:'la guaria morada',de:'die Nationalblume Costa Ricas (Orchidee)',s:'La guaria morada es la flor nacional.',sd:'Die Guaria Morada ist die Nationalblume.',svg:
  bg('deep')+C(100,98,86,'selva')+C(100,98,60,'leaf',.4)+leaf(100,206,-48,110,15,'leaf','selva')+leaf(100,206,48,110,15,'leaf','selva')+leaf(100,206,-76,90,13,'selva','leaf')+leaf(100,206,76,90,13,'selva','leaf')+L('M100 200Q96 160 100 120','leaf',5)+
  M('e-sway',100,190,'--t:5s;--a:2.5deg',
    [0,122,-122].map((a,i)=>M('e-bloom',100,96,'--w:'+i*.18+'s',leaf(100,96,a,66,17,'violet','pink'))).join('')+[62,-62].map((a,i)=>M('e-bloom',100,96,'--w:'+(.5+i*.18)+'s',leaf(100,98,a,66,32,'pink','violet'))).join('')+
    M('e-bloom',100,96,'--w:.95s',P('M88 94C78 112 76 134 100 146C124 134 122 112 112 94Z','violet')+P('M84 126C88 142 112 142 116 126C122 140 114 152 100 152C86 152 78 140 84 126Z','pink')+P('M92 96C88 110 92 122 100 128C108 122 112 110 108 96Z','saf')+E(100,95,9,7,'cream')))+
  range(5,i=>M('e-pulse',0,0,'--t:'+(2.2+i*.4)+'s;--w:-'+i*.6+'s',C([34,166,50,150,100][i],[52,46,140,146,20][i],2.4,'cream')))},

{k:'luciernagas',es:'las luciérnagas',de:'die Glühwürmchen',s:'Las luciérnagas brillan en el bosque.',sd:'Die Glühwürmchen leuchten im Wald.',svg:
  bg('night')+C(100,70,92,'deep')+C(100,70,62,'anil',.8)+C(100,62,30,'cream')+C(92,56,5,'sand')+C(110,70,7,'sand')+C(104,50,3,'sand')+
  P('M-4 126Q50 104 100 124T204 118V204H-4Z','deep')+range(7,i=>leaf(8+i*31,150,(i%3-1)*18,44+i%2*14,9,'selva'))+
  L('M22 200Q28 110 14 -6M178 200Q172 110 188 -6','ink',12)+range(4,i=>leaf(20,40+i*34,60+i*12,34,8,'ink')+leaf(180,30+i*36,-60-i*12,34,8,'ink'))+
  range(9,i=>leaf(-4+i*26,208,(i%3-1)*22,54+i%3*10,11,'ink'))+
  range(11,i=>{ const x=36+(i*47)%130, y=82+(i*29)%88; return M('e-roam',x,y,'--t:'+(5+i%4)+'s;--w:-'+i*.9+'s;--a:'+(i%2?12:-14)+'px',M('e-pulse',x,y,'--t:'+(1.6+i%3*.5)+'s;--w:-'+i*.35+'s',C(x,y,9,'saf',.3)+C(x,y,2.8,'glow'))); })},

{k:'catarata',es:'la catarata',de:'der Wasserfall',s:'Nos bañamos en la catarata.',sd:'Wir baden im Wasserfall.',svg:
  bg('teal')+C(100,30,60,'cream',.3)+P('M-4 40Q40 24 72 38L78 150H-4ZM204 40Q160 24 128 38L122 150H204Z','selva')+P('M44 40L72 38L80 150H50ZM156 40L128 38L120 150H150Z','bark')+L('M54 62h12M56 88h16M58 114h12M146 60h-12M144 90h-14M142 118h-12','ink',3,.4)+
  P('M72 38Q100 28 128 38L132 156H68Z','cream')+P('M72 38Q100 28 128 38L132 156H68Z','blue',.25)+
  range(5,i=>'<path class="e-fall" d="M'+(80+i*10)+' 36V156" style="stroke:var(--e-'+(i%2?'teal':'blue')+');stroke-width:3.4;--t:'+(.8+i%3*.2)+'s"/>')+
  P('M-4 152Q100 140 204 152V204H-4Z','blue')+E(100,154,48,9,'cream',.85)+M('e-shim',100,0,'--t:2.4s',L('M56 170h36M112 178h34M74 188h40','cream',2.6,.7))+
  M('e-arc',0,0,'',['verm','coral','saf','leaf','violet'].map((c,i)=>L('M'+(28+i*5)+' 160A'+(76-i*5)+' '+(76-i*5)+' 0 0 1 '+(180-i*5)+' 160',c,5,.75)).join(''))+
  range(4,i=>M('e-smoke',100,150,'--t:4s;--w:-'+i+'s',C(76+i*16,150,9,'cream',.6)))+range(5,i=>leaf(-4+i*9,60+i*30,70+i*8,40,10,'leaf','selva')+leaf(204-i*9,56+i*30,-70-i*8,40,10,'leaf','selva'))},

{k:'lapa',es:'la lapa roja',de:'der Hellrote Ara',s:'La lapa roja vuela sobre la costa.',sd:'Der Hellrote Ara fliegt über die Küste.',svg:
  bg('teal')+C(56,50,24,'cream',.95)+C(56,50,36,'cream',.3)+M('e-roam',0,0,'--t:9s;--a:22px',P('M110 50q8 -14 24 -8q10 -12 24 0q14 0 14 10h-66ZM10 96q6 -10 18 -6q8 -8 18 0q10 0 10 8H6Z','cream',.7))+
  P('M-4 150Q60 128 204 146V204H-4Z','anil')+P('M-4 172Q40 150 96 174T204 164V204H-4Z','selva')+range(8,i=>leaf(i*28,204,(i%3-1)*20,42+i%3*8,9,'leaf','selva'))+
  M('e-hover',100,100,'--t:1.3s;--a:7px',
    M('e-wingy',104,98,'--t:1.3s',P('M92 96C96 60 116 28 148 14C152 44 140 82 120 104Z','bark',.8)+P('M96 94C102 66 118 42 140 26C142 50 132 80 118 98Z','anil'))+
    P('M88 104C62 116 34 138 8 170C38 158 70 142 98 124Z','verm')+P('M84 112C62 124 44 138 26 156C50 146 72 136 92 124Z','blue')+
    P('M78 110C92 86 128 78 146 82C152 96 138 116 112 126C96 132 82 124 78 110Z','verm')+C(148,86,16,'verm')+P('M148 78C158 74 166 82 163 92C156 98 146 94 146 86Z','cream')+eye(153,84,2.8)+P('M160 78C174 78 178 92 170 104C168 96 162 94 160 92Z','cream')+P('M160 93C164 95 167 98 166 103C161 102 158 98 158 94Z','ink')+
    M('e-wingy',104,100,'--t:1.3s',P('M124 98C112 60 84 30 46 20C46 54 64 92 94 114Z','blue')+P('M124 98C114 68 90 44 58 34C62 60 76 90 98 110Z','saf')+P('M124 98C116 78 98 60 74 50C80 72 88 92 104 108Z','verm')))}
];
})();
/* Bild für Tag t: 14 Szenen reihum, dazu 5 Funkenarten und 3 Malrichtungen → dieselbe Kombination erst nach 210 Tagen */
const escenaOf=t=>{ const m=(a,b)=>((a%b)+b)%b; return {e:ESCENAS[m(t,ESCENAS.length)],burst:m(t,5),dir:m(t,3)}; };
const escenaSvg=e=>'<svg viewBox="0 0 200 200" aria-hidden="true">'+e.svg+'</svg>';
