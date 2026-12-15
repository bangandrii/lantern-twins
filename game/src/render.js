/**
 * render.js - Canvas Rendering Engine for Lantern Twins
 */

import { CANVAS_WIDTH, CANVAS_HEIGHT, LEFT_PANEL, RIGHT_PANEL, GAME_TITLE, SUBTITLE, COLORS, BOTTOM_BAR, ROUNDS, SCORING } from './config.js';
import { getSceneDifferences, drawScene } from './scenes.js';
import { getRemainingCount, getCurrentDifferences, formatTime } from './world.js';

// Text wrapping helper
function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  if (!ctx || !text) return;
  const words = text.split(' ');
  let line = '';
  let currentY = y;
  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    const testWidth = metrics.width;
    if (testWidth > maxWidth && n > 0) {
      ctx.fillText(line, x, currentY);
      line = words[n] + ' ';
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, currentY);
}

// Sparkle star helper (four point star)
function drawSparkleStar(ctx, cx, cy, size, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(cx, cy - size);
  ctx.quadraticCurveTo(cx, cy, cx + size, cy);
  ctx.quadraticCurveTo(cx, cy, cx, cy + size);
  ctx.quadraticCurveTo(cx, cy, cx - size, cy);
  ctx.quadraticCurveTo(cx, cy, cx, cy - size);
  ctx.fill();
  ctx.restore();
}

// Standard five-point star shape helper for score/stars display
function drawStarShape(ctx, cx, cy, radius, filled, color) {
  ctx.save();
  ctx.beginPath();
  const spikes = 5;
  const outerRadius = radius;
  const innerRadius = radius * 0.45;
  let rot = (Math.PI / 2) * 3;
  let x = cx;
  let y = cy;
  let step = Math.PI / spikes;

  ctx.beginPath();
  ctx.moveTo(cx, cy - outerRadius);
  for (let i = 0; i < spikes; i++) {
    x = cx + Math.cos(rot) * outerRadius;
    y = cy + Math.sin(rot) * outerRadius;
    ctx.lineTo(x, y);
    rot += step;

    x = cx + Math.cos(rot) * innerRadius;
    y = cy + Math.sin(rot) * innerRadius;
    ctx.lineTo(x, y);
    rot += step;
  }
  ctx.lineTo(cx, cy - outerRadius);
  ctx.closePath();

  if (filled) {
    ctx.fillStyle = color || COLORS.gold;
    ctx.fill();
  } else {
    ctx.fillStyle = 'rgba(30, 34, 53, 0.8)';
    ctx.fill();
    ctx.strokeStyle = color || COLORS.gold;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
  ctx.restore();
}

export function drawPanelFrame(ctx, panel, label) {
  if (!ctx || !panel) return;
  ctx.save();
  // Soft drop shadow under panel
  ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
  ctx.shadowBlur = 16;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 6;
  ctx.fillStyle = COLORS.panelBg;
  ctx.fillRect(panel.x - 8, panel.y - 8, panel.width + 16, panel.height + 16);
  ctx.shadowBlur = 0;

  // Frame background (cream paper style)
  ctx.fillStyle = COLORS.paper;
  ctx.fillRect(panel.x - 4, panel.y - 4, panel.width + 8, panel.height + 8);
  ctx.strokeStyle = COLORS.panelBorder;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(panel.x - 4, panel.y - 4, panel.width + 8, panel.height + 8);

  // Panel label in a small pill sitting on the panel top edge clear of the time bar
  if (label) {
    const pillW = 92;
    const pillH = 26;
    const pillX = panel.x + 12;
    const pillY = panel.y - 24;

    ctx.fillStyle = COLORS.panelBg;
    ctx.beginPath();
    ctx.roundRect(pillX, pillY, pillW, pillH, 13);
    ctx.fill();
    ctx.strokeStyle = COLORS.gold;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = COLORS.gold;
    ctx.font = 'bold 13px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, pillX + pillW / 2, pillY + pillH / 2);
  }
  ctx.restore();
}

export function drawFoundMarker(ctx, panelName, x, y, timeMs) {
  if (!ctx) return;
  const panel = panelName === 'left' ? LEFT_PANEL : (panelName === 'right' ? RIGHT_PANEL : null);
  const cx = panel ? panel.x + x : x;
  const cy = panel ? panel.y + y : y;
  const r = 26;

  ctx.save();
  const pulse = Math.sin((timeMs || 0) * 8) * 3;
  const currentR = r + pulse;

  // Outer gold double ring
  ctx.strokeStyle = COLORS.gold;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(cx, cy, currentR, 0, Math.PI * 2);
  ctx.stroke();

  // Inner white ring
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, currentR - 5, 0, Math.PI * 2);
  ctx.stroke();

  // Clear check mark inside the rings
  ctx.strokeStyle = COLORS.success || '#2EC4B6';
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 7, cy + 1);
  ctx.lineTo(cx - 2, cy + 6);
  ctx.lineTo(cx + 8, cy - 5);
  ctx.stroke();

  ctx.restore();
}

export function drawButton(ctx, id, x, y, width, height, label, options = {}) {
  if (!ctx) return;
  const hovered = options.hovered;
  const disabled = options.disabled;
  const primary = options.primary;
  const muted = options.muted;

  ctx.save();
  // Soft button shadow
  ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
  ctx.shadowBlur = 6;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 3;

  ctx.beginPath();
  ctx.roundRect(x, y, width, height, 10);

  if (disabled) {
    ctx.fillStyle = '#222536';
    ctx.fill();
    ctx.strokeStyle = '#323750';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = COLORS.muted;
  } else if (muted) {
    ctx.fillStyle = hovered ? '#25293d' : '#1a1d2e';
    ctx.fill();
    ctx.strokeStyle = COLORS.panelBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = COLORS.muted;
  } else if (primary) {
    ctx.fillStyle = hovered ? '#f3b748' : COLORS.gold;
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#121420';
  } else {
    ctx.fillStyle = hovered ? '#2a304e' : COLORS.panelBg;
    ctx.fill();
    ctx.strokeStyle = hovered ? COLORS.gold : COLORS.panelBorder;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = COLORS.paper;
  }

  ctx.font = 'bold 15px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + width / 2, y + height / 2);
  ctx.restore();
}

export function drawGame(ctx, state, timeMs) {
  if (!ctx || !state) return;

  // Clear canvas & draw rich background gradient
  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  const bgGrad = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
  bgGrad.addColorStop(0, COLORS.background);
  bgGrad.addColorStop(0.5, '#161929');
  bgGrad.addColorStop(1, '#0c0d14');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // Subtle vignette over canvas
  const vignette = ctx.createRadialGradient(CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2, 300, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2, 750);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(0,0,0,0.45)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // Decorative ambient glowing dots
  ctx.save();
  ctx.fillStyle = 'rgba(229, 169, 59, 0.07)';
  const dotCoords = [
    [100, 45], [320, 75], [640, 35], [960, 65], [1180, 45],
    [60, 680], [380, 690], [800, 670], [1120, 680]
  ];
  for (let dc of dotCoords) {
    ctx.beginPath();
    ctx.arc(dc[0], dc[1], 18, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  const roundIndex = state.roundIndex || 0;
  const round = ROUNDS[roundIndex] || ROUNDS[0];
  const diffs = getCurrentDifferences(state);
  const remainingCount = getRemainingCount(state);

  // --- HEADER AREA ---
  ctx.save();
  ctx.fillStyle = COLORS.panelBg;
  ctx.shadowColor = 'rgba(0,0,0,0.4)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 4;
  ctx.fillRect(36, 12, 1208, 64);
  ctx.shadowBlur = 0;
  ctx.strokeStyle = COLORS.panelBorder;
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 12, 1208, 64);

  // Round Title & Difficulty on left
  ctx.fillStyle = COLORS.paper;
  ctx.font = 'bold 18px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(`Round ${round.id}: ${round.name}`, 56, 34);

  ctx.fillStyle = COLORS.gold;
  ctx.font = '13px sans-serif';
  ctx.fillText(`Difficulty: ${round.difficulty}`, 56, 58);

  // Central Counter Pill
  const pillW = 210;
  const pillH = 48;
  const pillX = CANVAS_WIDTH / 2 - pillW / 2;
  const pillY = 20;

  ctx.fillStyle = '#141726';
  ctx.beginPath();
  ctx.roundRect(pillX, pillY, pillW, pillH, 24);
  ctx.fill();
  ctx.strokeStyle = COLORS.gold;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = COLORS.gold;
  ctx.font = 'bold 19px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${remainingCount} REMAINING`, CANVAS_WIDTH / 2, pillY + 17);

  // Round journey dots inside counter pill bottom
  const totalDiffs = diffs.length;
  const dotSpacing = 16;
  const startDotX = CANVAS_WIDTH / 2 - ((totalDiffs - 1) * dotSpacing) / 2;
  for (let i = 0; i < totalDiffs; i++) {
    const isFound = state.found && state.found[i];
    ctx.fillStyle = isFound ? COLORS.success : '#3a4259';
    ctx.beginPath();
    ctx.arc(startDotX + i * dotSpacing, pillY + 36, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Score & Time text on right
  ctx.textAlign = 'right';
  ctx.fillStyle = COLORS.paper;
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText(`Score: ${state.score || 0}`, 1204, 34);

  const timeLeftSecs = state.timeLeft !== undefined ? state.timeLeft : round.timeLimit;
  const timeStr = formatTime(timeLeftSecs);
  const isUrgent = timeLeftSecs <= 20;
  ctx.fillStyle = isUrgent ? COLORS.danger : COLORS.teal;
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText(`Time: ${timeStr}`, 1204, 58);

  // Time pressure bar placed inside header area (y = 76)
  const barX = 36;
  const barY = 76;
  const barW = 1208;
  const barH = 6;
  ctx.fillStyle = '#181b2c';
  ctx.fillRect(barX, barY, barW, barH);
  const timeFrac = Math.max(0, Math.min(1, timeLeftSecs / round.timeLimit));
  const pulseAlpha = isUrgent ? (Math.sin((timeMs || 0) * 10) * 0.5 + 0.5) : 1;
  ctx.save();
  ctx.globalAlpha = isUrgent ? pulseAlpha : 1;
  ctx.fillStyle = isUrgent ? COLORS.danger : COLORS.teal;
  ctx.fillRect(barX, barY, barW * timeFrac, barH);
  ctx.restore();

  ctx.restore();

  // --- PANELS (Original & Twin) ---
  drawPanelFrame(ctx, LEFT_PANEL, "Original");
  drawPanelFrame(ctx, RIGHT_PANEL, "Twin");

  ctx.save();
  ctx.translate(LEFT_PANEL.x, LEFT_PANEL.y);
  drawScene(ctx, round.scene, "left");
  ctx.restore();

  ctx.save();
  ctx.translate(RIGHT_PANEL.x, RIGHT_PANEL.y);
  drawScene(ctx, round.scene, "right");
  ctx.restore();

  // --- FOUND MARKERS ---
  if (state.found && diffs) {
    for (let i = 0; i < diffs.length; i++) {
      if (state.found[i]) {
        const d = diffs[i];
        drawFoundMarker(ctx, 'left', d.x, d.y, timeMs);
        drawFoundMarker(ctx, 'right', d.x, d.y, timeMs);
      }
    }
  }

  // --- SPARKLES (Tiny four point stars) ---
  if (state.sparkles && state.sparkles.length > 0) {
    ctx.save();
    state.sparkles.forEach(s => {
      const panel = s.panel === 'left' ? LEFT_PANEL : RIGHT_PANEL;
      const sx = panel.x + s.x;
      const sy = panel.y + s.y;
      const progress = Math.min(1, (s.age || 0) / 1.5);
      const alpha = 1 - progress;
      const spread = progress * 40;

      ctx.globalAlpha = Math.max(0, alpha);
      for (let a = 0; a < 4; a++) {
        const angle = (a * Math.PI / 2) + (progress * 2);
        const px = sx + Math.cos(angle) * spread;
        const py = sy + Math.sin(angle) * spread;
        drawSparkleStar(ctx, px, py, 5, COLORS.gold);
      }
    });
    ctx.restore();
  }

  // --- WRONG MARKS (Fading coral crosses) ---
  if (state.wrongMarks && state.wrongMarks.length > 0) {
    ctx.save();
    state.wrongMarks.forEach(wm => {
      const panel = wm.panel === 'left' ? LEFT_PANEL : RIGHT_PANEL;
      const wx = panel.x + wm.x;
      const wy = panel.y + wm.y;
      const alpha = Math.max(0, 1 - (wm.age || 0) / 1.2);

      ctx.globalAlpha = alpha;
      ctx.strokeStyle = COLORS.coral;
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      const size = 13;
      ctx.beginPath();
      ctx.moveTo(wx - size, wy - size);
      ctx.lineTo(wx + size, wy + size);
      ctx.moveTo(wx + size, wy - size);
      ctx.lineTo(wx - size, wy + size);
      ctx.stroke();
    });
    ctx.restore();
  }

  // --- HINT PULSE ---
  if (state.hintPulse) {
    ctx.save();
    const hp = state.hintPulse;
    const hpAge = hp.age || 0;
    const pulseRadius = 32 + (hpAge * 28) % 45;
    const pulseAlpha = Math.max(0, 1 - hpAge / 2.5);

    ctx.globalAlpha = pulseAlpha;
    ctx.strokeStyle = COLORS.highlight;
    ctx.lineWidth = 3;
    ctx.setLineDash([6, 6]);

    for (let panel of [LEFT_PANEL, RIGHT_PANEL]) {
      ctx.beginPath();
      ctx.arc(panel.x + hp.x, panel.y + hp.y, pulseRadius, 0, Math.PI * 2);
      ctx.stroke();

      const grad = ctx.createRadialGradient(panel.x + hp.x, panel.y + hp.y, 4, panel.x + hp.x, panel.y + hp.y, pulseRadius + 12);
      grad.addColorStop(0, 'rgba(255, 159, 28, 0.45)');
      grad.addColorStop(1, 'rgba(255, 159, 28, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(panel.x + hp.x, panel.y + hp.y, pulseRadius + 12, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // --- MAGNIFIER LENS ---
  const isPlaying = state.phase === 'play';
  const mouseInPanel = state.mouse && state.mouse.inside;
  const cursorVis = state.cursor && state.cursor.visible;

  if (isPlaying && (mouseInPanel || cursorVis)) {
    let magPanel = null;
    let localX = 0, localY = 0;

    if (mouseInPanel) {
      const mx = state.mouse.x;
      const my = state.mouse.y;
      if (mx >= LEFT_PANEL.x && mx <= LEFT_PANEL.x + LEFT_PANEL.width &&
          my >= LEFT_PANEL.y && my <= LEFT_PANEL.y + LEFT_PANEL.height) {
        magPanel = LEFT_PANEL;
        localX = mx - LEFT_PANEL.x;
        localY = my - LEFT_PANEL.y;
      } else if (mx >= RIGHT_PANEL.x && mx <= RIGHT_PANEL.x + RIGHT_PANEL.width &&
                 my >= RIGHT_PANEL.y && my <= RIGHT_PANEL.y + RIGHT_PANEL.height) {
        magPanel = RIGHT_PANEL;
        localX = mx - RIGHT_PANEL.x;
        localY = my - RIGHT_PANEL.y;
      }
    } else if (cursorVis && state.cursor) {
      magPanel = state.cursor.panel === 'left' ? LEFT_PANEL : RIGHT_PANEL;
      localX = state.cursor.x;
      localY = state.cursor.y;
    }

    if (magPanel) {
      const lensRadius = 68;
      const lensCanvasX = magPanel.x + localX;
      const lensCanvasY = magPanel.y + localY;

      ctx.save();
      ctx.beginPath();
      ctx.arc(lensCanvasX, lensCanvasY, lensRadius, 0, Math.PI * 2);
      ctx.clip();

      ctx.fillStyle = COLORS.panelBg;
      ctx.fillRect(lensCanvasX - lensRadius, lensCanvasY - lensRadius, lensRadius * 2, lensRadius * 2);

      // Exact magnification with zero offset drift
      ctx.save();
      ctx.translate(lensCanvasX, lensCanvasY);
      ctx.scale(1.8, 1.8);
      ctx.translate(-localX, -localY);
      const variant = (magPanel === LEFT_PANEL) ? 'left' : 'right';
      drawScene(ctx, round.scene, variant);
      ctx.restore();

      ctx.restore();

      // Lens rim, handle, and center crosshair
      ctx.save();
      ctx.strokeStyle = COLORS.gold;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(lensCanvasX, lensCanvasY, lensRadius, 0, Math.PI * 2);
      ctx.stroke();

      // Handle
      ctx.strokeStyle = COLORS.gold;
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(lensCanvasX + lensRadius * 0.7, lensCanvasY + lensRadius * 0.7);
      ctx.lineTo(lensCanvasX + lensRadius * 1.35, lensCanvasY + lensRadius * 1.35);
      ctx.stroke();

      // Center crosshair
      ctx.fillStyle = COLORS.danger;
      ctx.beginPath();
      ctx.arc(lensCanvasX, lensCanvasY, 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  }

  // --- KEYBOARD CURSOR ---
  if (isPlaying && state.cursor && state.cursor.visible) {
    const curPanel = state.cursor.panel === 'left' ? LEFT_PANEL : RIGHT_PANEL;
    const curX = curPanel.x + state.cursor.x;
    const curY = curPanel.y + state.cursor.y;

    ctx.save();
    ctx.strokeStyle = COLORS.highlight;
    ctx.lineWidth = 2.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(curX, curY, 22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // --- BOTTOM BAR (Two rows: Text row above, Buttons row below) ---
  const bottomBoxY = 568;
  const bottomBoxH = 118;

  ctx.save();
  ctx.fillStyle = COLORS.panelBg;
  ctx.shadowColor = 'rgba(0,0,0,0.4)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = -3;
  ctx.fillRect(36, bottomBoxY, 1208, bottomBoxH);
  ctx.shadowBlur = 0;
  ctx.strokeStyle = COLORS.panelBorder;
  ctx.lineWidth = 2;
  ctx.strokeRect(36, bottomBoxY, 1208, bottomBoxH);

  // Row 1: Message text & controls hint
  ctx.fillStyle = COLORS.paper;
  ctx.font = '14px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const msg = state.message || "Spot the differences between the two pictures.";
  ctx.fillText(msg, 56, bottomBoxY + 18);

  ctx.fillStyle = COLORS.muted;
  ctx.font = '12px sans-serif';
  ctx.fillText("Controls: Mouse / Arrows / WASD, Enter/Space=Find, H=Hint, P=Pause, R=Restart, M=Sound, Tab=Switch Panel", 56, bottomBoxY + 39);

  // Combo indicator placed safely on right side of text row
  const combo = state.combo || 0;
  if (combo > 1) {
    ctx.fillStyle = COLORS.gold;
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(`COMBO x${combo}!`, 1204, bottomBoxY + 24);
  }

  // Row 2: Buttons
  const buttonY = bottomBoxY + 56;
  const buttonH = 40;
  const hintsCount = state.hints !== undefined ? state.hints : SCORING.hintsPerRound;
  const isPaused = state.phase === 'paused';
  const soundOn = state.soundOn !== false;

  let actionLabel = "Continue";
  let actionMuted = false;
  if (state.phase === 'title') actionLabel = "Start Hunt";
  else if (state.phase === 'play') { actionLabel = "Hunt"; actionMuted = true; }
  else if (state.phase === 'roundwin') actionLabel = "Next Round";
  else if (state.phase === 'gamewin') actionLabel = "Play Again";
  else if (state.phase === 'timeup') actionLabel = "Try Again";
  else if (state.phase === 'paused') actionLabel = "Resume";

  const buttonsConfig = [
    { id: "hint", x: 36, width: 130, label: `Hint (${hintsCount})`, disabled: hintsCount <= 0 || !isPlaying },
    { id: "pause", x: 182, width: 110, label: isPaused ? "Resume" : "Pause", disabled: state.phase === 'title' || state.phase === 'gamewin' || state.phase === 'timeup' },
    { id: "restart", x: 308, width: 120, label: "Restart", disabled: state.phase === 'title' },
    { id: "sound", x: 434, width: 110, label: soundOn ? "Sound: ON" : "Sound: OFF", disabled: false },
    { id: "action", x: 996, width: 248, label: actionLabel, disabled: false, primary: !actionMuted, muted: actionMuted }
  ];

  const mouseX = state.mouse ? state.mouse.x : -1000;
  const mouseY = state.mouse ? state.mouse.y : -1000;

  for (let btn of buttonsConfig) {
    const hovered = mouseX >= btn.x && mouseX <= btn.x + btn.width && mouseY >= buttonY && mouseY <= buttonY + buttonH;
    drawButton(ctx, btn.id, btn.x, buttonY, btn.width, buttonH, btn.label, {
      hovered,
      disabled: btn.disabled,
      primary: btn.primary,
      muted: btn.muted
    });
  }

  ctx.restore();

  // --- OVERLAYS (Compact, centered, max width ~520px, max height ~300px, light translucent dim) ---
  if (state.phase !== 'play') {
    ctx.save();
    // Light translucent dim so background panels remain clearly visible
    ctx.fillStyle = 'rgba(18, 20, 32, 0.40)';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    const overlayW = 512;
    const overlayH = 296;
    const overlayX = (CANVAS_WIDTH - overlayW) / 2;
    const overlayY = (CANVAS_HEIGHT - overlayH) / 2;

    // Overlay box shadow & background
    ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
    ctx.shadowBlur = 18;
    ctx.fillStyle = COLORS.panelBg;
    ctx.beginPath();
    ctx.roundRect(overlayX, overlayY, overlayW, overlayH, 12);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = COLORS.gold;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    if (state.phase === 'title') {
      ctx.fillStyle = COLORS.gold;
      ctx.font = 'bold 26px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(GAME_TITLE, CANVAS_WIDTH / 2, overlayY + 34);

      ctx.fillStyle = COLORS.paper;
      ctx.font = '13px sans-serif';
      ctx.fillText(SUBTITLE, CANVAS_WIDTH / 2, overlayY + 56);

      // List 5 round names in two columns
      ctx.font = '12px sans-serif';
      ctx.fillStyle = COLORS.muted;
      const col1X = overlayX + 110;
      const col2X = overlayX + 350;
      const startListY = overlayY + 84;
      const rowGap = 20;

      for (let i = 0; i < ROUNDS.length; i++) {
        const r = ROUNDS[i];
        const isCol2 = i >= 3;
        const xPos = isCol2 ? col2X : col1X;
        const yPos = startListY + (isCol2 ? (i - 3) * rowGap : i * rowGap);
        ctx.textAlign = 'left';
        ctx.fillText(`${r.id}. ${r.name}`, xPos, yPos);
      }

      const startBtnW = 200;
      const startBtnH = 40;
      const startBtnX = CANVAS_WIDTH / 2 - startBtnW / 2;
      const startBtnY = overlayY + 236;
      const isStartHovered = mouseX >= startBtnX && mouseX <= startBtnX + startBtnW && mouseY >= startBtnY && mouseY <= startBtnY + startBtnH;

      drawButton(ctx, 'titleStart', startBtnX, startBtnY, startBtnW, startBtnH, "Start Hunt", { hovered: isStartHovered, primary: true });

    } else if (state.phase === 'paused') {
      ctx.fillStyle = COLORS.gold;
      ctx.font = 'bold 28px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText("Game Paused", CANVAS_WIDTH / 2, overlayY + 65);

      ctx.fillStyle = COLORS.paper;
      ctx.font = '15px sans-serif';
      ctx.fillText("Take a breather. Ready to resume?", CANVAS_WIDTH / 2, overlayY + 120);

      const resBtnW = 200;
      const resBtnH = 40;
      const resBtnX = CANVAS_WIDTH / 2 - resBtnW / 2;
      const resBtnY = overlayY + 200;
      const isResHovered = mouseX >= resBtnX && mouseX <= resBtnX + resBtnW && mouseY >= resBtnY && mouseY <= resBtnY + resBtnH;

      drawButton(ctx, 'resume', resBtnX, resBtnY, resBtnW, resBtnH, "Resume", { hovered: isResHovered, primary: true });

    } else if (state.phase === 'roundwin') {
      ctx.fillStyle = COLORS.gold;
      ctx.font = 'bold 26px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`Round ${round.id} Cleared: ${round.name}`, CANVAS_WIDTH / 2, overlayY + 38);

      // Stars as shapes
      const starsEarned = (state.roundResult && state.roundResult.stars) || 3;
      const starStartX = CANVAS_WIDTH / 2 - 50;
      const starY = overlayY + 82;
      for (let s = 0; s < 3; s++) {
        drawStarShape(ctx, starStartX + s * 50, starY, 18, s < starsEarned, COLORS.gold);
      }

      // Stats row
      ctx.fillStyle = COLORS.paper;
      ctx.font = '14px sans-serif';
      ctx.textAlign = 'center';
      const res = state.roundResult || {};
      const statsText = `Score: +${res.scoreGained || 0}   |   Time Used: ${res.timeUsed || 0}s   |   Mistakes: ${res.mistakes || 0}`;
      ctx.fillText(statsText, CANVAS_WIDTH / 2, overlayY + 148);

      const nextBtnW = 200;
      const nextBtnH = 40;
      const nextBtnX = CANVAS_WIDTH / 2 - nextBtnW / 2;
      const nextBtnY = overlayY + 220;
      const isNextHovered = mouseX >= nextBtnX && mouseX <= nextBtnX + nextBtnW && mouseY >= nextBtnY && mouseY <= nextBtnY + nextBtnH;

      drawButton(ctx, 'nextRound', nextBtnX, nextBtnY, nextBtnW, nextBtnH, "Next Round", { hovered: isNextHovered, primary: true });

    } else if (state.phase === 'gamewin') {
      ctx.fillStyle = COLORS.gold;
      ctx.font = 'bold 28px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText("Campaign Complete!", CANVAS_WIDTH / 2, overlayY + 45);

      ctx.fillStyle = COLORS.paper;
      ctx.font = '16px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`Total Score: ${state.score || 0}`, CANVAS_WIDTH / 2, overlayY + 95);

      const totalStars = state.stars ? state.stars.reduce((a, b) => a + (b || 0), 0) : 0;
      ctx.fillStyle = COLORS.gold;
      ctx.font = '14px sans-serif';
      ctx.fillText(`Total Stars: ${totalStars} / 15`, CANVAS_WIDTH / 2, overlayY + 130);

      const summaryStarStartX = CANVAS_WIDTH / 2 - 60;
      for (let s = 0; s < 5; s++) {
        drawStarShape(ctx, summaryStarStartX + s * 30, overlayY + 165, 12, s < Math.round((totalStars / 15) * 5), COLORS.gold);
      }

      const againBtnW = 200;
      const againBtnH = 40;
      const againBtnX = CANVAS_WIDTH / 2 - againBtnW / 2;
      const againBtnY = overlayY + 225;
      const isAgainHovered = mouseX >= againBtnX && mouseX <= againBtnX + againBtnW && mouseY >= againBtnY && mouseY <= againBtnY + againBtnH;

      drawButton(ctx, 'playAgain', againBtnX, againBtnY, againBtnW, againBtnH, "Play Again", { hovered: isAgainHovered, primary: true });

    } else if (state.phase === 'timeup') {
      ctx.fillStyle = COLORS.danger;
      ctx.font = 'bold 28px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText("Time Ran Out!", CANVAS_WIDTH / 2, overlayY + 65);

      ctx.fillStyle = COLORS.paper;
      ctx.font = '15px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`Differences found: ${diffs.length - remainingCount} / ${diffs.length}`, CANVAS_WIDTH / 2, overlayY + 120);

      const retryBtnW = 200;
      const retryBtnH = 40;
      const retryBtnX = CANVAS_WIDTH / 2 - retryBtnW / 2;
      const retryBtnY = overlayY + 200;
      const isRetryHovered = mouseX >= retryBtnX && mouseX <= retryBtnX + retryBtnW && mouseY >= retryBtnY && mouseY <= retryBtnY + retryBtnH;

      drawButton(ctx, 'tryAgain', retryBtnX, retryBtnY, retryBtnW, retryBtnH, "Try Again", { hovered: isRetryHovered, primary: true });
    }

    ctx.restore();
  }
}
