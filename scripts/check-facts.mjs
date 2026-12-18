import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ALLOWED_PREFIXES = ['http://www.w3.org/', 'https://www.w3.org/'];
const ALLOWED_URLS = new Set([
  'https://www.linkedin.com/in/luccaromagnolli',
  'https://github.com/LuccaRomagnolli',
  'https://github.com/LuccaRomagnolli/Projeto-Vale',
  'https://github.com/LuccaRomagnolli/Civil-Engineering',
  'https://github.com/LuccaRomagnolli/awesome-cad-mcp',
  'https://github.com/LuccaRomagnolli/Agentic-AI',
  'https://github.com/LuccaRomagnolli/IFB-Project-Civil-Enginering',
]);

const REQUIRED = [
  ...ALLOWED_URLS,
  '81.3',
  '88.6',
  '2.50',
  '377907',
  '70/15/15',
  'MobileNetV2',
  'EfficientNetB0',
  'HistGradientBoosting',
  'Manhattan Vistos e Assessoria Consular',
  'Boa Safra',
  'CAESB',
  'awesome-cad-mcp',
  'Neural-Networks',
  'Machine-Learning',
  'Engineering gave me the ability to read the problem.',
];

function walk(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name === 'dist' || name === '.git') continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, acc);
    else if (/\.(tsx?|css|html|md|svg|mjs|json)$/.test(name)) acc.push(path);
  }
  return acc;
}

const files = walk('src')
  .concat(['index.html', 'README.md', 'public/favicon.svg'])
  .filter((path) => {
    try {
      statSync(path);
      return true;
    } catch {
      return false;
    }
  });

const text = files.map((path) => readFileSync(path, 'utf8')).join('\n');
let failed = false;

for (const needle of REQUIRED) {
  if (!text.includes(needle)) {
    console.error('Missing required fact:', needle);
    failed = true;
  }
}

if (/mailto:/i.test(text)) {
  console.error('Unexpected mailto link');
  failed = true;
}

if (/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text)) {
  console.error('Unexpected email address');
  failed = true;
}

const urls = text.match(/https?:\/\/[^\s)'"`<>]+/g) ?? [];
for (const raw of urls) {
  const clean = raw.replace(/[.,;]+$/, '').replace(/%22$/, '');
  const ok =
    ALLOWED_URLS.has(clean) || ALLOWED_PREFIXES.some((prefix) => clean.startsWith(prefix));
  if (!ok) {
    console.error('Unexpected URL:', clean);
    failed = true;
  }
}

const BANNED = [
  [/\bEY\b/, 'EY'],
  [/Ernst/i, 'Ernst'],
  [/radar/i, 'radar'],
  [/drone/i, 'drone'],
  [/sonar/i, 'sonar'],
  [/glassmorphism/i, 'glassmorphism'],
  [/Outfit/, 'Outfit'],
  [/fontsource/, 'fontsource'],
  [/framer-motion/, 'framer-motion'],
];

for (const [pattern, label] of BANNED) {
  if (pattern.test(text)) {
    console.error('Banned term:', label);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log(`Fact check ok (${files.length} files, ${urls.length} urls).`);
