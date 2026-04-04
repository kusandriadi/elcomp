// Shared audio utility functions for Tone.js

/**
 * Ensure Tone.js audio context is running
 */
export function ensureToneStarted() {
  if (window.Tone && window.Tone.context.state !== 'running') {
    window.Tone.start();
  }
}

/**
 * Create a new Tone.js synth instance
 * @returns {Object|null} - Synth instance or null if Tone.js unavailable
 */
export function createSynth() {
  if (window.Tone) {
    return new window.Tone.Synth().toDestination();
  }
  return null;
}

/**
 * Dispose synth instance to prevent memory leaks
 * @param {Object} synth - Synth instance to dispose
 */
export function disposeSynth(synth) {
  if (synth) {
    synth.dispose();
  }
}

/**
 * Play a game feedback tone
 * @param {Object} synth - Tone.js synth instance
 * @param {'correct'|'incorrect'|'finished'} note - Type of feedback tone
 */
export function playGameTone(synth, note) {
  if (!synth) return;
  ensureToneStarted();
  const now = window.Tone.now();

  switch (note) {
    case 'correct':
      synth.triggerAttackRelease('C5', '16n', now);
      break;
    case 'incorrect':
      synth.triggerAttackRelease('G#2', '16n', now);
      break;
    case 'finished':
      synth.triggerAttackRelease('C4', '8n', now);
      synth.triggerAttackRelease('E4', '8n', now + 0.1);
      synth.triggerAttackRelease('G4', '8n', now + 0.2);
      synth.triggerAttackRelease('C5', '8n', now + 0.3);
      break;
  }
}
