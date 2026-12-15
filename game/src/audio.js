let audioCtx = null;
let soundEnabled = true;

export function resumeAudio() {
  try {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  } catch (e) {
    // Ignore audio context resumption errors
  }
}

export function setSoundOn(on) {
  soundEnabled = !!on;
}

function playTone(freq, type = 'sine', duration = 0.1, vol = 0.08) {
  if (!soundEnabled) return;
  try {
    resumeAudio();
    if (!audioCtx) return;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {
    // Ignore individual oscillator errors
  }
}

export function playFindSound(soundOn = true, combo = 1) {
  if (soundOn === false || !soundEnabled) return;
  try {
    const baseFreq = 523.25 + Math.min(200, (combo - 1) * 45);
    playTone(baseFreq, 'triangle', 0.18, 0.1);
    setTimeout(() => {
      playTone(baseFreq * 1.25, 'triangle', 0.22, 0.09);
    }, 70);
  } catch (e) {
    // Ignore errors
  }
}

export function playWrongSound(soundOn = true) {
  if (soundOn === false || !soundEnabled) return;
  try {
    playTone(130, 'sine', 0.2, 0.1);
    setTimeout(() => {
      playTone(95, 'sawtooth', 0.15, 0.08);
    }, 40);
  } catch (e) {
    // Ignore errors
  }
}

export function playHintSound(soundOn = true) {
  if (soundOn === false || !soundEnabled) return;
  try {
    playTone(783.99, 'sine', 0.25, 0.07);
    setTimeout(() => {
      playTone(987.77, 'sine', 0.25, 0.07);
    }, 90);
    setTimeout(() => {
      playTone(1318.51, 'sine', 0.3, 0.05);
    }, 180);
  } catch (e) {
    // Ignore errors
  }
}

export function playWinSound(soundOn = true) {
  if (soundOn === false || !soundEnabled) return;
  try {
    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51];
    notes.forEach((f, i) => {
      setTimeout(() => {
        playTone(f, 'triangle', 0.28, 0.1);
      }, i * 95);
    });
  } catch (e) {
    // Ignore errors
  }
}

export function playClickSound(soundOn = true) {
  if (soundOn === false || !soundEnabled) return;
  try {
    playTone(380, 'sine', 0.04, 0.03);
  } catch (e) {
    // Ignore errors
  }
}

export function playTickSound(soundOn = true) {
  if (soundOn === false || !soundEnabled) return;
  try {
    playTone(540, 'sine', 0.03, 0.03);
  } catch (e) {
    // Ignore errors
  }
}
