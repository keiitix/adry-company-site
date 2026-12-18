// 📘 使用設計: /Users/kent/Adry_Project/adry-company-site/public_information_usage_design.md
// 🧪 一時コピーのみ破損させ、CI検出と未計測の誤合格防止を確認する。本番へのアクセスなし。
const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {spawnSync}=require('node:child_process');
const temp=()=>fs.mkdtempSync(path.join(os.tmpdir(),'adry-profile-test-'));
test('CI別パスで成功、原稿・canonical・hreflang・robotsの破損を拒否',()=>{
 const root=temp();
 try {
  fs.cpSync(__dirname,root,{recursive:true,filter:p=>!['.git','__pycache__'].includes(path.basename(p))});
  const check=()=>spawnSync(process.execPath,['public_information.js'],{cwd:root,encoding:'utf8'}).status;
  assert.equal(check(),0);
  for(const [file,from,to] of [
   ['product-profile.json','Adryは、','Adryサービスは、'],
   ['en/product/index.html','hreflang="ja"','hreflang="invalid"'],
   ['ko/product/index.html','rel="canonical"','rel="invalid"'],
   ['robots.txt','Allow: /','Disallow: /'],
   ['en/product/exif/index.html','rel="canonical"','rel="invalid"'],
   ['product/features_content.json','EXIF','STALE'],
   ['product-profile.json','user_designated_public_photo','missing_consent'],
   ['product/screenshots.json','user_provided_for_product_page','missing_consent'],
   ['product/screenshots.json','1284','1285'],
  ]) {
   const f=path.join(root,file),before=fs.readFileSync(f,'utf8');
   fs.writeFileSync(f,before.replace(from,to));assert.notEqual(check(),0,file);fs.writeFileSync(f,before);
  }
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});
test('未計測は不合格、各検索3セッションの集計と重複拒否',()=>{
 const root=temp(),file=path.join(root,'observations.json');
 const run=rows=>{fs.writeFileSync(file,JSON.stringify(rows));return spawnSync(process.execPath,[path.join(__dirname,'measure_search.js'),file],{encoding:'utf8'}).status;};
 try {
  assert.equal(run([]),1);
  const p=require('./product-profile.json');
  const rows=p.measurement.queries.flatMap((query,q)=>Array.from({length:3},(_,i)=>({query,sessionId:`${q}-${i}`,observedAt:new Date().toISOString(),answer:'テスト用模擬回答',currentDefinition:true,obsoleteClaim:false,citations:[p.locales.ja.url]})));
  assert.equal(run(rows),0);rows[0].obsoleteClaim=true;assert.equal(run(rows),1);
  rows[0].sessionId=rows[1].sessionId;assert.notEqual(run(rows),0);
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});
test('robotsのGoogle-Extended拒否をGooglebot拒否と誤判定しない',()=>{
 const context={require,URL,process:{argv:[]}};
 require('node:vm').runInNewContext(fs.readFileSync(path.join(__dirname,'audit_public.js'),'utf8').split('(async()=>{')[0],context);
 const allowed=context.googlebotAllowed;
 assert.equal(allowed('User-agent: *\nAllow: /\nUser-agent: Google-Extended\nDisallow: /'),true);
 assert.equal(allowed('User-agent: *\nAllow: /\nUser-agent: Googlebot\nDisallow: /'),false);
 assert.equal(allowed('User-agent: *\nDisallow: /\nUser-agent: Googlebot\nAllow: /'),true);
});
