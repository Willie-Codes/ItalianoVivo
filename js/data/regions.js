/* Regions — the "My Italy" map. Each unlocks as related content is completed. */
window.DATA = window.DATA || {};
window.DATA.regions = [
  {
    id: "r_rome", name: "Lazio (Rome)", emoji: "🏛️",
    description: "The capital: ancient ruins, buzzing piazzas, and direct, fast-talking Romans.",
    unlockTopics: ["travel_rome"],
    linguisticNote: "Romans often drop final vowels and add extra emphasis — 'ragazzi' can sound like 'ragazzi'' with a clipped ending, and 'daje' (come on/go for it) is everywhere."
  },
  {
    id: "r_bologna", name: "Emilia-Romagna (Bologna)", emoji: "🍝",
    description: "Italy's food capital and university town — home of ragù, tortellini, and long family lunches.",
    unlockTopics: ["story_bologna"],
    linguisticNote: "Bolognese speech is warm and unhurried, with distinctive vowel sounds influenced by the local Emiliano dialect, though standard Italian dominates daily life."
  },
  {
    id: "r_naples", name: "Campania (Naples)", emoji: "🍕",
    description: "Birthplace of pizza, chaotic and passionate street life, and some of Italy's strongest regional identity.",
    unlockTopics: ["culture_naples"],
    linguisticNote: "Neapolitan (napoletano) is practically its own language with unique vocabulary — you'll hear words like 'guaglione' (kid/young man) that don't exist in standard Italian."
  },
  {
    id: "r_venice", name: "Veneto (Venice)", emoji: "🚤",
    description: "A city built on water, with its own transportation logic and centuries of maritime trade.",
    unlockTopics: ["culture_venice"],
    linguisticNote: "Venetian dialect gave standard Italian words like 'ciao' (from 's-ciao vostro', 'I am your servant') — a good example of how much everyday Italian traces back to regional roots."
  },
  {
    id: "r_florence", name: "Toscana (Florence)", emoji: "🎨",
    description: "The cradle of the Renaissance and, historically, of standard Italian itself.",
    unlockTopics: ["culture_florence"],
    linguisticNote: "Tuscan speech features the 'gorgia toscana' — a softening of hard 'c' sounds, so 'la casa' can sound closer to 'la hasa'."
  },
  {
    id: "r_sicily", name: "Sicilia (Sicily)", emoji: "🍋",
    description: "An island with layered history — Greek, Arab, Norman, Spanish — and a distinct regional identity.",
    unlockTopics: ["culture_sicily", "story_sicily"],
    linguisticNote: "Sicilian has its own grammar and vocabulary far from standard Italian; even the melody of speech sounds different from the mainland."
  }
];
