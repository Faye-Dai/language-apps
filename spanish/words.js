/* Palabras vocabulary. One word per line:
   deck|spanish|article (el/la/el/la/los/las or blank)|english (alternatives split by ;)|Spanish example|English example|hook|plural (optional; - = none; blank = regular)
   Hook prefix R: = Latin root, word origin or English cognate, T: = memory trick. */
window.DECKS = [
  {id:"g", name:"Greetings & basics"},
  {id:"n", name:"Numbers & time"},
  {id:"f", name:"Food & drink"},
  {id:"h", name:"Home"},
  {id:"p", name:"People & family"},
  {id:"b", name:"Body & health"},
  {id:"t", name:"Travel & city"},
  {id:"w", name:"Work & study"},
  {id:"v", name:"Common verbs"},
  {id:"a", name:"Describing words"},
  {id:"s", name:"Small words"},
  {id:"e", name:"Weather & nature"},
  {id:"c", name:"Clothes & shopping"},
  {id:"k", name:"Feelings & character"},
  {id:"o", name:"Hobbies & free time"},
  {id:"z", name:"Everyday phrases"},
  {id:"q", name:"City & services"},
  {id:"y", name:"Work & money"},
  {id:"r", name:"Society & news"},
  {id:"d", name:"Everyday nouns"},
  {id:"i", name:"B1: ideas & opinions"},
  {id:"j", name:"B1: work & society"}
];
window.WORDS_RAW = `
g|hola||hello; hi|¡Hola! ¿Qué tal?|Hi! How are you?|T:The h is silent: say "ola". It's the most common greeting at any time of day.
g|buenos días||good morning|Buenos días, señora García.|Good morning, Mrs García.|R:bueno (good) + día (day), literally "good days". Bueno comes from Latin bonus, as in English "bonus".
g|buenas tardes||good afternoon; good evening|Buenas tardes, ¿en qué puedo ayudarle?|Good afternoon, how can I help you?|T:Spaniards use it from lunch (around 2 pm) until it gets dark.
g|buenas noches||good evening; good night|Buenas noches, hasta mañana.|Good night, see you tomorrow.|R:noche (night) comes from Latin nox, noctis, as in English "nocturnal".
g|adiós||goodbye|Adiós, ¡que te vaya bien!|Goodbye, all the best!|R:a Dios = "to God", the same idea as French "adieu" and English "goodbye" (God be with you).
g|hasta luego||see you later; bye|Hasta luego, Marta.|See you later, Marta.|T:hasta = until, luego = later. Spaniards say it even when they won't see you again today.
g|hasta mañana||see you tomorrow|Me voy a casa. ¡Hasta mañana!|I'm going home. See you tomorrow!|T:hasta (until) + mañana (tomorrow).
g|hasta pronto||see you soon|Gracias por todo, ¡hasta pronto!|Thanks for everything, see you soon!|R:pronto (soon) comes from Latin promptus, as in English "prompt".
g|gracias||thank you; thanks|Muchas gracias por tu ayuda.|Thank you very much for your help.|R:From Latin gratia (thanks, favour), as in English "grace" and "gratitude".
g|de nada||you're welcome|¿Gracias? De nada.|Thanks? You're welcome.|T:Literally "of nothing": it was nothing.
g|por favor||please|Un café, por favor.|A coffee, please.|R:Literally "for (a) favour". Favor is English "favour".
g|perdón||sorry; excuse me|Perdón, ¿dónde está la estación?|Excuse me, where is the station?|R:The same word as English "pardon", from Latin perdonare.
g|lo siento||I'm sorry|Lo siento, no tengo tiempo.|I'm sorry, I don't have time.|R:Literally "I feel it", from sentir (to feel), as in English "sentiment".
g|sí||yes|Sí, claro.|Yes, of course.|R:From Latin sic (thus, so). Note the accent: si without it means "if".
g|no||no; not|No, gracias. No hablo alemán.|No, thanks. I don't speak German.|T:No also means "not": put it right before the verb.
g|señor|el|Mr; sir; gentleman|Buenos días, señor López.|Good morning, Mr López.|R:From Latin senior (older), as in English "senior". Señores = Mr and Mrs, or gentlemen.
g|señora|la|Mrs; madam; lady|La señora Ruiz es mi vecina.|Mrs Ruiz is my neighbour.|R:The feminine of señor, from Latin senior (older).
g|nombre|el|name|¿Cuál es tu nombre?|What is your name?|R:From Latin nomen, as in English "noun" and "nominate".
g|llamarse||to be called|¿Cómo te llamas? Me llamo Ana.|What's your name? My name is Ana.|R:llamar (to call) + se (oneself): "I call myself Ana". From Latin clamare, as in English "claim".
g|encantado||nice to meet you (said by a man)|Encantado, soy Luis.|Nice to meet you, I'm Luis.|R:Literally "enchanted", from the same root as English "enchant". A woman says encantada.
g|mucho gusto||nice to meet you|Mucho gusto, Carmen.|Nice to meet you, Carmen.|R:Literally "much pleasure". Gusto is English "gusto", from Latin gustus (taste).
g|bienvenido||welcome|¡Bienvenidos a Madrid!|Welcome to Madrid!|R:bien (well) + venido (come): "well come", just like English "welcome". Change the ending: bienvenida, bienvenidos.
g|¿qué tal?||how are you?; how's it going?|Hola, Pedro, ¿qué tal?|Hi Pedro, how's it going?|T:The friendly, casual "how are things?". Answer: bien, muy bien, regular.
g|bien||well; fine; good|Estoy bien, gracias.|I'm fine, thanks.|R:From Latin bene (well), as in English "benefit".
g|mal||badly; bad; unwell|Hoy me siento mal.|Today I feel bad.|R:From Latin male (badly), as in English "malfunction".
g|vale||OK; all right|¿Nos vemos a las seis? Vale.|See you at six? OK.|T:The Spanish "OK" in Spain. From valer (to be worth): "it's worth it, it works".
g|claro||of course; clear|¿Me ayudas? ¡Claro!|Will you help me? Of course!|R:From Latin clarus, English "clear". Claro que sí = of course.
g|amigo|el|friend|Mi amigo vive en Sevilla.|My friend lives in Seville.|R:From Latin amicus, from amare (to love), as in English "amicable". A female friend is una amiga.
g|país|el|country|¿De qué país eres?|What country are you from?|R:From the same root as French "pays" and English "peasant" (someone from the country).|países
g|ser de||to be from|Soy de Canadá. ¿Y tú de dónde eres?|I'm from Canada. And where are you from?|T:Origin uses ser: soy de, eres de, es de.
g|hablar||to speak; to talk|¿Hablas inglés?|Do you speak English?|R:From Latin fabulari (to chat), the root of English "fable". Latin f often became an h in Spanish.
g|entender||to understand|No entiendo. ¿Puede repetir?|I don't understand. Can you repeat?|R:From Latin intendere, as in English "intend". Stem change: entiendo.
g|repetir||to repeat|¿Puedes repetir, por favor?|Can you repeat, please?|R:The same word as English "repeat". Stem change: repito.
g|despacio||slowly|Habla más despacio, por favor.|Speak more slowly, please.|T:Think "de-space": leave space between the words.
g|saber||to know (a fact)|No sé dónde está.|I don't know where it is.|R:From Latin sapere (to be wise), as in "Homo sapiens". Irregular: yo sé.
g|ayuda|la|help|¡Ayuda! Necesito ayuda.|Help! I need help.|R:From Latin adiutare, the root of English "aid" and "adjutant".
g|pregunta|la|question|Tengo una pregunta.|I have a question.|T:pregunta (a question) is a noun; preguntar is to ask.
g|respuesta|la|answer|La respuesta es correcta.|The answer is correct.|R:From responder, as in English "response".
g|palabra|la|word|¿Cómo se dice esta palabra?|How do you say this word?|R:From Latin parabola (saying, parable), the source of English "parable" and "parole".
g|idioma|el|language|Hablo tres idiomas.|I speak three languages.|R:From Greek idioma (a way of speaking), as in English "idiom". It ends in -a but is masculine.
g|español|el|Spanish (language); Spaniard|Estudio español y neerlandés.|I study Spanish and Dutch.|T:Languages are masculine and written without a capital: el español, el inglés.|españoles
g|inglés|el|English (language); Englishman|¿Hablas inglés?|Do you speak English?|T:Without a capital letter in Spanish. Plural: ingleses (the accent goes).
g|neerlandés|el|Dutch (language)|El neerlandés es difícil.|Dutch is difficult.|T:Also called holandés. From Neerlandia, the Netherlands (the low lands).
n|cero||zero|Mi número empieza por cero.|My number starts with zero.|R:From Arabic sifr through Italian, the same source as English "zero" and "cipher".
n|uno||one|Tengo un hermano y una hermana.|I have one brother and one sister.|R:From Latin unus, as in English "unit" and "unite". Before a masculine noun: un.
n|dos||two|Dos cafés, por favor.|Two coffees, please.|R:From Latin duo, as in English "duo" and "dual".
n|tres||three|Tengo tres gatos.|I have three cats.|R:From Latin tres, related to English "three" and "trio".
n|cuatro||four|La clase dura cuatro horas.|The class lasts four hours.|R:From Latin quattuor, as in English "quarter".
n|cinco||five|Son las cinco.|It's five o'clock.|R:From Latin quinque, as in English "quintet".
n|seis||six|Vivo en el piso seis.|I live on the sixth floor.|R:From Latin sex, as in English "sextet".
n|siete||seven|La semana tiene siete días.|The week has seven days.|R:From Latin septem, as in English "September" (once the seventh month).
n|ocho||eight|Trabajo ocho horas al día.|I work eight hours a day.|R:From Latin octo, as in English "octopus" (eight arms) and "October".
n|nueve||nine|El tren sale a las nueve.|The train leaves at nine.|R:From Latin novem, as in English "November".
n|diez||ten|Cuesta diez euros.|It costs ten euros.|R:From Latin decem, as in English "decimal" and "December".
n|once||eleven|Mi hijo tiene once años.|My son is eleven.|T:Spelled like English "once", but it means 11. Say "ON-theh".
n|doce||twelve|Comemos a las doce.|We eat at twelve.|R:From Latin duodecim (two + ten), as in English "dozen".
n|quince||fifteen|Quince minutos, por favor.|Fifteen minutes, please.|R:From Latin quindecim (five + ten). Un cuarto de hora = 15 minutes too.
n|veinte||twenty|Tengo veinte años.|I'm twenty.|R:From Latin viginti, as in English "vigesimal" (counting in twenties).
n|treinta||thirty|El mes tiene treinta días.|The month has thirty days.|R:From Latin triginta. Like tres (three), it starts with tr.
n|cien||a hundred|Hay cien personas.|There are a hundred people.|R:From Latin centum, as in English "cent" and "century". 101 = ciento uno.
n|mil||a thousand|Cuesta mil euros.|It costs a thousand euros.|R:From Latin mille, as in English "millennium" and "mile" (a thousand steps).
n|primero||first|Es mi primer viaje a España.|It's my first trip to Spain.|R:From Latin primarius, as in English "primary". Before a masculine noun: primer.
n|segundo||second|Vivo en el segundo piso.|I live on the second floor.|R:From Latin secundus (following), as in English "second".
n|último||last|Es el último tren.|It's the last train.|R:From Latin ultimus, as in English "ultimate".
n|número|el|number|¿Cuál es tu número de teléfono?|What's your phone number?|R:From Latin numerus, as in English "number" and "numeral".
n|hora|la|hour; time|¿Qué hora es?|What time is it?|R:From Latin hora, the same word as English "hour". The h is silent in both.
n|minuto|el|minute|Espera un minuto.|Wait a minute.|R:The same word as English "minute".
n|segundo|el|second (time)|Un segundo, por favor.|One second, please.|R:The same as English "second": the second division of the hour.
n|día|el|day|Hoy es un buen día.|Today is a good day.|R:From Latin dies, as in English "diary". It ends in -a but is masculine.
n|semana|la|week|Trabajo cinco días a la semana.|I work five days a week.|R:From Latin septimana (seven days), from septem (seven).
n|mes|el|month|El próximo mes voy a Madrid.|Next month I'm going to Madrid.|R:From Latin mensis, as in English "menstrual" and "semester".|meses
n|año|el|year|Tengo treinta años.|I'm thirty years old.|R:From Latin annus, as in English "annual". Mind the ñ: ano without it is a rude word.
n|hoy||today|Hoy es martes.|Today is Tuesday.|R:From Latin hoc die (on this day).
n|mañana||tomorrow|Mañana tengo un examen.|Tomorrow I have an exam.|T:mañana is both "tomorrow" and "morning": mañana por la mañana = tomorrow morning.
n|mañana|la|morning|Me levanto a las siete de la mañana.|I get up at seven in the morning.|T:With la it's the morning: por la mañana = in the morning.
n|ayer||yesterday|Ayer fui al cine.|Yesterday I went to the cinema.|R:From Latin heri (yesterday).
n|tarde|la|afternoon; evening|Por la tarde estudio.|In the afternoon I study.|T:la tarde is the afternoon; tarde without la means "late".
n|noche|la|night|Trabajo de noche.|I work at night.|R:From Latin nox, noctis, as in English "nocturnal".
n|ahora||now|Ahora no puedo.|I can't right now.|R:From Latin ad horam (at the hour).
n|tarde||late|Lo siento, llego tarde.|Sorry, I'm late.|T:llegar tarde = to be late. Without an article it means "late"; la tarde = the afternoon.
n|temprano||early|Me levanto temprano.|I get up early.|R:From Latin temporanus, from tempus (time), as in English "temporary".
n|lunes|el|Monday|El lunes empiezo a trabajar.|On Monday I start work.|R:The day of the Moon (luna), like English Monday.|lunes
n|martes|el|Tuesday|Tengo clase los martes.|I have class on Tuesdays.|R:The day of Mars (Marte), the god of war.|martes
n|miércoles|el|Wednesday|El miércoles voy al médico.|On Wednesday I'm going to the doctor.|R:The day of Mercury (Mercurio).|miércoles
n|jueves|el|Thursday|El jueves cenamos juntos.|On Thursday we're having dinner together.|R:The day of Jupiter (Júpiter, Jove). English Thursday is Thor's day, his Norse counterpart.|jueves
n|viernes|el|Friday|¡Por fin es viernes!|Finally it's Friday!|R:The day of Venus. English Friday is named after Frigg, her Germanic counterpart.|viernes
n|sábado|el|Saturday|El sábado hay una fiesta.|On Saturday there's a party.|R:From Hebrew shabbat (the day of rest), like English "sabbath".
n|domingo|el|Sunday|Los domingos descanso.|On Sundays I rest.|R:From Latin dies dominicus, the Lord's day, as in the name Dominic.
n|fin de semana|el|weekend|¿Qué haces el fin de semana?|What are you doing at the weekend?|R:fin (end) + de (of) + semana (week). Plural: los fines de semana.|fines de semana
n|enero|el|January|Mi cumpleaños es en enero.|My birthday is in January.|R:From Latin Ianuarius, the month of Janus, like English January. Months have no capital letter.|-
n|febrero|el|February|Febrero es un mes corto.|February is a short month.|R:From Latin Februarius, like English February.|-
n|marzo|el|March|En marzo empieza la primavera.|In March spring begins.|R:From Latin Martius, the month of Mars, like English March.|-
n|abril|el|April|Llueve mucho en abril.|It rains a lot in April.|R:From Latin Aprilis, like English April.|-
n|mayo|el|May|Nos casamos en mayo.|We're getting married in May.|R:From Latin Maius, like English May.|-
n|junio|el|June|En junio termina el curso.|The school year ends in June.|R:From Latin Iunius, like English June.|-
n|julio|el|July|En julio hace mucho calor.|In July it's very hot.|R:From Latin Iulius, named after Julius Caesar, like English July.|-
n|agosto|el|August|En agosto estoy de vacaciones.|In August I'm on holiday.|R:From Latin Augustus, named after the emperor, like English August.|-
n|septiembre|el|September|Las clases empiezan en septiembre.|Classes start in September.|R:From Latin September, the seventh month in the old Roman calendar.|-
n|octubre|el|October|En octubre hace fresco.|In October it's cool.|R:From Latin October, from octo (eight).|-
n|noviembre|el|November|Noviembre es un mes gris.|November is a grey month.|R:From Latin November, from novem (nine).|-
n|diciembre|el|December|La Navidad es en diciembre.|Christmas is in December.|R:From Latin December, from decem (ten).|-
n|siempre||always|Siempre desayuno café.|I always have coffee for breakfast.|R:From Latin semper (always), as in the motto "semper fidelis".
n|nunca||never|Nunca como carne.|I never eat meat.|R:From Latin numquam (never).
n|a veces||sometimes|A veces voy en bici.|Sometimes I go by bike.|R:vez (time, occasion), plural veces. Related to English "vicissitude".
n|después||after; afterwards; later|Después de comer, duermo la siesta.|After eating, I have a nap.|T:después de + infinitive = after doing something.
n|antes||before; earlier|Antes vivía en Holanda.|I used to live in Holland.|R:From Latin ante (before), as in English "antenatal" and "ante".
n|pronto||soon|Pronto es Navidad.|Soon it's Christmas.|R:From Latin promptus (ready), as in English "prompt".
n|reloj|el|watch; clock|Mi reloj no funciona.|My watch doesn't work.|R:From Latin horologium, as in English "horology". The final j is almost silent.|relojes
n|medio||half|Son las dos y media.|It's half past two.|R:From Latin medius (middle), as in English "medium" and "medieval".
n|cuarto|el|quarter; room|Son las tres y cuarto.|It's quarter past three.|R:From Latin quartus (fourth), as in English "quarter". Cuarto also means "room".
n|fecha|la|date|¿Qué fecha es hoy?|What's the date today?|R:From Latin facta (done), written at the end of letters: "done on…".
n|cumpleaños|el|birthday|¡Feliz cumpleaños!|Happy birthday!|T:cumple (completes) + años (years): the day you complete another year.|cumpleaños
n|momento|el|moment|Un momento, por favor.|One moment, please.|R:The same word as English "moment".
n|tiempo|el|time; weather|No tengo tiempo.|I don't have time.|R:From Latin tempus, as in English "tempo" and "temporary". It also means "weather".
n|vez|la|time (occasion)|Voy al gimnasio dos veces por semana.|I go to the gym twice a week.|T:Use vez for counting times: una vez, dos veces. For clock time use hora.|veces
f|agua|el|water|Un vaso de agua, por favor.|A glass of water, please.|R:From Latin aqua, as in English "aquarium". Feminine, but it takes el because it starts with a stressed a: el agua fría.|las aguas
f|café|el|coffee; café|Un café con leche, por favor.|A white coffee, please.|R:The same word as English "café" and "coffee", from Turkish kahve.
f|té|el|tea|¿Quieres un té?|Do you want a tea?|R:From Chinese (Min dialect) te, like English "tea". The accent separates it from te (you).
f|leche|la|milk|No tomo leche.|I don't drink milk.|R:From Latin lac, lactis, as in English "lactose".
f|zumo|el|juice|Un zumo de naranja, por favor.|An orange juice, please.|R:From Arabic zum (juice). In Latin America it's jugo, like English "juice".
f|cerveza|la|beer|Dos cervezas, por favor.|Two beers, please.|R:From Latin cervesia, a Celtic word for beer.
f|vino|el|wine|¿Vino tinto o blanco?|Red or white wine?|R:From Latin vinum, as in English "wine" and "vine". Red wine is vino tinto, not rojo.
f|pan|el|bread|Compro pan cada mañana.|I buy bread every morning.|R:From Latin panis, as in English "pantry" and "companion" (someone you share bread with).|panes
f|queso|el|cheese|Me encanta el queso manchego.|I love Manchego cheese.|R:From Latin caseus, the same root as English "cheese" and "casein".
f|jamón|el|ham|Un bocadillo de jamón.|A ham sandwich.|R:From French jambon, from jambe (leg): ham is the pig's leg.|jamones
f|huevo|el|egg|Desayuno dos huevos.|I have two eggs for breakfast.|R:From Latin ovum, as in English "oval" and "ovulate".
f|carne|la|meat|No como carne.|I don't eat meat.|R:From Latin caro, carnis, as in English "carnivore" and "carnival".
f|pollo|el|chicken|Hoy cenamos pollo con patatas.|Tonight we're having chicken with potatoes.|R:From Latin pullus (young animal), as in English "poultry".
f|pescado|el|fish (as food)|El pescado está muy fresco.|The fish is very fresh.|T:pescado is fish on your plate; a live fish is un pez. Both from Latin piscis, as in "Pisces".
f|arroz|el|rice|La paella se hace con arroz.|Paella is made with rice.|R:From Arabic ar-ruzz (the rice). Many Spanish food words starting with a- come from Arabic.|-
f|pasta|la|pasta|Los niños comen pasta.|The children are eating pasta.|R:The same word as English "pasta", from Italian.
f|fruta|la|fruit|Como mucha fruta.|I eat a lot of fruit.|R:From Latin fructus, the same root as English "fruit".
f|manzana|la|apple|Una manzana al día.|An apple a day.|T:The same word means a city block in Spain. Think of a crowded block shaped like an apple.
f|naranja|la|orange|Un zumo de naranja natural.|A freshly squeezed orange juice.|R:From Arabic naranj, the same source as English "orange" (which lost its n).
f|plátano|el|banana|Me como un plátano antes de correr.|I eat a banana before running.|R:From Greek platanos (plane tree), a name later given to the banana plant. In Latin America also banana.
f|fresa|la|strawberry|Me encantan las fresas.|I love strawberries.|R:From French fraise. Think "fresh" berries.
f|limón|el|lemon|Un té con limón.|A tea with lemon.|R:The same word as English "lemon", from Arabic laimun.|limones
f|tomate|el|tomato|Una ensalada de tomate.|A tomato salad.|R:From Nahuatl tomatl (Aztec), the same source as English "tomato".
f|patata|la|potato|Tortilla de patatas.|Potato omelette.|R:From Taíno batata and Quechua papa, the source of English "potato". In Latin America: papa.
f|cebolla|la|onion|La tortilla lleva cebolla.|The omelette has onion in it.|R:From Latin cepulla, little onion, as in English "chives" (same root).
f|ajo|el|garlic|Me gusta la sopa de ajo.|I like garlic soup.|R:From Latin allium (garlic), the plant family name in English too.
f|lechuga|la|lettuce|Lechuga, tomate y cebolla.|Lettuce, tomato and onion.|R:From Latin lactuca, from lac (milk), for the milky sap. English "lettuce" has the same root.
f|verdura|la|vegetables; greens|Hay que comer verdura.|You have to eat vegetables.|R:From verde (green), as in English "verdant".
f|ensalada|la|salad|Una ensalada mixta, por favor.|A mixed salad, please.|R:From Latin sal (salt): salted greens. English "salad" has the same root.
f|sopa|la|soup|La sopa está caliente.|The soup is hot.|R:The same root as English "soup" and "sop".
f|azúcar|el|sugar|¿Con azúcar o sin azúcar?|With or without sugar?|R:From Arabic as-sukkar, the same source as English "sugar".|-
f|sal|la|salt|Pásame la sal, por favor.|Pass me the salt, please.|R:From Latin sal, as in English "salt", "salary" and "saline".|-
f|aceite|el|oil|Aceite de oliva virgen extra.|Extra virgin olive oil.|R:From Arabic az-zait (the oil, the olive juice).
f|chocolate|el|chocolate|Churros con chocolate.|Churros with hot chocolate.|R:From Nahuatl (Aztec) xocolatl, the source of English "chocolate".
f|bocadillo|el|sandwich (baguette)|Un bocadillo de tortilla.|An omelette sandwich.|R:From boca (mouth): a little mouthful. In Spain it's made with a baguette.
f|desayuno|el|breakfast|El desayuno es a las ocho.|Breakfast is at eight.|R:des (un-) + ayuno (fast), "breaking the fast", exactly like English "break-fast".
f|comida|la|food; lunch|La comida está lista.|Lunch is ready.|R:From comer (to eat). In Spain la comida is also the main meal at 2 or 3 pm.
f|cena|la|dinner; supper|La cena es a las nueve.|Dinner is at nine.|R:From Latin cena (the main evening meal).
f|comer||to eat; to have lunch|¿Qué quieres comer?|What do you want to eat?|R:From Latin comedere (to eat up). Spanish dropped the middle and kept comer.
f|beber||to drink|Hay que beber agua.|You have to drink water.|R:From Latin bibere, as in English "beverage" and "imbibe".
f|tener hambre||to be hungry|Tengo mucha hambre.|I'm very hungry.|T:Spanish says "I have hunger". Hambre is feminine but takes el: el hambre.
f|tener sed||to be thirsty|¿Tienes sed?|Are you thirsty?|T:Literally "to have thirst". Sed (thirst) comes from Latin sitis.
f|restaurante|el|restaurant|Vamos a un restaurante italiano.|Let's go to an Italian restaurant.|R:The same word as English "restaurant", from French: a place that restores you.
f|camarero|el|waiter|El camarero trae la carta.|The waiter brings the menu.|R:From cámara (room), the one who serves in the room. A waitress is una camarera.
f|carta|la|menu; letter|¿Me trae la carta, por favor?|Could you bring me the menu, please?|R:From Latin charta (paper), as in English "chart" and "card". It also means "letter".
f|cuenta|la|bill; account|La cuenta, por favor.|The bill, please.|R:From contar (to count), as in English "count" and "account".
f|plato|el|dish; plate; course|De primer plato, sopa.|For the first course, soup.|R:From Latin plattus (flat), as in English "plate" and "plateau".
f|vaso|el|glass (for drinking)|Un vaso de leche.|A glass of milk.|R:From Latin vas (vessel), as in English "vase" and "vascular".
f|taza|la|cup|Una taza de té.|A cup of tea.|R:From Arabic tassa (bowl).
f|botella|la|bottle|Una botella de agua.|A bottle of water.|R:From the same root as English "bottle".
f|cuchillo|el|knife|Necesito un cuchillo.|I need a knife.|R:From Latin cultellus (little knife), from culter, as in English "cutlass" and "coulter".
f|tenedor|el|fork|El tenedor está a la izquierda.|The fork is on the left.|R:From tener (to hold): the thing that holds the food.|tenedores
f|cuchara|la|spoon|Una cuchara para la sopa.|A spoon for the soup.|R:From Latin cochlear, a spoon for eating snails (cochlea = snail shell).
f|rico||tasty; delicious; rich|¡Qué rica está la paella!|The paella is so tasty!|T:With estar it means tasty, with ser it means rich: Es rico (he's rich).
f|caliente||hot (temperature)|El café está muy caliente.|The coffee is very hot.|R:From Latin calere (to be warm), as in English "calorie".
f|frío||cold|Una cerveza fría, por favor.|A cold beer, please.|R:From Latin frigidus, as in English "frigid" and "fridge".
f|tortilla|la|Spanish omelette; tortilla|La tortilla de patatas es típica.|Potato omelette is typical.|T:In Spain a tortilla is a thick egg and potato omelette; in Mexico it's a flat maize bread.
f|galleta|la|biscuit; cookie|Los niños comen galletas.|The children eat biscuits.|R:From French galette (a flat cake).
f|helado|el|ice cream|Un helado de chocolate.|A chocolate ice cream.|R:From helar (to freeze), from Latin gelare, as in English "gelato" and "gel".
f|postre|el|dessert|¿Qué hay de postre?|What's for dessert?|R:From Latin postremus (last): the last dish. Post- as in "postpone".
f|mercado|el|market|Compro fruta en el mercado.|I buy fruit at the market.|R:From Latin mercatus, as in English "market" and "merchant".
f|supermercado|el|supermarket|El supermercado cierra a las diez.|The supermarket closes at ten.|R:super + mercado (market), like English "supermarket".
f|cocinar||to cook|Mi padre cocina muy bien.|My father cooks very well.|R:From cocina (kitchen). Latin coquere, as in English "cook".
f|vegetariano||vegetarian|Soy vegetariana.|I'm vegetarian.|R:The same word as English "vegetarian". Change the ending: vegetariana for a woman.
f|pimiento|el|pepper (vegetable)|Pimientos rojos y verdes.|Red and green peppers.|R:From Latin pigmentum (paint, spice), as in English "pigment". Pimienta (with -a) is black pepper.
f|zanahoria|la|carrot|Una sopa de zanahoria.|A carrot soup.|R:From Arabic isfannariya (carrot).
f|uva|la|grape|Doce uvas en Nochevieja.|Twelve grapes on New Year's Eve.|R:From Latin uva (grape). Spaniards eat 12 grapes at midnight on 31 December.
f|melocotón|el|peach|Un zumo de melocotón.|A peach juice.|R:From Latin malum cotonium (quince apple).|melocotones
f|mantequilla|la|butter|Pan con mantequilla.|Bread and butter.|R:From manteca (fat, lard), with the little -illa ending.
h|casa|la|house; home|Estoy en casa.|I'm at home.|R:From Latin casa (hut), as in English "casino" (little house).
h|piso|el|flat; apartment; floor|Vivo en un piso pequeño.|I live in a small flat.|T:In Spain piso means both a flat and a floor (storey): vivo en el tercer piso.
h|habitación|la|room; bedroom|Mi habitación es pequeña.|My room is small.|R:From Latin habitatio (dwelling), as in English "habitation" and "inhabit".
h|dormitorio|el|bedroom|La casa tiene tres dormitorios.|The house has three bedrooms.|R:From dormir (to sleep), as in English "dormitory".
h|salón|el|living room|Vemos la tele en el salón.|We watch TV in the living room.|R:The same word as English "salon", a large room.|salones
h|baño|el|bathroom; bath|¿Dónde está el baño?|Where is the bathroom?|R:From Latin balneum (bath), the root of "balneotherapy".
h|ducha|la|shower|Me doy una ducha.|I take a shower.|R:From Italian doccia, the source of English "douche".
h|jardín|el|garden|Tenemos un jardín con flores.|We have a garden with flowers.|R:The same root as English "garden" and "yard".|jardines
h|puerta|la|door|Cierra la puerta, por favor.|Close the door, please.|R:From Latin porta, as in English "portal" and "porch".
h|ventana|la|window|Abre la ventana.|Open the window.|R:From viento (wind): an opening for the wind. English "window" means "wind eye".
h|mesa|la|table|La comida está en la mesa.|The food is on the table.|R:From Latin mensa (table). English "mesa" is a flat-topped hill.
h|silla|la|chair|Hay cuatro sillas.|There are four chairs.|R:From Latin sella (seat).
h|sofá|el|sofa|Duermo en el sofá.|I'm sleeping on the sofa.|R:The same word as English "sofa".|sofás
h|cama|la|bed|Me voy a la cama.|I'm going to bed.|T:Think of "camping" on a camp bed: cama.
h|armario|el|wardrobe; cupboard|La ropa está en el armario.|The clothes are in the wardrobe.|R:From Latin armarium (a chest for weapons), as in English "armoire".
h|cocina|la|kitchen; cooker|La cocina es grande.|The kitchen is big.|R:From Latin coquina, as in English "cook" and "cuisine".
h|nevera|la|fridge|La leche está en la nevera.|The milk is in the fridge.|R:From nieve (snow): the box that keeps things snow-cold.
h|lámpara|la|lamp|Enciende la lámpara.|Turn on the lamp.|R:The same word as English "lamp", from Greek lampas (torch).
h|llave|la|key|No encuentro las llaves.|I can't find the keys.|R:From Latin clavis (key), as in English "clavicle" (key-shaped bone).
h|pared|la|wall|Hay una foto en la pared.|There's a photo on the wall.|R:From Latin paries, parietis (wall), as in English "parietal".|paredes
h|suelo|el|floor; ground|El gato duerme en el suelo.|The cat sleeps on the floor.|R:From Latin solum (ground), as in English "soil".
h|techo|el|ceiling; roof|El techo es muy alto.|The ceiling is very high.|R:From Latin tectum (roof), as in English "protect" (to cover).
h|escalera|la|stairs; ladder|Subo por la escalera.|I go up the stairs.|R:From Latin scalae (steps), as in English "escalator" and "scale".
h|ascensor|el|lift; elevator|El ascensor no funciona.|The lift isn't working.|R:From ascender (to go up), as in English "ascend".|ascensores
h|balcón|el|balcony|Desayunamos en el balcón.|We have breakfast on the balcony.|R:The same word as English "balcony", from Italian.|balcones
h|garaje|el|garage|El coche está en el garaje.|The car is in the garage.|R:The same word as English "garage", from French.
h|alquiler|el|rent|El alquiler es muy caro.|The rent is very expensive.|R:From Arabic al-kira (the rent).|alquileres
h|vecino|el|neighbour|Mi vecino es muy simpático.|My neighbour is very nice.|R:From Latin vicinus, as in English "vicinity". A female neighbour is una vecina.
h|calle|la|street|Vivo en la calle Mayor.|I live on Main Street.|R:From Latin callis (path). Say "CA-yeh".
h|dirección|la|address; direction|¿Cuál es tu dirección?|What's your address?|R:Same as English "direction". It also means your address.
h|televisión|la|television|No veo mucho la televisión.|I don't watch much television.|R:Same as English "television". Short: la tele.
h|ordenador|el|computer|Trabajo con el ordenador.|I work on the computer.|R:From ordenar (to put in order). In Spain ordenador; in Latin America computadora.|ordenadores
h|teléfono|el|telephone|¿Me das tu teléfono?|Can you give me your phone number?|R:Same as English "telephone", from Greek tele (far) + phone (voice).
h|móvil|el|mobile phone|Mi móvil no tiene batería.|My phone has no battery.|R:From Latin mobilis (movable), as in English "mobile".|móviles
h|limpiar||to clean|Limpio la casa los sábados.|I clean the house on Saturdays.|R:From limpio (clean), from Latin limpidus, as in English "limpid" (clear).
h|lavadora|la|washing machine|Pongo la lavadora.|I put the washing machine on.|R:From lavar (to wash), from Latin lavare, as in English "lavatory".
h|basura|la|rubbish; garbage|Saco la basura por la noche.|I take the rubbish out at night.|R:From Latin versura (sweeping), from verrere (to sweep).
h|espejo|el|mirror|Me miro en el espejo.|I look at myself in the mirror.|R:From Latin speculum (mirror), as in English "speculum" and "speculate" (to observe).
h|cuadro|el|painting; picture|Un cuadro de Picasso.|A Picasso painting.|R:From Latin quadrum (square), as in English "quadrangle": a square frame.
h|estantería|la|shelves; bookcase|Los libros están en la estantería.|The books are on the shelves.|R:From estante (shelf), from estar (to stand): where things stand.
h|cortina|la|curtain|Cierra las cortinas.|Close the curtains.|R:The same root as English "curtain".
h|almohada|la|pillow|Una almohada blanda.|A soft pillow.|R:From Arabic al-mukhadda (the cushion for the cheek).
h|manta|la|blanket|Tengo frío, ¿hay otra manta?|I'm cold, is there another blanket?|R:From Latin mantum (cloak), as in English "mantle".
h|grifo|el|tap; faucet|El grifo gotea.|The tap is dripping.|R:From grifo (griffin): old taps were shaped like a griffin's head.
h|bombilla|la|light bulb|Hay que cambiar la bombilla.|The bulb needs changing.|T:A little bomba (bomb) shape: a bulb.
h|vivir||to live|Vivo en Delft.|I live in Delft.|R:From Latin vivere (to live), as in English "vivid" and "survive".
h|mudarse||to move house|Nos mudamos a Madrid.|We're moving to Madrid.|R:From Latin mutare (to change), as in English "mutate".
h|edificio|el|building|Vivo en un edificio antiguo.|I live in an old building.|R:From Latin aedificium, as in English "edifice".
h|planta|la|floor (storey); plant|La oficina está en la planta baja.|The office is on the ground floor.|R:The same word as English "plant". Planta baja = ground floor.
p|familia|la|family|Mi familia vive en Valencia.|My family lives in Valencia.|R:The same word as English "family", from Latin familia.
p|padre|el|father|Mi padre se llama Juan.|My father's name is Juan.|R:From Latin pater, as in English "paternal" and "father".
p|madre|la|mother|Mi madre es profesora.|My mother is a teacher.|R:From Latin mater, as in English "maternal" and "mother".
p|padres|los|parents|Mis padres viven en Sevilla.|My parents live in Seville.|T:Los padres means "the parents", not only "the fathers".|-
p|hermano|el|brother|Tengo un hermano mayor.|I have an older brother.|R:From Latin germanus (of the same parents), as in English "germane".
p|hermana|la|sister|Mi hermana tiene dos hijos.|My sister has two children.|R:The feminine of hermano, from Latin germana.
p|hijo|el|son; child|Mi hijo tiene cinco años.|My son is five.|R:From Latin filius (son), as in English "filial".
p|hija|la|daughter|Su hija estudia medicina.|Her daughter studies medicine.|R:From Latin filia (daughter).
p|hijos|los|children (sons and daughters)|¿Tienes hijos?|Do you have children?|T:los hijos = children of a parent, boys and girls together.|-
p|abuelo|el|grandfather|Mi abuelo tiene noventa años.|My grandfather is ninety.|R:From Latin aviolus, a little avus (grandfather), as in English "atavism".
p|abuela|la|grandmother|La abuela cocina muy bien.|Grandma cooks very well.|R:The feminine of abuelo.
p|tío|el|uncle; guy (informal)|Mi tío vive en Barcelona.|My uncle lives in Barcelona.|R:From Greek theios (uncle). Informally, tío means "guy, mate" in Spain.
p|tía|la|aunt|Mi tía es médica.|My aunt is a doctor.|R:The feminine of tío.
p|primo|el|cousin|Mi primo tiene mi edad.|My cousin is my age.|R:From Latin consobrinus primus (first cousin). A female cousin is una prima.
p|marido|el|husband|Mi marido es holandés.|My husband is Dutch.|R:From Latin maritus, as in English "marital".
p|mujer|la|woman; wife|Es una mujer muy inteligente.|She's a very intelligent woman.|R:From Latin mulier (woman). Mi mujer = my wife.|mujeres
p|hombre|el|man|Ese hombre es mi profesor.|That man is my teacher.|R:From Latin homo, hominis, as in "Homo sapiens" and "hominid".
p|niño|el|child; boy|El niño juega en el parque.|The boy plays in the park.|T:A girl is una niña. Los niños = children. El Niño is the weather pattern that arrives around Christmas (the Christ child).
p|niña|la|girl; child|La niña tiene siete años.|The girl is seven.|T:The feminine of niño.
p|bebé|el|baby|El bebé duerme.|The baby is sleeping.|R:From French bébé, like English "baby".|bebés
p|chico|el|boy; guy|Un chico muy simpático.|A very nice guy.|T:A girl is una chica. Los chicos can mean the boys, or boys and girls together.
p|chica|la|girl; young woman|Las chicas van a la playa.|The girls are going to the beach.|T:The feminine of chico.
p|novio|el|boyfriend; groom|Mi novio es de Madrid.|My boyfriend is from Madrid.|T:Also the groom at a wedding. Girlfriend or bride: novia.
p|novia|la|girlfriend; bride|Su novia es muy guapa.|His girlfriend is very pretty.|T:Also the bride: el vestido de novia = the wedding dress.
p|pareja|la|partner; couple|Vivo con mi pareja.|I live with my partner.|R:From par (pair), as in English "pair".
p|gente|la|people|Hay mucha gente en la calle.|There are a lot of people in the street.|R:From Latin gens, gentis (clan), as in English "gentle" and "genteel". Grammatically singular: la gente es…|-
p|persona|la|person|Es una buena persona.|She's a good person.|R:The same word as English "person". Always feminine, even for a man.
p|amiga|la|friend (female)|Mi mejor amiga vive en Lima.|My best friend lives in Lima.|R:From Latin amica, from amare (to love), as in English "amicable".
p|novios|los|boyfriend and girlfriend; bride and groom|Los novios se casan en mayo.|The couple are getting married in May.|T:The masculine plural covers a mixed couple.|-
p|casado||married|Estoy casada.|I'm married.|R:From casa (house): setting up house together. Casarse = to get married.
p|soltero||single; unmarried|Mi hermano está soltero.|My brother is single.|R:From Latin solitarius (alone), as in English "solitary".
p|divorciado||divorced|Mis padres están divorciados.|My parents are divorced.|R:The same as English "divorced".
p|nieto|el|grandson; grandchild|Mi abuela tiene seis nietos.|My grandma has six grandchildren.|R:From Latin neptis (granddaughter). A granddaughter is una nieta.
p|sobrino|el|nephew|Mi sobrino tiene dos años.|My nephew is two.|R:From Latin sobrinus (cousin). A niece is una sobrina.
p|suegra|la|mother-in-law|Mi suegra es muy amable.|My mother-in-law is very kind.|R:From Latin socrus (mother-in-law). Father-in-law: el suegro.
p|edad|la|age|¿Qué edad tienes?|How old are you?|R:From Latin aetas, aetatis (age), as in English "age". For age Spanish uses tener: tengo 30 años.|edades
p|joven||young; young person|Es muy joven.|She's very young.|R:From Latin iuvenis, as in English "juvenile".|jóvenes
p|mayor||older; elderly; bigger|Mi hermano mayor.|My older brother.|R:From Latin maior (greater), as in English "major" and "mayor".
p|nacer||to be born|Nací en 1995.|I was born in 1995.|R:From Latin nasci, as in English "nascent" and "native".
p|cumplir||to turn (an age); to fulfil|Mañana cumplo treinta años.|Tomorrow I turn thirty.|R:From Latin complere (to fill up), as in English "complete" and "comply".
p|conocer||to know (a person, place); to meet|Quiero conocer a tu familia.|I want to meet your family.|R:From Latin cognoscere, as in English "recognise" and "cognition". Yo conozco.
p|querer||to love; to want|Te quiero mucho.|I love you very much.|T:Te quiero = I love you (family, partner, friends). Quiero un café = I want a coffee.
b|cuerpo|el|body|Hago ejercicio para cuidar el cuerpo.|I exercise to look after my body.|R:From Latin corpus, as in English "corpse" and "corporal".
b|cabeza|la|head|Me duele la cabeza.|I have a headache.|R:From Latin capitia, from caput (head), as in English "capital" and "cap".
b|pelo|el|hair|Tiene el pelo largo.|She has long hair.|R:From Latin pilus (a hair), as in English "depilate".
b|cara|la|face|Lávate la cara.|Wash your face.|R:From Greek kara (head).
b|ojo|el|eye|Tiene los ojos verdes.|She has green eyes.|R:From Latin oculus, as in English "ocular" and "binoculars". ¡Ojo! also means "watch out!".
b|nariz|la|nose|Tengo la nariz roja.|My nose is red.|R:From Latin naris (nostril), as in English "nasal".|narices
b|boca|la|mouth|Abre la boca, por favor.|Open your mouth, please.|R:From Latin bucca (cheek), as in English "buccal".
b|diente|el|tooth|Me lavo los dientes.|I brush my teeth.|R:From Latin dens, dentis, as in English "dentist".
b|oreja|la|ear (outer)|Lleva pendientes en las orejas.|She wears earrings in her ears.|R:From Latin auricula (little ear), as in English "auricle".
b|oído|el|ear (inner); hearing|Me duele el oído.|I have earache.|R:From oír (to hear), from Latin audire, as in English "audio".
b|cuello|el|neck|Me duele el cuello.|My neck hurts.|R:From Latin collum, as in English "collar".
b|hombro|el|shoulder|Tengo dolor de hombro.|I have shoulder pain.|R:From Latin umerus, as in English "humerus" (the upper arm bone).
b|brazo|el|arm|Me rompí el brazo.|I broke my arm.|R:From Latin bracchium, as in English "bracelet" and "embrace".
b|mano|la|hand|Dame la mano.|Give me your hand.|R:From Latin manus, as in English "manual". It ends in -o but is feminine.
b|dedo|el|finger; toe|Me corté el dedo.|I cut my finger.|R:From Latin digitus, as in English "digit".
b|espalda|la|back|Me duele la espalda.|My back hurts.|R:From Latin spatula (shoulder blade), as in English "spatula".
b|pecho|el|chest|Tengo dolor en el pecho.|I have pain in my chest.|R:From Latin pectus, as in English "pectoral".
b|estómago|el|stomach|Me duele el estómago.|I have a stomach ache.|R:The same word as English "stomach", from Greek.
b|pierna|la|leg|Tengo las piernas cansadas.|My legs are tired.|R:From Latin perna (ham, leg of meat).
b|rodilla|la|knee|Me duele la rodilla.|My knee hurts.|R:From Latin rotella (little wheel), as in English "rotate": the kneecap is a little wheel.
b|pie|el|foot|Voy a pie.|I'm going on foot.|R:From Latin pes, pedis, as in English "pedestrian" and "pedal".|pies
b|corazón|el|heart|Tiene un buen corazón.|He has a good heart.|R:From Latin cor, cordis, as in English "cordial" and "core".|corazones
b|piel|la|skin|Tengo la piel seca.|I have dry skin.|R:From Latin pellis (skin), as in English "pelt".|pieles
b|sangre|la|blood|Tengo que hacerme un análisis de sangre.|I have to get a blood test.|R:From Latin sanguis, as in English "sanguine".
b|salud|la|health|¡Salud! (cuando alguien estornuda)|Bless you! (when someone sneezes)|R:From Latin salus (health), as in English "salute". ¡Salud! is also "cheers!".|-
b|enfermo||ill; sick|Estoy enfermo, no voy a trabajar.|I'm ill, I'm not going to work.|R:From Latin infirmus (not strong), as in English "infirm" and "infirmary".
b|médico|el|doctor|Tengo que ir al médico.|I have to go to the doctor.|R:From Latin medicus, as in English "medic" and "medicine". A woman doctor is la médica.
b|enfermera|la|nurse|La enfermera me pone una inyección.|The nurse gives me an injection.|R:From enfermo (ill): the one who looks after the ill. A male nurse is un enfermero.
b|hospital|el|hospital|Mi abuelo está en el hospital.|My grandfather is in hospital.|R:The same as English "hospital". The h is silent.|hospitales
b|farmacia|la|pharmacy; chemist's|La farmacia está abierta.|The pharmacy is open.|R:The same as English "pharmacy", spelled with f.
b|medicina|la|medicine|Tómate la medicina.|Take your medicine.|R:The same as English "medicine".
b|pastilla|la|pill; tablet|Una pastilla tres veces al día.|One pill three times a day.|R:From Latin pastillus (little loaf), as in English "pastille".
b|dolor|el|pain; ache|Tengo dolor de cabeza.|I have a headache.|R:From Latin dolor (pain), as in English "dolorous" and "condolence".|dolores
b|doler||to hurt; to ache|Me duelen los pies.|My feet hurt.|T:Works like gustar: me duele la cabeza (my head hurts me). Stem change: duele.
b|fiebre|la|fever|Tengo fiebre.|I have a fever.|R:From Latin febris, as in English "fever" and "febrile".
b|tos|la|cough|Tengo tos y fiebre.|I have a cough and a fever.|R:From Latin tussis (cough), as in the medicine name "Robitussin".|toses
b|resfriado|el|cold (illness)|Tengo un resfriado.|I have a cold.|R:re + frío (cold): catching a chill.
b|gripe|la|flu|Estoy en la cama con gripe.|I'm in bed with the flu.|R:From French grippe, the same root as English "grip": it grips you.
b|cita|la|appointment; date|Tengo cita con el dentista.|I have a dentist's appointment.|R:From citar (to summon), as in English "cite".
b|dentista|el/la|dentist|El dentista me revisa los dientes.|The dentist checks my teeth.|R:The same as English "dentist". El or la depending on the person.
b|cansado||tired|Estoy muy cansada.|I'm very tired.|T:Use estar: estoy cansado (a man), estoy cansada (a woman).
b|dormir||to sleep|Duermo ocho horas.|I sleep eight hours.|R:From Latin dormire, as in English "dormitory" and "dormant". Stem change: duermo.
b|ducharse||to shower|Me ducho por la mañana.|I shower in the morning.|R:From ducha (shower), French "douche".
b|herida|la|wound; injury|Es una herida pequeña.|It's a small wound.|R:From herir (to wound), from Latin ferire (to strike).
b|ambulancia|la|ambulance|¡Llamen a una ambulancia!|Call an ambulance!|R:The same as English "ambulance", from Latin ambulare (to walk).
b|urgencias|las|emergency department; A&E|Fuimos a urgencias por la noche.|We went to A&E at night.|R:From urgente, as in English "urgent".|-
b|receta|la|prescription; recipe|El médico me da una receta.|The doctor gives me a prescription.|R:From Latin recepta (things received), as in English "receipt" and "recipe".
b|seguro|el|insurance|¿Tiene seguro médico?|Do you have health insurance?|R:From Latin securus (safe), as in English "secure". As an adjective, seguro = sure, safe.
t|ciudad|la|city; town|Madrid es una ciudad grande.|Madrid is a big city.|R:From Latin civitas, as in English "city" and "civic".|ciudades
t|pueblo|el|village; small town; people|Mis abuelos viven en un pueblo.|My grandparents live in a village.|R:From Latin populus (people), as in English "people" and "population".
t|centro|el|centre; downtown|Vamos al centro.|Let's go into town.|R:The same as English "centre", from Latin centrum.
t|plaza|la|square|Nos vemos en la Plaza Mayor.|See you in the main square.|R:From Latin platea (broad street), as in English "place" and "plaza".
t|parque|el|park|Corro en el parque.|I run in the park.|R:The same as English "park".
t|estación|la|station; season|¿Dónde está la estación de tren?|Where is the train station?|R:The same as English "station". It also means a season of the year.
t|aeropuerto|el|airport|El aeropuerto está lejos.|The airport is far.|R:aero (air) + puerto (port), like English "airport".
t|avión|el|plane|Viajo en avión.|I travel by plane.|R:From Latin avis (bird), as in English "aviation".|aviones
t|tren|el|train|El tren llega a las diez.|The train arrives at ten.|R:The same as English "train".|trenes
t|autobús|el|bus|Voy al trabajo en autobús.|I go to work by bus.|R:The same as English "bus", short for omnibus (for everyone).|autobuses
t|coche|el|car|Mi coche es rojo.|My car is red.|R:From Hungarian kocsi (a carriage from the town of Kocs), the same as English "coach". Latin America: carro.
t|bicicleta|la|bicycle|Voy en bicicleta a la universidad.|I cycle to university.|R:The same as English "bicycle". Short: la bici.
t|metro|el|underground; metro|Cojo el metro.|I take the metro.|R:Short for metropolitano, like Paris's métro.
t|taxi|el|taxi|Llamamos un taxi.|We call a taxi.|R:The same as English "taxi".
t|billete|el|ticket (transport); banknote|Un billete de ida y vuelta.|A return ticket.|R:From French billet, as in English "bill". A theatre ticket is una entrada.
t|viaje|el|trip; journey|¡Buen viaje!|Have a good trip!|R:From Latin viaticum (travel provisions), the same root as English "voyage".
t|viajar||to travel|Me encanta viajar.|I love travelling.|R:From viaje (trip). Same root as English "voyage".
t|maleta|la|suitcase|Mi maleta pesa mucho.|My suitcase is very heavy.|R:From French malle (trunk), as in English "mail" (a bag).
t|pasaporte|el|passport|No olvides el pasaporte.|Don't forget your passport.|R:The same as English "passport".
t|hotel|el|hotel|El hotel está cerca de la playa.|The hotel is near the beach.|R:The same as English "hotel". The h is silent.|hoteles
t|playa|la|beach|Vamos a la playa.|Let's go to the beach.|R:From Latin plagia (shore).
t|mapa|el|map|¿Tienes un mapa de la ciudad?|Do you have a city map?|R:The same as English "map". It ends in -a but is masculine.
t|izquierda|la|left|Gira a la izquierda.|Turn left.|R:From Basque ezker (left). One of the few Basque words in Spanish.
t|derecha|la|right|La farmacia está a la derecha.|The pharmacy is on the right.|R:From Latin directus (straight), as in English "direct". Derecho = straight on or right (law).
t|recto||straight on|Siga todo recto.|Go straight on.|R:From Latin rectus (straight), as in English "rectangle" and "correct".
t|cerca||near; close by|Mi casa está cerca.|My house is close by.|R:From Latin circa (around), as in English "circa" and "circle". Cerca de = near to.
t|lejos||far; far away|El aeropuerto está lejos.|The airport is far away.|T:Lejos de = far from. Lejos and cerca are opposites.
t|aquí||here|Vivo aquí.|I live here.|R:From Latin eccum hic (look, here).
t|allí||there|Mi coche está allí.|My car is over there.|R:From Latin ad illic (there).
t|esquina|la|corner|El banco está en la esquina.|The bank is on the corner.|T:esquina is a street corner (outside); rincón is the inside corner of a room.
t|semáforo|el|traffic light|Para en el semáforo.|Stop at the traffic light.|R:From Greek sema (sign) + phoros (carrying), as in English "semaphore".
t|puente|el|bridge|Cruzamos el puente.|We cross the bridge.|R:From Latin pons, pontis, as in English "pontoon".
t|iglesia|la|church|Una iglesia del siglo XII.|A twelfth-century church.|R:From Greek ekklesia (assembly), as in English "ecclesiastical".
t|museo|el|museum|El museo del Prado.|The Prado Museum.|R:The same as English "museum", the house of the Muses.
t|tienda|la|shop|Una tienda de ropa.|A clothes shop.|R:From Latin tenda (tent): early shops were stalls under a tent.
t|banco|el|bank; bench|Voy al banco a sacar dinero.|I'm going to the bank to get money.|R:The same root as English "bank" and "bench": money changers sat at benches.
t|correos|el|post office|¿Dónde está Correos?|Where's the post office?|R:From correo (mail, courier), as in English "courier".|-
t|entrada|la|entrance; ticket (event)|Dos entradas para el concierto.|Two tickets for the concert.|R:From entrar (to enter). Also a ticket to get in.
t|salida|la|exit; departure|¿Dónde está la salida?|Where's the exit?|R:From salir (to go out), from Latin salire (to jump), as in English "sally".
t|llegada|la|arrival|La llegada es a las seis.|Arrival is at six.|R:From llegar (to arrive), from Latin plicare (to fold): sailors folded the sails on arrival.
t|llegar||to arrive; to get to|¿A qué hora llega el tren?|What time does the train arrive?|R:From Latin plicare (to fold): sailors folded the sails on arrival.
t|salir||to leave; to go out|El tren sale a las ocho.|The train leaves at eight.|R:From Latin salire (to jump). Yo salgo.
t|turista|el/la|tourist|Hay muchos turistas en verano.|There are many tourists in summer.|R:The same as English "tourist". El or la depending on the person.
t|vacaciones|las|holidays; vacation|Estoy de vacaciones.|I'm on holiday.|R:From Latin vacatio (freedom from work), as in English "vacation".|-
t|aparcamiento|el|car park|No hay aparcamiento.|There's no parking.|R:From aparcar (to park), from English "park".
t|gasolinera|la|petrol station|Para en la gasolinera.|Stop at the petrol station.|R:From gasolina (petrol), as in English "gasoline".
t|norte|el|north|Vivo en el norte de España.|I live in the north of Spain.|R:The same root as English "north".
t|sur|el|south|El sur es muy caluroso.|The south is very hot.|R:The same root as English "south".|-
t|este|el|east|Valencia está en el este.|Valencia is in the east.|R:The same root as English "east".|-
t|oeste|el|west|Galicia está en el oeste.|Galicia is in the west.|R:The same root as English "west".|-
t|España||Spain|España tiene diecisiete comunidades.|Spain has seventeen regions.|R:From Latin Hispania. The ñ comes from the ni sound of Latin.
t|Holanda||Holland; the Netherlands|Vivo en Holanda.|I live in Holland.|T:Officially los Países Bajos (the Low Countries), but people say Holanda.
t|reserva|la|booking; reservation|Tengo una reserva a nombre de Ana.|I have a booking under the name Ana.|R:The same as English "reserve", from Latin reservare.
t|habitación doble|la|double room|Una habitación doble para dos noches.|A double room for two nights.|T:Individual = single room, doble = double room.|habitaciones dobles
t|andén|el|platform|El tren sale del andén tres.|The train leaves from platform three.|T:Think "and then" the train comes in: you wait on el andén.|andenes
t|horario|el|timetable; opening hours|¿Cuál es el horario del museo?|What are the museum's opening hours?|R:From hora (hour), as in English "horary".
t|ida y vuelta||return (ticket)|Un billete de ida y vuelta a Toledo.|A return ticket to Toledo.|T:ida = going, vuelta = coming back. Solo ida = single.
t|retraso|el|delay|El vuelo tiene retraso.|The flight is delayed.|R:From tras (behind), from Latin trans. Retrasar = to delay.
t|vuelo|el|flight|Mi vuelo sale a las diez.|My flight leaves at ten.|R:From volar (to fly), from Latin volare, as in English "volatile".
t|perderse||to get lost|Me he perdido.|I'm lost.|R:From perder (to lose), from Latin perdere, as in English "perdition".
t|cruzar||to cross|Cruza la calle con cuidado.|Cross the street carefully.|R:From cruz (cross), as in English "cross" and "crusade".
t|girar||to turn|Gire a la derecha.|Turn right.|R:From Latin gyrare (to turn in a circle), as in English "gyroscope".
t|coger||to take; to catch (Spain)|Cojo el autobús a las ocho.|I catch the bus at eight.|T:In Spain coger is everyday "take, catch". Avoid it in much of Latin America (vulgar there): say tomar.
w|trabajo|el|work; job|Me gusta mi trabajo.|I like my job.|R:From Latin tripalium (a three-stake device). Work was seen as hard labour!
w|trabajar||to work|Trabajo en una oficina.|I work in an office.|R:From trabajo (work).
w|oficina|la|office|La oficina abre a las nueve.|The office opens at nine.|R:From Latin officina (workshop), as in English "office".
w|empresa|la|company; business|Trabajo en una empresa holandesa.|I work for a Dutch company.|R:From emprender (to undertake), as in English "enterprise".
w|jefe|el|boss|Mi jefe es muy simpático.|My boss is very nice.|R:From French chef (chief, head), as in English "chief" and "chef". A female boss: la jefa.
w|compañero|el|colleague; classmate|Mis compañeros de trabajo son simpáticos.|My colleagues are nice.|R:From Latin com (with) + panis (bread): someone you share bread with, as in English "companion".
w|reunión|la|meeting|Tengo una reunión a las diez.|I have a meeting at ten.|R:From reunir (to bring together), as in English "reunion".|reuniones
w|sueldo|el|salary; wages|El sueldo es bueno.|The salary is good.|R:From Latin solidus (a Roman gold coin), as in English "soldier" (paid with it).
w|dinero|el|money|No tengo mucho dinero.|I don't have much money.|R:From Latin denarius (a Roman coin), as in the old British "d" for penny.
w|profesor|el|teacher|El profesor explica la lección.|The teacher explains the lesson.|R:From Latin professor (one who professes, a public teacher). A woman teacher: la profesora.|profesores
w|estudiante|el/la|student|Soy estudiante de ingeniería.|I'm an engineering student.|R:From estudiar, as in English "student". The same form for a man or a woman.
w|estudiar||to study|Estudio español.|I study Spanish.|R:From Latin studere (to be eager), as in English "study" and "student".
w|universidad|la|university|Estudio en la universidad de Delft.|I study at Delft university.|R:The same as English "university".|universidades
w|escuela|la|school|Los niños van a la escuela.|The children go to school.|R:From Latin schola, as in English "school" and "scholar".
w|colegio|el|school (primary, secondary)|Mi hijo va al colegio.|My son goes to school.|R:From Latin collegium. In Spain it's a school for children, not a college.
w|clase|la|class; classroom; lesson|La clase empieza a las diez.|The class starts at ten.|R:The same as English "class".
w|curso|el|course; school year|Hago un curso de español.|I'm doing a Spanish course.|R:From Latin cursus (running), as in English "course" and "cursor".
w|examen|el|exam|Mañana tengo un examen.|Tomorrow I have an exam.|R:The same as English "exam(ination)". Plural gets an accent: exámenes.|exámenes
w|aprender||to learn|Aprendo palabras nuevas cada día.|I learn new words every day.|R:From Latin apprehendere (to seize), as in English "apprehend".
w|enseñar||to teach; to show|Ella enseña matemáticas.|She teaches maths.|R:From Latin insignare (to mark), as in English "insignia".
w|deberes|los|homework|Hago los deberes por la tarde.|I do my homework in the afternoon.|R:From deber (must, duty): the things you must do.|-
w|libro|el|book|Estoy leyendo un libro.|I'm reading a book.|R:From Latin liber (book), as in English "library".
w|cuaderno|el|notebook; exercise book|Escribe en tu cuaderno.|Write in your notebook.|R:From Latin quaterni (in fours): sheets folded into four, as in English "quire".
w|bolígrafo|el|pen (ballpoint)|¿Me dejas un bolígrafo?|Can you lend me a pen?|T:bola (ball) + grafo (writer): a ballpoint pen. Short: el boli.
w|lápiz|el|pencil|Escribe con lápiz.|Write in pencil.|R:From Latin lapis (stone), as in "lapis lazuli": old pencils used a mineral.|lápices
w|papel|el|paper|Necesito papel y boli.|I need paper and a pen.|R:From Latin papyrus, as in English "paper".|papeles
w|ejercicio|el|exercise|Haz el ejercicio dos.|Do exercise two.|R:The same as English "exercise".
w|ingeniero|el|engineer|Mi hermana es ingeniera.|My sister is an engineer.|R:The same as English "engineer", from Latin ingenium (talent). A woman engineer: ingeniera.
w|abogado|el|lawyer|Necesito un abogado.|I need a lawyer.|R:From Latin advocatus, as in English "advocate". A woman lawyer: abogada.
w|policía|el/la|police officer; police|Llama a la policía.|Call the police.|R:The same as English "police". La policía = the police (force).
w|cocinero|el|cook; chef|El cocinero prepara la paella.|The cook makes the paella.|R:From cocina (kitchen). A woman cook: cocinera.
w|dependiente|el|shop assistant|El dependiente es muy amable.|The shop assistant is very kind.|R:From depender, as in English "dependant": someone who works for the shop. A woman: dependienta.
w|horario|el|schedule; working hours|Tengo un horario flexible.|I have flexible hours.|R:From hora (hour).
w|contrato|el|contract|Firmo el contrato mañana.|I sign the contract tomorrow.|R:The same as English "contract".
w|correo electrónico|el|email|Te mando un correo electrónico.|I'll send you an email.|T:Literally "electronic mail". Also el email or el correo.|correos electrónicos
w|investigación|la|research|Trabajo en investigación.|I work in research.|R:The same as English "investigation".|investigaciones
w|proyecto|el|project|Es un proyecto interesante.|It's an interesting project.|R:The same as English "project".
w|empleo|el|employment; job|Busco empleo.|I'm looking for a job.|R:From emplear (to employ), as in English "employ".
w|paro|el|unemployment|Mi primo está en paro.|My cousin is unemployed.|R:From parar (to stop). Estar en paro = to be unemployed.|-
w|entrevista|la|interview|Tengo una entrevista de trabajo.|I have a job interview.|R:entre (between) + vista (view), like English "inter-view".
w|ganar||to earn; to win|Gana mucho dinero.|She earns a lot of money.|T:ganar is both to earn money and to win a game.
w|pagar||to pay|¿Puedo pagar con tarjeta?|Can I pay by card?|R:From Latin pacare (to pacify): paying settles the debt, as in English "pay".
w|tarjeta|la|card|Pago con tarjeta.|I pay by card.|R:From French targette, a little shield. Related to English "target".
w|ordenador portátil|el|laptop|Llevo el portátil a clase.|I take my laptop to class.|R:portátil = portable, as in English "portable". Short: el portátil.|ordenadores portátiles
w|escribir||to write|Escribo un correo.|I'm writing an email.|R:From Latin scribere, as in English "scribe" and "script".
w|leer||to read|Me gusta leer novelas.|I like reading novels.|R:From Latin legere (to read), as in English "legible" and "lecture".
w|explicar||to explain|¿Me puedes explicar esto?|Can you explain this to me?|R:The same as English "explain", from Latin explicare (to unfold).
w|nota|la|mark; grade; note|Saqué buena nota en el examen.|I got a good mark in the exam.|R:From Latin nota (mark), as in English "note".
w|aprobar||to pass (an exam); to approve|Espero aprobar el examen.|I hope to pass the exam.|R:From Latin approbare, as in English "approve". Stem change: apruebo.
w|suspender||to fail (an exam)|Suspendí matemáticas.|I failed maths.|R:From Latin suspendere, as in English "suspend": your mark hangs in the air.
v|ser||to be (identity, character)|Soy ingeniera.|I'm an engineer.|R:From Latin esse and sedere. Ser is for what something is.
v|estar||to be (place, state)|Estoy en casa.|I'm at home.|R:From Latin stare (to stand), as in English "state" and "status": how and where something stands.
v|tener||to have|Tengo dos hermanos.|I have two brothers.|R:From Latin tenere (to hold), as in English "tenant" and "retain".
v|hacer||to do; to make|¿Qué haces?|What are you doing?|R:From Latin facere (to do, make), as in English "factory". Latin f became h.
v|ir||to go|Voy a la playa.|I'm going to the beach.|T:Totally irregular: voy, vas, va, vamos, vais, van. Ir a + infinitive = going to do.
v|venir||to come|¿Vienes a la fiesta?|Are you coming to the party?|R:From Latin venire, as in English "venue" and "convene".
v|poder||can; to be able to|¿Puedo abrir la ventana?|Can I open the window?|R:From Latin potere, as in English "potent" and "potential".
v|decir||to say; to tell|¿Qué dices?|What are you saying?|R:From Latin dicere, as in English "dictate" and "dictionary".
v|ver||to see; to watch|Vemos una película.|We're watching a film.|R:From Latin videre, as in English "video" and "vision".
v|dar||to give|Te doy mi número.|I'll give you my number.|R:From Latin dare, as in English "donate" and "data" (things given).
v|poner||to put|Pon la mesa, por favor.|Lay the table, please.|R:From Latin ponere (to place), as in English "position" and "postpone".
v|saber||to know (facts); to know how|¿Sabes nadar?|Can you swim?|R:From Latin sapere (to taste, to be wise), as in "sapient". Saber + infinitive = know how to.
v|pensar||to think|Pienso en ti.|I'm thinking of you.|R:From Latin pensare (to weigh), as in English "pensive".
v|creer||to believe; to think|Creo que sí.|I think so.|R:From Latin credere, as in English "credible" and "credit".
v|parecer||to seem|Me parece bien.|That seems fine to me.|R:From Latin parere (to appear), as in English "appear".
v|necesitar||to need|Necesito ayuda.|I need help.|R:From necesidad, as in English "necessary".
v|buscar||to look for|Busco las llaves.|I'm looking for the keys.|T:buscar already includes "for": busco mi móvil = I'm looking for my phone.
v|encontrar||to find; to meet|No encuentro mi móvil.|I can't find my phone.|R:From en + contra (against): to come up against, as in English "encounter".
v|llevar||to carry; to take; to wear|Llevo una chaqueta azul.|I'm wearing a blue jacket.|R:From Latin levare (to lift), as in English "lever" and "elevate".
v|traer||to bring|¿Me traes un vaso de agua?|Will you bring me a glass of water?|R:From Latin trahere (to pull), as in English "tractor" and "attract".
v|dejar||to leave; to let; to lend|Deja la maleta aquí.|Leave the suitcase here.|T:dejar has many uses: leave something, let someone, dejar de = stop doing.
v|abrir||to open|Abre la puerta.|Open the door.|R:From Latin aperire, as in English "aperture" and "aperitif".
v|cerrar||to close|Cierra la ventana, por favor.|Close the window, please.|R:From Latin serare (to bolt). Stem change: cierro.
v|empezar||to start; to begin|La película empieza a las nueve.|The film starts at nine.|T:Stem change: empiezo. Empezar a + infinitive = start to.
v|terminar||to finish; to end|Termino a las cinco.|I finish at five.|R:From Latin terminare, as in English "terminate" and "terminal".
v|volver||to return; to come back|Vuelvo a casa a las seis.|I come back home at six.|R:From Latin volvere (to roll, turn), as in English "revolve". Stem change: vuelvo.
v|esperar||to wait; to hope; to expect|Espero el autobús.|I'm waiting for the bus.|R:From Latin sperare (to hope), as in English "despair" (without hope).
v|ayudar||to help|¿Te ayudo?|Shall I help you?|R:From Latin adiutare, as in English "aid".
v|usar||to use|¿Puedo usar tu ordenador?|Can I use your computer?|R:The same as English "use".
v|mirar||to look at; to watch|Mira esta foto.|Look at this photo.|R:From Latin mirari (to wonder at), as in English "mirror" and "admire".
v|escuchar||to listen (to)|Escucho música.|I listen to music.|R:From Latin auscultare (to listen), as in English "auscultation" (a doctor listening).
v|oír||to hear|¿Me oyes?|Can you hear me?|R:From Latin audire, as in English "audio". Irregular: oigo, oyes.
v|tomar||to take; to have (food, drink)|¿Qué vas a tomar?|What are you going to have?|T:Used for drinks and snacks: tomar un café.
v|jugar||to play (games, sport)|Juego al fútbol.|I play football.|R:From Latin iocari (to joke), as in English "joke" and "jocular". Stem change: juego.
v|tocar||to touch; to play (an instrument)|Toco la guitarra.|I play the guitar.|R:The same root as English "touch".
v|gustar||to like (to please)|Me gusta el chocolate.|I like chocolate.|T:Literally "chocolate pleases me". Plural thing: me gustan los perros.
v|encantar||to love (to delight)|Me encanta bailar.|I love dancing.|R:Literally "to enchant": me encanta = it enchants me. Works like gustar.
v|preferir||to prefer|Prefiero el té.|I prefer tea.|R:The same as English "prefer". Stem change: prefiero.
v|pedir||to ask for; to order|Pido una pizza.|I'm ordering a pizza.|R:From Latin petere (to seek), as in English "petition". Stem change: pido.
v|preguntar||to ask (a question)|Te quiero preguntar algo.|I want to ask you something.|T:preguntar asks a question; pedir asks for something.
v|contestar||to answer|No contesta al teléfono.|He doesn't answer the phone.|R:From Latin contestari (to call to witness), as in English "contest".
v|cambiar||to change|Quiero cambiar de trabajo.|I want to change jobs.|R:From Latin cambiare (to exchange), as in English "change".
v|comprar||to buy|Compro el pan.|I buy the bread.|R:From Latin comparare (to procure).
v|vender||to sell|Vendo mi bici.|I'm selling my bike.|R:From Latin vendere, as in English "vendor" and "vending machine".
v|correr||to run|Corro todas las mañanas.|I run every morning.|R:From Latin currere, as in English "current" and "courier".
v|andar||to walk|Me gusta andar por la ciudad.|I like walking around the city.|T:andar and caminar both mean to walk.
v|caminar||to walk|Camino al trabajo.|I walk to work.|R:From camino (path, way), as in the Camino de Santiago, the Way of St James.
v|entrar||to enter; to go in|Entra, por favor.|Come in, please.|R:From Latin intrare, as in English "enter".
v|subir||to go up; to get on|Subo al tren.|I get on the train.|R:From Latin subire (to go under, approach).
v|bajar||to go down; to get off|Bajo en la próxima parada.|I'm getting off at the next stop.|R:From bajo (low, below), from Latin bassus, as in English "bass".
v|morir||to die|Las flores se mueren sin agua.|Flowers die without water.|R:From Latin mori, as in English "mortal". Stem change: muero.
v|sentir||to feel; to be sorry|Lo siento mucho.|I'm very sorry.|R:From Latin sentire, as in English "sense" and "sentiment".
v|recordar||to remember; to remind|No recuerdo su nombre.|I don't remember her name.|R:From Latin recordari (to call to mind), from cor (heart), as in English "record".
v|olvidar||to forget|Siempre olvido las llaves.|I always forget my keys.|R:From Latin oblitare, as in English "oblivion".
v|levantarse||to get up|Me levanto a las siete.|I get up at seven.|R:From levantar (to lift), from Latin levare, as in English "elevate".
v|acostarse||to go to bed|Me acuesto a las once.|I go to bed at eleven.|R:From costa (side, rib): to lie down on your side. Stem change: me acuesto.
v|llamar||to call; to phone|Te llamo mañana.|I'll call you tomorrow.|R:From Latin clamare (to shout), as in English "claim" and "exclaim".
v|enviar||to send|Te envío la foto.|I'll send you the photo.|R:From Latin inviare (to put on the way), as in English "envoy".
v|mandar||to send; to order|Te mando un mensaje.|I'll send you a message.|R:From Latin mandare (to entrust), as in English "mandate" and "command".
v|recibir||to receive|Recibo muchos correos.|I get a lot of emails.|R:The same as English "receive".
v|perder||to lose; to miss|Perdí el tren.|I missed the train.|R:From Latin perdere (to lose). Stem change: pierdo.
v|intentar||to try|Intento hablar español.|I try to speak Spanish.|R:The same as English "intend", from Latin intentare.
v|probar||to try; to taste; to try on|Prueba la sopa.|Taste the soup.|R:From Latin probare (to test), as in English "probe" and "prove".
v|ocurrir||to happen|¿Qué ocurre?|What's happening?|R:The same as English "occur".
v|pasar||to happen; to pass; to spend (time)|¿Qué pasa?|What's going on?|R:The same as English "pass".
v|quedar||to meet up; to stay; to remain|¿Quedamos a las cinco?|Shall we meet at five?|R:From Latin quietare (to rest), as in English "quiet".
v|quedarse||to stay|Me quedo en casa.|I'm staying at home.|R:From quedar, from Latin quietare (to rest), as in English "quiet".
v|tener que||to have to|Tengo que trabajar.|I have to work.|T:tener que + infinitive = have to do. Tengo que irme = I have to go.
v|hay||there is; there are|Hay un bar en la esquina.|There's a bar on the corner.|T:One form for singular and plural: hay un libro, hay dos libros. Say it like English "eye".
v|deber||must; should; to owe|Debes descansar.|You should rest.|R:From Latin debere (to owe), as in English "debt" and "debit".
v|comprender||to understand|No comprendo la pregunta.|I don't understand the question.|R:The same as English "comprehend".
v|vestirse||to get dressed|Me visto rápido.|I get dressed quickly.|R:From Latin vestire, as in English "vest" and "vestment". Stem change: me visto.
v|lavar||to wash|Lavo la ropa los domingos.|I do the washing on Sundays.|R:From Latin lavare, as in English "lavatory".
v|nadar||to swim|Nado en la piscina.|I swim in the pool.|R:From Latin natare, as in English "natatorium" and "natation".
v|bailar||to dance|¿Bailamos?|Shall we dance?|R:From Latin ballare, as in English "ball" (a dance) and "ballet".
v|cantar||to sing|Canta muy bien.|She sings very well.|R:From Latin cantare, as in English "chant" and "cantata".
v|conducir||to drive|No sé conducir.|I can't drive.|R:From Latin conducere (to lead), as in English "conduct". Yo conduzco.
v|alquilar||to rent; to hire|Alquilamos un coche.|We're renting a car.|R:From Arabic al-kira (the rent).
v|descansar||to rest|Necesito descansar.|I need to rest.|R:des + cansar (to tire): to un-tire.
v|desayunar||to have breakfast|Desayuno a las ocho.|I have breakfast at eight.|R:des + ayunar (to fast), exactly like English "break-fast".
v|cenar||to have dinner|Cenamos a las nueve.|We have dinner at nine.|R:From cena (dinner), from Latin cena.
v|almorzar||to have lunch|Almuerzo en la oficina.|I have lunch in the office.|R:From almuerzo (lunch). Stem change: almuerzo.
a|grande||big; large; great|Una casa grande.|A big house.|R:From Latin grandis, as in English "grand". Before a singular noun: gran (un gran amigo).
a|pequeño||small; little|Un piso pequeño.|A small flat.|T:pequeño (masc.), pequeña (fem.). Think of a "peckish" small hunger.
a|bueno||good|Es un buen libro.|It's a good book.|R:From Latin bonus, as in English "bonus". Before a masculine noun: buen.
a|malo||bad|Hace mal tiempo.|The weather is bad.|R:From Latin malus, as in English "malicious". Before a masculine noun: mal.
a|nuevo||new|Tengo un coche nuevo.|I have a new car.|R:From Latin novus, as in English "novel" and "novice".
a|viejo||old|Mi ordenador es muy viejo.|My computer is very old.|R:From Latin vetulus (little old), as in English "veteran".
a|alto||tall; high; loud|Mi hermano es muy alto.|My brother is very tall.|R:From Latin altus, as in English "altitude".
a|bajo||short; low|Soy baja.|I'm short.|R:From Latin bassus, as in English "bass" (low notes).
a|largo||long|Tiene el pelo largo.|She has long hair.|T:False friend: largo means long, not large. Large is grande.
a|corto||short (length)|Una película corta.|A short film.|R:From Latin curtus, as in English "curt" and "curtail".
a|gordo||fat|El gato está gordo.|The cat is fat.|T:El Gordo, "the fat one", is the jackpot of the Spanish Christmas lottery.
a|delgado||thin; slim|Ella es alta y delgada.|She's tall and slim.|R:From Latin delicatus, as in English "delicate".
a|guapo||good-looking; pretty; handsome|¡Qué guapo estás hoy!|You look so handsome today!|T:For both men and women: guapa for a woman.
a|feo||ugly|Este edificio es feo.|This building is ugly.|R:From Latin foedus (foul).
a|bonito||pretty; nice|Un pueblo muy bonito.|A very pretty village.|R:A little form of bueno (good): "nice-ish". Bonito is also a kind of tuna.
a|caro||expensive|Madrid es caro.|Madrid is expensive.|R:From Latin carus (dear), as in English "caress" and "charity". "Dear" means both loved and expensive.
a|barato||cheap|Este restaurante es barato.|This restaurant is cheap.|R:From baratar (to barter), as in English "barter".
a|fácil||easy|El examen es fácil.|The exam is easy.|R:From Latin facilis, as in English "facile" and "facilitate".|-
a|difícil||difficult; hard|El neerlandés es difícil.|Dutch is difficult.|R:From Latin difficilis, as in English "difficult".|-
a|rápido||fast; quick|El tren es muy rápido.|The train is very fast.|R:From Latin rapidus, as in English "rapid".
a|lento||slow|El autobús es lento.|The bus is slow.|R:From Latin lentus (slow), as in the music term "lento".
a|caliente||hot|El agua está caliente.|The water is hot.|R:From Latin calere (to be warm), as in English "calorie".
a|limpio||clean|La casa está limpia.|The house is clean.|R:From Latin limpidus (clear), as in English "limpid".
a|sucio||dirty|Tengo las manos sucias.|My hands are dirty.|R:From Latin sucidus (juicy, greasy).
a|lleno||full|El tren está lleno.|The train is full.|R:From Latin plenus, as in English "plenty" and "plenary".
a|vacío||empty|La botella está vacía.|The bottle is empty.|R:From Latin vacivus, as in English "vacuum" and "vacant".
a|abierto||open|La tienda está abierta.|The shop is open.|R:From abrir (to open), from Latin aperire, as in English "aperture".
a|cerrado||closed|El museo está cerrado los lunes.|The museum is closed on Mondays.|R:From cerrar (to close).
a|mucho||a lot of; much; many|Tengo mucho trabajo.|I have a lot of work.|R:From Latin multus, as in English "multi-" and "multiple".
a|poco||little; few|Tengo poco tiempo.|I have little time.|R:From Latin paucus, as in English "paucity".
a|otro||other; another|¿Quieres otro café?|Do you want another coffee?|R:From Latin alter, as in English "alternative". Never use un before it: otro café.
a|mismo||same|Tenemos el mismo coche.|We have the same car.|T:mismo after a pronoun means "-self": yo mismo = I myself.
a|importante||important|Es muy importante.|It's very important.|R:The same as English "important".
a|interesante||interesting|Un libro muy interesante.|A very interesting book.|R:The same as English "interesting".
a|aburrido||boring; bored|La película es aburrida.|The film is boring.|T:ser aburrido = boring; estar aburrido = bored.
a|divertido||fun; funny|La fiesta es muy divertida.|The party is great fun.|R:From divertir (to amuse), as in English "divert" and "diversion".
a|famoso||famous|Es un actor famoso.|He's a famous actor.|R:The same as English "famous".
a|tranquilo||quiet; calm|Vivo en un barrio tranquilo.|I live in a quiet neighbourhood.|R:From Latin tranquillus, as in English "tranquil".
a|ruidoso||noisy|La calle es muy ruidosa.|The street is very noisy.|R:From ruido (noise), from Latin rugitus (roar).
a|moderno||modern|Un edificio moderno.|A modern building.|R:The same as English "modern".
a|antiguo||old; ancient; former|Una ciudad antigua.|An old city.|R:From Latin antiquus, as in English "antique" and "antiquity".
a|pobre||poor|Es un país pobre.|It's a poor country.|R:From Latin pauper, as in English "poor" and "pauper".|-
a|fuerte||strong|Es un hombre muy fuerte.|He's a very strong man.|R:From Latin fortis, as in English "fort" and "fortitude".
a|débil||weak|Me siento débil.|I feel weak.|R:From Latin debilis, as in English "debilitate".|-
a|seguro||safe; sure|¿Estás segura?|Are you sure?|R:From Latin securus, as in English "secure".
a|peligroso||dangerous|Es peligroso nadar aquí.|It's dangerous to swim here.|R:From peligro (danger), from Latin periculum, as in English "peril".
a|posible||possible|Es posible.|It's possible.|R:The same as English "possible".
a|correcto||correct; right|La respuesta es correcta.|The answer is correct.|R:The same as English "correct".
a|libre||free (not busy)|¿Está libre esta mesa?|Is this table free?|R:From Latin liber (free), as in English "liberty". Free of charge is gratis.
a|ocupado||busy; taken|Estoy muy ocupada.|I'm very busy.|R:From ocupar (to occupy), as in English "occupied".
a|listo||ready; clever|¿Estás lista? ¡Vamos!|Are you ready? Let's go!|T:estar listo = ready; ser listo = clever.
a|contento||happy; pleased|Estoy contenta con el resultado.|I'm happy with the result.|R:The same as English "content" (satisfied).
a|triste||sad|¿Por qué estás triste?|Why are you sad?|R:From Latin tristis (sad).
s|y||and|Pan y queso.|Bread and cheese.|R:From Latin et. Before a word starting with an i sound it becomes e: padres e hijos.
s|o||or|¿Té o café?|Tea or coffee?|R:From Latin aut. Before a word starting with an o sound it becomes u: siete u ocho.
s|pero||but|Es caro, pero es bueno.|It's expensive, but it's good.|R:From Latin per hoc (for this reason). Pero is "but"; perro (rr) is "dog".
s|porque||because|Estudio español porque me gusta.|I study Spanish because I like it.|T:One word, no accent: porque = because. Two words with accent: ¿por qué? = why?
s|por qué||why|¿Por qué estás triste?|Why are you sad?|T:Two words with an accent on qué: ¿por qué? = why. The answer starts with porque.
s|qué||what|¿Qué quieres?|What do you want?|R:From Latin quid (what), as in English "quid pro quo". Question words carry an accent.
s|quién||who|¿Quién es ese chico?|Who is that boy?|R:From Latin quem (whom). Plural: quiénes.
s|dónde||where|¿Dónde vives?|Where do you live?|R:From Latin de unde (from where). Adónde = where to.
s|cuándo||when|¿Cuándo es tu cumpleaños?|When is your birthday?|R:From Latin quando, the same word.
s|cómo||how; what … like|¿Cómo estás?|How are you?|R:From Latin quomodo (in what way). ¿Cómo es? = What is it like?
s|cuánto||how much|¿Cuánto cuesta?|How much does it cost?|R:From Latin quantum, as in English "quantity". Cuántos = how many.
s|cuál||which; what|¿Cuál es tu color favorito?|What is your favourite colour?|R:From Latin qualis (of what kind), as in English "quality".
s|con||with|Café con leche.|Coffee with milk.|R:From Latin cum (with), as in English "co-" and "combine".
s|sin||without|Agua sin gas.|Still water (without gas).|R:From Latin sine (without), as in English "sinecure".
s|para||for; in order to|Este regalo es para ti.|This present is for you.|T:para points to a goal or receiver: para ti, para aprender.
s|por||for; by; through; per|Gracias por la cena.|Thanks for the dinner.|T:por looks back at a cause or route: gracias por, por la calle, por la mañana.
s|en||in; on; at|Estoy en casa.|I'm at home.|R:From Latin in. One word for in, on and at.
s|de||of; from|Soy de Holanda.|I'm from Holland.|R:From Latin de (from, about). De + el = del.
s|a||to; at|Voy a Madrid.|I'm going to Madrid.|R:From Latin ad (to), as in English "advance". A + el = al.
s|desde||from; since|Vivo aquí desde 2020.|I've lived here since 2020.|T:desde … hasta = from … until.
s|hasta||until; up to; even|Trabajo hasta las cinco.|I work until five.|R:From Arabic hatta (until). Also in hasta luego.
s|entre||between; among|Entre tú y yo.|Between you and me.|R:From Latin inter, as in English "inter-" and "enter".
s|sobre||on; about; over|El libro está sobre la mesa.|The book is on the table.|R:From Latin super (above), as in English "super". It also means "about" a topic.
s|debajo de||under; underneath|El gato está debajo de la mesa.|The cat is under the table.|R:From bajo (low), as in English "bass".
s|encima de||on top of|Las llaves están encima de la mesa.|The keys are on top of the table.|T:en + cima (summit, top): on the top.
s|delante de||in front of|Te espero delante del cine.|I'll wait for you in front of the cinema.|R:From de + in + ante (before), Latin ante as in "antechamber".
s|detrás de||behind|El parque está detrás del hospital.|The park is behind the hospital.|R:From de + tras (behind), from Latin trans (across).
s|al lado de||next to|Vivo al lado de la farmacia.|I live next to the pharmacy.|R:lado (side), from Latin latus, lateris, as in English "lateral".
s|también||also; too|Yo también.|Me too.|R:tan (so) + bien (well). The negative is tampoco: yo tampoco = me neither.
s|tampoco||neither; not … either|Yo tampoco lo sé.|I don't know either.|T:The negative of también: Yo no fumo. Yo tampoco.
s|muy||very|Muy bien, gracias.|Very well, thanks.|R:From Latin multum (much). Use muy before adjectives: muy grande.
s|más||more|Quiero más agua.|I want more water.|R:From Latin magis (more). Más que = more than.
s|menos||less; fewer; minus|Son las dos menos cuarto.|It's quarter to two.|R:From Latin minus, as in English "minus".
s|bastante||quite; enough|Hablo bastante bien.|I speak quite well.|R:From bastar (to be enough), from Italian basta (enough!).
s|demasiado||too; too much|Es demasiado caro.|It's too expensive.|R:From de + más (more): more than enough.
s|todo||all; everything|Todo está bien.|Everything is fine.|R:From Latin totus, as in English "total".
s|nada||nothing; anything|No tengo nada.|I don't have anything.|R:From Latin (res) nata (a thing born): "not a thing born". Spanish uses double negatives: no … nada.
s|algo||something; anything|¿Quieres algo de beber?|Do you want something to drink?|R:From Latin aliquod (something).
s|alguien||someone; anyone|¿Hay alguien en casa?|Is anyone home?|R:From Latin aliquem (someone).
s|nadie||nobody; no one|No hay nadie.|There's nobody there.|R:From Latin (homines) nati (people born), like nada. No … nadie is a double negative.
s|ya||already; now|Ya he comido.|I've already eaten.|T:¡Ya! also means "right!" or "got it". Ya no = not any more.
s|todavía||still; yet|Todavía vivo con mis padres.|I still live with my parents.|T:Todavía no = not yet. Synonym: aún.
s|solo||only; just|Solo tengo diez euros.|I only have ten euros.|R:From Latin solus (alone), as in English "solo" and "sole". Without accent nowadays.
s|así||like this; so; this way|Se hace así.|It's done like this.|R:From Latin sic (thus).
s|tan||so; as|Es tan alto como yo.|He's as tall as me.|T:tan … como = as … as.
s|si||if|Si llueve, no salgo.|If it rains, I won't go out.|R:From Latin si (if). Without accent it's "if"; sí with accent is "yes".
s|cuando||when (not a question)|Cuando llego a casa, ceno.|When I get home, I have dinner.|T:No accent when it's not a question: cuando = when. ¿Cuándo? asks.
s|que||that; than; who|Creo que tienes razón.|I think that you're right.|T:Without accent it joins sentences: creo que…, más alto que yo.
s|este||this (masc.)|Este libro es mío.|This book is mine.|R:From Latin iste. Feminine esta, plural estos, estas.
s|ese||that (masc.)|¿Quién es ese chico?|Who is that boy?|R:From Latin ipse. Feminine esa, plural esos, esas.
s|aquel||that (over there)|Aquel edificio es el museo.|That building over there is the museum.|R:From Latin eccum ille. For things far from both of you.
s|mi||my|Mi casa es tu casa.|My house is your house.|T:Plural mis: mis amigos. No accent: mí with accent is "me" after a preposition (para mí).
s|tu||your (informal)|¿Dónde está tu móvil?|Where is your phone?|T:No accent: tu = your. With accent tú = you.
s|su||his; her; its; their; your (formal)|Su hermana es médica.|His sister is a doctor.|T:su covers his, her, their and formal your. Plural sus.
s|nuestro||our|Nuestro piso es pequeño.|Our flat is small.|R:From Latin noster, as in English "Our Father" in Latin: Pater Noster.
s|yo||I|Yo soy Emma.|I'm Emma.|R:From Latin ego, as in English "ego". Usually left out: soy Emma.
s|tú||you (informal)|¿Tú eres española?|Are you Spanish?|R:From Latin tu, like old English "thou". The accent separates it from tu (your).
s|usted||you (formal)|¿Usted habla inglés?|Do you speak English?|R:From vuestra merced (your grace). Abbreviated Ud. Takes the él form of the verb.
s|él||he; him|Él es mi hermano.|He's my brother.|R:From Latin ille (that one). The accent separates it from el (the).
s|ella||she; her|Ella trabaja en un banco.|She works in a bank.|R:From Latin illa (that one, feminine).
s|nosotros||we; us|Nosotros vivimos en Delft.|We live in Delft.|T:nos + otros (us others). A group of only women: nosotras.
s|vosotros||you (plural, Spain)|¿Vosotros venís a la fiesta?|Are you coming to the party?|T:vos + otros (you others). Used in Spain; Latin America uses ustedes.
s|ellos||they; them|Ellos son mis padres.|They are my parents.|T:A group with at least one man: ellos. Only women: ellas.
s|ustedes||you (plural)|¿Ustedes son de aquí?|Are you from here?|T:The plural of usted. Takes the ellos form of the verb.
s|me||me; to me; myself|Me llamo Emma.|My name is Emma.|R:From Latin me. It goes before the verb: me gusta, me llamo.
s|te||you; to you; yourself|Te quiero.|I love you.|R:From Latin te. Before the verb: te llamo mañana.
s|ahí||there (near you)|Déjalo ahí.|Leave it there.|T:aquí = here, ahí = there (near you), allí = over there.
s|casi||almost; nearly|Casi son las ocho.|It's almost eight.|R:From Latin quasi (as if), as in English "quasi-".
s|otra vez||again|¿Puedes decirlo otra vez?|Can you say it again?|T:Literally "another time". Synonym: de nuevo.
s|juntos||together|Vamos juntos.|Let's go together.|R:From Latin iunctus (joined), as in English "junction".
s|solo||alone (adjective)|Vivo solo.|I live alone.|R:From Latin solus (alone), as in English "solitary". A woman says sola.
s|cada||each; every|Cada día estudio una hora.|Every day I study for an hour.|R:From Greek kata (each).
s|ningún||no; not any|No tengo ningún problema.|I have no problem.|T:Before a masculine noun ningún, feminine ninguna. Used with no: no tengo ninguna idea.
s|alguno||some; any|¿Tienes alguna pregunta?|Do you have any questions?|R:From Latin aliquis unus (some one). Before a masculine noun: algún.
s|tal vez||maybe; perhaps|Tal vez llueva mañana.|Maybe it'll rain tomorrow.|T:Literally "such a time". Synonym: quizás.
s|quizás||maybe; perhaps|Quizás voy al cine.|Maybe I'll go to the cinema.|R:From qui sabe (who knows).
s|entonces||then; so|Entonces, ¿vienes o no?|So, are you coming or not?|R:From Latin in tunc (at that time).
s|luego||later; then|Luego te llamo.|I'll call you later.|R:From Latin loco (in place, immediately). Hasta luego = see you later.
s|mientras||while|Escucho música mientras cocino.|I listen to music while I cook.|R:From Old Spanish domientre, from Latin dum interim (meanwhile).
s|aunque||although; even if|Aunque llueve, salgo.|Although it's raining, I'm going out.|T:aun (even) + que.
s|como||like; as; since|Es como su madre.|She's like her mother.|R:From Latin quomodo. Without accent: like, as. ¿Cómo? with accent asks "how?".
s|sí mismo||oneself; himself|Habla de sí mismo.|He talks about himself.|T:mismo after a pronoun adds "-self": yo mismo, ella misma.
e|sol|el|sun|Hace sol.|It's sunny.|R:From Latin sol, as in English "solar".|soles
e|lluvia|la|rain|Me gusta el sonido de la lluvia.|I like the sound of the rain.|R:From Latin pluvia (rain), as in English "pluvial". Pl- often became ll- in Spanish.
e|llover||to rain|Llueve mucho en Holanda.|It rains a lot in Holland.|R:From Latin pluere (to rain). Stem change: llueve.
e|nieve|la|snow|Hay nieve en la montaña.|There's snow on the mountain.|R:From Latin nix, nivis, as in the "Sierra Nevada" (snowy mountains).
e|nevar||to snow|En Madrid nieva poco.|In Madrid it snows a little.|R:From nieve (snow). Stem change: nieva.
e|viento|el|wind|Hace mucho viento.|It's very windy.|R:From Latin ventus, as in English "vent" and "ventilate".
e|nube|la|cloud|Hay muchas nubes.|There are lots of clouds.|R:From Latin nubes, as in English "nubilous" (cloudy).
e|calor|el|heat; warmth|¡Qué calor hace!|It's so hot!|R:From Latin calor (heat), as in English "calorie". Hace calor = it's hot.|-
e|frío|el|cold|Hace mucho frío.|It's very cold.|R:From Latin frigidus. Hace frío = it's cold; tengo frío = I'm cold.|-
e|temperatura|la|temperature|La temperatura es de veinte grados.|The temperature is twenty degrees.|R:The same as English "temperature".
e|grado|el|degree|Hoy hace treinta grados.|Today it's thirty degrees.|R:From Latin gradus (step), as in English "grade" and "gradual".
e|tormenta|la|storm|Esta noche hay tormenta.|There's a storm tonight.|R:From Latin tormentum, as in English "torment".
e|primavera|la|spring|En primavera hay muchas flores.|In spring there are lots of flowers.|R:From Latin primo vere (at the beginning of spring), like the name of the flower "primula" (first).
e|verano|el|summer|En verano voy a la playa.|In summer I go to the beach.|R:From Latin veranum (tempus), the spring-summer season.
e|otoño|el|autumn|En otoño caen las hojas.|In autumn the leaves fall.|R:From Latin autumnus, the same root as English "autumn".
e|invierno|el|winter|El invierno en Holanda es largo.|Winter in Holland is long.|R:From Latin hibernum (tempus), as in English "hibernate".
e|mar|el|sea|Me encanta nadar en el mar.|I love swimming in the sea.|R:From Latin mare, as in English "marine" and "maritime".|mares
e|montaña|la|mountain|Vamos a la montaña en invierno.|We go to the mountains in winter.|R:From Latin montanea, from mons (mountain), as in English "mount".
e|río|el|river|El río Tajo pasa por Toledo.|The Tagus river flows through Toledo.|R:From Latin rivus (stream), as in English "rivulet".
e|lago|el|lake|Nadamos en el lago.|We swim in the lake.|R:From Latin lacus, as in English "lake" and "lagoon".
e|isla|la|island|Mallorca es una isla.|Majorca is an island.|R:From Latin insula, as in English "isle" and "peninsula".
e|bosque|el|forest; woods|Paseamos por el bosque.|We walk in the woods.|R:The same root as English "bush" and "bouquet".
e|campo|el|countryside; field|Mis abuelos viven en el campo.|My grandparents live in the countryside.|R:From Latin campus (field), as in English "camp" and "campus".
e|árbol|el|tree|Hay un árbol en el jardín.|There's a tree in the garden.|R:From Latin arbor, as in English "arboretum".|árboles
e|flor|la|flower|Te regalo unas flores.|I'm giving you some flowers.|R:From Latin flos, floris, as in English "flower" and "floral".|flores
e|hoja|la|leaf; sheet (of paper)|Las hojas son amarillas en otoño.|The leaves are yellow in autumn.|R:From Latin folia, as in English "foliage" and "folio". Latin f became h.
e|cielo|el|sky; heaven|El cielo está azul.|The sky is blue.|R:From Latin caelum, as in English "celestial".
e|luna|la|moon|Hay luna llena.|There's a full moon.|R:From Latin luna, as in English "lunar".
e|estrella|la|star|Esta noche se ven las estrellas.|You can see the stars tonight.|R:From Latin stella, as in English "stellar".
e|tierra|la|earth; land; soil|La Tierra gira alrededor del Sol.|The Earth goes round the Sun.|R:From Latin terra, as in English "terrain" and "territory".
e|arena|la|sand|La arena está caliente.|The sand is hot.|R:From Latin harena (sand). The Roman arena floor was covered in sand.
e|animal|el|animal|Me gustan los animales.|I like animals.|R:The same as English "animal".|animales
e|perro|el|dog|Tengo un perro.|I have a dog.|T:Roll the rr: perro (dog). Pero with one r means "but".
e|gato|el|cat|El gato duerme en el sofá.|The cat sleeps on the sofa.|R:From Late Latin cattus, the same root as English "cat".
e|pájaro|el|bird|Los pájaros cantan por la mañana.|The birds sing in the morning.|R:From Latin passer (sparrow), as in English "passerine".
e|pez|el|fish (alive)|Tengo un pez rojo.|I have a goldfish.|R:From Latin piscis, as in "Pisces". On a plate it's pescado.|peces
e|caballo|el|horse|Montamos a caballo.|We go horse riding.|R:From Latin caballus, as in English "cavalry" and "cavalier".
e|vaca|la|cow|Las vacas comen hierba.|Cows eat grass.|R:From Latin vacca, as in English "vaccine" (first made from cowpox).
e|cerdo|el|pig; pork|No como cerdo.|I don't eat pork.|T:The animal and the meat share one word.
e|oveja|la|sheep|Hay muchas ovejas en el campo.|There are many sheep in the countryside.|R:From Latin ovicula (little sheep), as in English "ovine".
e|ratón|el|mouse|Hay un ratón en la cocina.|There's a mouse in the kitchen.|T:A big mouse is a rata (rat): ratón is the little one.|ratones
e|medio ambiente|el|environment|Hay que cuidar el medio ambiente.|We have to look after the environment.|T:medio (surrounding) + ambiente (atmosphere).|-
e|paisaje|el|landscape|Un paisaje precioso.|A beautiful landscape.|R:From país (country), like French "paysage".
e|piedra|la|stone|Una casa de piedra.|A stone house.|R:From Latin petra, as in English "petrify" and the name Peter.
e|fuego|el|fire|No hagas fuego en el bosque.|Don't make a fire in the forest.|R:From Latin focus (hearth), as in English "focus" and "fuel".
e|hierba|la|grass; herb|No pises la hierba.|Don't walk on the grass.|R:From Latin herba, as in English "herb" and "herbal".
e|costa|la|coast|Vivimos en la costa.|We live on the coast.|R:From Latin costa (rib, side), as in English "coast".
e|seco||dry|El verano es muy seco.|The summer is very dry.|R:From Latin siccus, as in English "desiccate" and "sec" (dry wine).
e|húmedo||humid; damp|Hace un calor húmedo.|It's humid heat.|R:From Latin humidus, as in English "humid".
e|nublado||cloudy|Hoy está nublado.|It's cloudy today.|R:From nube (cloud).
e|soleado||sunny|Un día soleado.|A sunny day.|R:From sol (sun), as in English "solar".
c|ropa|la|clothes|Compro ropa nueva.|I'm buying new clothes.|R:From Germanic raupa (spoils, booty), the root of English "robe" and "rob".
c|camisa|la|shirt|Llevo una camisa blanca.|I'm wearing a white shirt.|R:From Latin camisia, as in English "chemise".
c|camiseta|la|T-shirt|Una camiseta de algodón.|A cotton T-shirt.|R:A small camisa (shirt).
c|pantalones|los|trousers|Llevo pantalones vaqueros.|I'm wearing jeans.|R:From Pantalone, a comedy character in baggy trousers, like English "pants".|-
c|vaqueros|los|jeans|Me encantan estos vaqueros.|I love these jeans.|R:From vaquero (cowboy), from vaca (cow): cowboy trousers.|-
c|falda|la|skirt|Una falda larga.|A long skirt.|R:From a Germanic word for "fold", the same root as English "fold".
c|vestido|el|dress|Un vestido rojo para la fiesta.|A red dress for the party.|R:From vestir (to dress), as in English "vest" and "vestment".
c|chaqueta|la|jacket|Ponte la chaqueta, hace frío.|Put your jacket on, it's cold.|R:From French jaquette, the same as English "jacket".
c|abrigo|el|coat|Un abrigo de invierno.|A winter coat.|R:From abrigar (to shelter, keep warm).
c|jersey|el|jumper; sweater|Un jersey de lana.|A wool jumper.|R:From the island of Jersey, famous for its knitted wool. Plural: jerséis.|jerséis
c|zapato|el|shoe|Estos zapatos son cómodos.|These shoes are comfortable.|T:Zapatos are shoes; zapatillas are trainers or slippers.
c|zapatillas|las|trainers; slippers|Zapatillas de deporte.|Trainers.|R:A small zapato (shoe).|-
c|botas|las|boots|Botas para la lluvia.|Rain boots.|R:The same root as English "boot".|-
c|calcetín|el|sock|No encuentro el otro calcetín.|I can't find the other sock.|R:A small calza (stocking), from Latin calceus (shoe).|calcetines
c|sombrero|el|hat|Un sombrero para el sol.|A sun hat.|R:From sombra (shade): the thing that makes shade.
c|gorro|el|woolly hat; cap|Ponte el gorro.|Put your hat on.|T:gorro is a warm woolly hat; gorra is a cap with a peak.
c|bufanda|la|scarf|Una bufanda de lana.|A wool scarf.|T:Think of a scarf that buffers the wind.
c|guantes|los|gloves|Necesito guantes.|I need gloves.|R:From Frankish want, the same root as English "gauntlet".|-
c|bolso|el|handbag; bag|¿Dónde está mi bolso?|Where's my handbag?|R:From Latin bursa (purse), as in English "purse" and "bursary".
c|gafas|las|glasses|Llevo gafas para leer.|I wear glasses to read.|T:Gafas de sol = sunglasses.|-
c|talla|la|size (clothes)|¿Qué talla tiene?|What size are you?|R:From tallar (to cut), the same root as English "tailor".
c|probador|el|fitting room|¿Dónde están los probadores?|Where are the fitting rooms?|R:From probar (to try on).|probadores
c|precio|el|price|¿Cuál es el precio?|What's the price?|R:From Latin pretium, as in English "price" and "precious".
c|rebajas|las|sales|En enero hay rebajas.|In January there are sales.|R:From rebajar (to lower), from bajo (low).|-
c|probarse||to try on|¿Puedo probarme estos pantalones?|Can I try on these trousers?|R:From probar (to test), as in English "probe".
c|costar||to cost|¿Cuánto cuesta?|How much is it?|R:From Latin constare, as in English "cost". Stem change: cuesta.
c|efectivo|el|cash|¿Paga con tarjeta o en efectivo?|Are you paying by card or in cash?|T:Like English "effective": money that works right away. Pagar en efectivo = pay in cash.|-
c|cambio|el|change (money)|No tengo cambio.|I don't have change.|R:From cambiar (to change).
c|tique|el|receipt; ticket|Aquí tiene el tique.|Here's your receipt.|R:From English "ticket". Also written ticket.
c|regalo|el|present; gift|Es un regalo para mi madre.|It's a present for my mother.|R:From regalar (to give as a gift), from French régaler (to treat).
c|color|el|colour|¿De qué color es?|What colour is it?|R:The same as English "colour".|colores
c|rojo||red|Un vestido rojo.|A red dress.|R:From Latin russeus (reddish), as in English "russet".
c|azul||blue|Tengo los ojos azules.|I have blue eyes.|R:From Arabic/Persian lazaward (lapis lazuli), as in English "azure".|-
c|verde||green|Me gusta el color verde.|I like the colour green.|R:From Latin viridis, as in English "verdant".|-
c|amarillo||yellow|Un taxi amarillo.|A yellow taxi.|R:From Late Latin amarellus, from amarus (bitter): the colour of bile.
c|blanco||white|Una camisa blanca.|A white shirt.|R:From Germanic blank (shining), as in English "blank" (a white page).
c|negro||black|Unos zapatos negros.|Black shoes.|R:From Latin niger, nigri (black).
c|gris||grey|Un día gris.|A grey day.|R:From Germanic gris, the root of English "grizzled".|-
c|marrón||brown|Tiene los ojos marrones.|He has brown eyes.|R:From French marron (chestnut), as in "marron glacé".|-
c|rosa||pink|Una camiseta rosa.|A pink T-shirt.|R:From rosa (rose).|-
c|naranja||orange (colour)|Un jersey naranja.|An orange jumper.|R:The colour of the fruit naranja, from Arabic naranj.|-
c|morado||purple|Una flor morada.|A purple flower.|R:From mora (blackberry): the colour of ripe blackberries.
c|algodón|el|cotton|Una camiseta de algodón.|A cotton T-shirt.|R:From Arabic al-qutn, the same source as English "cotton".|algodones
c|lana|la|wool|Un jersey de lana.|A wool jumper.|R:From Latin lana (wool), as in English "lanolin".
c|cuero|el|leather|Una chaqueta de cuero.|A leather jacket.|R:From Latin corium (hide), as in English "cuirass".
c|ponerse||to put on (clothes)|Me pongo el abrigo.|I put on my coat.|R:poner (to put) + se (on yourself).
c|quitarse||to take off (clothes)|Quítate los zapatos.|Take your shoes off.|R:From Latin quietare (to set free), as in English "quit".
c|centro comercial|el|shopping centre; mall|Vamos al centro comercial.|Let's go to the shopping centre.|R:centro (centre) + comercial (commercial).|centros comerciales
c|ofertas|las|special offers|Hay ofertas en el supermercado.|There are special offers at the supermarket.|R:The same as English "offer".|-
c|bolsa|la|bag (shopping, plastic)|¿Necesita bolsa?|Do you need a bag?|R:From Latin bursa (purse), as in English "purse".
k|feliz||happy|Estoy muy feliz.|I'm very happy.|R:From Latin felix (lucky, happy), as in English "felicity".|-
k|alegre||cheerful; glad|Es una persona muy alegre.|She's a very cheerful person.|R:From Latin alacer (lively), as in English "alacrity".|-
k|nervioso||nervous|Estoy nerviosa por el examen.|I'm nervous about the exam.|R:The same as English "nervous".
k|enfadado||angry|Mi jefe está enfadado.|My boss is angry.|T:In Spain enfadado; in Latin America enojado.
k|preocupado||worried|Estoy preocupado por mi madre.|I'm worried about my mother.|R:From Latin praeoccupatus, as in English "preoccupied".
k|sorprendido||surprised|Estoy sorprendido.|I'm surprised.|R:The same as English "surprised".
k|enamorado||in love|Está enamorado de su vecina.|He's in love with his neighbour.|R:From amor (love), from Latin amor, as in English "amorous".
k|amor|el|love|El amor es ciego.|Love is blind.|R:From Latin amor, as in English "amorous".|amores
k|miedo|el|fear|Tengo miedo de los perros.|I'm afraid of dogs.|R:From Latin metus (fear). Tener miedo = to be afraid.
k|simpático||nice; friendly|Tu hermano es muy simpático.|Your brother is very nice.|T:False friend: simpático means nice, not sympathetic.
k|antipático||unpleasant; unfriendly|El vecino es un poco antipático.|The neighbour is a bit unfriendly.|T:The opposite of simpático.
k|amable||kind|Es usted muy amable.|You're very kind.|R:From Latin amabilis (lovable), as in English "amiable".|-
k|inteligente||intelligent; clever|Es una niña muy inteligente.|She's a very clever girl.|R:The same as English "intelligent".|-
k|tímido||shy|Mi hijo es muy tímido.|My son is very shy.|R:From Latin timidus, as in English "timid".
k|trabajador||hard-working|Es una persona muy trabajadora.|She's a very hard-working person.|R:From trabajar (to work).|trabajadores
k|perezoso||lazy|Los domingos soy perezosa.|On Sundays I'm lazy.|R:From pereza (laziness), from Latin pigritia.
k|serio||serious|Es un chico serio.|He's a serious boy.|R:The same as English "serious".
k|generoso||generous|Mi abuela es muy generosa.|My grandma is very generous.|R:The same as English "generous".
k|paciente||patient|Hay que ser paciente.|You have to be patient.|R:The same as English "patient". Also a patient at the doctor.
k|optimista||optimistic|Soy optimista.|I'm optimistic.|R:The same as English "optimist". Same form for men and women.
k|sentirse||to feel|Me siento bien.|I feel good.|R:From Latin sentire. Stem change: me siento.
k|llorar||to cry|El bebé llora.|The baby is crying.|R:From Latin plorare (to weep), as in English "implore".
k|reír||to laugh|Nos reímos mucho.|We laughed a lot.|R:From Latin ridere, as in English "ridiculous" and "deride".
k|sonreír||to smile|Ella siempre sonríe.|She always smiles.|R:From Latin subridere (to laugh a little).
k|preocuparse||to worry|No te preocupes.|Don't worry.|R:The same root as English "preoccupy".
k|enfadarse||to get angry|No te enfades.|Don't get angry.|T:enfadado = angry. No te enfades = don't get angry.
k|tener razón||to be right|Tienes razón.|You're right.|R:razón from Latin ratio (reason), as in English "reason" and "rational".
k|sueño|el|sleep; dream|Tengo sueño.|I'm sleepy.|R:From Latin somnus (sleep) and somnium (dream), as in English "insomnia".
k|esperanza|la|hope|No pierdas la esperanza.|Don't lose hope.|R:From esperar (to hope), from Latin sperare.
k|vergüenza|la|shame; embarrassment|¡Qué vergüenza!|How embarrassing!|R:From Latin verecundia (modesty).
k|suerte|la|luck|¡Buena suerte!|Good luck!|R:From Latin sors, sortis (lot, fate), as in English "sort".
k|orgulloso||proud|Estoy orgullosa de ti.|I'm proud of you.|R:From orgullo (pride), from a Germanic word.
k|celoso||jealous|Mi novio es un poco celoso.|My boyfriend is a bit jealous.|R:From celo (zeal), from Latin zelus, as in English "zealous" and "jealous" (same root).
k|harto||fed up|Estoy harta de la lluvia.|I'm fed up with the rain.|R:From Latin fartus (stuffed): you've had more than enough.
o|tiempo libre|el|free time|¿Qué haces en tu tiempo libre?|What do you do in your free time?|T:tiempo (time) + libre (free).|-
o|deporte|el|sport|¿Haces deporte?|Do you do sport?|R:From Old French deport (amusement), the root of English "sport".
o|fútbol|el|football; soccer|Juego al fútbol los sábados.|I play football on Saturdays.|R:From English "football".|-
o|baloncesto|el|basketball|Mi hijo juega al baloncesto.|My son plays basketball.|R:balón (ball) + cesto (basket): a direct translation of "basket-ball".|-
o|tenis|el|tennis|¿Jugamos al tenis?|Shall we play tennis?|R:From English "tennis".|-
o|natación|la|swimming|Hago natación dos veces por semana.|I go swimming twice a week.|R:From nadar (to swim), from Latin natare.|-
o|piscina|la|swimming pool|La piscina está cerrada.|The pool is closed.|R:From Latin piscina (fish pond), from piscis (fish).
o|gimnasio|el|gym|Voy al gimnasio después del trabajo.|I go to the gym after work.|R:The same as English "gymnasium".
o|partido|el|match; game|Vemos el partido en la tele.|We watch the match on TV.|R:From partir (to divide): the match divides two teams.
o|equipo|el|team; equipment|¿De qué equipo eres?|Which team do you support?|R:From French équipe, as in English "equip".
o|música|la|music|Escucho música todo el día.|I listen to music all day.|R:The same as English "music".
o|canción|la|song|Es mi canción favorita.|It's my favourite song.|R:From Latin cantio, from canere (to sing), as in English "chant".
o|concierto|el|concert|Vamos a un concierto el sábado.|We're going to a concert on Saturday.|R:The same as English "concert".
o|guitarra|la|guitar|Toco la guitarra.|I play the guitar.|R:The same as English "guitar", from Greek kithara.
o|cine|el|cinema|¿Vamos al cine esta noche?|Shall we go to the cinema tonight?|R:Short for cinematógrafo, as in English "cinema".
o|película|la|film; movie|Una película de miedo.|A horror film.|R:From Latin pellicula (thin skin): the film strip.
o|serie|la|TV series|Estoy viendo una serie nueva.|I'm watching a new series.|R:The same as English "series".
o|teatro|el|theatre|Vamos al teatro.|Let's go to the theatre.|R:The same as English "theatre".
o|novela|la|novel|Una novela de García Márquez.|A novel by García Márquez.|R:The same as English "novel".
o|foto|la|photo|Hago muchas fotos en mis viajes.|I take lots of photos on my trips.|R:Short for fotografía. Feminine, even though it ends in -o.
o|pintar||to paint|Me gusta pintar paisajes.|I like painting landscapes.|R:From Latin pingere, as in English "paint" and "pigment".
o|dibujar||to draw|Mi hija dibuja muy bien.|My daughter draws very well.|T:dibujo = drawing. Think of "a debut" sketch.
o|pasear||to go for a walk; to stroll|Paseamos por el parque.|We stroll through the park.|R:From paso (step), as in English "pace".
o|senderismo|el|hiking|Hacemos senderismo en la montaña.|We go hiking in the mountains.|R:From sendero (path), from Latin semita.|-
o|fiesta|la|party; festival|Hay una fiesta en mi casa.|There's a party at my house.|R:From Latin festa, as in English "feast" and "festival".
o|juego|el|game|Un juego de mesa.|A board game.|R:From Latin iocus (joke), as in English "joke".
o|jugar||to play|Los niños juegan en el parque.|The children are playing in the park.|R:From Latin iocari. Stem change: juego.
o|montar en bicicleta||to ride a bike|Me encanta montar en bicicleta.|I love riding a bike.|T:montar = to get on, to ride. Montar a caballo = to ride a horse.
o|esquiar||to ski|Esquiamos en los Pirineos.|We ski in the Pyrenees.|R:From English "ski", from Norwegian.
o|exposición|la|exhibition|Hay una exposición de Goya.|There's a Goya exhibition.|R:The same as English "exposition".|exposiciones
o|entrada|la|ticket (for an event)|Tengo dos entradas para el concierto.|I have two tickets for the concert.|R:From entrar (to enter): your way in.
o|invitar||to invite; to treat|Te invito a un café.|I'll buy you a coffee.|R:The same as English "invite". Te invito also means "it's on me".
o|aficiones|las|hobbies|¿Cuáles son tus aficiones?|What are your hobbies?|R:From afición (fondness), as in English "affection".|-
o|ajedrez|el|chess|¿Sabes jugar al ajedrez?|Can you play chess?|R:From Arabic ash-shatranj, from Sanskrit chaturanga.|-
o|tapas|las|tapas; snacks|Vamos de tapas.|Let's go for tapas.|T:tapa = lid. A popular story says the snack began as a small plate laid on a glass like a lid.|-
o|bar|el|bar|Quedamos en el bar de la esquina.|Let's meet at the bar on the corner.|R:From English "bar".|bares
z|¿Cómo se dice…?||How do you say…?|¿Cómo se dice "window" en español?|How do you say "window" in Spanish?|T:A lifesaver phrase in class: ¿Cómo se dice… en español?
z|¿Qué significa…?||What does … mean?|¿Qué significa esta palabra?|What does this word mean?|R:From significar, as in English "signify".
z|no pasa nada||no problem; it's fine|Perdón. No pasa nada.|Sorry. It's fine.|T:Literally "nothing happens". The classic Spanish "don't worry".
z|¡Qué bien!||How nice!; Great!|Mañana es fiesta. ¡Qué bien!|Tomorrow's a holiday. Great!|T:¡Qué + adjective! = How …! ¡Qué bonito! ¡Qué rico!
z|¡Qué pena!||What a shame!|No puedes venir. ¡Qué pena!|You can't come. What a shame!|T:pena = pity, sorrow. Also: ¡Qué lástima!
z|¡Salud!||Cheers!; Bless you!|¡Salud! Por nosotros.|Cheers! To us.|R:From Latin salus (health).
z|¡Que aproveche!||Enjoy your meal!|¡Que aproveche! Gracias.|Enjoy your meal! Thanks.|R:From aprovechar (to make good use of), from provecho (benefit), as in English "profit".
z|¡Buen fin de semana!||Have a good weekend!|Hasta el lunes. ¡Buen fin de semana!|See you Monday. Have a good weekend!|T:buen (good) + fin de semana (weekend).
z|¡Enhorabuena!||Congratulations!|¡Enhorabuena por el nuevo trabajo!|Congratulations on the new job!|T:en + hora + buena: "in a good hour".
z|¡Felicidades!||Congratulations!; Happy birthday!|¡Felicidades! ¿Cuántos años cumples?|Happy birthday! How old are you?|R:From Latin felicitas, as in English "felicity".
z|tengo que irme||I have to go|Lo siento, tengo que irme.|Sorry, I have to go.|T:tener que (have to) + irme (go, me).
z|me da igual||I don't mind; it's all the same to me|¿Té o café? Me da igual.|Tea or coffee? I don't mind.|T:Literally "it gives me equal".
z|¿Me ayudas?||Can you help me?|¿Me ayudas con la maleta?|Can you help me with the suitcase?|T:A short way to ask: ¿Me ayudas? For a stranger: ¿Me puede ayudar?
z|¿Puede repetir?||Can you repeat that?|Perdone, ¿puede repetir?|Sorry, could you repeat that?|T:The formal version. To a friend: ¿Puedes repetir?
z|no entiendo||I don't understand|Lo siento, no entiendo.|Sorry, I don't understand.|R:From entender, from Latin intendere.
z|más despacio, por favor||more slowly, please|Más despacio, por favor. Estoy aprendiendo.|More slowly, please. I'm learning.|T:despacio = slowly.
z|¿Cuánto es?||How much is it?|¿Cuánto es todo?|How much is it altogether?|T:Use it to ask for the total. ¿Cuánto cuesta? asks the price of one thing.
z|¿Tienen…?||Do you have…?|¿Tienen mesa para dos?|Do you have a table for two?|T:The formal plural, for asking in shops and restaurants.
z|quería…||I'd like…|Quería un kilo de tomates.|I'd like a kilo of tomatoes.|T:The polite way to ask in a shop. Also: quisiera, me pone.
z|me pone…||could I have… (Spain)|Me pone un café, por favor.|Could I have a coffee, please?|T:A very Spanish way to order in a bar: literally "you put me…".
z|¡Ojo!||Watch out!; Careful!|¡Ojo! El suelo está mojado.|Careful! The floor is wet.|T:Literally "eye!": keep your eye open.
z|¡Cuidado!||Be careful!|¡Cuidado con el perro!|Beware of the dog!|R:From cuidar (to take care), from Latin cogitare (to think).
z|¡Vamos!||Let's go!; Come on!|¡Vamos, que llegamos tarde!|Come on, we're late!|T:From ir (to go): vamos = we go / let's go.
z|¡Venga!||Come on!; OK then!|¡Venga, hasta luego!|OK then, see you!|T:Very common in Spain to end a conversation or to encourage.
z|¡Claro que sí!||Of course!|¿Me ayudas? ¡Claro que sí!|Will you help me? Of course!|T:claro (clear) + que sí (that yes).
z|de acuerdo||OK; agreed|De acuerdo, nos vemos a las seis.|OK, see you at six.|R:acuerdo from Latin cor (heart): hearts agreeing, as in English "accord".
z|¿Qué hora es?||What time is it?|Perdone, ¿qué hora es?|Excuse me, what time is it?|T:Answer: Es la una. Son las dos.
z|¿Qué te pasa?||What's wrong?|Estás triste. ¿Qué te pasa?|You're sad. What's wrong?|T:Literally "what's happening to you?".
z|¿Qué tal estás?||How are you?|Hola, Ana, ¿qué tal estás?|Hi Ana, how are you?|T:Answer: bien, muy bien, regular, fatal.
z|fatal||awful; terrible|Hoy me siento fatal.|Today I feel awful.|R:From Latin fatalis, as in English "fatal". In Spanish it simply means very bad.
z|regular||so-so; OK|¿Qué tal el examen? Regular.|How was the exam? So-so.|T:As an answer, regular means "not great, not terrible".
z|¡Qué va!||No way!; Not at all!|¿Estás cansada? ¡Qué va!|Are you tired? Not at all!|T:A strong, friendly no.
z|por supuesto||of course|Por supuesto que puedes venir.|Of course you can come.|R:supuesto = supposed: "as is supposed".
z|a lo mejor||maybe; perhaps|A lo mejor voy mañana.|Maybe I'll go tomorrow.|T:Literally "at the best". Used with the normal present tense.
z|¡Qué rollo!||What a drag!; How boring!|Tengo que trabajar el sábado. ¡Qué rollo!|I have to work on Saturday. What a drag!|T:Informal, Spain. rollo = roll: a long boring scroll.
z|¡Qué guay!||How cool!|¡Tienes un coche nuevo! ¡Qué guay!|You've got a new car! How cool!|T:Informal Spain slang for "cool".
z|vale la pena||it's worth it|Este museo vale la pena.|This museum is worth it.|T:Literally "it's worth the pain".
q|ayuntamiento|el|town hall; city council|Tengo que ir al ayuntamiento para empadronarme.|I have to go to the town hall to register my address.|R:From ayuntar (to join together), from Latin adiunctare: the place where the town meets.
q|empadronarse||to register your address|Me empadroné en Madrid en enero.|I registered my address in Madrid in January.|R:From padrón (the register of residents), from Latin patronus.
q|oficina de correos|la|post office|La oficina de correos abre a las nueve.|The post office opens at nine.|T:Usually just Correos, the name of the Spanish postal service.|oficinas de correos
q|sello|el|stamp|Necesito un sello para Holanda.|I need a stamp for Holland.|R:From Latin sigillum (seal), as in English "seal".
q|paquete|el|parcel; package|Ha llegado un paquete para ti.|A parcel has arrived for you.|R:From French paquet, the same as English "packet".
q|sobre|el|envelope|Pon la carta en el sobre.|Put the letter in the envelope.|T:sobre also means "on" or "about": the envelope goes over the letter.
q|comisaría|la|police station|Voy a la comisaría a denunciar el robo.|I'm going to the police station to report the theft.|R:From comisario (commissioner), as in English "commissary".
q|bomberos|los|fire brigade; firefighters|Llama a los bomberos.|Call the fire brigade.|R:From bomba (pump): the men with the pump.|-
q|centro de salud|el|health centre; GP surgery|Tengo cita en el centro de salud.|I have an appointment at the health centre.|T:Your local public GP practice in Spain.|centros de salud
q|biblioteca|la|library|Estudio en la biblioteca.|I study in the library.|R:From Greek biblion (book) + theke (case), as in English "Bible". False friend: librería is a bookshop.
q|librería|la|bookshop|Compro libros en la librería.|I buy books at the bookshop.|T:False friend: librería is a bookshop; a library is una biblioteca.
q|panadería|la|bakery|Compro pan en la panadería.|I buy bread at the bakery.|R:From pan (bread) + -ería (shop). Many shops end in -ería.
q|carnicería|la|butcher's|La carnicería está al lado del mercado.|The butcher's is next to the market.|R:From carne (meat) + -ería (shop).
q|pescadería|la|fishmonger's|Compro gambas en la pescadería.|I buy prawns at the fishmonger's.|R:From pescado (fish) + -ería.
q|frutería|la|greengrocer's|Las naranjas de la frutería son muy buenas.|The oranges at the greengrocer's are very good.|R:From fruta (fruit) + -ería.
q|peluquería|la|hairdresser's|Tengo hora en la peluquería.|I have a hairdresser's appointment.|R:From peluca (wig), a word linked to pelo (hair).
q|quiosco|el|kiosk; newsstand|Compro el periódico en el quiosco.|I buy the newspaper at the kiosk.|R:From Turkish köşk (pavilion), the same as English "kiosk".
q|estanco|el|tobacconist's|Venden sellos en el estanco.|They sell stamps at the tobacconist's.|T:In Spain the estanco sells tobacco, stamps and transport cards.
q|cajero automático|el|cash machine; ATM|¿Hay un cajero automático cerca?|Is there a cash machine nearby?|R:From caja (box, till) + automático. Caja comes from Latin capsa, as in English "case".|cajeros automáticos
q|cuenta bancaria|la|bank account|Quiero abrir una cuenta bancaria.|I want to open a bank account.|R:cuenta (account) + bancaria (of a bank).|cuentas bancarias
q|cola|la|queue|Hay mucha cola en el banco.|There's a long queue at the bank.|R:From Latin cauda (tail): a line of people like a tail.
q|ventanilla|la|counter; window (service)|Vaya a la ventanilla tres.|Go to window three.|R:A small ventana (window).
q|formulario|el|form|Rellene este formulario, por favor.|Fill in this form, please.|R:The same root as English "form" and "formula".
q|rellenar||to fill in; to fill|Rellena el formulario con tus datos.|Fill in the form with your details.|R:re + llenar (to fill), from lleno (full).
q|firmar||to sign|Firme aquí, por favor.|Sign here, please.|R:From Latin firmare (to confirm), as in English "confirm" and "firm".
q|firma|la|signature|Falta tu firma.|Your signature is missing.|R:From firmar (to sign).
q|documento|el|document|¿Tiene algún documento de identidad?|Do you have any ID?|R:The same as English "document".
q|DNI|el|Spanish ID card|Necesito tu DNI.|I need your ID card.|T:Documento Nacional de Identidad. Foreigners get a NIE number.|-
q|datos|los|details; data|Escriba sus datos personales.|Write your personal details.|R:From Latin datum (given), as in English "data".|-
q|trámite|el|procedure; paperwork|Los trámites son muy lentos.|The paperwork is very slow.|R:From Latin trames (path): the path your papers follow.
q|cita previa|la|appointment (in advance)|Para el ayuntamiento necesitas cita previa.|For the town hall you need an appointment.|T:previa = in advance. Very common for Spanish public offices.|citas previas
q|contenedor|el|bin (large, street)|El contenedor amarillo es para el plástico.|The yellow bin is for plastic.|R:The same as English "container".|contenedores
q|reciclar||to recycle|Reciclamos el vidrio y el papel.|We recycle glass and paper.|R:The same as English "recycle".
q|barrio|el|neighbourhood; area|Vivo en un barrio tranquilo.|I live in a quiet neighbourhood.|R:From Arabic barri (outside): districts outside the old city walls.
q|parada|la|stop (bus, tram)|La parada del autobús está aquí.|The bus stop is here.|R:From parar (to stop).
q|acera|la|pavement; sidewalk|Camina por la acera.|Walk on the pavement.|R:From Old Spanish facera (side of a street), from faz (face).
q|paso de cebra|el|zebra crossing|Cruza por el paso de cebra.|Cross at the zebra crossing.|T:paso (step, crossing) + cebra (zebra): stripes like a zebra.|pasos de cebra
q|rotonda|la|roundabout|Gira a la derecha en la rotonda.|Turn right at the roundabout.|R:From Italian rotonda (round), as in English "rotunda".
q|aparcar||to park|No se puede aparcar aquí.|You can't park here.|R:From English "park".
q|multa|la|fine (penalty)|Me pusieron una multa.|I got a fine.|R:From Latin multa (a fine).
q|abono|el|travel pass; season ticket|Tengo el abono de transporte.|I have a travel pass.|R:From abonar (to pay, to subscribe).
q|tarjeta de transporte|la|transport card|Recarga la tarjeta de transporte.|Top up your transport card.|T:tarjeta (card) + de transporte.|tarjetas de transporte
q|horario de apertura|el|opening hours|¿Cuál es el horario de apertura?|What are the opening hours?|R:apertura from Latin apertura (opening), as in English "aperture".|horarios de apertura
q|servicio|el|service; toilet|¿Dónde están los servicios?|Where are the toilets?|R:The same as English "service". Los servicios = public toilets.
q|aseo|el|toilet; restroom|El aseo está al fondo.|The toilet is at the back.|R:From asear (to clean up).
q|wifi|el|wifi|¿Cuál es la contraseña del wifi?|What's the wifi password?|T:Spaniards say "wee-fee".|-
q|contraseña|la|password|He olvidado mi contraseña.|I've forgotten my password.|T:contra (against) + seña (sign): a counter-sign, an old military password.
q|cargador|el|charger|¿Tienes un cargador para el móvil?|Do you have a phone charger?|R:From cargar (to load, charge), as in English "cargo" and "charge".|cargadores
q|enchufe|el|plug; socket|No encuentro el enchufe.|I can't find the socket.|T:Enchufe also means "connections" (knowing the right people) in Spain.
y|euro|el|euro|Cuesta cinco euros.|It costs five euros.|R:The same as English "euro".
y|céntimo|el|cent|Son dos euros con cincuenta céntimos.|It's two euros fifty cents.|R:From Latin centesimus (hundredth), as in English "cent".
y|moneda|la|coin; currency|No tengo monedas.|I don't have any coins.|R:From Latin moneta, as in English "money" and "mint".
y|ahorrar||to save (money)|Quiero ahorrar para un coche.|I want to save for a car.|R:From Arabic hurr (free): originally to set free, then to spare.
y|gastar||to spend|Gasto mucho en ropa.|I spend a lot on clothes.|R:From Latin vastare (to lay waste), as in English "waste".
y|gasto|el|expense|Los gastos del piso son altos.|The flat's expenses are high.|R:From gastar (to spend).
y|cobrar||to charge; to get paid|Cobro a final de mes.|I get paid at the end of the month.|R:From recobrar (to recover), as in English "recover".
y|deuda|la|debt|No tengo deudas.|I don't have any debts.|R:From Latin debita, as in English "debt".
y|prestar||to lend|¿Me prestas tu bici?|Will you lend me your bike?|R:From Latin praestare (to provide).
y|pedir prestado||to borrow|Pido prestado un libro.|I borrow a book.|T:Literally "to ask for lent".
y|transferencia|la|bank transfer|Te hago una transferencia.|I'll send you a bank transfer.|R:The same as English "transfer".
y|factura|la|invoice; bill|La factura de la luz es cara.|The electricity bill is expensive.|R:From Latin factura (a making), as in English "manufacture".
y|impuesto|el|tax|Hay que pagar impuestos.|You have to pay taxes.|R:From imponer (to impose), as in English "impose".
y|oferta|la|offer|Una oferta de trabajo.|A job offer.|R:The same as English "offer".
y|cliente|el/la|customer; client|El cliente siempre tiene razón.|The customer is always right.|R:The same as English "client".
y|jefa|la|boss (woman)|Mi jefa es muy exigente.|My boss is very demanding.|R:From French chef (head, chief).
y|empleado|el|employee|La empresa tiene cien empleados.|The company has a hundred employees.|R:From emplear, as in English "employee". A woman: empleada.
y|currículum|el|CV; résumé|Envía tu currículum.|Send your CV.|R:From Latin curriculum vitae (the course of life).|currículums
y|experiencia|la|experience|Tengo cinco años de experiencia.|I have five years of experience.|R:The same as English "experience".
y|puesto|el|position; post (job)|Busco un puesto de ingeniera.|I'm looking for an engineering position.|R:From poner (to put): where you are placed, as in English "post".
y|jornada|la|working day; shift|Trabajo a jornada completa.|I work full-time.|R:From Latin diurnum (daily), the same root as English "journey" and "journal".
y|horas extra|las|overtime|Hoy hago horas extra.|Today I'm doing overtime.|T:Literally "extra hours".|-
y|vacaciones|las|holiday|Tengo veintidós días de vacaciones.|I have twenty-two days of holiday.|R:From Latin vacatio.|-
y|despedir||to fire; to say goodbye to|Despidieron a diez personas.|They fired ten people.|R:From Latin expetere. Despedirse = to say goodbye.
y|contratar||to hire|La empresa contrata a gente joven.|The company hires young people.|R:From contrato (contract).
y|jubilado||retired; pensioner|Mi padre está jubilado.|My father is retired.|R:From Latin iubilare (to shout with joy), as in English "jubilant".
y|pensión|la|pension|Mi abuela cobra una pensión.|My grandma receives a pension.|R:The same as English "pension".|pensiones
y|negocio|el|business|Tiene un negocio de ropa.|She has a clothing business.|R:From Latin negotium (not leisure), as in English "negotiate".
y|tienda online|la|online shop|Compro en una tienda online.|I buy from an online shop.|T:online is used as in English.|tiendas online
y|gratis||free (of charge)|La entrada es gratis.|Entry is free.|R:From Latin gratiis (for thanks), as in English "gratis".|-
y|descuento|el|discount|Hay un descuento del veinte por ciento.|There's a twenty percent discount.|R:From descontar (to deduct), as in English "discount".
y|informe|el|report|Tengo que escribir un informe.|I have to write a report.|R:From informar, as in English "inform".
y|plazo|el|deadline; period|El plazo termina el viernes.|The deadline is on Friday.|R:From Latin placitum (agreed): the agreed time.
y|tarea|la|task; job|Tengo muchas tareas hoy.|I have lots of tasks today.|R:From Arabic tariha (a job of work).
y|éxito|el|success|¡Mucho éxito!|Good luck! (lots of success)|T:False friend: éxito is success, not "exit". Exit is salida.
y|fracaso|el|failure|El proyecto fue un fracaso.|The project was a failure.|R:From Italian fracasso (crash), as in English "fracas".
r|noticia|la|piece of news|¿Has visto la noticia?|Have you seen the news?|R:From Latin notitia (knowledge), as in English "notice".
r|noticias|las|the news|Veo las noticias a las nueve.|I watch the news at nine.|T:The plural is the news programme.|-
r|periódico|el|newspaper|Leo el periódico cada mañana.|I read the newspaper every morning.|R:From periódico (periodic): it comes out at regular periods.
r|revista|la|magazine|Una revista de moda.|A fashion magazine.|R:From revistar (to review), as in English "review".
r|gobierno|el|government|El gobierno anuncia nuevas medidas.|The government announces new measures.|R:From Latin gubernare (to steer), as in English "govern".
r|presidente|el|president|El presidente del gobierno.|The prime minister (in Spain).|R:The same as English "president". In Spain the PM is el presidente del gobierno.
r|rey|el|king|El rey de España.|The King of Spain.|R:From Latin rex, regis, as in English "regal".|reyes
r|política|la|politics; policy|No me interesa la política.|I'm not interested in politics.|R:The same as English "politics".
r|elecciones|las|elections|Las elecciones son en mayo.|The elections are in May.|R:The same as English "elections".|-
r|votar||to vote|Voy a votar el domingo.|I'm going to vote on Sunday.|R:The same as English "vote".
r|ley|la|law|Es la ley.|It's the law.|R:From Latin lex, legis, as in English "legal".|leyes
r|derecho|el|right; law (subject)|Todos tenemos derechos.|We all have rights.|R:From Latin directus (straight), as in English "direct". Estudiar Derecho = to study law.
r|guerra|la|war|No a la guerra.|No to war.|R:From Germanic werra, the same root as English "war".
r|paz|la|peace|Queremos paz.|We want peace.|R:From Latin pax, pacis, as in English "peace" and "pacific".|paces
r|sociedad|la|society|Una sociedad moderna.|A modern society.|R:The same as English "society".|sociedades
r|problema|el|problem|No hay problema.|No problem.|R:The same as English "problem", from Greek. Masculine despite the -a.
r|crisis|la|crisis|Una crisis económica.|An economic crisis.|R:The same as English "crisis", from Greek krisis (decision).|crisis
r|economía|la|economy|La economía crece.|The economy is growing.|R:The same as English "economy".
r|población|la|population|La población de España es de 48 millones.|Spain's population is 48 million.|R:From poblar (to populate), from pueblo (people).|poblaciones
r|inmigrante|el/la|immigrant|Muchos inmigrantes trabajan en el campo.|Many immigrants work in agriculture.|R:The same as English "immigrant".
r|extranjero|el|foreigner; abroad|Vivo en el extranjero.|I live abroad.|R:From Old French estrangier, as in English "stranger". A woman: extranjera.
r|ciudadano|el|citizen|Los ciudadanos votan.|Citizens vote.|R:From ciudad (city), as in English "citizen" (from city).
r|cambio climático|el|climate change|El cambio climático es un problema global.|Climate change is a global problem.|R:cambio (change) + climático (climatic).|-
r|contaminación|la|pollution|Hay mucha contaminación en la ciudad.|There's a lot of pollution in the city.|R:The same as English "contamination".|-
r|energía|la|energy|La energía solar es limpia.|Solar energy is clean.|R:The same as English "energy".
r|huelga|la|strike|Hay huelga de trenes.|There's a train strike.|R:From holgar (to rest, not work), from Latin follicare.
r|manifestación|la|demonstration (protest)|Hay una manifestación en el centro.|There's a demonstration in the centre.|R:The same as English "manifestation".|manifestaciones
r|accidente|el|accident|Hubo un accidente en la autopista.|There was an accident on the motorway.|R:The same as English "accident".
r|robo|el|theft; robbery|Ha habido un robo en el banco.|There's been a robbery at the bank.|R:From robar, the same root as English "rob".
r|ladrón|el|thief|La policía detuvo al ladrón.|The police arrested the thief.|R:From Latin latro (robber), as in English "larceny" (related).|ladrones
r|incendio|el|fire (large)|Un incendio en el bosque.|A forest fire.|R:From Latin incendium, as in English "incendiary".
r|tema|el|topic; subject|¿Cuál es el tema de la reunión?|What's the topic of the meeting?|R:From Greek thema, as in English "theme". Masculine despite the -a.
r|opinión|la|opinion|En mi opinión, es un error.|In my opinion, it's a mistake.|R:The same as English "opinion".|opiniones
r|estar de acuerdo||to agree|Estoy de acuerdo contigo.|I agree with you.|T:Use estar, not ser: estoy de acuerdo.
r|pensar que||to think that|Pienso que tienes razón.|I think you're right.|T:Pienso que, creo que, me parece que: three ways to give your opinion.
r|cultura|la|culture|Me interesa la cultura española.|I'm interested in Spanish culture.|R:The same as English "culture".
r|tradición|la|tradition|Es una tradición muy antigua.|It's a very old tradition.|R:The same as English "tradition".|tradiciones
r|Navidad|la|Christmas|¡Feliz Navidad!|Merry Christmas!|R:From Latin nativitas (birth), as in English "nativity".|Navidades
r|Nochevieja|la|New Year's Eve|En Nochevieja comemos doce uvas.|On New Year's Eve we eat twelve grapes.|T:noche (night) + vieja (old): the old night of the year.|-
r|Semana Santa|la|Easter; Holy Week|En Semana Santa hay procesiones.|At Easter there are processions.|T:Literally "Holy Week".|-
r|día festivo|el|public holiday|El lunes es día festivo.|Monday is a public holiday.|R:From fiesta, as in English "festive".|días festivos
r|religión|la|religion|Hay libertad de religión.|There's freedom of religion.|R:The same as English "religion".|religiones
r|igualdad|la|equality|La igualdad entre hombres y mujeres.|Equality between men and women.|R:From igual (equal), from Latin aequalis.|-
r|libertad|la|freedom|La libertad de expresión.|Freedom of speech.|R:The same as English "liberty".|libertades
r|desarrollo|el|development|El desarrollo económico.|Economic development.|R:des + arrollar (to roll up): to unroll, as in English "develop" (un-envelop).
r|ciencia|la|science|Me encanta la ciencia.|I love science.|R:The same as English "science".
r|tecnología|la|technology|La tecnología cambia rápido.|Technology changes fast.|R:The same as English "technology".
r|internet|el|internet|Busco información en internet.|I look for information on the internet.|T:Usually without an article: en internet.|-
r|redes sociales|las|social media|Paso mucho tiempo en las redes sociales.|I spend a lot of time on social media.|T:red = net, network. Redes sociales = social networks.|-
r|mundo|el|world|Quiero viajar por todo el mundo.|I want to travel all over the world.|R:From Latin mundus, as in English "mundane".
r|capital|la|capital (city)|Madrid es la capital de España.|Madrid is the capital of Spain.|R:From Latin caput (head).|capitales
r|frontera|la|border|La frontera con Francia.|The border with France.|R:From frente (front), as in English "frontier".
r|idioma oficial|el|official language|El español es idioma oficial en veinte países.|Spanish is an official language in twenty countries.|T:Spain also has co-official languages: catalán, gallego, euskera.|idiomas oficiales
d|cosa|la|thing|Tengo muchas cosas que hacer.|I have lots of things to do.|R:From Latin causa (cause, matter), as in French "chose".
d|vida|la|life|¡Así es la vida!|That's life!|R:From Latin vita, as in English "vital".
d|parte|la|part|Una parte del dinero es para ti.|Part of the money is for you.|R:The same as English "part".
d|lugar|el|place|Es un lugar muy bonito.|It's a very beautiful place.|R:From Latin localis (of a place), as in English "local".|lugares
d|sitio|el|place; space; site|No hay sitio en el coche.|There's no room in the car.|R:From Latin situs, as in English "site".
d|forma|la|shape; way; form|De esta forma es más fácil.|This way it's easier.|R:The same as English "form".
d|manera|la|way; manner|No hay otra manera.|There's no other way.|R:From Latin manuaria (by hand), as in English "manner".
d|ejemplo|el|example|Por ejemplo…|For example…|R:From Latin exemplum, as in English "example".
d|idea|la|idea|¡Buena idea!|Good idea!|R:The same as English "idea".
d|razón|la|reason|Por esa razón no voy.|For that reason I'm not going.|R:From Latin ratio, as in English "reason" and "ratio".|razones
d|verdad|la|truth|¿Es verdad?|Is it true?|R:From Latin veritas, as in English "verity". ¿Verdad? at the end = right?|verdades
d|mentira|la|lie|Eso es mentira.|That's a lie.|R:From mentir (to lie), from Latin mentiri.
d|error|el|mistake; error|Es un error común.|It's a common mistake.|R:The same as English "error".|errores
d|final|el|end|Al final de la calle.|At the end of the street.|R:The same as English "final".|finales
d|principio|el|beginning; principle|Al principio es difícil.|At the beginning it's difficult.|R:From Latin principium, as in English "principle".
d|mitad|la|half|La mitad de la clase está enferma.|Half the class is ill.|R:From Latin medietas (middle), from medius.|mitades
d|grupo|el|group|Viajamos en grupo.|We travel as a group.|R:The same as English "group".
d|caja|la|box; till; checkout|Pague en la caja.|Pay at the till.|R:From Latin capsa, as in English "case" and "capsule".
d|bolsa|la|bag|Una bolsa de plástico.|A plastic bag.|R:From Latin bursa, as in English "purse".
d|noticia|la|news item|¡Qué buena noticia!|What good news!|R:From Latin notitia, as in English "notice".
d|historia|la|history; story|Me encanta la historia de España.|I love Spanish history.|R:From Latin historia, the source of both English "history" and "story".
d|cuento|el|story; tale|Mi madre me leía cuentos.|My mother used to read me stories.|R:From contar (to tell), as in English "recount".
d|ruido|el|noise|Hay mucho ruido en la calle.|There's a lot of noise in the street.|R:From Latin rugitus (roar).
d|luz|la|light; electricity|Apaga la luz.|Turn off the light.|R:From Latin lux, lucis, as in English "lucid".|luces
d|tamaño|el|size|¿De qué tamaño?|What size?|R:From Latin tam magnus (so big).
d|cantidad|la|amount; quantity|Una gran cantidad de agua.|A large amount of water.|R:The same as English "quantity".|cantidades
d|mensaje|el|message|Te mando un mensaje.|I'll send you a message.|R:The same as English "message".
d|llamada|la|call (phone)|Tengo una llamada perdida.|I have a missed call.|R:From llamar (to call).
d|boda|la|wedding|La boda es en junio.|The wedding is in June.|R:From Latin vota (vows), as in English "vow".
d|fin|el|end|Fin de la historia.|The end of the story.|R:From Latin finis, as in English "finish" and "final".|fines
d|siglo|el|century|El siglo veintiuno.|The twenty-first century.|R:From Latin saeculum (age, generation), as in English "secular".
d|camino|el|way; path; road|Estoy en camino.|I'm on my way.|R:From Late Latin camminus. El Camino de Santiago = the Way of St James.
d|frase|la|sentence; phrase|Escribe una frase con esta palabra.|Write a sentence with this word.|R:The same as English "phrase".
d|letra|la|letter (of alphabet); lyrics; handwriting|Tienes buena letra.|You have nice handwriting.|R:From Latin littera, as in English "letter" and "literature".
d|dibujo|el|drawing|Un dibujo de mi hija.|A drawing by my daughter.|R:From dibujar (to draw).
d|vaso|el|glass|Un vaso de agua.|A glass of water.|R:From Latin vasum, as in English "vase".
n|trece||thirteen|Tengo trece años.|I'm thirteen.|R:From Latin tredecim (three + ten).
n|catorce||fourteen|El autobús catorce va al centro.|Bus fourteen goes to the centre.|R:From Latin quattuordecim (four + ten).
n|dieciséis||sixteen|Dieciséis euros, por favor.|Sixteen euros, please.|T:diez y seis (ten and six) written as one word.
n|diecisiete||seventeen|Mi hija tiene diecisiete años.|My daughter is seventeen.|T:diez y siete, ten and seven.
n|dieciocho||eighteen|A los dieciocho años puedes votar.|At eighteen you can vote.|T:diez y ocho, ten and eight.
n|diecinueve||nineteen|Hay diecinueve alumnos.|There are nineteen students.|T:diez y nueve, ten and nine.
n|veintiuno||twenty-one|Vivo en el número veintiuno.|I live at number twenty-one.|T:From 21 to 29 Spanish writes one word: veintiuno, veintidós…
n|cuarenta||forty|Mi madre tiene cuarenta años.|My mother is forty.|R:From Latin quadraginta, as in English "quarantine" (forty days).
n|cincuenta||fifty|Cincuenta por ciento.|Fifty percent.|R:From Latin quinquaginta.
n|sesenta||sixty|Una hora tiene sesenta minutos.|An hour has sixty minutes.|R:From Latin sexaginta.
n|setenta||seventy|Mi abuelo tiene setenta años.|My grandfather is seventy.|R:From Latin septuaginta.
n|ochenta||eighty|Cuesta ochenta euros.|It costs eighty euros.|R:From Latin octoginta, as in English "octogenarian".
n|noventa||ninety|Noventa kilómetros por hora.|Ninety kilometres per hour.|R:From Latin nonaginta, as in English "nonagenarian".
n|doscientos||two hundred|Doscientas personas.|Two hundred people.|T:Hundreds agree with the noun: doscientos euros, doscientas personas.
n|quinientos||five hundred|Quinientos gramos de queso.|Five hundred grams of cheese.|T:Irregular: not cincocientos but quinientos.
n|millón|el|million|Un millón de personas.|A million people.|R:The same as English "million". Un millón de + noun.|millones
n|tercero||third|Vivo en el tercer piso.|I live on the third floor.|R:From Latin tertiarius, as in English "tertiary". Before a masculine noun: tercer.
n|cuarto||fourth|Es la cuarta vez.|It's the fourth time.|R:From Latin quartus.
n|quinto||fifth|El quinto piso.|The fifth floor.|R:From Latin quintus, as in English "quintet".
n|medianoche|la|midnight|Llegamos a medianoche.|We arrived at midnight.|T:media (half, middle) + noche (night).
n|mediodía|el|midday; noon|Comemos al mediodía.|We eat at midday.|T:medio (middle) + día (day).
n|madrugada|la|early morning; small hours|Llegué a las tres de la madrugada.|I got home at three in the morning.|R:From madrugar (to get up early), from Latin maturicare (to be early).
n|madrugar||to get up early|No me gusta madrugar.|I don't like getting up early.|R:From Latin maturicare, from maturus (early), as in English "mature".
n|pasado mañana||the day after tomorrow|Pasado mañana es sábado.|The day after tomorrow is Saturday.|T:Literally "passed tomorrow".
n|anteayer||the day before yesterday|Anteayer fui al médico.|The day before yesterday I went to the doctor.|T:ante (before) + ayer (yesterday).
n|próximo||next|La próxima semana.|Next week.|R:From Latin proximus, as in English "proximity".
n|pasado||last; past|El año pasado.|Last year.|R:From pasar (to pass).
n|esta noche||tonight|Esta noche salgo con amigos.|Tonight I'm going out with friends.|T:esta (this) + noche (night).
n|todos los días||every day|Estudio español todos los días.|I study Spanish every day.|T:Literally "all the days". Also: cada día.
n|a menudo||often|Voy a menudo al cine.|I often go to the cinema.|T:Synonym: muchas veces.
n|de vez en cuando||from time to time|Como carne de vez en cuando.|I eat meat from time to time.|T:vez = time, occasion.
n|en punto||on the dot; o'clock|Son las tres en punto.|It's three o'clock on the dot.|T:punto = point, dot.
n|tardar||to take (time)|Tardo veinte minutos en llegar.|It takes me twenty minutes to get there.|R:From tarde (late), from Latin tardus, as in English "tardy".
n|durar||to last|La película dura dos horas.|The film lasts two hours.|R:From Latin durare, as in English "duration" and "endure".
n|calendario|el|calendar|Lo apunto en el calendario.|I'll write it on the calendar.|R:The same as English "calendar".
n|futuro|el|future|En el futuro quiero vivir en España.|In the future I want to live in Spain.|R:The same as English "future".
n|pasado|el|past|No pienso en el pasado.|I don't think about the past.|R:From pasar (to pass).
v|abrazar||to hug|Abrazo a mi madre.|I hug my mother.|R:From brazo (arm): to put your arms round.
v|besar||to kiss|En España nos besamos para saludar.|In Spain we kiss to say hello.|R:From Latin basiare (to kiss).
v|saludar||to greet; to say hello|Saluda a tu familia de mi parte.|Say hello to your family from me.|R:From Latin salutare, as in English "salute".
v|presentar||to introduce; to present|Te presento a mi hermana.|Let me introduce my sister.|R:The same as English "present".
v|charlar||to chat|Charlamos un rato.|We chatted for a while.|R:From Italian ciarlare (to chatter).
v|contar||to tell; to count|Te cuento un secreto.|I'll tell you a secret.|R:From Latin computare, as in English "count" and "recount". Stem change: cuento.
v|mentir||to lie|No me mientas.|Don't lie to me.|R:From Latin mentiri. Stem change: miento.
v|elegir||to choose|Elige un color.|Choose a colour.|R:From Latin eligere, as in English "elect" and "eligible".
v|decidir||to decide|No sé qué decidir.|I don't know what to decide.|R:The same as English "decide".
v|aceptar||to accept|Acepto tu invitación.|I accept your invitation.|R:The same as English "accept".
v|permitir||to allow|No se permite fumar.|Smoking is not allowed.|R:The same as English "permit".
v|prohibir||to forbid|Está prohibido aparcar.|Parking is forbidden.|R:The same as English "prohibit".
v|ofrecer||to offer|Te ofrezco un café.|I'm offering you a coffee.|R:From Latin offerre, as in English "offer". Yo ofrezco.
v|aparecer||to appear|De repente apareció un gato.|Suddenly a cat appeared.|R:The same as English "appear". Yo aparezco.
v|desaparecer||to disappear|Mis llaves han desaparecido.|My keys have disappeared.|R:des + aparecer, like English "disappear".
v|crecer||to grow|Los niños crecen muy rápido.|Children grow very fast.|R:From Latin crescere, as in English "crescent" and "increase".
v|casarse||to get married|Nos casamos en julio.|We're getting married in July.|R:From casa (house): setting up house together.
v|divorciarse||to get divorced|Se divorciaron el año pasado.|They got divorced last year.|R:The same as English "divorce".
v|cuidar||to look after; to take care of|Cuido a mis sobrinos.|I look after my nephews.|R:From Latin cogitare (to think about).
v|relajarse||to relax|Me relajo con música.|I relax with music.|R:The same as English "relax".
v|disfrutar||to enjoy|¡Disfruta de las vacaciones!|Enjoy your holiday!|R:dis + frutar (to bear fruit), from fruto (fruit), as in English "fruitful".
v|celebrar||to celebrate|Celebramos mi cumpleaños.|We're celebrating my birthday.|R:The same as English "celebrate".
v|regalar||to give (as a present)|Le regalo un libro.|I'm giving him a book.|R:From French régaler (to treat).
v|visitar||to visit|Visitamos a mis abuelos.|We visit my grandparents.|R:The same as English "visit".
v|conseguir||to get; to manage to|Conseguí el trabajo.|I got the job.|R:From Latin consequi (to follow up), as in English "consequence". Stem change: consigo.
v|seguir||to follow; to continue|Sigue recto.|Carry straight on.|R:From Latin sequi, as in English "sequel" and "sequence". Yo sigo.
v|continuar||to continue|Continuamos mañana.|We'll continue tomorrow.|R:The same as English "continue".
v|parar||to stop|Para aquí, por favor.|Stop here, please.|R:From Latin parare (to prepare), later "to stop".
v|acabar||to finish; to end|¿Has acabado?|Have you finished?|R:From cabo (end, cape), from Latin caput (head). Acabar de = to have just.
v|arreglar||to fix; to tidy|Tengo que arreglar la bici.|I have to fix my bike.|R:From regla (rule): to put in order, as in English "regulate".
v|romper||to break|Rompí un vaso.|I broke a glass.|R:From Latin rumpere, as in English "rupture" and "erupt".
v|funcionar||to work (machines)|El ascensor no funciona.|The lift isn't working.|R:From función, as in English "function".
v|encender||to turn on; to light|Enciende la luz.|Turn on the light.|R:From Latin incendere (to set fire), as in English "incendiary". Stem change: enciendo.
v|apagar||to turn off|Apaga el móvil.|Turn off your phone.|R:From a + pagar (to calm, pacify): to quieten a flame.
v|subir||to raise; to upload|Subo las fotos a internet.|I upload the photos to the internet.|R:From Latin subire.
v|descargar||to download; to unload|Descarga la aplicación.|Download the app.|R:des + cargar (to load), like English "discharge".
v|guardar||to keep; to save|Guarda el documento.|Save the document.|R:From Germanic wardon, the same root as English "guard" and "ward".
v|borrar||to delete; to erase|Borra ese mensaje.|Delete that message.|R:From borra (rough wool) used to rub out marks.
v|imprimir||to print|Tengo que imprimir el billete.|I have to print the ticket.|R:From Latin imprimere, as in English "imprint".
v|mostrar||to show|Muéstrame el pasaporte.|Show me your passport.|R:From Latin monstrare, as in English "demonstrate". Stem change: muestro.
v|tirar||to throw; to pull|Tira la basura.|Throw the rubbish away.|T:On doors: tirar = pull, empujar = push.
v|empujar||to push|Empuje la puerta.|Push the door.|R:From Latin impulsare, as in English "impulse".
v|llenar||to fill|Llena la botella de agua.|Fill the bottle with water.|R:From lleno (full), from Latin plenus.
v|vaciar||to empty|Vacía el lavavajillas.|Empty the dishwasher.|R:From vacío (empty), as in English "vacate".
v|calentar||to heat; to warm up|Calienta la sopa.|Heat the soup.|R:From caliente (hot). Stem change: caliento.
v|cortar||to cut|Corta el pan.|Cut the bread.|R:From Latin curtare (to shorten), as in English "curtail".
v|freír||to fry|Frío los huevos.|I fry the eggs.|R:From Latin frigere, as in English "fry".
v|hervir||to boil|El agua hierve a cien grados.|Water boils at a hundred degrees.|R:From Latin fervere, as in English "fervent". Stem change: hierve.
v|mezclar||to mix|Mezcla la harina y los huevos.|Mix the flour and the eggs.|R:From Latin misculare, as in English "mix".
v|añadir||to add|Añade sal.|Add salt.|R:From Latin inaddere (to add on).
v|pesar||to weigh|¿Cuánto pesa la maleta?|How much does the suitcase weigh?|R:From Latin pensare (to weigh).
v|medir||to measure|¿Cuánto mides?|How tall are you?|R:From Latin metiri, as in English "measure". Stem change: mido.
v|sentarse||to sit down|Siéntate, por favor.|Sit down, please.|R:From Latin sedere (to sit), as in English "sedentary". Stem change: me siento.
v|levantar||to lift; to raise|Levanta la mano.|Raise your hand.|R:From Latin levare, as in English "elevate".
v|caer||to fall|Cuidado, que te caes.|Careful, you'll fall.|R:From Latin cadere, as in English "cadence" and "decay". Yo caigo.
v|tocar||to be someone's turn|Te toca a ti.|It's your turn.|T:Me toca = it's my turn.
v|faltar||to be missing; to lack|Falta sal.|It needs salt.|R:From Latin fallere, as in English "fault". Works like gustar: me falta tiempo.
v|sobrar||to be left over|Sobra comida.|There's food left over.|R:From Latin superare (to exceed), as in English "superior".
v|importar||to matter; to mind|No me importa.|I don't mind.|T:Works like gustar: no me importa = it doesn't matter to me.
v|interesar||to interest|Me interesa la historia.|I'm interested in history.|T:Works like gustar: me interesa = it interests me.
v|significar||to mean|¿Qué significa esto?|What does this mean?|R:The same as English "signify".
v|traducir||to translate|¿Puedes traducir esta frase?|Can you translate this sentence?|R:From Latin traducere (to lead across), as in English "traduce". Yo traduzco.
v|corregir||to correct|La profesora corrige los exámenes.|The teacher marks the exams.|R:The same as English "correct". Yo corrijo.
v|practicar||to practise|Practico español con una amiga.|I practise Spanish with a friend.|R:The same as English "practise".
v|equivocarse||to make a mistake|Perdón, me he equivocado.|Sorry, I made a mistake.|R:From equívoco, as in English "equivocal" (unclear).
v|acordarse||to remember|¿Te acuerdas de mí?|Do you remember me?|R:From Latin cor (heart): to bring back to the heart. Stem change: me acuerdo.
v|darse cuenta||to realise|Me di cuenta del error.|I realised the mistake.|T:Literally "to give yourself account".
v|tener ganas de||to feel like|Tengo ganas de ir a la playa.|I feel like going to the beach.|R:gana (desire), probably from Gothic ganan (to covet).
v|apetecer||to fancy; to feel like|¿Te apetece un café?|Do you fancy a coffee?|R:From Latin appetere, as in English "appetite". Works like gustar.
v|soler||to usually do|Suelo levantarme a las siete.|I usually get up at seven.|R:From Latin solere (to be in the habit of). Soler + infinitive. Stem change: suelo.
v|ir de compras||to go shopping|Vamos de compras el sábado.|We're going shopping on Saturday.|T:compras = purchases.
v|hacer la compra||to do the food shopping|Hago la compra los lunes.|I do the food shopping on Mondays.|T:la compra = the groceries.
v|poner la mesa||to lay the table|¿Pones la mesa, por favor?|Will you lay the table, please?|T:Literally "put the table".
v|fregar||to wash up; to mop|Yo friego los platos.|I wash the dishes.|R:From Latin fricare (to rub), as in English "friction". Stem change: friego.
v|planchar||to iron|No me gusta planchar.|I don't like ironing.|R:From plancha (iron plate), as in English "plank".
v|barrer||to sweep|Barro la cocina.|I sweep the kitchen.|R:From Latin verrere (to sweep).
v|ordenar||to tidy; to order|Ordena tu habitación.|Tidy your room.|R:The same root as English "order".
a|precioso||beautiful; lovely|Un día precioso.|A lovely day.|T:False friend: precioso means beautiful, not just precious.
a|horrible||horrible; awful|Hace un tiempo horrible.|The weather is awful.|R:The same as English "horrible".|-
a|perfecto||perfect|¡Perfecto, gracias!|Perfect, thanks!|R:The same as English "perfect".
a|mejor||better; best|Este es mejor.|This one is better.|R:From Latin melior, as in English "ameliorate".|-
a|peor||worse; worst|Hoy estoy peor.|Today I'm worse.|R:From Latin peior, as in English "pejorative".|-
a|distinto||different|Somos muy distintos.|We're very different.|R:From Latin distinctus, as in English "distinct".
a|diferente||different|Es una cultura diferente.|It's a different culture.|R:The same as English "different".|-
a|igual||equal; the same|Es igual.|It doesn't matter (it's the same).|R:From Latin aequalis, as in English "equal".|-
a|normal||normal|Es normal estar nervioso.|It's normal to be nervous.|R:The same as English "normal".|-
a|raro||strange; rare|¡Qué raro!|How strange!|R:From Latin rarus, as in English "rare".
a|típico||typical|Un plato típico.|A typical dish.|R:The same as English "typical".
a|verdadero||true; real|Es una historia verdadera.|It's a true story.|R:From verdad (truth), from Latin veritas.
a|falso||false; fake|Es falso.|It's false.|R:The same as English "false".
a|necesario||necessary|Es necesario reservar.|It's necessary to book.|R:The same as English "necessary".
a|útil||useful|Un consejo muy útil.|A very useful tip.|R:From Latin utilis, as in English "utility".|-
a|cómodo||comfortable|Un sofá muy cómodo.|A very comfortable sofa.|R:From Latin commodus, as in English "commodious".
a|incómodo||uncomfortable|Estos zapatos son incómodos.|These shoes are uncomfortable.|R:in (not) + cómodo.
a|ancho||wide|Una calle ancha.|A wide street.|R:From Latin amplus, as in English "ample".
a|estrecho||narrow; tight|Esta falda es muy estrecha.|This skirt is very tight.|R:From Latin strictus, as in English "strict". Also: a strait (sea).
a|pesado||heavy; tiresome|La maleta es pesada.|The suitcase is heavy.|R:From pesar (to weigh).
a|ligero||light (weight)|Una cena ligera.|A light dinner.|R:From French léger, from Latin levis, as in English "levity".
a|duro||hard; tough|El pan está duro.|The bread is hard.|R:From Latin durus, as in English "durable".
a|blando||soft|Una cama blanda.|A soft bed.|R:From Latin blandus (smooth), as in English "bland".
a|dulce||sweet|Me gusta el chocolate dulce.|I like sweet chocolate.|R:From Latin dulcis, as in English "dulcet".|-
a|salado||salty; savoury|La sopa está salada.|The soup is salty.|R:From sal (salt).
a|amargo||bitter|El café está amargo.|The coffee is bitter.|R:From Latin amarus (bitter).
a|picante||spicy; hot|¿Es picante?|Is it spicy?|R:From picar (to sting, prick).|-
a|fresco||fresh; cool|Pescado fresco.|Fresh fish.|R:The same root as English "fresh". Hace fresco = it's cool.
a|maduro||ripe; mature|Los plátanos están maduros.|The bananas are ripe.|R:From Latin maturus, as in English "mature".
a|oscuro||dark|La habitación está oscura.|The room is dark.|R:From Latin obscurus, as in English "obscure".
a|lindo||pretty; lovely|Un vestido muy lindo.|A very pretty dress.|R:From Latin legitimus (genuine), later "pretty". More common in Latin America.
a|enorme||huge|Una casa enorme.|A huge house.|R:The same as English "enormous".|-
a|principal||main|La calle principal.|The main street.|R:The same as English "principal".|-
a|público||public|Transporte público.|Public transport.|R:The same as English "public".
a|privado||private|Una clínica privada.|A private clinic.|R:The same as English "private".
a|internacional||international|Una empresa internacional.|An international company.|R:The same as English "international".|-
a|extranjero||foreign|Un idioma extranjero.|A foreign language.|R:From Old French estrangier, as in English "strange".
a|propio||own|Tengo mi propio piso.|I have my own flat.|R:From Latin proprius, as in English "proper" and "property".
a|sano||healthy|Una dieta sana.|A healthy diet.|R:From Latin sanus, as in English "sane" and "sanitary".
a|vivo||alive; lively|El pez está vivo.|The fish is alive.|R:From Latin vivus, as in English "vivid".
a|muerto||dead|La planta está muerta.|The plant is dead.|R:From Latin mortuus, as in English "mortal".
a|despierto||awake|¿Estás despierta?|Are you awake?|R:From despertar (to wake), from Latin expergisci.
a|dormido||asleep|El bebé está dormido.|The baby is asleep.|R:From dormir (to sleep), as in English "dormant".
a|mojado||wet|Tengo los pies mojados.|My feet are wet.|R:From Latin molliare (to soften).
a|roto||broken|La ventana está rota.|The window is broken.|R:From romper (to break), from Latin ruptus, as in English "rupture".
a|preparado||prepared; ready|¿Estás preparada para el examen?|Are you ready for the exam?|R:The same as English "prepared".
a|sencillo||simple; easy|Es muy sencillo.|It's very simple.|R:From Latin singellus (single), as in English "single".
a|complicado||complicated|Es un poco complicado.|It's a bit complicated.|R:The same as English "complicated".
a|rubio||blond; fair|Mi hermana es rubia.|My sister is blonde.|R:From Latin rubeus (reddish), as in English "ruby".
a|moreno||dark-haired; tanned|Es moreno y alto.|He's dark-haired and tall.|R:From moro (Moor): dark-skinned.
a|pelirrojo||red-haired|Un niño pelirrojo.|A red-haired boy.|T:pelo (hair) + rojo (red).
f|tostada|la|toast|Desayuno una tostada con tomate.|I have toast with tomato for breakfast.|R:From tostar (to toast), from Latin tostus (roasted).
f|mermelada|la|jam|Pan con mantequilla y mermelada.|Bread with butter and jam.|R:From Portuguese marmelada (quince jam), as in English "marmalade".
f|cereales|los|cereal|Los niños desayunan cereales.|The children have cereal for breakfast.|R:From Ceres, the Roman goddess of grain.|-
f|yogur|el|yoghurt|Un yogur natural.|A plain yoghurt.|R:From Turkish yoğurt.|yogures
f|nata|la|cream|Fresas con nata.|Strawberries and cream.|R:From Latin natta (mat, film on top of milk).
f|harina|la|flour|Un kilo de harina.|A kilo of flour.|R:From Latin farina, as in English "farinaceous". Latin f became h.
f|pastel|el|cake; pastry|Un pastel de chocolate.|A chocolate cake.|R:From French pastel, the same root as English "pastry" and "paste".|pasteles
f|tarta|la|cake (large)|Una tarta de cumpleaños.|A birthday cake.|R:From French tarte, as in English "tart".
f|gambas|las|prawns|Gambas al ajillo.|Garlic prawns.|R:From Latin cammarus (lobster).|-
f|atún|el|tuna|Una ensalada de atún.|A tuna salad.|R:From Arabic at-tun, from Greek thynnos, like English "tuna".|atunes
f|marisco|el|seafood; shellfish|Me encanta el marisco.|I love seafood.|R:From mar (sea).
f|salchicha|la|sausage|Salchichas con patatas.|Sausages and chips.|R:From Italian salsiccia, from Latin salsus (salted).
f|chorizo|el|chorizo (spicy sausage)|Un bocadillo de chorizo.|A chorizo sandwich.|T:Spain's paprika sausage. Also slang for a thief!
f|filete|el|steak; fillet|Un filete de ternera.|A beef steak.|R:The same as English "fillet".
f|ternera|la|beef; veal|Carne de ternera.|Beef.|R:From tierno (tender), from Latin tener.
f|cordero|el|lamb|Cordero asado.|Roast lamb.|R:From Latin cordarius (late-born lamb).
f|judías verdes|las|green beans|Judías verdes con patatas.|Green beans with potatoes.|T:judías = beans in Spain. Also: alubias.|-
f|lentejas|las|lentils|Las lentejas son muy sanas.|Lentils are very healthy.|R:From Latin lenticula, as in English "lentil" and "lens" (lentil-shaped).|-
f|garbanzos|los|chickpeas|Cocido con garbanzos.|Stew with chickpeas.|T:English also uses the Spanish name: garbanzo beans.|-
f|aceituna|la|olive|Aceitunas con anchoas.|Olives with anchovies.|R:From Arabic az-zaytuna. The tree is olivo.
f|pepino|el|cucumber|Ensalada de tomate y pepino.|Tomato and cucumber salad.|R:From Latin pepo (melon), as in English "pumpkin" (same root).
f|champiñón|el|mushroom|Pizza con champiñones.|Pizza with mushrooms.|R:From French champignon.|champiñones
f|maíz|el|corn; maize|Tortillas de maíz.|Corn tortillas.|R:From Taíno mahis, the same as English "maize".|-
f|sandía|la|watermelon|En verano como sandía.|In summer I eat watermelon.|R:From Arabic sindiya (from Sindh).
f|melón|el|melon|Melón con jamón.|Melon with ham.|R:The same as English "melon".|melones
f|piña|la|pineapple|Zumo de piña.|Pineapple juice.|R:piña = pine cone: the fruit looks like one, like English "pine-apple".
f|pera|la|pear|Una pera madura.|A ripe pear.|R:From Latin pira, as in English "pear".
f|cereza|la|cherry|Las cerezas del Jerte.|Cherries from the Jerte valley.|R:From Latin cerasium, as in English "cherry".
f|agua con gas|el|sparkling water|Una botella de agua con gas.|A bottle of sparkling water.|T:con gas = sparkling; sin gas = still.|-
f|refresco|el|soft drink|¿Quieres un refresco?|Do you want a soft drink?|R:From refrescar (to refresh).
f|caña|la|small draught beer|Una caña, por favor.|A small beer, please.|T:In Spain una caña is a small glass of draught beer.
f|vino tinto|el|red wine|Una copa de vino tinto.|A glass of red wine.|R:tinto = dyed, from Latin tinctus, as in English "tint".|vinos tintos
f|copa|la|glass (with stem); drink|¿Vamos a tomar una copa?|Shall we go for a drink?|R:From Latin cuppa, as in English "cup".
f|hielo|el|ice|Un refresco con hielo.|A soft drink with ice.|R:From Latin gelu (frost), as in English "gel" and "jelly".
f|ración|la|portion (to share)|Una ración de calamares.|A portion of squid.|R:The same as English "ration".|raciones
f|asado||roast|Pollo asado.|Roast chicken.|R:From asar (to roast), from Latin assare.
f|frito||fried|Huevos fritos.|Fried eggs.|R:From freír (to fry), from Latin frictus.
f|hervido||boiled|Arroz hervido.|Boiled rice.|R:From hervir (to boil), from Latin fervere.
f|crudo||raw|El pescado está crudo.|The fish is raw.|R:From Latin crudus, as in English "crude".
f|ingrediente|el|ingredient|¿Qué ingredientes lleva?|What ingredients does it have?|R:The same as English "ingredient".
f|propina|la|tip (money)|Dejamos una propina.|We left a tip.|R:From Latin propinare (to give a drink): money for a drink.
f|tener alergia||to be allergic|Tengo alergia a los frutos secos.|I'm allergic to nuts.|R:alergia = allergy.
f|frutos secos|los|nuts|Una bolsa de frutos secos.|A bag of nuts.|T:Literally "dry fruits".|-
f|pimienta|la|black pepper|Sal y pimienta.|Salt and pepper.|R:From Latin pigmenta (spices). Pimiento with -o is the vegetable.
h|lavavajillas|el|dishwasher|Pon los platos en el lavavajillas.|Put the plates in the dishwasher.|T:lava (it washes) + vajillas (dishes).|lavavajillas
h|horno|el|oven|La pizza está en el horno.|The pizza is in the oven.|R:From Latin furnus, as in English "furnace". Latin f became h.
h|microondas|el|microwave|Calienta la leche en el microondas.|Heat the milk in the microwave.|T:micro + ondas (waves).|microondas
h|sartén|la|frying pan|Pon aceite en la sartén.|Put oil in the frying pan.|R:From Latin sartago (frying pan).|sartenes
h|olla|la|pot; saucepan|Una olla de agua.|A pot of water.|R:From Latin olla (pot).
h|cajón|el|drawer|Las llaves están en el cajón.|The keys are in the drawer.|R:A big caja (box).|cajones
h|estufa|la|heater|Enciende la estufa.|Turn on the heater.|T:Like a stove that heats a room.
h|calefacción|la|heating|La calefacción no funciona.|The heating isn't working.|R:From Latin calefacere (to make warm).|-
h|aire acondicionado|el|air conditioning|¿Tiene aire acondicionado?|Does it have air conditioning?|T:aire (air) + acondicionado (conditioned).|-
h|lavabo|el|washbasin; toilet|Me lavo las manos en el lavabo.|I wash my hands at the basin.|R:From Latin lavabo (I will wash).
h|bañera|la|bathtub|Me baño en la bañera.|I have a bath in the tub.|R:From baño (bath).
h|toalla|la|towel|Una toalla limpia.|A clean towel.|R:From Germanic thwahlja, the same root as English "towel".
h|jabón|el|soap|Lávate las manos con jabón.|Wash your hands with soap.|R:From Latin sapo, saponis, as in English "soap" and "saponify".|jabones
h|cepillo de dientes|el|toothbrush|Necesito un cepillo de dientes.|I need a toothbrush.|T:cepillo (brush) + de dientes (of teeth).|cepillos de dientes
h|papel higiénico|el|toilet paper|No hay papel higiénico.|There's no toilet paper.|R:higiénico = hygienic.|-
h|sábana|la|sheet (bed)|Cambio las sábanas cada semana.|I change the sheets every week.|R:From Latin sabana (linen cloth).
h|alfombra|la|rug; carpet|Una alfombra roja.|A red carpet.|R:From Arabic al-khumra (the mat).
h|terraza|la|terrace|Cenamos en la terraza.|We have dinner on the terrace.|R:The same as English "terrace".
h|portal|el|entrance hall (building)|Te espero en el portal.|I'll wait for you in the entrance hall.|R:From puerta (door), as in English "portal".|portales
h|timbre|el|doorbell|Suena el timbre.|The doorbell is ringing.|R:From French timbre (bell).
h|buzón|el|letterbox; mailbox|Hay una carta en el buzón.|There's a letter in the letterbox.|T:Think of a buzz when the post arrives.|buzones
h|mueble|el|piece of furniture|Los muebles son nuevos.|The furniture is new.|R:From Latin mobilis (movable): furniture you can move.
h|amueblado||furnished|Un piso amueblado.|A furnished flat.|R:From mueble (furniture).
h|vecindario|el|neighbourhood|Un vecindario tranquilo.|A quiet neighbourhood.|R:From vecino, as in English "vicinity".
h|propietario|el|owner; landlord|El propietario vive arriba.|The landlord lives upstairs.|R:The same as English "proprietor".
h|arriba||upstairs; up|Mi habitación está arriba.|My room is upstairs.|T:¡Arriba! = up! Abajo = down, downstairs.
h|abajo||downstairs; down|La cocina está abajo.|The kitchen is downstairs.|T:a + bajo (low).
h|dentro||inside|Hace calor dentro.|It's hot inside.|R:From Latin de intro (from inside), as in English "intro".
h|fuera||outside|Comemos fuera.|We're eating outside (out).|R:From Latin foras (out of doors), as in English "foreign".
h|llamar a la puerta||to knock at the door|Alguien llama a la puerta.|Someone is knocking at the door.|T:Literally "to call at the door".
h|tender la ropa||to hang out the washing|Tiendo la ropa en el balcón.|I hang the washing on the balcony.|R:tender from Latin tendere (to stretch), as in English "tend".
t|autopista|la|motorway; highway|Vamos por la autopista.|We're taking the motorway.|R:auto (car) + pista (track).
t|carretera|la|road (between towns)|La carretera de la costa.|The coast road.|R:From carreta (cart), from carro: a road for carts.
t|tráfico|el|traffic|Hay mucho tráfico por la mañana.|There's a lot of traffic in the morning.|R:The same as English "traffic".|-
t|atasco|el|traffic jam|Estoy en un atasco.|I'm in a traffic jam.|R:From atascar (to block up).
t|camión|el|lorry; truck|Un camión grande.|A big lorry.|R:From French camion.|camiones
t|moto|la|motorbike|Voy al trabajo en moto.|I go to work by motorbike.|R:Short for motocicleta. Feminine despite the -o.
t|barco|el|boat; ship|Vamos a Ibiza en barco.|We're going to Ibiza by boat.|R:From barca (small boat), as in English "barque".
t|puerto|el|port; harbour|El puerto de Barcelona.|The port of Barcelona.|R:From Latin portus, as in English "port".
t|conductor|el|driver|El conductor del autobús.|The bus driver.|R:From conducir (to drive), as in English "conductor".|conductores
t|pasajero|el|passenger|Los pasajeros suben al tren.|The passengers board the train.|R:From pasaje (passage), as in English "passenger".
t|carné de conducir|el|driving licence|¿Tienes carné de conducir?|Do you have a driving licence?|T:carné (card, licence) + de conducir (for driving).|carnés de conducir
t|equipaje|el|luggage|Mi equipaje no ha llegado.|My luggage hasn't arrived.|R:From French équipage, as in English "equip".|-
t|mochila|la|backpack; rucksack|Llevo una mochila.|I'm carrying a backpack.|R:From Basque motxil (small boy, helper who carried things).
t|asiento|el|seat|¿Está libre este asiento?|Is this seat free?|R:From asentar (to seat), from Latin sedere.
t|pasillo|el|aisle; corridor|Un asiento de pasillo.|An aisle seat.|R:A small paso (passage).
t|tarjeta de embarque|la|boarding pass|Su tarjeta de embarque, por favor.|Your boarding pass, please.|R:embarcar (to board), from barca (boat).|tarjetas de embarque
t|aduana|la|customs|Pasamos por la aduana.|We go through customs.|R:From Arabic ad-diwan (the office), the same source as English "divan".
t|alojamiento|el|accommodation|Buscamos alojamiento barato.|We're looking for cheap accommodation.|R:From alojar (to lodge), the same root as English "lodge".
t|albergue|el|hostel|Dormimos en un albergue.|We slept in a hostel.|R:From Germanic heriberga (army shelter), as in English "harbour".
t|recepción|la|reception|Pregunta en recepción.|Ask at reception.|R:The same as English "reception".|recepciones
t|guía|el/la|guide; guidebook|La guía nos enseña la catedral.|The guide shows us the cathedral.|R:The same as English "guide". La guía is also a guidebook.
t|excursión|la|day trip; excursion|Hacemos una excursión a Toledo.|We're doing a day trip to Toledo.|R:The same as English "excursion".|excursiones
t|monumento|el|monument|Los monumentos de Roma.|The monuments of Rome.|R:The same as English "monument".
t|catedral|la|cathedral|La catedral de Sevilla.|Seville cathedral.|R:The same as English "cathedral".|catedrales
t|castillo|el|castle|Un castillo medieval.|A medieval castle.|R:From Latin castellum, as in English "castle" and "Castile" (land of castles).
t|oficina de turismo|la|tourist office|Pregunta en la oficina de turismo.|Ask at the tourist office.|T:oficina (office) + de turismo.|oficinas de turismo
t|plano|el|street map|¿Tiene un plano de la ciudad?|Do you have a map of the city?|R:From Latin planus (flat), as in English "plan" and "plane".
t|recuerdo|el|souvenir; memory|Compro un recuerdo para mi madre.|I'm buying a souvenir for my mother.|R:From recordar (to remember), as in English "record".
t|destino|el|destination; fate|¿Cuál es su destino?|What's your destination?|R:The same as English "destiny" and "destination".
t|reservar||to book; to reserve|Quiero reservar una habitación.|I want to book a room.|R:The same as English "reserve".
t|cancelar||to cancel|Han cancelado el vuelo.|They've cancelled the flight.|R:The same as English "cancel".
t|facturar||to check in (luggage)|Tengo que facturar la maleta.|I have to check in my suitcase.|R:From factura (invoice).
t|embarcar||to board|Embarcamos por la puerta doce.|We're boarding at gate twelve.|R:From barca (boat), as in English "embark".
t|aterrizar||to land|El avión aterriza a las tres.|The plane lands at three.|R:From tierra (land), from Latin terra.
t|despegar||to take off|El avión despega.|The plane takes off.|R:des + pegar (to stick): to unstick from the ground.
t|alquilar un coche||to hire a car|Alquilamos un coche en el aeropuerto.|We hire a car at the airport.|R:alquilar from Arabic al-kira (the rent).
t|lleno||full (no vacancies)|El hotel está lleno.|The hotel is full.|R:From Latin plenus.
t|pensión|la|guesthouse|Una pensión barata en el centro.|A cheap guesthouse in the centre.|R:The same root as English "pension".|pensiones
t|camping|el|campsite|Dormimos en un camping.|We sleep at a campsite.|R:From English "camping".|campings
t|tienda de campaña|la|tent|Montamos la tienda de campaña.|We put up the tent.|R:campaña = countryside, from Latin campania (open country).|tiendas de campaña
b|garganta|la|throat|Me duele la garganta.|I have a sore throat.|R:The same root as English "gargle" and "gargoyle".
b|labio|el|lip|Tengo los labios secos.|My lips are dry.|R:From Latin labium, as in English "labial".
b|lengua|la|tongue; language|Saca la lengua.|Stick out your tongue.|R:From Latin lingua, as in English "language" and "linguist".
b|ceja|la|eyebrow|Tiene las cejas muy finas.|She has very thin eyebrows.|R:From Latin cilia (eyelashes).
b|frente|la|forehead|Tengo un golpe en la frente.|I have a bump on my forehead.|R:From Latin frons, frontis, as in English "front".
b|muñeca|la|wrist; doll|Me duele la muñeca.|My wrist hurts.|T:muñeca means both wrist and doll.
b|uña|la|nail (finger, toe)|Me corto las uñas.|I cut my nails.|R:From Latin ungula (hoof, claw), as in English "ungulate".
b|tobillo|el|ankle|Me torcí el tobillo.|I twisted my ankle.|T:Think "toe-below": the ankle above the toes.
b|codo|el|elbow|Me di un golpe en el codo.|I hit my elbow.|R:From Latin cubitus, as in English "cubit" (elbow to fingertip).
b|hueso|el|bone|Me rompí un hueso.|I broke a bone.|R:From Latin os, ossis, as in English "osteopath".
b|músculo|el|muscle|Me duelen los músculos.|My muscles ache.|R:The same as English "muscle".
b|pulmón|el|lung|Fumar es malo para los pulmones.|Smoking is bad for the lungs.|R:From Latin pulmo, as in English "pulmonary".|pulmones
b|cerebro|el|brain|El cerebro humano.|The human brain.|R:From Latin cerebrum, as in English "cerebral".
b|embarazada||pregnant|Mi hermana está embarazada.|My sister is pregnant.|T:False friend: embarazada means pregnant, not embarrassed (avergonzada).
b|alergia|la|allergy|Tengo alergia al polen.|I'm allergic to pollen.|R:The same as English "allergy".
b|vacuna|la|vaccine|Me pongo la vacuna de la gripe.|I'm getting the flu jab.|R:From vaca (cow): the first vaccine came from cowpox.
b|análisis de sangre|el|blood test|Mañana me hacen un análisis de sangre.|Tomorrow I'm having a blood test.|R:análisis = analysis.|análisis de sangre
b|radiografía|la|X-ray|Necesita una radiografía.|You need an X-ray.|R:radio + grafía (writing), like English "radiography".
b|termómetro|el|thermometer|¿Dónde está el termómetro?|Where's the thermometer?|R:The same as English "thermometer".
b|tirita|la|plaster; band-aid|Ponte una tirita.|Put a plaster on.|R:A small tira (strip).
b|jarabe|el|cough syrup; syrup|Un jarabe para la tos.|A cough syrup.|R:From Arabic sharab (drink), the same source as English "syrup" and "sherbet".
b|mareado||dizzy; seasick|Estoy mareada.|I feel dizzy.|R:From mar (sea): seasick.
b|enfermedad|la|illness; disease|Es una enfermedad grave.|It's a serious illness.|R:From enfermo (ill), from Latin infirmus.|enfermedades
b|curar||to cure; to heal|Esta medicina cura la infección.|This medicine cures the infection.|R:From Latin curare, as in English "cure".
b|mejorar||to get better; to improve|¡Que te mejores!|Get well soon!|R:From mejor (better), as in English "ameliorate".
b|toser||to cough|El niño tose mucho.|The child coughs a lot.|R:From Latin tussire.
b|estornudar||to sneeze|Estornudo por la alergia.|I sneeze because of my allergy.|R:From Latin sternutare.
b|vomitar||to vomit; to be sick|Tengo ganas de vomitar.|I feel sick.|R:The same as English "vomit".
b|respirar||to breathe|Respira hondo.|Breathe deeply.|R:From Latin respirare, as in English "respiration".
b|dieta|la|diet|Estoy a dieta.|I'm on a diet.|R:The same as English "diet".
b|fumar||to smoke|No fumo.|I don't smoke.|R:From Latin fumare, as in English "fumes".
b|seguro médico|el|health insurance|¿Tienes seguro médico?|Do you have health insurance?|R:seguro (insurance) + médico (medical).|seguros médicos
b|consulta|la|doctor's surgery; consultation|La consulta está en el segundo piso.|The surgery is on the second floor.|R:The same as English "consult".
b|gafas de sol|las|sunglasses|No olvides las gafas de sol.|Don't forget your sunglasses.|T:gafas (glasses) + de sol (for the sun).|-
b|crema solar|la|sun cream|Ponte crema solar.|Put on sun cream.|R:crema (cream) + solar.|cremas solares
p|bisabuelo|el|great-grandfather|Mi bisabuelo era pescador.|My great-grandfather was a fisherman.|T:bis- means twice: a grandfather twice over.
p|gemelos|los|twins|Mis primas son gemelas.|My cousins are twins.|R:From Latin gemellus, as in "Gemini" (the twins).|-
p|cuñado|el|brother-in-law|Mi cuñado vive en Bilbao.|My brother-in-law lives in Bilbao.|R:From Latin cognatus (related by blood), as in English "cognate".
p|suegro|el|father-in-law|Mi suegro es muy simpático.|My father-in-law is very nice.|R:From Latin socer.
p|yerno|el|son-in-law|Mi yerno es médico.|My son-in-law is a doctor.|R:From Latin gener (son-in-law).
p|nuera|la|daughter-in-law|Mi nuera es italiana.|My daughter-in-law is Italian.|R:From Latin nurus (daughter-in-law).
p|viudo||widowed; widower|Mi abuelo es viudo.|My grandfather is a widower.|R:From Latin viduus, the same root as English "widow".
p|adolescente|el/la|teenager|Mi hijo es adolescente.|My son is a teenager.|R:The same as English "adolescent".
p|adulto|el|adult|Entrada para adultos: 10 €.|Adult ticket: €10.|R:The same as English "adult".
p|anciano|el|elderly person|Una residencia de ancianos.|A retirement home.|R:From Latin ante (before): someone from before, as in English "ancient".
p|vecina|la|neighbour (woman)|Mi vecina tiene un perro.|My neighbour has a dog.|R:From Latin vicina, as in English "vicinity".
p|compañero de piso|el|flatmate|Mi compañero de piso es italiano.|My flatmate is Italian.|T:compañero (companion) + de piso (of the flat).|compañeros de piso
p|conocido|el|acquaintance|No es un amigo, es un conocido.|He's not a friend, he's an acquaintance.|R:From conocer (to know).
p|invitado|el|guest|Tenemos diez invitados.|We have ten guests.|R:From invitar (to invite).
p|separado||separated|Mis padres están separados.|My parents are separated.|R:The same as English "separated".
p|pareja de hecho|la|unmarried partner (registered)|Somos pareja de hecho.|We're registered partners.|T:Literally "partner in fact".|parejas de hecho
p|relación|la|relationship|Tenemos una buena relación.|We have a good relationship.|R:The same as English "relation".|relaciones
p|cariño|el|affection; darling|Hola, cariño.|Hi, darling.|R:From Latin carus (dear), as in English "caress".
p|parecerse||to look like; to resemble|Me parezco a mi madre.|I look like my mother.|R:From parecer (to seem), from Latin parere (to appear).
p|llevarse bien||to get on well|Me llevo bien con mi hermano.|I get on well with my brother.|T:llevarse mal = to get on badly.
p|nacimiento|el|birth|Fecha de nacimiento.|Date of birth.|R:From nacer, from Latin nasci, as in English "nascent".
p|apellido|el|surname|¿Cuál es tu apellido?|What's your surname?|R:From Latin appellare (to name), as in English "appellation". Spaniards have two surnames.
p|estado civil|el|marital status|Estado civil: soltera.|Marital status: single.|T:Often on forms: soltero, casado, divorciado, viudo.|-
p|nacionalidad|la|nationality|¿Cuál es tu nacionalidad?|What's your nationality?|R:The same as English "nationality".|nacionalidades
p|holandés||Dutch (person, adjective)|Mi marido es holandés.|My husband is Dutch.|T:holandesa for a woman. Also neerlandés.
p|alemán||German|Mi jefe es alemán.|My boss is German.|R:From the Alemanni, a Germanic tribe, as in French "allemand". Feminine alemana.
p|francés||French|Una película francesa.|A French film.|R:The same root as English "French" and "France". Feminine francesa.
p|chino||Chinese|Comida china.|Chinese food.|R:From China.
p|europeo||European|La Unión Europea.|The European Union.|R:The same as English "European".
w|asignatura|la|school subject|Mi asignatura favorita es historia.|My favourite subject is history.|R:From asignar (to assign), as in English "assign".
w|matemáticas|las|maths|Las matemáticas son difíciles.|Maths is difficult.|R:The same as English "mathematics".|-
w|física|la|physics|Tengo examen de física.|I have a physics exam.|R:The same as English "physics".
w|química|la|chemistry|Un laboratorio de química.|A chemistry lab.|R:From alquimia, as in English "chemistry" and "alchemy".
w|informática|la|computing; IT|Trabajo en informática.|I work in IT.|R:From información + automática.
w|carrera|la|degree course; career; race|Estudio la carrera de Arquitectura.|I'm studying for a degree in architecture.|R:From carro (cart): a course for running, as in English "career".
w|máster|el|master's degree|Hago un máster en Delft.|I'm doing a master's in Delft.|R:From English "master".|másteres
w|beca|la|grant; scholarship|Tengo una beca para estudiar en Madrid.|I have a grant to study in Madrid.|T:A beca was originally a sash worn by scholarship students.
w|matrícula|la|enrolment; tuition fee|La matrícula cuesta mil euros.|Enrolment costs a thousand euros.|R:From Latin matricula (register), as in English "matriculate".
w|alumno|el|pupil; student|La clase tiene veinte alumnos.|The class has twenty pupils.|R:From Latin alumnus (nursling), as in English "alumni".
w|aula|el|classroom|El aula 3 está en la primera planta.|Classroom 3 is on the first floor.|R:From Latin aula (hall). Feminine but takes el: el aula, las aulas.|las aulas
w|pizarra|la|board (blackboard, whiteboard)|Escribe en la pizarra.|Write on the board.|R:From pizarra (slate): old boards were slate.
w|diccionario|el|dictionary|Busca la palabra en el diccionario.|Look up the word in the dictionary.|R:The same as English "dictionary".
w|apuntes|los|notes (lecture)|¿Me dejas tus apuntes?|Can I borrow your notes?|R:From apuntar (to note down), from punto (point).|-
w|nivel|el|level|Mi nivel de español es A2.|My Spanish level is A2.|R:The same as English "level".|niveles
w|traducción|la|translation|Una traducción del inglés.|A translation from English.|R:The same as English "translation" (Latin traducere).|traducciones
w|gramática|la|grammar|La gramática española no es tan difícil.|Spanish grammar isn't that hard.|R:The same as English "grammar".
w|vocabulario|el|vocabulary|Aprendo vocabulario cada día.|I learn vocabulary every day.|R:The same as English "vocabulary".
w|pronunciación|la|pronunciation|Tu pronunciación es muy buena.|Your pronunciation is very good.|R:The same as English "pronunciation".|-
w|verbo|el|verb|Un verbo irregular.|An irregular verb.|R:From Latin verbum (word), as in English "verbal".
w|ingeniería|la|engineering|Estudio ingeniería civil.|I study civil engineering.|R:The same as English "engineering".
w|laboratorio|el|laboratory|Trabajo en un laboratorio.|I work in a laboratory.|R:The same as English "laboratory".
w|científico|el|scientist|Mi madre es científica.|My mother is a scientist.|R:The same as English "scientific".
w|arquitecto|el|architect|El arquitecto diseña el edificio.|The architect designs the building.|R:The same as English "architect". A woman: arquitecta.
w|periodista|el/la|journalist|Es periodista en un diario.|She's a journalist at a newspaper.|R:From periódico (newspaper).
w|enfermero|el|nurse (man)|Mi hermano es enfermero.|My brother is a nurse.|R:From enfermo (ill).
w|funcionario|el|civil servant|Trabaja de funcionario.|He works as a civil servant.|R:From función (function), as in English "functionary".
w|empresario|el|businessman; employer|Es un empresario rico.|He's a rich businessman.|R:From empresa (company).
w|autónomo|el|self-employed person; freelancer|Soy autónoma.|I'm self-employed.|R:From Greek autonomos, as in English "autonomous".
w|oficio|el|trade; craft|Aprender un oficio.|To learn a trade.|R:From Latin officium (duty), as in English "office".
w|fontanero|el|plumber|Llama al fontanero.|Call the plumber.|R:From fontana (fountain), from Latin fons.
w|electricista|el/la|electrician|El electricista viene mañana.|The electrician is coming tomorrow.|R:The same as English "electrician".
w|peluquero|el|hairdresser|Mi peluquera es muy buena.|My hairdresser is very good.|R:From peluca (wig).
w|agricultor|el|farmer|Mi tío es agricultor.|My uncle is a farmer.|R:The same as English "agriculture".|agricultores
w|pescador|el|fisherman|El pescador vende pescado fresco.|The fisherman sells fresh fish.|R:From pescar (to fish), from Latin piscari.|pescadores
w|actor|el|actor|Un actor famoso.|A famous actor.|R:The same as English "actor". Actress: actriz.|actores
w|cantante|el/la|singer|Mi cantante favorita es Rosalía.|My favourite singer is Rosalía.|R:From cantar (to sing).
w|escritor|el|writer|Cervantes es un escritor famoso.|Cervantes is a famous writer.|R:From escribir (to write).|escritores
e|océano|el|ocean|El océano Atlántico.|The Atlantic Ocean.|R:The same as English "ocean".
e|ola|la|wave|Las olas son grandes hoy.|The waves are big today.|T:Not hola! ola (no h) is a wave of the sea.
e|desierto|el|desert|El desierto de Almería.|The Almería desert.|R:From Latin desertus (abandoned), as in English "desert".
e|valle|el|valley|Un valle verde.|A green valley.|R:From Latin vallis, as in English "valley".
e|colina|la|hill|Una casa en la colina.|A house on the hill.|R:From Latin collis (hill).
e|volcán|el|volcano|Hay volcanes en Canarias.|There are volcanoes in the Canary Islands.|R:From Vulcan, the Roman god of fire.|volcanes
e|selva|la|jungle; rainforest|La selva amazónica.|The Amazon rainforest.|R:From Latin silva (forest), as in English "sylvan".
e|naturaleza|la|nature|Me encanta la naturaleza.|I love nature.|R:From Latin natura, as in English "nature".
e|clima|el|climate|El clima mediterráneo.|The Mediterranean climate.|R:From Greek klima. Masculine despite the -a.
e|niebla|la|fog|Hay niebla esta mañana.|There's fog this morning.|R:From Latin nebula (mist), as in English "nebula".
e|rayo|el|lightning; ray|Un rayo cayó en el árbol.|Lightning struck the tree.|R:From Latin radius, as in English "ray" and "radius".
e|trueno|el|thunder|Me dan miedo los truenos.|I'm scared of thunder.|R:From Latin tonitrus, as in English "thunder" (related).
e|arcoíris|el|rainbow|¡Mira, un arcoíris!|Look, a rainbow!|T:arco (arch) + iris: an arch of colours.|arcoíris
e|grados bajo cero||degrees below zero|Hace dos grados bajo cero.|It's two degrees below zero.|T:bajo cero = below zero.
e|insecto|el|insect|Hay muchos insectos en verano.|There are lots of insects in summer.|R:The same as English "insect".
e|mosquito|el|mosquito|Me ha picado un mosquito.|A mosquito bit me.|R:A little mosca (fly): English took the word from Spanish.
e|mosca|la|fly|Hay una mosca en la sopa.|There's a fly in the soup.|R:From Latin musca (fly). Mosquito is its little form: a little fly.
e|abeja|la|bee|Las abejas hacen miel.|Bees make honey.|R:From Latin apicula (little bee), as in English "apiary".
e|mariposa|la|butterfly|Una mariposa azul.|A blue butterfly.|T:Folk origin: "María, pósate" (Mary, land!).
e|serpiente|la|snake|Una serpiente venenosa.|A poisonous snake.|R:The same as English "serpent".
e|conejo|el|rabbit|Tengo un conejo de mascota.|I have a pet rabbit.|R:From Latin cuniculus, as in English "coney".
e|mascota|la|pet|¿Tienes mascota?|Do you have a pet?|R:From French mascotte, as in English "mascot".
e|león|el|lion|El león es el rey de la selva.|The lion is the king of the jungle.|R:From Latin leo, as in English "lion" and "Leo".|leones
e|oso|el|bear|Hay osos en los Pirineos.|There are bears in the Pyrenees.|R:From Latin ursus, as in "Ursa Major".
e|lobo|el|wolf|El lobo ibérico.|The Iberian wolf.|R:From Latin lupus, as in English "lupine".
e|pato|el|duck|Los patos nadan en el lago.|The ducks swim on the lake.|T:Think of a duck's "pat-pat" footsteps.
e|reciclaje|el|recycling|El reciclaje es importante.|Recycling is important.|R:The same as English "recycling".
k|alegría|la|joy; happiness|¡Qué alegría verte!|How lovely to see you!|R:From alegre (cheerful), from Latin alacer.
k|tristeza|la|sadness|Siento mucha tristeza.|I feel very sad.|R:From triste (sad), from Latin tristis.
k|felicidad|la|happiness|Te deseo mucha felicidad.|I wish you lots of happiness.|R:From feliz, from Latin felicitas.|-
k|estrés|el|stress|Tengo mucho estrés en el trabajo.|I have a lot of stress at work.|R:From English "stress".|-
k|cansancio|el|tiredness|Siento mucho cansancio.|I feel very tired.|R:From cansar (to tire).
k|confianza|la|trust; confidence|Tengo confianza en ti.|I trust you.|R:From Latin confidere, as in English "confidence".
k|valiente||brave|Eres muy valiente.|You're very brave.|R:From valer (to be worth), as in English "valiant".|-
k|honesto||honest|Es una persona honesta.|She's an honest person.|R:The same as English "honest".
k|educado||polite; well-mannered|Es un niño muy educado.|He's a very polite boy.|T:False friend: educado means polite, not just educated.
k|maleducado||rude|¡Qué maleducado!|How rude!|T:mal (badly) + educado (brought up).
k|egoísta||selfish|No seas egoísta.|Don't be selfish.|R:From ego, as in English "egoist". Same form for men and women.
k|responsable||responsible|Es muy responsable.|She's very responsible.|R:The same as English "responsible".|-
k|creativo||creative|Un trabajo creativo.|A creative job.|R:The same as English "creative".
k|curioso||curious|Los niños son curiosos.|Children are curious.|R:The same as English "curious".
k|ordenado||tidy; organised|Soy muy ordenada.|I'm very tidy.|R:From ordenar (to put in order).
k|desordenado||messy|Mi hijo es muy desordenado.|My son is very messy.|R:des + ordenado.
k|callado||quiet (person)|Hoy estás muy callada.|You're very quiet today.|R:From callar (to be silent).
k|hablador||talkative|Mi abuela es muy habladora.|My grandma is very talkative.|R:From hablar (to talk).|habladores
k|gracioso||funny|Es un chiste muy gracioso.|It's a very funny joke.|T:False friend: gracioso means funny, not gracious.
k|tonto||silly; stupid|No seas tonto.|Don't be silly.|T:Like English "dumb": a common, mild insult.
k|loco||crazy; mad|¡Estás loco!|You're crazy!|T:Also: loco por = crazy about.
k|sensible||sensitive|Es una persona muy sensible.|She's a very sensitive person.|T:False friend: sensible means sensitive. Sensible is sensato.
k|echar de menos||to miss (someone)|Te echo de menos.|I miss you.|T:Literally "to throw as less". In Latin America: extrañar.
k|odiar||to hate|Odio madrugar.|I hate getting up early.|R:From odio (hatred), from Latin odium, as in English "odious".
k|molestar||to bother|¿Te molesta la música?|Does the music bother you?|R:From Latin molestare, as in English "molest" (old sense: to annoy).
k|tener prisa||to be in a hurry|Lo siento, tengo prisa.|Sorry, I'm in a hurry.|T:prisa = haste. ¡Date prisa! = hurry up!
k|tener cuidado||to be careful|Ten cuidado con el coche.|Be careful of the car.|T:cuidado = care.
k|tener calor||to be hot|Tengo mucho calor.|I'm very hot.|T:A person "has" heat: tengo calor. The weather "makes" it: hace calor.
k|tener frío||to be cold|¿Tienes frío?|Are you cold?|T:tener frío for people, hacer frío for the weather.
o|arte|el|art|Me interesa el arte moderno.|I'm interested in modern art.|R:From Latin ars, as in English "art". Plural las artes is feminine.
o|pintura|la|painting; paint|La pintura española.|Spanish painting.|R:From pintar (to paint), as in English "picture".
o|escultura|la|sculpture|Una escultura de bronce.|A bronze sculpture.|R:The same as English "sculpture".
o|fotografía|la|photography; photo|Me gusta la fotografía.|I like photography.|R:The same as English "photography".
o|yoga|el|yoga|Hago yoga los lunes.|I do yoga on Mondays.|R:From Sanskrit yoga.|-
o|ciclismo|el|cycling|El ciclismo es muy popular en España.|Cycling is very popular in Spain.|R:From ciclo (cycle).|-
o|pádel|el|padel|Jugamos al pádel los domingos.|We play padel on Sundays.|T:A tennis-like sport that is hugely popular in Spain.|-
o|surf|el|surfing|Hago surf en Cantabria.|I go surfing in Cantabria.|R:From English "surf".|-
o|pesca|la|fishing|Mi padre va de pesca.|My father goes fishing.|R:From pescar, from Latin piscari.|-
o|jardinería|la|gardening|Me relaja la jardinería.|Gardening relaxes me.|R:From jardín (garden).|-
o|videojuego|el|video game|Mi hijo juega a videojuegos.|My son plays video games.|T:video + juego (game).
o|concurso|el|competition; quiz show|Un concurso de cocina.|A cooking competition.|R:From Latin concursus (a running together), as in English "concourse".
o|entrenar||to train|Entreno tres veces por semana.|I train three times a week.|R:The same root as English "train".
o|ganador|el|winner|El ganador del concurso.|The winner of the competition.|R:From ganar (to win).|ganadores
o|aficionado|el|fan; amateur|Soy aficionada al flamenco.|I'm a flamenco fan.|R:From afición (fondness), as in English "aficionado", borrowed from Spanish.
o|flamenco|el|flamenco|Un espectáculo de flamenco.|A flamenco show.|T:The music and dance of Andalusia.|-
o|toros|los|bullfighting; bulls|No me gustan los toros.|I don't like bullfighting.|R:From Latin taurus, as in "Taurus".|-
o|tomar el sol||to sunbathe|Tomamos el sol en la playa.|We sunbathe on the beach.|T:Literally "to take the sun".
o|ir de copas||to go out for drinks|El viernes vamos de copas.|On Friday we're going out for drinks.|T:copa = a drink (in a glass with a stem).
o|salir de fiesta||to go out partying|Salimos de fiesta el sábado.|We're going out on Saturday night.|T:Spaniards often go out late, after midnight.
o|aburrirse||to get bored|Me aburro en casa.|I get bored at home.|R:From Latin abhorrere, as in English "abhor".
o|divertirse||to have fun|¡Diviértete!|Have fun!|R:From Latin divertere (to turn aside), as in English "divert". Stem change: me divierto.
o|pasarlo bien||to have a good time|Lo pasamos muy bien.|We had a great time.|T:pasarlo mal = to have a bad time.
s|además||besides; also; moreover|Es barato y, además, está cerca.|It's cheap and, besides, it's close.|T:a + demás (the rest): on top of the rest.
s|sin embargo||however|Es caro; sin embargo, lo compro.|It's expensive; however, I'm buying it.|T:Literally "without hindrance". A formal "but".
s|por eso||that's why; so|Estoy cansada, por eso me quedo en casa.|I'm tired, so I'm staying at home.|T:por (because of) + eso (that).
s|o sea||I mean; in other words|Llego el lunes, o sea, dentro de tres días.|I arrive on Monday, I mean, in three days.|T:Very common filler in spoken Spanish.
s|bueno||well (filler)|Bueno, ¿empezamos?|Well, shall we start?|T:At the start of a sentence bueno means "well, OK".
s|pues||well; then; so|Pues no sé.|Well, I don't know.|R:From Latin post (after).
s|incluso||even|Trabaja incluso los domingos.|She even works on Sundays.|R:From Latin inclusus, as in English "including".
s|sobre todo||above all; especially|Me gusta la fruta, sobre todo las fresas.|I like fruit, especially strawberries.|T:sobre (over) + todo (all).
s|de repente||suddenly|De repente empezó a llover.|Suddenly it started to rain.|R:From Latin repens (sudden).
s|por fin||finally; at last|¡Por fin es viernes!|At last it's Friday!|T:por + fin (end).
s|al final||in the end|Al final no fuimos.|In the end we didn't go.|T:al (at the) + final (end).
s|primero||first (adverb)|Primero ceno y luego veo la tele.|First I have dinner and then I watch TV.|R:From Latin primarius.
s|enseguida||right away; at once|Enseguida vuelvo.|I'll be right back.|T:en + seguida (in a row): straight away.
s|ya no||not any more|Ya no vivo en Madrid.|I don't live in Madrid any more.|T:ya (already) + no.
s|aún||still; yet|Aún no he terminado.|I haven't finished yet.|R:From Latin adhuc (still). Synonym: todavía.
s|muchas veces||often; many times|Muchas veces como en la oficina.|I often eat at the office.|T:vez = time; plural veces.
s|rápidamente||quickly|Termina rápidamente.|Finish quickly.|T:Adjective + -mente = -ly: rápida + mente.
s|normalmente||usually|Normalmente ceno a las nueve.|I usually have dinner at nine.|T:normal + -mente, like English normal + -ly.
s|realmente||really|Es realmente bonito.|It's really pretty.|T:real + -mente.
s|exactamente||exactly|Exactamente, eso es.|Exactly, that's it.|T:exacta + -mente.
s|unos||some; about|Tengo unos amigos en Sevilla.|I have some friends in Seville.|T:Plural of un: unos, unas. Before a number = about: unos diez.
s|varios||several|He visitado varios países.|I've visited several countries.|R:From Latin varius, as in English "various".
s|ambos||both|Ambos hablan inglés.|Both of them speak English.|R:From Latin ambo, as in English "ambidextrous".
s|demás||the rest; the others|Los demás ya se han ido.|The others have already left.|T:de + más (more).
s|cualquier||any; whichever|Puedes venir cualquier día.|You can come any day.|T:cual (which) + quier (you want). Before a noun: cualquier.
s|mucha gente||lots of people|Hay mucha gente en la playa.|There are lots of people on the beach.|T:gente is singular: mucha gente, la gente es…
s|hace||ago|Llegué hace dos años.|I arrived two years ago.|T:hace + time = ago. Hace tres días = three days ago.
s|dentro de||in (time); inside|Vuelvo dentro de una hora.|I'll be back in an hour.|T:dentro de + time = in (the future).
s|alrededor de||around; about|Alrededor de las ocho.|Around eight.|T:Also around a place: alrededor de la casa.
s|según||according to|Según el médico, no es grave.|According to the doctor, it's not serious.|R:From Latin secundum (following), as in English "second".
s|hacia||towards|Camina hacia la playa.|Walk towards the beach.|R:From Old Spanish faza, from Latin facie ad (face to).
s|contra||against|Estoy en contra.|I'm against it.|R:From Latin contra, as in English "contrary".
s|excepto||except|Todos excepto yo.|Everyone except me.|R:The same as English "except".
s|a través de||through; via|Lo supe a través de un amigo.|I found out through a friend.|T:través = across, as in English "traverse".
v|haber||to have (helper verb); there to be|He comido paella.|I've eaten paella.|R:From Latin habere (to have). Used to make the perfect tense: he, has, ha…
v|acompañar||to go with; to accompany|Te acompaño a casa.|I'll walk you home.|R:From compañía, as in English "accompany".
v|avisar||to let someone know; to warn|Avísame cuando llegues.|Let me know when you arrive.|R:From French aviser, as in English "advise".
v|compartir||to share|Comparto piso con dos amigas.|I share a flat with two friends.|R:From Latin compartiri (to share out), as in English "compartment".
v|construir||to build|Construyen un hospital nuevo.|They're building a new hospital.|R:The same as English "construct". Yo construyo.
v|crear||to create|Quiero crear mi propia empresa.|I want to create my own company.|R:The same as English "create".
v|desarrollar||to develop|Desarrollamos una aplicación.|We're developing an app.|R:From des + arrollar (to roll up): to unroll.
v|diseñar||to design|Diseña ropa.|She designs clothes.|R:From Italian disegnare, as in English "design".
v|investigar||to research; to investigate|Investigo sobre energía solar.|I do research on solar energy.|R:The same as English "investigate".
v|organizar||to organise|Organizo una fiesta.|I'm organising a party.|R:The same as English "organise".
v|participar||to take part|Participo en una carrera.|I'm taking part in a race.|R:The same as English "participate".
v|resolver||to solve|Hay que resolver el problema.|We have to solve the problem.|R:The same as English "resolve". Stem change: resuelvo.
v|producir||to produce|España produce mucho aceite.|Spain produces a lot of oil.|R:The same as English "produce". Yo produzco.
v|reducir||to reduce|Hay que reducir el plástico.|We have to reduce plastic.|R:The same as English "reduce". Yo reduzco.
v|aumentar||to increase|Los precios aumentan.|Prices are increasing.|R:From Latin augmentare, as in English "augment".
v|cambiar de opinión||to change your mind|He cambiado de opinión.|I've changed my mind.|T:cambiar de + noun: cambiar de casa, de trabajo.
v|depender||to depend|Depende del tiempo.|It depends on the weather.|R:The same as English "depend". Depende de = it depends on.
v|existir||to exist|Ese problema no existe.|That problem doesn't exist.|R:The same as English "exist".
v|ocupar||to occupy; to take up|La mesa ocupa mucho espacio.|The table takes up a lot of space.|R:The same as English "occupy".
v|tratar de||to try to; to be about|Trato de hablar más.|I try to speak more.|T:¿De qué trata el libro? = What's the book about?
v|proponer||to propose; to suggest|Propongo ir a la playa.|I suggest going to the beach.|R:The same as English "propose". Yo propongo.
v|recomendar||to recommend|Te recomiendo este libro.|I recommend this book to you.|R:The same as English "recommend". Stem change: recomiendo.
v|sugerir||to suggest|¿Qué sugieres?|What do you suggest?|R:The same as English "suggest". Stem change: sugiero.
v|prometer||to promise|Te prometo que vengo.|I promise I'll come.|R:The same as English "promise".
v|agradecer||to thank; to be grateful for|Te agradezco la ayuda.|I'm grateful for your help.|R:From grado (pleasure), as in English "gratitude". Yo agradezco.
v|disculparse||to apologise|Me disculpo por el retraso.|I apologise for the delay.|R:From culpa (fault), as in English "culpable" and "exculpate".
v|perdonar||to forgive|Perdona, no te he visto.|Sorry, I didn't see you.|R:The same root as English "pardon".
v|quejarse||to complain|Siempre se queja del tiempo.|He always complains about the weather.|R:From Latin quassiare (to shake).
v|discutir||to argue; to discuss|Discuten mucho.|They argue a lot.|T:Usually means to argue, not just to discuss.
v|gritar||to shout|No grites, por favor.|Don't shout, please.|R:From Latin quiritare (to call for help).
v|callar||to be quiet|¡Cállate!|Be quiet!|R:From Latin calare (to lower). Callarse = to shut up.
v|tranquilizarse||to calm down|Tranquilízate, todo está bien.|Calm down, everything's fine.|R:From tranquilo (calm).
v|enamorarse||to fall in love|Me enamoré de Sevilla.|I fell in love with Seville.|R:From amor (love).
v|echar||to throw; to pour; to put|Echa sal a la sopa.|Put salt in the soup.|R:From Latin iactare (to throw), as in English "eject".
v|recoger||to pick up; to collect; to tidy|Recojo a los niños del colegio.|I pick the children up from school.|R:re + coger (to take), from Latin colligere, as in English "collect". Yo recojo.
v|reunirse||to meet; to get together|Nos reunimos los lunes.|We meet on Mondays.|R:From reunir, as in English "reunite".
v|despertarse||to wake up|Me despierto a las seis.|I wake up at six.|R:From Latin expergisci (to wake). Stem change: me despierto.
v|lavarse||to wash (yourself)|Me lavo los dientes.|I brush my teeth.|R:From Latin lavare.
v|peinarse||to comb your hair|Me peino por la mañana.|I comb my hair in the morning.|R:From peine (comb), from Latin pecten.
v|maquillarse||to put on make-up|Me maquillo poco.|I don't wear much make-up.|R:From French maquiller.
v|afeitarse||to shave|Mi padre se afeita cada día.|My father shaves every day.|R:From Latin affectare (to fix up).
v|irse||to leave; to go away|Me voy a casa.|I'm going home.|T:irse = to go away, to leave: me voy, te vas.
v|ponerse||to become; to put on|Se puso nerviosa.|She got nervous.|T:ponerse + adjective = to get (a feeling): ponerse triste.
v|hacerse||to become|Se hizo médica.|She became a doctor.|T:hacerse = to become through effort.
v|cansarse||to get tired|Me canso mucho.|I get tired a lot.|R:From Latin campsare (to turn, bend).
v|llevar puesto||to have on (clothes)|Llevo puesto un abrigo.|I have a coat on.|T:puesto = put (on).
v|buscar trabajo||to look for a job|Busco trabajo en Madrid.|I'm looking for a job in Madrid.|T:buscar (look for) + trabajo.
v|hacer cola||to queue|Hacemos cola para entrar.|We queue to get in.|T:cola = tail, queue.
v|hacer falta||to be needed|Hace falta paciencia.|Patience is needed.|T:No hace falta = it's not necessary.
v|valer||to be worth; to cost|¿Cuánto vale?|How much is it?|R:From Latin valere, as in English "value". Yo valgo.
v|caber||to fit|No cabe en la maleta.|It doesn't fit in the suitcase.|R:From Latin capere (to hold), as in English "capacity". Yo quepo.
v|oler||to smell|¡Qué bien huele!|It smells so good!|R:From Latin olere, as in English "olfactory". Irregular: huele.
v|tocar el timbre||to ring the bell|Toca el timbre, por favor.|Ring the bell, please.|T:tocar = to touch, to play, to ring.
v|apuntarse||to sign up|Me apunto a clases de baile.|I'm signing up for dance classes.|T:¡Me apunto! also means "count me in!".
v|matricularse||to enrol|Me matriculo en la universidad.|I'm enrolling at the university.|R:As in English "matriculate".
v|aprobar el examen||to pass the exam|Aprobé el examen de conducir.|I passed my driving test.|R:aprobar as in English "approve".
v|valorar||to value; to appreciate|Valoro mucho tu ayuda.|I really appreciate your help.|R:From valor (value).
v|intercambiar||to exchange|Intercambiamos idiomas.|We do a language exchange.|R:inter + cambiar (to change), like English "interchange".
v|aprovechar||to make the most of|Aprovecha el buen tiempo.|Make the most of the good weather.|R:From provecho (benefit), as in English "profit".
v|evitar||to avoid|Evito el azúcar.|I avoid sugar.|R:From Latin evitare, as in English "inevitable".
a|agradable||pleasant; nice|Un sitio muy agradable.|A very pleasant place.|R:From agradar (to please), as in English "agreeable".|-
a|amplio||spacious; wide|Un salón amplio.|A spacious living room.|R:From Latin amplus, as in English "ample".
a|luminoso||bright; full of light|Un piso muy luminoso.|A very bright flat.|R:From Latin luminosus, as in English "luminous".
a|exterior||outside-facing; exterior|Un piso exterior.|A flat facing the street.|R:The same as English "exterior".|-
a|céntrico||central|Un hotel céntrico.|A central hotel.|R:From centro (centre).
a|bien comunicado||well connected (transport)|El barrio está bien comunicado.|The area has good transport links.|T:comunicado = connected.
a|cercano||nearby; close|El pueblo más cercano.|The nearest village.|R:From cerca (near).
a|lejano||distant; far-off|Un país lejano.|A distant country.|R:From lejos (far).
a|actual||current; present|El precio actual.|The current price.|T:False friend: actual means current, not "real". Actually = en realidad.
a|reciente||recent|Una noticia reciente.|A recent piece of news.|R:The same as English "recent".|-
a|tradicional||traditional|Comida tradicional.|Traditional food.|R:The same as English "traditional".|-
a|especial||special|Un día especial.|A special day.|R:The same as English "special".|-
a|general||general|En general, me gusta.|In general, I like it.|R:The same as English "general".|-
a|grave||serious (illness, problem)|No es grave.|It's not serious.|R:From Latin gravis (heavy), as in English "grave" and "gravity".|-
a|animado||lively|Una calle muy animada.|A very lively street.|R:From animar (to liven up), as in English "animated".
a|increíble||incredible; amazing|¡Es increíble!|It's amazing!|R:The same as English "incredible".|-
a|fantástico||fantastic|¡Fantástico!|Fantastic!|R:The same as English "fantastic".
a|estupendo||great; wonderful|¡Estupendo, nos vemos mañana!|Great, see you tomorrow!|R:From Latin stupendus, as in English "stupendous".
a|genial||great; brilliant|¡Qué genial!|How brilliant!|R:From genio (genius).|-
a|terrible||terrible|Un día terrible.|A terrible day.|R:The same as English "terrible".|-
a|cuidadoso||careful|Es muy cuidadosa.|She's very careful.|R:From cuidado (care).
a|conocido||well-known|Un actor muy conocido.|A very well-known actor.|R:From conocer (to know).
a|desconocido||unknown; stranger|No hables con desconocidos.|Don't talk to strangers.|R:des + conocido.
a|disponible||available|¿Está disponible mañana?|Are you available tomorrow?|R:From disponer, as in English "dispose".|-
a|obligatorio||compulsory|Es obligatorio llevar casco.|Wearing a helmet is compulsory.|R:The same as English "obligatory".
a|prohibido||forbidden|Prohibido fumar.|No smoking.|R:The same as English "prohibited".
a|gratuito||free (of charge)|El museo es gratuito.|The museum is free.|R:From Latin gratuitus, as in English "gratuitous".
a|único||only; unique|Es mi único hermano.|He's my only brother.|R:From Latin unicus, as in English "unique".
a|entero||whole; entire|Me comí la pizza entera.|I ate the whole pizza.|R:From Latin integer, as in English "entire" and "integer".
a|doble||double|Una habitación doble.|A double room.|R:The same as English "double".|-
a|simple||simple|Es muy simple.|It's very simple.|R:The same as English "simple".|-
a|profundo||deep|El lago es muy profundo.|The lake is very deep.|R:From Latin profundus, as in English "profound".
a|redondo||round|Una mesa redonda.|A round table.|R:From Latin rotundus, as in English "rotund".
a|cuadrado||square|Una caja cuadrada.|A square box.|R:From Latin quadratus, as in English "quadrangle".
a|suave||soft; gentle; smooth|Una piel suave.|Soft skin.|R:From Latin suavis, as in English "suave".|-
a|natural||natural|Zumo natural.|Freshly squeezed juice.|R:The same as English "natural".|-
a|ecológico||organic; eco-friendly|Fruta ecológica.|Organic fruit.|R:The same as English "ecological".
a|saludable||healthy (food, habit)|Una comida saludable.|A healthy meal.|R:From salud (health).|-
a|delicioso||delicious|¡Está delicioso!|It's delicious!|R:The same as English "delicious".
a|asqueroso||disgusting|¡Qué asqueroso!|How disgusting!|R:From asco (disgust).
a|educativo||educational|Un juego educativo.|An educational game.|R:The same as English "educational".
a|ilegal||illegal|Es ilegal aparcar aquí.|It's illegal to park here.|R:The same as English "illegal".|-
c|devolver||to return (an item); to give back|Quiero devolver estos zapatos.|I want to return these shoes.|R:de + volver (to return). Stem change: devuelvo.
c|cambiar||to exchange (an item)|¿Puedo cambiarlo por otra talla?|Can I exchange it for another size?|R:From Latin cambiare.
c|quedar bien||to suit; to fit well|Esa camisa te queda muy bien.|That shirt really suits you.|T:quedar bien/mal = to suit/not suit someone.
c|de moda||fashionable; in fashion|Este color está de moda.|This colour is in fashion.|R:moda from French mode, as in English "mode".
c|moda|la|fashion|Me interesa la moda.|I'm interested in fashion.|R:From French mode.
c|cinturón|el|belt|Un cinturón de cuero.|A leather belt.|R:From cintura (waist), from Latin cinctura.|cinturones
c|corbata|la|tie|Lleva traje y corbata.|He wears a suit and tie.|R:From Croatian (hrvat): ties came from Croatian soldiers' scarves, like French "cravate".
c|traje|el|suit|Un traje gris.|A grey suit.|R:From traer (to bring, to wear).
c|bañador|el|swimsuit; swimming trunks|No olvides el bañador.|Don't forget your swimsuit.|R:From bañar (to bathe).|bañadores
c|pijama|el|pyjamas|Me pongo el pijama.|I put my pyjamas on.|R:From Hindi/Persian pajama (leg garment), like English "pyjamas".
c|ropa interior|la|underwear|Compro ropa interior.|I'm buying underwear.|T:ropa (clothes) + interior.|-
c|pendientes|los|earrings|Unos pendientes de plata.|Silver earrings.|R:From pender (to hang), as in English "pendant".|-
c|collar|el|necklace|Un collar de perlas.|A pearl necklace.|R:From Latin collare (for the neck), like English "collar".|collares
c|anillo|el|ring|Un anillo de oro.|A gold ring.|R:From Latin anellus (little ring), as in English "annular".
c|paraguas|el|umbrella|Coge el paraguas, va a llover.|Take the umbrella, it's going to rain.|T:para (stops) + aguas (waters).|paraguas
c|cartera|la|wallet|He perdido la cartera.|I've lost my wallet.|R:From carta (paper): a holder for papers.
c|monedero|el|purse (for coins)|Mi monedero está vacío.|My purse is empty.|R:From moneda (coin).
c|oro|el|gold|Un anillo de oro.|A gold ring.|R:From Latin aurum, as in the chemical symbol Au.|-
c|plata|la|silver|Pendientes de plata.|Silver earrings.|R:From Late Latin plattus (flat): flat metal plates. Also Argentina's Río de la Plata.|-
c|liso||plain; smooth|Una camisa lisa.|A plain shirt.|T:liso = without pattern. Pelo liso = straight hair.
c|de rayas||striped|Una camiseta de rayas.|A striped T-shirt.|R:raya from Latin radius (ray, line).
c|de cuadros||checked|Una camisa de cuadros.|A checked shirt.|R:cuadro (square), from Latin quadrum.
c|carrito|el|trolley|Coge un carrito.|Take a trolley.|R:A small carro (cart).
c|cesta|la|basket|Una cesta de fruta.|A basket of fruit.|R:From Latin cista (box, chest).
c|kilo|el|kilo|Un kilo de manzanas.|A kilo of apples.|R:The same as English "kilo".
c|gramo|el|gram|Doscientos gramos de jamón.|Two hundred grams of ham.|R:The same as English "gram".
c|litro|el|litre|Un litro de leche.|A litre of milk.|R:The same as English "litre".
c|docena|la|dozen|Una docena de huevos.|A dozen eggs.|R:From doce (twelve), like English "dozen".
c|lata|la|tin; can|Una lata de atún.|A tin of tuna.|R:From Late Latin latta (metal plate).
c|paquete|el|packet|Un paquete de arroz.|A packet of rice.|R:From French paquet.
c|trozo|el|piece|Un trozo de tarta.|A piece of cake.|T:Synonym: pedazo.
c|cajero|el|cashier|El cajero me da el cambio.|The cashier gives me my change.|R:From caja (till).
c|abierto 24 horas||open 24 hours|La farmacia está abierta 24 horas.|The pharmacy is open 24 hours.|T:abierto (open) + 24 horas.
c|hacer un pedido||to place an order|Hago un pedido por internet.|I place an order online.|R:pedido from pedir (to ask for).
c|envío|el|delivery; shipping|El envío es gratis.|Shipping is free.|R:From enviar (to send), as in English "envoy".
q|colegio electoral|el|polling station|Voto en el colegio electoral de mi barrio.|I vote at the polling station in my area.|T:colegio here means a polling place.|colegios electorales
q|juzgado|el|court (of law)|Tiene que ir al juzgado.|He has to go to court.|R:From juzgar (to judge), from Latin iudicare.
q|embajada|la|embassy|La embajada de los Países Bajos.|The Dutch embassy.|R:The same root as English "embassy".
q|consulado|el|consulate|Renuevo el pasaporte en el consulado.|I renew my passport at the consulate.|R:The same as English "consulate".
q|oficina de empleo|la|job centre|Me inscribo en la oficina de empleo.|I register at the job centre.|T:oficina (office) + de empleo (of employment).|oficinas de empleo
q|seguridad social|la|social security|Mi número de la seguridad social.|My social security number.|R:seguridad = security.|-
q|permiso de residencia|el|residence permit|Necesito un permiso de residencia.|I need a residence permit.|R:permiso as in English "permission".|permisos de residencia
q|renovar||to renew|Tengo que renovar el pasaporte.|I have to renew my passport.|R:The same as English "renovate". Stem change: renuevo.
q|solicitar||to apply for|Solicito una beca.|I'm applying for a grant.|R:The same as English "solicit".
q|solicitud|la|application|Rellena la solicitud.|Fill in the application.|R:From solicitar.|solicitudes
q|entregar||to hand in; to deliver|Entrega los documentos en la ventanilla.|Hand in the documents at the counter.|R:From Latin integrare (to restore).
q|recibo|el|receipt|Guarde el recibo.|Keep the receipt.|R:From recibir (to receive), as in English "receipt".
q|fotocopia|la|photocopy|Una fotocopia del pasaporte.|A photocopy of the passport.|R:The same as English "photocopy".
q|plaza de aparcamiento|la|parking space|No hay plazas de aparcamiento.|There are no parking spaces.|T:plaza = space, place.|plazas de aparcamiento
q|zona peatonal|la|pedestrian area|El centro es zona peatonal.|The centre is a pedestrian area.|R:peatón (pedestrian), from pie (foot).|zonas peatonales
q|peatón|el|pedestrian|Paso de peatones.|Pedestrian crossing.|R:From pie (foot), from Latin pes.|peatones
q|carril bici|el|bike lane|Hay carril bici en toda la ciudad.|There are bike lanes all over the city.|T:carril (lane) + bici (bike).|carriles bici
q|fuente|la|fountain|Una fuente en la plaza.|A fountain in the square.|R:From Latin fons, fontis, as in English "fountain" and "font".
q|polideportivo|el|sports centre|Juego al baloncesto en el polideportivo.|I play basketball at the sports centre.|T:poli (many) + deportivo (sports).
q|guardería|la|nursery; day care|Mi hija va a la guardería.|My daughter goes to nursery.|R:From guardar (to keep, look after).
q|residencia|la|residence; care home|Mi abuela vive en una residencia.|My grandmother lives in a care home.|R:The same as English "residence".
q|cementerio|el|cemetery|El cementerio está fuera del pueblo.|The cemetery is outside the village.|R:The same as English "cemetery".
q|mercadillo|el|street market; flea market|Los domingos hay mercadillo.|On Sundays there's a street market.|R:A small mercado (market).
q|lavandería|la|launderette|Lavo la ropa en la lavandería.|I wash my clothes at the launderette.|R:From lavar (to wash).
q|taller|el|garage (repair); workshop|El coche está en el taller.|The car is at the garage.|R:From French atelier (workshop).|talleres
q|gasolina|la|petrol|Me quedo sin gasolina.|I'm running out of petrol.|R:The same as English "gasoline".
q|obras|las|roadworks; building work|Hay obras en la calle.|There are roadworks in the street.|R:From obra (work), from Latin opera, as in English "opera".|-
q|desvío|el|diversion; detour|Hay un desvío por obras.|There's a diversion because of roadworks.|R:From desviar (to divert), from vía (way), as in English "deviate".
q|línea|la|line (metro, bus)|Coge la línea dos del metro.|Take metro line two.|R:The same as English "line".
q|trasbordo|el|change (of train)|Hay que hacer trasbordo en Atocha.|You have to change at Atocha.|R:tras (across) + bordo (board).
q|abonar||to pay|Abone el importe en caja.|Pay the amount at the till.|R:From bueno (good): to make good.
y|importe|el|amount (money)|El importe total es de cien euros.|The total amount is a hundred euros.|R:From importar.
y|IVA|el|VAT|El precio incluye IVA.|The price includes VAT.|T:Impuesto sobre el Valor Añadido.|-
y|nómina|la|payslip; payroll|Me llega la nómina a final de mes.|My payslip comes at the end of the month.|R:From Latin nomina (names): a list of names.
y|ingresar||to pay in; to deposit|Ingreso dinero en el banco.|I pay money into the bank.|R:From Latin ingredi (to go in), as in English "ingress".
y|sacar dinero||to withdraw money|Saco dinero del cajero.|I take money out of the cash machine.|T:sacar = to take out.
y|préstamo|el|loan|Pido un préstamo al banco.|I'm asking the bank for a loan.|R:From prestar (to lend).
y|hipoteca|la|mortgage|Pagamos la hipoteca cada mes.|We pay the mortgage every month.|R:From Greek hypotheke (pledge).
y|ahorros|los|savings|Tengo ahorros para el viaje.|I have savings for the trip.|R:From ahorrar (to save).|-
y|presupuesto|el|budget; estimate|El presupuesto es de mil euros.|The budget is a thousand euros.|R:From presuponer (to presuppose).
y|beneficio|el|profit; benefit|La empresa tiene beneficios.|The company makes a profit.|R:The same as English "benefit".
y|pérdida|la|loss|Las pérdidas son grandes.|The losses are big.|R:From perder (to lose).
y|mercado laboral|el|job market|El mercado laboral es difícil.|The job market is difficult.|T:laboral = to do with work, as in English "labour".|-
y|prácticas|las|internship|Hago prácticas en una empresa.|I'm doing an internship at a company.|R:From práctica (practice).|-
y|turno|el|shift; turn|Trabajo en el turno de noche.|I work the night shift.|R:From French tour, as in English "turn".
y|jornada completa||full-time|Trabajo a jornada completa.|I work full-time.|T:media jornada = part-time.|-
y|media jornada||part-time|Busco un trabajo de media jornada.|I'm looking for a part-time job.|T:media (half) + jornada (working day).|-
y|teletrabajo|el|working from home; remote work|Hago teletrabajo los viernes.|I work from home on Fridays.|T:tele (far) + trabajo (work).|-
y|sindicato|el|trade union|El sindicato convoca una huelga.|The union is calling a strike.|R:From síndico, as in English "syndicate".
y|reclamación|la|complaint (formal)|Quiero hacer una reclamación.|I want to make a complaint.|R:From reclamar, as in English "reclaim".|reclamaciones
y|garantía|la|guarantee|Tiene dos años de garantía.|It has a two-year guarantee.|R:The same as English "guarantee".
r|ministro|el|minister|El ministro de Sanidad.|The Health Minister.|R:The same as English "minister".
r|partido político|el|political party|Un partido de izquierdas.|A left-wing party.|T:partido also means a match in sport.|partidos políticos
r|alcalde|el|mayor|El alcalde de Madrid.|The mayor of Madrid.|R:From Arabic al-qadi (the judge). A woman mayor: la alcaldesa.|alcaldes
r|derechos humanos|los|human rights|La defensa de los derechos humanos.|The defence of human rights.|R:derecho from Latin directus.|-
r|justicia|la|justice|Pedimos justicia.|We demand justice.|R:The same as English "justice".
r|delito|el|crime; offence|Robar es un delito.|Stealing is a crime.|R:From Latin delictum, as in English "delinquent".
r|víctima|la|victim|Las víctimas del accidente.|The victims of the accident.|R:The same as English "victim". Always feminine.
r|testigo|el/la|witness|¿Hay algún testigo?|Is there any witness?|R:From Latin testificare, as in English "testify".
r|detener||to arrest; to stop|La policía detuvo a dos personas.|The police arrested two people.|R:The same as English "detain". Like tener: detengo.
r|denunciar||to report (to police)|Quiero denunciar un robo.|I want to report a theft.|R:The same as English "denounce".
r|seguridad|la|security; safety|La seguridad es lo primero.|Safety comes first.|R:The same as English "security".|-
r|peligro|el|danger|¡Peligro!|Danger!|R:From Latin periculum, as in English "peril".
r|emergencia|la|emergency|En caso de emergencia, llame al 112.|In an emergency, call 112.|R:The same as English "emergency".
r|inundación|la|flood|Las inundaciones de este otoño.|This autumn's floods.|R:From Latin inundare, as in English "inundate".|inundaciones
r|terremoto|el|earthquake|Hubo un terremoto en Granada.|There was an earthquake in Granada.|R:From Latin terrae motus (movement of the earth).
r|sequía|la|drought|España sufre una sequía.|Spain is suffering a drought.|R:From seco (dry), from Latin siccus.
r|incendio forestal|el|forest fire|Un incendio forestal en verano.|A forest fire in summer.|R:incendio from Latin incendium.|incendios forestales
r|desempleo|el|unemployment|El desempleo baja.|Unemployment is falling.|R:des + empleo (employment).|-
r|vivienda|la|housing; dwelling|El precio de la vivienda sube.|The price of housing is rising.|R:From vivir (to live).
r|sanidad|la|health care (public)|La sanidad pública es gratuita.|Public health care is free.|R:From sano (healthy), from Latin sanus.|-
r|educación|la|education|La educación es un derecho.|Education is a right.|R:The same as English "education".|-
r|encuesta|la|survey; poll|Según una encuesta…|According to a survey…|R:From Latin inquisita, as in English "inquest".
r|estudio|el|study|Un estudio de la universidad.|A university study.|R:The same as English "study".
r|dato|el|piece of data; fact|Un dato interesante.|An interesting fact.|R:From Latin datum (given).
r|por ciento||percent|El veinte por ciento.|Twenty percent.|R:From Latin per centum, like English "per cent".
r|aumento|el|increase; rise|Un aumento de precios.|A rise in prices.|R:From Latin augmentum, as in English "augment".
r|crisis económica|la|economic crisis|La crisis económica de 2008.|The economic crisis of 2008.|R:crisis from Greek krisis.|crisis económicas
r|campaña|la|campaign|Una campaña electoral.|An election campaign.|R:From Latin campania (open country): armies fought in open fields.
r|anuncio|el|advert; announcement|Un anuncio en la tele.|An advert on TV.|R:From anunciar, as in English "announce".
r|publicidad|la|advertising|Hay demasiada publicidad.|There's too much advertising.|R:As in English "publicity".|-
r|prensa|la|press (newspapers)|La prensa española.|The Spanish press.|R:From prensar (to press), as in English "press".
r|programa|el|programme|Un programa de televisión.|A television programme.|R:From Greek programma. Masculine despite the -a.
r|cadena|la|TV channel; chain|¿En qué cadena ponen el partido?|Which channel is the match on?|R:From Latin catena (chain), as in English "concatenate".
r|público|el|audience; public|El público aplaude.|The audience applauds.|R:The same as English "public".
r|voluntario|el|volunteer|Soy voluntaria en una ONG.|I volunteer at an NGO.|R:The same as English "volunteer".
r|ONG|la|NGO; charity|Trabajo en una ONG.|I work for an NGO.|T:Organización No Gubernamental. Say "o-ene-ge".|-
r|pobreza|la|poverty|La lucha contra la pobreza.|The fight against poverty.|R:From pobre (poor), from Latin pauper.|-
r|riqueza|la|wealth|La riqueza del país.|The country's wealth.|R:From rico (rich).|-
r|apoyo|el|support|Gracias por tu apoyo.|Thanks for your support.|R:From apoyar (to support), from poyo (stone bench), from Latin podium.
r|ayudar a||to help (someone)|Ayudamos a las personas mayores.|We help elderly people.|R:From Latin adiutare.
r|conflicto|el|conflict|Un conflicto internacional.|An international conflict.|R:The same as English "conflict".
r|acuerdo|el|agreement|Firmaron un acuerdo.|They signed an agreement.|R:From Latin cor (heart), as in English "accord".
d|objeto|el|object|Objetos perdidos.|Lost property.|R:The same as English "object".
d|aparato|el|device; appliance|Un aparato eléctrico.|An electrical appliance.|R:From Latin apparatus, as in English "apparatus".
d|máquina|la|machine|Una máquina de café.|A coffee machine.|R:The same as English "machine".
d|pila|la|battery (small)|Necesito pilas para el mando.|I need batteries for the remote.|R:From Latin pila (pillar): Volta's first battery was a pile of discs.
d|batería|la|battery (phone, car); drums|Me queda poca batería.|My battery is low.|R:The same as English "battery".
d|mando a distancia|el|remote control|¿Dónde está el mando a distancia?|Where's the remote control?|T:mando (control) + a distancia (from a distance). Often just el mando.|mandos a distancia
d|auriculares|los|headphones|Escucho música con auriculares.|I listen to music with headphones.|R:From Latin auricula (little ear).|-
d|pantalla|la|screen|La pantalla del móvil está rota.|The phone screen is broken.|T:pantalla also means a lampshade.
d|teclado|el|keyboard|Un teclado nuevo.|A new keyboard.|R:From tecla (key).
d|ratón|el|mouse (computer)|El ratón no funciona.|The mouse isn't working.|T:Same word as the animal, like in English.|ratones
d|aplicación|la|app; application|Descarga la aplicación.|Download the app.|R:The same as English "application". Short: la app.|aplicaciones
d|página web|la|website|Mira la página web del museo.|Look at the museum's website.|T:página (page) + web.|páginas web
d|archivo|el|file|Te mando el archivo.|I'll send you the file.|R:The same root as English "archive".
d|usuario|el|user|Nombre de usuario.|Username.|R:From usar (to use).
d|red|la|network; net|La red wifi.|The wifi network.|R:From Latin rete (net), as in English "retina".|redes
d|cámara|la|camera|Una cámara de fotos.|A camera.|R:From Latin camera (chamber), as in English "camera".
d|vídeo|el|video|Mira este vídeo.|Watch this video.|R:From Latin video (I see).
d|caja fuerte|la|safe|Deja el pasaporte en la caja fuerte.|Leave your passport in the safe.|T:caja (box) + fuerte (strong).|cajas fuertes
d|tijeras|las|scissors|¿Me dejas las tijeras?|Can I borrow the scissors?|R:From Latin cisoria (cutting tool), as in English "scissors".|-
d|cuerda|la|rope; string|Una cuerda larga.|A long rope.|R:From Latin chorda, as in English "cord" and "chord".
d|herramienta|la|tool|Una caja de herramientas.|A toolbox.|R:From Latin ferramenta (iron tools), from ferrum (iron).
d|mancha|la|stain|Tengo una mancha en la camisa.|I have a stain on my shirt.|R:From Latin macula (spot), as in English "immaculate".
d|agujero|el|hole|Un agujero en el calcetín.|A hole in the sock.|R:From aguja (needle): a hole made with a needle.
d|aguja|la|needle|Aguja e hilo.|Needle and thread.|R:From Latin acucula (little needle), as in English "acute".
d|madera|la|wood|Una mesa de madera.|A wooden table.|R:From Latin materia (timber), as in English "material".
d|metal|el|metal|Una caja de metal.|A metal box.|R:The same as English "metal".|metales
d|plástico|el|plastic|Una bolsa de plástico.|A plastic bag.|R:The same as English "plastic".
d|vidrio|el|glass (material)|Una botella de vidrio.|A glass bottle.|R:From Latin vitrum, as in English "vitreous".
d|cristal|el|glass; crystal; window pane|Se rompió el cristal.|The glass broke.|R:The same as English "crystal".|cristales
d|tela|la|fabric; cloth|Una tela de algodón.|A cotton fabric.|R:From Latin tela (web, cloth), as in English "toile".
d|hierro|el|iron (metal)|Una puerta de hierro.|An iron door.|R:From Latin ferrum, as in English "ferrous". Latin f became h.
d|peso|el|weight; peso (money)|Controlo mi peso.|I watch my weight.|R:From pesar (to weigh). Also the money of Mexico and other countries.
d|altura|la|height|¿Qué altura tiene la torre?|How high is the tower?|R:From alto (high), from Latin altus.
d|distancia|la|distance|La distancia entre Madrid y Barcelona.|The distance between Madrid and Barcelona.|R:The same as English "distance".
d|velocidad|la|speed|Velocidad máxima: 120.|Maximum speed: 120.|R:From Latin velocitas, as in English "velocity".|velocidades
d|espacio|el|space|No hay espacio.|There's no space.|R:The same as English "space".
d|fondo|el|bottom; back; background|Al fondo a la derecha.|At the back on the right.|R:From Latin fundus (bottom), as in English "fund" and "profound".
d|lado|el|side|Al otro lado de la calle.|On the other side of the street.|R:From Latin latus, as in English "lateral".
d|borde|el|edge|El borde de la mesa.|The edge of the table.|R:From French bord, as in English "border".
d|punta|la|tip; point|La punta del lápiz.|The tip of the pencil.|R:From Latin puncta, as in English "point".
d|línea|la|line|Una línea recta.|A straight line.|R:From Latin linea, as in English "line".
d|punto|el|point; dot; full stop|Dos puntos.|Colon (two dots).|R:From Latin punctum, as in English "point" and "punctuation".
d|número de teléfono|el|phone number|Dame tu número de teléfono.|Give me your phone number.|T:número + de teléfono.|números de teléfono
d|código postal|el|postcode|¿Cuál es el código postal?|What's the postcode?|R:código = code, as in English.|códigos postales
d|tipo|el|type; kind|¿Qué tipo de música te gusta?|What kind of music do you like?|R:From Greek typos, as in English "type".
d|marca|la|brand; make; mark|¿De qué marca es tu coche?|What make is your car?|R:From Germanic marka, as in English "mark".
d|calidad|la|quality|Productos de calidad.|Quality products.|R:From Latin qualitas, as in English "quality".|calidades
d|oportunidad|la|opportunity|Es una buena oportunidad.|It's a good opportunity.|R:The same as English "opportunity".|oportunidades
d|costumbre|la|custom; habit|Es una costumbre española.|It's a Spanish custom.|R:From Latin consuetudo, as in English "custom" and "costume".
d|plan|el|plan|¿Qué planes tienes?|What plans do you have?|R:The same as English "plan".|planes
d|sorpresa|la|surprise|¡Qué sorpresa!|What a surprise!|R:The same as English "surprise".
d|secreto|el|secret|Es un secreto.|It's a secret.|R:The same as English "secret".
d|consejo|el|advice; tip; council|Te doy un consejo.|Let me give you some advice.|R:From Latin consilium, as in English "counsel".
d|cuidado|el|care|Con cuidado.|Carefully.|R:From cuidar (to look after), from Latin cogitare.
d|dolor de cabeza|el|headache|Tengo dolor de cabeza.|I have a headache.|T:dolor (pain) + de cabeza (of the head).|dolores de cabeza
d|voz|la|voice|Tiene una voz bonita.|She has a lovely voice.|R:From Latin vox, vocis, as in English "vocal".|voces
d|sonido|el|sound|El sonido de las olas.|The sound of the waves.|R:From Latin sonitus, as in English "sound" and "sonic".
d|olor|el|smell|Un olor a café.|A smell of coffee.|R:From Latin olor, as in English "olfactory".|olores
d|sabor|el|taste; flavour|Un helado sabor fresa.|A strawberry-flavoured ice cream.|R:From Latin sapor, as in English "savour".|sabores
d|gusto|el|taste; pleasure|Tienes buen gusto.|You have good taste.|R:From Latin gustus, as in English "gusto".
d|risa|la|laugh; laughter|¡Qué risa!|How funny!|R:From reír (to laugh), from Latin ridere.
d|beso|el|kiss|Un beso, Ana.|Love, Ana (a kiss).|R:From Latin basium (kiss).
d|abrazo|el|hug|Un abrazo fuerte.|A big hug.|R:From brazo (arm).
d|saludo|el|greeting|Saludos a tu familia.|Greetings to your family.|R:From saludar, as in English "salute".
d|invitación|la|invitation|Gracias por la invitación.|Thanks for the invitation.|R:The same as English "invitation".|invitaciones
d|propuesta|la|proposal; suggestion|Tengo una propuesta.|I have a proposal.|R:From proponer, as in English "proposal".
d|lista|la|list|La lista de la compra.|The shopping list.|R:The same as English "list".
d|resultado|el|result|El resultado del partido.|The result of the match.|R:The same as English "result".
d|cambio|el|change|Un cambio importante.|An important change.|R:From cambiar.
d|diferencia|la|difference|¿Cuál es la diferencia?|What's the difference?|R:The same as English "difference".
d|situación|la|situation|Una situación difícil.|A difficult situation.|R:The same as English "situation".|situaciones
d|solución|la|solution|Hay una solución.|There's a solution.|R:The same as English "solution".|soluciones
d|información|la|information|Más información en la web.|More information on the website.|R:The same as English "information".|-
d|aviso|el|notice; warning|Un aviso importante.|An important notice.|R:From avisar (to warn), as in English "advise".
d|cartel|el|poster; sign|Un cartel en la pared.|A poster on the wall.|R:From Italian cartello, from carta (paper), as in English "cartel".|carteles
d|señal|la|sign; signal|Una señal de tráfico.|A traffic sign.|R:From Latin signale, as in English "signal".|señales
d|ruta|la|route|La ruta más corta.|The shortest route.|R:The same as English "route".
d|vuelta|la|return; turn; walk|Dar una vuelta.|To go for a stroll.|R:From volver (to turn, return).
d|paseo|el|walk; stroll; avenue|Damos un paseo por la playa.|We take a walk on the beach.|R:From pasear (to stroll), from paso (step).
d|viaje de negocios|el|business trip|Estoy en un viaje de negocios.|I'm on a business trip.|R:negocio from Latin negotium.|viajes de negocios
v|aprender a||to learn to|Aprendo a nadar.|I'm learning to swim.|T:aprender a + infinitive.
v|alegrarse||to be glad|Me alegro de verte.|I'm glad to see you.|R:From alegre (cheerful), from Latin alacer.
v|sorprender||to surprise|Me sorprende la noticia.|The news surprises me.|R:The same as English "surprise".
v|asustar||to frighten|Los truenos asustan al perro.|Thunder frightens the dog.|T:asustarse = to get scared.
v|preparar||to prepare; to make|Preparo la cena.|I'm making dinner.|R:The same as English "prepare".
v|sonar||to ring; to sound|Suena el teléfono.|The phone is ringing.|R:From Latin sonare, as in English "sonic". Stem change: suena.
v|apuntar||to write down; to note|Apunta mi número.|Write down my number.|R:From punto (point).
v|marcar||to dial; to mark; to score|Marca el 112.|Dial 112.|R:From marca (mark), as in English "mark".
v|colgar||to hang up; to hang|Cuelga la chaqueta.|Hang up your jacket.|R:From Latin collocare (to place). Stem change: cuelgo.
v|esconder||to hide|¿Dónde escondes las llaves?|Where do you hide the keys?|R:From Latin abscondere, as in English "abscond".
v|regar||to water (plants)|Riego las plantas cada día.|I water the plants every day.|R:From Latin rigare, as in English "irrigate". Stem change: riego.
v|pasear al perro||to walk the dog|Paseo al perro por la mañana.|I walk the dog in the morning.|T:pasear (to walk) + al perro.
v|alquilar un piso||to rent a flat|Alquilo un piso en el centro.|I rent a flat in the centre.|R:alquilar from Arabic al-kira.
v|compartir piso||to share a flat|Comparto piso con dos estudiantes.|I share a flat with two students.|T:Very common among students in Spain.
v|mudarse de casa||to move house|Nos mudamos de casa en junio.|We're moving house in June.|R:mudar from Latin mutare, as in English "mutate".
v|tener éxito||to be successful|La obra tiene mucho éxito.|The play is very successful.|T:éxito = success, not exit.
v|tener lugar||to take place|La fiesta tiene lugar en la plaza.|The festival takes place in the square.|T:Literally "to have place".
v|dar un paseo||to go for a walk|Damos un paseo después de comer.|We go for a walk after lunch.|T:dar (give) + un paseo (a walk).
v|hacer deporte||to do sport|Hago deporte tres veces por semana.|I do sport three times a week.|T:hacer is used for sports and activities.
v|hacer la cama||to make the bed|Hago la cama por la mañana.|I make the bed in the morning.|T:hacer = to make, to do.
v|sacar fotos||to take photos|Saco muchas fotos.|I take lots of photos.|T:Also hacer fotos.
v|ir a pie||to walk; to go on foot|Voy a pie al trabajo.|I walk to work.|T:a pie = on foot.
v|echar una siesta||to take a nap|Los domingos echo una siesta.|On Sundays I take a nap.|R:siesta from Latin sexta (hora): the sixth hour, midday.
v|hacer las maletas||to pack|Tengo que hacer las maletas.|I have to pack.|T:Literally "to make the suitcases".
v|perder el tren||to miss the train|Perdí el tren por cinco minutos.|I missed the train by five minutes.|T:perder = to lose, and to miss (a train, a bus).
v|tener en cuenta||to take into account|Ten en cuenta el tráfico.|Take the traffic into account.|T:cuenta = account.
v|llegar a tiempo||to arrive on time|Siempre llego a tiempo.|I always arrive on time.|T:a tiempo = on time.
v|ponerse enfermo||to get ill|Me puse enferma en el viaje.|I got ill on the trip.|T:ponerse + adjective = to become.
a|agotado||exhausted; sold out|Estoy agotada. Las entradas están agotadas.|I'm exhausted. The tickets are sold out.|R:From agotar (to drain to the last drop), from gota (drop).
a|emocionado||excited; moved|Estoy emocionada por el viaje.|I'm excited about the trip.|R:From emoción, as in English "emotion".
a|decepcionado||disappointed|Estoy decepcionado con el resultado.|I'm disappointed with the result.|T:False friend: decepcionado = disappointed, not deceived.
a|asustado||scared|El niño está asustado.|The child is scared.|T:From asustar (to frighten).
a|avergonzado||embarrassed; ashamed|Estoy avergonzada.|I'm embarrassed.|R:From vergüenza (shame). Not embarazada (pregnant)!
a|relajado||relaxed|Me siento relajada.|I feel relaxed.|R:The same as English "relaxed".
a|agradecido||grateful|Estoy muy agradecida.|I'm very grateful.|R:From agradecer (to thank).
a|satisfecho||satisfied; full|Estoy satisfecha con mi trabajo.|I'm satisfied with my work.|R:From Latin satisfactus, as in English "satisfied".
a|seguro de sí mismo||self-confident|Es muy seguro de sí mismo.|He's very self-confident.|T:Literally "sure of himself".
a|sociable||sociable|Soy muy sociable.|I'm very sociable.|R:The same as English "sociable".|-
a|puntual||punctual|Los trenes son muy puntuales.|The trains are very punctual.|R:From punto (point), as in English "punctual".|-
a|impuntual||late; unpunctual|Mi amigo es muy impuntual.|My friend is always late.|R:im (not) + puntual.|-
a|inútil||useless|Esta máquina es inútil.|This machine is useless.|R:in (not) + útil (useful).|-
a|imposible||impossible|Es imposible.|It's impossible.|R:The same as English "impossible".|-
a|probable||likely; probable|Es probable que llueva.|It's likely to rain.|R:The same as English "probable".|-
a|menor||younger; smaller; minor|Mi hermana menor.|My younger sister.|R:From Latin minor, as in English "minor".|-
a|siguiente||next; following|Al día siguiente.|The next day.|R:From seguir (to follow), from Latin sequi.|-
a|anterior||previous|La semana anterior.|The previous week.|R:The same as English "anterior".|-
a|pasado de moda||out of fashion|Esa chaqueta está pasada de moda.|That jacket is out of fashion.|T:pasado (past) + de moda (of fashion).
a|lleno de gente||crowded|El metro está lleno de gente.|The metro is crowded.|T:Literally "full of people".
a|tranquilo||relaxed; laid-back|Es un chico muy tranquilo.|He's a very laid-back guy.|R:From Latin tranquillus.
f|aperitivo|el|aperitif; pre-lunch snack|Tomamos el aperitivo a la una.|We have a pre-lunch drink at one.|R:From Latin aperire (to open): it opens the appetite.
f|merienda|la|afternoon snack|De merienda, un bocadillo.|For an afternoon snack, a sandwich.|R:From Latin merenda (afternoon meal).
f|merendar||to have an afternoon snack|Los niños meriendan a las cinco.|The children have a snack at five.|R:From merienda. Stem change: meriendo.
f|almuerzo|el|lunch; mid-morning snack|El almuerzo es a la una.|Lunch is at one.|T:In Spain almuerzo can be a mid-morning snack; in Latin America it's lunch.
f|paella|la|paella|Los domingos hacemos paella.|On Sundays we make paella.|R:From Valencian paella (pan), from Latin patella (small dish).
f|gazpacho|el|gazpacho (cold soup)|El gazpacho se toma frío.|Gazpacho is eaten cold.|T:A cold tomato soup from Andalusia.
f|churros|los|churros|Churros con chocolate para desayunar.|Churros with chocolate for breakfast.|T:Fried dough sticks, dipped in thick hot chocolate.|-
f|calamares|los|squid rings|Un bocadillo de calamares.|A squid sandwich.|R:From Latin calamarium (ink holder): squid carry ink.|-
f|tapa|la|tapa (small dish)|Una tapa de tortilla.|A tapa of omelette.|T:A small portion served with a drink.
f|carta de vinos|la|wine list|¿Nos trae la carta de vinos?|Could you bring us the wine list?|T:carta = menu, list.|cartas de vinos
f|primer plato|el|first course; starter|De primer plato, ensalada.|For the first course, salad.|T:Spanish set menus have primero, segundo and postre.|primeros platos
f|segundo plato|el|main course|De segundo plato, pescado.|For the main course, fish.|T:segundo = second.|segundos platos
f|menú del día|el|set lunch menu|El menú del día cuesta doce euros.|The set lunch costs twelve euros.|T:A cheap three-course lunch, common in Spain.|menús del día
f|para llevar||to take away|Un café para llevar.|A coffee to take away.|T:llevar = to take.|-
f|sin gluten||gluten-free|¿Tienen pan sin gluten?|Do you have gluten-free bread?|T:sin = without.|-
f|cubierto|el|cutlery; place setting|Faltan cubiertos.|We need more cutlery.|R:From cubrir (to cover), as in English "cover".
f|servilleta|la|napkin|¿Me das una servilleta?|Can you give me a napkin?|R:From servir (to serve).
f|cucharilla|la|teaspoon|Una cucharilla para el café.|A teaspoon for the coffee.|R:A small cuchara (spoon).
f|bandeja|la|tray|Una bandeja de pasteles.|A tray of cakes.|R:From Portuguese bandeja.
f|lata de refresco|la|can of soft drink|Una lata de refresco.|A can of soft drink.|R:lata from Late Latin latta.|latas de refresco
f|miel|la|honey|Té con miel.|Tea with honey.|R:From Latin mel, mellis, as in English "mellifluous".|-
f|vinagre|el|vinegar|Aceite y vinagre.|Oil and vinegar.|R:vino (wine) + agrio (sour), like English "vinegar".
f|salsa|la|sauce|Salsa de tomate.|Tomato sauce.|R:From Latin salsa (salted), as in English "sauce".
f|huevos revueltos|los|scrambled eggs|Huevos revueltos con jamón.|Scrambled eggs with ham.|R:revuelto from revolver (to stir).|-
f|filete de pollo|el|chicken breast fillet|Un filete de pollo a la plancha.|A grilled chicken fillet.|T:a la plancha = grilled on a hot plate.|filetes de pollo
f|a la plancha||grilled|Pescado a la plancha.|Grilled fish.|T:Cooked on a hot metal plate (plancha).
f|al horno||baked; roast|Patatas al horno.|Baked potatoes.|R:horno from Latin furnus.
f|congelado||frozen|Verduras congeladas.|Frozen vegetables.|R:From Latin congelare, as in English "congeal".
f|integral||wholemeal|Pan integral.|Wholemeal bread.|R:From Latin integer (whole).|-
h|habitación individual|la|single room|Una habitación individual con baño.|A single room with a bathroom.|T:individual = single.|habitaciones individuales
h|piso compartido|el|shared flat|Vivo en un piso compartido.|I live in a shared flat.|T:compartido = shared.|pisos compartidos
h|fianza|la|deposit (rent)|La fianza es un mes de alquiler.|The deposit is one month's rent.|R:From fiar (to trust), from Latin fidare.
h|gastos|los|bills; expenses|Los gastos están incluidos.|Bills are included.|R:From gastar (to spend).|-
h|reforma|la|renovation|Hacemos una reforma en la cocina.|We're renovating the kitchen.|R:The same as English "reform".
h|planta baja|la|ground floor|Vivo en la planta baja.|I live on the ground floor.|T:baja = low.|plantas bajas
h|ático|el|penthouse; top-floor flat|Un ático con terraza.|A top-floor flat with a terrace.|R:From Attica (Greece), via the attic storey of classical buildings, like English "attic".
h|trastero|el|storage room|Las bicis están en el trastero.|The bikes are in the storage room.|R:From trasto (piece of junk).
h|chimenea|la|fireplace; chimney|Encendemos la chimenea.|We light the fire.|R:The same root as English "chimney".
h|persiana|la|blind (window)|Sube la persiana.|Raise the blind.|R:From French persienne (Persian shutter).
h|enchufar||to plug in|Enchufa el portátil.|Plug in the laptop.|T:enchufe = plug, socket.
h|barrer el suelo||to sweep the floor|Barro el suelo de la cocina.|I sweep the kitchen floor.|R:barrer from Latin verrere.
h|poner la lavadora||to do the laundry|Pongo la lavadora los domingos.|I do the laundry on Sundays.|T:Literally "to put the washing machine on".
h|tareas domésticas|las|housework|Compartimos las tareas domésticas.|We share the housework.|R:doméstico from Latin domus (house), as in English "domestic".|-
t|viajero|el|traveller|Un viajero cansado.|A tired traveller.|R:From viaje (trip).
t|guía turística|la|tourist guide (book)|Compro una guía turística de Lisboa.|I'm buying a guidebook for Lisbon.|T:guía = guide or guidebook.|guías turísticas
t|visita guiada|la|guided tour|Hacemos una visita guiada por el museo.|We're doing a guided tour of the museum.|T:visita (visit) + guiada (guided).|visitas guiadas
t|casco antiguo|el|old town|Paseamos por el casco antiguo.|We walk around the old town.|T:casco = helmet, also the centre of a town.|cascos antiguos
t|muralla|la|city wall|La muralla de Ávila.|The walls of Ávila.|R:From muro (wall), from Latin murus, as in English "mural".
t|palacio|el|palace|El Palacio Real de Madrid.|The Royal Palace of Madrid.|R:The same as English "palace", from the Palatine hill in Rome.
t|ruinas|las|ruins|Las ruinas romanas de Mérida.|The Roman ruins of Mérida.|R:The same as English "ruins".|-
t|mirador|el|viewpoint|Desde el mirador se ve toda la ciudad.|From the viewpoint you can see the whole city.|R:From mirar (to look).|miradores
t|paisaje|el|scenery|El paisaje es precioso.|The scenery is beautiful.|R:From país (country).
t|crucero|el|cruise|Hacemos un crucero por el Mediterráneo.|We're going on a Mediterranean cruise.|R:From cruzar (to cross).
t|temporada alta|la|high season|En temporada alta todo es más caro.|In high season everything is more expensive.|T:temporada baja = low season.|-
t|todo incluido||all-inclusive|Un hotel con todo incluido.|An all-inclusive hotel.|T:todo (all) + incluido (included).|-
t|media pensión||half board|Reservamos media pensión.|We booked half board.|T:pensión completa = full board.|-
t|disfrutar del viaje||to enjoy the trip|¡Disfruta del viaje!|Enjoy the trip!|R:disfrutar from fruto (fruit).
t|perder el vuelo||to miss the flight|Casi pierdo el vuelo.|I almost missed my flight.|T:perder = to lose, to miss.
t|consigna|la|left-luggage office|Dejamos las maletas en la consigna.|We leave our cases at left luggage.|R:From Latin consignare, as in English "consign".
t|revisor|el|ticket inspector|El revisor pide los billetes.|The inspector asks for the tickets.|R:From revisar (to check), as in English "revise".|revisores
t|parada de taxis|la|taxi rank|La parada de taxis está enfrente.|The taxi rank is opposite.|T:parada (stop) + de taxis.|paradas de taxis
t|enfrente de||opposite|El banco está enfrente del hotel.|The bank is opposite the hotel.|T:en + frente (front): facing.
t|al final de||at the end of|Al final de la calle.|At the end of the street.|T:al final = at the end.
t|a la vuelta de la esquina||just around the corner|La farmacia está a la vuelta de la esquina.|The pharmacy is just around the corner.|T:Also means "coming soon": la Navidad está a la vuelta de la esquina.
b|ojos|los|eyes|Tiene los ojos azules.|She has blue eyes.|R:From Latin oculus.|-
b|gafas graduadas|las|prescription glasses|Necesito gafas graduadas.|I need prescription glasses.|T:graduadas = with a prescription.|-
b|lentillas|las|contact lenses|Llevo lentillas.|I wear contact lenses.|R:A small lente (lens).|-
b|óptica|la|optician's|Voy a la óptica.|I'm going to the optician's.|R:The same as English "optics".
b|dolor de muelas|el|toothache|Tengo dolor de muelas.|I have toothache.|T:muela = molar tooth.|dolores de muelas
b|picadura|la|bite; sting (insect)|Una picadura de mosquito.|A mosquito bite.|R:From picar (to sting).
b|quemadura|la|burn; sunburn|Tengo una quemadura del sol.|I have sunburn.|R:From quemar (to burn).
b|torcerse||to twist; to sprain|Me torcí el tobillo.|I sprained my ankle.|R:From Latin torquere, as in English "torque" and "torture". Stem change: me tuerzo.
b|romperse||to break (a bone)|Se rompió la pierna esquiando.|He broke his leg skiing.|R:From Latin rumpere.
b|cuidarse||to look after yourself|¡Cuídate mucho!|Take good care of yourself!|R:From cuidar (to look after).
b|sentirse mal||to feel unwell|Me siento mal.|I feel unwell.|T:sentirse bien = to feel well.
b|tener tos||to have a cough|Tengo tos desde ayer.|I've had a cough since yesterday.|T:tener + symptom: tener fiebre, tener tos.
k|ponerse nervioso||to get nervous|Me pongo nerviosa en los exámenes.|I get nervous in exams.|T:ponerse + adjective = to get (a feeling).
k|estar de buen humor||to be in a good mood|Hoy estoy de buen humor.|Today I'm in a good mood.|R:humor from Latin humor, as in English "humour".
k|estar de mal humor||to be in a bad mood|Mi jefe está de mal humor.|My boss is in a bad mood.|T:mal = bad.
k|tener ganas||to look forward to; to feel like|Tengo ganas de verte.|I'm looking forward to seeing you.|T:tener ganas de + infinitive.
k|echar de menos a||to miss (a person)|Echo de menos a mi familia.|I miss my family.|T:Use a before a person: echo de menos a Ana.
k|me da pena||I feel sorry; it makes me sad|Me da pena el perro.|I feel sorry for the dog.|T:dar pena = to make sad.
k|qué ilusión||how exciting|¡Vienes a verme! ¡Qué ilusión!|You're coming to see me! How exciting!|T:False friend: ilusión usually means excitement or hope, not illusion.
k|ilusión|la|excitement; hope|Tengo mucha ilusión por el viaje.|I'm really excited about the trip.|T:hacer ilusión = to excite: me hace ilusión.|ilusiones
k|enfado|el|anger|Se le pasó el enfado.|His anger passed.|T:From enfadarse (to get angry).
k|carácter|el|character; personality|Tiene buen carácter.|She's good-natured.|R:The same as English "character". Plural: caracteres.|caracteres
k|personalidad|la|personality|Tiene mucha personalidad.|She has a strong personality.|R:The same as English "personality".|personalidades
o|club|el|club|Un club de lectura.|A book club.|R:From English "club".|clubes
o|socio|el|member (of a club)|Soy socia del gimnasio.|I'm a member of the gym.|R:From Latin socius (companion), as in English "social".
o|carrera|la|race (running)|Corro una carrera de diez kilómetros.|I'm running a ten-kilometre race.|T:carrera also means a university degree.
o|maratón|el|marathon|Corrí el maratón de Valencia.|I ran the Valencia marathon.|R:From Marathon in Greece.|maratones
o|bicicleta de montaña|la|mountain bike|Salgo con la bicicleta de montaña.|I go out on my mountain bike.|T:bicicleta + de montaña.|bicicletas de montaña
o|parque de atracciones|el|amusement park|Los niños quieren ir al parque de atracciones.|The children want to go to the amusement park.|T:atracciones = rides.|parques de atracciones
o|zoo|el|zoo|Vamos al zoo con los niños.|We're going to the zoo with the children.|R:From English "zoo".|zoos
o|acuario|el|aquarium|El acuario de Valencia es enorme.|Valencia's aquarium is huge.|R:From Latin aqua (water).
o|espectáculo|el|show|Un espectáculo de magia.|A magic show.|R:From Latin spectaculum, as in English "spectacle".
o|cartelera|la|listings (films, shows)|Mira la cartelera del cine.|Check the cinema listings.|R:From cartel (poster).
o|butaca|la|seat (cinema, theatre); armchair|Dos butacas en la fila cinco.|Two seats in row five.|T:In a theatre, a seat is una butaca.
o|fila|la|row; line|Nos sentamos en la primera fila.|We sit in the front row.|R:From Latin filum (thread), as in English "file" (a row).
o|aplaudir||to applaud; to clap|El público aplaude.|The audience applauds.|R:The same as English "applaud".
o|grupo de música|el|band|Mi grupo de música favorito.|My favourite band.|T:Also: una banda.|grupos de música
o|instrumento|el|instrument|¿Tocas algún instrumento?|Do you play an instrument?|R:The same as English "instrument".
o|piano|el|piano|Toco el piano desde niña.|I've played the piano since I was a child.|R:From Italian pianoforte (soft-loud).
o|violín|el|violin|Mi hijo aprende violín.|My son is learning the violin.|R:From Italian violino.|violines
z|¡Que te diviertas!||Have fun!|Vas al concierto? ¡Que te diviertas!|You're going to the concert? Have fun!|T:Que + subjunctive is a wish: ¡Que te vaya bien!
z|¡Que te vaya bien!||All the best!; Good luck!|Adiós, ¡que te vaya bien!|Bye, all the best!|T:A warm way to say goodbye.
z|¡Que te mejores!||Get well soon!|Estás enfermo? ¡Que te mejores!|You're ill? Get well soon!|R:mejorar from mejor (better).
z|¡Buen provecho!||Enjoy your meal!|¡Buen provecho a todos!|Enjoy your meal, everyone!|R:provecho from Latin profectus, as in English "profit".
z|¡Buen viaje!||Have a good trip!|Mañana te vas a Cuba. ¡Buen viaje!|You're off to Cuba tomorrow. Have a good trip!|T:viaje = trip.
z|¿Te importa…?||Do you mind…?|¿Te importa cerrar la ventana?|Do you mind closing the window?|T:importar works like gustar.
z|¿Me dejas…?||Can I borrow…?|¿Me dejas tu boli?|Can I borrow your pen?|T:Literally "will you leave me…?".
z|¿Qué te parece?||What do you think?|Vamos a la playa. ¿Qué te parece?|Let's go to the beach. What do you think?|T:parecer = to seem.
z|me parece bien||that's fine by me|¿A las ocho? Me parece bien.|At eight? That's fine by me.|T:Literally "it seems good to me".
z|ni idea||no idea|¿Dónde está Juan? Ni idea.|Where's Juan? No idea.|T:ni = not even.
z|lo que sea||whatever|Pide lo que sea.|Order whatever you like.|T:sea is a form of ser.
z|da igual||it doesn't matter|No pasa nada, da igual.|It's fine, it doesn't matter.|T:Literally "it gives equal".
z|¡Qué suerte!||How lucky!|¡Te ha tocado la lotería! ¡Qué suerte!|You've won the lottery! How lucky!|R:suerte from Latin sors (lot, fate).
z|¡Qué lástima!||What a pity!|No puedes venir, ¡qué lástima!|You can't come, what a pity!|T:Synonym: ¡qué pena!
z|¡Menos mal!||Thank goodness!|¡Menos mal que has llegado!|Thank goodness you're here!|T:Literally "less bad".
z|¡No me digas!||No way!; You don't say!|¿Se casan? ¡No me digas!|They're getting married? No way!|T:Literally "don't tell me!".
z|¡Ánimo!||Cheer up!; Go for it!|¡Ánimo con el examen!|Good luck with the exam!|R:From Latin animus (spirit), as in English "animated".
z|¡Por supuesto!||Of course!|¿Puedo pasar? ¡Por supuesto!|May I come in? Of course!|T:A firm, polite yes.
z|en serio||seriously; really|¿En serio? No lo sabía.|Really? I didn't know.|T:¿En serio? = Really?
z|sin duda||without a doubt|Es, sin duda, la mejor paella.|It's without a doubt the best paella.|R:duda from Latin dubitare, as in English "doubt".
i|aconsejar||to advise|Te puedo aconsejar un buen libro.|I can recommend you a good book.|R:From consejo (advice), as in English "counsel".
i|actitud|la|attitude|Me gusta tu actitud positiva.|I like your positive attitude.|R:Same origin as English "attitude".
i|adecuado||suitable; appropriate|Este no es el momento adecuado.|This isn't the right moment.|R:From Latin adaequatus (made equal), as in English "adequate".
i|alcanzar||to reach; to achieve|Queremos alcanzar un acuerdo.|We want to reach an agreement.|T:Also to reach with your hand: no alcanzo = I can't reach.
i|ambiente|el|atmosphere; environment|El bar tiene muy buen ambiente.|The bar has a very good atmosphere.|R:From Latin ambiens (going around), as in English "ambient". El medio ambiente = the environment.
i|animar||to encourage; to cheer up|Voy a animar a mi amiga.|I'm going to cheer up my friend.|R:From Latin animus (spirit), as in English "animate".
i|arrepentirse||to regret|Nadie va a arrepentirse.|Nobody is going to regret it.|R:From Latin paenitere (to regret), as in English "repent". Stem change: me arrepiento.
i|asunto|el|matter; subject (of an email)|Es un asunto importante.|It's an important matter.|T:Asunto is the word at the top of every email in Spanish.
i|atreverse||to dare|Hay que atreverse a hablar.|You have to dare to speak.|T:Always with a: no me atrevo a preguntar = I don't dare to ask.
i|averiguar||to find out|Tengo que averiguar la verdad.|I have to find out the truth.|R:From Latin verificare (to make true), like English "verify".
i|capaz||capable; able|Eres capaz de hacerlo.|You are capable of doing it.|R:From Latin capax, as in English "capable". Plural: capaces.
i|comportamiento|el|behaviour|Su comportamiento fue extraño.|His behaviour was strange.|R:From comportarse (to behave), as in the English word "comportment".
i|comportarse||to behave|Los niños saben comportarse.|The children know how to behave.|R:From Latin comportare (to carry together): how you carry yourself.
i|comprobar||to check; to verify|Voy a comprobar la dirección.|I'm going to check the address.|R:con + probar (to test), as in English "prove". Stem change: compruebo.
i|conocimiento|el|knowledge|Tiene un gran conocimiento del tema.|She has great knowledge of the subject.|R:From conocer (to know), as in English "cognition".
i|consecuencia|la|consequence|Es la consecuencia de tu decisión.|It's the consequence of your decision.|R:From Latin consequentia (what follows), as in English "consequence".
i|convencer||to convince|No me vas a convencer.|You're not going to convince me.|R:From Latin convincere (to conquer completely): vencer = to defeat. Yo convenzo.
i|culpa|la|fault; blame|No es culpa tuya.|It's not your fault.|R:From Latin culpa (fault), as in English "culprit" and "culpable".
i|culpable||guilty|No me siento culpable.|I don't feel guilty.|R:From culpa (fault), the same word as English "culpable".
i|demostrar||to show; to prove|Quiero demostrar que es posible.|I want to prove that it's possible.|R:From Latin demonstrare, as in English "demonstrate". Stem change: demuestro.
i|describir||to describe|¿Puedes describir la foto?|Can you describe the photo?|R:From Latin describere (to write down), as in English "describe".
i|desear||to wish; to want|Te quiero desear mucha suerte.|I want to wish you lots of luck.|T:In shops you hear ¿Qué desea? = What would you like?
i|deseo|el|wish; desire|Pide un deseo y apaga las velas.|Make a wish and blow out the candles.|T:Pedir un deseo = to make a wish.
i|destacar||to stand out; to highlight|Quiero destacar una idea.|I want to highlight one idea.|T:Two uses: destacar algo (to highlight) and destacar por algo (to stand out for something).
i|desventaja|la|disadvantage|El precio es una desventaja.|The price is a disadvantage.|R:des (dis-) + ventaja (advantage).
i|disculpa|la|apology; excuse|Te debo una disculpa.|I owe you an apology.|R:dis + culpa (fault): taking the fault away. ¡Disculpa! = Excuse me!
i|distinguir||to distinguish; to tell apart|No puedo distinguir los colores.|I can't tell the colours apart.|R:From Latin distinguere, as in English "distinguish". Yo distingo.
i|duda|la|doubt; question|Tengo una duda sobre el ejercicio.|I have a question about the exercise.|R:From Latin dubitare (to doubt), as in English "doubt" and "dubious".
i|dudar||to doubt; to hesitate|No hay que dudar tanto.|There's no need to hesitate so much.|R:From Latin dubitare, as in English "dubious". Dudo que + subjunctive.
i|enfrentarse||to face; to confront|Hay que enfrentarse a los problemas.|You have to face your problems.|R:From frente (front, forehead), as in English "confront". With a or con.
i|engañar||to deceive; to cheat|No me vas a engañar otra vez.|You're not going to deceive me again.|T:Las apariencias engañan = appearances are deceptive.
i|envidia|la|envy|¡Qué envidia me das!|I'm so jealous of you!|R:From Latin invidia, as in English "envy" and "invidious".
i|esfuerzo|el|effort|Aprender un idioma es un esfuerzo.|Learning a language is an effort.|R:From fuerza (strength), as in English "effort" and "force".
i|exigente||demanding|Mi profesora es muy exigente.|My teacher is very demanding.|R:From exigir (to demand), as in English "exigent".
i|exigir||to demand; to require|El cliente puede exigir una factura.|The customer can demand an invoice.|R:From Latin exigere, as in English "exigency". Yo exijo.
i|falta|la|lack; mistake|Es una falta de respeto.|It's a lack of respect.|T:Hace falta = is needed: hace falta más tiempo.
i|fracasar||to fail|El plan no puede fracasar.|The plan can't fail.|R:Same family as fracaso (failure), like English "fracas". For exams it's suspender.
i|habilidad|la|skill; ability|Tiene habilidad para los idiomas.|She has a talent for languages.|R:From Latin habilitas, as in English "ability".
i|hecho|el|fact|Es un hecho que todos conocen.|It's a fact that everyone knows.|R:From hacer (to do): a thing done, as Latin factum gives English "fact". De hecho = in fact.
i|impedir||to prevent; to stop|La lluvia va a impedir el partido.|The rain is going to prevent the match.|R:From Latin impedire (to shackle the feet), as in English "impede". Stem change: impido.
i|imprescindible||essential; indispensable|El agua es imprescindible.|Water is essential.|R:im (not) + prescindir (to do without): what you can't do without.
i|incapaz||incapable; unable|Es incapaz de mentir.|He is incapable of lying.|R:in (not) + capaz (capable). Plural: incapaces.
i|influencia|la|influence|Tiene mucha influencia en su hijo.|She has a lot of influence on her son.|R:From Latin influere (to flow in), as in English "influence".
i|influir||to influence|El sueño puede influir en la memoria.|Sleep can influence memory.|R:From Latin influere (to flow in). With en. Yo influyo.
i|injusto||unfair|¡Eso es injusto!|That's unfair!|R:in (not) + justo (fair), as in English "unjust".
i|intento|el|attempt; try|Lo consiguió en el primer intento.|He managed it at the first attempt.|R:From intentar (to try), as in English "intent".
i|juventud|la|youth; young people|En mi juventud viajé mucho.|In my youth I travelled a lot.|R:From joven (young), Latin iuventus, as in English "juvenile".
i|justo||fair; just|No es justo para los demás.|It isn't fair to the others.|R:From Latin iustus, as in English "just". Justo ahora = right now.
i|logro|el|achievement|Terminar la carrera fue un gran logro.|Finishing the degree was a great achievement.|R:From lograr (to achieve), as in English "lucre" (gain).
i|lograr||to achieve; to manage (to)|Quiero lograr mis metas.|I want to achieve my goals.|R:From Latin lucrari (to gain), as in English "lucrative". Logré abrirlo = I managed to open it.
i|madurez|la|maturity|Actuó con mucha madurez.|She acted with great maturity.|R:From maduro (ripe, mature), as in English "maturity".
i|merecer||to deserve|Debes merecer el premio.|You must deserve the prize.|R:From Latin merere (to deserve), as in English "merit". Yo merezco.
i|meta|la|goal; finish line|Mi meta es hablar bien español.|My goal is to speak Spanish well.|R:From Latin meta, the turning post in a Roman racecourse.
i|objetivo|el|objective; aim|Nuestro objetivo es ayudar.|Our aim is to help.|R:Same origin as English "objective".
i|opinar||to think; to give an opinion|Todos pueden opinar.|Everyone can give their opinion.|R:From Latin opinari, as in English "opine" and "opinion". ¿Qué opinas? = What do you think?
i|paciencia|la|patience|Hay que tener paciencia.|You have to be patient.|R:From Latin patientia, as in English "patience".
i|pertenecer||to belong|Quiero pertenecer a este grupo.|I want to belong to this group.|R:From Latin pertinere, as in English "pertain". With a. Yo pertenezco.
i|pesimista||pessimistic|No seas tan pesimista.|Don't be so pessimistic.|R:From Latin pessimus (worst), as in English "pessimist". Same form for men and women.
i|preocupación|la|worry; concern|El trabajo es mi mayor preocupación.|Work is my biggest worry.|R:From preocupar (to worry), as in English "preoccupation".
i|realidad|la|reality|En realidad, no lo sé.|Actually, I don't know.|R:From real, as in English "reality". En realidad = actually.
i|reconocer||to recognise; to admit|Tengo que reconocer mi error.|I have to admit my mistake.|R:re + conocer (to know), as in English "recognise". Yo reconozco.
i|rechazar||to reject; to turn down|No puedo rechazar esta oferta.|I can't turn down this offer.|R:From Old French rechacier (to drive back), as in English "chase".
i|rendirse||to give up; to surrender|No hay que rendirse nunca.|You should never give up.|R:From Latin reddere (to give back), as in English "surrender". Stem change: me rindo.
i|respetar||to respect|Debes respetar las normas.|You must respect the rules.|R:From Latin respectare (to look back at), as in English "respect".
i|respeto|el|respect|Trata a todos con respeto.|He treats everyone with respect.|R:From Latin respectus, as in English "respect". No c in Spanish!
i|resumen|el|summary|Escribe un resumen del texto.|Write a summary of the text.|R:From resumir (to sum up). False friend: a résumé (CV) is a currículum.|resúmenes
i|resumir||to summarise|¿Puedes resumir la historia?|Can you summarise the story?|R:From Latin resumere (to take up again). False friend: "to resume" is reanudar.
i|sentido|el|sense; meaning|Eso no tiene sentido.|That doesn't make sense.|R:From sentir (to feel), as in English "sense". Tener sentido = to make sense.
i|sinceridad|la|honesty; sincerity|Gracias por tu sinceridad.|Thank you for your honesty.|R:From Latin sinceritas, as in English "sincerity".
i|sino||but (rather)|No es rojo, sino azul.|It isn't red, but blue.|T:Use sino after a negative to correct it: no A, sino B.
i|soledad|la|loneliness; solitude|A veces me gusta la soledad.|Sometimes I like solitude.|R:From solo (alone), Latin solitas, as in English "solitude".
i|superar||to overcome; to get over|Logró superar su miedo.|He managed to overcome his fear.|R:From Latin superare (to go above), from super (above), as in English "super".
i|suponer||to suppose; to assume|Es fácil suponer la respuesta.|It's easy to guess the answer.|R:sub + poner (to put), as in English "suppose". Yo supongo.
i|tolerante||tolerant|Es una persona muy tolerante.|She's a very tolerant person.|R:From Latin tolerare (to bear), as in English "tolerant".
i|valor|el|value; courage|Este anillo tiene mucho valor.|This ring has great value.|R:From valer (to be worth), as in English "value" and "valour".
i|ventaja|la|advantage|Vivir en el centro es una ventaja.|Living in the centre is an advantage.|R:From French avantage, as in English "advantage".
i|quizá||maybe; perhaps|Quizá vaya mañana.|Maybe I'll go tomorrow.|T:Quizá and quizás are the same. The subjunctive often follows.
i|por lo tanto||therefore; so|Está cerrado; por lo tanto, volvemos mañana.|It's closed; therefore we'll come back tomorrow.|T:A more formal así que.
j|ascenso|el|promotion (at work)|Le dieron un ascenso.|They gave her a promotion.|R:From ascender (to go up), as in English "ascent".
j|carné|el|card; licence|He perdido el carné de conducir.|I've lost my driving licence.|R:From French carnet (small notebook). El carné de identidad = the ID card.
j|contaminar||to pollute|Los coches van a contaminar menos.|Cars are going to pollute less.|R:From Latin contaminare, as in English "contaminate".
j|crecimiento|el|growth|El crecimiento de la ciudad es rápido.|The growth of the city is fast.|R:From crecer (to grow), as in English "crescent".
j|dañar||to damage|El sol puede dañar la piel.|The sun can damage your skin.|R:From Latin damnare, the source of English "damn".
j|daño|el|damage; harm|La tormenta causó mucho daño.|The storm caused a lot of damage.|R:From Latin damnum, as in English "damage". Hacer daño = to hurt.
j|despido|el|dismissal; redundancy|Su despido fue una sorpresa.|His dismissal was a surprise.|R:From despedir (to dismiss). La despedida is a farewell.
j|dirigir||to manage; to direct|Ella va a dirigir el proyecto.|She's going to manage the project.|R:From Latin dirigere, as in English "direct". Yo dirijo.
j|disminuir||to decrease; to reduce|El ruido va a disminuir.|The noise is going to decrease.|R:From Latin deminuere, as in English "diminish". Opposite: aumentar.
j|fijo||fixed; permanent|Tengo un contrato fijo.|I have a permanent contract.|R:From Latin fixus, as in English "fixed".
j|formación|la|training; education|La empresa ofrece formación gratuita.|The company offers free training.|R:From formar, as in English "formation". Formación profesional = vocational training.
j|incluir||to include|El precio debe incluir el desayuno.|The price must include breakfast.|R:From Latin includere (to shut in), as in English "include". Yo incluyo.
j|jubilación|la|retirement; pension|Mi padre espera la jubilación.|My father is waiting for retirement.|R:From Latin iubilare (to shout with joy), as in English "jubilation".
j|jubilarse||to retire|Quiere jubilarse a los sesenta.|She wants to retire at sixty.|R:From Latin iubilare (to shout with joy), as in English "jubilant".
j|límite|el|limit|El límite de velocidad es de 50.|The speed limit is 50.|R:From Latin limes, limitis (boundary), as in English "limit".
j|mayoría|la|majority; most|La mayoría de la gente está de acuerdo.|Most people agree.|R:From mayor (greater), as in English "majority".
j|medida|la|measure; measurement|Es una medida necesaria.|It's a necessary measure.|R:From medir (to measure). A medida = made to measure.
j|mejora|la|improvement|Hay una clara mejora.|There is a clear improvement.|R:From mejorar (to improve), from mejor (better).
j|minoría|la|minority|Es solo una minoría.|It's only a minority.|R:From menor (smaller), as in English "minority".
j|plantilla|la|staff; template|La plantilla es de veinte personas.|The staff is made up of twenty people.|T:In an office it's the staff; on a computer, a template.
j|presión|la|pressure|Trabaja bien bajo presión.|He works well under pressure.|R:From Latin pressio, as in English "pressure".
j|realizar||to carry out; to do|Van a realizar una encuesta.|They're going to carry out a survey.|T:False friend: "to realise" is darse cuenta de.
j|reclamar||to complain (formally); to claim|Puede reclamar en la oficina.|You can complain at the office.|R:From Latin reclamare (to cry out against), as in English "reclaim".
j|reducción|la|reduction|Piden una reducción de precios.|They're asking for a price reduction.|R:From reducir (to reduce), as in English "reduction".
j|requisito|el|requirement|El carné es un requisito.|A licence is a requirement.|R:From Latin requisitum, as in English "requisite".
j|residuos|los|waste|Separamos los residuos en casa.|We separate our waste at home.|R:From Latin residuum (what stays behind), as in English "residue".|-
j|responsabilidad|la|responsibility|Es una gran responsabilidad.|It's a big responsibility.|R:From responsable, as in English "responsibility".
j|riesgo|el|risk|No quiero correr ese riesgo.|I don't want to take that risk.|T:Correr un riesgo = to take a risk, literally "to run a risk".
j|salario|el|salary; wage|El salario mínimo ha subido.|The minimum wage has gone up.|R:From Latin salarium, from sal (salt), as in English "salary".
j|sostenible||sustainable|Buscamos un turismo más sostenible.|We're looking for more sustainable tourism.|R:From sostener (to sustain, hold up).
j|suficiente||enough; sufficient|No hay suficiente tiempo.|There isn't enough time.|R:From Latin sufficere, as in English "sufficient".
j|sustituir||to replace; to substitute|Voy a sustituir a mi jefa.|I'm going to stand in for my boss.|R:From Latin substituere, as in English "substitute". Yo sustituyo.
j|tarifa|la|rate; fare|¿Hay una tarifa para estudiantes?|Is there a student fare?|R:From Arabic ta'rifa (notification), as in English "tariff".
j|temporal||temporary|Es un trabajo temporal.|It's a temporary job.|R:From Latin tempus (time), as in English "temporary". Un temporal is a storm.
j|tendencia|la|trend; tendency|Es una tendencia nueva.|It's a new trend.|R:From tender (to tend), as in English "tendency".
j|tratar||to treat; to deal with|Hay que tratar bien a los clientes.|You have to treat customers well.|T:Tratar de + infinitive = to try to. ¿De qué trata? = What is it about?
j|trasladarse||to move; to relocate|La empresa va a trasladarse a Sevilla.|The company is going to relocate to Seville.|R:From Latin translatus (carried across), as in English "translate".
j|traslado|el|transfer; move|Pidió un traslado a otra oficina.|She asked for a transfer to another office.|R:From trasladar (to move), from Latin translatus (carried across).
`;
