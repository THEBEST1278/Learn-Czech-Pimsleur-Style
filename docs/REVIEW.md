# Checking the Czech: a guide for native speakers

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people actually say it this way?** The course teaches everyday spoken Czech: *vy* with strangers, *ty* with friends. If people would say it differently, change it.
2. **The pronunciation guide** under each phrase (*Děkuju* → *DYE-ku-yu*). It is made by rules in [app/lang.js](../app/lang.js): if a word comes out wrong, add it to the `SAID` table there.
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The Sounds tab** in [app/letters.js](../app/letters.js) and [app/tones.js](../app/tones.js): the key words, how
  each sound is described for an English speaker, and the pairs for Tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js).
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| the whole course | *děkuju*, *jmenuju se*, *můžu* and *potřebuju* everywhere, not *-ji*: the right choice for a beginner? |
| `nice-to-meet` | *Těší mě*: still what people say? |
| `i-want-tea` | *{Chtěl|Chtěla} bych čaj*, or *Dám si čaj*? |
| `keep-change` | *To je dobré*: what you would say to a waiter? |
| `table` | *Stůl pro dva, prosím* |
| `half-past`, `quarter-past`, `quarter-to` | *Půl čtvrté*, *čtvrt na tři*, *tři čtvrtě na čtyři*: as you would say them? |
| `cottage` | *Jedeme na chatu*: a fair picture of the weekend? |
| `at-home` | *Buď jako doma* |
| `god-willing`, `god-bless`, `thank-god` | The faith unit: *Dá-li Bůh*, *Bůh vám žehnej*, *Díky Bohu*. Is it what believers say today? |
| `will-learn` | *Budu se učit česky*, or *Naučím se česky*? |
| `story-over` | *Zazvonil zvonec a pohádky je konec*: the usual end of a fairy tale? |
| *ř* in the guide | *rzh* and *rsh*: the nearest English letters can come? |
| `domov`, `vanoce` (songs) | The words as they are usually sung? |
| `zalm` | Psalm 23 in the Kralice Bible was written from memory: please check it against a printed Bible. |
| `pes` (song) | The words as children sing them? There are several versions. |
