// Czech sounds and spelling, for the Sounds tab. Czech is written as it is said: a hook changes a letter's
// sound (c, č), an accent makes a vowel long (a, á), and the first syllable is always the strong one.
//
// Each item is one sound.
//   th      – how it is written (shown big)
//   name    – a key word with it, said by the Czech voice
//   rom     – the key word in the pronunciation guide (from app/lang.js)
//   kind    – 'vowel', 'cons', 'end' or 'spell'
//   sound   – the sound in the guide, short: shown big on the card
//   say     – what the English narrator says about it
//   example – a phrase with it {th, en}
//   spell   – the letters that spell it, to light them up in the example
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (key, kind, th, name, sound, say, example, spell) => ({ id: 'L:' + key, th, name, kind, sound, say, example, spell: spell || [window.LANG.lower(th)] });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: "vowels", title: "Sounds 1 · Short and long vowels",
        items: [
          S("a", "vowel", "a", "dobrá", "a", "A is open and short, between the a of cat and the u of cut", ex("Ano.", "Yes.")),
          S("aa", "vowel", "á", "máma", "ah", "The accent makes it long: ah, as in father. An accent never means strength; the strong syllable is the first", ex("Mám čas.", "I have time.")),
          S("y", "vowel", "y, ý", "byt", "i, ee", "Y is just another way to write i: byt, a flat, is bit. With an accent it is long: ee", ex("Dobrý den!", "Hello!"), ["y", "ý"]),
          S("ii", "vowel", "í", "víno", "ee", "A long ee", ex("Prosím.", "Please.")),
          S("uu", "vowel", "ú, ů", "dům", "oo", "A long oo. At the start of a word it wears an accent, ú, and inside a word a little ring, ů", ex("To je můj pas.", "This is my passport."), ["ú", "ů"]),
          S("ou", "vowel", "ou", "mouka", "oh", "O and u glide together, as in the English oh", ex("Dobrou noc!", "Good night!")),
        ],
      },
      {
        key: "hooks", title: "Sounds 2 · The hooks",
        items: [
          S("c-hook", "cons", "č", "čaj", "ch", "A hook makes a softer brother of the letter: č is ch, as in chair", ex("Čaj, prosím.", "Tea, please.")),
          S("s-hook", "cons", "š", "šest", "sh", "Š is sh, as in ship", ex("Ještě jednou.", "Once more.")),
          S("z-hook", "cons", "ž", "žena", "zh", "Ž is the s of measure", ex("Můžu dál?", "May I come in?")),
          S("r-hook", "cons", "ř", "řeka", "rzh", "The famous one. Roll an r and say zh at the same time. Until it comes, rzh said quickly will do, and children learn it last too", ex("Tři.", "Three.")),
          S("e-hook", "vowel", "ě", "děda", "ye", "The hook on e puts a little y in front of it: dě is dye, ně nye. After m you also hear an n: mě, me, is mnye", ex("Těší mě.", "Nice to meet you.")),
          S("soft", "cons", "ď, ť, ň", "loď", "dy, ty, ny", "D, t and n with a hook, or with an apostrophe, melt into a y: said with the tongue flat, like the ny of canyon", ex("Teď.", "Now."), ["ď", "ť", "ň"]),
        ],
      },
      {
        key: "cons", title: "Sounds 3 · Consonants that surprise",
        items: [
          S("c", "cons", "c", "noc", "ts", "C is ts, as in cats, in every place", ex("Co je to?", "What is this?")),
          S("j", "cons", "j", "jídlo", "y", "J is y, as in yes", ex("Ahoj!", "Hi!")),
          S("ch", "cons", "ch", "chleba", "kh", "One letter in the Czech alphabet, after h: the ch of Scottish loch", ex("Mám chuť na kávu.", "I feel like a coffee.")),
          S("h", "cons", "h", "hrad", "h", "H is always said, deep and with voice", ex("Hrad je tam.", "The castle is there.")),
          S("di", "spell", "di, ti, ni", "děti", "dyi, tyi, nyi", "Before i, the letters d, t and n are soft too: ti, to you, is tyi, but ty, you, is ti", ex("Není zač!", "You're welcome!"), ["ti", "ni", "di"]),
          S("nul", "spell", "r, l", "prst", "r", "In Czech, r and l can stand in for a vowel. Prst, a finger; vlk, a wolf; Brno, a city: just hum the r", ex("Čtvrtek.", "Thursday."), ["r"]),
        ],
      },
      {
        key: "change", title: "Sounds 4 · What the spelling doesn't say",
        items: [
          S("final", "spell", "-b, -d, -v, -z", "led", "p, t, f, s", "At the end of a word, the letters b, d, v, z and ž lose their voice: hrad is hrat, and lev, a lion, is lef", ex("Hrad.", "A castle."), ["d"]),
          S("v", "spell", "v-", "včera", "f", "V in front of p, t, k, s, č is f, also when it is a word of its own: včera, yesterday, is FCHE-ra", ex("V kolik hodin?", "At what time?"), ["V", "v"]),
          S("js", "spell", "js-, jd-, jm-", "jsem", "s, d, m", "In quick speech the j at the start of these words is not said: jsem, I am, is sem, and jdu, I'm going, is du", ex("Jsem doma.", "I'm at home."), ["Js", "js"]),
          S("first", "spell", "1-2-3", "pivovar", "1-2-3", "The first syllable is the strong one, always. A little word in front takes the strength over: na shledanou, do Prahy, bez cukru", ex("Na shledanou!", "Goodbye!"), ["Na"]),
        ],
      },
    ],
  };

  // The pronunciation guide comes from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = window.LANG.romanize(it.name);
    it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
