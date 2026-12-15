/**
 * shots.js - Screenshot Staging Engine for Lantern Twins
 * Staged configurations for automated capture and visual validation.
 */

import { startRound } from './world.js';
import { getSceneDifferences } from './scenes.js';
import { LEFT_PANEL, RIGHT_PANEL } from './config.js';

export function applyShot(state, shotName, seed = 1) {
  if (!state) return null;
  state.shotMode = true;
  const name = String(shotName || '').toLowerCase().trim();

  if (name === 'start' || name === '1-start.jpg' || name === '1' || name === '') {
    startRound(state, 0); // Market (Round 1)
    state.found[0] = true;
    state.found[1] = true;
    state.score = 260;
    state.campaignScore = 260;
    state.combo = 2;
    state.timeLeft = 96;
    state.message = "Found 2 differences, 3 to go.";
    const diffs = getSceneDifferences('market');
    state.mouse.inside = true;
    state.mouse.x = LEFT_PANEL.x + diffs[2].x;
    state.mouse.y = LEFT_PANEL.y + diffs[2].y;
  } else if (name === 'play' || name === '2-play.jpg' || name === '2') {
    startRound(state, 2); // Teahouse (Round 3)
    for (let i = 0; i < 3; i++) {
      state.found[i] = true;
    }
    state.score = 540;
    state.campaignScore = 540;
    state.combo = 3;
    state.hints = 2;
    state.timeLeft = 74;
    const diffs = getSceneDifferences('teahouse');
    state.hintPulse = { panel: 'right', x: diffs[3].x, y: diffs[3].y, age: 0.5 };
    state.mouse.inside = true;
    state.mouse.x = RIGHT_PANEL.x + diffs[3].x;
    state.mouse.y = RIGHT_PANEL.y + diffs[3].y;
    state.message = "Hint active on next difference.";
  } else if (name === 'action' || name === '3-action.jpg' || name === '3') {
    startRound(state, 3); // Observatory (Round 4)
    for (let i = 0; i < 4; i++) {
      state.found[i] = true;
    }
    state.score = 820;
    state.campaignScore = 820;
    state.combo = 4;
    state.timeLeft = 41;
    const diffs = getSceneDifferences('observatory');
    state.sparkles = [
      { panel: 'left', x: diffs[3].x, y: diffs[3].y, age: 0.2 },
      { panel: 'right', x: diffs[3].x, y: diffs[3].y, age: 0.2 }
    ];
    state.mouse.inside = true;
    state.mouse.x = LEFT_PANEL.x + diffs[4].x;
    state.mouse.y = LEFT_PANEL.y + diffs[4].y;
    state.message = "Sparkles at recent find!";
  } else if (name === 'finish' || name === 'end' || name === 'win' || name === '4-end.jpg' || name === '4') {
    startRound(state, 4); // Festival (Round 5)
    state.found.fill(true);
    state.phase = 'gamewin';
    state.stars = [3, 3, 3, 3, 3];
    state.score = 1450;
    state.campaignScore = 1450;
    state.roundResult = {
      roundIndex: 4,
      success: true,
      scoreGained: 300,
      timeUsed: 45,
      mistakes: 0,
      stars: 3
    };
    state.message = "Victory! All differences found. Campaign completed with 3 stars!";
    state.cursor.visible = true;
    state.mouse.inside = false;
  } else {
    state.phase = 'title';
    state.message = "Welcome to Lantern Twins. Spot the differences!";
  }

  return state;
}
