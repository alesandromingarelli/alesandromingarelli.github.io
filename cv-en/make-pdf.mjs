// Exporta cv-en/cv.html a src/cv-en.pdf (A4). Requiere Playwright: npx playwright install chromium
// Uso: node cv-en/make-pdf.mjs
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto('file://' + resolve(here, 'cv.html'));
await page.pdf({ path: resolve(here, '../src/cv-en.pdf'), format: 'A4', printBackground: true });
await browser.close();
console.log('OK: src/cv-en.pdf');
