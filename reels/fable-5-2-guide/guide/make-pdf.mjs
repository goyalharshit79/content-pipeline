// Prints guide.html to a PDF (1080 × 1350 pages) with the studio's Playwright + system Chrome.
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(path.join(here, '../../../studio/package.json'));
const { chromium } = require('playwright');
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
await page.goto(pathToFileURL(path.join(here, 'guide.html')).href, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const out = process.argv[2] || path.join(here, 'Fable-5.2-setup-guide.pdf');
await page.pdf({ path: out, width: '1080px', height: '1350px', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
if (process.argv[3]) await page.screenshot({ path: process.argv[3], fullPage: true });
await browser.close();
console.log('pdf: ' + out);
