import * as THREE from 'three';

let cachedSharedPBR = null;

function makeCanvas(size = 1024) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  return { canvas, ctx };
}

function mulberry32(seed) {
  let t = seed >>> 0;
  return function () {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function createNoiseTile(size = 256, base = 128, spread = 40, seed = 1337) {
  const { canvas, ctx } = makeCanvas(size);
  const img = ctx.createImageData(size, size);
  const data = img.data;
  const rand = mulberry32(seed);
  for (let i = 0; i < data.length; i += 4) {
    const v = Math.max(0, Math.min(255, Math.round(base + (rand() - 0.5) * spread)));
    data[i] = v;
    data[i + 1] = v;
    data[i + 2] = v;
    data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}

function toTexture(canvas, { repeatX = 1, repeatY = 1, srgb = false, anisotropy = 8 } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = anisotropy;
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createWetConcreteTextures(anisotropy) {
  const S = 1024;
  const color = makeCanvas(S);
  const bump = makeCanvas(S);
  const rough = makeCanvas(S);

  const noiseDark = createNoiseTile(256, 36, 22, 101);
  const noiseMid = createNoiseTile(256, 132, 48, 202);
  const noiseRough = createNoiseTile(256, 188, 34, 303);

  const rand = mulberry32(9001);

  color.ctx.fillStyle = '#242933';
  color.ctx.fillRect(0, 0, S, S);
  const colorPat = color.ctx.createPattern(noiseDark, 'repeat');
  color.ctx.globalAlpha = 0.55;
  color.ctx.fillStyle = colorPat;
  color.ctx.fillRect(0, 0, S, S);
  color.ctx.globalAlpha = 1;

  bump.ctx.fillStyle = '#828282';
  bump.ctx.fillRect(0, 0, S, S);
  bump.ctx.globalAlpha = 0.65;
  bump.ctx.fillStyle = bump.ctx.createPattern(noiseMid, 'repeat');
  bump.ctx.fillRect(0, 0, S, S);
  bump.ctx.globalAlpha = 1;

  rough.ctx.fillStyle = '#bcbcbc';
  rough.ctx.fillRect(0, 0, S, S);
  rough.ctx.globalAlpha = 0.55;
  rough.ctx.fillStyle = rough.ctx.createPattern(noiseRough, 'repeat');
  rough.ctx.fillRect(0, 0, S, S);
  rough.ctx.globalAlpha = 1;

  // Trowel cloud patches
  for (let i = 0; i < 42; i++) {
    const x = rand() * S;
    const y = rand() * S;
    const rad = 55 + rand() * 145;
    const tone = rand() > 0.5 ? 'rgba(55,62,76,0.14)' : 'rgba(12,15,20,0.18)';
    const g = color.ctx.createRadialGradient(x, y, 4, x, y, rad);
    g.addColorStop(0, tone);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    color.ctx.fillStyle = g;
    color.ctx.beginPath();
    color.ctx.arc(x, y, rad, 0, Math.PI * 2);
    color.ctx.fill();
  }

  // Wet puddle reflections in roughnessMap + darkened wet slab color
  for (let i = 0; i < 16; i++) {
    const x = rand() * S;
    const y = rand() * S;
    const rx = 70 + rand() * 180;
    const ry = 50 + rand() * 140;
    const rot = rand() * Math.PI;

    for (const dx of [-S, 0, S]) {
      for (const dy of [-S, 0, S]) {
        const px = x + dx;
        const py = y + dy;
        if (px < -rx || px > S + rx || py < -ry || py > S + ry) continue;

        rough.ctx.save();
        rough.ctx.translate(px, py);
        rough.ctx.rotate(rot);
        rough.ctx.scale(1, ry / rx);
        const rg = rough.ctx.createRadialGradient(0, 0, rx * 0.12, 0, 0, rx);
        rg.addColorStop(0, 'rgba(22, 22, 22, 0.94)');
        rg.addColorStop(0.55, 'rgba(42, 42, 42, 0.78)');
        rg.addColorStop(1, 'rgba(180, 180, 180, 0)');
        rough.ctx.fillStyle = rg;
        rough.ctx.beginPath();
        rough.ctx.arc(0, 0, rx, 0, Math.PI * 2);
        rough.ctx.fill();
        rough.ctx.restore();

        color.ctx.save();
        color.ctx.translate(px, py);
        color.ctx.rotate(rot);
        color.ctx.scale(1, ry / rx);
        const cg = color.ctx.createRadialGradient(0, 0, rx * 0.15, 0, 0, rx);
        cg.addColorStop(0, 'rgba(10, 13, 19, 0.55)');
        cg.addColorStop(0.7, 'rgba(14, 18, 26, 0.28)');
        cg.addColorStop(1, 'rgba(0, 0, 0, 0)');
        color.ctx.fillStyle = cg;
        color.ctx.beginPath();
        color.ctx.arc(0, 0, rx, 0, Math.PI * 2);
        color.ctx.fill();
        color.ctx.restore();
      }
    }
  }

  // Concrete slab expansion joints (4x4 grid)
  const step = S / 4;
  for (let i = 0; i < 4; i++) {
    const pos = i * step;

    color.ctx.fillStyle = 'rgba(8, 10, 14, 0.75)';
    color.ctx.fillRect(pos, 0, 4, S);
    color.ctx.fillRect(0, pos, S, 4);
    color.ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    color.ctx.fillRect(pos + 4, 0, 2, S);
    color.ctx.fillRect(0, pos + 4, S, 2);

    bump.ctx.fillStyle = '#222222';
    bump.ctx.fillRect(pos, 0, 5, S);
    bump.ctx.fillRect(0, pos, S, 5);

    rough.ctx.fillStyle = '#eaeaea';
    rough.ctx.fillRect(pos, 0, 5, S);
    rough.ctx.fillRect(0, pos, S, 5);
  }

  // Subtle tire scuff marks
  color.ctx.strokeStyle = 'rgba(10, 12, 16, 0.25)';
  color.ctx.lineWidth = 14;
  for (let i = 0; i < 4; i++) {
    const y = 140 + i * 240;
    color.ctx.beginPath();
    color.ctx.moveTo(0, y);
    color.ctx.bezierCurveTo(320, y - 35, 680, y + 35, S, y - 10);
    color.ctx.stroke();
  }

  return {
    colorMap: toTexture(color.canvas, { repeatX: 7, repeatY: 7, srgb: true, anisotropy }),
    bumpMap: toTexture(bump.canvas, { repeatX: 7, repeatY: 7, srgb: false, anisotropy }),
    roughnessMap: toTexture(rough.canvas, { repeatX: 7, repeatY: 7, srgb: false, anisotropy })
  };
}

function createLeatherTextures(anisotropy) {
  const S = 1024;
  const color = makeCanvas(S);
  const bump = makeCanvas(S);
  const rough = makeCanvas(S);

  const grain = createNoiseTile(256, 134, 46, 515);

  // Neutral tintable leather base so material.color tints cleanly
  color.ctx.fillStyle = '#dedede';
  color.ctx.fillRect(0, 0, S, S);
  color.ctx.globalAlpha = 0.26;
  color.ctx.fillStyle = color.ctx.createPattern(grain, 'repeat');
  color.ctx.fillRect(0, 0, S, S);
  color.ctx.globalAlpha = 1;

  bump.ctx.fillStyle = '#929292';
  bump.ctx.fillRect(0, 0, S, S);
  bump.ctx.globalAlpha = 0.52;
  bump.ctx.fillStyle = bump.ctx.createPattern(grain, 'repeat');
  bump.ctx.fillRect(0, 0, S, S);
  bump.ctx.globalAlpha = 1;

  rough.ctx.fillStyle = '#8a8a8a';
  rough.ctx.fillRect(0, 0, S, S);
  rough.ctx.globalAlpha = 0.28;
  rough.ctx.fillStyle = rough.ctx.createPattern(grain, 'repeat');
  rough.ctx.fillRect(0, 0, S, S);
  rough.ctx.globalAlpha = 1;

  // Quilted leather stitching seams (diamond grid)
  const qStep = 128;
  const drawStitchLine = (x1, y1, x2, y2) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.hypot(dx, dy);
    const steps = Math.floor(dist / 12);

    // Recessed seam crease
    color.ctx.strokeStyle = 'rgba(0, 0, 0, 0.28)';
    color.ctx.lineWidth = 4;
    color.ctx.beginPath();
    color.ctx.moveTo(x1, y1);
    color.ctx.lineTo(x2, y2);
    color.ctx.stroke();

    bump.ctx.strokeStyle = '#363636';
    bump.ctx.lineWidth = 5;
    bump.ctx.beginPath();
    bump.ctx.moveTo(x1, y1);
    bump.ctx.lineTo(x2, y2);
    bump.ctx.stroke();

    // Raised thread stitches
    for (let i = 0; i < steps; i++) {
      const t0 = i / steps;
      const t1 = (i + 0.58) / steps;
      const sx0 = x1 + dx * t0;
      const sy0 = y1 + dy * t0;
      const sx1 = x1 + dx * t1;
      const sy1 = y1 + dy * t1;

      color.ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      color.ctx.lineWidth = 2.2;
      color.ctx.beginPath();
      color.ctx.moveTo(sx0, sy0);
      color.ctx.lineTo(sx1, sy1);
      color.ctx.stroke();

      bump.ctx.strokeStyle = '#efefef';
      bump.ctx.lineWidth = 2.6;
      bump.ctx.beginPath();
      bump.ctx.moveTo(sx0, sy0);
      bump.ctx.lineTo(sx1, sy1);
      bump.ctx.stroke();

      rough.ctx.strokeStyle = '#606060';
      rough.ctx.lineWidth = 2.5;
      rough.ctx.beginPath();
      rough.ctx.moveTo(sx0, sy0);
      rough.ctx.lineTo(sx1, sy1);
      rough.ctx.stroke();
    }
  };

  for (let i = -S; i <= S * 2; i += qStep) {
    drawStitchLine(i, 0, i + S, S);
    drawStitchLine(i, S, i + S, 0);
  }

  // Micro perforation holes
  const holeStep = 16;
  for (let y = 8; y < S; y += holeStep) {
    const offset = ((y / holeStep) % 2) * (holeStep / 2);
    for (let x = 8 + offset; x < S; x += holeStep) {
      color.ctx.fillStyle = 'rgba(0, 0, 0, 0.52)';
      color.ctx.beginPath();
      color.ctx.arc(x, y, 2.0, 0, Math.PI * 2);
      color.ctx.fill();

      bump.ctx.fillStyle = '#1d1d1d';
      bump.ctx.beginPath();
      bump.ctx.arc(x, y, 2.2, 0, Math.PI * 2);
      bump.ctx.fill();

      rough.ctx.fillStyle = '#dcdcdc';
      rough.ctx.beginPath();
      rough.ctx.arc(x, y, 2.2, 0, Math.PI * 2);
      rough.ctx.fill();
    }
  }

  return {
    colorMap: toTexture(color.canvas, { repeatX: 3, repeatY: 3, srgb: true, anisotropy }),
    bumpMap: toTexture(bump.canvas, { repeatX: 3, repeatY: 3, srgb: false, anisotropy }),
    roughnessMap: toTexture(rough.canvas, { repeatX: 3, repeatY: 3, srgb: false, anisotropy })
  };
}

function createCarbonTextures(anisotropy) {
  const S = 1024;
  const tile = 32;
  const colorTile = makeCanvas(tile);
  const bumpTile = makeCanvas(tile);
  const roughTile = makeCanvas(tile);

  const half = tile / 2;
  const q = tile / 4;

  // 2x2 Twill Carbon Fiber pattern
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const x = col * q;
      const y = row * q;
      const isWarp = ((col + row) % 4) < 2;

      const cg = isWarp
        ? colorTile.ctx.createLinearGradient(x, y, x + q, y)
        : colorTile.ctx.createLinearGradient(x, y, x, y + q);

      if (isWarp) {
        cg.addColorStop(0, '#0f1217');
        cg.addColorStop(0.5, '#2d333f');
        cg.addColorStop(1, '#101318');
      } else {
        cg.addColorStop(0, '#0b0d11');
        cg.addColorStop(0.5, '#1d222b');
        cg.addColorStop(1, '#0b0d11');
      }
      colorTile.ctx.fillStyle = cg;
      colorTile.ctx.fillRect(x, y, q, q);

      // Subtle filament lines
      colorTile.ctx.strokeStyle = 'rgba(255,255,255,0.05)';
      colorTile.ctx.lineWidth = 1;
      for (let f = 2; f < q; f += 3) {
        colorTile.ctx.beginPath();
        if (isWarp) {
          colorTile.ctx.moveTo(x, y + f);
          colorTile.ctx.lineTo(x + q, y + f);
        } else {
          colorTile.ctx.moveTo(x + f, y);
          colorTile.ctx.lineTo(x + f, y + q);
        }
        colorTile.ctx.stroke();
      }

      const bg = isWarp
        ? bumpTile.ctx.createLinearGradient(x, y, x + q, y)
        : bumpTile.ctx.createLinearGradient(x, y, x, y + q);
      bg.addColorStop(0, '#5a5a5a');
      bg.addColorStop(0.5, '#c8c8c8');
      bg.addColorStop(1, '#5a5a5a');
      bumpTile.ctx.fillStyle = bg;
      bumpTile.ctx.fillRect(x, y, q, q);

      roughTile.ctx.fillStyle = isWarp ? '#323232' : '#747474';
      roughTile.ctx.fillRect(x, y, q, q);
    }
  }

  // Stamp tile across 1024x1024
  const color = makeCanvas(S);
  const bump = makeCanvas(S);
  const rough = makeCanvas(S);

  color.ctx.fillStyle = color.ctx.createPattern(colorTile.canvas, 'repeat');
  color.ctx.fillRect(0, 0, S, S);
  bump.ctx.fillStyle = bump.ctx.createPattern(bumpTile.canvas, 'repeat');
  bump.ctx.fillRect(0, 0, S, S);
  rough.ctx.fillStyle = rough.ctx.createPattern(roughTile.canvas, 'repeat');
  rough.ctx.fillRect(0, 0, S, S);

  // Subtle resin micro variation
  const resinNoise = createNoiseTile(half * 16, 128, 18, 707);
  rough.ctx.globalAlpha = 0.14;
  rough.ctx.fillStyle = rough.ctx.createPattern(resinNoise, 'repeat');
  rough.ctx.fillRect(0, 0, S, S);
  rough.ctx.globalAlpha = 1;

  return {
    colorMap: toTexture(color.canvas, { repeatX: 5, repeatY: 5, srgb: true, anisotropy }),
    bumpMap: toTexture(bump.canvas, { repeatX: 5, repeatY: 5, srgb: false, anisotropy }),
    roughnessMap: toTexture(rough.canvas, { repeatX: 5, repeatY: 5, srgb: false, anisotropy })
  };
}

function createBrushedMetalTextures(anisotropy) {
  const S = 1024;
  const color = makeCanvas(S);
  const bump = makeCanvas(S);
  const rough = makeCanvas(S);
  const rand = mulberry32(4242);

  color.ctx.fillStyle = '#c9d0db';
  color.ctx.fillRect(0, 0, S, S);
  bump.ctx.fillStyle = '#808080';
  bump.ctx.fillRect(0, 0, S, S);
  rough.ctx.fillStyle = '#525252';
  rough.ctx.fillRect(0, 0, S, S);

  for (let i = 0; i < 2200; i++) {
    const y = rand() * S;
    const x = rand() * S;
    const len = 80 + rand() * 480;
    const bright = rand() > 0.5;
    const alpha = 0.04 + rand() * 0.12;

    color.ctx.strokeStyle = bright ? `rgba(255,255,255,${alpha})` : `rgba(40,48,60,${alpha})`;
    color.ctx.lineWidth = 1 + rand() * 1.2;
    color.ctx.beginPath();
    color.ctx.moveTo(x, y);
    color.ctx.lineTo(x + len, y);
    color.ctx.stroke();

    bump.ctx.strokeStyle = bright ? `rgba(220,220,220,${alpha * 1.4})` : `rgba(50,50,50,${alpha * 1.4})`;
    bump.ctx.lineWidth = 1;
    bump.ctx.beginPath();
    bump.ctx.moveTo(x, y);
    bump.ctx.lineTo(x + len, y);
    bump.ctx.stroke();

    rough.ctx.strokeStyle = bright ? `rgba(110,110,110,${alpha * 1.5})` : `rgba(45,45,45,${alpha * 1.5})`;
    rough.ctx.lineWidth = 1;
    rough.ctx.beginPath();
    rough.ctx.moveTo(x, y);
    rough.ctx.lineTo(x + len, y);
    rough.ctx.stroke();
  }

  return {
    colorMap: toTexture(color.canvas, { repeatX: 2, repeatY: 2, srgb: true, anisotropy }),
    bumpMap: toTexture(bump.canvas, { repeatX: 2, repeatY: 2, srgb: false, anisotropy }),
    roughnessMap: toTexture(rough.canvas, { repeatX: 2, repeatY: 2, srgb: false, anisotropy })
  };
}

function createTireTreadTextures(anisotropy) {
  const S = 1024;
  const color = makeCanvas(S);
  const bump = makeCanvas(S);
  const rough = makeCanvas(S);
  const rubberGrain = createNoiseTile(256, 128, 30, 818);

  color.ctx.fillStyle = '#181a1f';
  color.ctx.fillRect(0, 0, S, S);
  color.ctx.globalAlpha = 0.22;
  color.ctx.fillStyle = color.ctx.createPattern(rubberGrain, 'repeat');
  color.ctx.fillRect(0, 0, S, S);
  color.ctx.globalAlpha = 1;

  bump.ctx.fillStyle = '#d4d4d4';
  bump.ctx.fillRect(0, 0, S, S);

  rough.ctx.fillStyle = '#c8c8c8';
  rough.ctx.fillRect(0, 0, S, S);

  // Circumferential drainage channels (vertical in UV)
  const channels = [0.22, 0.41, 0.59, 0.78];
  for (const cx of channels) {
    const px = cx * S;
    color.ctx.fillStyle = '#090a0d';
    color.ctx.fillRect(px - 14, 0, 28, S);

    bump.ctx.fillStyle = '#1c1c1c';
    bump.ctx.fillRect(px - 15, 0, 30, S);

    rough.ctx.fillStyle = '#efefef';
    rough.ctx.fillRect(px - 15, 0, 30, S);
  }

  // Directional sport V-grooves & shoulder sipes
  const rowStep = 64;
  for (let y = -rowStep; y <= S + rowStep; y += rowStep) {
    const drawGroove = (x1, y1, x2, y2, width) => {
      color.ctx.strokeStyle = '#090a0d';
      color.ctx.lineWidth = width;
      color.ctx.lineCap = 'round';
      color.ctx.beginPath();
      color.ctx.moveTo(x1, y1);
      color.ctx.lineTo(x2, y2);
      color.ctx.stroke();

      bump.ctx.strokeStyle = '#161616';
      bump.ctx.lineWidth = width + 2;
      bump.ctx.lineCap = 'round';
      bump.ctx.beginPath();
      bump.ctx.moveTo(x1, y1);
      bump.ctx.lineTo(x2, y2);
      bump.ctx.stroke();
    };

    // Left shoulder & mid V-sipes
    drawGroove(0, y, S * 0.2, y + 36, 16);
    drawGroove(S * 0.24, y + 12, S * 0.4, y + 40, 12);
    // Right shoulder & mid V-sipes
    drawGroove(S, y, S * 0.8, y + 36, 16);
    drawGroove(S * 0.76, y + 12, S * 0.6, y + 40, 12);
    // Center rib angled sipes
    drawGroove(S * 0.43, y + 20, S * 0.57, y + 38, 10);
  }

  return {
    colorMap: toTexture(color.canvas, { repeatX: 1, repeatY: 10, srgb: true, anisotropy }),
    bumpMap: toTexture(bump.canvas, { repeatX: 1, repeatY: 10, srgb: false, anisotropy }),
    roughnessMap: toTexture(rough.canvas, { repeatX: 1, repeatY: 10, srgb: false, anisotropy })
  };
}

function createBrakeDiscTextures(anisotropy) {
  const S = 1024;
  const C = S / 2;
  const color = makeCanvas(S);
  const bump = makeCanvas(S);
  const rough = makeCanvas(S);

  color.ctx.fillStyle = '#9ea7b4';
  color.ctx.fillRect(0, 0, S, S);
  bump.ctx.fillStyle = '#909090';
  bump.ctx.fillRect(0, 0, S, S);
  rough.ctx.fillStyle = '#484848';
  rough.ctx.fillRect(0, 0, S, S);

  // Concentric lathe rotor grooves
  for (let r = 180; r < 495; r += 4) {
    const shade = (r % 8 === 0) ? 'rgba(255,255,255,0.16)' : 'rgba(20,24,32,0.16)';
    color.ctx.strokeStyle = shade;
    color.ctx.lineWidth = 1.6;
    color.ctx.beginPath();
    color.ctx.arc(C, C, r, 0, Math.PI * 2);
    color.ctx.stroke();

    bump.ctx.strokeStyle = (r % 8 === 0) ? '#b8b8b8' : '#6a6a6a';
    bump.ctx.lineWidth = 1.5;
    bump.ctx.beginPath();
    bump.ctx.arc(C, C, r, 0, Math.PI * 2);
    bump.ctx.stroke();
  }

  // Cross-drilled ventilation holes & curved cooling slots
  const holeRows = 18;
  for (let i = 0; i < holeRows; i++) {
    const baseAngle = (i / holeRows) * Math.PI * 2;
    for (let j = 0; j < 4; j++) {
      const r = 245 + j * 58;
      const a = baseAngle + j * 0.085;
      const hx = C + Math.cos(a) * r;
      const hy = C + Math.sin(a) * r;

      color.ctx.fillStyle = '#15181f';
      color.ctx.beginPath();
      color.ctx.arc(hx, hy, 9, 0, Math.PI * 2);
      color.ctx.fill();

      bump.ctx.fillStyle = '#121212';
      bump.ctx.beginPath();
      bump.ctx.arc(hx, hy, 9.5, 0, Math.PI * 2);
      bump.ctx.fill();

      rough.ctx.fillStyle = '#d4d4d4';
      rough.ctx.beginPath();
      rough.ctx.arc(hx, hy, 9.5, 0, Math.PI * 2);
      rough.ctx.fill();
    }
  }

  return {
    colorMap: toTexture(color.canvas, { repeatX: 1, repeatY: 1, srgb: true, anisotropy }),
    bumpMap: toTexture(bump.canvas, { repeatX: 1, repeatY: 1, srgb: false, anisotropy }),
    roughnessMap: toTexture(rough.canvas, { repeatX: 1, repeatY: 1, srgb: false, anisotropy })
  };
}

export function getSharedPBRTextures(anisotropy = 8) {
  if (!cachedSharedPBR) {
    cachedSharedPBR = {
      concrete: createWetConcreteTextures(anisotropy),
      leather: createLeatherTextures(anisotropy),
      carbon: createCarbonTextures(anisotropy),
      brushedMetal: createBrushedMetalTextures(anisotropy),
      tireTread: createTireTreadTextures(anisotropy),
      brakeDisc: createBrakeDiscTextures(anisotropy)
    };
  }
  return cachedSharedPBR;
}

function drawDialBase(ctx, S, labelTop, labelBottom) {
  const C = S / 2;
  ctx.clearRect(0, 0, S, S);

  const bg = ctx.createRadialGradient(C, C, 40, C, C, C);
  bg.addColorStop(0, '#131823');
  bg.addColorStop(0.75, '#090c12');
  bg.addColorStop(1, '#040508');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.arc(C, C, C - 4, 0, Math.PI * 2);
  ctx.fill();

  // Outer brushed bezel ring
  const ringGrad = ctx.createLinearGradient(0, 0, S, S);
  ringGrad.addColorStop(0, '#6a758a');
  ringGrad.addColorStop(0.5, '#1d2430');
  ringGrad.addColorStop(1, '#586275');
  ctx.strokeStyle = ringGrad;
  ctx.lineWidth = 22;
  ctx.beginPath();
  ctx.arc(C, C, C - 16, 0, Math.PI * 2);
  ctx.stroke();

  // Subtle cyan inner glow ring
  ctx.strokeStyle = 'rgba(0, 210, 255, 0.35)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(C, C, C - 42, Math.PI * 0.75, Math.PI * 2.25);
  ctx.stroke();

  ctx.fillStyle = '#9aa7bd';
  ctx.font = '700 34px Orbitron, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(labelTop, C, C + 125);

  ctx.fillStyle = '#00d2ff';
  ctx.font = '700 24px Orbitron, sans-serif';
  ctx.fillText(labelBottom, C, C + 170);
}

export function createGaugeTextures(car, anisotropy = 8) {
  const S = 1024;
  const C = S / 2;
  const startAngle = Math.PI * 0.75;
  const sweepAngle = Math.PI * 1.5;

  // 1. Speedometer
  const speedoMax = Math.ceil((car.topSpeed + 30) / 40) * 40;
  const speedo = makeCanvas(S);
  drawDialBase(speedo.ctx, S, 'KM/H', car.brandShort || 'APEX');

  const majorStep = speedoMax > 380 ? 40 : 20;
  const minorStep = majorStep / 2;
  for (let val = 0; val <= speedoMax; val += minorStep) {
    const t = val / speedoMax;
    const ang = startAngle + t * sweepAngle;
    const isMajor = val % majorStep === 0;
    const rOuter = C - 60;
    const rInner = isMajor ? C - 115 : C - 88;

    speedo.ctx.strokeStyle = isMajor ? '#ffffff' : 'rgba(200, 215, 235, 0.5)';
    speedo.ctx.lineWidth = isMajor ? 7 : 3;
    speedo.ctx.beginPath();
    speedo.ctx.moveTo(C + Math.cos(ang) * rInner, C + Math.sin(ang) * rInner);
    speedo.ctx.lineTo(C + Math.cos(ang) * rOuter, C + Math.sin(ang) * rOuter);
    speedo.ctx.stroke();

    if (isMajor) {
      const rText = C - 165;
      speedo.ctx.fillStyle = '#f1f5f9';
      speedo.ctx.font = '800 44px Orbitron, sans-serif';
      speedo.ctx.textAlign = 'center';
      speedo.ctx.textBaseline = 'middle';
      speedo.ctx.fillText(String(val), C + Math.cos(ang) * rText, C + Math.sin(ang) * rText);
    }
  }

  // 2. Tachometer
  const redlineK = car.redline / 1000;
  const tachoMaxK = Math.max(8, Math.ceil(redlineK + 1));
  const tacho = makeCanvas(S);
  drawDialBase(tacho.ctx, S, 'x1000 RPM', car.engineType === 'ev' ? 'POWER x10%' : 'APEX GT');

  // Redline arc
  const redStartT = Math.min(0.95, Math.max(0.55, (redlineK - 0.5) / tachoMaxK));
  tacho.ctx.strokeStyle = '#ff2a3c';
  tacho.ctx.lineWidth = 22;
  tacho.ctx.beginPath();
  tacho.ctx.arc(C, C, C - 72, startAngle + redStartT * sweepAngle, startAngle + sweepAngle);
  tacho.ctx.stroke();

  const totalTicks = tachoMaxK * 5;
  for (let i = 0; i <= totalTicks; i++) {
    const t = i / totalTicks;
    const ang = startAngle + t * sweepAngle;
    const isMajor = i % 5 === 0;
    const inRed = t >= redStartT;
    const rOuter = C - 58;
    const rInner = isMajor ? C - 118 : C - 86;

    tacho.ctx.strokeStyle = inRed ? '#ff3a4d' : isMajor ? '#ffffff' : 'rgba(200, 215, 235, 0.5)';
    tacho.ctx.lineWidth = isMajor ? 8 : 3;
    tacho.ctx.beginPath();
    tacho.ctx.moveTo(C + Math.cos(ang) * rInner, C + Math.sin(ang) * rInner);
    tacho.ctx.lineTo(C + Math.cos(ang) * rOuter, C + Math.sin(ang) * rOuter);
    tacho.ctx.stroke();

    if (isMajor) {
      const rText = C - 168;
      tacho.ctx.fillStyle = inRed ? '#ff5464' : '#ffffff';
      tacho.ctx.font = '900 56px Orbitron, sans-serif';
      tacho.ctx.textAlign = 'center';
      tacho.ctx.textBaseline = 'middle';
      tacho.ctx.fillText(String(i / 5), C + Math.cos(ang) * rText, C + Math.sin(ang) * rText);
    }
  }

  const speedoMap = toTexture(speedo.canvas, { repeatX: 1, repeatY: 1, srgb: true, anisotropy });
  const tachoMap = toTexture(tacho.canvas, { repeatX: 1, repeatY: 1, srgb: true, anisotropy });
  speedoMap.wrapS = THREE.ClampToEdgeWrapping;
  speedoMap.wrapT = THREE.ClampToEdgeWrapping;
  tachoMap.wrapS = THREE.ClampToEdgeWrapping;
  tachoMap.wrapT = THREE.ClampToEdgeWrapping;

  return {
    speedoMap,
    tachoMap,
    speedoMax,
    tachoMaxK,
    dispose() {
      speedoMap.dispose();
      tachoMap.dispose();
    }
  };
}

export function createInfotainmentScreen(anisotropy = 4) {
  const W = 1024;
  const H = 512;
  const { canvas, ctx } = makeCanvas(W);
  canvas.height = H;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = anisotropy;

  let lastSignature = '';

  function update(state) {
    const sig = `${state.carName}|${state.engineOn}|${state.gear}|${Math.round(state.rpm / 120)}|${Math.round(state.speed)}|${state.headlights}|${state.hazard}|${state.suspensionMm}`;
    if (sig === lastSignature) return;
    lastSignature = sig;

    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#070b14');
    bg.addColorStop(0.55, '#0e1626');
    bg.addColorStop(1, '#080c15');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Top telemetry header
    ctx.fillStyle = 'rgba(255, 42, 60, 0.2)';
    ctx.fillRect(0, 0, W, 68);
    ctx.fillStyle = '#ff2a3c';
    ctx.fillRect(0, 66, W, 3);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 28px Orbitron, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('APEX DRIVE OS // ' + (state.carName || 'GT TELEMETRY'), 26, 34);

    ctx.fillStyle = state.engineOn ? '#1ee880' : '#94a3b8';
    ctx.font = '700 22px Orbitron, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(state.engineOn ? 'IGNITION ACTIVE' : 'STANDBY MODE', W - 26, 34);

    // Left module: Track / GPS vector radar
    ctx.strokeStyle = 'rgba(0, 210, 255, 0.28)';
    ctx.lineWidth = 2;
    ctx.strokeRect(26, 94, 420, 390);
    ctx.fillStyle = 'rgba(0, 18, 32, 0.72)';
    ctx.fillRect(28, 96, 416, 386);

    ctx.strokeStyle = 'rgba(0, 210, 255, 0.14)';
    for (let gx = 68; gx < 430; gx += 46) {
      ctx.beginPath();
      ctx.moveTo(gx, 96);
      ctx.lineTo(gx, 480);
      ctx.stroke();
    }
    for (let gy = 136; gy < 480; gy += 46) {
      ctx.beginPath();
      ctx.moveTo(28, gy);
      ctx.lineTo(444, gy);
      ctx.stroke();
    }

    // Circuit track outline
    ctx.strokeStyle = '#00d2ff';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(120, 410);
    ctx.bezierCurveTo(75, 290, 130, 160, 240, 150);
    ctx.bezierCurveTo(360, 140, 405, 240, 355, 315);
    ctx.bezierCurveTo(310, 380, 245, 330, 215, 395);
    ctx.bezierCurveTo(185, 445, 138, 445, 120, 410);
    ctx.stroke();

    ctx.fillStyle = '#ff2a3c';
    ctx.beginPath();
    ctx.arc(240, 150, 11, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#9aa7bd';
    ctx.font = '700 20px Orbitron, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('CIRCUIT TELEMETRY NAV', 44, 126);

    // Right module: Live Powertrain & Boost cards
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.strokeRect(472, 94, 526, 390);

    ctx.fillStyle = '#9aa7bd';
    ctx.font = '700 20px Orbitron, sans-serif';
    ctx.fillText('GEAR', 504, 135);
    ctx.fillText('SPEED', 660, 135);
    ctx.fillText('RPM', 840, 135);

    ctx.fillStyle = '#ff2a3c';
    ctx.font = '900 72px Orbitron, sans-serif';
    ctx.fillText(state.gear || 'P', 504, 206);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 62px Orbitron, sans-serif';
    ctx.fillText(String(Math.round(state.speed || 0)), 660, 206);

    ctx.fillStyle = '#00d2ff';
    ctx.font = '800 54px Orbitron, sans-serif';
    ctx.fillText(String(Math.round(state.rpm || 0)), 836, 206);

    // RPM horizontal bar
    const rpmFrac = Math.min(1, (state.rpm || 0) / Math.max(state.redline || 8000, 1));
    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    ctx.fillRect(504, 275, 462, 26);
    const barGrad = ctx.createLinearGradient(504, 0, 966, 0);
    barGrad.addColorStop(0, '#00d2ff');
    barGrad.addColorStop(0.7, '#1ee880');
    barGrad.addColorStop(1, '#ff2a3c');
    ctx.fillStyle = barGrad;
    ctx.fillRect(504, 275, Math.round(462 * rpmFrac), 26);

    // Status chips
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '700 22px Rajdhani, sans-serif';
    ctx.fillText(`ПОДВЕСКА: ${state.suspensionMm >= 0 ? '+' : ''}${state.suspensionMm} мм`, 504, 355);
    ctx.fillText(`ОПТИКА: ${state.headlights === 2 ? 'ДАЛЬНИЙ' : state.headlights === 1 ? 'БЛИЖНИЙ' : 'ДХО'}`, 504, 400);
    ctx.fillText(`ОХЛАЖДЕНИЕ: 89°C   •   МАСЛО: 4.4 BAR`, 504, 445);

    texture.needsUpdate = true;
  }

  return {
    texture,
    update,
    dispose() {
      texture.dispose();
    }
  };
}
