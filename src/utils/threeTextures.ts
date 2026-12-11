import * as THREE from 'three';

export function createProceduralTextures() {
  // 1. Warm Oak Woodgrain Texture
  const woodCanvas = document.createElement('canvas');
  woodCanvas.width = 512;
  woodCanvas.height = 512;
  const wCtx = woodCanvas.getContext('2d')!;
  wCtx.fillStyle = '#C99663';
  wCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 160; i++) {
    const y = (i / 160) * 512;
    wCtx.strokeStyle = i % 3 === 0 ? 'rgba(138, 86, 42, 0.22)' : 'rgba(232, 192, 146, 0.18)';
    wCtx.lineWidth = 1.5 + (i % 4);
    wCtx.beginPath();
    wCtx.moveTo(0, y);
    for (let x = 0; x <= 512; x += 32) {
      wCtx.lineTo(x, y + Math.sin(x * 0.02 + i * 0.4) * 3.5);
    }
    wCtx.stroke();
  }
  const woodTexture = new THREE.CanvasTexture(woodCanvas);
  woodTexture.wrapS = THREE.RepeatWrapping;
  woodTexture.wrapT = THREE.RepeatWrapping;
  woodTexture.colorSpace = THREE.SRGBColorSpace;

  // 2. Darker Walnut Floor Plank Texture
  const floorCanvas = document.createElement('canvas');
  floorCanvas.width = 512;
  floorCanvas.height = 512;
  const fCtx = floorCanvas.getContext('2d')!;
  fCtx.fillStyle = '#9E683B';
  fCtx.fillRect(0, 0, 512, 512);
  const plankCount = 8;
  const plankH = 512 / plankCount;
  for (let p = 0; p < plankCount; p++) {
    const shade = p % 2 === 0 ? 'rgba(122, 74, 36, 0.22)' : 'rgba(184, 129, 80, 0.18)';
    fCtx.fillStyle = shade;
    fCtx.fillRect(0, p * plankH, 512, plankH - 2);
    fCtx.fillStyle = 'rgba(72, 40, 18, 0.45)';
    fCtx.fillRect(0, (p + 1) * plankH - 2, 512, 2);
  }
  const floorTexture = new THREE.CanvasTexture(floorCanvas);
  floorTexture.wrapS = THREE.RepeatWrapping;
  floorTexture.wrapT = THREE.RepeatWrapping;
  floorTexture.repeat.set(2, 2);
  floorTexture.colorSpace = THREE.SRGBColorSpace;

  // 3. Computer Monitor Code & Map UI Texture
  const screenCanvas = document.createElement('canvas');
  screenCanvas.width = 512;
  screenCanvas.height = 320;
  const sCtx = screenCanvas.getContext('2d')!;
  sCtx.fillStyle = '#231D1A';
  sCtx.fillRect(0, 0, 512, 320);
  sCtx.fillStyle = '#332924';
  sCtx.fillRect(0, 0, 512, 28);
  ['#E06C53', '#E5B567', '#7BA05B'].forEach((c, idx) => {
    sCtx.fillStyle = c;
    sCtx.beginPath();
    sCtx.arc(18 + idx * 16, 14, 5, 0, Math.PI * 2);
    sCtx.fill();
  });
  const codeColors = ['#E08E45', '#8AB17D', '#F4D58D', '#E76F51', '#A8DADC', '#E9C46A'];
  for (let row = 0; row < 12; row++) {
    const indent = (row % 3) * 18;
    const width = 60 + ((row * 37) % 130);
    sCtx.fillStyle = codeColors[row % codeColors.length];
    sCtx.fillRect(24 + indent, 46 + row * 20, width, 8);
  }
  sCtx.fillStyle = '#F6EFE6';
  sCtx.fillRect(272, 44, 216, 250);
  sCtx.fillStyle = '#DDE7D5';
  sCtx.fillRect(284, 56, 192, 130);
  sCtx.fillStyle = '#D96B27';
  sCtx.beginPath();
  sCtx.arc(345, 112, 10, 0, Math.PI * 2);
  sCtx.fill();
  sCtx.fillStyle = '#5C7C54';
  sCtx.beginPath();
  sCtx.arc(415, 135, 8, 0, Math.PI * 2);
  sCtx.fill();
  sCtx.fillStyle = '#D96B27';
  sCtx.fillRect(284, 202, 140, 12);
  sCtx.fillStyle = '#C99663';
  sCtx.fillRect(284, 224, 175, 10);
  sCtx.fillStyle = '#8AB17D';
  sCtx.fillRect(284, 244, 115, 10);
  const screenTexture = new THREE.CanvasTexture(screenCanvas);
  screenTexture.colorSpace = THREE.SRGBColorSpace;

  // 4. Drafting Table Architectural Sketch Texture
  const sketchCanvas = document.createElement('canvas');
  sketchCanvas.width = 512;
  sketchCanvas.height = 384;
  const kCtx = sketchCanvas.getContext('2d')!;
  kCtx.fillStyle = '#FAF4EB';
  kCtx.fillRect(0, 0, 512, 384);
  kCtx.strokeStyle = 'rgba(139, 90, 43, 0.25)';
  kCtx.lineWidth = 1;
  for (let x = 24; x < 512; x += 24) {
    kCtx.beginPath();
    kCtx.moveTo(x, 0);
    kCtx.lineTo(x, 384);
    kCtx.stroke();
  }
  for (let y = 24; y < 384; y += 24) {
    kCtx.beginPath();
    kCtx.moveTo(0, y);
    kCtx.lineTo(512, y);
    kCtx.stroke();
  }
  kCtx.strokeStyle = '#5C4033';
  kCtx.lineWidth = 2.5;
  kCtx.strokeRect(56, 56, 170, 120);
  kCtx.beginPath();
  kCtx.arc(355, 135, 58, 0, Math.PI * 2);
  kCtx.stroke();
  kCtx.strokeStyle = '#D96B27';
  kCtx.beginPath();
  kCtx.moveTo(64, 280);
  kCtx.bezierCurveTo(150, 210, 260, 330, 440, 240);
  kCtx.stroke();
  const sketchTexture = new THREE.CanvasTexture(sketchCanvas);
  sketchTexture.colorSpace = THREE.SRGBColorSpace;

  // 5. Easel Canvas Artistic Portrait/Botanical Painting
  const artCanvas = document.createElement('canvas');
  artCanvas.width = 256;
  artCanvas.height = 320;
  const aCtx = artCanvas.getContext('2d')!;
  aCtx.fillStyle = '#3B3632';
  aCtx.fillRect(0, 0, 256, 320);
  aCtx.fillStyle = '#D9A05B';
  aCtx.beginPath();
  aCtx.arc(128, 130, 56, 0, Math.PI * 2);
  aCtx.fill();
  aCtx.fillStyle = '#E8C598';
  aCtx.beginPath();
  aCtx.arc(128, 136, 38, 0, Math.PI * 2);
  aCtx.fill();
  aCtx.fillStyle = '#6E8B5E';
  aCtx.beginPath();
  aCtx.ellipse(78, 225, 36, 16, -0.5, 0, Math.PI * 2);
  aCtx.fill();
  aCtx.beginPath();
  aCtx.ellipse(178, 225, 36, 16, 0.5, 0, Math.PI * 2);
  aCtx.fill();
  aCtx.fillStyle = '#D96B27';
  aCtx.fillRect(82, 195, 92, 95);
  const artTexture = new THREE.CanvasTexture(artCanvas);
  artTexture.colorSpace = THREE.SRGBColorSpace;

  return { woodTexture, floorTexture, screenTexture, sketchTexture, artTexture };
}