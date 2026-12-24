// Songs for the Song tab. Only words that are free to use: old songs whose writers died long ago, traditional
// children's songs, and a Bible verse from an old translation. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary.)
//   sections: lines of th (Czech), en (meaning), gloss: [English, Czech] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: "kubo",
    title: "Bratře Kubo",
    titleEn: "Brother Jacob",
    artist: "Traditional · a children’s round",
    source: yt("Bratře Kubo dětská písnička"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "You already know the tune: Frère Jacques, Are you sleeping, Brother John? Here he lies on his pillow while the sun is shining outside. The easiest place to start.",
    sections: [
      { name: "Song", lines: [
        { th: "bratře Kubo, bratře Kubo", en: "Brother Jacob, Brother Jacob", gloss: [["Brother", "bratře"], ["Jacob", "Kubo"]] },
        { th: "ještě spíš? ještě spíš?", en: "are you still sleeping? are you still sleeping?", gloss: [["still", "ještě"], ["you are sleeping", "spíš"]] },
        { th: "venku slunce září", en: "outside the sun is shining", gloss: [["outside", "venku"], ["the sun", "slunce"], ["is shining", "září"]] },
        { th: "ty jsi na polštáři", en: "you are on your pillow", gloss: [["you", "ty"], ["are", "jsi"], ["on", "na"], ["pillow", "polštáři"]] },
        { th: "vstávej již, vstávej již", en: "get up now, get up now", gloss: [["get up", "vstávej"], ["now", "již"]] },
      ] },
    ],
    words: [
      { id: "song-sleeping", en: "are you still sleeping?", th: "Ještě spíš?" },
      { id: "song-pillow", en: "a pillow", th: "Polštář." },
      { id: "song-outside", en: "outside", th: "Venku." },
    ],
  },
  {
    id: "pes",
    title: "Skákal pes",
    titleEn: "The dog was jumping",
    artist: "Traditional · a folk song",
    source: yt("Skákal pes přes oves"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "A dog jumps over the oats, a hunter with a feather in his hat walks behind him, and nobody knows why the dog is so happy. Every Czech can sing it.",
    sections: [
      { name: "First verse", lines: [
        { th: "skákal pes přes oves", en: "a dog was jumping over the oats", gloss: [["was jumping", "skákal"], ["a dog", "pes"], ["over", "přes"], ["the oats", "oves"]] },
        { th: "přes zelenou louku", en: "over the green meadow", gloss: [["over", "přes"], ["green", "zelenou"], ["meadow", "louku"]] },
        { th: "šel za ním myslivec", en: "a hunter walked behind him", gloss: [["walked", "šel"], ["behind him", "za ním"], ["a hunter", "myslivec"]] },
        { th: "péro na klobouku", en: "a feather on his hat", gloss: [["a feather", "péro"], ["on", "na"], ["his hat", "klobouku"]] },
      ] },
      { name: "Second verse", lines: [
        { th: "pejsku náš, co děláš", en: "little dog of ours, what are you doing", gloss: [["little dog", "pejsku"], ["ours", "náš"], ["what", "co"], ["are you doing", "děláš"]] },
        { th: "žes tak vesel stále?", en: "that you’re so merry all the time?", gloss: [["that you’re", "žes"], ["so", "tak"], ["merry", "vesel"], ["all the time", "stále"]] },
        { th: "řek bych vám, nevím sám", en: "I would tell you, I don’t know myself", gloss: [["I would tell", "řek bych"], ["you", "vám"], ["I don’t know", "nevím"], ["myself", "sám"]] },
        { th: "hop! a skákal dále", en: "hop! and he went on jumping", gloss: [["and", "a"], ["jumping", "skákal"], ["went on", "dále"]] },
      ] },
    ],
    words: [
      { id: "song-dog", en: "a dog", th: "Pes." },
      { id: "song-meadow", en: "a green meadow", th: "Zelená louka." },
      { id: "song-hat", en: "a hat", th: "Klobouk." },
      { id: "song-dont-know", en: "I don’t know myself", th: "Nevím sám." },
    ],
  },
  {
    id: "domov",
    title: "Kde domov můj",
    titleEn: "Where is my home",
    artist: "Josef Kajetán Tyl · 1834",
    source: yt("Kde domov můj česká hymna"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The national anthem began as a song in a comedy, sung by an old blind fiddler. It asks where home is, and answers with water, pine woods and orchards in bloom.",
    sections: [
      { name: "Song", lines: [
        { th: "kde domov můj, kde domov můj", en: "where is my home, where is my home", gloss: [["where", "kde"], ["home", "domov"], ["my", "můj"]] },
        { th: "voda hučí po lučinách", en: "water murmurs across the meadows", gloss: [["water", "voda"], ["murmurs", "hučí"], ["across", "po"], ["the meadows", "lučinách"]] },
        { th: "bory šumí po skalinách", en: "pine woods rustle over the rocks", gloss: [["pine woods", "bory"], ["rustle", "šumí"], ["over", "po"], ["the rocks", "skalinách"]] },
        { th: "v sadě skví se jara květ", en: "in the orchard gleams the blossom of spring", gloss: [["in", "v"], ["the orchard", "sadě"], ["gleams", "skví se"], ["of spring", "jara"], ["the blossom", "květ"]] },
        { th: "zemský ráj to na pohled", en: "it is an earthly paradise to look at", gloss: [["earthly", "zemský"], ["paradise", "ráj"], ["it", "to"], ["to look at", "na pohled"]] },
      ] },
    ],
    words: [
      { id: "song-home", en: "home", th: "Domov." },
      { id: "song-water", en: "water", th: "Voda." },
      { id: "song-paradise", en: "paradise", th: "Ráj." },
      { id: "song-spring", en: "spring", th: "Jaro." },
    ],
  },
  {
    id: "vanoce",
    title: "Narodil se Kristus Pán",
    titleEn: "Christ the Lord is born",
    artist: "Traditional · a carol of the 15th century",
    source: yt("Narodil se Kristus Pán koleda"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The carol everyone stands up for at the end of midnight mass. A small flower has bloomed for us from a rose.",
    sections: [
      { name: "First verse", lines: [
        { th: "narodil se Kristus Pán", en: "Christ the Lord is born", gloss: [["is born", "narodil se"], ["Christ", "Kristus"], ["the Lord", "Pán"]] },
        { th: "veselme se", en: "let us be merry", gloss: [["let us be merry", "veselme se"]] },
        { th: "z růže kvítek vykvet nám", en: "from a rose a little flower bloomed for us", gloss: [["from", "z"], ["a rose", "růže"], ["a little flower", "kvítek"], ["bloomed", "vykvet"], ["for us", "nám"]] },
        { th: "radujme se", en: "let us rejoice", gloss: [["let us rejoice", "radujme se"]] },
      ] },
    ],
    words: [
      { id: "song-born", en: "he was born", th: "Narodil se." },
      { id: "song-flower", en: "a little flower", th: "Kvítek." },
      { id: "song-rose", en: "a rose", th: "Růže." },
    ],
  },
  {
    id: "zalm",
    title: "Hospodin jest můj pastýř",
    titleEn: "Psalm 23",
    artist: "Psalm 23 · the Kralice Bible, 1613",
    source: yt("Hospodin je můj pastýř žalm 23"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The Lord is my shepherd, in the Bible of Kralice, the book that kept the Czech language alive in many homes for two hundred years. Read slowly, and let each phrase rest.",
    sections: [
      { name: "Verses 1 and 2", lines: [
        { th: "Hospodin jest můj pastýř", en: "the Lord is my shepherd", gloss: [["the Lord", "Hospodin"], ["is", "jest"], ["my", "můj"], ["shepherd", "pastýř"]] },
        { th: "nebudu míti nedostatku", en: "I shall not be in want", gloss: [["I shall not", "nebudu"], ["be in", "míti"], ["want", "nedostatku"]] },
        { th: "na pastvách zelených pase mne", en: "in green pastures he feeds me", gloss: [["in", "na"], ["pastures", "pastvách"], ["green", "zelených"], ["feeds", "pase"], ["me", "mne"]] },
        { th: "k vodám tichým mne přivodí", en: "to quiet waters he leads me", gloss: [["to", "k"], ["waters", "vodám"], ["quiet", "tichým"], ["leads", "přivodí"], ["me", "mne"]] },
      ] },
    ],
    words: [
      { id: "song-lord", en: "the Lord", th: "Hospodin." },
      { id: "song-shepherd", en: "a shepherd", th: "Pastýř." },
      { id: "song-quiet", en: "quiet", th: "Tichý." },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
