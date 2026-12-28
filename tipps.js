/* ===================== Tipps & Tricks =====================
   Erklärkapitel im Tab „Grammatik“: warum etwas so heißt, wie man es sich merkt, wo Deutsche hängen bleiben.
   Gleiche Form wie GRAM in content.js ({g,t,h}); app.js hängt die Liste hinter GRAM. Reine Daten plus drei kleine Bauhelfer. */
const TIPPS=(()=>{
/* Tabelle: erste Spalte Spanisch (antippbar), Rest Erklärung. Ein note(…) zwischen den Zeilen (auch in ph) steht direkt unter der Zeile, zu der es gehört. */
const tab=(head,rows)=>'<table>'+(head?'<tr>'+head.map(x=>'<th>'+x+'</th>').join('')+'</tr>':'')+rows.map(r=>typeof r==='string'?'<tr class="nr"><td colspan="'+rows[0].length+'">'+r+'</td></tr>':'<tr>'+r.map((x,i)=>'<td class="'+(i?'de':'mono')+'">'+x+'</td>').join('')+'</tr>').join('')+'</table>';
const ph=rows=>'<ul class="phr">'+rows.map(r=>typeof r==='string'?'<li class="nr">'+r+'</li>':'<li><span class="es">'+r[0]+'</span> <span class="gloss">'+r[1]+'</span></li>').join('')+'</ul>';
const note=(tag,x)=>'<div class="note'+(tag==='Falle'?'':' t')+'"><span class="tag">'+tag+'</span>'+x+'</div>';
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

];
})();
