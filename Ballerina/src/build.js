// Packs src/ into one self-contained ../index.html.  Run: node src/build.js
const fs = require('fs'), path = require('path');
const at = f => path.join(__dirname, f);
const uri = (f, type) => 'data:' + type + ';base64,' + fs.readFileSync(at(f)).toString('base64');
const css = fs.readFileSync(at('styles.css'), 'utf8').replace(/url\((fonts\/[^)]+)\)/g, (_, f) => 'url(' + uri(f, 'font/woff2') + ')');
const imgs = {};
for (const f of fs.readdirSync(at('assets'))) if (f.endsWith('.webp')) imgs[f.slice(0, -5)] = uri('assets/' + f, 'image/webp');
const js = 'window.IMG=' + JSON.stringify(imgs) + ';\n' + fs.readFileSync(at('app.js'), 'utf8');
const html = fs.readFileSync(at('index.html'), 'utf8')
  .replace('<link rel="stylesheet" href="styles.css">', () => '<style>\n' + css + '</style>')
  .replace('<script src="app.js"></script>', () => '<script>\n' + js + '</script>');
fs.writeFileSync(at('../index.html'), html);
console.log('index.html', Math.round(html.length / 1024) + ' KB');
