// Shared speech synthesis service for text-to-speech functionality

/**
 * Find the best Indonesian voice available
 * @returns {SpeechSynthesisVoice|null}
 */
function findIndonesianVoice() {
  const voices = window.speechSynthesis.getVoices();
  // Prefer exact id-ID match first, then any Indonesian voice
  return voices.find(v => v.lang === 'id-ID')
    || voices.find(v => v.lang.startsWith('id'))
    || null;
}

/**
 * Play text using speech synthesis
 * @param {string} text - Text to speak
 * @param {string} lang - Language code (default: 'id-ID')
 * @returns {Promise<void>}
 */
export function playSound(text, lang = 'id-ID') {
  return new Promise((resolve, reject) => {
    if (!text) {
      resolve();
      return;
    }

    if (!window.speechSynthesis) {
      console.warn('Speech synthesis not supported');
      resolve();
      return;
    }

    // Only cancel if there's active or pending speech to avoid
    // Chrome bug where cancel() before the first speak() silently
    // swallows the utterance
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
      window.speechSynthesis.cancel();
    }

    const utterance = new SpeechSynthesisUtterance(text.toLowerCase());
    utterance.lang = lang;
    utterance.rate = 0.9;

    // Explicitly set Indonesian voice if available
    const idVoice = findIndonesianVoice();
    if (idVoice) {
      utterance.voice = idVoice;
    }

    utterance.onend = () => resolve();
    utterance.onerror = (error) => {
      // 'interrupted' and 'canceled' are expected when user clicks
      // audio again before previous speech finishes
      if (error.error === 'interrupted' || error.error === 'canceled') {
        resolve();
        return;
      }
      console.error('Speech synthesis error:', error);
      reject(error);
    };

    window.speechSynthesis.speak(utterance);
  });
}

/**
 * Ensure voices are loaded (some browsers load them asynchronously)
 * Call this early (e.g. on app mount) so voices are ready when needed.
 */
export function loadVoices() {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.getVoices(); // triggers async load
  if (window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.getVoices();
    };
  }
}

/**
 * Check if speech synthesis is available
 * @returns {boolean}
 */
export function isSpeechSupported() {
  return 'speechSynthesis' in window;
}

/**
 * Stop any ongoing speech
 */
export function stopSpeech() {
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

/**
 * Pause ongoing speech
 */
export function pauseSpeech() {
  if (window.speechSynthesis) {
    window.speechSynthesis.pause();
  }
}

/**
 * Resume paused speech
 */
export function resumeSpeech() {
  if (window.speechSynthesis) {
    window.speechSynthesis.resume();
  }
}