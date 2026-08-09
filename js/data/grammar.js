/* Grammar Concepts — framed as "why would an Italian say it this way?"
 * Each has a contextual title, a plain-language explanation, examples,
 * and an optional "Go Deeper" section with tables for traditional learners.
 */
window.DATA = window.DATA || {};
window.DATA.grammar = [
  {
    id: "g_tu_lei",
    title: "Talking to a stranger vs. talking to a friend",
    hook: "Why does 'how are you' change completely depending on who you're asking?",
    explanation:
      "Italian has two ways to say 'you': tu (informal) for friends, family, children, and peers, and Lei (formal) for strangers, elders, officials, and anyone you owe some social distance to. It's not just a word swap — the whole verb changes. 'Come stai?' (tu) becomes 'Come sta?' (Lei). Getting this right matters more in Italy than in English, where 'you' never changes.",
    examples: [
      { it: "Come stai? (a un amico)", en: "How are you? (to a friend)" },
      { it: "Come sta? (a un professore)", en: "How are you? (to a professor)" }
    ],
    goDeeper: "Lei uses third-person singular verb forms — the same forms as 'he/she'. So 'Lei parla italiano?' literally mirrors 'lei parla' (she speaks). When in doubt with someone older or in a professional setting, default to Lei; they'll invite you to use 'tu' if they'd prefer it ('Diamoci del tu' — let's use tu with each other).",
    relatedTopics: ["greetings"]
  },
  {
    id: "g_gender_articles",
    title: "Why 'the' has so many forms",
    hook: "Il, la, lo, l', i, le — why does 'the' change so much?",
    explanation:
      "Every Italian noun has a gender (masculine or feminine) and a number (singular or plural), and the article ('the') agrees with both. Masculine nouns mostly end in -o, feminine in -a, but there are exceptions you'll absorb with exposure. Getting the article right matters less for being understood and more for sounding natural — native listeners barely notice small article errors from learners.",
    examples: [
      { it: "il caffè (m, singular)", en: "the coffee" },
      { it: "la famiglia (f, singular)", en: "the family" },
      { it: "i fratelli (m, plural)", en: "the brothers" },
      { it: "le sorelle (f, plural)", en: "the sisters" }
    ],
    goDeeper: "il → masculine before most consonants. lo → masculine before s+consonant, z, gn, ps, y. l' → before a vowel. la → feminine before a consonant. le → feminine plural, always. i → masculine plural before most consonants. gli → masculine plural before vowels or the same tricky consonant clusters as 'lo'.",
    relatedTopics: ["numbers","food"]
  },
  {
    id: "g_avere_expressions",
    title: "Why Italians 'have' hunger instead of 'being' hungry",
    hook: "Ho fame — why 'have' hunger and not 'be' hungry?",
    explanation:
      "English says 'I am hungry, I am cold, I am afraid' using 'to be'. Italian uses 'avere' (to have) for many of these physical and emotional states: avere fame (hunger), avere sete (thirst), avere freddo/caldo (cold/hot), avere paura (fear), avere ragione (be right), avere ... anni (be ... years old). There's no deep logic to memorize beyond: these are things you 'possess' in Italian, not things you 'are'.",
    examples: [
      { it: "Ho fame.", en: "I'm hungry. (lit. I have hunger)" },
      { it: "Ho 30 anni.", en: "I'm 30 years old. (lit. I have 30 years)" },
      { it: "Hai ragione.", en: "You're right. (lit. You have reason)" }
    ],
    goDeeper: "Full list worth memorizing as chunks: avere fame/sete/sonno/freddo/caldo/paura/fretta/ragione/torto/bisogno di/voglia di. Treat each as a fixed phrase rather than translating word by word.",
    relatedTopics: ["food","family"]
  },
  {
    id: "g_present_tense",
    title: "Talking about now — and about facts, and near-future plans",
    hook: "One verb tense for right now, general truths, and 'I'm doing X tomorrow'?",
    explanation:
      "Italian's present tense (presente) does more work than English's. It covers what's happening right now, general facts, habitual actions, and even near-future plans that English would put in future tense. 'Domani vado a Roma' (Tomorrow I go to Rome) is a perfectly natural way to say 'I'm going to Rome tomorrow' — you don't need a separate future construction for near plans.",
    examples: [
      { it: "Lavoro in un ufficio.", en: "I work in an office. (habitual fact)" },
      { it: "Domani parto per l'Italia.", en: "Tomorrow I'm leaving for Italy. (near future, present tense)" }
    ],
    goDeeper: "Regular verbs fall into three families: -are (parlare), -ere (prendere), -ire (dormire/capire). Endings for io/tu/lui-lei/noi/voi/loro: -are → o, i, a, iamo, ate, ano. -ere → o, i, e, iamo, ete, ono. -ire → o, i, e, iamo, ite, ono (some -ire verbs like 'capire' insert -isc- in singular and 3rd plural: capisco, capisci, capisce, capiamo, capite, capiscono).",
    relatedTopics: ["verbs"]
  },
  {
    id: "g_family_possessives",
    title: "Why 'mia madre' drops the article but 'la mia famiglia' keeps it",
    hook: "Mia madre, not la mia madre — but la mia famiglia needs the 'la'. Why?",
    explanation:
      "With singular, unmodified family members (madre, padre, fratello, sorella, nonno, zio, cugino, marito, moglie — but NOT 'mamma' and 'papà', which keep the article), Italian drops the definite article before the possessive: 'mia madre', 'mio fratello'. Add a modifier, make it plural, or use 'mamma/papà', and the article comes back: 'la mia mamma', 'i miei fratelli', 'la mia sorella maggiore' (my older sister).",
    examples: [
      { it: "Mia madre cucina bene.", en: "My mother cooks well." },
      { it: "I miei fratelli sono a Roma.", en: "My brothers are in Rome. (plural → article returns)" },
      { it: "La mia mamma è simpatica.", en: "My mom is nice. (mamma keeps the article)" }
    ],
    goDeeper: "This is one of the most-memorized exceptions in Italian grammar because family talk comes up constantly. The rule: singular + unmodified + one of the core kinship terms = no article. Everything else = article stays.",
    relatedTopics: ["family"]
  },
  {
    id: "g_imperfetto_intro",
    title: "Talking about what life was like when you were young",
    hook: "Quando ero piccolo... — a different past tense for 'used to'",
    explanation:
      "Italian has more than one past tense, and they do different jobs. The imperfetto (imperfect) is for background, repeated actions, and descriptions of how things used to be — exactly the tense for family stories about childhood. 'Quando ero piccolo, andavo dai nonni ogni domenica' (When I was little, I used to go to my grandparents' every Sunday) uses 'ero' and 'andavo', not the passato prossimo you'd use for a single completed event.",
    examples: [
      { it: "Quando ero piccolo, giocavo in cortile.", en: "When I was little, I used to play in the courtyard." },
      { it: "Mia nonna cucinava ogni domenica.", en: "My grandmother used to cook every Sunday." }
    ],
    goDeeper: "Imperfetto endings for -are/-ere/-ire: essere is irregular (ero, eri, era, eravamo, eravate, erano). Regular -are → avo, avi, ava, avamo, avate, avano. -ere/-ire → evo, evi, eva, evamo, evate, evano. Rule of thumb: passato prossimo = a specific finished event ('Ieri sono andato al mercato'); imperfetto = the ongoing backdrop or a repeated habit ('Da piccolo andavo sempre al mercato con mio nonno').",
    relatedTopics: ["family"]
  },
  {
    id: "g_ne_ci",
    title: "The tiny words that hold sentences together",
    hook: "Ci vediamo, non ne ho voglia — what are 'ci' and 'ne' doing?",
    explanation:
      "'Ci' and 'ne' are small particles that replace whole phrases so Italians don't repeat themselves. 'Ci' often replaces 'there' or a previously mentioned place/idea: 'Vai al mercato? — Sì, ci vado.' (Are you going to the market? — Yes, I'm going [there].) 'Ne' often replaces 'of it/of them': 'Vuoi del vino? — Sì, ne prendo un po'.' (Want some wine? — Yes, I'll have some [of it].)",
    examples: [
      { it: "Ci vediamo domani!", en: "See you tomorrow! (lit. we see each other there/then)" },
      { it: "Non ne ho voglia.", en: "I don't feel like it. (lit. I don't have desire of it)" }
    ],
    goDeeper: "These particles are absorbed gradually through exposure rather than memorized as rules — notice them in listening exercises and dialogues rather than trying to consciously construct every sentence with them at first.",
    relatedTopics: ["fillers"]
  },
  {
    id: "g_reflexive_verbs",
    title: "Why 'I wash myself' instead of just 'I wash'",
    hook: "Mi sveglio, mi alzo, mi lavo — why does every routine verb come with an extra 'mi'?",
    explanation:
      "Describing a daily routine in Italian relies heavily on reflexive verbs — verbs where the action loops back onto the subject, marked by a small reflexive pronoun (mi, ti, si, ci, vi, si) right before the verb. 'Svegliarsi' (to wake oneself up) becomes 'mi sveglio' (I wake myself up) rather than a plain 'sveglio'. English sometimes has the equivalent ('I wash myself') but usually drops it ('I wash up'); Italian keeps it every time.",
    examples: [
      { it: "Mi sveglio alle sette, mi alzo subito, mi lavo e mi vesto.", en: "I wake up at seven, I get up right away, I wash and get dressed." },
      { it: "Ti svegli presto anche tu?", en: "Do you wake up early too?" }
    ],
    goDeeper: "Reflexive pronouns: mi (myself), ti (yourself), si (himself/herself/yourself-formal), ci (ourselves), vi (yourselves), si (themselves). They go directly before the conjugated verb: (io) mi sveglio, (tu) ti svegli, (lui/lei) si sveglia, (noi) ci svegliamo, (voi) vi svegliate, (loro) si svegliano. In the passato prossimo, reflexive verbs always use 'essere' as the helper verb, and the past participle agrees in gender/number with the subject: 'Mi sono svegliato' (m) / 'Mi sono svegliata' (f).",
    relatedTopics: ["daily_routine"]
  },
  {
    id: "g_passato_prossimo",
    title: "Telling a story about something that already happened",
    hook: "Ieri sono andato al mare — why 'sono andato' instead of just a simple past tense ending?",
    explanation:
      "The passato prossimo is Italian's go-to past tense for a specific, completed event — exactly what you need for telling a story about yesterday, last week, or your trip. It's built from two pieces: a helper verb (avere or essere) in the present tense, plus the past participle of the main verb. Most verbs use 'avere' ('Ho mangiato' — I ate), but verbs of motion, state change, and reflexive verbs use 'essere' instead ('Sono andato' — I went), and with 'essere' the participle has to agree in gender and number with the subject, like an adjective.",
    examples: [
      { it: "Ho mangiato la pizza.", en: "I ate the pizza. (avere + participle)" },
      { it: "Sono andata al museo.", en: "I went to the museum. (essere + participle, feminine agreement)" },
      { it: "Siamo usciti presto.", en: "We went out early. (essere + participle, plural agreement)" }
    ],
    goDeeper: "Regular past participles: -are verbs → -ato (parlare → parlato), -ere verbs → -uto (credere → creduto), -ire verbs → -ito (dormire → dormito). Common irregular participles worth memorizing as chunks: fatto (fare), detto (dire), visto (vedere), preso (prendere), stato (essere/stare), venuto (venire), rimasto (rimanere). A useful (imperfect) shortcut for which helper verb to use: most verbs of movement between places, and all reflexive verbs, take 'essere'; nearly everything else takes 'avere'.",
    relatedTopics: ["story"]
  },
  {
    id: "g_mi_piace",
    title: "Why 'I like it' flips the sentence around",
    hook: "Mi piace, non mi piacciono — why does the verb change depending on what you like?",
    explanation:
      "Italian doesn't have a direct verb for 'to like' that works the way English does. Instead, 'piacere' works more like 'to be pleasing to' — the thing you like is the grammatical subject, and you are the indirect object. 'Mi piace la pizza' literally reads 'The pizza is pleasing to me'. That's also why the verb has to agree with what's liked: singular thing liked → 'piace'; plural things liked → 'piacciono'.",
    examples: [
      { it: "Mi piace il cinema italiano.", en: "I like Italian cinema. (singular thing liked)" },
      { it: "Mi piacciono i musei di Roma.", en: "I like Rome's museums. (plural things liked)" },
      { it: "Ti piace questa città?", en: "Do you like this city?" }
    ],
    goDeeper: "The same backwards-subject pattern shows up in a handful of other very common verbs worth learning as a set: mancare (mi manca = I miss it, lit. it's lacking to me), servire (mi serve = I need it, lit. it serves to me), interessare (mi interessa = I'm interested in it, lit. it interests to me).",
    relatedTopics: ["opinions"]
  }
];
