// Print an HTML page to PDF with the studio's Playwright (pages sized by the page's @page rule; default 1080 × 1350).
//   CHROME_PATH="C:/Program Files/Google/Chrome/Application/chrome.exe" node tools/make-pdf.mjs <page.html> <out.pdf> [preview.png]
// Template: reels/fable-5-2-guide/guide/guide.html (paper/ink/orange look, terminal blocks, reel-scene images).
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(path.join(here, '../studio/package.json'));
const { chromium } = require('playwright');
const [html, out, shot] = process.argv.slice(2);
if (!html || !out) { console.error('usage: node tools/make-pdf.mjs <page.html> <out.pdf> [preview.png]'); process.exit(1); }
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
await page.goto(pathToFileURL(path.resolve(html)).href, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: out, width: '1080px', height: '1350px', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
if (shot) await page.screenshot({ path: shot, fullPage: true });
await browser.close();
console.log('pdf: ' + out);
