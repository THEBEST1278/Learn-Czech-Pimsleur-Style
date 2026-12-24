// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Czech, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course, in small letters.
// Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  "děkuju": { en: "thank you", parts: [["děk", null, "thanks"], ["uju", null, "I do"]], note: "The same word as German danke and English thank." },
  "promiňte": { en: "excuse me", parts: [["pro", null, "through"], ["minout", null, "to pass by"], ["te", null, "(polite) you"]], note: "Let it pass." },
  "prosím": { en: "please", parts: [["prosit", null, "to ask, to beg"]], note: "I beg." },
  "shledanou": { en: "(until) seeing again", parts: [["s", null, "together"], ["hledat", null, "to look for"]], note: "Until we look on each other again." },
  "samozřejmě": { en: "of course", parts: [["samo", null, "by itself"], ["zřejmě", null, "clearly"]], note: "Clear by itself." },
  "dvanáct": { en: "twelve", parts: [["dva", null, "two"], ["na", null, "on"], ["deset", null, "ten"]], note: "Two on ten." },
  "dvacet": { en: "twenty", parts: [["dva", null, "two"], ["deset", null, "ten"]], note: "Two tens." },
  "padesát": { en: "fifty", parts: [["pět", null, "five"], ["desát", null, "tens"]] },
  "korun": { en: "crowns, Czech money", parts: [["koruna", null, "a crown"]] },
  "peníze": { en: "money", parts: [["peníz", null, "a coin"]], note: "A cousin of English penny." },
  "bankomat": { en: "a cash machine", parts: [["banka", null, "a bank"], ["automat", null, "a machine"]] },
  "polévka": { en: "soup", parts: [["polévat", null, "to pour over"]], note: "Something poured." },
  "zelenina": { en: "vegetables", parts: [["zelený", null, "green"]] },
  "rajčat": { en: "tomatoes", parts: [["ráj", null, "paradise"]], note: "The apple of paradise. In Moravia people say rajčata, in German-speaking lands Paradeiser." },
  "knedlíky": { en: "dumplings", parts: [["Knödel", null, "dumplings (German)"]] },
  "svíčková": { en: "beef in cream sauce", parts: [["svíčka", null, "a candle"]], note: "The cut of beef is long and thin like a candle." },
  "nádraží": { en: "a railway station", parts: [["na", null, "on"], ["dráha", null, "a track"]], note: "On the track." },
  "zastávka": { en: "a stop", parts: [["za", null, "(finished)"], ["stát", null, "to stand"]] },
  "nástupiště": { en: "a platform", parts: [["nástup", null, "getting on"], ["iště", null, "a place for"]], note: "A place for getting on. In the same way hřiště, a playground, is a place for play." },
  "zpoždění": { en: "a delay", parts: [["pozdě", null, "late"]] },
  "východ": { en: "a way out; the east", parts: [["vy", null, "out"], ["chod", null, "a going"]] },
  "vchod": { en: "a way in", parts: [["v", null, "in"], ["chod", null, "a going"]] },
  "snídaně": { en: "breakfast", parts: [["s", null, "(together)"], ["jíst", null, "to eat"]] },
  "ručník": { en: "a towel", parts: [["ruka", null, "a hand"]] },
  "manželka": { en: "a wife", parts: [["manžel", null, "a husband"], ["ka", null, "(a woman)"]] },
  "babička": { en: "a grandmother", parts: [["bába", null, "an old woman"], ["ička", null, "dear little"]] },
  "pondělí": { en: "Monday", parts: [["po", null, "after"], ["neděle", null, "Sunday"]] },
  "neděli": { en: "Sunday", parts: [["ne", null, "not"], ["dělat", null, "to work"]], note: "The day of no work." },
  "čtvrtek": { en: "Thursday", parts: [["čtvrtý", null, "fourth"]] },
  "středa": { en: "Wednesday", parts: [["střed", null, "the middle"]] },
  "odpoledne": { en: "in the afternoon", parts: [["od", null, "from"], ["poledne", null, "noon"]] },
  "víkendu": { en: "the weekend", parts: [["weekend", null, "weekend (English)"]] },
  "lékárna": { en: "a pharmacy", parts: [["lék", null, "a medicine"], ["árna", null, "a place for"]] },
  "nemocnice": { en: "a hospital", parts: [["nemoc", null, "an illness"], ["nice", null, "a place for"]], note: "Illness is ne-moc: no strength." },
  "počítač": { en: "a computer", parts: [["počítat", null, "to count"], ["ač", null, "(the one that does it)"]], note: "The counter." },
  "náměstí": { en: "a square", parts: [["na", null, "on"], ["město", null, "a town"]] },
  "vánoce": { en: "Christmas", parts: [["Weihnacht", null, "holy night (German)"]] },
  "velikonoce": { en: "Easter", parts: [["velký", null, "great"], ["noc", null, "a night"]], note: "The great nights." },
  "šťastný": { en: "happy, lucky", parts: [["štěstí", null, "luck, happiness"]] },
  "nejlepší": { en: "best", parts: [["nej", null, "most"], ["lepší", null, "better"]] },
  "letiště": { en: "an airport", parts: [["let", null, "a flight"], ["iště", null, "a place for"]] },
};

// Word families: one piece, many words. Shown on the Words page.
window.ROOTS = [
  { root: "vod", en: "water", words: [["voda", null, "water"], ["vodka", null, "vodka: little water"], ["vodník", null, "the water goblin of the fairy tales"], ["vodopád", null, "a waterfall"]] },
  { root: "chod", en: "going", words: [["vchod", null, "an entrance"], ["východ", null, "an exit"], ["chodit", null, "to walk, to go often"], ["obchod", null, "a shop"], ["chodník", null, "a pavement"]] },
  { root: "moc", en: "power, strength", words: [["moc", null, "a lot; power"], ["pomoc", null, "help"], ["nemoc", null, "an illness"], ["nemocnice", null, "a hospital"], ["můžu", null, "I can"]] },
  { root: "děl", en: "doing, work", words: [["dělat", null, "to do"], ["neděle", null, "Sunday: no work"], ["pondělí", null, "Monday: after Sunday"], ["dělník", null, "a worker"]] },
  { root: "pět", en: "five", words: [["pět", null, "five"], ["pátek", null, "Friday, the fifth day"], ["patnáct", null, "fifteen"], ["padesát", null, "fifty"]] },
  { root: "pis", en: "writing", words: [["psát", null, "to write"], ["dopis", null, "a letter"], ["podpis", null, "a signature"], ["časopis", null, "a magazine: a writing of the time"]] },
  { root: "-árna", en: "a place for", words: [["lékárna", null, "a pharmacy"], ["kavárna", null, "a café"], ["cukrárna", null, "a cake shop"], ["pekárna", null, "a bakery"]] },
  { root: "-ka", en: "a woman who", words: [["učitelka", null, "a teacher (a woman)"], ["studentka", null, "a student (a woman)"], ["kamarádka", null, "a friend (a woman)"], ["Češka", null, "a Czech woman"]] },
  { root: "English cousins", en: "the same old words", words: [["sestra", null, "a sister"], ["bratr", null, "a brother"], ["dcera", null, "a daughter"], ["syn", null, "a son"], ["tři", null, "three"], ["nos", null, "a nose"], ["mléko", null, "milk"], ["sníh", null, "snow"]] },
  { root: "words Czech gave the world", en: "from Czech", words: [["robot", null, "a robot, from robota, forced work"], ["pistole", null, "a pistol"], ["dolar", null, "a dollar: from Jáchymov, Joachimsthal, where silver thalers were made"]] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
