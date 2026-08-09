/* "Keep the Conversation Going" — the app's defining survival curriculum.
 * Each unit puts the learner INSIDE a moment where they'd freeze without
 * these phrases, rather than presenting them as isolated flashcards.
 */
window.DATA = window.DATA || {};
window.DATA.survival = [
  {
    id: "surv_1", title: "When You Don't Understand", icon: "🤔",
    scenario: "You're chatting with someone at a café and they say something fast. You catch maybe half of it.",
    teach: [
      { it: "Non ho capito.", en: "I didn't understand." },
      { it: "Può ripetere, per favore?", en: "Can you repeat that, please? (formal)" },
      { it: "Puoi ripetere?", en: "Can you repeat that? (informal)" },
      { it: "Più lentamente, per favore.", en: "More slowly, please." }
    ],
    exercises: [
      { id: "s1_ex1", type: "multiple_choice",
        prompt: "Someone just said something quickly and you caught almost nothing. A friend, informally, you say:",
        options: [{ text: "Puoi ripetere, più lentamente?", correct: true }, { text: "Piacere!", correct: false }, { text: "Quanto costa?", correct: false }] },
      { id: "s1_ex2", type: "multiple_choice", audioText: "Allora, ci vediamo domani alle sette davanti al cinema, però se piove ci vediamo dentro al bar all'angolo, va bene?",
        prompt: "Listen to this fast, run-on sentence. You definitely need to ask for it again. What do you say?",
        options: [{ text: "Scusa, puoi ripetere più lentamente?", correct: true }, { text: "Grazie mille!", correct: false }, { text: "Sono di Roma.", correct: false }] },
      { id: "s1_ex3", type: "open_response",
        prompt: "A stranger asks you something in rapid Italian at a train station and you understood nothing. Respond appropriately.",
        hint: "Mi dispiace, non ho capito. / Può ripetere più lentamente?",
        checklist: [
          { label: "Expressed you didn't understand", accepted: ["non ho capito", "non capisco"] },
          { label: "Asked them to repeat and/or slow down", accepted: ["può ripetere", "puoi ripetere", "più lentamente"] }
        ] }
    ]
  },
  {
    id: "surv_2", title: "Buying Time to Think", icon: "⏳",
    scenario: "Someone asks your opinion on something and you need a second to form an answer in Italian.",
    teach: [
      { it: "Allora...", en: "So... / Well..." },
      { it: "Aspetti un attimo.", en: "Wait a moment. (formal)" },
      { it: "Fammi pensare.", en: "Let me think." },
      { it: "Cioè...", en: "I mean... (to rephrase yourself)" }
    ],
    exercises: [
      { id: "s2_ex1", type: "multiple_choice",
        prompt: "A friend asks 'Cosa ne pensi?' (What do you think?) and you need a beat to gather your thoughts. You say:",
        options: [{ text: "Allora... fammi pensare.", correct: true }, { text: "Il conto, per favore.", correct: false }, { text: "Dov'è il bagno?", correct: false }] },
      { id: "s2_ex2", type: "fill_blank", prompt: "You start a sentence, realize it's coming out wrong, and rephrase: 'Volevo dire... ___, non era quello che intendevo.'",
        template: "___, non era quello che intendevo.", wordBank: ["Cioè", "Grazie", "Prego"], accepted: ["Cioè"],
        explanation: "'Cioè' is exactly the word Italians reach for to self-correct mid-thought." }
    ]
  },
  {
    id: "surv_3", title: "Checking You Understood Correctly", icon: "✅",
    scenario: "Someone gave you directions or instructions and you want to confirm before acting on the wrong information.",
    teach: [
      { it: "Se ho capito bene...", en: "If I understood correctly..." },
      { it: "Quindi, intendi dire che...?", en: "So, you mean that...?" },
      { it: "Cosa vuol dire \"[parola]\"?", en: "What does \"[word]\" mean?" },
      { it: "Come si dice \"...\" in italiano?", en: "How do you say \"...\" in Italian?" }
    ],
    exercises: [
      { id: "s3_ex1", type: "multiple_choice",
        prompt: "A local gives you directions with a word you don't know: 'incrocio'. You ask:",
        options: [{ text: "Cosa vuol dire \"incrocio\"?", correct: true }, { text: "Quanto costa?", correct: false }, { text: "Come stai?", correct: false }] },
      { id: "s3_ex2", type: "word_order", prompt: "Build: 'So, you mean that it's closed today?'",
        words: ["che", "oggi", "è", "chiuso", "intendi dire", "Quindi"],
        correctOrder: ["Quindi", "intendi dire", "che", "è", "chiuso", "oggi"] },
      { id: "s3_ex3", type: "open_response",
        prompt: "A shopkeeper gives you complicated directions to another store. Confirm you understood before leaving.",
        hint: "Se ho capito bene... / Quindi, intendi dire che...?",
        checklist: [
          { label: "Signaled you're confirming understanding", accepted: ["se ho capito bene", "quindi", "intendi dire"] }
        ] }
    ]
  },
  {
    id: "surv_4", title: "When You're the One Who Can't Speak Fast Enough", icon: "🐢",
    scenario: "You know the words but you're too slow — the conversation is moving on without you.",
    teach: [
      { it: "Un attimo, sto ancora pensando in italiano.", en: "One second, I'm still thinking in Italian." },
      { it: "Scusa, come si dice \"...\" ?", en: "Sorry, how do you say \"...\"?" },
      { it: "Non sono sicuro/a di come dirlo.", en: "I'm not sure how to say it." }
    ],
    exercises: [
      { id: "s4_ex1", type: "multiple_choice",
        prompt: "You're mid-sentence and forget a word. What's a natural way to signal you need a second?",
        options: [{ text: "Un attimo, sto ancora pensando in italiano.", correct: true }, { text: "Buonanotte.", correct: false }, { text: "Piacere.", correct: false }] },
      { id: "s4_ex2", type: "multiple_choice", audioText: "Non sono sicuro di come dirlo.",
        prompt: "Listen — what is this person saying?",
        options: [{ text: "I'm not sure how to say it.", correct: true }, { text: "I don't have any money.", correct: false }, { text: "I'm allergic to nuts.", correct: false }] }
    ]
  }
];
