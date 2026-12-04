// Builds www/index.html = the game + the native Bluetooth adapter, with three.js and the fonts bundled
// into the app so it works offline (no CDN needed).
const fs = require('fs'), path = require('path'), esbuild = require('esbuild');
fs.mkdirSync('www', { recursive: true });
esbuild.buildSync({ entryPoints: ['ble-shim.js'], bundle: true, minify: true, format: 'iife', outfile: 'www/ble-shim.js' });

// three.js r128, the exact version the game was written for
fs.copyFileSync('node_modules/three/build/three.min.js', 'www/three.min.js');

// fonts: copy each @fontsource package's stylesheet and font files
const copyDir = (src, dst) => {
  fs.mkdirSync(dst, { recursive: true });
  for (const f of fs.readdirSync(src)) {
    const s = path.join(src, f), d = path.join(dst, f);
    if (fs.statSync(s).isDirectory()) copyDir(s, d); else fs.copyFileSync(s, d);
  }
};
for (const font of ['limelight', 'special-elite']) {
  const dir = `node_modules/@fontsource/${font}`;
  fs.mkdirSync(`www/fonts/${font}`, { recursive: true });
  fs.copyFileSync(`${dir}/index.css`, `www/fonts/${font}/index.css`);
  copyDir(`${dir}/files`, `www/fonts/${font}/files`);
}

let html = fs.readFileSync('game.html', 'utf8');
const swap = (from, to) => {
  if (!html.includes(from)) throw new Error('game.html no longer contains: ' + from);
  html = html.replace(from, to);
};
swap('https://cdn.jsdelivr.net/npm/@fontsource/limelight@5/index.css', 'fonts/limelight/index.css');
swap('https://cdn.jsdelivr.net/npm/@fontsource/special-elite@5/index.css', 'fonts/special-elite/index.css');
swap('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js', 'three.min.js');

// the Bluetooth adapter goes in before the game's own script
const i = html.indexOf('<script>');
if (i < 0) throw new Error('no <script> in game.html');
fs.writeFileSync('www/index.html', html.slice(0, i) + '<script src="ble-shim.js"></script>\n' + html.slice(i));
console.log('built www/index.html');
