/**
 * config.js - Game Configuration & Constants for Lantern Twins
 */

// --- CANVAS & LAYOUT CONSTANTS ---
export const CANVAS_WIDTH = 1280;
export const CANVAS_HEIGHT = 720;

export const LEFT_PANEL = {
  x: 36,
  y: 104,
  width: 588,
  height: 452
};

export const RIGHT_PANEL = {
  x: 656,
  y: 104,
  width: 588,
  height: 452
};

export const GAME_TITLE = "Lantern Twins";
export const SUBTITLE = "Spot the Difference";

// --- THEME & COLOR PALETTE ---
export const COLORS = {
  background: "#121420",
  paper: "#F7F4EB",
  gold: "#E5A93B",
  coral: "#E06D53",
  teal: "#3A9885",
  ink: "#2B2D42",
  muted: "#8D99AE",
  panelBg: "#1E2235",
  panelBorder: "#3E4465",
  success: "#2EC4B6",
  danger: "#E71D36",
  highlight: "#FF9F1C"
};

// --- UI BOTTOM BAR LAYOUT (y = 582, height = 52) ---
export const BOTTOM_BAR = {
  y: 582,
  height: 52,
  buttons: [
    { id: "hint", x: 36, width: 130, labelKey: "Hint" },
    { id: "pause", x: 182, width: 110, labelKey: "Pause" },
    { id: "restart", x: 308, width: 120, labelKey: "Restart" },
    { id: "sound", x: 434, width: 110, labelKey: "Sound: ON" },
    { id: "action", x: 996, width: 248, labelKey: "Continue" }
  ]
};

// --- GAME ROUNDS CONFIGURATION ---
export const ROUNDS = [
  {
    id: 1,
    name: "Lantern Market Dawn",
    scene: "market",
    timeLimit: 150,
    description: "A bustling dawn market street awakening under glowing lanterns.",
    difficulty: "Gentle"
  },
  {
    id: 2,
    name: "Harbor at Dusk",
    scene: "harbor",
    timeLimit: 140,
    description: "A tranquil twilight harbor with sailboats, gulls, and a coastal lighthouse.",
    difficulty: "Easy"
  },
  {
    id: 3,
    name: "Forest Tea House",
    scene: "teahouse",
    timeLimit: 130,
    description: "A serene woodland retreat nestled among green hills and stone paths.",
    difficulty: "Tricky"
  },
  {
    id: 4,
    name: "Star Observatory",
    scene: "observatory",
    timeLimit: 120,
    description: "A midnight hill observatory pointing brass telescopes toward constellations.",
    difficulty: "Sharp"
  },
  {
    id: 5,
    name: "Festival Night",
    scene: "festival",
    timeLimit: 110,
    description: "A jubilant night festival filled with fireworks, stalls, and festive lanterns.",
    difficulty: "Expert"
  }
];

// --- SCORING & ECONOMY RULES ---
export const SCORING = {
  pointsPerFind: 100,
  comboStep: 25,
  wrongClickPenalty: 5, // seconds lost per incorrect click
  hintScoreCost: 40,
  hintsPerRound: 3,
  starThresholds: {
    threeStars: 0.6, // 60% time remaining or score fraction
    twoStars: 0.3,
    oneStar: 0.0
  }
};
