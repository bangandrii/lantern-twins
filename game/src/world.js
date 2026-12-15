import { ROUNDS, SCORING, LEFT_PANEL, RIGHT_PANEL } from './config.js';
import { getSceneDifferences } from './scenes.js';
import { createRng } from './random.js';

const PRAISE_MESSAGES = {
  1: ["Great spot!", "Nice find!", "Well seen!"],
  2: ["Wonderful! Combo x2", "Sharp eyes!", "Double catch!"],
  3: ["Fantastic! Combo x3", "Blazing speed!", "Brilliant spot!"],
  default: ["Incredible! Mega combo!", "Masterful focus!", "Unstoppable!"]
};

export function createGame(seed = 12345) {
  return {
    phase: "title", // "title", "play", "paused", "roundwin", "gamewin", "timeup"
    roundIndex: 0,
    found: [],
    score: 0,
    campaignScore: 0,
    combo: 0,
    mistakes: 0,
    hints: SCORING.hintsPerRound,
    timeLeft: ROUNDS[0]?.timeLimit || 150,
    elapsed: 0,
    message: "Welcome to Lantern Twins. Spot the differences!",
    hintPulse: null, // { x, y, age }
    wrongMarks: [], // [{ panel, x, y, age }]
    sparkles: [], // [{ panel, x, y, age }]
    cursor: {
      panel: "left",
      x: LEFT_PANEL.width / 2,
      y: LEFT_PANEL.height / 2,
      visible: true
    },
    mouse: { x: 0, y: 0, inside: false },
    soundOn: true,
    stars: [],
    roundResults: [],
    shotMode: false,
    roundResult: null,
    rng: createRng(seed)
  };
}

export function startRound(state, roundIndex = 0) {
  if (!state) return;
  state.roundIndex = Math.max(0, Math.min(roundIndex, ROUNDS.length - 1));
  const round = ROUNDS[state.roundIndex] || ROUNDS[0];
  const diffs = getSceneDifferences(round.scene);

  state.phase = "play";
  state.found = new Array(diffs.length).fill(false);
  state.combo = 0;
  state.mistakes = 0;
  state.hints = SCORING.hintsPerRound;
  state.timeLeft = round.timeLimit;
  state.wrongMarks = [];
  state.sparkles = [];
  state.hintPulse = null;
  state.roundResult = null;
  state.message = `Find ${diffs.length} differences in ${round.name}.`;
  state.cursor = {
    panel: "left",
    x: LEFT_PANEL.width / 2,
    y: LEFT_PANEL.height / 2,
    visible: true
  };
}

export function startCampaign(state) {
  if (!state) return;
  state.score = 0;
  state.campaignScore = 0;
  state.stars = [];
  state.roundResults = [];
  state.roundIndex = 0;
  startRound(state, 0);
}

export function getRemainingCount(state) {
  if (!state || !state.found) return 0;
  return state.found.filter(f => !f).length;
}

export function getCurrentDifferences(state) {
  if (!state) return [];
  const round = ROUNDS[state.roundIndex || 0] || ROUNDS[0];
  return getSceneDifferences(round.scene);
}

export function tickGame(state, dt) {
  if (!state) return;

  // Age wrong marks (fade over ~1.0s)
  if (state.wrongMarks && state.wrongMarks.length > 0) {
    state.wrongMarks.forEach(m => {
      m.age = (m.age || 0) + dt;
    });
    state.wrongMarks = state.wrongMarks.filter(m => m.age < 1.1);
  }

  // Age sparkles
  if (state.sparkles && state.sparkles.length > 0) {
    state.sparkles.forEach(s => {
      s.age = (s.age || 0) + dt;
    });
    state.sparkles = state.sparkles.filter(s => s.age < 1.5);
  }

  // Age hint pulse (last about 2.5 seconds)
  if (state.hintPulse) {
    state.hintPulse.age = (state.hintPulse.age || 0) + dt;
    if (state.hintPulse.age > 2.5) {
      state.hintPulse = null;
    }
  }

  if (state.phase === "play" && !state.shotMode) {
    state.elapsed = (state.elapsed || 0) + dt;
    state.timeLeft = Math.max(0, (state.timeLeft || 0) - dt);

    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      state.phase = "timeup";
      state.message = "Time's up! Round failed.";
      const round = ROUNDS[state.roundIndex] || ROUNDS[0];
      state.roundResult = {
        roundIndex: state.roundIndex,
        success: false,
        scoreGained: 0,
        timeUsed: round?.timeLimit || 0,
        mistakes: state.mistakes,
        hintsUsed: SCORING.hintsPerRound - state.hints,
        stars: 0
      };
    }
  }
}

export function tryFind(state, panel, x, y) {
  if (!state || state.phase !== "play") return null;

  const round = ROUNDS[state.roundIndex] || ROUNDS[0];
  const diffs = getSceneDifferences(round.scene);

  // Check each unfound difference
  for (let i = 0; i < diffs.length; i++) {
    if (state.found[i]) continue;
    const diff = diffs[i];
    const margin = diff.r + 18;
    const dist = Math.hypot(x - diff.x, y - diff.y);

    if (dist <= margin) {
      // Find!
      state.found[i] = true;
      state.combo = (state.combo || 0) + 1;

      const timeBonus = Math.min(200, Math.floor((state.timeLeft || 0) * 1.5));
      const points = SCORING.pointsPerFind + (state.combo - 1) * SCORING.comboStep + timeBonus;
      state.score = (state.score || 0) + points;

      // Spawn richer sparkles on both panels
      if (!state.sparkles) state.sparkles = [];
      for (let sIdx = 0; sIdx < 2; sIdx++) {
        const offsetAngle = (sIdx * Math.PI);
        state.sparkles.push({
          panel: "left",
          x: diff.x + Math.cos(offsetAngle) * 4,
          y: diff.y + Math.sin(offsetAngle) * 4,
          age: sIdx * 0.05
        });
        state.sparkles.push({
          panel: "right",
          x: diff.x + Math.cos(offsetAngle) * 4,
          y: diff.y + Math.sin(offsetAngle) * 4,
          age: sIdx * 0.05
        });
      }

      const tier = Math.min(state.combo, 3);
      const list = PRAISE_MESSAGES[tier] || PRAISE_MESSAGES.default;
      const randIndex = state.rng ? Math.floor(state.rng() * list.length) : Math.floor(Math.random() * list.length);
      const praise = list[randIndex] || "Great spot!";

      const remaining = getRemainingCount(state);
      if (remaining > 0) {
        state.message = `${praise} (${remaining} left)`;
      } else {
        // Round completed!
        const frac = state.timeLeft / round.timeLimit;
        let stars = 1;
        if (frac >= SCORING.starThresholds.threeStars && state.mistakes <= 1) {
          stars = 3;
        } else if (frac >= SCORING.starThresholds.twoStars && state.mistakes <= 3) {
          stars = 2;
        }

        if (!state.stars) state.stars = [];
        state.stars[state.roundIndex] = stars;

        const roundRes = {
          roundIndex: state.roundIndex,
          success: true,
          scoreGained: points,
          timeUsed: round.timeLimit - state.timeLeft,
          mistakes: state.mistakes,
          hintsUsed: SCORING.hintsPerRound - state.hints,
          stars
        };
        state.roundResult = roundRes;
        if (!state.roundResults) state.roundResults = [];
        state.roundResults[state.roundIndex] = roundRes;

        state.campaignScore = (state.campaignScore || 0) + state.score;

        if (state.roundIndex < ROUNDS.length - 1) {
          state.phase = "roundwin";
          state.message = `Round ${round.id} Complete! Earned ${stars} star${stars === 1 ? '' : 's'}.`;
        } else {
          state.phase = "gamewin";
          state.message = `Victory! Campaign completed with ${state.score} total score!`;
        }
      }

      return {
        found: true,
        diffIndex: i,
        diff,
        points,
        combo: state.combo,
        remaining
      };
    }
  }

  // Miss!
  state.combo = 0;
  state.mistakes = (state.mistakes || 0) + 1;
  state.timeLeft = Math.max(0, (state.timeLeft || 0) - SCORING.wrongClickPenalty);

  if (!state.wrongMarks) state.wrongMarks = [];
  state.wrongMarks.push({ panel, x, y, age: 0 });

  state.message = `Miss! -${SCORING.wrongClickPenalty}s penalty.`;

  return {
    found: false,
    panel,
    x,
    y,
    penalty: SCORING.wrongClickPenalty
  };
}

export function useHint(state) {
  if (!state || state.phase !== "play" || (state.hints || 0) <= 0) return null;

  const diffs = getCurrentDifferences(state);
  let targetDiff = null;

  for (let i = 0; i < diffs.length; i++) {
    if (!state.found[i]) {
      targetDiff = diffs[i];
      break;
    }
  }

  if (!targetDiff) return null;

  state.hints--;
  state.combo = 0;
  state.score = Math.max(0, (state.score || 0) - SCORING.hintScoreCost);
  state.hintPulse = { x: targetDiff.x, y: targetDiff.y, age: 0 };
  state.message = `Hint used: Pulsing beacon marks ${targetDiff.label || 'a difference'}.`;

  return targetDiff;
}

export function togglePause(state) {
  if (!state) return;
  if (state.phase === "play") {
    state.phase = "paused";
    state.message = "Game paused.";
  } else if (state.phase === "paused") {
    state.phase = "play";
    state.message = "Game resumed.";
  }
}

export function restartRound(state) {
  if (!state) return;
  startRound(state, state.roundIndex || 0);
}

export function advanceRound(state) {
  if (!state) return;
  if ((state.roundIndex || 0) < ROUNDS.length - 1) {
    startRound(state, (state.roundIndex || 0) + 1);
  } else {
    startCampaign(state);
  }
}

export function formatTime(seconds) {
  const totalSecs = Math.max(0, Math.floor(seconds || 0));
  const mins = Math.floor(totalSecs / 60);
  const secs = totalSecs % 60;
  return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
}
