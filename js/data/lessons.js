/* Lessons — the core curriculum content.
 * Each lesson: id, unitId, title, goal (a can-do statement), teach (key phrases
 * with natural-vs-textbook framing), optional grammarId/culturalId callouts,
 * and a data-driven exercises array (hand-crafted + auto-generated vocab drills).
 */
window.DATA = window.DATA || {};
window.DATA.lessons = [
  // ============ LEVEL 1 — GREETINGS ============
  {
    id: "l1_greetings_1", unitId: "u1_greetings", title: "Saying Hello",
    goal: "I can greet someone and introduce myself.",
    intro: "What would an Italian actually say when meeting you? It depends entirely on who they are.",
    teach: [
      { it: "Ciao!", en: "Hi! / Bye!", formality: "informal", note: "For friends, family, kids, and peers only." },
      { it: "Buongiorno!", en: "Good morning/day!", formality: "formal", note: "The safe default with strangers, shopkeepers, anyone until early afternoon." },
      { it: "Mi chiamo...", en: "My name is...", formality: "neutral" },
      { it: "Piacere!", en: "Nice to meet you!", formality: "neutral" }
    ],
    grammarId: "g_tu_lei",
    exercises: [
      ExerciseFactory.mcqFor("v_ciao", "it_to_en"),
      ExerciseFactory.mcqFor("v_buongiorno", "it_to_en"),
      {
        id: "l1g1_ex1", type: "multiple_choice",
        prompt: "You walk into a small shop in the morning. The shopkeeper doesn't know you. What do you say?",
        options: [
          { text: "Ciao!", correct: false },
          { text: "Buongiorno!", correct: true },
          { text: "Piacere!", correct: false }
        ],
        explanation: "With a stranger — even a friendly shopkeeper — 'Buongiorno' is the natural, respectful opener. 'Ciao' would sound overly familiar."
      },
      {
        id: "l1g1_ex2", type: "word_order",
        prompt: "Build the sentence: 'My name is Marco.'",
        words: ["Marco", "chiamo", "Mi"],
        correctOrder: ["Mi", "chiamo", "Marco"],
        explanation: "'Mi chiamo' literally means 'I call myself' — the reflexive construction is how Italians state their name."
      },
      {
        id: "l1g1_ex3", type: "fill_blank",
        prompt: "Complete the exchange: — Ciao, come ti chiami? — ___ Sara.",
        template: "___ Sara.",
        wordBank: ["Mi chiamo", "Sono di", "Piacere di"],
        accepted: ["Mi chiamo"],
        explanation: "'Mi chiamo Sara' is the natural full answer to 'Come ti chiami?'"
      },
      ExerciseFactory.flashcardFor("v_piacere")
    ]
  },
  {
    id: "l1_greetings_2", unitId: "u1_greetings", title: "Where Are You From?",
    goal: "I can say where I'm from and ask others.",
    intro: "Small talk almost always includes 'di dove sei?' — but the answer format matters.",
    teach: [
      { it: "Di dove sei?", en: "Where are you from?", formality: "informal" },
      { it: "Sono americano / americana.", en: "I'm American.", formality: "neutral", note: "Nationality adjectives are NOT capitalized in Italian, unlike English." },
      { it: "Sono di Boston.", en: "I'm from Boston.", formality: "neutral" }
    ],
    exercises: [
      ExerciseFactory.mcqFor("v_di_dove_sei", "it_to_en"),
      {
        id: "l1g2_ex1", type: "translation", targetLang: "it",
        prompt: "Translate into Italian:",
        sourceText: "I'm from Chicago.",
        acceptedAnswers: ["Sono di Chicago"],
        explanation: "'Sono di + [city]' is the standard, natural pattern for stating your hometown."
      },
      {
        id: "l1g2_ex2", type: "multiple_choice",
        prompt: "Which sentence is written correctly?",
        options: [
          { text: "Sono Americano.", correct: false },
          { text: "sono americano.", correct: false },
          { text: "Sono americano.", correct: true }
        ],
        explanation: "The sentence starts with a capital 'Sono', but the nationality 'americano' stays lowercase — unlike English."
      },
      {
        id: "l1g2_ex3", type: "matching", prompt: "Match the country to the nationality.",
        pairs: [
          { left: "Stati Uniti", right: "americano/a" },
          { left: "Italia", right: "italiano/a" },
          { left: "Inghilterra", right: "inglese" },
          { left: "Francia", right: "francese" }
        ]
      }
    ]
  },
  {
    id: "l1_greetings_3", unitId: "u1_greetings", title: "How's It Going? (No English)",
    goal: "I can hold a short greeting exchange — entirely in Italian.",
    intro: "This lesson has no English instructions from here on. You already know enough — trust it.",
    teach: [
      { it: "Come stai?", en: "How are you?", formality: "informal" },
      { it: "Come va?", en: "How's it going?", formality: "informal", note: "Even more common than 'come stai' in daily life." },
      { it: "Tutto bene, grazie. E tu?", en: "All good, thanks. And you?", formality: "neutral", note: "Always bounce the question back — it's expected." },
      { it: "Non c'è male.", en: "Not bad.", formality: "neutral" }
    ],
    exercises: [
      {
        id: "l1g3_ex1", type: "multiple_choice",
        prompt: "Come va? Rispondi in modo naturale.",
        options: [
          { text: "Tutto bene, grazie. E tu?", correct: true },
          { text: "Sono di Roma.", correct: false },
          { text: "Buongiorno!", correct: false }
        ],
        explanation: "'Tutto bene, grazie. E tu?' risponde alla domanda e la rimanda — proprio come farebbe un italiano."
      },
      {
        id: "l1g3_ex2", type: "word_order",
        prompt: "Metti in ordine: 'Not bad, and you?'",
        words: ["male", "tu", "Non", "c'è", "E"],
        correctOrder: ["Non", "c'è", "male", "E", "tu"],
        explanation: "'Non c'è male' + 'E tu?' — risposta breve e naturale."
      },
      ExerciseFactory.listeningChoiceFor("v_come_stai"),
      ExerciseFactory.flashcardFor("v_tutto_bene")
    ]
  },

  // ============ LEVEL 1 — NUMBERS ============
  {
    id: "l1_numbers_1", unitId: "u1_numbers", title: "Numbers for Real Life",
    goal: "I can use numbers for prices, time, and quantities.",
    intro: "Numbers aren't abstract here — you'll use them for prices, table sizes, and train times immediately.",
    teach: [
      { it: "uno, due, tre, quattro, cinque", en: "one, two, three, four, five" },
      { it: "sei, sette, otto, nove, dieci", en: "six, seven, eight, nine, ten" },
      { it: "Quanto costa?", en: "How much does it cost?", formality: "neutral" },
      { it: "Quanto viene?", en: "How much does it come to?", formality: "informal", note: "Extremely common at markets and small shops." }
    ],
    exercises: [
      ExerciseFactory.listeningChoiceFor("v_sette"),
      ExerciseFactory.mcqFor("v_dieci", "it_to_en"),
      {
        id: "l1n1_ex1", type: "dictation",
        prompt: "Listen and type the number you hear (in digits).",
        audioText: "quattordici", acceptedAnswers: ["14", "quattordici"],
        explanation: "quattordici = 14. Teens in Italian (11-16) don't follow the pattern of higher numbers, so they're worth memorizing individually."
      },
      {
        id: "l1n1_ex2", type: "multiple_choice",
        prompt: "You're at a market stall. The vendor says 'Sono sei euro.' What does that mean?",
        options: [
          { text: "It's 6 euros.", correct: true },
          { text: "It's 60 euros.", correct: false },
          { text: "It's 16 euros.", correct: false }
        ]
      },
      {
        id: "l1n1_ex3", type: "fill_blank",
        prompt: "A shop assistant hands you an item and says the price. Complete your question:",
        template: "Scusi, ___?",
        wordBank: ["quanto costa", "come stai", "di dove sei"],
        accepted: ["quanto costa"],
        explanation: "'Scusi, quanto costa?' — polite and immediately useful in any shop."
      }
    ]
  },

  // ============ LEVEL 1 — FAMILY ============
  {
    id: "l1_family_1", unitId: "u1_family", title: "My Family",
    goal: "I can name my immediate family members.",
    intro: "Family vocabulary comes up constantly — with relatives, new friends, and small talk alike.",
    teach: [
      { it: "la famiglia", en: "the family" },
      { it: "madre / mamma", en: "mother / mom" },
      { it: "padre / papà", en: "father / dad" },
      { it: "fratello, sorella", en: "brother, sister" }
    ],
    grammarId: "g_family_possessives",
    exercises: [
      ExerciseFactory.mcqFor("v_fratello", "it_to_en"),
      ExerciseFactory.mcqFor("v_sorella", "en_to_it"),
      {
        id: "l1f1_ex1", type: "fill_blank",
        prompt: "Complete: '___ madre è di Napoli.' (My mother is from Naples.)",
        template: "___ madre è di Napoli.",
        wordBank: ["Mia", "La mia", "Le mie"],
        accepted: ["Mia"],
        explanation: "Singular, unmodified family member + possessive drops the article: 'mia madre', not 'la mia madre'."
      },
      {
        id: "l1f1_ex2", type: "translation", targetLang: "it",
        prompt: "Translate: 'I have two brothers and one sister.'",
        sourceText: "I have two brothers and one sister.",
        acceptedAnswers: ["Ho due fratelli e una sorella", "Ho due fratelli e una sorella."]
      },
      ExerciseFactory.flashcardFor("v_nonni")
    ]
  },
  {
    id: "l1_family_2", unitId: "u1_family", title: "Extended Family & Relatives",
    goal: "I can describe my extended family.",
    intro: "Uncles, cousins, in-laws — the vocabulary that comes alive at big family gatherings.",
    teach: [
      { it: "zio / zia", en: "uncle / aunt" },
      { it: "cugino / cugina", en: "cousin" },
      { it: "i parenti", en: "relatives", note: "Not 'parents' — that's a false friend! Parents = 'i genitori'." }
    ],
    exercises: [
      ExerciseFactory.mcqFor("v_parenti", "it_to_en"),
      {
        id: "l1f2_ex1", type: "multiple_choice",
        prompt: "'I parenti' means:",
        options: [
          { text: "The parents", correct: false },
          { text: "The relatives", correct: true },
          { text: "The children", correct: false }
        ],
        explanation: "Classic false friend: 'parenti' = relatives (broadly); 'genitori' = parents specifically."
      },
      ExerciseFactory.flashcardFor("v_cugino"),
      ExerciseFactory.listeningChoiceFor("v_zio_zia")
    ]
  },
  {
    id: "l1_family_3", unitId: "u1_family", title: "When I Was Little",
    goal: "I can tell a short story about my childhood.",
    intro: "Family memories need a different past tense — one built for 'how things used to be'.",
    teach: [
      { it: "Quando ero piccolo/a...", en: "When I was little...", note: "Uses the imperfetto, not the passato prossimo." },
      { it: "Andavo dai nonni ogni domenica.", en: "I used to go to my grandparents' every Sunday." }
    ],
    grammarId: "g_imperfetto_intro",
    exercises: [
      {
        id: "l1f3_ex1", type: "multiple_choice",
        prompt: "Which sentence correctly describes a repeated childhood habit?",
        options: [
          { text: "Ieri sono andato al parco.", correct: false },
          { text: "Quando ero piccolo, andavo al parco ogni giorno.", correct: true },
          { text: "Domani vado al parco.", correct: false }
        ],
        explanation: "The imperfetto ('andavo') is for repeated past habits and background description — exactly childhood memories."
      },
      {
        id: "l1f3_ex2", type: "fill_blank",
        prompt: "Complete: 'Quando ero piccolo, mia nonna ___ ogni domenica.' (used to cook)",
        template: "mia nonna ___ ogni domenica.",
        wordBank: ["cucinava", "cucina", "ha cucinato"],
        accepted: ["cucinava"],
        explanation: "'Cucinava' (imperfetto) frames this as a repeated habit, not a single event."
      },
      {
        id: "l1f3_ex3", type: "translation", targetLang: "it",
        prompt: "Translate: 'When I was little, I used to play in the courtyard.'",
        sourceText: "When I was little, I used to play in the courtyard.",
        acceptedAnswers: ["Quando ero piccolo giocavo in cortile", "Quando ero piccola giocavo in cortile"]
      }
    ]
  },

  // ============ LEVEL 1 — FOOD & QUESTIONS ============
  {
    id: "l1_food_1", unitId: "u1_food", title: "Ordering the Basics",
    goal: "I can ask for basic food and drink items.",
    intro: "'Vorrei' will take you further than 'voglio' ever will — politeness is built into the grammar.",
    teach: [
      { it: "Vorrei...", en: "I would like...", note: "Softer, more polite than 'Voglio' (I want)." },
      { it: "un caffè", en: "an espresso" },
      { it: "acqua naturale / frizzante", en: "still / sparkling water" },
      { it: "Ho fame.", en: "I'm hungry. (lit. I have hunger)" }
    ],
    grammarId: "g_avere_expressions",
    exercises: [
      ExerciseFactory.mcqFor("v_vorrei", "it_to_en"),
      {
        id: "l1fd1_ex1", type: "word_order",
        prompt: "Build: 'I would like a coffee, please.'",
        words: ["per favore", "un caffè", "Vorrei"],
        correctOrder: ["Vorrei", "un caffè", "per favore"]
      },
      ExerciseFactory.mcqFor("v_avere_fame", "it_to_en"),
      {
        id: "l1fd1_ex2", type: "multiple_choice",
        prompt: "Why does Italian say 'Ho fame' instead of 'Sono fame'?",
        options: [
          { text: "Italian uses 'avere' (to have) for hunger, thirst, cold, and several other states.", correct: true },
          { text: "'Sono fame' is also correct, just less common.", correct: false },
          { text: "There's no real reason, it's random.", correct: false }
        ]
      }
    ]
  },
  {
    id: "l1_questions_1", unitId: "u1_questions", title: "Asking for What You Need",
    goal: "I can ask for directions and basic information politely.",
    intro: "Compare the textbook line to what an Italian actually says on the street.",
    teach: [
      { it: "Dov'è il bagno?", en: "Where is the bathroom?", note: "Textbook-correct, but a little blunt with a stranger." },
      { it: "Scusi, sa mica dov'è il bagno?", en: "Excuse me, would you happen to know where the bathroom is?", note: "Much more natural — 'sa mica...?' softens the ask." },
      { it: "Come si dice...?", en: "How do you say...?" }
    ],
    exercises: [
      {
        id: "l1q1_ex1", type: "multiple_choice",
        prompt: "You need to ask a stranger something politely. Which sounds most natural to an Italian ear?",
        options: [
          { text: "Dov'è il bagno?", correct: false },
          { text: "Scusi, sa mica dov'è il bagno?", correct: true },
          { text: "Bagno?", correct: false }
        ],
        explanation: "'Sa mica...?' is a soft, natural way Italians cushion questions to strangers — the blunt version isn't wrong, just less polished."
      },
      ExerciseFactory.mcqFor("v_scusi", "it_to_en"),
      ExerciseFactory.mcqFor("v_come_si_dice", "en_to_it"),
      {
        id: "l1q1_ex2", type: "translation", targetLang: "it",
        prompt: "Translate naturally (not word-for-word): 'Excuse me, do you know where the station is?'",
        sourceText: "Excuse me, do you know where the station is?",
        acceptedAnswers: ["Scusi sa dov'è la stazione", "Scusi sa mica dov'è la stazione", "Scusi dov'è la stazione"]
      }
    ]
  },

  // ============ LEVEL 2 — CAFÉ ============
  {
    id: "l2_cafe_1", unitId: "u2_cafe", title: "Ordering Like a Local",
    goal: "I can order at an Italian bar the way locals do.",
    intro: "Italian bars run on a script most tourists never learn: pay first, then order.",
    culturalId: "c_bar_italiano",
    teach: [
      { it: "Un caffè al banco, grazie.", en: "One coffee at the counter, please." },
      { it: "Vorrei un cappuccino e un cornetto.", en: "I'd like a cappuccino and a croissant." },
      { it: "Faccio lo scontrino alla cassa?", en: "Should I get the receipt at the register?" }
    ],
    exercises: [
      ExerciseFactory.mcqFor("v_al_banco", "it_to_en"),
      {
        id: "l2c1_ex1", type: "multiple_choice",
        prompt: "In many Italian bars, what's the usual order of operations?",
        options: [
          { text: "Order at the counter, then pay on your way out.", correct: false },
          { text: "Pay at the register first, get a receipt, then order at the counter.", correct: true },
          { text: "A waiter takes your order and payment at your table.", correct: false }
        ],
        explanation: "This 'pay first' system trips up a lot of visitors — knowing it in advance saves an awkward moment."
      },
      ExerciseFactory.flashcardFor("v_scontrino"),
      {
        id: "l2c1_ex2", type: "word_order",
        prompt: "Build: 'I'd like a cappuccino and a croissant.'",
        words: ["un cornetto", "un cappuccino", "Vorrei", "e"],
        correctOrder: ["Vorrei", "un cappuccino", "e", "un cornetto"]
      }
    ]
  },
  {
    id: "l2_cafe_2", unitId: "u2_cafe", title: "Coffee Culture & Timing",
    goal: "I can order coffee appropriately for the time of day.",
    intro: "Ordering a cappuccino after 11am won't get you refused — but it will get you noticed.",
    exercises: [
      {
        id: "l2c2_ex1", type: "multiple_choice",
        prompt: "It's 3pm after lunch. What would a local most likely order?",
        options: [
          { text: "Un cappuccino", correct: false },
          { text: "Un caffè", correct: true },
          { text: "Un caffè latte", correct: false }
        ],
        explanation: "Milky coffee drinks are considered a breakfast thing — after meals, Italians almost always drink a straight espresso."
      },
      ExerciseFactory.mcqFor("v_caffe", "it_to_en"),
      {
        id: "l2c2_ex2", type: "multiple_choice",
        prompt: "Barista: 'Buongiorno, cosa prende?' You want an espresso. You say:",
        options: [
          { text: "Un caffè, grazie.", correct: true },
          { text: "Sono io.", correct: false },
          { text: "Come va?", correct: false }
        ]
      }
    ]
  },

  // ============ LEVEL 2 — RESTAURANT ============
  {
    id: "l2_restaurant_1", unitId: "u2_restaurant", title: "Getting a Table & Ordering",
    goal: "I can be seated and order a meal.",
    intro: "The waiter's opening question shapes the whole exchange — recognize it instantly.",
    exercises: [
      ExerciseFactory.mcqFor("v_cosa_desidera", "it_to_en"),
      {
        id: "l2r1_ex1", type: "multiple_choice",
        prompt: "A waiter greets you: 'Buonasera, cosa desidera?' What is being asked?",
        options: [
          { text: "What would you like?", correct: true },
          { text: "How many people?", correct: false },
          { text: "Where are you from?", correct: false }
        ]
      },
      ExerciseFactory.mcqFor("v_vorrei", "en_to_it"),
      {
        id: "l2r1_ex2", type: "word_order",
        prompt: "Build: 'I would like a margherita pizza.'",
        words: ["margherita", "una pizza", "Vorrei"],
        correctOrder: ["Vorrei", "una pizza", "margherita"]
      }
    ]
  },
  {
    id: "l2_restaurant_2", unitId: "u2_restaurant", title: "Specials, Allergies, and the Bill",
    goal: "I can ask about the menu, mention dietary needs, and ask for the bill.",
    exercises: [
      ExerciseFactory.mcqFor("v_menu_del_giorno", "it_to_en"),
      ExerciseFactory.mcqFor("v_allergie", "it_to_en"),
      {
        id: "l2r2_ex1", type: "translation", targetLang: "it",
        prompt: "Translate: 'I'm allergic to nuts.'",
        sourceText: "I'm allergic to nuts.",
        acceptedAnswers: ["Sono allergico alle noci", "Sono allergica alle noci"]
      },
      ExerciseFactory.mcqFor("v_il_conto", "en_to_it"),
      {
        id: "l2r2_ex2", type: "fill_blank",
        prompt: "You're finished eating. Ask for the bill:",
        template: "___, per favore.",
        wordBank: ["Il conto", "Il menù", "Lo scontrino"],
        accepted: ["Il conto"]
      }
    ]
  },

  // ============ LEVEL 3 — FILLERS (Real Italian) ============
  {
    id: "l3_fillers_1", unitId: "u3_fillers", title: "How Italians Actually Talk",
    goal: "I recognize common conversational fillers (allora, cioè, boh, dai...).",
    intro: "Real Italian is full of small words that carry tone, not dictionary meaning. Learn to hear them.",
    teach: [
      { it: "Allora...", en: "So... / Well then...", note: "Opens a thought or buys thinking time." },
      { it: "Boh.", en: "Dunno.", note: "Often with a shrug." },
      { it: "Dai!", en: "Come on!" },
      { it: "Cioè...", en: "I mean..." },
      { it: "Vabbè.", en: "Alright, whatever." }
    ],
    exercises: [
      ExerciseFactory.listeningChoiceFor("v_allora"),
      ExerciseFactory.mcqFor("v_boh", "it_to_en"),
      ExerciseFactory.mcqFor("v_dai", "it_to_en"),
      ExerciseFactory.mcqFor("v_magari", "it_to_en"),
      {
        id: "l3fl_ex1", type: "multiple_choice",
        prompt: "Friend: 'Vieni al mare con noi sabato?' You'd love to but you're not sure you can. Best response?",
        options: [
          { text: "Magari!", correct: true },
          { text: "Buongiorno.", correct: false },
          { text: "Il conto, per favore.", correct: false }
        ],
        explanation: "'Magari!' perfectly captures 'I wish!' — hopeful but uncertain."
      }
    ]
  },

  // ============ LEVEL 2 — SHOPPING ============
  {
    id: "l2_shopping_1", unitId: "u2_shopping", title: "Trying Things On",
    goal: "I can ask for sizes, colors, and try something on while shopping.",
    intro: "Shopping conversations follow a predictable script once you know the handful of phrases that matter.",
    teach: [
      { it: "Posso provarlo?", en: "Can I try it on?", formality: "neutral" },
      { it: "Che taglia porta?", en: "What size do you wear?", formality: "formal", note: "What a shop assistant asks you." },
      { it: "Ce l'ha in un altro colore?", en: "Do you have it in another color?", formality: "formal" },
      { it: "Sto solo guardando, grazie.", en: "I'm just looking, thanks.", formality: "neutral", note: "The polite way to wave off help without being rude." }
    ],
    exercises: [
      ExerciseFactory.mcqFor("v_provare", "it_to_en"),
      ExerciseFactory.mcqFor("v_taglia", "it_to_en"),
      {
        id: "l2sh1_ex1", type: "multiple_choice",
        prompt: "A shop assistant approaches right when you walk in and you'd rather browse alone first. You say:",
        options: [
          { text: "Sto solo guardando, grazie.", correct: true },
          { text: "Costa troppo.", correct: false },
          { text: "Che taglia porta?", correct: false }
        ],
        explanation: "This is the standard, friction-free way to decline help in a shop without seeming rude."
      },
      {
        id: "l2sh1_ex2", type: "word_order",
        prompt: "Build: 'Do you have it in another color?'",
        words: ["un altro colore", "Ce l'ha", "in"],
        correctOrder: ["Ce l'ha", "in", "un altro colore"]
      },
      ExerciseFactory.mcqFor("v_costare_troppo", "it_to_en")
    ]
  },

  // ============ LEVEL 2 — DIRECTIONS ============
  {
    id: "l2_directions_1", unitId: "u2_directions", title: "Finding Your Way",
    goal: "I can ask for and understand basic directions.",
    intro: "Directions rely on a small toolkit of words — straight, left, right, near, far — that show up again and again.",
    exercises: [
      ExerciseFactory.mcqFor("v_dritto", "it_to_en"),
      ExerciseFactory.mcqFor("v_destra_sinistra", "it_to_en"),
      {
        id: "l2d1_ex1", type: "multiple_choice",
        prompt: "Someone gives you directions: 'Vada sempre dritto, poi giri a destra al semaforo.' What should you do?",
        options: [
          { text: "Go straight, then turn right at the traffic light.", correct: true },
          { text: "Turn left immediately.", correct: false },
          { text: "Stop and wait.", correct: false }
        ]
      },
      ExerciseFactory.mcqFor("v_vicino_lontano", "it_to_en"),
      {
        id: "l2d1_ex2", type: "fill_blank",
        prompt: "You're turned around on the street. Say so:",
        template: "Mi ___.",
        wordBank: ["sono perso", "chiamo Marco", "piace"],
        accepted: ["sono perso", "sono persa"],
        explanation: "'Mi sono perso/a' — I'm lost — is the direct, natural way to say it."
      }
    ]
  },

  // ============ LEVEL 2 — TRANSPORTATION ============
  {
    id: "l2_transportation_1", unitId: "u2_transportation", title: "Buses, Trains, and Tickets",
    goal: "I can buy tickets and understand basic transportation announcements.",
    intro: "Knowing a handful of transportation words turns a confusing station into a manageable one.",
    culturalId: "c_train_culture",
    teach: [
      { it: "Un biglietto di sola andata, per favore.", en: "One one-way ticket, please." },
      { it: "Andata e ritorno.", en: "Round trip." },
      { it: "Il treno è in ritardo di venti minuti.", en: "The train is twenty minutes late." },
      { it: "Ho una coincidenza a Milano.", en: "I have a connection in Milan." }
    ],
    exercises: [
      ExerciseFactory.mcqFor("v_biglietto", "it_to_en"),
      ExerciseFactory.mcqFor("v_in_ritardo", "it_to_en"),
      {
        id: "l2t1_ex1", type: "multiple_choice",
        prompt: "A station announcement mentions your train is 'in ritardo'. What does that mean for you?",
        options: [
          { text: "It's delayed — you'll wait longer.", correct: true },
          { text: "It's cancelled.", correct: false },
          { text: "It already left.", correct: false }
        ]
      },
      ExerciseFactory.mcqFor("v_fermata", "en_to_it"),
      {
        id: "l2t1_ex2", type: "word_order",
        prompt: "Build: 'I have a connection in Milan.'",
        words: ["a Milano", "una coincidenza", "Ho"],
        correctOrder: ["Ho", "una coincidenza", "a Milano"]
      }
    ]
  },

  // ============ LEVEL 2 — HOTEL ============
  {
    id: "l2_hotel_1", unitId: "u2_hotel", title: "Checking In",
    goal: "I can check into a hotel and report a simple problem.",
    intro: "Hotel check-in is one of the most predictable conversations in Italian travel — the same handful of lines cover almost every case.",
    teach: [
      { it: "Ho una prenotazione a nome Rossi.", en: "I have a reservation under the name Rossi." },
      { it: "Vorrei una camera doppia.", en: "I'd like a double room." },
      { it: "Scusi, l'aria condizionata non funziona.", en: "Excuse me, the air conditioning isn't working." },
      { it: "A che ora è la colazione?", en: "What time is breakfast?" }
    ],
    exercises: [
      ExerciseFactory.mcqFor("v_prenotazione", "it_to_en"),
      ExerciseFactory.mcqFor("v_camera", "it_to_en"),
      {
        id: "l2h1_ex1", type: "multiple_choice",
        prompt: "The shower in your room won't turn on. You go to the front desk and say:",
        options: [
          { text: "Scusi, la doccia non funziona.", correct: true },
          { text: "A che ora è la colazione?", correct: false },
          { text: "Ho una prenotazione.", correct: false }
        ]
      },
      ExerciseFactory.mcqFor("v_chiave", "en_to_it"),
      {
        id: "l2h1_ex2", type: "open_response",
        prompt: "You've just arrived at your hotel. Check in with your reservation, and ask what time breakfast is.",
        hint: "Ho una prenotazione a nome... / A che ora è la colazione?",
        checklist: [
          { label: "Mentioned a reservation", accepted: ["prenotazione"] },
          { label: "Asked about breakfast time", accepted: ["colazione"] }
        ]
      }
    ]
  },

  // ============ LEVEL 2 — DAILY ROUTINE ============
  {
    id: "l2_daily_routine_1", unitId: "u2_daily_routine", title: "A Normal Day",
    goal: "I can describe my daily routine.",
    intro: "Talking about your day means talking about yourself — literally, with reflexive verbs.",
    grammarId: "g_reflexive_verbs",
    teach: [
      { it: "Mi sveglio alle sette.", en: "I wake up at seven." },
      { it: "Mi alzo subito dopo.", en: "I get up right after." },
      { it: "Mi lavo e mi vesto.", en: "I wash up and get dressed." },
      { it: "Ti racconto una giornata tipica.", en: "Let me tell you about a typical day." }
    ],
    exercises: [
      ExerciseFactory.mcqFor("v_svegliarsi", "it_to_en"),
      ExerciseFactory.mcqFor("v_alzarsi", "it_to_en"),
      {
        id: "l2dr1_ex1", type: "fill_blank",
        prompt: "Complete: 'Ogni mattina ___ alle sette.' (I wake up)",
        template: "Ogni mattina ___ alle sette.",
        wordBank: ["mi sveglio", "sveglio", "mi svegli"],
        accepted: ["mi sveglio"],
        explanation: "The reflexive pronoun 'mi' has to come before the verb — 'sveglio' alone would sound like you're waking someone else up."
      },
      ExerciseFactory.mcqFor("v_vestirsi", "it_to_en"),
      {
        id: "l2dr1_ex2", type: "word_order",
        prompt: "Build: 'I wash up and get dressed.'",
        words: ["mi vesto", "Mi lavo", "e"],
        correctOrder: ["Mi lavo", "e", "mi vesto"]
      }
    ]
  },

  // ============ LEVEL 2 — TIME & DATES ============
  {
    id: "l2_time_1", unitId: "u2_time", title: "Telling Time and Dates",
    goal: "I can tell time and talk about days of the week.",
    intro: "Once you can say the time, half of everyday scheduling — trains, reservations, meetups — gets much easier.",
    teach: [
      { it: "Che ore sono?", en: "What time is it?" },
      { it: "Sono le tre. / È l'una.", en: "It's three o'clock. / It's one o'clock.", note: "'È l'una' uses the singular form only for one o'clock." },
      { it: "lunedì, martedì, mercoledì...", en: "Monday, Tuesday, Wednesday..." },
      { it: "oggi, domani, ieri", en: "today, tomorrow, yesterday" }
    ],
    exercises: [
      ExerciseFactory.mcqFor("v_che_ore_sono", "it_to_en"),
      {
        id: "l2ti1_ex1", type: "multiple_choice",
        prompt: "Why does Italian say 'È l'una' but 'Sono le tre'?",
        options: [
          { text: "'Una' (one) is singular, so it takes the singular verb 'è'; all other hours are plural and take 'sono'.", correct: true },
          { text: "There's no reason, both forms are interchangeable.", correct: false },
          { text: "'È l'una' is only used at night.", correct: false }
        ]
      },
      ExerciseFactory.mcqFor("v_mezzogiorno_mezzanotte", "it_to_en"),
      ExerciseFactory.mcqFor("v_oggi_domani_ieri", "it_to_en"),
      {
        id: "l2ti1_ex2", type: "translation", targetLang: "it",
        prompt: "Translate: 'What time is it? It's three o'clock.'",
        sourceText: "What time is it? It's three o'clock.",
        acceptedAnswers: ["Che ore sono? Sono le tre", "Che ore sono? Sono le tre."]
      }
    ]
  },

  // ============ LEVEL 2 — WEATHER ============
  {
    id: "l2_weather_1", unitId: "u2_weather", title: "Talking About the Weather",
    goal: "I can describe the weather and understand basic forecasts.",
    intro: "Weather talk is easy small talk everywhere, including Italy — and it uses 'fare', not 'essere'.",
    teach: [
      { it: "Che tempo fa?", en: "What's the weather like?" },
      { it: "Piove. / Nevica.", en: "It's raining. / It's snowing." },
      { it: "Fa caldo. / Fa freddo.", en: "It's hot. / It's cold.", note: "Weather uses 'fare' (to make/do) — memorize these as fixed chunks." },
      { it: "Il cielo è sereno / nuvoloso.", en: "The sky is clear / cloudy." }
    ],
    exercises: [
      ExerciseFactory.mcqFor("v_che_tempo_fa", "it_to_en"),
      ExerciseFactory.mcqFor("v_piove", "it_to_en"),
      {
        id: "l2w1_ex1", type: "multiple_choice",
        prompt: "Why does Italian say 'Fa caldo' instead of 'È caldo' for 'it's hot'?",
        options: [
          { text: "Weather expressions use 'fare' (to make/do) as a fixed idiom, not 'essere'.", correct: true },
          { text: "'È caldo' is also correct and means the exact same thing.", correct: false },
          { text: "Italian has no way to talk about temperature.", correct: false }
        ]
      },
      ExerciseFactory.mcqFor("v_fa_caldo_freddo", "en_to_it"),
      ExerciseFactory.listeningChoiceFor("v_cielo_sereno_nuvoloso")
    ]
  },

  // ============ LEVEL 3 — OPINIONS & PREFERENCES ============
  {
    id: "l3_opinions_1", unitId: "u3_opinions", title: "Sharing Opinions and Preferences",
    goal: "I can share opinions and preferences in conversation.",
    intro: "'Mi piace' looks simple but works backwards from English — worth understanding once, then it clicks for good.",
    grammarId: "g_mi_piace",
    teach: [
      { it: "Secondo me...", en: "In my opinion..." },
      { it: "Preferisco il mare alla montagna.", en: "I prefer the sea to the mountains." },
      { it: "Mi piace molto. / Mi piacciono molto.", en: "I like it a lot. / I like them a lot." },
      { it: "Non mi va.", en: "I don't feel like it." }
    ],
    exercises: [
      ExerciseFactory.mcqFor("v_secondo_me", "it_to_en"),
      ExerciseFactory.mcqFor("v_preferire", "it_to_en"),
      {
        id: "l3op1_ex1", type: "multiple_choice",
        prompt: "'Mi piacciono i musei' uses 'piacciono' (plural) instead of 'piace' (singular) because:",
        options: [
          { text: "The thing liked — 'i musei' — is plural, and the verb agrees with what's liked, not with 'I'.", correct: true },
          { text: "It's a random exception with no pattern.", correct: false },
          { text: "'Piacciono' is more formal.", correct: false }
        ]
      },
      ExerciseFactory.mcqFor("v_mi_piace", "it_to_en"),
      {
        id: "l3op1_ex2", type: "translation", targetLang: "it",
        prompt: "Translate: 'I like Italian movies a lot.'",
        sourceText: "I like Italian movies a lot.",
        acceptedAnswers: ["Mi piacciono molto i film italiani", "Mi piacciono molto i film italiani."]
      }
    ]
  },

  // ============ LEVEL 3 — INVITATIONS & PLANS ============
  {
    id: "l3_invitations_1", unitId: "u3_invitations", title: "Invitations and Plans",
    goal: "I can extend, accept, and decline invitations.",
    intro: "Making plans in Italian relies on a few casual, flexible phrases rather than rigid scheduling language.",
    exercises: [
      ExerciseFactory.mcqFor("v_ti_va_di", "it_to_en"),
      ExerciseFactory.mcqFor("v_facciamo", "it_to_en"),
      {
        id: "l3in1_ex1", type: "multiple_choice",
        prompt: "A friend invites you out but you already have plans. The polite way to decline:",
        options: [
          { text: "Mi dispiace, non posso, ho già un impegno.", correct: true },
          { text: "Non mi va mai di uscire con te.", correct: false },
          { text: "Boh.", correct: false }
        ]
      },
      ExerciseFactory.mcqFor("v_ci_vediamo", "en_to_it"),
      {
        id: "l3in1_ex2", type: "word_order",
        prompt: "Build: 'Are you up for going out tonight?'",
        words: ["stasera", "di uscire", "Ti va"],
        correctOrder: ["Ti va", "di uscire", "stasera"]
      }
    ]
  },

  // ============ LEVEL 3 — TELLING A SIMPLE STORY ============
  {
    id: "l3_story_1", unitId: "u3_story", title: "Telling a Simple Story",
    goal: "I can tell a short story about something that happened recently.",
    intro: "A good story needs a clear sequence — and Italian's passato prossimo is built for exactly that.",
    grammarId: "g_passato_prossimo",
    teach: [
      { it: "Ieri sono andato/a al mare con gli amici.", en: "Yesterday I went to the beach with friends." },
      { it: "Prima..., poi..., alla fine...", en: "First..., then..., in the end..." },
      { it: "È successo che abbiamo perso il treno!", en: "What happened was we missed the train!" },
      { it: "Non ci credo!", en: "I can't believe it! (a listener's natural reaction)" }
    ],
    exercises: [
      ExerciseFactory.mcqFor("v_ieri_sono_andato", "it_to_en"),
      {
        id: "l3st1_ex1", type: "multiple_choice",
        prompt: "Which helper verb does 'andare' (to go) use in the passato prossimo?",
        options: [
          { text: "essere — 'sono andato/a'", correct: true },
          { text: "avere — 'ho andato'", correct: false },
          { text: "Neither — it doesn't have a passato prossimo.", correct: false }
        ],
        explanation: "Verbs of motion between places take 'essere', and the past participle agrees with the subject's gender: andato (m) / andata (f)."
      },
      ExerciseFactory.mcqFor("v_poi_alla_fine", "it_to_en"),
      {
        id: "l3st1_ex2", type: "word_order",
        prompt: "Build: 'What happened was we missed the train!'",
        words: ["il treno", "che", "abbiamo perso", "È successo"],
        correctOrder: ["È successo", "che", "abbiamo perso", "il treno"]
      },
      ExerciseFactory.mcqFor("v_non_ci_credo", "it_to_en")
    ]
  },

  // ============ LEVEL 3 — EXPRESSING EMOTIONS ============
  {
    id: "l3_emotions_1", unitId: "u3_emotions", title: "Expressing Emotions",
    goal: "I can express how I feel and react to what others tell me.",
    intro: "A little vocabulary for feelings goes a long way toward sounding like a real participant in a conversation, not just a translator.",
    teach: [
      { it: "Sono felice / Sono triste.", en: "I'm happy / I'm sad." },
      { it: "Sono molto emozionato/a.", en: "I'm really excited/moved.", note: "False friend: not the English 'emotional' — closer to excited or moved." },
      { it: "Mi manca la mia famiglia.", en: "I miss my family." },
      { it: "Che bello! / Che peccato!", en: "How wonderful! / What a shame!" }
    ],
    exercises: [
      ExerciseFactory.mcqFor("v_sono_felice_triste", "it_to_en"),
      ExerciseFactory.mcqFor("v_sono_emozionato", "it_to_en"),
      {
        id: "l3em1_ex1", type: "multiple_choice",
        prompt: "Why is 'emozionato' a false friend for English speakers?",
        options: [
          { text: "It means excited/moved, not 'emotional' in the English sense of being overly sentimental.", correct: true },
          { text: "It's an exact match with no difference.", correct: false },
          { text: "It only applies to sports.", correct: false }
        ]
      },
      ExerciseFactory.mcqFor("v_mi_manca", "it_to_en"),
      {
        id: "l3em1_ex2", type: "multiple_choice",
        prompt: "A friend tells you great news. The warmest natural reaction:",
        options: [
          { text: "Che bello!", correct: true },
          { text: "Che tempo fa?", correct: false },
          { text: "Mi sono perso.", correct: false }
        ]
      }
    ]
  },

  // ============ LEVEL 3 — RELATIONSHIPS & FRIENDS ============
  {
    id: "l3_relationships_1", unitId: "u3_relationships", title: "Friends and Relationships",
    goal: "I can talk about my friendships and relationships.",
    intro: "This is where a lot of the vocabulary from Family Italian and Opinions comes together in one everyday topic.",
    teach: [
      { it: "È il mio migliore amico.", en: "He's my best friend." },
      { it: "Ci conosciamo da dieci anni.", en: "We've known each other for ten years." },
      { it: "Andiamo molto d'accordo.", en: "We get along really well." },
      { it: "Ogni tanto litighiamo, ma poi facciamo pace.", en: "We argue once in a while, but then we make up." }
    ],
    exercises: [
      ExerciseFactory.mcqFor("v_amico", "it_to_en"),
      ExerciseFactory.mcqFor("v_fidanzato", "it_to_en"),
      {
        id: "l3re1_ex1", type: "multiple_choice",
        prompt: "Someone says 'ti presento il mio fidanzato' at a casual age-appropriate context. This most likely means:",
        options: [
          { text: "Boyfriend (or fiancé — context decides which).", correct: true },
          { text: "Cousin.", correct: false },
          { text: "Coworker.", correct: false }
        ],
        explanation: "Italian doesn't have separate words for 'boyfriend' and 'fiancé' the way English does — you rely on context (or ask) to know which is meant."
      },
      ExerciseFactory.mcqFor("v_andare_daccordo", "it_to_en"),
      {
        id: "l3re1_ex2", type: "word_order",
        prompt: "Build: 'We've known each other for ten years.'",
        words: ["da dieci anni", "Ci conosciamo"],
        correctOrder: ["Ci conosciamo", "da dieci anni"]
      },
      ExerciseFactory.mcqFor("v_litigare", "it_to_en")
    ]
  },

  // ============ LEVEL 4 — SOLVING PROBLEMS ============
  {
    id: "l4_problems_1", unitId: "u4_problems", title: "When Something Goes Wrong",
    goal: "I can explain a problem and ask for help when something breaks, gets lost, or goes missing.",
    intro: "Independent travel means things occasionally go wrong — a broken bag, a missing wallet. Here's the language to handle it calmly.",
    teach: [
      { it: "Si è rotta la valigia durante il volo.", en: "The suitcase broke during the flight." },
      { it: "Ho perso il portafoglio.", en: "I lost my wallet." },
      { it: "Mi scusi, mi può aiutare? Ho un problema.", en: "Excuse me, can you help me? I have a problem." },
      { it: "Devo fare una denuncia.", en: "I need to file a report." }
    ],
    exercises: [
      ExerciseFactory.mcqFor("v_si_e_rotto", "it_to_en"),
      ExerciseFactory.mcqFor("v_ho_perso", "it_to_en"),
      {
        id: "l4p1_ex1", type: "multiple_choice",
        prompt: "Your bag never showed up at baggage claim. You go to the airline desk and say:",
        options: [
          { text: "Mi scusi, ho perso la mia valigia, mi può aiutare?", correct: true },
          { text: "Che tempo fa oggi?", correct: false },
          { text: "Mi piace molto questo aeroporto.", correct: false }
        ]
      },
      ExerciseFactory.mcqFor("v_denuncia", "it_to_en"),
      {
        id: "l4p1_ex2", type: "open_response",
        prompt: "Your phone was stolen. Explain the problem to a police officer and ask about filing a report.",
        hint: "Mi hanno rubato... / Devo fare una denuncia.",
        checklist: [
          { label: "Explained something was lost or stolen", accepted: ["ho perso", "mi hanno rubato"] },
          { label: "Asked about filing a report", accepted: ["denuncia"] }
        ]
      }
    ]
  },

  // ============ LEVEL 4 — UNDERSTANDING ANNOUNCEMENTS ============
  {
    id: "l4_announcements_1", unitId: "u4_announcements", title: "Airport & Station Announcements",
    goal: "I can understand key information from public announcements.",
    intro: "You don't need to catch every word of an announcement — you need to catch the handful of words that matter.",
    exercises: [
      ExerciseFactory.mcqFor("v_in_partenza", "it_to_en"),
      ExerciseFactory.mcqFor("v_imbarco", "it_to_en"),
      {
        id: "l4a1_ex1", type: "multiple_choice", audioText: "Ultima chiamata per i passeggeri del volo AZ200 in partenza per Roma. L'imbarco al gate 12 sta per chiudere.",
        prompt: "Listen to this airport announcement. What should you do if you're on flight AZ200?",
        options: [
          { text: "Get to gate 12 immediately — boarding is about to close.", correct: true },
          { text: "Nothing urgent — you have plenty of time.", correct: false },
          { text: "The flight has been cancelled.", correct: false }
        ],
        explanation: "'Ultima chiamata' (final call) and 'sta per chiudere' (about to close) are the two signals that mean act now."
      },
      ExerciseFactory.mcqFor("v_binario_cambiato", "it_to_en"),
      {
        id: "l4a1_ex2", type: "dictation",
        prompt: "Listen and type the key phrase.",
        audioText: "Ultima chiamata.",
        acceptedAnswers: ["Ultima chiamata", "ultima chiamata."],
        translation: "Final call — the phrase to listen for above all others."
      }
    ]
  },

  // ============ LEVEL 4 — EXPLAINING WHAT YOU NEED ============
  {
    id: "l4_needs_1", unitId: "u4_needs", title: "Explaining What You Need",
    goal: "I can clearly explain what I need, including at a pharmacy or in an urgent situation.",
    intro: "Being specific about what you need — rather than just gesturing and hoping — makes these moments much less stressful.",
    teach: [
      { it: "Ho bisogno di una farmacia.", en: "I need a pharmacy." },
      { it: "Ho mal di testa, avete qualcosa?", en: "I have a headache, do you have something for it?" },
      { it: "Mi scusi, è urgente.", en: "Excuse me, it's urgent." },
      { it: "Avete qualcosa per il mal di stomaco?", en: "Do you have something for a stomachache?" }
    ],
    exercises: [
      ExerciseFactory.mcqFor("v_ho_bisogno_di", "it_to_en"),
      ExerciseFactory.mcqFor("v_mal_di", "it_to_en"),
      {
        id: "l4n1_ex1", type: "multiple_choice",
        prompt: "You have a bad headache and stop at a pharmacy. You say:",
        options: [
          { text: "Ho mal di testa, avete qualcosa?", correct: true },
          { text: "Ci vediamo domani.", correct: false },
          { text: "Sono emozionato.", correct: false }
        ]
      },
      ExerciseFactory.mcqFor("v_e_urgente", "it_to_en"),
      {
        id: "l4n1_ex2", type: "open_response",
        prompt: "You need a pharmacy urgently for a stomachache. Explain the situation.",
        hint: "Ho bisogno di una farmacia. / Ho mal di stomaco. / È urgente.",
        checklist: [
          { label: "Said what you need", accepted: ["ho bisogno di", "mi serve"] },
          { label: "Mentioned the specific problem", accepted: ["mal di stomaco", "mal di testa", "mal di gola"] },
          { label: "Conveyed urgency", accepted: ["urgente"] }
        ]
      }
    ]
  },

  // ============ LEVEL 4 — DEALING WITH MISUNDERSTANDINGS ============
  {
    id: "l4_misunderstandings_1", unitId: "u4_misunderstandings", title: "Dealing with Misunderstandings",
    goal: "I can recognize when a misunderstanding happened and repair it gracefully.",
    intro: "This builds directly on 'Keep the Conversation Going' — now for when the miscommunication has already happened, not just when you didn't hear something.",
    exercises: [
      ExerciseFactory.mcqFor("v_ho_frainteso", "it_to_en"),
      ExerciseFactory.mcqFor("v_volevo_dire", "it_to_en"),
      {
        id: "l4m1_ex1", type: "multiple_choice",
        prompt: "You realize you completely misread what someone asked you. The natural way to acknowledge it:",
        options: [
          { text: "Scusa, ho frainteso quello che hai detto.", correct: true },
          { text: "Che tempo fa?", correct: false },
          { text: "Mi piacciono i musei.", correct: false }
        ]
      },
      ExerciseFactory.mcqFor("v_mi_sono_confuso", "it_to_en"),
      {
        id: "l4m1_ex2", type: "word_order",
        prompt: "Build: 'That's not what I meant.'",
        words: ["intendevo", "Non è quello che"],
        correctOrder: ["Non è quello che", "intendevo"]
      },
      ExerciseFactory.mcqFor("v_non_e_quello_che", "it_to_en")
    ]
  }
];
