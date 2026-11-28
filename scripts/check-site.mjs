import { existsSync, readFileSync, statSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const production = process.argv.includes('--dist');
const output = production ? join(root, 'dist') : root;
const assets = production ? output : join(root, 'public');
const languages = ['en', 'pl', 'no', 'fr', 'de'];
let errors = 0;
function assert(ok, message) {
  if (!ok) { console.error(message); errors++; }
}
function read(path) {
  if (!existsSync(path) || !statSync(path).isFile()) {
    assert(false, `MISSING FILE: ${path}`); return '';
  }
  return readFileSync(path, 'utf8');
}
function checkFile(path) {
  assert(existsSync(path) && statSync(path).isFile() && statSync(path).size > 0, `MISSING OR EMPTY FILE: ${path}`);
}
const css = read(join(root, 'src/motion-en.css'));
// Guard against accidentally uploading the older V8 CSS alongside the new HTML.
for (const rule of ['.hero-line', '.hero-emphasis', '.hero-actions', '.hero-contact', '.rust-lab .lab-stage', '.work .journey-stage-new', '.process-body']) {
  assert(css.includes(rule), `STALE CSS: missing ${rule} in src/motion-en.css`);
}
assert(/\.hero-emphasis\s*\{[^}]*color:\s*var\(--coral\)/.test(css), 'STALE CSS: missing hero accent color');
for (const lang of languages) {
  const dir = lang === 'en' ? '' : lang;
  const page = join(output, dir, 'index.html');
  const html = read(page);
  assert(html.includes('id="app"'), `MISSING ROOT: ${page}`);
  for (const name of ['hero-line', 'hero-emphasis', 'hero-contact', 'rust-lab', 'journey-stage-new']) {
    assert(html.includes(name), `STALE HTML: ${page} missing ${name}`);
  }
  if (!production) {
    assert(html.includes(`/src/main-${lang}.js`), `ENTRY ERROR: ${page} must reference /src/main-${lang}.js`);
    checkFile(join(root, 'src', `main-${lang}.js`));
  } else {
    assert(/<script[^>]+src="\/assets\/[^" ]+\.js"/.test(html), `BAD BUNDLED SCRIPT: ${page}`);
    assert(/<link[^>]+href="\/assets\/[^" ]+\.css"/.test(html), `BAD BUNDLED CSS: ${page}`);
  }
  for (const [, href] of html.matchAll(/(?:src|href)="(\/(?:motion|assets)\/[^"#?]+)"/g)) {
    checkFile(resolve(assets, '.' + href));
  }
  for (const legal of ['privacy', 'terms']) checkFile(join(output, dir, legal, 'index.html'));
}
for (let n = 1; n <= 217; n++) checkFile(join(assets, 'motion', 'frames', `${String(n).padStart(3, '0')}.webp`));
for (const name of ['guide', 'architect', 'guardian', 'launch']) checkFile(join(assets, 'motion', 'process2', `${name}.webp`));
for (const name of ['point', 'stand', 'charge', 'webcraft']) checkFile(join(assets, 'motion', 'brand', `warrior-${name}.webp`));
assert(read(join(assets, 'CNAME')).trim() === 'www.sitewarrior.eu', 'CNAME ERROR: expected www.sitewarrior.eu');
if (!production) {
  for (const name of ['main-motion.js', 'motion-locales.js', 'order-form.js', ...languages.map(l => `main-${l}.js`), 'data.js', ...languages.filter(l => l !== 'pl').map(l => `data-${l}.js`)]) {
    const result = spawnSync(process.execPath, ['--check', join(root, 'src', name)], { encoding: 'utf8' });
    assert(result.status === 0, `JS SYNTAX: ${name}\n${result.stderr || ''}`);
  }
}
if (errors) { console.error(`${errors} check(s) failed.`); process.exit(1); }
console.log(`OK: ${languages.length} language pages, 10 legal pages, 217 frames, illustrations, CSS/HTML contract, ${production ? 'production bundles' : 'source syntax'} and CNAME.`);
