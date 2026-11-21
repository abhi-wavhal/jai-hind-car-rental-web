import { createDriver } from './browser.mjs';
import fs from 'fs';
import path from 'path';

const stagingDir = 'E:/Jai Hind Car Rental/Website/Scratch/06_Temporary_Files/staging';
const outDir = 'E:/Jai Hind Car Rental/Website/Scratch/06_Temporary_Files/inspected_thumbs';

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

async function run() {
  const driver = await createDriver('chrome', { width: 1280, height: 720 });
  const files = fs.readdirAll ? fs.readdirAll(stagingDir) : fs.readdirSync(stagingDir).filter(f => f.endsWith('.jpg') && !f.includes('key0'));

  console.log(`Inspecting ${files.length} images...`);

  try {
    for (const f of files) {
      const fullPath = path.join(stagingDir, f).replace(/\\/g, '/');
      const dataUri = `data:image/jpeg;base64,${fs.readFileSync(fullPath).toString('base64')}`;
      
      // Load an HTML page with the image embedded
      await driver.executeScript((uri) => {
        document.body.innerHTML = `
          <div style="background:#111; display:flex; justify-content:center; align-items:center; height:100vh; margin:0;">
            <img id="carImg" src="${uri}" style="max-width:95vw; max-height:95vh; object-fit:contain; border:2px solid #555;" />
          </div>
        `;
      }, dataUri);

      await driver.sleep(300);
      const b64 = await driver.takeScreenshot();
      const outPath = path.join(outDir, `inspect_${f}.png`);
      fs.writeFileSync(outPath, b64, 'base64');
      console.log(`Inspected: ${f} -> ${path.basename(outPath)}`);
    }
  } finally {
    await driver.quit();
  }
}

run().catch(console.error);

