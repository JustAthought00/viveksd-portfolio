import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const content = JSON.parse(read('content.json'));
const context = vm.createContext({ console, TextEncoder, TextDecoder, PORTFOLIO: content });
context.self = context;
for (const file of ['vendor/react.production.min.js', 'vendor/react-dom-server.production.min.js', 'app.js']) {
  vm.runInContext(read(file), context, { filename: file });
}
const markup = vm.runInContext('ReactDOMServer.renderToString(React.createElement(PortfolioApp))', context);
const escape = s => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const html = `<!DOCTYPE html>
<html lang="en" id="top">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f8f8f5">
  <meta name="color-scheme" content="light dark">
  <script src="theme.js"></script>
  <title>${escape(content.title)}</title>
  <meta name="description" content="${escape(content.description)}">
  <link rel="canonical" href="https://viveksd.dev/">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="en_IN">
  <meta property="og:site_name" content="Vivek SD">
  <meta property="og:title" content="${escape(content.title)}">
  <meta property="og:description" content="${escape(content.description)}">
  <meta property="og:url" content="https://viveksd.dev/">
  <meta property="og:image" content="https://viveksd.dev/assets/social-preview.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Vivek SD — Built with logic. Made with care. Software, systems, and a little curiosity.">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escape(content.title)}">
  <meta name="twitter:description" content="${escape(content.description)}">
  <meta name="twitter:image" content="https://viveksd.dev/assets/social-preview.png">
  <link rel="icon" type="image/svg+xml" href="assets/favicon.svg">
  <link rel="preload" href="assets/fonts/AdwaitaSans.ttf" as="font" type="font/ttf" crossorigin>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <div id="root">${markup}</div>
  <script>globalThis.PORTFOLIO=${JSON.stringify(content).replaceAll('<', '\\u003c')};</script>
  <script defer src="vendor/react.production.min.js"></script>
  <script defer src="vendor/react-dom.production.min.js"></script>
  <script defer src="app.js"></script>
</body>
</html>
`;
fs.writeFileSync(path.join(root, 'index.html'), html);
const dist = path.join(root, 'dist');
fs.mkdirSync(dist, { recursive: true });
for (const file of ['index.html', 'styles.css', 'app.js', 'theme.js', 'assets', 'robots.txt', 'sitemap.xml']) {
  fs.cpSync(path.join(root, file), path.join(dist, file), { recursive: true });
}
fs.mkdirSync(path.join(dist, 'vendor'), { recursive: true });
for (const file of ['react.production.min.js', 'react-dom.production.min.js', 'LICENSE.txt']) {
  fs.copyFileSync(path.join(root, 'vendor', file), path.join(dist, 'vendor', file));
}
console.log('Built React 18 static HTML and assets to dist/. Root index.html is also ready for static hosting.');

