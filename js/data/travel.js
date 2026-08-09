/* Travel Mode: Italy Travel content. Rome is fully fleshed; other cities carry
 * real, specific, non-stereotyped content at lighter depth. */
window.DATA = window.DATA || {};
window.DATA.travel = {
  cities: [
    { id: "rome", name: "Rome", region: "Lazio", gradient: "linear-gradient(135deg,#C1592B,#9A431E)",
      teaser: "Ancient ruins, fast talkers, and a transit system worth understanding before you land.",
      sections: [
        {
          id: "travel_rome_transport", title: "Getting Around", icon: "🚇",
          phrases: [
            { it: "Un biglietto per il centro, per favore.", en: "One ticket to the center, please." },
            { it: "Questo autobus va a...?", en: "Does this bus go to...?" },
            { it: "Devo convalidare il biglietto?", en: "Do I need to validate the ticket?", note: "Yes, almost always, at the small machines on board or at the platform — an unvalidated ticket can mean a fine even if you paid." },
            { it: "A che fermata devo scendere?", en: "Which stop do I need to get off at?" }
          ],
          exercises: [
            { id: "trt_ex1", type: "multiple_choice", prompt: "Rome's metro requires you to validate paper tickets. What happens if you don't?",
              options: [{ text: "You could be fined even though you paid.", correct: true }, { text: "Nothing, it's optional.", correct: false }, { text: "The ticket refunds automatically.", correct: false }] },
            ExerciseFactory.mcqFor("v_dieci", "it_to_en"),
            { id: "trt_ex2", type: "word_order", prompt: "Build: 'One ticket to the center, please.'",
              words: ["per favore", "per il centro", "Un biglietto"], correctOrder: ["Un biglietto", "per il centro", "per favore"] },
            { id: "trt_ex3", type: "open_response",
              prompt: "You're on a bus in Rome and unsure if it goes near the Colosseum. Ask the driver, and ask which stop to get off at.",
              hint: "Questo autobus va... / a che fermata devo scendere?",
              checklist: [
                { label: "Asked if the bus goes somewhere", accepted: ["autobus va", "va a", "questo autobus"] },
                { label: "Asked which stop to get off at", accepted: ["fermata", "scendere"] }
              ] }
          ]
        },
        {
          id: "travel_rome_cafe", title: "Roman Bars & Trattorie", icon: "🍕",
          phrases: [
            { it: "Un supplì e una birra, grazie.", en: "A fried rice ball and a beer, please.", note: "Supplì — a Roman street food staple." },
            { it: "Siamo a posto così, grazie.", en: "We're all set, thanks.", note: "Useful to end an ordering exchange politely." },
            { it: "Daje!", en: "Come on! / Let's go!", note: "Distinctly Roman — you'll hear it constantly." }
          ],
          exercises: [
            { id: "trc_ex1", type: "multiple_choice", prompt: "'Daje!' is most associated with which city?",
              options: [{ text: "Rome", correct: true }, { text: "Venice", correct: false }, { text: "Florence", correct: false }],
              explanation: "'Daje' is a distinctly Roman way of saying 'come on!' — recognizing it (without needing to use it yourself right away) helps you follow local conversation." },
            ExerciseFactory.mcqFor("v_delizioso", "it_to_en"),
            { id: "trc_ex2", type: "multiple_choice", prompt: "You've finished ordering and don't need anything else. You say:",
              options: [{ text: "Siamo a posto così, grazie.", correct: true }, { text: "Dov'è la stazione?", correct: false }, { text: "Sono le otto.", correct: false }] }
          ]
        },
        {
          id: "travel_rome_museum", title: "Museums & Sites", icon: "🏛️",
          phrases: [
            { it: "Un biglietto intero e uno ridotto, per favore.", en: "One full-price and one reduced ticket, please." },
            { it: "C'è la fila per i biglietti?", en: "Is there a line for tickets?" },
            { it: "A che ora chiude?", en: "What time does it close?" }
          ],
          exercises: [
            ExerciseFactory.mcqFor("v_quanto_costa", "it_to_en"),
            { id: "trm_ex1", type: "fill_blank", prompt: "Ask what time a site closes:",
              template: "A che ora ___?", wordBank: ["chiude", "costa", "parte"], accepted: ["chiude"] },
            { id: "trm_ex2", type: "open_response",
              prompt: "At the Colosseum ticket counter, ask for one full-price and one reduced ticket, and ask if there's a line.",
              hint: "un biglietto intero / uno ridotto / c'è la fila?",
              checklist: [
                { label: "Asked for a full-price ticket", accepted: ["biglietto intero", "intero"] },
                { label: "Asked for a reduced ticket", accepted: ["ridotto"] },
                { label: "Asked about a line/queue", accepted: ["fila"] }
              ] }
          ]
        }
      ]
    },
    { id: "florence", name: "Florence", region: "Toscana", gradient: "linear-gradient(135deg,#6B3A4F,#4a2837)",
      teaser: "Renaissance art, leather workshops, and Tuscan Italian's soft 'c' sounds.",
      sections: [
        { id: "culture_florence", title: "Art, Markets & Directions", icon: "🎨",
          phrases: [
            { it: "Dov'è la Galleria degli Uffizi?", en: "Where is the Uffizi Gallery?" },
            { it: "Si può prenotare online?", en: "Can you book online?" },
            { it: "Quanto viene questa borsa in pelle?", en: "How much is this leather bag?" }
          ],
          exercises: [
            ExerciseFactory.mcqFor("v_quanto_costa", "en_to_it"),
            { id: "flo_ex1", type: "multiple_choice", prompt: "Tuscan speech is known for a distinctive feature. Which is it?",
              options: [{ text: "Softening hard 'c' sounds (the 'gorgia toscana').", correct: true }, { text: "Dropping all final vowels.", correct: false }, { text: "Speaking unusually fast.", correct: false }] }
          ]
        },
        { id: "culture_florence_dining", title: "Trattorie & the Mercato Centrale", icon: "🥩",
          phrases: [
            { it: "Vorrei una bistecca alla fiorentina.", en: "I'd like a Florentine steak.", note: "A thick T-bone, traditionally served very rare — asking for it well-done can raise eyebrows." },
            { it: "Quanto pesa questa bistecca?", en: "How much does this steak weigh?", note: "Florentine steak is often priced and served by weight, shared between two or more people." },
            { it: "C'è posto al banco del mercato?", en: "Is there room at the market counter?" }
          ],
          exercises: [
            { id: "flod_ex1", type: "multiple_choice", prompt: "Bistecca alla fiorentina is traditionally served:",
              options: [{ text: "Very rare — ordering it well-done is unusual.", correct: true }, { text: "Well-done, always.", correct: false }, { text: "Cold, as an appetizer.", correct: false }] },
            ExerciseFactory.mcqFor("v_vorrei", "en_to_it"),
            { id: "flod_ex2", type: "word_order", prompt: "Build: 'I'd like a Florentine steak.'",
              words: ["alla fiorentina", "una bistecca", "Vorrei"], correctOrder: ["Vorrei", "una bistecca", "alla fiorentina"] }
          ]
        },
        { id: "culture_florence_practical", title: "Day Trips & Narrow Streets", icon: "🗺️",
          phrases: [
            { it: "Da qui, quanto ci vuole per Pisa?", en: "From here, how long does it take to get to Pisa?" },
            { it: "Scusi, questa via porta al Ponte Vecchio?", en: "Excuse me, does this street lead to the Ponte Vecchio?" },
            { it: "È tutto a piedi da qui?", en: "Is it all walkable from here?" }
          ],
          exercises: [
            ExerciseFactory.mcqFor("v_dritto", "it_to_en"),
            { id: "flop_ex1", type: "multiple_choice", prompt: "You want to know if a street leads somewhere. You ask:",
              options: [{ text: "Questa via porta a...?", correct: true }, { text: "Che ore sono?", correct: false }, { text: "Mi piace molto.", correct: false }] },
            { id: "flop_ex2", type: "open_response",
              prompt: "Ask a local how long it takes to get to Pisa from Florence, and whether the historic center is walkable.",
              hint: "Quanto ci vuole per...? / È tutto a piedi?",
              checklist: [
                { label: "Asked how long it takes", accepted: ["quanto ci vuole", "quanto tempo"] },
                { label: "Asked if it's walkable", accepted: ["a piedi"] }
              ] }
          ]
        }
      ]
    },
    { id: "naples", name: "Naples", region: "Campania", gradient: "linear-gradient(135deg,#2E5C6E,#1F4351)",
      teaser: "The birthplace of pizza, dense street life, and a dialect with its own identity.",
      sections: [
        { id: "culture_naples", title: "Street Food & Local Flavor", icon: "🍕",
          phrases: [
            { it: "Una pizza margherita e basta.", en: "Just a margherita pizza, that's it." },
            { it: "Guaglione!", en: "Kid! / Young man!", note: "Neapolitan dialect word, not standard Italian — you'll hear it often in Naples." }
          ],
          exercises: [
            { id: "nap_ex1", type: "multiple_choice", prompt: "'Guaglione' is:",
              options: [{ text: "A Neapolitan dialect word for a young man/kid.", correct: true }, { text: "Standard Italian for 'waiter'.", correct: false }, { text: "A type of pasta.", correct: false }] }
          ]
        },
        { id: "culture_naples_transport", title: "Circumvesuviana & the Funicular", icon: "🚋",
          phrases: [
            { it: "Questo treno va a Pompei?", en: "Does this train go to Pompeii?", note: "The Circumvesuviana line connects Naples to Pompeii, Herculaneum, and Sorrento." },
            { it: "Dov'è la stazione della funicolare?", en: "Where's the funicular station?" },
            { it: "Attento al portafoglio!", en: "Watch your wallet!", note: "Common friendly advice about crowded platforms — said with humor, not alarm." }
          ],
          exercises: [
            { id: "napt_ex1", type: "multiple_choice", prompt: "The Circumvesuviana train connects Naples to:",
              options: [{ text: "Pompeii, Herculaneum, and Sorrento.", correct: true }, { text: "Only downtown Naples.", correct: false }, { text: "Rome.", correct: false }] },
            ExerciseFactory.mcqFor("v_fermata", "it_to_en"),
            { id: "napt_ex2", type: "word_order", prompt: "Build: 'Does this train go to Pompeii?'",
              words: ["a Pompei", "va", "Questo treno"], correctOrder: ["Questo treno", "va", "a Pompei"] }
          ]
        },
        { id: "culture_naples_practical", title: "Navigating the Energy of Naples", icon: "⚡",
          phrases: [
            { it: "Quanto viene, alla fine?", en: "How much does it come to, in the end?", note: "Useful in markets where prices can be a little flexible." },
            { it: "Mi scusi, non sono di qui.", en: "Excuse me, I'm not from around here." },
            { it: "Tutto a posto, grazie mille!", en: "Everything's fine, thanks so much!" }
          ],
          exercises: [
            { id: "napp_ex1", type: "multiple_choice", prompt: "Naples street life is often described as intense and fast-moving. The best mindset for a visitor is:",
              options: [{ text: "Stay alert and friendly — most interactions are warm even if the pace feels chaotic.", correct: true }, { text: "Avoid speaking to anyone.", correct: false }, { text: "Naples has no distinct character worth noting.", correct: false }] },
            ExerciseFactory.mcqFor("v_quanto_costa", "it_to_en"),
            { id: "napp_ex2", type: "open_response",
              prompt: "You're at a busy street market stall in Naples. Ask the final price and thank the vendor warmly.",
              hint: "Quanto viene, alla fine? / Grazie mille!",
              checklist: [
                { label: "Asked for the final price", accepted: ["quanto viene", "quanto costa"] },
                { label: "Thanked them", accepted: ["grazie"] }
              ] }
          ]
        }
      ]
    },
    { id: "venice", name: "Venice", region: "Veneto", gradient: "linear-gradient(135deg,#2E5C6E,#12384A)",
      teaser: "A city with no cars — vaporetti (water buses) replace buses entirely.",
      sections: [
        { id: "culture_venice", title: "Getting Around by Water", icon: "🚤",
          phrases: [
            { it: "A che ora parte il prossimo vaporetto?", en: "What time does the next water bus leave?" },
            { it: "Questo vaporetto va a San Marco?", en: "Does this water bus go to San Marco?" }
          ],
          exercises: [
            { id: "ven_ex1", type: "multiple_choice", prompt: "'Ciao' actually originated from which region's dialect?",
              options: [{ text: "Venetian ('s-ciao vostro' — I am your servant)", correct: true }, { text: "Sicilian", correct: false }, { text: "Roman", correct: false }] }
          ]
        },
        { id: "culture_venice_dining", title: "Cicchetti & Bacari", icon: "🍷",
          phrases: [
            { it: "Due cicchetti e un'ombra, per favore.", en: "Two small snacks and a glass of wine, please.", note: "'Cicchetti' are Venice's version of tapas; 'un'ombra' is local slang for a small glass of wine." },
            { it: "Cosa consiglia stasera?", en: "What do you recommend tonight?" },
            { it: "Si mangia in piedi qui?", en: "Do people eat standing here?", note: "Very common at a bacaro (a Venetian wine bar) — no need to sit down for a quick bite." }
          ],
          exercises: [
            { id: "vend_ex1", type: "multiple_choice", prompt: "'Un'ombra' in a Venetian bar refers to:",
              options: [{ text: "A small glass of wine.", correct: true }, { text: "A shady table outside.", correct: false }, { text: "A type of pasta.", correct: false }] },
            ExerciseFactory.mcqFor("v_consiglia", "it_to_en"),
            { id: "vend_ex2", type: "word_order", prompt: "Build: 'Two small snacks and a glass of wine, please.'",
              words: ["e un'ombra", "per favore", "Due cicchetti"], correctOrder: ["Due cicchetti", "e un'ombra", "per favore"] }
          ]
        },
        { id: "culture_venice_practical", title: "Calli, Campi, and Getting Lost on Purpose", icon: "🧭",
          phrases: [
            { it: "Mi sono perso tra le calli.", en: "I got lost among the little streets.", note: "'Calle' is the Venetian word for a narrow street — getting lost is basically a rite of passage here." },
            { it: "C'è una tassa di soggiorno?", en: "Is there a tourist tax?", note: "Many Venice accommodations, and sometimes day visits, include a small city tax." },
            { it: "Il campo è aperto la sera?", en: "Is the square open in the evening?", note: "In Venice, 'campo' (not 'piazza') is used for most squares." }
          ],
          exercises: [
            { id: "venp_ex1", type: "multiple_choice", prompt: "In Venice, a small square is usually called:",
              options: [{ text: "un campo", correct: true }, { text: "una piazza (never used)", correct: false }, { text: "un vicolo", correct: false }],
              explanation: "Venice keeps its own local vocabulary for city geography — 'campo' instead of the more common Italian 'piazza', and 'calle' instead of 'via'." },
            ExerciseFactory.mcqFor("v_mi_sono_perso", "it_to_en"),
            { id: "venp_ex2", type: "open_response",
              prompt: "You're wandering Venice and got turned around. Tell someone you're lost and ask if there's a tourist tax at your hotel.",
              hint: "Mi sono perso... / C'è una tassa di soggiorno?",
              checklist: [
                { label: "Said you're lost", accepted: ["mi sono perso", "mi sono persa"] },
                { label: "Asked about the tourist tax", accepted: ["tassa di soggiorno", "tassa"] }
              ] }
          ]
        }
      ]
    },
    { id: "sicily", name: "Sicily", region: "Sicilia", gradient: "linear-gradient(135deg,#E8B923,#B8930F)",
      teaser: "Layered history — Greek, Arab, Norman, Spanish — and its own linguistic identity.",
      sections: [
        { id: "culture_sicily", title: "A Different Rhythm", icon: "🍋",
          phrases: [
            { it: "Cca semu.", en: "Here we are (Sicilian dialect; standard Italian: 'Siamo qui').", note: "Sicilian has its own grammar, not just an accent — this is a taste, not something to master immediately." }
          ],
          exercises: [
            { id: "sic_ex1", type: "multiple_choice", prompt: "Sicilian is best described as:",
              options: [{ text: "A distinct regional language with its own grammar, not just accented Italian.", correct: true }, { text: "Identical to standard Italian.", correct: false }, { text: "A made-up stereotype.", correct: false }] }
          ]
        },
        { id: "culture_sicily_food", title: "Arancini, Cannoli, and Street Food", icon: "🍊",
          phrases: [
            { it: "Un arancino al ragù, per favore.", en: "One ragù-filled rice ball, please.", note: "In much of Sicily it's 'arancino' (masculine); in the Palermo area you may hear 'arancina' (feminine) — both are correct, regionally." },
            { it: "Un cannolo appena fritto, se possibile.", en: "A freshly-fried cannolo, if possible.", note: "The best cannoli are filled to order so the shell stays crisp." },
            { it: "Questo pesce è fresco di oggi?", en: "Is this fish fresh from today?" }
          ],
          exercises: [
            { id: "sicf_ex1", type: "multiple_choice", prompt: "Both 'arancino' and 'arancina' are correct — the difference is:",
              options: [{ text: "Regional variation within Sicily itself, not a mistake.", correct: true }, { text: "'Arancina' is simply wrong.", correct: false }, { text: "They refer to two completely different foods.", correct: false }] },
            ExerciseFactory.mcqFor("v_delizioso", "it_to_en"),
            { id: "sicf_ex2", type: "word_order", prompt: "Build: 'One ragù-filled rice ball, please.'",
              words: ["per favore", "al ragù", "Un arancino"], correctOrder: ["Un arancino", "al ragù", "per favore"] }
          ]
        },
        { id: "culture_sicily_practical", title: "Getting Around the Island", icon: "🚌",
          phrases: [
            { it: "Conviene noleggiare una macchina?", en: "Is it worth renting a car?", note: "Sicily's train network is limited outside major cities — buses (pullman) and cars cover much more ground." },
            { it: "Il pullman per Taormina parte da qui?", en: "Does the bus to Taormina leave from here?" },
            { it: "Quanto dura il viaggio in traghetto?", en: "How long does the ferry ride take?", note: "Relevant for reaching the Aeolian Islands or crossing to/from the mainland." }
          ],
          exercises: [
            { id: "sicp_ex1", type: "multiple_choice", prompt: "Getting around Sicily beyond the main cities usually means relying on:",
              options: [{ text: "Buses (pullman) or a rental car, since trains are limited.", correct: true }, { text: "An extensive subway system.", correct: false }, { text: "Trains only — buses don't exist.", correct: false }] },
            ExerciseFactory.mcqFor("v_biglietto", "it_to_en"),
            { id: "sicp_ex2", type: "open_response",
              prompt: "Ask whether it's worth renting a car, and how long the ferry ride to the islands takes.",
              hint: "Conviene noleggiare una macchina? / Quanto dura il viaggio in traghetto?",
              checklist: [
                { label: "Asked about renting a car", accepted: ["noleggiare", "macchina"] },
                { label: "Asked how long the ferry takes", accepted: ["quanto dura", "traghetto"] }
              ] }
          ]
        }
      ]
    }
  ]
};
