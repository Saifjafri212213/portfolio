import * as THREE from 'three';

/**
 * Generates a tileable matte concrete albedo + bump texture pair using an offscreen canvas.
 * Keeps bundle size tiny and avoids external texture network dependencies.
 */
export function createConcreteTextures({
  baseColor = '#25282e',
  speckLight = 'rgba(255,255,255,0.035)',
  speckDark = 'rgba(0,0,0,0.14)',
  repeat = [2, 2],
} = {}) {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Subtle architectural formwork seam lines
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.16)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 4; i++) {
    const pos = (size / 4) * i;
    ctx.beginPath();
    ctx.moveTo(0, pos);
    ctx.lineTo(size, pos);
    ctx.stroke();

    bCtx.strokeStyle = '#585858';
    bCtx.lineWidth = 2;
    bCtx.beginPath();
    bCtx.moveTo(0, pos);
    bCtx.lineTo(size, pos);
    bCtx.stroke();
  }

  // Deterministic pseudo-random grain so concrete feels tactile and matte
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 4500; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 0.6 + rand() * 2.4;
    const isLight = rand() > 0.55;
    ctx.fillStyle = isLight ? speckLight : speckDark;
    ctx.fillRect(x, y, r, r);

    bCtx.fillStyle = isLight ? 'rgba(210,210,210,0.18)' : 'rgba(40,40,40,0.22)';
    bCtx.fillRect(x, y, r, r);
  }

  // Soft cloudy concrete tonal patches
  for (let i = 0; i < 28; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const radius = 30 + rand() * 85;
    const grad = ctx.createRadialGradient(x, y, 4, x, y, radius);
    grad.addColorStop(0, rand() > 0.5 ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.07)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeat[0], repeat[1]);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(repeat[0], repeat[1]);

  return { map, bumpMap };
}

/**
 * Generates crisp architectural typography texture for the large concrete hero cube.
 */
export function createHeroCubeFaceTexture(name = 'SAIF ULLAH JAFRI') {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Matte concrete base
  ctx.fillStyle = '#333841';
  ctx.fillRect(0, 0, size, size);

  // Subtle concrete grain
  let seed = 4201;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 5000; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.09)';
    ctx.fillRect(rand() * size, rand() * size, 2.2, 2.2);
  }

  // Architectural recessed border frame
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 8;
  ctx.strokeRect(42, 42, size - 84, size - 84);

  // Safety-yellow accent bar on top-left corner of monolith face
  ctx.fillStyle = '#f5c400';
  ctx.fillRect(82, 90, 140, 16);

  // Small index tag
  ctx.fillStyle = 'rgba(245, 196, 0, 0.9)';
  ctx.font = '700 30px "JetBrains Mono", monospace';
  ctx.textBaseline = 'top';
  ctx.fillText('00 // GRAVITY SWITCH', 82, 126);

  // Bold stacked name stencil
  const words = name.toUpperCase().split(' ');
  ctx.fillStyle = '#f3f4f6';
  ctx.font = '700 132px "Space Grotesk", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  const startY = 460;
  const lineHeight = 148;
  words.forEach((word, idx) => {
    ctx.fillText(word, 82, startY + idx * lineHeight);
  });

  // Bottom hairline & indicator
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.fillRect(82, size - 130, size - 164, 3);
  ctx.fillStyle = 'rgba(229,231,235,0.65)';
  ctx.font = '600 28px "JetBrains Mono", monospace';
  ctx.fillText('FULL-STACK DEVELOPER', 82, size - 82);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Generates crisp safety-yellow door texture for the interactive hinged cubes.
 */
export function createYellowCubeDoorTexture(label, indexCode) {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Safety yellow powder-coated matte surface
  ctx.fillStyle = '#f5c400';
  ctx.fillRect(0, 0, size, size);

  // Subtle industrial micro-texture
  let seed = label.length * 919;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 2400; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)';
    ctx.fillRect(rand() * size, rand() * size, 2, 2);
  }

  // Charcoal technical border
  ctx.strokeStyle = '#141619';
  ctx.lineWidth = 18;
  ctx.strokeRect(36, 36, size - 72, size - 72);

  // Index label top-left
  ctx.fillStyle = '#141619';
  ctx.font = '700 40px "JetBrains Mono", monospace';
  ctx.textBaseline = 'top';
  ctx.fillText(indexCode, 88, 92);

  // Hazard notch bar top-right
  ctx.fillStyle = '#141619';
  ctx.fillRect(size - 220, 96, 132, 20);

  // Main Cube Label (SKILLS / PROJECTS)
  ctx.fillStyle = '#0e1013';
  ctx.font = '700 144px "Space Grotesk", sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText(label.toUpperCase(), 84, size * 0.52);

  // Bottom interaction hint
  ctx.fillStyle = '#141619';
  ctx.fillRect(88, size - 170, size - 176, 6);
  ctx.font = '700 34px "JetBrains Mono", monospace';
  ctx.textBaseline = 'bottom';
  ctx.fillText('CLICK TO OPEN  ->', 88, size - 96);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}
