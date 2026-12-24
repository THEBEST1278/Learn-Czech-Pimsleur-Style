// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Czech, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S("greetings", ["Jmenuju se Jana.", "My name is Jana."], ["Mám se dobře, děkuju.", "I'm fine, thank you."], ["Dobrý den, jak se máte?", "Hello, how are you?"], ["Dobrou noc, uvidíme se!", "Good night, see you!"]),
  S("getting-by", ["Promiňte, nerozumím.", "Excuse me, I don't understand."], ["Mluvíte trochu anglicky?", "Do you speak a little English?"], ["Ještě jednou a pomalu, prosím.", "Once more and slowly, please."], ["Vím, co to znamená.", "I know what it means."]),
  S("numbers", ["Dvacet pět.", "Twenty-five."], ["Třicet osm.", "Thirty-eight."], ["Je mi padesát let.", "I'm fifty years old."], ["Dva tisíce tři sta.", "Two thousand three hundred."]),
  S("money", ["Kolik stojí káva?", "How much is the coffee?"], ["Je to moc drahé.", "It's very expensive."], ["Nemám kartu.", "I don't have a card."], ["Kde je tady bankomat?", "Where is there a cash machine here?"]),
  S("want-have-can", ["Chci čaj.", "I want tea."], ["Nemám čas na kávu.", "I don't have time for coffee."], ["Můžu dostat vodu?", "Can I have some water?"], ["Musíš jít?", "Do you have to go?"]),
  S("question-words", ["Kdo je tam?", "Who is there?"], ["Kdy jdeš domů?", "When are you going home?"], ["Proč nevíš?", "Why don't you know?"], ["Odkud je Jana?", "Where is Jana from?"]),
  S("cafe", ["Dvě kávy, prosím.", "Two coffees, please."], ["Čaj s mlékem a bez cukru.", "Tea with milk and without sugar."], ["Ještě jedno pivo.", "One more beer."], ["Stůl pro tři, prosím.", "A table for three, please."]),
  S("food", ["Nejím ryby.", "I don't eat fish."], ["Mám {rád|ráda} polévku.", "I like soup."], ["Máte zeleninu?", "Do you have vegetables?"], ["Chleba a sýr, prosím.", "Bread and cheese, please."]),
  S("market", ["Kolik stojí tenhle?", "How much is this one?"], ["Máte menší velikost?", "Do you have a smaller size?"], ["Kilo cibule, prosím.", "A kilo of onions, please."], ["Obchod je zavřený.", "The shop is closed."]),
  S("directions", ["Banka je vpravo.", "The bank is on the right."], ["Je hotel daleko?", "Is the hotel far?"], ["Jděte rovně a pak doprava.", "Go straight on and then right."], ["Kostel je naproti nádraží.", "The church is opposite the station."]),
  S("transport", ["Kdy jede autobus do Prahy?", "When does the bus to Prague leave?"], ["Dvě jízdenky, prosím.", "Two tickets, please."], ["Autobus má zpoždění.", "The bus is late."], ["Kde je zastávka tramvaje?", "Where is the tram stop?"]),
  S("airport", ["Kde je můj kufr?", "Where is my suitcase?"], ["Zůstanu jeden týden.", "I'm staying one week."], ["Jsem tady s rodinou.", "I'm here with my family."], ["Potřebuju taxi.", "I need a taxi."]),
  S("hotel", ["Pokoj na dvě noci.", "A room for two nights."], ["Kde je můj klíč?", "Where is my key?"], ["Nefunguje výtah.", "The lift isn't working."], ["V kolik je snídaně?", "What time is breakfast?"]),
  S("about-you", ["Bydlím v Praze.", "I live in Prague."], ["Můj manžel je učitel.", "My husband is a teacher."], ["Učíš se česky?", "Are you learning Czech?"], ["Moje sestra bydlí v Londýně.", "My sister lives in London."]),
  S("family", ["Můj bratr má dvě děti.", "My brother has two children."], ["To je můj děda.", "This is my grandpa."], ["Máš sestru?", "Do you have a sister?"], ["Moje máma je z Brna.", "My mum is from Brno."]),
  S("free-time", ["Umíš vařit?", "Can you cook?"], ["O víkendu hraju fotbal.", "At the weekend I play football."], ["{Rád|Ráda} plavu.", "I like swimming."], ["Pojďme do kina!", "Let's go to the cinema!"]),
  S("days", ["Zítra je sobota.", "Tomorrow is Saturday."], ["V pondělí pracuju.", "On Monday I work."], ["Včera byla neděle.", "Yesterday was Sunday."], ["Uvidíme se v pátek večer.", "See you on Friday evening."]),
  S("telling-time", ["Je pět hodin.", "It's five o'clock."], ["Film je v osm.", "The film is at eight."], ["Přijdu za dvacet minut.", "I'll come in twenty minutes."], ["Je půl druhé.", "It's half past one."]),
  S("weather", ["Zítra bude hezky.", "Tomorrow it will be nice."], ["Dnes nesněží.", "It isn't snowing today."], ["V zimě je tady velká zima.", "In winter it's very cold here."], ["Kde mám deštník?", "Where is my umbrella?"]),
  S("feelings", ["Proč jsi {>smutný|smutná}?", "Why are you sad?"], ["Dnes jsem moc {unavený|unavená}.", "I'm very tired today."], ["Máš strach?", "Are you scared?"], ["Chybíte mi.", "I miss you."]),
  S("health", ["Bolí tě hlava?", "Does your head hurt?"], ["Bolí mě ruka.", "My hand hurts."], ["Potřebuju lék.", "I need medicine."], ["Dnes je mi líp.", "I'm better today."]),
  S("phone", ["Zavolej mi zítra.", "Call me tomorrow."], ["Pošli mi zprávu.", "Send me a message."], ["Kde je můj telefon?", "Where is my phone?"], ["Anna není doma.", "Anna is not at home."]),
  S("city", ["Kde je tady nemocnice?", "Where is there a hospital here?"], ["Praha je krásné město.", "Prague is a beautiful city."], ["Jeden lístek do muzea, prosím.", "One ticket to the museum, please."], ["Most je blízko.", "The bridge is near."]),
  S("faith", ["Čtu Bibli každý den.", "I read the Bible every day."], ["Bůh je láska.", "God is love."], ["Modlíme se spolu.", "We pray together."], ["Veselé Vánoce celé rodině!", "Merry Christmas to the whole family!"]),
  S("reactions", ["Myslím, že ne.", "I don't think so."], ["To je super nápad!", "That's a super idea!"], ["Možná máš pravdu.", "Maybe you're right."], ["Opravdu to nevíš?", "You really don't know?"]),
  S("home", ["Máma je v kuchyni.", "Mum is in the kitchen."], ["Chceš ještě čaj?", "Do you want more tea?"], ["Oběd byl výborný.", "Lunch was delicious."], ["Kde je světlo?", "Where is the light?"]),
  S("problems", ["Telefon nefunguje.", "The phone isn't working."], ["{Ztratil|Ztratila} jsem klíč.", "I've lost my key."], ["Pomozte mi, prosím.", "Help me, please."], ["Zavolejte policii!", "Call the police!"]),
  S("opinions", ["To není moc důležité.", "It isn't very important."], ["Čeština není lehká.", "Czech isn't easy."], ["Myslím, že je to pravda.", "I think it's true."], ["Co myslíš ty?", "What do you think?"]),
  S("work", ["Můj šéf je z Ameriky.", "My boss is from America."], ["Zítra nepracuju.", "I'm not working tomorrow."], ["Schůzka je v deset.", "The meeting is at ten."], ["Potřebuju nový počítač.", "I need a new computer."]),
  S("describing", ["Máš nové auto?", "Do you have a new car?"], ["Voda je studená.", "The water is cold."], ["Ten hrad je moc starý.", "That castle is very old."], ["Mám {rád|ráda} modrou barvu.", "I like the colour blue."]),
  S("past", ["Včera pršelo.", "It rained yesterday."], ["Kde jsi {>byl|byla}?", "Where were you?"], ["{Viděl|Viděla} jsem Karlův most.", "I saw Charles Bridge."], ["Loni jsem {pracoval|pracovala} v Praze.", "Last year I worked in Prague."]),
  S("future", ["Zítra budu pracovat.", "I'll be working tomorrow."], ["Příští rok pojedu do Česka.", "Next year I'll go to Czechia."], ["Přijdeš v neděli?", "Will you come on Sunday?"], ["Budeme čekat tady.", "We'll wait here."]),
  S("doing-now", ["Piju kávu.", "I'm drinking coffee."], ["Děti spí.", "The children are sleeping."], ["Co čteš?", "What are you reading?"], ["Teď nemůžu mluvit.", "I can't talk now."]),
  S("comparing", ["Tahle káva je lepší.", "This coffee is better."], ["Můj bratr je vyšší než táta.", "My brother is taller than dad."], ["Vlak je rychlejší než autobus.", "The train is faster than the bus."], ["Kde je nejlepší pivo?", "Where is the best beer?"]),
  S("connectors", ["Chci přijít, ale nemám čas.", "I want to come, but I have no time."], ["Mám hlad i žízeň.", "I'm both hungry and thirsty."], ["Když máš čas, zavolej mi.", "If you have time, call me."], ["Nepřijdu, protože prší.", "I won't come, because it's raining."]),
  S("story", ["Jednoho dne pojedu do Prahy.", "One day I'll go to Prague."], ["Nakonec bylo hezky.", "In the end the weather was nice."], ["Potom jsme šli domů.", "After that we went home."], ["To je dlouhá pohádka.", "That's a long fairy tale."]),
];
for (const set of window.SENTENCES) for (const it of set.items) it[1] = window.LANG.romanize(it[0]);
})();
