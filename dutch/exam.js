/* Exam-style practice for A1 and A2 Dutch. Original practice material written for this app,
   modelled on the parts of the Dutch integration exam (lezen, luisteren, schrijven, spreken, KNM).
   Not official exam questions. a = index of the right option. */
window.EXAM = {
A1: {
read: [
 {title:"Openingstijden", text:"Bibliotheek\nOpeningstijden\nmaandag: gesloten\ndinsdag t/m vrijdag: 10.00 – 18.00 uur\nzaterdag: 10.00 – 16.00 uur\nzondag: gesloten", qs:[
  {q:"Op welke dag is de bibliotheek open tot 16.00 uur?", opts:["maandag","donderdag","zaterdag","zondag"], a:2},
  {q:"Is de bibliotheek op maandag open?", opts:["Ja, de hele dag.","Ja, tot 18.00 uur.","Nee, dan is hij dicht."], a:2, explain:"gesloten = dicht (closed)."}]},
 {title:"Een bericht", text:"Hoi Sanne,\nIk ben ziek. Ik heb koorts en hoofdpijn. Ik kom vandaag niet naar de les. Kun jij het huiswerk voor mij opschrijven?\nGroetjes,\nMira", qs:[
  {q:"Waarom komt Mira niet naar de les?", opts:["Ze is op vakantie.","Ze is ziek.","Ze moet werken."], a:1},
  {q:"Wat vraagt Mira aan Sanne?", opts:["Of Sanne het huiswerk opschrijft.","Of Sanne naar de dokter gaat.","Of Sanne koffie brengt."], a:0}]},
 {title:"Te koop", text:"Te koop: fiets\nZwarte damesfiets, 2 jaar oud. Goed als nieuw.\nPrijs: € 120\nBellen na 18.00 uur.", qs:[
  {q:"Hoe oud is de fiets?", opts:["1 jaar","2 jaar","12 jaar"], a:1},
  {q:"Wanneer kun je bellen?", opts:["'s ochtends","na zes uur 's avonds","de hele dag"], a:1, explain:"18.00 uur = zes uur 's avonds."}]},
 {title:"In de supermarkt", text:"Aanbieding deze week!\nAppels: 1 kilo voor € 1,99\nKaas: 2e stuk halve prijs", qs:[
  {q:"Wat kost een kilo appels?", opts:["€ 1,99","€ 2,99","€ 0,99"], a:0},
  {q:"Welk stuk kaas kost de helft?", opts:["het eerste stuk","het tweede stuk","geen stuk"], a:1, explain:"2e stuk halve prijs = the second piece is half price."}]},
 {title:"Uitnodiging", text:"Uitnodiging\nIk word 30! Kom je naar mijn feest?\nWaar: Oude Gracht 12\nWanneer: zaterdag 14 juni, 20.00 uur\nNeem iets te drinken mee!\nGroeten, Tom", qs:[
  {q:"Waarom geeft Tom een feest?", opts:["Hij gaat verhuizen.","Hij is jarig.","Hij heeft een nieuwe baan."], a:1, explain:"jarig zijn = to have your birthday."},
  {q:"Wat moet je meenemen?", opts:["eten","iets te drinken","een cadeau"], a:1}]}
],
listen: [
 {title:"Bij de bakker", lines:[["Bakker","Goedemorgen, zegt u het maar."],["Klant","Goedemorgen. Twee bruine broden, alstublieft."],["Bakker","Dat is vijf euro."],["Klant","Kan ik pinnen?"],["Bakker","Ja, natuurlijk."]], qs:[
  {q:"Wat koopt de klant?", opts:["twee witte broden","twee bruine broden","één bruin brood"], a:1},
  {q:"Hoe betaalt de klant?", opts:["contant","met de pinpas","niet"], a:1}]},
 {title:"Aan de telefoon", lines:[["Man","Met Jansen."],["Ahmed","Hallo, met Ahmed. Ik kom vanavond wat later, om half acht."],["Man","Oké, geen probleem. Tot straks!"]], qs:[
  {q:"Hoe laat komt Ahmed?", opts:["om zeven uur","om half acht","om half negen"], a:1, explain:"Half acht = half an hour before eight = 7:30. Dutch counts toward the next hour."}]},
 {title:"Op het station", lines:[["Omroeper","De trein naar Rotterdam van tien uur vijftien vertrekt vandaag van spoor vijf."]], qs:[
  {q:"Van welk spoor vertrekt de trein?", opts:["spoor 3","spoor 5","spoor 15"], a:1},
  {q:"Waar gaat de trein naartoe?", opts:["Amsterdam","Rotterdam","Den Haag"], a:1}]},
 {title:"Bij de huisarts", lines:[["Assistente","Huisartsenpraktijk De Linde, goedemorgen."],["Vrouw","Goedemorgen, ik wil graag een afspraak maken. Ik heb keelpijn."],["Assistente","Kunt u morgen om negen uur?"],["Vrouw","Ja, dat is goed."]], qs:[
  {q:"Waarom belt de vrouw?", opts:["Ze heeft keelpijn.","Ze heeft buikpijn.","Ze wil een recept."], a:0},
  {q:"Wanneer is de afspraak?", opts:["vandaag om negen uur","morgen om negen uur","morgen om tien uur"], a:1}]},
 {title:"Het weer", lines:[["Radio","En dan het weer. Morgen is het koud en het regent de hele dag. Neem een paraplu mee!"]], qs:[
  {q:"Hoe is het weer morgen?", opts:["zonnig en warm","koud en nat","droog en koud"], a:1}]}
],
write: [
 {kind:"form", title:"Formulier sportschool", prompt:"Je wilt lid worden van een sportschool. Vul het formulier in.", fields:["Voornaam","Achternaam","Geboortedatum","Adres","Telefoonnummer","E-mailadres"], model:"Voornaam: Mei\nAchternaam: Lin\nGeboortedatum: 12-03-1995\nAdres: Kerkstraat 8, 2611 AB Delft\nTelefoonnummer: 06-12345678\nE-mailadres: mei.lin@voorbeeld.nl"},
 {kind:"msg", title:"Bericht aan je docent", prompt:"Je kunt morgen niet naar de les. Schrijf een kort bericht aan je docent, Anna.", checklist:["Schrijf dat je niet komt.","Schrijf waarom niet.","Begin en eindig met een groet."], minWords:15, model:"Beste Anna,\nMorgen kom ik niet naar de les. Ik ben ziek, ik heb koorts.\nMet vriendelijke groet,\nMei"},
 {kind:"msg", title:"Kaartje voor een vriend", prompt:"Je vriend Daan is morgen jarig. Schrijf een kaartje.", checklist:["Feliciteer Daan.","Schrijf dat je naar zijn feest komt.","Eindig met een groet."], minWords:12, model:"Hoi Daan,\nGefeliciteerd met je verjaardag! Ik kom morgen naar je feest. Tot morgen!\nGroetjes,\nMei"}
],
speak: [
 {q:"Hoe heet u?", model:"Ik heet Mei Lin."},
 {q:"Waar komt u vandaan?", model:"Ik kom uit China."},
 {q:"Waar woont u?", model:"Ik woon in Delft."},
 {q:"Wat doet u in uw vrije tijd?", model:"Ik lees graag en ik fiets veel."},
 {q:"Hoe gaat u naar uw werk of school?", model:"Ik ga met de fiets naar mijn werk."},
 {q:"Wat eet u graag?", model:"Ik eet graag rijst met groente."},
 {q:"Wie hoort er bij uw familie?", model:"Mijn ouders en mijn broer. Ze wonen in China."}
]},
A2: {
read: [
 {title:"Brief van de gemeente", text:"Gemeente Lindestad\n\nBeste mevrouw Chen,\n\nU woont sinds kort in onze gemeente. Welkom! U moet zich nog inschrijven bij de gemeente. Maak hiervoor een afspraak via onze website. Neem uw paspoort en uw huurcontract mee naar de afspraak.\n\nMet vriendelijke groet,\nGemeente Lindestad", qs:[
  {q:"Wat moet mevrouw Chen doen?", opts:["Een nieuw huis zoeken.","Zich inschrijven bij de gemeente.","Een paspoort aanvragen."], a:1},
  {q:"Wat moet ze meenemen naar de afspraak?", opts:["Haar paspoort en huurcontract.","Een foto en haar pinpas.","Niets."], a:0}]},
 {title:"E-mail van het werk", text:"Beste collega's,\n\nVolgende week dinsdag is er geen vergadering, want de manager is op vakantie. De vergadering is nu op donderdag om 14.00 uur in kamer 3. Willen jullie je ideeën voor het nieuwe project meenemen?\n\nGroet,\nKarin", qs:[
  {q:"Waarom is er dinsdag geen vergadering?", opts:["De kamer is bezet.","De manager is op vakantie.","Karin is ziek."], a:1},
  {q:"Wanneer is de vergadering nu?", opts:["dinsdag om 14.00 uur","donderdag om 14.00 uur","donderdag om 10.00 uur"], a:1},
  {q:"Wat moeten de collega's meenemen?", opts:["hun laptop","ideeën voor het project","koffie"], a:1}]},
 {title:"Bericht voor bewoners", text:"Bericht voor alle bewoners\n\nOp woensdag 8 mei wordt er gewerkt aan de waterleiding. Tussen 9.00 en 13.00 uur is er geen water. Wij raden u aan om van tevoren wat water in flessen te bewaren. Excuses voor het ongemak.\n\nWoningcorporatie Thuis", qs:[
  {q:"Wat is er op 8 mei aan de hand?", opts:["Er is geen stroom.","Er is een paar uur geen water.","De lift doet het niet."], a:1},
  {q:"Wat is het advies?", opts:["Water in flessen bewaren.","De hele dag thuisblijven.","De huisbaas bellen."], a:0}]},
 {title:"Cursus Nederlands", text:"Cursus Nederlands A2\n\nWilt u beter Nederlands spreken? Kom naar onze avondcursus!\nWanneer: elke maandag en woensdag, 19.00 – 21.00 uur\nStart: 2 september\nKosten: € 250 (inclusief boek)\nAanmelden kan tot 20 augustus via de website.", qs:[
  {q:"Hoe vaak per week is er les?", opts:["één keer","twee keer","drie keer"], a:1},
  {q:"Wat zit er in de prijs?", opts:["alleen de lessen","de lessen en een boek","een examen"], a:1},
  {q:"Tot wanneer kun je je aanmelden?", opts:["2 september","20 augustus","19 augustus"], a:1}]},
 {title:"Website van de huisarts", text:"Huisartsenpraktijk De Linde\n\nVoor een afspraak belt u tussen 8.00 en 10.00 uur. Voor een herhaalrecept kunt u de hele dag bellen naar de receptenlijn. 's Avonds en in het weekend belt u de huisartsenpost. Bij levensgevaar belt u altijd 112.", qs:[
  {q:"Wanneer bel je voor een afspraak?", opts:["tussen 8.00 en 10.00 uur","de hele dag","'s avonds"], a:0},
  {q:"Je wordt op zaterdag ziek. Het is geen levensgevaar. Wie bel je?", opts:["de praktijk","de huisartsenpost","112"], a:1}]},
 {title:"Mijn nieuwe buurt", text:"Mijn nieuwe buurt\n\nIk woon nu drie maanden in Utrecht. In het begin vond ik het moeilijk, want ik kende niemand. Nu ga ik elke zaterdag naar de markt en praat ik met de buren. Mijn buurvrouw helpt me met de taal. Ik voel me hier nu thuis.\n\nSamira", qs:[
  {q:"Hoe lang woont Samira in Utrecht?", opts:["drie weken","drie maanden","drie jaar"], a:1},
  {q:"Waarom vond ze het in het begin moeilijk?", opts:["Ze kende niemand.","Het huis was te klein.","Ze had geen werk."], a:0},
  {q:"Hoe voelt Samira zich nu?", opts:["eenzaam","thuis","moe"], a:1}]}
],
listen: [
 {title:"De huisarts bellen", lines:[["Assistente","Huisartsenpraktijk, goedemorgen."],["Lin","Goedemorgen, u spreekt met Lin. Mijn dochter heeft al drie dagen koorts."],["Assistente","Hoe oud is ze?"],["Lin","Vier jaar."],["Assistente","Dan kunt u vanochtend om half elf langskomen."],["Lin","Dank u wel."]], qs:[
  {q:"Wat is het probleem?", opts:["De dochter heeft koorts.","De dochter heeft een gebroken arm.","Lin is ziek."], a:0},
  {q:"Hoe lang heeft de dochter al koorts?", opts:["één dag","drie dagen","vier dagen"], a:1},
  {q:"Hoe laat is de afspraak?", opts:["10.30 uur","11.30 uur","9.30 uur"], a:0, explain:"half elf = 10:30."}]},
 {title:"In de winkel", lines:[["Verkoper","Kan ik u helpen?"],["Klant","Ja, ik heb deze jas gisteren gekocht, maar hij is te klein."],["Verkoper","Heeft u de bon nog?"],["Klant","Ja, hier is hij."],["Verkoper","Wilt u een grotere maat of uw geld terug?"],["Klant","Een grotere maat, graag."]], qs:[
  {q:"Wat is het probleem met de jas?", opts:["Hij is te groot.","Hij is te klein.","Hij is kapot."], a:1},
  {q:"Wat wil de klant?", opts:["zijn geld terug","een grotere maat","een andere kleur"], a:1}]},
 {title:"Voicemail van het werk", lines:[["Peter","Hallo, met Peter van kantoor. De vergadering van morgen begint niet om negen uur, maar om tien uur. Wil je de cijfers van vorige maand meenemen? Bel me even terug als je vragen hebt. Tot morgen!"]], qs:[
  {q:"Hoe laat begint de vergadering?", opts:["om negen uur","om tien uur","om elf uur"], a:1},
  {q:"Wat moet je meenemen?", opts:["de cijfers van vorige maand","koffie","je laptop"], a:0}]},
 {title:"De nieuwe buurman", lines:[["Mark","Hoi, ik ben Mark, je nieuwe buurman."],["Yara","Leuk je te ontmoeten! Ik ben Yara. Woon je hier alleen?"],["Mark","Nee, met mijn vriendin en onze kat. Zaterdag geven we een klein feestje. Kom je ook?"],["Yara","Graag! Hoe laat?"],["Mark","Vanaf acht uur."]], qs:[
  {q:"Met wie woont Mark?", opts:["alleen","met zijn vriendin en een kat","met zijn ouders"], a:1},
  {q:"Wanneer is het feest?", opts:["vrijdag","zaterdag vanaf acht uur","zondag"], a:1}]},
 {title:"Reisinformatie", lines:[["Radio","Door een ongeluk rijden er vanavond geen treinen tussen Den Haag en Leiden. Er rijden bussen. Reizigers moeten rekening houden met een half uur extra reistijd."]], qs:[
  {q:"Waarom rijden er geen treinen?", opts:["Er is een staking.","Er is een ongeluk gebeurd.","Het sneeuwt."], a:1},
  {q:"Hoeveel extra reistijd hebben reizigers?", opts:["een kwartier","een half uur","een uur"], a:1}]}
],
write: [
 {kind:"form", title:"Lid worden van de bibliotheek", prompt:"Je wilt lid worden van de bibliotheek. Vul het formulier in.", fields:["Naam","Adres","Postcode en woonplaats","Geboortedatum","E-mailadres","Welke boeken leest u graag?"], model:"Naam: Mei Lin\nAdres: Kerkstraat 8\nPostcode en woonplaats: 2611 AB Delft\nGeboortedatum: 12-03-1995\nE-mailadres: mei.lin@voorbeeld.nl\nWelke boeken leest u graag? Ik lees graag romans en boeken over geschiedenis."},
 {kind:"msg", title:"Briefje aan de buurman", prompt:"Je buurman heeft vaak 's nachts harde muziek aan. Schrijf hem een vriendelijk briefje.", checklist:["Schrijf wat het probleem is.","Schrijf waarom het een probleem is voor jou.","Vraag wat hij kan doen.","Begin en eindig met een groet."], minWords:30, model:"Beste buurman,\n\nIk hoor 's nachts vaak harde muziek uit uw huis. Ik moet vroeg opstaan voor mijn werk en ik kan dan niet slapen. Wilt u de muziek na tien uur 's avonds zachter zetten?\n\nAlvast bedankt!\nMet vriendelijke groet,\nMei (nummer 10)"},
 {kind:"msg", title:"E-mail aan je leidinggevende", prompt:"Je kunt morgen niet werken, want je kind is ziek. Schrijf een e-mail aan je leidinggevende, meneer De Vries.", checklist:["Schrijf dat je morgen niet komt.","Schrijf waarom niet.","Schrijf wanneer je weer komt.","Begin en eindig netjes."], minWords:30, model:"Beste meneer De Vries,\n\nMorgen kan ik helaas niet komen werken. Mijn zoon is ziek en hij moet thuisblijven. Ik denk dat ik donderdag weer kan komen. Ik bel u morgenmiddag nog even.\n\nMet vriendelijke groet,\nMei Lin"},
 {kind:"msg", title:"E-mail aan een webwinkel", prompt:"Je hebt online een jas gekocht, maar je hebt hem na twee weken nog niet gekregen. Schrijf een e-mail aan de winkel.", checklist:["Schrijf wat je hebt gekocht.","Schrijf wanneer je het hebt gekocht.","Schrijf wat het probleem is.","Schrijf wat je wilt."], minWords:30, model:"Geachte heer, mevrouw,\n\nOp 3 november heb ik bij uw winkel een zwarte jas besteld, maat M. Ik heb al betaald, maar ik heb de jas na twee weken nog steeds niet gekregen. Kunt u de jas deze week sturen? Anders wil ik graag mijn geld terug.\n\nMet vriendelijke groet,\nMei Lin"}
],
speak: [
 {q:"U bent bij de dokter. De dokter vraagt: wat zijn uw klachten?", model:"Ik heb al twee dagen hoofdpijn en ik ben erg moe."},
 {q:"Uw collega vraagt: wat heb je in het weekend gedaan?", model:"Ik ben met vrienden naar het strand gegaan en 's avonds hebben we samen gegeten."},
 {q:"U belt de huisbaas. De verwarming is kapot. Wat zegt u?", model:"Goedemiddag, de verwarming in mijn huis doet het niet. Kunt u iemand sturen om hem te maken?"},
 {q:"Uw buurvrouw vraagt: hoe lang woon je al in Nederland?", model:"Ik woon nu twee jaar in Nederland. Eerst woonde ik in Amsterdam, nu woon ik in Delft."},
 {q:"U bent in een winkel en u wilt een broek ruilen. Wat zegt u?", model:"Goedendag, ik heb deze broek gisteren gekocht, maar hij is te groot. Mag ik hem ruilen voor een kleinere maat?"},
 {q:"Uw vriend vraagt: wat vind je leuk aan Nederland?", model:"Ik vind het leuk dat je overal kunt fietsen. En de mensen zijn heel direct, dat vind ik makkelijk."},
 {q:"Vertel iets over uw werk of studie.", model:"Ik studeer aan de universiteit. Ik heb bijna elke dag les en ik werk veel in de bibliotheek."},
 {q:"De docent vraagt: waarom leert u Nederlands?", model:"Ik leer Nederlands omdat ik hier woon. Ik wil met mijn buren en collega's kunnen praten."}
],
knm: [
 {q:"Je ziet een ongeluk en iemand is gewond. Welk nummer bel je?", opts:["112","0900-8844","911"], a:0, explain:"112 is for emergencies. 0900-8844 is the police number when it's not urgent."},
 {q:"Je bent ziek. Naar wie ga je eerst?", opts:["naar het ziekenhuis","naar de huisarts","naar de apotheek"], a:1, explain:"In the Netherlands you go to your huisarts first. The huisarts sends you to the hospital if needed."},
 {q:"Je bent verhuisd naar een andere stad. Wat moet je doen?", opts:["De verhuizing doorgeven aan de gemeente.","Niets.","Alleen je werkgever bellen."], a:0, explain:"You must report your move to the municipality, at the latest 5 days after moving."},
 {q:"Vanaf welke leeftijd moeten kinderen naar school?", opts:["vanaf 4 jaar","vanaf 5 jaar","vanaf 6 jaar"], a:1, explain:"School is compulsory from age 5 (leerplicht). Most children start at 4."},
 {q:"Is een zorgverzekering verplicht?", opts:["Ja, voor iedereen die in Nederland woont of werkt.","Nee, het is vrijwillig.","Alleen voor kinderen."], a:0, explain:"Basic health insurance (basisverzekering) is compulsory."},
 {q:"Wat is DigiD?", opts:["Een digitale identiteit om in te loggen bij de overheid.","Een bank.","Een soort paspoort."], a:0, explain:"You use DigiD to log in to government websites, such as the tax office."},
 {q:"Wanneer is Koningsdag?", opts:["27 april","5 mei","5 december"], a:0, explain:"Koningsdag is on 27 April, the king's birthday. 5 May is Liberation Day, 5 December is Sinterklaas."},
 {q:"Wat gebeurt er op 4 mei om 20.00 uur?", opts:["Twee minuten stilte voor de doden van de oorlog.","Er is vuurwerk.","Er begint een groot feest."], a:0, explain:"On 4 May (Dodenherdenking) the country is silent for two minutes at 8 pm."},
 {q:"Wat is de hoofdstad van Nederland?", opts:["Den Haag","Amsterdam","Rotterdam"], a:1, explain:"Amsterdam is the capital, but the government and parliament sit in Den Haag."},
 {q:"Vanaf welke leeftijd mag je stemmen voor de Tweede Kamer?", opts:["16 jaar","18 jaar","21 jaar"], a:1},
 {q:"Je collega krijgt minder salaris omdat ze een vrouw is. Mag dat?", opts:["Ja, dat mag.","Nee, discriminatie is verboden."], a:1, explain:"Article 1 of the Dutch constitution forbids discrimination."},
 {q:"Wat is een BSN?", opts:["Je burgerservicenummer: een persoonlijk nummer voor de overheid.","Je bankrekeningnummer.","Je postcode."], a:0, explain:"You get a BSN when you register with the municipality. You need it for work, the doctor and taxes."},
 {q:"Je hebt een afspraak om 10.00 uur. Wat is normaal in Nederland?", opts:["Op tijd komen.","Een half uur later komen.","Niet komen en niet bellen."], a:0, explain:"Being on time is important. If you're late, call or send a message."},
 {q:"Je huur is hoog en je inkomen is laag. Wat kun je misschien krijgen?", opts:["huurtoeslag","kinderbijslag","pensioen"], a:0, explain:"Huurtoeslag is a rent benefit from the government for people with a low income."},
 {q:"Waar gooi je lege glazen potten en flessen weg?", opts:["in de glasbak","bij het restafval","in de papierbak"], a:0}
]}
};

/* ---- Extra practice set (round 2) ---- */
(function(X){
X.A1.read.push(
 {title:"Bericht van school", text:"Beste ouders,\nVrijdag 8 maart is de school dicht. De leraren hebben een studiedag.\nMaandag 11 maart is de school weer open.\nMet vriendelijke groet,\nDe directeur", qs:[
  {q:"Waarom is de school vrijdag dicht?", opts:["Het is een feestdag.","De leraren hebben een studiedag.","De school gaat verhuizen."], a:1, explain:"studiedag = a training day for teachers, so the pupils are free."},
  {q:"Wanneer is de school weer open?", opts:["vrijdag 8 maart","zaterdag 9 maart","maandag 11 maart"], a:2}]},
 {title:"Menu", text:"Café De Hoek\nSoep van de dag  € 5,50\nBroodje kaas  € 4,00\nBroodje kroket  € 4,50\nKoffie / thee  € 2,80\nVerse jus d'orange  € 3,50", qs:[
  {q:"Wat kost een broodje kaas?", opts:["€ 4,00","€ 4,50","€ 5,50"], a:0},
  {q:"Je wilt iets warms drinken. Wat bestel je?", opts:["jus d'orange","thee","een broodje kroket"], a:1}]},
 {title:"Een berichtje van de buurvrouw", text:"Hoi! Ik ben morgen de hele dag niet thuis. Er komt een pakket voor mij. Wil jij het voor mij aannemen? Dank je wel!\nGroetjes, Petra (nr. 14)", qs:[
  {q:"Wat vraagt Petra?", opts:["Of jij haar pakket aanneemt.","Of jij morgen komt eten.","Of jij een pakket voor haar stuurt."], a:0, explain:"aannemen = to accept, take in."},
  {q:"Op welk nummer woont Petra?", opts:["4","14","40"], a:1}]},
 {title:"Regels in het zwembad", text:"Zwembad De Golf\n- Kinderen tot 8 jaar alleen met een volwassene.\n- Niet eten in het zwembad.\n- Eerst douchen, dan zwemmen.", qs:[
  {q:"Een meisje van 6 jaar wil zwemmen. Wat is de regel?", opts:["Ze mag alleen zwemmen.","Ze moet met een volwassene komen.","Ze mag niet zwemmen."], a:1},
  {q:"Wat moet je doen voor je gaat zwemmen?", opts:["eten","douchen","betalen bij de bar"], a:1}]},
 {title:"Afspraak bij de tandarts", text:"Tandartspraktijk Lindestad\nUw afspraak: dinsdag 5 november, 14.15 uur\nbij tandarts De Wit\nKunt u niet komen? Bel ons een dag van tevoren.", qs:[
  {q:"Hoe laat is de afspraak?", opts:["kwart over twee","half drie","kwart voor twee"], a:0, explain:"14.15 = kwart over twee ('s middags)."},
  {q:"Je kunt niet komen. Wat moet je doen?", opts:["Niets.","Een dag van tevoren bellen.","Na de afspraak een e-mail sturen."], a:1}]},
 {title:"Kamer te huur", text:"Kamer te huur in Lindestad\n12 m², eerste verdieping\nKeuken en badkamer delen met 2 studenten\nHuur: € 450 per maand, inclusief gas en licht\nAlleen voor studenten", qs:[
  {q:"Wat deel je met de andere studenten?", opts:["de kamer","de keuken en de badkamer","niets"], a:1},
  {q:"Wat betaal je per maand?", opts:["€ 450","€ 450 plus gas en licht","€ 12"], a:0, explain:"inclusief = included: gas and electricity are part of the € 450."}]},
 {title:"De week van Lisa", text:"maandag: werken 9.00 – 17.00\ndinsdag: Nederlandse les, 19.00\nwoensdag: vrij\ndonderdag: werken 9.00 – 17.00\nvrijdag: sporten, 18.00\nzaterdag: oma bezoeken", qs:[
  {q:"Wanneer heeft Lisa Nederlandse les?", opts:["maandag","dinsdag","vrijdag"], a:1},
  {q:"Op welke dag heeft Lisa niets gepland?", opts:["woensdag","donderdag","zaterdag"], a:0, explain:"vrij = free."}]},
 {title:"Gevonden", text:"Gevonden!\nIn het park, bij de speeltuin: een kleine zwarte hond met een rode halsband.\nIs dit uw hond? Bel of app Karin.", qs:[
  {q:"Wat heeft Karin gevonden?", opts:["een kat","een hond","een fiets"], a:1},
  {q:"Waar heeft ze het gevonden?", opts:["bij de speeltuin","bij het station","in de supermarkt"], a:0}]},
 {title:"Recept", text:"Pannenkoeken (voor 4 personen)\n250 gram bloem\n2 eieren\n½ liter melk\neen snufje zout\nMeng alles. Bak de pannenkoeken in een pan met een beetje boter.", qs:[
  {q:"Hoeveel eieren heb je nodig?", opts:["één","twee","vier"], a:1},
  {q:"Voor hoeveel mensen is het recept?", opts:["twee","vier","zes"], a:1}]},
 {title:"Bericht op het werk", text:"Aan alle medewerkers:\nDe lift is kapot. Morgen komt de monteur.\nNeem vandaag de trap.\nExcuses voor het ongemak!", qs:[
  {q:"Wat is het probleem?", opts:["De trap is kapot.","De lift is kapot.","De deur is dicht."], a:1},
  {q:"Wanneer komt de monteur?", opts:["vandaag","morgen","volgende week"], a:1}]},
 {title:"Het weer voor morgen", text:"Ochtend: bewolkt, 8 graden\nMiddag: regen en veel wind, 10 graden\nAvond: droog, 6 graden", qs:[
  {q:"Wanneer regent het morgen?", opts:["'s ochtends","'s middags","'s avonds"], a:1},
  {q:"Hoe warm is het 's middags?", opts:["6 graden","8 graden","10 graden"], a:2}]}
);
X.A1.listen.push(
 {title:"In de kledingwinkel", lines:[["Verkoper","Goedemiddag, kan ik u helpen?"],["Klant","Ja, ik zoek een trui. Maat M."],["Verkoper","Welke kleur wilt u?"],["Klant","Blauw, graag."],["Verkoper","Deze blauwe trui kost dertig euro."]], qs:[
  {q:"Wat zoekt de klant?", opts:["een broek","een trui","een jas"], a:1},
  {q:"Welke kleur wil de klant?", opts:["rood","blauw","zwart"], a:1},
  {q:"Wat kost de trui?", opts:["€ 13","€ 30","€ 40"], a:1}]},
 {title:"Een afspraak maken", lines:[["Vrouw","Hoi Ben, zullen we zaterdag koffie drinken?"],["Ben","Zaterdag kan ik niet, dan werk ik. Zondag?"],["Vrouw","Goed! Zondag om drie uur bij Café Noord."]], qs:[
  {q:"Wanneer drinken ze koffie?", opts:["zaterdag","zondag","vrijdag"], a:1},
  {q:"Hoe laat?", opts:["om twee uur","om drie uur","om half drie"], a:1}]},
 {title:"In de bus", lines:[["Vrouw","Goedemiddag. Stopt deze bus bij het ziekenhuis?"],["Chauffeur","Ja, dat is de vierde halte."],["Vrouw","Dank u wel."]], qs:[
  {q:"Waar wil de vrouw naartoe?", opts:["naar het station","naar het ziekenhuis","naar de markt"], a:1},
  {q:"Bij welke halte moet ze uitstappen?", opts:["de tweede","de derde","de vierde"], a:2}]},
 {title:"Een voicemail", lines:[["Man","Hallo, met Peter van fietsenmaker Snel. Uw fiets is klaar. U kunt hem vandaag tot zes uur ophalen. Het kost vijftien euro. Tot straks!"]], qs:[
  {q:"Wat is klaar?", opts:["de auto","de fiets","de bril"], a:1},
  {q:"Tot hoe laat kun je de fiets ophalen?", opts:["tot vijf uur","tot zes uur","tot zeven uur"], a:1},
  {q:"Wat kost het?", opts:["€ 5","€ 15","€ 50"], a:1}]},
 {title:"Kennismaken", lines:[["Sara","Hoi, ik ben Sara. Ik woon hiernaast."],["Jun","Hallo Sara, ik ben Jun. Ik woon hier sinds een week."],["Sara","Welkom! Waar kom je vandaan?"],["Jun","Uit Korea. Ik werk bij de universiteit."]], qs:[
  {q:"Hoe lang woont Jun hier?", opts:["een dag","een week","een jaar"], a:1},
  {q:"Waar werkt Jun?", opts:["in een ziekenhuis","bij de universiteit","in een winkel"], a:1}]},
 {title:"In de supermarkt", lines:[["Omroeper","Beste klanten, over tien minuten gaat de winkel dicht. Wilt u naar de kassa gaan? Dank u wel."]], qs:[
  {q:"Wat gebeurt er over tien minuten?", opts:["De winkel gaat open.","De winkel gaat dicht.","Er is een aanbieding."], a:1}]},
 {title:"Op het werk", lines:[["Collega","Wil jij ook koffie?"],["Man","Nee, dank je. Ik drink liever thee. Met een beetje melk, graag."]], qs:[
  {q:"Wat wil de man drinken?", opts:["koffie","thee met melk","water"], a:1}]},
 {title:"Bij de apotheek", lines:[["Apotheker","Dit zijn uw pillen. Neem er drie per dag, bij het eten."],["Klant","Dus 's ochtends, 's middags en 's avonds?"],["Apotheker","Ja, precies."]], qs:[
  {q:"Hoeveel pillen neemt de klant per dag?", opts:["één","twee","drie"], a:2},
  {q:"Wanneer neemt de klant de pillen?", opts:["voor het slapen","bij het eten","zonder eten"], a:1}]},
 {title:"Op de markt", lines:[["Klant","Hoeveel kosten de appels?"],["Verkoper","Twee euro per kilo."],["Klant","Doe maar twee kilo."],["Verkoper","Dat is dan vier euro."]], qs:[
  {q:"Hoeveel appels koopt de klant?", opts:["één kilo","twee kilo","vier kilo"], a:1},
  {q:"Hoeveel betaalt de klant?", opts:["€ 2","€ 4","€ 6"], a:1}]},
 {title:"Het weer op de radio", lines:[["Weerman","Vandaag is het zonnig en warm, tot vijfentwintig graden. Morgen wordt het kouder en gaat het regenen."]], qs:[
  {q:"Hoe is het weer vandaag?", opts:["koud en nat","zonnig en warm","bewolkt"], a:1},
  {q:"Hoe is het weer morgen?", opts:["warmer","kouder, met regen","sneeuw"], a:1}]},
 {title:"Ziek melden", lines:[["Lin","Goedemorgen, met Lin. Ik ben ziek. Ik kan vandaag niet komen werken."],["Chef","Wat vervelend. Beterschap! Bel je morgen even?"],["Lin","Ja, dat doe ik."]], qs:[
  {q:"Waarom belt Lin?", opts:["Ze is ziek.","Ze komt later.","Ze heeft vakantie."], a:0},
  {q:"Wat moet Lin morgen doen?", opts:["werken","bellen","naar de dokter"], a:1}]}
);
X.A1.write.push(
 {kind:"form", title:"Inschrijven voor een taalcursus", prompt:"Je wilt Nederlandse les volgen. Vul het formulier in.", fields:["Naam","Geboorteland","Moedertaal","Adres","Telefoonnummer","Wanneer kunt u les volgen?"], model:"Naam: Mei Lin\nGeboorteland: China\nMoedertaal: Chinees\nAdres: Kerkstraat 8, 2611 AB Delft\nTelefoonnummer: 06-12345678\nWanneer kunt u les volgen? Op dinsdagavond en donderdagavond."},
 {kind:"form", title:"Afspraak bij de huisarts", prompt:"Je wilt online een afspraak maken bij de huisarts. Vul het formulier in.", fields:["Naam","Geboortedatum","Wat is uw klacht?","Sinds wanneer?","Wanneer kunt u komen?"], model:"Naam: Mei Lin\nGeboortedatum: 12-03-1995\nWat is uw klacht? Ik heb pijn in mijn keel en ik hoest.\nSinds wanneer? Sinds vijf dagen.\nWanneer kunt u komen? Maandag of dinsdag, in de ochtend."},
 {kind:"msg", title:"Bericht aan je buurvrouw", prompt:"Je gaat een week op vakantie. Vraag je buurvrouw Els of ze je planten water wil geven.", checklist:["Schrijf dat je op vakantie gaat.","Vraag of ze je planten water geeft.","Bedank haar."], minWords:15, model:"Hoi Els,\nVolgende week ga ik op vakantie. Wil jij mijn planten water geven? De sleutel breng ik morgen. Dank je wel!\nGroetjes,\nMei"},
 {kind:"msg", title:"Uitnodiging voor een vriendin", prompt:"Je wilt met je vriendin Noor naar de bioscoop. Stuur haar een bericht.", checklist:["Schrijf wat je wilt doen.","Schrijf wanneer.","Vraag of ze kan."], minWords:12, model:"Hoi Noor,\nZullen we vrijdagavond naar de bioscoop gaan? De film begint om acht uur. Kun jij dan?\nGroetjes,\nMei"},
 {kind:"msg", title:"Bericht aan een collega", prompt:"Je trein heeft vertraging. Stuur een bericht aan je collega Mark.", checklist:["Schrijf dat je later komt.","Schrijf waarom.","Schrijf hoe laat je er bent."], minWords:12, model:"Hoi Mark,\nIk kom wat later. Mijn trein heeft vertraging. Ik ben er om half tien.\nTot zo,\nMei"},
 {kind:"msg", title:"Bericht aan de school", prompt:"Je zoon Sem is ziek. Hij kan vandaag niet naar school. Schrijf een bericht aan de juf.", checklist:["Schrijf dat Sem niet komt.","Schrijf waarom.","Begin en eindig met een groet."], minWords:15, model:"Beste juf,\nSem kan vandaag niet naar school komen. Hij is ziek, hij heeft buikpijn en koorts.\nMet vriendelijke groet,\nMei Lin"}
);
X.A1.speak.push(
 {q:"Hoe oud bent u?", model:"Ik ben dertig jaar."},
 {q:"Wat is uw telefoonnummer?", model:"Mijn telefoonnummer is 06-12345678."},
 {q:"Welke talen spreekt u?", model:"Ik spreek Chinees en Engels, en een beetje Nederlands."},
 {q:"Hoe laat staat u op?", model:"Ik sta meestal om zeven uur op."},
 {q:"Wat drinkt u 's ochtends?", model:"'s Ochtends drink ik koffie met melk."},
 {q:"Heeft u kinderen?", model:"Nee, ik heb geen kinderen."},
 {q:"Wat voor weer is het vandaag?", model:"Het is koud en het regent."},
 {q:"Wat doet u in het weekend?", model:"In het weekend doe ik boodschappen en zie ik vrienden."},
 {q:"Hoe ziet uw huis eruit?", model:"Ik woon in een klein appartement met twee kamers en een balkon."},
 {q:"Welke kleur vindt u mooi?", model:"Ik vind blauw mooi."},
 {q:"Wat koopt u in de supermarkt?", model:"Ik koop brood, melk, groente en fruit."},
 {q:"Wanneer bent u jarig?", model:"Ik ben jarig op 12 maart."},
 {q:"Wat gaat u vandaag nog doen?", model:"Vanmiddag ga ik naar de les en vanavond kook ik."},
 {q:"Werkt of studeert u?", model:"Ik studeer aan de universiteit in Delft."},
 {q:"U bent in een café. Wat bestelt u?", model:"Mag ik een kopje thee, alstublieft?"},
 {q:"U zoekt het station. Wat vraagt u?", model:"Pardon, weet u waar het station is?"},
 {q:"U bent te laat voor de les. Wat zegt u?", model:"Sorry dat ik te laat ben. De bus had vertraging."},
 {q:"Hoe gaat het met u?", model:"Goed, dank u. En met u?"}
);
X.A2.read.push(
 {title:"Nieuws van de gemeente: afval", text:"Gemeente Lindestad\n\nVanaf 1 januari verandert de afvalinzameling.\n- Restafval halen we nog maar één keer per twee weken op, op donderdag.\n- Gft-afval (groente-, fruit- en tuinafval) halen we elke week op, op maandag.\n- Plastic, blik en drinkpakken zet u elke dinsdag aan de straat, in een oranje zak. De zakken haalt u gratis op bij het stadhuis.\nZet uw container de avond voor de ophaaldag buiten, of op de ophaaldag vóór 7.30 uur.", qs:[
  {q:"Hoe vaak wordt het restafval opgehaald?", opts:["elke week","één keer per twee weken","één keer per maand"], a:1},
  {q:"Waar krijg je de oranje zakken?", opts:["in de supermarkt","bij het stadhuis","bij de vuilniswagen"], a:1},
  {q:"Het gft-afval wordt op maandag opgehaald. Wanneer zet je de container buiten?", opts:["zondagavond, of maandag vóór half acht","maandagmiddag","dinsdag"], a:0}]},
 {title:"Vacature", text:"Restaurant Het Anker zoekt een medewerker bediening\n\nWat vragen wij?\n- Je bent minimaal 18 jaar.\n- Je spreekt Nederlands en Engels.\n- Je kunt 's avonds en in het weekend werken.\n\nWat bieden wij?\n- 16 tot 24 uur per week\n- Een goed salaris en fooi\n- Een gratis maaltijd tijdens je dienst\n\nInteresse? Mail je cv naar Jolanda.", qs:[
  {q:"Wat moet je kunnen?", opts:["koken","Nederlands en Engels spreken","autorijden"], a:1},
  {q:"Hoeveel uur per week werk je?", opts:["minder dan 16 uur","16 tot 24 uur","40 uur"], a:1},
  {q:"Wat krijg je tijdens je werk?", opts:["een gratis maaltijd","een gratis taxi","een gratis cursus"], a:0}]},
 {title:"E-mail van de verhuurder", text:"Beste huurders,\n\nOp woensdag 12 oktober komt er een monteur om de cv-ketels te controleren. Hij komt tussen 8.00 en 12.00 uur en heeft ongeveer een half uur per woning nodig.\nBent u niet thuis? Geef dan uw sleutel aan de buren, of bel mij voor een andere afspraak.\n\nMet vriendelijke groet,\nH. Bakker, verhuurder", qs:[
  {q:"Waarom komt er een monteur?", opts:["om de cv-ketel te controleren","om de keuken te maken","om de huur op te halen"], a:0, explain:"cv-ketel = central heating boiler."},
  {q:"Je bent woensdagochtend niet thuis. Wat kun je doen?", opts:["Niets, de monteur komt later terug.","Je sleutel aan de buren geven of de verhuurder bellen.","De monteur zelf bellen."], a:1},
  {q:"Hoe lang is de monteur in elke woning?", opts:["ongeveer 30 minuten","ongeveer 4 uur","de hele ochtend"], a:0}]},
 {title:"Fietsen in Nederland", text:"In Nederland zijn meer fietsen dan mensen. Veel Nederlanders fietsen naar hun werk of naar school, ook als het regent. Er zijn veel fietspaden, en bij grote stations zijn grote fietsenstallingen.\nToch worden er elk jaar veel fietsen gestolen. Gebruik daarom het liefst twee sloten.\nFiets je in het donker? Dan moet je licht hebben: voor wit en achter rood.", qs:[
  {q:"Wat staat er in de tekst?", opts:["Er zijn meer mensen dan fietsen.","Er zijn meer fietsen dan mensen.","Nederlanders fietsen niet als het regent."], a:1},
  {q:"Welk advies geeft de tekst?", opts:["Gebruik twee sloten.","Zet je fiets nooit bij het station.","Fiets niet in het donker."], a:0},
  {q:"Welke kleur licht moet achter op je fiets?", opts:["wit","geel","rood"], a:2}]},
 {title:"Brief van de bibliotheek", text:"Beste lezer,\n\nU heeft het boek 'Een jaar in Lindestad' nog niet teruggebracht. U moest het inleveren op 3 mei. Voor elke dag te laat betaalt u € 0,25.\nBreng het boek zo snel mogelijk terug, of verleng het online via Mijn Bibliotheek. U kunt een boek maximaal twee keer verlengen.\n\nMet vriendelijke groet,\nBibliotheek Lindestad", qs:[
  {q:"Wat is het probleem?", opts:["Het boek is kapot.","Het boek is te laat.","Het boek is kwijt."], a:1},
  {q:"Wat kun je online doen?", opts:["het boek verlengen","een nieuw boek kopen","je geld terugkrijgen"], a:0},
  {q:"Hoe vaak kun je een boek verlengen?", opts:["één keer","twee keer","zo vaak als je wilt"], a:1}]},
 {title:"Informatieavond", text:"Beste ouders en verzorgers,\n\nOp dinsdag 24 september is er een informatieavond voor de ouders van groep 5. We beginnen om 19.30 uur in het lokaal van groep 5. De leerkracht vertelt over het lesprogramma van dit jaar en over het schoolreisje. Na afloop is er koffie en thee.\nLaat u via de ouder-app weten of u komt?\n\nGroeten,\nJuf Esther", qs:[
  {q:"Voor wie is de avond?", opts:["voor alle ouders van de school","voor de ouders van groep 5","voor de kinderen"], a:1},
  {q:"Waarover vertelt de juf?", opts:["het lesprogramma en het schoolreisje","de vakanties","nieuwe leraren"], a:0},
  {q:"Hoe laat je weten dat je komt?", opts:["via de ouder-app","met een brief","door de juf te bellen"], a:0}]},
 {title:"Huisregels", text:"Regels voor de bewoners van flat De Toren\n- Fietsen mogen niet in het trappenhuis. Gebruik de fietsenkelder.\n- Tussen 22.00 en 7.00 uur is het rustig.\n- Huisdieren mogen, maar honden zijn in de gangen en de lift aan de lijn.\n- Grofvuil, zoals een oude bank of kast, mag niet bij de containers. Maak een afspraak met de gemeente.", qs:[
  {q:"Waar zet je je fiets?", opts:["in het trappenhuis","in de fietsenkelder","in je woning"], a:1},
  {q:"Je hebt een oude kast. Wat doe je?", opts:["Je zet hem bij de containers.","Je maakt een afspraak met de gemeente.","Je zet hem in het trappenhuis."], a:1},
  {q:"Mag je een hond hebben?", opts:["Nee.","Ja, maar in de gangen en de lift moet hij aan de lijn.","Ja, en hij mag overal los lopen."], a:1}]},
 {title:"Nieuws van de sportschool", text:"Beste leden,\n\nVanaf 1 maart veranderen onze openingstijden. Doordeweeks zijn we open van 6.30 tot 22.00 uur, in het weekend van 8.00 tot 18.00 uur.\nDe yogales verhuist van dinsdag naar donderdag.\nHet abonnement wordt € 2 per maand duurder. U kunt uw abonnement elke maand opzeggen.", qs:[
  {q:"Wanneer is de sportschool op zaterdag open?", opts:["van 6.30 tot 22.00 uur","van 8.00 tot 18.00 uur","niet"], a:1},
  {q:"Wat verandert er aan de yogales?", opts:["Hij is op een andere dag.","Hij stopt.","Hij wordt gratis."], a:0},
  {q:"Wat kost het abonnement vanaf maart?", opts:["hetzelfde","€ 2 per maand meer","€ 2 per maand minder"], a:1}]},
 {title:"Te koop", text:"Te koop: wasmachine, 4 jaar oud, werkt prima.\nIk verhuis naar het buitenland en kan hem niet meenemen.\nPrijs: € 150, maar een redelijk bod is ook goed.\nOphalen in Lindestad-Noord, derde verdieping (er is een lift).\nIk kan hem helaas niet bezorgen.", qs:[
  {q:"Waarom verkoopt de verkoper de wasmachine?", opts:["Hij is kapot.","De verkoper verhuist naar het buitenland.","De verkoper heeft een nieuwe gekocht."], a:1},
  {q:"Wat betekent 'een redelijk bod is ook goed'?", opts:["Je mag een lagere prijs voorstellen.","Je moet meer betalen.","De prijs is vast."], a:0},
  {q:"Hoe krijg je de wasmachine?", opts:["De verkoper brengt hem.","Je moet hem zelf ophalen.","Met de post."], a:1}]},
 {title:"Koningsdag", text:"Op 27 april is het Koningsdag. Dan viert Nederland de verjaardag van de koning. Veel mensen dragen oranje kleren. In het hele land zijn vrijmarkten: iedereen mag dan op straat spullen verkopen. Kinderen verkopen oud speelgoed of maken muziek. In veel steden zijn er ook concerten.\nValt 27 april op een zondag? Dan is Koningsdag een dag eerder, op zaterdag 26 april.", qs:[
  {q:"Wat viert Nederland op Koningsdag?", opts:["de verjaardag van de koning","het einde van de oorlog","het nieuwe jaar"], a:0},
  {q:"Wat mag iedereen doen op een vrijmarkt?", opts:["gratis eten","spullen verkopen op straat","in een concert spelen"], a:1},
  {q:"27 april valt op een zondag. Wanneer is Koningsdag dan?", opts:["zondag 27 april","maandag 28 april","zaterdag 26 april"], a:2}]},
 {title:"E-mail van een collega", text:"Hoi allemaal,\n\nZoals jullie weten, gaat Marieke na 25 jaar met pensioen. We willen haar graag een cadeau geven. Doe je mee? Je kunt tot vrijdag geld in de envelop op mijn bureau doen.\nVolgende week donderdag om 16.00 uur is er een afscheidsborrel in de kantine. Iedereen is welkom!\n\nGroeten,\nYoussef", qs:[
  {q:"Waarom krijgt Marieke een cadeau?", opts:["Ze is jarig.","Ze stopt met werken.","Ze gaat trouwen."], a:1, explain:"met pensioen gaan = to retire."},
  {q:"Wat doe je als je mee wilt doen?", opts:["Geld in de envelop doen.","Zelf een cadeau kopen.","Youssef bellen."], a:0}]}
);
X.A2.listen.push(
 {title:"Bellen met de gemeente", lines:[["Medewerker","Gemeente Lindestad, goedemorgen, u spreekt met Karin."],["Man","Goedemorgen. Ik wil een nieuw paspoort aanvragen. Moet ik daarvoor een afspraak maken?"],["Medewerker","Ja, dat kan online of telefonisch. Neem een pasfoto en uw oude paspoort mee. Na ongeveer een week kunt u het nieuwe paspoort ophalen."],["Man","Kan ik met mijn pinpas betalen?"],["Medewerker","Ja, u kunt alleen pinnen."]], qs:[
  {q:"Wat moet de man meenemen?", opts:["een pasfoto en zijn oude paspoort","zijn rijbewijs","een brief van zijn werkgever"], a:0},
  {q:"Wanneer is het nieuwe paspoort klaar?", opts:["meteen","na ongeveer een week","na een maand"], a:1},
  {q:"Hoe kan hij betalen?", opts:["alleen contant","alleen met de pinpas","met een rekening"], a:1}]},
 {title:"Gesprek met de buurman", lines:[["Buurman","Ga jij deze zomer ook op vakantie?"],["Vrouw","Ja, we gaan in augustus drie weken naar Spanje. Zou jij onze post uit de brievenbus willen halen?"],["Buurman","Natuurlijk. Zal ik ook de planten water geven?"],["Vrouw","Graag! Ik geef je de sleutel voordat we vertrekken."]], qs:[
  {q:"Hoe lang gaat de vrouw op vakantie?", opts:["een week","twee weken","drie weken"], a:2},
  {q:"Wat gaat de buurman doen?", opts:["de post halen en de planten water geven","de kat eten geven","het huis schoonmaken"], a:0}]},
 {title:"Op het perron", lines:[["Omroeper","Dames en heren, de intercity naar Amsterdam Centraal van 8.42 uur rijdt vandaag niet, door een storing. Reizigers naar Amsterdam nemen de sprinter van 8.50 uur vanaf spoor 3 en stappen over in Leiden."]], qs:[
  {q:"Waarom rijdt de intercity niet?", opts:["door een storing","door het weer","door een staking"], a:0},
  {q:"Waar moeten de reizigers overstappen?", opts:["in Den Haag","in Leiden","in Amsterdam"], a:1},
  {q:"Van welk spoor vertrekt de sprinter?", opts:["spoor 3","spoor 8","spoor 12"], a:0}]},
 {title:"Bij de huisarts", lines:[["Dokter","Wat kan ik voor u doen?"],["Vrouw","Ik hoest al twee weken, en 's nachts slaap ik slecht."],["Dokter","Heeft u ook koorts?"],["Vrouw","Nee, geen koorts."],["Dokter","Ik denk dat het een virus is. Drink veel water en neem rust. Is het over een week niet beter? Kom dan terug."]], qs:[
  {q:"Hoe lang hoest de vrouw al?", opts:["twee dagen","een week","twee weken"], a:2},
  {q:"Wat zegt de dokter?", opts:["Ze moet antibiotica nemen.","Ze moet veel drinken en rusten.","Ze moet naar het ziekenhuis."], a:1},
  {q:"Wanneer moet ze terugkomen?", opts:["morgen","als het na een week niet beter is","nooit"], a:1}]},
 {title:"Een sollicitatiegesprek", lines:[["Werkgever","Waarom wilt u bij ons werken?"],["Kandidaat","Ik werk graag met mensen, en ik heb al drie jaar ervaring in een winkel."],["Werkgever","Kunt u ook op zaterdag werken?"],["Kandidaat","Ja, dat is geen probleem. Alleen op woensdagmiddag kan ik niet. Dan haal ik mijn dochter van school."]], qs:[
  {q:"Hoeveel ervaring heeft de kandidaat?", opts:["één jaar","drie jaar","geen"], a:1},
  {q:"Wanneer kan de kandidaat niet werken?", opts:["op zaterdag","op woensdagmiddag","op maandagochtend"], a:1}]},
 {title:"Reclame op de radio", lines:[["Stem","Deze week bij tuincentrum Groenland: alle kamerplanten twintig procent korting! En op zaterdag krijgen kinderen een gratis zakje zaadjes. Tuincentrum Groenland is elke dag open van negen tot zes, ook op zondag."]], qs:[
  {q:"Wat is deze week in de aanbieding?", opts:["tuinstoelen","kamerplanten","bloempotten"], a:1},
  {q:"Wat krijgen kinderen op zaterdag?", opts:["een plant","een zakje zaadjes","een ijsje"], a:1},
  {q:"Is het tuincentrum op zondag open?", opts:["ja","nee","alleen 's ochtends"], a:0}]},
 {title:"Bellen naar school", lines:[["Vader","Goedemorgen, met Ali Yilmaz, de vader van Emre uit groep 6. Emre is ziek, hij heeft buikpijn."],["Medewerker","Dank u voor het bellen, ik geef het door aan de juf. Beterschap voor Emre!"],["Vader","Dank u. Hij heeft morgen een toets. Kan hij die later maken?"],["Medewerker","Dat kunt u het beste met de juf bespreken. Zij belt u vanmiddag terug."]], qs:[
  {q:"Waarom belt de vader?", opts:["Emre is ziek.","Emre komt later.","Emre gaat verhuizen."], a:0},
  {q:"Wat gebeurt er vanmiddag?", opts:["De juf belt terug.","Emre maakt de toets.","De vader gaat naar school."], a:0}]},
 {title:"Een afspraak verzetten", lines:[["Femke","Hallo, met Femke. Ik heb morgen om tien uur een afspraak bij de kapper, maar ik moet werken. Kan ik een andere afspraak maken?"],["Kapper","Natuurlijk. Donderdag om vier uur, of vrijdag om half tien?"],["Femke","Vrijdag is goed."]], qs:[
  {q:"Waarom belt Femke?", opts:["Ze wil haar afspraak verzetten.","Ze zoekt een nieuwe kapper.","Ze is ziek."], a:0},
  {q:"Wanneer is de nieuwe afspraak?", opts:["donderdag om 16.00 uur","vrijdag om 9.30 uur","morgen om 10.00 uur"], a:1}]},
 {title:"In het museum", lines:[["Gids","Welkom in het museum! De rondleiding duurt ongeveer een uur. We beginnen op de eerste verdieping, bij de schilderijen uit de Gouden Eeuw. U mag foto's maken, maar zonder flits. Jassen en tassen kunt u beneden in de kluisjes doen."]], qs:[
  {q:"Hoe lang duurt de rondleiding?", opts:["een half uur","een uur","twee uur"], a:1},
  {q:"Wat mag niet?", opts:["foto's maken","foto's maken met flits","praten"], a:1},
  {q:"Waar laat je je tas?", opts:["in een kluisje","bij de gids","in de bus"], a:0}]},
 {title:"Op kantoor", lines:[["Manager","Kun jij morgen de vergadering voorbereiden? We hebben de grote zaal nodig, voor twaalf personen."],["Medewerker","Ja hoor. Moet ik ook koffie bestellen?"],["Manager","Ja, en broodjes. De vergadering duurt tot één uur."]], qs:[
  {q:"Voor hoeveel personen is de vergadering?", opts:["twee","tien","twaalf"], a:2},
  {q:"Waarom moet de medewerker broodjes bestellen?", opts:["De vergadering duurt tot lunchtijd.","Iemand is jarig.","De manager heeft honger."], a:0}]}
);
X.A2.write.push(
 {kind:"form", title:"Melding bij de gemeente", prompt:"De lantaarnpaal voor je huis doet het al een week niet. Meld het bij de gemeente.", fields:["Naam","Adres","E-mailadres","Wat wilt u melden?","Waar is het precies?","Sinds wanneer?"], model:"Naam: Mei Lin\nAdres: Kerkstraat 8, 2611 AB Delft\nE-mailadres: mei.lin@voorbeeld.nl\nWat wilt u melden? De straatlantaarn is kapot. 's Avonds is het heel donker op straat.\nWaar is het precies? Voor huisnummer 8, naast de bushalte.\nSinds wanneer? Sinds ongeveer een week."},
 {kind:"form", title:"Lid worden van een sportclub", prompt:"Je wilt lid worden van een volleybalclub. Vul het formulier in.", fields:["Naam","Geboortedatum","Adres","Heeft u al eerder gevolleybald?","Op welke avonden kunt u trainen?","Waarom wilt u lid worden?"], model:"Naam: Mei Lin\nGeboortedatum: 12-03-1995\nAdres: Kerkstraat 8, 2611 AB Delft\nHeeft u al eerder gevolleybald? Ja, op school, maar al een paar jaar niet meer.\nOp welke avonden kunt u trainen? Op maandag en donderdag.\nWaarom wilt u lid worden? Ik wil meer sporten en nieuwe mensen leren kennen."},
 {kind:"msg", title:"E-mail aan de verhuurder: lekkage", prompt:"Er lekt water uit het plafond van je badkamer. Schrijf een e-mail aan je verhuurder, mevrouw Smit.", checklist:["Schrijf wat het probleem is.","Schrijf sinds wanneer.","Vraag wanneer er iemand komt.","Begin en eindig netjes."], minWords:35, model:"Beste mevrouw Smit,\n\nSinds gisteren lekt er water uit het plafond van mijn badkamer. Er staat nu een emmer onder, maar het wordt steeds erger. Wanneer kan er iemand komen om het te repareren? Ik ben elke dag na vijf uur thuis.\n\nMet vriendelijke groet,\nMei Lin"},
 {kind:"msg", title:"Bericht aan een vriend: verhuisd", prompt:"Je bent verhuisd. Schrijf een bericht aan je vriend Daan en nodig hem uit.", checklist:["Vertel dat je verhuisd bent.","Beschrijf je nieuwe huis.","Nodig Daan uit: welke dag en hoe laat."], minWords:35, model:"Hoi Daan,\n\nIk ben verhuisd! Ik woon nu in een appartement in het centrum van Delft. Het heeft twee slaapkamers en een groot balkon met veel zon. Kom je zaterdag om vier uur een drankje doen? Dan laat ik je alles zien.\n\nGroetjes,\nMei"},
 {kind:"msg", title:"E-mail aan school: vrij vragen", prompt:"Je broer trouwt op vrijdag 14 juni. Je wilt dat je dochter Lily die dag vrij krijgt. Schrijf een e-mail aan de directeur.", checklist:["Schrijf wie je bent.","Schrijf waarom Lily vrij moet hebben.","Schrijf welke dag.","Vraag om toestemming."], minWords:35, model:"Beste meneer Jansen,\n\nIk ben de moeder van Lily uit groep 4. Op vrijdag 14 juni trouwt mijn broer. De bruiloft is in Antwerpen en we willen er met het hele gezin naartoe. Mag Lily die dag vrij hebben?\n\nMet vriendelijke groet,\nMei Lin"},
 {kind:"msg", title:"Reageren op een vacature", prompt:"Je hebt een vacature gezien voor een baan in een boekwinkel. Schrijf een korte e-mail.", checklist:["Schrijf voor welke baan je reageert.","Schrijf waarom je deze baan wilt.","Vertel over je ervaring.","Schrijf wanneer je kunt werken."], minWords:35, model:"Geachte heer, mevrouw,\n\nIk reageer op uw vacature voor een medewerker in de boekwinkel. Ik lees zelf veel en ik help graag klanten. Ik heb twee jaar in een supermarkt gewerkt. Ik kan op zaterdag en op drie doordeweekse dagen werken.\n\nMet vriendelijke groet,\nMei Lin"}
);
X.A2.speak.push(
 {q:"U bent op het station. Uw trein rijdt niet. Wat vraagt u aan een medewerker?", model:"Pardon, mijn trein naar Utrecht rijdt niet. Hoe kom ik daar nu het snelst?"},
 {q:"Uw collega vraagt: wat ga je doen in de vakantie?", model:"Ik ga twee weken naar mijn familie. Daarna blijf ik thuis en ga ik veel fietsen."},
 {q:"Vertel over een plek in uw woonplaats die u mooi vindt.", model:"Ik ben graag in het park bij mij in de buurt. Daar kan ik wandelen, en als het mooi weer is, lees ik er een boek."},
 {q:"Een vriend vraagt: zullen we vrijdag samen eten? U kunt niet. Wat zegt u?", model:"Wat leuk, maar vrijdag kan ik helaas niet, want ik moet werken. Kan het zaterdag ook?"},
 {q:"U bent in een restaurant. Uw eten is koud. Wat zegt u tegen de ober?", model:"Pardon, mijn eten is koud. Kunt u het nog even warm maken?"},
 {q:"Vertel hoe een gewone dag bij u eruitziet.", model:"Ik sta om zeven uur op, ontbijt en fiets naar mijn werk. 's Avonds kook ik en soms kijk ik een serie."},
 {q:"Wat is een verschil tussen uw land en Nederland?", model:"In Nederland fietst bijna iedereen. In mijn land gaan de meeste mensen met de auto of de bus."},
 {q:"U wilt een kamer huren. U belt de verhuurder. Wat vraagt u?", model:"Goedemiddag, ik bel over de kamer. Is hij nog vrij? En wat kost hij per maand, met gas en licht?"},
 {q:"Uw buurman heeft 's avonds vaak harde muziek aan. Wat zegt u tegen hem?", model:"Hallo, mag ik iets vragen? Ik hoor 's avonds vaak harde muziek. Ik moet vroeg op. Kunt u na tien uur wat zachter doen?"},
 {q:"De dokter vraagt: gebruikt u medicijnen?", model:"Nee, ik gebruik geen medicijnen. Alleen soms paracetamol als ik hoofdpijn heb."},
 {q:"Vertel over een feest dat u leuk vond.", model:"Vorig jaar was ik op de bruiloft van mijn nicht. Er was lekker eten en we hebben de hele avond gedanst."},
 {q:"Wat doet u als u ziek bent en niet kunt werken?", model:"Dan bel ik 's ochtends mijn leidinggevende en meld ik me ziek. Als het lang duurt, ga ik naar de huisarts."},
 {q:"U bent in een kledingwinkel en u zoekt een andere maat. Wat vraagt u?", model:"Pardon, heeft u deze broek ook in een kleinere maat?"},
 {q:"Uw collega is jarig. Wat zegt u?", model:"Gefeliciteerd! Heb je vandaag nog leuke plannen?"},
 {q:"Wat vindt u moeilijk aan de Nederlandse taal?", model:"Ik vind de uitspraak moeilijk, vooral de g en de ui. En de en het vind ik ook lastig."},
 {q:"Hoe ziet uw ideale weekend eruit?", model:"Op zaterdag slaap ik uit en ga ik naar de markt. Op zondag maak ik een lange fietstocht langs het water."},
 {q:"Het is nacht. Uw kind is ziek en u maakt zich zorgen. Wie belt u?", model:"Dan bel ik de huisartsenpost. Als het levensgevaarlijk is, bel ik 112."}
);
X.A2.knm.push(
 {q:"Hoe vaak zijn er normaal verkiezingen voor de Tweede Kamer?", opts:["elke vier jaar","elk jaar","elke tien jaar"], a:0, explain:"Every four years, or earlier if the government falls."},
 {q:"Wat betekent vrijheid van godsdienst?", opts:["Iedereen mag zelf kiezen welk geloof hij heeft, of geen geloof.","Iedereen moet naar de kerk.","Geloof is verboden."], a:0},
 {q:"Uw buren hebben vaak 's nachts feest en u kunt niet slapen. Wat doet u eerst?", opts:["Rustig met de buren praten.","Meteen 112 bellen.","Een boze brief aan de krant schrijven."], a:0, explain:"Talk first. If that doesn't help, many municipalities offer buurtbemiddeling (neighbour mediation)."},
 {q:"Wie is het staatshoofd van Nederland?", opts:["de koning","de minister-president","de burgemeester van Amsterdam"], a:0, explain:"The Netherlands is a constitutional monarchy. The king is head of state; the prime minister leads the government."},
 {q:"In welke stad zitten de regering en het parlement?", opts:["Amsterdam","Den Haag","Utrecht"], a:1},
 {q:"Hoeveel provincies heeft Nederland?", opts:["10","12","15"], a:1},
 {q:"Hoeveel leden heeft de Tweede Kamer?", opts:["75","100","150"], a:2, explain:"The Tweede Kamer has 150 members, elected at least every four years. The Eerste Kamer has 75."},
 {q:"Wie leidt de regering?", opts:["de minister-president","de koning","de voorzitter van de Tweede Kamer"], a:0},
 {q:"Wat doet de Tweede Kamer?", opts:["Ze controleert de regering en maakt samen met de regering wetten.","Ze benoemt de burgemeesters.","Ze spreekt recht in rechtszaken."], a:0},
 {q:"Wie kiest de leden van de gemeenteraad?", opts:["de koning","de inwoners van de gemeente","de burgemeester"], a:1},
 {q:"Hoe wordt een burgemeester in Nederland gekozen?", opts:["De inwoners kiezen de burgemeester bij verkiezingen.","De regering (de Kroon) benoemt de burgemeester.","De koning kiest de burgemeester alleen."], a:1, explain:"A mayor is appointed by the Crown, usually after a recommendation by the municipal council."},
 {q:"U woont al vijf jaar legaal in Nederland, maar heeft niet de Nederlandse nationaliteit. Mag u stemmen voor de gemeenteraad?", opts:["Ja.","Nee, nooit.","Alleen als u getrouwd bent met een Nederlander."], a:0, explain:"After five years of legal residence, non-EU residents may vote in municipal elections. EU citizens may vote in them straight away."},
 {q:"Wat staat er in artikel 1 van de Grondwet?", opts:["Iedereen in Nederland wordt in gelijke gevallen gelijk behandeld. Discriminatie is verboden.","Iedereen moet Nederlands spreken.","De koning maakt de wetten."], a:0},
 {q:"Mogen twee mannen of twee vrouwen in Nederland met elkaar trouwen?", opts:["Ja.","Nee.","Alleen in Amsterdam."], a:0, explain:"In 2001 the Netherlands became the first country to allow same-sex marriage."},
 {q:"Wat viert Nederland op 5 mei?", opts:["Bevrijdingsdag: het einde van de Duitse bezetting in 1945","de verjaardag van de koning","Sinterklaas"], a:0},
 {q:"Wanneer is pakjesavond met Sinterklaas?", opts:["5 december","25 december","6 januari"], a:0},
 {q:"Wat is Keti Koti?", opts:["De herdenking en viering van het einde van de slavernij, op 1 juli.","Een Surinaams gerecht.","Een feest op Koningsdag."], a:0, explain:"On 1 July 1863 slavery was abolished in Suriname and the Dutch Caribbean. Keti Koti means 'broken chains'."},
 {q:"Van wanneer tot wanneer was Nederland bezet door Duitsland?", opts:["1940 – 1945","1914 – 1918","1950 – 1955"], a:0},
 {q:"Welke periode noemen we de Gouden Eeuw?", opts:["de 17e eeuw","de 20e eeuw","de 15e eeuw"], a:0, explain:"The 1600s: a time of trade, science and painters such as Rembrandt and Vermeer."},
 {q:"Welke taal is naast het Nederlands ook een officiële taal in de provincie Friesland?", opts:["Fries","Duits","Engels"], a:0},
 {q:"Welk deel van Nederland ligt ongeveer onder de zeespiegel?", opts:["ongeveer een kwart","bijna niets","bijna alles"], a:0, explain:"About a quarter of the country lies below sea level. Dikes, dunes and pumps keep it dry."},
 {q:"Waarom zijn de Deltawerken gebouwd?", opts:["Om het land te beschermen tegen overstromingen uit zee.","Voor schepen naar Duitsland.","Om elektriciteit te maken."], a:0, explain:"They were built after the flood disaster of 1953 (de Watersnoodramp)."},
 {q:"Wat doet een waterschap?", opts:["Het zorgt voor de dijken, de waterstand en schoon water in sloten en rivieren.","Het verkoopt water in flessen.","Het regelt de bussen en treinen."], a:0, explain:"You pay a water board tax, and you can vote in water board elections."},
 {q:"Van welke leeftijd tot welke leeftijd geldt de leerplicht?", opts:["van 5 tot 16 jaar","van 4 tot 12 jaar","van 6 tot 18 jaar"], a:0, explain:"Leerplicht runs from age 5 until the end of the school year in which a child turns 16. After that, young people without a basic diploma must keep learning until 18."},
 {q:"U wilt een week eerder op vakantie, buiten de schoolvakantie. Mag uw kind dan van school wegblijven?", opts:["Alleen met toestemming van de directeur, in bijzondere gevallen.","Ja, als u het de juf vertelt.","Ja, dat mag altijd."], a:0, explain:"Without permission this is unauthorised absence. The school must report it and parents can get a fine."},
 {q:"Hoeveel groepen heeft de basisschool?", opts:["6","8","10"], a:1, explain:"Groep 1 to groep 8, usually from age 4 to 12."},
 {q:"Welke soorten middelbare school zijn er?", opts:["vmbo, havo en vwo","alleen de universiteit","alleen het mbo"], a:0, explain:"Vmbo is pre-vocational, havo is senior general and vwo is pre-university. Mbo, hbo and university come after."},
 {q:"Waar gaan ouders met een baby naartoe voor controles en vaccinaties?", opts:["het consultatiebureau","de apotheek","de tandarts"], a:0},
 {q:"Wie betaalt de kinderbijslag?", opts:["de SVB (Sociale Verzekeringsbank)","de school","de werkgever"], a:0},
 {q:"U heeft kinderopvang nodig omdat u werkt. Kunt u hulp krijgen bij de kosten?", opts:["Ja, misschien kinderopvangtoeslag.","Nee, nooit.","Alleen als u niet werkt."], a:0},
 {q:"U wordt werkloos. Wie betaalt een WW-uitkering?", opts:["het UWV","de gemeente","de bank"], a:0, explain:"UWV handles unemployment benefit (WW). Social assistance (bijstand) comes from the municipality."},
 {q:"U heeft geen werk en geen geld. Waar vraagt u bijstand aan?", opts:["bij de gemeente","bij de Belastingdienst","bij de politie"], a:0},
 {q:"Vanaf welke leeftijd krijgen mensen in 2026 AOW (staatspensioen)?", opts:["67 jaar","60 jaar","70 jaar"], a:0},
 {q:"Zit de tandarts voor volwassenen in de basisverzekering?", opts:["Nee, daarvoor heeft u een aanvullende verzekering nodig.","Ja, alles wordt betaald.","Alleen voor mensen boven de 65."], a:0, explain:"For children under 18, the dentist is covered by the basic insurance. Adults usually need extra insurance."},
 {q:"Wat is het eigen risico?", opts:["Een deel van de zorgkosten dat u elk jaar zelf betaalt.","De premie die u elke maand betaalt.","Een boete van de dokter."], a:0, explain:"A visit to your huisarts doesn't count towards the eigen risico."},
 {q:"Het is zaterdagnacht en uw kind heeft hoge koorts. Wie belt u?", opts:["de huisartsenpost","uw eigen huisarts, op maandag","de apotheek"], a:0, explain:"Outside office hours you call the huisartsenpost. In a life-threatening situation, call 112."},
 {q:"In welke situatie belt u 112?", opts:["Bij levensgevaar, brand of een misdrijf dat nu gebeurt.","Als uw fiets weg is.","Als u een vraag heeft over belasting."], a:0},
 {q:"U wilt de politie spreken, maar het is geen spoed. Welk nummer belt u?", opts:["0900-8844","112","113"], a:0, explain:"113 is the suicide prevention line."},
 {q:"Uw fiets is gestolen. Wat kunt u doen?", opts:["Aangifte doen bij de politie, ook online.","Niets.","Het melden bij de huisarts."], a:0},
 {q:"Vanaf welke leeftijd moet u een identiteitsbewijs kunnen laten zien?", opts:["vanaf 14 jaar","vanaf 18 jaar","vanaf 12 jaar"], a:0},
 {q:"Mag u fietsen met uw telefoon in uw hand?", opts:["Nee, dat is verboden.","Ja.","Alleen overdag."], a:0, explain:"Since 2019 you can get a fine for holding a phone while cycling."},
 {q:"Vanaf welke leeftijd mag je alcohol en tabak kopen?", opts:["16","18","21"], a:1},
 {q:"Voor welke datum moet u meestal uw belastingaangifte doen?", opts:["voor 1 mei","voor 1 januari","voor 1 september"], a:0, explain:"You can ask for more time (uitstel)."},
 {q:"U heeft een conflict met uw verhuurder over de hoogte van de huur. Waar kunt u terecht?", opts:["bij de Huurcommissie","bij de huisarts","bij de Belastingdienst"], a:0},
 {q:"U huurt een huis. Wat is de borg?", opts:["Geld dat u vooraf betaalt en terugkrijgt als u zonder schade vertrekt.","De huur van de laatste maand.","Een boete."], a:0},
 {q:"Hoeveel vakantiedagen heeft een werknemer met een fulltime baan minimaal per jaar?", opts:["10","20","30"], a:1, explain:"By law, at least four times the number of days you work per week: 20 days for a five-day week."},
 {q:"Wat is vakantiegeld?", opts:["Extra loon van minimaal 8% van uw jaarsalaris, meestal in mei of juni.","Geld van de gemeente voor een reis.","Geld dat u na de vakantie terugbetaalt."], a:0},
 {q:"U bent ziek en kunt niet werken. Wat doet u?", opts:["U meldt zich zo snel mogelijk ziek bij uw werkgever.","U blijft thuis en zegt niets.","U belt de gemeente."], a:0},
 {q:"Hoe heet het overzicht van uw salaris dat u elke maand krijgt?", opts:["de loonstrook","de factuur","het huurcontract"], a:0},
 {q:"U wilt een eigen bedrijf beginnen. Waar moet u zich inschrijven?", opts:["bij de Kamer van Koophandel (KvK)","bij de huisarts","bij de bibliotheek"], a:0},
 {q:"Hoe lang is het zwangerschaps- en bevallingsverlof minimaal?", opts:["16 weken","4 weken","1 jaar"], a:0},
 {q:"Wat is mantelzorg?", opts:["Onbetaalde zorg voor een familielid, vriend of buur die ziek is.","Een soort verzekering.","Zorg in het ziekenhuis."], a:0},
 {q:"U heeft een sollicitatiegesprek. Hoe begroet u de werkgever?", opts:["U geeft een hand en zegt uw naam.","U geeft drie zoenen.","U zegt niets."], a:0},
 {q:"U bent op een verjaardag. Wat is gebruikelijk?", opts:["U feliciteert de jarige en ook de familie.","U feliciteert alleen de jarige als u hem goed kent.","U neemt nooit een cadeau mee."], a:0, explain:"At Dutch birthdays you also congratulate relatives: 'Gefeliciteerd met je zoon!'"},
 {q:"Wanneer zegt u meestal 'u' en niet 'je'?", opts:["tegen oudere mensen, onbekenden en in formele situaties","tegen vrienden","tegen kinderen"], a:0},
 {q:"Wat is statiegeld?", opts:["Geld dat u terugkrijgt als u lege flessen of blikjes inlevert.","Een parkeerboete.","Korting in de winkel."], a:0},
 {q:"Waar gooit u schillen van groente en fruit weg?", opts:["in de gft-bak","in de glasbak","in de papierbak"], a:0}
);
})(window.EXAM);

/* ---- Extra practice set (round 3) ---- */
(function(X){
X.A1.read.push(
 {title:"Bordje in de trein", text:"Stiltecoupé\nHier niet bellen.\nGeen muziek.\nPraat zachtjes.", qs:[
  {q:"Wat mag je niet doen in deze coupé?", opts:["zitten","bellen","lezen"], a:1, explain:"stilte = silence."}]},
 {title:"Boodschappenlijstje", text:"Boodschappen voor zaterdag:\n- 1 brood\n- 6 eieren\n- 2 liter melk\n- kaas\n- appels\n- koffie", qs:[
  {q:"Hoeveel eieren staan er op het lijstje?", opts:["twee","zes","tien"], a:1},
  {q:"Wat staat er niet op het lijstje?", opts:["melk","thee","koffie"], a:1}]},
 {title:"Bericht van de bibliotheek", text:"Beste lezer,\nUw boek is binnen! U kunt het ophalen tot en met vrijdag.\nOpeningstijden: ma t/m za 10.00 – 17.00 uur.", qs:[
  {q:"Wat kan de lezer doen?", opts:["een boek ophalen","een boek terugbrengen","een boek kopen"], a:0},
  {q:"Tot wanneer kan dat?", opts:["tot maandag","tot en met vrijdag","tot en met zondag"], a:1}]},
 {title:"Verjaardagskalender", text:"Januari\n4  Oma\n12  Jan\n23  Fatima\nFebruari\n2  Papa\n19  Lotte", qs:[
  {q:"Wanneer is Fatima jarig?", opts:["4 januari","23 januari","19 februari"], a:1},
  {q:"Wie is er jarig op 2 februari?", opts:["papa","oma","Lotte"], a:0}]},
 {title:"Parkeren", text:"Parkeren\nma t/m za 9.00 – 18.00 uur: € 2,50 per uur\nzondag: gratis\nBetalen met de app of bij de automaat.", qs:[
  {q:"Wat kost parkeren op zondag?", opts:["niets","€ 2,50 per uur","€ 9,00"], a:0, explain:"gratis = free."},
  {q:"Hoe kun je betalen?", opts:["alleen contant","met de app of bij de automaat","bij de politie"], a:1}]}
);
X.A1.listen.push(
 {title:"In het restaurant", lines:[["Ober","Wat wilt u drinken?"],["Vrouw","Een glas witte wijn, graag. En mijn man wil een biertje."],["Ober","Komt eraan!"]], qs:[
  {q:"Wat drinkt de vrouw?", opts:["rode wijn","witte wijn","bier"], a:1},
  {q:"Wat drinkt de man?", opts:["water","wijn","bier"], a:2}]},
 {title:"De weg vragen", lines:[["Man","Pardon, waar is de bibliotheek?"],["Vrouw","Ga hier rechtdoor en dan de tweede straat links. De bibliotheek is naast de kerk."]], qs:[
  {q:"Welke straat moet de man in?", opts:["de eerste straat rechts","de tweede straat links","de tweede straat rechts"], a:1},
  {q:"Waar is de bibliotheek?", opts:["naast de kerk","naast het station","tegenover de school"], a:0}]},
 {title:"Bij de dokter", lines:[["Assistente","Huisartsenpraktijk, goedemorgen."],["Man","Goedemorgen, ik wil graag een afspraak maken. Ik heb pijn in mijn rug."],["Assistente","Kunt u morgen om half elf?"],["Man","Ja, dat is goed."]], qs:[
  {q:"Waar heeft de man pijn?", opts:["in zijn hoofd","in zijn rug","in zijn buik"], a:1},
  {q:"Wanneer is de afspraak?", opts:["vandaag om half elf","morgen om half elf","morgen om elf uur"], a:1}]},
 {title:"Een berichtje van mama", lines:[["Moeder","Hoi schat, ik ben om zes uur thuis. Wil jij de aardappels vast schillen? Tot straks!"]], qs:[
  {q:"Hoe laat is moeder thuis?", opts:["om vijf uur","om zes uur","om zeven uur"], a:1},
  {q:"Wat moet het kind doen?", opts:["boodschappen doen","aardappels schillen","de tafel dekken"], a:1}]},
 {title:"De vergadering", lines:[["Chef","Morgen begint de vergadering om negen uur, niet om tien uur."],["Vrouw","Oké, dan ben ik er om kwart voor negen."]], qs:[
  {q:"Hoe laat begint de vergadering?", opts:["om negen uur","om tien uur","om kwart voor negen"], a:0}]}
);
X.A2.read.push(
 {title:"Brief van de zorgverzekeraar", text:"Beste heer Demir,\n\nVanaf 1 januari wordt de premie van uw basisverzekering € 3 per maand hoger. U betaalt dan € 142 per maand. Uw eigen risico blijft hetzelfde.\nWilt u overstappen naar een andere verzekeraar? Dat kan. Zeg uw verzekering dan uiterlijk 31 december op.\n\nMet vriendelijke groet,\nZorgverzekeraar Gezond Samen", qs:[
  {q:"Wat verandert er op 1 januari?", opts:["De premie wordt hoger.","Het eigen risico wordt hoger.","Er verandert niets."], a:0},
  {q:"Meneer Demir wil een andere verzekeraar. Wanneer moet hij uiterlijk opzeggen?", opts:["op 1 januari","op 31 december","op 31 januari"], a:1}]},
 {title:"Vrijwilligers gezocht", text:"Buurthuis De Brug zoekt vrijwilligers!\n\nWij zoeken mensen die willen helpen bij:\n- het taalcafé op woensdagavond\n- de kledingruil op de eerste zaterdag van de maand\n- de maaltijd voor ouderen op vrijdag\nJe hoeft geen ervaring te hebben. Je krijgt geen salaris, maar wel een vrijwilligersvergoeding, gezellige collega's en een gratis cursus EHBO.\nMeer weten? Loop eens binnen bij de balie.", qs:[
  {q:"Wanneer is het taalcafé?", opts:["op woensdagavond","op vrijdag","op de eerste zaterdag van de maand"], a:0},
  {q:"Wat krijgen vrijwilligers?", opts:["een salaris","een vrijwilligersvergoeding en een gratis cursus","een gratis maaltijd elke dag"], a:1},
  {q:"Heb je ervaring nodig?", opts:["Ja, minstens een jaar.","Nee.","Alleen voor het taalcafé."], a:1}]},
 {title:"Huisartsenpraktijk: telefoontijden", text:"Huisartsenpraktijk Lindestad\n\nAfspraak maken: bel tussen 8.00 en 10.00 uur.\nUitslagen van onderzoek: bel tussen 13.00 en 14.00 uur.\nHerhaalrecepten: bestel via de website, minstens 2 werkdagen van tevoren.\nSpoed: kies optie 1, dan wordt u meteen geholpen.\n's Avonds, 's nachts en in het weekend: bel de huisartsenpost.", qs:[
  {q:"Je wilt de uitslag van je bloedonderzoek weten. Wanneer bel je?", opts:["tussen 8.00 en 10.00 uur","tussen 13.00 en 14.00 uur","'s avonds"], a:1},
  {q:"Je hebt nieuwe medicijnen nodig, dezelfde als vorige keer. Wat doe je?", opts:["Je bestelt ze via de website, twee werkdagen van tevoren.","Je kiest optie 1.","Je belt de huisartsenpost."], a:0},
  {q:"Het is zondag en je bent erg ziek. Wie bel je?", opts:["de praktijk, optie 1","de huisartsenpost","de apotheek"], a:1}]},
 {title:"Bericht van je taalschool", text:"Beste cursisten,\n\nDe les van donderdag 7 maart gaat niet door, want de docent is ziek. We halen de les in op donderdag 4 april, op de normale tijd.\nWilt u het huiswerk van hoofdstuk 6 wel maken? U kunt het inleveren via de digitale leeromgeving.\n\nMet vriendelijke groet,\nTaalschool Lindestad", qs:[
  {q:"Waarom gaat de les niet door?", opts:["Het is vakantie.","De docent is ziek.","Het lokaal is dicht."], a:1},
  {q:"Wanneer is de extra les?", opts:["donderdag 7 maart","donderdag 4 april","vrijdag 8 maart"], a:1},
  {q:"Wat moeten de cursisten doen?", opts:["niets","het huiswerk van hoofdstuk 6 maken","de docent bellen"], a:1}]},
 {title:"Parkeervergunning aanvragen", text:"Woont u in het centrum van Lindestad en heeft u een auto? Dan kunt u een parkeervergunning aanvragen.\n- U vraagt de vergunning online aan met uw DigiD.\n- De auto moet op uw naam staan, of u moet een verklaring van uw werkgever hebben (bij een auto van de zaak).\n- Per adres krijgt u maximaal twee vergunningen.\n- De vergunning kost € 90 per jaar.\nLet op: er is een wachtlijst voor de tweede vergunning.", qs:[
  {q:"Hoe vraag je een parkeervergunning aan?", opts:["online, met DigiD","bij de politie","bij een parkeerautomaat"], a:0},
  {q:"Hoeveel vergunningen kun je maximaal per adres krijgen?", opts:["één","twee","drie"], a:1},
  {q:"Voor welke vergunning moet je soms wachten?", opts:["voor de eerste","voor de tweede","voor geen enkele"], a:1}]},
 {title:"Uit het huurcontract", text:"Artikel 4. De huurder betaalt de huur vóór de eerste dag van elke maand.\nArtikel 5. Huisdieren zijn alleen toegestaan met schriftelijke toestemming van de verhuurder.\nArtikel 6. De huurder mag de woning niet aan iemand anders verhuren (onderhuur).\nArtikel 7. Kleine reparaties, zoals een lekkende kraan of een kapotte lamp, betaalt de huurder zelf.", qs:[
  {q:"Wanneer moet je de huur betalen?", opts:["vóór de eerste dag van de maand","aan het einde van de maand","wanneer je wilt"], a:0},
  {q:"Je wilt een kat. Wat moet je doen?", opts:["Niets, dat mag altijd.","Om schriftelijke toestemming vragen aan de verhuurder.","Het melden bij de gemeente."], a:1},
  {q:"De kraan in de keuken lekt een beetje. Wie betaalt de reparatie?", opts:["de verhuurder","de huurder","de gemeente"], a:1}]},
 {title:"Op de verpakking", text:"Paracetamol 500 mg\nVolwassenen: 1 of 2 tabletten per keer.\nNeem niet meer dan 6 tabletten per 24 uur.\nWacht minstens 4 uur tussen twee keer innemen.\nBewaren beneden 25 °C, buiten het bereik van kinderen.", qs:[
  {q:"Hoeveel tabletten mag een volwassene maximaal per dag nemen?", opts:["2","4","6"], a:2},
  {q:"Je nam om 8.00 uur twee tabletten. Wanneer mag je weer?", opts:["om 10.00 uur","om 12.00 uur","morgen"], a:1},
  {q:"Waar bewaar je de tabletten?", opts:["op een warme plek","op een plek waar kinderen er niet bij kunnen","in de zon"], a:1}]},
 {title:"Activiteiten in de bibliotheek", text:"Programma maart\n- Elke dinsdag 10.00 uur: Voorlezen voor peuters (gratis)\n- Woensdag 13 maart 19.30 uur: Lezing over de geschiedenis van Lindestad (€ 5, leden gratis)\n- Elke donderdag 14.00 uur: Digitaal Café: hulp bij je computer, telefoon of DigiD (gratis, zonder afspraak)\nAanmelden voor de lezing via de balie of de website.", qs:[
  {q:"Je hebt hulp nodig met DigiD. Wanneer ga je?", opts:["op dinsdag om 10.00 uur","op donderdag om 14.00 uur","op woensdag 13 maart"], a:1},
  {q:"Wat kost de lezing voor leden?", opts:["niets","€ 5","€ 13"], a:0},
  {q:"Voor welke activiteit moet je je aanmelden?", opts:["het voorlezen","de lezing","het Digitaal Café"], a:1}]}
);
X.A2.listen.push(
 {title:"Bij de kassa van het zwembad", lines:[["Medewerker","Goedemiddag, wat mag het zijn?"],["Vrouw","Ik wil graag een tienrittenkaart. Hoeveel kost die?"],["Medewerker","Veertig euro. Daarmee kunt u tien keer zwemmen. U spaart dus acht euro."],["Vrouw","Mooi, dan neem ik er een. Is het zwembad morgen ook open?"],["Medewerker","Ja, maar morgen tot twaalf uur alleen voor zwemles."]], qs:[
  {q:"Wat koopt de vrouw?", opts:["een jaarabonnement","een tienrittenkaart","een kaartje voor één keer"], a:1},
  {q:"Wat kost één keer zwemmen zonder kaart?", opts:["€ 4,00","€ 4,80","€ 8,00"], a:1, explain:"€ 40 + € 8 saved = € 48 for ten swims, so € 4,80 each."},
  {q:"Wat is er morgen tot twaalf uur?", opts:["zwemles","schoonmaak","niets"], a:0}]},
 {title:"Een voicemail van de tandarts", lines:[["Assistente","Goedemiddag, u spreekt met de tandartspraktijk. Dit is een herinnering voor uw afspraak van donderdag om tien over drie. Wilt u een geldig identiteitsbewijs meenemen? Kunt u niet komen, bel ons dan uiterlijk woensdag. Tot donderdag!"]], qs:[
  {q:"Wanneer is de afspraak?", opts:["woensdag om 15.10 uur","donderdag om 15.10 uur","donderdag om 14.50 uur"], a:1, explain:"tien over drie = 15.10."},
  {q:"Wat moet je meenemen?", opts:["een identiteitsbewijs","je tandenborstel","een verwijsbrief"], a:0}]},
 {title:"Het tienminutengesprek", lines:[["Juf","Fijn dat u er bent. Met rekenen gaat het heel goed met Noah."],["Moeder","Wat fijn. En met lezen?"],["Juf","Lezen vindt hij nog moeilijk. Zou u thuis elke dag een kwartiertje met hem willen lezen?"],["Moeder","Ja, dat kan. Na het eten, voor het slapengaan."]], qs:[
  {q:"Waar is Noah goed in?", opts:["lezen","rekenen","gym"], a:1},
  {q:"Wat vraagt de juf aan de moeder?", opts:["Elke dag een kwartier met Noah lezen.","Een bijlesleraar zoeken.","Noah eerder naar bed brengen."], a:0}]},
 {title:"Op het vliegveld", lines:[["Omroeper","Passagiers van vlucht 452 naar Lissabon: let op. Uw vlucht vertrekt niet van gate D4, maar van gate F7. Het instappen begint over twintig minuten."]], qs:[
  {q:"Wat verandert er?", opts:["de tijd","de gate","de bestemming"], a:1},
  {q:"Van welke gate vertrekt de vlucht nu?", opts:["D4","F7","F4"], a:1},
  {q:"Wanneer begint het instappen?", opts:["nu","over twintig minuten","over twee uur"], a:1}]},
 {title:"Bij de fietsenmaker", lines:[["Fietsenmaker","Uw achterband is lek en uw remmen zijn versleten."],["Man","Wat kost dat samen?"],["Fietsenmaker","De band plakken is tien euro, nieuwe remblokjes vijftien. Samen vijfentwintig euro."],["Man","Prima. Wanneer is hij klaar?"],["Fietsenmaker","Morgenmiddag na drieën."]], qs:[
  {q:"Wat is er mis met de fiets?", opts:["de verlichting en de bel","een lekke band en versleten remmen","het slot"], a:1},
  {q:"Wat kost de reparatie?", opts:["€ 10","€ 15","€ 25"], a:2},
  {q:"Wanneer kan de man zijn fiets ophalen?", opts:["vandaag","morgen na drie uur","morgenochtend"], a:1}]},
 {title:"Ruilen van dienst", lines:[["Collega","Hoi, met Joyce. Zou jij zaterdag mijn dienst kunnen overnemen? Mijn zus gaat trouwen."],["Man","Zaterdag? Dat kan. Dan werk jij volgende week dinsdag voor mij?"],["Collega","Afgesproken! Ik zeg het tegen de planner."]], qs:[
  {q:"Waarom kan Joyce zaterdag niet werken?", opts:["Ze is ziek.","Haar zus gaat trouwen.","Ze gaat op vakantie."], a:1},
  {q:"Wat doet Joyce terug?", opts:["Ze werkt dinsdag voor hem.","Ze betaalt hem.","Niets."], a:0}]},
 {title:"Verkeersinformatie", lines:[["Radio","En dan het verkeer. Op de A13 van Rotterdam naar Den Haag staat een file van acht kilometer, door een ongeluk bij Delft. U verliest daar ongeveer een half uur. Ook op de A4 is het druk door werkzaamheden."]], qs:[
  {q:"Waarom is er een file op de A13?", opts:["door werkzaamheden","door een ongeluk","door het weer"], a:1},
  {q:"Hoeveel tijd verlies je ongeveer?", opts:["acht minuten","een half uur","een uur"], a:1}]},
 {title:"Bellen met de woningcorporatie", lines:[["Medewerker","Woningcorporatie Thuis, goedemorgen."],["Vrouw","Goedemorgen, de verwarming in mijn woning doet het al twee dagen niet. Het is erg koud."],["Medewerker","Dat is vervelend. Er komt vandaag nog een monteur, tussen één en vijf uur. Bent u dan thuis?"],["Vrouw","Ja, ik werk vandaag thuis."]], qs:[
  {q:"Wat is het probleem?", opts:["Er is een lekkage.","De verwarming doet het niet.","De deur gaat niet open."], a:1},
  {q:"Wanneer komt de monteur?", opts:["morgenochtend","vandaag tussen één en vijf uur","over twee dagen"], a:1}]}
);
X.A2.knm.push(
 {q:"Wie kiest de leden van de Eerste Kamer?", opts:["de leden van de Provinciale Staten","alle kiezers rechtstreeks","de koning"], a:0, explain:"Voters elect the Provinciale Staten, and those members elect the Eerste Kamer."},
 {q:"Wat doet een rechter?", opts:["Hij beslist in rechtszaken en is onafhankelijk van de regering.","Hij maakt nieuwe wetten.","Hij int de belasting."], a:0},
 {q:"Wat betekent 'scheiding van kerk en staat'?", opts:["De overheid en religies bemoeien zich niet met elkaars zaken.","De kerk betaalt de overheid.","Kerken zijn verboden."], a:0},
 {q:"Mag een werkgever u weigeren omdat u een hoofddoek draagt?", opts:["Meestal niet: dat is discriminatie op grond van godsdienst.","Ja, altijd.","Alleen in winkels."], a:0, explain:"There are a few exceptions, for jobs with a strictly neutral uniform such as police officers and judges."},
 {q:"Waar kunt u melden dat u bent gediscrimineerd?", opts:["bij een meldpunt discriminatie of bij de politie","bij de bibliotheek","nergens"], a:0},
 {q:"Is huiselijk geweld strafbaar in Nederland?", opts:["Ja, altijd.","Nee, niet als het thuis gebeurt.","Alleen als het vaak gebeurt."], a:0, explain:"Veilig Thuis (0800-2000) gives advice and help, also anonymously."},
 {q:"Vanaf welke leeftijd mag je trouwen in Nederland?", opts:["16 jaar","18 jaar","21 jaar"], a:1},
 {q:"Wat is een samenlevingscontract?", opts:["Afspraken tussen partners die samenwonen zonder te trouwen.","Een huurcontract.","Een arbeidscontract."], a:0},
 {q:"U heeft een baby gekregen. Wat moet u doen?", opts:["De geboorte binnen drie werkdagen aangeven bij de gemeente.","Niets, het ziekenhuis regelt alles.","Binnen een jaar een brief sturen aan de koning."], a:0},
 {q:"Wat doet een leerplichtambtenaar?", opts:["Hij controleert of kinderen naar school gaan.","Hij geeft les.","Hij maakt het schoolplein schoon."], a:0},
 {q:"Wie geeft in groep 8 het advies voor de middelbare school?", opts:["de basisschool","de gemeente","de ouders zelf"], a:0},
 {q:"Wat is het mbo?", opts:["Middelbaar beroepsonderwijs: een praktische opleiding voor een beroep.","De universiteit.","De basisschool."], a:0},
 {q:"Wat doet de jeugdarts van de GGD?", opts:["Hij controleert de groei en gezondheid van kinderen.","Hij geeft rekenles.","Hij trekt tanden."], a:0},
 {q:"U wilt naar een specialist in het ziekenhuis. Wat heeft u meestal nodig?", opts:["een verwijzing van de huisarts","een brief van de gemeente","niets"], a:0},
 {q:"Waar haalt u medicijnen die de huisarts heeft voorgeschreven?", opts:["bij de apotheek","bij de supermarkt","bij het consultatiebureau"], a:0},
 {q:"Wat is zorgtoeslag?", opts:["Een bijdrage van de overheid voor de premie van uw zorgverzekering, als uw inkomen laag is.","Een extra verzekering voor de tandarts.","Een boete als u te laat betaalt."], a:0},
 {q:"Wat is een cao?", opts:["Afspraken over loon en werktijden tussen werkgevers en vakbonden.","Een soort belasting.","Een diploma."], a:0},
 {q:"Wat doet een vakbond?", opts:["Hij komt op voor de belangen van werknemers.","Hij zoekt een huis voor u.","Hij betaalt uw salaris."], a:0},
 {q:"Wat is het minimumloon?", opts:["Het laagste loon dat een werkgever volgens de wet mag betalen.","Het loon van een stagiair.","Het loon na je pensioen."], a:0},
 {q:"Mag een werkgever u ontslaan omdat u zwanger bent?", opts:["Nee, dat is verboden.","Ja.","Alleen in de eerste maand."], a:0},
 {q:"Wat is een uitzendbureau?", opts:["Een bedrijf dat (tijdelijk) werk voor mensen zoekt.","Een reisbureau.","Een postkantoor."], a:0},
 {q:"U krijgt een WW-uitkering. Wat moet u doen?", opts:["Zoeken naar werk en solliciteren.","Niets.","Elke week naar het stadhuis gaan."], a:0},
 {q:"Wat is btw?", opts:["Belasting op producten en diensten die u koopt.","Belasting op uw huis.","Een verzekering voor uw fiets."], a:0},
 {q:"Waar betaalt u afvalstoffenheffing aan?", opts:["aan de gemeente","aan de supermarkt","aan de huisbaas"], a:0, explain:"It's a municipal tax for collecting rubbish."},
 {q:"In uw huurhuis is een lamp kapot. Wie moet dat meestal maken?", opts:["de huurder","de verhuurder","de gemeente"], a:0, explain:"Small repairs are for the tenant; big repairs (roof, heating system) are for the landlord."},
 {q:"U wilt een sociale huurwoning. Wat doet u meestal?", opts:["U schrijft zich in bij een woningcorporatie of woonsite en wacht op uw beurt.","U belt de burgemeester.","U kunt meteen intrekken."], a:0, explain:"In big cities the waiting list can be many years long."},
 {q:"U reist met de trein en betaalt met uw bankpas of OV-chipkaart. Wat doet u?", opts:["Inchecken voor de reis en uitchecken na de reis.","Alleen inchecken.","Niets, de conducteur regelt het."], a:0},
 {q:"Wat is NL-Alert?", opts:["Een bericht op uw telefoon bij een noodsituatie in uw buurt.","Een nieuwsapp.","Een weerbericht."], a:0},
 {q:"Wie was Willem van Oranje?", opts:["De leider van de opstand tegen Spanje in de 16e eeuw; de 'Vader des Vaderlands'.","De eerste minister-president.","Een schilder uit de Gouden Eeuw."], a:0},
 {q:"Wat was de VOC?", opts:["Een grote handelsonderneming uit de 17e eeuw.","Een voetbalclub.","Een politieke partij."], a:0},
 {q:"Hoe heet het Nederlandse volkslied?", opts:["het Wilhelmus","Lang zal ze leven","het Oranjelied"], a:0},
 {q:"Welke landen horen bij het Koninkrijk der Nederlanden?", opts:["Nederland, Aruba, Curaçao en Sint Maarten","Nederland en België","Nederland en Luxemburg"], a:0},
 {q:"Wat zijn de buurlanden van Nederland?", opts:["België en Duitsland","Frankrijk en Spanje","Denemarken en Polen"], a:0},
 {q:"Uw collega zegt direct dat hij uw plan niet goed vindt. Wat betekent dat meestal?", opts:["Nederlanders zijn vaak direct; het is niet persoonlijk bedoeld.","Hij wil ruzie maken.","Hij wil dat u ontslag neemt."], a:0},
 {q:"U bent uitgenodigd om bij iemand te eten. Wat is gebruikelijk?", opts:["Op tijd komen en vaak iets kleins meenemen, zoals bloemen.","Een uur later komen.","Uw eigen eten meenemen."], a:0}
);
})(window.EXAM);
