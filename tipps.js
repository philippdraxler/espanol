/* ===================== Tipps & Tricks =====================
   Erklärkapitel im Tab „Grammatik“: warum etwas so heißt, wie man es sich merkt, wo Deutsche hängen bleiben.
   Zwei Bereiche: „Tipps & Tricks“ (Grammatik und Wörter) und „Frei sprechen“ (Gespräch, Aussprache, nach der Reise).
   Gleiche Form wie GRAM in content.js ({g,t,h}); app.js hängt die Liste hinter GRAM. Reine Daten plus drei kleine Bauhelfer. */
const TIPPS=(()=>{
/* Tabelle: erste Spalte Spanisch (antippbar), Rest Erklärung. Ein note(…) zwischen den Zeilen (auch in ph) steht direkt unter der Zeile, zu der es gehört. */
const tab=(head,rows)=>'<table>'+(head?'<tr>'+head.map(x=>'<th>'+x+'</th>').join('')+'</tr>':'')+rows.map(r=>typeof r==='string'?'<tr class="nr"><td colspan="'+rows[0].length+'">'+r+'</td></tr>':'<tr>'+r.map((x,i)=>'<td class="'+(i?'de':'mono')+'">'+x+'</td>').join('')+'</tr>').join('')+'</table>';
const ph=rows=>'<ul class="phr">'+rows.map(r=>typeof r==='string'?'<li class="nr">'+r+'</li>':'<li><span class="es">'+r[0]+'</span> <span class="gloss">'+r[1]+'</span></li>').join('')+'</ul>';
const note=(tag,x)=>'<div class="note'+(tag==='Falle'?'':' t')+'"><span class="tag">'+tag+'</span>'+x+'</div>';
/* wie tab, aber die erste Spalte ist Deutsch (nicht antippbar); Spanisch darin mit E(…) auszeichnen */
const dtab=(head,rows)=>tab(head,rows).replace(/<td class="mono">/g,'<td class="de">');
const E=x=>'<span class="es">'+x+'</span>';
const S='Frei sprechen: Im Gespräch', A='Frei sprechen: Aussprache & Hören', N='Frei sprechen: Nach der Reise';
const F='Tipps & Tricks: Faustregeln', R='Tipps & Tricks: Redewendungen', G='Tipps & Tricks: Grammatik', W='Tipps & Tricks: Deutsch → Spanisch';
return [

{g:F,t:'Mögen, lieben, wollen: welches Verb?',h:
'<p><b>Für Dinge und Tätigkeiten immer <i>gustar</i>.</b> Bei Menschen entscheidet, was du meinst.</p>'+
tab(['Verb','wofür','Beispiel'],[
['gustar','Dinge und Tätigkeiten','<i>Me gusta el café. Me gusta nadar.</i>'],
['encantar','dasselbe, stärker: „liebe ich“','<i>Me encanta la playa.</i>'],
note('Falle','<i>encantar</i> ist schon die Höchststufe, also nie mit <i>mucho</i>. Steigern lässt sich nur <span class="es">Me gusta mucho.</span>'),
['caer bien','Menschen, die du nett findest','<i>Ella me cae bien.</i>'],
note('Falle','<i>Usted me gusta</i> heißt „ich stehe auf Sie“. Nett finden ist <span class="es">Usted me cae bien.</span>'),
['querer a','Menschen, die dir nahestehen','<i>Quiero mucho a mi familia.</i>'],
['amar a','die große Liebe','<i>Amo a mi esposa.</i>'],
['querer + Inf.','etwas tun wollen','<i>Quiero nadar.</i>'],
note('Merke','<i>Quiero nadar</i>: ich will jetzt. <i>Me gusta nadar</i>: ich mache es überhaupt gern.'),
['me gustaría + Inf.','etwas gern tun würden','<i>Me gustaría nadar.</i>'],
['preferir','lieber mögen','<i>Prefiero el té.</i>']])},

{g:F,t:'Zwei Verben, eine Regel',h:
'<p>Deutsch hat oft ein Wort, Spanisch zwei. Je eine Regel reicht zum Entscheiden.</p>'+
tab(['Verb','nimmst du für','Beispiel'],[
['saber + Inf.','können, weil gelernt','<i>Sé nadar.</i>'],
['poder + Inf.','können, weil möglich oder erlaubt','<i>Hoy no puedo nadar.</i>'],
['saber','Fakten wissen','<i>Sé dónde está.</i>'],
['conocer','Menschen und Orte kennen','<i>Conozco San José.</i>'],
['decir','sagen: ein Inhalt folgt','<i>Dice que sí.</i>'],
['hablar','sprechen: Sprache, Thema, Person','<i>Hablo un poco de español.</i>'],
['pedir','um etwas bitten, bestellen','<i>Pedimos la cuenta.</i>'],
['preguntar','eine Frage stellen','<i>Pregunto el precio.</i>'],
['venir','kommen: dorthin, wo der Sprecher gerade ist','<i>¿Viene a mi casa?</i>'],
['ir','gehen, fahren: überall sonst hin','<i>Vamos a la playa.</i>'],
note('Falle','„Ich komme!“ heißt <span class="es">¡Ya voy!</span>, nicht <i>vengo</i>: Du gehst ja von dir weg.'),
['tomar','trinken; Bus, Foto, Tablette','<i>Tomamos el bus.</i>'],
note('Merke','<i>tomar</i> passt fast immer, wo Deutsch „nehmen“ sagt: <span class="es">Tomé una foto. Tomo una pastilla.</span>'),
['jugar','Spiele und Sport','<i>Jugamos fútbol.</i>'],
['tocar','Instrumente; anfassen','<i>Toco la guitarra.</i>'],
['hay','ob es etwas gibt','<i>¿Hay un banco por aquí?</i>'],
['estar','wo etwas Bestimmtes ist','<i>¿Dónde está el banco?</i>'],
note('Falle','Nach <i>hay</i> steht nie <i>el</i> oder <i>la</i>: <span class="es">Hay un problema</span>, aber <span class="es">El problema está aquí.</span>'),
['probar','Essen kosten','<i>¿Puedo probar el queso?</i>'],
['probarse','Kleidung anprobieren','<i>¿Me puedo probar la camisa?</i>'],
['sentarse','sich setzen','<i>Me siento aquí.</i>'],
['sentirse','sich fühlen','<i>Me siento bien.</i>']])},

{g:F,t:'Kleine Wörter: immer oder nie',h:
'<p>Diese Regeln gelten praktisch ohne Ausnahme.</p>'+
tab(['Wort','Regel','Beispiel'],[
['otro','nie mit <i>un</i>','<i>Otra cerveza, por favor.</i>'],
['medio','nie mit <i>un</i>','<i>Media hora. Medio kilo.</i>'],
['mejor, peor','nie mit <i>más</i>','<i>Este hotel es mejor.</i>'],
['muy','vor Adjektiv und Adverb','<i>muy caro, muy bien</i>'],
['mucho','vor Substantiv, nach dem Verb','<i>mucha gente, llueve mucho</i>'],
['tan … como','Vergleich mit Adjektiv','<i>tan grande como aquí</i>'],
['tanto … como','Vergleich mit Substantiv, angeglichen','<i>tantos turistas como aquí</i>'],
['más de','vor Zahlen','<i>más de cien dólares</i>'],
['más que','beim Vergleichen','<i>más caro que ayer</i>'],
['la gente','immer Einzahl','<i>La gente es amable.</i>'],
['cada','verändert sich nie','<i>cada día, cada noche</i>'],
['todo el · todos los','ganz · jeder','<i>todo el día</i> den ganzen Tag, <i>todos los días</i> jeden Tag'],
['conmigo','nie <i>con mí</i>','<i>¿Viene conmigo?</i>'],
['nada, nadie, nunca','hinter dem Verb nur mit <i>no</i>','<i>No viene nadie.</i>'],
note('Falle','Steht das Wort <b>hinter</b> dem Verb, muss <i>no</i> davor. Steht es <b>vor</b> dem Verb, fällt <i>no</i> weg: <span class="es">Nadie viene.</span>'),
['el señor, la señora','mit Artikel, wenn du über jemanden sprichst','<i>El señor Mora no está.</i>'],
note('Merke','Sprichst du die Person an, fällt der Artikel weg: <span class="es">Buenos días, señor Mora.</span>')])},

{g:F,t:'Verbformen: was worauf folgt',h:
'<p>Oft verrät das Wort davor schon die richtige Form.</p>'+
tab(['Nach …','steht immer','Beispiel'],[
['antes de, después de, para, sin','Infinitiv','<i>antes de salir, sin pagar</i>'],
['quiero, puedo, debo','Infinitiv','<i>Quiero pagar.</i>'],
['tengo que, hay que','Infinitiv','<i>Hay que esperar.</i>'],
note('Falle','Ein deutsches „das Schwimmen“ ist nie <i>nadando</i>, sondern der Infinitiv: <span class="es">Nadar aquí es peligroso.</span>'),
['ojalá','Subjuntivo','<i>Ojalá no llueva.</i>'],
['para que','Subjuntivo','<i>para que no se pierda</i>'],
['creo que (bejaht)','Indikativ','<i>Creo que está cerrado.</i>'],
['si („falls“)','Präsens','<i>Si llueve, nos quedamos.</i>'],
note('Falle','Nach diesem <i>si</i> steht nie das Futur, auch wenn Deutsch „regnen wird“ meint.'),
['haber','Partizip auf <i>-o</i>, unverändert','<i>Hemos comido.</i>'],
['estar','Partizip angeglichen','<i>La tienda está cerrada.</i>']])+
'<p><b>Wo steht das Pronomen?</b> Vor dem gebeugten Verb. Angehängt wird es an Infinitiv, Gerundium und bejahten Imperativ.</p>'+
ph([['Lo quiero comprar.','Ich will es kaufen.'],['Quiero comprarlo.','dasselbe, genauso richtig'],['Dígame.','Sagen Sie mir.'],['No me diga.','Sagen Sie bloß. (verneint: wieder davor)']])},

{g:F,t:'Zahlen und Zeit ohne Nachdenken',h:
tab(['Spanisch','Regel','Beispiel'],[
['mil','nie mit <i>un</i> davor','<i>mil colones</i>'],
note('Merke','<i>un millón</i> verhält sich wie ein Substantiv und verlangt <i>de</i>: <span class="es">un millón de colones.</span>'),
['cien','genau 100, auch vor <i>mil</i>','<i>cien dólares, cien mil</i>'],
['ciento','101 bis 199','<i>ciento veinte</i>'],
['y','nur zwischen Zehner und Einer','<i>treinta y cinco</i>, aber <i>ciento cinco</i>'],
['doscientos, -as','Hunderter richten sich nach dem Substantiv','<i>doscientas personas</i>'],
['uno → un','vor männlichem Substantiv','<i>un día, veintiún días</i>'],
['tener … años','das Alter','<i>Tengo treinta años.</i>'],
note('Falle','<i>Soy treinta</i> gibt es nicht, und <i>años</i> darf nicht fehlen.'),
['a las …','Uhrzeit, zu der etwas passiert','<i>El bus sale a las ocho.</i>'],
['de la mañana','mit Uhrzeit','<i>a las seis de la mañana</i>'],
['por la mañana','ohne Uhrzeit','<i>Salimos por la mañana.</i>'],
['el lunes','am (kommenden) Montag','<i>Llegamos el lunes.</i>'],
['los lunes','montags, jeden Montag','<i>Cierran los lunes.</i>'],
['en enero, en 2027','Monate und Jahre mit <i>en</i>','<i>Viajamos en enero.</i>'],
['vez','„Mal“ beim Zählen','<i>una vez, dos veces</i>']])},

{g:R,t:'Redewendungen wörtlich genommen',h:
'<p>Wer das Bild dahinter kennt, muss die Wendung nicht auswendig lernen. Mittlere Spalte: was wirklich dasteht.</p>'+
tab(['Wendung','wörtlich','gemeint'],[
['tener ganas de','Lüste haben von','Lust haben auf'],
['darse cuenta de','sich Rechnung geben von','etwas merken'],
note('Falle','<b>Das kleine Wort am Ende gehört dazu.</b> Nach <i>tener ganas <b>de</b></i> und <i>darse cuenta <b>de</b></i> folgt Substantiv, Infinitiv oder <i>que</i>: <span class="es">Me di cuenta de que falta una maleta.</span>'),
['hacer falta','Mangel machen','nötig sein, fehlen'],
note('Tico','Für „vermissen“ steht in Lehrbüchern oft <i>echar de menos</i>. Das ist vor allem Spanien. In Costa Rica sagt man <span class="es">extrañar</span> oder <span class="es">hacer falta</span>: <span class="es">Me hace falta mi familia.</span>'),
['valer la pena','die Mühe wert sein','sich lohnen'],
['tener que ver con','zu sehen haben mit','zu tun haben mit'],
['estar de acuerdo','von Übereinkunft sein','einverstanden sein'],
['por si acaso','für wenn vielleicht','für alle Fälle'],
['meter la pata','die Pfote hineinstecken','ins Fettnäpfchen treten'],
['tomar el pelo','das Haar nehmen','auf den Arm nehmen'],
['ser pan comido','gegessenes Brot sein','ein Kinderspiel sein'],
['costar un ojo de la cara','ein Auge vom Gesicht kosten','ein Vermögen kosten'],
['no tener pelos en la lengua','keine Haare auf der Zunge haben','kein Blatt vor den Mund nehmen']])+
'<p><b>So setzt du sie ein:</b> Nur das Verb wird gebeugt, der Rest ist eingefroren.</p>'+
ph([['Tengo ganas de ir a la playa.','Ich habe Lust, an den Strand zu gehen.'],
['No me di cuenta de la hora.','Ich habe nicht gemerkt, wie spät es ist.'],
['Metí la pata.','Ich bin ins Fettnäpfchen getreten.'],
['¿Me está tomando el pelo?','Nehmen Sie mich auf den Arm?']])},

{g:R,t:'Was Ticos wirklich meinen',h:
'<p>Diese Wendungen verstehst du Wort für Wort und liegst trotzdem daneben.</p>'+
tab(['Du hörst','klingt nach','heißt'],[
['¿Me regala la cuenta?','schenken Sie mir die Rechnung?','Könnte ich bitte zahlen?'],
['Regáleme un café.','schenken Sie mir einen Kaffee','Einen Kaffee, bitte.'],
note('Tico','<i>regalar</i> als „geben“ ist normal und höflich, niemand erwartet ein Geschenk. Auch du darfst so bestellen.'),
['ahorita','jetzt gerade','gleich, später, irgendwann — oder gerade eben'],
note('Falle','<i>ahorita</i> ist keine Zeitangabe, sondern eine freundliche Absicht. Wenn es drauf ankommt, frag nach: <span class="es">¿Como a qué hora, más o menos?</span>'),
['¡Qué pena!','welches Leid','meist: wie peinlich, tut mir leid'],
['¡Qué pereza!','welche Faulheit','wie lästig, keine Lust'],
['por dicha','durch Glück','zum Glück'],
['¡Jale!','ziehen Sie!','los, gehen wir'],
['al chile','zur Chilischote','im Ernst, ehrlich (Slang)'],
['jalarse una torta','sich eine Torte ziehen','Mist bauen (Slang)'],
['¿Todo bien?','alles gut?','Gruß — Antwort: <i>Todo bien, gracias a Dios.</i>']])+
'<p><b>pura vida</b> ist Gruß, Dank, Antwort und Lebensgefühl in einem. Faustregel: Es passt überall, wo du im Deutschen „alles gut“ sagen könntest.</p>'+
ph([['—¿Cómo está? —¡Pura vida!','Wie geht’s? Bestens!'],
['—Gracias. —¡Pura vida!','Danke. Gern!'],
['—Perdón por la espera. —Pura vida.','Entschuldigung fürs Warten. Kein Ding.']])},

{g:R,t:'Fünf Verben, aus denen Wendungen entstehen',h:
'<p>Ein großer Teil der Redewendungen hängt an wenigen Verben. Lern das <b>Grundbild</b> des Verbs, dann werden die Wendungen durchsichtig.</p>'+
'<p><b>dar</b> — etwas geht von einem aus, löst etwas aus</p>'+
ph([['Me da miedo / risa / hambre.','Es macht mir Angst / bringt mich zum Lachen / macht mich hungrig.'],
['Me da igual.','Es ist mir egal.'],['El cuarto da al mar.','Das Zimmer geht aufs Meer hinaus.']])+
'<p><b>quedar</b> — was bleibt, wo etwas zu liegen kommt</p>'+
ph([['¿Dónde queda el banco?','Wo liegt die Bank?'],['Quedan dos cervezas.','Es sind noch zwei Bier da.'],
['Le queda muy bien.','Es steht Ihnen sehr gut.'],['Quedamos en vernos a las ocho.','Wir haben ausgemacht, uns um acht zu treffen.']])+
'<p><b>echar</b> — werfen, hineintun, in Bewegung setzen</p>'+
ph([['Hay que echar gasolina.','Wir müssen tanken.'],['¿Me echa una mano?','Helfen Sie mir kurz?'],['Voy a echar un vistazo.','Ich werfe mal einen Blick drauf.']])+
'<p><b>llevar</b> — mit sich tragen, auch Zeit</p>'+
ph([['Llevamos una semana aquí.','Wir sind seit einer Woche hier.'],['Para llevar, por favor.','Zum Mitnehmen, bitte.'],['Ellos se llevan bien.','Sie verstehen sich gut.']])+
'<p><b>poner</b> — in einen Zustand versetzen</p>'+
ph([['Me puse nervioso.','Ich wurde nervös.'],['Se puso a llover.','Es fing an zu regnen.'],['Póngale sal.','Geben Sie Salz dazu.']])},

{g:R,t:'Einmal „bitte“, vier Übersetzungen',h:
'<p>Höflichkeitswörter lassen sich nicht eins zu eins ersetzen. Entscheidend ist die Lage, nicht das deutsche Wort.</p>'+
note('Tico','In Costa Rica siezt man auch Freunde, Kinder und sogar den Hund mit <i>usted</i>. Wenn dich jemand siezt, hält er also keinen Abstand.')+
tab(['Spanisch','wenn du …'],[
['por favor','um etwas bittest'],
['con mucho gusto','auf „danke“ antwortest'],
['¿Cómo? · ¿Perdón?','etwas nicht verstanden hast'],
note('Falle','<i>¿Qué?</i> für „Wie bitte?“ klingt so knapp wie „Was?“.'),
['Aquí tiene.','etwas überreichst'],
['Adelante. · Pase.','jemanden hereinbittest oder vorlässt']])+
'<p>Dasselbe bei „Entschuldigung“:</p>'+
tab(['Spanisch','wenn du …'],[
['Disculpe.','jemanden ansprichst oder unterbrichst'],
['Con permiso.','vorbei möchtest oder vom Tisch aufstehst'],
['Perdón.','jemanden angerempelt hast'],
['Lo siento.','echtes Bedauern ausdrückst'],
note('Falle','Bei einem Trauerfall sagt man <span class="es">Lo siento mucho</span>, nicht <i>disculpe</i>.')])},

{g:G,t:'Das kleine „se“ und seine fünf Jobs',h:
'<p>Kein Wort verwirrt mehr. Frag dich: <b>Wer tut hier was mit wem?</b></p>'+
tab(['Beispiel','Job','Deutsch'],[
['Ella se ducha.','zurück auf sich selbst','Sie duscht (sich).'],
['Ellos se besan.','gegenseitig','Sie küssen sich.'],
['Se lo traigo.','Ersatz für <i>le / les</i> vor <i>lo, la</i>','Ich bringe es Ihnen.'],
['Aquí se habla alemán.','„man“ oder Passiv','Hier spricht man Deutsch.'],
note('Merke','Schilder: <span class="es">Se vende</span> zu verkaufen · <span class="es">Se alquila</span> zu vermieten · <span class="es">Se prohíbe fumar</span> Rauchen verboten.'),
['Se me olvidó.','Missgeschick','Ich hab’s vergessen.']])+
'<p><b>Der Trick mit dem Missgeschick.</b> Spanisch schiebt die Schuld auf die Sache: „Es hat sich mir vergessen.“ Die betroffene Person steht im Dativ, das Verb richtet sich nach der Sache.</p>'+
tab(['Form','wem es passiert ist'],[
['(a mí) se me olvidó','ich habe es vergessen'],['(a ti) se te olvidó','du hast'],['(a él, a usted) se le olvidó','er hat, Sie haben'],
['(a nosotros) se nos olvidó','wir haben'],['(a vosotros) se os olvidó','ihr habt'],['(a ellos, a ustedes) se les olvidó','sie haben, ihr habt']])+
ph([['Se nos perdió la llave.','Wir haben den Schlüssel verloren.'],
note('Falle','<i>Perdí la llave</i> ist richtig, klingt aber nach „ich war’s“. <span class="es">Se me perdió</span> ist die normale, freundlichere Fassung.'),
['Se me quebró un vaso.','Mir ist ein Glas kaputtgegangen.'],
['Se me perdieron los pasaportes.','Ich habe die Pässe verloren.'],
['Se nos quedó el carro.','Uns ist das Auto liegen geblieben.']])},

{g:G,t:'Mit „se“ ein anderes Verb: ir oder irse?',h:
'<p>Manche Verben gibt es doppelt. Mit <i>se</i> rückt der <b>Moment der Veränderung</b> in den Blick: losgehen, einschlafen, aufessen.</p>'+
tab(['ohne','mit se'],[
['ir <span class="gloss">hingehen</span>','<b>irse</b> weggehen'],
['dormir <span class="gloss">schlafen</span>','<b>dormirse</b> einschlafen'],
['quedar <span class="gloss">liegen, übrig sein</span>','<b>quedarse</b> bleiben'],
['llevar <span class="gloss">hinbringen</span>','<b>llevarse</b> mitnehmen'],
['comer <span class="gloss">essen</span>','<b>comerse</b> aufessen'],
['poner <span class="gloss">stellen, legen</span>','<b>ponerse</b> anziehen, werden'],
['encontrar <span class="gloss">finden</span>','<b>encontrarse</b> sich treffen, sich befinden'],
['parecer <span class="gloss">scheinen</span>','<b>parecerse a</b> ähneln']])+
tab(['irse','Präsens'],[['yo me voy','ich gehe (weg)'],['tú te vas','du gehst'],['él, usted se va','er geht, Sie gehen'],['nosotros nos vamos','wir gehen'],['vosotros os vais','ihr geht'],['ellos, ustedes se van','sie gehen, ihr geht']])+
ph([['Vamos al hotel.','Wir gehen ins Hotel. (Ziel)'],['Ya nos vamos.','Wir gehen jetzt. (Aufbruch)'],['Nos quedamos tres noches.','Wir bleiben drei Nächte.'],['Me lo llevo.','Ich nehme es. (beim Kaufen)']])},

{g:G,t:'ser und estar: wenn das Adjektiv kippt',h:
'<p>Merkbild: <b>ser</b> ist das Etikett auf der Flasche, <b>estar</b> der Füllstand. Dasselbe Adjektiv bekommt so zwei Bedeutungen:</p>'+
note('Falle','<b>Orte stehen mit estar, Veranstaltungen mit ser.</b> <span class="es">El hotel está en Jacó</span>, aber <span class="es">La boda es en la playa</span>. Probe: Lässt sich „findet statt“ einsetzen, nimm <i>ser</i>.')+
tab(['Adjektiv','mit ser','mit estar'],[
['listo','schlau','fertig, bereit'],['malo','schlecht, böse','krank; verdorben'],['bueno','gut, gutherzig','lecker'],
note('Falle','<i>Está bueno</i> über Essen heißt lecker. Über einen Menschen heißt es „der ist heiß“. Nett ist <span class="es">Es muy buena persona.</span>'),
['rico','reich','köstlich'],['verde','grün','unreif'],['vivo','aufgeweckt','am Leben'],['seguro','sicher, ungefährlich','überzeugt'],['aburrido','langweilig','gelangweilt']])+
ph([['¿Están listos?','Seid ihr fertig?'],['El mango está verde.','Die Mango ist noch unreif.'],['¿Es seguro nadar aquí?','Ist es sicher, hier zu schwimmen?'],['¿Está seguro?','Sind Sie sicher?']])},

{g:G,t:'Indefinido oder Imperfecto: Foto oder Film?',h:
'<p><b>Indefinido = Foto.</b> Klick, passiert, fertig. <b>Imperfecto = Film im Hintergrund.</b> Läuft, ohne dass man Anfang oder Ende sieht. Deutsch macht diesen Unterschied nicht, deshalb hilft kein Übersetzen, nur die Frage: <i>Was ist passiert?</i> oder <i>Wie war es gerade?</i></p>'+
ph([['Llovía cuando llegamos.','Es regnete (Film), als wir ankamen (Foto).'],['Yo dormía y sonó el teléfono.','Ich schlief (Film), da klingelte das Telefon (Foto).']])+
tab(['Signalwort','Zeit'],[['ayer, anoche, el lunes','Indefinido'],
note('Tico','Fürs Perfekt („ich habe gegessen“) nimmt man in Costa Rica meist das Indefinido, auch für heute: <span class="es">Hoy comí gallo pinto.</span>'),['de repente, una vez','Indefinido'],['durante tres días','Indefinido — Anfang und Ende stehen fest'],['siempre, todos los días','meist Imperfecto — Gewohnheit'],['antes, de niño','Imperfecto'],['mientras','meist Imperfecto']])+
'<p>Bei einigen Verben entsteht im Indefinido eine <b>neue Bedeutung</b>, weil das Foto nur den Anfang oder das Ergebnis zeigt:</p>'+
tab(['Verb','Imperfecto','Indefinido'],[
['saber','sabía — wusste','supe — erfuhr'],['conocer','conocía — kannte','conocí — lernte kennen'],
['querer','quería — wollte','quise — versuchte; <i>no quise</i>: weigerte mich'],['poder','podía — konnte (Möglichkeit)','pude — schaffte es'],['tener','tenía — hatte','tuve — bekam']])+
ph([['Ayer conocimos a los dueños del hotel.','Gestern haben wir die Hotelbesitzer kennengelernt.'],['No pudimos ver el volcán.','Wir haben es nicht geschafft, den Vulkan zu sehen.']])},

{g:G,t:'Zeitdauer: „seit“, „vor“ und „schon“',h:
'<p><b>hace</b> ist wörtlich „es macht“: <i>hace tres días</i> = „es macht drei Tage“ = vor drei Tagen.</p>'+
tab(['Spanisch','Deutsch','steht für'],[
['hace tres días','vor drei Tagen','Zeitpunkt, Verb im Indefinido'],
['desde hace tres días','seit drei Tagen','Dauer, Verb im Präsens'],
['desde el lunes','seit Montag','Startpunkt, ohne <i>hace</i>'],
note('Falle','<b>hasta</b> heißt im Lehrbuch „bis“. In Costa Rica kann es auch „erst“ bedeuten: <span class="es">Abren hasta las diez</span> meint oft „Sie machen <b>erst</b> um zehn auf“. Im Zweifel fragen: <span class="es">¿A qué hora abren?</span>'),
['dentro de tres días','in drei Tagen','Zukunft']])+
'<p>Eleganteste Lösung für „seit“: <b>llevar + Zeit</b> (+ Gerundium).</p>'+
tab(['llevar + Zeit','Deutsch'],[['yo llevo dos días aquí','ich bin seit zwei Tagen hier'],['tú llevas dos días aquí','du bist'],['él, usted lleva dos días aquí','er ist, Sie sind'],['nosotros llevamos dos días aquí','wir sind'],['vosotros lleváis dos días aquí','ihr seid'],['ellos, ustedes llevan dos días aquí','sie sind, ihr seid']])+
ph([['Llevamos un año aprendiendo español.','Wir lernen seit einem Jahr Spanisch.']])+
'<p><b>ya</b> und <b>todavía</b> sind Gegenspieler:</p>'+
tab(null,[['ya','schon, jetzt'],['ya no','nicht mehr'],['todavía','noch'],['todavía no','noch nicht'],['ya casi','fast, gleich'],['¡Ya voy!','Ich komme schon!']])},

{g:G,t:'Adjektiv davor oder dahinter?',h:
'<p><b>Dahinter unterscheidet, davor bewertet.</b> Normal ist dahinter. Rückt es nach vorn, wird es persönlicher und oft übertragen:</p>'+
tab(['Adjektiv','davor','dahinter'],[
['grande','un <b>gran</b> hotel — großartig','un hotel <b>grande</b> — groß'],
['viejo','un <b>viejo</b> amigo — langjährig','un amigo <b>viejo</b> — alt an Jahren'],
['pobre','el <b>pobre</b> hombre — bedauernswert','el hombre <b>pobre</b> — arm'],
['nuevo','mi <b>nuevo</b> carro — ein anderes','un carro <b>nuevo</b> — fabrikneu'],
['mismo','el <b>mismo</b> día — derselbe','el día <b>mismo</b> — genau der Tag'],
['único','la <b>única</b> playa — die einzige','una playa <b>única</b> — einzigartig']])+
'<p><b>Kurzformen</b> vor männlichem Singular: <i>bueno → buen, malo → mal, primero → primer, tercero → tercer, alguno → algún, ninguno → ningún</i>. <i>grande → gran</i> auch vor weiblichem.</p>'+
ph([['¡Buen viaje!','Gute Reise!'],['Hace mal tiempo.','Das Wetter ist schlecht.'],['Es una gran idea.','Das ist eine großartige Idee.'],['el primer día · la primera noche','der erste Tag · die erste Nacht']])},

{g:G,t:'el agua fría und andere Klangregeln',h:
'<p>Mehrere „Ausnahmen“ sind gar keine. Sie verhindern nur, dass zwei gleiche Laute zusammenstoßen.</p>'+
tab(['Regel','Grund'],[
['el agua fría','weiblich, aber <i>la</i> vor betontem <i>a-</i> klingt verschluckt. Das Adjektiv verrät das wahre Geschlecht. Plural: <i>las aguas</i>.'],
['el hambre · el águila · el área','ebenso; trotzdem <i>mucha hambre</i>, weil <i>mucha</i> kein Artikel ist'],
note('Merke','Wörter auf <b>-ma</b> aus dem Griechischen sind männlich: <i>el problema, el clima, el tema, el sistema, el idioma</i>. Dazu <i>el día, el mapa, el planeta</i>. Umgekehrt: <i>la mano, la foto, la moto</i> (Kurzform von <i>fotografía, motocicleta</i>).'),
['padres e hijos','<i>y</i> → <i>e</i> vor i-Laut'],
['agua y hielo','aber <i>y</i> bleibt vor <i>hie-</i>, das klingt wie „je“'],
['siete u ocho','<i>o</i> → <i>u</i> vor o-Laut'],
['al · del','<i>a + el</i>, <i>de + el</i> verschmelzen immer, <i>a la</i> und <i>de la</i> nie'],
['se lo doy','<i>le lo</i> wäre ein Zungenbrecher, also <i>se</i>']])+
'<p><b>Schreibung folgt dem Klang.</b> Damit der Laut gleich bleibt, wechselt der Buchstabe:</p>'+
tab(null,[['buscar → busqué','k bleibt k'],['llegar → llegué','g bleibt g'],['empezar → empecé','z vor e wird c'],['pez → peces','ebenso im Plural']])},

{g:G,t:'Akzente, die das Wort ändern',h:
'<p>Der Akzent zeigt entweder die <b>Betonung</b> oder trennt <b>Zwillinge</b>. Bei Zwillingen trägt meist das betonte, wichtigere Wort den Strich.</p>'+
tab(['ohne','mit'],[
['el <span class="gloss">der</span>','<b>él</b> er'],['tu <span class="gloss">dein</span>','<b>tú</b> du'],['mi <span class="gloss">mein</span>','<b>mí</b> mir, mich'],
['si <span class="gloss">wenn, ob</span>','<b>sí</b> ja'],['se <span class="gloss">sich, man</span>','<b>sé</b> ich weiß'],['te <span class="gloss">dir, dich</span>','<b>té</b> Tee'],
['que <span class="gloss">dass, der</span>','<b>qué</b> was'],['como <span class="gloss">wie, ich esse</span>','<b>cómo</b> wie?'],
note('Merke','Alle Fragewörter tragen den Akzent, auch in der indirekten Frage: <span class="es">No sé dónde está.</span>'),['aun <span class="gloss">sogar</span>','<b>aún</b> noch']])+
'<p>Hier rettet dich die Betonung vor Missverständnissen:</p>'+
tab(null,[['hablo / habló','ich spreche / er sprach'],['papa / papá','Kartoffel / Papa'],['esta / está','diese / ist'],['perdida / pérdida','verloren / Verlust'],['ano / año','After / Jahr'],
note('Falle','<span class="es">Tengo 34 años</span> braucht das <i>ñ</i> wirklich. Ohne Tilde sprichst du nicht mehr über dein Alter.')])},

{g:G,t:'lo + Adjektiv, lo que, lo de',h:
'<p><b>lo</b> ist ein Artikel ohne Geschlecht. Es macht aus fast allem ein „das …“ und ersetzt ganze deutsche Nebensätze.</p>'+
tab(['Muster','Deutsch'],[['lo bueno','das Gute (daran)'],['lo mejor','das Beste'],['lo más importante','das Wichtigste'],['lo mismo','dasselbe'],['lo que','das, was'],
note('Falle','<i>lo que</i> ist kein Fragewort. „Was möchten Sie?“ heißt <span class="es">¿Qué quiere?</span>, „das, was Sie möchten“ heißt <span class="es">lo que quiera</span>.'),['lo de ayer','die Sache von gestern'],['a lo mejor','vielleicht'],['por lo menos','wenigstens']])+
ph([['Lo bueno es que no llueve.','Das Gute ist, dass es nicht regnet.'],['Eso es lo que quiero.','Das ist, was ich möchte.'],['Lo mismo para mí, por favor.','Für mich dasselbe, bitte.'],['No entiendo lo que dice.','Ich verstehe nicht, was Sie sagen.']])},

{g:G,t:'por oder para: zwei Pfeile',h:
'<p><b>para</b> ist ein Pfeil <b>nach vorn</b> auf ein Ziel. <b>por</b> ist ein Pfeil <b>zurück</b> auf den Grund oder <b>mitten hindurch</b>.</p>'+
tab(['Satz','Pfeil'],[
['Lo hago para usted.','für Sie bestimmt, Sie bekommen es'],
['Lo hago por usted.','Ihretwegen oder an Ihrer Stelle'],
note('Falle','Nach „danke“ steht nie <i>para</i>: <span class="es">Gracias por la ayuda.</span> Der Dank zeigt zurück auf den Grund.'),
['Vamos para la playa.','Ziel: Richtung Strand'],
['Vamos por la playa.','hindurch: am Strand entlang'],
['Voy por el pan.','ich gehe Brot holen'],
['Para mí, es caro.','meiner Meinung nach'],
['Por mí, está bien.','von mir aus']])+
'<p><b>Feste Ausdrücke</b> haben fast immer <i>por</i>. Lern sie als ein Wort:</p>'+
'<p class="words"><b>por favor</b> <span>bitte</span> · <b>por fin</b> <span>endlich</span> · <b>por ejemplo</b> <span>zum Beispiel</span> · <b>por eso</b> <span>deshalb</span> · <b>por supuesto</b> <span>natürlich</span> · <b>por aquí</b> <span>hier entlang</span> · <b>por lo general</b> <span>im Allgemeinen</span> · <b>por la mañana</b> <span>morgens</span></p>'},

{g:G,t:'Verben mit fester Präposition',h:
'<p>Die Präposition passt selten zum Deutschen. Lern sie als Teil des Verbs, am besten mit einem Bild.</p>'+
note('Falle','Umgekehrt brauchen einige deutsche Präpositionsverben im Spanischen <b>keine</b>: <i>esperar el bus</i> auf den Bus warten · <i>buscar el hotel</i> nach dem Hotel suchen · <i>mirar el mar</i> aufs Meer schauen · <i>pedir la cuenta</i> um die Rechnung bitten.')+
tab(['Spanisch','Deutsch','Eselsbrücke'],[
['soñar con','träumen von','man träumt <i>mit</i> jemandem'],
['casarse con','heiraten','<i>mit</i> jemandem die Ehe schließen'],
['contar con','zählen auf','<i>mit</i> jemandem rechnen'],
['pensar en','denken an','die Gedanken sind <i>in</i> der Sache'],
['confiar en','vertrauen','Vertrauen <i>in</i> jemanden'],
['fijarse en','achten auf','den Blick <i>in</i> etwas verankern'],
['enamorarse de','sich verlieben in','der Pfeil kommt <i>von</i> dort'],
['depender de','abhängen von','wie im Deutschen'],
['acordarse de','sich erinnern an','Erinnerung <i>von</i> etwas'],
['tratar de + Inf.','versuchen zu',''],
['dejar de + Inf.','aufhören zu','<i>von</i> etwas ablassen'],
['empezar a + Inf.','anfangen zu','Pfeil nach vorn'],
['volver a + Inf.','etwas wieder tun','„zurückkehren zu“'],
['ayudar a + Inf.','helfen zu','']])+
ph([['Volvimos a comer ahí.','Wir haben noch einmal dort gegessen.'],['Dejó de llover.','Es hat aufgehört zu regnen.'],['¿En qué piensa?','Woran denken Sie?'],['Depende del clima.','Das hängt vom Wetter ab.']])},

{g:G,t:'Subjuntivo in einer Frage',h:
'<p>Prüffrage: <b>Stelle ich etwas fest, oder wirke ich darauf ein?</b> Feststellung → Indikativ. Wunsch, Gefühl, Zweifel, noch nicht passiert → Subjuntivo.</p>'+
tab(['Feststellung','Einwirkung oder offen'],[
['Creo que <b>viene</b>.','No creo que <b>venga</b>.'],
['Sé que <b>está</b> aquí.','Espero que <b>esté</b> aquí.'],
note('Merke','Drei Sätze, die du sofort brauchen kannst: <span class="es">¡Que le vaya bien!</span> Alles Gute! · <span class="es">Que descanse.</span> Schlafen Sie gut. · <span class="es">¡Que aproveche!</span> / <span class="es">¡Buen provecho!</span> Guten Appetit!'),
['Dice que <b>paga</b>. <span class="gloss">er sagt, dass er zahlt</span>','Dice que <b>pague</b>. <span class="gloss">er sagt, ich soll zahlen</span>'],
['Cuando <b>llego</b>, como. <span class="gloss">immer</span>','Cuando <b>llegue</b>, como. <span class="gloss">künftig</span>']])+
'<p>Und nur, wenn sich das <b>Subjekt ändert</b>. Bleibt es gleich, reicht der Infinitiv:</p>'+
ph([['Quiero ir.','Ich will gehen. (ich – ich)'],['Quiero que usted vaya.','Ich will, dass Sie gehen. (ich – Sie)']])},

{g:G,t:'Irreale Sätze: wenn ich wäre, hätte, könnte',h:
'<p>Drei Sorten von „wenn“. Entscheidend ist, <b>wie wahrscheinlich</b> die Sache ist.</p>'+
tab(['Beispiel','wenn-Teil','anderer Teil'],[
['Si llueve, me quedo.','<b>möglich:</b> Präsens','Präsens oder Futur'],
['Si lloviera, me quedaría.','<b>unwahrscheinlich oder ausgedacht:</b> Subjuntivo Imperfecto','Konditional'],
['Si hubiera llovido, me habría quedado.','<b>vorbei und nicht passiert:</b> <i>hubiera</i> + Partizip','<i>habría</i> + Partizip'],
note('Falle','Deutsch sagt oft zweimal „würde“ oder „hätte“, Spanisch wechselt die Form. Merkvers: <b>Nach <i>si</i> steht nie <i>-ría</i>.</b>')])+
'<p><b>Die Form</b> kommt immer aus der <i>ellos</i>-Form des Indefinido: <i>-ron</i> weg, <i>-ra</i> dran.</p>'+
tab(['tener','Deutsch'],[['yo tuviera','ich hätte'],['tú tuvieras','du hättest'],['él, usted tuviera','er hätte, Sie hätten'],['nosotros tuviéramos','wir hätten'],['vosotros tuvierais','ihr hättet'],['ellos, ustedes tuvieran','sie hätten, ihr hättet']])+
'<p><b>Diese acht brauchst du ständig:</b></p>'+
tab(null,[['fuera','wäre (ser), ginge (ir)'],['estuviera','wäre (estar)'],['tuviera','hätte'],['pudiera','könnte'],['supiera','wüsste'],['quisiera','wollte, möchte'],['hiciera','machte, täte'],['hubiera','hätte (Hilfsverb), gäbe es']])+
'<p><b>Ohne <i>si</i>, gleiche Form:</b></p>'+
ph([['Ojalá pudiera quedarme.','Könnte ich doch bleiben!'],
note('Merke','<i>Ojalá pueda</i>: hoffentlich kann ich, es ist noch offen. <i>Ojalá pudiera</i>: könnte ich doch, es geht wohl nicht.'),
['Habla como si fuera de aquí.','Er spricht, als wäre er von hier.'],['Yo que usted, no lo haría.','An Ihrer Stelle würde ich es nicht tun.'],['Si no fuera por usted, estaríamos perdidos.','Ohne Sie wären wir verloren.'],['¿Y si fuéramos al mar?','Und wenn wir ans Meer führen?']])},

{g:G,t:'„Er sagte, dass …“: indirekte Rede',h:
'<p>Steht das Verb des Sagens in der Vergangenheit (<i>dijo, me contó, preguntó</i>), rückt alles eine Zeit zurück.</p>'+
tab(['gesagt','wiedergegeben','Regel'],[
['«Estoy cansado.»',E('Dijo que estaba cansado.'),'Präsens → Imperfecto'],
note('Falle','Das deutsche „er sei müde“ verleitet zum Subjuntivo. Beim bloßen Berichten steht er im Spanischen <b>nie</b>.'),
['«Llegué ayer.»',E('Dijo que había llegado el día anterior.'),'Indefinido → <i>había</i> + Partizip'],
['«Lo llamaré.»',E('Dijo que me llamaría.'),'Futur → Konditional'],
['«Espere aquí.»',E('Me dijo que esperara ahí.'),'Aufforderung → Subjuntivo Imperfecto'],
note('Merke','Genau hier entscheidet die Form über den Sinn: <span class="es">Dijo que venía</span> er sagte, er komme. <span class="es">Dijo que viniera</span> er sagte, ich solle kommen.'),
['«¿Tiene hambre?»',E('Me preguntó si tenía hambre.'),'Ja-Nein-Frage → <i>si</i>'],
['«¿Dónde vive?»',E('Me preguntó dónde vivía.'),'Fragewort bleibt, mit Akzent']])+
'<p><b>Auch Zeit und Ort wandern mit:</b></p>'+
tab(null,[['hoy → ese día','heute → an dem Tag'],['ayer → el día anterior','gestern → am Tag davor'],['mañana → al día siguiente','morgen → am nächsten Tag'],['aquí → ahí, allí','hier → dort']])+
'<p><b>Gilt das Gesagte noch,</b> bleibt die Zeit oft stehen: <i>Me dijo que es médico.</i></p>'+
ph([['Me contó que se había casado.','Sie hat mir erzählt, dass sie geheiratet hat.'],['Me pidió que le ayudara.','Er bat mich, ihm zu helfen.'],['Dicen que va a llover.','Es soll regnen. (Präsens: nichts rückt)']])},

{g:W,t:'Deutsche Wörter ohne Gegenstück',h:
'<p>Für diese Wörter gibt es keine Vokabel, sondern eine Konstruktion.</p>'+
'<p><b>werden</b> — je nachdem, wie die Veränderung kommt</p>'+
tab(null,[['ponerse','vorübergehend: <i>se puso rojo</i> er wurde rot'],['hacerse','mit eigenem Zutun: <i>se hizo médico</i> er wurde Arzt'],['volverse','bleibend, ohne Absicht: <i>se volvió loco</i> er wurde verrückt'],['convertirse en','Verwandlung in etwas anderes'],['enojarse, cansarse …','oft gibt es ein eigenes Verb: <i>enojarse</i> wütend werden · <i>cansarse</i> müde werden · <i>mejorar</i> besser werden']])+
'<p><b>lassen</b></p>'+
tab(null,[['dejar','zulassen, zurücklassen: <i>Déjeme ver.</i> Lassen Sie mich sehen.'],['mandar a + Inf.','in Auftrag geben: <i>Mandé a lavar la ropa.</i> Ich habe die Wäsche waschen lassen.'],['se puede','„lässt sich“: <i>No se puede abrir.</i> Es lässt sich nicht öffnen.']])+
'<p><b>doch, mal, gern, man, eigentlich</b></p>'+
tab(null,[['¡Claro que sí!','doch! (Widerspruch)'],['un momentito','„mal“ kurz: die Verkleinerung macht den Satz weich'],['Me gusta nadar.','ich schwimme gern'],
note('Falle','„Ich mag <b>gern</b> …“ mit <i>querer</i>? <i>Te quiero</i> heißt „ich hab dich lieb“. Für Dinge und Tätigkeiten immer <i>gustar</i>.'),['Con gusto.','gern! (Zusage)'],['uno nunca sabe','man weiß nie — <i>uno</i>, wenn man sich mitmeint'],['en realidad','eigentlich, in Wirklichkeit'],['Dicen que es bueno.','es soll gut sein (man sagt es)']])},

{g:W,t:'Falsche Freunde für Deutsche',h:
tab(['Spanisch','heißt','und das Deutsche?'],[
['la carta','Brief, Speisekarte','Bankkarte <i>la tarjeta</i>, Landkarte <i>el mapa</i>'],
['el vaso','Trinkglas','Vase <i>el florero</i>'],
['alto','hoch, groß; auf Schildern: Stopp','alt <i>viejo</i>'],
['el gimnasio','Fitnessstudio','Gymnasium <i>el colegio</i>'],
['la firma','Unterschrift','Firma <i>la empresa</i>'],
['el regalo','Geschenk','Regal <i>el estante</i>'],
['el mantel','Tischdecke','Mantel <i>el abrigo</i>'],
['el arte','Kunst','Art <i>el tipo, la manera</i>'],
['el rato','Weile','Ratte <i>la rata</i>'],
['el concurso','Wettbewerb','Konkurs <i>la quiebra</i>'],
['el compromiso','Verpflichtung, Verlobung','Kompromiss <i>el acuerdo</i>'],
['la demostración','Vorführung, Beweis','Demonstration <i>la manifestación</i>'],
['el éxito','Erfolg','(engl. exit) Ausgang <i>la salida</i>'],
['la infusión','Kräutertee','Infusion am Tropf <i>el suero</i>'],
['el bombero','Feuerwehrmann','Bomber <i>el bombardero</i>'],
['caliente','heiß, bei Dingen','mir ist heiß <i>tengo calor</i>'],
note('Falle','<i>Estoy caliente</i> heißt, dass man erregt ist. Dir ist heiß: <span class="es">Tengo calor.</span>')])},

{g:W,t:'Wörter erraten: Endungen umbauen',h:
'<p>Hunderte Fremdwörter kennst du schon. Tausch die Endung, das Geschlecht bekommst du gratis dazu.</p>'+
tab(['Endung','Deutsch','Beispiel'],[
['-ción (la)','-tion','la situación, la información'],
['-dad (la)','-tät','la universidad, la realidad'],
['-ía (la)','-ie','la fotografía, la energía'],
note('Falle','Die Schreibung ist schlichter als im Deutschen: kein <i>ph, th, tt, mm</i>. Also <i>foto, teatro, inmediato</i>. Verdoppelt werden nur <b>c, r, l, n</b> — wie in <i><b>C</b>a<b>r</b>o<b>l</b>i<b>n</b>a</i>, zum Beispiel <i>acción, perro, calle, innovar</i>.'),
['-ura (la)','-ur','la cultura, la temperatura'],
['-encia (la)','-enz','la existencia, la frecuencia'],
['-ismo (el)','-ismus','el turismo, el optimismo'],
['-ista (el / la)','-ist','el turista, la turista'],
['-ente (el / la)','-ent','el presidente, el paciente'],
['-ico / -ica','-isch','típico, romántico'],
['-ivo / -iva','-iv','activo, positivo'],
['-mente','(Adverb)','normalmente, exactamente']])+
'<p><b>Verkleinern und verstärken</b></p>'+
tab(null,[['-ito / -ita','klein, nett, höflich: <i>un cafecito</i>'],
note('Tico','Nach <i>t</i> sagt man in Costa Rica gern <b>-tico</b> statt <i>-tito</i>: <i>chiquitico, momentico</i>. Daher kommt der Name <b>Ticos</b>.'),['-ísimo / -ísima','extrem: <i>buenísimo, riquísimo</i>'],['-ería','Geschäft: <i>panadería, heladería, ferretería</i>'],['-ero / -era','Person oder Behälter: <i>salonero</i> Kellner, <i>salero</i> Salzstreuer']])},

{g:W,t:'Lehrbuch-Spanisch und Costa Rica',h:
'<p>Viele Kurse lehren Wörter aus Spanien. Man versteht sie meist, aber vor Ort hörst du rechts.</p>'+
note('Merke','<i>c</i> vor <i>e, i</i> und <i>z</i> sprichst du immer als scharfes <i>s</i>, nie gelispelt.')+
tab(['Costa Rica','Spanien','Deutsch'],[
['el carro','el coche','Auto'],['manejar','conducir','fahren'],['parquear','aparcar','parken'],
['tomar, agarrar','coger','nehmen'],
note('Falle','<b>coger</b> ist in Spanien ein harmloses „nehmen“, in weiten Teilen Lateinamerikas ein vulgäres Wort für Sex. Sag <span class="es">tomar el bus</span> oder <span class="es">agarrar</span>.'),
['el celular','el móvil','Handy'],['la computadora','el ordenador','Computer'],
['el jugo','el zumo','Saft'],['la papa','la patata','Kartoffel'],['la pajilla','la pajita','Strohhalm'],
['el salonero','el camarero','Kellner'],['el tiquete','el billete','Fahrschein'],['los anteojos','las gafas','Brille'],
['el apartamento','el piso','Wohnung'],['ustedes','vosotros','ihr'],['Está bien.','Vale.','Okay.']])},

{g:W,t:'Satzbau: deutsche Gewohnheiten ablegen',h:
'<p>Spanisch bleibt fast immer bei <b>Wer – tut – was – wo – wann</b>. Das meiste, was Deutsch mit der Wortstellung macht, fällt einfach weg.</p>'+
dtab(['Deutsch macht','Spanisch macht'],[
['Verb ans Ende: „…, dass er heute <b>kommt</b>“','Verb bleibt vorn: '+E('Creo que viene hoy.')],
['Umstellen: „Heute <b>gehe ich</b> …“','nichts umstellen: '+E('Hoy voy a la playa.')],
['Klammer: „Wir <b>haben</b> schon <b>bezahlt</b>“','<i>haber</i> und Partizip bleiben zusammen: '+E('Ya hemos pagado.')],
note('Falle','Zwischen <i>hemos</i> und <i>pagado</i> passt kein einziges Wort. <i>ya, no, siempre</i> stehen davor: <span class="es">No hemos pagado.</span>'),
['„nicht“ irgendwo hinten','<i>no</i> direkt vor dem Verb: '+E('No trabajo hoy.')],
['„es“ als Platzhalter','kein Wort dafür: '+E('Llueve. Es tarde. Es difícil.')],
['Besitz mit -s: „Anas Haus“','mit <i>de</i>: '+E('la casa de Ana')],
['Relativsatz mit Komma, „der, die, das“','meist nur <i>que</i>: '+E('el señor que vive aquí')]])+
'<p><b>Zusammengesetzte Wörter liest du von hinten nach vorn</b> und verbindest sie mit <i>de</i>:</p>'+
ph([['la llave del cuarto','Zimmerschlüssel → Schlüssel des Zimmers'],['el jugo de naranja','Orangensaft → Saft von Orange'],['la parada de bus','Bushaltestelle → Haltestelle von Bus'],['los anteojos de sol','Sonnenbrille → Brille von Sonne'],
note('Merke','Beschreibt das hintere Wort nur die <b>Art</b>, steht es ohne Artikel: <span class="es">jugo de naranja</span>. Meint es etwas <b>Bestimmtes</b>, kommt der Artikel dazu: <span class="es">la llave del cuarto</span>, der Schlüssel zu unserem Zimmer.')])},

{g:W,t:'wenn, als, ob, aber: ein Wort reicht nicht',h:
'<p>Kleine deutsche Wörter mit mehreren Übersetzungen. Entscheidend ist, was du meinst.</p>'+
dtab(['Deutsch','Spanisch','Beispiel'],[
['wenn = falls','<b>si</b>',E('Si llueve, nos quedamos.')],
['wenn = sobald, immer wenn','<b>cuando</b>',E('Cuando llueve, leo.')],
['als = damals','<b>cuando</b>',E('Cuando llegamos, llovía.')],
['als im Vergleich','<b>que</b>',E('Es más caro que ayer.')],
['als = in der Rolle','<b>como</b>',E('Trabajo como guía.')],
['ob','<b>si</b>',E('No sé si está abierto.')],
['aber','<b>pero</b>',E('Es caro, pero bueno.')],
['sondern','<b>sino</b>',E('No es té, sino café.')],
note('Falle','<i>sino</i> steht nur nach einer Verneinung, die du berichtigst. Folgt ein gebeugtes Verb, heißt es <i>sino que</i>: <span class="es">No llovió, sino que hizo sol.</span>'),
['weil, mitten im Satz','<b>porque</b>',E('No salimos porque llueve.')],
['weil, am Satzanfang','<b>como</b>',E('Como llueve, no salimos.')],
note('Merke','<i>por qué</i> warum? · <i>porque</i> weil · <i>por</i> + Substantiv wegen: <span class="es">por la lluvia</span>'),
['erst = nicht früher','<b>no … hasta</b>',E('No abren hasta las diez.')],
['erst = nicht mehr als','<b>apenas</b>',E('Apenas son las ocho.')],
['noch = weiterhin','<b>todavía</b>',E('Todavía llueve.')],
['noch = zusätzlich','<b>más</b>, <b>otro</b>',E('¿Algo más? Otro café, por favor.')],
['bis = Zeitraum','<b>hasta</b>',E('Nos quedamos hasta el lunes.')],
['bis = Frist','<b>para</b>',E('Lo necesito para el lunes.')],
['so = auf diese Weise','<b>así</b>',E('Se hace así.')],
['so = dermaßen','<b>tan</b>',E('No es tan caro.')],
['zu = übertrieben','<b>demasiado</b>',E('Es demasiado caro.')]])},

{g:W,t:'Zehn Fehler, die Deutsche verraten',h:
'<p>Verstanden wirst du trotzdem. Aber wer diese zehn vermeidet, klingt sofort eine Stufe besser.</p>'+
dtab(['statt','sagst du','weil'],[
['<s>Estoy de Alemania.</s>',E('Soy de Alemania.'),'Herkunft ist ein Etikett → <i>ser</i>'],
['<s>Soy un médico.</s>',E('Soy médico.'),'Beruf ohne Artikel'],
note('Merke','Mit Adjektiv kommt der Artikel zurück: <span class="es">Es un médico muy bueno.</span>'),
['<s>Soy frío.</s>',E('Tengo frío.'),'Empfindungen mit <i>tener</i>'],
['<s>Conozco María.</s>',E('Conozco a María.'),'persönliches <i>a</i> vor Menschen'],
['<s>Voy nadar.</s>',E('Voy a nadar.'),'<i>ir</i> braucht das <i>a</i>'],
['<s>Quiero a nadar.</s>',E('Quiero nadar.'),'<i>querer</i> braucht es nicht'],
['<s>un amigo de mí</s>',E('un amigo mío'),'„ein Freund von mir“ hat eine eigene Form'],
note('Merke','<i>mío, tuyo, suyo, nuestro, vuestro, suyo</i>, angeglichen an die Sache: <span class="es">unas amigas nuestras</span>'),
['<s>Me lavo mis manos.</s>',E('Me lavo las manos.'),'Körperteile und Kleidung mit Artikel, das <i>me</i> sagt schon, wessen'],
['<s>Yo gusto el café.</s>',E('Me gusta el café.'),'der Kaffee ist das Subjekt'],
['<s>Es buen tiempo.</s>',E('Hace buen tiempo.'),'Wetter mit <i>hacer</i>']])},

{g:W,t:'Falsche Freunde aus dem Englischen',h:
'<p>Fehlt ein Wort, greift man gern zum Englischen und hängt ein <i>-o</i> dran. Oft klappt das. Hier nicht:</p>'+
tab(['Spanisch','heißt','und das englische Wort?'],[
['embarazada','schwanger','<i>embarrassed</i>: '+E('Me da vergüenza.')],
note('Tico','In Costa Rica reicht dafür <span class="es">¡Qué pena!</span>'),
['actualmente','zurzeit','<i>actually</i>: '+E('en realidad')],
['la ropa','Kleidung','<i>rope</i>: '+E('la cuerda')],
['la sopa','Suppe','<i>soap</i>: '+E('el jabón')],
['la librería','Buchhandlung','<i>library</i>: '+E('la biblioteca')],
['sensible','empfindlich, sensibel','<i>sensible</i>: '+E('sensato')],
['asistir a','teilnehmen an','<i>to assist</i>: '+E('ayudar')],
['realizar','durchführen','<i>to realize</i>: '+E('darse cuenta de')],
['soportar','ertragen','<i>to support</i>: '+E('apoyar')],
note('Falle','<span class="es">No lo soporto</span> heißt „Ich kann ihn nicht ausstehen“, nicht „Ich unterstütze ihn nicht“.'),
['molestar','stören','<i>to molest</i>: '+E('acosar')],
['pretender','beabsichtigen','<i>to pretend</i>: '+E('fingir')],
['la carpeta','Mappe, Ordner','<i>carpet</i>: '+E('la alfombra')],
['presentar','jemanden vorstellen','<i>to introduce</i> ist hier nicht <i>introducir</i> (hineinstecken)']])+
ph([['Le presento a mi esposa.','Darf ich Ihnen meine Frau vorstellen?']])},

{g:W,t:'Wortfamilien: eins lernen, drei bekommen',h:
'<p>Kennst du das Verb, kannst du Sache und Person oft selbst bauen.</p>'+
tab(['Verb','die Sache','die Person'],[
['viajar <span class="gloss">reisen</span>',E('el viaje'),E('el viajero')],
['trabajar <span class="gloss">arbeiten</span>',E('el trabajo'),E('el trabajador')],
['vender <span class="gloss">verkaufen</span>',E('la venta'),E('el vendedor')],
['comprar <span class="gloss">kaufen</span>',E('la compra'),E('el comprador')],
['cocinar <span class="gloss">kochen</span>',E('la cocina'),E('el cocinero')],
['jugar <span class="gloss">spielen</span>',E('el juego'),E('el jugador')],
['pescar <span class="gloss">fischen</span>',E('la pesca'),E('el pescador')]])+
'<p><b>Der beste Trick:</b> Das weibliche Partizip ist oft schon das Substantiv.</p>'+
tab(['Verb','Substantiv','Deutsch'],[
['entrar',E('la entrada'),'Eingang, Eintrittskarte, Vorspeise'],
['salir',E('la salida'),'Ausgang, Abfahrt'],
['llegar',E('la llegada'),'Ankunft'],
['parar',E('la parada'),'Haltestelle'],
['comer',E('la comida'),'Essen'],
['beber',E('la bebida'),'Getränk'],
['mirar',E('la mirada'),'Blick']])+
'<p><b>Vorsilben</b> drehen die Bedeutung um oder wiederholen sie:</p>'+
tab(null,[
['desaparecer','<i>des-</i> Gegenteil: verschwinden (<i>aparecer</i> auftauchen)'],
['imposible','<i>in-, im-</i> nicht: unmöglich'],
note('Merke','Vor <i>r</i> und <i>l</i> verschmilzt es: <span class="es">irregular, ilegal</span>.'),
['rellenar','<i>re-</i> wieder: nachfüllen, ausfüllen (<i>llenar</i> füllen)']])},

{g:S,t:'Dir fehlt ein Wort? Umschreib es',h:
'<p>Das ist die nützlichste Fähigkeit beim Sprechen überhaupt. Nicht stocken, sondern bauen: <b>Oberbegriff + wozu es dient oder wie es aussieht</b>.</p>'+
tab(['Baustein','Deutsch','Beispiel'],[
['Es una cosa para …','ein Ding zum …',E('Es una cosa para abrir botellas.')],
['Es como …, pero …','wie …, nur …',E('Es como una chaqueta, pero sin mangas.')],
['Es un tipo de …','eine Art …',E('Es un tipo de fruta.')],
['Es lo contrario de …','das Gegenteil von …',E('Es lo contrario de barato.')],
['Es una persona que …','jemand, der …',E('Es una persona que arregla carros.')],
['Es un lugar donde …','ein Ort, wo …',E('Es un lugar donde venden pan.')],
['Se usa para …','man benutzt es zum …',E('Se usa para cocinar.')],
note('Merke','Häng immer die Frage nach dem Wort an: <span class="es">¿Cómo se dice eso?</span> Ein Wort, das du gerade gebraucht hast, vergisst du kaum wieder.')])+
'<p><b>So klingt das im Laden:</b></p>'+
ph([['Disculpe, busco una cosa para la lluvia.','Entschuldigung, ich suche etwas gegen Regen.'],['Es como un techo pequeño. Se lleva en la mano.','Wie ein kleines Dach. Man trägt es in der Hand.'],['—¡Ah, un paraguas! —¡Eso, un paraguas!','Ach, einen Regenschirm! Genau, einen Regenschirm!']])},

{g:S,t:'Form vergessen? Weich auf den Infinitiv aus',h:
'<p>Fällt dir mitten im Satz die Endung nicht ein, nimm einen dieser Anfänge. Danach steht das Verb immer in der Grundform, hier <i>pagar</i>.</p>'+
tab(['Satz','Deutsch','gut für'],[
['Voy a pagar.','ich werde zahlen','Zukunft'],
['Acabo de pagar.','ich habe gerade gezahlt','eben erst Passiertes'],
note('Falle','<i>acabo de</i> gilt nur für „gerade eben“. Für gestern brauchst du das Indefinido: <span class="es">Ayer pagué.</span>'),
['Tengo que pagar.','ich muss zahlen','Pflicht'],
['¿Puedo pagar?','kann ich zahlen?','Erlaubnis'],
['¿Se puede pagar aquí?','kann man hier zahlen?','„kann man“'],
['Hay que pagar.','man muss zahlen','„man muss“'],
['Me gustaría pagar.','ich würde gern zahlen','Wünsche'],
['Se me olvidó pagar.','ich habe vergessen zu zahlen','Missgeschicke'],
['Volví a pagar.','ich habe noch einmal gezahlt','„wieder“'],
['Falta pagar.','es muss noch bezahlt werden','Offenes'],
note('Falle','Der Trick klappt nur, solange beide Verben <b>dieselbe Person</b> meinen. „Soll ich zahlen?“ sind zwei: <span class="es">¿Quiere que pague?</span>')])+
tab(['ir a + Infinitiv','Deutsch'],[['yo voy a pagar','ich werde zahlen'],['tú vas a pagar','du wirst zahlen'],['él, usted va a pagar','er wird, Sie werden zahlen'],['nosotros vamos a pagar','wir werden zahlen'],['vosotros vais a pagar','ihr werdet zahlen'],['ellos, ustedes van a pagar','sie werden, ihr werdet zahlen']])},

{g:S,t:'Zeit gewinnen: Füllwörter statt „äh“',h:
'<p>Pausen machen alle. Mit einem spanischen Füllwort klingt die Pause nach Spanisch, und niemand springt dir auf Englisch bei.</p>'+
tab(['Füllwort','Deutsch','wofür'],[
['este …','äh …','du suchst ein Wort'],
['bueno, …','also, na gut','Einstieg, Themenwechsel, Abschied'],
['pues, …','na ja, tja','vor einer Antwort'],
['a ver, …','mal sehen','du denkst kurz nach'],
note('Merke','<i>a ver</i> klingt genau wie <i>haber</i>. Beim Schreiben hilft die Bedeutung: „mal <b>sehen</b>“ → <i>ver</i>.'),
['es que …','es ist nämlich so','Begründung, höfliche Ausrede'],
['o sea, …','das heißt, ich meine','du formulierst neu'],
['digamos','sagen wir','ungefähre Angaben'],
['¿cómo le digo?','wie soll ich sagen?','es wird komplizierter'],
note('Tico','In Costa Rica hörst du statt <i>pues</i> oft <span class="es">diay</span>.')])+
ph([['Es que no tenemos efectivo.','Wir haben nämlich kein Bargeld.'],['A ver, déjeme pensar.','Moment, lassen Sie mich überlegen.'],['Busco este … ¿cómo se dice?','Ich suche äh … wie sagt man?'],
note('Merke','Zwei reichen für den Anfang: <b>este</b> zum Suchen, <b>es que</b> zum Begründen.')])},

{g:S,t:'Nicht verstanden? Gezielt nachfragen',h:
'<p><i>No entiendo</i> hilft dem anderen nicht weiter, er weiß ja nicht, was fehlt. Frag nach <b>genau dem Teil</b>, der dir entgangen ist.</p>'+
dtab(['Was fehlt','Was du sagst'],[
['alles, akustisch',E('¿Cómo? ¿Me lo repite, por favor?')],
['ein Wort',E('¿Qué significa «hueco»?')],
['eine Zahl, Uhrzeit',E('Perdón, ¿a qué hora?')],
['der Ort',E('Perdón, ¿dónde?')],
['die zweite Hälfte',E('Entendí hasta «la iglesia». ¿Y después?')],
['es geht zu schnell',E('¿Puede hablar más despacio?')],
['du bist nicht sicher',E('O sea, ¿mañana está cerrado?')],
note('Merke','<b>Der Echo-Trick:</b> Wiederhol das Letzte, was du verstanden hast, mit Frageton. Der andere macht von selbst dort weiter: <span class="es">¿Doscientos metros …?</span>')])+
'<p><b>Fragen, die eine brauchbare Antwort erzwingen:</b> Auf Ja-Nein-Fragen kommt aus Höflichkeit schnell ein <i>sí</i>. Offene Fragen sind sicherer.</p>'+
dtab(['lieber nicht','besser'],[
['<i>¿Es por aquí?</i>',E('¿Por dónde es?')],
['<i>¿Está lejos?</i>',E('¿Cuánto se tarda en carro?')],
['<i>¿Sale a las ocho?</i>',E('¿A qué hora sale?')],
note('Falle','Nick nie nur aus Höflichkeit. Fass lieber zusammen, was angekommen ist: <span class="es">Entonces, a la derecha y después recto, ¿verdad?</span>')])},

{g:S,t:'Beim Zuhören mitreden: kurze Reaktionen',h:
'<p>Schweigend zuhören wirkt schnell desinteressiert. Ein Wort alle paar Sätze genügt.</p>'+
tab(['Reaktion','Deutsch','bei'],[
['¿En serio?','echt?','Überraschung'],
['¡No me diga!','was Sie nicht sagen!','Überraschung'],
['¡Qué bueno!','wie schön!','guter Nachricht'],
['¡Qué dicha!','was für ein Glück!','guter Nachricht, Costa Rica'],
['¡Qué mala suerte!','so ein Pech!','schlechter Nachricht'],
['Ya veo.','ach so, verstehe','Erklärungen'],
['Me imagino.','kann ich mir vorstellen','Mitgefühl'],
['Con razón.','kein Wunder, jetzt ist es klar','wenn der Groschen fällt'],
['¿Y entonces?','und dann?','spannender Stelle']])+
'<p><b>Selbst gebaut:</b> <i>¡Qué …!</i> passt vor jedes Adjektiv und jedes Substantiv.</p>'+
ph([['¡Qué bonito!','Wie schön!'],['¡Qué calor!','So eine Hitze!'],['¡Qué playa más bonita!','Was für ein schöner Strand!'],
note('Falle','„Was für <b>ein</b> …“ steht im Spanischen nie mit <i>un, una</i>. Das Adjektiv kommt mit <i>más</i> oder <i>tan</i> hinterher: <span class="es">¡Qué casa tan grande!</span>')])+
'<p><b>„Ich auch“ hat vier Formen.</b> Antworte in der Bauart des Satzes, den du gehört hast:</p>'+
tab(['Du hörst','Du sagst','Deutsch'],[
['Estoy cansado.',E('Yo también.'),'ich auch'],
['No tengo hambre.',E('Yo tampoco.'),'ich auch nicht'],
['Me gusta el mar.',E('A mí también.'),'mir auch'],
['No me gusta el frío.',E('A mí tampoco.'),'mir auch nicht'],
note('Falle','Nach <i>me gusta, me encanta, me duele</i> nie mit <i>yo</i> antworten, immer mit <i>a mí</i>.')])},

{g:S,t:'Ein Gespräch in Gang halten',h:
'<p>Wer nur antwortet, wird abgefragt. Die Formel für ein echtes Gespräch: <b>Antwort + ein Detail + Rückfrage</b>.</p>'+
ph([['Soy de Alemania. Es mi primera vez aquí. ¿Y usted, es de esta zona?','Ich bin aus Deutschland. Ich bin zum ersten Mal hier. Und Sie, sind Sie aus der Gegend?']])+
'<p><b>Anfangen</b></p>'+
ph([['Disculpe, ¿le puedo hacer una pregunta?','Entschuldigung, darf ich Sie etwas fragen?'],
note('Falle','Eine Frage „stellt“ man mit <i>hacer</i>: <span class="es">hacer una pregunta</span>, nie <i>preguntar una pregunta</i>.'),
['¿Qué tal el día?','Wie läuft der Tag?'],['¡Qué rico huele! ¿Qué es?','Das riecht aber gut! Was ist das?']])+
'<p><b>Weiterführen</b></p>'+
ph([['¿Y a usted qué le gusta hacer?','Und was machen Sie gern?'],['¿Desde cuándo trabaja aquí?','Seit wann arbeiten Sie hier?'],['¿Y cómo es vivir aquí?','Und wie lebt es sich hier?'],['Cuénteme más.','Erzählen Sie mir mehr.'],['Hablando de comida, ¿qué me recomienda?','Apropos Essen, was empfehlen Sie mir?']])+
'<p><b>Freundlich beenden</b></p>'+
ph([['Bueno, me tengo que ir.','So, ich muss los.'],
note('Merke','<i>Bueno, …</i> kündigt den Abschied an. Hörst du es, will dein Gegenüber zum Ende kommen.'),
['Fue un gusto hablar con usted.','Es war schön, mit Ihnen zu reden.'],['No le quito más tiempo.','Ich will Sie nicht länger aufhalten.']])},

{g:S,t:'Etwas erzählen: das Gerüst',h:
'<p>Mit sieben Wörtern bekommt jede Geschichte Hand und Fuß, auch wenn die Sätze dazwischen einfach sind.</p>'+
tab(['Wort','Deutsch','Beispiel'],[
['Resulta que …','also, das war so: …',E('Resulta que íbamos a la playa.')],
['Primero …','zuerst',E('Primero empezó a llover.')],
['Luego …','dann, danach',E('Luego se nos ponchó una llanta.')],
note('Merke','„dann“ hat zwei Gesichter: <b>luego</b> der Reihe nach, <b>entonces</b> als Folge („da, also“).'),
['De repente …','plötzlich',E('De repente llegó un señor.')],
['Entonces …','da, also',E('Entonces nos ayudó.')],
['Al final …','am Ende',E('Al final tomamos café en su casa.')],
['Total, que …','kurz und gut',E('Total, que no vimos la playa.')]])+
note('Merke','Zeiten: Was gerade lief, steht im Imperfecto (<i>íbamos</i>). Was dann passierte, steht im Indefinido (<i>empezó, llegó, ayudó</i>).')+
'<p><b>nach, danach, nachdem</b></p>'+
tab(null,[['después','danach: <i>Después fuimos al hotel.</i>'],['después de + Substantiv','nach: <i>después de la cena</i>'],['después de + Infinitiv','nachdem, gleiche Person: <i>después de comer</i>'],
note('Falle','<i>después la cena</i> ohne <i>de</i> geht nicht. Dasselbe bei <span class="es">antes de la cena</span>.')])},

{g:S,t:'Zustimmen, widersprechen, ausweichen',h:
dtab(['Du meinst','Du sagst'],[
['ja, genau',E('Exacto.')+' · '+E('Así es.')],
['da haben Sie recht',E('Tiene razón.')],
note('Falle','Recht <b>haben</b> ist wörtlich: <i>tener razón</i>, nie mit <i>ser</i> oder <i>estar</i>.'),
['sehe ich auch so',E('Estoy de acuerdo.')],
['kommt darauf an',E('Depende.')],
['kann sein, aber …',E('Puede ser, pero …')],
['ich sehe das anders',E('Yo lo veo diferente.')],
['überhaupt nicht',E('Para nada.')],
['keine Ahnung',E('Ni idea.')+' · '+E('No tengo idea.')],
note('Merke','Erst ein Stück zustimmen, dann widersprechen: <span class="es">Sí, entiendo, pero …</span> Ein blankes <i>No, eso es falso</i> wirkt viel härter als im Deutschen.')])+
'<p><b>Absagen, ohne jemanden zu verletzen</b></p>'+
ph([['Me encantaría, pero hoy no puedo.','Sehr gern, aber heute kann ich nicht.'],['Otro día, con mucho gusto.','Ein andermal sehr gern.'],['Muchas gracias, pero ya comimos.','Vielen Dank, aber wir haben schon gegessen.'],['No, gracias, así está bien.','Nein danke, passt so.']])},

{g:S,t:'Bitten: von direkt bis sehr höflich',h:
tab(['Satz','klingt','passt'],[
['Un café, por favor.','neutral','beim Bestellen'],
['¿Me da un café?','freundlich','überall im Alltag'],
note('Merke','Deutsch braucht „könnten Sie“, Spanisch reicht die einfache Frage: <span class="es">¿Me trae la cuenta?</span> ist nicht unhöflich.'),
['Quisiera un café.','höflich','Restaurant, Hotel'],
['¿Me podría ayudar?','sehr höflich','Fremde, Ämter'],
['¿Sería tan amable de ayudarme?','förmlich','E-Mail, Telefon'],
note('Falle','<i>Quiero un café</i> ohne <i>por favor</i> klingt fordernd. <i>quisiera</i> kostet dich eine Silbe mehr.')])+
tab(['„könnte“','Deutsch'],[['yo podría','ich könnte'],['tú podrías','du könntest'],['él, usted podría','er könnte, Sie könnten'],['nosotros podríamos','wir könnten'],['vosotros podríais','ihr könntet'],['ellos, ustedes podrían','sie könnten, ihr könntet']])+
'<p><b>Weichmacher</b>, die in jeden Satz passen:</p>'+
ph([['una preguntita','eine kurze Frage'],['si no es molestia','wenn es keine Umstände macht'],['cuando pueda','wenn Sie Zeit haben'],['¿Será que hay campo?','Ob wohl noch Platz ist?'],
note('Tico','<i>¿Será que …?</i> ist in Costa Rica eine sehr übliche, vorsichtige Art zu fragen. <i>campo</i> heißt hier Platz.')])},

{g:A,t:'Den deutschen Akzent ablegen',h:
'<p>Welcher Buchstabe wie klingt, steht im Kapitel „Aussprache“. Hier geht es um Gewohnheiten, die man uns anhört.</p>'+
dtab(['Laut','so geht es','üben mit'],[
['p, t, k','ohne Hauch. Hand vor den Mund: Du darfst keinen Luftstoß spüren.',E('papa, taco, casa')],
['s','vor Vokalen immer scharf, nie summend wie in „Sonne“',E('sopa, siete, casa')],
['Endungen','-e bleibt ein klares e, -er wird nicht zu „a“',E('noche, comer, leche')],
['ei, eu','beide Vokale einzeln: e-i, e-u',E('seis, veinte, Europa')],
note('Falle','<i>seis</i> reimt sich nicht auf „Eis“, und <i>euro</i> beginnt nicht mit „oi“.'),
['b, v','zwischen Vokalen ganz weich, die Lippen berühren sich kaum',E('nuevo, trabajo')],
['d','zwischen Vokalen wie englisch <i>th</i> in „the“',E('nada, cada, todo')],
['r','ein einziger Zungenschlag, fast wie ein sehr schnelles d',E('pero, cara, para')],
['rr, r am Anfang','mehrere Schläge',E('perro, río, arroz')],
note('Tico','In Costa Rica rollen viele das <i>rr</i> gar nicht, es klingt eher wie ein weiches englisches r. Du musst es also nicht perfekt können. Wichtig ist nur, dass <i>pero</i> und <i>perro</i> verschieden klingen.'),
['sp, st','nie „schp, scht“',E('España, estar, esposa')]])},

{g:A,t:'Warum alles wie ein einziges Wort klingt',h:
'<p>Im Deutschen setzt die Stimme vor einem Vokal kurz ab: „be|achten“. Spanisch kennt das nicht. Wörter laufen ineinander, und genau deshalb erkennst du oft selbst bekannte nicht.</p>'+
tab(['geschrieben','du hörst','Regel'],[
['los amigos','lo-samigos','Endkonsonant wandert zum nächsten Wort'],
['un hotel','u-notel','ebenso, das h ist stumm'],
['va a hablar','vablar','gleiche Vokale verschmelzen'],
['la amiga','lamiga','ebenso'],
['¿Cómo está usted?','comoestausté','verschiedene Vokale gleiten zusammen'],
note('Merke','Sprich selbst so. Wer die Wörter beim Reden verbindet, erkennt sie auch beim Hören leichter.')])+
'<p><b>Was im Alltag verschluckt wird</b> (verstehen, nicht schreiben):</p>'+
tab(['du hörst','gemeint','Deutsch'],[['pa','para','für, um zu'],['ta bien','está bien','ist gut'],['cansao','cansado','müde'],['verdá','verdad','stimmt’s'],['pos','pues','tja, also']])+
'<p><b>Wenn es zu schnell geht:</b> Übersetz nicht mit. Fang das betonte Wort jedes Satzteils auf, meist Verb und Substantiv, und bau dir den Rest zusammen.</p>'+
note('Merke','Dafür gibt es in den Einstellungen den Hörmodus: Er verdeckt bei den Karten den spanischen Text.')},

{g:A,t:'Zahlen, Preise und Uhrzeiten heraushören',h:
'<p>Zahlen kommen schnell und ohne Zusammenhang, da rettet dich kein Kontext. Diese Paare werden am häufigsten verwechselt:</p>'+
tab(['Paar','Zahlen','Unterschied'],[
['sesenta · setenta','60 · 70','<b>s</b> wie <i>seis</i>, <b>t</b> wie <i>siete</i>'],
['dos · doce','2 · 12','<i>doce</i> hat zwei Silben'],
['tres · trece','3 · 13','ebenso'],
['cincuenta · quinientos','50 · 500','<i>cin-</i> klingt „sin“, <i>quin-</i> klingt „kin“'],
['cuarenta · catorce','40 · 14','<i>-enta</i> sind immer Zehner'],
note('Merke','Endung <b>-ce</b>: 11 bis 15. Endung <b>-enta</b>: 40 bis 90. Endung <b>-cientos</b>: Hunderter, außer <i>quinientos</i>.')])+
'<p><b>Absichern:</b></p>'+
ph([['¿Seis cero o siete cero?','Sechs null oder sieben null?'],['¿Me lo puede escribir?','Können Sie es mir aufschreiben?'],['Entonces son tres mil quinientos, ¿verdad?','Also dreitausendfünfhundert, richtig?']])+
'<p><b>Uhrzeit</b></p>'+
tab(null,[['las ocho y media','halb <b>neun</b>'],
note('Falle','Spanisch zählt ab der vollen Stunde weiter. „halb neun“ ist acht <b>und</b> halb.'),
['las ocho y cuarto','Viertel nach acht'],['un cuarto para las ocho','Viertel vor acht, Lateinamerika'],['las ocho menos cuarto','Viertel vor acht, Spanien'],['las ocho en punto','Punkt acht']])},

{g:N,t:'vos verstehen: Costa Rica bis Argentinien',h:
'<p><i>vos</i> heißt „du“. Du hörst es in Costa Rica unter Freunden, in weiten Teilen Mittelamerikas und fast überall in Argentinien und Uruguay. Es ist <b>leichter als <i>tú</i></b>: Nimm den Infinitiv, tausch <i>-r</i> gegen <i>-s</i>, beton die letzte Silbe. Der Stamm ändert sich nie.</p>'+
tab(['vos','tú','Deutsch'],[
['hablás','hablas','du sprichst'],['comés','comes','du isst'],['vivís','vives','du lebst'],['tenés','tienes','du hast'],['querés','quieres','du willst'],['podés','puedes','du kannst'],
note('Merke','Nur drei tanzen aus der Reihe: <span class="es">vos sos</span> du bist · <span class="es">vos vas</span> du gehst · <span class="es">vos has</span> du hast (Perfekt).')])+
'<p><b>Befehlsform:</b> Infinitiv ohne <i>-r</i>, wieder hinten betont.</p>'+
tab(['vos','tú','Deutsch'],[['hablá','habla','sprich'],['comé','come','iss'],['vení','ven','komm'],['decí','di','sag'],['mirá','mira','schau'],
note('Falle','Von <i>ir</i> gibt es keine eigene Form, man sagt <span class="es">andá</span>.')])+
'<p><b>So sieht die ganze Reihe aus</b>, wo <i>vos</i> gilt:</p>'+
tab(['tener','Deutsch'],[['yo tengo','ich habe'],['vos tenés','du hast (sonst: tú tienes)'],['él, usted tiene','er hat, Sie haben'],['nosotros tenemos','wir haben'],['vosotros tenéis','ihr habt (nur Spanien)'],['ellos, ustedes tienen','sie haben, ihr habt']])+
ph([['¿De dónde sos?','Woher kommst du?'],['¿Vos qué querés?','Was willst du?'],['¿Te gusta?','Gefällt es dir? (te bleibt gleich)'],['Voy con vos.','Ich gehe mit dir. (nicht contigo)']])},

{g:N,t:'Spanisch anderswo: was sich ändert',h:
'<p>Dein Spanisch funktioniert in allen Ländern. Es wechseln vor allem Alltagswörter und die Anrede.</p>'+
tab(['Costa Rica','Deutsch','anderswo'],[
['el bus','Bus','Mexiko <i>el camión</i> · Argentinien <i>el colectivo</i> · Spanien <i>el autobús</i>'],
note('Falle','<i>el camión</i> ist fast überall sonst ein Lastwagen.'),
['el carro','Auto','Argentinien <i>el auto</i> · Spanien <i>el coche</i>'],
['la pajilla','Strohhalm','Mexiko <i>el popote</i> · Spanien <i>la pajita</i>'],
['los frijoles','Bohnen','Argentinien <i>los porotos</i> · Spanien <i>las judías</i>'],
['el aguacate','Avocado','Argentinien, Chile, Peru <i>la palta</i>'],
['la tortilla','Maisfladen','Spanien: Kartoffelomelett'],
['tuanis','cool','Mexiko <i>chido, padre</i> · Kolumbien <i>chévere</i> · Argentinien <i>copado</i> · Spanien <i>guay</i>'],
['mae','Kumpel, Alter','Mexiko <i>güey</i> · Kolumbien <i>parce</i> · Argentinien <i>che</i> · Spanien <i>tío</i>'],
note('Merke','Slang ist immer Heimatspanisch. <i>pura vida</i> versteht man auch in Madrid, aber dort klingt es nach Urlaub in Costa Rica.')])+
'<p><b>Wen duzt man wie?</b></p>'+
dtab(['Land','du','ihr'],[
['Costa Rica','<i>usted</i> oder <i>vos</i>','<i>ustedes</i>'],['Mexiko, Peru','<i>tú</i>','<i>ustedes</i>'],['Kolumbien','je nach Region <i>tú, usted, vos</i>','<i>ustedes</i>'],['Argentinien, Uruguay','<i>vos</i>','<i>ustedes</i>'],['Spanien','<i>tú</i>','<i>vosotros</i>']])+
'<p><b>Für Spanien umstellen</b></p>'+
ph([['¿Vosotros sois de aquí?','Seid ihr von hier? — „ihr“ unter Freunden ist vosotros, ustedes klingt förmlich'],['Hoy he comido paella.','Heute habe ich Paella gegessen. — Perfekt für alles, was heute war; in Costa Rica: Hoy comí …'],['gracias, cinco, zapato','c vor e, i und z in weiten Teilen Spaniens gelispelt wie englisch „think“'],['¿Me pone un café?','Einen Kaffee, bitte. — ¿Me regala …? würde man dort wörtlich nehmen']])},

{g:N,t:'Von A1 bis B2: wo du stehst, was als Nächstes kommt',h:
'<p>Such die Zeile, bei der du noch bejahen kannst. Die nächste ist dein Ziel.</p>'+
dtab(['Stufe','kannst du …','übe dafür'],[
['<b>A1</b>','dich vorstellen, bestellen, nach Preis und Weg fragen','Präsens, <i>ser/estar</i>, Zahlen'],
['<b>A2</b>','von gestern erzählen, Pläne machen, kleine Probleme lösen','Indefinido, <i>ir a</i>, Pronomen <i>lo, la, le</i>'],
['<b>B1</b>','eine Geschichte mit Hintergrund erzählen, deine Meinung begründen','Imperfecto gegen Indefinido, Subjuntivo nach <i>quiero que, cuando</i>, Verknüpfungen'],
['<b>B2</b>','diskutieren, Nachrichten und Serien ohne Untertitel folgen','<i>si</i>-Sätze mit „wäre, hätte“, Subjuntivo der Vergangenheit'],
note('Merke','Ab A2 fühlt es sich an, als ginge nichts mehr voran. Das ist normal: Die häufigsten Wörter kennst du schon, jedes neue taucht seltener auf. Ab hier bringen Hören und Sprechen mehr als weitere Tabellen.')])+
'<p><b>Kostprobe B2:</b> „Wenn ich Zeit hätte …“. Im <i>si</i>-Teil steht der Subjuntivo Imperfecto, im anderen der Konditional.</p>'+
tab(['tener','was dann','Deutsch'],[
['si yo tuviera tiempo','viajaría más','wenn ich Zeit hätte, würde ich mehr reisen'],['si tú tuvieras tiempo','viajarías más','wenn du'],['si él, usted tuviera tiempo','viajaría más','wenn er, wenn Sie'],['si nosotros tuviéramos tiempo','viajaríamos más','wenn wir'],['si vosotros tuvierais tiempo','viajaríais más','wenn ihr'],['si ellos, ustedes tuvieran tiempo','viajarían más','wenn sie, wenn ihr'],
note('Merke','Die Form kommt immer aus der <i>ellos</i>-Form des Indefinido: <i>tuvie<b>ron</b></i> → <i>tuvie<b>ra</b></i>, <i>fue<b>ron</b></i> → <i>fue<b>ra</b></i>, <i>hicie<b>ron</b></i> → <i>hicie<b>ra</b></i>.'),
note('Falle','Nach <i>si</i> („falls“) steht nie der Konditional, genau wie nie das Futur: nicht <i>si tendría</i>.')])+
ph([['Si fuera más barato, lo compraría.','Wenn es billiger wäre, würde ich es kaufen.'],['Yo que usted, iría en bus.','An Ihrer Stelle würde ich den Bus nehmen.']])},

{g:N,t:'Spanisch im Alltag, ohne zu verreisen',h:
'<p>Lieber jeden Tag fünf Minuten als einmal pro Woche eine Stunde. Häng es an etwas, das du ohnehin tust.</p>'+
dtab(['Wann','Was','so klingt es'],[
['beim Kochen','laut sagen, was du tust',E('Estoy cortando la cebolla.')],
['auf dem Weg','benennen, was du siehst, dann ein Adjektiv dazu',E('Una bicicleta roja. Una calle tranquila.')],
['beim Zähneputzen','den Tag in drei Sätzen: gestern, heute, morgen',E('Ayer trabajé mucho. Hoy estoy cansado. Mañana voy a descansar.')],
['beim Einkaufen','den Zettel auf Spanisch schreiben',E('huevos, pan, leche, cebolla')],
['beim Hören','Schattensprechen: einen Satz abspielen und fast gleichzeitig mitreden','trainiert Tempo und Melodie auf einmal'],
note('Merke','Fehlt dir beim Selbstgespräch ein Wort, umschreib es erst und schlag es danach nach. So findest du genau die Lücken, die du wirklich hast.')])+
'<p><b>Zu zweit:</b></p>'+
ph([['Hoy solo español hasta la cena.','Heute bis zum Abendessen nur Spanisch.'],['¿Qué fue lo mejor de su día?','Was war das Beste an Ihrem Tag?'],['Adivine: es una cosa para …','Raten Sie: Es ist ein Ding zum … (Umschreiben als Spiel)'],
note('Falle','Verbessert euch nicht mitten im Satz. Lieber hinterher <b>einen</b> Fehler ansprechen, sonst redet bald keiner mehr.')])+
'<p><b>Hören und Sehen nach Stufe</b></p>'+
dtab(['Stufe','womit'],[
['A1–A2','<b>Dreaming Spanish</b>: Podcast und Videos, langsam und fast nur auf Spanisch'],
['ab A2','Serien mit spanischem Ton <b>und spanischen</b> Untertiteln. Deutsche Untertitel liest du nur, dann hörst du nicht mehr hin.'],
['ab B1–B2','<b>Radio Ambulante</b>: Reportagen aus ganz Lateinamerika, viele verschiedene Akzente'],
note('Merke','Richtig gewählt ist es, wenn du grob folgen kannst, ohne anzuhalten. Hör eine gute Folge ruhig zweimal: Beim zweiten Mal hörst du, was beim ersten durchgerutscht ist.')])},

{g:N,t:'Vokabeln, die hängen bleiben',h:
'<p>Fünf Kniffe, die beim Behalten helfen:</p>'+
dtab(['Kniff','so geht es'],[
['<b>Erst raten, dann aufdecken</b>','Auch ein falscher Versuch hilft mehr als sofort nachzusehen.'],
['<b>Immer mit Artikel</b>','Lern '+E('la mano')+', nicht <i>mano</i>. Das Geschlecht später nachzulernen ist mühsamer.'],
['<b>Laut sprechen</b>','Mund und Ohr merken mit. Wer nur liest, erkennt das Wort später, sagt es aber nicht.'],
['<b>Eigener Satz</b>','Bau das Wort in etwas ein, das bei dir stimmt: '+E('Mi vecino tiene un perro muy viejo.')],
['<b>Ähnliches trennen</b>','Lern '+E('derecho')+' und '+E('derecha')+' nicht am selben Tag. Sitzt das erste, kommt das zweite.'],
note('Falle','Beim Abfragen ehrlich sein: „Hatte ich auf der Zunge“ ist <i>Knapp</i>, nicht <i>Saß</i>. Sonst kommt die Karte zu spät wieder.')])+
'<p><b>Ganze Stücke statt Einzelwörter.</b> Diese Brocken sitzen als Block, ohne Nachdenken über Grammatik:</p>'+
ph([['¿Me puede ayudar con esto?','Können Sie mir hiermit helfen?'],['Que yo sepa, no.','Soweit ich weiß, nicht.'],['No me acuerdo.','Ich erinnere mich nicht.'],['Tiene sentido.','Das ergibt Sinn.'],['Vale la pena.','Es lohnt sich.'],['Ya me acostumbré.','Ich habe mich schon daran gewöhnt.']])},

];
})();
