import { LEFT_PANEL, RIGHT_PANEL, ROUNDS } from './config.js';
import { tryFind, useHint, togglePause, restartRound, advanceRound, startCampaign } from './world.js';

export function buttonAtPoint(x, y) {
  if (x === undefined || y === undefined) return null;
  const buttonY = 624;
  const buttonH = 40;
  if (y >= buttonY && y <= buttonY + buttonH) {
    const buttonsConfig = [
      { id: "hint", x: 36, width: 130 },
      { id: "pause", x: 182, width: 110 },
      { id: "restart", x: 308, width: 120 },
      { id: "sound", x: 434, width: 110 },
      { id: "action", x: 996, width: 248 }
    ];
    for (let btn of buttonsConfig) {
      if (x >= btn.x && x <= btn.x + btn.width) {
        return btn.id;
      }
    }
  }

  // Check overlay center action button areas
  const centerX = 1280 / 2;
  const centerBtnW = 260;
  const centerBtnH = 50;
  const overlayY = (720 - 460) / 2 - 20;
  if (x >= centerX - centerBtnW / 2 && x <= centerX + centerBtnW / 2) {
    if (y >= overlayY + 320 && y <= overlayY + 380) return "action";
  }
  return null;
}

export function canvasPointToPanel(arg1, arg2, arg3) {
  let x, y;
  if (typeof arg1 === 'object' && arg1 !== null && ('tagName' in arg1 || typeof arg1.getBoundingClientRect === 'function')) {
    x = arg2;
    y = arg3;
  } else {
    x = arg1;
    y = arg2;
  }
  if (x === undefined || y === undefined) return null;

  if (x >= LEFT_PANEL.x && x <= LEFT_PANEL.x + LEFT_PANEL.width &&
      y >= LEFT_PANEL.y && y <= LEFT_PANEL.y + LEFT_PANEL.height) {
    return { panel: 'left', x: x - LEFT_PANEL.x, y: y - LEFT_PANEL.y };
  }
  if (x >= RIGHT_PANEL.x && x <= RIGHT_PANEL.x + RIGHT_PANEL.width &&
      y >= RIGHT_PANEL.y && y <= RIGHT_PANEL.y + RIGHT_PANEL.height) {
    return { panel: 'right', x: x - RIGHT_PANEL.x, y: y - RIGHT_PANEL.y };
  }
  return null;
}

export function attachInput(canvas, state, callbacks = {}) {
  if (!canvas || !state) return () => {};

  function getCanvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const clientX = e.clientX !== undefined ? e.clientX : (e.touches && e.touches[0] ? e.touches[0].clientX : 0);
    const clientY = e.clientY !== undefined ? e.clientY : (e.touches && e.touches[0] ? e.touches[0].clientY : 0);
    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;
    return { x, y };
  }

  function handlePointerMove(e) {
    const { x, y } = getCanvasCoords(e);
    if (!state.mouse) state.mouse = { x: 0, y: 0, inside: false };
    state.mouse.x = x;
    state.mouse.y = y;
    const inLeft = x >= LEFT_PANEL.x && x <= LEFT_PANEL.x + LEFT_PANEL.width && y >= LEFT_PANEL.y && y <= LEFT_PANEL.y + LEFT_PANEL.height;
    const inRight = x >= RIGHT_PANEL.x && x <= RIGHT_PANEL.x + RIGHT_PANEL.width && y >= RIGHT_PANEL.y && y <= RIGHT_PANEL.y + RIGHT_PANEL.height;
    state.mouse.inside = inLeft || inRight;

    if (state.cursor) {
      state.cursor.visible = false;
    }
  }

  function handlePointerDown(e) {
    const { x, y } = getCanvasCoords(e);
    if (!state.mouse) state.mouse = { x: 0, y: 0, inside: false };
    state.mouse.x = x;
    state.mouse.y = y;

    // Check buttons
    const btnId = buttonAtPoint(x, y);
    if (btnId) {
      if (btnId === "hint") {
        const hint = useHint(state);
        if (hint) {
          if (callbacks.onHint) callbacks.onHint(hint);
          if (callbacks.playHint) callbacks.playHint(state.soundOn);
        }
      } else if (btnId === "pause") {
        togglePause(state);
        if (callbacks.onPause) callbacks.onPause();
        if (callbacks.playClick) callbacks.playClick(state.soundOn);
      } else if (btnId === "restart") {
        restartRound(state);
        if (callbacks.onRestart) callbacks.onRestart();
        if (callbacks.playClick) callbacks.playClick(state.soundOn);
      } else if (btnId === "sound") {
        state.soundOn = !state.soundOn;
        if (callbacks.onSound) callbacks.onSound(state.soundOn);
        if (callbacks.playClick) callbacks.playClick(state.soundOn);
      } else if (btnId === "action") {
        if (state.phase === 'title') {
          startCampaign(state);
        } else if (state.phase === 'roundwin') {
          advanceRound(state);
        } else if (state.phase === 'gamewin') {
          startCampaign(state);
        } else if (state.phase === 'timeup') {
          restartRound(state);
        } else if (state.phase === 'paused') {
          togglePause(state);
        }
        if (callbacks.onAction) callbacks.onAction();
        if (callbacks.playClick) callbacks.playClick(state.soundOn);
      }
      return;
    }

    // Overlay phase handling if clicked outside bottom bar
    if (state.phase !== 'play') {
      const centerX = 1280 / 2;
      const overlayY = (720 - 460) / 2 - 20;
      if (x >= centerX - 130 && x <= centerX + 130 && y >= overlayY + 320 && y <= overlayY + 380) {
        if (state.phase === 'title') startCampaign(state);
        else if (state.phase === 'roundwin') advanceRound(state);
        else if (state.phase === 'gamewin') startCampaign(state);
        else if (state.phase === 'timeup') restartRound(state);
        else if (state.phase === 'paused') togglePause(state);
        if (callbacks.onAction) callbacks.onAction();
        if (callbacks.playClick) callbacks.playClick(state.soundOn);
      }
      return;
    }

    // Gameplay picture panels check
    if (state.phase === 'play') {
      const panelInfo = canvasPointToPanel(canvas, x, y);
      if (panelInfo) {
        const res = tryFind(state, panelInfo.panel, panelInfo.x, panelInfo.y);
        if (res) {
          if (res.found) {
            if (callbacks.onFind) callbacks.onFind(res);
            if (callbacks.playFind) callbacks.playFind(state.soundOn, state.combo);
          } else {
            if (callbacks.onWrong) callbacks.onWrong(res);
            if (callbacks.playWrong) callbacks.playWrong(state.soundOn);
          }
        }
      }
    }
  }

  function handleKeyDown(e) {
    if (!state) return;
    const key = e.code;

    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyH', 'KeyP', 'KeyR', 'KeyM', 'Tab'].includes(key)) {
      e.preventDefault();
    }

    if (!state.cursor) {
      state.cursor = { panel: 'left', x: LEFT_PANEL.width / 2, y: LEFT_PANEL.height / 2, visible: true };
    }

    const step = e.shiftKey ? 32 : 16;
    if (['ArrowLeft', 'KeyA'].includes(key)) {
      state.cursor.visible = true;
      state.cursor.x -= step;
      if (state.cursor.x < 0) {
        if (state.cursor.panel === 'right') {
          state.cursor.panel = 'left';
          state.cursor.x = LEFT_PANEL.width;
        } else {
          state.cursor.x = 0;
        }
      }
    } else if (['ArrowRight', 'KeyD'].includes(key)) {
      state.cursor.visible = true;
      state.cursor.x += step;
      const currentPanelW = state.cursor.panel === 'left' ? LEFT_PANEL.width : RIGHT_PANEL.width;
      if (state.cursor.x > currentPanelW) {
        if (state.cursor.panel === 'left') {
          state.cursor.panel = 'right';
          state.cursor.x = 0;
        } else {
          state.cursor.x = currentPanelW;
        }
      }
    } else if (['ArrowUp', 'KeyW'].includes(key)) {
      state.cursor.visible = true;
      state.cursor.y = Math.max(0, state.cursor.y - step);
    } else if (['ArrowDown', 'KeyS'].includes(key)) {
      state.cursor.visible = true;
      state.cursor.y = Math.min(LEFT_PANEL.height, state.cursor.y + step);
    } else if (key === 'Tab') {
      state.cursor.visible = true;
      state.cursor.panel = state.cursor.panel === 'left' ? 'right' : 'left';
    } else if (['Enter', 'Space'].includes(key)) {
      if (state.phase === 'play' && state.cursor.visible) {
        const res = tryFind(state, state.cursor.panel, state.cursor.x, state.cursor.y);
        if (res) {
          if (res.found) {
            if (callbacks.onFind) callbacks.onFind(res);
            if (callbacks.playFind) callbacks.playFind(state.soundOn, state.combo);
          } else {
            if (callbacks.onWrong) callbacks.onWrong(res);
            if (callbacks.playWrong) callbacks.playWrong(state.soundOn);
          }
        }
      } else if (state.phase !== 'play') {
        if (state.phase === 'title') startCampaign(state);
        else if (state.phase === 'roundwin') advanceRound(state);
        else if (state.phase === 'gamewin') startCampaign(state);
        else if (state.phase === 'timeup') restartRound(state);
        else if (state.phase === 'paused') togglePause(state);
        if (callbacks.onAction) callbacks.onAction();
      }
    } else if (key === 'KeyH') {
      const hint = useHint(state);
      if (hint) {
        if (callbacks.onHint) callbacks.onHint(hint);
        if (callbacks.playHint) callbacks.playHint(state.soundOn);
      }
    } else if (key === 'KeyP') {
      if (state.phase === 'play' || state.phase === 'paused') {
        togglePause(state);
        if (callbacks.onPause) callbacks.onPause();
      }
    } else if (key === 'KeyR') {
      if (state.phase !== 'title') {
        restartRound(state);
        if (callbacks.onRestart) callbacks.onRestart();
      }
    } else if (key === 'KeyM') {
      state.soundOn = !state.soundOn;
      if (callbacks.onSound) callbacks.onSound(state.soundOn);
    }
  }

  canvas.addEventListener('pointermove', handlePointerMove);
  canvas.addEventListener('pointerdown', handlePointerDown);
  window.addEventListener('keydown', handleKeyDown);

  return function detach() {
    canvas.removeEventListener('pointermove', handlePointerMove);
    canvas.removeEventListener('pointerdown', handlePointerDown);
    window.removeEventListener('keydown', handleKeyDown);
  };
}
