/* Grammar drill data for Palabras.
   verbs: infinitive|English|yo|tú|él/ella/usted|nosotros|vosotros|ellos/ellas/ustedes|kind (r regular, i irregular, g irregular yo, or the stem change)
   se: sentence with ___|ser form|estar form|right (s/e)|English|why
   adjs: masc|fem|masc pl|fem pl|English     nouns: noun|article|plural|English */
window.GRAMMAR={
verbs:`hablar|to speak|hablo|hablas|habla|hablamos|habláis|hablan|r
trabajar|to work|trabajo|trabajas|trabaja|trabajamos|trabajáis|trabajan|r
estudiar|to study|estudio|estudias|estudia|estudiamos|estudiáis|estudian|r
cocinar|to cook|cocino|cocinas|cocina|cocinamos|cocináis|cocinan|r
comprar|to buy|compro|compras|compra|compramos|compráis|compran|r
escuchar|to listen|escucho|escuchas|escucha|escuchamos|escucháis|escuchan|r
mirar|to look at; to watch|miro|miras|mira|miramos|miráis|miran|r
llamar|to call|llamo|llamas|llama|llamamos|llamáis|llaman|r
llegar|to arrive|llego|llegas|llega|llegamos|llegáis|llegan|r
necesitar|to need|necesito|necesitas|necesita|necesitamos|necesitáis|necesitan|r
tomar|to take; to drink|tomo|tomas|toma|tomamos|tomáis|toman|r
viajar|to travel|viajo|viajas|viaja|viajamos|viajáis|viajan|r
bailar|to dance|bailo|bailas|baila|bailamos|bailáis|bailan|r
cantar|to sing|canto|cantas|canta|cantamos|cantáis|cantan|r
caminar|to walk|camino|caminas|camina|caminamos|camináis|caminan|r
esperar|to wait; to hope|espero|esperas|espera|esperamos|esperáis|esperan|r
ayudar|to help|ayudo|ayudas|ayuda|ayudamos|ayudáis|ayudan|r
usar|to use|uso|usas|usa|usamos|usáis|usan|r
pagar|to pay|pago|pagas|paga|pagamos|pagáis|pagan|r
preparar|to prepare|preparo|preparas|prepara|preparamos|preparáis|preparan|r
descansar|to rest|descanso|descansas|descansa|descansamos|descansáis|descansan|r
nadar|to swim|nado|nadas|nada|nadamos|nadáis|nadan|r
limpiar|to clean|limpio|limpias|limpia|limpiamos|limpiáis|limpian|r
lavar|to wash|lavo|lavas|lava|lavamos|laváis|lavan|r
terminar|to finish|termino|terminas|termina|terminamos|termináis|terminan|r
ganar|to earn; to win|gano|ganas|gana|ganamos|ganáis|ganan|r
enseñar|to teach; to show|enseño|enseñas|enseña|enseñamos|enseñáis|enseñan|r
visitar|to visit|visito|visitas|visita|visitamos|visitáis|visitan|r
cambiar|to change|cambio|cambias|cambia|cambiamos|cambiáis|cambian|r
olvidar|to forget|olvido|olvidas|olvida|olvidamos|olvidáis|olvidan|r
preguntar|to ask|pregunto|preguntas|pregunta|preguntamos|preguntáis|preguntan|r
contestar|to answer|contesto|contestas|contesta|contestamos|contestáis|contestan|r
alquilar|to rent|alquilo|alquilas|alquila|alquilamos|alquiláis|alquilan|r
desayunar|to have breakfast|desayuno|desayunas|desayuna|desayunamos|desayunáis|desayunan|r
cenar|to have dinner|ceno|cenas|cena|cenamos|cenáis|cenan|r
entrar|to enter|entro|entras|entra|entramos|entráis|entran|r
dejar|to leave; to let|dejo|dejas|deja|dejamos|dejáis|dejan|r
buscar|to look for|busco|buscas|busca|buscamos|buscáis|buscan|r
sacar|to take out|saco|sacas|saca|sacamos|sacáis|sacan|r
practicar|to practise|practico|practicas|practica|practicamos|practicáis|practican|r
tocar|to touch; to play (an instrument)|toco|tocas|toca|tocamos|tocáis|tocan|r
llevar|to carry; to wear|llevo|llevas|lleva|llevamos|lleváis|llevan|r
quedar|to stay; to meet up|quedo|quedas|queda|quedamos|quedáis|quedan|r
bajar|to go down|bajo|bajas|baja|bajamos|bajáis|bajan|r
subir|to go up|subo|subes|sube|subimos|subís|suben|r
comer|to eat|como|comes|come|comemos|coméis|comen|r
beber|to drink|bebo|bebes|bebe|bebemos|bebéis|beben|r
leer|to read|leo|lees|lee|leemos|leéis|leen|r
aprender|to learn|aprendo|aprendes|aprende|aprendemos|aprendéis|aprenden|r
comprender|to understand|comprendo|comprendes|comprende|comprendemos|comprendéis|comprenden|r
vender|to sell|vendo|vendes|vende|vendemos|vendéis|venden|r
correr|to run|corro|corres|corre|corremos|corréis|corren|r
deber|must; to owe|debo|debes|debe|debemos|debéis|deben|r
creer|to believe|creo|crees|cree|creemos|creéis|creen|r
responder|to answer|respondo|respondes|responde|respondemos|respondéis|responden|r
vivir|to live|vivo|vives|vive|vivimos|vivís|viven|r
escribir|to write|escribo|escribes|escribe|escribimos|escribís|escriben|r
abrir|to open|abro|abres|abre|abrimos|abrís|abren|r
recibir|to receive|recibo|recibes|recibe|recibimos|recibís|reciben|r
compartir|to share|comparto|compartes|comparte|compartimos|compartís|comparten|r
decidir|to decide|decido|decides|decide|decidimos|decidís|deciden|r
permitir|to allow|permito|permites|permite|permitimos|permitís|permiten|r
asistir|to attend|asisto|asistes|asiste|asistimos|asistís|asisten|r
discutir|to argue; to discuss|discuto|discutes|discute|discutimos|discutís|discuten|r
querer|to want; to love|quiero|quieres|quiere|queremos|queréis|quieren|e→ie
pensar|to think|pienso|piensas|piensa|pensamos|pensáis|piensan|e→ie
empezar|to start|empiezo|empiezas|empieza|empezamos|empezáis|empiezan|e→ie
cerrar|to close|cierro|cierras|cierra|cerramos|cerráis|cierran|e→ie
entender|to understand|entiendo|entiendes|entiende|entendemos|entendéis|entienden|e→ie
preferir|to prefer|prefiero|prefieres|prefiere|preferimos|preferís|prefieren|e→ie
perder|to lose|pierdo|pierdes|pierde|perdemos|perdéis|pierden|e→ie
despertar|to wake (someone)|despierto|despiertas|despierta|despertamos|despertáis|despiertan|e→ie
sentir|to feel; to be sorry|siento|sientes|siente|sentimos|sentís|sienten|e→ie
comenzar|to begin|comienzo|comienzas|comienza|comenzamos|comenzáis|comienzan|e→ie
poder|can; to be able to|puedo|puedes|puede|podemos|podéis|pueden|o→ue
dormir|to sleep|duermo|duermes|duerme|dormimos|dormís|duermen|o→ue
volver|to return|vuelvo|vuelves|vuelve|volvemos|volvéis|vuelven|o→ue
encontrar|to find|encuentro|encuentras|encuentra|encontramos|encontráis|encuentran|o→ue
costar|to cost|cuesto|cuestas|cuesta|costamos|costáis|cuestan|o→ue
recordar|to remember|recuerdo|recuerdas|recuerda|recordamos|recordáis|recuerdan|o→ue
contar|to count; to tell|cuento|cuentas|cuenta|contamos|contáis|cuentan|o→ue
almorzar|to have lunch|almuerzo|almuerzas|almuerza|almorzamos|almorzáis|almuerzan|o→ue
mover|to move|muevo|mueves|mueve|movemos|movéis|mueven|o→ue
volar|to fly|vuelo|vuelas|vuela|volamos|voláis|vuelan|o→ue
morir|to die|muero|mueres|muere|morimos|morís|mueren|o→ue
probar|to try; to taste|pruebo|pruebas|prueba|probamos|probáis|prueban|o→ue
pedir|to ask for; to order|pido|pides|pide|pedimos|pedís|piden|e→i
repetir|to repeat|repito|repites|repite|repetimos|repetís|repiten|e→i
servir|to serve|sirvo|sirves|sirve|servimos|servís|sirven|e→i
vestir|to dress|visto|vistes|viste|vestimos|vestís|visten|e→i
jugar|to play (a game)|juego|juegas|juega|jugamos|jugáis|juegan|u→ue
ser|to be (what something is)|soy|eres|es|somos|sois|son|i
estar|to be (where, how)|estoy|estás|está|estamos|estáis|están|i
ir|to go|voy|vas|va|vamos|vais|van|i
tener|to have|tengo|tienes|tiene|tenemos|tenéis|tienen|i
venir|to come|vengo|vienes|viene|venimos|venís|vienen|i
decir|to say; to tell|digo|dices|dice|decimos|decís|dicen|i
hacer|to do; to make|hago|haces|hace|hacemos|hacéis|hacen|g
poner|to put|pongo|pones|pone|ponemos|ponéis|ponen|g
salir|to go out; to leave|salgo|sales|sale|salimos|salís|salen|g
traer|to bring|traigo|traes|trae|traemos|traéis|traen|g
caer|to fall|caigo|caes|cae|caemos|caéis|caen|g
conocer|to know (a person, place)|conozco|conoces|conoce|conocemos|conocéis|conocen|g
conducir|to drive|conduzco|conduces|conduce|conducimos|conducís|conducen|g
saber|to know (a fact)|sé|sabes|sabe|sabemos|sabéis|saben|g
dar|to give|doy|das|da|damos|dais|dan|g
ver|to see|veo|ves|ve|vemos|veis|ven|g
oír|to hear|oigo|oyes|oye|oímos|oís|oyen|i
seguir|to follow; to continue|sigo|sigues|sigue|seguimos|seguís|siguen|i
elegir|to choose|elijo|eliges|elige|elegimos|elegís|eligen|i
construir|to build|construyo|construyes|construye|construimos|construís|construyen|i
haber|there is (hay); to have (helper verb)|he|has|ha/hay|hemos|habéis|han|i`,
se:`Mi hermana ___ médica.|es|está|s|My sister is a doctor.|A job is what someone is: ser.
Yo ___ muy cansada hoy.|soy|estoy|e|I'm very tired today.|A state that can change: estar.
Madrid ___ en el centro de España.|es|está|e|Madrid is in the centre of Spain.|Location: estar.
Nosotros ___ de Holanda.|somos|estamos|s|We are from Holland.|Origin: ser.
La sopa ___ fría.|es|está|e|The soup is cold (has gone cold).|How something is now: estar.
¿Qué hora ___?|es|está|s|What time is it?|Time: ser.
___ las tres y media.|Son|Están|s|It's half past three.|Time: ser (plural with hours above one).
Hoy ___ lunes.|es|está|s|Today is Monday.|Days and dates: ser.
El libro ___ encima de la mesa.|es|está|e|The book is on the table.|Location of a thing: estar.
Mi novio ___ muy simpático.|es|está|s|My boyfriend is very nice.|Personality: ser.
Los niños ___ en el colegio.|son|están|e|The children are at school.|Location: estar.
¿Cómo ___ tú? Bien, gracias.|eres|estás|e|How are you? Fine, thanks.|How you feel today: estar.
¿Cómo ___ tu padre? Es alto y moreno.|es|está|s|What is your father like? He's tall and dark.|Description of what someone is like: ser.
La mesa ___ de madera.|es|está|s|The table is made of wood.|Material: ser.
Ella ___ enfadada con su jefe.|es|está|e|She is angry with her boss.|An emotion right now: estar.
El concierto ___ en el teatro.|es|está|s|The concert is (takes place) in the theatre.|Where an event takes place: ser.
Este café ___ para ti.|es|está|s|This coffee is for you.|Who something is for: ser.
Juan ___ hablando por teléfono.|es|está|e|Juan is talking on the phone.|Estar + -ando/-iendo: what's happening now.
Ana y yo ___ amigas.|somos|estamos|s|Ana and I are friends.|Relationships: ser.
La puerta ___ abierta.|es|está|e|The door is open.|A state, the result of an action: estar.
Mi casa ___ grande y bonita.|es|está|s|My house is big and pretty.|Lasting description: ser.
Vosotros ___ estudiantes, ¿verdad?|sois|estáis|s|You're students, right?|What someone is: ser.
¿Dónde ___ el baño?|es|está|e|Where is the bathroom?|Location: estar.
La película ___ muy aburrida.|es|está|s|The film is very boring.|ser aburrido = boring (a quality). estar aburrido = bored.
Estoy en casa y ___ aburrido.|soy|estoy|e|I'm at home and I'm bored.|estar aburrido = bored (a feeling).
La cena ___ lista.|es|está|e|Dinner is ready.|estar listo = ready. ser listo = clever.
Tu hijo ___ muy listo.|es|está|s|Your son is very clever.|ser listo = clever. estar listo = ready.
Hoy el cielo ___ nublado.|es|está|e|Today the sky is cloudy.|Today's weather state: estar.
Yo ___ ingeniera.|soy|estoy|s|I'm an engineer.|Job: ser.
Mis padres ___ de vacaciones.|son|están|e|My parents are on holiday.|estar de vacaciones: a temporary situation.
El agua del mar ___ salada.|es|está|s|Sea water is salty.|A lasting characteristic: ser.
Este pescado ___ muy bueno, ¡qué rico!|es|está|e|This fish tastes really good, delicious!|How food tastes right now: estar bueno/rico.
El móvil ___ de Pedro.|es|está|s|The phone is Pedro's.|Possession: ser.
Hoy ___ 12 de mayo.|es|está|s|Today is the 12th of May.|Dates: ser.
Ella ___ embarazada.|es|está|e|She is pregnant.|A condition: estar.
El supermercado ___ cerrado los domingos.|es|está|e|The supermarket is closed on Sundays.|cerrado/abierto (closed/open) use estar.
Mi abuelo ___ muerto.|es|está|e|My grandfather is dead.|Spanish treats being dead as a state: estar muerto.
___ importante dormir bien.|Es|Está|s|It's important to sleep well.|Es + adjective + infinitive: ser.
Tú ___ más alto que yo.|eres|estás|s|You are taller than me.|Lasting physical description: ser.
¡Qué guapa ___ hoy!|eres|estás|e|How pretty you look today!|estar guapo = to look good today; ser guapo = to be good-looking.
Las llaves ___ en mi bolso.|son|están|e|The keys are in my bag.|Location: estar.
El examen ___ el viernes.|es|está|s|The exam is on Friday.|When an event takes place: ser.
¿___ libre esta silla?|Es|Está|e|Is this seat free?|estar libre/ocupado = free/taken.
Yo ___ de acuerdo contigo.|soy|estoy|e|I agree with you.|Fixed expression: estar de acuerdo.
Nosotros ___ a dos kilómetros de la playa.|somos|estamos|e|We are two kilometres from the beach.|Distance and location: estar.
Mi color favorito ___ el verde.|es|está|s|My favourite colour is green.|Identity, what something is: ser.`,
adjs:`alto|alta|altos|altas|tall
bajo|baja|bajos|bajas|short
rojo|roja|rojos|rojas|red
blanco|blanca|blancos|blancas|white
negro|negra|negros|negras|black
amarillo|amarilla|amarillos|amarillas|yellow
nuevo|nueva|nuevos|nuevas|new
viejo|vieja|viejos|viejas|old
bonito|bonita|bonitos|bonitas|pretty
pequeño|pequeña|pequeños|pequeñas|small
barato|barata|baratos|baratas|cheap
caro|cara|caros|caras|expensive
limpio|limpia|limpios|limpias|clean
sucio|sucia|sucios|sucias|dirty
moderno|moderna|modernos|modernas|modern
famoso|famosa|famosos|famosas|famous
simpático|simpática|simpáticos|simpáticas|nice
cómodo|cómoda|cómodos|cómodas|comfortable
grande|grande|grandes|grandes|big
verde|verde|verdes|verdes|green
interesante|interesante|interesantes|interesantes|interesting
importante|importante|importantes|importantes|important
azul|azul|azules|azules|blue
gris|gris|grises|grises|grey
fácil|fácil|fáciles|fáciles|easy
difícil|difícil|difíciles|difíciles|difficult
feliz|feliz|felices|felices|happy
joven|joven|jóvenes|jóvenes|young
español|española|españoles|españolas|Spanish
alemán|alemana|alemanes|alemanas|German
inglés|inglesa|ingleses|inglesas|English
trabajador|trabajadora|trabajadores|trabajadoras|hard-working`,
nouns:`casa|la|casas|house
libro|el|libros|book
coche|el|coches|car
mesa|la|mesas|table
chico|el|chicos|boy
chica|la|chicas|girl
ciudad|la|ciudades|city
hotel|el|hoteles|hotel
falda|la|faldas|skirt
vestido|el|vestidos|dress
camisa|la|camisas|shirt
bolso|el|bolsos|bag
película|la|películas|film
problema|el|problemas|problem
mano|la|manos|hand
día|el|días|day
canción|la|canciones|song
árbol|el|árboles|tree
flor|la|flores|flower
profesor|el|profesores|teacher
profesora|la|profesoras|teacher (woman)
mujer|la|mujeres|woman
hombre|el|hombres|man
silla|la|sillas|chair
perro|el|perros|dog
ventana|la|ventanas|window
idea|la|ideas|idea
apartamento|el|apartamentos|flat
noche|la|noches|night
mapa|el|mapas|map`,
si:`___ aquí, por favor. (tú)|Ven/Vienes/Venga|Come here, please.|venir, command with tú: ven.
___ la puerta, por favor. (tú)|Cierra/Cierras/Cierre|Close the door, please.|A regular tú command looks like the él form: cierra.
No ___ tan rápido. (tú)|hables/hablas/habla|Don't speak so fast.|A negative command uses the subjunctive: no hables.
No te ___. (tú)|preocupes/preocupas/preocupa|Don't worry.|Negative command: no te preocupes.
___ usted, por favor.|Pase/Pasa/Pasas|Come in, please.|usted command: pase, siéntese, diga.
___ la verdad. (tú)|Di/Dices/Diga|Tell the truth.|decir, command with tú: di.
___ los deberes ahora. (tú)|Haz/Haces/Haga|Do your homework now.|hacer, command with tú: haz.
___ aquí conmigo. (tú)|Siéntate/Te sientas/Se siente|Sit here with me.|Positive command: the pronoun goes at the end.
Chicos, ___ aquí un momento. (vosotros)|venid/venís/vengan|Guys, come here a moment.|vosotros command: change the -r of the infinitive to -d.
Si ___ mañana, nos quedamos en casa.|llueve/lloverá/llueva|If it rains tomorrow, we'll stay at home.|After si for a real possibility: present tense, never the future.
Si tengo tiempo, te ___ esta tarde.|llamaré/llamaría/llamara|If I have time, I'll call you this afternoon.|si + present, then future.
Si ___ dinero, compraría una casa.|tuviera/tengo/tendría|If I had money, I would buy a house.|Not real: si + imperfect subjunctive, then conditional.
Si fuera rica, ___ por todo el mundo.|viajaría/viajaré/viajo|If I were rich, I would travel all over the world.|si fuera ..., then conditional.
Yo que tú, ___ con ella.|hablaría/hablaré/hablara|If I were you, I'd talk to her.|yo que tú + conditional: advice.
Si me lo ___ antes, te habría ayudado.|hubieras dicho/habías dicho/has dicho|If you had told me before, I would have helped you.|A past that didn't happen: hubieras + participle.
Llámame cuando ___.|llegues/llegas/llegarás|Call me when you arrive.|cuando + future moment: subjunctive.
___ me esperas, voy contigo.|Si/Sí/Que|If you wait for me, I'll go with you.|si without an accent = if.
No ___ eso, es peligroso. (tú)|hagas/haces/haz|Don't do that, it's dangerous.|hacer, negative command: no hagas.
___ cuidado con el escalón. (tú)|Ten/Tienes/Tenga|Mind the step.|tener, command with tú: ten.
El libro es mío, ___, por favor. (tú)|dámelo/me lo da/lo dame|That book is mine, give it to me, please.|Two pronouns at the end: da + me + lo.
No me lo ___ todavía. (tú)|digas/dices/di|Don't tell me yet.|In a negative command the pronouns go in front.
Si no ___, vas a llegar tarde.|sales ya/salgas ya/saldrás ya|If you don't leave now, you'll be late.|si + present.`
};
/* past tenses: infinitive|preterite yo..ellos (6)|past participle|imperfect yo..ellos (6)|preterite kind (r regular, i irregular, sp spelling change in yo, 3 stem change in él/ellos, y i→y) */
window.GRAMMAR.past=`hablar|hablé|hablaste|habló|hablamos|hablasteis|hablaron|hablado|hablaba|hablabas|hablaba|hablábamos|hablabais|hablaban|r
trabajar|trabajé|trabajaste|trabajó|trabajamos|trabajasteis|trabajaron|trabajado|trabajaba|trabajabas|trabajaba|trabajábamos|trabajabais|trabajaban|r
estudiar|estudié|estudiaste|estudió|estudiamos|estudiasteis|estudiaron|estudiado|estudiaba|estudiabas|estudiaba|estudiábamos|estudiabais|estudiaban|r
cocinar|cociné|cocinaste|cocinó|cocinamos|cocinasteis|cocinaron|cocinado|cocinaba|cocinabas|cocinaba|cocinábamos|cocinabais|cocinaban|r
comprar|compré|compraste|compró|compramos|comprasteis|compraron|comprado|compraba|comprabas|compraba|comprábamos|comprabais|compraban|r
escuchar|escuché|escuchaste|escuchó|escuchamos|escuchasteis|escucharon|escuchado|escuchaba|escuchabas|escuchaba|escuchábamos|escuchabais|escuchaban|r
mirar|miré|miraste|miró|miramos|mirasteis|miraron|mirado|miraba|mirabas|miraba|mirábamos|mirabais|miraban|r
llamar|llamé|llamaste|llamó|llamamos|llamasteis|llamaron|llamado|llamaba|llamabas|llamaba|llamábamos|llamabais|llamaban|r
llegar|llegué|llegaste|llegó|llegamos|llegasteis|llegaron|llegado|llegaba|llegabas|llegaba|llegábamos|llegabais|llegaban|sp
necesitar|necesité|necesitaste|necesitó|necesitamos|necesitasteis|necesitaron|necesitado|necesitaba|necesitabas|necesitaba|necesitábamos|necesitabais|necesitaban|r
tomar|tomé|tomaste|tomó|tomamos|tomasteis|tomaron|tomado|tomaba|tomabas|tomaba|tomábamos|tomabais|tomaban|r
viajar|viajé|viajaste|viajó|viajamos|viajasteis|viajaron|viajado|viajaba|viajabas|viajaba|viajábamos|viajabais|viajaban|r
bailar|bailé|bailaste|bailó|bailamos|bailasteis|bailaron|bailado|bailaba|bailabas|bailaba|bailábamos|bailabais|bailaban|r
cantar|canté|cantaste|cantó|cantamos|cantasteis|cantaron|cantado|cantaba|cantabas|cantaba|cantábamos|cantabais|cantaban|r
caminar|caminé|caminaste|caminó|caminamos|caminasteis|caminaron|caminado|caminaba|caminabas|caminaba|caminábamos|caminabais|caminaban|r
esperar|esperé|esperaste|esperó|esperamos|esperasteis|esperaron|esperado|esperaba|esperabas|esperaba|esperábamos|esperabais|esperaban|r
ayudar|ayudé|ayudaste|ayudó|ayudamos|ayudasteis|ayudaron|ayudado|ayudaba|ayudabas|ayudaba|ayudábamos|ayudabais|ayudaban|r
usar|usé|usaste|usó|usamos|usasteis|usaron|usado|usaba|usabas|usaba|usábamos|usabais|usaban|r
pagar|pagué|pagaste|pagó|pagamos|pagasteis|pagaron|pagado|pagaba|pagabas|pagaba|pagábamos|pagabais|pagaban|sp
preparar|preparé|preparaste|preparó|preparamos|preparasteis|prepararon|preparado|preparaba|preparabas|preparaba|preparábamos|preparabais|preparaban|r
descansar|descansé|descansaste|descansó|descansamos|descansasteis|descansaron|descansado|descansaba|descansabas|descansaba|descansábamos|descansabais|descansaban|r
nadar|nadé|nadaste|nadó|nadamos|nadasteis|nadaron|nadado|nadaba|nadabas|nadaba|nadábamos|nadabais|nadaban|r
limpiar|limpié|limpiaste|limpió|limpiamos|limpiasteis|limpiaron|limpiado|limpiaba|limpiabas|limpiaba|limpiábamos|limpiabais|limpiaban|r
lavar|lavé|lavaste|lavó|lavamos|lavasteis|lavaron|lavado|lavaba|lavabas|lavaba|lavábamos|lavabais|lavaban|r
terminar|terminé|terminaste|terminó|terminamos|terminasteis|terminaron|terminado|terminaba|terminabas|terminaba|terminábamos|terminabais|terminaban|r
ganar|gané|ganaste|ganó|ganamos|ganasteis|ganaron|ganado|ganaba|ganabas|ganaba|ganábamos|ganabais|ganaban|r
enseñar|enseñé|enseñaste|enseñó|enseñamos|enseñasteis|enseñaron|enseñado|enseñaba|enseñabas|enseñaba|enseñábamos|enseñabais|enseñaban|r
visitar|visité|visitaste|visitó|visitamos|visitasteis|visitaron|visitado|visitaba|visitabas|visitaba|visitábamos|visitabais|visitaban|r
cambiar|cambié|cambiaste|cambió|cambiamos|cambiasteis|cambiaron|cambiado|cambiaba|cambiabas|cambiaba|cambiábamos|cambiabais|cambiaban|r
olvidar|olvidé|olvidaste|olvidó|olvidamos|olvidasteis|olvidaron|olvidado|olvidaba|olvidabas|olvidaba|olvidábamos|olvidabais|olvidaban|r
preguntar|pregunté|preguntaste|preguntó|preguntamos|preguntasteis|preguntaron|preguntado|preguntaba|preguntabas|preguntaba|preguntábamos|preguntabais|preguntaban|r
contestar|contesté|contestaste|contestó|contestamos|contestasteis|contestaron|contestado|contestaba|contestabas|contestaba|contestábamos|contestabais|contestaban|r
alquilar|alquilé|alquilaste|alquiló|alquilamos|alquilasteis|alquilaron|alquilado|alquilaba|alquilabas|alquilaba|alquilábamos|alquilabais|alquilaban|r
desayunar|desayuné|desayunaste|desayunó|desayunamos|desayunasteis|desayunaron|desayunado|desayunaba|desayunabas|desayunaba|desayunábamos|desayunabais|desayunaban|r
cenar|cené|cenaste|cenó|cenamos|cenasteis|cenaron|cenado|cenaba|cenabas|cenaba|cenábamos|cenabais|cenaban|r
entrar|entré|entraste|entró|entramos|entrasteis|entraron|entrado|entraba|entrabas|entraba|entrábamos|entrabais|entraban|r
dejar|dejé|dejaste|dejó|dejamos|dejasteis|dejaron|dejado|dejaba|dejabas|dejaba|dejábamos|dejabais|dejaban|r
buscar|busqué|buscaste|buscó|buscamos|buscasteis|buscaron|buscado|buscaba|buscabas|buscaba|buscábamos|buscabais|buscaban|sp
sacar|saqué|sacaste|sacó|sacamos|sacasteis|sacaron|sacado|sacaba|sacabas|sacaba|sacábamos|sacabais|sacaban|sp
practicar|practiqué|practicaste|practicó|practicamos|practicasteis|practicaron|practicado|practicaba|practicabas|practicaba|practicábamos|practicabais|practicaban|sp
tocar|toqué|tocaste|tocó|tocamos|tocasteis|tocaron|tocado|tocaba|tocabas|tocaba|tocábamos|tocabais|tocaban|sp
llevar|llevé|llevaste|llevó|llevamos|llevasteis|llevaron|llevado|llevaba|llevabas|llevaba|llevábamos|llevabais|llevaban|r
quedar|quedé|quedaste|quedó|quedamos|quedasteis|quedaron|quedado|quedaba|quedabas|quedaba|quedábamos|quedabais|quedaban|r
bajar|bajé|bajaste|bajó|bajamos|bajasteis|bajaron|bajado|bajaba|bajabas|bajaba|bajábamos|bajabais|bajaban|r
subir|subí|subiste|subió|subimos|subisteis|subieron|subido|subía|subías|subía|subíamos|subíais|subían|r
comer|comí|comiste|comió|comimos|comisteis|comieron|comido|comía|comías|comía|comíamos|comíais|comían|r
beber|bebí|bebiste|bebió|bebimos|bebisteis|bebieron|bebido|bebía|bebías|bebía|bebíamos|bebíais|bebían|r
leer|leí|leíste|leyó|leímos|leísteis|leyeron|leído|leía|leías|leía|leíamos|leíais|leían|y
aprender|aprendí|aprendiste|aprendió|aprendimos|aprendisteis|aprendieron|aprendido|aprendía|aprendías|aprendía|aprendíamos|aprendíais|aprendían|r
comprender|comprendí|comprendiste|comprendió|comprendimos|comprendisteis|comprendieron|comprendido|comprendía|comprendías|comprendía|comprendíamos|comprendíais|comprendían|r
vender|vendí|vendiste|vendió|vendimos|vendisteis|vendieron|vendido|vendía|vendías|vendía|vendíamos|vendíais|vendían|r
correr|corrí|corriste|corrió|corrimos|corristeis|corrieron|corrido|corría|corrías|corría|corríamos|corríais|corrían|r
deber|debí|debiste|debió|debimos|debisteis|debieron|debido|debía|debías|debía|debíamos|debíais|debían|r
creer|creí|creíste|creyó|creímos|creísteis|creyeron|creído|creía|creías|creía|creíamos|creíais|creían|y
responder|respondí|respondiste|respondió|respondimos|respondisteis|respondieron|respondido|respondía|respondías|respondía|respondíamos|respondíais|respondían|r
vivir|viví|viviste|vivió|vivimos|vivisteis|vivieron|vivido|vivía|vivías|vivía|vivíamos|vivíais|vivían|r
escribir|escribí|escribiste|escribió|escribimos|escribisteis|escribieron|escrito|escribía|escribías|escribía|escribíamos|escribíais|escribían|r
abrir|abrí|abriste|abrió|abrimos|abristeis|abrieron|abierto|abría|abrías|abría|abríamos|abríais|abrían|r
recibir|recibí|recibiste|recibió|recibimos|recibisteis|recibieron|recibido|recibía|recibías|recibía|recibíamos|recibíais|recibían|r
compartir|compartí|compartiste|compartió|compartimos|compartisteis|compartieron|compartido|compartía|compartías|compartía|compartíamos|compartíais|compartían|r
decidir|decidí|decidiste|decidió|decidimos|decidisteis|decidieron|decidido|decidía|decidías|decidía|decidíamos|decidíais|decidían|r
permitir|permití|permitiste|permitió|permitimos|permitisteis|permitieron|permitido|permitía|permitías|permitía|permitíamos|permitíais|permitían|r
asistir|asistí|asististe|asistió|asistimos|asististeis|asistieron|asistido|asistía|asistías|asistía|asistíamos|asistíais|asistían|r
discutir|discutí|discutiste|discutió|discutimos|discutisteis|discutieron|discutido|discutía|discutías|discutía|discutíamos|discutíais|discutían|r
querer|quise|quisiste|quiso|quisimos|quisisteis|quisieron|querido|quería|querías|quería|queríamos|queríais|querían|i
pensar|pensé|pensaste|pensó|pensamos|pensasteis|pensaron|pensado|pensaba|pensabas|pensaba|pensábamos|pensabais|pensaban|r
empezar|empecé|empezaste|empezó|empezamos|empezasteis|empezaron|empezado|empezaba|empezabas|empezaba|empezábamos|empezabais|empezaban|sp
cerrar|cerré|cerraste|cerró|cerramos|cerrasteis|cerraron|cerrado|cerraba|cerrabas|cerraba|cerrábamos|cerrabais|cerraban|r
entender|entendí|entendiste|entendió|entendimos|entendisteis|entendieron|entendido|entendía|entendías|entendía|entendíamos|entendíais|entendían|r
preferir|preferí|preferiste|prefirió|preferimos|preferisteis|prefirieron|preferido|prefería|preferías|prefería|preferíamos|preferíais|preferían|3
perder|perdí|perdiste|perdió|perdimos|perdisteis|perdieron|perdido|perdía|perdías|perdía|perdíamos|perdíais|perdían|r
despertar|desperté|despertaste|despertó|despertamos|despertasteis|despertaron|despertado|despertaba|despertabas|despertaba|despertábamos|despertabais|despertaban|r
sentir|sentí|sentiste|sintió|sentimos|sentisteis|sintieron|sentido|sentía|sentías|sentía|sentíamos|sentíais|sentían|3
comenzar|comencé|comenzaste|comenzó|comenzamos|comenzasteis|comenzaron|comenzado|comenzaba|comenzabas|comenzaba|comenzábamos|comenzabais|comenzaban|sp
poder|pude|pudiste|pudo|pudimos|pudisteis|pudieron|podido|podía|podías|podía|podíamos|podíais|podían|i
dormir|dormí|dormiste|durmió|dormimos|dormisteis|durmieron|dormido|dormía|dormías|dormía|dormíamos|dormíais|dormían|3
volver|volví|volviste|volvió|volvimos|volvisteis|volvieron|vuelto|volvía|volvías|volvía|volvíamos|volvíais|volvían|r
encontrar|encontré|encontraste|encontró|encontramos|encontrasteis|encontraron|encontrado|encontraba|encontrabas|encontraba|encontrábamos|encontrabais|encontraban|r
costar|costé|costaste|costó|costamos|costasteis|costaron|costado|costaba|costabas|costaba|costábamos|costabais|costaban|r
recordar|recordé|recordaste|recordó|recordamos|recordasteis|recordaron|recordado|recordaba|recordabas|recordaba|recordábamos|recordabais|recordaban|r
contar|conté|contaste|contó|contamos|contasteis|contaron|contado|contaba|contabas|contaba|contábamos|contabais|contaban|r
almorzar|almorcé|almorzaste|almorzó|almorzamos|almorzasteis|almorzaron|almorzado|almorzaba|almorzabas|almorzaba|almorzábamos|almorzabais|almorzaban|sp
mover|moví|moviste|movió|movimos|movisteis|movieron|movido|movía|movías|movía|movíamos|movíais|movían|r
volar|volé|volaste|voló|volamos|volasteis|volaron|volado|volaba|volabas|volaba|volábamos|volabais|volaban|r
morir|morí|moriste|murió|morimos|moristeis|murieron|muerto|moría|morías|moría|moríamos|moríais|morían|3
probar|probé|probaste|probó|probamos|probasteis|probaron|probado|probaba|probabas|probaba|probábamos|probabais|probaban|r
pedir|pedí|pediste|pidió|pedimos|pedisteis|pidieron|pedido|pedía|pedías|pedía|pedíamos|pedíais|pedían|3
repetir|repetí|repetiste|repitió|repetimos|repetisteis|repitieron|repetido|repetía|repetías|repetía|repetíamos|repetíais|repetían|3
servir|serví|serviste|sirvió|servimos|servisteis|sirvieron|servido|servía|servías|servía|servíamos|servíais|servían|3
vestir|vestí|vestiste|vistió|vestimos|vestisteis|vistieron|vestido|vestía|vestías|vestía|vestíamos|vestíais|vestían|3
jugar|jugué|jugaste|jugó|jugamos|jugasteis|jugaron|jugado|jugaba|jugabas|jugaba|jugábamos|jugabais|jugaban|sp
ser|fui|fuiste|fue|fuimos|fuisteis|fueron|sido|era|eras|era|éramos|erais|eran|i
estar|estuve|estuviste|estuvo|estuvimos|estuvisteis|estuvieron|estado|estaba|estabas|estaba|estábamos|estabais|estaban|i
ir|fui|fuiste|fue|fuimos|fuisteis|fueron|ido|iba|ibas|iba|íbamos|ibais|iban|i
tener|tuve|tuviste|tuvo|tuvimos|tuvisteis|tuvieron|tenido|tenía|tenías|tenía|teníamos|teníais|tenían|i
venir|vine|viniste|vino|vinimos|vinisteis|vinieron|venido|venía|venías|venía|veníamos|veníais|venían|i
decir|dije|dijiste|dijo|dijimos|dijisteis|dijeron|dicho|decía|decías|decía|decíamos|decíais|decían|i
hacer|hice|hiciste|hizo|hicimos|hicisteis|hicieron|hecho|hacía|hacías|hacía|hacíamos|hacíais|hacían|i
poner|puse|pusiste|puso|pusimos|pusisteis|pusieron|puesto|ponía|ponías|ponía|poníamos|poníais|ponían|i
salir|salí|saliste|salió|salimos|salisteis|salieron|salido|salía|salías|salía|salíamos|salíais|salían|r
traer|traje|trajiste|trajo|trajimos|trajisteis|trajeron|traído|traía|traías|traía|traíamos|traíais|traían|i
caer|caí|caíste|cayó|caímos|caísteis|cayeron|caído|caía|caías|caía|caíamos|caíais|caían|i
conocer|conocí|conociste|conoció|conocimos|conocisteis|conocieron|conocido|conocía|conocías|conocía|conocíamos|conocíais|conocían|r
conducir|conduje|condujiste|condujo|condujimos|condujisteis|condujeron|conducido|conducía|conducías|conducía|conducíamos|conducíais|conducían|i
saber|supe|supiste|supo|supimos|supisteis|supieron|sabido|sabía|sabías|sabía|sabíamos|sabíais|sabían|i
dar|di|diste|dio|dimos|disteis|dieron|dado|daba|dabas|daba|dábamos|dabais|daban|i
ver|vi|viste|vio|vimos|visteis|vieron|visto|veía|veías|veía|veíamos|veíais|veían|i
oír|oí|oíste|oyó|oímos|oísteis|oyeron|oído|oía|oías|oía|oíamos|oíais|oían|i
seguir|seguí|seguiste|siguió|seguimos|seguisteis|siguieron|seguido|seguía|seguías|seguía|seguíamos|seguíais|seguían|3
elegir|elegí|elegiste|eligió|elegimos|elegisteis|eligieron|elegido|elegía|elegías|elegía|elegíamos|elegíais|elegían|3
construir|construí|construiste|construyó|construimos|construisteis|construyeron|construido|construía|construías|construía|construíamos|construíais|construían|i
haber|hube|hubiste|hubo|hubimos|hubisteis|hubieron|habido|había|habías|había|habíamos|habíais|habían|i`;
/* Choice drills (2026-12-26). Row: sentence with ___ | right/wrong/wrong | English | why. The first option is always the right one. */
window.GRAMMAR.choice={
pp:`Este regalo es ___ ti.|para/por|This present is for you.|Who receives it: para.
Gracias ___ tu ayuda.|por/para|Thank you for your help.|Thanks are always gracias por.
Estudio ___ ser ingeniera.|para/por|I'm studying to become an engineer.|Purpose, in order to: para + infinitive.
Paseamos ___ el parque.|por/para|We walk through the park.|Movement through or around a place: por.
Necesito el informe ___ el lunes.|para/por|I need the report by Monday.|A deadline: para.
Trabajo ___ la mañana.|por/para|I work in the morning.|Parts of the day: por la mañana, por la tarde, por la noche.
He pagado veinte euros ___ el libro.|por/para|I paid twenty euros for the book.|Exchange, price: por.
Mañana salimos ___ Sevilla.|para/por|We leave for Seville tomorrow.|Destination: para.
Te llamo ___ teléfono.|por/para|I'll call you by phone.|Means of communication: por teléfono, por correo.
Cerraron la calle ___ la lluvia.|por/para|They closed the street because of the rain.|Cause: por.
___ mí, un café con leche.|Para/Por|A coffee with milk for me.|Ordering for someone: para mí.
Tomo la pastilla dos veces ___ día.|por/para|I take the pill twice a day.|Frequency: por día.
Trabaja ___ una empresa holandesa.|para/por|She works for a Dutch company.|Employer: para.
___ favor, ¿dónde está la estación?|Por/Para|Please, where is the station?|Fixed phrase: por favor.
Este vaso es ___ el agua.|para/por|This glass is for water.|What something is used for: para.
Lo hago ___ amor.|por/para|I do it for love.|Motive: por.
___ ser extranjero, habla muy bien español.|Para/Por|For a foreigner, he speaks Spanish very well.|Comparison with what you'd expect: para.
Pasamos ___ Madrid para ir a Toledo.|por/para|We go via Madrid to get to Toledo.|Route, via: por.
___ fin hemos llegado.|Por/Para|We've finally arrived.|Fixed phrase: por fin.
¿___ qué sirve esto?|Para/Por|What is this for?|Purpose: ¿para qué? ¿Por qué? means why.`,
gus:`A mí me ___ el chocolate.|gusta/gustan/gusto|I like chocolate.|One thing (el chocolate) pleases me: gusta.
A mí me ___ los gatos.|gustan/gusta/gusto|I like cats.|Plural thing (los gatos): gustan.
¿A ti ___ gusta bailar?|te/tú/se|Do you like dancing?|A ti goes with te.
A Marta ___ gusta el cine.|le/la/se|Marta likes the cinema.|A él, a ella, a usted: le. Never la.
A nosotros ___ gusta viajar.|nos/les/nosotros|We like travelling.|A nosotros goes with nos.
A mis padres ___ gusta la ópera.|les/le/los|My parents like the opera.|A ellos, a ellas, a ustedes: les.
Me ___ leer y cocinar.|gusta/gustan/gusto|I like reading and cooking.|With infinitives always gusta, even with two.
A vosotros ___ gusta el fútbol.|os/vos/les|You all like football.|A vosotros goes with os.
Me ___ la cabeza.|duele/duelen/duelo|My head hurts.|doler works like gustar. One head: duele.
A Juan le ___ los pies.|duelen/duele/duelo|Juan's feet hurt.|Plural (los pies): duelen.
Me ___ mucho estas canciones.|encantan/encanta/encanto|I love these songs.|encantar works like gustar. Plural: encantan.
¿Os ___ la película?|interesa/interesan/interesáis|Are you all interested in the film?|La película is singular: interesa.
No me gusta el té. — A mí ___.|tampoco/también/sí|I don't like tea. — Me neither.|Agreeing with a negative: a mí tampoco.
Me gusta el sol. — A mí ___.|también/tampoco/no|I like the sun. — Me too.|Agreeing with a positive: a mí también.
A mi hermano no le ___ las verduras.|gustan/gusta/gusto|My brother doesn't like vegetables.|Las verduras is plural: gustan.
Nos ___ mucho vivir aquí.|gusta/gustan/gustamos|We really like living here.|Followed by an infinitive (vivir): gusta.
Me ___ dinero para el billete.|falta/faltan/falto|I'm short of money for the ticket.|faltar works like gustar. Dinero is singular: falta.
¿Te ___ bien estos zapatos?|quedan/queda/quedas|Do these shoes fit you?|quedar bien = to fit. Zapatos is plural: quedan.`,
refl:`Yo ___ levanto a las siete.|me/se/mi|I get up at seven.|levantarse: yo me levanto.
¿Cómo ___ llamas?|te/se/tú|What's your name?|llamarse: tú te llamas.
Mi hijo ___ ducha por la noche.|se/le/su|My son showers in the evening.|ducharse: él se ducha.
Nosotros ___ acostamos tarde.|nos/se/os|We go to bed late.|acostarse: nosotros nos acostamos.
¿A qué hora ___ despertáis?|os/se/vos|What time do you all wake up?|despertarse: vosotros os despertáis.
Ellos ___ visten rápido.|se/les/los|They get dressed quickly.|vestirse: ellos se visten.
Voy a duchar___ ahora.|me/se/te|I'm going to take a shower now.|The pronoun can be attached to the infinitive: ducharme.
Usted ___ sienta aquí.|se/le/te|You sit here.|sentarse: usted se sienta.
Mi hermana ___ el pelo cada día.|se lava/lava su/le lava|My sister washes her hair every day.|Body parts: lavarse el pelo, with the article and no su.
¿Te ___ bien? Estás muy pálida.|sientes/sientas/siente|Do you feel well? You're very pale.|sentirse (to feel): te sientes. Te sientas is from sentarse (to sit down).
Siempre me ___ de las llaves.|olvido/olvida/olvidan|I always forget my keys.|olvidarse de: yo me olvido de.
Los niños ___ aburren en casa.|se/les/los|The children get bored at home.|aburrirse: ellos se aburren.
Hoy ___ quedo en casa.|me/se/mi|I'm staying at home today.|quedarse = to stay: me quedo.
¿___ vas ya? Es temprano.|Te/Se/Tú|Are you leaving already? It's early.|irse = to leave: te vas.
Ana y Luis ___ casan en mayo.|se/les/nos|Ana and Luis are getting married in May.|casarse: ellos se casan.
Primero me ___ los dientes y después me acuesto.|cepillo/cepilla/cepillan|First I brush my teeth and then I go to bed.|cepillarse: yo me cepillo.
Estamos preparándo___ para salir.|nos/se/os|We're getting ready to go out.|Attached to -ando or -iendo: preparándonos.
¿Por qué ___ enfadas conmigo?|te/se/me|Why are you getting angry with me?|enfadarse: tú te enfadas.`,
obj:`¿Tienes el libro? — Sí, ___ tengo.|lo/la/le|Do you have the book? — Yes, I have it.|El libro (masculine thing): lo.
¿Ves la casa? — Sí, ___ veo.|la/lo/le|Do you see the house? — Yes, I see it.|La casa (feminine): la.
¿Compras los billetes? — Sí, ___ compro hoy.|los/les/las|Are you buying the tickets? — Yes, I'll buy them today.|Los billetes: los.
¿Conoces a mis hermanas? — No, no ___ conozco.|las/les/los|Do you know my sisters? — No, I don't know them.|Direct object, feminine plural: las.
___ escribo una carta a mi abuela.|Le/La/Lo|I'm writing my grandmother a letter.|To whom: indirect object, le.
___ doy los caramelos a los niños.|Les/Los/Le|I give the sweets to the children.|To whom, plural: les.
¿Me das la sal? — Sí, ___ doy ahora mismo.|te la/te lo/la te|Can you give me the salt? — Yes, right away.|Indirect before direct: te + la (la sal).
¿Le das el libro a Ana? — Sí, ___ doy.|se lo/le lo/lo le|Will you give Ana the book? — Yes, I'll give it to her.|le or les becomes se before lo, la, los, las: se lo.
Quiero ver___. (la película)|la/lo/le|I want to see it. (the film)|Attached to the infinitive: verla.
___ llamo mañana, ¿vale? (a ti)|Te/Tú/Ti|I'll call you tomorrow, OK?|Object form of tú: te.
¿Nos ayudas? — Claro, ___ ayudo.|os/nos/les|Will you help us? — Of course I'll help you.|Speaking to you all in Spain: os.
Las llaves están aquí. ¿___ quieres?|Las/Los/Les|The keys are here. Do you want them?|Las llaves: las.
El café ___ tomo sin azúcar.|lo/le/la|I take my coffee without sugar.|An object put first is repeated with lo.
___ regalo flores a mi madre.|Le/La/Lo|I give my mother flowers.|To whom: le, repeated together with a mi madre.
Pon___ en la mesa. (los platos)|los/las/les|Put them on the table. (the plates)|Attached to a command: ponlos.
No ___ sé. ¿Por qué lo preguntas?|lo/la/le|I don't know. Why do you ask?|A whole idea: lo. No lo sé.
¿La tarta? ___ he hecho yo.|La/Lo/Le|The cake? I made it.|La tarta: la, before he hecho.
¿Las fotos? Ya ___ he enviado a Luis.|se las/le las/las se|The photos? I've already sent them to Luis.|le becomes se before las: se las.`,
subj:`Quiero que ___ conmigo.|vengas/vienes/venir|I want you to come with me.|querer que + subjunctive when the two people are different.
Espero que ___ bien.|estés/estás/estar|I hope you're well.|esperar que + subjunctive.
Cuando ___ a casa, te llamo.|llegue/llego/llegaré|When I get home, I'll call you.|cuando + subjunctive for the future.
Cuando ___ a casa, siempre ceno.|llego/llegue/llegaré|When I get home, I always have dinner.|cuando + indicative for a habit.
No creo que ___ razón.|tenga/tiene/tener|I don't think he's right.|no creer que + subjunctive.
Creo que ___ razón.|tiene/tenga/tener|I think he's right.|creer que (positive) + indicative.
Es importante que ___ agua.|bebas/bebes/beber|It's important that you drink water.|es importante que + subjunctive.
Es importante ___ agua.|beber/bebas/bebes|It's important to drink water.|Without que, use the infinitive.
Ojalá ___ sol mañana.|haga/hace/hará|I hope it's sunny tomorrow.|ojalá is always followed by the subjunctive.
Te lo explico para que lo ___.|entiendas/entiendes/entender|I'll explain it so that you understand.|para que + subjunctive.
No ___ tan rápido, por favor.|hables/hablas/habla|Don't speak so fast, please.|A negative command uses the subjunctive: no hables.
Me alegro de que ___ aquí.|estés/estás/estar|I'm glad you're here.|Feelings + que + subjunctive.
Busco un piso que ___ balcón.|tenga/tiene/tener|I'm looking for a flat with a balcony.|Not a specific flat yet, so subjunctive.
Tengo un piso que ___ balcón.|tiene/tenga/tener|I have a flat with a balcony.|A real, known flat, so indicative.
Mis padres quieren que ___ más.|estudie/estudio/estudiar|My parents want me to study more.|querer que + subjunctive.
Quiero ___ más.|estudiar/estudie/estudio|I want to study more.|The same person does both, so the infinitive.
Te recomiendo que ___ este libro.|leas/lees/leer|I recommend that you read this book.|recomendar que + subjunctive.
Está claro que ___ caro.|es/sea/ser|It's clear that it's expensive.|Certainty (está claro, es verdad) takes the indicative.
Quizás ___ tarde, no lo sé.|llegue/llegar/llegando|Maybe I'll arrive late, I don't know.|quizás often takes the subjunctive, because it's not certain.
Salimos antes de que ___.|llueva/llueve/llover|We're leaving before it rains.|antes de que + subjunctive, always.`,
prep:`Voy ___ trabajo en bici.|al/en el/a|I go to work by bike.|ir a + el becomes al.
Vivo ___ Madrid.|en/a/de|I live in Madrid.|en for being in a place, a for going there.
Veo ___ mi hermana todos los días.|a/en/–|I see my sister every day.|A person as direct object takes a: the personal a.
Pienso mucho ___ ti.|en/de/a|I think about you a lot.|pensar en.
Sueño ___ viajar a Perú.|con/de/en|I dream of travelling to Peru.|soñar con.
La reunión empieza ___ las nueve.|a/en/de|The meeting starts at nine.|a las + time.
Trabajo ___ lunes a viernes.|de/por/en|I work from Monday to Friday.|de ... a ..., without articles.
El tren sale ___ cinco minutos.|en/a/de|The train leaves in five minutes.|en + time = after that time.
Me acuerdo ___ mi primera casa.|de/en/con|I remember my first house.|acordarse de.
Vamos ___ pie.|a/en/por|We're going on foot.|a pie, but en coche, en tren, en bici.
Es un jersey ___ lana.|de/con/en|It's a woollen jumper.|de for the material.
Estoy harta ___ esperar.|de/a/con|I'm fed up with waiting.|harto / harta de.
Mi clase es ___ la mañana.|por/en/a|My class is in the morning.|por la mañana, por la tarde, por la noche.
Depende ___ precio.|del/en el/al|It depends on the price.|depender de + el becomes del.
Vivo aquí ___ 2020.|desde/desde hace/hace|I've lived here since 2020.|desde + a point in time.
Vivo aquí ___ tres años.|desde hace/desde/en|I've lived here for three years.|desde hace + a length of time.
Empiezo ___ entender el español.|a/de/–|I'm starting to understand Spanish.|empezar a + infinitive.
Acabo ___ llegar.|de/a/en|I've just arrived.|acabar de + infinitive = to have just done.
Estamos ___ la playa.|en/a/por|We're at the beach.|estar en.
Gracias ___ tu ayuda.|por/para/de|Thanks for your help.|gracias por.`,
pi:`Ayer ___ al cine con Ana.|fui/iba/he ido|Yesterday I went to the cinema with Ana.|One finished event at a known time: preterite.
De niño ___ al cine todos los domingos.|iba/fui/voy|As a child I used to go to the cinema every Sunday.|A habit in the past: imperfect.
Mientras yo ___, sonó el teléfono.|dormía/dormí/duermo|While I was sleeping, the phone rang.|The background is imperfect, the interruption preterite.
Cuando entré, todos ___.|cantaban/cantan/han cantado|When I came in, everyone was singing.|Something already going on: imperfect.
El año pasado ___ tres veces a Sevilla.|viajé/viajaba/viajo|Last year I travelled to Seville three times.|A counted, finished number of times: preterite.
Mi abuela ___ el pelo blanco.|tenía/tuvo/ha tenido|My grandmother had white hair.|Descriptions in the past: imperfect.
En 2010 ___ mi hija.|nació/nacía/ha nacido|My daughter was born in 2010.|A single event: preterite.
___ las ocho cuando llegamos.|Eran/Fueron/Era|It was eight o'clock when we arrived.|Telling the time in the past: always imperfect.
Antes ___ en un pueblo pequeño.|vivíamos/viviremos/hemos vivido|We used to live in a small village.|antes (in the past, back then) goes with the imperfect.
De repente ___ a llover.|empezó/empezaba/empezar|Suddenly it started to rain.|de repente introduces a sudden event: preterite.
Esta mañana ___ un café. (Spain)|he tomado/tomaba/tomaré|This morning I had a coffee.|In Spain, today's events go in the present perfect.
Todavía no ___ el libro.|he leído/leía/leer|I haven't read the book yet.|todavía no and ya go with the present perfect.
Ayer no salí porque ___ cansado.|estaba/estaré/estoy|I didn't go out yesterday because I was tired.|The reason or state behind an event: imperfect.
La fiesta ___ a las tres de la mañana.|terminó/terminar/terminado|The party ended at three in the morning.|The end of something: preterite.
Hacía sol y los niños ___ en el parque.|jugaban/jugarán/juegan|It was sunny and the children were playing in the park.|Setting the scene: imperfect.
Vivimos en Roma dos años y luego ___ a casa.|volvimos/volvíamos/hemos vuelto|We lived in Rome for two years and then went back home.|A closed period, then the next event: preterite.`,
muy:`Hoy estoy ___ cansada.|muy/mucho/mucha|I'm very tired today.|muy + adjective.
Trabajas ___.|mucho/muy/muchos|You work a lot.|verb + mucho.
Tengo ___ hambre.|mucha/muy/mucho|I'm very hungry.|el hambre is feminine: mucha hambre.
Hay ___ gente en la calle.|mucha/mucho/muchas|There are a lot of people in the street.|la gente is singular: mucha gente.
Este libro es ___ mejor.|mucho/muy/más|This book is much better.|mucho mejor, mucho peor, mucho más, never muy.
No hay ___ leche en la nevera.|nada de/ninguna/nadie|There's no milk in the fridge.|nada de + something you can't count.
¿Hay ___ en casa?|alguien/algo de/alguno|Is there anyone home?|alguien = somebody, anybody.
No ha venido ___.|nadie/alguien/nada de|Nobody has come.|no ... nadie: Spanish uses two negatives.
¿Tienes ___ pregunta?|alguna/algún/ninguno|Do you have any questions?|alguna before a feminine noun.
No tengo ___ problema.|ningún/ninguno/ninguna|I have no problem.|ninguno loses the -o before a masculine noun.
Quiero ___ café, por favor. (another one)|otro/un otro/otra|I'd like another coffee, please.|otro never takes un.
Hay ___ sitio para todos, no te preocupes.|bastante/bastantes/pocos|There's enough room for everyone, don't worry.|bastante agrees in number: bastante sitio, bastantes sillas.
Hace ___ calor en verano.|mucho/muy/mucha|It's very hot in summer.|el calor is a noun: mucho calor.
Hay ___ coches en el centro. (too many)|demasiados/demasiado/demasiadas|There are too many cars in the centre.|demasiado agrees with the noun.
Habla ___ bien el inglés.|muy/mucho/mucha|She speaks English very well.|muy + adverb: muy bien, muy rápido.
___ los días desayuno fruta.|Todos/Todo/Cada|I have fruit for breakfast every day.|todos los días, or cada día.`
};
/* Future and conditional: stems that are irregular. All other verbs use the infinitive. */
window.GRAMMAR.futStem={tener:"tendr",hacer:"har",poder:"podr",poner:"pondr",salir:"saldr",venir:"vendr",decir:"dir",querer:"querr",saber:"sabr",haber:"habr"};
