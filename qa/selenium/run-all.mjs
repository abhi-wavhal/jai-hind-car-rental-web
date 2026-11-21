import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const testFiles = [
  '01-site-shell.e2e.test.mjs',
  '02-fleet-preview.e2e.test.mjs',
  '03-accessibility.e2e.test.mjs',
  '04-edge-browser.e2e.test.mjs',
  '05-production-isolation.e2e.test.mjs',
  '06-phase4_2-responsive-images.e2e.test.mjs',
  '07-customer-journeys.e2e.test.mjs',
  '08-vehicle-galleries.e2e.test.mjs',
  '09-phase5-customer-journeys.e2e.test.mjs',
];

console.log('================================================================');
console.log('JAI HIND CAR RENTAL — SELENIUM E2E SUITE EXECUTION');
console.log('================================================================\n');

async function runTestFile(file) {
  const fullPath = path.join(__dirname, file);
  return new Promise((resolve) => {
    const proc = spawn(process.execPath, ['--test', fullPath], {
      stdio: 'inherit',
      shell: false,
      env: { ...process.env, FORCE_COLOR: '1' },
    });
    proc.on('close', (code) => {
      resolve({ file, code });
    });
  });
}

async function main() {
  const results = [];
  const startTime = Date.now();

  for (const file of testFiles) {
    console.log(`\n>>> Running: ${file}`);
    const res = await runTestFile(file);
    results.push(res);
  }

  const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
  console.log('\n================================================================');
  console.log(`TEST EXECUTION SUMMARY (${elapsed}s)`);
  console.log('================================================================');
  let hasFailures = false;
  for (const r of results) {
    const status = r.code === 0 ? 'PASS' : 'FAIL';
    console.log(`  [${status}] ${r.file}`);
    if (r.code !== 0) hasFailures = true;
  }
  console.log('================================================================\n');

  if (hasFailures) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('Test runner fatal error:', err);
  process.exit(1);
});
