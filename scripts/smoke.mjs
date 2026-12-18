import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';

const out = '/tmp/portfolio-shots';
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});

const errors = [];

async function attach(page, label) {
  page.on('pageerror', (err) => errors.push(`${label} pageerror: ${err.message}`));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`${label} console: ${msg.text()}`);
  });
}

async function overflow(page, selector) {
  return page.evaluate((sel) => {
    const node = sel ? document.querySelector(sel) : document.documentElement;
    if (!node) return null;
    return { sw: node.scrollWidth, cw: node.clientWidth };
  }, selector);
}

async function desktop() {
  const context = await browser.newContext({ viewport: { width: 1360, height: 860 } });
  const page = await context.newPage();
  await attach(page, 'desktop');
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
  const look = await page.evaluate(() => {
    const body = getComputedStyle(document.body);
    return { bg: body.backgroundColor, font: body.fontFamily };
  });
  if (look.bg !== 'rgb(13, 17, 23)') errors.push(`background ${look.bg}`);
  if (!look.font.includes('-apple-system')) errors.push(`font ${look.font}`);
  if (/Outfit|IBM Plex|Sora|Space Grotesk|Inter/i.test(look.font)) errors.push(`display font ${look.font}`);
  const home = await page.locator('body').innerText();
  for (const word of ['drone', 'radar', 'sonar', 'névoa', 'Ernst']) {
    if (home.toLowerCase().includes(word.toLowerCase())) errors.push(`slop word ${word}`);
  }
  if (/\bEY\b/.test(home)) errors.push('EY on the page');
  const pageOverflow = await overflow(page, null);
  if (pageOverflow && pageOverflow.sw > pageOverflow.cw + 1) errors.push(`page overflow ${JSON.stringify(pageOverflow)}`);
  const headerOverflow = await overflow(page, '.topbar');
  if (headerOverflow && headerOverflow.sw > headerOverflow.cw + 1) {
    errors.push(`header overflow ${JSON.stringify(headerOverflow)}`);
  }
  await page.screenshot({ path: `${out}/01-desktop-home.png` });
  await page.locator('.browser').scrollIntoViewIfNeeded();
  await page.screenshot({ path: `${out}/02-desktop-graph.png` });
  await page.getByTestId('commit-vale').click();
  await page.getByTestId('inspector').waitFor();
  const sheet = await page.getByTestId('inspector').innerText();
  if (!sheet.includes('81,3%') || !sheet.includes('88,6%') || !sheet.includes('2,50')) {
    errors.push(`vale metrics missing: ${sheet.slice(0, 280)}`);
  }
  if (!sheet.includes('Problema')) errors.push('problem heading missing');
  await page.screenshot({ path: `${out}/03-desktop-vale.png` });
  await page.getByRole('tab', { name: 'metrics.json' }).click();
  await page.getByTestId('metric-lift').click();
  const detail = await page.getByTestId('metric-detail').innerText();
  if (!detail.includes('2,50')) errors.push(`lift detail missing: ${detail}`);
  await page.getByTestId('cut-toggle').click();
  const metricsOverflow = await overflow(page, null);
  if (metricsOverflow && metricsOverflow.sw > metricsOverflow.cw + 1) {
    errors.push(`metrics overflow ${JSON.stringify(metricsOverflow)}`);
  }
  await page.screenshot({ path: `${out}/04-desktop-metrics.png` });
  await page.getByTestId('lang-en').click();
  const quote = await page.getByTestId('profile').innerText();
  if (!quote.includes('Engineering gave me the ability to read the problem.')) errors.push('english quote missing');
  if (!(await page.locator('a[href="https://www.linkedin.com/in/luccaromagnolli"]').count())) {
    errors.push('linkedin missing');
  }
  await page.screenshot({ path: `${out}/05-desktop-en.png` });
  await page.getByTestId('command-button').click();
  await page.getByTestId('command-palette').waitFor();
  await page.getByTestId('command-input').fill('AWS');
  await page.keyboard.press('Enter');
  await page.getByTestId('cert-aws').waitFor();
  const cert = await page.getByTestId('cert-aws').innerText();
  if (!cert.includes('AWS ML Engineer') || !cert.includes('Amazon Web Services')) errors.push('aws cert missing');
  await page.screenshot({ path: `${out}/06-desktop-cert.png` });
  await page.getByTestId('filter-data').click();
  await page.getByTestId('topic-lgbm').click();
  const note = await page.getByTestId('topic-note').innerText();
  if (!note.includes('LightGBM')) errors.push('topic note missing');
  await page.screenshot({ path: `${out}/07-desktop-skills.png` });
  for (const id of ['about', 'stack', 'vale', 'vision', 'agents', 'log', 'oss', 'certs']) {
    await page.getByTestId(`commit-${id}`).click();
  }
  await page.getByTestId('all-passed').waitFor();
  const done = await page.getByTestId('all-passed').innerText();
  if (!done.includes('linkedin.com/in/luccaromagnolli') || !done.includes('github.com/LuccaRomagnolli')) {
    errors.push('completion links missing');
  }
  await page.screenshot({ path: `${out}/08-desktop-complete.png` });
  await context.close();
}

async function mobile() {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  await attach(page, 'mobile');
  await page.goto('http://127.0.0.1:4173/?lang=pt', { waitUntil: 'networkidle' });
  const pageOverflow = await overflow(page, null);
  if (pageOverflow && pageOverflow.sw > pageOverflow.cw + 1) {
    errors.push(`mobile page overflow ${JSON.stringify(pageOverflow)}`);
  }
  const headerOverflow = await overflow(page, '.topbar');
  if (headerOverflow && headerOverflow.sw > headerOverflow.cw + 1) {
    errors.push(`mobile header overflow ${JSON.stringify(headerOverflow)}`);
  }
  await page.screenshot({ path: `${out}/09-mobile-home.png` });
  await page.getByTestId('commit-vision').scrollIntoViewIfNeeded();
  await page.getByTestId('commit-vision').click();
  await page.getByTestId('inspector').waitFor();
  const vision = await page.getByTestId('inspector').innerText();
  if (!vision.includes('MobileNetV2') || !vision.includes('EfficientNetB0')) errors.push('vision models missing');
  await page.screenshot({ path: `${out}/10-mobile-sheet.png` });
  await page.getByTestId('close-inspector').click();
  await page.getByTestId('heat-agents').click();
  await page.getByTestId('inspector').waitFor();
  const agents = await page.getByTestId('inspector').innerText();
  if (!agents.includes('LaTeX') || !agents.includes('Manhattan Vistos')) errors.push('agents file missing');
  await page.getByTestId('close-inspector').click();
  await page.getByTestId('lang-en').click();
  const en = await page.locator('body').innerText();
  if (!en.includes('Verified result') && !en.includes('Experience')) errors.push('mobile language toggle failed');
  await page.screenshot({ path: `${out}/11-mobile-en.png` });
  await context.close();
}

await desktop();
await mobile();
await browser.close();
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('smoke ok');
