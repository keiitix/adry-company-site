// 📘 使用設計: /Users/kent/Adry_Project/adry-company-site/public_information_usage_design.md
// 🛡️ 公開情報はproduct-profile.jsonだけを編集。--write以外は一切書き込まない。
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const root = __dirname;
const profile = require('./product-profile.json');
const write = process.argv.includes('--write');
const escapeHtml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const sync = (file, output) => {
  const current = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
  if (write) { fs.mkdirSync(path.dirname(file), {recursive:true}); fs.writeFileSync(file, output); }
  else assert.equal(current, output, `❌ 公開原稿が不一致: ${path.relative(root,file)}`);
};
assert.match(profile.updatedAt, /^\d{4}-\d{2}-\d{2}$/);
assert.ok(Date.parse(profile.updatedAt) <= Date.now(), '❌ 未来の更新日');
assert.deepEqual(Object.keys(profile.locales), ['ja','en','ko']);
const homeFile = path.join(root,'index.html');
let home = fs.readFileSync(homeFile,'utf8');
const ja = profile.locales.ja;
const section = `<!-- public-profile:start -->
    <section class="section" aria-labelledby="adry-product">
      <div class="container">
        <h2 class="section-title" id="adry-product">Adry — ${escapeHtml(profile.category)}</h2>
        <p data-i18n="productDefinition">${escapeHtml(ja.definition)}</p>
        <a class="product-access-link" href="${ja.url}" data-i18n="productOfficialLink">${escapeHtml(ja.linkLabel)}</a>
      </div>
    </section>
    <!-- public-profile:end -->`;
if (!home.includes('<!-- public-profile:start -->')) home = home.replace('    <section class="section">', `    ${section}\n    <section class="section">`);
else home = home.replace(/<!-- public-profile:start -->[\s\S]*?<!-- public-profile:end -->/,section);
home = home.replace(/<meta name="robots" content="[^"]*"/, `<meta name="robots" content="${profile.robots}"`);
// 🔗 既存のエンティティIDを保持し、トップとProductで同じ製品を指す。
home = home.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/, (_,start,json,end)=> {
  const data = JSON.parse(json);
  const software = data['@graph'].find(x=>x['@type']==='SoftwareApplication');
  Object.assign(software, {'@id':profile.softwareId, url:ja.url, alternateName:profile.alternateName, description:ja.description, sameAs:[profile.appStoreUrl]});
  return start+'\n'+JSON.stringify(data,null,2)+'\n  '+end;
});
sync(homeFile,home);
const i18nFile=path.join(root,'assets/js/i18n.js');
let i18n=fs.readFileSync(i18nFile,'utf8');
if(!i18n.includes('public_information_usage_design.md')) i18n='/* 📘 公開情報: /Users/kent/Adry_Project/adry-company-site/assets/js/public_information_usage_design.md */\n'+i18n;
for(const [lang,copy] of Object.entries(profile.locales)) {
  const keys=`\n      productDefinition: ${JSON.stringify(copy.definition)},\n      productOfficialLink: ${JSON.stringify(copy.linkLabel)},`;
  i18n=i18n.replace(new RegExp(`(${lang}: \\{)(?:\\n      productDefinition: [^\\n]+\\n      productOfficialLink: [^\\n]+)?`), '$1'+keys);
}
i18n=i18n.replace("document.querySelectorAll('a[data-i18n=\"navProduct\"]')", "document.querySelectorAll('a[data-i18n=\"navProduct\"], a[data-i18n=\"productOfficialLink\"]')");
sync(i18nFile,i18n);
let sitemap=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
for(const url of ['https://adry.jp/',...Object.values(profile.locales).map(x=>x.url)]) {
  const escaped=url.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  sitemap=sitemap.replace(new RegExp(`(<loc>${escaped}</loc>\\s*<lastmod>)[^<]+`),'$1'+profile.updatedAt);
}
sync(path.join(root,'sitemap.xml'),sitemap);
let copy='# Adry 外部公開用原稿（生成物・未送信）\n\n正本: product-profile.json。公開前に現行配布版との一致を確認してください。\n';
for(const [lang,c] of Object.entries(profile.locales)) copy+=`\n## ${lang}\n\nApp StoreマーケティングURL: ${c.url}\n\n説明文:\n${c.description}\n\n${c.definition}\nUpload → Discover → Save → Download → Work\n\n機能と使い方: ${c.url}\n\nnote・公式SNSプロフィール:\nAdry — ${profile.category}\n${c.definition}\n${c.url}\n\n`;
copy+='## note過去記事への追記\n\nこの記事は執筆当時の開発・運営記録です。Adryの現行機能・使い方は公式プロダクトページをご確認ください。https://adry.jp/product/\n';
sync(path.join(root,'external_public_copy.md'),copy);
// 🌐 Webは別リポジトリ。配備時に他リポジトリを必要としないスナップショットを明示同期。
const webArg=process.argv.indexOf('--web-root');
if(webArg>=0) {
  assert.ok(process.argv[webArg+1], '❌ --web-rootにディレクトリが必要');
  sync(path.resolve(process.argv[webArg+1],'content/product-profile.json'),JSON.stringify(profile,null,2)+'\n');
}
if(write) execFileSync(process.execPath,[path.join(root,'generate_product_pages.js')],{stdio:'inherit'});
else {
  const robots=fs.readFileSync(path.join(root,'robots.txt'),'utf8');
  assert.match(robots,/User-agent: \*\s+Allow: \//);
  assert.ok(!/^Disallow:\s*\/\s*$/m.test(robots), '❌ 静的robotsの全体拒否');
  assert.ok(robots.includes('Sitemap: https://adry.jp/sitemap.xml'));
  execFileSync(process.execPath,[path.join(root,'generate_product_pages.js'),'--check'],{stdio:'inherit'});
  for(const [lang,c] of Object.entries(profile.locales)) {
    const file=path.join(root,lang==='ja'?'':lang,'product/index.html');
    const html=fs.readFileSync(file,'utf8');
    assert.ok(html.includes(`<title>${escapeHtml(c.title)}</title>`));
    assert.ok(html.includes(`content="${escapeHtml(c.description)}"`));
    assert.ok(html.includes(`rel="canonical" href="${c.url}"`));
    assert.ok(html.includes(c.definition));
    assert.ok(html.includes(profile.robots));
    for(const [code,x] of Object.entries(profile.locales)) assert.ok(html.includes(`hreflang="${code}" href="${x.url}"`));
    const graph=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
    const software=graph.find(x=>x['@type']==='SoftwareApplication');
    assert.equal(software['@id'],profile.softwareId);
    assert.equal(software.url,ja.url);
    assert.equal(software.featureList.length,12);
    assert.equal(graph.filter(x=>['MobileApplication','WebApplication'].includes(x['@type'])).length,2);
  }
}
console.log('✅ 公開情報の整合性: '+(write?'生成完了':'検査成功'));
