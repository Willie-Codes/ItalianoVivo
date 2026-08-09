/* Audio engine — text-to-speech via the built-in Web Speech API (no server, no AI model).
 * Also handles user microphone recording for the pronunciation trainer (shadowing).
 * Every audio moment always has visible text alongside it (accessibility requirement).
 */
window.AudioIV = (function () {
  let voices = [];
  let italianVoice = null;
  let currentUtterance = null;

  function loadVoices() {
    voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
    italianVoice =
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("it") && /female|donna/i.test(v.name)) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("it")) ||
      null;
  }

  if (window.speechSynthesis) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function supported() {
    return !!window.speechSynthesis;
  }

  // speed: 'slow' | 'normal' | 'fast' — supports the listening progression (Stage 1 slow -> Stage 3 fast)
  function speak(text, opts) {
    opts = opts || {};
    if (!supported()) return false;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "it-IT";
    if (italianVoice) utter.voice = italianVoice;
    const rateMap = { slow: 0.68, normal: 0.92, fast: 1.15 };
    const baseRate = (Storage_IV.get().settings.voiceRate) || 0.92;
    utter.rate = opts.speed ? rateMap[opts.speed] : baseRate;
    utter.pitch = 1.0;
    if (opts.onEnd) utter.onend = opts.onEnd;
    if (opts.onStart) utter.onstart = opts.onStart;
    currentUtterance = utter;
    window.speechSynthesis.speak(utter);
    return true;
  }

  function stop() {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  }

  /* ---- Microphone recording for pronunciation practice (self-comparison, no grading) ---- */
  let mediaRecorder = null;
  let chunks = [];
  let recordedUrl = null;

  function micSupported() {
    return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  }

  function startRecording(onStop, onError) {
    if (!micSupported()) { if (onError) onError("Microphone recording isn't supported in this browser."); return; }
    navigator.mediaDevices.getUserMedia({ audio: true })
      .then((stream) => {
        chunks = [];
        mediaRecorder = new MediaRecorder(stream);
        mediaRecorder.ondataavailable = (e) => chunks.push(e.data);
        mediaRecorder.onstop = () => {
          const blob = new Blob(chunks, { type: "audio/webm" });
          if (recordedUrl) URL.revokeObjectURL(recordedUrl);
          recordedUrl = URL.createObjectURL(blob);
          stream.getTracks().forEach((t) => t.stop());
          if (onStop) onStop(recordedUrl);
        };
        mediaRecorder.start();
      })
      .catch((err) => { if (onError) onError("Microphone access was denied or unavailable."); });
  }

  function stopRecording() {
    if (mediaRecorder && mediaRecorder.state !== "inactive") mediaRecorder.stop();
  }

  function isRecording() {
    return !!(mediaRecorder && mediaRecorder.state === "recording");
  }

  return { supported, speak, stop, micSupported, startRecording, stopRecording, isRecording };
})();
