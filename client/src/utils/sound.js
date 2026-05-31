const audioContext = typeof window !== 'undefined' ? new (window.AudioContext || window.webkitAudioContext)() : null;

function playTone(frequency, length = 0.08) {
  if (!audioContext) return;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.frequency.value = frequency;
  oscillator.type = 'triangle';
  gain.gain.value = 0.08;
  oscillator.start();
  oscillator.stop(audioContext.currentTime + length);
}

export function playRewardSound() {
  playTone(880, 0.08);
  setTimeout(() => playTone(660, 0.08), 90);
}

export function playSwitchSound() {
  playTone(520, 0.06);
}
