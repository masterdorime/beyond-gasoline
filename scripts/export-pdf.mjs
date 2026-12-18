import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { PDFDocument } from 'pdf-lib';
import { preview } from 'vite';
import { SLIDES } from '../src/data/slides.js';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const OUTPUT = join(ROOT, 'public', 'beyond-gasoline-slides.pdf');
const PORT = Number(process.env.PDF_PORT || 4183);
const PAGE_WIDTH = 960;
const PAGE_HEIGHT = 540;

const launchCandidates = process.env.PDF_BROWSER_CHANNEL
  ? [{ channel: process.env.PDF_BROWSER_CHANNEL }, {}]
  : process.platform === 'win32'
    ? [{ channel: 'msedge' }, { channel: 'chrome' }, {}]
    : [{}, { channel: 'chrome' }];

async function launchBrowser() {
  let lastError;
  for (const options of launchCandidates) {
    try {
      return await chromium.launch({ headless: true, ...options });
    } catch (error) {
      lastError = error;
    }
  }
  throw new Error(`Tidak dapat menjalankan browser untuk ekspor PDF: ${lastError?.message}`);
}

async function main() {
  const workDir = await mkdtemp(join(tmpdir(), 'beyond-gasoline-pdf-'));
  let previewServer;
  let browser;

  try {
    previewServer = await preview({
      root: ROOT,
      logLevel: 'error',
      preview: { host: '127.0.0.1', port: PORT, strictPort: true },
    });
    const baseUrl = previewServer.resolvedUrls?.local?.[0] ?? `http://127.0.0.1:${PORT}/`;
    const url = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;

    browser = await launchBrowser();
    const context = await browser.newContext({
      viewport: { width: 1600, height: 900 },
      deviceScaleFactor: 1.5,
      colorScheme: 'dark',
      reducedMotion: 'reduce',
      locale: 'id-ID',
    });

    const printCss = `
      .topbar-gallery,
      .topbar-pdf,
      .topbar-label,
      .edge-nav,
      .bottombar,
      .notes-drawer,
      .overview,
      .car-gallery,
      .wipe,
      .grain {
        display: none !important;
      }
      .topbar {
        background: none !important;
      }
      *, *::before, *::after {
        animation: none !important;
        transition: none !important;
        caret-color: transparent !important;
      }
    `;

    const imagePaths = [];

    // Capture each slide in a fresh page so WebGL contexts are released between slides.
    for (let index = 0; index < SLIDES.length; index += 1) {
      const slide = SLIDES[index];
      const page = await context.newPage();
      page.on('pageerror', (error) => console.error(`[pageerror] ${error.message}`));
      page.on('console', (message) => {
        if (message.type() === 'error') console.error(`[console] ${message.text()}`);
      });

      try {
        await page.goto(url, { waitUntil: 'domcontentloaded' });
        await page.waitForSelector('.topbar', { timeout: 15000 });
        await page.evaluate(() => document.fonts.ready);
        await page.addStyleTag({ content: printCss });

        for (let step = 0; step < index; step += 1) {
          await page.keyboard.press('ArrowRight');
          await page.waitForTimeout(45);
        }

        await page.waitForFunction(
          (expected) => document.querySelector('.progress-step.is-active .progress-num')?.textContent === expected,
          slide.number,
          { timeout: 15000 },
        );

        const hasCanvas = (await page.locator('.slide canvas').count()) > 0;
        // Software WebGL needs extra time to compile shaders and draw the first frames.
        await page.waitForTimeout(hasCanvas ? 3000 : 650);
        await page.evaluate(
          () => new Promise((resolveFrame) => requestAnimationFrame(() => requestAnimationFrame(resolveFrame))),
        );

        const imagePath = join(workDir, `slide-${String(index + 1).padStart(2, '0')}.jpg`);
        await page.screenshot({ path: imagePath, type: 'jpeg', quality: 93 });
        imagePaths.push(imagePath);
        console.log(
          `Captured ${slide.number}/${String(SLIDES.length).padStart(2, '0')} — ${slide.navLabel}${hasCanvas ? ' [3D]' : ''}`,
        );
      } finally {
        await page.close();
      }
    }

    const pdf = await PDFDocument.create();
    pdf.setTitle('Beyond Gasoline — Elektrokimia di Balik Mobil Hidrogen');
    pdf.setAuthor(
      'Tristan Edgina Rakahdewa, Diral Mayendri Pratama, Afzal Andika Fikri, Refa Miftah Sabila, Dhika Dearlysyah Zai',
    );
    pdf.setSubject('Presentasi 13 slide: elektrokimia di balik teknologi mobil hidrogen');
    pdf.setKeywords(['elektrokimia', 'hidrogen', 'BEV', 'HEV', 'PHEV', 'FCEV', 'Toyota', 'Beyond Gasoline']);
    pdf.setCreator('Beyond Gasoline — Vite + Playwright PDF export');
    pdf.setProducer('pdf-lib');

    for (const imagePath of imagePaths) {
      const imageBytes = await readFile(imagePath);
      const image = await pdf.embedJpg(imageBytes);
      const pdfPage = pdf.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
      pdfPage.drawImage(image, { x: 0, y: 0, width: PAGE_WIDTH, height: PAGE_HEIGHT });
    }

    const pdfBytes = await pdf.save();
    await mkdir(join(ROOT, 'public'), { recursive: true });
    await writeFile(OUTPUT, pdfBytes);
    console.log(`PDF written: ${OUTPUT} (${(pdfBytes.length / 1024 / 1024).toFixed(2)} MB, ${SLIDES.length} pages)`);
  } finally {
    await browser?.close().catch(() => {});
    if (previewServer) {
      previewServer.httpServer.closeAllConnections?.();
      await new Promise((resolveClose) => previewServer.httpServer.close(resolveClose));
    }
    await rm(workDir, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
