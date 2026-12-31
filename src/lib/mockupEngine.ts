import {
  CottonWeight,
  FabricType,
  ProductId,
  ProductItem,
  StudioBg,
  StudioMode,
  WeaveType,
  fabricToWeave,
  productsData,
} from '../data/appData';

export interface MockupRenderOptions {
  productId: ProductId;
  silhouetteId?: ProductId;
  product?: ProductItem;
  fabricType?: FabricType;
  weight: CottonWeight;
  colorHex: string;
  colorName?: string;
  mode: StudioMode;
  bg: StudioBg;
  area: string;
  designImg?: HTMLImageElement | null;
  quickText?: string;
  quickTextColor?: string;
  scale?: number;
  offX?: number;
  offY?: number;
  rot?: number;
  opacity?: number;
  blendFabric?: boolean;
  removeWhite?: boolean;
  showGuide?: boolean;
  visorColor?: string;
  strapColor?: string;
  photoEl?: HTMLImageElement | null;
}

const BUILTIN_SILHOUETTES = new Set(['tshirt', 'polo', 'hoodie', 'jacket', 'cap', 'apron', 'totebag']);

export function resolveSilhouetteId(id: ProductId, categoryKey?: ProductItem['categoryKey']): ProductId {
  if (BUILTIN_SILHOUETTES.has(id)) return id;
  if (categoryKey === 'jaket_hoodie') return 'hoodie';
  if (categoryKey === 'polo') return 'polo';
  if (categoryKey === 'cap') return 'cap';
  if (categoryKey === 'apron') return 'apron';
  if (categoryKey === 'totebag') return 'totebag';
  return 'tshirt';
}

const textureCache: Record<string, HTMLCanvasElement> = {};

function seededRand(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

export function getWeaveTile(type: WeaveType = 'jersey', weight: CottonWeight = '24s'): HTMLCanvasElement {
  const key = `${type}_${weight}`;
  if (textureCache[key]) return textureCache[key];

  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (!ctx) return c;

  const rand = seededRand(type.length * 100 + weight.charCodeAt(0));

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  if (type === 'jersey') {
    const step = weight === '20s' ? 8 : weight === '24s' ? 6 : 4;
    for (let y = 0; y < size; y += step) {
      for (let x = 0; x < size; x += step) {
        const lum = 112 + Math.floor(rand() * 32);
        ctx.strokeStyle = `rgb(${lum},${lum},${lum})`;
        ctx.lineWidth = weight === '20s' ? 1.7 : weight === '24s' ? 1.3 : 0.9;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + step * 0.5, y + step * 0.85);
        ctx.lineTo(x + step, y);
        ctx.stroke();
      }
    }
  } else if (type === 'pique') {
    for (let y = 0; y < size; y += 8) {
      for (let x = 0; x < size; x += 8) {
        ctx.fillStyle = (x + y) % 16 === 0 ? '#636363' : '#9c9c9c';
        ctx.beginPath();
        ctx.arc(x + 4, y + 4, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (type === 'fleece') {
    for (let i = 0; i < 6000; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const v = 98 + Math.floor(rand() * 64);
      ctx.fillStyle = `rgba(${v},${v},${v},0.45)`;
      ctx.fillRect(x, y, 1 + rand() * 2.4, 1 + rand() * 2.4);
    }
  } else if (type === 'nylon') {
    ctx.lineWidth = 1;
    for (let i = -size; i < size * 2; i += 3) {
      const v = 115 + Math.floor(rand() * 30);
      ctx.strokeStyle = `rgba(${v},${v},${v},0.45)`;
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + size * 0.25, size);
      ctx.stroke();
    }
  } else if (type === 'twill') {
    for (let i = -size; i < size * 2; i += 4) {
      ctx.strokeStyle = 'rgba(205,205,205,0.45)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + size, size);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(70,70,70,0.4)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(i + 2, 0);
      ctx.lineTo(i + size + 2, size);
      ctx.stroke();
    }
  } else if (type === 'canvas') {
    for (let y = 0; y < size; y += 5) {
      const v = 108 + Math.floor(rand() * 40);
      ctx.fillStyle = `rgba(${v},${v},${v},0.55)`;
      ctx.fillRect(0, y, size, 2.2);
    }
    for (let x = 0; x < size; x += 5) {
      const v = 108 + Math.floor(rand() * 40);
      ctx.fillStyle = `rgba(${v},${v},${v},0.45)`;
      ctx.fillRect(x, 0, 2.2, size);
    }
    for (let i = 0; i < 450; i++) {
      ctx.fillStyle = `rgba(65,55,45,${0.12 + rand() * 0.2})`;
      ctx.fillRect(rand() * size, rand() * size, 1.5, 1.5);
    }
  }

  textureCache[key] = c;
  return c;
}

export function buildGarmentPath(ctx: CanvasRenderingContext2D, id: ProductId): void {
  ctx.beginPath();
  if (id === 'tshirt') {
    ctx.moveTo(255, 130);
    ctx.quadraticCurveTo(360, 178, 465, 130);
    ctx.quadraticCurveTo(525, 152, 608, 212);
    ctx.lineTo(548, 336);
    ctx.lineTo(486, 300);
    ctx.quadraticCurveTo(476, 480, 484, 678);
    ctx.quadraticCurveTo(360, 694, 236, 678);
    ctx.quadraticCurveTo(244, 480, 234, 300);
    ctx.lineTo(172, 336);
    ctx.lineTo(112, 212);
    ctx.quadraticCurveTo(195, 152, 255, 130);
  } else if (id === 'polo') {
    ctx.moveTo(260, 136);
    ctx.quadraticCurveTo(360, 152, 460, 136);
    ctx.quadraticCurveTo(525, 158, 606, 216);
    ctx.lineTo(552, 336);
    ctx.lineTo(488, 302);
    ctx.quadraticCurveTo(478, 480, 486, 678);
    ctx.quadraticCurveTo(360, 692, 234, 678);
    ctx.quadraticCurveTo(242, 480, 232, 302);
    ctx.lineTo(168, 336);
    ctx.lineTo(114, 216);
    ctx.quadraticCurveTo(195, 158, 260, 136);
  } else if (id === 'hoodie') {
    ctx.moveTo(248, 170);
    ctx.quadraticCurveTo(255, 76, 360, 74);
    ctx.quadraticCurveTo(465, 76, 472, 170);
    ctx.quadraticCurveTo(550, 200, 598, 270);
    ctx.lineTo(576, 560);
    ctx.lineTo(516, 562);
    ctx.lineTo(504, 340);
    ctx.quadraticCurveTo(486, 500, 494, 676);
    ctx.quadraticCurveTo(360, 692, 226, 676);
    ctx.quadraticCurveTo(234, 500, 216, 340);
    ctx.lineTo(204, 562);
    ctx.lineTo(144, 560);
    ctx.lineTo(122, 270);
    ctx.quadraticCurveTo(170, 200, 248, 170);
  } else if (id === 'jacket') {
    ctx.moveTo(255, 165);
    ctx.quadraticCurveTo(265, 86, 360, 82);
    ctx.quadraticCurveTo(455, 86, 465, 165);
    ctx.quadraticCurveTo(548, 198, 596, 268);
    ctx.lineTo(580, 578);
    ctx.lineTo(524, 580);
    ctx.lineTo(506, 340);
    ctx.lineTo(498, 678);
    ctx.quadraticCurveTo(360, 692, 222, 678);
    ctx.lineTo(214, 340);
    ctx.lineTo(196, 580);
    ctx.lineTo(140, 578);
    ctx.lineTo(124, 268);
    ctx.quadraticCurveTo(172, 198, 255, 165);
  } else if (id === 'cap') {
    ctx.moveTo(156, 430);
    ctx.bezierCurveTo(156, 200, 564, 200, 564, 430);
    ctx.quadraticCurveTo(360, 462, 156, 430);
  } else if (id === 'apron') {
    ctx.moveTo(248, 196);
    ctx.lineTo(472, 196);
    ctx.quadraticCurveTo(486, 340, 536, 430);
    ctx.lineTo(546, 688);
    ctx.quadraticCurveTo(360, 704, 174, 688);
    ctx.lineTo(184, 430);
    ctx.quadraticCurveTo(234, 340, 248, 196);
  } else if (id === 'totebag') {
    ctx.moveTo(164, 276);
    ctx.lineTo(556, 276);
    ctx.lineTo(532, 676);
    ctx.quadraticCurveTo(360, 696, 188, 676);
    ctx.closePath();
  }
  ctx.closePath();
}

export function getPrintBox(id: ProductId, area: string): { x: number; y: number; w: number; h: number } {
  if (id === 'cap') return { x: 360, y: 345, w: 190, h: 120 };
  if (id === 'totebag') return { x: 360, y: 475, w: 230, h: 230 };
  if (id === 'apron') return { x: 360, y: 335, w: 170, h: 150 };
  if (area === 'Dada Kiri Logo') return { x: 416, y: 295, w: 92, h: 92 };
  if (area === 'Lengan') return { x: 545, y: 375, w: 58, h: 120 };
  if (area === 'Punggung Belakang') return { x: 360, y: 345, w: 220, h: 240 };
  return { x: 360, y: 335, w: 185, h: 210 };
}

function drawGarmentConstructionDetails(
  ctx: CanvasRenderingContext2D,
  id: ProductId,
  baseHex: string,
  visorColor = '#5c1e26',
  strapColor = '#1d4ed8'
): void {
  const isLight = ['#f8f8f8', '#f2f0ea', '#eae0d5', '#d8bcc0'].includes(baseHex.toLowerCase());
  const stitchColor = isLight ? 'rgba(0,0,0,0.22)' : 'rgba(255,255,255,0.18)';

  ctx.save();
  if (id === 'tshirt') {
    ctx.strokeStyle = 'rgba(0,0,0,0.25)';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(258, 132);
    ctx.quadraticCurveTo(360, 184, 462, 132);
    ctx.stroke();

    ctx.strokeStyle = stitchColor;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(254, 146);
    ctx.quadraticCurveTo(360, 198, 466, 146);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(238, 662);
    ctx.quadraticCurveTo(360, 676, 482, 662);
    ctx.stroke();
  } else if (id === 'polo') {
    ctx.fillStyle = baseHex;
    ctx.strokeStyle = 'rgba(0,0,0,0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(260, 136);
    ctx.lineTo(318, 206);
    ctx.lineTo(360, 182);
    ctx.lineTo(402, 206);
    ctx.lineTo(460, 136);
    ctx.quadraticCurveTo(360, 152, 260, 136);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    ctx.fillRect(344, 184, 32, 92);
    ctx.strokeRect(344, 184, 32, 92);
    [208, 242].forEach((by) => {
      ctx.fillStyle = '#0d0d0d';
      ctx.beginPath();
      ctx.arc(360, by, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.beginPath();
      ctx.arc(358, by - 2, 1.8, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (id === 'hoodie') {
    ctx.fillStyle = 'rgba(0,0,0,0.42)';
    ctx.beginPath();
    ctx.ellipse(360, 154, 78, 56, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#171717';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(318, 198);
    ctx.quadraticCurveTo(314, 290, 318, 360);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(402, 198);
    ctx.quadraticCurveTo(406, 290, 402, 360);
    ctx.stroke();

    [318, 402].forEach((ax) => {
      ctx.fillStyle = '#d4d4d4';
      ctx.beginPath();
      ctx.arc(ax, 198, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0d0d0d';
      ctx.beginPath();
      ctx.arc(ax, 198, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e5e5e5';
      ctx.fillRect(ax - 2.5, 355, 5, 16);
    });

    ctx.strokeStyle = 'rgba(0,0,0,0.35)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(278, 488);
    ctx.lineTo(442, 488);
    ctx.lineTo(466, 616);
    ctx.lineTo(254, 616);
    ctx.closePath();
    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.fillRect(228, 634, 264, 42);
  } else if (id === 'jacket') {
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(344, 180, 32, 496);
    ctx.strokeStyle = 'rgba(255,255,255,0.15)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(344, 180, 32, 496);

    [278, 442].forEach((zx) => {
      ctx.strokeStyle = '#0d0d0d';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(zx, 255);
      ctx.lineTo(zx, 375);
      ctx.stroke();
      ctx.fillStyle = '#a3a3a3';
      ctx.fillRect(zx - 4, 262, 8, 14);
    });

    ctx.strokeStyle = stitchColor;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(222, 248);
    ctx.lineTo(498, 248);
    ctx.stroke();
  } else if (id === 'cap') {
    ctx.strokeStyle = 'rgba(0,0,0,0.32)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(360, 224);
    ctx.lineTo(360, 446);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(360, 224);
    ctx.quadraticCurveTo(255, 310, 232, 438);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(360, 224);
    ctx.quadraticCurveTo(465, 310, 488, 438);
    ctx.stroke();

    [292, 428].forEach((ex) => {
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.beginPath();
      ctx.arc(ex, 294, 5.5, 0, Math.PI * 2);
      ctx.fill();
    });

    const vColor = visorColor === 'match' ? baseHex : visorColor;
    ctx.fillStyle = vColor;
    ctx.beginPath();
    ctx.moveTo(156, 430);
    ctx.quadraticCurveTo(360, 398, 564, 430);
    ctx.quadraticCurveTo(548, 520, 360, 536);
    ctx.quadraticCurveTo(172, 520, 156, 430);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = 1.4;
    for (let i = 1; i <= 5; i++) {
      ctx.beginPath();
      ctx.moveTo(164 + i * 8, 436 + i * 10);
      ctx.quadraticCurveTo(360, 412 + i * 16, 556 - i * 8, 436 + i * 10);
      ctx.stroke();
    }

    ctx.fillStyle = vColor;
    ctx.beginPath();
    ctx.arc(360, 222, 12, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'apron') {
    ctx.strokeStyle = baseHex;
    ctx.lineWidth = 24;
    ctx.lineCap = 'butt';
    ctx.beginPath();
    ctx.moveTo(268, 200);
    ctx.lineTo(268, 86);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(452, 200);
    ctx.lineTo(452, 86);
    ctx.stroke();

    ctx.fillStyle = '#0d0d0d';
    ctx.strokeStyle = '#737373';
    ctx.lineWidth = 2;
    ctx.fillRect(438, 128, 28, 22);
    ctx.strokeRect(438, 128, 28, 22);

    ctx.strokeStyle = baseHex;
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.moveTo(184, 438);
    ctx.lineTo(98, 464);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(536, 438);
    ctx.lineTo(622, 464);
    ctx.stroke();

    ctx.strokeStyle = stitchColor;
    ctx.lineWidth = 2;
    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    ctx.fillRect(236, 480, 118, 146);
    ctx.strokeRect(236, 480, 118, 146);
    ctx.fillRect(366, 480, 118, 146);
    ctx.strokeRect(366, 480, 118, 146);
  } else if (id === 'totebag') {
    const sColor = strapColor === 'match' ? baseHex : strapColor;
    ctx.strokeStyle = sColor;
    ctx.lineWidth = 28;
    ctx.lineCap = 'butt';
    ctx.beginPath();
    ctx.moveTo(278, 306);
    ctx.bezierCurveTo(278, 92, 442, 92, 442, 306);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255,255,255,0.32)';
    ctx.lineWidth = 1.6;
    [278, 442].forEach((hx) => {
      ctx.strokeRect(hx - 14, 276, 28, 30);
      ctx.beginPath();
      ctx.moveTo(hx - 14, 276);
      ctx.lineTo(hx + 14, 306);
      ctx.moveTo(hx + 14, 276);
      ctx.lineTo(hx - 14, 306);
      ctx.stroke();
    });
  }
  ctx.restore();
}

export function renderMockupToCanvas(canvas: HTMLCanvasElement, opts: MockupRenderOptions): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const W = canvas.width;
  const H = canvas.height;
  ctx.save();
  ctx.clearRect(0, 0, W, H);

  // Scale drawing coordinate system (designed for 720x820) proportionally
  const sx = W / 720;
  const sy = H / 820;

  if (opts.bg === 'dark') {
    ctx.fillStyle = '#171717';
  } else if (opts.bg === 'studio') {
    const g = ctx.createRadialGradient(W / 2, H * 0.42, 60 * sx, W / 2, H * 0.5, 480 * sx);
    g.addColorStop(0, '#f0f0f0');
    g.addColorStop(1, '#d4d4d4');
    ctx.fillStyle = g;
  } else {
    ctx.fillStyle = '#f8f8f8';
  }
  ctx.fillRect(0, 0, W, H);

  ctx.scale(sx, sy);

  const prod = opts.product || productsData.find((p) => p.id === opts.productId) || productsData[0];
  const shapeId = resolveSilhouetteId(opts.silhouetteId || prod.id, prod.categoryKey);
  const resolvedWeave = opts.fabricType ? fabricToWeave(opts.fabricType, prod.weave) : prod.weave;

  if (opts.mode === 'photo' && opts.photoEl && opts.photoEl.complete && opts.photoEl.naturalWidth > 0) {
    const ratio = Math.min(660 / opts.photoEl.naturalWidth, 740 / opts.photoEl.naturalHeight);
    const dw = opts.photoEl.naturalWidth * ratio;
    const dh = opts.photoEl.naturalHeight * ratio;
    ctx.drawImage(opts.photoEl, (720 - dw) / 2, (820 - dh) / 2, dw, dh);
  } else {
    // Drop shadow under garment
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.22)';
    ctx.shadowBlur = 32;
    ctx.shadowOffsetY = 18;
    buildGarmentPath(ctx, shapeId);
    ctx.fillStyle = opts.colorHex;
    ctx.fill();
    ctx.restore();

    // Clipped multi-layer fabric shading
    ctx.save();
    buildGarmentPath(ctx, shapeId);
    ctx.clip();

    ctx.fillStyle = opts.colorHex;
    ctx.fillRect(0, 0, 720, 820);

    const tile = getWeaveTile(resolvedWeave, opts.weight || '24s');
    const pat = ctx.createPattern(tile, 'repeat');
    if (pat) {
      ctx.globalCompositeOperation = 'soft-light';
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = pat;
      ctx.fillRect(0, 0, 720, 820);
    }

    ctx.globalCompositeOperation = 'multiply';
    ctx.globalAlpha = 0.6;
    const gradSide = ctx.createLinearGradient(120, 0, 600, 0);
    gradSide.addColorStop(0, 'rgba(0,0,0,0.34)');
    gradSide.addColorStop(0.24, 'rgba(0,0,0,0.04)');
    gradSide.addColorStop(0.5, 'rgba(0,0,0,0)');
    gradSide.addColorStop(0.76, 'rgba(0,0,0,0.08)');
    gradSide.addColorStop(1, 'rgba(0,0,0,0.38)');
    ctx.fillStyle = gradSide;
    ctx.fillRect(0, 0, 720, 820);

    const foldGrad = ctx.createRadialGradient(290, 420, 10, 310, 420, 180);
    foldGrad.addColorStop(0, 'rgba(0,0,0,0.16)');
    foldGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = foldGrad;
    ctx.fillRect(0, 0, 720, 820);

    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha = 0.22;
    const spec = ctx.createRadialGradient(340, 260, 20, 360, 310, 280);
    spec.addColorStop(0, 'rgba(255,255,255,0.65)');
    spec.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = spec;
    ctx.fillRect(0, 0, 720, 820);

    ctx.restore();

    drawGarmentConstructionDetails(ctx, shapeId, opts.colorHex, opts.visorColor, opts.strapColor);
  }

  const box = getPrintBox(shapeId, opts.area);
  if (opts.showGuide) {
    ctx.save();
    ctx.strokeStyle = 'rgba(249,115,22,0.85)';
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 5]);
    ctx.strokeRect(box.x - box.w / 2, box.y - box.h / 2, box.w, box.h);
    ctx.restore();
  }

  const cx = box.x + (opts.offX || 0);
  const cy = box.y + (opts.offY || 0);
  if (opts.designImg || opts.quickText) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(((opts.rot || 0) * Math.PI) / 180);
    ctx.globalAlpha = opts.opacity ?? 0.95;

    if (opts.removeWhite) {
      ctx.globalCompositeOperation = 'multiply';
    }

    if (opts.designImg) {
      const maxDim = Math.min(box.w, box.h) * (opts.scale || 1);
      const ratio = Math.min(maxDim / opts.designImg.width, maxDim / opts.designImg.height);
      const iw = opts.designImg.width * ratio;
      const ih = opts.designImg.height * ratio;
      ctx.drawImage(opts.designImg, -iw / 2, -ih / 2, iw, ih);
    }

    if (opts.quickText) {
      const fs = Math.round(28 * (opts.scale || 1));
      ctx.font = `800 ${fs}px "Open Sans", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = opts.quickTextColor || '#ffffff';
      const yOff = opts.designImg ? Math.min(box.w, box.h) * 0.36 * (opts.scale || 1) : 0;
      ctx.fillText(opts.quickText.toUpperCase(), 0, yOff);
    }

    if (opts.blendFabric && opts.mode === 'textured') {
      ctx.globalCompositeOperation = 'soft-light';
      ctx.globalAlpha = 0.25;
      const tile = getWeaveTile(resolvedWeave, opts.weight || '24s');
      const pat = ctx.createPattern(tile, 'repeat');
      if (pat) {
        ctx.fillStyle = pat;
        ctx.fillRect(-160, -160, 320, 320);
      }
    }

    ctx.restore();
  }

  ctx.restore();
}

export function createExportCanvas(
  opts: MockupRenderOptions & { qty: number; finishing: string; designName: string }
): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 720;
  c.height = 930;
  const temp = document.createElement('canvas');
  temp.width = 720;
  temp.height = 820;

  renderMockupToCanvas(temp, {
    ...opts,
    showGuide: false,
  });

  const ctx = c.getContext('2d');
  if (!ctx) return c;

  const prod = opts.product || productsData.find((p) => p.id === opts.productId) || productsData[0];

  ctx.drawImage(temp, 0, 0);
  ctx.fillStyle = '#0d0d0d';
  ctx.fillRect(0, 820, 720, 110);
  ctx.fillStyle = '#f97316';
  ctx.fillRect(0, 820, 720, 3);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px "Open Sans", sans-serif';
  ctx.fillText(`PEEK ME APPAREL — ${prod.name.toUpperCase()}`, 28, 858);
  ctx.fillStyle = '#d4d4d4';
  ctx.font = '14px "Open Sans", sans-serif';
  ctx.fillText(
    `Warna: ${opts.colorName || opts.colorHex} (${opts.colorHex})  •  Area: ${opts.area}  •  Qty: ${opts.qty} pcs  •  ${opts.finishing}`,
    28,
    886
  );
  ctx.fillStyle = '#a3a3a3';
  ctx.font = '12px "Open Sans", sans-serif';
  ctx.fillText(
    `@peekmeapparel  •  File Desain: ${opts.designName || opts.quickText || 'Belum ada'}`,
    28,
    910
  );

  return c;
}

export function drawWeavePreview(
  canvas: HTMLCanvasElement,
  color: string,
  weave: WeaveType,
  weight: CottonWeight,
  scale = 1
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const tile = getWeaveTile(weave, weight);
  const pat = ctx.createPattern(tile, 'repeat');
  if (!pat) return;
  ctx.save();
  if (scale !== 1) ctx.scale(scale, scale);
  ctx.globalCompositeOperation = 'soft-light';
  ctx.globalAlpha = scale > 1 ? 0.85 : 0.7;
  ctx.fillStyle = pat;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.restore();
}
