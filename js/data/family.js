/* Family Italian Pathway — for learners studying Italian to connect with relatives.
 * Blends language with cultural context on warmth, respect, teasing, and roles.
 */
window.DATA = window.DATA || {};
window.DATA.family = [
  {
    id: "fam_1", title: "Meeting Relatives for the First Time", icon: "🤗",
    culturalId: "c_formality",
    intro: "Meeting your partner's (or your own extended) Italian family for the first time has its own etiquette.",
    teach: [
      { it: "Piacere di conoscerla.", en: "Nice to meet you. (formal, first meeting with an elder)" },
      { it: "Grazie per avermi invitato/a.", en: "Thank you for having me." },
      { it: "Ho sentito tanto parlare di lei!", en: "I've heard so much about you!" },
      { it: "Diamoci del tu.", en: "Let's use 'tu' with each other.", note: "An invitation to drop formality — a warm sign of acceptance." }
    ],
    exercises: [
      { id: "fam1_ex1", type: "multiple_choice", prompt: "You meet your partner's grandmother for the first time. She's older, so you use:",
        options: [{ text: "Piacere di conoscerla.", correct: true }, { text: "Ciao, come va?", correct: false }, { text: "Daje!", correct: false }] },
      { id: "fam1_ex2", type: "multiple_choice", prompt: "The grandmother says 'Diamoci del tu.' She is:",
        options: [{ text: "Inviting you to drop formal address — a sign of warmth.", correct: true }, { text: "Asking you to leave.", correct: false }, { text: "Correcting your grammar.", correct: false }] },
      ExerciseFactory.flashcardFor("v_piacere")
    ]
  },
  {
    id: "fam_2", title: "Family Dinner Conversation", icon: "🍝",
    culturalId: "c_sunday_lunch",
    intro: "Compliments, questions, and gentle teasing — the texture of a real family meal.",
    teach: [
      { it: "Buonissimo, complimenti!", en: "So good, well done!" },
      { it: "Chi ha cucinato?", en: "Who cooked?" },
      { it: "Ne vuoi ancora?", en: "Do you want more (of it)?" },
      { it: "Sono pieno/a, grazie.", en: "I'm full, thanks." }
    ],
    exercises: [
      { id: "fam2_ex1", type: "multiple_choice", prompt: "Nonna offers more food: 'Ne vuoi ancora?' You're full. You say:",
        options: [{ text: "Sono pieno, grazie, era buonissimo!", correct: true }, { text: "Come ti chiami?", correct: false }, { text: "Dov'è il bagno?", correct: false }] },
      { id: "fam2_ex2", type: "translation", targetLang: "it", prompt: "Translate: 'So good, well done!'",
        sourceText: "So good, well done!", acceptedAnswers: ["Buonissimo, complimenti", "Buonissimo complimenti"] },
      ExerciseFactory.mcqFor("v_delizioso", "it_to_en")
    ]
  },
  {
    id: "fam_3", title: "Teasing, Affection, and Disagreeing Politely", icon: "😏",
    culturalId: "c_formality",
    intro: "Warmth in an Italian family often sounds louder and blunter than you'd expect from English.",
    teach: [
      { it: "Mi prendi in giro?", en: "Are you teasing me?" },
      { it: "Dai, scherzavo!", en: "Come on, I was joking!" },
      { it: "Non sono del tutto d'accordo, ma...", en: "I don't completely agree, but..." },
      { it: "Ti voglio bene.", en: "I love you. (family/friends — not romantic 'ti amo')" }
    ],
    exercises: [
      { id: "fam3_ex1", type: "multiple_choice", prompt: "'Ti voglio bene' vs. 'Ti amo' — what's the difference?",
        options: [{ text: "'Ti voglio bene' is affection for family/friends; 'Ti amo' is romantic love.", correct: true }, { text: "They mean exactly the same thing.", correct: false }, { text: "'Ti voglio bene' is more intense than 'Ti amo'.", correct: false }] },
      { id: "fam3_ex2", type: "multiple_choice", prompt: "Your cousin teases you at dinner and everyone laughs. The right read is usually:",
        options: [{ text: "Warm, affectionate teasing — a normal part of family dynamics.", correct: true }, { text: "A serious insult you should respond to firmly.", correct: false }, { text: "A sign they dislike you.", correct: false }] },
      { id: "fam3_ex3", type: "fill_blank", prompt: "Disagree politely: '___ d'accordo, ma capisco il tuo punto.'",
        template: "___ d'accordo, ma capisco il tuo punto.", wordBank: ["Non sono del tutto", "Sono completamente"], accepted: ["Non sono del tutto"] }
    ]
  }
];
