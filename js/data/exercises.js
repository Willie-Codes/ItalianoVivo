/* Exercise factory helpers — generate common exercise shapes from vocab data,
 * used by lesson authors and by the Review / Practice systems so review
 * sessions can mix formats instead of repeating identical flashcards.
 */
window.ExerciseFactory = (function () {
  function findVocab(id) {
    return (window.DATA.vocab || []).find((v) => v.id === id);
  }

  function flashcardFor(vocabId) {
    const v = findVocab(vocabId);
    if (!v) return null;
    return {
      id: "auto_fc_" + vocabId, type: "flashcard",
      front: v.italian, frontSub: v.say ? `(${v.say})` : "",
      back: v.english, backSub: v.example ? `"${v.example.it}" — ${v.example.en}` : "",
      audioText: v.italian.replace(/\(.*?\)/g, ""), vocabId
    };
  }

  function mcqFor(vocabId, direction) {
    const v = findVocab(vocabId);
    if (!v) return null;
    const pool = (window.DATA.vocab || []).filter((x) => x.id !== vocabId && x.topic === v.topic);
    const distractors = pool.sort(() => Math.random() - 0.5).slice(0, 3);
    const isItToEn = direction !== "en_to_it";
    const question = isItToEn ? v.italian : v.english;
    const correctAns = isItToEn ? v.english : v.italian;
    const options = [{ text: correctAns, correct: true }]
      .concat(distractors.map((d) => ({ text: isItToEn ? d.english : d.italian, correct: false })));
    while (options.length < 4) options.push({ text: "— (nessuna delle precedenti)", correct: false });
    options.sort(() => Math.random() - 0.5);
    return {
      id: "auto_mcq_" + vocabId + "_" + direction, type: "multiple_choice",
      prompt: isItToEn ? `What does "${question}" mean?` : `How do you say "${question}" in Italian?`,
      audioText: isItToEn ? v.italian.replace(/\(.*?\)/g, "") : null,
      options, vocabId,
      explanation: v.usageNote || (v.example ? `"${v.example.it}" — ${v.example.en}` : "")
    };
  }

  function listeningChoiceFor(vocabId) {
    const v = findVocab(vocabId);
    if (!v) return null;
    const pool = (window.DATA.vocab || []).filter((x) => x.id !== vocabId);
    const distractors = pool.sort(() => Math.random() - 0.5).slice(0, 3);
    const options = [{ text: v.italian, correct: true }]
      .concat(distractors.map((d) => ({ text: d.italian, correct: false })))
      .sort(() => Math.random() - 0.5);
    return {
      id: "auto_listen_" + vocabId, type: "multiple_choice",
      prompt: "Listen — which phrase did you hear?",
      audioText: v.italian.replace(/\(.*?\)/g, ""),
      options, vocabId, explanation: `You heard: "${v.italian}" — ${v.english}`
    };
  }

  function mixedReview(vocabIds) {
    const ex = [];
    vocabIds.forEach((id, i) => {
      const roll = i % 3;
      if (roll === 0) ex.push(flashcardFor(id));
      else if (roll === 1) ex.push(mcqFor(id, Math.random() > 0.5 ? "it_to_en" : "en_to_it"));
      else ex.push(listeningChoiceFor(id));
    });
    return ex.filter(Boolean);
  }

  return { flashcardFor, mcqFor, listeningChoiceFor, mixedReview, findVocab };
})();
