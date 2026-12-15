/**
 * scenes.js - Scene Difference Definitions and Rich Procedural Artwork Rendering
 */

export function getSceneDifferences(sceneId) {
  switch (sceneId) {
    case "market":
      return [
        { id: "m1", x: 120, y: 92, r: 27, kind: "color", label: "Hanging lantern color" },
        { id: "m2", x: 432, y: 214, r: 25, kind: "presence", label: "Cat on awning" },
        { id: "m3", x: 300, y: 152, r: 32, kind: "text", label: "Shop sign text" },
        { id: "m4", x: 502, y: 84, r: 25, kind: "presence", label: "Balloon in sky" },
        { id: "m5", x: 182, y: 342, r: 29, kind: "item", label: "Fruit in basket" }
      ];
    case "harbor":
      return [
        { id: "h1", x: 96, y: 120, r: 26, kind: "color", label: "Lighthouse light glow" },
        { id: "h2", x: 286, y: 252, r: 28, kind: "stripe", label: "Sailboat sail stripe" },
        { id: "h3", x: 470, y: 96, r: 24, kind: "presence", label: "Flying gull" },
        { id: "h4", x: 392, y: 318, r: 25, kind: "color", label: "Harbour flag color" },
        { id: "h5", x: 150, y: 330, r: 26, kind: "light", label: "Pier lamp lit status" },
        { id: "h6", x: 520, y: 360, r: 24, kind: "position", label: "Water buoy position" }
      ];
    case "teahouse":
      return [
        { id: "t1", x: 140, y: 110, r: 24, kind: "color", label: "Paper lantern color" },
        { id: "t2", x: 330, y: 190, r: 27, kind: "silhouette", label: "Round window silhouette" },
        { id: "t3", x: 470, y: 150, r: 24, kind: "presence", label: "Bird on pine branch" },
        { id: "t4", x: 210, y: 300, r: 26, kind: "light", label: "Stone lantern flame" },
        { id: "t5", x: 420, y: 330, r: 28, kind: "shape", label: "Pond ripples pattern" },
        { id: "t6", x: 90, y: 360, r: 25, kind: "presence", label: "Ribbon on fence post" },
        { id: "t7", x: 520, y: 250, r: 24, kind: "shape", label: "Roof ridge ornament" }
      ];
    case "observatory":
      return [
        { id: "o1", x: 110, y: 84, r: 24, kind: "orientation", label: "Crescent moon phase" },
        { id: "o2", x: 300, y: 140, r: 26, kind: "count", label: "Constellation star count" },
        { id: "o3", x: 450, y: 200, r: 27, kind: "angle", label: "Telescope angle" },
        { id: "o4", x: 180, y: 280, r: 25, kind: "light", label: "Dome window lit status" },
        { id: "o5", x: 380, y: 320, r: 24, kind: "shape", label: "Path lamp glow shape" },
        { id: "o6", x: 520, y: 110, r: 23, kind: "presence", label: "Ringed planet" },
        { id: "o7", x: 80, y: 350, r: 26, kind: "presence", label: "Owl in pine tree" },
        { id: "o8", x: 260, y: 380, r: 25, kind: "direction", label: "Signpost arrow direction" }
      ];
    case "festival":
      return [
        { id: "f1", x: 90, y: 90, r: 22, kind: "color", label: "String lantern color" },
        { id: "f2", x: 220, y: 130, r: 23, kind: "count", label: "Firework ray count" },
        { id: "f3", x: 360, y: 96, r: 22, kind: "color", label: "String flag color" },
        { id: "f4", x: 500, y: 150, r: 24, kind: "color", label: "Ferris wheel cabin color" },
        { id: "f5", x: 150, y: 250, r: 24, kind: "stripe", label: "Stall canopy stripe" },
        { id: "f6", x: 320, y: 280, r: 23, kind: "state", label: "Paper fan open/closed" },
        { id: "f7", x: 470, y: 300, r: 24, kind: "pattern", label: "Drum pattern" },
        { id: "f8", x: 240, y: 360, r: 22, kind: "count", label: "Confetti extra piece" },
        { id: "f9", x: 430, y: 390, r: 23, kind: "color", label: "Ground lantern temperature" }
      ];
    default:
      return getSceneDifferences("market");
  }
}

export function drawScene(ctx, sceneId, variant) {
  ctx.save();
  const w = 588;
  const h = 452;

  // Clip to panel boundaries
  ctx.beginPath();
  ctx.rect(0, 0, w, h);
  ctx.clip();

  switch (sceneId) {
    case "market":
      drawMarketScene(ctx, w, h, variant);
      break;
    case "harbor":
      drawHarborScene(ctx, w, h, variant);
      break;
    case "teahouse":
      drawTeahouseScene(ctx, w, h, variant);
      break;
    case "observatory":
      drawObservatoryScene(ctx, w, h, variant);
      break;
    case "festival":
      drawFestivalScene(ctx, w, h, variant);
      break;
    default:
      drawMarketScene(ctx, w, h, variant);
      break;
  }

  ctx.restore();
}

// ==========================================
// REUSABLE ART HELPERS
// ==========================================

function drawCloud(ctx, x, y, scale = 1, color = "rgba(255,255,255,0.75)") {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, 16 * scale, 0, Math.PI * 2);
  ctx.arc(x + 14 * scale, y - 6 * scale, 12 * scale, 0, Math.PI * 2);
  ctx.arc(x + 28 * scale, y, 14 * scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawStar(ctx, cx, cy, spikes, outerRadius, innerRadius, fillStyle) {
  let rot = (Math.PI / 2) * 3;
  let x = cx;
  let y = cy;
  let step = Math.PI / spikes;

  ctx.save();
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
  ctx.fillStyle = fillStyle;
  ctx.fill();
  ctx.restore();
}

function drawPineTree(ctx, x, y, width, height, color) {
  ctx.save();
  // Trunk with shadow
  ctx.fillStyle = "#3d2817";
  ctx.fillRect(x - width * 0.12, y, width * 0.24, height * 0.35);

  // Multi-tier foliage with needle cluster texture
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - height * 0.75);
  ctx.lineTo(x + width * 0.55, y - height * 0.3);
  ctx.lineTo(x + width * 0.3, y - height * 0.3);
  ctx.lineTo(x + width * 0.75, y + height * 0.1);
  ctx.lineTo(x + width * 0.45, y + height * 0.1);
  ctx.lineTo(x + width * 0.65, y + height * 0.5);
  ctx.lineTo(x - width * 0.65, y + height * 0.5);
  ctx.lineTo(x - width * 0.45, y + height * 0.1);
  ctx.lineTo(x - width * 0.75, y + height * 0.1);
  ctx.lineTo(x - width * 0.3, y - height * 0.3);
  ctx.lineTo(x - width * 0.55, y - height * 0.3);
  ctx.closePath();
  ctx.fill();

  // Subtle needle texture lines
  ctx.strokeStyle = "rgba(255,255,255,0.2)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x, y - height * 0.6); ctx.lineTo(x - width * 0.2, y - height * 0.4);
  ctx.moveTo(x, y - height * 0.3); ctx.lineTo(x + width * 0.2, y - height * 0.1);
  ctx.stroke();

  ctx.strokeStyle = "rgba(0,0,0,0.25)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

function drawGull(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = "#f1faee";
  ctx.lineWidth = 2.5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 20, y + 4);
  ctx.quadraticCurveTo(x - 10, y - 8, x, y + 2);
  ctx.quadraticCurveTo(x + 10, y - 8, x + 20, y + 4);
  ctx.stroke();
  ctx.restore();
}

function drawLantern(ctx, x, y, radius, color, lit = true) {
  ctx.save();
  if (lit) {
    const glow = ctx.createRadialGradient(x, y, 2, x, y, radius * 1.8);
    glow.addColorStop(0, "rgba(255, 230, 150, 0.6)");
    glow.addColorStop(1, "rgba(255, 180, 50, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, radius * 1.8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Lantern body
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#2b2d42";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Cap and bottom ring
  ctx.fillStyle = "#2b2d42";
  ctx.fillRect(x - radius * 0.4, y - radius - 6, radius * 0.8, 6);
  ctx.fillRect(x - radius * 0.3, y + radius, radius * 0.6, 5);
  ctx.restore();
}

function drawWindow(ctx, x, y, width, height, lit = true) {
  ctx.save();
  ctx.fillStyle = lit ? "#ffb703" : "#1f2937";
  ctx.fillRect(x, y, width, height);
  ctx.strokeStyle = "#2b2d42";
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, width, height);

  // Pane crossbars
  ctx.beginPath();
  ctx.moveTo(x + width / 2, y);
  ctx.lineTo(x + width / 2, y + height);
  ctx.moveTo(x, y + height / 2);
  ctx.lineTo(x + width, y + height / 2);
  ctx.stroke();
  ctx.restore();
}

function drawFlag(ctx, x, y, color) {
  ctx.save();
  ctx.strokeStyle = "#2b2d42";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x, y - 40);
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - 40);
  ctx.lineTo(x + 30, y - 28);
  ctx.lineTo(x, y - 16);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawFigure(ctx, x, y, color) {
  ctx.save();
  ctx.fillStyle = color;
  // Head
  ctx.beginPath();
  ctx.arc(x, y - 24, 8, 0, Math.PI * 2);
  ctx.fill();
  // Body robe with shading
  ctx.beginPath();
  ctx.moveTo(x - 10, y + 16);
  ctx.lineTo(x - 6, y - 14);
  ctx.lineTo(x + 6, y - 14);
  ctx.lineTo(x + 10, y + 16);
  ctx.closePath();
  ctx.fill();
  // Arms / accessory hint
  ctx.strokeStyle = "rgba(0,0,0,0.3)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();
}


// ==========================================
// SCENE 1: LANTERN MARKET DAWN
// ==========================================
function drawMarketScene(ctx, w, h, variant) {
  // Rich layered sky gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.55);
  skyGrad.addColorStop(0, "#ffb7a5");
  skyGrad.addColorStop(0.4, "#ffd8be");
  skyGrad.addColorStop(0.8, "#ffe5d9");
  skyGrad.addColorStop(1, "#a8dadc");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // Warm glowing dawn sun
  const sunGrad = ctx.createRadialGradient(460, 100, 5, 460, 100, 50);
  sunGrad.addColorStop(0, "#fffbf0");
  sunGrad.addColorStop(0.5, "#ffb703");
  sunGrad.addColorStop(1, "rgba(255, 183, 3, 0)");
  ctx.fillStyle = sunGrad;
  ctx.beginPath();
  ctx.arc(460, 100, 50, 0, Math.PI * 2);
  ctx.fill();

  // Distant layered rooftops & hills
  ctx.fillStyle = "#457b9d";
  ctx.beginPath();
  ctx.moveTo(0, 240);
  ctx.lineTo(70, 195);
  ctx.lineTo(150, 225);
  ctx.lineTo(250, 175);
  ctx.lineTo(360, 235);
  ctx.lineTo(470, 185);
  ctx.lineTo(w, 230);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Midground buildings facade (y = 150 to 300) with detailed roof lines and wooden planks
  ctx.fillStyle = "#e9d8a6";
  ctx.fillRect(30, 150, 230, 150);
  ctx.fillStyle = "#ca6702";
  ctx.fillRect(280, 140, 270, 160);

  // Roof lines & tile layers
  ctx.fillStyle = "#9b2226";
  ctx.fillRect(20, 140, 250, 14);
  ctx.fillRect(270, 130, 290, 14);
  // Vertical wooden plank lines on buildings
  ctx.strokeStyle = "rgba(0,0,0,0.15)";
  ctx.lineWidth = 1.5;
  for (let bx = 50; bx < 250; bx += 30) {
    ctx.beginPath(); ctx.moveTo(bx, 164); ctx.lineTo(bx, 300); ctx.stroke();
  }
  for (let bx = 300; bx < 530; bx += 35) {
    ctx.beginPath(); ctx.moveTo(bx, 154); ctx.lineTo(bx, 300); ctx.stroke();
  }

  // Shop windows with frames, doors, and hanging signs
  drawWindow(ctx, 60, 180, 45, 55, true);
  drawWindow(ctx, 160, 180, 45, 55, true);
  drawWindow(ctx, 320, 170, 50, 60, true);
  drawWindow(ctx, 430, 170, 50, 60, true);

  // Shop wooden doors
  ctx.fillStyle = "#582f0e";
  ctx.fillRect(115, 230, 35, 70);
  ctx.strokeStyle = "#2b2d42";
  ctx.lineWidth = 2;
  ctx.strokeRect(115, 230, 35, 70);
  // Door knob
  ctx.fillStyle = "#ffb703";
  ctx.beginPath(); ctx.arc(142, 265, 3, 0, Math.PI * 2); ctx.fill();

  // Cobbled street pattern across the whole lower area (y = 300 to h) so no flat empty ground remains
  ctx.fillStyle = "#e9edc9";
  ctx.fillRect(0, 300, w, h - 300);

  ctx.strokeStyle = "#ccd5ae";
  ctx.lineWidth = 2;
  for (let py = 315; py < h; py += 22) {
    ctx.beginPath();
    ctx.moveTo(0, py);
    ctx.lineTo(w, py);
    ctx.stroke();
  }
  for (let px = 0; px < w; px += 35) {
    ctx.beginPath();
    ctx.moveTo(px, 300);
    ctx.lineTo(px, h);
    ctx.stroke();
  }
  // Cobblestone stone dots
  ctx.fillStyle = "#b5c99a";
  for (let cx = 20; cx < w; cx += 50) {
    for (let cy = 315; cy < h; cy += 30) {
      ctx.beginPath();
      ctx.arc(cx + ((cy * 7) % 20), cy + ((cx * 3) % 15), 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Hanging string across top
  ctx.strokeStyle = "#2b2d42";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, 90);
  ctx.quadraticCurveTo(w / 2, 140, w, 90);
  ctx.stroke();

  // --- DIFFERENCE M1: Hanging lantern color at (120, 92) r=27 ---
  const lanternColorM1 = (variant === "left") ? "#e71d36" : "#2ec4b6";
  drawLantern(ctx, 120, 92, 20, lanternColorM1, true);

  // Other identical string lanterns
  drawLantern(ctx, 260, 102, 18, "#e9c46a", true);
  drawLantern(ctx, 400, 102, 18, "#f4a261", true);

  // --- DIFFERENCE M3: Shop sign text at (300, 152) r=32 ---
  ctx.fillStyle = "#dda15e";
  ctx.fillRect(260, 130, 80, 40);
  ctx.strokeStyle = "#bc6c25";
  ctx.lineWidth = 3;
  ctx.strokeRect(260, 130, 80, 40);

  ctx.fillStyle = "#2b2d42";
  ctx.font = "bold 22px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const signText = (variant === "left") ? "TEA" : "PIE";
  ctx.fillText(signText, 300, 150);

  // Awning over right shop
  ctx.fillStyle = "#e76f51";
  ctx.beginPath();
  ctx.moveTo(270, 175);
  ctx.lineTo(540, 175);
  ctx.lineTo(560, 215);
  ctx.lineTo(250, 215);
  ctx.closePath();
  ctx.fill();

  // Awning white stripes
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(320, 175); ctx.lineTo(310, 215);
  ctx.moveTo(400, 175); ctx.lineTo(405, 215);
  ctx.moveTo(480, 175); ctx.lineTo(495, 215);
  ctx.stroke();

  // --- DIFFERENCE M2: Cat on awning at (432, 214) r=25 (left panel only) ---
  if (variant === "left") {
    // Recognisable small cat with ears, tail and body sitting on awning
    ctx.fillStyle = "#e07a5f";
    ctx.beginPath();
    ctx.ellipse(432, 216, 16, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    // Cat head
    ctx.beginPath();
    ctx.arc(420, 210, 8, 0, Math.PI * 2);
    ctx.fill();
    // Ears
    ctx.beginPath();
    ctx.moveTo(415, 203); ctx.lineTo(412, 194); ctx.lineTo(418, 201);
    ctx.moveTo(422, 203); ctx.lineTo(427, 194); ctx.lineTo(423, 201);
    ctx.fill();
    // Tail
    ctx.strokeStyle = "#c86d51";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(446, 220);
    ctx.quadraticCurveTo(456, 226, 452, 212);
    ctx.stroke();
  }

  // --- DIFFERENCE M4: Balloon in sky at (502, 84) r=25 ---
  if (variant === "right") {
    drawStar(ctx, 502, 84, 5, 22, 10, "#e71d36");
    ctx.strokeStyle = "#8d99ae";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(502, 106);
    ctx.quadraticCurveTo(490, 140, 502, 180);
    ctx.stroke();
  } else {
    drawCloud(ctx, 492, 82, 0.85, "rgba(255,255,255,0.7)");
  }

  // Foreground crates, sacks & baskets across full width (y = 330 to 420)
  ctx.fillStyle = "#b08968";
  ctx.fillRect(70, 330, 70, 60);
  ctx.strokeStyle = "#7f5539";
  ctx.lineWidth = 2;
  ctx.strokeRect(70, 330, 70, 60);
  ctx.beginPath();
  ctx.moveTo(70, 330); ctx.lineTo(140, 390);
  ctx.moveTo(140, 330); ctx.lineTo(70, 390);
  ctx.stroke();

  // Sacks next to crate
  ctx.fillStyle = "#dda15e";
  ctx.beginPath();
  ctx.ellipse(380, 370, 30, 22, 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#bc6c25";
  ctx.lineWidth = 2;
  ctx.stroke();

  // --- DIFFERENCE M5: Fruit in basket at (182, 342) r=29 ---
  // Woven basket base with visible woven texture lines
  ctx.fillStyle = "#dda15e";
  ctx.beginPath();
  ctx.arc(182, 350, 26, Math.PI, 0, false);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#bc6c25";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(162, 345); ctx.quadraticCurveTo(182, 360, 202, 345);
  ctx.moveTo(166, 338); ctx.quadraticCurveTo(182, 350, 198, 338);
  ctx.moveTo(170, 355); ctx.quadraticCurveTo(182, 365, 194, 355);
  ctx.stroke();

  // Fruit inside basket with visible fruit circles & stems
  const fruitFill = (variant === "left") ? "#e71d36" : "#52b788";
  for (let fx of [170, 182, 194]) {
    ctx.fillStyle = fruitFill;
    ctx.beginPath();
    ctx.arc(fx, 342, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#2b2d42";
    ctx.lineWidth = 1;
    ctx.stroke();
    // Stem
    ctx.fillStyle = "#386641";
    ctx.fillRect(fx - 1, 331, 2, 4);
  }

  // Foreground barrel on right
  ctx.fillStyle = "#99582a";
  ctx.beginPath();
  ctx.ellipse(490, 360, 35, 45, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#5f370e";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#2b2d42";
  ctx.beginPath();
  ctx.moveTo(458, 340); ctx.lineTo(522, 340);
  ctx.moveTo(455, 380); ctx.lineTo(525, 380);
  ctx.stroke();
}


// ==========================================
// SCENE 2: HARBOR AT DUSK
// ==========================================
function drawHarborScene(ctx, w, h, variant) {
  // Rich twilight sky gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.5);
  skyGrad.addColorStop(0, "#1a1c29");
  skyGrad.addColorStop(0.5, "#4a3b5c");
  skyGrad.addColorStop(1, "#b56576");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h * 0.5);

  // Sparkling star field in upper sky
  ctx.fillStyle = "#ffffff";
  for (let [sx, sy] of [[60, 40], [180, 50], [300, 30], [420, 60], [530, 45], [240, 90]]) {
    ctx.fillRect(sx, sy, 2, 2);
  }

  // Water gradient filling lower half with wave lines and reflections
  const waterGrad = ctx.createLinearGradient(0, h * 0.5, 0, h);
  waterGrad.addColorStop(0, "#1d3557");
  waterGrad.addColorStop(0.5, "#2b4c7e");
  waterGrad.addColorStop(1, "#457b9d");
  ctx.fillStyle = waterGrad;
  ctx.fillRect(0, h * 0.5, w, h * 0.5);

  // Wave lines across water
  ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
  ctx.lineWidth = 1.5;
  for (let wy = 240; wy < h; wy += 22) {
    ctx.beginPath();
    for (let wx = 0; wx < w; wx += 35) {
      ctx.moveTo(wx, wy);
      ctx.quadraticCurveTo(wx + 10, wy - 6, wx + 20, wy);
      ctx.quadraticCurveTo(wx + 30, wy + 6, wx + 40, wy);
    }
    ctx.stroke();
  }

  // Water reflections below lighthouse and boats
  ctx.fillStyle = "rgba(255, 183, 3, 0.2)";
  ctx.fillRect(80, h * 0.5, 40, h * 0.5);
  ctx.fillRect(270, h * 0.5, 50, h * 0.5);

  // Distant coastal cliffs & hills
  ctx.fillStyle = "#111d2e";
  ctx.beginPath();
  ctx.moveTo(0, h * 0.5);
  ctx.lineTo(130, 200);
  ctx.lineTo(260, 220);
  ctx.lineTo(400, 190);
  ctx.lineTo(w, 230);
  ctx.lineTo(w, h * 0.5);
  ctx.closePath();
  ctx.fill();

  // Lighthouse rocks with detailed shaded stones
  ctx.fillStyle = "#212529";
  ctx.beginPath();
  ctx.moveTo(0, 290);
  ctx.lineTo(130, 290);
  ctx.lineTo(160, h * 0.5);
  ctx.lineTo(0, h * 0.5);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#343a40";
  ctx.beginPath();
  ctx.moveTo(10, 290); ctx.lineTo(50, 275); ctx.lineTo(70, 290); ctx.closePath();
  ctx.moveTo(60, 340); ctx.lineTo(100, 310); ctx.lineTo(120, 340); ctx.closePath();
  ctx.fill();

  // Lighthouse tower structure
  ctx.fillStyle = "#f8f9fa";
  ctx.fillRect(76, 140, 40, 150);
  // Red stripes on lighthouse
  ctx.fillStyle = "#e63946";
  ctx.fillRect(76, 175, 40, 25);
  ctx.fillRect(76, 235, 40, 25);

  // Gallery (railing / platform below light)
  ctx.fillStyle = "#212529";
  ctx.fillRect(70, 134, 52, 8);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(70, 134); ctx.lineTo(70, 126);
  ctx.moveTo(122, 134); ctx.lineTo(122, 126);
  ctx.stroke();

  // --- DIFFERENCE H1: Lighthouse light glow at (96, 120) r=26 ---
  const lhColor = (variant === "left") ? "#ffb703" : "#8ecae6";
  const lhGlow = ctx.createRadialGradient(96, 120, 2, 96, 120, 32);
  lhGlow.addColorStop(0, "#ffffff");
  lhGlow.addColorStop(0.4, lhColor);
  lhGlow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = lhGlow;
  ctx.beginPath();
  ctx.arc(96, 120, 32, 0, Math.PI * 2);
  ctx.fill();

  // Lighthouse roof cap
  ctx.fillStyle = "#212529";
  ctx.beginPath();
  ctx.moveTo(96, 90); ctx.lineTo(120, 114); ctx.lineTo(72, 114); ctx.closePath();
  ctx.fill();

  // --- DIFFERENCE H3: Flying gull at (470, 96) r=24 ---
  if (variant === "left") {
    drawGull(ctx, 470, 96);
  }

  // Sailboats with hulls, masts, rigging lines and sails
  ctx.fillStyle = "#1d3557";
  ctx.beginPath();
  ctx.moveTo(240, 275);
  ctx.lineTo(330, 275);
  ctx.lineTo(310, 300);
  ctx.lineTo(260, 300);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#0f172a";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Mast & rigging lines
  ctx.strokeStyle = "#333333";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(290, 275);
  ctx.lineTo(290, 185);
  ctx.stroke();

  // Rigging diagonals
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(290, 195); ctx.lineTo(260, 275);
  ctx.moveTo(290, 195); ctx.lineTo(325, 275);
  ctx.stroke();

  // --- DIFFERENCE H2: Sailboat sail stripe at (286, 252) r=28 ---
  ctx.fillStyle = "#f1faee";
  ctx.beginPath();
  ctx.moveTo(292, 190);
  ctx.lineTo(338, 265);
  ctx.lineTo(292, 265);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  if (variant === "left") {
    ctx.fillStyle = "#e06d53";
    ctx.beginPath();
    ctx.moveTo(302, 220);
    ctx.lineTo(324, 255);
    ctx.lineTo(314, 255);
    ctx.lineTo(296, 225);
    ctx.closePath();
    ctx.fill();
  }

  // Wooden pier spanning from right with posts, lamps and crates
  ctx.fillStyle = "#7f5539";
  ctx.fillRect(340, 310, 248, 22);
  ctx.strokeStyle = "#5f370e";
  ctx.lineWidth = 2;
  ctx.strokeRect(340, 310, 248, 22);

  // Pier support posts extending into water
  for (let px of [360, 430, 500, 570]) {
    ctx.fillRect(px, 322, 14, 90);
    ctx.strokeRect(px, 322, 14, 90);
  }

  // Crate on pier
  ctx.fillStyle = "#b08968";
  ctx.fillRect(440, 275, 40, 35);
  ctx.strokeStyle = "#5f370e";
  ctx.lineWidth = 2;
  ctx.strokeRect(440, 275, 40, 35);

  // --- DIFFERENCE H4: Harbour flag color at (392, 318) r=25 ---
  ctx.strokeStyle = "#2b2d42";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(392, 310);
  ctx.lineTo(392, 255);
  ctx.stroke();
  const flagColor = (variant === "left") ? "#e5a93b" : "#7209b7";
  drawFlag(ctx, 392, 295, flagColor);

  // --- DIFFERENCE H5: Pier lamp lit status at (150, 330) r=26 ---
  ctx.fillStyle = "#654321";
  ctx.fillRect(144, 325, 14, 75);
  const pierLampLit = (variant === "left");
  drawLantern(ctx, 150, 315, 12, pierLampLit ? "#ffb703" : "#495057", pierLampLit);

  // --- DIFFERENCE H6: Water buoy position at (520, 360) r=24 ---
  const buoyX = (variant === "left") ? 520 : 540;
  const buoyY = (variant === "left") ? 360 : 380;
  ctx.fillStyle = "#e63946";
  ctx.beginPath();
  ctx.arc(buoyX, buoyY, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#2b2d42";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(buoyX - 11, buoyY - 3, 22, 6);
  ctx.fillStyle = "#ffb703";
  ctx.beginPath();
  ctx.arc(buoyX, buoyY - 14, 4, 0, Math.PI * 2);
  ctx.fill();
}


// ==========================================
// SCENE 3: FOREST TEA HOUSE
// ==========================================
function drawTeahouseScene(ctx, w, h, variant) {
  // Layered green hills sky gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
  skyGrad.addColorStop(0, "#d8f3dc");
  skyGrad.addColorStop(0.35, "#b7e4c7");
  skyGrad.addColorStop(1, "#52b788");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // Rolling hill back layer
  ctx.fillStyle = "#40916c";
  ctx.beginPath();
  ctx.moveTo(0, 210);
  ctx.quadraticCurveTo(160, 130, 330, 190);
  ctx.quadraticCurveTo(470, 240, w, 170);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Rolling hill front layer
  ctx.fillStyle = "#2d6a4f";
  ctx.beginPath();
  ctx.moveTo(0, 270);
  ctx.quadraticCurveTo(210, 210, 410, 290);
  ctx.quadraticCurveTo(510, 320, w, 250);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Layered pine trees with trunk and needle clusters
  drawPineTree(ctx, 420, 195, 52, 95, "#1b4332");
  drawPineTree(ctx, 475, 205, 46, 85, "#1b4332");
  drawPineTree(ctx, 80, 220, 40, 75, "#1b4332");

  // Main Teahouse structure with wooden wall planks
  ctx.fillStyle = "#b08968";
  ctx.fillRect(170, 160, 230, 150);
  ctx.strokeStyle = "#5f370e";
  ctx.lineWidth = 3;
  ctx.strokeRect(170, 160, 230, 150);

  // Vertical wooden wall planks texture
  ctx.strokeStyle = "rgba(0,0,0,0.2)";
  ctx.lineWidth = 1.5;
  for (let wx = 190; wx < 390; wx += 25) {
    ctx.beginPath(); ctx.moveTo(wx, 210); ctx.lineTo(wx, 310); ctx.stroke();
  }

  // Pagoda Tiled Roof with roof tile lines
  ctx.fillStyle = "#3a5a40";
  ctx.beginPath();
  ctx.moveTo(145, 160);
  ctx.lineTo(285, 100);
  ctx.lineTo(425, 160);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Roof tile horizontal lines
  ctx.strokeStyle = "#2d4a34";
  ctx.lineWidth = 2;
  for (let ry = 118; ry < 155; ry += 12) {
    ctx.beginPath();
    ctx.moveTo(285 - (ry - 100) * 0.8, ry);
    ctx.lineTo(285 + (ry - 100) * 0.8, ry);
    ctx.stroke();
  }

  // Teahouse veranda and door
  ctx.fillStyle = "#582f0e";
  ctx.fillRect(250, 240, 50, 70);
  ctx.strokeRect(250, 240, 50, 70);
  ctx.fillStyle = "#ffb703";
  ctx.beginPath(); ctx.arc(292, 275, 3, 0, Math.PI * 2); ctx.fill();

  // Secondary pavilion on right for T7 ornament
  ctx.fillStyle = "#dda15e";
  ctx.fillRect(490, 230, 64, 50);
  ctx.strokeStyle = "#bc6c25";
  ctx.lineWidth = 2;
  ctx.strokeRect(490, 230, 64, 50);

  ctx.fillStyle = "#3a5a40";
  ctx.beginPath();
  ctx.moveTo(475, 230);
  ctx.lineTo(522, 195);
  ctx.lineTo(569, 230);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // --- DIFFERENCE T7: Roof ridge ornament at (520, 250) ---
  if (variant === "left") {
    ctx.fillStyle = "#e9c46a";
    ctx.beginPath();
    ctx.arc(522, 190, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#3a5a40";
    ctx.beginPath();
    ctx.arc(526, 190, 9, 0, Math.PI * 2);
    ctx.fill();
  } else {
    drawStar(ctx, 522, 190, 5, 13, 6, "#e9c46a");
  }

  // --- DIFFERENCE T1: Paper lantern at (140, 110) r=24 ---
  const lanternColorT1 = (variant === "left") ? "#f7f4eb" : "#ffb5a7";
  drawLantern(ctx, 140, 110, 18, lanternColorT1, true);

  // --- DIFFERENCE T2: Round window silhouette at (330, 190) r=27 ---
  ctx.fillStyle = "#1d3557";
  ctx.beginPath();
  ctx.arc(330, 190, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#dda15e";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Silhouette inside window: Left = teapot, Right = cup
  ctx.fillStyle = "#e9c46a";
  if (variant === "left") {
    // Teapot silhouette
    ctx.beginPath();
    ctx.arc(330, 192, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(322, 185, 16, 4);
    ctx.fillRect(337, 189, 4, 6);
  } else {
    // Cup silhouette
    ctx.fillRect(320, 183, 20, 14);
    ctx.beginPath();
    ctx.arc(340, 188, 5, -Math.PI/2, Math.PI/2, false);
    ctx.strokeStyle = "#e9c46a";
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // --- DIFFERENCE T3: Bird on pine branch at (470, 150) r=24 ---
  ctx.strokeStyle = "#2d6a4f";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(430, 160);
  ctx.lineTo(510, 135);
  ctx.stroke();

  if (variant === "left") {
    ctx.fillStyle = "#e76f51";
    ctx.beginPath();
    ctx.ellipse(470, 146, 9, 6, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(477, 141, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Garden stones, grass tufts, pond reeds and lily pads filling bottom (y = 310 to h)
  ctx.fillStyle = "#d8f3dc";
  ctx.fillRect(0, 310, w, h - 310);

  // Grass tufts across ground
  ctx.strokeStyle = "#40916c";
  ctx.lineWidth = 2;
  for (let gx = 30; gx < w; gx += 45) {
    ctx.beginPath();
    ctx.moveTo(gx, 350); ctx.lineTo(gx - 5, 335);
    ctx.moveTo(gx, 350); ctx.lineTo(gx, 332);
    ctx.moveTo(gx, 350); ctx.lineTo(gx + 5, 335);
    ctx.stroke();
  }

  // Stepping stones
  ctx.fillStyle = "#adb5bd";
  for (let sy = 330; sy < h; sy += 26) {
    ctx.beginPath();
    ctx.ellipse(150 + ((sy * 3) % 70), sy, 22, 12, 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#6c757d";
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Stone lantern drawn as a proper stacked stone lantern with a cap, light box and base (at 210, 300)
  ctx.fillStyle = "#6c757d";
  ctx.fillRect(202, 315, 16, 40); // Base pillar
  ctx.fillRect(194, 290, 32, 25); // Light box
  ctx.strokeRect(194, 290, 32, 25);
  // Lantern Cap
  ctx.beginPath();
  ctx.moveTo(190, 290); ctx.lineTo(210, 275); ctx.lineTo(230, 290); ctx.closePath();
  ctx.fillStyle = "#495057";
  ctx.fill();
  ctx.stroke();

  // --- DIFFERENCE T4: Stone lantern flame at (210, 300) r=26 ---
  const flameLit = (variant === "left");
  ctx.fillStyle = flameLit ? "#ffb703" : "#343a40";
  ctx.beginPath();
  ctx.arc(210, 302, 8, 0, Math.PI * 2);
  ctx.fill();

  // --- DIFFERENCE T5: Pond ripples pattern at (420, 330) r=28 ---
  // Pond with lily pads and reeds
  ctx.fillStyle = "#a8dadc";
  ctx.beginPath();
  ctx.ellipse(420, 350, 65, 32, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#457b9d";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Lily pads on pond
  ctx.fillStyle = "#2d6a4f";
  ctx.beginPath();
  ctx.arc(395, 342, 8, 0.5, Math.PI * 1.7);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(445, 360, 10, 0.2, Math.PI * 1.5);
  ctx.fill();

  // Pond reeds
  ctx.strokeStyle = "#2b2d42";
  ctx.lineWidth = 2;
  for (let rx of [370, 465]) {
    ctx.beginPath();
    ctx.moveTo(rx, 360); ctx.lineTo(rx - 2, 325);
    ctx.moveTo(rx + 4, 362); ctx.lineTo(rx + 6, 320);
    ctx.stroke();
    // Reed head
    ctx.fillStyle = "#7f5539";
    ctx.fillRect(rx - 4, 324, 4, 12);
  }

  if (variant === "left") {
    ctx.beginPath();
    ctx.arc(420, 350, 22, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(412, 350, 18, 0, Math.PI * 2);
    ctx.arc(428, 350, 18, 0, Math.PI * 2);
    ctx.stroke();
  }

  // --- DIFFERENCE T6: Ribbon on fence post at (90, 360) r=25 ---
  // Bamboo fence with vertical poles and ties
  ctx.strokeStyle = "#2d6a4f";
  ctx.lineWidth = 6;
  for (let bx = 50; bx <= 130; bx += 20) {
    ctx.beginPath();
    ctx.moveTo(bx, 310);
    ctx.lineTo(bx, h);
    ctx.stroke();
    // Horizontal rope ties
    ctx.strokeStyle = "#dda15e";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(bx - 3, 335); ctx.lineTo(bx + 3, 335);
    ctx.moveTo(bx - 3, 385); ctx.lineTo(bx + 3, 385);
    ctx.stroke();
    ctx.strokeStyle = "#2d6a4f";
    ctx.lineWidth = 6;
  }
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(35, 335); ctx.lineTo(145, 335);
  ctx.moveTo(35, 385); ctx.lineTo(145, 385);
  ctx.stroke();

  if (variant === "right") {
    ctx.fillStyle = "#e71d36";
    ctx.fillRect(82, 354, 16, 12);
    ctx.strokeStyle = "#9b2226";
    ctx.lineWidth = 2;
    ctx.strokeRect(82, 354, 16, 12);
    ctx.beginPath();
    ctx.moveTo(90, 366); ctx.lineTo(80, 382);
    ctx.moveTo(90, 366); ctx.lineTo(100, 382);
    ctx.stroke();
  }
}


// ==========================================
// SCENE 4: STAR OBSERVATORY
// ==========================================
function drawObservatoryScene(ctx, w, h, variant) {
  // Midnight sky gradient with deep stars and milky way band of faint dots
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
  skyGrad.addColorStop(0, "#050511");
  skyGrad.addColorStop(0.5, "#0f172a");
  skyGrad.addColorStop(1, "#1e293b");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // Milky way band of faint dots
  ctx.fillStyle = "rgba(255, 255, 255, 0.18)";
  for (let i = 0; i < 80; i++) {
    const mx = (i * 47) % w;
    const my = (i * 23) % 220 + 20;
    ctx.fillRect(mx, my, 2, 2);
  }

  // Background star field with varied sizes
  ctx.fillStyle = "#ffffff";
  const starList = [
    [45, 35, 3], [130, 55, 2], [230, 40, 3.5], [340, 65, 2], [470, 35, 3], [540, 75, 2],
    [70, 140, 2], [190, 110, 3], [370, 130, 2.5], [520, 170, 2], [110, 210, 3], [410, 230, 2],
    [260, 80, 3], [490, 210, 2.5]
  ];
  for (let s of starList) {
    ctx.fillRect(s[0], s[1], s[2], s[2]);
  }

  // --- DIFFERENCE O1: Crescent moon phase at (110, 84) r=24 ---
  ctx.fillStyle = "#ffecd2";
  ctx.beginPath();
  ctx.arc(110, 84, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#0f172a";
  if (variant === "left") {
    ctx.beginPath();
    ctx.arc(116, 80, 16, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.arc(104, 80, 16, 0, Math.PI * 2);
    ctx.fill();
  }

  // --- DIFFERENCE O2: Constellation star count at (300, 140) r=26 ---
  ctx.strokeStyle = "rgba(229, 169, 59, 0.75)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(270, 130);
  ctx.lineTo(290, 150);
  ctx.lineTo(320, 130);
  ctx.lineTo(340, 160);
  if (variant === "right") {
    ctx.lineTo(360, 140);
  }
  ctx.stroke();

  ctx.fillStyle = "#e5a93b";
  const constStars = [[270, 130], [290, 150], [320, 130], [340, 160]];
  if (variant === "right") constStars.push([360, 140]);
  for (let cs of constStars) {
    ctx.beginPath();
    ctx.arc(cs[0], cs[1], 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // --- DIFFERENCE O6: Ringed planet at (520, 110) r=23 ---
  if (variant === "right") {
    ctx.fillStyle = "#e06d53";
    ctx.beginPath();
    ctx.arc(520, 110, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#f7f4eb";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(520, 110, 20, 7, 0.3, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Hills with pine silhouettes filling lower third (y = 290 to h)
  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.moveTo(0, 290);
  ctx.quadraticCurveTo(200, 240, w, 310);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Winding path with lamp posts and warm glows across the hill
  ctx.fillStyle = "#334155";
  ctx.beginPath();
  ctx.moveTo(200, h);
  ctx.quadraticCurveTo(280, 340, 380, h);
  ctx.lineTo(300, h);
  ctx.lineTo(150, h);
  ctx.closePath();
  ctx.fill();

  // Stone path texture
  ctx.strokeStyle = "#475569";
  ctx.lineWidth = 2;
  for (let py = 330; py < h; py += 25) {
    ctx.beginPath();
    ctx.moveTo(250 + ((py * 2) % 60), py);
    ctx.lineTo(320 + ((py * 2) % 60), py);
    ctx.stroke();
  }

  // Main Observatory Dome Building with panel lines and open slit
  ctx.fillStyle = "#374151";
  ctx.fillRect(320, 230, 130, 90);
  ctx.strokeStyle = "#1f2937";
  ctx.lineWidth = 3;
  ctx.strokeRect(320, 230, 130, 90);

  // Dome roof with panel lines & open slit
  ctx.fillStyle = "#4b5563";
  ctx.beginPath();
  ctx.arc(385, 230, 65, Math.PI, 0, false);
  ctx.fill();
  ctx.stroke();

  // Dome panel lines
  ctx.strokeStyle = "#1f2937";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(385, 165); ctx.lineTo(385, 230);
  ctx.moveTo(350, 172); ctx.lineTo(360, 230);
  ctx.moveTo(420, 172); ctx.lineTo(410, 230);
  ctx.stroke();

  // Open slit in dome
  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.moveTo(375, 165); ctx.lineTo(395, 165); ctx.lineTo(400, 210); ctx.lineTo(380, 210); ctx.closePath();
  ctx.fill();

  // --- DIFFERENCE O3: Telescope angle at (450, 200) r=27 ---
  // Brass telescope on a mount
  ctx.strokeStyle = "#e5a93b";
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  const telY = (variant === "left") ? 215 : 185;
  ctx.beginPath();
  ctx.moveTo(385, 230);
  ctx.lineTo(465, telY);
  ctx.stroke();

  // --- DIFFERENCE O4: Dome window lit status at (180, 280) r=25 ---
  // Smaller dome & building base with lit windows and a door
  ctx.fillStyle = "#374151";
  ctx.fillRect(150, 260, 64, 60);
  ctx.strokeRect(150, 260, 64, 60);
  ctx.beginPath();
  ctx.arc(182, 260, 32, Math.PI, 0, false);
  ctx.fill();

  const smallDomeLit = (variant === "left");
  drawWindow(ctx, 170, 275, 24, 28, smallDomeLit);
  // Building door
  ctx.fillStyle = "#111827";
  ctx.fillRect(172, 303, 20, 17);

  // --- DIFFERENCE O7: Owl in pine tree at (80, 350) r=26 ---
  drawPineTree(ctx, 80, 320, 44, 90, "#064e3b");
  if (variant === "left") {
    ctx.fillStyle = "#f7f4eb";
    ctx.beginPath();
    ctx.ellipse(80, 325, 8, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#e5a93b";
    ctx.fillRect(77, 320, 2, 2);
    ctx.fillRect(81, 320, 2, 2);
  }

  // --- DIFFERENCE O5: Path lamp glow shape at (380, 320) r=24 ---
  ctx.fillStyle = "#1f2937";
  ctx.fillRect(376, 315, 8, 60);
  if (variant === "left") {
    ctx.fillStyle = "rgba(255, 183, 3, 0.65)";
    ctx.beginPath();
    ctx.arc(380, 308, 15, 0, Math.PI * 2);
    ctx.fill();
  } else {
    drawStar(ctx, 380, 308, 4, 18, 7, "rgba(255, 183, 3, 0.75)");
  }

  // --- DIFFERENCE O8: Signpost arrow direction at (260, 380) r=25 ---
  ctx.fillStyle = "#78350f";
  ctx.fillRect(256, 335, 8, 85);
  ctx.fillStyle = "#b45309";
  if (variant === "left") {
    ctx.beginPath();
    ctx.moveTo(260, 345);
    ctx.lineTo(232, 355);
    ctx.lineTo(260, 365);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.moveTo(264, 345);
    ctx.lineTo(292, 355);
    ctx.lineTo(264, 365);
    ctx.closePath();
    ctx.fill();
  }
}


// ==========================================
// SCENE 5: FESTIVAL NIGHT
// ==========================================
function drawFestivalScene(ctx, w, h, variant) {
  // Deep festival night sky gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
  skyGrad.addColorStop(0, "#030712");
  skyGrad.addColorStop(0.5, "#1e1b4b");
  skyGrad.addColorStop(1, "#31103f");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // Multiple lantern strings with many small glowing lanterns across top
  ctx.strokeStyle = "#facc15";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 80);
  ctx.quadraticCurveTo(w / 3, 120, w * 0.6, 75);
  ctx.quadraticCurveTo(w * 0.8, 110, w, 80);
  ctx.stroke();

  // Small glowing lanterns along second string
  for (let lx = 60; lx < w; lx += 70) {
    drawLantern(ctx, lx, 85 + Math.sin(lx) * 15, 10, "#fbbf24", true);
  }

  // Ferris wheel in distance (x = 500, y = 150) with spokes and cabins
  ctx.strokeStyle = "rgba(255, 255, 255, 0.3)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(500, 150, 52, 0, Math.PI * 2);
  ctx.stroke();

  for (let a = 0; a < Math.PI; a += Math.PI / 4) {
    ctx.beginPath();
    ctx.moveTo(500 + Math.cos(a) * 52, 150 + Math.sin(a) * 52);
    ctx.lineTo(500 - Math.cos(a) * 52, 150 - Math.sin(a) * 52);
    ctx.stroke();
  }
  // Ferris wheel tower stand
  ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(500, 150); ctx.lineTo(485, 230);
  ctx.moveTo(500, 150); ctx.lineTo(515, 230);
  ctx.stroke();

  // --- DIFFERENCE F4: Ferris wheel cabin color at (500, 150) r=24 ---
  const cabinColor = (variant === "left") ? "#ef4444" : "#3b82f6";
  ctx.fillStyle = cabinColor;
  ctx.beginPath();
  ctx.arc(500, 94, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // --- DIFFERENCE F2: Firework ray count at (220, 130) r=23 ---
  const rayCount = (variant === "left") ? 8 : 7;
  ctx.strokeStyle = "#f43f5e";
  ctx.lineWidth = 2.5;
  for (let i = 0; i < rayCount; i++) {
    const angle = (i * Math.PI * 2) / rayCount;
    ctx.beginPath();
    ctx.moveTo(220, 130);
    ctx.lineTo(220 + Math.cos(angle) * 26, 130 + Math.sin(angle) * 26);
    ctx.stroke();
  }
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(220, 130, 4, 0, Math.PI * 2);
  ctx.fill();

  // --- DIFFERENCE F1: String lantern color at (90, 90) r=22 ---
  const lanternColorF1 = (variant === "left") ? "#f59e0b" : "#fb7185";
  drawLantern(ctx, 90, 90, 15, lanternColorF1, true);

  // --- DIFFERENCE F3: String flag color at (360, 96) r=22 ---
  const flagColorF3 = (variant === "left") ? "#14b8a6" : "#f59e0b";
  drawFlag(ctx, 360, 105, flagColorF3);

  // Festival street ground filling lower third (y = 290 to h) with bunting flags and confetti across ground
  ctx.fillStyle = "#111827";
  ctx.fillRect(0, 290, w, h - 290);

  // Ground festival tile pattern
  ctx.strokeStyle = "#1f2937";
  ctx.lineWidth = 2;
  for (let gy = 320; gy < h; gy += 30) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(w, gy);
    ctx.stroke();
  }

  // Stall 1 (Left) with striped canopy and goods
  ctx.fillStyle = "#831843";
  ctx.fillRect(70, 210, 150, 90);
  ctx.fillStyle = "#ec4899";
  ctx.beginPath();
  ctx.moveTo(50, 210); ctx.lineTo(240, 210); ctx.lineTo(220, 175); ctx.lineTo(70, 175); ctx.closePath();
  ctx.fill();

  // --- DIFFERENCE F5: Stall canopy stripe at (150, 250) r=24 ---
  if (variant === "left") {
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.moveTo(140, 175); ctx.lineTo(150, 210); ctx.lineTo(162, 210); ctx.lineTo(152, 175);
    ctx.fill();
  }

  // Stall 2 (Right)
  ctx.fillStyle = "#1e3a8a";
  ctx.fillRect(290, 200, 170, 100);
  ctx.fillStyle = "#3b82f6";
  ctx.beginPath();
  ctx.moveTo(270, 200); ctx.lineTo(480, 200); ctx.lineTo(460, 165); ctx.lineTo(290, 165); ctx.closePath();
  ctx.fill();

  // Simple rounded crowd figures with heads and bodies in varied colors
  drawFigure(ctx, 110, 315, "#ef4444");
  drawFigure(ctx, 170, 320, "#3b82f6");
  drawFigure(ctx, 330, 315, "#10b981");
  drawFigure(ctx, 410, 320, "#f59e0b");

  // --- DIFFERENCE F6: Paper fan open/closed at (320, 280) r=23 ---
  ctx.fillStyle = "#f43f5e";
  if (variant === "left") {
    ctx.beginPath();
    ctx.arc(320, 275, 18, Math.PI, 0, false);
    ctx.fill();
  } else {
    ctx.fillRect(316, 258, 8, 22);
  }

  // --- DIFFERENCE F7: Drum pattern at (470, 300) r=24 ---
  ctx.fillStyle = "#9a3412";
  ctx.fillRect(445, 305, 48, 50);
  ctx.strokeStyle = "#531904";
  ctx.lineWidth = 2;
  ctx.strokeRect(445, 305, 48, 50);

  ctx.fillStyle = "#fde047";
  if (variant === "left") {
    drawStar(ctx, 469, 330, 5, 15, 6, "#dc2626");
  } else {
    ctx.beginPath();
    ctx.arc(469, 330, 13, 0, Math.PI * 2);
    ctx.fillStyle = "#dc2626";
    ctx.fill();
  }

  // --- DIFFERENCE F8: Confetti extra piece at (240, 360) r=22 ---
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(190, 375);
  ctx.quadraticCurveTo(215, 340, 240, 355);
  ctx.quadraticCurveTo(265, 370, 290, 345);
  ctx.stroke();

  if (variant === "right") {
    ctx.fillStyle = "#facc15";
    ctx.beginPath();
    ctx.arc(240, 360, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  // --- DIFFERENCE F9: Ground lantern temperature at (430, 390) r=23 ---
  const groundLanternWarm = (variant === "left");
  drawLantern(ctx, 430, 390, 16, groundLanternWarm ? "#fbbf24" : "#22d3ee", true);
}
