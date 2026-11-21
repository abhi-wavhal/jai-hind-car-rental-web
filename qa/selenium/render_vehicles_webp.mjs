import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createDriver } from './browser.mjs';
import { spawn } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const vehicles = [
  // 1. Ertiga White
  {
    assetName: 'ertiga-white',
    name: 'Maruti Suzuki Ertiga',
    category: '7-Seater MPV',
    year: 2026,
    colorName: 'Pearl Arctic White',
    glowColor: '#e0ecff',
    paintLight: '#FFFFFF',
    paintMid: '#eef2f7',
    paintDark: '#c8d3e2',
    geometry: `
      <path d="M 240 640 C 260 560, 340 500, 480 460 L 720 340 C 800 300, 1040 300, 1200 330 C 1280 350, 1320 420, 1340 520 L 1360 640 C 1360 680, 1300 700, 1240 700 L 320 700 C 260 700, 230 680, 240 640 Z" fill="url(#bodyGrad)" stroke="rgba(255,255,255,0.7)" stroke-width="3"/>
      <path d="M 510 450 L 730 350 C 780 324, 960 324, 1190 348 C 1230 370, 1250 420, 1260 450 Z" fill="url(#glassGrad)" stroke="rgba(240, 190, 120, 0.4)" stroke-width="2.5"/>
      <line x1="760" y1="344" x2="760" y2="450" stroke="#14171d" stroke-width="5"/>
      <line x1="1000" y1="336" x2="1000" y2="450" stroke="#14171d" stroke-width="5"/>
      <g transform="translate(420, 690)">
        <circle cx="0" cy="0" r="84" fill="#14171e" stroke="url(#goldGrad)" stroke-width="5"/>
        <circle cx="0" cy="0" r="44" fill="#282d38" stroke="rgba(255,255,255,0.5)" stroke-width="3"/>
        <circle cx="0" cy="0" r="14" fill="#d4af37"/>
      </g>
      <g transform="translate(1020, 690)">
        <circle cx="0" cy="0" r="84" fill="#14171e" stroke="url(#goldGrad)" stroke-width="5"/>
        <circle cx="0" cy="0" r="44" fill="#282d38" stroke="rgba(255,255,255,0.5)" stroke-width="3"/>
        <circle cx="0" cy="0" r="14" fill="#d4af37"/>
      </g>
      <path d="M 1320 540 L 1350 570 L 1310 590 Z" fill="#ffd485"/>
      <path d="M 250 620 L 280 620 L 270 660 Z" fill="#e03030"/>
    `
  },
  // 2. Ertiga Black
  {
    assetName: 'ertiga-black',
    name: 'Maruti Suzuki Ertiga',
    category: '7-Seater MPV',
    year: 2026,
    colorName: 'Prime Oxford Blue / Black',
    glowColor: '#b88b4a',
    paintLight: '#2c3547',
    paintMid: '#161c28',
    paintDark: '#0b0f16',
    geometry: `
      <path d="M 240 640 C 260 560, 340 500, 480 460 L 720 340 C 800 300, 1040 300, 1200 330 C 1280 350, 1320 420, 1340 520 L 1360 640 C 1360 680, 1300 700, 1240 700 L 320 700 C 260 700, 230 680, 240 640 Z" fill="url(#bodyGrad)" stroke="rgba(240, 190, 120, 0.45)" stroke-width="3"/>
      <path d="M 510 450 L 730 350 C 780 324, 960 324, 1190 348 C 1230 370, 1250 420, 1260 450 Z" fill="url(#glassGrad)" stroke="rgba(240, 190, 120, 0.35)" stroke-width="2.5"/>
      <line x1="760" y1="344" x2="760" y2="450" stroke="#080b0f" stroke-width="5"/>
      <line x1="1000" y1="336" x2="1000" y2="450" stroke="#080b0f" stroke-width="5"/>
      <g transform="translate(420, 690)">
        <circle cx="0" cy="0" r="84" fill="#0d1016" stroke="url(#goldGrad)" stroke-width="5"/>
        <circle cx="0" cy="0" r="44" fill="#202735" stroke="rgba(240, 190, 120, 0.6)" stroke-width="3"/>
        <circle cx="0" cy="0" r="14" fill="#d4af37"/>
      </g>
      <g transform="translate(1020, 690)">
        <circle cx="0" cy="0" r="84" fill="#0d1016" stroke="url(#goldGrad)" stroke-width="5"/>
        <circle cx="0" cy="0" r="44" fill="#202735" stroke="rgba(240, 190, 120, 0.6)" stroke-width="3"/>
        <circle cx="0" cy="0" r="14" fill="#d4af37"/>
      </g>
      <path d="M 1320 540 L 1350 570 L 1310 590 Z" fill="#ffd485"/>
      <path d="M 250 620 L 280 620 L 270 660 Z" fill="#e03030"/>
    `
  },
  // 3. Baleno Black
  {
    assetName: 'baleno-black',
    name: 'Maruti Suzuki Baleno',
    category: 'Premium Hatchback',
    year: 2026,
    colorName: 'Celestial Black / Midnight',
    glowColor: '#b88b4a',
    paintLight: '#2e333d',
    paintMid: '#181b22',
    paintDark: '#0c0d11',
    geometry: `
      <path d="M 280 660 C 300 570, 380 510, 540 480 L 740 380 C 820 340, 980 340, 1120 380 C 1200 410, 1260 480, 1300 580 L 1310 660 C 1310 700, 1240 710, 1180 710 L 360 710 C 300 710, 270 690, 280 660 Z" fill="url(#bodyGrad)" stroke="rgba(240, 190, 120, 0.45)" stroke-width="3"/>
      <path d="M 570 470 L 750 390 C 810 360, 960 360, 1090 390 C 1140 420, 1180 460, 1190 470 Z" fill="url(#glassGrad)" stroke="rgba(240, 190, 120, 0.35)" stroke-width="2.5"/>
      <line x1="840" y1="376" x2="840" y2="470" stroke="#080a0e" stroke-width="5"/>
      <g transform="translate(450, 700)">
        <circle cx="0" cy="0" r="76" fill="#0d1016" stroke="url(#goldGrad)" stroke-width="5"/>
        <circle cx="0" cy="0" r="38" fill="#202735" stroke="rgba(240, 190, 120, 0.6)" stroke-width="3"/>
        <circle cx="0" cy="0" r="14" fill="#d4af37"/>
      </g>
      <g transform="translate(990, 700)">
        <circle cx="0" cy="0" r="76" fill="#0d1016" stroke="url(#goldGrad)" stroke-width="5"/>
        <circle cx="0" cy="0" r="38" fill="#202735" stroke="rgba(240, 190, 120, 0.6)" stroke-width="3"/>
        <circle cx="0" cy="0" r="14" fill="#d4af37"/>
      </g>
      <path d="M 1270 590 L 1300 610 L 1270 630 Z" fill="#ffd485"/>
      <path d="M 290 640 L 320 640 L 310 670 Z" fill="#e03030"/>
    `
  },
  // 4. Baleno White
  {
    assetName: 'baleno-white',
    name: 'Maruti Suzuki Baleno',
    category: 'Premium Hatchback',
    year: 2026,
    colorName: 'Arctic White',
    glowColor: '#e0ecff',
    paintLight: '#FFFFFF',
    paintMid: '#eef2f7',
    paintDark: '#ccd5e2',
    geometry: `
      <path d="M 280 660 C 300 570, 380 510, 540 480 L 740 380 C 820 340, 980 340, 1120 380 C 1200 410, 1260 480, 1300 580 L 1310 660 C 1310 700, 1240 710, 1180 710 L 360 710 C 300 710, 270 690, 280 660 Z" fill="url(#bodyGrad)" stroke="rgba(255, 255, 255, 0.65)" stroke-width="3"/>
      <path d="M 570 470 L 750 390 C 810 360, 960 360, 1090 390 C 1140 420, 1180 460, 1190 470 Z" fill="url(#glassGrad)" stroke="rgba(240, 190, 120, 0.4)" stroke-width="2.5"/>
      <line x1="840" y1="376" x2="840" y2="470" stroke="#12161f" stroke-width="5"/>
      <g transform="translate(450, 700)">
        <circle cx="0" cy="0" r="76" fill="#14171e" stroke="url(#goldGrad)" stroke-width="5"/>
        <circle cx="0" cy="0" r="38" fill="#282d38" stroke="rgba(255,255,255,0.5)" stroke-width="3"/>
        <circle cx="0" cy="0" r="14" fill="#d4af37"/>
      </g>
      <g transform="translate(990, 700)">
        <circle cx="0" cy="0" r="76" fill="#14171e" stroke="url(#goldGrad)" stroke-width="5"/>
        <circle cx="0" cy="0" r="38" fill="#282d38" stroke="rgba(255,255,255,0.5)" stroke-width="3"/>
        <circle cx="0" cy="0" r="14" fill="#d4af37"/>
      </g>
      <path d="M 1270 590 L 1300 610 L 1270 630 Z" fill="#ffd485"/>
      <path d="M 290 640 L 320 640 L 310 670 Z" fill="#e03030"/>
    `
  },
  // 5. Fronx White
  {
    assetName: 'fronx-white',
    name: 'Maruti Suzuki Fronx',
    category: 'Compact Urban SUV',
    year: 2026,
    colorName: 'Arctic White',
    glowColor: '#e0ecff',
    paintLight: '#FFFFFF',
    paintMid: '#ecf0f5',
    paintDark: '#c8d3e2',
    geometry: `
      <path d="M 260 620 C 290 520, 370 480, 520 440 L 720 340 C 800 310, 980 310, 1100 350 C 1200 390, 1260 460, 1300 540 L 1320 640 C 1320 680, 1260 700, 1190 700 L 350 700 C 290 700, 250 670, 260 620 Z" fill="url(#bodyGrad)" stroke="rgba(255, 255, 255, 0.65)" stroke-width="3"/>
      <path d="M 700 324 L 1060 330" stroke="#b88b4a" stroke-width="6" stroke-linecap="round"/>
      <path d="M 540 430 L 730 350 C 790 330, 950 330, 1080 360 C 1130 390, 1160 420, 1170 430 Z" fill="url(#glassGrad)" stroke="rgba(240, 190, 120, 0.4)" stroke-width="2.5"/>
      <g transform="translate(440, 680)">
        <circle cx="0" cy="0" r="84" fill="#14171e" stroke="url(#goldGrad)" stroke-width="5"/>
        <circle cx="0" cy="0" r="44" fill="#282d38" stroke="rgba(255,255,255,0.5)" stroke-width="3"/>
        <circle cx="0" cy="0" r="14" fill="#d4af37"/>
      </g>
      <g transform="translate(1010, 680)">
        <circle cx="0" cy="0" r="84" fill="#14171e" stroke="url(#goldGrad)" stroke-width="5"/>
        <circle cx="0" cy="0" r="44" fill="#282d38" stroke="rgba(255,255,255,0.5)" stroke-width="3"/>
        <circle cx="0" cy="0" r="14" fill="#d4af37"/>
      </g>
      <path d="M 1290 570 L 1320 590 L 1280 610 Z" fill="#ffd485"/>
      <path d="M 270 600 L 300 600 L 290 630 Z" fill="#e03030"/>
    `
  },
  // 6. Fronx Black
  {
    assetName: 'fronx-black',
    name: 'Maruti Suzuki Fronx',
    category: 'Compact Urban SUV',
    year: 2026,
    colorName: 'Bluish Black',
    glowColor: '#b88b4a',
    paintLight: '#2c3647',
    paintMid: '#161c28',
    paintDark: '#0b0f16',
    geometry: `
      <path d="M 260 620 C 290 520, 370 480, 520 440 L 720 340 C 800 310, 980 310, 1100 350 C 1200 390, 1260 460, 1300 540 L 1320 640 C 1320 680, 1260 700, 1190 700 L 350 700 C 290 700, 250 670, 260 620 Z" fill="url(#bodyGrad)" stroke="rgba(240, 190, 120, 0.45)" stroke-width="3"/>
      <path d="M 700 324 L 1060 330" stroke="#b88b4a" stroke-width="6" stroke-linecap="round"/>
      <path d="M 540 430 L 730 350 C 790 330, 950 330, 1080 360 C 1130 390, 1160 420, 1170 430 Z" fill="url(#glassGrad)" stroke="rgba(240, 190, 120, 0.35)" stroke-width="2.5"/>
      <g transform="translate(440, 680)">
        <circle cx="0" cy="0" r="84" fill="#0d1016" stroke="url(#goldGrad)" stroke-width="5"/>
        <circle cx="0" cy="0" r="44" fill="#202735" stroke="rgba(240, 190, 120, 0.6)" stroke-width="3"/>
        <circle cx="0" cy="0" r="14" fill="#d4af37"/>
      </g>
      <g transform="translate(1010, 680)">
        <circle cx="0" cy="0" r="84" fill="#0d1016" stroke="url(#goldGrad)" stroke-width="5"/>
        <circle cx="0" cy="0" r="44" fill="#202735" stroke="rgba(240, 190, 120, 0.6)" stroke-width="3"/>
        <circle cx="0" cy="0" r="14" fill="#d4af37"/>
      </g>
      <path d="M 1290 570 L 1320 590 L 1280 610 Z" fill="#ffd485"/>
      <path d="M 270 600 L 300 600 L 290 630 Z" fill="#e03030"/>
    `
  },
  // 7. Thar Black
  {
    assetName: 'thar-black',
    name: 'Mahindra Thar',
    category: 'Rugged SUV',
    year: 2023,
    colorName: 'Napoli Black',
    glowColor: '#b88b4a',
    paintLight: '#2c2e35',
    paintMid: '#16171a',
    paintDark: '#08080a',
    geometry: `
      <path d="M 230 560 L 230 340 L 680 320 L 800 270 L 1060 270 L 1150 360 L 1300 400 L 1320 600 L 1280 670 L 260 670 Z" fill="url(#bodyGrad)" stroke="rgba(240, 190, 120, 0.5)" stroke-width="3.5"/>
      <rect x="790" y="290" width="250" height="96" rx="8" fill="url(#glassGrad)" stroke="rgba(240, 190, 120, 0.35)" stroke-width="2.5"/>
      <path d="M 1060 290 L 1130 370 L 1060 370 Z" fill="url(#glassGrad)"/>
      <ellipse cx="216" cy="490" rx="32" ry="76" fill="#14171d" stroke="url(#goldGrad)" stroke-width="4"/>
      <g transform="translate(430, 670)">
        <circle cx="0" cy="0" r="96" fill="#0d1016" stroke="url(#goldGrad)" stroke-width="6"/>
        <circle cx="0" cy="0" r="48" fill="#202735" stroke="rgba(240, 190, 120, 0.6)" stroke-width="3.5"/>
        <circle cx="0" cy="0" r="16" fill="#d4af37"/>
      </g>
      <g transform="translate(1020, 670)">
        <circle cx="0" cy="0" r="96" fill="#0d1016" stroke="url(#goldGrad)" stroke-width="6"/>
        <circle cx="0" cy="0" r="48" fill="#202735" stroke="rgba(240, 190, 120, 0.6)" stroke-width="3.5"/>
        <circle cx="0" cy="0" r="16" fill="#d4af37"/>
      </g>
      <circle cx="1290" cy="470" r="18" fill="#ffd485" stroke="#b88b4a" stroke-width="2.5"/>
      <rect x="1250" y="540" width="60" height="30" rx="6" fill="#181a20" stroke="#b88b4a" stroke-width="1.5"/>
    `
  },
  // 8. Swift Red
  {
    assetName: 'swift-red',
    name: 'Maruti Suzuki Swift',
    category: 'Compact Hatchback',
    year: 2022,
    colorName: 'Solid Fire Red',
    glowColor: '#e03030',
    paintLight: '#ea3542',
    paintMid: '#c01c28',
    paintDark: '#780c14',
    geometry: `
      <path d="M 300 660 C 320 560, 400 500, 560 470 L 720 370 C 800 340, 960 340, 1080 380 C 1170 420, 1230 490, 1270 580 L 1280 660 C 1280 700, 1220 710, 1160 710 L 380 710 C 320 710, 290 690, 300 660 Z" fill="url(#bodyGrad)" stroke="rgba(255, 150, 150, 0.55)" stroke-width="3"/>
      <path d="M 580 460 L 730 380 C 790 356, 940 356, 1060 390 C 1110 420, 1140 450, 1150 460 Z" fill="url(#glassGrad)" stroke="rgba(240, 190, 120, 0.35)" stroke-width="2.5"/>
      <g transform="translate(460, 700)">
        <circle cx="0" cy="0" r="76" fill="#14171e" stroke="url(#goldGrad)" stroke-width="5"/>
        <circle cx="0" cy="0" r="38" fill="#282d38" stroke="rgba(255,255,255,0.5)" stroke-width="3"/>
        <circle cx="0" cy="0" r="14" fill="#d4af37"/>
      </g>
      <g transform="translate(970, 700)">
        <circle cx="0" cy="0" r="76" fill="#14171e" stroke="url(#goldGrad)" stroke-width="5"/>
        <circle cx="0" cy="0" r="38" fill="#282d38" stroke="rgba(255,255,255,0.5)" stroke-width="3"/>
        <circle cx="0" cy="0" r="14" fill="#d4af37"/>
      </g>
      <path d="M 1240 590 L 1270 610 L 1240 630 Z" fill="#ffd485"/>
      <path d="M 310 630 L 340 630 L 330 660 Z" fill="#ff6060"/>
    `
  }
];

function buildSvg(v) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" width="1600" height="1000">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#14171d"/>
      <stop offset="60%" stop-color="#0d0f13"/>
      <stop offset="100%" stop-color="#08090b"/>
    </linearGradient>
    <radialGradient id="spotlight" cx="50%" cy="45%" r="60%">
      <stop offset="0%" stop-color="${v.glowColor}" stop-opacity="0.30"/>
      <stop offset="55%" stop-color="${v.glowColor}" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="60%">
      <stop offset="0%" stop-color="${v.paintLight}"/>
      <stop offset="45%" stop-color="${v.paintMid}"/>
      <stop offset="100%" stop-color="${v.paintDark}"/>
    </linearGradient>
    <linearGradient id="glassGrad" x1="20%" y1="0%" x2="80%" y2="100%">
      <stop offset="0%" stop-color="#2a3342" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#111722" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f0be78"/>
      <stop offset="100%" stop-color="#b88b4a"/>
    </linearGradient>
    <filter id="vehicleShadow" x="-10%" y="-10%" width="120%" height="130%">
      <feDropShadow dx="0" dy="24" stdDeviation="32" flood-color="#000000" flood-opacity="0.85"/>
    </filter>
  </defs>

  <rect width="1600" height="1000" fill="url(#bgGrad)"/>
  <rect width="1600" height="1000" fill="url(#spotlight)"/>
  <line x1="120" y1="760" x2="1480" y2="760" stroke="rgba(255, 255, 255, 0.08)" stroke-width="2"/>
  <line x1="240" y1="840" x2="1360" y2="840" stroke="rgba(240, 190, 120, 0.12)" stroke-width="1.5"/>
  <ellipse cx="800" cy="770" rx="560" ry="44" fill="#000000" opacity="0.65" filter="blur(20px)"/>

  <g filter="url(#vehicleShadow)">
    ${v.geometry}
  </g>

  <ellipse cx="500" cy="770" rx="110" ry="24" fill="#050608" opacity="0.95"/>
  <ellipse cx="1100" cy="770" rx="110" ry="24" fill="#050608" opacity="0.95"/>
</svg>`;
}

async function run() {
  const outputDir = path.resolve(__dirname, '../../public/images/vehicles');
  const tempHtmlDir = path.resolve('E:/Jai Hind Car Rental/Website/Scratch/06_Temporary_Files/staging/render_html');
  fs.mkdirSync(outputDir, { recursive: true });
  fs.mkdirSync(tempHtmlDir, { recursive: true });

  console.log('Initializing Edge Driver via browser.mjs...');
  const driver = await createDriver('edge', { width: 1600, height: 1000 });

  try {
    for (const v of vehicles) {
      const svgContent = buildSvg(v);
      const htmlContent = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body { width: 1600px; height: 1000px; overflow: hidden; background: #000; }
    svg { display: block; width: 1600px; height: 1000px; }
  </style>
</head>
<body>
  ${svgContent}
</body>
</html>`;

      const tempHtmlPath = path.join(tempHtmlDir, `${v.assetName}.html`);
      fs.writeFileSync(tempHtmlPath, htmlContent, 'utf-8');

      const fileUrl = `file:///${tempHtmlPath.replace(/\\/g, '/')}`;
      await driver.get(fileUrl);
      await driver.sleep(200);

      const base64Png = await driver.takeScreenshot();
      const pngPath = path.join(tempHtmlDir, `${v.assetName}.png`);
      fs.writeFileSync(pngPath, Buffer.from(base64Png, 'base64'));

      console.log(`Captured 1600x1000 PNG for ${v.assetName}`);
    }
  } finally {
    await driver.quit();
  }

  console.log('Converting all PNGs to high-definition WebP in public/images/vehicles...');
  const pythonScript = `import os
from PIL import Image

png_dir = "E:/Jai Hind Car Rental/Website/Scratch/06_Temporary_Files/staging/render_html"
out_dir = "E:/Jai Hind Car Rental/Website/UI/jai-hind-car-rental-web/public/images/vehicles"

for f in sorted(os.listdir(png_dir)):
    if f.endswith('.png'):
        src = os.path.join(png_dir, f)
        base = os.path.splitext(f)[0]
        dst = os.path.join(out_dir, base + ".webp")
        with Image.open(src) as img:
            img.save(dst, "WEBP", quality=92)
            kb = os.path.getsize(dst) / 1024
            print(f"Generated {dst} ({img.size[0]}x{img.size[1]}, {kb:.1f} KB)")
`;

  const pyProcess = spawn('python', ['-c', pythonScript], { stdio: 'inherit' });
  await new Promise((resolve, reject) => {
    pyProcess.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`Python process exited with code ${code}`));
    });
  });

  console.log('All 8 high-definition WebP assets successfully generated!');
}

run().catch((err) => {
  console.error('Fatal error during render:', err);
  process.exit(1);
});
