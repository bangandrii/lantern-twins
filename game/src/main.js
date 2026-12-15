/**
 * main.js - Application Bootstrapper and Game Loop for Lantern Twins
 */

import { createGame, tickGame } from './world.js';
import { drawGame } from './render.js';
import { attachInput } from './input.js';
import { applyShot } from './shots.js';
import {
  resumeAudio,
  setSoundOn,
  playFindSound,
  playWrongSound,
  playHintSound,
  playWinSound,
  playClickSound,
  playTickSound
} from './audio.js';

function start() {
  const canvas = document.getElementById('game');
  if (!canvas) return;

  canvas.width = 1280;
  canvas.height = 720;
  const ctx = canvas.getContext('2d');

  const params = new URLSearchParams(window.location.search);
  const shotParam = params.get('shot');
  const seedParam = parseInt(params.get('seed'), 10) || 1;

  const state = createGame(seedParam);

  if (shotParam) {
    applyShot(state, shotParam, seedParam);
  }

  attachInput(canvas, state, {
    playFind: (soundOn, combo) => {
      if (state.soundOn) playFindSound(soundOn, combo);
    },
    playWrong: (soundOn) => {
      if (state.soundOn) playWrongSound(soundOn);
    },
    playHint: (soundOn) => {
      if (state.soundOn) playHintSound(soundOn);
    },
    playWin: (soundOn) => {
      if (state.soundOn) playWinSound(soundOn);
    },
    playClick: (soundOn) => {
      if (state.soundOn) playClickSound(soundOn);
    },
    onSound: (on) => {
      setSoundOn(on);
    }
  });

  window.addEventListener(
    'pointerdown',
    () => {
      resumeAudio();
    },
    { once: true }
  );

  let lastTime = performance.now();
  let lastMessage = state.message;
  let lastTimeLeftInt = Math.floor(state.timeLeft || 0);

  function frame(currentTime) {
    const dt = Math.min(0.1, (currentTime - lastTime) / 1000);
    lastTime = currentTime;

    tickGame(state, dt);

    if (!state.shotMode && state.phase === 'play') {
      const currentInt = Math.floor(state.timeLeft || 0);
      if (state.timeLeft <= 10 && currentInt !== lastTimeLeftInt && currentInt >= 0) {
        if (state.soundOn) {
          playTickSound(state.soundOn);
        }
      }
      lastTimeLeftInt = currentInt;
    }

    drawGame(ctx, state, currentTime / 1000);

    const statusEl = document.getElementById('status');
    if (statusEl && state.message !== lastMessage) {
      statusEl.textContent = state.message;
      lastMessage = state.message;
    }

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

start();
