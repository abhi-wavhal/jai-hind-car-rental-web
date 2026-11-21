import { createDriver } from './browser.mjs';
import fs from 'fs';

async function run() {
  const driver = await createDriver('chrome', { width: 1600, height: 2400 });
  try {
    const fileUrl = 'file:///E:/Jai%20Hind%20Car%20Rental/Website/Scratch/06_Temporary_Files/staging/viewer.html';
    await driver.get(fileUrl);
    await driver.sleep(2000);

    const b64 = await driver.takeScreenshot();
    const outPath = 'E:/Jai Hind Car Rental/Website/Scratch/06_Temporary_Files/viewer_overview_1.png';
    fs.writeFileSync(outPath, b64, 'base64');
    console.log('Saved overview screenshot 1');

    await driver.executeScript('window.scrollTo(0, 1600)');
    await driver.sleep(500);
    const b64_2 = await driver.takeScreenshot();
    const outPath_2 = 'E:/Jai Hind Car Rental/Website/Scratch/06_Temporary_Files/viewer_overview_2.png';
    fs.writeFileSync(outPath_2, b64_2, 'base64');
    console.log('Saved overview screenshot 2');

    await driver.executeScript('window.scrollTo(0, 3200)');
    await driver.sleep(500);
    const b64_3 = await driver.takeScreenshot();
    const outPath_3 = 'E:/Jai Hind Car Rental/Website/Scratch/06_Temporary_Files/viewer_overview_3.png';
    fs.writeFileSync(outPath_3, b64_3, 'base64');
    console.log('Saved overview screenshot 3');
  } finally {
    await driver.quit();
  }
}

run().catch(console.error);

