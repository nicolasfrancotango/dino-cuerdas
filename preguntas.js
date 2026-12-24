/* Dino Cuerdas · pregunta extra al terminar la partida.
   Cada pregunta: P("pregunta", ["respuesta correcta", "otra", "otra", "otra"], "explicación").
   La primera opción es siempre la correcta; al mostrarlas se mezclan.
   Para agregar o cambiar preguntas, editá las listas de abajo. */
(function(){
const P=(q,ops,exp)=>({q,ops,exp});
const NOM={violin:"violín",viola:"viola",chelo:"chelo",contrabajo:"contrabajo"};
const STR={violin:["sol","re","la","mi"],viola:["do","sol","re","la"],chelo:["do","sol","re","la"],contrabajo:["mi","la","re","sol"]};

/* ── Instrumentos de cuerda: técnica, luthería, intérpretes y repertorio ── */
const INSTRUMENTOS=[
  P("¿En qué ciudad italiana trabajaron los luthiers Amati, Stradivari y Guarneri?",["Cremona","Venecia","Florencia","Nápoles"],"Cremona fue el gran centro de la luthería entre los siglos XVI y XVIII."),
  P("¿Entre qué siglos vivió Antonio Stradivari?",["XVII y XVIII","XV y XVI","XVIII y XIX","XIX y XX"],"Vivió aproximadamente entre 1644 y 1737."),
  P("¿Qué madera se usa tradicionalmente para la tapa de un violín?",["Abeto","Arce","Ébano","Palo de rosa"],"Abeto para la tapa; arce para el fondo, los aros y el mástil."),
  P("¿Qué madera se usa tradicionalmente para el fondo y los aros?",["Arce","Abeto","Pino","Caoba"],"El arce flameado es el clásico de los fondos."),
  P("¿De qué madera suele ser el diapasón?",["Ébano","Abeto","Arce","Cedro"],"El ébano es muy duro y resiste el desgaste de los dedos."),
  P("¿Cuál es la madera más apreciada para hacer arcos?",["Pernambuco","Ébano","Abeto","Roble"],"El pernambuco viene de Brasil; hoy también se usan fibra de carbono y otras maderas."),
  P("¿Qué arquetero francés definió el arco moderno a fines del siglo XVIII?",["François Tourte","Jean-Baptiste Vuillaume","Nicolò Amati","Giovanni Battista Viotti"],"Tourte fijó la curva cóncava de la vara, el largo y el peso del arco actual."),
  P("Comparado con el arco moderno, el arco barroco es…",["Más corto y con la vara curvada hacia afuera","Más largo y más pesado","Exactamente igual","De metal"],"La vara convexa y el menor peso dan una articulación más liviana."),
  P("¿De qué material eran las cuerdas antes del metal y las sintéticas?",["Tripa","Seda","Nailon","Cobre"],"Eran de tripa de oveja; hoy se siguen usando en música antigua."),
  P("¿Qué es el alma del instrumento?",["Un palito de abeto entre la tapa y el fondo","El nombre del puente","La parte de adentro del arco","La primera cuerda"],"Transmite la vibración de la tapa al fondo; moverla unos milímetros cambia el sonido."),
  P("¿Qué es la barra armónica?",["Una tira de madera pegada bajo la tapa, del lado de las cuerdas graves","La parte del arco donde van las cerdas","La pieza que sostiene las cuerdas en el clavijero","Una cuerda de repuesto"],"Refuerza la tapa y ayuda a la respuesta en el registro grave."),
  P("¿Qué es la scordatura?",["Afinar las cuerdas distinto de lo habitual","Tocar desafinado a propósito en una sola nota","Tocar sin arco","Tocar con la sordina puesta"],"Biber la usa en sus Sonatas del Rosario; Mahler y Saint-Saëns también."),
  P("¿Qué compositor barroco escribió las Sonatas del Rosario, casi todas con scordatura?",["Heinrich Biber","Antonio Vivaldi","Arcangelo Corelli","Georg Philipp Telemann"],"Cada sonata pide una afinación distinta del violín."),
  P("¿Qué significa sul ponticello?",["Tocar muy cerca del puente","Tocar sobre el diapasón","Tocar con la madera","Tocar en la punta"],"Da un sonido metálico, lleno de armónicos agudos."),
  P("¿Qué significa sul tasto?",["Tocar con el arco sobre el diapasón","Tocar cerca del puente","Tocar con la madera del arco","Tocar en la cuerda más grave"],"Da un sonido velado y suave, casi como una flauta."),
  P("¿Qué es el spiccato?",["Un golpe de arco que rebota sobre la cuerda","Tocar ligado en un solo arco","Tocar con el dedo","Tocar muy cerca del puente"],"El arco sale de la cuerda entre nota y nota."),
  P("¿Qué es el martelé?",["Un golpe con ataque marcado y la nota separada de la siguiente","Un arco que rebota","Un trémolo muy rápido","Tocar con la madera"],"Martelé = martillado: cada nota empieza con un ataque claro y se corta."),
  P("¿Qué es el portato (o louré)?",["Notas un poco separadas dentro de un mismo arco","Notas cortas con arcos distintos","Tocar con la sordina","Tocar dos cuerdas a la vez"],"Se escribe con ligadura y líneas (o puntos) sobre las notas."),
  P("¿Qué es el trémolo de arco?",["Repetir muy rápido la misma nota con arcos cortos","Una oscilación de la mano izquierda","Deslizar el dedo entre dos notas","Tocar dos notas alternadas lentamente"],"Se escribe con rayitas cruzando la plica de la nota."),
  P("¿Qué significa col legno?",["Tocar con la madera del arco","Tocar sin vibrato","Tocar en la punta","Tocar con la sordina"],"Holst lo usa en «Marte», de Los planetas."),
  P("¿Qué indica una + sobre una nota en música para cuerdas?",["Pizzicato con la mano izquierda","Tocar más fuerte","Arco abajo","Usar el cuarto dedo"],"Paganini lo usa muchísimo en sus Caprichos."),
  P("¿Qué es un pizzicato Bartók?",["Un pizzicato tan fuerte que la cuerda golpea el diapasón","Un pizzicato muy suave","Pulsar dos cuerdas a la vez","Un pizzicato con la uña"],"Bartók lo indica con un círculo con una rayita arriba."),
  P("Al rozar la cuerda justo en la mitad, el armónico suena…",["Una octava arriba de la cuerda al aire","Una quinta arriba","Dos octavas arriba","Igual que la cuerda al aire"],"La cuerda vibra en dos mitades: el doble de frecuencia."),
  P("En un armónico artificial con el dedo rozando una cuarta arriba del que aprieta, el sonido queda…",["Dos octavas arriba de la nota apretada","Una octava arriba","Una quinta arriba","Una cuarta arriba"],"Es el armónico artificial más usado en violín y viola."),
  P("¿Qué son las cuerdas simpáticas, como las de la viola d'amore?",["Cuerdas que no se tocan y vibran por resonancia","Cuerdas que se tocan con los dedos","Cuerdas de repuesto","Cuerdas afinadas en unísono para el arco"],"Pasan por debajo del diapasón y suenan solas cuando vibran las otras."),
  P("¿Qué significa viola da gamba?",["Viola de pierna","Viola de brazo","Viola de amor","Viola pequeña"],"Se apoyaba entre las piernas, tenía trastes y seis cuerdas."),
  P("¿Por qué se dice que el contrabajo conserva rasgos de la familia de la viola da gamba?",["Porque se afina en cuartas y a menudo tiene los hombros caídos","Porque tiene trastes","Porque tiene seis cuerdas","Porque se toca con arco barroco"],"El resto de la familia del violín se afina en quintas."),
  P("¿Cómo se llaman las dos formas de sostener el arco del contrabajo?",["Arco francés y arco alemán","Arco italiano y arco español","Arco barroco y arco moderno","Arco corto y arco largo"],"El alemán se toma con la mano abierta, como un serrucho; el francés, como en el chelo."),
  P("¿Cómo se llama el primer violín de la orquesta, que lidera a las cuerdas?",["Concertino","Solista","Maestro","Primo"],"Afina a la orquesta y toca los solos de violín de las obras orquestales."),
  P("¿Qué significa divisi (div.) en una parte de cuerdas?",["La sección se divide para tocar partes distintas","Tocar la mitad de las notas","Tocar en pizzicato","Tocar con la mitad del arco"],"Por ejemplo, los atriles de afuera tocan la nota de arriba y los de adentro la de abajo."),
  P("Sin cambiar de posición, ¿qué nota da el 4.º dedo en la cuerda re del violín, en primera posición?",["La, igual que la cuerda siguiente al aire","Sol","Si","Do"],"Por eso se puede reemplazar una cuerda al aire por el 4.º dedo."),
  P("En el violín, ¿qué nota da el 1.er dedo sobre la cuerda la en tercera posición?",["Re","Si","Do","Mi"],"En primera posición el 1.er dedo da si; en tercera sube a re."),
  P("¿Qué violinista y compositor del siglo XIX fue apodado «el violinista del diablo»?",["Niccolò Paganini","Pablo de Sarasate","Henri Vieuxtemps","Fritz Kreisler"],"Su virtuosismo era tan increíble que se decía que tenía un pacto con el diablo."),
  P("¿Cuántos Caprichos para violín solo escribió Paganini?",["24","12","6","48"],"El n.º 24 inspiró variaciones de Liszt, Brahms, Rajmáninov y Lutosławski."),
  P("¿Qué compositor escribió «El trino del diablo»?",["Giuseppe Tartini","Niccolò Paganini","Antonio Vivaldi","Arcangelo Corelli"],"Según Tartini, la soñó: el diablo le tocaba una sonata increíble."),
  P("¿Para qué instrumento son las seis Suites BWV 1007–1012 de Bach?",["Chelo solo","Violín solo","Viola da gamba y clave","Laúd"],"Hoy también se tocan en viola y en contrabajo."),
  P("¿Qué chelista catalán hizo famosas las Suites de Bach en el siglo XX?",["Pau Casals","Mstislav Rostropóvich","Gaspar Cassadó","Yo-Yo Ma"],"Las encontró de chico en una tienda de Barcelona y las grabó entre 1936 y 1939."),
  P("¿En qué obra de Bach para violín solo está la famosa Chacona?",["Partita n.º 2 en re menor","Sonata n.º 1 en sol menor","Partita n.º 3 en mi mayor","Concierto en la menor"],"Es el último movimiento, de unos quince minutos."),
  P("¿Qué chelista británica quedó ligada para siempre al Concierto para chelo de Elgar?",["Jacqueline du Pré","Natalia Gutman","Sol Gabetta","Martha Argerich"],"Su grabación de 1965 con Barbirolli es una referencia."),
  P("¿Qué chelista ruso estrenó obras de Shostakóvich, Prokófiev y Britten?",["Mstislav Rostropóvich","David Óistraj","Gregor Piatigorsky","Mischa Maisky"],"Rostropóvich inspiró más de cien obras nuevas para chelo."),
  P("¿A qué contrabajista italiano del siglo XIX le dijeron «el Paganini del contrabajo»?",["Giovanni Bottesini","Domenico Dragonetti","Serguéi Kusevitski","Gary Karr"],"Bottesini también fue director y compuso óperas."),
  P("¿Qué compositor escribió «Harold en Italia», con viola solista?",["Hector Berlioz","Franz Liszt","Robert Schumann","Johannes Brahms"],"Se la encargó Paganini, pero no le gustó: la viola tenía poco para lucirse."),
  P("¿Qué compositor húngaro dejó inconcluso un Concierto para viola al morir, en 1945?",["Béla Bartók","Zoltán Kodály","Franz Liszt","György Ligeti"],"Lo completó su alumno Tibor Serly."),
  P("¿Qué compositor alemán del siglo XX era violista y escribió mucho para su instrumento?",["Paul Hindemith","Richard Strauss","Kurt Weill","Carl Orff"],"Estrenó como solista el Concierto para viola de Walton."),
  P("¿Qué obra de Schubert de música de cámara lleva contrabajo?",["El quinteto «La trucha»","El cuarteto «La muerte y la doncella»","La Sinfonía Inacabada","El ciclo Viaje de invierno"],"Piano, violín, viola, chelo y contrabajo."),
  P("En El carnaval de los animales de Saint-Saëns, ¿qué instrumento hace de «El elefante»?",["Contrabajo","Tuba","Chelo","Fagot"],"Y «El cisne» es un solo de chelo."),
  P("¿Qué violinista integró durante años el quinteto de Astor Piazzolla?",["Antonio Agri","Fritz Kreisler","Stéphane Grappelli","Itzhak Perlman"],"Agri fue clave en el sonido del quinteto en los años 60 y 70."),
  P("En el violín de tango, ¿qué es la chicharra?",["Un efecto rasposo tocando la cuerda del otro lado del puente","Un glissando muy largo","Un pizzicato con la uña","Tocar dos cuerdas al aire"],"Imita el sonido del insecto; se usa como efecto rítmico."),
  P("¿Qué violinista francés de jazz tocó con Django Reinhardt en el Quintette du Hot Club de France?",["Stéphane Grappelli","Jean-Luc Ponty","Didier Lockwood","Michel Legrand"],"Fue de los primeros en llevar el violín al jazz de swing."),
  P("¿Qué canción de los Beatles tiene como único acompañamiento un octeto de cuerdas?",["Eleanor Rigby","Yesterday","Let It Be","Hey Jude"],"El arreglo es de George Martin: cuatro violines, dos violas y dos chelos.")
];

/* ── Teoría y lenguaje musical ── */
const TEORIA=[
  P("¿Qué intervalo hay entre do y mi?",["Tercera mayor","Tercera menor","Cuarta justa","Segunda mayor"],"Dos tonos: do-re y re-mi."),
  P("¿Qué intervalo hay entre do y mi♭?",["Tercera menor","Tercera mayor","Segunda aumentada","Cuarta disminuida"],"Un tono y medio."),
  P("¿Qué intervalo hay entre fa y si?",["Cuarta aumentada (tritono)","Cuarta justa","Quinta justa","Quinta disminuida"],"Tres tonos enteros: por eso se llama tritono."),
  P("¿Cómo se llamaba al tritono en la teoría medieval?",["Diabolus in musica","Vox angelica","Ars nova","Musica ficta"],"Se lo consideraba un intervalo inestable y se lo evitaba."),
  P("¿Cuántos semitonos tiene una quinta justa?",["7","5","6","8"],"Por ejemplo, de re a la: re-mi♭-mi-fa-fa♯-sol-sol♯-la."),
  P("Si invertís una tercera mayor, ¿qué intervalo obtenés?",["Sexta menor","Sexta mayor","Quinta justa","Tercera menor"],"Las inversiones suman 9, y mayor pasa a menor."),
  P("Si invertís una cuarta justa, ¿qué intervalo obtenés?",["Quinta justa","Cuarta aumentada","Sexta mayor","Quinta disminuida"],"4 + 5 = 9, y lo justo sigue siendo justo."),
  P("¿Cuál es la estructura de la escala mayor?",["T-T-S-T-T-T-S","T-S-T-T-S-T-T","T-T-T-S-T-T-S","S-T-T-T-S-T-T"],"T = tono, S = semitono. Do mayor la cumple sin alteraciones."),
  P("¿En qué se diferencia la escala menor armónica de la menor natural?",["Tiene el 7.º grado elevado","Tiene el 3.er grado elevado","Tiene el 6.º grado bajado","No tiene 7.º grado"],"En la menor: sol♯ en lugar de sol, para tener sensible."),
  P("En la escala menor melódica ascendente, ¿qué grados se elevan?",["El 6.º y el 7.º","Solo el 7.º","El 3.º y el 7.º","El 2.º y el 6.º"],"Tradicionalmente, al bajar se vuelve a la menor natural."),
  P("¿Cuál es la relativa menor de do mayor?",["La menor","Do menor","Mi menor","Re menor"],"Comparten la armadura: ninguna alteración."),
  P("¿Cuál es la relativa menor de sol mayor?",["Mi menor","Sol menor","Si menor","Re menor"],"Las dos tienen un fa♯."),
  P("¿Cuál es la relativa mayor de re menor?",["Fa mayor","Re mayor","Si♭ mayor","La mayor"],"Las dos tienen un si♭."),
  P("¿Qué tonalidad mayor tiene tres bemoles?",["Mi♭ mayor","La♭ mayor","Si♭ mayor","Re♭ mayor"],"Si♭, mi♭ y la♭."),
  P("¿Qué tonalidad mayor tiene cuatro sostenidos?",["Mi mayor","La mayor","Si mayor","Re mayor"],"Fa♯, do♯, sol♯ y re♯."),
  P("¿Cuál es el orden de los sostenidos en la armadura?",["Fa, do, sol, re, la, mi, si","Si, mi, la, re, sol, do, fa","Do, re, mi, fa, sol, la, si","Fa, sol, la, si, do, re, mi"],"Van subiendo por quintas. Los bemoles son el orden inverso."),
  P("¿Qué es el círculo de quintas?",["Las tonalidades ordenadas por quintas, sumando una alteración por paso","Una forma de afinar el violín","Una danza barroca","Una escala de cinco notas"],"Do, sol, re, la, mi… cada paso agrega un sostenido."),
  P("¿Qué notas forman el acorde de re mayor?",["Re, fa♯, la","Re, fa, la","Re, sol, si","Re, fa♯, si"],"Fundamental, tercera mayor y quinta justa."),
  P("¿Cómo se forma un acorde disminuido?",["Con dos terceras menores superpuestas","Con dos terceras mayores","Con una tercera mayor y una menor","Con dos cuartas"],"Por ejemplo: si, re, fa."),
  P("¿Cómo se forma un acorde aumentado?",["Con dos terceras mayores superpuestas","Con dos terceras menores","Con una tercera menor y una mayor","Con una cuarta y una quinta"],"Por ejemplo: do, mi, sol♯."),
  P("¿Qué notas forman el acorde de séptima de dominante en do mayor?",["Sol, si, re, fa","Do, mi, sol, si","Sol, si, re, fa♯","Fa, la, do, mi"],"Se construye sobre el 5.º grado, sol."),
  P("¿Cómo se llama el 5.º grado de una escala?",["Dominante","Subdominante","Mediante","Sensible"],"I tónica, IV subdominante, V dominante, VII sensible."),
  P("¿Cómo se llama el 7.º grado de la escala mayor, a medio tono de la tónica?",["Sensible","Dominante","Superdominante","Supertónica"],"Se llama así porque «tiende» a resolver en la tónica."),
  P("¿Qué es una cadencia perfecta (o auténtica)?",["Dominante que resuelve en tónica (V–I)","Subdominante a tónica (IV–I)","Dominante a sexto grado (V–VI)","Un final sobre la dominante"],"Es el final más conclusivo de la música tonal."),
  P("¿Qué cadencia se conoce como «cadencia del amén»?",["La plagal (IV–I)","La perfecta (V–I)","La rota (V–VI)","La semicadencia (I–V)"],"Se canta al final de muchos himnos sobre la palabra «amén»."),
  P("¿Qué es una cadencia rota (o deceptiva)?",["Cuando la dominante va al VI en vez de a la tónica","Cuando la música se corta de golpe","Cuando termina en la dominante","Cuando se repite la tónica"],"Sorprende al oído, que esperaba el I."),
  P("En un compás de 6/8, ¿cuántos tiempos se marcan normalmente?",["2, de negra con puntillo","6, de corchea","3, de negra","2, de negra"],"Es un compás compuesto: cada tiempo se divide en tres corcheas."),
  P("¿Qué es una hemiola?",["Dos compases de tres tiempos que suenan como tres de dos","Una nota con dos puntillos","Un compás de 5/4","Un adorno barroco"],"Es muy común en las cadencias barrocas y en la chacarera."),
  P("¿Qué es una anacrusa?",["Notas que aparecen antes del primer tiempo fuerte","El último compás de la obra","Un silencio largo","Un acorde final"],"Por ejemplo, el comienzo del «Cumpleaños feliz»."),
  P("¿Qué es una síncopa?",["Un sonido que empieza en tiempo débil y se prolonga sobre el fuerte","Un acorde de cuatro notas","Una nota repetida","Un tempo lento"],"Desplaza el acento esperado; es la base de mucho jazz y tango."),
  P("¿Qué es un tresillo?",["Tres notas en el tiempo de dos de la misma figura","Tres notas iguales seguidas","Un acorde de tres notas","Un compás de 3/4"],"Se escribe con un 3 arriba o abajo del grupo."),
  P("¿Qué escala obtenés tocando de re a re solo con notas naturales?",["El modo dórico","El modo frigio","La escala menor armónica","El modo lidio"],"Es como re menor, pero con el si natural."),
  P("¿Qué modo se toca de mi a mi sin alteraciones?",["Frigio","Dórico","Eólico","Mixolidio"],"Su segundo grado a medio tono le da un color muy «español»."),
  P("¿Qué tiene de característico el modo lidio?",["La cuarta aumentada","La séptima menor","La segunda menor","La tercera menor"],"De fa a fa sin alteraciones: fa-si es un tritono."),
  P("¿Qué modo coincide con la escala menor natural?",["Eólico","Jónico","Dórico","Locrio"],"Y el modo jónico coincide con la escala mayor."),
  P("¿Cuántas notas tiene una escala pentatónica?",["5","6","7","12"],"Aparece en músicas de todo el mundo: del folclore andino al blues."),
  P("¿Cuántas notas distintas tiene la escala de tonos enteros?",["6","5","7","8"],"Debussy la usó mucho: no tiene semitonos."),
  P("¿Qué es el temperamento igual?",["Dividir la octava en doce semitonos exactamente iguales","Afinar todas las cuerdas a la misma nota","Tocar todo al mismo volumen","Una forma de afinar solo en quintas puras"],"Permite tocar en todas las tonalidades, a cambio de que ningún intervalo salvo la octava sea puro."),
  P("¿Qué obra de Bach recorre las 24 tonalidades mayores y menores?",["El clave bien temperado","El arte de la fuga","La ofrenda musical","Las Variaciones Goldberg"],"Son dos libros, de 24 preludios y fugas cada uno."),
  P("En la serie armónica de una nota, ¿qué intervalo forma el 3.er armónico con el 2.º?",["Una quinta justa","Una octava","Una tercera mayor","Una cuarta justa"],"Sobre do: do (1), do (2), sol (3), do (4), mi (5)…"),
  P("¿Qué es el contrapunto?",["El arte de combinar melodías independientes","Tocar a contratiempo","Una nota en contra del acorde","El final de una fuga"],"Bach es su gran maestro."),
  P("¿Qué es una fuga?",["Una obra polifónica en la que un tema entra imitado en cada voz","Una danza rápida","Un final muy rápido","Una obra para orquesta sin solista"],"El tema se llama sujeto; la respuesta lo imita en otra altura."),
  P("¿Qué es un canon?",["Una imitación estricta: las voces repiten la misma melodía entrando de a una","Una obra militar","Una obra para cuatro instrumentos","Un acorde de cuatro notas"],"«Frère Jacques» es un canon. El de Pachelbel es un canon a tres voces sobre un bajo."),
  P("¿Qué es un ostinato?",["Un motivo que se repite con insistencia","Una nota muy larga","Un final lento","Un instrumento de percusión"],"El Bolero de Ravel se apoya en un ostinato rítmico de tambor."),
  P("¿Qué era el bajo continuo en el Barroco?",["Una línea de bajo con cifras que se completaba con acordes improvisados","Un contrabajo que tocaba sin parar","Un órgano que no dejaba de sonar","Una nota pedal en toda la obra"],"Lo tocaban un instrumento grave (chelo, viola da gamba) y uno armónico (clave, órgano, laúd)."),
  P("¿Qué significa rubato?",["Flexibilizar el tempo con fines expresivos","Tocar con la sordina","Tocar muy fuerte","Repetir una frase"],"Literalmente, «tiempo robado»: lo que se demora en un lugar se recupera en otro."),
  P("¿Qué significa sforzando (sfz)?",["Un acento fuerte y repentino en una nota","Ir apagando el sonido","Tocar con fuerza todo el pasaje","Tocar sin vibrato"],"Es un acento puntual, no un cambio de dinámica general."),
  P("¿Qué significa morendo?",["Apagándose, como muriendo","Muy rápido","Con energía","Volviendo al tempo"],"El sonido y a veces el tempo se van extinguiendo."),
  P("¿Qué significa con brio?",["Con energía y brillo","Con dulzura","Con sordina","Con calma"],"La Quinta de Beethoven empieza «Allegro con brio»."),
  P("Ordená de más lento a más rápido:",["Largo, Andante, Allegro, Presto","Andante, Largo, Presto, Allegro","Presto, Allegro, Andante, Largo","Allegro, Largo, Presto, Andante"],"Largo y Adagio son lentos; Andante, al paso; Allegro, rápido; Presto, muy rápido."),
  P("¿Qué significa ♩ = 60 al principio de una obra?",["60 negras por minuto","60 compases en total","Tocar a 60 decibeles","60 segundos de duración"],"Una negra por segundo. Es la indicación del metrónomo."),
  P("¿Qué significa D.S. al Coda?",["Volver al signo 𝄋 y luego saltar a la coda","Volver al principio y terminar en Fine","Repetir la coda","Tocar la coda dos veces"],"D.S. = dal segno, desde el signo."),
  P("En el sistema de notación alemán, ¿qué nota es la H?",["Si natural","Si bemol","Do","La"],"En alemán, B es si♭ y H es si natural."),
  P("¿Qué notas forman el motivo B-A-C-H?",["Si♭, la, do, si","Si, la, do, re","La, si, do, re","Si♭, la, do, re"],"Bach firmó con esas notas en El arte de la fuga."),
  P("En la clave de do en tercera línea, ¿qué nota está en la línea del medio?",["El do central","El sol","El la","El fa"],"Es la clave de la viola."),
  P("La clave de fa en cuarta línea indica que…",["En la cuarta línea está el fa debajo del do central","En la cuarta línea está el do","Todo suena una octava más grave","Hay que tocar en cuarta posición"],"Es la clave del chelo, el contrabajo, el fagot y la mano izquierda del piano."),
  P("¿Qué es un instrumento transpositor?",["Uno que suena distinto de lo que está escrito","Uno que cambia de tonalidad solo","Uno que se puede afinar en cualquier nota","Uno que lleva el bajo continuo"],"El clarinete en si♭ suena un tono más grave de lo escrito; el contrabajo, una octava."),
  P("¿Desde qué siglo el la = 440 Hz es la referencia internacional de afinación?",["Siglo XX","Siglo XVIII","Siglo XIX","Siglo XXI"],"Una conferencia internacional lo recomendó en 1939. En el Barroco se afinaba más bajo, alrededor de 415 Hz.")
];

/* ── Historia de la música, estilos y compositores ── */
const HISTORIA=[
  P("¿De dónde vienen los nombres de las notas ut, re, mi, fa, sol, la?",["De las sílabas de un himno a San Juan Bautista","De las letras de un salmo hebreo","De los nombres de siete planetas","De palabras griegas"],"Del himno «Ut queant laxis». Después el ut pasó a llamarse do."),
  P("¿Qué monje del siglo XI ideó ese sistema de nombres y mejoró la escritura en líneas?",["Guido d'Arezzo","Gregorio Magno","Hildegard von Bingen","Pérotin"],"Fue un antecedente directo del pentagrama."),
  P("¿Qué es el canto gregoriano?",["Canto litúrgico a una sola voz y sin acompañamiento","Una ópera barroca","Polifonía a cuatro voces","Música para órgano"],"Es monódico y en latín; se asocia al papa Gregorio I."),
  P("¿Qué compositora y abadesa medieval es una de las primeras autoras conocidas de la historia?",["Hildegard von Bingen","Clara Schumann","Francesca Caccini","Barbara Strozzi"],"Vivió en el siglo XII, en Alemania."),
  P("¿Qué compositor renacentista es el gran modelo de la polifonía religiosa?",["Giovanni Pierluigi da Palestrina","Claudio Monteverdi","Antonio Vivaldi","Henry Purcell"],"Su Misa del papa Marcelo es la más famosa."),
  P("¿Entre qué años se ubica aproximadamente el Barroco musical?",["1600–1750","1450–1600","1750–1820","1820–1900"],"Empieza con la ópera y suele cerrarse con la muerte de Bach."),
  P("¿Entre qué años se ubica aproximadamente el Clasicismo?",["1750–1820","1600–1700","1820–1900","1900–1950"],"Haydn, Mozart y el primer Beethoven."),
  P("¿En qué siglo se ubica el Romanticismo musical?",["Siglo XIX","Siglo XVII","Siglo XVIII","Siglo XX"],"De Schubert y Chopin a Brahms, Wagner y Tchaikovsky."),
  P("¿Dónde y cuándo nació la ópera?",["En Florencia, hacia 1600","En Viena, hacia 1750","En París, hacia 1800","En Londres, hacia 1700"],"La impulsó la Camerata florentina, que quería recuperar el teatro griego."),
  P("¿Quién compuso L'Orfeo (1607), una de las primeras grandes óperas?",["Claudio Monteverdi","Jacopo Peri","Henry Purcell","Jean-Baptiste Lully"],"Monteverdi es el puente entre el Renacimiento y el Barroco."),
  P("¿Qué compositores nacieron en 1685?",["Bach, Händel y Domenico Scarlatti","Mozart, Haydn y Beethoven","Vivaldi, Corelli y Purcell","Chopin, Liszt y Schumann"],"Tres gigantes del Barroco el mismo año."),
  P("¿En qué año murió Johann Sebastian Bach?",["1750","1685","1770","1791"],"Su muerte suele marcar el final del Barroco."),
  P("¿En qué ciudad trabajó Bach sus últimos 27 años, como cantor de la iglesia de Santo Tomás?",["Leipzig","Viena","Berlín","Hamburgo"],"Allí escribió la mayoría de sus cantatas y la Pasión según San Mateo."),
  P("¿Cuántos Conciertos de Brandeburgo escribió Bach?",["6","4","12","24"],"Se los dedicó al margrave de Brandeburgo en 1721."),
  P("¿Qué compositor rescató la Pasión según San Mateo de Bach en 1829, casi cien años después?",["Felix Mendelssohn","Robert Schumann","Ludwig van Beethoven","Franz Liszt"],"Ese concierto despertó el interés por Bach en el siglo XIX."),
  P("¿Quién compuso Las cuatro estaciones?",["Antonio Vivaldi","Johann Sebastian Bach","Arcangelo Corelli","Georg Friedrich Händel"],"Son cuatro conciertos para violín publicados en 1725."),
  P("¿Por qué a Vivaldi le decían «il prete rosso»?",["Porque era sacerdote y pelirrojo","Porque vestía de rojo en los conciertos","Porque era cardenal","Porque escribía con tinta roja"],"Fue maestro de violín en el Ospedale della Pietà de Venecia, un orfanato de niñas."),
  P("¿En qué ciudad murió Vivaldi, lejos de su Venecia natal?",["Viena","Roma","París","Praga"],"Murió pobre en 1741 y fue olvidado hasta el siglo XX."),
  P("¿Qué obra de Händel termina su segunda parte con el famoso «Aleluya»?",["El Mesías","Música acuática","Música para los reales fuegos de artificio","Julio César"],"Se estrenó en Dublín en 1742."),
  P("¿En qué país desarrolló Händel casi toda su carrera, aunque era alemán?",["Inglaterra","Italia","Francia","Austria"],"Está enterrado en la abadía de Westminster."),
  P("¿Quién compuso la ópera Dido y Eneas?",["Henry Purcell","Georg Friedrich Händel","Jean-Philippe Rameau","Claudio Monteverdi"],"El «Lamento de Dido» está construido sobre un bajo ostinato."),
  P("¿A qué compositor se lo llama «el padre de la sinfonía y del cuarteto de cuerdas»?",["Joseph Haydn","Wolfgang Amadeus Mozart","Ludwig van Beethoven","Carl Philipp Emanuel Bach"],"Escribió 104 sinfonías y 68 cuartetos."),
  P("¿Para qué familia noble trabajó Haydn durante casi 30 años?",["Los Esterházy","Los Médici","Los Habsburgo","Los Borbones"],"En su palacio de Hungría tenía orquesta propia."),
  P("¿Por qué la Sinfonía n.º 94 de Haydn se llama «La sorpresa»?",["Por un golpe fuerte repentino en el movimiento lento","Porque se estrenó sin aviso","Porque termina de golpe","Porque los músicos se iban yendo"],"La de los músicos que se van es la n.º 45, «Los adioses»."),
  P("¿En qué año nació Mozart?",["1756","1770","1685","1732"],"Nació en Salzburgo, el 27 de enero de 1756."),
  P("¿A qué edad murió Mozart?",["35 años","27 años","42 años","56 años"],"Murió en Viena en 1791, dejando inconcluso su Réquiem."),
  P("¿Qué significa la K. que acompaña los números de las obras de Mozart?",["El catálogo de Ludwig von Köchel","Klavier (piano)","Konzert (concierto)","Kapellmeister"],"Köchel ordenó toda su obra en el siglo XIX."),
  P("¿Cuál de estas óperas es de Mozart?",["La flauta mágica","El barbero de Sevilla","La traviata","Fidelio"],"También son suyas Las bodas de Fígaro, Don Giovanni y Così fan tutte."),
  P("¿Quién compuso Eine kleine Nachtmusik («Pequeña serenata nocturna»)?",["Mozart","Haydn","Schubert","Beethoven"],"Es una serenata para cuerdas de 1787."),
  P("¿En qué año nació Beethoven?",["1770","1756","1797","1810"],"Nació en Bonn y se instaló en Viena en 1792."),
  P("¿Qué compositor quedó sordo y siguió componiendo hasta su muerte?",["Ludwig van Beethoven","Wolfgang Amadeus Mozart","Franz Schubert","Robert Schumann"],"La Novena la compuso prácticamente sin oír."),
  P("¿Qué poema canta el coro en la Novena Sinfonía de Beethoven?",["La «Oda a la alegría» de Schiller","Un texto de Goethe","Un salmo en latín","Un poema del propio Beethoven"],"Hoy es el himno de la Unión Europea."),
  P("¿A quién iba a estar dedicada la Tercera Sinfonía de Beethoven, la «Heroica»?",["A Napoleón Bonaparte","Al emperador de Austria","A Mozart","A Haydn"],"Tachó la dedicatoria cuando Napoleón se proclamó emperador."),
  P("¿Cuántos conciertos para violín escribió Beethoven?",["Uno","Tres","Cinco","Ninguno"],"El Concierto en re mayor, op. 61 (1806)."),
  P("¿A qué violinista dedicó Beethoven una famosa sonata para violín y piano?",["Rodolphe Kreutzer","Niccolò Paganini","Joseph Joachim","Pierre Rode"],"Paradójicamente, Kreutzer nunca la tocó."),
  P("¿Qué compositor escribió más de 600 lieder y murió con solo 31 años?",["Franz Schubert","Felix Mendelssohn","Frédéric Chopin","Robert Schumann"],"Su Sinfonía «Inacabada» tiene solo dos movimientos."),
  P("¿De quién es el Concierto para violín en mi menor, uno de los más tocados del repertorio?",["Felix Mendelssohn","Johannes Brahms","Piotr Ilich Tchaikovsky","Max Bruch"],"Lo estrenó Ferdinand David en Leipzig en 1845."),
  P("¿Para qué instrumento compuso casi toda su obra Frédéric Chopin?",["Piano","Violín","Chelo","Órgano"],"Polaco, se instaló en París; murió a los 39 años."),
  P("¿Qué pianista y compositora del siglo XIX fue una de las grandes intérpretes de su tiempo?",["Clara Schumann","Fanny Mendelssohn","Cécile Chaminade","Nadia Boulanger"],"Estuvo casada con Robert Schumann y fue muy amiga de Brahms."),
  P("¿Qué compositor creó el poema sinfónico y fue el gran virtuoso del piano del siglo XIX?",["Franz Liszt","Frédéric Chopin","Johannes Brahms","Richard Wagner"],"Era húngaro; sus recitales causaban furor."),
  P("¿A qué violinista dedicó Brahms su Concierto para violín?",["Joseph Joachim","Pablo de Sarasate","Fritz Kreisler","Eugène Ysaÿe"],"Joachim lo asesoró y escribió la cadencia que más se toca."),
  P("¿Qué compositor escribió El anillo del nibelungo, un ciclo de cuatro óperas?",["Richard Wagner","Giuseppe Verdi","Richard Strauss","Gustav Mahler"],"Hizo construir su propio teatro en Bayreuth para estrenarlo."),
  P("¿Qué es un leitmotiv?",["Un motivo musical asociado a un personaje o una idea","Un final de ópera","Un coro de soldados","Una obertura"],"Wagner lo llevó a su máxima expresión."),
  P("¿Quién compuso Aida, La traviata y Rigoletto?",["Giuseppe Verdi","Giacomo Puccini","Gioachino Rossini","Vincenzo Bellini"],"El coro «Va, pensiero» de Nabucco se convirtió en un himno italiano."),
  P("¿Quién compuso La bohème, Tosca y Madama Butterfly?",["Giacomo Puccini","Giuseppe Verdi","Gaetano Donizetti","Pietro Mascagni"],"Su última ópera, Turandot, quedó inconclusa."),
  P("¿Qué ballet NO es de Tchaikovsky?",["La consagración de la primavera","El lago de los cisnes","El cascanueces","La bella durmiente"],"La consagración es de Stravinsky (1913)."),
  P("¿Dónde compuso Dvořák su Sinfonía n.º 9, «Del Nuevo Mundo»?",["En Estados Unidos","En Praga","En Viena","En Londres"],"La escribió en 1893, mientras dirigía un conservatorio en Nueva York."),
  P("¿Qué compositor ruso orquestó magistralmente y escribió Scheherezade?",["Nikolái Rimski-Kórsakov","Modest Músorgski","Serguéi Rajmáninov","Aleksandr Borodín"],"El violín solo representa a Scheherezade contando sus historias."),
  P("¿Quién compuso Cuadros de una exposición, para piano?",["Modest Músorgski","Maurice Ravel","Piotr Ilich Tchaikovsky","Aleksandr Scriabin"],"Ravel hizo la orquestación más famosa en 1922."),
  P("¿Quién compuso la ópera Carmen?",["Georges Bizet","Jules Massenet","Charles Gounod","Manuel de Falla"],"Fue un fracaso en su estreno de 1875; hoy es de las más representadas."),
  P("¿Qué compositor noruego escribió la música para Peer Gynt?",["Edvard Grieg","Jean Sibelius","Carl Nielsen","Edward Elgar"],"Incluye «En la gruta del rey de la montaña»."),
  P("¿Con qué corriente se suele asociar a Claude Debussy?",["El impresionismo","El expresionismo","El neoclasicismo","El minimalismo"],"Él mismo rechazaba la etiqueta, tomada de la pintura."),
  P("¿Qué obra de Debussy abre con un famoso solo de flauta?",["Preludio a la siesta de un fauno","La mer","Claro de luna","Children's Corner"],"Estrenada en 1894, muchos la consideran el inicio de la música moderna."),
  P("¿Qué tiene de particular el Bolero de Ravel?",["Repite la misma melodía con un crescendo constante","Cambia de tempo todo el tiempo","No tiene melodía","Está escrito para piano solo"],"Ravel lo llamó «una orquesta sin música». Es de 1928."),
  P("¿Qué estreno causó un escándalo en París en 1913?",["La consagración de la primavera, de Stravinsky","El Bolero, de Ravel","La mer, de Debussy","Pedro y el lobo, de Prokófiev"],"Su ritmo y su disonancia desconcertaron al público."),
  P("¿Qué compositor desarrolló el dodecafonismo, basado en series de doce sonidos?",["Arnold Schoenberg","Ígor Stravinsky","Béla Bartók","Claude Debussy"],"Sus alumnos Berg y Webern formaron con él la Segunda Escuela de Viena."),
  P("¿Qué compositor húngaro recorrió aldeas grabando música folclórica?",["Béla Bartók","Franz Liszt","György Ligeti","Franz Lehár"],"Lo hizo junto a Zoltán Kodály, con un fonógrafo a cilindro."),
  P("¿Qué obra de Prokófiev presenta los instrumentos de la orquesta con personajes?",["Pedro y el lobo","Romeo y Julieta","Sinfonía clásica","El amor de las tres naranjas"],"El pájaro es la flauta, el pato el oboe y el gato el clarinete."),
  P("¿Qué compositor soviético escribió quince sinfonías y quince cuartetos?",["Dmitri Shostakóvich","Serguéi Prokófiev","Aram Jachaturián","Ígor Stravinsky"],"Su relación con el régimen de Stalin fue muy tensa."),
  P("¿Qué obra de John Cage consiste en que los músicos no toquen?",["4′33″","Sonatas e interludios","Music of Changes","In a Landscape"],"El público escucha los sonidos del ambiente durante 4 minutos y 33 segundos."),
  P("¿Qué compositores se asocian al minimalismo?",["Steve Reich y Philip Glass","Schoenberg y Berg","Debussy y Ravel","Brahms y Bruckner"],"Patrones breves que se repiten y cambian de a poco."),
  P("¿Qué compositor estonio creó el estilo «tintinnabuli»?",["Arvo Pärt","Henryk Górecki","John Tavener","Kaija Saariaho"],"Spiegel im Spiegel y Fratres son de sus obras más conocidas."),
  P("¿Quién compuso el Adagio para cuerdas, una de las obras más tocadas del siglo XX?",["Samuel Barber","Aaron Copland","Leonard Bernstein","George Gershwin"],"Nació como movimiento lento de su Cuarteto op. 11."),
  P("¿Qué obra de Gershwin, de 1924, empieza con un glissando de clarinete?",["Rhapsody in Blue","Porgy and Bess","Un americano en París","Concierto en fa"],"Mezcla el jazz con la música de concierto."),
  P("¿Qué compositor argentino escribió el ballet Estancia, con su famoso «Malambo»?",["Alberto Ginastera","Astor Piazzolla","Carlos Guastavino","Juan José Castro"],"Ginastera también fue maestro de Piazzolla."),
  P("¿Quién compuso las Bachianas brasileiras?",["Heitor Villa-Lobos","Antônio Carlos Jobim","Camargo Guarnieri","Ernesto Nazareth"],"La n.º 5 es para soprano y orquesta de chelos."),
  P("¿Quién compuso el Concierto de Aranjuez, para guitarra?",["Joaquín Rodrigo","Manuel de Falla","Isaac Albéniz","Francisco Tárrega"],"Rodrigo era ciego desde los tres años."),
  P("¿Qué compositor español escribió El amor brujo y su «Danza ritual del fuego»?",["Manuel de Falla","Joaquín Turina","Enrique Granados","Pablo de Sarasate"],"Falla vivió sus últimos años en Alta Gracia, Córdoba."),
  P("¿Qué compositor inglés escribió Los planetas?",["Gustav Holst","Edward Elgar","Ralph Vaughan Williams","Benjamin Britten"],"Siete movimientos, de «Marte» a «Neptuno»."),
  P("¿Quién compuso Carmina Burana, con su famoso «O Fortuna»?",["Carl Orff","Richard Strauss","Gustav Mahler","Kurt Weill"],"Usa poemas medievales encontrados en un monasterio de Baviera.")
];

/* ── Tango, jazz, folclore y música popular ── */
const POPULAR=[
  P("¿Dónde y cuándo nació Astor Piazzolla?",["En Mar del Plata, en 1921","En Buenos Aires, en 1910","En Montevideo, en 1925","En Rosario, en 1930"],"Pasó buena parte de su infancia en Nueva York."),
  P("¿Con qué maestra estudió Piazzolla en París, que le dijo que siguiera con el tango?",["Nadia Boulanger","Clara Schumann","Martha Argerich","Lili Boulanger"],"Fue en 1954, gracias a una beca."),
  P("¿Qué obra escribió Piazzolla en homenaje a la muerte de su padre?",["Adiós Nonino","Libertango","Oblivion","Balada para un loco"],"La compuso en Nueva York en 1959."),
  P("¿Qué serie de Piazzolla hace un guiño a Vivaldi?",["Las cuatro estaciones porteñas","Historia del tango","María de Buenos Aires","Tango apasionado"],"Las compuso por separado entre 1965 y 1970."),
  P("¿En qué país se inventó el bandoneón?",["Alemania","Argentina","Italia","Uruguay"],"Lleva el nombre de Heinrich Band, que lo difundió en el siglo XIX."),
  P("¿Quién compuso La cumparsita?",["Gerardo Matos Rodríguez","Carlos Gardel","Ángel Villoldo","Francisco Canaro"],"Era uruguayo y la escribió en 1916, siendo estudiante."),
  P("¿En qué año fue declarado el tango Patrimonio Cultural Inmaterial de la Humanidad?",["2009","1995","2015","1983"],"La UNESCO lo reconoció a pedido de Argentina y Uruguay."),
  P("¿Qué instrumentos forman la orquesta típica de tango?",["Bandoneones, violines, piano y contrabajo","Guitarras, flauta y percusión","Vientos de metal y batería","Arpa, flauta y chelo"],"Con el tiempo se sumaron viola, chelo y otros instrumentos."),
  P("¿A qué director de orquesta le decían «el rey del compás»?",["Juan D'Arienzo","Aníbal Troilo","Osvaldo Pugliese","Carlos Di Sarli"],"Su estilo rítmico y marcado llenaba las pistas de baile."),
  P("¿A qué bandoneonista y director le decían «Pichuco»?",["Aníbal Troilo","Astor Piazzolla","Leopoldo Federico","Osvaldo Pugliese"],"Su orquesta fue una escuela para muchos músicos, Piazzolla entre ellos."),
  P("¿Qué tango de Osvaldo Pugliese le da nombre a su marcación rítmica característica?",["La yumba","Recuerdo","Gallo ciego","Negracha"],"Es un acento arrastrado y muy marcado en los tiempos fuertes."),
  P("¿Dónde murió Carlos Gardel, en 1935?",["En Medellín, en un accidente aéreo","En Buenos Aires","En París","En Nueva York"],"Estaba de gira por Latinoamérica."),
  P("¿Quién compuso la música de Por una cabeza?",["Carlos Gardel","Enrique Santos Discépolo","Francisco Canaro","Mariano Mores"],"La letra es de Alfredo Le Pera."),
  P("¿Qué compás tiene la chacarera?",["6/8, combinado con 3/4","4/4","2/4","5/8"],"Esa mezcla de acentos es una hemiola."),
  P("¿Qué cantante argentina fue llamada «la voz de América Latina»?",["Mercedes Sosa","Violeta Parra","Chabuca Granda","Soledad Pastorutti"],"Grabó «Gracias a la vida», «Alfonsina y el mar» y muchas más."),
  P("¿Quién compuso Alfonsina y el mar, junto a Félix Luna?",["Ariel Ramírez","Atahualpa Yupanqui","Eduardo Falú","Cuchi Leguizamón"],"Ramírez también compuso la Misa criolla (1964)."),
  P("¿En qué ciudad suele ubicarse el nacimiento del jazz?",["Nueva Orleans","Chicago","Nueva York","Kansas City"],"Hacia comienzos del siglo XX, mezclando blues, ragtime y marchas."),
  P("¿Cuántos compases tiene la forma clásica del blues?",["12","8","16","32"],"Usa los acordes de tónica, subdominante y dominante."),
  P("¿Qué trompetista y cantante fue una de las figuras fundacionales del jazz?",["Louis Armstrong","Miles Davis","Chet Baker","Dizzy Gillespie"],"Sus grabaciones de los años 20 cambiaron el jazz."),
  P("¿Qué disco de Miles Davis, de 1959, es el más vendido de la historia del jazz?",["Kind of Blue","Bitches Brew","Sketches of Spain","'Round About Midnight"],"Se basa en modos en lugar de cambios rápidos de acordes."),
  P("¿Qué saxofonista es la gran figura del bebop?",["Charlie Parker","John Coltrane","Stan Getz","Sonny Rollins"],"Lo apodaban «Bird»."),
  P("¿Quién inventó el saxofón, hacia 1840?",["Adolphe Sax","Theobald Boehm","Johann Denner","Heinrich Band"],"Era belga; lo pensó como puente entre las maderas y los metales."),
  P("¿Quién construyó el primer piano, hacia 1700?",["Bartolomeo Cristofori","Johann Sebastian Bach","Ignaz Pleyel","Johann Andreas Stein"],"Lo llamó «gravicembalo col piano e forte»: un clave que podía tocar suave y fuerte."),
  P("¿Cómo produce el sonido el clave?",["Unas púas pulsan las cuerdas","Unos martillos golpean las cuerdas","Un arco frota las cuerdas","Pasa aire por tubos"],"Por eso no puede hacer cambios de volumen tocando más fuerte."),
  P("¿Qué instrumento electrónico se toca sin tocarlo, moviendo las manos en el aire?",["El theremín","El sintetizador Moog","El ondes Martenot","El órgano Hammond"],"Lo inventó Léon Theremin en 1920."),
  P("¿Qué instrumento da la nota para que afine la orquesta?",["El oboe","El primer violín","El piano","La flauta"],"Su sonido penetrante se oye bien por encima del resto."),
  P("¿A qué familia pertenece la flauta traversa, aunque sea de metal?",["Maderas","Metales","Percusión","Cuerdas"],"Antes era de madera, y la familia se define por cómo se produce el sonido."),
  P("¿De qué ciudad eran los Beatles?",["Liverpool","Londres","Manchester","Birmingham"],"Debutaron discográficamente en 1962."),
  P("¿Qué banda grabó Bohemian Rhapsody, que mezcla balada, ópera y rock?",["Queen","Led Zeppelin","Pink Floyd","The Who"],"La compuso Freddie Mercury y se publicó en 1975.")
];

/* ── Música básica ── */
const BASICAS=[
  P("¿Cuántas líneas tiene el pentagrama?",["5","4","6","7"],"Penta = cinco."),
  P("¿Cuántas notas musicales naturales hay?",["7","5","8","12"],"Do, re, mi, fa, sol, la, si."),
  P("¿Qué nota viene después de sol?",["La","Fa","Si","Mi"],"Do, re, mi, fa, sol, la, si."),
  P("¿Qué nota viene antes de do?",["Si","Re","La","Sol"],"Después del si se vuelve a empezar: si, do, re…"),
  P("¿Qué significa p (piano) en una partitura?",["Suave","Fuerte","Rápido","Lento"],"p = suave, f = fuerte."),
  P("¿Qué significa f (forte) en una partitura?",["Fuerte","Suave","Final","Fino"],"ff = muy fuerte, pp = muy suave."),
  P("¿Qué significa crescendo?",["Ir subiendo el volumen","Ir bajando el volumen","Ir más rápido","Ir más lento"],"Se dibuja como un ángulo que se abre: <"),
  P("¿Qué hace un sostenido (♯)?",["Sube la nota medio tono","Baja la nota medio tono","Alarga la nota","Anula una alteración"],"♯ = medio tono más agudo."),
  P("¿Qué hace un bemol (♭)?",["Baja la nota medio tono","Sube la nota medio tono","Repite la nota","Alarga la nota"],"♭ = medio tono más grave."),
  P("¿Qué hace un becuadro (♮)?",["Anula la alteración y vuelve a la nota natural","Sube un tono","Baja un tono","Indica silencio"],"Después de un ♮ la nota vuelve a ser natural."),
  P("En un compás de 4/4, ¿cuántos tiempos dura una blanca?",["2","1","4","3"],"Redonda 4, blanca 2, negra 1, corchea ½."),
  P("En un compás de 4/4, ¿cuántos tiempos dura una redonda?",["4","2","1","8"],"La redonda ocupa todo el compás."),
  P("¿Cuántas corcheas entran en una negra?",["2","4","1","3"],"Y 4 semicorcheas."),
  P("¿Qué le hace el puntillo a una nota?",["Le suma la mitad de su duración","La acorta","La repite","La sube medio tono"],"Blanca con puntillo = 2 + 1 = 3 tiempos."),
  P("¿Qué compás se usa en el vals?",["3/4","4/4","2/4","6/8"],"Un, dos, tres; un, dos, tres."),
  P("¿Qué es un silencio en la partitura?",["Un signo que indica no tocar por un tiempo","Una nota muy suave","El final de la obra","Una pausa para afinar"],"Cada figura tiene su silencio de la misma duración."),
  P("¿Cuál de estas claves se usa para el violín?",["Clave de sol","Clave de fa","Clave de do","No usa clave"],"La clave de sol marca el sol en la segunda línea."),
  P("¿Qué es una cuerda al aire?",["Una cuerda que suena sin apoyar ningún dedo","Una cuerda desafinada","La cuerda más aguda","Una cuerda tocada en la punta del arco"],"La cuerda vibra entera."),
  P("¿Qué significa pizzicato (pizz.)?",["Tocar pulsando la cuerda con el dedo","Tocar con el arco muy rápido","Tocar muy suave","Tocar con la madera del arco"],"Para volver al arco se escribe «arco»."),
  P("¿Qué se le pasa a las cerdas del arco para que agarren la cuerda?",["Resina","Aceite","Agua","Cera"],"También se la llama colofonia."),
  P("¿Cómo se llama la pieza de madera que sostiene las cuerdas sobre la tapa?",["Puente","Alma","Cordal","Clavija"],"Transmite la vibración a la tapa."),
  P("¿Para qué sirven las clavijas?",["Para afinar las cuerdas","Para sostener el arco","Para apoyar el mentón","Para tapar las efes"],"Tensan o aflojan cada cuerda."),
  P("Si una cuerda suena más aguda de lo que debería, ¿qué hacés?",["La aflojo un poco","La tenso más","Toco más fuerte","Cambio el arco"],"Menos tensión = sonido más grave."),
  P("¿Cuál es el instrumento más grave de la familia del violín?",["Contrabajo","Chelo","Viola","Violín"],"De agudo a grave: violín, viola, chelo, contrabajo."),
  P("¿Qué instrumentos forman un cuarteto de cuerdas?",["Dos violines, viola y chelo","Violín, viola, chelo y contrabajo","Cuatro violines","Dos violas y dos chelos"],"Es la formación de cámara clásica."),
  P("En la mano izquierda, ¿qué dedo es el número 1?",["El índice","El pulgar","El mayor","El meñique"],"Índice 1, mayor 2, anular 3, meñique 4."),
  P("En la partitura, ¿qué indica una V sobre la nota?",["Arco arriba","Arco abajo","Tocar fuerte","Respirar"],"El signo ⊓ es arco abajo."),
  P("¿Qué significa Allegro?",["Rápido","Lento","Suave","Volver al principio"],"Es una indicación de velocidad (tempo)."),
  P("¿Qué significa Adagio?",["Lento","Rápido","Fuerte","Ligado"],"Un tempo tranquilo."),
  P("¿Con qué nota afina la orquesta?",["La","Do","Mi","Sol"],"El oboe da el la."),
  P("¿Qué es un metrónomo?",["Un aparato que marca el pulso","Un afinador de cuerdas","Un atril","Una sordina"],"Se indica en pulsos por minuto."),
  P("¿Qué es un acorde?",["Tres o más notas sonando juntas","Una nota larga","Una cuerda afinada","Un golpe de arco"],"Do-mi-sol es el acorde de do mayor."),
  P("¿Qué es una escala?",["Una sucesión ordenada de notas","Un acorde de cuatro notas","Una obra corta","Un tipo de compás"],"Por ejemplo: do, re, mi, fa, sol, la, si, do."),
  P("¿Qué distancia hay entre mi y fa?",["Medio tono","Un tono","Un tono y medio","Dos tonos"],"Mi-fa y si-do son los medios tonos naturales."),
  P("¿Qué significa D.C. (da capo)?",["Volver al principio","Ir al final","Repetir un compás","Tocar más fuerte"],"Capo = cabeza, el principio."),
  P("¿Quién dirige una orquesta?",["El director","El concertino","El solista","El afinador"],"Marca el tempo, las entradas y la interpretación."),
  P("¿Qué instrumento tiene teclas blancas y negras?",["El piano","El violín","La flauta","El arpa"],"Las teclas negras son los sostenidos y bemoles."),
  P("¿A qué familia pertenece la trompeta?",["Metales","Maderas","Cuerdas","Percusión"],"Junto con el corno, el trombón y la tuba."),
  P("¿A qué familia pertenece el clarinete?",["Maderas","Metales","Cuerdas","Percusión"],"Junto con la flauta, el oboe y el fagot."),
  P("¿Qué compositor escribió Las cuatro estaciones?",["Vivaldi","Mozart","Beethoven","Bach"],"Cuatro conciertos para violín.")
];

/* ── Cultura general ── */
const CULTURA=[
  P("¿Cuál es la capital de Italia?",["Roma","Milán","Venecia","Florencia"],"Italia es la cuna de la ópera y del violín."),
  P("¿Cuál es la capital de Austria, la ciudad de Mozart y Beethoven en sus años de gloria?",["Viena","Salzburgo","Berlín","Praga"],"Mozart nació en Salzburgo, pero triunfó en Viena."),
  P("¿Cuál es la capital de Francia?",["París","Lyon","Marsella","Niza"],"La Torre Eiffel se inauguró en 1889."),
  P("¿Cuál es la capital de Alemania?",["Berlín","Múnich","Hamburgo","Bonn"],"Bonn fue capital de Alemania Occidental."),
  P("¿Cuál es el río más largo de Sudamérica?",["Amazonas","Paraná","Orinoco","Río de la Plata"],"Atraviesa Perú, Colombia y Brasil."),
  P("¿Cuál es la montaña más alta de América?",["Aconcagua","Everest","Chimborazo","Monte McKinley"],"Está en Mendoza y mide unos 6960 metros."),
  P("¿Cuál es la montaña más alta del mundo?",["Everest","Aconcagua","K2","Kilimanjaro"],"Mide unos 8849 metros, en el Himalaya."),
  P("¿Cuál es el océano más grande?",["Pacífico","Atlántico","Índico","Ártico"],"Cubre casi un tercio del planeta."),
  P("¿En qué continente está Egipto?",["África","Asia","Europa","Oceanía"],"El río Nilo lo atraviesa de sur a norte."),
  P("¿Cuál es el planeta más grande del sistema solar?",["Júpiter","Saturno","Tierra","Neptuno"],"Le entran más de mil Tierras."),
  P("¿Qué planeta es conocido como «el planeta rojo»?",["Marte","Venus","Júpiter","Mercurio"],"Su color viene del óxido de hierro."),
  P("¿Cuál es el planeta más cercano al Sol?",["Mercurio","Venus","Tierra","Marte"],"Da una vuelta al Sol en 88 días."),
  P("¿Cuántos días tiene un año bisiesto?",["366","365","364","360"],"Febrero tiene 29 días."),
  P("¿A qué temperatura hierve el agua al nivel del mar?",["100 °C","90 °C","80 °C","120 °C"],"Y se congela a 0 °C."),
  P("¿Cuál es el símbolo químico del oro?",["Au","Ag","Or","Go"],"Viene del latín aurum. Ag es la plata."),
  P("¿Qué gas necesitan las plantas para hacer la fotosíntesis?",["Dióxido de carbono","Oxígeno","Helio","Nitrógeno"],"Toman CO₂ y liberan oxígeno."),
  P("¿Cuántos huesos tiene aproximadamente el cuerpo humano adulto?",["206","106","306","156"],"Los bebés nacen con más, que después se fusionan."),
  P("¿Qué órgano bombea la sangre?",["El corazón","Los pulmones","El hígado","Los riñones"],"Late unas 100 000 veces por día."),
  P("¿Qué órgano del oído permite escuchar las vibraciones del sonido?",["El tímpano y la cóclea","El cristalino","La laringe","La tráquea"],"El sonido es vibración que viaja por el aire."),
  P("¿En qué unidad se mide la frecuencia de un sonido?",["Hercios (Hz)","Decibeles (dB)","Vatios (W)","Metros (m)"],"Los decibeles miden la intensidad, no la altura."),
  P("¿Quién pintó la Mona Lisa?",["Leonardo da Vinci","Miguel Ángel","Rafael","Botticelli"],"Está en el Museo del Louvre, en París."),
  P("¿Quién pintó el techo de la Capilla Sixtina?",["Miguel Ángel","Leonardo da Vinci","Rafael","Caravaggio"],"Lo hizo entre 1508 y 1512."),
  P("¿Quién pintó La noche estrellada?",["Vincent van Gogh","Claude Monet","Pablo Picasso","Salvador Dalí"],"La pintó en 1889."),
  P("¿Quién escribió Don Quijote de la Mancha?",["Miguel de Cervantes","Lope de Vega","Federico García Lorca","Garcilaso de la Vega"],"Se publicó en 1605 y 1615."),
  P("¿Quién escribió Romeo y Julieta?",["William Shakespeare","Charles Dickens","Lope de Vega","Molière"],"Inspiró óperas, ballets y West Side Story."),
  P("¿Quién escribió el Martín Fierro?",["José Hernández","Jorge Luis Borges","Domingo F. Sarmiento","Leopoldo Lugones"],"La primera parte es de 1872."),
  P("¿Qué escritor argentino escribió El Aleph y Ficciones?",["Jorge Luis Borges","Julio Cortázar","Ernesto Sabato","Adolfo Bioy Casares"],"Borges también escribió letras de milonga."),
  P("¿Quién escribió Rayuela?",["Julio Cortázar","Gabriel García Márquez","Mario Vargas Llosa","Jorge Luis Borges"],"Cortázar era gran fanático del jazz."),
  P("¿Quién escribió Cien años de soledad?",["Gabriel García Márquez","Pablo Neruda","Isabel Allende","Juan Rulfo"],"Ganó el Nobel de Literatura en 1982."),
  P("¿En qué año llegó Cristóbal Colón a América?",["1492","1592","1392","1500"],"El 12 de octubre de 1492."),
  P("¿En qué año se declaró la Independencia argentina?",["1816","1810","1853","1806"],"El 9 de julio de 1816, en Tucumán."),
  P("¿Qué se recuerda el 25 de mayo en Argentina?",["La Revolución de Mayo de 1810","La Independencia","La Batalla de Tucumán","La Constitución"],"Se formó el primer gobierno patrio."),
  P("¿Quién creó la bandera argentina?",["Manuel Belgrano","José de San Martín","Domingo F. Sarmiento","Mariano Moreno"],"La izó por primera vez en Rosario, en 1812."),
  P("¿En qué año llegó el ser humano a la Luna?",["1969","1959","1979","1989"],"Neil Armstrong fue el primero en pisarla."),
  P("¿Qué científico formuló la teoría de la relatividad?",["Albert Einstein","Isaac Newton","Galileo Galilei","Stephen Hawking"],"Einstein también tocaba el violín."),
  P("¿Qué científico es famoso por la ley de la gravitación universal?",["Isaac Newton","Albert Einstein","Nicolás Copérnico","Charles Darwin"],"La publicó en 1687."),
  P("¿Cuál es el idioma con más hablantes nativos del mundo?",["Chino mandarín","Inglés","Español","Hindi"],"El español está segundo."),
  P("¿Cada cuántos años se hacen los Juegos Olímpicos de verano?",["4","2","3","5"],"Los primeros modernos fueron en Atenas, en 1896."),
  P("¿Cuántos jugadores tiene un equipo de fútbol en la cancha?",["11","10","9","12"],"Incluido el arquero."),
  P("¿Cuántos lados tiene un hexágono?",["6","5","7","8"],"Como las celdas de un panal."),
  P("¿Cuánto es 15 × 4?",["60","45","50","64"],"15 + 15 + 15 + 15."),
  P("¿Cuál es el animal terrestre más grande?",["El elefante africano","La jirafa","El rinoceronte","El hipopótamo"],"Puede pesar más de 6 toneladas."),
  P("¿Cuál es el animal más grande del planeta?",["La ballena azul","El elefante africano","El tiburón ballena","El calamar gigante"],"Puede medir unos 30 metros."),
  P("¿En qué país están las pirámides de Guiza?",["Egipto","México","Perú","Grecia"],"La Gran Pirámide tiene unos 4500 años."),
  P("¿En qué ciudad está el Teatro Colón?",["Buenos Aires","Córdoba","Rosario","Montevideo"],"Se inauguró en 1908 y su acústica es famosa en todo el mundo.")
];

/* Preguntas sobre el instrumento elegido */
function propias(k){const s=STR[k],n=NOM[k],otras=["do","re","mi","fa","sol","la","si"];
  const mix=c=>[c,...otras.filter(x=>x!==c).sort(()=>Math.random()-.5).slice(0,3)];
  const L=[
    P(`En el ${n}, ¿qué cuerda está entre la ${s[1]} y la ${s[3]}?`,mix(s[2]),`De grave a agudo: ${s.join(", ")}.`),
    P(`¿A qué distancia están afinadas las cuerdas del ${n}?`,k==="contrabajo"?["En cuartas","En quintas","En terceras","En octavas"]:["En quintas","En cuartas","En terceras","En octavas"],k==="contrabajo"?"El contrabajo se afina en cuartas: mi, la, re, sol.":`Se afina en quintas: ${s.join(", ")}.`),
    P(`¿Qué claves lee habitualmente el ${n}?`,{violin:["Clave de sol","Clave de do en tercera y clave de sol","Clave de fa y clave de sol","Clave de fa y clave de do en cuarta"],viola:["Clave de do en tercera y clave de sol","Clave de sol","Clave de fa y clave de sol","Clave de fa y clave de do en cuarta"],chelo:["Clave de fa, de do en cuarta y de sol","Clave de do en tercera y clave de sol","Clave de sol","Solo clave de fa"],contrabajo:["Clave de fa, y de do en cuarta o de sol en lo agudo","Clave de do en tercera y clave de sol","Solo clave de sol","Clave de do en primera"]}[k],
      {violin:"El violín se escribe siempre en clave de sol.",viola:"La viola usa clave de do en tercera línea y clave de sol en lo agudo.",chelo:"El chelo usa clave de fa; en lo agudo, clave de do en cuarta y de sol.",contrabajo:"El contrabajo usa clave de fa, y en lo agudo, de do en cuarta o de sol."}[k])
  ];return L}

const pick=a=>a[Math.floor(Math.random()*a.length)];
/* elige un tema según su peso y una pregunta que no haya salido en las últimas 80 */
function elegir(temas){let r=Math.random(),t=temas[temas.length-1];for(const x of temas){if((r-=x[0])<0){t=x;break}}
  let vistas=[];try{vistas=JSON.parse(localStorage.getItem("dq-vistas")||"[]")}catch(e){}
  const nuevas=t[2].filter(p=>!vistas.includes(p.q)),p=pick(nuevas.length?nuevas:t[2]);
  vistas=[...vistas.filter(q=>q!==p.q),p.q].slice(-80);try{localStorage.setItem("dq-vistas",JSON.stringify(vistas))}catch(e){}
  return {...p,tema:t[1]}}
let css=false;
function estilo(){if(css)return;css=true;const st=document.createElement("style");st.textContent=`
.qz{width:100%;max-width:440px;text-align:center;display:grid;gap:8px;justify-items:center}
.qz-h{font-size:13px;font-weight:700;color:#ffb547;letter-spacing:.02em}
.qz-pts{font-size:15px;color:#e8f0e6;margin-top:-4px}.qz-pts b{color:#ffb547;font-size:18px}
.qz-q{margin:0;font-weight:600;font-size:17px;color:#e8f0e6;max-width:40ch}
.qz-ops{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;width:100%}
.qz-ops button{background:transparent;color:#e8f0e6;box-shadow:inset 0 0 0 1px rgb(232 240 230/.3);font-weight:600;font-size:14px;line-height:1.25;padding:6px 8px;border-radius:12px;min-height:44px}
.qz-ops button.ok{background:#63d6b0;color:#06231a;box-shadow:none}.qz-ops button.no{background:#ff7a3d;color:#1b0a02;box-shadow:none}
.qz-ops button:disabled{cursor:default}
.qz-bar{width:100%;height:4px;border-radius:2px;background:rgb(232 240 230/.12);overflow:hidden}.qz-bar i{display:block;height:100%;width:100%;background:#ffb547;transform-origin:left}
.qz-r{margin:0;font-size:14px;color:#9fb3a8;min-height:1.4em;max-width:44ch}.qz-r b{color:#e8f0e6}
.qz svg{width:100%;max-width:260px;height:auto}`;document.head.appendChild(st)}

window.DQ={
  /* Cuerdas al aire: más preguntas de instrumentos; Pentagrama: más de teoría. El resto, historia y música popular. */
  cuerdas:k=>elegir([[.2,"Instrumentos",[...INSTRUMENTOS,...propias(k)]],[.25,"Música",BASICAS],[.25,"Cultura general",CULTURA],[.15,"Historia de la música",HISTORIA],[.05,"Teoría",TEORIA],[.1,"Música popular",POPULAR]]),
  teoria:k=>elegir([[.2,"Teoría",[...TEORIA,...propias(k)]],[.25,"Música",BASICAS],[.25,"Cultura general",CULTURA],[.15,"Historia de la música",HISTORIA],[.05,"Instrumentos",INSTRUMENTOS],[.1,"Música popular",POPULAR]]),
  total:()=>INSTRUMENTOS.length+TEORIA.length+HISTORIA.length+POPULAR.length+BASICAS.length+CULTURA.length,
  bonus:score=>Math.max(5,Math.round(score*0.1)),
  /* muestra la pregunta en el elemento el; done(acerto) se llama una sola vez */
  mostrar(el,p,bonus,done){estilo();const ok=p.ops[0],ops=[...p.ops].sort(()=>Math.random()-.5),esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
    el.innerHTML=`<div class="qz"><div class="qz-h">Pregunta extra${p.tema?" · "+esc(p.tema):""}</div><div class="qz-pts">Si acertás, sumás <b>+${bonus} puntos</b></div>${p.svg||""}<p class="qz-q">${esc(p.q)}</p>
      <div class="qz-ops">${ops.map((o,i)=>`<button data-i="${i}">${esc(o)}</button>`).join("")}</div><div class="qz-bar"><i></i></div><p class="qz-r"></p></div>`;
    const bar=el.querySelector(".qz-bar i"),T=25000,t0=performance.now();let fin=false;
    const end=(i)=>{if(fin)return;fin=true;const bs=[...el.querySelectorAll(".qz-ops button")];bs.forEach(b=>{b.disabled=true;if(ops[+b.dataset.i]===ok)b.classList.add("ok")});
      const acerto=i!=null&&ops[i]===ok;if(i!=null&&!acerto)bs[i].classList.add("no");
      el.querySelector(".qz-r").innerHTML=(acerto?`<b>¡Correcto! Sumaste ${bonus} puntos.</b> `:i==null?"<b>Se terminó el tiempo: no sumaste puntos.</b> ":"<b>No era esa: no sumaste puntos.</b> ")+esc(p.exp||"");
      el.querySelector(".qz-bar").hidden=true;done(acerto)};
    el.querySelector(".qz-ops").onclick=e=>{const b=e.target.closest("button");if(b)end(+b.dataset.i)};
    (function tick(){if(fin)return;const f=1-(performance.now()-t0)/T;if(f<=0){end(null);return}bar.style.transform=`scaleX(${f})`;requestAnimationFrame(tick)})()}
};
})();
