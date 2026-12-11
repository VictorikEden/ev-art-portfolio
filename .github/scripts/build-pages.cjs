const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '../..');
const [outputArg, release] = process.argv.slice(2);
if (!outputArg || !/^[a-f0-9]{40}-\d+-\d+$/.test(release)) {
  throw new Error('Expected an output directory and a GitHub Pages release ID.');
}

const output = path.resolve(outputArg);
fs.mkdirSync(output);
for (const name of ['assets', 'data.js', 'app.js', 'portfolio-content.js']) {
  fs.cpSync(path.join(root, name), path.join(output, name), { recursive: true });
}

const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const write = (name, content) => fs.writeFileSync(path.join(output, name), content);
const versioned = url => url + '?v=' + release;

// CSS URLs resolve relative to the stylesheet, so they need their own version.
const css = read('styles.css').replace(
  /(url\(\s*["']?)(assets\/[^\s"'()]+)(["']?\s*\))/g,
  (_, before, url, after) => before + versioned(url) + after,
);
write('styles.css', css);

const checkRelease = fs.readFileSync(path.join(__dirname, 'check-release.js'), 'utf8');
const html = read('index.html')
  .replace(/(href|src)="(assets\/favicon\.png|styles\.css|data\.js|app\.js)"/g,
    (_, attr, url) => `${attr}="${versioned(url)}"${url === 'app.js' ? ` data-release="${release}"` : ''}`)
  .replace('</head>', `<script data-release="${release}">\n${checkRelease}</script></head>`);
write('index.html', html);
write('release.json', JSON.stringify({ release }) + '\n');
