/* Units — group lessons into a structured curriculum path. */
window.DATA = window.DATA || {};
window.DATA.units = [
  { id: "u1_greetings", level: 1, title: "First Words", icon: "👋", lessonIds: ["l1_greetings_1", "l1_greetings_2", "l1_greetings_3"] },
  { id: "u1_numbers", level: 1, title: "Numbers for Real Life", icon: "🔢", lessonIds: ["l1_numbers_1"] },
  { id: "u1_family", level: 1, title: "Family", icon: "👨‍👩‍👧", lessonIds: ["l1_family_1", "l1_family_2", "l1_family_3"] },
  { id: "u1_food", level: 1, title: "Food & Essentials", icon: "🍝", lessonIds: ["l1_food_1"] },
  { id: "u1_questions", level: 1, title: "Asking for What You Need", icon: "❓", lessonIds: ["l1_questions_1"] },
  { id: "u2_cafe", level: 2, title: "The Italian Bar", icon: "☕", lessonIds: ["l2_cafe_1", "l2_cafe_2"] },
  { id: "u2_restaurant", level: 2, title: "At the Restaurant", icon: "🍽️", lessonIds: ["l2_restaurant_1", "l2_restaurant_2"] },
  { id: "u2_shopping", level: 2, title: "Shopping", icon: "🛍️", lessonIds: ["l2_shopping_1"] },
  { id: "u2_directions", level: 2, title: "Directions", icon: "🧭", lessonIds: ["l2_directions_1"] },
  { id: "u2_transportation", level: 2, title: "Transportation", icon: "🚆", lessonIds: ["l2_transportation_1"] },
  { id: "u2_hotel", level: 2, title: "Hotel", icon: "🏨", lessonIds: ["l2_hotel_1"] },
  { id: "u2_daily_routine", level: 2, title: "Daily Routine", icon: "🕗", lessonIds: ["l2_daily_routine_1"] },
  { id: "u2_time", level: 2, title: "Time & Dates", icon: "📅", lessonIds: ["l2_time_1"] },
  { id: "u2_weather", level: 2, title: "Weather", icon: "🌦️", lessonIds: ["l2_weather_1"] },
  { id: "u3_fillers", level: 3, title: "How Italians Actually Talk", icon: "💬", lessonIds: ["l3_fillers_1"] },
  { id: "u3_opinions", level: 3, title: "Opinions & Preferences", icon: "🤔", lessonIds: ["l3_opinions_1"] },
  { id: "u3_invitations", level: 3, title: "Invitations & Plans", icon: "📆", lessonIds: ["l3_invitations_1"] },
  { id: "u3_story", level: 3, title: "Telling a Simple Story", icon: "📖", lessonIds: ["l3_story_1"] },
  { id: "u3_emotions", level: 3, title: "Expressing Emotions", icon: "❤️", lessonIds: ["l3_emotions_1"] },
  { id: "u3_relationships", level: 3, title: "Friends and Relationships", icon: "🧑‍🤝‍🧑", lessonIds: ["l3_relationships_1"] },
  { id: "u4_problems", level: 4, title: "Solving Problems", icon: "🧯", lessonIds: ["l4_problems_1"] },
  { id: "u4_announcements", level: 4, title: "Understanding Announcements", icon: "📢", lessonIds: ["l4_announcements_1"] },
  { id: "u4_needs", level: 4, title: "Explaining What You Need", icon: "💊", lessonIds: ["l4_needs_1"] },
  { id: "u4_misunderstandings", level: 4, title: "Dealing with Misunderstandings", icon: "🔄", lessonIds: ["l4_misunderstandings_1"] }
];

window.DATA.levels = [
  { id: 1, title: "First Steps", description: "Greetings, numbers, family, food, and the questions that get you through your first day." },
  { id: 2, title: "Everyday Italian", description: "Cafés, restaurants, and the situations you'll hit constantly while traveling." },
  { id: 3, title: "Social Italian", description: "How Italians actually talk — fillers, opinions, and natural rhythm." },
  { id: 4, title: "Independent Traveler", description: "Handling the unexpected: problems, clarifications, misunderstandings." },
  { id: 5, title: "Conversational Italian", description: "Longer conversations, humor, narration, and cultural fluency." }
];
