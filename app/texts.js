// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Czech, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["otevřeno", null, "Open"],
    ["dnes zavřeno", null, "Closed today"],
    ["východ", null, "Exit"],
    ["záchod", null, "Toilet"],
    ["lékárna", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Lucie introduces herself", kind: "An introduction", lines: [
    ["dobrý den! jmenuju se Lucie.", null, "Hello! My name is Lucie."],
    ["bydlím v Praze.", null, "I live in Prague."],
    ["je mi třicet a jsem učitelka.", null, "I'm thirty, and I'm a teacher."],
    ["jsem vdaná a mám dvě děti.", null, "I'm married and I have two children."],
    ["mám ráda hudbu.", null, "I like music."],
  ], questions: [
    ["How old is Lucie?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["ahoj! promiň, jdu pozdě.", null, "Hi! Sorry, I'm late."],
    ["moc prší.", null, "It's raining a lot."],
    ["jsem v autobuse.", null, "I'm on the bus."],
    ["za deset minut jsem v kavárně.", null, "I'll be at the café in ten minutes."],
    ["mám velký hlad! uvidíme se!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["prosím tě, jdi na trh.", null, "Please go to the market."],
    ["potřebujeme chleba, mléko a vejce.", null, "We need bread, milk and eggs."],
    ["a kilo rajčat.", null, "And a kilo of tomatoes."],
    ["nekupuj ryby: jsou moc drahé.", null, "Don't buy fish: it's too expensive."],
    ["děkuju! uvidíme se večer.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Brno", kind: "A message", lines: [
    ["ahoj! teď jsem v Brně.", null, "Hi! I'm in Brno now."],
    ["jsem tady poprvé a je to tu krásné.", null, "This is my first time here, and it's very beautiful."],
    ["včera jsem šla do muzea.", null, "Yesterday I went to the museum."],
    ["jídlo je výborné a je levné.", null, "The food is very good, and it's cheap."],
    ["zítra bude pršet, proto zůstanu v hotelu.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["chybíš mi!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["ahoj, zlatíčko! jak se dnes máš?", null, "Hello, my dear! How are you today?"],
    ["máma říká, že máš horečku.", null, "Your mum says you have a fever."],
    ["pij čaj a hodně spi.", null, "Drink tea and sleep a lot."],
    ["zítra nechoď do práce.", null, "Don't go to work tomorrow."],
    ["modlím se za tebe.", null, "I'm praying for you."],
    ["brzy se uzdrav! Bůh ti žehnej!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["jednoho dne šla Jana na trh.", null, "One day Jana went to the market."],
    ["najednou řekla: \"kde je moje peněženka?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["měla velký strach.", null, "She was very worried."],
    ["jeden muž řekl: \"je to vaše peněženka?\"", null, "A man said: “Is this your wallet?”"],
    ["\"ano! děkuju!\" řekla Jana.", null, "“Yes! Thank you!” said Jana."],
    ["nakonec byla šťastná. \"díky Bohu!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Jana go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
