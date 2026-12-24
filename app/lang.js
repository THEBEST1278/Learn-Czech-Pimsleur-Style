// The language this app teaches: Czech. Everything the engine (app.js) needs to know about it is here.
//
// The pronunciation guide is made here from the spelling: Czech is written as it is said, and the first
// syllable is always the strong one (in capitals): děkuju DYE-ku-yu, dobrý den DO-bree den.
//   a a, á ah, e e, é eh, i and y i, í and ý ee, o o, u u, ú and ů oo, ou oh, ě ye;
//   c is ts, č ch, š sh, ž zh, ř rzh, ch kh, j y, ď dy, ť ty, ň ny; b, d, v, z at the end are p, t, f, s.
(function () {
  const lower = s => String(s).toLowerCase();
  const upper = s => String(s).toUpperCase();
  // Words said other than their letters suggest.
  const SAID = {
    jsem: 'sem', jsi: 'si', je: 'ye', jsme: 'smeh', jste: 'steh', jsou: 'soh', jest: 'yest', jdu: 'du', jdeš: 'desh', jde: 'deh', jdeme: 'DE-meh',
    jdete: 'DE-teh', 'jděte': 'DYE-teh', 'jmenuju': 'ME-nu-yu', jmenujete: 'ME-nu-ye-teh', 'jmenuješ': 'ME-nu-yesh', 'jméno': 'MEH-no',
    'jmenuji': 'ME-nu-yi', sedm: 'SE-dum', osm: 'O-sum', dcera: 'TSE-ra', srdce: 'SR-tseh', wifi: 'VI-fi', 'víkendu': 'VEE-ken-du', weekend: 'VEE-kent',
    sim: 'sim', automat: 'OW-to-mat', shledanou: 'SKHLE-da-noh', nashle: 'NAS-khleh', 'šťastný': 'SHTYAS-nee', 'šťastná': 'SHTYAS-nah', dnes: 'dnes',
    sanitku: 'SA-nit-ku', sanitka: 'SA-nit-ka', dneska: 'DNES-ka', robot: 'RO-bot', czech: 'chekh', weihnacht: 'VIGH-nakht', 'knödel': 'KNEU-dl',
  };

  const VOW = { a: 'a', 'á': 'ah', e: 'e', 'é': 'eh', 'ě': 'e', i: 'i', 'í': 'ee', y: 'i', 'ý': 'ee', o: 'o', 'ó': 'oh', u: 'u', 'ú': 'oo', 'ů': 'oo', ou: 'oh', au: 'ow', 'ö': 'eu' };
  const CONS = { c: 'ts', 'č': 'ch', 'š': 'sh', 'ž': 'zh', 'ř': 'rzh', 'Ř': 'rsh', 'ď': 'dy', 'ť': 'ty', 'ň': 'ny', ch: 'kh', j: 'y', w: 'v', q: 'k' };
  // Voiced consonants and their voiceless twins. At the end of a word, and before a voiceless one, the voice goes.
  const DEV = { b: 'p', d: 't', 'ď': 'ť', g: 'k', h: 'ch', v: 'f', w: 'f', z: 's', 'ž': 'š', 'ř': 'Ř' };
  const VOI = { p: 'b', t: 'd', 'ť': 'ď', k: 'g', s: 'z', 'š': 'ž', c: 'dz', 'č': 'dž' };
  const VOICELESS = new Set(['p', 't', 'ť', 'k', 'ch', 'f', 's', 'š', 'c', 'č']);
  const isV = c => c in VOW;

  // The sounds of a word: ch and ou are one, a hook on e softens the letter before it, and so does i after d, t, n.
  function tokens(w) {
    let t = [];
    for (let i = 0; i < w.length;) {
      const two = w.slice(i, i + 2);
      if (two === 'ch' || two === 'ou' || two === 'au') { t.push(two); i += 2; continue; }
      if (w[i] === 'x') { t.push('k', 's'); i++; continue; }
      t.push(w[i]); i++;
    }
    const out = [];
    t.forEach((c, i) => {
      const n = t[i + 1];
      if ('dtn'.includes(c) && c.length === 1 && (n === 'ě' || n === 'i' || n === 'í')) out.push({ d: 'ď', t: 'ť', n: 'ň' }[c]);
      else if (c === 'ě' && !['ď', 'ť', 'ň'].includes(out[out.length - 1])) { if (out[out.length - 1] === 'm') out.push('ň'); else out.push('j'); out.push('ě'); }
      else if (isV(c) && i && (t[i - 1] === 'i' || t[i - 1] === 'í') && c !== 'i') out.push('j', c);
      else out.push(c);
    });
    // Voice, from the end backwards.
    const L = out.length;
    if (DEV[out[L - 1]]) out[L - 1] = DEV[out[L - 1]];
    for (let i = L - 2; i >= 0; i--) {
      const a = out[i], b = out[i + 1];
      if (isV(a) || isV(b)) continue;
      if ((VOICELESS.has(b) || b === 'Ř') && DEV[a] && !(a === 'h' && 0)) out[i] = DEV[a];
      else if (VOI[a] && DEV[b] && !['v', 'w', 'ř', 'h'].includes(b)) out[i] = VOI[a];
      if (b === 'ř' && VOICELESS.has(out[i])) out[i + 1] = 'Ř';
    }
    return out;
  }
  // A syllable is made by a vowel, or by an r or l between consonants: Br-no.
  const nucleus = (t, i) => isV(t[i]) || ((t[i] === 'r' || t[i] === 'l') && i > 0 && !isV(t[i - 1]) && (i === t.length - 1 || !isV(t[i + 1])));
  function split(w) {
    const t = tokens(w), at = t.map((x, i) => (nucleus(t, i) ? i : -1)).filter(i => i >= 0);
    if (at.length < 2) return [t];
    const cut = at.slice(1).map((v, k) => {
      let c = v - 1 > at[k] ? v - 1 : v;
      if (c === v - 1 && c - 1 > at[k] && /^[rlřŘj]$/.test(t[c]) && /^([bpdtkgvf]|ch|h)$/.test(t[c - 1]) && c - 1 > at[k]) c--;   // do-brý
      if (c === v - 1 && c - 1 > at[k] && t[c] === 'ň' && t[c - 1] === 'm') c--;                                          // za-pomněl
      return c;
    });
    return [0, ...cut].map((c, i) => t.slice(c, cut[i]));
  }
  function spell(t) {
    let r = '';
    t.forEach((x, i) => {
      if (isV(x)) r += (x === 'e' || x === 'ě') && i === t.length - 1 ? 'eh' : (x === 'e' || x === 'ě') && t[i + 1] === 'j' ? 'ay' : x === 'a' && t[i + 1] === 'j' ? 'igh' : x === 'á' && t[i + 1] === 'j' ? 'igh' : VOW[x];
      else if (x === 'j' && (t[i - 1] === 'e' || t[i - 1] === 'ě' || t[i - 1] === 'a' || t[i - 1] === 'á')) r += '';
      else if ((x === 'ď' || x === 'ť' || x === 'ň') && !isV(t[i + 1])) r += { 'ď': 'dʸ', 'ť': 'tʸ', 'ň': 'nʸ' }[x];
      else r += CONS[x] || x;
    });
    return r;
  }
  function word(wd) {
    if (!/\p{L}/u.test(wd)) return wd;
    return wd.split('-').filter(Boolean).map(p => {
      const w = lower(p);
      if (SAID[w]) return SAID[w];
      if (/^[A-Z]{2,}$/.test(p)) return p;
      const s = split(w).map(spell);
      return s.map((x, i) => (s.length > 1 && i === 0 ? upper(x) : x)).join('-');
    }).join('-');
  }
  // Little words that take the voice of the next word: v Praze f PRA-zeh, v Brně v BR-nyeh.
  const PREP = { v: ['v', 'f'], z: ['z', 's'], bez: ['bez', 'bes'], od: ['od', 'ot'], 'přes': ['prshes', 'prshes'] };
  // Names keep their capital when they start a sentence (any other capital there is lowered, so a word
  // has one recording and one meaning however it is written). tools/cs.py reads this list too.
  const NAMES = ['tomáš', 'lucie', 'petr', 'jana', 'janu', 'janou', 'anna', 'annou', 'novák', 'nováková', 'praha', 'prahy', 'prahu', 'praze', 'brno', 'brna', 'brně', 'londýn', 'londýně', 'ameriky', 'amerika', 'česko', 'česku', 'česka', 'češka', 'američan', 'američanka', 'karlův', 'vltavy', 'vltava', 'žižkově', 'bůh', 'bohu', 'boha', 'bible', 'bibli', 'ježíš', 'kristus', 'pán', 'vánoce', 'velikonoce', 'kubo', 'hospodin', 'ježíšek', 'pražský'];
  const LET = 'A-Za-zÁČĎÉĚÍŇÓŘŠŤÚŮÝŽáčďéěíňóřšťúůýžöÖ';
  const WORD = new RegExp(`[${LET}]+(?:['’][${LET}]+)?(?:-[${LET}]+)*`, 'g');

  const api = {
    code: 'cs',
    bcp47: 'cs-CZ',
    name: 'Czech',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Antonín and Vlasta, until native
    // recordings replace them).
    speakers: { male: 'Tomáš', female: 'Lucie' },
    testPhrase: 'Dobrý den! Jak se máte?',
    notLetters: new RegExp(`[^${LET}'’-]`, 'g'),
    wordRe: new RegExp(`[${LET}]`),
    // The guide has one unit per word.
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    lower,
    upper,
    // Speech recognition: compare without capitals or punctuation.
    speechNorm: s => lower(s).replace(/[\s.,!?…'’"“”«»:;()—–-]/g, ''),
    syncUrl: 'https://learn-czech-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` spell the sound of the card `it` (it.spell: the ways
    // to write it, e.g. ['ch']).
    part(it, text) {
      const on = [...text].map(() => false);
      const low = lower(text);
      for (const s of it.spell || [lower(it.th)]) {
        let i = low.indexOf(s);
        while (i >= 0) { for (let k = i; k < i + s.length; k++) on[k] = true; i = low.indexOf(s, i + 1); }
      }
      return on;
    },

    // The Sounds tab: what the letters say, and how words are built.
    letters: {
      tab: 'Sounds',
      kinds: { vowel: 'sound', cons: 'sound', end: 'sound', spell: 'spelling' },
      intro: k => 'This is said like this:',
      ask: k => 'How do you say this?',
      which: k => 'Which letters spell this sound? Picture them.',
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} sounds, a few new ones each round`,
      spoken: true,
      today: 'Five minutes on Czech sounds and spelling.',
    },

    // The pronunciation guide: English letters, one unit per word, the stressed syllable in capitals.
    romanize(text) {
      return String(text || '').replace(WORD, (w, at, all) => PREP[lower(w)] ? PREP[lower(w)][/^\s+(ch|[ptťkfsšcč])/i.test(all.slice(at + w.length)) ? 1 : 0] : word(w)).replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself, with the capital lowered when it
    // is only there because the sentence starts (not for names).
    wordKey(text, from, to) {
      const w = text.slice(from, to).replace(api.notLetters, '').replace(/^[-'’]+|[-'’]+$/g, '');
      const at = from + Math.max(0, text.slice(from, to).search(api.wordRe));
      const before = text.slice(0, at).replace(/[\s"“”'()—–-]+$/, '');
      const starts = !before || /[.!?…:]$/.test(before);
      const bare = lower(w).replace(/['’].*$/, '');
      return starts && /^[A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ]/.test(w) && !NAMES.includes(bare) && !/^[A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ]{2,}$/.test(w) ? lower(w.charAt(0)) + w.slice(1) : w;
    },
    // Syllables of a word: [{ ch, text, stressed }] (text in the guide).
    syllables(w) { return word(w).split('-').map((s, i, a) => ({ ch: a.length === 1 ? w : '', text: lower(s), stressed: a.length < 2 || s !== lower(s) })); },
    word,

    // Czech changes for who is speaking and who is spoken to: {byl|byla} jsem, I was (a man, a woman);
    // {>byl|byla} jste, you were (to a man, to a woman).
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
