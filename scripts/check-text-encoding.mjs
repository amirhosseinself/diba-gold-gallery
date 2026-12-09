import fs from 'fs';
import path from 'path';

const roots = ['src'];
const exts = new Set(['.ts', '.tsx', '.js', '.jsx', '.css', '.md', '.json']);
const bad = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (exts.has(path.extname(entry.name))) check(p);
  }
}

function check(file) {
  const s = fs.readFileSync(file, 'utf8');
  const lines = s.split(/\r?\n/);
  lines.forEach((line, i) => {
    if (line.includes('\uFFFD')) bad.push(`${file}:${i + 1}: replacement character (U+FFFD)`);
    if (/\?{3,}/.test(line)) bad.push(`${file}:${i + 1}: suspicious "???" sequence (possible mojibake)`);
  });
}

for (const root of roots) {
  if (fs.existsSync(root)) walk(root);
}

if (bad.length) {
  console.error('Text encoding check failed:\n' + bad.join('\n'));
  process.exit(1);
}
console.log('Text encoding check passed.');
