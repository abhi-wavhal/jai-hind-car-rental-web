import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const CONFIG = {
  devBaseUrl: 'http://127.0.0.1:5176',
  previewBaseUrl: 'http://127.0.0.1:5177',
  fleetPreviewPath: '/__fleet-preview',
  viewports: {
    desktop: { width: 1440, height: 900 },
    tablet: { width: 768, height: 1024 },
    mobile: { width: 390, height: 844 },
  },
  timeouts: {
    pageLoad: 15000,
    element: 8000,
    script: 10000,
  },
  screenshotsDir: path.resolve('E:/Jai Hind Car Rental/Website/Scratch/05_Screenshots'),
  cacheDir: path.resolve(__dirname, '..', '.selenium-cache'),
  axeCorePath: path.resolve(__dirname, '..', '..', 'node_modules', 'axe-core', 'axe.min.js'),
};

