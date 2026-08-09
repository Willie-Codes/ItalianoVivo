/* Real-World Scenario Library.
 * Each scenario walks from guided (multiple choice, hints) to unguided
 * (open construction, evaluated against a deterministic checklist).
 */
window.DATA = window.DATA || {};
window.DATA.scenarios = [
  {
    id: "scn_cafe", title: "At the Bar", icon: "☕", situation: "You walk into a bar for your morning coffee.",
    steps: [
      { type: "multiple_choice", prompt: "The barista says 'Buongiorno, cosa prende?' You respond:",
        options: [{ text: "Un caffè, grazie.", correct: true }, { text: "Sono io.", correct: false }, { text: "Ciao ciao!", correct: false }] },
      { type: "multiple_choice", prompt: "You also want a croissant. You add:",
        options: [{ text: "E un cornetto, per favore.", correct: true }, { text: "E un tavolo per due.", correct: false }, { text: "Il conto, grazie.", correct: false }] },
      { type: "open_response",
        prompt: "Now handle it yourself: order an espresso and a croissant, and ask where the bathroom is.",
        hint: "You'll want: vorrei / un caffè / un cornetto / dov'è il bagno",
        checklist: [
          { label: "Ordered a coffee", accepted: ["un caffè", "caffè"] },
          { label: "Ordered a croissant", accepted: ["un cornetto", "cornetto"] },
          { label: "Used a polite request word", accepted: ["vorrei", "per favore", "posso avere"] },
          { label: "Asked where the bathroom is", accepted: ["dov'è il bagno", "dove il bagno", "il bagno"] }
        ] }
    ]
  },
  {
    id: "scn_restaurant_full", title: "Full Restaurant Experience", icon: "🍽️", situation: "You're at a restaurant for dinner — no hints from here.",
    steps: [
      { type: "multiple_choice", prompt: "You arrive and need a table for two. What do you say?",
        options: [{ text: "Un tavolo per due, per favore.", correct: true }, { text: "Due caffè, grazie.", correct: false }, { text: "Cosa desidera?", correct: false }] },
      { type: "multiple_choice", prompt: "The waiter asks 'Avete prenotato?' (Did you reserve?) You didn't. You say:",
        options: [{ text: "No, non abbiamo prenotato.", correct: true }, { text: "Sì, sono le otto.", correct: false }, { text: "Vorrei il conto.", correct: false }] },
      { type: "open_response",
        prompt: "You are at a restaurant. Order a meal, ask about today's special, and request the bill at the end.",
        hint: "Try: Vorrei... / Cosa c'è nel menù del giorno? / Il conto, per favore.",
        checklist: [
          { label: "Ordered something using a polite structure", accepted: ["vorrei", "per me", "prendo"] },
          { label: "Asked about the daily special", accepted: ["menù del giorno", "piatto del giorno", "specialità"] },
          { label: "Requested the bill", accepted: ["il conto"] }
        ] }
    ]
  },
  {
    id: "scn_train", title: "Train Station", icon: "🚆", situation: "You need to catch a train and something's not straightforward.",
    steps: [
      { type: "multiple_choice", prompt: "You need to know which platform. You ask the attendant:",
        options: [{ text: "Scusi, da quale binario parte il treno per Firenze?", correct: true }, { text: "Quanto costa il biglietto?", correct: false }, { text: "Dov'è il ristorante?", correct: false }] },
      { type: "multiple_choice", prompt: "The announcement says the train is running 'in ritardo'. What's happening?",
        options: [{ text: "The train is delayed.", correct: true }, { text: "The train is cancelled.", correct: false }, { text: "The train has left already.", correct: false }] },
      { type: "open_response",
        prompt: "Ask which platform your train to Milan leaves from, and ask how long the delay is.",
        hint: "da quale binario... / di quanto è il ritardo?",
        checklist: [
          { label: "Asked which platform", accepted: ["quale binario", "che binario", "binario"] },
          { label: "Mentioned the destination", accepted: ["milano"] },
          { label: "Asked about the delay", accepted: ["ritardo"] }
        ] }
    ]
  },
  {
    id: "scn_hotel", title: "Hotel Check-In", icon: "🏨", situation: "You've just arrived at your hotel.",
    steps: [
      { type: "multiple_choice", prompt: "At the front desk, you say:",
        options: [{ text: "Buonasera, ho una prenotazione a nome...", correct: true }, { text: "Vorrei un caffè.", correct: false }, { text: "Dov'è la stazione?", correct: false }] },
      { type: "multiple_choice", prompt: "There's no hot water in your room. You say:",
        options: [{ text: "Scusi, non c'è acqua calda in camera.", correct: true }, { text: "Il conto, per favore.", correct: false }, { text: "Sono le otto.", correct: false }] },
      { type: "open_response",
        prompt: "Check in, mention your reservation, and ask what time breakfast is served.",
        hint: "ho una prenotazione / a che ora è la colazione?",
        checklist: [
          { label: "Mentioned a reservation", accepted: ["prenotazione"] },
          { label: "Asked about breakfast time", accepted: ["colazione"] },
          { label: "Used a greeting", accepted: ["buonasera", "buongiorno"] }
        ] }
    ]
  },
  {
    id: "scn_shopping", title: "Shopping", icon: "🛍️", situation: "You're trying on clothes in a shop.",
    steps: [
      { type: "multiple_choice", prompt: "You want to try something on. You ask:",
        options: [{ text: "Posso provarlo?", correct: true }, { text: "Quanti anni ha?", correct: false }, { text: "Dov'è il bagno?", correct: false }] },
      { type: "multiple_choice", prompt: "It doesn't fit. You need a different size:",
        options: [{ text: "Ha una taglia più grande?", correct: true }, { text: "Ha un colore diverso?", correct: false }, { text: "Quanto costa il biglietto?", correct: false }] },
      { type: "open_response",
        prompt: "Ask to try on a jacket in a bigger size and ask about the price.",
        hint: "Posso provare... / una taglia più grande / quanto costa?",
        checklist: [
          { label: "Asked to try something on", accepted: ["posso provare", "provarlo", "provarla"] },
          { label: "Asked for a different size", accepted: ["taglia"] },
          { label: "Asked the price", accepted: ["quanto costa", "quanto viene"] }
        ] }
    ]
  },
  {
    id: "scn_meeting", title: "Meeting Someone New", icon: "🤝", situation: "You're at a friend's party and meet someone new.",
    steps: [
      { type: "multiple_choice", prompt: "You introduce yourself:",
        options: [{ text: "Ciao, mi chiamo...", correct: true }, { text: "Il conto, per favore.", correct: false }, { text: "Dov'è il bagno?", correct: false }] },
      { type: "multiple_choice", prompt: "They ask 'Che lavoro fai?' You:",
        options: [{ text: "Answer with your job.", correct: true }, { text: "Ask for the bill.", correct: false }, { text: "Ask their age.", correct: false }] },
      { type: "open_response",
        prompt: "Introduce yourself, say where you're from, and ask what they do for work.",
        hint: "Mi chiamo... / Sono di... / Che lavoro fai?",
        checklist: [
          { label: "Gave your name", accepted: ["mi chiamo", "sono"] },
          { label: "Said where you're from", accepted: ["sono di", "vengo da"] },
          { label: "Asked about their job", accepted: ["che lavoro fai", "cosa fai", "lavoro"] }
        ] }
    ]
  }
];
