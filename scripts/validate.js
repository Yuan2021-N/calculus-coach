// Calculus Coach static package validation: counts, assets, language, references.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
let fail = 0;
const check = (name, ok, detail) => { console.log((ok ? 'PASS' : 'FAIL') + ' ' + name + (detail ? ' — ' + detail : '')); if (!ok) fail++; };

// Points and base questions
const points = [...html.matchAll(/\{code:"([0-9]+\.[0-9]+)",title:/g)].map(m => m[1]);
check('knowledge points = 59', points.length === 59, String(points.length));
const units = [...new Set(points.map(c => Number(c.split('.')[0])))].sort((a,b)=>a-b);
check('units = 1..10', JSON.stringify(units) === JSON.stringify([1,2,3,4,5,6,7,8,9,10]), units.join(','));
const baseQ = (html.match(/(?<![A-Za-z0-9_$])d\("/g) || []).length;
check('base questions = 354 (6 per point)', baseQ === 354, String(baseQ));

// Extra bank: 12 more per point
const extraStart = html.indexOf('sU={"1.1":[');
const merge = html.indexOf('questions:[...', extraStart);
const region = html.slice(extraStart, merge);
const keys = [...region.matchAll(/"([0-9]+\.[0-9]+)":\[/g)];
let extraTotal = 0, extraOk = keys.length === 59;
keys.forEach((m, i) => {
  const chunk = region.slice(m.index, i + 1 < keys.length ? keys[i+1].index : region.length);
  const q = (chunk.match(/(?:\[|,)[A-Za-z_$][A-Za-z0-9_$]*\("/g) || []).length;
  extraTotal += q;
  if (q !== 12) extraOk = false;
});
check('extra questions = 708 (12 per point)', extraOk && extraTotal === 708, String(extraTotal));
check('total questions = 1,062', baseQ + extraTotal === 1062, String(baseQ + extraTotal));

// AB subset: points without bcOnly flag
const bcOnly = new Set();
const pointChunks = [...html.matchAll(/\{code:"([0-9]+\.[0-9]+)",title:/g)];
pointChunks.forEach((m, i) => {
  const chunk = html.slice(m.index, i + 1 < pointChunks.length ? pointChunks[i+1].index : m.index + 200000);
  if (/bcOnly:(!0|true)/.test(chunk)) bcOnly.add(m[1]);
});
const abPoints = points.filter(c => !bcOnly.has(c)).length;
check('AB points = 43', abPoints === 43, String(abPoints) + ' (BC-only: ' + [...bcOnly].join(' ') + ')');
check('AB questions = 774', abPoints * 18 === 774, String(abPoints * 18));

// Learn content per point
for (const key of ['intuition:', 'precise:', 'keyFormula:', 'example:', 'mistakes:']) {
  const n = html.split(key).length - 1;
  check(key + ' on all 59 points', n >= 59, String(n));
}

// No external references, English-only student text
check('no external src/href', !/(src|href)="https?:\/\//.test(html));
check('no CJK in index.html', !/[\u4e00-\u9fff]/.test(html));
check('localStorage progress', html.includes('localStorage'));
check('College Board non-affiliation note', /not affiliated/i.test(html) && html.includes('College Board'));
check('manifest linked', html.includes('rel="manifest"') && html.includes('manifest.webmanifest'));
check('apple-touch-icon linked', html.includes('apple-touch-icon.png'));
check('service worker registered', html.includes("serviceWorker.register('sw.js')"));

// Assets + manifest + service worker
for (const f of ['index.html','icon.svg','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','manifest.webmanifest','sw.js','README.md']) {
  check('asset exists: ' + f, fs.existsSync(path.join(root, f)));
}
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.webmanifest'), 'utf8'));
check('manifest icons 192/512/maskable', ['192x192','512x512'].every(s => manifest.icons.some(i => i.sizes === s)) && manifest.icons.some(i => i.purpose === 'maskable'));
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
check('service worker versioned cache', /calculus-coach-v\d+/.test(sw));

console.log(fail ? '\n' + fail + ' check(s) FAILED' : '\nAll checks passed.');
process.exit(fail ? 1 : 0);
