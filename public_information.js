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
// 🛡️ 公開範囲・抽出対応項目・レビューした機能一覧の世代をCIで固定する。
assert.equal(require('node:crypto').createHash('sha256').update(fs.readFileSync(path.join(root,'product/features_content.json'))).digest('hex'), profile.specification.reviewedFeatureHash, '❌ 機能更新時は現行/廃止機能を再確認してレビュー世代を更新');
assert.equal(profile.exif.demoPhotos.length,1);
for(const d of profile.exif.demoPhotos) {
 assert.equal(d.consent,'user_designated_public_photo');
 assert.equal(d.url, profile.webUrl+'file-posts/'+d.id);
 assert.ok(Object.keys(d.metadata).every(k=>[...profile.exif.fields.map(f=>f.key),'width','height'].includes(k)));
}
// 📷 本人提供のスクリーンショットは元画像のバイトと寸法を保持し、欠落・取り違えをCIで拒否する。
const shots = require('./product/screenshots.json').images;
for (const [file, shot] of Object.entries(shots)) {
 const data = fs.readFileSync(path.join(root,'assets/product',file));
 assert.equal(data.subarray(1,4).toString(),'PNG');
 assert.equal(data.readUInt32BE(16),shot.width);
 assert.equal(data.readUInt32BE(20),shot.height);
 assert.equal(require('node:crypto').createHash('sha256').update(data).digest('hex'),shot.sha256);
 assert.equal(shot.permission,'user_provided_for_product_page');
}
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
// 🔗 SPAで会社ホームへ戻った場合も初期HTMLと同じ公式説明を維持する。
home=home.replace(/(home: `)([\s\S]*?)(`,\s*adry:)/,(_,a,b,c)=>a+b.replace(/<!-- public-profile:start -->[\s\S]*?<!-- public-profile:end -->/,'').trimEnd()+'\n'+section+'\n'+c);
if(!home.includes('🧭 旧Product導線')) home=home.replace('function navigateTo(key, options = { updateUrl: true }) {', `function navigateTo(key, options = { updateUrl: true }) {
      // 🧭 旧Product導線を現行ページへ集約。HTTP 301ではない。法務/方針ページは移動しない。
      if (key === 'adry') {
        const lang = new URLSearchParams(location.search).get('lang') || window.adryI18n?.getLanguage() || 'ja';
        location.replace(({ja:'/product/',en:'/en/product/',ko:'/ko/product/'})[lang] || '/product/');
        return;
      }`);
sync(homeFile,home);
const i18nFile=path.join(root,'assets/js/i18n.js');
let i18n=fs.readFileSync(i18nFile,'utf8');
if(!i18n.includes('public_information_usage_design.md')) i18n='/* 📘 公開情報: /Users/kent/Adry_Project/adry-company-site/assets/js/public_information_usage_design.md */\n'+i18n;
for(const [lang,copy] of Object.entries(profile.locales)) {
  const keys=`\n      policyNote: ${JSON.stringify(require('./product/current_content.json')[lang].policyNote)},\n      productDefinition: ${JSON.stringify(copy.definition)},\n      productOfficialLink: ${JSON.stringify(copy.linkLabel)},`;
  i18n=i18n.replace(new RegExp(`(${lang}: \\{)(?:\\n      policyNote: [^\\n]+)?(?:\\n      productDefinition: [^\\n]+\\n      productOfficialLink: [^\\n]+)?`), '$1'+keys);
}
i18n=i18n.replace("document.querySelectorAll('a[data-i18n=\"navProduct\"]')", "document.querySelectorAll('a[data-i18n=\"navProduct\"], a[data-i18n=\"productOfficialLink\"], a[data-i18n=\"navAdry\"]')");
sync(i18nFile,i18n);
let sitemap=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
for(const url of ['https://adry.jp/',...Object.values(profile.locales).map(x=>x.url)]) {
  const escaped=url.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  sitemap=sitemap.replace(new RegExp(`(<loc>${escaped}</loc>\\s*<lastmod>)[^<]+`),'$1'+profile.updatedAt);
}
const exifEntries=Object.entries(profile.exif.locales).map(([lang,c])=>`  <url><loc>${c.url}</loc><lastmod>${profile.updatedAt}</lastmod>${[...Object.entries(profile.exif.locales),['x-default',profile.exif.locales.ja]].map(([l,x])=>`<xhtml:link rel="alternate" hreflang="${l}" href="${x.url}" />`).join('')}</url>`).join('\n');
sitemap=sitemap.replace(/[ \t]*<!-- exif:start -->[\s\S]*?<!-- exif:end -->\n/,'').replace('</urlset>',`  <!-- exif:start -->\n${exifEntries}\n  <!-- exif:end -->\n</urlset>`);
sync(path.join(root,'sitemap.xml'),sitemap);
const policyFile=path.join(root,'data-ai/index.html');
let policy=fs.readFileSync(policyFile,'utf8');
if(!policy.includes('name="description"')) policy=policy.replace('<title>',`<meta name="description" content="${require('./product/current_content.json').ja.policyDescription}">\n<link rel="canonical" href="https://adry.jp/data-ai/">\n<title>`);
policy=policy.replace(/(<meta property="og:url" content=")[^"]+/, '$1https://adry.jp/data-ai/').replace(/(<meta property="og:title" content=")[^"]+/, '$1Adry データ・AI方針').replace(/(<meta property="og:description" content=")[^"]+/, '$1'+require('./product/current_content.json').ja.policyDescription);
const policyNote=`<section id="policy-purpose" class="container"><p data-i18n="policyNote">${require('./product/current_content.json').ja.policyNote}</p><a class="product-access-link" href="${ja.url}" data-i18n="productOfficialLink">${ja.linkLabel}</a></section>`;
policy=policy.includes('id="policy-purpose"') ? policy.replace(/<section id="policy-purpose"[\s\S]*?<\/section>/,policyNote) : policy.replace(/(<main[^>]*>)/,`$1\n${policyNote}`);
policy=policy.replace(/(<meta name="description" content=")[^"]*/, '$1'+require('./product/current_content.json').ja.policyDescription);
sync(policyFile,policy);
// 🔗 旧SPAへの初期HTMLリンクを残さず、JSなしでも現行説明へ到達させる。
for(const file of ['terms/index.html','guidelines/index.html','privacy/index.html','data-ai/index.html','commerce/index.html','support/index.html','support/thanks.html']) {
 const target=path.join(root,file);
 sync(target,fs.readFileSync(target,'utf8').replace(/href="\/\?page=adry"/g,'href="/product/"'));
}
let copy='# Adry 外部公開用原稿（生成物・未送信）\n\n正本: product-profile.json。公開前に現行配布版との一致を確認してください。\n';
for(const [lang,c] of Object.entries(profile.locales)) copy+=`\n## ${lang}\n\nApp StoreマーケティングURL: ${c.url}\n\n説明文:\n${c.description}\n\n${c.definition}\nDiscover → Save → Shoot (iOS) → Upload → Export\n\n機能と使い方: ${c.url}\n\nnote・公式SNSプロフィール:\nAdry — ${profile.category}\n${c.definition}\n${c.url}\n\n`;
for(const [lang,c] of Object.entries(profile.exif.locales)) copy+=`\n## EXIF / ${lang}\n${require('./product/current_content.json')[lang].exifIntro}\n${c.url}\n${require('./product/current_content.json')[lang].storeNote}\n`;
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
    assert.equal(software.featureList.length,profile.specification.currentFeatureIds.length);
    // 🛡️ Work等の旧入口を現行機能として再掲載しない。履歴説明とは分けて判定する。
    for (const id of profile.specification.currentFeatureIds) assert.ok(html.includes(`id="feature-${id}"`));
    for (const id of ['audio','video','document','logic','xcode','work-publish','catalog']) assert.ok(!html.includes(`id="feature-${id}"`));
    assert.equal(graph.filter(x=>['MobileApplication','WebApplication'].includes(x['@type'])).length,2);
  }
}
console.log('✅ 公開情報の整合性: '+(write?'生成完了':'検査成功'));
