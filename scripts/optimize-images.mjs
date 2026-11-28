import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicImagesDir = path.join(rootDir, 'public', 'images');

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function extractWhiteBackdropToAlpha(inputPath, threshold = 228, featherRange = 30) {
  const resized = await sharp(inputPath).resize(1600, 900, { fit: 'cover' }).toBuffer();
  const { data, info } = await sharp(resized)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const visited = new Uint8Array(width * height);
  const isBg = new Uint8Array(width * height);
  const queue = new Int32Array(width * height);
  let head = 0;
  let tail = 0;

  const isNearWhite = (idx) => {
    const p = idx * channels;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return lum >= threshold - featherRange && max - min <= 34;
  };

  const pushSeed = (x, y) => {
    const idx = y * width + x;
    if (!visited[idx] && isNearWhite(idx)) {
      visited[idx] = 1;
      isBg[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < width; x++) {
    pushSeed(x, 0);
    pushSeed(x, height - 1);
  }
  for (let y = 0; y < height; y++) {
    pushSeed(0, y);
    pushSeed(width - 1, y);
  }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % width;
    const y = (idx - x) / width;
    const neighbors = [
      x > 0 ? idx - 1 : -1,
      x + 1 < width ? idx + 1 : -1,
      y > 0 ? idx - width : -1,
      y + 1 < height ? idx + width : -1,
    ];
    for (const nIdx of neighbors) {
      if (nIdx >= 0 && !visited[nIdx] && isNearWhite(nIdx)) {
        visited[nIdx] = 1;
        isBg[nIdx] = 1;
        queue[tail++] = nIdx;
      }
    }
  }

  for (let i = 0; i < width * height; i++) {
    const p = i * channels;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;

    if (isBg[i] || (lum >= threshold && max - min <= 20)) {
      const t = Math.max(0, Math.min(1, (threshold - lum) / featherRange));
      const alpha = lum >= threshold ? 0 : Math.round(t * 255);
      data[p + 3] = alpha;
      if (alpha > 0 && alpha < 255) {
        data[p] = Math.round(r * 0.28 + 9 * 0.72);
        data[p + 1] = Math.round(g * 0.28 + 9 * 0.72);
        data[p + 2] = Math.round(b * 0.28 + 9 * 0.72);
      }
    }
  }

  return sharp(data, { raw: { width, height, channels } }).png().toBuffer();
}

/**
 * Mid-ground ruins (1600x900): frames the left gothic arch and right low
 * ruin silhouette cleanly with true alpha sky openings so the distant castle
 * towers above the central valley unobstructed.
 */
async function buildMidgroundRuinsLayer(whitbyPath) {
  const resized = await sharp(whitbyPath)
    .rotate()
    .resize(1600, 1065, { fit: 'cover' })
    .toBuffer();

  const base = await sharp(resized)
    .extract({ left: 0, top: 110, width: 1600, height: 900 })
    .modulate({ brightness: 0.34, saturation: 0.25 })
    .tint({ r: 158, g: 132, b: 96 })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { data, info } = base;
  const { width, height, channels } = info;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = y * width + x;
      const p = idx * channels;
      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];
      const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;

      const skyMask = lum > 56 ? 0 : lum > 44 ? (56 - lum) / 12 : 1;

      const nx = x / width;
      const ny = y / height;

      // Keep the left broken abbey arch (nx < 0.28) and far-right wall (nx > 0.88),
      // leaving the tall castle citadel completely crisp and unobstructed.
      let frameWeight = 0;
      if (nx < 0.29) {
        frameWeight = nx < 0.19 ? 1 : Math.max(0, 1 - (nx - 0.19) / 0.1);
      } else if (nx > 0.87) {
        frameWeight = Math.min(1, (nx - 0.87) / 0.08);
      }
      if (ny > 0.74) {
        const groundWeight = Math.min(1, (ny - 0.74) / 0.16);
        frameWeight = Math.max(frameWeight, groundWeight * 0.92);
      }

      const finalAlpha = Math.round(skyMask * frameWeight * 255);
      data[p + 3] = finalAlpha;
      data[p] = Math.min(255, Math.round(r * 0.62));
      data[p + 1] = Math.min(255, Math.round(g * 0.58));
      data[p + 2] = Math.min(255, Math.round(b * 0.54));
    }
  }

  return sharp(data, { raw: { width, height, channels } }).png().toBuffer();
}

/**
 * Foreground bonfire shrine (1600x900): solid stone dais + opaque charred logs
 * and roaring golden flames with true alpha above and zero bottom-edge gaps.
 */
async function buildForegroundBonfireLayer(bonfirePhotoPath) {
  const fireCrop = await sharp(bonfirePhotoPath)
    .rotate()
    .resize(560, 373, { fit: 'cover' })
    .modulate({ brightness: 1.1, saturation: 1.15 })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { data: fData, info: fInfo } = fireCrop;
  for (let y = 0; y < fInfo.height; y++) {
    for (let x = 0; x < fInfo.width; x++) {
      const idx = y * fInfo.width + x;
      const p = idx * fInfo.channels;
      const r = fData[p];
      const g = fData[p + 1];
      const b = fData[p + 2];
      const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;

      const dx = (x - fInfo.width * 0.52) / (fInfo.width * 0.44);
      const dy = (y - fInfo.height * 0.58) / (fInfo.height * 0.48);
      const dist = Math.sqrt(dx * dx + dy * dy);
      const edgeFade = Math.max(0, Math.min(1, 1 - Math.max(0, dist - 0.38) / 0.62));

      // Smoothly transition from pure flame luminance alpha above to solid charred base below
      const baseRamp = Math.max(0, Math.min(1, (y - fInfo.height * 0.48) / (fInfo.height * 0.26)));
      const flameAlpha = lum < 18 ? 0 : Math.min(1, (lum - 18) / 68);
      const combined = Math.max(flameAlpha, baseRamp * 0.96);
      fData[p + 3] = Math.round(edgeFade * combined * 255);
    }
  }

  const flameLogsBuffer = await sharp(fData, {
    raw: { width: fInfo.width, height: fInfo.height, channels: fInfo.channels },
  })
    .png()
    .toBuffer();

  // Solid base flagstones extending cleanly beyond y=900 so displacement never notches bottom
  const terraceSvg = Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">
      <defs>
        <filter id="stoneRough" x="-5%" y="-5%" width="110%" height="115%">
          <feTurbulence type="fractalNoise" baseFrequency="0.032" numOctaves="3" result="noise"/>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="10" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <radialGradient id="hearthGlow" cx="72%" cy="80%" r="36%">
          <stop offset="0%" stop-color="#C46A35" stop-opacity="0.52"/>
          <stop offset="45%" stop-color="#B69A63" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#090909" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="flagstoneGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1E1A16"/>
          <stop offset="35%" stop-color="#12100E"/>
          <stop offset="100%" stop-color="#090909"/>
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#hearthGlow)"/>
      <g filter="url(#stoneRough)">
        <path d="M-40 834 L310 826 L640 832 L900 796 L1155 774 L1395 794 L1640 828 L1640 940 L-40 940 Z" fill="url(#flagstoneGrad)"/>
      </g>
      <rect x="0" y="852" width="1600" height="48" fill="#090909"/>
    </svg>
  `);

  return sharp({
    create: {
      width: 1600,
      height: 900,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([
      { input: terraceSvg, left: 0, top: 0 },
      { input: flameLogsBuffer, left: 875, top: 472, blend: 'over' },
    ])
    .png()
    .toBuffer();
}

/**
 * Relic II: Sealed Mirror — antique engraved Met Museum CC0 bronze medallion
 * centered flush inside its stone & bronze ring without grey margin gaps.
 */
async function buildSealedMirrorRelic(mirrorPath) {
  const size = 500;
  const resized = await sharp(mirrorPath).rotate().resize(size, size, { fit: 'cover' }).toBuffer();
  const rawMirror = await sharp(resized)
    .modulate({ brightness: 0.68, saturation: 0.7 })
    .tint({ r: 192, g: 164, b: 114 })
    .linear(1.18, -14)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { data, info } = rawMirror;
  // Center strictly on the bronze medallion inside mirror2.jpg
  const cx = Math.round(info.width * 0.46);
  const cy = Math.round(info.height * 0.51);
  const radius = 176;
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      const p = (y * info.width + x) * info.channels;
      const dist = Math.hypot(x - cx, y - cy);
      if (dist > radius) {
        data[p + 3] = 0;
      } else if (dist > radius - 3) {
        data[p + 3] = Math.round(((radius - dist) / 3) * 255);
      }
    }
  }
  const boxHalf = 180;
  const discBuffer = await sharp(data, {
    raw: { width: info.width, height: info.height, channels: info.channels },
  })
    .extract({ left: cx - boxHalf, top: cy - boxHalf, width: boxHalf * 2, height: boxHalf * 2 })
    .png()
    .toBuffer();

  const backdropSvg = Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
      <defs>
        <filter id="obsidianNoise">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/>
          <feColorMatrix type="matrix" values="0 0 0 0 0.14  0 0 0 0 0.12  0 0 0 0 0.10  0 0 0 0.22 0"/>
        </filter>
        <radialGradient id="stoneWall" cx="50%" cy="46%" r="65%">
          <stop offset="0%" stop-color="#231F1B"/>
          <stop offset="55%" stop-color="#12100E"/>
          <stop offset="100%" stop-color="#090909"/>
        </radialGradient>
        <radialGradient id="altarDropShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#000000" stop-opacity="0.95"/>
          <stop offset="70%" stop-color="#000000" stop-opacity="0.65"/>
          <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill="url(#stoneWall)"/>
      <rect width="800" height="600" filter="url(#obsidianNoise)"/>
      <path d="M0 448 L800 448 L800 600 L0 600 Z" fill="#13110F"/>
      <line x1="0" y1="448" x2="800" y2="448" stroke="#39332A" stroke-width="2"/>
      <ellipse cx="400" cy="462" rx="185" ry="26" fill="url(#altarDropShadow)"/>
      <circle cx="400" cy="285" r="181" fill="#0B0A09" stroke="#39332A" stroke-width="7"/>
      <circle cx="400" cy="285" r="196" fill="none" stroke="#B69A63" stroke-opacity="0.35" stroke-width="1.5"/>
    </svg>
  `);

  const warmSheenSvg = Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
      <defs>
        <radialGradient id="emberWash" cx="72%" cy="68%" r="54%">
          <stop offset="0%" stop-color="#C46A35" stop-opacity="0.38"/>
          <stop offset="48%" stop-color="#B69A63" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="#090909" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill="url(#emberWash)"/>
    </svg>
  `);

  return sharp(backdropSvg)
    .composite([
      { input: discBuffer, left: 400 - boxHalf, top: 285 - boxHalf },
      { input: warmSheenSvg, blend: 'screen' },
    ])
    .jpeg({ quality: 92 })
    .toBuffer();
}

/**
 * Relic III: Seeker's Lantern — nocturnal wrought-iron lantern illuminated with warm firelight.
 */
async function buildSeekersLanternRelic(lanternPath) {
  const resized = await sharp(lanternPath).rotate().resize(1200, 1600, { fit: 'cover' }).toBuffer();
  const base = await sharp(resized)
    .extract({ left: 40, top: 690, width: 1080, height: 810 })
    .resize(800, 600, { fit: 'fill' })
    .modulate({ brightness: 0.44, saturation: 0.25 })
    .tint({ r: 165, g: 148, b: 122 })
    .toBuffer();

  const atmosphereOverlay = Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
      <defs>
        <radialGradient id="lanternFlame" cx="19.5%" cy="39%" r="36%">
          <stop offset="0%" stop-color="#FFE0A3" stop-opacity="0.92"/>
          <stop offset="14%" stop-color="#E58B3F" stop-opacity="0.72"/>
          <stop offset="40%" stop-color="#C46A35" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#090909" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="vignette" cx="35%" cy="44%" r="72%">
          <stop offset="20%" stop-color="#090909" stop-opacity="0"/>
          <stop offset="78%" stop-color="#090909" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#090909" stop-opacity="0.94"/>
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill="url(#vignette)"/>
      <rect width="800" height="600" fill="url(#lanternFlame)"/>
    </svg>
  `);

  return sharp(base)
    .composite([{ input: atmosphereOverlay, blend: 'over' }])
    .jpeg({ quality: 92 })
    .toBuffer();
}

/**
 * Relic IV: Forge Anvil — crisp dark-smithy chained anvil lit by warm hearth side-light
 * and subtle floating amber embers without obscuring the iron horn.
 */
async function buildForgeAnvilRelic(anvilPath) {
  const resized = await sharp(anvilPath).rotate().resize(920, 690, { fit: 'cover' }).toBuffer();
  const base = await sharp(resized)
    .extract({ left: 60, top: 65, width: 800, height: 600 })
    .modulate({ brightness: 0.44, saturation: 0.58 })
    .tint({ r: 192, g: 156, b: 118 })
    .linear(1.28, -20)
    .toBuffer();

  const shadowVignette = Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
      <defs>
        <radialGradient id="smithyShadow" cx="48%" cy="48%" r="64%">
          <stop offset="22%" stop-color="#090909" stop-opacity="0.06"/>
          <stop offset="74%" stop-color="#090909" stop-opacity="0.78"/>
          <stop offset="100%" stop-color="#090909" stop-opacity="0.96"/>
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill="url(#smithyShadow)"/>
    </svg>
  `);

  const warmSideLightAndSparks = Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
      <defs>
        <radialGradient id="hearthSpill" cx="102%" cy="18%" r="65%">
          <stop offset="0%" stop-color="#E6863E" stop-opacity="0.52"/>
          <stop offset="40%" stop-color="#C46A35" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#090909" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill="url(#hearthSpill)"/>
      <circle cx="670" cy="145" r="2.2" fill="#FFBE6B" opacity="0.88"/>
      <circle cx="715" cy="195" r="1.6" fill="#C46A35" opacity="0.85"/>
      <circle cx="645" cy="215" r="1.5" fill="#FFBE6B" opacity="0.72"/>
      <circle cx="742" cy="128" r="2" fill="#FFBE6B" opacity="0.8"/>
      <circle cx="590" cy="180" r="1.3" fill="#C46A35" opacity="0.7"/>
      <circle cx="688" cy="262" r="1.4" fill="#FFBE6B" opacity="0.65"/>
    </svg>
  `);

  return sharp(base)
    .composite([
      { input: shadowVignette, blend: 'over' },
      { input: warmSideLightAndSparks, blend: 'screen' },
    ])
    .jpeg({ quality: 92 })
    .toBuffer();
}

/**
 * Covenant Seal Medallions: embeds official Meshery & Layer5 SVGs re-colored in
 * forged antique gold (#D4B572) and warm bronze-ember (#9A562B) inside an
 * obsidian double-bevel stone medallion matching The Forgotten Kingdom theme.
 */
async function buildCovenantSeal(svgPath, variant) {
  let svgText = await fs.readFile(svgPath, 'utf8');

  if (variant === 'layer5') {
    // Strip the flat grey background rect so the obsidian medallion shines through
    svgText = svgText.replace(/<rect[^>]*fill:#3c494f[^>]*\/>/gi, '');
  }

  // Re-forge brand teals into antique kingdom gold and aged bronze-ember
  svgText = svgText
    .replace(/#00d3a9/gi, '#D4B572')
    .replace(/#00b39f/gi, '#9E582B');

  const markSize = variant === 'layer5' ? 210 : 250;
  const markOffset = Math.round((480 - markSize) / 2);
  const markPng = await sharp(Buffer.from(svgText))
    .resize(markSize, markSize, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  const sealBackdrop = Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="480" height="480" viewBox="0 0 480 480">
      <defs>
        <filter id="sealStone">
          <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="3" stitchTiles="stitch"/>
          <feColorMatrix type="matrix" values="0 0 0 0 0.14  0 0 0 0 0.12  0 0 0 0 0.10  0 0 0 0.25 0"/>
        </filter>
        <radialGradient id="obsidianDisk" cx="50%" cy="46%" r="54%">
          <stop offset="0%" stop-color="#27211B"/>
          <stop offset="68%" stop-color="#141210"/>
          <stop offset="100%" stop-color="#090909"/>
        </radialGradient>
        <radialGradient id="emberRim" cx="50%" cy="62%" r="50%">
          <stop offset="0%" stop-color="#C46A35" stop-opacity="0.34"/>
          <stop offset="52%" stop-color="#B69A63" stop-opacity="0.12"/>
          <stop offset="100%" stop-color="#090909" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="480" height="480" fill="#090909"/>
      <rect width="480" height="480" filter="url(#sealStone)"/>
      <circle cx="240" cy="240" r="208" fill="url(#obsidianDisk)" stroke="#39332A" stroke-width="6"/>
      <circle cx="240" cy="240" r="196" fill="none" stroke="#B69A63" stroke-opacity="0.58" stroke-width="2"/>
      <circle cx="240" cy="240" r="184" fill="none" stroke="#B69A63" stroke-opacity="0.22" stroke-width="1"/>
      <!-- Cardinal compass ticks -->
      <path d="M240 20V38M240 442V460M20 240H38M442 240H460" stroke="#B69A63" stroke-width="2.2" stroke-linecap="round"/>
      <rect width="480" height="480" fill="url(#emberRim)"/>
    </svg>
  `);

  return sharp(sealBackdrop)
    .composite([{ input: markPng, left: markOffset, top: markOffset }])
    .jpeg({ quality: 92 })
    .toBuffer();
}

async function writeResponsiveVariants(sourceInput, outDir, baseName, widths, hasAlpha = false) {
  await ensureDir(outDir);
  const metadata = await sharp(sourceInput).metadata();
  const aspect = metadata.height / metadata.width;

  for (const w of widths) {
    const targetW = w;
    const targetH = Math.round(targetW * aspect);

    await sharp(sourceInput)
      .resize(targetW, targetH, { fit: 'fill' })
      .avif({ quality: hasAlpha ? 56 : 52, effort: 5 })
      .toFile(path.join(outDir, `${baseName}-${w}.avif`));

    await sharp(sourceInput)
      .resize(targetW, targetH, { fit: 'fill' })
      .webp({ quality: hasAlpha ? 64 : 74, alphaQuality: 74, effort: 6 })
      .toFile(path.join(outDir, `${baseName}-${w}.webp`));
  }

  const fallbackW = widths[widths.length - 1];
  const fallbackTargetW = fallbackW;
  const fallbackTargetH = Math.round(fallbackTargetW * aspect);
  const fallbackExt = hasAlpha ? 'png' : 'jpg';
  const fallbackOut = path.join(outDir, `${baseName}.${fallbackExt}`);

  if (hasAlpha) {
    await sharp(sourceInput)
      .resize(fallbackTargetW, fallbackTargetH, { fit: 'fill' })
      .png({ compressionLevel: 9 })
      .toFile(fallbackOut);
    const verifyStats = await sharp(fallbackOut).stats();
    const alphaChannel = verifyStats.channels[3];
    console.log(
      `[alpha verified] ${baseName}.${fallbackExt}: minAlpha=${alphaChannel?.min}, maxAlpha=${alphaChannel?.max}, size=${fallbackTargetW}x${fallbackTargetH}`,
    );
  } else {
    await sharp(sourceInput)
      .resize(fallbackTargetW, fallbackTargetH, { fit: 'fill' })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(fallbackOut);
    console.log(`[exported] ${baseName}.${fallbackExt}: size=${fallbackTargetW}x${fallbackTargetH}`);
  }
}

async function main() {
  const artifactDir = process.env.ARTIFACT_DIR;
  if (!artifactDir) {
    console.error('ARTIFACT_DIR environment variable is required.');
    process.exit(1);
  }

  const commonsDir = path.join(artifactDir, 'scratch', 'commons');
  const heroOut = path.join(publicImagesDir, 'hero');
  const relicsOut = path.join(publicImagesDir, 'relics');

  const skyPath = path.join(artifactDir, 'hero_sky_1795685248379.jpg');
  const castlePath = path.join(artifactDir, 'ruined_gothic_citadel_cutout_1795685331933.jpg');
  const whitbyPath = path.join(commonsDir, 'whitby.jpg');
  const bonfirePhotoPath = path.join(commonsDir, 'bonfire1.jpg');

  const lensPath = path.join(artifactDir, 'relic_watchmans_lens_1795685274147.jpg');
  const mirrorPath = path.join(commonsDir, 'mirror2.jpg');
  const lanternPath = path.join(commonsDir, 'lantern_real.jpg');
  const anvilPath = path.join(commonsDir, 'anvil2.jpg');

  const skyNormalized = await sharp(skyPath).resize(1440, 810, { fit: 'cover' }).toBuffer();
  await writeResponsiveVariants(skyNormalized, heroOut, 'sky', [480, 760, 1440], false);

  const castleCutout = await extractWhiteBackdropToAlpha(castlePath, 232, 30);
  await writeResponsiveVariants(castleCutout, heroOut, 'castle', [480, 760, 1440], true);

  const ruinsCutout = await buildMidgroundRuinsLayer(whitbyPath);
  await writeResponsiveVariants(ruinsCutout, heroOut, 'ruins', [480, 760, 1440], true);

  const bonfireCutout = await buildForegroundBonfireLayer(bonfirePhotoPath);
  await writeResponsiveVariants(bonfireCutout, heroOut, 'bonfire', [480, 760, 1440], true);

  const skyOg = await sharp(skyNormalized).resize(1200, 630, { fit: 'cover' }).toBuffer();
  const castleOg = await sharp(castleCutout).resize(1200, 630, { fit: 'cover' }).toBuffer();
  const ruinsOg = await sharp(ruinsCutout).resize(1200, 630, { fit: 'cover' }).toBuffer();
  const bonfireOg = await sharp(bonfireCutout).resize(1200, 630, { fit: 'cover' }).toBuffer();

  await ensureDir(publicImagesDir);
  await sharp(skyOg)
    .composite([{ input: castleOg }, { input: ruinsOg }, { input: bonfireOg }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(path.join(publicImagesDir, 'og-kingdom.jpg'));
  console.log('[exported] og-kingdom.jpg: 1200x630');

  await writeResponsiveVariants(lensPath, relicsOut, 'watchmans-lens', [480, 800], false);

  const mirrorRelic = await buildSealedMirrorRelic(mirrorPath);
  await writeResponsiveVariants(mirrorRelic, relicsOut, 'sealed-mirror', [480, 800], false);

  const lanternRelic = await buildSeekersLanternRelic(lanternPath);
  await writeResponsiveVariants(lanternRelic, relicsOut, 'seekers-lantern', [480, 800], false);

  const anvilRelic = await buildForgeAnvilRelic(anvilPath);
  await writeResponsiveVariants(anvilRelic, relicsOut, 'forge-anvil', [480, 800], false);

  // Enhanced Meshery & Layer5 Covenant Seals
  const covenantsOut = path.join(publicImagesDir, 'covenants');
  const mesherySeal = await buildCovenantSeal(
    path.join(commonsDir, 'meshery-official.svg'),
    'meshery',
  );
  await writeResponsiveVariants(mesherySeal, covenantsOut, 'meshery-seal', [240, 480], false);

  const layer5Seal = await buildCovenantSeal(
    path.join(commonsDir, 'layer5-official.svg'),
    'layer5',
  );
  await writeResponsiveVariants(layer5Seal, covenantsOut, 'layer5-seal', [240, 480], false);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
