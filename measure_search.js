// 📘 使用設計: /Users/kent/Adry_Project/adry-company-site/public_information_usage_design.md
// 🛡️ Google回答は自動推測しない。新規セッションで取得した回答・引用元・人の判定をJSON配列で受け取る。
const fs=require('node:fs'), assert=require('node:assert/strict');
const profile=require('./product-profile.json');
assert.ok(process.argv[2], '使い方: node measure_search.js observations.json');
const rows=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
assert.ok(Array.isArray(rows));
const sessions=new Set();
for(const r of rows) {
  assert.ok(profile.measurement.queries.includes(r.query));
  assert.ok(r.sessionId && !sessions.has(r.sessionId), '❌ 検索ごとに新規セッションが必要');
  sessions.add(r.sessionId);
  assert.ok(r.answer && r.observedAt && Number.isFinite(Date.parse(r.observedAt)));
  assert.equal(typeof r.currentDefinition,'boolean');
  assert.equal(typeof r.obsoleteClaim,'boolean');
  assert.ok(Array.isArray(r.citations));
  r.citations.forEach(url=>assert.equal(new URL(url).protocol,'https:'));
}
const summary=profile.measurement.queries.map(query=>{
  const r=rows.filter(x=>x.query===query), n=r.length;
  const currentDefinitionRate=n?r.filter(x=>x.currentDefinition).length/n:null;
  const officialCitationRate=n?r.filter(x=>x.citations.some(url=>{const u=new URL(url);return u.origin==='https://adry.jp' && Object.values(profile.locales).some(c=>new URL(c.url).pathname===u.pathname);})).length/n:null;
  const obsoleteClaims=r.filter(x=>x.obsoleteClaim).length;
  return {query,sessions:n,currentDefinitionRate,officialCitationRate,obsoleteClaims,
    pass:n>=profile.measurement.minimumSessionsPerQuery && currentDefinitionRate>=profile.measurement.targets.currentDefinitionRate && officialCitationRate>=profile.measurement.targets.officialCitationRate && obsoleteClaims<=profile.measurement.targets.obsoleteClaims};
});
console.log(JSON.stringify({checkedAt:new Date().toISOString(),summary,pass:summary.every(x=>x.pass)},null,2));
process.exitCode=summary.every(x=>x.pass)?0:1;
