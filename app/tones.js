// Czech's part of the engine's tone tools (from the Thai course), which stay switched off: check() never
// finds a tone. What is used here:
//   CHANGES – Sounds › Word building: how Czech builds its words, one card for each pattern.
//   SOUNDS  – the pairs for Listen › Tricky sounds: words one sound apart; KINDS, their labels.
//   { key, title, note, words: [[Czech, pronunciation, meaning], ...] }   (pronunciation from app/lang.js)
// Every word should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const R = th => (typeof window !== 'undefined' && window.LANG ? window.LANG.romanize(th) : require('./lang.js').romanize(th));
  const W = (th, en) => [th, R(th), en];
  const CHANGES = [
    { key: 'gender', title: 'Three kinds of things', note: 'Every thing is a he, a she or an it, and you can nearly always hear which: a she ends in a, an it in o or e, a he in a consonant. The describing word follows.',
      words: [W('nový dům', 'a new house'), W('nová kniha', 'a new book'), W('nové auto', 'a new car'), W('velký pokoj', 'a big room'), W('velká rodina', 'a big family'), W('velké město', 'a big town')] },
    { key: 'object', title: 'The thing you want', note: 'A word in a changes to u when it is what you want, see or have. He words for things and it words stay as they are.',
      words: [W('káva', 'coffee'), W('kávu', '(I want) coffee'), W('voda', 'water'), W('vodu', '(I want) water'), W('čaj', 'tea'), W('čaj, prosím', 'tea, please')] },
    { key: 'in', title: 'In', note: 'The word after v changes its ending.',
      words: [W('Praha', 'Prague'), W('v Praze', 'in Prague'), W('Brno', 'Brno'), W('v Brně', 'in Brno'), W('hotel', 'a hotel'), W('v hotelu', 'in the hotel')] },
    { key: 'to', title: 'To', note: 'Do takes you into a place, na onto one: events, squares, stations and islands take na.',
      words: [W('do Prahy', 'to Prague'), W('do kina', 'to the cinema'), W('do Brna', 'to Brno'), W('na nádraží', 'to the station'), W('na hrad', 'to the castle')] },
    { key: 'with', title: 'With, and by', note: 'S is with. For a tool or a vehicle the ending is enough.',
      words: [W('s mlékem', 'with milk'), W('s kamarádem', 'with a friend'), W('s Annou', 'with Anna'), W('autobusem', 'by bus'), W('vlakem', 'by train'), W('kartou', 'by card')] },
    { key: 'verb', title: 'Who is doing it', note: 'The ending says who, so I and you are left out.',
      words: [W('dělám', 'I do'), W('děláš', 'you do (to a friend)'), W('dělá', 'he does, she does'), W('děláme', 'we do'), W('děláte', 'you do (politely)'), W('dělají', 'they do')] },
    { key: 'not', title: 'No and not', note: 'Put ne on the front, and it is one word.',
      words: [W('vím', 'I know'), W('nevím', 'I don’t know'), W('mám', 'I have'), W('nemám', 'I don’t have'), W('rozumím', 'I understand'), W('nerozumím', 'I don’t understand')] },
    { key: 'past', title: 'Yesterday, for him and for her', note: 'A man’s verb ends in l, a woman’s in la.',
      words: [W('byl jsem', 'I was (a man)'), W('byla jsem', 'I was (a woman)'), W('pracoval', 'he worked'), W('pracovala', 'she worked'), W('šel', 'he went'), W('šla', 'she went')] },
    { key: 'future', title: 'Tomorrow', note: 'Budu, I will, goes with most verbs. Verbs that mean one finished act already point ahead by themselves.',
      words: [W('budu pracovat', 'I will work'), W('budeš pracovat', 'you will work (to a friend)'), W('bude pršet', 'it will rain'), W('přijdu', 'I’ll come'), W('zavolám', 'I’ll call')] },
    { key: 'woman', title: 'A woman who', note: 'Add ka. In surnames add ová.',
      words: [W('učitel', 'a teacher'), W('učitelka', 'a teacher (a woman)'), W('student', 'a student'), W('studentka', 'a student (a woman)'), W('Novák', 'Mr Novák'), W('Nováková', 'Mrs Nováková')] },
    { key: 'small', title: 'Little and dear', note: 'Czechs make things small out of love, above all food and drink.',
      words: [W('káva', 'coffee'), W('kávička', 'a nice little coffee'), W('pivo', 'beer'), W('pivečko', 'a nice little beer'), W('dům', 'a house'), W('domeček', 'a little house')] },
    { key: 'more', title: 'More and most', note: 'Better, bigger, best: ší or ejší on the end, and nej on the front for the most.',
      words: [W('levný', 'cheap'), W('levnější', 'cheaper'), W('nejlevnější', 'cheapest'), W('dobrý', 'good'), W('lepší', 'better'), W('nejlepší', 'best')] },
    { key: 'polite', title: 'To a friend, or politely', note: 'With friends the verb ends in š, with everyone else in te.',
      words: [W('máš', 'you have (to a friend)'), W('máte', 'you have (politely)'), W('jdeš', 'you’re going (to a friend)'), W('jdete', 'you’re going (politely)'), W('promiň', 'sorry (to a friend)'), W('promiňte', 'sorry (politely)')] },
  ];
  // Words one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'len-1', kind: 'len', title: 'byt or být', words: [W('byt', 'a flat'), W('být', 'to be')] },
    { key: 'len-2', kind: 'len', title: 'pas or pás', words: [W('pas', 'a passport'), W('pás', 'a belt')] },
    { key: 'len-3', kind: 'len', title: 'dal or dál', words: [W('dal', 'he gave'), W('dál', 'further')] },
    { key: 'len-4', kind: 'len', title: 'vila or víla', words: [W('vila', 'a villa'), W('víla', 'a fairy')] },
    { key: 'len-5', kind: 'len', title: 'rada or ráda', words: [W('rada', 'advice'), W('ráda', 'gladly (a woman)')] },
    { key: 'r-1', kind: 'r', title: 'rada or řada', words: [W('rada', 'advice'), W('řada', 'a row')] },
    { key: 'r-2', kind: 'r', title: 'rád or řád', words: [W('rád', 'gladly (a man)'), W('řád', 'an order')] },
    { key: 'r-3', kind: 'r', title: 'var or vař', words: [W('var', 'a boil'), W('vař', 'cook!')] },
    { key: 'hook-1', kind: 'hook', title: 'kos or koš', words: [W('kos', 'a blackbird'), W('koš', 'a basket')] },
    { key: 'hook-2', kind: 'hook', title: 'sál or šál', words: [W('sál', 'a hall'), W('šál', 'a scarf')] },
    { key: 'hook-3', kind: 'hook', title: 'pec or peč', words: [W('pec', 'an oven'), W('peč', 'bake!')] },
    { key: 'h-1', kind: 'h', title: 'hlad or chlad', words: [W('hlad', 'hunger'), W('chlad', 'cold')] },
    { key: 'h-2', kind: 'h', title: 'hodit or chodit', words: [W('hodit', 'to throw'), W('chodit', 'to walk')] },
    { key: 'soft-1', kind: 'soft', title: 'ty or ti', words: [W('ty', 'you'), W('ti', 'to you')] },
    { key: 'soft-2', kind: 'soft', title: 'ne or ně', words: [W('ne', 'no'), W('ně', 'them')] },
  ];
  const KINDS = { len: 'short or long', r: 'r or ř', hook: 'with or without a hook', h: 'h or ch', soft: 'hard or soft' };

  const api = {
    check: () => null,
    tagFor: () => '',
    CONTRASTS: [], CHANGES, SOUNDS, KINDS,
    CHART: { heads: [], cols: [], rows: {} },
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, TONE_NAMES: {}, TONE_HOW: {}, TONE_SHORT: {}, BY_SYLLABLE: true,
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
