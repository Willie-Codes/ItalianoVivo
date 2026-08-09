/* Conjugation reference — regular patterns plus full tables for the most
 * common irregular verbs. This is the traditional-study "Go Deeper" material
 * the spec calls for: tables and patterns for learners who want them,
 * separate from the contextual grammar notes in grammar.js.
 */
window.DATA = window.DATA || {};

window.DATA.pronouns = ["io", "tu", "lui/lei", "noi", "voi", "loro"];

window.DATA.regularPatterns = [
  {
    id: "are_present", group: "-are verbs", tense: "Present", example: "parlare (to speak)",
    endings: ["parlo", "parli", "parla", "parliamo", "parlate", "parlano"]
  },
  {
    id: "ere_present", group: "-ere verbs", tense: "Present", example: "prendere (to take)",
    endings: ["prendo", "prendi", "prende", "prendiamo", "prendete", "prendono"]
  },
  {
    id: "ire_present", group: "-ire verbs", tense: "Present", example: "dormire (to sleep)",
    endings: ["dormo", "dormi", "dorme", "dormiamo", "dormite", "dormono"]
  },
  {
    id: "ire_isc_present", group: "-ire verbs (isc-type)", tense: "Present", example: "capire (to understand)",
    endings: ["capisco", "capisci", "capisce", "capiamo", "capite", "capiscono"],
    note: "A subset of -ire verbs (capire, finire, preferire, pulire...) insert '-isc-' before the ending in all forms except noi/voi. There's no rule for which -ire verbs do this — it's learned per verb."
  },
  {
    id: "are_imperfetto", group: "-are verbs", tense: "Imperfetto", example: "parlare",
    endings: ["parlavo", "parlavi", "parlava", "parlavamo", "parlavate", "parlavano"]
  },
  {
    id: "ere_ire_imperfetto", group: "-ere / -ire verbs", tense: "Imperfetto", example: "prendere / dormire",
    endings: ["prendevo", "prendevi", "prendeva", "prendevamo", "prendevate", "prendevano"],
    note: "-ere and -ire verbs share the same imperfetto endings."
  }
];

window.DATA.participles = {
  title: "Past participles (for passato prossimo)",
  regular: [
    { group: "-are → -ato", example: "parlare → parlato" },
    { group: "-ere → -uto", example: "credere → creduto" },
    { group: "-ire → -ito", example: "dormire → dormito" }
  ],
  irregularHighlights: [
    { verb: "fare", participle: "fatto" },
    { verb: "dire", participle: "detto" },
    { verb: "vedere", participle: "visto" },
    { verb: "prendere", participle: "preso" },
    { verb: "essere / stare", participle: "stato" },
    { verb: "venire", participle: "venuto" },
    { verb: "rimanere", participle: "rimasto" },
    { verb: "aprire", participle: "aperto" },
    { verb: "chiudere", participle: "chiuso" },
    { verb: "scrivere", participle: "scritto" },
    { verb: "leggere", participle: "letto" },
    { verb: "mettere", participle: "messo" },
    { verb: "chiedere", participle: "chiesto" },
    { verb: "rispondere", participle: "risposto" }
  ]
};

/* Irregular verbs — full present-tense conjugation, plus passato prossimo
 * helper verb + participle, and one natural example sentence. */
window.DATA.irregularVerbs = [
  {
    id: "essere", italian: "essere", english: "to be",
    present: ["sono", "sei", "è", "siamo", "siete", "sono"],
    passatoProssimo: { helper: "essere", participle: "stato/a" },
    example: { it: "Sono di Boston, e tu di dove sei?", en: "I'm from Boston, where are you from?" }
  },
  {
    id: "avere", italian: "avere", english: "to have",
    present: ["ho", "hai", "ha", "abbiamo", "avete", "hanno"],
    passatoProssimo: { helper: "avere", participle: "avuto" },
    example: { it: "Ho una domanda per te.", en: "I have a question for you." }
  },
  {
    id: "andare", italian: "andare", english: "to go",
    present: ["vado", "vai", "va", "andiamo", "andate", "vanno"],
    passatoProssimo: { helper: "essere", participle: "andato/a" },
    example: { it: "Vado al mercato, vieni anche tu?", en: "I'm going to the market, are you coming too?" }
  },
  {
    id: "venire", italian: "venire", english: "to come",
    present: ["vengo", "vieni", "viene", "veniamo", "venite", "vengono"],
    passatoProssimo: { helper: "essere", participle: "venuto/a" },
    example: { it: "Vieni con noi stasera?", en: "Are you coming with us tonight?" }
  },
  {
    id: "fare", italian: "fare", english: "to do / to make",
    present: ["faccio", "fai", "fa", "facciamo", "fate", "fanno"],
    passatoProssimo: { helper: "avere", participle: "fatto" },
    example: { it: "Cosa fai di bello questo weekend?", en: "What are you up to this weekend?" }
  },
  {
    id: "potere", italian: "potere", english: "to be able to / can",
    present: ["posso", "puoi", "può", "possiamo", "potete", "possono"],
    passatoProssimo: { helper: "avere/essere", participle: "potuto" },
    example: { it: "Posso aiutarti con le valigie?", en: "Can I help you with the bags?" },
    note: "Passato prossimo helper follows whichever verb comes after 'potere' — 'ho potuto parlare' but 'sono potuto andare'."
  },
  {
    id: "volere", italian: "volere", english: "to want",
    present: ["voglio", "vuoi", "vuole", "vogliamo", "volete", "vogliono"],
    passatoProssimo: { helper: "avere/essere", participle: "voluto" },
    example: { it: "Voglio imparare l'italiano bene.", en: "I want to learn Italian well." }
  },
  {
    id: "dovere", italian: "dovere", english: "to have to / must",
    present: ["devo", "devi", "deve", "dobbiamo", "dovete", "devono"],
    passatoProssimo: { helper: "avere/essere", participle: "dovuto" },
    example: { it: "Devo prendere il treno delle otto.", en: "I have to catch the eight o'clock train." }
  },
  {
    id: "dire", italian: "dire", english: "to say / tell",
    present: ["dico", "dici", "dice", "diciamo", "dite", "dicono"],
    passatoProssimo: { helper: "avere", participle: "detto" },
    example: { it: "Cosa hai detto? Non ho capito.", en: "What did you say? I didn't understand." }
  },
  {
    id: "dare", italian: "dare", english: "to give",
    present: ["do", "dai", "dà", "diamo", "date", "danno"],
    passatoProssimo: { helper: "avere", participle: "dato" },
    example: { it: "Mi dai una mano?", en: "Can you give me a hand?" }
  },
  {
    id: "stare", italian: "stare", english: "to stay / to be (feeling, state)",
    present: ["sto", "stai", "sta", "stiamo", "state", "stanno"],
    passatoProssimo: { helper: "essere", participle: "stato/a" },
    example: { it: "Come stai oggi?", en: "How are you feeling today?" }
  },
  {
    id: "sapere", italian: "sapere", english: "to know (a fact / how to)",
    present: ["so", "sai", "sa", "sappiamo", "sapete", "sanno"],
    passatoProssimo: { helper: "avere", participle: "saputo" },
    example: { it: "Non lo so, chiediamo a Marco.", en: "I don't know, let's ask Marco." },
    note: "'Sapere' (facts/skills) vs. 'conoscere' (people/places) are both 'to know' in English but not interchangeable in Italian."
  },
  {
    id: "uscire", italian: "uscire", english: "to go out",
    present: ["esco", "esci", "esce", "usciamo", "uscite", "escono"],
    passatoProssimo: { helper: "essere", participle: "uscito/a" },
    example: { it: "Usciamo stasera o restiamo a casa?", en: "Are we going out tonight or staying in?" }
  },
  {
    id: "bere", italian: "bere", english: "to drink",
    present: ["bevo", "bevi", "beve", "beviamo", "bevete", "bevono"],
    passatoProssimo: { helper: "avere", participle: "bevuto" },
    example: { it: "Cosa bevi, un caffè o un tè?", en: "What are you drinking, a coffee or a tea?" }
  }
];
