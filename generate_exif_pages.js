// 📘 使用設計: /Users/kent/Adry_Project/adry-company-site/product/exif/exif_usage_design.md
// 🛡️ 許諾された1枚と既存の単一属性検索だけを接続。機材別ページの量産・原本配布・GPS出力は禁止。
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const p = require('./product-profile.json'), content = require('./product/current_content.json');
// 📘 画面と体験用写真は別の出典。混同しない: /Users/kent/Adry_Project/adry-company-site/product/exif/exif_usage_design.md
const features = require('./product/features_content.json'), screenshots = require('./product/screenshots.json').images;
const e = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
for (const [lang, meta] of Object.entries(p.exif.locales)) {
 const c = content[lang], demo = p.exif.demoPhotos[0], dir = lang === 'ja' ? 'product' : `${lang}/product`;
 const screen = features[lang].items.find(item => item.id === 'exif');
 const size = screenshots[screen.image];
 const source = fs.readFileSync(path.join(__dirname,dir,'index.html'),'utf8');
 const assets = lang === 'ja' ? '../../assets' : '../../../assets';
 const switcher = Object.entries(p.exif.locales).map(([l,m])=>`<a class="lang-btn${l===lang?' is-active':''}" data-lang-target="${l}" hreflang="${l}" href="${m.url}">${{ja:'日本語',en:'English',ko:'한국어'}[l]}</a>`).join(' ');
 const chrome = tag => source.match(new RegExp(`<${tag} class="${tag==='header'?'site-header':'site-footer'}">[\\s\\S]*?</${tag}>`))[0].replace(/<div class="lang-switcher">[\s\S]*?<\/div>/g,`<div class="lang-switcher">${switcher}</div>`);
 const alternates = [...Object.entries(p.exif.locales),['x-default',p.exif.locales.ja]].map(([l,m])=>`<link rel="alternate" data-lang-target="${l}" hreflang="${l}" href="${m.url}" />`).join('\n');
 const searches = ['make','model','lensModel','fNumber','iso'].map(key=>`<li>${e(p.exif.fields.find(f=>f.key===key).labels[lang])}: ${e(demo.metadata[key])} — <a href="${p.webUrl}file-posts/exif?${e(new URLSearchParams({field:key,value:String(demo.metadata[key])}).toString())}">${e(c.search)}</a></li>`).join('');
 const graph = {'@context':'https://schema.org','@type':'TechArticle','@id':meta.url+'#article',url:meta.url,headline:meta.title,description:meta.description,inLanguage:lang,dateModified:p.updatedAt,version:p.specification.revision,about:{'@id':p.softwareId},publisher:{'@id':p.organization.id,'@type':'Organization',name:p.organization.name,url:p.organization.url},image:`https://adry.jp/assets/product/${screen.image}`,mainEntityOfPage:meta.url};
 const output = `<!-- 📘 使用設計: /Users/kent/Adry_Project/adry-company-site/${dir}/exif/exif_usage_design.md -->
<!DOCTYPE html><html lang="${lang}" data-static-locale="${lang}"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${e(meta.title)}</title><meta name="description" content="${e(meta.description)}"><meta name="robots" content="${p.robots}">
<link rel="canonical" href="${meta.url}">${alternates}
<meta property="og:title" content="${e(meta.title)}"><meta property="og:description" content="${e(meta.description)}"><meta property="og:url" content="${meta.url}"><meta property="og:type" content="article"><meta property="og:image" content="https://adry.jp/assets/product/${screen.image}">
<link rel="icon" href="/favicon.ico"><link rel="stylesheet" href="${assets}/css/style.css">
<script type="application/ld+json">${JSON.stringify(graph).replace(/</g,'\\u003c')}</script></head>
<body>${chrome('header')}<main class="product-main"><article class="product-article exif-guide">
<header class="product-hero"><div><p class="product-category">Adry / EXIF</p><h1 class="product-flow-title">${e(meta.title)}</h1><p>${e(c.verified)}: <time datetime="${p.specification.verifiedAt}">${p.specification.verifiedAt}</time></p></div><div><p>${e(c.exifIntro)}</p><p>${e(c.availability)}</p><a class="product-access-link" href="${p.locales[lang].url}">${e(c.backProduct)}</a></div></header>
<section><h2>${e(c.stepsHeading)}</h2><ol>${c.steps.map(s=>`<li>${e(s)}</li>`).join('')}</ol></section>
<section id="try"><h2>${e(c.demoHeading)}</h2><p>${e(c.demoIntro)}</p><a class="product-access-link" href="${demo.url}">${e(c.openPhoto)}</a><ul>${searches}</ul><a class="product-access-link" href="${p.webUrl}">${e(c.join)}</a></section>
<section><h2>${e(c.screenHeading)}</h2><figure><a href="${assets}/product/${screen.image}"><img src="${assets}/product/${screen.image}" alt="${e(c.screenNote)}" width="${size.width}" height="${size.height}" loading="lazy"></a><figcaption>${e(c.screenNote)}</figcaption></figure></section>
<section><h2>${e(c.fieldsHeading)}</h2><p>${e(c.extraFields)}</p><ul>${p.exif.fields.map(f=>`<li>${e(f.labels[lang])}</li>`).join('')}</ul></section>
<section><h2>${e(c.privacyHeading)}</h2><p>${e(c.privacy)}</p><h2>${e(c.limitsHeading)}</h2><p>${e(c.limits)}</p></section>
<a class="product-access-link" href="${p.locales[lang].url}">${e(c.backProduct)}</a>
</article></main>${chrome('footer')}<script src="${assets}/js/i18n.js"></script></body></html>\n`;
 const file = path.join(__dirname,dir,'exif/index.html');
 const normalize = s=>s.replace(/\?v=[a-f0-9]{16}/g,'');
 if(process.argv.includes('--check')) assert.equal(normalize(fs.readFileSync(file,'utf8')),normalize(output),'❌ EXIF再生成が必要: '+lang);
 else {fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,output);}
}
