// 📘 使用設計: /Users/kent/Adry_Project/adry-company-site/asset_cache_usage_design.md
// 🛡️ HTMLとCSS/JSの世代混在を防ぐ。本文・画像・相対パスは変えず既存参照のvだけを更新する。
// 🔗 Product/法務HTMLを再生成した後にも実行する。--writeなしは不整合を報告するだけ。
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = __dirname;
const files = ['index.html', 'product/index.html', 'en/product/index.html', 'ko/product/index.html', 'terms/index.html', 'guidelines/index.html', 'privacy/index.html', 'data-ai/index.html', 'commerce/index.html', 'support/index.html', 'support/thanks.html'];
files.push('product/exif/index.html', 'en/product/exif/index.html', 'ko/product/exif/index.html');
const assets = ['assets/css/style.css', 'assets/js/i18n.js'];
const versions = assets.map(asset => crypto.createHash('sha256').update(fs.readFileSync(path.join(root, asset))).digest('hex').slice(0, 16));
let changed = 0;
for (const file of files) {
  const target = path.join(root, file);
  const original = fs.readFileSync(target, 'utf8');
  let updated = original;
  assets.forEach((asset, i) => {
    const escaped = asset.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pattern = new RegExp(`((?:href|src)="(?:\\.\\./)*${escaped})(?:\\?v=[a-zA-Z0-9-]+)?"`, 'g');
    const matches = [...updated.matchAll(pattern)];
    if (matches.length !== 1) throw new Error(`❌ 静的参照が1件ではありません: ${file} ${asset}`);
    updated = updated.replace(pattern, `$1?v=${versions[i]}"`);
  });
  if (updated !== original) {
    changed++;
    if (process.argv.includes('--write')) fs.writeFileSync(target, updated);
    console.log(`🔗 ${file}: ${process.argv.includes('--write') ? '参照を更新' : '更新が必要'}`);
  }
}
console.log(`✅ CSS=${versions[0]} JS=${versions[1]} 対象=${files.length} 更新=${changed}`);
if (changed && !process.argv.includes('--write')) process.exitCode = 1;
