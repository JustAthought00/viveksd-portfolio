import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(root, 'dist/index.html'), 'utf8');
const data = JSON.parse(fs.readFileSync(path.join(root, 'content.json'), 'utf8'));
const css = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');
const attrs = (name, text = html) => [...text.matchAll(new RegExp(`\\b${name}="([^"]*)"`, 'g'))].map(m => m[1]);
const ids = attrs('id');
assert.equal(ids.length, new Set(ids).size, 'IDs must be unique');
for (const id of ['top', 'main', 'about', 'stack', 'projects', 'experience', 'blog', 'contact', 'everforest']) assert(ids.includes(id), `Missing legacy or main anchor: ${id}`);
for (const href of attrs('href').filter(x => x.startsWith('#'))) assert(ids.includes(href.slice(1)), `Broken anchor: ${href}`);
assert.equal((html.match(/<h1\b/g) || []).length, 1, 'Exactly one h1');
assert.match(html, /<html lang="en"/);
assert.match(html, /<main[^>]*id="main"/);
assert.match(html, /aria-label="Main navigation"/);
assert.match(html, /Skip to content/);
assert.match(html, /<title>Vivek SD/);
assert.match(html, /property="og:image"/);
assert.match(html, /name="twitter:card" content="summary_large_image"/);
assert(!html.includes('text/babel'), 'No runtime compiler');
assert(!html.includes('JustAthaught00'), 'No misspelled GitHub handle');
assert(!html.includes('Message sent'), 'No fake submission success');
assert(!html.includes('Coming soon'), 'No placeholder content');
for (const match of html.matchAll(/<img\b[^>]*>/g)) {
  for (const key of ['alt', 'width', 'height']) assert(new RegExp(`\\b${key}=`).test(match[0]), `Image missing ${key}`);
}
const localPaths = [...attrs('src'), ...attrs('href')].filter(x => !/^(?:https?:|mailto:|#)/.test(x));
for (const file of localPaths) assert(fs.existsSync(path.join(root, 'dist', file)), `Missing build asset: ${file}`);
for (const a of data.featured.artifacts) {
  const bytes = fs.readFileSync(path.join(root, a.image));
  assert.equal(bytes.readUInt32BE(16), a.width, `${a.id} image width`);
  assert.equal(bytes.readUInt32BE(20), a.height, `${a.id} image height`);
}
for (const file of ['theme.js', 'app.js', 'vendor/react.production.min.js', 'vendor/react-dom.production.min.js']) new vm.Script(fs.readFileSync(path.join(root, file), 'utf8'), { filename: file });
assert.match(css, /prefers-reduced-motion:reduce/);
assert.match(css, /:focus-visible/);
assert.match(css, /@media\(max-width:680px\)/);
assert.match(css, /@media\(max-width:370px\)/);
function luminance(hex) { const rgb = hex.match(/\w\w/g).map(v => parseInt(v, 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return rgb[0] * .2126 + rgb[1] * .7152 + rgb[2] * .0722; }
function contrast(a, b) { const l = [luminance(a), luminance(b)].sort((a,b)=>b-a); return (l[0] + .05) / (l[1] + .05); }
const lightBlock = css.match(/:root\{([^}]+)\}/)[1];
const darkBlock = css.match(/:root\[data-theme=dark\]\{([^}]+)\}/)[1];
for (const [theme, block] of [['light',lightBlock],['dark',darkBlock]]) {
  const colors = Object.fromEntries([...block.matchAll(/--([\w-]+):#([a-fA-F0-9]{6})(?:;|$)/g)].map(m=>[m[1],m[2]]));
  for (const surface of ['bg','surface','soft']) {
    for (const text of ['ink','muted','faint','accent']) {
      const ratio=contrast(colors[text],colors[surface]);
      assert(ratio>=4.5, `${theme} ${text}/${surface}: ${ratio.toFixed(2)}`);
    }
    assert(contrast(colors.focus,colors[surface])>=3, `${theme} focus/${surface}`);
  }
  assert(contrast(colors.ink,colors.inverse)>=4.5, `${theme} button contrast`);
  console.log(`${theme}: text, accent, and focus contrast passes across all three surfaces`);
}
assert.match(html, /aria-label="Color theme"/);
for(const name of ['Light','Dark','System']) assert(html.includes(`aria-label="${name} theme"`));
assert(html.indexOf('src="theme.js"')<html.indexOf('rel="stylesheet"'), 'Theme applied before CSS to avoid wrong-theme flash');
assert.deepEqual(fs.readFileSync(path.join(root, 'index.html')), fs.readFileSync(path.join(root, 'dist/index.html')));
console.log(`PASS: static render, metadata, ${ids.length} unique IDs, legacy anchors, ${localPaths.length} asset references, image dimensions, JS syntax, core contrast pairs, and accessibility hooks.`);
console.log('Browser layout, interactions, keyboard navigation, and screenshots still require real browser QA.');
