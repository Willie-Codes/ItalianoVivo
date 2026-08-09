/* Story Engine content — recurring characters and continuity across chapters.
 * "Sunday Lunch in Bologna": you've just arrived to meet your partner's family
 * for the first time, on the day of their big weekly ritual.
 */
window.DATA = window.DATA || {};
window.DATA.stories = [
  {
    id: "story_bologna",
    title: "Sunday Lunch in Bologna",
    setting: "You've flown to Bologna to meet Elena's family for the first time — on a Sunday, which means the whole family will be at the table for hours.",
    characters: [
      { id: "nonna_rosa", name: "Nonna Rosa", role: "Elena's grandmother, runs the kitchen", color: "var(--color-terracotta)" },
      { id: "elena", name: "Elena", role: "Your partner", color: "var(--color-adriatic)" },
      { id: "marco", name: "Marco", role: "Elena's teasing older brother", color: "var(--color-olive-dark)" },
      { id: "you", name: "You", role: "The learner", color: "var(--color-fig)" }
    ],
    chapters: [
      {
        id: "story_bologna_1", title: "Chapter 1: Arriving at the Door",
        culturalId: "c_sunday_lunch",
        dialogue: [
          { speaker: "nonna_rosa", it: "Eccoli! Finalmente! Entrate, entrate!", en: "There they are! Finally! Come in, come in!" },
          { speaker: "elena", it: "Nonna, ti presento... è il mio ragazzo / la mia ragazza.", en: "Grandma, let me introduce... this is my boyfriend/girlfriend." },
          { speaker: "you", it: "Piacere, signora! Grazie per l'invito.", en: "Nice to meet you, ma'am! Thank you for the invitation." },
          { speaker: "nonna_rosa", it: "Il piacere è tutto mio! Siediti, siediti, la pasta è quasi pronta.", en: "The pleasure is all mine! Sit down, sit down, the pasta is almost ready." },
          { speaker: "marco", it: "Allora, questo/a è la persona famosa di cui parla sempre Elena!", en: "So, this is the famous person Elena is always talking about!" }
        ],
        exercises: [
          {
            id: "sb1_ex1", type: "multiple_choice",
            prompt: "Nonna Rosa says 'Entrate, entrate!' What is she doing?",
            options: [
              { text: "Asking you to leave.", correct: false },
              { text: "Inviting you inside, warmly and insistently.", correct: true },
              { text: "Asking your name.", correct: false }
            ],
            explanation: "Repeating a command ('Entrate, entrate!') is a common way Italians express warmth and insistence — not impatience."
          },
          {
            id: "sb1_ex2", type: "fill_blank",
            prompt: "Complete your introduction to Nonna: 'Piacere, signora! ___ per l'invito.' (Thank you)",
            template: "Piacere, signora! ___ per l'invito.",
            wordBank: ["Grazie", "Prego", "Scusi"],
            accepted: ["Grazie"]
          },
          {
            id: "sb1_ex3", type: "multiple_choice",
            prompt: "Listen to Marco's line. What is he doing?",
            audioText: "Allora, questo è la persona famosa di cui parla sempre Elena!",
            options: [
              { text: "Teasing his sister in a friendly way about talking about you often.", correct: true },
              { text: "Complaining about the food.", correct: false },
              { text: "Asking for directions.", correct: false }
            ],
            explanation: "Playful teasing (prendere in giro) between siblings is a sign of comfort and affection in Italian families, not conflict."
          }
        ]
      },
      {
        id: "story_bologna_2", title: "Chapter 2: At the Table",
        dialogue: [
          { speaker: "nonna_rosa", it: "Allora, tortellini in brodo per tutti! Assaggia, assaggia!", en: "So, tortellini in broth for everyone! Try it, try it!" },
          { speaker: "you", it: "Buonissimo, signora! È il migliore che abbia mai mangiato.", en: "So good, ma'am! It's the best I've ever had." },
          { speaker: "marco", it: "Attento, se dici così ti farà venire ogni domenica!", en: "Careful, if you say that she'll make you come every Sunday!" },
          { speaker: "elena", it: "Infatti, sarebbe fantastico. Vero, amore?", en: "Actually, that would be great. Right, love?" },
          { speaker: "nonna_rosa", it: "E chi si lamenta? A casa mia c'è sempre posto.", en: "And who's complaining? At my house there's always a place at the table." }
        ],
        exercises: [
          {
            id: "sb2_ex1", type: "multiple_choice",
            prompt: "Complimenting the cook's food — how enthusiastic should you be?",
            options: [
              { text: "Very — genuine, warm compliments ('Buonissimo!') are expected and appreciated, especially to a grandmother.", correct: true },
              { text: "Reserved — Italians consider strong compliments impolite.", correct: false },
              { text: "It doesn't matter, food isn't discussed at the table.", correct: false }
            ]
          },
          {
            id: "sb2_ex2", type: "word_order",
            prompt: "Build a compliment: 'It's the best I've ever eaten.' (È il migliore che abbia mai mangiato)",
            words: ["che abbia", "il migliore", "mangiato", "mai", "È"],
            correctOrder: ["È", "il migliore", "che abbia", "mai", "mangiato"]
          },
          {
            id: "sb2_ex3", type: "dictation",
            prompt: "Listen and type what Nonna Rosa says.",
            audioText: "Assaggia, assaggia!",
            acceptedAnswers: ["Assaggia, assaggia", "assaggia assaggia"],
            translation: "Try it, try it! (from 'assaggiare', to taste/sample)"
          }
        ]
      },
      {
        id: "story_bologna_3", title: "Chapter 3: Family Stories & Dessert",
        dialogue: [
          { speaker: "nonna_rosa", it: "Quando ero giovane, si mangiava tutti insieme ogni giorno, non solo la domenica.", en: "When I was young, we all ate together every day, not just on Sundays." },
          { speaker: "elena", it: "Nonna, raccontagli la storia di quando hai conosciuto il nonno.", en: "Grandma, tell them the story of when you met grandpa." },
          { speaker: "nonna_rosa", it: "Ah, quella storia! Vabbè, ve la racconto ancora una volta...", en: "Ah, that story! Alright, I'll tell it to you one more time..." },
          { speaker: "marco", it: "Solo per la millesima volta, dai!", en: "Only for the thousandth time, come on!" },
          { speaker: "you", it: "Mi piacerebbe tanto sentirla, signora.", en: "I would love to hear it, ma'am." }
        ],
        exercises: [
          {
            id: "sb3_ex1", type: "multiple_choice",
            prompt: "'Si mangiava tutti insieme ogni giorno' uses which tense, and why?",
            options: [
              { text: "Imperfetto — describing a repeated past habit.", correct: true },
              { text: "Present tense — describing today.", correct: false },
              { text: "Future tense — describing tomorrow.", correct: false }
            ],
            explanation: "Nonna is describing how things used to be, repeatedly, in the past — exactly the imperfetto's job."
          },
          {
            id: "sb3_ex2", type: "translation", targetLang: "it",
            prompt: "Translate: 'I would love to hear it.'",
            sourceText: "I would love to hear it.",
            acceptedAnswers: ["Mi piacerebbe sentirla", "Mi piacerebbe tanto sentirla"]
          },
          {
            id: "sb3_ex3", type: "multiple_choice",
            prompt: "Marco says 'Solo per la millesima volta, dai!' — what's happening here?",
            options: [
              { text: "Affectionate teasing about a story told many times before.", correct: true },
              { text: "A genuine complaint meant to stop his grandmother.", correct: false },
              { text: "A question about numbers.", correct: false }
            ],
            explanation: "'Dai!' plus exaggeration ('millesima volta' — the thousandth time) is classic warm family teasing, not real annoyance."
          }
        ]
      }
    ]
  },
  {
    id: "story_sicily",
    title: "Un Matrimonio in Sicilia",
    setting: "Your cousin Carmela is getting married in a small town outside Palermo, and the whole extended family — including relatives you've never met — has gathered for the weekend.",
    characters: [
      { id: "nonna_concetta", name: "Nonna Concetta", role: "The family matriarch, Carmela's grandmother", color: "var(--color-limoncello-dark)" },
      { id: "carmela", name: "Carmela", role: "The bride, your cousin", color: "var(--color-fig)" },
      { id: "salvo", name: "Salvo", role: "Carmela's brother, organizing everything", color: "var(--color-olive-dark)" },
      { id: "you", name: "You", role: "The learner", color: "var(--color-adriatic)" }
    ],
    chapters: [
      {
        id: "story_sicily_1", title: "Chapter 1: Arriving for the Wedding",
        culturalId: "c_formality",
        dialogue: [
          { speaker: "salvo", it: "Finalmente sei arrivato! Il matrimonio è dopodomani, lo sai?", en: "You finally made it! The wedding is the day after tomorrow, you know?" },
          { speaker: "you", it: "Lo so, non vedo l'ora! Come sta Carmela?", en: "I know, I can't wait! How's Carmela doing?" },
          { speaker: "salvo", it: "Un po' emozionata, ma felicissima.", en: "A little nervous/excited, but really happy." },
          { speaker: "nonna_concetta", it: "Ma guarda chi si vede! Vieni qui, dammi un bacio.", en: "Well look who it is! Come here, give me a kiss." },
          { speaker: "you", it: "Nonna Concetta! Che piacere rivederla.", en: "Nonna Concetta! What a pleasure to see you again." }
        ],
        exercises: [
          {
            id: "ss1_ex1", type: "multiple_choice",
            prompt: "Salvo says Carmela is 'un po' emozionata'. What does that mean here?",
            options: [
              { text: "A little nervous/excited about the wedding — not 'emotional' in the English sense.", correct: true },
              { text: "Sad about the wedding.", correct: false },
              { text: "Angry at someone.", correct: false }
            ],
            explanation: "This is the false-friend 'emozionato' in action — nervous excitement, the natural feeling before a wedding."
          },
          {
            id: "ss1_ex2", type: "fill_blank",
            prompt: "Complete your greeting to Nonna Concetta, an elder relative you address formally at first: 'Che piacere ___!' (to see you again)",
            template: "Che piacere ___!",
            wordBank: ["rivederla", "rivederti", "conoscerla"],
            accepted: ["rivederla"],
            explanation: "'RivederLa' uses the formal 'Lei' object form — appropriate for an elder relative, at least until she invites more familiarity."
          },
          {
            id: "ss1_ex3", type: "multiple_choice", audioText: "Ma guarda chi si vede! Vieni qui, dammi un bacio.",
            prompt: "Listen to Nonna Concetta's line. What is she doing?",
            options: [
              { text: "Warmly greeting you and asking for a hug/kiss hello.", correct: true },
              { text: "Asking you to leave.", correct: false },
              { text: "Asking about the weather.", correct: false }
            ],
            explanation: "'Dammi un bacio' (give me a kiss) is a completely normal, warm greeting between family in Italy — a kiss on each cheek is standard, not overly intimate."
          }
        ]
      },
      {
        id: "story_sicily_2", title: "Chapter 2: The Ceremony and the Toasts",
        culturalId: "c_formality",
        dialogue: [
          { speaker: "nonna_concetta", it: "Guarda gli sposi, che bella coppia! Sono così commossa.", en: "Look at the bride and groom, what a beautiful couple! I'm so moved." },
          { speaker: "salvo", it: "Allora, facciamo un brindisi? Tutti con il bicchiere in mano!", en: "So, shall we make a toast? Everyone with a glass in hand!" },
          { speaker: "you", it: "Auguri a entrambi! Siete bellissimi insieme.", en: "Best wishes to you both! You're beautiful together." },
          { speaker: "carmela", it: "Grazie a tutti per essere venuti, significa tantissimo per noi.", en: "Thank you all for coming, it means so much to us." },
          { speaker: "salvo", it: "E ora si balla! Cin cin a tutti!", en: "And now let's dance! Cheers to everyone!" }
        ],
        exercises: [
          {
            id: "ss2_ex1", type: "multiple_choice",
            prompt: "Salvo says 'facciamo un brindisi'. What is about to happen?",
            options: [
              { text: "Everyone will raise a glass for a toast.", correct: true },
              { text: "Everyone will sit down to eat.", correct: false },
              { text: "The ceremony is ending.", correct: false }
            ]
          },
          {
            id: "ss2_ex2", type: "word_order",
            prompt: "Build a toast: 'Best wishes to you both!'",
            words: ["a entrambi", "Auguri"],
            correctOrder: ["Auguri", "a entrambi"]
          },
          {
            id: "ss2_ex3", type: "translation", targetLang: "it",
            prompt: "Translate: 'I'm so moved, what a beautiful ceremony.'",
            sourceText: "I'm so moved, what a beautiful ceremony.",
            acceptedAnswers: ["Sono così commosso, che bella cerimonia", "Sono così commossa, che bella cerimonia"]
          }
        ]
      },
      {
        id: "story_sicily_3", title: "Chapter 3: The Morning After",
        dialogue: [
          { speaker: "nonna_concetta", it: "Che serata, eh? Non ballavo così da anni!", en: "What an evening, huh? I hadn't danced like that in years!" },
          { speaker: "you", it: "È stato tutto bellissimo. Mi mancherà questo posto.", en: "It was all so beautiful. I'm going to miss this place." },
          { speaker: "salvo", it: "Allora torna presto! La porta è sempre aperta.", en: "Then come back soon! The door is always open." },
          { speaker: "carmela", it: "Grazie di cuore per essere venuto da così lontano.", en: "Thank you from the heart for coming from so far away." },
          { speaker: "you", it: "Non me lo sarei perso per niente al mondo.", en: "I wouldn't have missed it for anything in the world." }
        ],
        exercises: [
          {
            id: "ss3_ex1", type: "multiple_choice",
            prompt: "'La porta è sempre aperta' (the door is always open) is Salvo's way of:",
            options: [
              { text: "Warmly inviting you to come back anytime — a common Italian expression of family hospitality.", correct: true },
              { text: "Literally saying they forgot to lock the door.", correct: false },
              { text: "Complaining about the heat.", correct: false }
            ]
          },
          {
            id: "ss3_ex2", type: "fill_blank",
            prompt: "Complete: 'Mi ___ questo posto.' (I'll miss this place)",
            template: "Mi ___ questo posto.",
            wordBank: ["mancherà", "piace", "serve"],
            accepted: ["mancherà"],
            explanation: "Future tense of 'mancare' — the same backwards-subject pattern as 'mi manca', just projected into the future: the place will be missed by me."
          },
          {
            id: "ss3_ex3", type: "translation", targetLang: "it",
            prompt: "Translate: 'I wouldn't have missed it for anything in the world.'",
            sourceText: "I wouldn't have missed it for anything in the world.",
            acceptedAnswers: ["Non me lo sarei perso per niente al mondo"]
          }
        ]
      }
    ]
  }
];
