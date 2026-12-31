import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import VitaPosterEngine from '../src/poster-engine.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const CONFIG_PATH = path.join(ROOT, 'template', 'workflow-config.json');
const TEMP_DIR = path.join(ROOT, '.tmp-render');

function findBrowserExecutable() {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
  ];
  for (const exe of candidates) {
    if (fs.existsSync(exe)) return exe;
  }
  throw new Error('Could not locate Chrome or Edge executable for 4:5 PNG rendering.');
}

function buildStandalonePosterDocument(posterHTML) {
  const styles = VitaPosterEngine.getPosterStylesCSS();
  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=1600, initial-scale=1.0" />
  <title>Vita Dream Smart Poster 4:5</title>
  <style>
    @page { size: 1600px 2000px; margin: 0; }
    html, body {
      margin: 0;
      padding: 0;
      width: 1600px;
      height: 2000px;
      overflow: hidden;
      background: #ffffff;
    }
    /* Offline-safe font stack override prioritizing crisp Windows Variable & Black fonts for 100% Vietnamese diacritics */
    ${styles}
    .vita-poster-canvas {
      font-family: 'Segoe UI Variable Display', 'Segoe UI', 'Bahnschrift', Arial, sans-serif;
    }
    .vp-headline, .vp-vinbus-word, .vp-vinfast-word {
      font-family: 'Segoe UI Variable Display', 'Segoe UI', 'Arial', sans-serif;
    }
    .vp-vinhomes-word {
      font-family: 'Georgia', 'Cambria', serif;
    }
  </style>
</head>
<body>
  ${posterHTML}
</body>
</html>`;
}

function main() {
  const config = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
  const browserExe = findBrowserExecutable();
  fs.mkdirSync(TEMP_DIR, { recursive: true });

  console.log(`Using browser: ${browserExe}`);
  console.log(`Template ID: ${config.templateId} (locked across all ${config.briefs.length} briefs)`);

  let renderedCount = 0;

  for (const brief of config.briefs) {
    const brand = config.brands[brief.brandId];
    const visualAbs = path.join(ROOT, brief.visualAsset);
    const outAbs = path.join(ROOT, brief.posterOutput);
    fs.mkdirSync(path.dirname(outAbs), { recursive: true });

    let imageSrc = '';
    if (fs.existsSync(visualAbs)) {
      const ext = path.extname(visualAbs).toLowerCase();
      const mime = ext === '.svg' ? 'image/svg+xml' : ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' : 'image/png';
      const b64 = fs.readFileSync(visualAbs).toString('base64');
      imageSrc = `data:${mime};base64,${b64}`;
    } else {
      console.warn(`  [WARN] Missing visual asset for ${brief.code}: ${visualAbs}`);
    }

    const posterHTML = VitaPosterEngine.renderPosterHTML({
      brand,
      analysis: brief.analysis,
      contextBadge: brand.sector,
      code: brief.code,
      imageSrc
    });

    const docHTML = buildStandalonePosterDocument(posterHTML);
    const htmlPath = path.join(TEMP_DIR, `${brief.id}.html`);
    fs.writeFileSync(htmlPath, docHTML, 'utf8');

    const fileUrl = pathToFileURL(htmlPath).href;
    execFileSync(
      browserExe,
      [
        '--headless=new',
        '--disable-gpu',
        '--no-sandbox',
        '--hide-scrollbars',
        '--force-device-scale-factor=1',
        '--window-size=1600,2000',
        `--screenshot=${outAbs}`,
        fileUrl
      ],
      { stdio: 'pipe' }
    );

    const sizeKB = Math.round(fs.statSync(outAbs).size / 1024);
    console.log(`  [OK] ${brief.code} -> ${brief.posterOutput} (${sizeKB} KB)`);
    renderedCount += 1;
  }

  fs.rmSync(TEMP_DIR, { recursive: true, force: true });
  console.log(`\nDone! Rendered ${renderedCount}/${config.briefs.length} posters at 1600×2000 (4:5).`);
}

main();
