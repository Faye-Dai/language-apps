/* Woordjes vocabulary. One word per line:
   deck|dutch|article (de/het/blank)|english (alternatives split by ;)|Dutch example|English example|hook
   Hook prefix R: = word root / related word, T: = memory trick. */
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
  {id:"q", name:"City & services"},
  {id:"z", name:"Everyday phrases"},
  {id:"y", name:"Work & money"},
  {id:"r", name:"Society & news"},
  {id:"d", name:"Everyday nouns"},
  {id:"i", name:"B1: ideas & opinions"},
  {id:"j", name:"B1: work & society"}
];
window.WORDS_RAW = `
g|hallo||hello|Hallo, hoe gaat het?|Hello, how are you?|R:The same word as English "hello".
g|dag||hi; bye|Dag! Tot morgen.|Bye! See you tomorrow.|R:Short for "goedendag" (good day), so it works for both hello and goodbye.
g|goedemorgen||good morning|Goedemorgen, hoe gaat het?|Good morning, how are you?|R:goede (good) + morgen (morning), like German "Guten Morgen".
g|goedenavond||good evening|Goedenavond, welkom!|Good evening, welcome!|R:goede (good) + avond (evening). Avond shares its root with English "eve" and "evening".
g|welterusten||good night; sleep well|Welterusten, tot morgen.|Sleep well, see you tomorrow.|R:wel te rusten = "well to rest". Rusten is English "rest".
g|doei||bye|Doei, tot straks!|Bye, see you later!|T:The casual, friendly goodbye. You'll often hear it doubled: "doei doei!"
g|dank je wel||thank you|Dank je wel voor de hulp.|Thank you for the help.|R:dank (thanks) + je (you) + wel (indeed). German "danke"; d often matches English th (dank/thank).
g|alsjeblieft||please; here you go|Een koffie, alsjeblieft.|A coffee, please.|R:als het je belieft = "if it pleases you", the same idea as French "s'il te plaît".
g|ja||yes|Ja, dat klopt.|Yes, that's right.|R:As in German "ja". English "yea" and "yeah" are relatives.
g|nee||no|Nee, dank je.|No, thank you.|R:Related to English "nay".
g|graag||gladly; with pleasure|Wil je thee? Ja, graag!|Would you like tea? Yes, please!|T:Add graag to a verb to say you like doing it: "Ik zwem graag" = I like swimming.
g|sorry||sorry|Sorry, ik ben te laat.|Sorry, I'm late.|R:Borrowed straight from English.
g|pardon||excuse me; pardon|Pardon, waar is het station?|Excuse me, where is the station?|R:From French "pardon".
g|meneer|de|sir; Mr|Goedemiddag, meneer Jansen.|Good afternoon, Mr Jansen.|R:From "mijnheer" = my lord, just like French "monsieur" (my lord).
g|mevrouw|de|madam; Mrs; Ms|Dag mevrouw, kan ik u helpen?|Hello madam, can I help you?|R:mijn (my) + vrouw (lady). Vrouw is German "Frau".
g|naam|de|name|Wat is jouw naam?|What is your name?|R:Same root as English "name" and German "Name".
g|vriend|de|friend|Hij is mijn beste vriend.|He is my best friend.|R:Cognate of English "friend" and German "Freund".
g|vriendin|de|female friend; girlfriend|Mijn vriendin woont in Delft.|My girlfriend lives in Delft.|R:vriend + -in, the feminine ending, as in German "Freundin".
g|welkom||welcome|Welkom in Nederland!|Welcome to the Netherlands!|R:The same as English "welcome".
g|hoe||how|Hoe heet je?|What's your name? (lit. how are you called?)|R:Related to English "how".
g|wat||what|Wat doe je vanavond?|What are you doing tonight?|R:English "what", German "was".
g|waar||where|Waar woon je?|Where do you live?|T:English wh- words start with w in Dutch: where = waar, what = wat, who = wie.
g|wie||who|Wie is dat?|Who is that?|T:Looks like English "we", but means "who" (German "wer").
g|waarom||why|Waarom lach je?|Why are you laughing?|R:waar (where/what) + om (for): literally "for what".
g|wanneer||when|Wanneer begint de les?|When does the lesson start?|R:Related to English "when" and German "wann".
g|misschien||maybe; perhaps|Misschien kom ik morgen.|Maybe I'll come tomorrow.|R:From an old phrase "mag geschien" = "it may happen".
g|ook||also; too|Ik ook!|Me too!|R:Like German "auch".
g|niet||not|Ik weet het niet.|I don't know.|R:From "ni wiht" = "not a thing", the same way English got "not" (naught).
n|één||one|Ik heb één broer.|I have one brother.|T:Written "één" with accents for the number, so you can tell it apart from "een" (a, an).
n|twee||two|Ik heb twee katten.|I have two cats.|R:English "two"; Dutch tw- often matches English tw-.
n|drie||three|Het is drie uur.|It is three o'clock.|R:English "three", German "drei". Dutch d often matches English th.
n|vier||four|Wij zijn met z'n vieren.|There are four of us.|R:The same as German "vier"; English "four".
n|vijf||five|Ik werk vijf dagen per week.|I work five days a week.|T:Dutch ij often matches English i: vijf/five, wijn/wine, mijn/mine.
n|zes||six|De trein vertrekt om zes uur.|The train leaves at six o'clock.|R:German "sechs". Dutch z at the start often matches English s (zee/sea, zon/sun).
n|zeven||seven|Een week heeft zeven dagen.|A week has seven days.|T:z for s again: zeven/seven.
n|acht||eight|Ik slaap acht uur.|I sleep eight hours.|R:The same as German "acht"; English "eight".
n|negen||nine|Mijn zoon is negen jaar.|My son is nine years old.|R:German "neun", English "nine".
n|tien||ten|Ik tel tot tien.|I count to ten.|R:English "ten", German "zehn".
n|twintig||twenty|Zij is twintig jaar oud.|She is twenty years old.|T:-tig = English -ty: twintig (20), dertig (30), veertig (40).
n|honderd||hundred; one hundred|Het kost honderd euro.|It costs a hundred euros.|R:English "hundred".
n|duizend||thousand|Duizend keer dank!|A thousand thanks!|R:English "thousand", German "Tausend".
n|dag|de|day|Fijne dag!|Have a nice day!|R:English "day", German "Tag".
n|week|de|week|Volgende week ga ik op vakantie.|Next week I'm going on holiday.|R:The same as English "week".
n|maand|de|month|Over een maand verhuis ik.|In a month I'm moving.|R:Related to maan (moon), just as English "month" comes from "moon".
n|jaar|het|year|Gelukkig nieuwjaar!|Happy New Year!|R:English "year", German "Jahr".
n|vandaag||today|Vandaag is het mooi weer.|Today the weather is nice.|R:van (of) + daag (day): "of the day".
n|morgen||tomorrow; morning|Tot morgen!|See you tomorrow!|R:Like old English "morrow" (as in "good morrow"). Morgen means both morning and tomorrow.
n|gisteren||yesterday|Gisteren was ik ziek.|Yesterday I was ill.|R:Same root as English "yester-day", German "gestern".
n|nu||now|Ik moet nu gaan.|I have to go now.|R:English "now".
n|straks||later; soon|Tot straks!|See you later!|T:"Tot straks" = see you later today. For another day say "tot ziens".
n|altijd||always|Hij is altijd op tijd.|He is always on time.|R:al (all) + tijd (time) = "all time".
n|nooit||never|Ik drink nooit koffie.|I never drink coffee.|R:ne (not) + ooit (ever) = "not ever".
n|soms||sometimes|Soms fiets ik naar mijn werk.|Sometimes I cycle to work.|R:From an old word som (some, certain) + -s. Related to English "some".
n|uur|het|hour; o'clock|Het is vier uur.|It is four o'clock.|R:From Latin "hora", like English "hour". German "Uhr".
n|minuut|de|minute|Wacht een minuut.|Wait a minute.|R:Same Latin root as English "minute".
n|maandag|de|Monday|Op maandag heb ik les.|On Monday I have class.|R:maan (moon) + dag, exactly like English "Mon-day".
n|woensdag|de|Wednesday|Woensdag ga ik zwemmen.|On Wednesday I go swimming.|R:Woden's (Wodan's) day, just like English "Wednesday".
n|zaterdag|de|Saturday|Zaterdag is de markt.|The market is on Saturday.|R:Saturn's day, like English "Saturday".
n|zondag|de|Sunday|Op zondag slaap ik uit.|On Sunday I sleep in.|R:zon (sun) + dag (day).
n|klok|de|clock|De klok is stil blijven staan.|The clock has stopped.|R:English "clock".
f|brood|het|bread|Ik eet brood met kaas.|I eat bread with cheese.|R:English "bread", German "Brot".
f|kaas|de|cheese|Goudse kaas is beroemd.|Gouda cheese is famous.|R:From Latin "caseus", like English "cheese" and German "Käse".
f|melk|de|milk|Wil je melk in je koffie?|Do you want milk in your coffee?|R:English "milk", German "Milch".
f|water|het|water|Een glas water, alsjeblieft.|A glass of water, please.|R:The same as English.
f|koffie|de|coffee|Zullen we koffie drinken?|Shall we have coffee?|R:Like English "coffee".
f|thee|de|tea|Ik drink thee zonder suiker.|I drink tea without sugar.|R:Like English "tea"; Dutch traders brought the word "tee/thee" to Europe.
f|bier|het|beer|Twee bier, alsjeblieft.|Two beers, please.|R:English "beer", German "Bier".
f|wijn|de|wine|Rode of witte wijn?|Red or white wine?|T:ij matches English i again: wijn/wine.
f|appel|de|apple|Ik eet elke dag een appel.|I eat an apple every day.|R:English "apple", German "Apfel".
f|peer|de|pear|Deze peer is zacht.|This pear is soft.|R:English "pear".
f|banaan|de|banana|De banaan is geel.|The banana is yellow.|R:English "banana".
f|aardappel|de|potato|Wij eten aardappels met groente.|We eat potatoes with vegetables.|R:aarde (earth) + appel (apple) = "earth apple", like French "pomme de terre".
f|groente|de|vegetables|Groente is gezond.|Vegetables are healthy.|R:From groen (green).
f|vlees|het|meat|Ik eet geen vlees.|I don't eat meat.|R:English "flesh", German "Fleisch".
f|vis|de|fish|Op vrijdag eten we vis.|On Friday we eat fish.|T:Dutch v often matches English f: vis/fish, vader/father, voet/foot.
f|kip|de|chicken|Kip met rijst is lekker.|Chicken with rice is tasty.|T:Kip is both the bird and the meat: kippensoep = chicken soup.
f|ei|het|egg|Ik eet een gekookt ei.|I eat a boiled egg.|R:German "Ei". The plural is irregular: eieren.
f|boter|de|butter|Brood met boter.|Bread with butter.|R:English "butter".
f|suiker|de|sugar|Zonder suiker, alsjeblieft.|Without sugar, please.|R:Like French "sucre" and German "Zucker".
f|zout|het|salt|Kun je het zout geven?|Can you pass the salt?|T:Dutch ou often matches English al/ol: zout/salt, oud/old, koud/cold.
f|peper|de|pepper|Peper en zout.|Pepper and salt.|R:English "pepper".
f|soep|de|soup|De soep is te heet.|The soup is too hot.|R:English "soup", French "soupe".
f|rijst|de|rice|Wij koken rijst.|We are cooking rice.|R:English "rice", German "Reis".
f|taart|de|cake; pie|Wie wil er taart?|Who wants cake?|R:Related to English "tart".
f|koekje|het|biscuit; cookie|Neem een koekje bij de thee.|Have a biscuit with your tea.|R:English "cookie" comes from Dutch "koekje" = little cake.
f|ontbijt|het|breakfast|Het ontbijt is om acht uur.|Breakfast is at eight.|R:Comes from bijten (to bite): the first bite of the day.
f|lunch|de|lunch|Wij hebben lunch om twaalf uur.|We have lunch at twelve.|R:Borrowed from English.
f|avondeten|het|dinner|Wat eten we als avondeten?|What are we having for dinner?|R:avond (evening) + eten (food) = evening food.
f|eten||to eat; food|Wij eten om zes uur.|We eat at six.|R:English "eat", German "essen".
f|drinken||to drink|Ik drink veel water.|I drink a lot of water.|R:English "drink".
f|lekker||tasty; delicious|Dit is heel lekker!|This is very tasty!|T:Dutch people use lekker for anything pleasant: food, weather, a good sleep.
f|honger|de|hunger|Ik heb honger.|I'm hungry.|R:English "hunger". Dutch says "I have hunger".
f|dorst|de|thirst|Ik heb dorst.|I'm thirsty.|R:English "thirst" (d for th, as in dank/thank).
f|fles|de|bottle|Een fles wijn.|A bottle of wine.|R:Related to English "flask".
f|glas|het|glass|Een glas melk.|A glass of milk.|R:English "glass".
f|bord|het|plate|Leg het brood op je bord.|Put the bread on your plate.|R:English "board": plates used to be wooden boards.
f|mes|het|knife|Het mes is scherp.|The knife is sharp.|T:A knife can make a mess. Mes is "het".
f|vork|de|fork|Ik eet met mes en vork.|I eat with a knife and fork.|T:v for f again: vork/fork.
f|lepel|de|spoon|Soep eet je met een lepel.|You eat soup with a spoon.|R:Related to German "Löffel".
h|huis|het|house; home|Ons huis is klein.|Our house is small.|T:Dutch ui often matches English ou: huis/house, muis/mouse, uit/out.
h|kamer|de|room|Mijn kamer is op de eerste verdieping.|My room is on the first floor.|R:From Latin "camera" (room), like English "chamber".
h|keuken|de|kitchen|Wij eten in de keuken.|We eat in the kitchen.|R:English "kitchen", German "Küche", from Latin "coquina".
h|badkamer|de|bathroom|De badkamer is boven.|The bathroom is upstairs.|R:bad (bath) + kamer (room).
h|slaapkamer|de|bedroom|De slaapkamer heeft een groot raam.|The bedroom has a big window.|R:slaap (sleep) + kamer (room).
h|deur|de|door|Doe de deur dicht.|Close the door.|R:English "door".
h|raam|het|window|Mag het raam open?|May I open the window?|T:Raam also means frame: think of a window frame.
h|muur|de|wall|Er hangt een foto aan de muur.|There's a photo on the wall.|R:From Latin "murus" (wall), like English "mural".
h|vloer|de|floor|De vloer is van hout.|The floor is made of wood.|R:English "floor".
h|dak|het|roof|Er zit een kat op het dak.|There's a cat on the roof.|R:Same root as English "thatch" and German "Dach".
h|tafel|de|table|Het eten staat op tafel.|Dinner is on the table.|R:From Latin "tabula", like English "table".
h|stoel|de|chair|Neem een stoel.|Take a seat.|R:English "stool", German "Stuhl".
h|bed|het|bed|Ik ga naar bed.|I'm going to bed.|R:The same as English "bed".
h|bank|de|sofa; bank|Wij zitten op de bank.|We're sitting on the sofa.|R:Originally a bench: the same word gives the sofa and the bank (money-changers sat at benches).
h|kast|de|cupboard; closet|De borden staan in de kast.|The plates are in the cupboard.|T:Kast is any cupboard: boekenkast = bookcase, koelkast = fridge.
h|lamp|de|lamp|Doe de lamp aan.|Turn on the lamp.|R:The same as English "lamp".
h|sleutel|de|key|Ik ben mijn sleutel kwijt.|I've lost my key.|R:Related to sluiten (to lock), like German "Schlüssel" and "schließen".
h|trap|de|stairs; staircase|Neem de trap.|Take the stairs.|T:Not a trap! Dutch stairs are famously steep, so mind the trap.
h|tuin|de|garden|De kinderen spelen in de tuin.|The children play in the garden.|R:Same root as English "town", which first meant a fenced place.
h|spiegel|de|mirror|Kijk in de spiegel.|Look in the mirror.|R:From Latin "speculum" (mirror), German "Spiegel".
h|douche|de|shower|Ik neem een douche.|I'm taking a shower.|R:From French "douche".
h|wc|de|toilet|Waar is de wc?|Where is the toilet?|R:From English "water closet". Say it "wee-say".
h|afval|het|rubbish; waste|Het afval gaat maandag weg.|The rubbish is collected on Monday.|R:af (off) + vallen (to fall): what falls off.
h|koelkast|de|fridge|De melk staat in de koelkast.|The milk is in the fridge.|R:koel (cool) + kast (cupboard).
h|buurman|de|neighbour|Mijn buurman is aardig.|My neighbour is nice.|R:buur is the same "bour" as in English "neigh-bour"; man = man.
h|schoonmaken||to clean|Ik maak de keuken schoon.|I'm cleaning the kitchen.|R:schoon (clean) + maken (make) = "make clean". The parts split: ik maak ... schoon.
h|huur|de|rent|De huur is hoog.|The rent is high.|R:Related to English "hire".
h|straat|de|street|Ik woon in deze straat.|I live on this street.|R:Both from Latin "(via) strata", a paved road.
p|man|de|man; husband|Die man is mijn buurman.|That man is my neighbour.|R:English "man". Mijn man = my husband.
p|vrouw|de|woman; wife|Zijn vrouw werkt in Delft.|His wife works in Delft.|R:German "Frau". Mijn vrouw = my wife.
p|kind|het|child|Het kind speelt buiten.|The child is playing outside.|R:German "Kind", as in "kindergarten" (children's garden). Plural: kinderen.
p|jongen|de|boy|De jongen is tien jaar.|The boy is ten years old.|R:From jong (young).
p|meisje|het|girl|Het meisje leest een boek.|The girl is reading a book.|T:Words ending in -je (little) always take "het", even meisje.
p|vader|de|father|Mijn vader kookt.|My father is cooking.|T:v for f: vader/father.
p|moeder|de|mother|Mijn moeder heet Anna.|My mother's name is Anna.|R:English "mother", German "Mutter".
p|broer|de|brother|Mijn broer is ouder.|My brother is older.|R:Related to English "brother".
p|zus|de|sister|Ik heb een zus.|I have a sister.|R:Short for zuster, English "sister".
p|ouders|de|parents|Mijn ouders wonen in China.|My parents live in China.|R:From oud (old): the elders. Always plural, so "de".
p|opa|de|grandpa|Opa is tachtig.|Grandpa is eighty.|T:Opa and oma, short and sweet, like papa and mama.
p|oma|de|grandma|Oma bakt een taart.|Grandma is baking a cake.|T:Pairs with opa.
p|zoon|de|son|Hun zoon studeert.|Their son is studying.|T:z for s: zoon/son.
p|dochter|de|daughter|Mijn dochter is twee.|My daughter is two.|R:English "daughter", German "Tochter".
p|oom|de|uncle|Mijn oom woont in Utrecht.|My uncle lives in Utrecht.|R:Related to German "Oheim". "Uncle Sam" in Dutch is "Oom Sam".
p|tante|de|aunt|Mijn tante komt op bezoek.|My aunt is visiting.|R:From French "tante", which also gave English "aunt".
p|baby|de|baby|De baby slaapt.|The baby is sleeping.|R:Borrowed from English.
p|mens|de|person; human being|Hij is een aardig mens.|He's a kind person.|R:German "Mensch", as in Yiddish/English "a real mensch".
p|mensen|de|people|Er zijn veel mensen.|There are a lot of people.|R:Plural of mens.
p|collega|de|colleague|Mijn collega helpt me.|My colleague helps me.|R:From Latin, like English "colleague".
p|familie|de|family; relatives|Mijn familie woont ver weg.|My family lives far away.|T:familie = your wider relatives; the household you live with is your "gezin".
p|gezin|het|family (household)|Wij zijn een gezin van vier.|We're a family of four.|T:Gezin = the people under one roof: parents and kids.
p|getrouwd||married|Zij zijn tien jaar getrouwd.|They've been married for ten years.|R:From trouw (loyal, faithful), related to English "true".
p|leeftijd|de|age|Wat is je leeftijd?|What is your age?|R:leef (live) + tijd (time): your time alive.
p|liefde|de|love|Liefde is blind.|Love is blind.|R:Related to German "Liebe" and English "lief" (beloved).
b|hoofd|het|head|Ik heb pijn in mijn hoofd.|My head hurts.|R:English "head", German "Haupt".
b|haar|het|hair|Zij heeft lang haar.|She has long hair.|R:English "hair". Watch out: "haar" also means "her".
b|oog|het|eye|Ik heb iets in mijn oog.|I've got something in my eye.|R:German "Auge". Plural: ogen.
b|oor|het|ear|Mijn oor doet pijn.|My ear hurts.|R:English "ear", German "Ohr".
b|neus|de|nose|Mijn neus is verstopt.|My nose is blocked.|R:English "nose", German "Nase".
b|mond|de|mouth|Doe je mond open.|Open your mouth.|R:English "mouth", German "Mund".
b|tand|de|tooth|Ik poets mijn tanden.|I brush my teeth.|R:English "tooth" and German "Zahn"; "dental" is the Latin cousin.
b|hand|de|hand|Geef me je hand.|Give me your hand.|R:The same as English "hand".
b|arm|de|arm|Ik heb mijn arm gebroken.|I broke my arm.|R:The same as English "arm".
b|been|het|leg; bone|Mijn been doet pijn.|My leg hurts.|R:English "bone". Been means both leg and bone.
b|voet|de|foot|Ik ga te voet.|I'm going on foot.|T:v for f: voet/foot.
b|hart|het|heart|Mijn hart klopt snel.|My heart is beating fast.|R:English "heart", German "Herz".
b|buik|de|belly; stomach|Ik heb buikpijn.|I have a stomach ache.|R:German "Bauch". Buikpijn = stomach ache.
b|rug|de|back|Mijn rug doet pijn.|My back hurts.|R:Related to English "ridge" (an old word for the back) and German "Rücken".
b|ziek||sick; ill|Ik ben ziek vandaag.|I'm ill today.|R:English "sick".
b|ziekenhuis|het|hospital|Hij ligt in het ziekenhuis.|He is in hospital.|R:zieken (sick people) + huis (house) = "sick-house".
b|dokter|de|doctor|Ik moet naar de dokter.|I need to see the doctor.|R:Like English "doctor".
b|huisarts|de|GP; family doctor|Bel eerst de huisarts.|Call the GP first.|R:huis (house) + arts (doctor). In NL you always start with your huisarts.
b|pijn|de|pain|Waar heb je pijn?|Where does it hurt?|R:From Latin "poena", like English "pain".
b|apotheek|de|pharmacy|De apotheek is om de hoek.|The pharmacy is around the corner.|R:From Greek "apothēkē" (storehouse), like English "apothecary".
b|moe||tired|Ik ben zo moe.|I'm so tired.|R:Related to German "müde".
b|gezond||healthy|Fietsen is gezond.|Cycling is healthy.|R:German "gesund", and English "sound" as in "safe and sound".
t|fiets|de|bicycle; bike|Ik ga met de fiets.|I'm going by bike.|T:The most Dutch word of all: the Netherlands has more bikes than people.
t|trein|de|train|De trein heeft vertraging.|The train is delayed.|R:Like English "train", from French "train".
t|bus|de|bus|De bus komt om tien over drie.|The bus comes at ten past three.|R:The same as English "bus".
t|auto|de|car|Wij hebben geen auto.|We don't have a car.|R:From Greek "autos" (self), short for automobile.
t|vliegtuig|het|airplane; plane|Het vliegtuig landt om vijf uur.|The plane lands at five.|R:vliegen (to fly) + tuig (gear, equipment) = "fly-gear".
t|station|het|station|Waar is het station?|Where is the station?|R:The same as English "station".
t|kaartje|het|ticket|Een kaartje naar Amsterdam, alsjeblieft.|A ticket to Amsterdam, please.|R:kaart (card) + -je = a little card. Every -je word takes "het".
t|stad|de|city; town|Delft is een mooie stad.|Delft is a beautiful city.|R:Same root as English "stead" (place), as in "instead" and "homestead".
t|dorp|het|village|Zij woont in een klein dorp.|She lives in a small village.|R:German "Dorf"; English place names ending in "-thorpe".
t|land|het|country|Nederland is een klein land.|The Netherlands is a small country.|R:English "land". Neder-land = low land.
t|weg|de|road; way|Deze weg gaat naar Den Haag.|This road goes to The Hague.|R:English "way". As an adverb weg means "away": ik ga weg.
t|links||left|Ga hier links.|Turn left here.|R:As in German "links".
t|rechts||right|De bakker is rechts.|The bakery is on the right.|R:From recht (straight, right).
t|rechtdoor||straight ahead|Ga rechtdoor tot het plein.|Go straight on to the square.|R:recht (straight) + door (through).
t|hier||here|Ik woon hier.|I live here.|R:English "here", German "hier".
t|daar||there|Daar is de bus!|There's the bus!|R:d for th: daar/there, dit/this, dat/that.
t|ver||far|Is het ver?|Is it far?|T:v for f: ver/far.
t|dichtbij||nearby; close by|Het station is dichtbij.|The station is close by.|R:dicht (close) + bij (by).
t|kaart|de|map; card|Heb je een kaart van de stad?|Do you have a map of the city?|R:Like English "card" and "chart".
t|hotel|het|hotel|Het hotel is vol.|The hotel is full.|R:The same as English "hotel".
t|winkel|de|shop; store|De winkel gaat om negen uur open.|The shop opens at nine.|R:Related to German "Winkel" (corner): shops were once small corner places.
t|markt|de|market|Op de markt koop ik vis.|I buy fish at the market.|R:English "market".
t|museum|het|museum|Het museum is op maandag dicht.|The museum is closed on Monday.|R:The same as English "museum".
t|strand|het|beach|Wij gaan naar het strand.|We're going to the beach.|R:English "strand", the shore: to be "stranded" is to be stuck on it.
t|zee|de|sea|De zee is koud.|The sea is cold.|T:z for s: zee/sea.
t|reis|de|trip; journey|Goede reis!|Have a good trip!|R:German "Reise". Op reis = travelling.
t|vakantie|de|holiday; vacation|Wij gaan op vakantie naar Spanje.|We're going on holiday to Spain.|R:From Latin "vacare" (to be free), like English "vacation".
t|koffer|de|suitcase|Mijn koffer is te zwaar.|My suitcase is too heavy.|R:Related to English "coffer" (a box).
t|paspoort|het|passport|Mag ik uw paspoort zien?|May I see your passport?|R:Like English "passport".
t|vertrek|het|departure|Het vertrek is om acht uur.|Departure is at eight.|R:From trekken (to pull, to travel); English "trek" comes from Dutch.
t|aankomst|de|arrival|De aankomst is om tien uur.|Arrival is at ten.|R:aan (at) + komst (coming) = "at-coming".
w|werk|het|work|Ik ga naar mijn werk.|I'm going to work.|R:English "work", German "Werk".
w|baan|de|job|Zij heeft een nieuwe baan.|She has a new job.|T:Baan also means a lane or track: your job is your path.
w|kantoor|het|office|Ik werk vandaag op kantoor.|I'm working at the office today.|R:From French "comptoir" (counter).
w|school|de|school|De kinderen gaan naar school.|The children go to school.|R:The same as English "school".
w|les|de|lesson; class|De les begint om negen uur.|The lesson starts at nine.|R:Like English "lesson", from French "leçon".
w|leraar|de|teacher|Mijn leraar spreekt langzaam.|My teacher speaks slowly.|R:From leren (to teach, to learn), related to English "lore".
w|student|de|student|Ik ben student in Delft.|I'm a student in Delft.|R:The same as English "student".
w|boek|het|book|Ik lees een boek.|I'm reading a book.|R:English "book", German "Buch".
w|pen|de|pen|Mag ik je pen lenen?|May I borrow your pen?|R:The same as English "pen".
w|papier|het|paper|Heb je een stuk papier?|Do you have a piece of paper?|R:From Latin "papyrus", like English "paper".
w|computer|de|computer|Mijn computer is traag.|My computer is slow.|R:Borrowed from English.
w|vergadering|de|meeting|De vergadering duurt een uur.|The meeting lasts an hour.|R:From vergaderen, related to English "gather": a gathering.
w|taal|de|language|Nederlands is een mooie taal.|Dutch is a beautiful language.|R:Related to English "tale" and "tell".
w|woord|het|word|Wat betekent dit woord?|What does this word mean?|R:English "word", German "Wort".
w|zin|de|sentence; desire|Ik heb zin in koffie.|I feel like a coffee.|T:Two meanings: a sentence, and "zin hebben in" = to feel like something.
w|vraag|de|question|Mag ik een vraag stellen?|May I ask a question?|R:German "Frage".
w|antwoord|het|answer|Wat is het antwoord?|What is the answer?|R:ant- (against) + woord (word), the same build as English "an-swer".
w|geld|het|money|Ik heb geen geld.|I have no money.|R:German "Geld"; related to gelden (to be worth).
w|huiswerk|het|homework|Heb je je huiswerk gemaakt?|Have you done your homework?|R:huis (house) + werk (work).
w|universiteit|de|university|De universiteit is groot.|The university is big.|R:Like English "university".
w|examen|het|exam|Morgen heb ik een examen.|Tomorrow I have an exam.|R:Like English "exam(ination)".
w|pauze|de|break; pause|Wij hebben om elf uur pauze.|We have a break at eleven.|R:English "pause".
w|baas|de|boss|Mijn baas is aardig.|My boss is nice.|R:English "boss" comes from Dutch "baas".
w|afspraak|de|appointment; agreement|Ik heb een afspraak bij de tandarts.|I have a dentist appointment.|R:af + spreken (to speak): something agreed by speaking.
w|moeilijk||difficult; hard|Nederlands is niet zo moeilijk.|Dutch is not so difficult.|R:From moeite (effort, trouble) + -lijk.
w|makkelijk||easy|Deze oefening is makkelijk.|This exercise is easy.|R:From gemak (ease, comfort).
v|zijn||to be|Ik ben moe.|I am tired.|T:Irregular like English: ik ben, jij bent, hij is, wij zijn.
v|hebben||to have|Ik heb een broer.|I have a brother.|R:English "have" (b and v swap). Ik heb, jij hebt, hij heeft.
v|gaan||to go|Ik ga naar huis.|I'm going home.|R:English "go", German "gehen".
v|komen||to come|Kom je ook?|Are you coming too?|R:English "come", German "kommen".
v|doen||to do|Wat doe je?|What are you doing?|R:English "do", German "tun".
v|maken||to make|Ik maak het ontbijt.|I'm making breakfast.|R:English "make", German "machen".
v|zeggen||to say|Wat zeg je?|What are you saying?|R:English "say", German "sagen".
v|zien||to see|Ik zie je morgen.|I'll see you tomorrow.|R:English "see", German "sehen".
v|kijken||to look; to watch|Wij kijken tv.|We're watching TV.|T:kijken = to look or watch on purpose; zien = to see.
v|horen||to hear|Ik hoor muziek.|I hear music.|R:English "hear", German "hören".
v|luisteren||to listen|Luister goed!|Listen carefully!|R:Related to English "listen".
v|spreken||to speak|Spreek je Nederlands?|Do you speak Dutch?|R:German "sprechen"; English "speak" lost the r long ago.
v|praten||to talk; to chat|Wij praten over het weer.|We're talking about the weather.|R:English "prate" and "prattle" come from Dutch praten.
v|lezen||to read|Ik lees de krant.|I'm reading the newspaper.|R:German "lesen". Lezen once meant to gather, as in picking up letters.
v|schrijven||to write|Schrijf je naam hier.|Write your name here.|R:From Latin "scribere", like English "scribe".
v|leren||to learn; to teach|Ik leer Nederlands.|I'm learning Dutch.|R:English "learn" and "lore". Leren can mean both learn and teach.
v|weten||to know (a fact)|Ik weet het niet.|I don't know.|R:English "wit" (knowledge), German "wissen".
v|kennen||to know (a person or place)|Ken jij mijn zus?|Do you know my sister?|R:English "ken", as in "beyond my ken".
v|denken||to think|Ik denk het wel.|I think so.|R:English "think" (d for th), German "denken".
v|willen||to want|Ik wil koffie.|I want coffee.|R:English "will". Careful: "ik wil" = I want, not I will.
v|kunnen||can; to be able to|Kun je me helpen?|Can you help me?|R:English "can", German "können".
v|moeten||must; to have to|Ik moet werken.|I have to work.|R:English "must".
v|mogen||may; to be allowed to|Mag ik binnenkomen?|May I come in?|R:English "may" and "might".
v|geven||to give|Geef me het boek.|Give me the book.|R:English "give", German "geben".
v|nemen||to take|Ik neem de trein.|I'm taking the train.|R:German "nehmen". English "nimble" comes from the same old verb for take.
v|kopen||to buy|Ik koop brood.|I'm buying bread.|R:Same root as English "cheap" (old word for trade) and German "kaufen".
v|betalen||to pay|Kan ik met pin betalen?|Can I pay by card?|R:From tal (number, count), like German "bezahlen" from "Zahl".
v|werken||to work|Ik werk in Delft.|I work in Delft.|R:English "work".
v|wonen||to live (somewhere)|Ik woon in Delft.|I live in Delft.|T:wonen = where you live; leven = being alive.
v|slapen||to sleep|Slaap lekker!|Sleep well!|R:English "sleep", German "schlafen".
v|lopen||to walk|Ik loop naar school.|I walk to school.|R:English "lope" and "leap". Careful: lopen is walk, not run (rennen).
v|rijden||to drive; to ride|Ik rijd naar huis.|I'm driving home.|R:English "ride".
v|zitten||to sit|Ga zitten.|Sit down.|R:English "sit", German "sitzen".
v|staan||to stand|Ik sta bij de deur.|I'm standing by the door.|R:English "stand", German "stehen".
v|liggen||to lie (down)|Het boek ligt op tafel.|The book is lying on the table.|R:English "lie", German "liegen".
v|wachten||to wait|Wacht even!|Wait a moment!|R:Related to English "watch": waiting is watching.
v|helpen||to help|Kan ik u helpen?|Can I help you?|R:The same as English "help".
v|vragen||to ask|Mag ik iets vragen?|May I ask something?|R:German "fragen". Vraag = question.
v|beginnen||to begin; to start|De film begint om acht uur.|The film starts at eight.|R:The same as English "begin".
v|stoppen||to stop|De bus stopt hier.|The bus stops here.|R:The same as English "stop".
v|openen||to open|Open het raam.|Open the window.|R:English "open".
v|sluiten||to close; to lock|Sluit de deur.|Close the door.|R:German "schließen". English "slot", an old word for a door bolt, is a relative.
v|houden van||to love; to be fond of|Ik hou van jou.|I love you.|R:houden (hold) + van (of): to hold dear.
v|vinden||to find; to think (opinion)|Wat vind je ervan?|What do you think of it?|T:Like English "I find it nice": vinden gives your opinion.
v|bellen||to call (phone)|Ik bel je morgen.|I'll call you tomorrow.|R:From bel (bell): to ring someone.
v|koken||to cook|Ik kook vanavond.|I'm cooking tonight.|R:English "cook", from Latin "coquere".
a|groot||big; large|Het huis is groot.|The house is big.|R:English "great", German "groß".
a|klein||small; little|Een klein kind.|A small child.|R:German "klein".
a|goed||good; well|Het gaat goed.|It's going well.|R:English "good", German "gut".
a|slecht||bad|Het weer is slecht.|The weather is bad.|R:German "schlecht".
a|nieuw||new|Ik heb een nieuwe fiets.|I have a new bike.|R:English "new", German "neu".
a|oud||old|Het huis is oud.|The house is old.|T:ou for ol again: oud/old.
a|jong||young|Zij is nog jong.|She's still young.|R:English "young", German "jung".
a|mooi||beautiful; nice|Wat een mooie dag!|What a beautiful day!|T:Say "mooi!" about anything that looks good, or simply to mean "great".
a|lelijk||ugly|Dat is een lelijke jas.|That's an ugly coat.|T:Looks a little like "lovely", but it means the opposite.
a|warm||warm; hot|Het is warm vandaag.|It's warm today.|R:The same as English "warm".
a|koud||cold|Het water is koud.|The water is cold.|T:ou for ol: koud/cold.
a|heet||hot|De thee is heet.|The tea is hot.|R:English "hot" and "heat", German "heiß".
a|snel||fast; quick|De trein is snel.|The train is fast.|R:German "schnell".
a|langzaam||slow|Spreek langzaam, alsjeblieft.|Please speak slowly.|R:lang (long) + -zaam: taking long.
a|duur||expensive|Amsterdam is duur.|Amsterdam is expensive.|R:English "dear", which once also meant costly.
a|goedkoop||cheap|Deze fiets is goedkoop.|This bike is cheap.|R:goed (good) + koop (buy) = a good buy.
a|blij||happy; glad|Ik ben blij je te zien.|I'm glad to see you.|R:Related to English "blithe".
a|gelukkig||happy; lucky|Zij is gelukkig.|She is happy.|R:From geluk (luck, happiness); English "luck" comes from Middle Dutch "(ge)luk".
a|verdrietig||sad|Waarom ben je verdrietig?|Why are you sad?|R:From verdriet (sorrow).
a|boos||angry|Mijn baas is boos.|My boss is angry.|R:German "böse".
a|druk||busy|Ik heb het druk.|I'm busy.|R:From drukken (to press): a busy day presses on you. Druk is also "pressure".
a|leuk||fun; nice|Dat is leuk!|That's fun!|T:The everyday Dutch compliment: leuk = nice, fun, cute.
a|lang||long; tall|Hij is heel lang.|He's very tall.|R:English "long", German "lang".
a|kort||short|Een korte vraag.|A short question.|R:From Latin "curtus", like English "curt".
a|belangrijk||important|Dit is belangrijk.|This is important.|R:belang (importance) + -rijk (rich): rich in importance.
a|open||open|De winkel is open.|The shop is open.|R:The same as English "open".
a|dicht||closed; shut|De winkel is dicht.|The shop is closed.|T:Dicht also means close or dense: dichtbij = close by.
a|schoon||clean|De keuken is schoon.|The kitchen is clean.|T:False friend: German "schön" means beautiful, Dutch schoon means clean.
a|vies||dirty; disgusting|Mijn schoenen zijn vies.|My shoes are dirty.|T:"Vies!" is what you say for "yuck!".
a|rood||red|Een rode appel.|A red apple.|R:English "red", German "rot".
a|blauw||blue|De lucht is blauw.|The sky is blue.|R:English "blue", German "blau". Think Delft blue.
a|groen||green|Het gras is groen.|The grass is green.|R:English "green".
a|geel||yellow|De banaan is geel.|The banana is yellow.|R:English "yellow", German "gelb".
a|zwart||black|Ik draag een zwarte jas.|I'm wearing a black coat.|R:English "swarthy" (dark), German "schwarz".
a|wit||white|Witte wijn, alsjeblieft.|White wine, please.|R:English "white", German "weiß".
v|spelen||to play|De kinderen spelen buiten.|The children are playing outside.|R:German "spielen".
v|zwemmen||to swim|Ik zwem elke week.|I swim every week.|R:English "swim", German "schwimmen".
v|fietsen||to cycle|Ik fiets naar de universiteit.|I cycle to the university.|T:From fiets (bike): add -en and you have the verb.
v|zoeken||to look for; to search|Ik zoek mijn sleutels.|I'm looking for my keys.|R:English "seek", German "suchen".
v|proberen||to try|Probeer het nog eens.|Try it again.|R:From Latin "probare", like English "probe" and "prove".
v|gebruiken||to use|Mag ik je pen gebruiken?|May I use your pen?|R:German "gebrauchen". Old English "brook" (to put up with) comes from the same verb.
v|begrijpen||to understand|Ik begrijp het niet.|I don't understand.|R:be- + grijpen (to grab): to grasp something, like "grasping an idea". German "begreifen".
v|vergeten||to forget|Ik ben het vergeten.|I forgot.|R:ver- + geten, built the same way as English "for-get".
v|onthouden||to remember|Ik kan het niet onthouden.|I can't remember it.|R:ont- + houden (to hold): to hold on to something.
v|herhalen||to repeat|Kunt u dat herhalen?|Could you repeat that?|R:her- (again) + halen (to fetch): to fetch again.
v|oefenen||to practise|Ik oefen elke dag.|I practise every day.|T:Een oefening = an exercise, which is what you're doing right now.
v|reizen||to travel|Ik reis graag.|I like travelling.|R:From reis (trip), German "reisen".
v|verhuizen||to move (house)|Wij verhuizen naar Utrecht.|We're moving to Utrecht.|R:ver- (change) + huis (house): to change house.
v|lachen||to laugh|Waarom lach je?|Why are you laughing?|R:English "laugh", German "lachen".
v|huilen||to cry|De baby huilt.|The baby is crying.|R:Related to English "howl".
s|ik||I|Ik heet Faye.|My name is Faye.|R:German "ich"; English "I" was once "ic".
s|jij||you (informal)|Jij bent mijn beste vriend.|You are my best friend.|T:jij is the stressed form; in quick speech it becomes je.
s|u||you (polite)|Kunt u mij helpen?|Can you help me?|T:The polite "you": for strangers, older people, shops and formal emails.
s|hij||he|Hij woont in Leiden.|He lives in Leiden.|R:Related to English "he".
s|zij||she; they|Zij is lerares.|She is a teacher.|T:zij can be she or they. The verb tells you: zij is (she is), zij zijn (they are).
s|wij||we|Wij leren Nederlands.|We are learning Dutch.|R:English "we", German "wir".
s|jullie||you (plural)|Komen jullie ook?|Are you all coming too?|T:Like "you all" or "you guys": more than one person.
s|mijn||my|Dit is mijn fiets.|This is my bike.|T:ij for i again: mijn/mine.
s|jouw||your|Is dit jouw boek?|Is this your book?|T:jouw is the stressed form; in quick speech it becomes je.
s|ons||our|Ons huis is klein.|Our house is small.|T:ons goes with het-words, onze with de-words: ons huis, onze tuin.
s|in||in|Ik woon in Delft.|I live in Delft.|R:The same as English "in".
s|op||on; at|Het boek ligt op tafel.|The book is on the table.|R:Related to English "up".
s|met||with|Ik ga met de trein.|I'm going by train.|R:German "mit". English "midwife" (with-woman) keeps the old word.
s|naar||to (a place)|Ik ga naar huis.|I'm going home.|R:Related to English "near".
s|van||of; from|Dit boek is van mij.|This book is mine.|R:German "von", as in names like Van Gogh (from Gogh).
s|voor||for; before|Dit is voor jou.|This is for you.|R:English "for" and "before".
s|bij||at; near; by|Ik ben bij mijn moeder.|I'm at my mother's.|R:English "by", German "bei".
s|uit||out; out of; from|Ik kom uit China.|I come from China.|T:ui for ou: uit/out. "Ik kom uit..." = I'm from...
s|over||about; over|Het boek gaat over Delft.|The book is about Delft.|R:English "over".
s|onder||under|De kat ligt onder het bed.|The cat is lying under the bed.|R:English "under".
s|na||after|Na de les drink ik koffie.|After class I drink coffee.|R:Related to German "nach".
s|zonder||without|Koffie zonder suiker.|Coffee without sugar.|R:Related to English "sunder" (to split apart).
s|en||and|Brood en kaas.|Bread and cheese.|R:English "and", German "und".
s|of||or|Thee of koffie?|Tea or coffee?|T:False friend: Dutch of means "or", not "of".
s|maar||but|Ik ben moe, maar blij.|I'm tired but happy.|T:maar also softens a request: "Kom maar binnen" = do come in.
s|omdat||because|Ik blijf thuis omdat ik ziek ben.|I'm staying home because I'm ill.|T:After omdat the verb moves to the end: omdat ik ziek ben.
s|dus||so; therefore|Het regent, dus ik neem de bus.|It's raining, so I'm taking the bus.|T:Short and very common: dus = so.
s|heel||very; whole|Het is heel koud.|It's very cold.|R:English "whole" and "hale", German "heil".
s|veel||a lot; many; much|Ik heb veel werk.|I have a lot of work.|R:German "viel".
s|weinig||little; few|Ik heb weinig tijd.|I have little time.|R:German "wenig".
s|alles||everything|Alles goed?|All good?|R:English "all", German "alles".
s|niets||nothing|Ik zie niets.|I see nothing.|R:German "nichts": literally "not a thing".
s|iets||something|Wil je iets drinken?|Would you like something to drink?|R:From an old phrase "ie wiht" = "any thing", the same source as English "aught".
s|er||there|Er is een probleem.|There is a problem.|T:er is the short "there": er is = there is, er zijn = there are.
s|geen||no; not a; not any|Ik heb geen auto.|I don't have a car.|T:Use geen before a noun (geen auto) and niet everywhere else (niet goed).
e|weer|het|weather|Het weer is mooi.|The weather is nice.|R:English "weather", German "Wetter".
e|zon|de|sun|De zon schijnt.|The sun is shining.|T:z for s: zon/sun.
e|regen|de|rain|Er komt regen.|Rain is on the way.|R:English "rain", German "Regen".
e|regenen||to rain|Het regent alweer.|It's raining again.|T:You'll use this one a lot in the Netherlands.
e|wind|de|wind|Er staat veel wind.|It's very windy.|R:The same as English "wind".
e|sneeuw|de|snow|In Nederland valt weinig sneeuw.|Little snow falls in the Netherlands.|R:English "snow", German "Schnee".
e|wolk|de|cloud|Er is geen wolkje aan de lucht.|There's not a cloud in the sky.|R:Related to "welkin", an old English word for the sky.
e|lucht|de|air; sky|De lucht is grijs.|The sky is grey.|R:German "Luft", English "aloft" (up in the air).
e|boom|de|tree|Er staat een boom in de tuin.|There's a tree in the garden.|R:Same root as English "beam" (a wooden beam), German "Baum".
e|bloem|de|flower|Tulpen zijn mooie bloemen.|Tulips are beautiful flowers.|R:English "bloom" and "blossom".
e|gras|het|grass|Het gras is nat.|The grass is wet.|R:English "grass".
e|dier|het|animal|Welk dier vind je leuk?|Which animal do you like?|R:English "deer", which once meant any animal.
e|hond|de|dog|De hond blaft.|The dog is barking.|R:English "hound", German "Hund".
e|kat|de|cat|De kat slaapt op de bank.|The cat is sleeping on the sofa.|R:English "cat".
e|vogel|de|bird|Ik hoor een vogel.|I hear a bird.|R:English "fowl", German "Vogel".
e|paard|het|horse|Het paard staat in de wei.|The horse is in the meadow.|R:German "Pferd", from Late Latin "paraveredus" (a post horse).
e|koe|de|cow|De koe geeft melk.|The cow gives milk.|R:English "cow", German "Kuh".
e|nat||wet|Mijn jas is nat.|My coat is wet.|R:German "nass".
e|droog||dry|Morgen blijft het droog.|Tomorrow it will stay dry.|R:English "dry", German "trocken".
e|seizoen|het|season|Mijn favoriete seizoen is de herfst.|My favourite season is autumn.|R:From French "saison", like English "season".
e|zomer|de|summer|In de zomer is het lang licht.|In summer it stays light for a long time.|T:z for s: zomer/summer.
e|winter|de|winter|De winter is lang.|Winter is long.|R:The same as English "winter".
e|lente|de|spring|In de lente bloeien de tulpen.|In spring the tulips bloom.|R:Related to English "Lent", the fast that falls in spring.
e|herfst|de|autumn|In de herfst vallen de bladeren.|In autumn the leaves fall.|R:English "harvest", German "Herbst".
c|kleren|de|clothes|Ik koop nieuwe kleren.|I'm buying new clothes.|R:Related to English "cloth" and German "Kleider". Always plural.
c|jas|de|coat; jacket|Neem een jas mee.|Bring a coat.|T:In the Dutch weather, never leave home without your jas.
c|broek|de|trousers; pants|Deze broek is te lang.|These trousers are too long.|R:Related to English "breeches". One broek = one pair of trousers.
c|trui|de|sweater; jumper|Ik draag een warme trui.|I'm wearing a warm sweater.|T:A true Dutch winter needs a trui.
c|shirt|het|shirt; T-shirt|Een wit shirt.|A white shirt.|R:Borrowed from English.
c|jurk|de|dress|Wat een mooie jurk!|What a beautiful dress!|T:A jurk is a dress, not a jerk.
c|schoen|de|shoe|Mijn schoenen zijn nat.|My shoes are wet.|R:English "shoe", German "Schuh".
c|sok|de|sock|Zonder sokken heb ik koude voeten.|Without socks my feet get cold.|R:English "sock".
c|tas|de|bag|Mijn tas is zwaar.|My bag is heavy.|T:Dutch shops charge for plastic bags, so bring your own tas.
c|dragen||to wear; to carry|Zij draagt een rode jas.|She's wearing a red coat.|R:English "drag", German "tragen".
c|passen||to fit; to try on|Mag ik deze broek passen?|May I try on these trousers?|T:"Het past" = it fits. Paskamer = fitting room.
c|maat|de|size|Welke maat heeft u?|What size are you?|R:Related to meten (to measure) and English "mete".
c|prijs|de|price|Wat is de prijs?|What's the price?|R:Like English "price" and "prize".
c|kosten||to cost|Hoeveel kost dit?|How much does this cost?|R:English "cost".
c|hoeveel||how much; how many|Hoeveel kost het?|How much is it?|R:hoe (how) + veel (much).
c|kassa|de|checkout; till|Betaal bij de kassa.|Pay at the checkout.|R:From Italian "cassa" (cash box), like English "cash".
c|aanbieding|de|special offer|Kaas is in de aanbieding.|Cheese is on offer.|R:aan + bieden (to offer), related to English "bid".
c|supermarkt|de|supermarket|Ik ga naar de supermarkt.|I'm going to the supermarket.|R:The same as English "supermarket".
c|bon|de|receipt|Wilt u de bon?|Would you like the receipt?|R:From French "bon" (voucher).
c|pinnen||to pay by card|Kan ik hier pinnen?|Can I pay by card here?|T:From "pincode": in the Netherlands you pin rather than pay cash.
c|contant||cash|Ik betaal contant.|I'm paying cash.|R:From French "comptant" (counted out).
k|gevoel|het|feeling|Ik heb een goed gevoel.|I have a good feeling.|R:From voelen (to feel), German "Gefühl".
k|voelen||to feel|Hoe voel je je?|How are you feeling?|R:English "feel", German "fühlen".
k|bang||afraid; scared|Ik ben bang voor honden.|I'm afraid of dogs.|T:"bang voor" = afraid of. Picture a loud BANG making you jump.
k|trots||proud|Ik ben trots op je.|I'm proud of you.|T:"trots op" = proud of.
k|zenuwachtig||nervous|Ik ben zenuwachtig voor het examen.|I'm nervous about the exam.|R:zenuw (nerve) + -achtig (-like).
k|rustig||calm; quiet|Het is rustig in de bibliotheek.|It's quiet in the library.|R:From rust (rest), English "rest".
k|verliefd||in love|Zij is verliefd op hem.|She is in love with him.|R:ver- + lief (dear). "verliefd op" = in love with.
k|jaloers||jealous|Ben je jaloers?|Are you jealous?|R:From French "jaloux", like English "jealous".
k|eenzaam||lonely|Hij voelt zich eenzaam.|He feels lonely.|R:een (one) + -zaam, like German "einsam": being on your own.
k|verbaasd||surprised|Ik was heel verbaasd.|I was very surprised.|T:verbaasd = surprised; de verbazing = the surprise.
k|teleurgesteld||disappointed|Ik ben teleurgesteld.|I'm disappointed.|T:A long one: break it into te-leur-ge-steld.
k|aardig||kind; nice|Mijn buurvrouw is erg aardig.|My neighbour is very kind.|T:aardig is for people (kind); leuk is for things (fun).
k|vriendelijk||friendly|De mensen zijn vriendelijk.|The people are friendly.|R:vriend + -elijk = friend-ly.
k|grappig||funny|Dat is een grappige film.|That's a funny film.|R:From grap (joke).
k|slim||smart; clever|Zij is heel slim.|She's very clever.|T:False friend: slim means clever, not thin (thin = dun).
k|dom||stupid; dumb|Wat dom van me!|How stupid of me!|R:English "dumb", German "dumm".
k|lui||lazy|Ik ben vandaag lui.|I'm lazy today.|T:Picture lazy Louie lying on the bank (sofa).
k|eerlijk||honest; fair|Wees eerlijk.|Be honest.|R:From eer (honour), German "ehrlich".
k|gek||crazy; mad|Ben je gek?|Are you crazy?|R:Same old word as English "geek", which first meant a fool.
k|verlegen||shy|Hij is een beetje verlegen.|He's a bit shy.|T:Picture a shy person staring down at their legs: ver-legen.
k|geduld|het|patience|Heb geduld.|Be patient.|R:German "Geduld", from an old verb meaning to endure.
k|hoop|de|hope|Ik heb hoop.|I have hope.|R:English "hope".
k|hopen||to hope|Ik hoop het.|I hope so.|R:English "hope".
k|glimlach|de|smile|Wat een mooie glimlach.|What a lovely smile.|R:glim (gleam) + lach (laugh): a gleaming laugh.
o|hobby|de|hobby|Wat is je hobby?|What's your hobby?|R:Borrowed from English.
o|sport|de|sport|Ik doe aan sport.|I play sports.|T:"aan sport doen" = to do sport.
o|voetbal|het|football; soccer|Hij kijkt naar voetbal.|He's watching football.|R:voet (foot) + bal (ball).
o|muziek|de|music|Ik luister naar muziek.|I'm listening to music.|R:Like English "music".
o|film|de|film; movie|Zullen we een film kijken?|Shall we watch a film?|R:Borrowed from English.
o|lied|het|song|Dit lied is mooi.|This song is beautiful.|R:German "Lied". In speech people often say liedje (little song).
o|zingen||to sing|Zij zingt mooi.|She sings beautifully.|R:English "sing", German "singen".
o|dansen||to dance|Wil je dansen?|Do you want to dance?|R:English "dance".
o|tekenen||to draw|Mijn dochter tekent graag.|My daughter likes drawing.|R:From teken (sign), related to English "token".
o|schilderen||to paint|Rembrandt schilderde in Leiden.|Rembrandt painted in Leiden.|R:From schild (shield): painters once decorated shields.
o|wandelen||to walk; to go for a walk|Wij wandelen in het park.|We're walking in the park.|R:English "wander".
o|park|het|park|Het park is groot.|The park is big.|R:The same as English "park".
o|feest|het|party|Kom je naar mijn feest?|Are you coming to my party?|R:From Latin "festum", like English "feast" and "festival".
o|verjaardag|de|birthday|Gefeliciteerd met je verjaardag!|Happy birthday!|R:ver- + jaar (year) + dag: the day your year turns over.
o|cadeau|het|present; gift|Dit cadeau is voor jou.|This present is for you.|R:From French "cadeau".
o|spel|het|game|Wij spelen een spel.|We're playing a game.|R:From spelen (to play).
o|vrije tijd|de|free time|Wat doe je in je vrije tijd?|What do you do in your free time?|R:vrij (free) + tijd (time), German "frei".
o|weekend|het|weekend|Fijn weekend!|Have a nice weekend!|R:Borrowed from English.
o|uitgaan||to go out|Wij gaan zaterdag uit.|We're going out on Saturday.|R:uit (out) + gaan (go). The parts split: wij gaan uit.
o|bezoeken||to visit|Ik bezoek mijn oma.|I'm visiting my grandma.|R:be- + zoeken (to seek), like German "besuchen".
o|foto|de|photo|Mag ik een foto maken?|May I take a photo?|R:Like English "photo".
o|bioscoop|de|cinema|Wij gaan naar de bioscoop.|We're going to the cinema.|R:Greek "bios" (life) + "skopein" (to look): watching life move.
o|concert|het|concert|Het concert begint om acht uur.|The concert starts at eight.|R:Like English "concert".
o|gezellig||cosy; fun; sociable|Wat gezellig!|How cosy!|T:The famous Dutch word with no exact English match: warm, cosy and fun all at once. From gezel (companion).
q|gemeente|de|municipality; town hall|Ik moet naar de gemeente.|I need to go to the town hall.|T:Where you register your address in the Netherlands.
q|adres|het|address|Wat is je adres?|What's your address?|R:Like English "address".
q|post|de|post; mail|Is er post voor mij?|Is there any post for me?|R:Like English "post".
q|brief|de|letter|Ik schrijf een brief.|I'm writing a letter.|T:False friend: een brief is a letter, not something short.
q|pakket|het|parcel; package|Mijn pakket is bezorgd.|My parcel has been delivered.|R:Like English "packet".
q|bibliotheek|de|library|Ik leen boeken in de bibliotheek.|I borrow books from the library.|R:From Greek "biblion" (book), like English "Bible".
q|politie|de|police|Bel de politie!|Call the police!|R:Like English "police".
q|brandweer|de|fire brigade|De brandweer komt snel.|The fire brigade comes quickly.|R:brand (fire) + weer (defence). English "brand" once meant a burning stick.
q|noodgeval|het|emergency|In een noodgeval bel je 112.|In an emergency you call 112.|R:nood (need, distress) + geval (case). Nood is English "need".
q|plein|het|square|Het plein is vol mensen.|The square is full of people.|R:From French "plein", Latin "planum" (flat place), like English "plain".
q|brug|de|bridge|Fiets over de brug.|Cycle over the bridge.|R:English "bridge", German "Brücke".
q|gracht|de|canal (in a city)|Delft heeft mooie grachten.|Delft has beautiful canals.|T:A gracht is a city canal; a kanaal is a big shipping canal.
q|kerk|de|church|De Nieuwe Kerk staat in Delft.|The New Church is in Delft.|R:English "church", Scots "kirk".
q|haven|de|harbour; port|Rotterdam heeft een grote haven.|Rotterdam has a big port.|R:English "haven" (a safe place).
q|fietspad|het|cycle path|Blijf op het fietspad.|Stay on the cycle path.|R:fiets (bike) + pad (path).
q|stoplicht|het|traffic light|Het stoplicht is rood.|The traffic light is red.|R:stop + licht (light).
q|hoek|de|corner|De bakker is om de hoek.|The bakery is around the corner.|R:Related to English "hook", a bent shape.
q|bakker|de|baker; bakery|Ik koop brood bij de bakker.|I buy bread at the baker's.|R:From bakken (to bake).
q|restaurant|het|restaurant|Wij eten in een restaurant.|We're eating in a restaurant.|R:From French, like English "restaurant".
q|café|het|café; pub|Zullen we naar het café gaan?|Shall we go to the café?|T:A Dutch café is often more of a pub; for coffee and cake try a koffiebar.
q|rekening|de|bill; account|Mag ik de rekening?|May I have the bill?|R:From rekenen (to calculate), English "reckon".
q|verzekering|de|insurance|Ik heb een zorgverzekering.|I have health insurance.|R:From zeker (sure): making things sure. German "Versicherung".
q|formulier|het|form|Vul dit formulier in.|Fill in this form.|R:From Latin "formula", like English "form".
z|tot ziens||goodbye; see you|Tot ziens, mevrouw!|Goodbye, madam!|R:tot (until) + ziens (seeing): "until we see each other".
z|hoe gaat het||how are you|Hoi! Hoe gaat het?|Hi! How are you?|R:Literally "how goes it", like German "Wie geht's?".
z|het gaat goed||I'm fine; it's going well|Het gaat goed, dank je.|I'm fine, thank you.|T:The standard answer to "Hoe gaat het?".
z|eet smakelijk||enjoy your meal|Eet smakelijk!|Enjoy your meal!|R:eet (eat) + smakelijk (tasty), like German "schmecken". Said before meals.
z|proost||cheers|Proost op het nieuwe jaar!|Cheers to the new year!|R:From Latin "prosit": may it do you good.
z|gefeliciteerd||congratulations|Gefeliciteerd met je nieuwe baan!|Congratulations on your new job!|T:At a Dutch birthday you also congratulate the family: "Gefeliciteerd met je zus!"
z|succes||good luck|Succes met je examen!|Good luck with your exam!|T:When you wish it to someone, succes means "good luck".
z|geen probleem||no problem|Geen probleem!|No problem!|R:geen (no) + probleem (problem).
z|dat klopt||that's right; that's correct|Ja, dat klopt.|Yes, that's right.|T:kloppen also means "to knock": picture a fact that knocks right into place.
z|geeft niet||never mind; no worries|Sorry! Geeft niet.|Sorry! No worries.|T:Short for "het geeft niet" = it doesn't matter.
z|even||just; for a moment|Wacht even.|Wait a moment.|T:Dutch adds even to make requests softer: "Mag ik even...?" Not English "even".
z|ik snap het||I get it|Ah, ik snap het!|Ah, I get it!|T:snappen = to get it, in a snap.
z|ik weet het niet||I don't know|Sorry, ik weet het niet.|Sorry, I don't know.|R:weten (to know) + niet (not).
z|kun je dat herhalen||can you repeat that|Kun je dat herhalen, alsjeblieft?|Could you repeat that, please?|T:Very handy while you learn: herhalen = to repeat.
z|spreek je Engels||do you speak English|Pardon, spreek je Engels?|Excuse me, do you speak English?|T:Handy, but try Dutch first: people are glad when you do.
z|hoe zeg je||how do you say|Hoe zeg je "spoon" in het Nederlands?|How do you say "spoon" in Dutch?|T:Your best learning phrase: use it every day.
z|welkom thuis||welcome home|Welkom thuis!|Welcome home!|R:thuis = at home, from "te huis" (at house).
z|fijne dag||have a nice day|Fijne dag nog!|Have a nice rest of the day!|R:fijn (fine, nice) + dag (day).
z|lekker weer||nice weather|Lekker weer vandaag!|Nice weather today!|T:The classic Dutch small talk, said with real joy when the sun comes out.
z|tot zo||see you soon|Tot zo!|See you in a bit!|T:tot zo = in a few minutes; tot straks = later today; tot ziens = goodbye.
v|verkopen||to sell|Ik verkoop mijn fiets.|I'm selling my bike.|R:ver- + kopen (to buy): the other side of buying.
v|lenen||to borrow; to lend|Mag ik je pen lenen?|May I borrow your pen?|R:English "lend" and "loan".
v|sturen||to send|Ik stuur je een bericht.|I'll send you a message.|R:Related to English "steer": to direct something somewhere.
v|krijgen||to get; to receive|Ik krijg een cadeau.|I'm getting a present.|T:Irregular past: ik kreeg, ik heb gekregen.
v|brengen||to bring|Breng je een fles wijn mee?|Will you bring a bottle of wine?|R:English "bring", German "bringen".
v|halen||to fetch; to get|Ik haal brood.|I'm getting bread.|R:Related to English "haul".
v|zetten||to put; to set (upright)|Zet de koffie op tafel.|Put the coffee on the table.|R:English "set", German "setzen".
v|leggen||to lay; to put (flat)|Leg het boek op tafel.|Put the book on the table.|R:English "lay", German "legen". leggen for flat things, zetten for upright things.
v|rennen||to run|Ik ren naar de bus.|I'm running to the bus.|R:Same root as English "run".
v|wassen||to wash|Ik was mijn handen.|I'm washing my hands.|R:English "wash", German "waschen".
v|bakken||to bake; to fry|Oma bakt een taart.|Grandma is baking a cake.|R:English "bake". Bakken also means to fry: een ei bakken.
v|trouwen||to marry|Zij trouwen in juni.|They're getting married in June.|R:From trouw (loyal), related to English "true".
v|leven||to live; to be alive|Hij leeft nog.|He's still alive.|R:English "live", German "leben".
v|geloven||to believe|Ik geloof je.|I believe you.|R:English "believe", German "glauben".
v|betekenen||to mean|Wat betekent dit woord?|What does this word mean?|R:be- + teken (sign): to signify.
v|veranderen||to change|Alles verandert.|Everything changes.|R:ver- + ander (other): to make something other.
v|gebeuren||to happen|Wat is er gebeurd?|What happened?|T:gebeuren = to happen; een gebeurtenis = an event.
v|blijven||to stay; to remain|Ik blijf thuis.|I'm staying home.|R:German "bleiben".
v|worden||to become|Ik word dertig.|I'm turning thirty.|R:German "werden". Old English "weird" (fate, what comes to be) shares the root.
v|kiezen||to choose|Kies maar!|Go ahead and choose!|R:English "choose".
v|verdienen||to earn; to deserve|Hij verdient goed.|He earns well.|R:ver- + dienen (to serve): to earn by serving.
v|sparen||to save (money)|Ik spaar voor een reis.|I'm saving for a trip.|R:English "spare", German "sparen".
v|bestellen||to order|Ik bestel een biertje.|I'm ordering a beer.|R:German "bestellen".
v|studeren||to study|Ik studeer in Delft.|I study in Delft.|R:Like English "study".
v|uitleggen||to explain|Kun je dat uitleggen?|Can you explain that?|R:uit (out) + leggen (to lay): to lay something out. It splits: ik leg het uit.
n|dinsdag|de|Tuesday|Op dinsdag werk ik thuis.|On Tuesday I work from home.|R:Named after the Germanic god of the "thing" (assembly), Tiw, the same god as in English "Tuesday".
n|donderdag|de|Thursday|Donderdag is koopavond.|Thursday is late-night shopping.|R:donder (thunder) + dag: Thor's day, like English "Thursday".
n|vrijdag|de|Friday|Vrijdag gaan we uit.|On Friday we're going out.|R:Frigg's day, like English "Friday".
n|januari||January|In januari is het koud.|In January it's cold.|T:Months are written without a capital in Dutch.
n|februari||February|Februari is kort.|February is short.|R:Like English "February".
n|maart||March|In maart begint de lente.|Spring begins in March.|R:From Latin "Martius", like English "March".
n|april||April|In april regent het vaak.|In April it often rains.|R:The same as English "April".
n|mei||May|In mei bloeien de bomen.|In May the trees blossom.|R:From Latin "Maius", like English "May".
n|juni||June|Mijn verjaardag is in juni.|My birthday is in June.|T:juni and juli sound alike; listen for the n or the l.
n|juli||July|In juli is het zomer.|In July it's summer.|T:juli and juni sound alike; listen for the l or the n.
n|augustus||August|In augustus ga ik op vakantie.|In August I'm going on holiday.|R:Named after the emperor Augustus, like English "August".
n|september||September|In september begint het studiejaar.|The academic year starts in September.|R:The same as English "September".
n|oktober||October|In oktober vallen de bladeren.|In October the leaves fall.|R:Like English "October".
n|november||November|November is grijs.|November is grey.|R:The same as English "November".
n|december||December|In december is het Sinterklaas.|In December it's Sinterklaas.|R:The same as English "December".
n|ochtend|de|morning|Ik werk in de ochtend.|I work in the morning.|T:'s ochtends = in the mornings. Morgen also means morning.
n|middag|de|afternoon|Wat doe je vanmiddag?|What are you doing this afternoon?|R:From midden (middle) + dag: the middle of the day, English "midday".
n|avond|de|evening|Ik lees in de avond.|I read in the evening.|R:Same root as English "eve" and "evening".
n|nacht|de|night|Goede nacht!|Good night!|R:English "night", German "Nacht".
n|kwartier|het|quarter of an hour|Ik wacht een kwartier.|I'll wait a quarter of an hour.|R:From French "quartier" (quarter).
n|seconde|de|second|Een seconde, alsjeblieft.|One second, please.|R:Like English "second".
n|elf||eleven|Het is elf uur.|It's eleven o'clock.|R:English "eleven", German "elf".
n|twaalf||twelve|Om twaalf uur lunchen we.|We have lunch at twelve.|R:English "twelve", German "zwölf".
n|dertien||thirteen|Mijn zoon is dertien.|My son is thirteen.|T:-tien = English -teen: dertien, veertien, vijftien.
n|vijftien||fifteen|Over vijftien minuten.|In fifteen minutes.|T:vijf + tien, like five + teen.
n|dertig||thirty|Ik ben dertig jaar.|I'm thirty years old.|T:-tig = -ty, and der- = thir-: dertig/thirty.
n|veertig||forty|Het kost veertig euro.|It costs forty euros.|T:vier becomes veer- in veertig and veertien.
n|vijftig||fifty|Vijftig procent korting!|Fifty percent off!|T:vijf + tig = five + ty.
n|eerste||first|Dit is mijn eerste les.|This is my first lesson.|R:Related to English "erst" and "earliest", German "erste".
n|tweede||second (in order)|De tweede straat links.|The second street on the left.|T:twee + -de: most order words just add -de.
n|derde||third|Ik woon op de derde verdieping.|I live on the third floor.|R:English "third", German "dritte".
n|vroeg||early|Ik sta vroeg op.|I get up early.|R:German "früh".
n|laat||late|Het is al laat.|It's already late.|R:English "late".
f|tomaat|de|tomato|Een salade met tomaat.|A salad with tomato.|R:Like English "tomato".
f|ui|de|onion|Ik snijd een ui.|I'm cutting an onion.|T:Short and tearful: ui, the onion.
f|knoflook|de|garlic|Veel knoflook, alsjeblieft.|Lots of garlic, please.|R:knof (knob) + look (leek): German "Knoblauch".
f|wortel|de|carrot; root|Konijnen eten wortels.|Rabbits eat carrots.|R:Related to English "wort" (an old word for plant). Wortel also means root.
f|sla|de|lettuce; salad|Een broodje met sla.|A sandwich with lettuce.|R:From salade; English "slaw" in coleslaw comes from Dutch "koolsla".
f|komkommer|de|cucumber|De komkommer is groen.|The cucumber is green.|R:Related to English "cucumber" (from Latin "cucumis").
f|paprika|de|bell pepper|Een rode paprika.|A red pepper.|T:In Dutch, paprika is the whole vegetable, not just the spice.
f|champignon|de|mushroom|Soep met champignons.|Mushroom soup.|R:From French "champignon".
f|sinaasappel|de|orange (fruit)|Ik pers een sinaasappel.|I'm squeezing an orange.|R:"China's apple": the fruit came to Europe from China.
f|aardbei|de|strawberry|Aardbeien met slagroom.|Strawberries with whipped cream.|R:aard (earth) + bei (berry): the berry close to the ground.
f|druif|de|grape|Een tros druiven.|A bunch of grapes.|R:Related to German "Traube".
f|citroen|de|lemon|Thee met citroen.|Tea with lemon.|T:False friend: citroen is a lemon, not a citron or a lime.
f|pasta|de|pasta|Wij eten pasta.|We're having pasta.|R:From Italian.
f|olie|de|oil|Bak het in olie.|Fry it in oil.|R:From Latin "oleum", like English "oil".
f|saus|de|sauce|Friet met saus.|Chips with sauce.|R:From French "sauce".
f|honing|de|honey|Thee met honing.|Tea with honey.|R:English "honey", German "Honig".
f|pindakaas|de|peanut butter|Brood met pindakaas.|Bread with peanut butter.|T:pinda (peanut) + kaas (cheese), though there's no cheese in it at all.
f|hagelslag|de|chocolate sprinkles|Brood met hagelslag.|Bread with chocolate sprinkles.|R:hagel (hail) + slag (strike): a hailstorm on your bread. A Dutch breakfast classic.
f|stroopwafel|de|syrup waffle|Een stroopwafel bij de koffie.|A syrup waffle with your coffee.|R:stroop (syrup) + wafel (waffle). English "waffle" comes from Dutch "wafel".
f|yoghurt|de|yoghurt|Yoghurt met fruit.|Yoghurt with fruit.|R:From Turkish, like English "yoghurt".
f|slagroom|de|whipped cream|Appeltaart met slagroom.|Apple pie with whipped cream.|R:slag (beat) + room (cream): beaten cream.
f|ijs|het|ice; ice cream|Een ijsje, alsjeblieft.|An ice cream, please.|R:English "ice", German "Eis". Een ijsje = an ice cream.
f|chocolade|de|chocolate|Ik hou van chocolade.|I love chocolate.|R:Like English "chocolate".
f|snoep|het|sweets; candy|Te veel snoep is niet gezond.|Too many sweets aren't healthy.|R:From snoepen (to nibble sweets); American "snoop" comes from it.
f|drop|de|liquorice|Nederlanders eten veel drop.|Dutch people eat a lot of liquorice.|T:Dutch liquorice is often salty (zoute drop). Try it once!
f|friet|de|chips; fries|Friet met mayonaise.|Chips with mayonnaise.|R:From French "frites".
f|broodje|het|bread roll; sandwich|Een broodje kaas.|A cheese sandwich.|R:brood + -je: a little bread.
f|maaltijd|de|meal|Een warme maaltijd.|A hot meal.|R:maal (meal) + tijd (time), English "meal".
f|recept|het|recipe; prescription|Heb je het recept?|Do you have the recipe?|T:Two meanings: a recipe from the cook, a prescription from the doctor.
f|pan|de|pan|Zet de pan op het vuur.|Put the pan on the heat.|R:The same as English "pan".
f|oven|de|oven|De taart staat in de oven.|The cake is in the oven.|R:The same as English "oven".
f|magnetron|de|microwave|Warm het op in de magnetron.|Heat it up in the microwave.|R:From "magnetron", the part inside that makes the microwaves.
f|kopje|het|cup|Een kopje thee.|A cup of tea.|R:kop (cup, head) + -je; English "cup".
f|ober|de|waiter|Ober, de rekening alstublieft!|Waiter, the bill please!|R:From German "Oberkellner" (head waiter).
f|menu|het|menu|Mag ik het menu?|May I have the menu?|R:From French, like English "menu".
f|fooi|de|tip (money)|Geef je een fooi?|Do you leave a tip?|T:In the Netherlands a tip is small and optional.
f|smaak|de|taste; flavour|Welke smaak wil je?|Which flavour would you like?|R:German "Geschmack"; English "smack" once meant taste.
f|boodschappen|de|groceries; shopping|Ik doe boodschappen.|I'm doing the grocery shopping.|T:boodschappen doen = to do the groceries. Always plural.
f|snijden||to cut|Snijd het brood.|Cut the bread.|R:German "schneiden".
f|proeven||to taste|Wil je proeven?|Would you like a taste?|R:Related to English "prove" and "probe": to test.
f|zoet||sweet|Deze appel is zoet.|This apple is sweet.|R:English "sweet", German "süß".
f|zuur||sour|De citroen is zuur.|The lemon is sour.|R:English "sour", German "sauer".
f|pittig||spicy; hot|Ik hou van pittig eten.|I like spicy food.|R:From pit (pip, kernel): food with a kick.
f|vers||fresh|Vers brood van de bakker.|Fresh bread from the baker.|R:English "fresh", German "frisch".
h|verdieping|de|floor; storey|Ik woon op de tweede verdieping.|I live on the second floor.|R:From diep (deep): another level of the house.
h|zolder|de|attic|De dozen staan op zolder.|The boxes are in the attic.|R:From Latin "solarium" (sunny upper room).
h|kelder|de|cellar; basement|De fietsen staan in de kelder.|The bikes are in the basement.|R:From Latin "cellarium", like English "cellar".
h|gang|de|hallway; corridor|Mijn jas hangt in de gang.|My coat is hanging in the hallway.|R:From gaan (to go): the place you go through.
h|woonkamer|de|living room|Wij zitten in de woonkamer.|We're sitting in the living room.|R:woon (living) + kamer (room).
h|balkon|het|balcony|Wij hebben een klein balkon.|We have a small balcony.|R:From Italian, like English "balcony".
h|gordijn|het|curtain|Doe de gordijnen dicht.|Close the curtains.|R:From Latin "cortina", like French "courtine".
h|kussen|het|pillow; cushion|Een zacht kussen.|A soft pillow.|T:Same spelling as kussen (to kiss)! Context tells you which.
h|deken|de|blanket|Ik heb het koud, waar is de deken?|I'm cold, where's the blanket?|T:A deken keeps you warm in December.
h|handdoek|de|towel|Een schone handdoek.|A clean towel.|R:hand + doek (cloth): a hand cloth.
h|zeep|de|soap|Was je handen met zeep.|Wash your hands with soap.|R:English "soap", German "Seife".
h|tandenborstel|de|toothbrush|Een nieuwe tandenborstel.|A new toothbrush.|R:tanden (teeth) + borstel (brush), English "bristle".
h|wasmachine|de|washing machine|De wasmachine is kapot.|The washing machine is broken.|R:was (wash) + machine.
h|stofzuiger|de|vacuum cleaner|Waar is de stofzuiger?|Where's the vacuum cleaner?|R:stof (dust) + zuiger (sucker): a dust sucker.
h|afwassen||to do the dishes|Wie gaat er afwassen?|Who's doing the dishes?|R:af + wassen (to wash). It splits: ik was af.
h|strijken||to iron|Ik strijk mijn shirt.|I'm ironing my shirt.|R:English "strike" (to stroke): you stroke the iron over the cloth.
h|opruimen||to tidy up|Ruim je kamer op!|Tidy your room!|R:op + ruimen (to clear), from ruim (room, space): make room.
h|huisbaas|de|landlord|De huisbaas komt morgen.|The landlord is coming tomorrow.|R:huis (house) + baas (boss).
h|buurvrouw|de|neighbour (woman)|Mijn buurvrouw heeft een hond.|My neighbour has a dog.|R:buur (neighbour) + vrouw (woman).
h|deurbel|de|doorbell|De deurbel gaat.|The doorbell is ringing.|R:deur (door) + bel (bell).
h|brievenbus|de|letterbox; mailbox|De post ligt in de brievenbus.|The post is in the letterbox.|R:brieven (letters) + bus (box).
h|verwarming|de|heating|Zet de verwarming hoger.|Turn up the heating.|R:From warm: to make warm.
h|stopcontact|het|power socket|Waar is een stopcontact?|Where's a power socket?|T:You "stop" a plug into the contact.
h|licht|het|light|Doe het licht uit.|Turn off the light.|R:English "light", German "Licht".
h|kraan|de|tap; faucet; crane|Doe de kraan dicht.|Turn off the tap.|R:Also means crane, like English "crane": old taps looked like a crane's neck.
h|vaatwasser|de|dishwasher|Zet de borden in de vaatwasser.|Put the plates in the dishwasher.|R:vaat (dishes) + wasser (washer).
h|prullenbak|de|bin; wastebasket|Gooi het in de prullenbak.|Throw it in the bin.|R:prullen (junk) + bak (tray, container).
h|plant|de|plant|Geef de plant water.|Water the plant.|R:The same as English "plant".
h|schilderij|het|painting|Een schilderij van Vermeer.|A painting by Vermeer.|R:From schilderen (to paint).
h|wekker|de|alarm clock|Mijn wekker gaat om zeven uur.|My alarm goes off at seven.|R:From wekken (to wake), English "wake".
b|koorts|de|fever|Ik heb koorts.|I have a fever.|T:Say "ik heb koorts": Dutch has a fever, it doesn't run one.
b|hoest|de|cough|Ik heb een hoest.|I have a cough.|R:German "Husten".
b|verkoudheid|de|cold (illness)|Ik heb een verkoudheid.|I have a cold.|R:From koud (cold). "Ik ben verkouden" = I have a cold.
b|griep|de|flu|Zij heeft griep.|She has the flu.|R:From French "grippe".
b|hoofdpijn|de|headache|Ik heb hoofdpijn.|I have a headache.|R:hoofd (head) + pijn (pain).
b|keelpijn|de|sore throat|Ik heb keelpijn.|I have a sore throat.|R:keel (throat, German "Kehle") + pijn (pain).
b|medicijn|het|medicine|Neem je medicijn.|Take your medicine.|R:Like English "medicine".
b|pil|de|pill|Neem twee pillen per dag.|Take two pills a day.|R:The same as English "pill".
b|tandarts|de|dentist|Ik ga naar de tandarts.|I'm going to the dentist.|R:tand (tooth) + arts (doctor).
b|wond|de|wound|De wond bloedt.|The wound is bleeding.|R:English "wound", German "Wunde".
b|bloed|het|blood|Er is bloed op mijn shirt.|There's blood on my shirt.|R:English "blood", German "Blut".
b|gebroken||broken|Mijn arm is gebroken.|My arm is broken.|R:From breken (to break).
b|gezondheid|de|health|Gezondheid is belangrijk.|Health is important.|T:Also what you say after a sneeze: "Gezondheid!" = bless you.
b|lichaam|het|body|Het menselijk lichaam.|The human body.|R:Related to English "lych-gate" (a corpse gate) and German "Leichnam".
b|nek|de|neck|Mijn nek doet pijn.|My neck hurts.|R:English "neck".
b|schouder|de|shoulder|Hij heeft pijn in zijn schouder.|He has a pain in his shoulder.|R:English "shoulder", German "Schulter".
b|knie|de|knee|Ik val op mijn knie.|I fall on my knee.|R:English "knee", German "Knie".
b|vinger|de|finger|Ik heb in mijn vinger gesneden.|I cut my finger.|R:English "finger".
b|teen|de|toe|Mijn teen doet pijn.|My toe hurts.|R:English "toe". Plural: tenen.
b|huid|de|skin|Een gevoelige huid.|Sensitive skin.|R:English "hide" (an animal's skin), German "Haut".
b|maag|de|stomach|Ik heb pijn in mijn maag.|I have a stomach ache.|R:English "maw", German "Magen".
b|rust|de|rest|Je hebt rust nodig.|You need rest.|R:English "rest", German "Rast".
b|ongeluk|het|accident; bad luck|Er is een ongeluk gebeurd.|There's been an accident.|R:on- (un-) + geluk (luck): bad luck.
b|ambulance|de|ambulance|Bel een ambulance!|Call an ambulance!|R:The same as English "ambulance".
b|verpleegkundige|de|nurse|De verpleegkundige helpt de patiënt.|The nurse helps the patient.|R:From verplegen (to nurse, care for).
b|patiënt|de|patient|De patiënt wacht.|The patient is waiting.|R:Like English "patient".
b|beterschap||get well soon|Beterschap!|Get well soon!|R:From beter (better): what you wish someone who is ill.
b|allergie|de|allergy|Ik heb een allergie voor noten.|I'm allergic to nuts.|R:Like English "allergy".
b|hoesten||to cough|Hij hoest de hele nacht.|He coughs all night.|R:From hoest (cough), German "husten".
y|salaris|het|salary|Mijn salaris komt op de 25e.|My salary comes on the 25th.|R:From Latin "salarium", like English "salary".
y|belasting|de|tax|Ik betaal belasting.|I pay tax.|R:From belasten (to load): a burden you carry.
y|contract|het|contract|Ik teken het contract.|I'm signing the contract.|R:Like English "contract".
y|sollicitatie|de|job application; interview|Ik heb morgen een sollicitatie.|I have a job interview tomorrow.|R:From Latin "sollicitare", like English "solicit".
y|solliciteren||to apply for a job|Ik solliciteer bij een bedrijf.|I'm applying to a company.|R:Like English "solicit".
y|ervaring|de|experience|Ik heb veel ervaring.|I have a lot of experience.|R:From ervaren (to experience), German "Erfahrung".
y|klant|de|customer; client|De klant is koning.|The customer is king.|T:Klantenservice = customer service.
y|bedrijf|het|company; business|Ik werk bij een groot bedrijf.|I work at a big company.|R:From bedrijven (to carry out, run).
y|fabriek|de|factory|De fabriek maakt fietsen.|The factory makes bikes.|R:From Latin "fabrica", like English "fabricate".
y|manager|de|manager|De manager is in vergadering.|The manager is in a meeting.|R:Borrowed from English.
y|afdeling|de|department|Op welke afdeling werk je?|Which department do you work in?|R:From afdelen (to divide off), English "deal" (a share).
y|taak|de|task|Dit is jouw taak.|This is your task.|R:From Medieval Latin "tasca", like English "task".
y|project|het|project|Een nieuw project.|A new project.|R:Like English "project".
y|deadline|de|deadline|De deadline is vrijdag.|The deadline is Friday.|R:Borrowed from English.
y|e-mail|de|email|Ik stuur je een e-mail.|I'll send you an email.|R:Borrowed from English.
y|bericht|het|message|Ik heb je bericht gelezen.|I've read your message.|R:From berichten (to report), German "Bericht".
y|telefoon|de|phone|Mijn telefoon is leeg.|My phone battery is dead.|R:Like English "telephone". Leeg = empty, flat.
y|vrije dag|de|day off|Morgen heb ik een vrije dag.|Tomorrow I have a day off.|R:vrij (free) + dag (day).
y|werkloos||unemployed|Hij is werkloos.|He is unemployed.|R:werk + -loos (-less): workless.
y|pensioen|het|pension; retirement|Mijn opa is met pensioen.|My grandpa is retired.|R:From French "pension".
y|korting|de|discount|Tien procent korting.|Ten percent off.|R:From korten (to shorten), kort = short.
y|bankrekening|de|bank account|Ik open een bankrekening.|I'm opening a bank account.|R:bank + rekening (account).
y|pinpas|de|debit card; bank card|Ik ben mijn pinpas kwijt.|I've lost my bank card.|R:pin (PIN) + pas (pass, card).
y|munt|de|coin|Heb je een munt van twee euro?|Do you have a two-euro coin?|R:From Latin "moneta", like English "mint".
y|briefje|het|banknote; note|Een briefje van vijftig.|A fifty-euro note.|R:brief (letter) + -je: a little paper.
y|euro|de|euro|Het kost tien euro.|It costs ten euros.|T:After a number, euro stays singular: tien euro.
y|schuld|de|debt; fault; guilt|Het is jouw schuld!|It's your fault!|R:German "Schuld"; English "should" shares the root (what you owe).
y|parttime||part-time|Ik werk parttime.|I work part-time.|R:Borrowed from English.
y|laptop|de|laptop|Mijn laptop is traag.|My laptop is slow.|R:Borrowed from English.
y|wachtwoord|het|password|Ik ben mijn wachtwoord vergeten.|I've forgotten my password.|R:wacht (watch, guard) + woord (word): a watchword.
y|scherm|het|screen|Het scherm is te klein.|The screen is too small.|R:Related to German "Schirm" (screen, umbrella), from an old word for shield.
y|toetsenbord|het|keyboard|Mijn toetsenbord werkt niet.|My keyboard doesn't work.|R:toetsen (keys) + bord (board).
y|printen||to print|Kun je dit printen?|Can you print this?|R:Borrowed from English.
y|opslaan||to save (a file)|Vergeet niet op te slaan!|Don't forget to save!|R:op + slaan (to strike): to store away. It splits: ik sla het op.
y|inloggen||to log in|Ik kan niet inloggen.|I can't log in.|R:Borrowed from English, Dutch style: ik log in.
y|vergaderen||to have a meeting|Wij vergaderen om tien uur.|We're meeting at ten.|R:Related to English "gather".
y|ontslag|het|dismissal; resignation|Hij heeft ontslag genomen.|He has resigned.|T:ontslag nemen = to resign; ontslag krijgen = to be fired.
a|zacht||soft; quiet|Het kussen is zacht.|The pillow is soft.|R:English "soft", German "sanft".
a|hard||hard; loud; fast|Praat niet zo hard!|Don't talk so loudly!|T:hard also means loud: "zet de muziek niet zo hard".
a|donker||dark|In de winter is het vroeg donker.|In winter it gets dark early.|R:German "dunkel".
a|zwaar||heavy; hard (difficult)|Mijn tas is zwaar.|My bag is heavy.|R:German "schwer".
a|breed||wide; broad|Een brede straat.|A wide street.|R:English "broad", German "breit".
a|smal||narrow|De gracht is smal.|The canal is narrow.|R:English "small" once meant thin or narrow.
a|dik||thick; fat|Een dik boek.|A thick book.|R:English "thick", German "dick".
a|dun||thin|Een dunne jas.|A thin coat.|R:English "thin", German "dünn".
a|hoog||high; tall|Het gebouw is hoog.|The building is tall.|R:English "high", German "hoch".
a|laag||low|De prijzen zijn laag.|The prices are low.|R:English "low".
a|diep||deep|Het water is diep.|The water is deep.|R:English "deep", German "tief".
a|vol||full|De trein is vol.|The train is full.|R:English "full", German "voll".
a|leeg||empty; flat (battery)|Mijn telefoon is leeg.|My phone battery is flat.|R:German "leer".
a|rijk||rich|Hij is heel rijk.|He's very rich.|R:English "rich", German "reich".
a|sterk||strong|Zij is sterk.|She is strong.|R:English "stark", German "stark".
a|zwak||weak|Ik voel me zwak.|I feel weak.|R:German "schwach".
a|stil||quiet; still|Het is stil in huis.|It's quiet in the house.|R:English "still", German "still".
a|bijzonder||special|Dat is een bijzondere dag.|That's a special day.|T:"Niet zo bijzonder" = nothing special.
a|normaal||normal|Dat is heel normaal.|That's very normal.|R:Like English "normal".
a|gewoon||ordinary; just; simply|Ik doe gewoon mijn best.|I just do my best.|T:gewoon is everywhere in Dutch: "Doe maar gewoon" = just act normal.
a|vreemd||strange; foreign|Wat vreemd!|How strange!|R:German "fremd". Een vreemde taal = a foreign language.
a|bekend||known; well-known|Hij is bekend in Nederland.|He's well known in the Netherlands.|R:From kennen (to know), German "bekannt".
a|beroemd||famous|Een beroemde schilder.|A famous painter.|R:From roem (fame), German "berühmt".
a|vrij||free; off|Ben je morgen vrij?|Are you off tomorrow?|R:English "free", German "frei".
a|bezet||occupied; taken|Is deze plaats bezet?|Is this seat taken?|R:German "besetzt", like English "beset".
a|kapot||broken|Mijn fiets is kapot.|My bike is broken.|R:From French "capot"; English "kaput" came via German.
a|klaar||ready; finished|Ben je klaar?|Are you ready?|R:English "clear", German "klar".
a|zeker||sure; certain|Weet je het zeker?|Are you sure?|R:From Latin "securus", like English "secure".
a|mogelijk||possible|Is dat mogelijk?|Is that possible?|R:From mogen (may): what may be.
a|onmogelijk||impossible|Dat is onmogelijk.|That's impossible.|R:on- (un-) + mogelijk (possible).
a|echt||real; really|Is dat echt waar?|Is that really true?|T:echt is a common booster: "echt lekker" = really tasty.
a|juist||correct; just right|Dat is het juiste antwoord.|That's the correct answer.|R:From Latin "iustus", like English "just".
a|fout||wrong; a mistake|Dat is fout.|That's wrong.|R:From French "faute", like English "fault".
a|anders||different; otherwise|Het is hier anders.|It's different here.|R:From ander (other), German "anders".
a|hetzelfde||the same|Wij willen hetzelfde.|We want the same.|R:het + zelfde (same), English "self".
a|eigen||own|Ik heb mijn eigen kamer.|I have my own room.|R:German "eigen"; English "own" comes from the same root.
a|veilig||safe|Is het hier veilig?|Is it safe here?|T:Veilig fietsen = cycling safely; veiligheid = safety.
a|gevaarlijk||dangerous|Dat is gevaarlijk!|That's dangerous!|R:From gevaar (danger), German "gefährlich".
a|oranje||orange|Het Nederlandse elftal speelt in het oranje.|The Dutch team plays in orange.|R:From French "orange", first the name of the fruit. It is the national colour because of the royal House of Orange.
a|bruin||brown|Bruin brood is gezond.|Brown bread is healthy.|R:English "brown", German "braun".
a|grijs||grey|De lucht is grijs.|The sky is grey.|R:Related to French "gris" (grey).
a|roze||pink|Een roze jurk.|A pink dress.|R:From French "rose" (the flower).
a|paars||purple|Paarse bloemen.|Purple flowers.|T:Think of purple pears: paars.
s|als||if; when; as|Als het regent, blijf ik thuis.|If it rains, I'll stay home.|T:After als the verb goes to the end: als het regent.
s|dan||then; than|Eerst eten, dan werken.|First eat, then work.|R:English "then" and "than", German "dann".
s|want||because; for|Ik blijf thuis, want ik ben ziek.|I'm staying home, because I'm ill.|T:want keeps normal word order; omdat sends the verb to the end.
s|toen||then; when (past)|Toen ik jong was, woonde ik in China.|When I was young, I lived in China.|T:Use toen for one moment in the past; als for now or the future.
s|nog||still; yet; more|Ik ben nog niet klaar.|I'm not ready yet.|R:German "noch". "Nog een koffie" = another coffee.
s|al||already; all|Ik ben al klaar.|I'm already done.|T:al = already (sooner than expected), pas = only just (later than expected).
s|pas||only just; not until|Ik ben pas om tien uur thuis.|I won't be home until ten.|T:The opposite of al: later than you'd expect.
s|welke||which|Welke trein moet ik nemen?|Which train should I take?|R:German "welche", English "which". Welk with het-words.
s|deze||this; these|Deze fiets is nieuw.|This bike is new.|T:deze with de-words (deze fiets), dit with het-words (dit huis).
s|dit||this|Dit huis is oud.|This house is old.|T:dit with het-words, deze with de-words.
s|die||that; those|Die man is mijn buurman.|That man is my neighbour.|T:die with de-words, dat with het-words.
s|dat||that|Dat boek is van mij.|That book is mine.|R:English "that", German "das".
s|hun||their|Dat is hun huis.|That's their house.|T:hun = their. In standard Dutch, "they" is zij, not hun.
s|onze||our|Onze tuin is klein.|Our garden is small.|T:onze with de-words (onze tuin), ons with het-words (ons huis).
s|iemand||someone; somebody|Is er iemand thuis?|Is anybody home?|R:ie (ever) + man: "any man".
s|niemand||nobody; no one|Er is niemand thuis.|Nobody's home.|R:niet + iemand: not anyone.
s|iedereen||everyone; everybody|Iedereen is welkom.|Everyone is welcome.|R:ieder (each, every) + een (one).
s|overal||everywhere|Overal fietsen!|Bikes everywhere!|R:over + al: "over all", like German "überall".
s|nergens||nowhere|Ik kan mijn sleutel nergens vinden.|I can't find my key anywhere.|T:The opposite of overal.
s|samen||together|Wij eten samen.|We eat together.|R:German "zusammen", English "same".
s|alleen||alone; only|Ik woon alleen.|I live alone.|R:al (all) + een (one): "all one", like English "alone".
s|bijna||almost|Ik ben bijna klaar.|I'm almost done.|T:bij (near) + na (close): nearly there.
s|natuurlijk||of course; natural|Natuurlijk help ik je!|Of course I'll help you!|R:From natuur (nature), like English "naturally".
s|eigenlijk||actually|Eigenlijk heb ik geen tijd.|Actually, I don't have time.|R:German "eigentlich". A favourite Dutch filler word.
s|meestal||usually; mostly|Ik fiets meestal naar mijn werk.|I usually cycle to work.|R:meest (most) + al.
s|vaak||often|Ik ga vaak naar de markt.|I often go to the market.|T:vaak = often; soms = sometimes; nooit = never.
s|zelf||self; myself|Ik doe het zelf.|I'll do it myself.|R:English "self", German "selbst".
s|elke||every; each|Ik werk elke dag.|I work every day.|T:elke with de-words (elke dag), elk with het-words (elk jaar).
s|tussen||between|Tussen de bakker en de bank.|Between the baker's and the bank.|R:German "zwischen", English "betwixt".
s|naast||next to; beside|Ik woon naast de school.|I live next to the school.|R:Related to English "next" and "nigh".
s|achter||behind|De fiets staat achter het huis.|The bike is behind the house.|R:Related to English "after" and a ship's "aft".
s|tegen||against|Ik ben tegen dit plan.|I'm against this plan.|R:German "gegen".
s|door||through; by|Wij fietsen door het park.|We're cycling through the park.|R:English "through" and "thorough", German "durch".
s|tijdens||during|Tijdens de les.|During the lesson.|R:From tijd (time).
s|sinds||since|Ik woon hier sinds 2023.|I've lived here since 2023.|R:English "since", German "seit".
s|tot||until; to|Tot morgen!|See you tomorrow! (until tomorrow)|T:tot = until: tot morgen, tot ziens, tot straks.
s|om||at (time); around|Om acht uur.|At eight o'clock.|T:om + time: om acht uur. Also around: om de hoek.
p|kleinkind|het|grandchild|Oma heeft vier kleinkinderen.|Grandma has four grandchildren.|R:klein (small) + kind (child).
p|neef|de|nephew; male cousin|Mijn neef woont in Groningen.|My cousin lives in Groningen.|R:Related to English "nephew". One word for nephew and cousin.
p|nicht|de|niece; female cousin|Mijn nicht is twaalf.|My niece is twelve.|R:Related to English "niece". One word for niece and cousin.
p|partner|de|partner|Mijn partner werkt in Den Haag.|My partner works in The Hague.|R:Borrowed from English.
p|volwassene|de|adult|Een kaartje voor twee volwassenen.|A ticket for two adults.|R:From volwassen: vol (fully) + gewassen (grown, an old meaning of wassen).
p|tiener|de|teenager|Mijn dochter is een tiener.|My daughter is a teenager.|T:From the -tien numbers (dertien to negentien), like English "teen".
p|buitenlander|de|foreigner|Er wonen veel buitenlanders in Delft.|Many foreigners live in Delft.|R:buiten (outside) + land + -er: someone from outside the country.
p|Nederlander|de|Dutch person|Hij is Nederlander.|He is Dutch.|T:Nederlands = Dutch (language, adjective); Nederlander = a Dutch person.
p|gast|de|guest|Wij hebben gasten.|We have guests.|R:English "guest", German "Gast".
p|kennis|de|acquaintance; knowledge|Hij is een kennis van mij.|He's an acquaintance of mine.|R:From kennen (to know): someone you know, or what you know.
p|bezoek|het|visit; visitors|Wij krijgen bezoek.|We're getting visitors.|R:From bezoeken (to visit).
p|gesprek|het|conversation|Een goed gesprek.|A good conversation.|R:From spreken (to speak), German "Gespräch".
p|ruzie|de|argument; quarrel|Zij hebben ruzie.|They're having an argument.|T:ruzie hebben = to have an argument; ruzie maken = to start one.
p|afscheid|het|farewell; goodbye|Afscheid nemen is moeilijk.|Saying goodbye is hard.|R:af + scheiden (to part), like English "shed".
p|bruiloft|de|wedding|De bruiloft is in juni.|The wedding is in June.|R:From bruid (bride), English "bride".
p|begrafenis|de|funeral|De begrafenis is morgen.|The funeral is tomorrow.|R:From begraven (to bury), English "grave".
p|geboren||born|Ik ben geboren in 1995.|I was born in 1995.|R:English "born", German "geboren". Note: Dutch says "I am born".
p|samenwonen||to live together|Zij wonen samen.|They live together.|R:samen (together) + wonen (to live). It splits: wij wonen samen.
p|scheiden||to divorce; to separate|Mijn ouders zijn gescheiden.|My parents are divorced.|R:English "shed" (to part), German "scheiden".
t|vertraging|de|delay|De trein heeft vertraging.|The train is delayed.|R:From traag (slow): making slow.
t|perron|het|platform|De trein vertrekt van perron 4.|The train leaves from platform 4.|R:From French "perron".
t|spoor|het|track; platform|Spoor 5b.|Track 5b.|R:English "spoor" (a track left by an animal) comes from Dutch.
t|overstappen||to change (trains)|In Utrecht moet je overstappen.|You have to change in Utrecht.|R:over + stappen (to step): step over to another train.
t|instappen||to get on; to board|Instappen, alstublieft!|All aboard, please!|R:in + stappen (to step).
t|uitstappen||to get off|Ik stap uit in Leiden.|I'm getting off in Leiden.|R:uit (out) + stappen (to step).
t|OV-chipkaart|de|public transport card|Check in met je OV-chipkaart.|Check in with your public transport card.|T:OV = openbaar vervoer (public transport). Don't forget to check out!
t|retourtje|het|return ticket|Een retourtje Amsterdam, alstublieft.|A return to Amsterdam, please.|R:From French "retour" (return) + -je.
t|tram|de|tram|Neem tram 1 naar Den Haag.|Take tram 1 to The Hague.|R:Like English "tram".
t|metro|de|metro; underground|De metro is snel.|The metro is fast.|R:Like English "metro".
t|boot|de|boat|Wij gaan met de boot.|We're going by boat.|R:English "boat".
t|taxi|de|taxi|Zullen we een taxi nemen?|Shall we take a taxi?|R:Like English "taxi".
t|vliegveld|het|airport|Hoe kom ik bij het vliegveld?|How do I get to the airport?|R:vlieg (fly) + veld (field): an airfield.
t|grens|de|border|De grens met België.|The border with Belgium.|R:German "Grenze"; both come from a Slavic word for border.
t|rijbewijs|het|driving licence|Heb je een rijbewijs?|Do you have a driving licence?|R:rij (drive) + bewijs (proof).
t|parkeren||to park|Waar kan ik parkeren?|Where can I park?|R:Like English "park".
t|benzine|de|petrol; gasoline|De benzine is duur.|Petrol is expensive.|R:Like German "Benzin".
t|verkeer|het|traffic|Er is veel verkeer.|There's a lot of traffic.|R:ver- + keren (to turn): coming and going.
t|file|de|traffic jam|Ik sta in de file.|I'm stuck in a traffic jam.|R:From French "file" (row, queue). Not a computer file!
t|toerist|de|tourist|Amsterdam heeft veel toeristen.|Amsterdam has lots of tourists.|R:Like English "tourist".
t|bezienswaardigheid|de|sight; attraction|De molens zijn een bezienswaardigheid.|The windmills are a sight to see.|R:be-zien (to look at) + waardig (worth): worth seeing.
t|plattegrond|de|street map; floor plan|Heb je een plattegrond van de stad?|Do you have a map of the city?|R:plat (flat) + grond (ground): the ground drawn flat.
t|noorden|het|north|Groningen ligt in het noorden.|Groningen is in the north.|R:English "north".
t|zuiden|het|south|Maastricht ligt in het zuiden.|Maastricht is in the south.|R:English "south" (ui for ou again).
t|oosten|het|east|De zon komt op in het oosten.|The sun rises in the east.|R:English "east".
t|westen|het|west|De zon gaat onder in het westen.|The sun sets in the west.|R:English "west".
w|cursus|de|course|Ik doe een cursus Nederlands.|I'm taking a Dutch course.|R:From Latin "cursus", like English "course".
w|opleiding|de|training; education|Welke opleiding doe je?|What are you studying?|R:op + leiden (to lead): leading someone up.
w|diploma|het|diploma; certificate|Ik heb mijn diploma gehaald!|I got my diploma!|R:Like English "diploma".
w|cijfer|het|grade; figure; number|Ik heb een acht voor mijn toets.|I got an eight on my test.|R:From Arabic "sifr", like English "cipher". Dutch grades go from 1 to 10.
w|toets|de|test; quiz|Morgen heb ik een toets.|Tomorrow I have a test.|T:Also a key on a keyboard: toetsenbord.
w|oefening|de|exercise|Maak oefening drie.|Do exercise three.|R:From oefenen (to practise).
w|voorbeeld|het|example|Kun je een voorbeeld geven?|Can you give an example?|R:voor (before) + beeld (image): a picture held up in front.
w|betekenis|de|meaning|Wat is de betekenis van dit woord?|What's the meaning of this word?|R:From betekenen (to mean).
w|uitspraak|de|pronunciation; statement|Mijn uitspraak is niet goed.|My pronunciation isn't good.|R:uit (out) + spraak (speech): speaking out.
w|grammatica|de|grammar|De grammatica is moeilijk.|The grammar is difficult.|R:Like English "grammar".
w|woordenboek|het|dictionary|Zoek het op in het woordenboek.|Look it up in the dictionary.|R:woorden (words) + boek (book).
w|spelling|de|spelling|Let op je spelling!|Watch your spelling!|R:Like English "spelling".
w|slagen||to pass (an exam)|Ik ben geslaagd!|I passed!|T:slagen voor een examen = to pass an exam.
w|zakken||to fail (an exam)|Hij is gezakt voor zijn examen.|He failed his exam.|T:zakken = to drop: the opposite of slagen.
w|aanmelden||to sign up; to register|Ik meld me aan voor de cursus.|I'm signing up for the course.|R:aan + melden (to report). It splits: ik meld me aan.
w|onderzoek|het|research; examination|Ik doe onderzoek aan de universiteit.|I do research at the university.|R:onder (under) + zoek (search): searching underneath.
w|docent|de|teacher; lecturer|De docent legt het uit.|The teacher explains it.|R:From Latin "docere" (to teach), like English "doctor".
w|klas|de|class|Er zitten twintig kinderen in de klas.|There are twenty children in the class.|R:Like English "class".
w|schrift|het|notebook; writing|Schrijf het in je schrift.|Write it in your notebook.|R:From schrijven (to write), German "Schrift".
v|aankomen||to arrive|Hoe laat kom je aan?|What time do you arrive?|R:aan (at) + komen (to come). It splits: ik kom aan.
v|vertrekken||to leave; to depart|De trein vertrekt om acht uur.|The train leaves at eight.|R:ver- + trekken (to pull, travel). English "trek" comes from Dutch.
v|verliezen||to lose|Ik verlies altijd mijn sleutels.|I always lose my keys.|R:English "lose" and "forlorn", German "verlieren".
v|winnen||to win|Wie heeft gewonnen?|Who won?|R:English "win", German "gewinnen".
v|vallen||to fall|Pas op, je valt!|Watch out, you'll fall!|R:English "fall", German "fallen".
v|springen||to jump|De kat springt op de tafel.|The cat jumps onto the table.|R:English "spring" (to jump), German "springen".
v|gooien||to throw|Gooi de bal!|Throw the ball!|T:Gooi het weg = throw it away.
v|vangen||to catch|Kun je de bal vangen?|Can you catch the ball?|R:German "fangen"; English "fang" (what catches prey).
v|duwen||to push|Duw de deur open.|Push the door open.|T:On doors: duwen = push, trekken = pull.
v|trekken||to pull|Trek aan het touw.|Pull the rope.|R:English "trek" comes from Dutch trekken.
v|tillen||to lift|Ik kan dit niet tillen.|I can't lift this.|T:tillen = to lift. Bend your knees when you tillen something heavy!
v|breken||to break|Ik heb mijn telefoon gebroken.|I've broken my phone.|R:English "break", German "brechen".
v|repareren||to repair|Kun je mijn fiets repareren?|Can you repair my bike?|R:Like English "repair".
v|bouwen||to build|Zij bouwen een nieuw huis.|They're building a new house.|R:German "bauen"; English "bower" and "neighbour" (near-dweller) share the root.
v|groeien||to grow|De plant groeit snel.|The plant is growing fast.|R:English "grow".
v|ontmoeten||to meet|Leuk je te ontmoeten!|Nice to meet you!|R:Related to English "meet".
v|kussen||to kiss|Zij kust haar kind.|She kisses her child.|T:Same spelling as het kussen (pillow). In NL friends greet with three kisses.
v|knuffelen||to hug; to cuddle|De kinderen knuffelen de hond.|The children are cuddling the dog.|T:Een knuffel = a hug, or a cuddly toy.
v|roepen||to call (out); to shout|Hij roept mijn naam.|He calls my name.|R:German "rufen".
v|schreeuwen||to scream; to yell|Schreeuw niet zo!|Don't yell like that!|T:schreeuwen = to yell; een schreeuw = a scream.
v|fluisteren||to whisper|Zij fluistert iets.|She's whispering something.|T:fluisteren sounds soft and hissy, like a whisper.
v|dromen||to dream|Ik droom van een reis.|I dream of a trip.|R:English "dream", German "träumen".
v|wakker worden||to wake up|Ik word om zeven uur wakker.|I wake up at seven.|R:wakker (awake) + worden (to become): to become awake.
v|opstaan||to get up|Ik sta vroeg op.|I get up early.|R:op (up) + staan (to stand): to stand up. It splits: ik sta op.
v|aankleden||to get dressed|Ik kleed me aan.|I'm getting dressed.|R:aan + kleden, from kleren (clothes).
v|douchen||to shower|Ik douche elke ochtend.|I shower every morning.|R:From de douche (shower).
v|poetsen||to brush; to polish|Ik poets mijn tanden.|I brush my teeth.|R:Related to German "putzen" (to clean).
v|rusten||to rest|Je moet even rusten.|You should rest for a while.|R:English "rest".
v|klimmen||to climb|De kat klimt in de boom.|The cat climbs the tree.|R:English "climb".
v|vliegen||to fly|Wij vliegen naar Spanje.|We're flying to Spain.|R:English "fly", German "fliegen".
v|varen||to sail; to go by boat|Wij varen door de grachten.|We're going on a boat through the canals.|R:English "fare" (to travel), as in "farewell".
v|delen||to share; to divide|Wij delen een taart.|We're sharing a cake.|R:From deel (part), English "deal".
v|tellen||to count|Tel tot tien.|Count to ten.|R:English "tell" (as in bank teller: someone who counts).
v|meten||to measure|Meet de kamer.|Measure the room.|R:English "mete", German "messen".
v|wegen||to weigh|Hoeveel weeg je?|How much do you weigh?|R:English "weigh", German "wiegen".
v|vullen||to fill|Vul het glas.|Fill the glass.|R:English "fill", German "füllen".
v|plakken||to stick; to glue|Plak de foto in het boek.|Stick the photo in the book.|T:plakken = stick; een pleister plakken = put on a plaster.
v|knippen||to cut (with scissors)|Ik laat mijn haar knippen.|I'm getting my hair cut.|T:knippen with scissors, snijden with a knife.
v|herinneren||to remember; to remind|Ik herinner me haar naam niet.|I don't remember her name.|R:her- + inner: to bring back inside your mind.
v|beloven||to promise|Ik beloof het.|I promise.|R:German "geloben". Een belofte = a promise.
v|verwachten||to expect|Ik verwacht een pakket.|I'm expecting a parcel.|R:ver- + wachten (to wait): to wait for something.
v|besluiten||to decide|Wij hebben besloten te verhuizen.|We've decided to move.|R:be- + sluiten (to close): to close the matter.
v|regelen||to arrange; to sort out|Ik regel het wel.|I'll sort it out.|R:From regel (rule), like English "regulate".
v|organiseren||to organise|Wij organiseren een feest.|We're organising a party.|R:Like English "organise".
v|controleren||to check|Controleer je antwoord.|Check your answer.|R:Like English "control", which once meant to check.
v|vergelijken||to compare|Vergelijk de prijzen.|Compare the prices.|R:ver- + gelijk (equal, alike), English "like".
v|beschrijven||to describe|Beschrijf je huis.|Describe your house.|R:be- + schrijven (to write), like Latin "describere".
v|vertalen||to translate|Kun je dit vertalen?|Can you translate this?|R:ver- + taal (language): to put into another language.
v|noemen||to name; to call|Wij noemen hem Bob.|We call him Bob.|R:From naam (name), German "nennen".
v|heten||to be called|Hoe heet je?|What's your name?|R:Related to old English "hight" (named) and German "heißen".
v|lijken||to seem; to look like|Je lijkt op je moeder.|You look like your mother.|R:From gelijk (alike), English "like".
v|missen||to miss|Ik mis mijn familie.|I miss my family.|R:English "miss".
v|verbieden||to forbid|Roken is hier verboden.|Smoking is forbidden here.|R:English "forbid", German "verbieten".
v|durven||to dare|Ik durf het niet.|I don't dare.|R:It took the place of an old verb "dorren", the relative of English "dare".
v|hoeven||to need to (with niet)|Je hoeft niet te komen.|You don't need to come.|T:Mostly with niet or geen: "je hoeft niet" = you don't have to.
v|zullen||shall; will|Zullen we gaan?|Shall we go?|R:English "shall", German "sollen".
r|nieuws|het|news|Heb je het nieuws gezien?|Have you seen the news?|R:From nieuw (new), like English "news".
r|krant|de|newspaper|Ik lees de krant.|I'm reading the newspaper.|R:From French "courant" (current), as in old news-sheets.
r|regering|de|government|De regering heeft een nieuw plan.|The government has a new plan.|R:From regeren (to rule), Latin "regere".
r|politiek|de|politics|Ik ben niet zo geïnteresseerd in politiek.|I'm not very interested in politics.|R:Like English "politics".
r|partij|de|party (political)|Op welke partij stem je?|Which party are you voting for?|T:Political party. A birthday party is een feest.
r|verkiezingen|de|elections|De verkiezingen zijn in maart.|The elections are in March.|R:From kiezen (to choose).
r|stemmen||to vote|Ik ga stemmen.|I'm going to vote.|R:From stem (voice): to give your voice.
r|wet|de|law|Dat is tegen de wet.|That's against the law.|T:wet = law; wettelijk = legal. Not English "wet" (that's nat)!
r|rechter|de|judge|De rechter besluit.|The judge decides.|R:From recht (right, justice).
r|koning|de|king|De koning heet Willem-Alexander.|The king is called Willem-Alexander.|R:English "king", German "König".
r|koningin|de|queen|De koningin heet Máxima.|The queen is called Máxima.|R:koning + -in (feminine ending).
r|provincie|de|province|Nederland heeft twaalf provincies.|The Netherlands has twelve provinces.|R:Like English "province".
r|burgemeester|de|mayor|De burgemeester opent het feest.|The mayor opens the festival.|R:burger (citizen) + meester (master), German "Bürgermeister".
r|economie|de|economy|De economie groeit.|The economy is growing.|R:Like English "economy".
r|crisis|de|crisis|Er is een woningcrisis.|There is a housing crisis.|R:Like English "crisis".
r|oorlog|de|war|De Tweede Wereldoorlog.|The Second World War.|T:oorlog = war; vrede = peace.
r|vrede|de|peace|Wij willen vrede.|We want peace.|R:German "Friede"; English "Frederick" (peace ruler) keeps it.
r|vrijheid|de|freedom|Vrijheid is belangrijk.|Freedom is important.|R:vrij (free) + -heid (-hood): freedom.
r|democratie|de|democracy|Nederland is een democratie.|The Netherlands is a democracy.|R:Like English "democracy".
r|milieu|het|environment|Wij moeten het milieu beschermen.|We must protect the environment.|R:From French "milieu" (surroundings).
r|klimaat|het|climate|Het klimaat verandert.|The climate is changing.|R:Like English "climate".
r|energie|de|energy|Energie is duur geworden.|Energy has become expensive.|R:Like English "energy".
r|vluchteling|de|refugee|Hij is een vluchteling uit Syrië.|He is a refugee from Syria.|R:From vluchten (to flee), English "flight".
r|inburgering|de|civic integration|Ik doe mijn inburgering.|I'm doing my civic integration course.|R:in + burger (citizen): becoming a citizen.
r|nationaliteit|de|nationality|Wat is je nationaliteit?|What's your nationality?|R:Like English "nationality".
r|cultuur|de|culture|De Nederlandse cultuur.|Dutch culture.|R:Like English "culture".
r|religie|de|religion|Iedereen mag zijn eigen religie hebben.|Everyone may have their own religion.|R:Like English "religion".
r|moskee|de|mosque|De moskee is in het centrum.|The mosque is in the centre.|R:Like English "mosque".
r|feestdag|de|public holiday|Morgen is een feestdag.|Tomorrow is a public holiday.|R:feest (party) + dag (day).
r|samenleving|de|society|Wij leven in een vrije samenleving.|We live in a free society.|R:samen (together) + leven (to live): living together.
r|vrijwilliger|de|volunteer|Ik werk als vrijwilliger.|I work as a volunteer.|R:vrij (free) + willig (willing): freely willing.
r|demonstratie|de|demonstration|Er is een demonstratie op het plein.|There's a demonstration on the square.|R:Like English "demonstration".
r|staking|de|strike|Er is een staking bij de NS.|There's a strike at the Dutch railways.|R:From staken (to stop): stopping work.
r|wereld|de|world|De wereld is groot.|The world is big.|R:English "world", German "Welt".
e|natuur|de|nature|Ik hou van de natuur.|I love nature.|R:Like English "nature".
e|bos|het|forest; woods|Wij wandelen in het bos.|We're walking in the woods.|R:English "bush", German "Busch".
e|veld|het|field|Koeien in het veld.|Cows in the field.|R:English "field", German "Feld".
e|berg|de|mountain|Nederland heeft geen bergen.|The Netherlands has no mountains.|R:German "Berg". English "iceberg" comes from Dutch "ijsberg" (ice mountain).
e|heuvel|de|hill|De Vaalserberg is een heuvel.|The Vaalserberg is a hill.|T:The highest point of the European Netherlands, the Vaalserberg, is only about 322 metres.
e|rivier|de|river|De Rijn is een grote rivier.|The Rhine is a big river.|R:From French "rivière", like English "river".
e|meer|het|lake|Wij zwemmen in het meer.|We're swimming in the lake.|R:English "mere" (a lake), German "Meer" (sea).
e|kanaal|het|canal; channel|Het kanaal naar de zee.|The canal to the sea.|R:Like English "canal" and "channel".
e|dijk|de|dike; dyke|De dijk beschermt het land.|The dike protects the land.|R:English "dyke" and "ditch" come from the same word.
e|duin|de|dune|Achter de duinen ligt het strand.|The beach is behind the dunes.|R:English "dune" comes from Middle Dutch "dune".
e|molen|de|windmill; mill|Kinderdijk heeft veel molens.|Kinderdijk has many windmills.|R:English "mill", from Latin "molina".
e|polder|de|polder|Een polder is land onder zeeniveau.|A polder is land below sea level.|R:A Dutch word the world borrowed: land won from the water.
e|eiland|het|island|Texel is een eiland.|Texel is an island.|R:English "island" (the s was added later), German "Eiland".
e|steen|de|stone|Een huis van steen.|A stone house.|R:English "stone", German "Stein".
e|zand|het|sand|Het zand is warm.|The sand is warm.|T:z for s: zand/sand.
e|blad|het|leaf; sheet|De bladeren vallen.|The leaves are falling.|R:English "blade" (of grass), German "Blatt".
e|tak|de|branch|Een vogel op een tak.|A bird on a branch.|T:een tak = a branch; een takje = a twig.
e|eend|de|duck|De eenden zwemmen in de gracht.|The ducks are swimming in the canal.|R:German "Ente".
e|schaap|het|sheep|De schapen staan op de dijk.|The sheep are on the dike.|R:English "sheep", German "Schaf".
e|varken|het|pig|Een varken in de modder.|A pig in the mud.|R:English "farrow" (a litter of pigs) shares the root.
e|konijn|het|rabbit|Het konijn eet een wortel.|The rabbit is eating a carrot.|R:English "coney", an old word for rabbit, from Latin "cuniculus".
e|muis|de|mouse|Er zit een muis in de keuken.|There's a mouse in the kitchen.|T:ui for ou: muis/mouse.
e|vlinder|de|butterfly|Een mooie vlinder.|A beautiful butterfly.|T:A vlinder flutters and flies (vliegt).
e|mug|de|mosquito|Ik ben gestoken door een mug.|I was bitten by a mosquito.|R:Related to English "midge".
e|storm|de|storm|Er komt een storm.|A storm is coming.|R:The same as English "storm".
e|onweer|het|thunderstorm|Er is onweer.|There's a thunderstorm.|R:on- (bad) + weer (weather): bad weather.
e|mist|de|fog; mist|Er is veel mist vanochtend.|There's a lot of fog this morning.|R:English "mist".
e|temperatuur|de|temperature|De temperatuur is tien graden.|The temperature is ten degrees.|R:Like English "temperature".
e|graad|de|degree|Het is twintig graden.|It's twenty degrees.|R:From Latin "gradus", like English "grade".
y|internet|het|internet|Het internet werkt niet.|The internet isn't working.|R:Borrowed from English.
y|website|de|website|Kijk op de website.|Check the website.|R:Borrowed from English.
y|app|de|app|Download de app.|Download the app.|R:Borrowed from English.
y|account|het|account|Maak een account aan.|Create an account.|R:Borrowed from English.
y|bestand|het|file (computer)|Stuur me het bestand.|Send me the file.|T:A computer file is een bestand; a traffic jam is een file!
y|map|de|folder|Zet het in de map.|Put it in the folder.|T:False friend: een map is a folder; a map is een kaart.
y|downloaden||to download|Ik download het bestand.|I'm downloading the file.|R:Borrowed from English.
y|klikken||to click|Klik op de knop.|Click the button.|R:English "click".
y|typen||to type|Ik typ een e-mail.|I'm typing an email.|R:Borrowed from English.
y|opladen||to charge (a battery)|Ik moet mijn telefoon opladen.|I need to charge my phone.|R:op + laden (to load): to load up.
y|oplader|de|charger|Heb je een oplader?|Do you have a charger?|R:From opladen (to charge).
y|batterij|de|battery|De batterij is leeg.|The battery is flat.|R:Like English "battery".
y|camera|de|camera|Mijn camera is kapot.|My camera is broken.|R:Like English "camera".
y|appen||to text (via an app)|Ik app je straks.|I'll message you later.|T:Dutch made a verb from "app": appen = to send a chat message.
y|videobellen||to video call|Ik videobel met mijn ouders.|I'm video calling my parents.|R:video + bellen (to call).
d|tijd|de|time|Ik heb geen tijd.|I don't have time.|R:English "tide" (an old word for time, as in "Yuletide").
d|keer|de|time (occasion)|Ik ben er drie keer geweest.|I've been there three times.|T:tijd = time on the clock; keer = how many times.
d|manier|de|way; manner|Op deze manier.|In this way.|R:From French "manière", like English "manner".
d|deel|het|part|Een deel van het geld.|Part of the money.|R:English "deal" (a share), German "Teil".
d|stuk|het|piece|Een stuk taart.|A piece of cake.|R:German "Stück". Kapot = stuk too: "mijn fiets is stuk".
d|soort|de|kind; sort|Wat voor soort muziek?|What kind of music?|R:Like English "sort".
d|kant|de|side|Aan de andere kant.|On the other side.|R:English "cant" (a slope, edge).
d|plaats|de|place; seat|Is deze plaats vrij?|Is this seat free?|R:From French "place", like English "place".
d|ding|het|thing|Wat is dat voor ding?|What's that thing?|R:English "thing", German "Ding".
d|idee|het|idea|Goed idee!|Good idea!|R:Like English "idea".
d|probleem|het|problem|Geen probleem.|No problem.|R:Like English "problem".
d|oplossing|de|solution|Wij zoeken een oplossing.|We're looking for a solution.|R:op + lossen (to loosen): to loosen a knot.
d|reden|de|reason|Wat is de reden?|What's the reason?|R:From Latin "ratio", like English "reason".
d|kans|de|chance|Dit is je kans!|This is your chance!|R:From French "chance".
d|verschil|het|difference|Wat is het verschil?|What's the difference?|R:From verschillen (to differ).
d|voordeel|het|advantage|Het voordeel is dat het goedkoop is.|The advantage is that it's cheap.|R:voor (for) + deel (part): a part in your favour.
d|nadeel|het|disadvantage|Het nadeel is de prijs.|The disadvantage is the price.|R:na (after, against) + deel (part).
d|keuze|de|choice|Je hebt de keuze.|You have the choice.|R:From kiezen (to choose).
d|mening|de|opinion|Wat is jouw mening?|What's your opinion?|R:From menen (to mean, think), English "mean".
d|gewoonte|de|habit; custom|Dat is een Nederlandse gewoonte.|That's a Dutch custom.|R:From gewoon (usual, ordinary).
d|regel|de|rule; line|Dat is de regel.|That's the rule.|R:From Latin "regula", like English "rule".
d|plan|het|plan|Wat is het plan?|What's the plan?|R:Like English "plan".
d|doel|het|goal; aim|Mijn doel is A2.|My goal is A2.|T:doel = goal: in football too, though doelpunt is the goal scored.
d|resultaat|het|result|Het resultaat is goed.|The result is good.|R:Like English "result".
d|informatie|de|information|Meer informatie op de website.|More information on the website.|R:Like English "information".
d|aandacht|de|attention|Mag ik even jullie aandacht?|May I have your attention?|R:aan (on) + dacht (thought), from denken.
d|hulp|de|help|Heb je hulp nodig?|Do you need help?|R:English "help".
d|toekomst|de|future|In de toekomst.|In the future.|R:toe (to) + komst (coming): what's coming to us.
d|verleden|het|past|In het verleden.|In the past.|R:From verlijden (to pass by).
d|begin|het|beginning; start|Aan het begin van de les.|At the start of the lesson.|R:English "begin".
d|einde|het|end|Aan het einde van de straat.|At the end of the street.|R:English "end", German "Ende".
d|helft|de|half|De helft van de klas.|Half of the class.|R:From half, English "half".
d|rest|de|rest; remainder|De rest van de dag.|The rest of the day.|R:Like English "rest".
d|aantal|het|number; amount|Een aantal mensen.|A number of people.|R:aan + tal (number, count).
d|groep|de|group|Wij werken in groepen.|We work in groups.|R:Like English "group".
d|leven|het|life|Het leven is mooi.|Life is beautiful.|R:From leven (to live), English "life".
d|dood|de|death|Na de dood.|After death.|R:English "dead" and "death"; dood is also the adjective "dead".
d|geluk|het|luck; happiness|Veel geluk!|Good luck!|R:English "luck" comes from Middle Dutch "geluk".
d|ongeluk|het|accident|Hij heeft een ongeluk gehad.|He had an accident.|R:on- (un-) + geluk (luck).
d|vriendschap|de|friendship|Onze vriendschap is belangrijk.|Our friendship is important.|R:vriend + -schap, like English "-ship".
d|gevolg|het|consequence|Het gevolg is dat ik te laat ben.|The consequence is that I'm late.|R:From volgen (to follow).
d|voorbeeldzin|de|example sentence|Lees de voorbeeldzin.|Read the example sentence.|R:voorbeeld (example) + zin (sentence).
d|getal|het|number|Kies een getal tussen 1 en 10.|Choose a number between 1 and 10.|T:getal = number (maths); nummer = number (phone, house).
d|nummer|het|number (phone, house)|Wat is je telefoonnummer?|What's your phone number?|R:Like English "number".
d|lijst|de|list|Maak een lijst.|Make a list.|R:Related to English "list".
d|vorm|de|form; shape|In de vorm van een hart.|In the shape of a heart.|R:Like English "form".
d|kleur|de|colour|Wat is je favoriete kleur?|What's your favourite colour?|R:From French "couleur", like English "colour".
d|geluid|het|sound|Wat is dat geluid?|What's that sound?|R:From luid (loud), English "loud".
s|meteen||immediately; right away|Ik kom meteen.|I'm coming right away.|R:met (with) + een (one): in one go.
s|binnenkort||soon|Binnenkort ga ik op vakantie.|Soon I'm going on holiday.|R:binnen (within) + kort (short): within a short time.
s|later||later|Ik bel je later.|I'll call you later.|R:The same as English "later".
s|eerst||first|Eerst eten, dan werken.|First eat, then work.|R:Related to English "erst" and German "erst".
s|daarna||after that; then|Daarna gaan we naar huis.|After that we're going home.|R:daar (there) + na (after): after that.
s|toch||still; anyway; after all|Ik ga toch.|I'm going anyway.|T:A small word with big feeling: "Kom toch!" = come on, do come!
s|wel||indeed; do|Ik ben wel moe.|I am tired, though.|T:wel adds stress or contrast: "Ik heb het wel gedaan!" = I did do it!
s|zo||so; like this; in a moment|Ik kom zo.|I'll be right there.|T:zo = so, like this, or soon: "tot zo".
s|erg||very; bad|Het is erg koud.|It's very cold.|T:erg = very; "Niet erg" = no problem.
s|best||best; quite; fine|Dat is best moeilijk.|That's quite difficult.|T:best often means "quite": best leuk = quite nice.
s|zelfs||even|Zelfs mijn oma fietst.|Even my grandma cycles.|R:From zelf (self), German "selbst".
s|waarschijnlijk||probably|Ik kom waarschijnlijk morgen.|I'll probably come tomorrow.|R:waar (true) + schijnlijk (seeming): seeming true.
s|helaas||unfortunately|Helaas kan ik niet komen.|Unfortunately I can't come.|R:Like English "alas", from French "hélas".
s|opeens||suddenly|Opeens ging het licht uit.|Suddenly the light went out.|R:op + eens (once): all at once.
s|eindelijk||finally; at last|Eindelijk weekend!|Finally the weekend!|R:From einde (end).
s|weer||again|Het regent weer.|It's raining again.|T:Same spelling as het weer (the weather), so it's raining "again" weather.
s|steeds||always; increasingly|Het wordt steeds kouder.|It's getting colder and colder.|R:German "stets". "Steeds meer" = more and more.
s|precies||exactly|Precies!|Exactly!|R:From French "précis", like English "precise".
s|ongeveer||about; approximately|Het duurt ongeveer een uur.|It takes about an hour.|T:ongeveer = about, roughly: ongeveer tien mensen.
s|genoeg||enough|Ik heb genoeg gegeten.|I've eaten enough.|R:English "enough", German "genug".
s|te||too; to|Het is te duur.|It's too expensive.|T:te = too (te duur) or to before a verb (te eten).
s|ergens||somewhere|Mijn sleutel ligt ergens.|My key is somewhere.|T:ergens = somewhere; nergens = nowhere; overal = everywhere.
s|binnen||inside; within|Kom binnen!|Come in!|R:English "within", German "binnen".
s|buiten||outside|De kinderen spelen buiten.|The children are playing outside.|R:Related to English "but" (old meaning: outside).
s|boven||upstairs; above|De badkamer is boven.|The bathroom is upstairs.|R:English "above", German "oben".
s|beneden||downstairs; below|De keuken is beneden.|The kitchen is downstairs.|R:English "beneath".
s|thuis||at home|Ik ben thuis.|I'm at home.|R:From "te huis" (at house).
s|terug||back|Ik ben zo terug.|I'll be right back.|T:terugkomen = to come back; teruggeven = to give back.
v|ophalen||to pick up; to collect|Ik haal je op van het station.|I'll pick you up from the station.|R:op + halen (to fetch). It splits: ik haal je op.
v|terugkomen||to come back|Wanneer kom je terug?|When are you coming back?|R:terug (back) + komen (to come).
v|meenemen||to take along; to bring|Neem een paraplu mee.|Take an umbrella.|R:mee (with) + nemen (to take): to take with you.
v|opbellen||to call (phone)|Ik bel je morgen op.|I'll call you tomorrow.|R:op + bellen (to ring).
v|ophangen||to hang up|Hang je jas op.|Hang up your coat.|R:op (up) + hangen (to hang).
v|aanzetten||to switch on|Zet de tv aan.|Switch on the TV.|R:aan (on) + zetten (to set).
v|uitzetten||to switch off|Zet je telefoon uit.|Switch off your phone.|R:uit (off) + zetten (to set).
v|aandoen||to put on; to switch on|Doe je jas aan.|Put on your coat.|R:aan (on) + doen (to do): "do on", like English "don".
v|uitdoen||to take off; to switch off|Doe het licht uit.|Turn off the light.|R:uit (off) + doen (to do): "do off", like English "doff".
v|opzoeken||to look up; to visit|Zoek het woord op.|Look up the word.|R:op + zoeken (to search). Also: to visit someone.
v|invullen||to fill in|Vul het formulier in.|Fill in the form.|R:in + vullen (to fill).
v|opschrijven||to write down|Schrijf het adres op.|Write down the address.|R:op + schrijven (to write).
v|afmaken||to finish|Maak je huiswerk af.|Finish your homework.|R:af (off, done) + maken (to make).
v|afspreken||to arrange; to agree|Zullen we morgen afspreken?|Shall we meet up tomorrow?|R:af + spreken: een afspraak = an appointment.
v|meedoen||to join in; to take part|Doe je mee?|Are you joining in?|R:mee (with) + doen (to do).
v|nadenken||to think (about)|Ik moet erover nadenken.|I need to think about it.|R:na (after) + denken (to think): to think it over.
v|opletten||to pay attention|Let goed op!|Pay close attention!|R:op + letten (to mind).
v|oppassen||to watch out; to babysit|Pas op!|Watch out!|T:Also to babysit: een oppas = a babysitter.
v|schrikken||to get a fright|Ik schrok me rot!|I got such a fright!|T:schrikken = to be startled. "Schrik niet!" = don't be scared.
v|huren||to rent|Ik huur een kamer.|I rent a room.|R:English "hire".
v|kloppen||to knock; to be right|Er wordt geklopt.|Someone's knocking.|T:Two meanings: to knock, and "dat klopt" = that's right.
v|ruiken||to smell|Het ruikt lekker!|It smells nice!|R:German "riechen", English "reek".
v|merken||to notice|Ik merk het verschil.|I notice the difference.|R:From merk (mark), English "mark".
v|zorgen||to care; to take care|Ik zorg voor mijn moeder.|I take care of my mother.|R:English "sorrow" and German "Sorge" (care, worry).
v|bedanken||to thank|Ik wil je bedanken.|I want to thank you.|R:be- + danken, English "thank".
v|groeten||to greet|Groet je moeder van me.|Say hello to your mother for me.|R:English "greet", German "grüßen".
v|uitnodigen||to invite|Ik nodig je uit voor mijn feest.|I'm inviting you to my party.|R:uit + nodigen (to invite). It splits: ik nodig je uit.
v|weigeren||to refuse|Hij weigert te betalen.|He refuses to pay.|R:German "weigern".
v|klagen||to complain|Hij klaagt altijd over het weer.|He always complains about the weather.|R:German "klagen".
v|bestaan||to exist|Bestaat dat echt?|Does that really exist?|R:be- + staan (to stand), German "bestehen".
v|hangen||to hang|De foto hangt aan de muur.|The photo hangs on the wall.|R:English "hang".
v|pakken||to take; to grab|Pak je jas.|Grab your coat.|R:English "pack": to pack your bags = je koffer pakken.
v|ontvangen||to receive|Ik heb je e-mail ontvangen.|I've received your email.|R:ont- + vangen (to catch).
v|wennen||to get used to|Ik moet nog wennen aan het weer.|I still have to get used to the weather.|R:German "gewöhnen", from gewoon (usual).
e|geit|de|goat|De geit eet gras.|The goat is eating grass.|R:English "goat", German "Geiß".
e|beer|de|bear|In de dierentuin zit een beer.|There's a bear in the zoo.|R:English "bear", German "Bär".
e|olifant|de|elephant|Een olifant is heel groot.|An elephant is very big.|R:Like English "elephant".
e|aap|de|monkey; ape|De aap klimt in de boom.|The monkey is climbing the tree.|R:English "ape".
e|slang|de|snake|Ik ben bang voor slangen.|I'm afraid of snakes.|R:German "Schlange".
e|spin|de|spider|Er zit een spin op de muur.|There's a spider on the wall.|R:From spinnen (to spin): the one that spins a web.
e|wesp|de|wasp|Pas op, een wesp!|Watch out, a wasp!|R:English "wasp".
e|vlieg|de|fly|Er zit een vlieg op mijn brood.|There's a fly on my bread.|R:From vliegen (to fly), like English "fly".
e|mier|de|ant|Er lopen mieren in de keuken.|There are ants in the kitchen.|R:The old English word "pismire" (ant) contains the same root.
e|kikker|de|frog|De kikker springt in het water.|The frog jumps into the water.|T:A kikker kicks its back legs when it jumps.
e|zwaan|de|swan|Op de gracht zwemt een zwaan.|A swan is swimming in the canal.|R:English "swan".
e|uil|de|owl|'s Nachts hoor je een uil.|At night you hear an owl.|R:English "owl", German "Eule".
e|meeuw|de|seagull|Op het strand zijn veel meeuwen.|There are lots of seagulls on the beach.|R:English "mew", an old word for a gull.
e|egel|de|hedgehog|Een egel slaapt in de winter.|A hedgehog sleeps in winter.|R:German "Igel".
e|vos|de|fox|De vos woont in het bos.|The fox lives in the forest.|R:English "fox", German "Fuchs".
e|hert|het|deer|We zagen een hert in het bos.|We saw a deer in the forest.|R:English "hart", an old word for a male deer.
e|wolf|de|wolf|De wolf is terug in Nederland.|The wolf is back in the Netherlands.|R:The same as English "wolf".
e|haas|de|hare|Een haas rent heel snel.|A hare runs very fast.|R:English "hare", German "Hase".
e|rat|de|rat|Er zit een rat in de kelder.|There's a rat in the cellar.|R:The same as English "rat".
e|dierentuin|de|zoo|We gaan naar de dierentuin.|We're going to the zoo.|R:dieren (animals) + tuin (garden).
e|huisdier|het|pet|Heb je een huisdier?|Do you have a pet?|R:huis (house) + dier (animal).
e|ster|de|star|Vannacht zie je veel sterren.|Tonight you can see lots of stars.|R:English "star".
e|maan|de|moon|Vannacht is het volle maan.|Tonight there's a full moon.|R:English "moon".
e|hemel|de|sky; heaven|De hemel is helemaal blauw.|The sky is completely blue.|R:German "Himmel".
e|regenboog|de|rainbow|Na de regen zie je een regenboog.|After the rain you see a rainbow.|R:regen (rain) + boog (bow).
e|bliksem|de|lightning|De bliksem slaat in de boom.|Lightning strikes the tree.|T:Think of German "Blitz" (lightning).
e|donder|de|thunder|Hoor je de donder?|Do you hear the thunder?|R:English "thunder", German "Donner".
e|hagel|de|hail|Er valt hagel.|It's hailing.|R:English "hail"; hagelslag sprinkles look like hail.
e|vorst|de|frost|Vannacht is er vorst.|There'll be frost tonight.|R:English "frost", with the letters swapped.
e|plas|de|puddle|Spring niet in de plas!|Don't jump in the puddle!|T:plas sounds like the splash you make in one.
f|ham|de|ham|Een broodje ham, alsjeblieft.|A ham roll, please.|R:The same as English "ham".
f|worst|de|sausage|We eten worst met stamppot.|We're having sausage with stamppot.|R:German "Wurst".
f|boon|de|bean|Ik eet graag sperziebonen.|I like green beans.|R:English "bean".
f|erwt|de|pea|Doe de erwten in de soep.|Put the peas in the soup.|R:German "Erbse".
f|bloemkool|de|cauliflower|Bloemkool met kaassaus.|Cauliflower with cheese sauce.|R:bloem (flower) + kool (cabbage), just like "cauli-flower".
f|kool|de|cabbage|Zuurkool is gemaakt van kool.|Sauerkraut is made from cabbage.|R:English "coleslaw" comes from Dutch koolsla (cabbage salad).
f|spinazie|de|spinach|Spinazie is gezond.|Spinach is healthy.|R:Like English "spinach".
f|prei|de|leek|Ik doe prei in de soep.|I'm putting leek in the soup.|T:Looks like French "poireau" (leek).
f|kers|de|cherry|Deze kersen zijn zoet.|These cherries are sweet.|R:English "cherry", German "Kirsche".
f|pruim|de|plum|Een rijpe pruim.|A ripe plum.|R:English "plum" and "prune".
f|ananas|de|pineapple|Ananas op pizza?|Pineapple on pizza?|R:From a Tupi (Brazil) word, used in most European languages.
f|meloen|de|melon|Een stuk meloen.|A piece of melon.|R:Like English "melon".
f|perzik|de|peach|De perzik is zacht.|The peach is soft.|R:From Latin "persica" (Persian fruit), like English "peach".
f|noot|de|nut|Ik ben allergisch voor noten.|I'm allergic to nuts.|R:English "nut".
f|pinda|de|peanut|Een zakje pinda's.|A bag of peanuts.|R:From a Kongo word (mpinda), as in pindakaas.
f|jam|de|jam|Brood met jam.|Bread with jam.|R:The same as English "jam".
f|mosterd|de|mustard|Een beetje mosterd bij de worst.|A bit of mustard with the sausage.|R:English "mustard".
f|azijn|de|vinegar|Olie en azijn op de sla.|Oil and vinegar on the salad.|R:From Latin "acetum" (vinegar), related to "acid".
f|vet|het|fat|Er zit veel vet in chips.|Crisps contain a lot of fat.|R:English "fat".
f|gebak|het|pastry; cakes|Koffie met gebak.|Coffee with cake.|R:From bakken (to bake).
f|pannenkoek|de|pancake|Op zondag eten we pannenkoeken.|On Sundays we eat pancakes.|R:pan + koek (cake): pancake.
f|appeltaart|de|apple pie|Een stuk appeltaart met slagroom.|A piece of apple pie with whipped cream.|R:appel + taart (tart).
f|erwtensoep|de|pea soup|In de winter eten we erwtensoep.|In winter we eat pea soup.|R:erwten (peas) + soep. Also called snert.
f|bitterbal|de|bitterbal (fried snack)|Een portie bitterballen, graag.|A portion of bitterballen, please.|R:Named after the "bitter" (herb liquor) it was served with.
f|kroket|de|croquette|Een broodje kroket.|A croquette roll.|R:From French "croquette".
f|haring|de|herring|Hollandse nieuwe haring.|New Dutch herring.|R:English "herring".
f|sap|het|juice|Een glas sap.|A glass of juice.|R:English "sap", the juice of a plant.
f|frisdrank|de|soft drink|Wil je een frisdrank?|Would you like a soft drink?|R:fris (fresh) + drank (drink).
f|kraanwater|het|tap water|Mag ik een glas kraanwater?|May I have a glass of tap water?|R:kraan (tap) + water.
f|karnemelk|de|buttermilk|Karnemelk is typisch Nederlands.|Buttermilk is typically Dutch.|R:karnen (to churn) + melk.
f|stamppot|de|stamppot (mashed potato dish)|Boerenkoolstamppot is lekker in de winter.|Kale stamppot is nice in winter.|R:stampen (to mash, stamp) + pot.
f|beker|de|cup; mug|Een beker thee.|A mug of tea.|R:English "beaker".
f|mok|de|mug|Mijn mok is leeg.|My mug is empty.|T:mok sounds like "mug".
f|ketel|de|kettle|Zet de ketel even op.|Put the kettle on.|R:English "kettle".
f|deksel|het|lid|Doe het deksel op de pan.|Put the lid on the pan.|R:From dekken (to cover), like deken (blanket).
f|servet|het|napkin|Mag ik een servet?|May I have a napkin?|R:From French "serviette".
c|rok|de|skirt|Ze draagt een lange rok.|She's wearing a long skirt.|R:German "Rock" (skirt).
c|overhemd|het|shirt (with buttons)|Hij draagt een wit overhemd.|He's wearing a white shirt.|R:over + hemd (undershirt).
c|hemd|het|undershirt|Een hemd onder je trui.|An undershirt under your sweater.|R:German "Hemd" (shirt).
c|pak|het|suit|Hij draagt een pak naar zijn werk.|He wears a suit to work.|T:A pak is a matching "pack" of jacket and trousers.
c|stropdas|de|tie|Moet ik een stropdas dragen?|Do I have to wear a tie?|R:strop (strap, noose) + das (scarf).
c|riem|de|belt|Mijn broek is te groot, ik heb een riem nodig.|My trousers are too big, I need a belt.|R:German "Riemen" (strap).
c|hoed|de|hat|Een hoed tegen de zon.|A hat against the sun.|R:English "hood", German "Hut".
c|pet|de|cap|Hij draagt een pet.|He's wearing a cap.|T:Not an animal: a pet sits on your head.
c|muts|de|woolly hat|Zet je muts op, het is koud.|Put your hat on, it's cold.|R:German "Mütze" (cap).
c|sjaal|de|scarf|Een warme sjaal.|A warm scarf.|R:Like English "shawl".
c|handschoen|de|glove|Ik ben mijn handschoenen kwijt.|I've lost my gloves.|R:hand + schoen: a shoe for your hand.
c|laars|de|boot|Regenlaarzen voor de herfst.|Rain boots for autumn.|T:Laarzen are large shoes that go up your legs.
c|pyjama|de|pyjamas|Ik heb mijn pyjama al aan.|I already have my pyjamas on.|R:The same word as English "pyjamas".
c|ondergoed|het|underwear|Neem schoon ondergoed mee.|Bring clean underwear.|R:onder (under) + goed (things, stuff).
c|bril|de|glasses|Ik kan niet lezen zonder bril.|I can't read without my glasses.|R:From "beryl", the stone once used for lenses.
c|horloge|het|watch|Mijn horloge loopt achter.|My watch is slow.|R:From French "horloge" (clock).
c|ketting|de|necklace; chain|Een gouden ketting.|A gold necklace.|R:From Latin "catena", like English "chain".
c|ring|de|ring|Ze draagt een ring.|She's wearing a ring.|R:The same as English "ring".
c|portemonnee|de|wallet; purse|Mijn portemonnee is weg!|My wallet is gone!|R:French "porte-monnaie": carry money.
c|paraplu|de|umbrella|Neem een paraplu mee.|Take an umbrella with you.|R:French "parapluie": against rain.
c|zak|de|pocket; bag|Mijn telefoon zit in mijn zak.|My phone is in my pocket.|R:English "sack".
c|knoop|de|button; knot|Er is een knoop van mijn jas af.|A button has come off my coat.|R:Related to English "knob".
c|rits|de|zip|De rits van mijn jas is kapot.|The zip on my jacket is broken.|T:The "rrrits" sound a zip makes.
c|paskamer|de|fitting room|Waar is de paskamer?|Where's the fitting room?|R:passen (to try on) + kamer (room).
c|goud|het|gold|Is deze ring van goud?|Is this ring made of gold?|R:English "gold".
c|zilver|het|silver|Een ketting van zilver.|A silver necklace.|R:English "silver".
c|kapper|de|hairdresser|Ik ga morgen naar de kapper.|I'm going to the hairdresser tomorrow.|R:From kappen (to chop, cut).
b|gezicht|het|face|Was je gezicht.|Wash your face.|R:From zien (to see), like German "Gesicht": what is seen.
b|wang|de|cheek|Drie kussen op de wang.|Three kisses on the cheek.|R:German "Wange".
b|kin|de|chin|Hij heeft een baard op zijn kin.|He has a beard on his chin.|R:English "chin".
b|lip|de|lip|Mijn lippen zijn droog.|My lips are dry.|R:The same as English "lip".
b|tong|de|tongue|Steek je tong uit.|Stick out your tongue.|R:English "tongue".
b|keel|de|throat|Mijn keel doet pijn.|My throat hurts.|R:German "Kehle"; as in keelpijn (sore throat).
b|borst|de|chest; breast|Ik heb pijn op mijn borst.|I have pain in my chest.|R:English "breast", with the letters swapped.
b|elleboog|de|elbow|Ik heb mijn elleboog gestoten.|I bumped my elbow.|R:English "elbow": the bend (boog, bow) of the arm.
b|pols|de|wrist; pulse|De dokter voelt je pols.|The doctor feels your pulse.|R:Latin "pulsus", English "pulse", which you feel at the wrist.
b|duim|de|thumb|Ik heb in mijn duim gesneden.|I cut my thumb.|R:English "thumb".
b|nagel|de|nail|Ik knip mijn nagels.|I'm cutting my nails.|R:English "nail".
b|enkel|de|ankle|Ik heb mijn enkel verstuikt.|I sprained my ankle.|R:English "ankle".
b|heup|de|hip|Mijn opa heeft een nieuwe heup.|My grandpa has a new hip.|R:English "hip".
b|hersenen|de|brain|Je hersenen hebben slaap nodig.|Your brain needs sleep.|T:Your hersenen are where "her senses" come together.
b|long|de|lung|Roken is slecht voor je longen.|Smoking is bad for your lungs.|R:English "lung".
b|bot|het|bone|Hij heeft een gebroken bot.|He has a broken bone.|T:bot sounds like "bone" cut short.
b|spier|de|muscle|Mijn spieren doen pijn na het sporten.|My muscles hurt after sport.|T:Spierpijn is the ache you feel the day after the gym.
b|baard|de|beard|Mijn vader heeft een baard.|My father has a beard.|R:English "beard".
b|snor|de|moustache|Hij laat een snor staan.|He's growing a moustache.|T:A snor sits right under the nose that snores.
b|zweet|het|sweat|Het zweet loopt over mijn gezicht.|Sweat is running down my face.|R:English "sweat".
b|wenkbrauw|de|eyebrow|Ze trekt haar wenkbrauwen op.|She raises her eyebrows.|R:The "brauw" part is English "brow".
b|pleister|de|plaster (bandage)|Doe een pleister op de wond.|Put a plaster on the wound.|R:English "plaster".
b|zwanger||pregnant|Mijn zus is zwanger.|My sister is pregnant.|R:German "schwanger".
b|bloeden||to bleed|Mijn neus bloedt.|My nose is bleeding.|R:From bloed (blood), like English "bleed".
b|niezen||to sneeze|Ik moet niezen.|I need to sneeze.|R:Related to English "sneeze".
b|overgeven||to vomit; be sick|Ik moet overgeven.|I'm going to be sick.|R:over + geven (give): give it back up.
b|slikken||to swallow|Ik kan niet goed slikken.|I can't swallow properly.|T:"Slik!" is the sound of swallowing.
b|ademen||to breathe|Adem rustig in en uit.|Breathe in and out calmly.|R:German "Atem" (breath).
b|gewond||injured|Is er iemand gewond?|Is anyone injured?|R:From wond (wound).
h|bureau|het|desk|Mijn laptop staat op mijn bureau.|My laptop is on my desk.|R:French "bureau" (desk).
h|laken|het|sheet|Schone lakens op het bed.|Clean sheets on the bed.|T:You lie on a laken, not in a lake.
h|schaar|de|scissors|Mag ik de schaar even?|Can I borrow the scissors?|R:English "shears".
h|plakband|het|sticky tape|Heb je plakband?|Do you have some tape?|R:plakken (to stick) + band (tape).
h|touw|het|rope; string|Een stuk touw.|A piece of rope.|T:You "tow" a car with a touw.
h|emmer|de|bucket|Een emmer water.|A bucket of water.|R:German "Eimer".
h|bezem|de|broom|Pak de bezem en veeg de vloer.|Take the broom and sweep the floor.|R:English "besom", an old word for a broom.
h|dweil|de|floor cloth|Maak de vloer schoon met een dweil.|Clean the floor with a floor cloth.|T:"Dweilen met de kraan open" (mopping with the tap running) means a hopeless job.
h|vuilniszak|de|rubbish bag|Zet de vuilniszak buiten.|Put the rubbish bag outside.|R:vuilnis (rubbish; vuil = dirty, English "foul") + zak (sack).
h|wastafel|de|washbasin|Was je handen bij de wastafel.|Wash your hands at the washbasin.|R:was (wash) + tafel (table).
h|bad|het|bath|Het kind zit in bad.|The child is in the bath.|R:English "bath".
h|toilet|het|toilet|Waar is het toilet?|Where is the toilet?|R:The same as English "toilet".
h|gootsteen|de|kitchen sink|De afwas staat in de gootsteen.|The dishes are in the sink.|R:goot (gutter) + steen (stone): old sinks were made of stone.
h|kookplaat|de|hob|Pas op, de kookplaat is heet.|Careful, the hob is hot.|R:koken (to cook) + plaat (plate).
h|vaas|de|vase|Zet de bloemen in een vaas.|Put the flowers in a vase.|R:English "vase".
h|tapijt|het|carpet; rug|Een zacht tapijt.|A soft rug.|R:Like English "tapestry".
h|droger|de|dryer|De was zit in de droger.|The washing is in the dryer.|R:From droog (dry).
h|strijkijzer|het|iron (for clothes)|Het strijkijzer is heet.|The iron is hot.|R:strijken (to iron) + ijzer (iron, the metal).
h|kapstok|de|coat rack|Hang je jas aan de kapstok.|Hang your coat on the coat rack.|R:kap (hood, cape) + stok (stick).
h|lade|de|drawer|De lepels liggen in de bovenste lade.|The spoons are in the top drawer.|T:Often shortened to "la": in de la you lay things.
h|vuur|het|fire|Het vuur in de open haard.|The fire in the fireplace.|R:English "fire".
h|rook|de|smoke|Ik ruik rook!|I smell smoke!|R:English "reek".
h|roken||to smoke|Roken is hier verboden.|Smoking isn't allowed here.|R:From rook (smoke).
h|rookmelder|de|smoke alarm|Test de rookmelder.|Test the smoke alarm.|R:rook (smoke) + melder (one who reports).
h|buurt|de|neighbourhood|Ik woon in een rustige buurt.|I live in a quiet neighbourhood.|R:Same root as buurman (neighbour).
h|huishouden|het|household; housework|Wie doet het huishouden?|Who does the housework?|R:huis + houden (to keep): housekeeping.
h|was|de|laundry|Ik doe de was.|I'm doing the laundry.|R:From wassen (to wash).
h|afwas|de|dishes; washing-up|Wie doet de afwas?|Who's doing the dishes?|R:From afwassen (to wash up).
v|volgen||to follow|Volg mij!|Follow me!|R:English "follow".
v|vertellen||to tell|Vertel eens, hoe was het?|Tell me, how was it?|R:English "tell" and "tale".
v|antwoorden||to answer|Hij antwoordt niet.|He isn't answering.|R:From antwoord (answer).
v|laten||to let; leave|Laat me even denken.|Let me think a moment.|R:English "let".
v|bedoelen||to mean|Wat bedoel je?|What do you mean?|T:be-doel: what is your doel (goal)?
v|lukken||to succeed; work out|Het lukt niet.|It isn't working.|R:Related to geluk (luck).
v|ontdekken||to discover|We ontdekten een leuk café.|We discovered a nice café.|R:ont (un-) + dekken (cover): to un-cover, dis-cover.
v|wensen||to wish|Ik wens je veel succes.|I wish you lots of success.|R:English "wish", German "wünschen".
v|verstaan||to hear; catch (words)|Ik versta je niet, het is te druk.|I can't hear you, it's too noisy.|R:ver + staan (stand), like English "understand".
v|verbeteren||to improve; correct|Ik wil mijn Nederlands verbeteren.|I want to improve my Dutch.|R:From beter (better).
v|voorstellen||to introduce; suggest|Mag ik me even voorstellen?|May I introduce myself?|R:voor (before) + stellen (to put): to put before someone.
v|vieren||to celebrate|We vieren mijn verjaardag.|We're celebrating my birthday.|R:From Latin "feria" (holiday), like English "fair".
v|ruilen||to swap; exchange|Kan ik deze trui ruilen?|Can I exchange this sweater?|T:ruilen sounds like "re-deal": swap one thing for another.
v|reserveren||to reserve; book|Ik wil een tafel reserveren.|I'd like to book a table.|R:English "reserve".
v|boeken||to book|We hebben een hotel geboekt.|We've booked a hotel.|R:English "book".
v|annuleren||to cancel|De trein is geannuleerd.|The train has been cancelled.|R:Latin "annullare" (make null), like English "annul".
v|wisselen||to change; exchange|Kun je dit briefje wisselen?|Can you change this note?|R:German "wechseln".
v|inpakken||to pack|Heb je je koffer al ingepakt?|Have you packed your suitcase yet?|R:in + pakken: to pack in.
v|versturen||to send|Ik verstuur het pakket morgen.|I'll send the parcel tomorrow.|R:From sturen (to send).
v|ondertekenen||to sign|Onderteken het contract hier.|Sign the contract here.|R:onder (under) + tekenen (to draw): put your name underneath.
v|beslissen||to decide|Jij mag beslissen.|You get to decide.|T:Means the same as besluiten: both start with "be-" and mean decide.
v|verwijderen||to delete; remove|Ik heb het bestand verwijderd.|I've deleted the file.|R:ver + wijd (wide, far): to put far away.
v|toevoegen||to add|Voeg een beetje zout toe.|Add a little salt.|R:toe (to) + voegen (to join).
v|kopiëren||to copy|Kun je dit kopiëren?|Can you copy this?|R:English "copy".
v|verdwalen||to get lost|Ik ben verdwaald in Amsterdam.|I got lost in Amsterdam.|R:From dwalen (to wander); English "dwell" once meant to go astray.
v|bespreken||to discuss|Laten we het plan bespreken.|Let's discuss the plan.|R:be- + spreken (to speak): to speak about.
v|ontbijten||to have breakfast|Ik ontbijt om zeven uur.|I have breakfast at seven.|R:From ontbijt (breakfast).
v|lunchen||to have lunch|Zullen we samen lunchen?|Shall we have lunch together?|R:English "lunch".
v|mengen||to mix|Meng het meel met de melk.|Mix the flour with the milk.|R:English "mingle".
v|schillen||to peel|Schil de aardappels.|Peel the potatoes.|R:From schil (peel), related to English "shell".
v|stelen||to steal|Mijn fiets is gestolen!|My bike has been stolen!|R:English "steal".
v|vechten||to fight|De jongens vechten.|The boys are fighting.|R:English "fight".
v|landen||to land|Het vliegtuig landt om tien uur.|The plane lands at ten.|R:English "land".
v|stijgen||to rise|De prijzen stijgen.|Prices are rising.|R:German "steigen"; English "stair" comes from the same root.
v|dalen||to fall; go down|De temperatuur daalt.|The temperature is dropping.|R:From dal (valley), English "dale".
v|zwaaien||to wave|Ze zwaait naar haar moeder.|She's waving to her mother.|T:zwaaien sounds like "sway": swing your arm.
v|schudden||to shake|Schud de fles goed.|Shake the bottle well.|R:English "shudder".
v|knikken||to nod|Hij knikt ja.|He nods yes.|T:A knik is a small bend: you bend your head.
v|wijzen||to point|Ze wijst naar de kaart.|She points at the map.|R:German "weisen" (to point, show).
v|tonen||to show|Kun je me je paspoort tonen?|Can you show me your passport?|T:A more formal word for laten zien (to show).
v|ontspannen||to relax|In het weekend ontspan ik.|At the weekend I relax.|R:ont (un-) + spannen (to tighten): to un-tighten.
v|haasten||to hurry|Haast je, de trein vertrekt!|Hurry, the train is leaving!|R:English "haste".
v|redden||to rescue; manage|Ik red het wel.|I'll manage.|R:German "retten" (to rescue).
v|raden||to guess|Raad eens!|Guess what!|R:English "read" once meant to guess or advise, as in "riddle".
v|verzamelen||to collect|Hij verzamelt munten.|He collects coins.|R:ver + samen (together): to gather together.
v|opgeven||to give up|Geef niet op!|Don't give up!|R:op (up) + geven (give).
v|afzeggen||to cancel (plans)|Ik moet de afspraak afzeggen.|I have to cancel the appointment.|R:af (off) + zeggen (say): to call off.
v|meevallen||to be better than expected|Het examen viel mee!|The exam wasn't as bad as I thought!|R:mee (with) + vallen (to fall): it fell your way.
v|tegenvallen||to be disappointing|De film viel tegen.|The film was disappointing.|R:tegen (against) + vallen (to fall): it fell against you.
k|beleefd||polite|Wees beleefd tegen de klant.|Be polite to the customer.|T:Beleefde mensen zeggen "alstublieft" en "dank u wel".
k|brutaal||cheeky; rude|Wat een brutaal kind!|What a cheeky child!|R:Like English "brutal", but milder: cheeky.
k|eng||scary; creepy|Die film is eng.|That film is scary.|R:Also means narrow, as in German "eng": a narrow dark alley feels eng.
k|dapper||brave|Je bent heel dapper.|You're very brave.|R:English "dapper" comes from this word, but in Dutch it means brave.
k|lief||sweet; kind|Wat lief van je!|How sweet of you!|R:English "lief" (gladly) and "love", German "lieb".
k|vrolijk||cheerful|Ze is altijd vrolijk.|She's always cheerful.|R:German "fröhlich".
k|nieuwsgierig||curious|Ik ben nieuwsgierig.|I'm curious.|R:nieuws (news) + gierig (greedy): greedy for news.
k|tevreden||satisfied|Ben je tevreden?|Are you satisfied?|R:te + vrede (peace): at peace with it.
k|geïnteresseerd||interested|Ik ben geïnteresseerd in kunst.|I'm interested in art.|R:English "interested".
k|stom||stupid|Wat stom van me!|How stupid of me!|R:Also means mute, like German "stumm".
k|raar||strange; weird|Dat is raar.|That's strange.|R:English "rare".
k|gemeen||mean; nasty|Dat is gemeen!|That's mean!|R:English "mean" (nasty), German "gemein".
k|ongeduldig||impatient|Wees niet zo ongeduldig.|Don't be so impatient.|R:on- (un-) + geduld (patience).
k|bezorgd||worried|Mijn moeder is bezorgd.|My mother is worried.|R:From zorgen (to worry, care).
k|vervelend||annoying; boring|Wat vervelend!|How annoying!|T:ver-veel: too much (veel) of the same thing.
a|volgend||next|Volgende week heb ik vakantie.|Next week I'm on holiday.|R:From volgen (to follow): the following one.
a|vorig||last; previous|Vorige week was ik ziek.|Last week I was ill.|R:From voor (before).
a|laatst||last|De laatste trein vertrekt om één uur.|The last train leaves at one.|R:English "last", "latest" (from laat, late).
a|rond||round|Een ronde tafel.|A round table.|R:English "round".
a|vierkant||square|Een vierkante kamer.|A square room.|R:vier (four) + kant (side): four sides.
a|plat||flat|Nederland is plat.|The Netherlands is flat.|R:English "flat" and "plate", French "plat".
a|scherp||sharp|Pas op, het mes is scherp.|Careful, the knife is sharp.|R:English "sharp".
a|gratis||free (no cost)|De koffie is gratis.|The coffee is free.|R:Latin "gratis", as in English.
a|beschikbaar||available|Is de kamer nog beschikbaar?|Is the room still available?|R:beschikken (to have at your disposal) + -baar (-able).
a|bezig||busy (doing something)|Ik ben bezig met mijn huiswerk.|I'm busy with my homework.|R:Related to English "busy".
a|rauw||raw|Rauwe vis.|Raw fish.|R:English "raw".
a|rijp||ripe|De banaan is rijp.|The banana is ripe.|R:English "ripe".
a|bitter||bitter|Deze koffie is bitter.|This coffee is bitter.|R:The same as English "bitter".
a|mager||thin; lean|Mager vlees.|Lean meat.|R:English "meagre".
a|apart||separate; unusual|Hij is een beetje apart.|He's a bit unusual.|R:English "apart"; it also means "special, different".
a|beide||both|Beide kinderen zijn ziek.|Both children are ill.|R:English "both", German "beide".
o|kunst|de|art|Ik hou van moderne kunst.|I love modern art.|R:German "Kunst"; from kunnen (can): skill.
o|tentoonstelling|de|exhibition|Een tentoonstelling in het museum.|An exhibition in the museum.|R:ten toon stellen (to put on show).
o|camping|de|campsite|We gaan naar een camping in Frankrijk.|We're going to a campsite in France.|R:From English "camping", but in Dutch it's the campsite.
o|tent|de|tent|We slapen in een tent.|We're sleeping in a tent.|R:The same as English "tent".
o|wedstrijd|de|match; competition|Ajax speelt vanavond een wedstrijd.|Ajax are playing a match tonight.|R:wedden (to bet, English "wager") + strijd (fight).
w|beroep|het|profession; job|Wat is je beroep?|What do you do for a living?|R:From beroepen (to call): your calling.
w|kok|de|cook; chef|De kok maakt de soep.|The cook is making the soup.|R:English "cook".
w|politieagent|de|police officer|De politieagent helpt ons.|The police officer is helping us.|R:politie (police) + agent.
w|advocaat|de|lawyer|Ik heb een advocaat nodig.|I need a lawyer.|R:Like English "advocate".
w|boer|de|farmer|De boer heeft veel koeien.|The farmer has lots of cows.|R:German "Bauer" (farmer); English "boor" comes from it.
w|schilder|de|painter|De schilder schildert de muur.|The painter is painting the wall.|R:From schilderen (to paint).
w|verkoper|de|salesperson|De verkoper helpt de klant.|The salesperson is helping the customer.|R:From verkopen (to sell).
w|ingenieur|de|engineer|Mijn broer is ingenieur.|My brother is an engineer.|R:French "ingénieur", English "engineer".
w|onderzoeker|de|researcher|Ze is onderzoeker aan de TU Delft.|She's a researcher at TU Delft.|R:From onderzoek (research).
w|schoonmaker|de|cleaner|De schoonmaker komt op vrijdag.|The cleaner comes on Fridays.|R:From schoonmaken (to clean).
w|chauffeur|de|driver|De chauffeur wacht buiten.|The driver is waiting outside.|R:French "chauffeur", as in English.
w|medewerker|de|staff member; employee|Een medewerker helpt je graag.|A staff member will be glad to help you.|R:mede (with) + werker (worker): co-worker.
w|werkgever|de|employer|Mijn werkgever betaalt de reiskosten.|My employer pays my travel costs.|R:werk + gever (giver): the one who gives work.
w|werknemer|de|employee|Het bedrijf heeft vijftig werknemers.|The company has fifty employees.|R:werk + nemer (taker): the one who takes work.
w|rooster|het|schedule; timetable|Wat is je rooster deze week?|What's your schedule this week?|R:Also means a grid or grate: a timetable is a grid.
w|agenda|de|diary; calendar|Ik kijk even in mijn agenda.|Let me check my diary.|R:English "agenda".
w|potlood|het|pencil|Schrijf het met potlood.|Write it in pencil.|R:lood (lead): people thought pencils contained lead.
w|gum|de|eraser|Mag ik je gum lenen?|Can I borrow your eraser?|R:English "gum": erasers were made of rubber gum.
w|rugzak|de|backpack|Mijn boeken zitten in mijn rugzak.|My books are in my backpack.|R:rug (back) + zak (sack), like English "rucksack".
w|college|het|lecture|Ik heb om negen uur college.|I have a lecture at nine.|T:At a Dutch university, a college is a lecture, not a school.
w|collegezaal|de|lecture hall|Het college is in collegezaal B.|The lecture is in lecture hall B.|R:college (lecture) + zaal (hall).
w|scriptie|de|thesis|Ik schrijf mijn scriptie.|I'm writing my thesis.|R:Latin "scribere" (to write), like "script".
w|onderwerp|het|subject; topic|Wat is het onderwerp van je presentatie?|What's the topic of your presentation?|R:onder (under) + werpen (to throw), copied from Latin "subject" (thrown under).
w|vak|het|subject (at school)|Wat is je favoriete vak?|What's your favourite subject?|T:A vak is also a box or compartment: each subject has its own box.
w|tentamen|het|exam (university)|Morgen heb ik een tentamen.|Tomorrow I have an exam.|R:Latin "tentamen" (a test, trial).
w|aantekening|de|note|Ik maak aantekeningen in de les.|I take notes in class.|R:aan + tekenen (to draw, mark).
w|presentatie|de|presentation|Mijn presentatie is morgen.|My presentation is tomorrow.|R:English "presentation".
w|stage|de|internship|Ik loop stage bij een bedrijf.|I'm doing an internship at a company.|R:From French "stage" (training period).
w|beurs|de|scholarship; grant|Ik heb een beurs gekregen.|I got a scholarship.|R:Also means purse, like English "bursary".
w|rekenen||to calculate; do sums|Kun je goed rekenen?|Are you good at maths?|R:English "reckon".
w|vertaling|de|translation|Is er een Engelse vertaling?|Is there an English translation?|R:From vertalen (to translate).
t|kruispunt|het|crossroads; junction|Ga bij het kruispunt rechtsaf.|Turn right at the crossroads.|R:kruis (cross) + punt (point).
t|rotonde|de|roundabout|Neem de tweede afslag op de rotonde.|Take the second exit at the roundabout.|R:From Italian "rotonda" (round).
t|afslag|de|exit; turning|Neem de volgende afslag.|Take the next exit.|R:af (off) + slaan (to strike, turn): to turn off.
t|snelweg|de|motorway|Er staat een file op de snelweg.|There's a traffic jam on the motorway.|R:snel (fast) + weg (road).
t|stoep|de|pavement|Fiets niet op de stoep!|Don't cycle on the pavement!|R:American English "stoop" (front steps) comes from Dutch stoep.
t|zebrapad|het|zebra crossing|Steek over bij het zebrapad.|Cross at the zebra crossing.|R:zebra + pad (path).
t|oversteken||to cross (the road)|Kijk goed voordat je oversteekt.|Look carefully before you cross.|R:over + steken (to go through).
t|dienstregeling|de|timetable (transport)|Kijk op de dienstregeling.|Check the timetable.|R:dienst (service) + regeling (arrangement).
t|enkeltje|het|single ticket|Een enkeltje Utrecht, alstublieft.|A single to Utrecht, please.|R:From enkel (single, one-way).
t|reiziger|de|traveller; passenger|Reizigers naar Den Haag moeten overstappen.|Passengers for The Hague must change trains.|R:From reizen (to travel).
t|bagage|de|luggage|Waar kan ik mijn bagage laten?|Where can I leave my luggage?|R:Like English "baggage".
t|vlucht|de|flight|Mijn vlucht heeft vertraging.|My flight is delayed.|R:English "flight".
t|ingang|de|entrance|De ingang is aan de zijkant.|The entrance is at the side.|R:in + gang (a going): the way in.
t|uitgang|de|exit|Waar is de uitgang?|Where is the exit?|R:uit (out) + gang (a going): the way out.
t|richting|de|direction|In welke richting moet ik?|Which direction do I need to go?|R:Related to recht (straight), German "Richtung".
t|afstand|de|distance|Wat is de afstand naar Delft?|What's the distance to Delft?|R:af (off) + stand: how far off something stands.
t|kilometer|de|kilometre|Het is vijf kilometer fietsen.|It's a five-kilometre bike ride.|R:The same as English "kilometre".
t|parkeerplaats|de|parking space; car park|Ik zoek een parkeerplaats.|I'm looking for a parking space.|R:parkeren (to park) + plaats (place).
t|tankstation|het|petrol station|We moeten naar een tankstation.|We need to go to a petrol station.|R:tank + station.
t|buitenland|het|abroad; foreign countries|Ik ga naar het buitenland.|I'm going abroad.|R:buiten (outside) + land.
q|postkantoor|het|post office|Waar is het postkantoor?|Where's the post office?|R:post + kantoor (office).
q|stadhuis|het|town hall|Ik moet naar het stadhuis voor mijn paspoort.|I have to go to the town hall for my passport.|R:stad (town) + huis (house).
q|politiebureau|het|police station|Ik ga naar het politiebureau.|I'm going to the police station.|R:politie + bureau (office).
q|zwembad|het|swimming pool|We gaan naar het zwembad.|We're going to the swimming pool.|R:zwemmen (to swim) + bad (bath).
q|sportschool|de|gym|Ik ga drie keer per week naar de sportschool.|I go to the gym three times a week.|R:sport + school.
q|slager|de|butcher|De slager verkoopt vlees.|The butcher sells meat.|R:From slaan (to hit), related to English "slay".
q|drogist|de|chemist; drugstore|Shampoo koop je bij de drogist.|You buy shampoo at the drugstore.|R:Related to English "drug".
q|winkelcentrum|het|shopping centre|Het winkelcentrum is op zondag open.|The shopping centre is open on Sundays.|R:winkel (shop) + centrum (centre).
q|centrum|het|centre; town centre|Ik woon in het centrum.|I live in the centre.|R:English "centre".
q|wijk|de|district; neighbourhood|In welke wijk woon je?|Which district do you live in?|R:From Latin "vicus", like "-wick" in English place names.
q|loket|het|counter; ticket window|Ga naar loket drie.|Go to counter three.|T:A loket is the little window where you queue for help.
q|balie|de|desk; counter|Meld je bij de balie.|Report to the desk.|T:At the balie you check in: at a hotel, hospital or airport.
q|bewoner|de|resident|Alle bewoners krijgen een brief.|All residents get a letter.|R:From wonen (to live).
q|inwoner|de|inhabitant|Delft heeft ruim honderdduizend inwoners.|Delft has over a hundred thousand inhabitants.|R:in + wonen (to live): those who live in a place.
q|BSN|het|citizen service number|Wat is je BSN?|What's your citizen service number?|R:Short for burgerservicenummer: burger (citizen) + service + nummer.
q|uitkering|de|benefit (payment)|Hij krijgt een uitkering.|He gets benefits.|R:uit (out) + keren (to turn): money paid out.
q|toeslag|de|allowance; supplement|Ik krijg huurtoeslag.|I get rent allowance.|R:toe (extra) + slag: something added on top.
n|miljoen|het|million|Een miljoen euro.|A million euros.|R:English "million".
n|eeuw|de|century|De twintigste eeuw.|The twentieth century.|R:Related to old English "aye" (forever).
n|datum|de|date|Wat is de datum vandaag?|What's the date today?|R:Latin "datum", like English "date".
n|jaartal|het|year (as a number)|Welk jaartal staat erop?|What year is on it?|R:jaar (year) + tal (number), as in aantal (number, quantity).
n|half||half|Het is half drie.|It's half past two.|R:English "half". Careful: half drie is half past two (halfway to three).
n|kwart|het|quarter|Het is kwart over vier.|It's quarter past four.|R:English "quarter".
n|vroeger||in the past; used to|Vroeger woonde ik in Utrecht.|I used to live in Utrecht.|R:From vroeg (early): earlier.
n|onlangs||recently|Ik heb hem onlangs gezien.|I saw him recently.|R:on- (not) + lang (long): not long ago.
n|zojuist||just now|Hij is zojuist vertrokken.|He's just left.|R:zo (so) + juist (just).
n|tegelijk||at the same time|Praat niet allemaal tegelijk.|Don't all talk at once.|R:te + gelijk (equal, same): at the same moment.
n|overmorgen||the day after tomorrow|Overmorgen ga ik op vakantie.|The day after tomorrow I'm going on holiday.|R:over (beyond) + morgen (tomorrow).
n|eergisteren||the day before yesterday|Eergisteren was het koud.|The day before yesterday it was cold.|R:eer (before, English "ere") + gisteren (yesterday).
n|vanavond||this evening; tonight|Wat doe je vanavond?|What are you doing tonight?|R:van + avond (evening).
n|vanochtend||this morning|Vanochtend was ik moe.|This morning I was tired.|R:van + ochtend (morning).
n|vannacht||tonight; last night|Vannacht heb ik slecht geslapen.|I slept badly last night.|R:van + nacht (night).
n|moment|het|moment|Een moment, alstublieft.|One moment, please.|R:English "moment".
n|ogenblik|het|moment; instant|Een ogenblikje!|Just a moment!|R:ogen (eyes) + blik (look): the blink of an eye.
n|ouderwets||old-fashioned|Mijn telefoon is ouderwets.|My phone is old-fashioned.|T:ouder-wets: the way older people did things.
n|modern||modern|Een modern huis.|A modern house.|R:English "modern".
s|bovendien||besides; moreover|Het is goedkoop en bovendien lekker.|It's cheap, and tasty too.|R:boven (above) + dien (that): on top of that.
s|daarom||that's why; so|Ik was ziek, daarom kwam ik niet.|I was ill, that's why I didn't come.|R:daar (there) + om (for): for that reason.
s|namelijk||namely; you see|Ik kom niet, ik ben namelijk ziek.|I'm not coming; I'm ill, you see.|R:English "namely".
s|helemaal||completely|Ik ben het helemaal vergeten.|I completely forgot.|R:heel (whole) + maal (time): wholly.
s|vooral||especially; mainly|Ik hou van fruit, vooral van appels.|I love fruit, especially apples.|R:voor (before) + al (all): before all else.
s|alvast||in the meantime; already|Ga maar alvast, ik kom zo.|Go ahead, I'll be right there.|R:al (already) + vast (firmly).
s|zowel||both (… and)|Zowel jongens als meisjes doen mee.|Both boys and girls take part.|R:zo (so) + wel (well): "as well".
s|echter||however|Het is echter te duur.|However, it's too expensive.|T:Not echt (real): echter means however.
s|hoewel||although|Hoewel het regent, ga ik fietsen.|Although it's raining, I'm cycling.|R:hoe (how) + wel (well): however.
s|terwijl||while|Ik luister muziek terwijl ik kook.|I listen to music while I cook.|R:ter + wijl (while), English "while".
s|zodat||so that|Ik spreek langzaam, zodat je het begrijpt.|I speak slowly so that you understand.|R:zo (so) + dat (that).
s|voordat||before|Was je handen voordat je eet.|Wash your hands before you eat.|R:voor (before) + dat (that).
s|nadat||after|Nadat ik gegeten had, ging ik slapen.|After I had eaten, I went to sleep.|R:na (after) + dat (that).
s|totdat||until|Wacht hier totdat ik terug ben.|Wait here until I'm back.|R:tot (until) + dat (that).
s|zodra||as soon as|Bel me zodra je thuis bent.|Call me as soon as you're home.|R:zo (so) + dra, an old word for soon.
s|tenzij||unless|Ik kom, tenzij het regent.|I'll come, unless it rains.|T:ten-zij sounds like "unless it be".
s|behalve||except|Iedereen komt, behalve Tom.|Everyone is coming except Tom.|R:From "bij halve" (at the side): set aside.
s|ondanks||despite|Ondanks de regen gaan we fietsen.|Despite the rain, we're going cycling.|R:on- + dank (will): against your will.
s|volgens||according to|Volgens mij klopt dat niet.|In my opinion that's not right.|R:From volgen (to follow): following someone's view.
s|langs||along; past|We fietsen langs de gracht.|We cycle along the canal.|R:English "along", from lang (long).
s|tegenover||opposite|De bakker is tegenover de kerk.|The baker's is opposite the church.|R:tegen (against) + over (across).
s|eens||once; sometime|Kijk eens!|Have a look!|R:From één (one): once. Also softens a request.
s|weleens||sometimes; ever|Ben je weleens in Delft geweest?|Have you ever been to Delft?|R:wel + eens (once).
s|nogal||rather; quite|Het is nogal duur.|It's rather expensive.|R:nog (still) + al (all).
s|redelijk||reasonable; fairly|Mijn Nederlands is redelijk goed.|My Dutch is fairly good.|R:From reden (reason): reasonable.
v|herkennen||to recognise|Ik herkende je niet!|I didn't recognise you!|R:her (again) + kennen (to know): re-cognise.
v|beschermen||to protect|Een helm beschermt je hoofd.|A helmet protects your head.|R:be + scherm (screen, shield).
v|ontwikkelen||to develop|Het bedrijf ontwikkelt software.|The company develops software.|R:ont (un-) + wikkelen (to wrap): un-wrap, just like English "de-velop".
v|verplaatsen||to move; reschedule|Kunnen we de afspraak verplaatsen?|Can we move the appointment?|R:ver + plaats (place): to re-place.
v|vermijden||to avoid|Ik vermijd de spits.|I avoid the rush hour.|R:German "vermeiden" (to avoid).
v|voorkomen||to prevent|Dat wil ik voorkomen.|I want to prevent that.|R:voor (before) + komen (to come): to get there first.
v|ontstaan||to arise; come about|Hoe is het probleem ontstaan?|How did the problem come about?|R:ont + staan (to stand): to come to stand.
v|vergeven||to forgive|Kun je me vergeven?|Can you forgive me?|R:English "forgive": ver (for) + geven (give).
v|zwijgen||to be silent|Hij zwijgt.|He says nothing.|R:German "schweigen".
v|zuchten||to sigh|Ze zucht diep.|She sighs deeply.|T:Say "zzzucht" slowly: it sounds like a sigh.
v|smaken||to taste (of)|Het smaakt goed!|It tastes good!|R:English "smack", an old word for taste.
v|bevallen||to please; give birth|Hoe bevalt je nieuwe baan?|How do you like your new job?|R:be + vallen (to fall): how does it fall for you?
v|vervangen||to replace|We moeten de lamp vervangen.|We need to replace the lamp.|T:ver-vangen: catch (vang) a new one to take its place.
v|verdwijnen||to disappear|Mijn sleutels zijn verdwenen.|My keys have disappeared.|R:Related to English "dwindle".
v|verschijnen||to appear; come out|Het boek verschijnt in mei.|The book comes out in May.|R:ver + schijnen (to shine): to shine forth.
v|schijnen||to shine; seem|De zon schijnt.|The sun is shining.|R:English "shine".
v|verbinden||to connect|Ik verbind u door.|I'll put you through.|R:ver + binden (to bind).
v|aanraken||to touch|Niet aanraken!|Don't touch!|R:aan (on) + raken (to touch, hit).
v|bijhouden||to keep up; keep track of|Ik houd mijn uitgaven bij.|I keep track of my spending.|R:bij (by) + houden (to keep).
v|ophouden||to stop|Hou op!|Stop it!|R:op (up) + houden (to hold): hold up.
v|doorgaan||to continue; go ahead|Het feest gaat door.|The party is going ahead.|R:door (through) + gaan: go on through.
v|uitzoeken||to sort out; choose|Ik zoek het uit.|I'll sort it out.|R:uit (out) + zoeken (to search): search out.
v|bedenken||to think up|Ik heb een plan bedacht.|I've come up with a plan.|R:be + denken (to think).
v|inschrijven||to register; enrol|Ik schrijf me in bij de gemeente.|I'm registering with the municipality.|R:in + schrijven (to write): write yourself in.
v|aanvragen||to apply for|Ik vraag een nieuw paspoort aan.|I'm applying for a new passport.|R:aan + vragen (to ask).
v|terugbellen||to call back|Ik bel je straks terug.|I'll call you back later.|R:terug (back) + bellen (to call).
v|langskomen||to drop by|Kom maar eens langs!|Drop by sometime!|R:langs (past) + komen (to come).
v|opschieten||to hurry up|Schiet op!|Hurry up!|R:op (up) + schieten (to shoot): shoot up, get moving.
k|enthousiast||enthusiastic|Ze is erg enthousiast.|She's very enthusiastic.|R:English "enthusiastic".
k|gestrest||stressed|Ik ben gestrest voor het examen.|I'm stressed about the exam.|R:English "stressed".
k|opgelucht||relieved|Ik ben zo opgelucht!|I'm so relieved!|R:op + lucht (air): you can breathe again.
k|verrast||surprised|Ik was verrast door het cadeau.|I was surprised by the present.|R:Like English "surprised".
k|verrassing|de|surprise|Wat een verrassing!|What a surprise!|R:Like English "surprise".
k|angst|de|fear|Ik heb angst voor hoogte.|I'm afraid of heights.|R:German "Angst", also used in English.
k|woede|de|anger|Hij kon zijn woede niet verbergen.|He couldn't hide his anger.|R:Old English "wod" meant mad, from the same root.
k|vreugde|de|joy|Tranen van vreugde.|Tears of joy.|R:German "Freude".
k|verdriet|het|sorrow; grief|Ze heeft veel verdriet.|She's very sad.|R:Related to verdrietig (sad).
k|hekel|de|dislike|Ik heb een hekel aan regen.|I hate rain.|T:Een hekel hebben aan = to dislike: you'd heckle it.
k|humor|de|humour|Hij heeft veel humor.|He has a great sense of humour.|R:English "humour".
k|karakter|het|character|Ze heeft een sterk karakter.|She has a strong character.|R:English "character".
k|eigenwijs||stubborn; know-it-all|Mijn zoon is eigenwijs.|My son is stubborn.|R:eigen (own) + wijs (wise): wise in your own eyes.
k|behulpzaam||helpful|De buren zijn erg behulpzaam.|The neighbours are very helpful.|R:From hulp (help).
k|serieus||serious|Ben je serieus?|Are you serious?|R:English "serious".
k|zelfstandig||independent|Ze is heel zelfstandig.|She's very independent.|R:zelf (self) + standig (standing): standing on your own.
d|mogelijkheid|de|possibility|Er zijn twee mogelijkheden.|There are two possibilities.|R:From mogelijk (possible).
d|situatie|de|situation|Wat een rare situatie.|What a strange situation.|R:English "situation".
d|verhaal|het|story|Vertel eens een verhaal.|Tell us a story.|R:From verhalen (to tell, recount).
d|geheim|het|secret|Kun je een geheim bewaren?|Can you keep a secret?|R:German "geheim"; heim means home: kept at home.
d|gedachte|de|thought|Wat een goede gedachte.|What a good thought.|R:From denken (to think), like "thought" from "think".
d|hoeveelheid|de|amount|Een grote hoeveelheid water.|A large amount of water.|R:hoeveel (how much) + -heid (-ness).
d|ruimte|de|space; room|Er is genoeg ruimte.|There's enough space.|R:English "room", German "Raum".
d|oorzaak|de|cause|Wat is de oorzaak?|What's the cause?|R:German "Ursache": oor (origin) + zaak (matter).
d|zaak|de|matter; business; shop|Dat is jouw zaak niet.|That's none of your business.|R:English "sake", as in "for the sake of".
d|kwaliteit|de|quality|De kwaliteit is goed.|The quality is good.|R:English "quality".
d|bedoeling|de|intention|Dat was niet de bedoeling.|That wasn't the intention.|R:From bedoelen (to mean).
d|uitnodiging|de|invitation|Bedankt voor de uitnodiging.|Thanks for the invitation.|R:From uitnodigen (to invite).
d|ontmoeting|de|meeting; encounter|Een leuke ontmoeting.|A nice encounter.|R:From ontmoeten (to meet).
d|afkorting|de|abbreviation|NS is een afkorting.|NS is an abbreviation.|R:af + kort (short): a shortening.
d|stem|de|voice; vote|Ze heeft een mooie stem.|She has a beautiful voice.|R:German "Stimme"; stemmen means to vote.
d|teken|het|sign|Dat is een goed teken.|That's a good sign.|R:English "token".
d|herinnering|de|memory; reminder|Een mooie herinnering.|A lovely memory.|R:From herinneren (to remember).
d|toestemming|de|permission|Je hebt toestemming nodig.|You need permission.|R:toe + stemmen (to agree, vote).
d|beurt|de|turn|Jij bent aan de beurt.|It's your turn.|T:Wait for your beurt in the queue.
d|rij|de|row; queue|Er staat een lange rij.|There's a long queue.|R:German "Reihe" (row).
d|grootte|de|size|Welke grootte heb je nodig?|What size do you need?|R:From groot (big).
d|lengte|de|length; height|Wat is je lengte?|How tall are you?|R:From lang (long), like English "length".
d|gewicht|het|weight|Wat is het gewicht van het pakket?|What's the weight of the parcel?|R:From wegen (to weigh), like English "weight".
y|loon|het|wage; pay|Het loon komt op de 25e van de maand.|The pay comes on the 25th of the month.|R:German "Lohn".
y|inkomen|het|income|Mijn inkomen is niet hoog.|My income isn't high.|R:in + komen (to come): what comes in, like "income".
y|uitgave|de|expense|Ik schrijf al mijn uitgaven op.|I write down all my expenses.|R:uit (out) + geven (to give): what goes out.
y|spaarrekening|de|savings account|Ik zet geld op mijn spaarrekening.|I'm putting money in my savings account.|R:sparen (to save) + rekening (account).
y|lening|de|loan|Ik heb een lening voor mijn studie.|I have a loan for my studies.|R:From lenen (to lend), like English "loan".
y|rente|de|interest (on money)|De rente is laag.|The interest rate is low.|R:French "rente" (income from money).
y|factuur|de|invoice|Stuur me de factuur maar.|Just send me the invoice.|R:French "facture".
y|betaling|de|payment|De betaling is gelukt.|The payment went through.|R:From betalen (to pay).
y|overmaken||to transfer (money)|Ik maak het geld vandaag over.|I'll transfer the money today.|R:over + maken (to make): make it over to someone.
y|zuinig||thrifty; economical|Een zuinige auto.|A fuel-efficient car.|T:A zuinig person counts every cent.
y|bezuinigen||to cut back; save money|We moeten bezuinigen.|We have to cut back.|T:be-zuinig: to be zuinig (thrifty).
y|klantenservice|de|customer service|Bel de klantenservice.|Call customer service.|R:klanten (customers) + service.
y|garantie|de|warranty; guarantee|Er zit twee jaar garantie op.|It has a two-year warranty.|R:English "guarantee".
y|abonnement|het|subscription|Ik heb een abonnement op de krant.|I have a subscription to the newspaper.|R:French "abonnement".
y|opzeggen||to cancel (a subscription)|Ik zeg mijn abonnement op.|I'm cancelling my subscription.|R:op + zeggen (to say).
y|terugbetalen||to pay back; refund|Ik betaal je morgen terug.|I'll pay you back tomorrow.|R:terug (back) + betalen (to pay).
y|ondernemer|de|entrepreneur|Mijn tante is ondernemer.|My aunt is an entrepreneur.|R:onder + nemen, just like French "entre-prendre" (undertake).
y|winst|de|profit|Het bedrijf maakt winst.|The company is making a profit.|R:From winnen (to win).
y|verlies|het|loss|Het bedrijf maakt verlies.|The company is making a loss.|R:From verliezen (to lose).
y|sollicitatiegesprek|het|job interview|Morgen heb ik een sollicitatiegesprek.|Tomorrow I have a job interview.|R:sollicitatie (application) + gesprek (conversation).
y|cv|het|CV; résumé|Stuur je cv mee.|Send your CV with it.|R:Latin "curriculum vitae".
y|vacature|de|vacancy|Er is een vacature bij de bibliotheek.|There's a vacancy at the library.|R:Like English "vacancy".
y|overwerken||to work overtime|Ik moet vandaag overwerken.|I have to work late today.|R:over + werken (to work).
y|thuiswerken||to work from home|Op vrijdag werk ik thuis.|On Fridays I work from home.|R:thuis (at home) + werken (to work).
y|leidinggevende|de|manager; supervisor|Ik vraag het aan mijn leidinggevende.|I'll ask my supervisor.|R:leiding (lead) + gevend (giving): the one who leads.
y|team|het|team|Ons team heeft tien mensen.|Our team has ten people.|R:The same as English "team".
z|het maakt niet uit||it doesn't matter|Koffie of thee? Het maakt niet uit.|Coffee or tea? It doesn't matter.|T:Literally "it makes nothing out".
z|ik heb zin in||I feel like; I'm looking forward to|Ik heb zin in pizza.|I feel like pizza.|T:zin is a wish or desire: you have a desire for it.
z|geen idee||no idea|Waar is Tom? Geen idee.|Where's Tom? No idea.|R:Just like English "no idea".
z|veel plezier||have fun|Veel plezier op het feest!|Have fun at the party!|R:plezier is English "pleasure".
z|goed zo||well done|Goed zo, alles is goed!|Well done, it's all correct!|R:goed (good) + zo (so).
z|wat jammer||what a pity|Wat jammer dat je niet kunt komen.|What a pity you can't come.|T:jammer = a pity: your plans got "jammed".
z|hoe laat is het||what time is it|Pardon, hoe laat is het?|Excuse me, what time is it?|R:Literally "how late is it?".
z|ik ben het met je eens||I agree with you|Ik ben het helemaal met je eens.|I completely agree with you.|R:eens = at one: I'm at one with you.
z|pas op||watch out|Pas op, een fiets!|Watch out, a bike!|R:From oppassen (to be careful).
z|let op||pay attention; note|Let op: de winkel sluit om vijf uur.|Note: the shop closes at five.|R:letten (to pay attention) + op.
z|het spijt me||I'm sorry|Het spijt me, ik ben te laat.|I'm sorry, I'm late.|R:spijt (regret) comes from the same French word as English "spite".
z|graag gedaan||you're welcome|Dank je wel! Graag gedaan.|Thank you! You're welcome.|R:graag (gladly) + gedaan (done): gladly done.
z|tot morgen||see you tomorrow|Doei, tot morgen!|Bye, see you tomorrow!|R:tot (until) + morgen (tomorrow).
z|fijn weekend||have a nice weekend|Fijn weekend! Jij ook!|Have a nice weekend! You too!|R:fijn (fine, nice) + weekend.
z|wat leuk||how nice|Je komt ook? Wat leuk!|You're coming too? How nice!|R:leuk = nice, fun.
z|zeg het maar||what would you like?|Zeg het maar, wat mag het zijn?|What would you like?|R:Literally "just say it".
z|mag ik er even langs||excuse me, can I get past?|Pardon, mag ik er even langs?|Excuse me, can I get past?|R:langs = past, along.
z|ik ben er zo||I'll be right there|Wacht even, ik ben er zo.|Wait a moment, I'll be right there.|R:zo = in a moment.
b|ziekte|de|illness; disease|Griep is een ziekte.|Flu is an illness.|R:From ziek (ill).
b|operatie|de|operation|Hij heeft een operatie aan zijn knie.|He's having an operation on his knee.|R:English "operation".
b|bloeddruk|de|blood pressure|De dokter meet je bloeddruk.|The doctor measures your blood pressure.|R:bloed (blood) + druk (pressure).
b|verband|het|bandage|De verpleegkundige doet een verband om.|The nurse puts on a bandage.|R:ver + band (band, strip).
b|zalf|de|ointment; cream|Doe wat zalf op de wond.|Put some ointment on the wound.|R:English "salve".
b|druppel|de|drop|Ik heb oogdruppels nodig.|I need eye drops.|R:English "drop", German "Tropfen".
b|prik|de|injection; jab|Ik krijg een prik tegen griep.|I'm getting a flu jab.|T:A prik is a little prick in your arm.
b|misselijk||nauseous|Ik ben misselijk.|I feel sick.|T:mis-selijk: something is mis (wrong) in your stomach.
b|duizelig||dizzy|Ik word duizelig.|I'm getting dizzy.|R:English "dizzy".
b|allergisch||allergic|Ik ben allergisch voor katten.|I'm allergic to cats.|R:English "allergic".
b|blessure|de|(sports) injury|Hij heeft een blessure aan zijn enkel.|He has an ankle injury.|R:French "blessure" (wound).
b|gips|het|plaster cast|Mijn arm zit in het gips.|My arm is in a cast.|R:English "gypsum".
b|kruk|de|crutch; stool|Hij loopt met krukken.|He walks on crutches.|R:English "crutch".
b|herstellen||to recover; repair|Ik ben aan het herstellen.|I'm recovering.|R:her (again) + stellen (to set): set right again.
e|zonsopgang|de|sunrise|We kijken naar de zonsopgang.|We're watching the sunrise.|R:zon (sun) + opgang (going up).
e|zonsondergang|de|sunset|Een mooie zonsondergang op het strand.|A beautiful sunset on the beach.|R:zon (sun) + ondergang (going down).
e|aarde|de|earth; soil|De plant staat in de aarde.|The plant is in the soil.|R:English "earth".
e|golf|de|wave|De golven zijn hoog vandaag.|The waves are high today.|T:Surfers ride a golf; the sport golf is spelled the same.
e|kust|de|coast|We wonen dicht bij de kust.|We live close to the coast.|R:English "coast".
e|oever|de|bank (of a river)|We zitten aan de oever van de rivier.|We're sitting on the riverbank.|R:German "Ufer".
e|vijver|de|pond|Er zwemmen eenden in de vijver.|There are ducks swimming in the pond.|R:From Latin "vivarium" (fishpond).
e|sloot|de|ditch|In de polder zijn veel sloten.|There are lots of ditches in the polder.|T:A sloot is the long, narrow ditch between Dutch fields.
e|weiland|het|meadow; pasture|De koeien staan in het weiland.|The cows are in the meadow.|R:wei (pasture) + land.
e|tulp|de|tulip|In april bloeien de tulpen.|The tulips bloom in April.|R:English "tulip".
e|paddenstoel|de|mushroom; toadstool|In de herfst zie je veel paddenstoelen.|In autumn you see lots of mushrooms.|R:padde (toad) + stoel (chair): toadstool!
e|insect|het|insect|Een mier is een insect.|An ant is an insect.|R:English "insect".
e|zeehond|de|seal|Op de Waddeneilanden zie je zeehonden.|You see seals on the Wadden Islands.|R:zee (sea) + hond (dog): sea dog.
e|eekhoorn|de|squirrel|Een eekhoorn klimt in de boom.|A squirrel is climbing the tree.|R:German "Eichhörnchen".
h|wifi|de|wifi|De wifi doet het niet.|The wifi isn't working.|R:The same as English "wifi".
h|afstandsbediening|de|remote control|Waar is de afstandsbediening?|Where's the remote?|R:afstand (distance) + bediening (operation).
h|televisie|de|television|We kijken televisie.|We're watching television.|R:English "television".
h|radio|de|radio|Zet de radio aan.|Turn on the radio.|R:The same as English "radio".
h|meubel|het|piece of furniture|We hebben nieuwe meubels gekocht.|We bought new furniture.|R:French "meuble".
h|lift|de|lift; elevator|Neem de lift naar de vijfde verdieping.|Take the lift to the fifth floor.|R:English "lift".
h|voordeur|de|front door|Doe de voordeur op slot.|Lock the front door.|R:voor (front) + deur (door).
h|achtertuin|de|back garden|De kinderen spelen in de achtertuin.|The children are playing in the back garden.|R:achter (back) + tuin (garden).
h|schuur|de|shed|De fietsen staan in de schuur.|The bikes are in the shed.|R:German "Scheuer" (barn).
h|stekker|de|plug|Haal de stekker uit het stopcontact.|Pull the plug out of the socket.|R:From steken (to stick in).
h|thermostaat|de|thermostat|Zet de thermostaat op twintig graden.|Set the thermostat to twenty degrees.|R:English "thermostat".
c|winkelwagen|de|shopping trolley|Pak een winkelwagen.|Grab a trolley.|R:winkel (shop) + wagen (cart).
c|mandje|het|basket|Ik neem een mandje, ik koop niet veel.|I'll take a basket, I'm not buying much.|R:From mand (basket) + -je (small).
c|tasje|het|(plastic) bag|Wilt u een tasje?|Would you like a bag?|R:From tas (bag) + -je (small).
c|kassabon|de|receipt|Bewaar de kassabon.|Keep the receipt.|R:kassa (till) + bon (receipt).
c|uitverkoop|de|sale|In januari is het uitverkoop.|In January there are sales.|R:uit (out) + verkoop (selling): selling out.
c|webwinkel|de|online shop|Ik bestel het bij een webwinkel.|I'm ordering it from an online shop.|R:web + winkel (shop).
c|bezorgen||to deliver|We bezorgen het pakket morgen.|We'll deliver the parcel tomorrow.|R:be + zorgen (to take care): to take care of getting it there.
c|bestelling|de|order|Uw bestelling is onderweg.|Your order is on its way.|R:From bestellen (to order).
c|terugsturen||to send back|Ik stuur de schoenen terug.|I'm sending the shoes back.|R:terug (back) + sturen (to send).
v|verwarmen||to heat; warm up|Verwarm de soep in de magnetron.|Heat the soup in the microwave.|R:ver + warm.
v|bevatten||to contain|Dit product bevat noten.|This product contains nuts.|R:be + vatten (to grasp): to hold within.
v|bewaren||to keep; store|Bewaar de melk in de koelkast.|Keep the milk in the fridge.|R:Related to English "ward" (to guard).
v|ontslaan||to dismiss; fire|Hij is ontslagen.|He has been fired.|R:Related to ontslag (dismissal).
v|aannemen||to accept; hire|Ze hebben me aangenomen!|They've hired me!|R:aan + nemen (to take): to take on.
v|verlengen||to extend; renew|Ik moet mijn paspoort verlengen.|I have to renew my passport.|R:ver + lang (long): to make longer.
v|verhogen||to raise; increase|De huur wordt verhoogd.|The rent is going up.|R:ver + hoog (high).
v|verlagen||to lower; reduce|De prijs is verlaagd.|The price has been reduced.|R:ver + laag (low).
v|vervelen||to bore|Ik verveel me.|I'm bored.|T:ver-veel: too much (veel) of the same thing.
v|vergissen||to be mistaken|Sorry, ik vergis me.|Sorry, I'm mistaken.|R:From gissen (to guess): a wrong guess.
v|twijfelen||to doubt|Ik twijfel nog.|I'm still not sure.|R:From twee (two): in two minds, like German "zweifeln".
v|plannen||to plan|We plannen een reis.|We're planning a trip.|R:English "plan".
v|leiden||to lead|Zij leidt het project.|She's leading the project.|R:English "lead".
v|verdelen||to divide; share out|We verdelen de taart.|We're sharing out the cake.|R:ver + delen (to share).
v|aanbieden||to offer|Mag ik je iets te drinken aanbieden?|Can I offer you something to drink?|R:aan + bieden (to offer, English "bid").
v|bieden||to offer; bid|Hoeveel bied je?|How much are you offering?|R:English "bid".
v|accepteren||to accept|Ik accepteer je excuses.|I accept your apology.|R:English "accept".
v|overleggen||to consult; talk it over|Ik moet even overleggen met mijn partner.|I need to talk it over with my partner.|R:over + leggen (to lay): lay it out together.
v|voorbereiden||to prepare|Ik bereid mijn presentatie voor.|I'm preparing my presentation.|R:voor (before) + bereiden (to make ready).
v|afronden||to finish; round off|Ik rond mijn studie af.|I'm finishing my studies.|R:af + rond (round): to round off.
v|uitstellen||to postpone|We stellen de vergadering uit.|We're postponing the meeting.|R:uit (out) + stellen (to put): to put off.
a|onbekend||unknown|Een onbekend nummer belt me.|An unknown number is calling me.|R:on- (un-) + bekend (known).
a|nuttig||useful|Wat een nuttige tip!|What a useful tip!|R:From nut (use), German "nützlich".
a|handig||handy; useful|Een handige app.|A handy app.|R:English "handy".
a|lastig||difficult; awkward|Dat is lastig.|That's tricky.|R:From last (a burden, load).
a|ingewikkeld||complicated|Het formulier is ingewikkeld.|The form is complicated.|R:in + wikkelen (to wrap): all wrapped up.
a|eenvoudig||simple|Een eenvoudig recept.|A simple recipe.|R:een (one) + voud (fold): one-fold, just like Latin "simplex".
a|geschikt||suitable|Is dit geschikt voor kinderen?|Is this suitable for children?|R:From schikken (to arrange, fit).
a|verplicht||compulsory|Een zorgverzekering is verplicht.|Health insurance is compulsory.|R:From plicht (duty).
a|verboden||forbidden|Roken is hier verboden.|Smoking is forbidden here.|R:Like English "forbidden".
a|privé||private|Dat is privé.|That's private.|R:English "private".
a|openbaar||public|Het openbaar vervoer.|Public transport.|R:open + -baar (-able).
a|geldig||valid|Is je paspoort nog geldig?|Is your passport still valid?|R:From gelden (to count, be worth).
a|zichtbaar||visible|De vlek is bijna niet zichtbaar.|The stain is hardly visible.|R:zicht (sight) + -baar (-able).
a|tijdelijk||temporary|Ik heb een tijdelijk contract.|I have a temporary contract.|R:From tijd (time).
a|vast||fixed; permanent|Ik heb een vaste baan.|I have a permanent job.|R:English "fast", as in "hold fast".
a|dagelijks||daily|Ik oefen dagelijks.|I practise daily.|R:dag (day) + -lijks (-ly).
a|wekelijks||weekly|Een wekelijkse les.|A weekly lesson.|R:week + -lijks (-ly).
a|maandelijks||monthly|De maandelijkse huur.|The monthly rent.|R:maand (month) + -lijks (-ly).
a|jaarlijks||yearly|Het jaarlijkse feest.|The annual party.|R:jaar (year) + -lijks (-ly).
d|onderdeel|het|part; component|Dit onderdeel is kapot.|This part is broken.|R:onder (under) + deel (part).
d|voorwaarde|de|condition|Wat zijn de voorwaarden?|What are the conditions?|R:voor + waarde (value).
d|gebruik|het|use; custom|Het gebruik van telefoons is verboden.|The use of phones is forbidden.|R:From gebruiken (to use).
d|feit|het|fact|Dat is een feit.|That's a fact.|R:From French "fait", like English "fact".
d|vergissing|de|mistake|Dat was een vergissing.|That was a mistake.|R:From vergissen (to be mistaken).
d|poging|de|attempt|Het lukte in één poging.|It worked on the first attempt.|R:From pogen (to try).
d|toeval|het|coincidence; chance|Wat een toeval!|What a coincidence!|R:toe + vallen (to fall): what falls to you, like Latin "coincidence".
d|aanbod|het|offer; range|Wat een groot aanbod!|What a wide range!|R:aan + bod (bid).
d|kwestie|de|issue; matter|Het is een kwestie van tijd.|It's a matter of time.|R:Latin "quaestio", like English "question".
d|eis|de|requirement; demand|Wat zijn de eisen voor deze baan?|What are the requirements for this job?|T:An eis is what someone asks for and expects.
d|recht|het|right|Je hebt recht op vakantie.|You have a right to holiday.|R:English "right".
d|plicht|de|duty|Stemmen is geen plicht.|Voting isn't compulsory.|R:German "Pflicht", English "plight" (an old word for a pledge).
f|braden||to roast; fry|We braden de kip in de oven.|We're roasting the chicken in the oven.|R:German "braten".
f|roeren||to stir|Blijf goed roeren.|Keep stirring well.|R:German "rühren".
f|schenken||to pour|Schenk de thee in de kopjes.|Pour the tea into the cups.|R:German "schenken".
f|kruid|het|herb; spice|Verse kruiden maken het lekker.|Fresh herbs make it tasty.|R:German "Kraut".
f|meel|het|flour|Doe 200 gram meel in de kom.|Put 200 grams of flour in the bowl.|R:English "meal", as in oatmeal.
f|room|de|cream|Koffie met room.|Coffee with cream.|R:German "Rahm".
f|toetje|het|dessert|Wat eten we als toetje?|What are we having for dessert?|R:From toe (in addition): what comes on top, at the end.
f|voorgerecht|het|starter|Als voorgerecht neem ik soep.|For a starter I'll have soup.|R:voor (before) + gerecht (dish).
f|hoofdgerecht|het|main course|Wat is het hoofdgerecht?|What's the main course?|R:hoofd (head, main) + gerecht (dish).
f|gerecht|het|dish|Dit is een typisch Nederlands gerecht.|This is a typical Dutch dish.|T:A gerecht is one dish on the menu.
f|chips|de|crisps|Een zak chips.|A bag of crisps.|R:From English "chips".
f|vegetarisch||vegetarian|Ik eet vegetarisch.|I'm vegetarian.|R:English "vegetarian".
f|veganistisch||vegan|Is dit gerecht veganistisch?|Is this dish vegan?|R:English "vegan".
f|houdbaar||keeps (doesn't go off)|Melk is na het openen drie dagen houdbaar.|Once opened, milk keeps for three days.|R:houden (to keep) + -baar (-able).
f|bedorven||spoiled; gone off|De melk is bedorven.|The milk has gone off.|R:From bederven (to spoil).
f|aanbranden||to burn (food)|De rijst is aangebrand.|The rice got burnt.|R:aan + branden (to burn).
f|portie|de|portion|Een portie friet.|A portion of chips.|R:English "portion".
f|trek|de|appetite|Ik heb trek in iets zoets.|I fancy something sweet.|T:Your stomach trekt (pulls) you to the fridge.
t|reisbureau|het|travel agency|We boeken de reis bij een reisbureau.|We're booking the trip at a travel agency.|R:reis (trip) + bureau (office).
t|reservering|de|reservation|Ik heb een reservering op naam van Lin.|I have a reservation under the name Lin.|R:English "reservation".
t|inbegrepen||included|Het ontbijt is inbegrepen.|Breakfast is included.|R:in + begrepen (grasped): taken in.
t|uitzicht|het|view|Een kamer met uitzicht op zee.|A room with a sea view.|R:uit (out) + zicht (sight): outlook.
t|zonnebrandcrème|de|sunscreen|Vergeet je zonnebrandcrème niet!|Don't forget your sunscreen!|R:zon (sun) + brand (burn) + crème.
t|zonnebril|de|sunglasses|Waar is mijn zonnebril?|Where are my sunglasses?|R:zon (sun) + bril (glasses).
t|reisverzekering|de|travel insurance|Heb je een reisverzekering?|Do you have travel insurance?|R:reis (travel) + verzekering (insurance).
t|douane|de|customs|We moeten door de douane.|We have to go through customs.|R:French "douane".
t|navigatie|de|satnav|Zet de navigatie aan.|Turn on the satnav.|R:English "navigation".
t|huurauto|de|rental car|We nemen een huurauto.|We're getting a rental car.|R:huur (rent) + auto.
t|veerboot|de|ferry|De veerboot naar Texel vertrekt elk uur.|The ferry to Texel leaves every hour.|R:veer is related to English "ferry".
t|fietsenstalling|de|bicycle parking|Zet je fiets in de fietsenstalling.|Put your bike in the bicycle parking.|R:fietsen (bikes) + stalling (stable).
t|ov|het|public transport|Ik reis met het ov.|I travel by public transport.|R:Short for openbaar vervoer (public transport).
t|halte|de|stop (bus, tram)|Bij welke halte moet ik uitstappen?|At which stop do I get off?|R:From German "halten" (to stop), English "halt".
t|conducteur|de|conductor; ticket inspector|De conducteur controleert de kaartjes.|The conductor checks the tickets.|R:French "conducteur".
t|wegwijzer|de|signpost|Volg de wegwijzers naar het centrum.|Follow the signs to the centre.|R:weg (way) + wijzer (pointer).
w|printer|de|printer|De printer doet het niet.|The printer isn't working.|R:English "printer".
w|uitloggen||to log out|Vergeet niet uit te loggen.|Don't forget to log out.|R:English "log out".
w|bijlage|de|attachment|Zie de bijlage.|See the attachment.|R:bij (with) + lage (laid): laid alongside.
w|zoekmachine|de|search engine|Zoek het op in een zoekmachine.|Look it up in a search engine.|R:zoek (search) + machine.
w|link|de|link|Klik op de link.|Click the link.|R:The same as English "link".
w|digitaal||digital|Een digitaal formulier.|A digital form.|R:English "digital".
w|software|de|software|We gebruiken nieuwe software.|We're using new software.|R:The same as English "software".
w|telefoonnummer|het|phone number|Wat is je telefoonnummer?|What's your phone number?|R:telefoon (phone) + nummer (number).
w|leerling|de|pupil|De klas heeft 25 leerlingen.|The class has 25 pupils.|R:From leren (to learn).
w|basisschool|de|primary school|Mijn dochter zit op de basisschool.|My daughter is at primary school.|R:basis + school.
w|middelbare school|de|secondary school|Na de basisschool ga je naar de middelbare school.|After primary school you go to secondary school.|R:middelbaar (middle) + school.
w|hogeschool|de|university of applied sciences|Hij studeert aan de hogeschool.|He studies at a university of applied sciences.|R:hoge (high) + school.
w|bachelor|de|bachelor's degree|Ik doe een bachelor in Delft.|I'm doing a bachelor's in Delft.|R:The same as English "bachelor".
w|master|de|master's degree|Na mijn bachelor wil ik een master doen.|After my bachelor's I want to do a master's.|R:The same as English "master".
w|studiepunt|het|study credit (ECTS)|Dit vak is vijf studiepunten.|This course is five credits.|R:studie (study) + punt (point).
w|lokaal|het|classroom|Het lokaal is op de tweede verdieping.|The classroom is on the second floor.|R:Like English "locale": a place.
w|kopie|de|copy|Mag ik een kopie van je paspoort?|May I have a copy of your passport?|R:English "copy".
w|uitslag|de|result (of a test)|Morgen krijg ik de uitslag.|Tomorrow I'll get the result.|R:uit (out): what comes out.
w|herkansing|de|resit|Ik heb een herkansing in juli.|I have a resit in July.|R:her (again) + kans (chance).
r|journalist|de|journalist|De journalist schrijft voor de krant.|The journalist writes for the newspaper.|R:English "journalist".
r|minister|de|minister|De minister geeft een interview.|The minister is giving an interview.|R:English "minister".
r|premier|de|prime minister|De premier spreekt vanavond.|The prime minister is speaking tonight.|R:French "premier" (first).
r|kabinet|het|cabinet (government)|Het nieuwe kabinet.|The new cabinet.|R:English "cabinet".
r|parlement|het|parliament|Het parlement stemt over de wet.|Parliament is voting on the law.|R:English "parliament".
r|gemeenteraad|de|municipal council|De gemeenteraad vergadert vanavond.|The municipal council meets tonight.|R:gemeente (municipality) + raad (council).
r|misdaad|de|crime|De misdaad in de stad neemt af.|Crime in the city is going down.|R:mis (wrong) + daad (deed): misdeed.
r|dief|de|thief|De dief is gepakt.|The thief has been caught.|R:English "thief".
r|inbraak|de|burglary|Er was een inbraak in onze straat.|There was a burglary in our street.|R:in + braak (break): a break-in.
r|getuige|de|witness|Was u getuige van het ongeluk?|Did you witness the accident?|R:German "Zeuge".
r|rechtbank|de|court|De zaak komt voor de rechtbank.|The case is going to court.|R:recht (law) + bank (bench).
r|boete|de|fine|Ik kreeg een boete van de politie.|I got a fine from the police.|R:Related to English "boot", which once meant compensation ("to boot").
r|gevangenis|de|prison|Hij zit in de gevangenis.|He's in prison.|R:From vangen (to catch).
r|discriminatie|de|discrimination|Discriminatie is verboden.|Discrimination is forbidden.|R:English "discrimination".
r|gelijkheid|de|equality|Gelijkheid tussen mannen en vrouwen.|Equality between men and women.|R:gelijk (equal) + -heid (-ness).
r|armoede|de|poverty|Veel kinderen leven in armoede.|Many children live in poverty.|R:From arm (poor).
r|bevolking|de|population|De bevolking groeit.|The population is growing.|R:From volk (people), English "folk".
r|maatschappij|de|society; company|We leven in een moderne maatschappij.|We live in a modern society.|R:From maat (mate, companion).
r|vrijwilligerswerk|het|volunteer work|Ik doe vrijwilligerswerk in het buurthuis.|I do volunteer work at the community centre.|R:vrijwilliger (volunteer) + werk.
r|duurzaam||sustainable|Duurzame energie.|Sustainable energy.|R:From duren (to last): long-lasting.
r|overstroming|de|flood|Na de storm was er een overstroming.|After the storm there was a flood.|R:over + stroom (stream): water streaming over.
r|protest|het|protest|Er is een protest op het plein.|There's a protest in the square.|R:English "protest".
r|meerderheid|de|majority|De meerderheid stemt voor.|The majority votes in favour.|R:meer (more) + -heid.
r|minderheid|de|minority|Een kleine minderheid is tegen.|A small minority is against.|R:minder (less) + -heid.
k|zelfverzekerd||self-confident|Ze is erg zelfverzekerd.|She's very self-confident.|R:zelf (self) + verzekerd (assured).
k|onzeker||insecure; unsure|Ik ben nog onzeker over mijn Nederlands.|I'm still unsure about my Dutch.|R:on- (un-) + zeker (sure).
k|onbeleefd||rude; impolite|Dat is onbeleefd.|That's rude.|R:on- (un-) + beleefd (polite).
k|grof||rude; coarse|Hij is soms grof.|He's sometimes rude.|R:English "gruff" comes from this word.
k|sympathiek||likeable; nice|Wat een sympathieke man.|What a likeable man.|T:Looks like "sympathetic", but means likeable.
k|gierig||stingy|Hij is te gierig om te trakteren.|He's too stingy to treat anyone.|R:German "gierig" (greedy).
k|gul||generous|Mijn oma is heel gul.|My grandma is very generous.|T:The opposite of gierig (stingy).
k|ijverig||hard-working|Een ijverige student.|A hard-working student.|R:From ijver (zeal), German "Eifer".
k|slordig||messy; sloppy|Mijn handschrift is slordig.|My handwriting is messy.|T:slordig sounds like "sloppy".
k|netjes||neat; tidy|Je kamer is netjes.|Your room is tidy.|R:From net (neat), like English "neat".
k|nerveus||nervous|Ik ben nerveus voor mijn examen.|I'm nervous about my exam.|R:English "nervous".
k|kalm||calm|Blijf kalm.|Stay calm.|R:English "calm".
k|chagrijnig||grumpy|Hij is 's ochtends altijd chagrijnig.|He's always grumpy in the morning.|R:From French "chagrin" (sorrow).
k|dankbaar||grateful|Ik ben je heel dankbaar.|I'm very grateful to you.|R:dank (thanks) + -baar.
v|eindigen||to end|De film eindigt om tien uur.|The film ends at ten.|R:From einde (end).
v|duren||to last; take (time)|Hoe lang duurt de reis?|How long does the journey take?|R:Latin "durare", like English "endure".
v|bereiken||to reach|We bereiken Utrecht om vijf uur.|We'll reach Utrecht at five.|R:English "reach".
v|toestaan||to allow|Huisdieren zijn niet toegestaan.|Pets aren't allowed.|R:toe + staan (to stand).
v|deelnemen||to take part|Wil je deelnemen aan de cursus?|Do you want to take part in the course?|R:deel (part) + nemen (to take): take part.
v|vouwen||to fold|Vouw de handdoeken.|Fold the towels.|R:English "fold".
v|naaien||to sew|Mijn oma naait een jurk.|My grandma is sewing a dress.|R:Same root as naald (needle).
v|breien||to knit|Ze breit een sjaal.|She's knitting a scarf.|T:Picture oma breiend (knitting) by the fire.
v|maaien||to mow|Ik maai het gras.|I'm mowing the grass.|R:English "mow".
v|planten||to plant|We planten een boom.|We're planting a tree.|R:English "plant".
v|bloeien||to bloom|De bloemen bloeien.|The flowers are blooming.|R:From bloem (flower), English "bloom".
v|verzorgen||to look after|Zij verzorgt haar moeder.|She looks after her mother.|R:ver + zorgen (to care).
v|opvoeden||to bring up (children)|Ze voeden hun kinderen tweetalig op.|They're bringing up their children bilingual.|R:op (up) + voeden (to feed).
v|voeden||to feed|De baby wordt gevoed.|The baby is being fed.|R:English "feed".
v|verwennen||to spoil; pamper|Opa verwent de kinderen.|Grandpa spoils the children.|T:ver-wennen: getting used (wennen) to too much.
v|zoenen||to kiss|In Nederland zoen je drie keer.|In the Netherlands you kiss three times.|T:Three zoenen on the cheek: a typical Dutch greeting.
v|gokken||to guess; gamble|Gok eens!|Have a guess!|T:A gok is a guess or a gamble.
n|middernacht|de|midnight|Om middernacht begint het vuurwerk.|The fireworks start at midnight.|R:midden (middle) + nacht (night).
n|kalender|de|calendar|Hang de kalender aan de muur.|Hang the calendar on the wall.|R:English "calendar".
n|werkdag|de|working day|Het pakket komt binnen twee werkdagen.|The parcel arrives within two working days.|R:werk (work) + dag (day).
n|vanaf||from (a time)|Vanaf maandag werk ik hier.|From Monday I'm working here.|R:van (from) + af (off).
n|sindsdien||since then|Sindsdien woon ik in Delft.|Since then I've lived in Delft.|R:sinds (since) + dien (that).
n|voortaan||from now on|Voortaan fiets ik naar mijn werk.|From now on I'm cycling to work.|R:voort (forth) + aan (on).
n|ooit||ever; once|Ben je ooit in Spanje geweest?|Have you ever been to Spain?|T:ooit (ever) and nooit (never) differ by one n.
n|zelden||rarely|Ik eet zelden vlees.|I rarely eat meat.|R:English "seldom".
n|regelmatig||regularly|Ik sport regelmatig.|I exercise regularly.|R:regel (rule) + matig: by rule.
n|af en toe||now and then|Af en toe eet ik friet.|Now and then I eat chips.|R:Literally "off and to".
n|tegenwoordig||nowadays|Tegenwoordig betaalt iedereen met de telefoon.|Nowadays everyone pays with their phone.|T:tegenwoordig = these days, the present.
n|destijds||at the time|Destijds woonde ik nog bij mijn ouders.|At the time I still lived with my parents.|R:des (of the) + tijds (time).
v|aankondigen||to announce|De trein wordt aangekondigd.|The train is being announced.|R:aan + kondigen (to make known).
v|aanpassen||to adjust; adapt|Ik pas me snel aan.|I adapt quickly.|R:aan + passen (to fit).
v|afhangen||to depend|Het hangt af van het weer.|It depends on the weather.|R:af + hangen (to hang): like Latin "de-pend" (hang from).
v|afleiden||to distract|Mijn telefoon leidt me af.|My phone distracts me.|R:af (away) + leiden (to lead): to lead away.
v|afnemen||to decrease; take off|Het aantal fietsen neemt af.|The number of bikes is decreasing.|R:af (off) + nemen (to take).
v|toenemen||to increase|Het verkeer neemt toe.|Traffic is increasing.|R:toe (to) + nemen (to take).
v|beantwoorden||to answer|Beantwoord de vragen.|Answer the questions.|R:be + antwoord (answer).
v|behandelen||to treat; deal with|De dokter behandelt de patiënt.|The doctor is treating the patient.|R:be + handelen (to handle).
v|beoordelen||to assess; judge|De docent beoordeelt je werk.|The teacher assesses your work.|R:be + oordeel (judgement).
v|besparen||to save (money, energy)|Zo bespaar je energie.|That's how you save energy.|R:be + sparen (to save).
v|bevestigen||to confirm|Kunt u de afspraak bevestigen?|Can you confirm the appointment?|R:From vast (firm): to make firm.
v|bewegen||to move|Je moet meer bewegen.|You need to move more.|R:German "bewegen".
v|bewijzen||to prove|Kun je dat bewijzen?|Can you prove that?|R:be + wijzen (to show).
v|bijdragen||to contribute|Iedereen draagt iets bij.|Everyone contributes something.|R:bij + dragen (to carry).
v|drukken||to press; print|Druk op de knop.|Press the button.|R:From druk (pressure).
v|dwingen||to force|Niemand dwingt je.|Nobody is forcing you.|R:German "zwingen".
v|erkennen||to acknowledge; recognise|Hij erkent zijn fout.|He admits his mistake.|R:er + kennen (to know).
v|genieten||to enjoy|Geniet van je vakantie!|Enjoy your holiday!|R:German "genießen".
v|inleveren||to hand in|Lever je huiswerk vrijdag in.|Hand in your homework on Friday.|R:in + leveren (to deliver).
v|kauwen||to chew|Kauw goed op je eten.|Chew your food well.|R:English "chew".
v|kraken||to crack|De vloer kraakt.|The floor creaks.|R:English "crack".
v|liegen||to lie (tell lies)|Je liegt!|You're lying!|R:English "lie".
v|melden||to report|Meld het bij de receptie.|Report it at reception.|R:German "melden".
v|ontwerpen||to design|Zij ontwerpt huizen.|She designs houses.|R:ont + werpen (to throw): to throw out a sketch.
v|onderbreken||to interrupt|Sorry dat ik je onderbreek.|Sorry to interrupt you.|R:onder + breken (to break), like Latin "inter-rupt" (break between).
v|onderhandelen||to negotiate|We onderhandelen over het salaris.|We're negotiating the salary.|R:onder + handelen (to trade).
v|onderschatten||to underestimate|Onderschat het niet.|Don't underestimate it.|R:onder (under) + schatten (to estimate).
v|oplossen||to solve; dissolve|We lossen het probleem op.|We're solving the problem.|R:op + lossen (to loosen), like English "dis-solve".
v|opnemen||to pick up (phone); record|Hij neemt de telefoon niet op.|He isn't picking up the phone.|R:op (up) + nemen (to take).
v|opmerken||to notice; remark|Ik merkte niets op.|I didn't notice anything.|R:op + merken (to notice, mark).
v|opvallen||to stand out|Die rode jas valt op.|That red coat stands out.|R:op + vallen (to fall): to strike the eye.
v|overleven||to survive|Hij heeft het ongeluk overleefd.|He survived the accident.|R:over + leven (to live), like Latin "sur-vive".
v|overnemen||to take over|Kun jij mijn dienst overnemen?|Can you take over my shift?|R:over + nemen (to take).
v|schieten||to shoot|De voetballer schiet op het doel.|The footballer shoots at goal.|R:English "shoot".
v|slaan||to hit; strike|Je mag niet slaan.|You mustn't hit.|R:English "slay".
v|stappen||to step|Stap in de trein.|Step onto the train.|R:English "step".
v|stoten||to bump; knock|Ik stootte mijn hoofd.|I bumped my head.|R:German "stoßen".
v|trainen||to train|Ik train twee keer per week.|I train twice a week.|R:English "train".
v|uitgeven||to spend; publish|Ik geef te veel geld uit.|I spend too much money.|R:uit (out) + geven (to give).
v|uitrusten||to rest up|Na de reis rust ik even uit.|After the trip I'm having a rest.|R:uit + rusten (to rest).
v|uitvoeren||to carry out|We voeren het plan uit.|We're carrying out the plan.|R:uit (out) + voeren (to carry).
v|vasthouden||to hold on to|Hou je goed vast!|Hold on tight!|R:vast (firm) + houden (to hold).
v|verbranden||to burn|Ik heb mijn hand verbrand.|I burnt my hand.|R:ver + branden (to burn).
v|verdedigen||to defend|Hij verdedigt zijn mening.|He defends his opinion.|R:German "verteidigen".
v|verklaren||to explain; declare|Hoe verklaar je dat?|How do you explain that?|R:ver + klaar (clear): to make clear, like "de-clare".
v|verlaten||to leave|Hij verlaat het gebouw.|He's leaving the building.|R:ver + laten (to let go).
v|verminderen||to reduce|We willen het afval verminderen.|We want to reduce waste.|R:ver + minder (less).
v|veroorzaken||to cause|De storm veroorzaakte veel schade.|The storm caused a lot of damage.|R:ver + oorzaak (cause).
v|verspillen||to waste|Verspil geen eten.|Don't waste food.|R:English "spill".
v|vertrouwen||to trust|Ik vertrouw je.|I trust you.|R:English "trust" and "true", same root as trouw (faithful).
v|verzinnen||to make up; invent|Hij verzint een smoes.|He's making up an excuse.|R:ver + zin (sense, idea).
v|voorspellen||to predict|Ze voorspellen regen.|They're forecasting rain.|R:voor (before) + spellen (to tell), like English "foretell".
v|waarschuwen||to warn|Ik waarschuw je!|I'm warning you!|R:waar (care, as in "beware") + schuwen (to shy away).
v|wijzigen||to change; modify|Je kunt je wachtwoord wijzigen.|You can change your password.|T:A formal word for veranderen (to change).
v|winkelen||to go shopping|Zaterdag ga ik winkelen.|On Saturday I'm going shopping.|R:From winkel (shop).
v|zuigen||to suck|De baby zuigt op zijn duim.|The baby sucks his thumb.|R:English "suck".
v|zweten||to sweat|Ik zweet als het warm is.|I sweat when it's hot.|R:English "sweat".
d|achtergrond|de|background|Op de achtergrond hoor je muziek.|You can hear music in the background.|R:achter (back) + grond (ground).
d|beslissing|de|decision|Dat is een moeilijke beslissing.|That's a difficult decision.|R:From beslissen (to decide).
d|bezoeker|de|visitor|Het museum had veel bezoekers.|The museum had lots of visitors.|R:From bezoeken (to visit).
d|bron|de|source; spring|Wat is de bron van dit nieuws?|What's the source of this news?|R:Scots "burn" (a stream) is the same word.
d|deelnemer|de|participant|De cursus heeft twaalf deelnemers.|The course has twelve participants.|R:From deelnemen (to take part).
d|doos|de|box|Ik pak mijn spullen in dozen.|I'm packing my things in boxes.|T:When you move house, everything goes in a doos.
d|eigenaar|de|owner|Wie is de eigenaar van deze fiets?|Who's the owner of this bike?|R:From eigen (own).
d|geval|het|case|In dat geval kom ik niet.|In that case I won't come.|R:From vallen (to fall): how things fall out, like Latin "casus".
d|gevaar|het|danger|Er is geen gevaar.|There's no danger.|R:German "Gefahr".
d|grap|de|joke|Hij maakt altijd grappen.|He's always making jokes.|R:Related to grappig (funny).
d|hoogte|de|height|Wat is de hoogte van de toren?|What's the height of the tower?|R:From hoog (high).
d|inhoud|de|content; contents|Wat is de inhoud van de doos?|What's in the box?|R:in + houden (to hold): what it holds.
d|klacht|de|complaint|Ik heb een klacht.|I have a complaint.|R:From klagen (to complain).
d|mededeling|de|announcement|Een mededeling van de directie.|An announcement from management.|R:mede (with) + delen (to share).
d|methode|de|method|Dit is een goede methode.|This is a good method.|R:English "method".
d|moeite|de|effort; trouble|Het is de moeite waard.|It's worth the effort.|R:German "Mühe".
d|ongemak|het|inconvenience|Excuses voor het ongemak.|Sorry for the inconvenience.|R:on- (un-) + gemak (ease).
d|opdracht|de|task; assignment|Lees de opdracht goed.|Read the task carefully.|R:op + dragen (to charge someone with).
d|overzicht|het|overview|Hier is een overzicht van de kosten.|Here's an overview of the costs.|R:over + zicht (sight).
d|prestatie|de|achievement; performance|Wat een prestatie!|What an achievement!|T:A prestatie is something you have achieved.
d|reactie|de|reaction; reply|Bedankt voor je reactie.|Thanks for your reply.|R:English "reaction".
d|schade|de|damage|De storm heeft veel schade gedaan.|The storm did a lot of damage.|R:German "Schaden"; English "scathe", as in unscathed.
d|slot|het|lock|Doe je fiets op slot.|Lock your bike.|R:From sluiten (to close).
d|stap|de|step|Dat is een grote stap.|That's a big step.|R:English "step".
d|tekst|de|text|Lees de tekst.|Read the text.|R:English "text".
d|tip|de|tip; hint|Heb je een tip voor mij?|Do you have a tip for me?|R:The same as English "tip".
d|uitdaging|de|challenge|Nederlands leren is een uitdaging.|Learning Dutch is a challenge.|R:From uitdagen (to challenge).
d|uitleg|de|explanation|Bedankt voor de uitleg.|Thanks for the explanation.|R:From uitleggen (to explain).
d|verandering|de|change|Een grote verandering.|A big change.|R:From veranderen (to change).
d|vergunning|de|permit; licence|Je hebt een vergunning nodig.|You need a permit.|R:From gunnen (to grant).
d|verzoek|het|request|Op verzoek van de klant.|At the customer's request.|R:ver + zoeken (to seek).
d|voorstel|het|proposal; suggestion|Ik heb een voorstel.|I have a suggestion.|R:From voorstellen (to propose).
d|vooruitgang|de|progress|Je maakt goede vooruitgang!|You're making good progress!|R:vooruit (forward) + gang (going).
d|waarde|de|value|Wat is de waarde van dit huis?|What's the value of this house?|R:English "worth".
d|wens|de|wish|Mijn grootste wens is een eigen huis.|My biggest wish is a home of my own.|R:English "wish".
d|zorg|de|care; worry|Maak je geen zorgen.|Don't worry.|R:English "sorrow" has the same root.
h|envelop|de|envelope|Doe de brief in een envelop.|Put the letter in an envelope.|R:English "envelope".
h|kaars|de|candle|We steken een kaars aan.|We're lighting a candle.|T:Kaarsen on the table make it gezellig.
h|lucifer|de|match|Heb je lucifers?|Do you have matches?|R:Latin "lucifer" (light-bringer).
h|aansteker|de|lighter|Mag ik je aansteker lenen?|Can I borrow your lighter?|R:aan + steken (to light).
h|zaklamp|de|torch; flashlight|Neem een zaklamp mee.|Bring a torch.|R:zak (pocket) + lamp.
h|haak|de|hook|Hang je jas aan de haak.|Hang your coat on the hook.|R:English "hook".
h|spijker|de|nail (metal)|Sla een spijker in de muur.|Hammer a nail into the wall.|R:English "spike".
h|hamer|de|hammer|Waar is de hamer?|Where's the hammer?|R:English "hammer".
h|schroef|de|screw|Deze schroef zit los.|This screw is loose.|R:English "screw".
h|ladder|de|ladder|Pak de ladder uit de schuur.|Get the ladder from the shed.|R:The same as English "ladder".
h|verf|de|paint|De verf is nog nat.|The paint is still wet.|R:From verven (to paint, dye).
h|borstel|de|brush|Een borstel voor je haar.|A brush for your hair.|R:English "bristle".
h|kam|de|comb|Heb je een kam?|Do you have a comb?|R:English "comb".
h|föhn|de|hairdryer|De föhn staat in de badkamer.|The hairdryer is in the bathroom.|R:German "Föhn", a warm wind.
h|shampoo|de|shampoo|De shampoo is op.|The shampoo has run out.|R:The same as English "shampoo".
h|tandpasta|de|toothpaste|Koop je tandpasta?|Will you buy toothpaste?|R:tand (tooth) + pasta (paste).
h|scheermes|het|razor|Mijn scheermes is bot.|My razor is blunt.|R:scheren (to shave, English "shear") + mes (knife).
h|wc-papier|het|toilet paper|Het wc-papier is op.|We're out of toilet paper.|R:wc + papier (paper).
a|actief||active|Mijn opa is nog heel actief.|My grandpa is still very active.|R:English "active".
a|beschadigd||damaged|Het pakket is beschadigd.|The parcel is damaged.|R:From schade (damage).
a|blind||blind|Hij is blind.|He's blind.|R:The same as English "blind".
a|compleet||complete|Is het formulier compleet?|Is the form complete?|R:English "complete".
a|creatief||creative|Ze is heel creatief.|She's very creative.|R:English "creative".
a|direct||direct; straight away|Nederlanders zijn vaak direct.|Dutch people are often direct.|R:English "direct".
a|doof||deaf|Mijn opa is een beetje doof.|My grandpa is a bit deaf.|R:English "deaf".
a|dronken||drunk|Hij is dronken.|He's drunk.|R:English "drunken".
a|elektrisch||electric|Een elektrische fiets.|An electric bike.|R:English "electric".
a|enorm||enormous|Een enorm huis.|An enormous house.|R:English "enormous".
a|fris||fresh; cool|Het is fris buiten.|It's chilly outside.|R:English "fresh".
a|gemiddeld||average|De gemiddelde temperatuur.|The average temperature.|R:From midden (middle).
a|geweldig||great; amazing|Het feest was geweldig!|The party was amazing!|R:From geweld (force): overwhelming.
a|glad||slippery; smooth|Pas op, de weg is glad.|Careful, the road is slippery.|R:English "glad" first meant smooth and shining.
a|heerlijk||delicious; lovely|Het eten is heerlijk.|The food is delicious.|R:From heer (lord): fit for a lord.
a|hevig||heavy; intense|Hevige regen.|Heavy rain.|R:English "heavy".
a|ideaal||ideal|Het weer is ideaal om te fietsen.|The weather is ideal for cycling.|R:English "ideal".
a|internationaal||international|Een internationale school.|An international school.|R:English "international".
a|kwaad||angry; evil|Hij is kwaad op mij.|He's angry with me.|T:kwaad zijn = to be angry; het kwaad = evil.
a|los||loose|Mijn veter zit los.|My shoelace is undone.|R:English "loose".
a|merkwaardig||remarkable; odd|Wat merkwaardig.|How odd.|R:merk (notice) + waardig (worthy): worth noticing.
a|nodig||necessary; needed|Ik heb hulp nodig.|I need help.|R:From nood (need).
a|onverwacht||unexpected|Een onverwacht bezoek.|An unexpected visit.|R:on- (un-) + verwacht (expected).
a|oneerlijk||unfair|Dat is oneerlijk!|That's unfair!|R:on- (un-) + eerlijk (fair).
a|perfect||perfect|Je Nederlands is bijna perfect.|Your Dutch is almost perfect.|R:English "perfect".
a|persoonlijk||personal|Dat is een persoonlijke vraag.|That's a personal question.|R:From persoon (person).
a|positief||positive|Blijf positief!|Stay positive!|R:English "positive".
a|negatief||negative|De uitslag is negatief.|The result is negative.|R:English "negative".
a|praktisch||practical|Een praktische oplossing.|A practical solution.|R:English "practical".
a|prettig||pleasant|Prettig kennis te maken.|Pleased to meet you.|T:Sounds like "pretty": something prettig is pleasant.
a|sociaal||social|Ze is erg sociaal.|She's very sociable.|R:English "social".
a|speciaal||special|Een speciale aanbieding.|A special offer.|R:English "special".
a|spannend||exciting; tense|Wat een spannende film!|What an exciting film!|R:From spannen (to tighten): tense, gripping.
a|stevig||firm; sturdy|Stevige schoenen.|Sturdy shoes.|T:stevig is steady and strong.
a|stout||naughty|Wat ben je stout!|You're so naughty!|R:English "stout" once meant bold.
a|streng||strict|Mijn vader is streng.|My father is strict.|R:German "streng".
a|technisch||technical|Een technisch probleem.|A technical problem.|R:English "technical".
a|traag||slow|Het internet is traag.|The internet is slow.|T:The opposite of snel (fast).
a|trouw||loyal; faithful|Een trouwe vriend.|A loyal friend.|R:English "true", as in "a true friend".
a|uniek||unique|Een unieke kans.|A unique opportunity.|R:English "unique".
a|verkeerd||wrong|Je hebt het verkeerde nummer.|You've got the wrong number.|R:ver + keren (to turn): turned the wrong way.
a|vochtig||damp; moist|De muur is vochtig.|The wall is damp.|R:German "feucht".
a|wild||wild|Wilde dieren.|Wild animals.|R:The same as English "wild".
s|alsof||as if|Hij doet alsof hij slaapt.|He's pretending to be asleep.|R:als (as) + of (if).
s|dankzij||thanks to|Dankzij jou is het gelukt.|Thanks to you, it worked.|R:dank (thanks) + zij.
s|doordat||because; due to the fact that|Doordat de trein laat was, miste ik de les.|Because the train was late, I missed the class.|R:door (through) + dat (that).
s|immers||after all|Hij weet het, hij was er immers bij.|He knows, he was there after all.|T:immers = after all: it's obvious, remember?
s|inmiddels||by now; meanwhile|Inmiddels woon ik hier drie jaar.|By now I've lived here three years.|R:in + middel (middle): in the meantime.
s|intussen||meanwhile|Intussen kookt het water.|Meanwhile the water is boiling.|R:in + tussen (between).
s|kortom||in short|Kortom: het was een goede dag.|In short: it was a good day.|R:kort (short) + om.
s|daarnaast||besides; in addition|Daarnaast werk ik in een café.|Besides that, I work in a café.|R:daar (there) + naast (next to).
s|bijvoorbeeld||for example|Ik eet veel fruit, bijvoorbeeld appels.|I eat a lot of fruit, for example apples.|R:bij + voorbeeld (example).
s|eventueel||possibly; if needed|Eventueel kan ik morgen komen.|If need be, I can come tomorrow.|T:Not "eventually": it means possibly, if needed.
s|nauwelijks||hardly|Ik heb nauwelijks geslapen.|I hardly slept.|R:From nauw (narrow, tight).
s|overigens||by the way; incidentally|Overigens, ik ben morgen vrij.|By the way, I'm off tomorrow.|R:From overig (remaining).
s|sowieso||anyway; in any case|Ik kom sowieso.|I'm coming anyway.|R:German "sowieso".
s|trouwens||by the way|Trouwens, heb je mijn sleutels gezien?|By the way, have you seen my keys?|T:Use trouwens to change the subject, like "by the way".
s|verder||further; apart from that|Verder gaat alles goed.|Apart from that, everything's fine.|R:English "further".
s|zogenaamd||so-called; supposedly|Hij was zogenaamd ziek.|He was supposedly ill.|R:zo (so) + genaamd (named).
s|achteraf||afterwards; in hindsight|Achteraf was het een goed idee.|In hindsight it was a good idea.|R:achter (after) + af.
s|vooraf||beforehand|Betaal vooraf.|Pay in advance.|R:voor (before) + af.
s|onderweg||on the way|Ik ben onderweg.|I'm on my way.|R:onder + weg (way).
s|elkaar||each other|We zien elkaar morgen.|We'll see each other tomorrow.|R:elk (each) + ander (other).
s|allebei||both|We willen allebei thee.|We both want tea.|R:al (all) + bei (both).
s|allemaal||all; everyone|Jullie zijn allemaal welkom.|You're all welcome.|R:al (all) + maal (time).
p|schoonmoeder|de|mother-in-law|Mijn schoonmoeder komt eten.|My mother-in-law is coming to dinner.|R:schoon- means in-law here.
p|schoonvader|de|father-in-law|Mijn schoonvader is gepensioneerd.|My father-in-law is retired.|R:schoon- means in-law here.
p|zwager|de|brother-in-law|Mijn zwager woont in Utrecht.|My brother-in-law lives in Utrecht.|R:German "Schwager".
p|schoonzus|de|sister-in-law|Mijn schoonzus is lerares.|My sister-in-law is a teacher.|R:schoon- (in-law) + zus (sister).
p|tweeling|de|twins|Ze hebben een tweeling.|They have twins.|R:From twee (two).
p|weduwe|de|widow|Ze is al tien jaar weduwe.|She's been a widow for ten years.|R:English "widow".
p|vrijgezel|de|single person; bachelor|Hij is nog vrijgezel.|He's still single.|R:vrij (free) + gezel (companion).
p|echtgenoot|de|husband; spouse|Haar echtgenoot werkt in het ziekenhuis.|Her husband works at the hospital.|R:echt (marriage) + genoot (companion).
p|echtgenote|de|wife|Mag ik u voorstellen aan mijn echtgenote?|May I introduce my wife?|R:echt (marriage) + genote (companion).
p|stiefvader|de|stepfather|Mijn stiefvader is aardig.|My stepfather is kind.|R:English "stepfather".
p|pleegkind|het|foster child|Ze hebben twee pleegkinderen.|They have two foster children.|R:plegen (to look after) + kind (child).
k|heimwee|het|homesickness|Ik heb soms heimwee.|I'm sometimes homesick.|R:heim (home) + wee (woe).
k|spijt|de|regret|Ik heb er spijt van.|I regret it.|R:As in "het spijt me" (I'm sorry).
k|schaamte|de|shame|Hij werd rood van schaamte.|He went red with shame.|R:English "shame".
k|haat|de|hatred|Liefde en haat.|Love and hate.|R:English "hate".
t|Duitsland||Germany|We rijden naar Duitsland.|We're driving to Germany.|R:Duits (German) + land.
t|België||Belgium|Antwerpen ligt in België.|Antwerp is in Belgium.|R:Like English "Belgium".
t|Frankrijk||France|In de zomer gaan we naar Frankrijk.|In summer we're going to France.|R:Frank + rijk (realm): the realm of the Franks.
t|Engeland||England|Hij studeert in Engeland.|He studies in England.|R:English "England".
t|Spanje||Spain|In Spanje is het warm.|It's warm in Spain.|R:English "Spain".
t|Italië||Italy|Pizza komt uit Italië.|Pizza comes from Italy.|R:English "Italy".
t|Europa||Europe|Nederland ligt in Europa.|The Netherlands is in Europe.|R:English "Europe".
t|Duits||German (language)|Spreek je Duits?|Do you speak German?|R:Related to English "Dutch", which first meant German.
t|Frans||French (language)|Ik leer Frans.|I'm learning French.|R:From the Franks, like English "French".
t|Engels||English (language)|Ze spreekt goed Engels.|She speaks good English.|R:English "English".
t|Spaans||Spanish (language)|Spaans is een mooie taal.|Spanish is a beautiful language.|R:English "Spanish".
t|Chinees||Chinese (language)|Mijn moedertaal is Chinees.|My mother tongue is Chinese.|R:English "Chinese".
t|Nederlands||Dutch (language)|Ik spreek een beetje Nederlands.|I speak a little Dutch.|R:neder (low) + land: the Low Countries.
q|gebouw|het|building|Het gebouw is heel oud.|The building is very old.|R:From bouwen (to build).
q|toren|de|tower|De toren van de kerk is hoog.|The church tower is tall.|R:English "tower".
q|kasteel|het|castle|We bezoeken een kasteel.|We're visiting a castle.|R:English "castle".
q|monument|het|monument|Dit huis is een monument.|This house is a listed building.|R:English "monument".
q|speeltuin|de|playground|De kinderen spelen in de speeltuin.|The children are playing in the playground.|R:spelen (to play) + tuin (garden).
q|begraafplaats|de|cemetery|Mijn opa ligt op deze begraafplaats.|My grandpa is buried in this cemetery.|R:begraven (to bury) + plaats (place).
q|parkeergarage|de|multi-storey car park|Ik parkeer in de parkeergarage.|I park in the car park.|R:parkeren (to park) + garage.
q|tunnel|de|tunnel|De trein rijdt door een tunnel.|The train goes through a tunnel.|R:The same as English "tunnel".
q|bankje|het|bench|We zitten op een bankje in het park.|We're sitting on a bench in the park.|R:From bank (bench) + -je.
q|fontein|de|fountain|Op het plein staat een fontein.|There's a fountain in the square.|R:English "fountain".
q|standbeeld|het|statue|Een standbeeld van een schilder.|A statue of a painter.|R:staand (standing) + beeld (image).
o|fluiten||to whistle|Hij fluit een liedje.|He's whistling a song.|R:English "flute".
o|fotograferen||to take photos|Ik fotografeer graag.|I like taking photos.|R:English "photograph".
o|kamperen||to camp|We gaan kamperen in Frankrijk.|We're going camping in France.|R:English "camp".
o|vissen||to fish|Mijn opa gaat vissen.|My grandpa goes fishing.|R:English "fish".
o|schaatsen||to ice-skate|In de winter schaatsen we op de sloot.|In winter we skate on the ditch.|R:English "skate" comes from Dutch schaats.
o|skiën||to ski|We gaan skiën in Oostenrijk.|We're going skiing in Austria.|R:English "ski".
o|hardlopen||to run; jog|Ik ga elke ochtend hardlopen.|I go running every morning.|R:hard (fast) + lopen (to run, walk).
o|surfen||to surf|Op het strand kun je surfen.|You can surf at the beach.|R:English "surf".
i|aanleiding|de|reason; occasion|Wat was de aanleiding voor de ruzie?|What was the reason for the argument?|R:aan + leiden (to lead): what leads to something.
i|aanraden||to recommend; to advise|Ik kan je dit boek aanraden.|I can recommend this book to you.|R:aan + raden (to advise), English "read" once meant advise. It splits: ik raad het je aan.
i|aarzelen||to hesitate|Je hoeft niet te aarzelen, vraag het gewoon.|You don't have to hesitate, just ask.|T:You often hear: aarzel niet om te bellen = don't hesitate to call.
i|afwijzen||to reject; to turn down|Ze gaan zijn voorstel afwijzen.|They are going to reject his proposal.|R:af (away) + wijzen (to point): to point away. It splits: ik wijs het af.
i|beïnvloeden||to influence|Het weer kan je humeur beïnvloeden.|The weather can influence your mood.|R:be- + invloed (influence). The dots on ï show that a new syllable starts.
i|belang|het|importance; interest|Het belang van slaap is groot.|The importance of sleep is great.|R:The noun inside belangrijk (important).
i|belangstelling|de|interest|Er is veel belangstelling voor de cursus.|There is a lot of interest in the course.|R:belang (importance) + stellen (to put): putting importance on something.
i|belofte|de|promise|Hij houdt zich aan zijn belofte.|He keeps his promise.|R:From beloven (to promise).
i|beperken||to limit|We moeten de kosten beperken.|We have to limit the costs.|R:From perk (a small enclosed piece of ground, a flower bed): to keep inside the fence.
i|beperkt||limited|Er is een beperkt aantal plaatsen.|There is a limited number of places.|R:From beperken (to limit).
i|besef|het|awareness; realisation|Het besef kwam pas later.|The realisation only came later.|T:Geen besef van tijd = no sense of time.
i|beseffen||to realise|Ik begin te beseffen hoe moeilijk het is.|I'm starting to realise how difficult it is.|T:Same family as het besef. Zich realiseren means the same.
i|betrouwbaar||reliable; trustworthy|Zij is een betrouwbaar persoon.|She is a reliable person.|R:From trouw (faithful, true) + -baar (-able).
i|bezwaar|het|objection|Hebt u bezwaar tegen een foto?|Do you have any objection to a photo?|R:From zwaar (heavy): something that weighs against it.
i|blijkbaar||apparently|Blijkbaar is de winkel dicht.|Apparently the shop is closed.|R:From blijken (to turn out) + -baar.
i|blijken||to turn out; to prove|Het kan een vergissing blijken.|It may turn out to be a mistake.|T:Het blijkt dat… = it turns out that…
i|doorzetten||to persevere; to keep going|Je moet even doorzetten, je bent er bijna.|You have to keep going, you're almost there.|R:door (through) + zetten (to put). It splits: ze zet door.
i|ervaren||to experience|Veel mensen ervaren stress op het werk.|Many people experience stress at work.|T:As an adjective it means experienced: een ervaren docent.
i|gebrek|het|lack; shortage|Er is een gebrek aan woningen.|There is a shortage of homes.|R:From breken (to break): what is broken or missing.
i|gedrag|het|behaviour|Zijn gedrag is veranderd.|His behaviour has changed.|R:From zich gedragen (to behave), from dragen (to carry): how you carry yourself.
i|gelegenheid|de|opportunity; occasion|Ik had geen gelegenheid om te bellen.|I had no opportunity to call.|T:Bij deze gelegenheid = on this occasion.
i|gevoelig||sensitive|Mijn huid is gevoelig voor de zon.|My skin is sensitive to the sun.|R:From gevoel (feeling), English "feel".
i|gunstig||favourable|Het weer is gunstig voor een wandeling.|The weather is favourable for a walk.|R:From gunst (favour), German "günstig".
i|haalbaar||feasible; achievable|Is dat plan wel haalbaar?|Is that plan really feasible?|R:From halen (to get, reach) + -baar (-able): reachable.
i|indruk|de|impression|Ze maakte een goede indruk.|She made a good impression.|R:in + druk (pressure): pressed in, just like Latin "im-pression".
i|inspanning|de|effort|Het kostte veel inspanning.|It took a lot of effort.|R:From inspannen (to exert), from spannen (to tighten).
i|invloed|de|influence|Muziek heeft veel invloed op mij.|Music has a lot of influence on me.|R:in + vloed (flow): flowing in, just like Latin "in-fluence".
i|inzicht|het|insight; understanding|Dit boek gaf mij nieuw inzicht.|This book gave me new insight.|R:in + zicht (sight), like English "insight".
i|kenmerk|het|characteristic; feature|Een lange nek is een kenmerk van de giraf.|A long neck is a characteristic of the giraffe.|R:kennen (to know) + merk (mark): the mark you know it by.
i|kritiek|de|criticism|Hij kan slecht tegen kritiek.|He doesn't take criticism well.|R:From French "critique", like English "critic".
i|mislukken||to fail|Het plan mag niet mislukken.|The plan must not fail.|R:mis- (wrong) + lukken (to succeed).
i|nadruk|de|emphasis; stress|De nadruk ligt op spreken.|The emphasis is on speaking.|R:na + druk (pressure): extra pressure on something.
i|noodzakelijk||necessary; essential|Een helm is hier noodzakelijk.|A helmet is essential here.|R:From nood (need), English "need". Stronger than nodig.
i|omgaan||to deal (with); to get along|Hoe moet ik met stress omgaan?|How should I deal with stress?|T:Always with met: omgaan met iemand = to associate with someone. It splits: hij gaat ermee om.
i|omgeving|de|surroundings; area|Wij wonen in een groene omgeving.|We live in green surroundings.|R:om (around) + geven (to give): what is around you.
i|omstandigheid|de|circumstance|Door deze omstandigheid kwam ik te laat.|Because of this circumstance I was late.|R:om (around) + staan (to stand), just like Latin "circum-stance".
i|onafhankelijk||independent|Ze wil financieel onafhankelijk zijn.|She wants to be financially independent.|R:on- (not) + afhankelijk (dependent), from hangen (to hang).
i|ondersteunen||to support|We willen onze ouders ondersteunen.|We want to support our parents.|R:onder (under) + steunen (to support, lean).
i|ontbreken||to be missing; to be lacking|Er ontbreken nog twee handtekeningen.|Two signatures are still missing.|R:ont- + breken (to break): to be broken away. Same family as gebrek (lack).
i|ontwikkeling|de|development|De ontwikkeling van het kind gaat snel.|The child's development is going fast.|R:From ontwikkelen: to unwrap, just like "de-velop".
i|opvatting|de|view; opinion|Dat is een ouderwetse opvatting.|That is an old-fashioned view.|R:From opvatten (to take, interpret), from vatten (to grasp).
i|overbodig||unnecessary; superfluous|Deze vergadering is overbodig.|This meeting is unnecessary.|T:Geen overbodige luxe = something you really need.
i|overeenkomst|de|agreement; similarity|We tekenen morgen de overeenkomst.|We're signing the agreement tomorrow.|R:From overeenkomen: over één komen, to come to one.
i|overtuigen||to convince|Je hoeft mij niet te overtuigen.|You don't have to convince me.|R:From getuige (witness): to win over with proof.
i|overwegen||to consider|We overwegen een huis te kopen.|We're considering buying a house.|R:over + wegen (to weigh): to weigh it up.
i|risico|het|risk|Dat risico wil ik niet nemen.|I don't want to take that risk.|R:From Italian "risico", like English "risk".
i|samenvatting|de|summary|Schrijf een korte samenvatting van de tekst.|Write a short summary of the text.|R:samen (together) + vatten (to grasp): to take it all together.
i|schatten||to estimate|Kun je de afstand schatten?|Can you estimate the distance?|T:Schat also means treasure and darling: schatten is to say what it's worth.
i|spanning|de|tension; suspense|De spanning voor het examen is groot.|The tension before the exam is great.|R:From spannen (to tighten), English "span".
i|standpunt|het|point of view; position|Wat is jouw standpunt?|What is your point of view?|R:stand + punt (point): the point where you stand.
i|terecht||justified; rightly|Hun kritiek is terecht.|Their criticism is justified.|T:Also "found again": mijn sleutels zijn terecht.
i|uiteindelijk||eventually; in the end|Uiteindelijk hebben we de trein genomen.|In the end we took the train.|R:uit + eindelijk (finally). False friend: English "eventually" is uiteindelijk, not eventueel (possibly).
i|vaardigheid|de|skill|Luisteren is een belangrijke vaardigheid.|Listening is an important skill.|R:From vaardig (skilled) + -heid.
i|vaststellen||to establish; to determine|De arts kon niets vaststellen.|The doctor couldn't find anything.|R:vast (firm) + stellen (to put). It splits: hij stelt het vast.
i|verantwoordelijk||responsible|Wie is hier verantwoordelijk voor?|Who is responsible for this?|R:From antwoord (answer): the one who has to answer for it.
i|verantwoordelijkheid|de|responsibility|Dat is jouw verantwoordelijkheid.|That is your responsibility.|R:verantwoordelijk (responsible) + -heid.
i|verbazen||to surprise; to amaze|Dat zal niemand verbazen.|That won't surprise anyone.|T:Het verbaast me dat… = it surprises me that…
i|verbetering|de|improvement|Dat is een grote verbetering.|That is a big improvement.|R:From verbeteren, from beter (better).
i|verschillend||different; various|De twee broers zijn heel verschillend.|The two brothers are very different.|R:From verschillen (to differ).
i|vervolgens||then; next|Eerst wassen we de groente, vervolgens snijden we hem.|First we wash the vegetables, then we cut them.|R:From volgen (to follow): what follows.
i|verwachting|de|expectation|De film was beter dan mijn verwachting.|The film was better than my expectation.|R:From verwachten (to expect). In verwachting = pregnant.
i|voldoende||enough; sufficient|Heb je voldoende tijd?|Do you have enough time?|R:From voldoen (to satisfy). At school, een voldoende is a pass mark.
i|voorkeur|de|preference|Ik heb geen voorkeur.|I have no preference.|R:voor (before) + keur (choice), related to kiezen (to choose).
i|voorzichtig||careful; cautious|Wees voorzichtig, de vloer is glad.|Be careful, the floor is slippery.|R:voor + zicht (sight): looking ahead, like Latin "pro-vident".
i|vooroordeel|het|prejudice|Dat is een vooroordeel.|That is a prejudice.|R:voor (before) + oordeel (judgement), just like Latin "pre-judice".
i|waardering|de|appreciation|Ze kreeg veel waardering voor haar werk.|She received a lot of appreciation for her work.|R:From waarde (value), English "worth".
i|waarschuwing|de|warning|Dit is de laatste waarschuwing.|This is the last warning.|R:From waarschuwen (to warn).
i|zelfvertrouwen|het|self-confidence|Oefenen geeft je zelfvertrouwen.|Practising gives you self-confidence.|R:zelf (self) + vertrouwen (trust).
i|zorgvuldig||careful; thorough|Lees de tekst zorgvuldig.|Read the text carefully.|T:Voorzichtig = careful of danger; zorgvuldig = careful and precise.
j|aandeel|het|share; part|Ons aandeel in de kosten is klein.|Our share of the costs is small.|R:aan + deel (part), English "deal". Also a share in a company.
j|aanpak|de|approach|We hebben een nieuwe aanpak nodig.|We need a new approach.|R:From aanpakken (to tackle, take hold of).
j|aansluiten||to connect; to join|Kun jij de printer aansluiten?|Can you connect the printer?|R:aan + sluiten (to close): to close up to something. It splits: ik sluit hem aan.
j|aanwezig||present|Iedereen was aanwezig bij de vergadering.|Everyone was present at the meeting.|R:aan + wezen, an old form of zijn (to be): being there.
j|afwezig||absent|Hij was gisteren afwezig.|He was absent yesterday.|R:af (away) + wezen (to be), like Latin "ab-sent".
j|bedreigen||to threaten|Droogte kan de natuur bedreigen.|Drought can threaten nature.|R:be- + dreigen (to threaten).
j|belastingaangifte|de|tax return|Ik moet mijn belastingaangifte nog doen.|I still have to do my tax return.|R:belasting (tax) + aangifte (declaration).
j|bereikbaar||reachable; available|Ik ben morgen telefonisch bereikbaar.|I can be reached by phone tomorrow.|R:From bereiken (to reach) + -baar (-able).
j|bestrijden||to fight; to combat|De overheid wil armoede bestrijden.|The government wants to combat poverty.|R:be- + strijden (to fight), from strijd (struggle).
j|bijsluiter|de|package leaflet (medicine)|Lees eerst de bijsluiter.|Read the package leaflet first.|R:bij + sluiten (to enclose): what is enclosed with it.
j|bijwerking|de|side effect|Hoofdpijn is een bekende bijwerking.|Headache is a known side effect.|R:bij (beside) + werking (effect).
j|concurrentie|de|competition (business)|De concurrentie is hier groot.|The competition is strong here.|R:From Latin "concurrere" (to run together), like English "concur".
j|doelgroep|de|target group|Jongeren zijn onze doelgroep.|Young people are our target group.|R:doel (goal, target) + groep (group).
j|eisen||to demand|De buren eisen een oplossing.|The neighbours demand a solution.|R:From eis (demand, requirement).
j|gelden||to apply; to be valid|Deze regels gelden voor iedereen.|These rules apply to everyone.|R:Related to geldig (valid) and geld (money), English "yield".
j|gemeenschap|de|community|De buurt is een hechte gemeenschap.|The neighbourhood is a close community.|R:gemeen (common) + -schap (-ship).
j|handhaven||to maintain; to enforce|De politie moet de regels handhaven.|The police have to enforce the rules.|T:Think of holding on to it by hand: hand is in the word.
j|hypotheek|de|mortgage|We betalen elke maand onze hypotheek.|We pay our mortgage every month.|R:From Greek "hypotheke" (pledge).
j|ingreep|de|operation; procedure|De ingreep duurt een half uur.|The procedure takes half an hour.|R:From ingrijpen (to intervene), from grijpen (to grab), English "grip".
j|invoeren||to introduce; to enter (data)|De gemeente gaat nieuwe regels invoeren.|The council is going to introduce new rules.|R:in + voeren (to lead, bring): to bring in. It splits: ze voert het in.
j|klus|de|job; chore|Dit is een lastige klus.|This is a tricky job.|T:A practical job around the house. Klussen = to do odd jobs.
j|leverancier|de|supplier|Onze leverancier komt uit Duitsland.|Our supplier is from Germany.|R:From leveren (to deliver).
j|levering|de|delivery|De levering is gratis.|Delivery is free.|R:From leveren (to deliver), English "deliver".
j|maatregel|de|measure|Dit is een tijdelijke maatregel.|This is a temporary measure.|R:maat (measure) + regel (rule).
j|mantelzorg|de|informal care (for family)|Zij geeft mantelzorg aan haar moeder.|She provides care for her mother.|R:mantel (cloak) + zorg (care): care that wraps around you like a cloak.
j|middel|het|means; remedy|Is er een middel tegen hoofdpijn?|Is there a remedy for headaches?|R:Related to English "middle": what stands between you and your goal.
j|offerte|de|quote; estimate|Kunt u mij een offerte sturen?|Could you send me a quote?|R:From French "offerte" (offer).
j|opbouwen||to build up|Je moet je conditie langzaam opbouwen.|You have to build up your fitness slowly.|R:op (up) + bouwen (to build).
j|opgroeien||to grow up|Kinderen moeten veilig kunnen opgroeien.|Children must be able to grow up safely.|R:op (up) + groeien (to grow). It splits: ik groeide op in Delft.
j|opleveren||to yield; to deliver|Wat kan dat ons opleveren?|What can that bring us?|R:op + leveren (to deliver). It splits: het levert veel op.
j|oppervlakte|de|surface; area|De oppervlakte van de tuin is honderd vierkante meter.|The area of the garden is a hundred square metres.|R:opper (upper) + vlakte (flat land).
j|opvoeding|de|upbringing|Zij kreeg een strenge opvoeding.|She had a strict upbringing.|R:From opvoeden (to raise), op (up) + voeden (to feed).
j|plaatsvinden||to take place|Het feest zal buiten plaatsvinden.|The party will take place outside.|R:plaats (place) + vinden (to find). It splits: het vindt morgen plaats.
j|samenwerken||to work together|In dit team moet je goed samenwerken.|In this team you have to work together well.|R:samen (together) + werken (to work). It splits: we werken samen.
j|samenwerking|de|cooperation|Bedankt voor de prettige samenwerking.|Thank you for the pleasant cooperation.|R:From samenwerken: together + work, like Latin "co-operation".
j|stimuleren||to encourage; to stimulate|De school wil lezen stimuleren.|The school wants to encourage reading.|R:From Latin "stimulare", like English "stimulate".
j|streven||to strive; to aim|We streven naar een betere service.|We strive for a better service.|R:English "strive" is related. Always with naar.
j|toename|de|increase|Er is een toename van het verkeer.|There is an increase in traffic.|R:From toenemen (to increase): to take on more. Opposite: afname.
j|toepassen||to apply (a rule, method)|We kunnen deze methode hier toepassen.|We can apply this method here.|R:toe (to) + passen (to fit). It splits: ik pas de regel toe.
j|toestand|de|condition; situation|De toestand van de patiënt is stabiel.|The patient's condition is stable.|R:toe + stand: how things stand.
j|uitbreiden||to expand; to extend|Het bedrijf wil in China uitbreiden.|The company wants to expand in China.|R:uit (out) + breiden, from breed (broad), English "broaden".
j|veiligheid|de|safety|De veiligheid van de kinderen gaat voor.|The safety of the children comes first.|R:veilig (safe) + -heid.
j|vergoeden||to reimburse; to refund|De verzekering zal de kosten vergoeden.|The insurance will reimburse the costs.|R:From goed (good): to make good.
j|vergoeding|de|compensation; allowance|Je krijgt een vergoeding voor de reis.|You get an allowance for the journey.|R:From vergoeden (to reimburse): making good.
j|verplichten||to oblige; to require|Ze kunnen je niet verplichten.|They can't oblige you.|R:From plicht (duty).
j|verwaarlozen||to neglect|Je mag je gezondheid niet verwaarlozen.|You mustn't neglect your health.|R:From an old word waarloos (careless): "waar" is the "ware" in English "beware".
j|verwijzen||to refer|De huisarts kan je naar een specialist verwijzen.|The GP can refer you to a specialist.|R:ver- + wijzen (to point): to point you further.
j|verwijzing|de|referral|Voor het ziekenhuis heb je een verwijzing nodig.|For the hospital you need a referral.|R:From verwijzen (to refer).
j|voldoen||to meet; to satisfy (requirements)|Het huis moet aan de eisen voldoen.|The house has to meet the requirements.|R:vol (full) + doen (to do): to do in full, like English "fulfil". With aan.
j|voorbereiding|de|preparation|Een goede voorbereiding is het halve werk.|Good preparation is half the work.|R:From voorbereiden: voor (before) + bereiden (to make ready), English "ready".
j|voorraad|de|stock; supply|Dit model is niet op voorraad.|This model isn't in stock.|R:German "Vorrat". Op voorraad = in stock.
j|waarnemen||to observe; to stand in for|Een collega gaat mijn taken waarnemen.|A colleague is going to take over my tasks.|T:Two meanings: to perceive, and to stand in for someone (een waarnemend huisarts).
j|weerstand|de|resistance|Er is veel weerstand tegen het plan.|There is a lot of resistance to the plan.|R:weer (against) + stand: standing against, like English "withstand".
j|wetenschap|de|science|De wetenschap zoekt naar een antwoord.|Science is looking for an answer.|R:weten (to know) + -schap, just like Latin "scientia" from "to know".`;
/* Plural forms of nouns (alternatives split by ;). Nouns not listed are rarely used in the plural. */
window.PLURALS = Object.fromEntries(`meneer:meneren mevrouw:mevrouwen naam:namen vriend:vrienden vriendin:vriendinnen dag:dagen week:weken maand:maanden jaar:jaren uur:uren minuut:minuten maandag:maandagen woensdag:woensdagen zaterdag:zaterdagen zondag:zondagen klok:klokken brood:broden kaas:kazen koffie:koffies bier:bieren wijn:wijnen appel:appels;appelen peer:peren banaan:bananen aardappel:aardappels;aardappelen groente:groenten;groentes vis:vissen kip:kippen ei:eieren soep:soepen taart:taarten koekje:koekjes lunch:lunches fles:flessen glas:glazen bord:borden mes:messen vork:vorken lepel:lepels huis:huizen kamer:kamers keuken:keukens badkamer:badkamers slaapkamer:slaapkamers deur:deuren raam:ramen muur:muren vloer:vloeren dak:daken tafel:tafels stoel:stoelen bed:bedden bank:banken kast:kasten lamp:lampen sleutel:sleutels trap:trappen tuin:tuinen spiegel:spiegels douche:douches wc:wc's koelkast:koelkasten buurman:buren straat:straten man:mannen vrouw:vrouwen kind:kinderen jongen:jongens meisje:meisjes vader:vaders moeder:moeders broer:broers zus:zussen opa:opa's oma:oma's zoon:zonen;zoons dochter:dochters oom:ooms tante:tantes baby:baby's mens:mensen collega:collega's familie:families gezin:gezinnen leeftijd:leeftijden hoofd:hoofden oog:ogen oor:oren neus:neuzen mond:monden tand:tanden hand:handen arm:armen been:benen voet:voeten hart:harten buik:buiken rug:ruggen ziekenhuis:ziekenhuizen dokter:dokters huisarts:huisartsen apotheek:apotheken fiets:fietsen trein:treinen bus:bussen auto:auto's vliegtuig:vliegtuigen station:stations kaartje:kaartjes stad:steden dorp:dorpen land:landen weg:wegen kaart:kaarten hotel:hotels winkel:winkels markt:markten museum:musea;museums strand:stranden zee:zeeën reis:reizen vakantie:vakanties koffer:koffers paspoort:paspoorten baan:banen kantoor:kantoren school:scholen les:lessen leraar:leraren student:studenten boek:boeken pen:pennen computer:computers vergadering:vergaderingen taal:talen woord:woorden zin:zinnen vraag:vragen antwoord:antwoorden universiteit:universiteiten examen:examens pauze:pauzes baas:bazen afspraak:afspraken wolk:wolken boom:bomen bloem:bloemen dier:dieren hond:honden kat:katten vogel:vogels paard:paarden koe:koeien seizoen:seizoenen zomer:zomers winter:winters jas:jassen broek:broeken trui:truien shirt:shirts jurk:jurken schoen:schoenen sok:sokken tas:tassen maat:maten prijs:prijzen kassa:kassa's aanbieding:aanbiedingen supermarkt:supermarkten bon:bonnen gevoel:gevoelens glimlach:glimlachen hobby:hobby's sport:sporten film:films lied:liederen;liedjes park:parken feest:feesten verjaardag:verjaardagen cadeau:cadeaus spel:spellen;spelletjes weekend:weekenden;weekends foto:foto's bioscoop:bioscopen concert:concerten adres:adressen brief:brieven pakket:pakketten bibliotheek:bibliotheken noodgeval:noodgevallen plein:pleinen brug:bruggen gracht:grachten kerk:kerken haven:havens fietspad:fietspaden stoplicht:stoplichten hoek:hoeken bakker:bakkers restaurant:restaurants café:cafés rekening:rekeningen verzekering:verzekeringen formulier:formulieren gemeente:gemeenten;gemeentes dinsdag:dinsdagen donderdag:donderdagen vrijdag:vrijdagen ochtend:ochtenden middag:middagen avond:avonden nacht:nachten kwartier:kwartieren seconde:seconden;secondes tomaat:tomaten ui:uien wortel:wortels;wortelen komkommer:komkommers paprika:paprika's champignon:champignons sinaasappel:sinaasappels;sinaasappelen aardbei:aardbeien druif:druiven citroen:citroenen saus:sauzen stroopwafel:stroopwafels broodje:broodjes maaltijd:maaltijden recept:recepten pan:pannen oven:ovens magnetron:magnetrons kopje:kopjes ober:obers menu:menu's fooi:fooien smaak:smaken verdieping:verdiepingen zolder:zolders kelder:kelders gang:gangen woonkamer:woonkamers balkon:balkons gordijn:gordijnen kussen:kussens deken:dekens handdoek:handdoeken tandenborstel:tandenborstels wasmachine:wasmachines stofzuiger:stofzuigers huisbaas:huisbazen buurvrouw:buurvrouwen deurbel:deurbellen brievenbus:brievenbussen stopcontact:stopcontacten licht:lichten kraan:kranen vaatwasser:vaatwassers prullenbak:prullenbakken plant:planten schilderij:schilderijen wekker:wekkers medicijn:medicijnen pil:pillen tandarts:tandartsen wond:wonden lichaam:lichamen nek:nekken schouder:schouders knie:knieën vinger:vingers teen:tenen maag:magen ongeluk:ongelukken ambulance:ambulances verpleegkundige:verpleegkundigen patiënt:patiënten allergie:allergieën salaris:salarissen belasting:belastingen contract:contracten sollicitatie:sollicitaties ervaring:ervaringen klant:klanten bedrijf:bedrijven fabriek:fabrieken manager:managers afdeling:afdelingen taak:taken project:projecten deadline:deadlines e-mail:e-mails bericht:berichten telefoon:telefoons korting:kortingen bankrekening:bankrekeningen pinpas:pinpassen munt:munten briefje:briefjes schuld:schulden laptop:laptops wachtwoord:wachtwoorden scherm:schermen toetsenbord:toetsenborden kleinkind:kleinkinderen neef:neven nicht:nichten partner:partners volwassene:volwassenen tiener:tieners buitenlander:buitenlanders Nederlander:Nederlanders gast:gasten kennis:kennissen gesprek:gesprekken ruzie:ruzies bruiloft:bruiloften begrafenis:begrafenissen perron:perrons spoor:sporen OV-chipkaart:OV-chipkaarten retourtje:retourtjes tram:trams metro:metro's boot:boten taxi:taxi's vliegveld:vliegvelden grens:grenzen rijbewijs:rijbewijzen toerist:toeristen file:files bezienswaardigheid:bezienswaardigheden plattegrond:plattegronden cursus:cursussen opleiding:opleidingen diploma:diploma's cijfer:cijfers toets:toetsen oefening:oefeningen voorbeeld:voorbeelden betekenis:betekenissen uitspraak:uitspraken woordenboek:woordenboeken docent:docenten klas:klassen schrift:schriften krant:kranten regering:regeringen partij:partijen wet:wetten rechter:rechters koning:koningen koningin:koninginnen provincie:provincies burgemeester:burgemeesters oorlog:oorlogen vluchteling:vluchtelingen moskee:moskeeën feestdag:feestdagen vrijwilliger:vrijwilligers demonstratie:demonstraties staking:stakingen bos:bossen veld:velden berg:bergen heuvel:heuvels rivier:rivieren meer:meren kanaal:kanalen dijk:dijken duin:duinen molen:molens polder:polders eiland:eilanden steen:stenen blad:bladeren;bladen tak:takken eend:eenden schaap:schapen varken:varkens konijn:konijnen muis:muizen vlinder:vlinders mug:muggen storm:stormen graad:graden website:websites app:apps account:accounts bestand:bestanden map:mappen oplader:opladers batterij:batterijen camera:camera's keer:keren manier:manieren deel:delen stuk:stukken soort:soorten kant:kanten plaats:plaatsen ding:dingen idee:ideeën probleem:problemen oplossing:oplossingen reden:redenen kans:kansen verschil:verschillen voordeel:voordelen nadeel:nadelen keuze:keuzes;keuzen mening:meningen gewoonte:gewoonten;gewoontes regel:regels plan:plannen doel:doelen resultaat:resultaten groep:groepen leven:levens vriendschap:vriendschappen gevolg:gevolgen voorbeeldzin:voorbeeldzinnen getal:getallen nummer:nummers lijst:lijsten vorm:vormen kleur:kleuren geluid:geluiden geit:geiten beer:beren olifant:olifanten aap:apen slang:slangen spin:spinnen wesp:wespen vlieg:vliegen mier:mieren kikker:kikkers zwaan:zwanen uil:uilen meeuw:meeuwen egel:egels vos:vossen hert:herten wolf:wolven haas:hazen rat:ratten dierentuin:dierentuinen huisdier:huisdieren ster:sterren maan:manen regenboog:regenbogen plas:plassen worst:worsten boon:bonen erwt:erwten bloemkool:bloemkolen kool:kolen kers:kersen pruim:pruimen ananas:ananassen meloen:meloenen perzik:perziken noot:noten pinda:pinda's pannenkoek:pannenkoeken appeltaart:appeltaarten bitterbal:bitterballen kroket:kroketten haring:haringen sap:sappen frisdrank:frisdranken beker:bekers mok:mokken ketel:ketels deksel:deksels servet:servetten rok:rokken overhemd:overhemden hemd:hemden pak:pakken stropdas:stropdassen riem:riemen hoed:hoeden pet:petten muts:mutsen sjaal:sjaals handschoen:handschoenen laars:laarzen pyjama:pyjama's bril:brillen horloge:horloges ketting:kettingen ring:ringen portemonnee:portemonnees paraplu:paraplu's zak:zakken knoop:knopen rits:ritsen paskamer:paskamers kapper:kappers gezicht:gezichten wang:wangen kin:kinnen lip:lippen tong:tongen keel:kelen borst:borsten elleboog:ellebogen pols:polsen duim:duimen nagel:nagels enkel:enkels heup:heupen long:longen bot:botten spier:spieren baard:baarden snor:snorren wenkbrauw:wenkbrauwen pleister:pleisters bureau:bureaus laken:lakens schaar:scharen touw:touwen emmer:emmers bezem:bezems dweil:dweilen vuilniszak:vuilniszakken wastafel:wastafels bad:baden toilet:toiletten gootsteen:gootstenen kookplaat:kookplaten vaas:vazen tapijt:tapijten droger:drogers strijkijzer:strijkijzers kapstok:kapstokken lade:laden vuur:vuren rookmelder:rookmelders buurt:buurten tentoonstelling:tentoonstellingen camping:campings tent:tenten wedstrijd:wedstrijden beroep:beroepen kok:koks politieagent:politieagenten advocaat:advocaten boer:boeren schilder:schilders verkoper:verkopers ingenieur:ingenieurs onderzoeker:onderzoekers schoonmaker:schoonmakers chauffeur:chauffeurs medewerker:medewerkers werkgever:werkgevers werknemer:werknemers rooster:roosters agenda:agenda's potlood:potloden gum:gummen rugzak:rugzakken college:colleges collegezaal:collegezalen scriptie:scripties onderwerp:onderwerpen vak:vakken tentamen:tentamens aantekening:aantekeningen presentatie:presentaties stage:stages beurs:beurzen vertaling:vertalingen kruispunt:kruispunten rotonde:rotondes afslag:afslagen snelweg:snelwegen stoep:stoepen zebrapad:zebrapaden enkeltje:enkeltjes reiziger:reizigers vlucht:vluchten ingang:ingangen uitgang:uitgangen richting:richtingen afstand:afstanden kilometer:kilometers parkeerplaats:parkeerplaatsen tankstation:tankstations postkantoor:postkantoren stadhuis:stadhuizen politiebureau:politiebureaus zwembad:zwembaden sportschool:sportscholen slager:slagers drogist:drogisten winkelcentrum:winkelcentra centrum:centra wijk:wijken loket:loketten balie:balies bewoner:bewoners inwoner:inwoners uitkering:uitkeringen toeslag:toeslagen miljoen:miljoenen eeuw:eeuwen datum:data;datums jaartal:jaartallen moment:momenten ogenblik:ogenblikken verrassing:verrassingen karakter:karakters mogelijkheid:mogelijkheden situatie:situaties verhaal:verhalen geheim:geheimen gedachte:gedachten hoeveelheid:hoeveelheden ruimte:ruimtes;ruimten oorzaak:oorzaken zaak:zaken bedoeling:bedoelingen uitnodiging:uitnodigingen ontmoeting:ontmoetingen afkorting:afkortingen stem:stemmen teken:tekens herinnering:herinneringen beurt:beurten rij:rijen lengte:lengtes gewicht:gewichten uitgave:uitgaven spaarrekening:spaarrekeningen lening:leningen factuur:facturen betaling:betalingen abonnement:abonnementen ondernemer:ondernemers sollicitatiegesprek:sollicitatiegesprekken cv:cv's vacature:vacatures leidinggevende:leidinggevenden team:teams ziekte:ziekten;ziektes operatie:operaties druppel:druppels prik:prikken blessure:blessures kruk:krukken zonsopgang:zonsopgangen zonsondergang:zonsondergangen golf:golven kust:kusten oever:oevers vijver:vijvers sloot:sloten weiland:weilanden tulp:tulpen paddenstoel:paddenstoelen insect:insecten zeehond:zeehonden eekhoorn:eekhoorns televisie:televisies radio:radio's meubel:meubels;meubelen lift:liften voordeur:voordeuren achtertuin:achtertuinen schuur:schuren stekker:stekkers thermostaat:thermostaten winkelwagen:winkelwagens mandje:mandjes tasje:tasjes kassabon:kassabonnen webwinkel:webwinkels bestelling:bestellingen onderdeel:onderdelen voorwaarde:voorwaarden gebruik:gebruiken feit:feiten vergissing:vergissingen poging:pogingen kwestie:kwesties eis:eisen recht:rechten plicht:plichten kruid:kruiden toetje:toetjes voorgerecht:voorgerechten hoofdgerecht:hoofdgerechten gerecht:gerechten portie:porties reisbureau:reisbureaus reservering:reserveringen uitzicht:uitzichten zonnebril:zonnebrillen reisverzekering:reisverzekeringen huurauto:huurauto's veerboot:veerboten fietsenstalling:fietsenstallingen halte:haltes conducteur:conducteurs wegwijzer:wegwijzers printer:printers bijlage:bijlagen;bijlages zoekmachine:zoekmachines link:links telefoonnummer:telefoonnummers leerling:leerlingen basisschool:basisscholen hogeschool:hogescholen bachelor:bachelors master:masters studiepunt:studiepunten lokaal:lokalen kopie:kopieën uitslag:uitslagen herkansing:herkansingen journalist:journalisten minister:ministers premier:premiers kabinet:kabinetten parlement:parlementen gemeenteraad:gemeenteraden misdaad:misdaden dief:dieven inbraak:inbraken getuige:getuigen rechtbank:rechtbanken boete:boetes gevangenis:gevangenissen overstroming:overstromingen protest:protesten meerderheid:meerderheden minderheid:minderheden kalender:kalenders werkdag:werkdagen achtergrond:achtergronden beslissing:beslissingen bezoeker:bezoekers bron:bronnen deelnemer:deelnemers doos:dozen eigenaar:eigenaars;eigenaren geval:gevallen gevaar:gevaren grap:grappen hoogte:hoogtes;hoogten klacht:klachten mededeling:mededelingen methode:methodes;methoden opdracht:opdrachten overzicht:overzichten prestatie:prestaties reactie:reacties slot:sloten stap:stappen tekst:teksten tip:tips uitdaging:uitdagingen verandering:veranderingen vergunning:vergunningen verzoek:verzoeken voorstel:voorstellen waarde:waarden;waardes wens:wensen zorg:zorgen envelop:enveloppen kaars:kaarsen lucifer:lucifers aansteker:aanstekers zaklamp:zaklampen haak:haken spijker:spijkers hamer:hamers schroef:schroeven ladder:ladders borstel:borstels kam:kammen föhn:föhns scheermes:scheermessen schoonmoeder:schoonmoeders schoonvader:schoonvaders zwager:zwagers schoonzus:schoonzussen tweeling:tweelingen weduwe:weduwen;weduwes vrijgezel:vrijgezellen echtgenoot:echtgenoten echtgenote:echtgenotes stiefvader:stiefvaders pleegkind:pleegkinderen gebouw:gebouwen toren:torens kasteel:kastelen monument:monumenten speeltuin:speeltuinen begraafplaats:begraafplaatsen parkeergarage:parkeergarages tunnel:tunnels bankje:bankjes fontein:fonteinen standbeeld:standbeelden aanleiding:aanleidingen belang:belangen belofte:beloften;beloftes bezwaar:bezwaren gebrek:gebreken gelegenheid:gelegenheden indruk:indrukken inspanning:inspanningen invloed:invloeden inzicht:inzichten kenmerk:kenmerken omgeving:omgevingen omstandigheid:omstandigheden ontwikkeling:ontwikkelingen opvatting:opvattingen overeenkomst:overeenkomsten risico:risico's samenvatting:samenvattingen spanning:spanningen standpunt:standpunten vaardigheid:vaardigheden verantwoordelijkheid:verantwoordelijkheden verbetering:verbeteringen verwachting:verwachtingen voorkeur:voorkeuren vooroordeel:vooroordelen waarschuwing:waarschuwingen aandeel:aandelen belastingaangifte:belastingaangiften;belastingaangiftes bijsluiter:bijsluiters bijwerking:bijwerkingen doelgroep:doelgroepen gemeenschap:gemeenschappen hypotheek:hypotheken ingreep:ingrepen klus:klussen leverancier:leveranciers levering:leveringen maatregel:maatregelen middel:middelen offerte:offertes oppervlakte:oppervlakten;oppervlaktes toestand:toestanden vergoeding:vergoedingen verwijzing:verwijzingen voorbereiding:voorbereidingen voorraad:voorraden weerstand:weerstanden wetenschap:wetenschappen`.split(" ").map(x=>x.split(":")));
