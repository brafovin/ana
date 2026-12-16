/* =========================================================
   Eingebauter Fragenpool (5. Klasse) – Fallback ohne KI-Server
========================================================= */
const R=(q,c,a,b,d,df,e)=>[q,c,a,b,d,df,e];
const BANK=[
{re:/deutsch|grammatik|rechtschreib|wortart|aufsatz|lesen/i,topic:'Deutsch · 5. Klasse',
S:[
R("Welche Wortart ist „laufen“?","Verb","Nomen","Adjektiv","Artikel","easy","Verben nennen Tätigkeiten."),
R("Wie nennt man Wörter wie „schnell“, „blau“ und „freundlich“?","Adjektive","Verben","Nomen","Pronomen","easy","Adjektive beschreiben Eigenschaften."),
R("Welcher Satz ist richtig geschrieben?","Der Hund bellt laut.","der Hund bellt laut.","Der hund bellt laut.","Der Hund Bellt laut.","easy","Satzanfang und Nomen schreibt man groß."),
R("Wie viele Fälle (Kasus) gibt es im Deutschen?","4","3","5","2","easy","Nominativ, Genitiv, Dativ, Akkusativ."),
R("Mit welcher Frage erfragt man den Dativ?","Wem?","Wen?","Wessen?","Wer?","easy","Dativ = Wem?"),
R("Wie lautet der Plural von „das Kind“?","die Kinder","die Kinds","die Kinden","die Kindere","easy","Kind → Kinder."),
R("Was ist das Subjekt im Satz „Die Katze fängt eine Maus.“?","Die Katze","eine Maus","fängt","Die Maus","easy","Wer fängt eine Maus? Die Katze."),
R("Was ist das Prädikat im Satz „Lena liest ein Buch.“?","liest","Lena","ein Buch","Buch","easy","Das Prädikat ist das Verb des Satzes."),
R("In welcher Zeitform steht „Er ging nach Hause.“?","Präteritum","Perfekt","Präsens","Futur I","easy","ging = einfache Vergangenheit (Präteritum)."),
R("Wie lautet das Perfekt von „ich laufe“?","ich bin gelaufen","ich habe gelaufen","ich lief","ich werde laufen","hard","Bewegungsverben bilden das Perfekt mit „sein“."),
R("Welche Wörter schreibt man groß?","Nomen und Satzanfänge","Verben und Adjektive","Nur Satzanfänge","Alle Wörter mit mehr als 4 Buchstaben","easy","Nomen und das erste Wort im Satz werden großgeschrieben."),
R("Setze ein: „Ich weiß, ___ du recht hast.“","dass","das","daß","dasß","hard","„dass“ ist eine Konjunktion; man kann es nicht durch „dieses“ ersetzen."),
R("Setze ein: „Das Auto, ___ dort steht, ist rot.“","das","dass","des","dasss","hard","Hier lässt sich „welches“ einsetzen: Relativpronomen „das“."),
R("Was ist ein Synonym für „schnell“?","rasch","langsam","laut","groß","easy","Synonyme haben eine ähnliche Bedeutung."),
R("Was ist das Gegenteil (Antonym) von „hell“?","dunkel","leuchtend","klar","grell","easy","hell ↔ dunkel."),
R("Welches Satzzeichen steht am Ende einer Frage?","Fragezeichen","Punkt","Ausrufezeichen","Komma","easy","Fragesätze enden mit „?“."),
R("Was versteht man unter einer Alliteration?","Gleicher Anfangslaut mehrerer Wörter","Reim am Zeilenende","Ein Vergleich mit „wie“","Eine Übertreibung","hard","Z. B. „Milch macht müde Männer munter“."),
R("Welcher Satz mit wörtlicher Rede ist richtig?","Anna sagte: „Ich komme gleich.“","Anna sagte: Ich komme gleich.","Anna sagte „Ich komme gleich“.","Anna sagte, „Ich komme gleich.“","hard","Nach dem Begleitsatz steht ein Doppelpunkt, die Rede in Anführungszeichen.")
],
X:[
R("Was steht im Satz „Ich gebe dem Hund einen Knochen.“ im Dativ?","dem Hund","einen Knochen","Ich","gebe","hard","Wem gebe ich etwas? Dem Hund."),
R("Wie lautet die Steigerung von „gut“?","gut – besser – am besten","gut – guter – am gutesten","gut – besser – am bessersten","gut – mehr – am meisten","hard","„gut“ hat unregelmäßige Steigerungsformen."),
R("Wie nennt man die Zeitform in „Ich werde morgen kommen.“?","Futur I","Präsens","Perfekt","Plusquamperfekt","easy","werden + Infinitiv = Futur I."),
R("Welcher Satz enthält ein Akkusativobjekt?","Tom isst einen Apfel.","Tom schläft tief.","Tom hilft seiner Mutter.","Tom ist müde.","hard","Wen oder was isst Tom? Einen Apfel."),
R("Wie viele Silben hat „Schokolade“?","4","3","5","2","easy","Scho-ko-la-de."),
R("Was kennzeichnet einen Nebensatz?","Das Verb steht am Ende; er kann nicht allein stehen","Das Verb steht an erster Stelle","Er enthält kein Verb","Er endet immer mit Fragezeichen","hard","Nebensätze werden mit einer Konjunktion eingeleitet."),
R("Welches Wort ist richtig geschrieben?","Rhythmus","Rhytmus","Rythmus","Rytmus","hard","Merkwort: Rhythmus."),
R("Welches dieser Wörter ist ein Nomen?","Freiheit","freundlich","laufen","schnell","easy","Die Endung „-heit“ zeigt ein Nomen an.")
]},
{re:/mathe|rechnen|bruch|brüche|geometrie|algebra|zahlen/i,topic:'Mathe · 5. Klasse',
S:[
R("345 + 278 = ?","623","613","633","523","easy","345 + 278 = 623."),
R("1000 − 487 = ?","513","523","413","517","easy","1000 − 487 = 513."),
R("12 · 15 = ?","180","170","160","190","easy","12 · 15 = 10 · 15 + 2 · 15 = 150 + 30."),
R("144 : 12 = ?","12","14","11","10","easy","12 · 12 = 144."),
R("Welche Zahl ist eine Primzahl?","17","15","21","27","easy","17 ist nur durch 1 und 17 teilbar."),
R("Was ist 3/4 als Dezimalzahl?","0,75","0,34","0,25","3,4","easy","3 : 4 = 0,75."),
R("Kürze den Bruch 6/8 vollständig.","3/4","2/3","1/2","6/4","easy","Durch 2 teilen: 3/4."),
R("1/2 + 1/4 = ?","3/4","2/6","1/6","2/4","easy","1/2 = 2/4, also 2/4 + 1/4 = 3/4."),
R("Wie groß ist der Umfang eines Rechtecks mit 8 cm × 5 cm?","26 cm","40 cm","13 cm","18 cm","easy","U = 2 · (8 + 5) = 26 cm."),
R("Wie groß ist der Flächeninhalt eines Quadrats mit der Seitenlänge 6 cm?","36 cm²","24 cm²","12 cm²","36 cm","easy","A = a · a = 36 cm²."),
R("Wie viel Grad hat ein rechter Winkel?","90°","45°","180°","100°","easy","Ein rechter Winkel misst 90°."),
R("2,5 + 3,75 = ?","6,25","5,25","6,125","5,75","hard","Stellenweise addieren: 2,50 + 3,75 = 6,25."),
R("Berechne: 3 + 4 · 5","23","35","27","60","hard","Punkt vor Strich: 4 · 5 = 20, dann + 3."),
R("Wie viele Meter sind 1 km?","1000 m","100 m","10 000 m","10 m","easy","1 km = 1000 m."),
R("Ein Buch kostet 12 €. Was kosten 7 Bücher?","84 €","74 €","94 €","19 €","easy","7 · 12 = 84."),
R("0,5 · 8 = ?","4","40","0,4","13","hard","Die Hälfte von 8 ist 4."),
R("Wie viele Kanten hat ein Würfel?","12","8","6","10","easy","Würfel: 6 Flächen, 12 Kanten, 8 Ecken."),
R("Welche Zahl ist durch 3 teilbar?","123","124","125","128","hard","Quersumme 1 + 2 + 3 = 6 ist durch 3 teilbar.")
],
X:[
R("Ein Rechteck hat den Flächeninhalt 48 cm² und eine Seite von 6 cm. Wie lang ist die andere Seite?","8 cm","7 cm","9 cm","42 cm","hard","48 : 6 = 8."),
R("Wie viel sind 3/5 von 40?","24","8","12","20","hard","40 : 5 = 8, mal 3 = 24."),
R("Welche Zahl ist die größte?","0,6","0,45","0,059","0,5","easy","Vergleiche die Zehntel: 0,6 ist am größten."),
R("Runde 3 476 auf Hunderter.","3 500","3 400","3 480","3 000","easy","Die Zehnerstelle 7 ≥ 5 → aufrunden."),
R("7 · 9 − 3 · 4 = ?","51","75","24","63","hard","63 − 12 = 51 (Punkt vor Strich)."),
R("Wie viele Minuten sind 2 ¼ Stunden?","135","125","145","225","hard","2 · 60 + 15 = 135."),
R("Welche Zahl ist ein Vielfaches von 6 und liegt zwischen 50 und 55?","54","52","55","51","easy","6 · 9 = 54."),
R("Welcher Bruch hat den Wert 0,5?","1/2","1/5","2/5","1/4","easy","0,5 = 5/10 = 1/2.")
]},
{re:/englisch|english|vokabel|vocab/i,topic:'Englisch · 5. Klasse',
S:[
R("Wie heißt „Hund“ auf Englisch?","dog","cat","horse","bird","easy","dog = Hund."),
R("She ___ a student.","is","are","am","be","easy","he/she/it → is."),
R("Wie lautet der Plural von „child“?","children","childs","childrens","childes","easy","Unregelmäßiger Plural: children."),
R("He ___ football every day.","plays","play","playing","is play","easy","3. Person Singular bekommt im Simple Present ein -s."),
R("Was bedeutet „Thursday“?","Donnerstag","Dienstag","Freitag","Mittwoch","easy","Thursday = Donnerstag."),
R("Was antwortest du auf „What’s your name?“","My name is Tom.","I am fine.","I am eleven.","It is red.","easy","Nach dem Namen gefragt, nennt man seinen Namen."),
R("Was ist die Past-Simple-Form von „go“?","went","goed","gone","going","easy","go – went – gone."),
R("There ___ two books on the table.","are","is","am","be","easy","Plural → there are."),
R("Was ist das Gegenteil von „big“?","small","tall","long","old","easy","big ↔ small."),
R("Wie fragt man nach der Uhrzeit?","What time is it?","How old are you?","Where are you?","What is it?","easy","What time is it? = Wie spät ist es?"),
R("Wie sagt man „Ich habe einen Bruder“?","I have a brother.","I am a brother.","I has a brother.","I have brother a.","easy","I have + Objekt."),
R("He ___ like fish.","doesn’t","don’t","isn’t","not","hard","Verneinung der 3. Person: doesn’t + Grundform."),
R("___ you speak English?","Do","Does","Are","Is","easy","Fragen im Simple Present mit do/does."),
R("I ___ to school yesterday. (walk)","walked","walk","walking","walkt","easy","Regelmäßige Verben: Past Simple mit -ed."),
R("How ___ apples do you have?","many","much","any","lot","hard","Zählbare Dinge → many."),
R("I have ___ orange.","an","a","some","any","easy","Vor Vokalen: an."),
R("Was bedeutet „He is taller than me“?","Er ist größer als ich.","Er ist kleiner als ich.","Er ist so groß wie ich.","Er ist der Größte.","easy","taller than = größer als.")
],
X:[
R("Yesterday I ___ a film. (see)","saw","seen","see","sawed","hard","see – saw – seen."),
R("She ___ TV right now.","is watching","watches","watch","watched","hard","Handlung in diesem Moment: Present Progressive."),
R("Wie übersetzt man „Ich mag keine Spinnen“?","I don’t like spiders.","I not like spiders.","I doesn’t like spiders.","I no like spiders.","easy","Verneinung mit don’t."),
R("Wie lautet der Plural von „box“?","boxes","boxs","boxies","boxen","easy","Nach -x kommt -es."),
R("Where ___ you yesterday?","were","was","are","did","easy","you → were (Past von „be“)."),
R("Wie sagt man „Ich habe Hunger“?","I am hungry.","I have hungry.","I am hunger.","I have a hunger.","easy","Mit „be“ + hungry."),
R("Welcher Satz ist richtig?","He has got two sisters.","He have got two sisters.","He has get two sisters.","He haves two sisters.","easy","he/she/it → has got."),
R("Wie lautet der Komparativ von „good“?","better","gooder","more good","best","hard","good – better – best.")
]},
{re:/bio|tier|pflanze|natur|wirbel|ökosystem|oekosystem/i,topic:'Biologie · 5. Klasse',
S:[
R("Welche Tiergruppe gehört NICHT zu den Wirbeltieren?","Insekten","Fische","Vögel","Reptilien","easy","Insekten haben kein Innenskelett mit Wirbelsäule."),
R("Womit atmen Fische?","Kiemen","Lungen","Tracheen","Luftsäcken","easy","Fische nehmen Sauerstoff mit den Kiemen aus dem Wasser."),
R("Welche Tiergruppe ist wechselwarm?","Reptilien","Vögel","Säugetiere","Eisbären","easy","Reptilien passen ihre Körpertemperatur der Umgebung an."),
R("Was haben alle Säugetiere gemeinsam?","Sie säugen ihre Jungen mit Milch.","Sie legen Eier.","Sie haben Federn.","Sie leben im Wasser.","easy","Säugetiere ernähren ihre Jungen mit Muttermilch."),
R("Wie nennt man Tiere, die nur Pflanzen fressen?","Pflanzenfresser","Fleischfresser","Allesfresser","Aasfresser","easy","Pflanzenfresser = Herbivoren."),
R("Welcher Pflanzenteil nimmt Wasser aus dem Boden auf?","Wurzel","Blatt","Blüte","Stängel","easy","Wurzeln nehmen Wasser und Mineralstoffe auf."),
R("Was findet vor allem in den Blättern statt?","Fotosynthese","Befruchtung","Keimung","Verdauung","easy","In den Blättern wird Zucker hergestellt."),
R("Welches Gas geben Pflanzen bei der Fotosynthese ab?","Sauerstoff","Kohlenstoffdioxid","Stickstoff","Wasserstoff","easy","Fotosynthese setzt Sauerstoff frei."),
R("Wer bestäubt viele Blüten?","Bienen","Regenwürmer","Schnecken","Forellen","easy","Insekten übertragen Pollen von Blüte zu Blüte."),
R("Was entwickelt sich aus einer befruchteten Blüte?","Frucht mit Samen","Wurzel","Blatt","Knospe","easy","Aus dem Fruchtknoten wird die Frucht."),
R("Welcher Knochen schützt das Gehirn?","Schädel","Brustkorb","Wirbelsäule","Becken","easy","Der Schädel umschließt das Gehirn."),
R("Welche Aufgabe hat das Herz?","Blut durch den Körper pumpen","Nahrung verdauen","Luft aufnehmen","Gifte filtern","easy","Das Herz ist die Pumpe des Blutkreislaufs."),
R("Welche Anpassung hilft Vögeln beim Fliegen?","Hohle Knochen und Federn","Schwere Knochen","Flossen","Schuppen","easy","Leichter Körperbau und Federn ermöglichen den Flug."),
R("Was ist typisch für Amphibien?","Entwicklung vom Ei über die Larve zum Landtier","Eier mit harter Kalkschale","Lebendgeburt","Federn","hard","Z. B. Frosch: Laich → Kaulquappe → Frosch."),
R("Gras → Hase → ?","Fuchs","Kuh","Maus","Raupe","easy","Der Fuchs frisst den Hasen."),
R("Wer ist in einer Nahrungskette der Produzent?","Die Pflanze","Der Hase","Der Fuchs","Der Adler","hard","Pflanzen stellen mit Fotosynthese selbst Nährstoffe her."),
R("Vögel und Säugetiere sind …","gleichwarm","wechselwarm","zweiwarm","kaltwarm","easy","Sie halten ihre Körpertemperatur konstant."),
R("Womit schwimmen Fische vor allem?","Flossen","Beinen","Flügeln","Federn","easy","Flossen steuern und treiben an.")
],
X:[
R("Warum hält der Igel im Winter Winterschlaf?","Es gibt kaum Nahrung; er spart Energie.","Er ist vom Sommer müde.","Er hat zu viel gefressen.","Er braucht den Schnee.","hard","Im Winterschlaf sinkt der Energieverbrauch stark."),
R("Welche Öffnungen sorgen im Blatt für den Gasaustausch?","Spaltöffnungen","Wurzelhaare","Staubblätter","Fruchtknoten","hard","Über Spaltöffnungen nimmt das Blatt CO₂ auf und gibt O₂ ab."),
R("Welche Gleichung beschreibt die Fotosynthese in Worten?","Kohlenstoffdioxid + Wasser + Licht → Traubenzucker + Sauerstoff","Sauerstoff + Zucker → Kohlenstoffdioxid + Wasser","Wasser + Erde → Zucker","Kohlenstoffdioxid + Zucker → Wasser","hard","Mit Lichtenergie entsteht aus CO₂ und Wasser Zucker."),
R("Wie nennt man Tiere mit Wirbelsäule?","Wirbeltiere","Wirbellose","Gliederfüßer","Weichtiere","easy","Wirbeltiere besitzen eine Wirbelsäule."),
R("Zu welcher Gruppe gehört der Delfin?","Säugetiere","Fische","Amphibien","Reptilien","easy","Delfine atmen Luft und säugen ihre Jungen."),
R("Welcher Teil der Blüte entwickelt sich zur Frucht?","Fruchtknoten","Staubbeutel","Pollen","Blütenblatt","hard","Im Fruchtknoten liegen die Samenanlagen."),
R("Wie vermehren sich Reptilien meistens?","Durch Eier mit pergamentartiger Schale an Land","Durch Laich im Wasser","Durch Lebendgeburt","Durch Sporen","easy","Die meisten Reptilien legen Eier an Land."),
R("Welches Beispiel zeigt eine Räuber-Beute-Beziehung?","Fuchs frisst Hase","Hase frisst Gras","Biene sammelt Pollen","Baum wirft Blätter ab","easy","Ein Räuber fängt und frisst ein Beutetier.")
]},
{re:/erdkunde|geo|geograf|länder|laender|karte|europa|atlas/i,topic:'Erdkunde · 5. Klasse',
S:[
R("Wie heißt der größte Ozean der Erde?","Pazifik","Atlantik","Indischer Ozean","Arktischer Ozean","easy","Der Pazifische Ozean ist der größte."),
R("Auf welchem Kontinent leben die meisten Menschen?","Asien","Afrika","Europa","Südamerika","easy","Mehr als die Hälfte der Weltbevölkerung lebt in Asien."),
R("Wie heißt die Hauptstadt von Deutschland?","Berlin","München","Hamburg","Bonn","easy","Berlin ist die Hauptstadt."),
R("Durch welche Stadt fließt der Rhein?","Köln","München","Dresden","Hamburg","easy","Köln liegt am Rhein."),
R("Wie heißt der höchste Berg Deutschlands?","Zugspitze","Brocken","Feldberg","Watzmann","easy","Die Zugspitze ist 2962 m hoch."),
R("Welche Himmelsrichtung liegt gegenüber von Norden?","Süden","Osten","Westen","Nordosten","easy","Norden ↔ Süden."),
R("Wie heißt der Breitenkreis mit 0°?","Äquator","Nullmeridian","Wendekreis","Polarkreis","easy","Der Äquator teilt die Erde in Nord- und Südhalbkugel."),
R("Wie viele Bundesländer hat Deutschland?","16","14","12","18","easy","Deutschland hat 16 Bundesländer."),
R("Welcher Kontinent ist der kälteste?","Antarktis","Asien","Europa","Afrika","easy","Die Antarktis ist von Eis bedeckt."),
R("Welches Meer liegt im Norden Deutschlands?","Nordsee","Mittelmeer","Schwarzes Meer","Adria","easy","Nord- und Ostsee grenzen an Deutschland."),
R("Maßstab 1 : 100 000 – wie viel sind 1 cm auf der Karte in der Wirklichkeit?","1 km","100 m","10 km","100 km","hard","100 000 cm = 1000 m = 1 km."),
R("Wofür ist die Legende einer Karte da?","Sie erklärt die Kartenzeichen.","Sie zeigt den Maßstab.","Sie zeigt Norden.","Sie nennt den Zeichner.","easy","Die Legende erklärt Farben und Symbole."),
R("Wie heißt die Hauptstadt von Frankreich?","Paris","Lyon","Madrid","Rom","easy","Paris liegt an der Seine."),
R("Welcher Berg ist der höchste der Erde?","Mount Everest","K2","Mont Blanc","Kilimandscharo","easy","Der Mount Everest ist 8849 m hoch."),
R("Welche Wüste ist die größte Wüste Afrikas?","Sahara","Gobi","Atacama","Mojave","easy","Die Sahara liegt in Nordafrika."),
R("Wie heißen die Linien, die von Pol zu Pol verlaufen?","Längenkreise (Meridiane)","Breitenkreise","Wendekreise","Äquatoren","hard","Meridiane verlaufen von Nord- nach Südpol."),
R("Wenn in Australien Sommer ist (Dezember), welche Jahreszeit ist dann in Deutschland?","Winter","Sommer","Frühling","Herbst","hard","Die Jahreszeiten sind auf der Südhalbkugel umgekehrt."),
R("Welches Gebirge liegt in Süddeutschland und Österreich?","Alpen","Anden","Rocky Mountains","Himalaya","easy","Die Alpen sind das höchste Gebirge Mitteleuropas.")
],
X:[
R("Auf der Karte sind es 4 cm, Maßstab 1 : 50 000. Wie weit ist es in Wirklichkeit?","2 km","4 km","200 m","20 km","hard","4 · 50 000 = 200 000 cm = 2 km."),
R("Welche Stadt liegt an der Elbe?","Hamburg","Stuttgart","Frankfurt","Nürnberg","easy","Hamburg ist ein großer Elbhafen."),
R("Wie nennt man das Gebiet zwischen den Wendekreisen?","Tropen","Polarzone","Gemäßigte Zone","Subpolarzone","hard","Die Tropen liegen um den Äquator."),
R("Wie heißt die Hauptstadt von Österreich?","Wien","Salzburg","Graz","Bern","easy","Wien an der Donau."),
R("Welches Land grenzt an Deutschland?","Polen","Spanien","Italien","Norwegen","easy","Polen ist ein östlicher Nachbar."),
R("Wie nennt man den Ursprung eines Flusses?","Quelle","Mündung","Delta","Wasserfall","easy","Dort tritt das Wasser aus der Erde."),
R("In welcher Klimazone liegt Deutschland?","Gemäßigte Zone","Tropen","Polarzone","Subtropen","easy","Mit vier Jahreszeiten."),
R("Welcher Ozean liegt zwischen Europa und Amerika?","Atlantik","Pazifik","Indischer Ozean","Südpolarmeer","easy","Der Atlantik trennt die beiden Kontinente.")
]}
,{re:/spanisch|spanish|español|espanol/i,topic:'Spanisch · Anfänger (A1)',
S:[
R("Wie sagt man „Hallo“ auf Spanisch?","Hola","Adiós","Gracias","Por favor","easy","Hola = Hallo."),
R("Was bedeutet „gracias“?","danke","bitte","tschüss","Entschuldigung","easy","gracias = danke."),
R("Was bedeutet „el perro“?","der Hund","die Katze","das Haus","der Tisch","easy","perro = Hund."),
R("Wie sagt man „Ich heiße Ana“?","Me llamo Ana.","Tengo Ana.","Soy llamo Ana.","Estoy Ana.","easy","llamarse = heißen."),
R("Wie heißt „drei“ auf Spanisch?","tres","seis","cuatro","dos","easy","uno, dos, tres …"),
R("„¿Cómo estás?“ bedeutet …","Wie geht’s dir?","Wo bist du?","Wie alt bist du?","Wie heißt du?","easy","estar = sein (Zustand)."),
R("Ergänze: „Yo ___ estudiante.“","soy","eres","es","somos","easy","yo soy = ich bin."),
R("Wie heißt „rot“ auf Spanisch?","rojo","azul","verde","negro","easy","rojo = rot."),
R("Wie sagt man „Ich habe Hunger“?","Tengo hambre.","Estoy hambre.","Soy hambre.","Tiene hambre.","hard","Hunger haben = tener hambre."),
R("Was bedeutet „la casa“?","das Haus","die Katze","die Schule","das Auto","easy","casa = Haus.")
],
X:[
R("Ergänze: „Ellos ___ en Madrid.“ (vivir)","viven","vivo","vive","vivimos","hard","ellos → viven."),
R("Wie fragt man „Wo ist die Bibliothek?“","¿Dónde está la biblioteca?","¿Cuándo está la biblioteca?","¿Qué es la biblioteca?","¿Quién está la biblioteca?","hard","dónde = wo."),
R("Was bedeutet „ayer“?","gestern","morgen","heute","Abend","easy","ayer = gestern."),
R("Wie lautet der Plural von „el libro“?","los libros","las libros","los libro","el libros","easy","Artikel und Nomen im Plural.")
]},
{re:/französ|franzoes|french|francais|français/i,topic:'Französisch · Anfänger (A1)',
S:[
R("Was bedeutet „Bonjour“?","Guten Tag","Tschüss","Danke","Bitte","easy","Bonjour = Guten Tag."),
R("Was bedeutet „merci“?","danke","bitte","Entschuldigung","tschüss","easy","merci = danke."),
R("Wie sagt man „Ich heiße Marie“?","Je m’appelle Marie.","Je suis appelle Marie.","J’ai Marie.","Je m’appelles Marie.","easy","s’appeler = heißen."),
R("Was bedeutet „le chat“?","die Katze","der Hund","das Haus","die Schule","easy","chat = Katze."),
R("Wie heißt „vier“ auf Französisch?","quatre","trois","cinq","six","easy","un, deux, trois, quatre …"),
R("„Comment ça va ?“ bedeutet …","Wie geht’s?","Wo wohnst du?","Wie alt bist du?","Wie heißt du?","easy","Begrüßungsfrage."),
R("Ergänze: „Je ___ élève.“","suis","es","est","sommes","easy","je suis = ich bin."),
R("Wie heißt „Brot“?","le pain","le lait","l’eau","le fromage","easy","pain = Brot."),
R("Welcher Artikel passt: „___ maison“?","la","le","les","l’","easy","maison ist feminin."),
R("„J’ai faim.“ bedeutet …","Ich habe Hunger.","Ich habe Durst.","Ich bin müde.","Ich habe Angst.","easy","avoir faim = Hunger haben.")
],
X:[
R("Ergänze: „Nous ___ au cinéma.“ (aller)","allons","allez","vont","vais","hard","nous allons."),
R("Wie fragt man nach der Uhrzeit?","Quelle heure est-il ?","Quel âge as-tu ?","Où es-tu ?","Comment t’appelles-tu ?","easy","heure = Stunde/Uhrzeit."),
R("Was ist das Gegenteil von „grand“?","petit","gros","long","beau","easy","grand ↔ petit."),
R("Wie lautet der Plural von „le cheval“?","les chevaux","les chevals","les chevaus","le chevaux","hard","Auf -al wird zu -aux.")
]},
{re:/russisch|russian|русск/i,topic:'Russisch · Anfänger (A1)',
S:[
R("Wie sagt man „Guten Tag“ (formell) auf Russisch?","Здравствуйте","Спасибо","Пожалуйста","До свидания","easy","Здравствуйте = Guten Tag."),
R("Was bedeutet „спасибо“?","danke","bitte","tschüss","Entschuldigung","easy","спасибо = danke."),
R("Was bedeutet „да“?","ja","nein","vielleicht","bitte","easy","да = ja."),
R("Was bedeutet „нет“?","nein","ja","gut","schlecht","easy","нет = nein."),
R("Wie heißt „Wasser“ auf Russisch?","вода","хлеб","молоко","чай","easy","вода = Wasser."),
R("Wie sagt man „Ich heiße Anna“?","Меня зовут Анна.","Я зовут Анна.","Мой зовут Анна.","Меня есть Анна.","hard","Wörtlich: „Mich nennt man Anna“."),
R("Was bedeutet „мама“?","Mama","Papa","Oma","Schwester","easy","мама = Mama."),
R("Welche Zahl ist „три“?","3","2","4","5","easy","один, два, три …"),
R("Was bedeutet „до свидания“?","auf Wiedersehen","guten Morgen","danke","bitte","easy","до свидания = auf Wiedersehen."),
R("Wie heißt „Haus“ auf Russisch?","дом","кот","стол","сад","easy","дом = Haus.")
],
X:[
R("Was bedeutet „хорошо“?","gut","schlecht","groß","klein","easy","хорошо = gut."),
R("Wie fragt man „Wie geht’s?“","Как дела?","Где ты?","Сколько тебе лет?","Как тебя зовут?","easy","Как дела? = Wie geht’s?"),
R("Was bedeutet „я люблю“?","ich liebe / ich mag","ich gehe","ich habe","ich weiß","easy","любить = lieben, mögen."),
R("Wie heißt „Schule“ auf Russisch?","школа","книга","город","улица","easy","школа = Schule.")
]},
{re:/portugies|portuguese|português|portugues/i,topic:'Portugiesisch · Anfänger (A1)',
S:[
R("Was bedeutet „Olá“?","Hallo","Tschüss","Danke","Bitte","easy","Olá = Hallo."),
R("Was bedeutet „obrigado“?","danke","bitte","tschüss","Entschuldigung","easy","obrigado = danke."),
R("„Eu me chamo Ana.“ bedeutet …","Ich heiße Ana.","Ich habe Ana.","Ich mag Ana.","Ich sehe Ana.","easy","chamar-se = heißen."),
R("Was bedeutet „o cachorro“?","der Hund","die Katze","das Haus","der Tisch","easy","cachorro = Hund."),
R("Wie heißt „zwei“ auf Portugiesisch?","dois","três","quatro","um","easy","um, dois, três …"),
R("„Tudo bem?“ bedeutet …","Alles gut?","Wo bist du?","Wie alt bist du?","Wie heißt du?","easy","Alltägliche Begrüßung."),
R("Ergänze: „Eu ___ estudante.“","sou","és","é","somos","easy","eu sou = ich bin."),
R("Wie heißt „Wasser“?","água","pão","leite","café","easy","água = Wasser."),
R("„Eu tenho fome.“ bedeutet …","Ich habe Hunger.","Ich habe Durst.","Ich bin müde.","Ich habe Angst.","easy","ter fome = Hunger haben."),
R("Was bedeutet „a casa“?","das Haus","die Schule","das Auto","die Katze","easy","casa = Haus.")
],
X:[
R("Wie sagt man „Gute Nacht“?","Boa noite","Bom dia","Boa tarde","Até logo","easy","Boa noite = Gute Nacht/Guten Abend."),
R("Ergänze: „Nós ___ no Brasil.“ (morar)","moramos","moro","mora","moram","hard","nós → moramos."),
R("Wie fragt man „Wo ist der Bahnhof?“","Onde fica a estação?","Quando é a estação?","Quem é a estação?","Como é a estação?","hard","onde = wo."),
R("Wie lautet der Plural von „o livro“?","os livros","as livros","os livro","o livros","easy","Artikel und Nomen im Plural.")
]},
{re:/geschicht|römer|roemer|mittelalter|antike|ägypt|steinzeit/i,topic:'Geschichte · 5. Klasse',
S:[
R("Wann endete das Weströmische Reich?","476 n. Chr.","1492","800 n. Chr.","1066","hard","476 wurde der letzte weströmische Kaiser abgesetzt."),
R("Wie heißt die Zeit der Jäger und Sammler in der Steinzeit?","Altsteinzeit","Jungsteinzeit","Bronzezeit","Eisenzeit","easy","Altsteinzeit = Jäger und Sammler."),
R("Was machte die Menschen in der Jungsteinzeit sesshaft?","Ackerbau und Viehzucht","Buchdruck","Dampfmaschine","Schießpulver","easy","Wer Felder bestellt, bleibt an einem Ort."),
R("Was sind Hieroglyphen?","Die Bilderschrift der alten Ägypter","Römische Zahlen","Eine Münzsorte","Ein Götterbild","easy","Hieroglyphen = Schrift im alten Ägypten."),
R("Wofür bauten die Ägypter die Pyramiden?","Als Grabmäler für Pharaonen","Als Wohnhäuser","Als Marktplätze","Als Schulen","easy","Pyramiden waren Gräber der Pharaonen."),
R("Wo fanden die antiken Olympischen Spiele statt?","In Olympia","In Athen","In Rom","In Sparta","easy","Namensgeber ist die Stadt Olympia."),
R("Welcher römische Feldherr eroberte Gallien?","Gaius Julius Caesar","Augustus","Nero","Hannibal","easy","Caesar eroberte Gallien (58–51 v. Chr.)."),
R("Wer erfand um 1450 den Buchdruck mit beweglichen Lettern?","Johannes Gutenberg","Martin Luther","Karl der Große","Albrecht Dürer","easy","Gutenberg aus Mainz."),
R("Wie nennt man die Epoche zwischen Antike und Neuzeit?","Mittelalter","Steinzeit","Aufklärung","Industrialisierung","easy","Etwa 500 bis 1500 n. Chr."),
R("In welchem Jahr „entdeckte“ Kolumbus Amerika?","1492","1066","1789","1914","easy","1492 erreichte Kolumbus die Karibik."),
R("Was war ein Ritter im Mittelalter?","Ein kämpfender Adliger zu Pferd","Ein Bauer","Ein Priester","Ein Händler","easy","Ritter dienten dem Lehnsherrn im Krieg."),
R("In welcher Stadt entstand die erste Demokratie?","Athen","Rom","Theben","Sparta","easy","Athen im 5. Jahrhundert v. Chr.")
],
X:[
R("Wann begann die Französische Revolution?","1789","1815","1648","1871","hard","Sturm auf die Bastille am 14. Juli 1789."),
R("Welches Ereignis nennt man oft den Beginn der Neuzeit?","Die Entdeckung Amerikas 1492","Der Bau der Pyramiden","Die Gründung Roms","Die Erfindung der Dampfmaschine","hard","Um 1492 beginnt für viele die Neuzeit."),
R("Was ist eine historische Quelle?","Ein Überrest, aus dem man etwas über die Vergangenheit erfährt","Ein Fluss","Eine Zeitleiste","Ein Geschichtsfilm von heute","easy","Z. B. Urkunden, Münzen, Bauwerke."),
R("Wie nennt man Menschen, die Geschichte erforschen?","Historiker","Geologen","Biologen","Architekten","easy","Historiker erforschen die Vergangenheit.")
]},
{re:/physik|optik|elektrizit|mechanik/i,topic:'Physik · 5. Klasse',
S:[
R("In welcher Einheit misst man die Kraft?","Newton","Watt","Joule","Pascal","easy","Einheit der Kraft: Newton (N)."),
R("Was passiert mit Wasser bei 0 °C?","Es gefriert","Es verdampft","Es wird schwerer","Es zersetzt sich","easy","Bei 0 °C schmilzt Eis bzw. gefriert Wasser."),
R("Bei wie viel °C siedet Wasser (normaler Luftdruck)?","100 °C","50 °C","0 °C","212 °C","easy","Siedepunkt: 100 °C."),
R("Womit misst man die Temperatur?","Thermometer","Barometer","Voltmeter","Tachometer","easy","Thermometer = Temperatur."),
R("Wie heißt die Einheit der Stromstärke?","Ampere","Volt","Ohm","Watt","easy","Stromstärke: Ampere (A)."),
R("Welches Material ist ein guter elektrischer Leiter?","Kupfer","Gummi","Holz","Glas","easy","Metalle leiten Strom gut."),
R("Welche Kraft zieht alle Körper zur Erde?","Gewichtskraft (Schwerkraft)","Magnetkraft","Reibungskraft","Federkraft","easy","Die Erde zieht Körper an."),
R("Wie schnell ist Schall in Luft ungefähr?","340 m/s","300 000 km/s","34 m/s","3 400 m/s","hard","Etwa 340 m/s bei 20 °C."),
R("Welche Energie hat ein fahrendes Auto?","Bewegungsenergie","Lageenergie","Kernenergie","Spannenergie","easy","Bewegte Körper haben Bewegungsenergie."),
R("Was gilt beim Spiegel für Einfalls- und Ausfallswinkel?","Sie sind gleich groß","Der Ausfallswinkel ist doppelt so groß","Der Einfallswinkel ist halb so groß","Sie sind immer 90°","hard","Reflexionsgesetz: Einfallswinkel = Ausfallswinkel."),
R("Was misst ein Voltmeter?","Spannung","Stromstärke","Widerstand","Temperatur","easy","Volt = Einheit der Spannung.")
],
X:[
R("Wie berechnet man die Geschwindigkeit?","Strecke : Zeit","Zeit : Strecke","Strecke · Zeit","Strecke − Zeit","easy","v = s : t."),
R("Wohin fließt Wärme von selbst?","Vom wärmeren zum kälteren Körper","Vom kälteren zum wärmeren Körper","Gar nicht","Nur im Vakuum","easy","Wärme fließt von warm nach kalt."),
R("Welche Schaltung hat nur einen Stromweg ohne Verzweigung?","Reihenschaltung","Parallelschaltung","Wechselschaltung","Kurzschluss","hard","Reihenschaltung: alle Geräte hintereinander."),
R("Was gibt die Gewichtskraft an?","Wie stark die Erde einen Körper anzieht","Wie groß ein Körper ist","Wie warm er ist","Wie viel Platz er braucht","hard","Gewichtskraft = Anziehung durch die Erde.")
]},
{re:/chemie|element|atom|säure|saeure|molekül/i,topic:'Chemie · 5. Klasse',
S:[
R("Welches Symbol hat Wasserstoff?","H","W","Ha","Hy","easy","H von „Hydrogenium“."),
R("Wie lautet die chemische Formel von Wasser?","H₂O","CO₂","O₂","NaCl","easy","2 Wasserstoff + 1 Sauerstoff."),
R("Welches Symbol hat Sauerstoff?","O","S","Ox","Sa","easy","O von „Oxygenium“."),
R("Was ist Kochsalz chemisch?","Natriumchlorid","Kaliumnitrat","Calciumcarbonat","Natriumhydroxid","easy","NaCl."),
R("Was entsteht, wenn Kohlenstoff verbrennt?","Kohlenstoffdioxid","Wasserstoff","Stickstoff","Helium","easy","C + O₂ → CO₂."),
R("Wie nennt man einen Stoff aus nur einer Atomsorte?","Element","Gemisch","Lösung","Verbindung","easy","Element = reiner Stoff aus einer Atomart."),
R("Welcher pH-Wert ist neutral?","7","0","14","1","easy","pH 7 ist neutral."),
R("Welches Gas macht etwa 78 % der Luft aus?","Stickstoff","Sauerstoff","Kohlenstoffdioxid","Argon","easy","Luft: ca. 78 % Stickstoff, 21 % Sauerstoff."),
R("Welches Metall rostet?","Eisen","Gold","Silber","Platin","easy","Eisen reagiert mit Sauerstoff und Wasser."),
R("Welches Symbol hat Natrium?","Na","N","Ni","No","hard","Na von „Natrium“."),
R("Welche Farbe nimmt Lackmus in Säure an?","Rot","Blau","Grün","Gelb","hard","Säuren färben Lackmus rot.")
],
X:[
R("Wie lautet die Formel von Kohlenstoffdioxid?","CO₂","CO","C₂O","O₂C","easy","Ein C, zwei O."),
R("Was befindet sich im Atomkern?","Protonen und Neutronen","Nur Elektronen","Ionen","Moleküle","hard","Elektronen kreisen in der Hülle."),
R("Wie gewinnt man Salz aus Salzwasser zurück?","Durch Eindampfen","Durch Sieben","Mit einem Magneten","Durch Filtrieren","easy","Wasser verdampft, Salz bleibt."),
R("Wie viele Elektronen hat ein neutrales Sauerstoffatom?","8","6","16","2","hard","Ordnungszahl 8 = 8 Protonen = 8 Elektronen.")
]},
{re:/informatik|computer|programmier|coding|algorithm|scratch/i,topic:'Informatik · 5. Klasse',
S:[
R("Wofür steht CPU?","Prozessor – das „Gehirn“ des Computers","Bildschirm","Speicherkarte","Tastatur","easy","Central Processing Unit."),
R("Wie viele Bit hat ein Byte?","8","4","16","2","easy","1 Byte = 8 Bit."),
R("Welche Ziffern kennt das Binärsystem?","0 und 1","0 bis 9","1 bis 10","A bis F","easy","Binär = Zweiersystem."),
R("Was ist ein Algorithmus?","Eine Schritt-für-Schritt-Anleitung zur Lösung","Ein Computervirus","Eine Webseite","Ein Gerät","easy","Genaue Handlungsvorschrift."),
R("Wofür steht WWW?","World Wide Web","Wide World Window","Web With Wires","World Web Wire","easy","Das Netz aus Webseiten."),
R("Was macht ein sicheres Passwort aus?","Lang, mit Zahlen und Sonderzeichen","1234","Dein Vorname","qwertz","easy","Lang und schwer zu erraten."),
R("Wie nennt man schädliche Programme?","Schadsoftware (Malware)","Browser","Betriebssystem","Treiber","easy","Malware schadet dem Rechner."),
R("Welche Dezimalzahl ist die Binärzahl 1010?","10","5","12","20","hard","8 + 2 = 10."),
R("Wofür nutzt man eine Schleife im Programm?","Um Anweisungen zu wiederholen","Um das Programm zu beenden","Um Dateien zu löschen","Um zu speichern","easy","Schleife = Wiederholung."),
R("Was speichert der Arbeitsspeicher (RAM)?","Daten, die gerade gebraucht werden","Alle Dateien für immer","Nur Fotos","Nur Passwörter","easy","RAM ist flüchtig."),
R("Welches Gerät ist ein Eingabegerät?","Tastatur","Monitor","Lautsprecher","Drucker","easy","Eingabe: Tastatur, Maus, Mikrofon.")
],
X:[
R("Wie viele verschiedene Werte kann 1 Byte darstellen?","256","8","128","100","hard","2⁸ = 256."),
R("Was macht eine Variable?","Sie speichert einen Wert","Sie löscht Programme","Sie zeichnet Bilder","Sie startet den PC","easy","Variablen sind Speicherplätze mit Namen."),
R("Was bedeutet „wenn … dann …“ im Programm?","Eine Bedingung","Eine Schleife","Ein Fehler","Ein Kommentar","easy","if-Anweisung."),
R("Wie heißt die Adresse einer Webseite?","URL","CPU","USB","RAM","easy","Uniform Resource Locator.")
]}];
function bankFor(topic,notes){
  const t=(topic+' '+notes).toLowerCase();
  let best=null,bi=1e9;
  BANK.forEach(b=>{const m=t.search(b.re);if(m>=0&&m<bi){bi=m;best=b}});
  return best;
}
function bankSet(b,nA,nB,x){
  x=x||{};
  const tr=(rows,k)=>rows.map(r=>({kind:k,q:r[0],options:[r[1],r[2],r[3],r[4]],answer:0,difficulty:r[5],explanation:r[6]}));
  const pick=(arr,n)=>{let a=shuffle(arr);if(x.diff&&x.diff!=='normal')a=a.sort((p,q)=>(q.difficulty==='hard')-(p.difficulty==='hard'));return a.slice(0,n)};
  const set=setFromRaw(b.topic,[...pick(tr(b.S,'sheet'),nA),...pick(tr(b.X,'exam'),nB)]);
  const lvl=/5\. Klasse|Anfänger/.test(b.topic)?b.topic.split('· ')[1]:'';
  set.note='Eingebauter Fragenpool (ohne KI)'+(x.level&&lvl&&x.level!==lvl&&!/Anfänger/.test(b.topic)?' · Niveau: '+lvl:'');
  return set;
}
