export function isSpeechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeaking() {
  if (!isSpeechSupported()) return;
  window.speechSynthesis.cancel();
}

export function speakText(text, lang = 'da') {
  if (!isSpeechSupported() || !text) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = lang === 'da' ? 'da-DK' : 'en-US';
  utter.rate = 0.98;
  window.speechSynthesis.speak(utter);
}
