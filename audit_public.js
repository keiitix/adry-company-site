// 📘 使用設計: /Users/kent/Adry_Project/adry-company-site/public_information_usage_design.md
// 🛡️ 固定6件のHTTP GETのみ。Googlebot本人の到達性・Google選択canonicalはSearch Consoleで別確認。
const assert=require('node:assert/strict');
const profile=require('./product-profile.json');
const base=process.argv[2] || 'https://adry.jp';
const origin=new URL(base);
assert.ok(origin.origin==='https://adry.jp' || ['localhost','127.0.0.1'].includes(origin.hostname),'❌ 検証先は公式サイトかローカルに限定');
// 🔎 UA別グループを区別する。Google-Extendedの拒否をGooglebotの拒否と誤判定しない。
function googlebotAllowed(text) {
 const groups=[]; let agents=[],rules=[];
 const flush=()=>{if(agents.length)groups.push({agents,rules});agents=[];rules=[];};
 for(const line of text.split(/\r?\n/)) {
  const m=line.replace(/#.*$/,'').match(/^\s*([^:]+):\s*(.*?)\s*$/);if(!m)continue;
  const key=m[1].toLowerCase(),value=m[2];
  if(key==='user-agent'){if(rules.length)flush();agents.push(value.toLowerCase());}
  else if(['allow','disallow'].includes(key))rules.push({key,value});
 }
 flush();
 const direct=groups.filter(g=>g.agents.some(a=>a!=='*'&&'googlebot'.includes(a)));
 const selected=direct.length?direct:groups.filter(g=>g.agents.includes('*'));
 const matching=selected.flatMap(g=>g.rules).filter(r=>r.value&&new RegExp('^'+r.value.replace(/[.+?^${}()|[\]\\]/g,'\\$&').replace(/\*/g,'.*')).test('/')).sort((a,b)=>b.value.length-a.value.length||(a.key==='allow'?-1:1));
 return !matching.length||matching[0].key==='allow';
}
(async()=>{
 const paths=['/','/product/','/en/product/','/ko/product/',...Object.values(profile.exif.locales).map(c=>new URL(c.url).pathname),'/robots.txt','/sitemap.xml'];
 const results=[];
 for(const pathname of paths) {
  try {
   const response=await fetch(new URL(pathname,origin),{signal:AbortSignal.timeout(20000),headers:{'User-Agent':'Adry-Public-Information-Audit/1.0'}});
   const body=await response.text();
   const c=Object.values(profile.locales).find(x=>new URL(x.url).pathname===pathname);
   const guide=Object.values(profile.exif.locales).find(x=>new URL(x.url).pathname===pathname);
   const checks={http200:response.status===200,noHeaderExclusion:!/(?:noindex|nosnippet|none)/i.test(response.headers.get('x-robots-tag')||'')};
   if(c) Object.assign(checks,{canonical:body.includes(`rel="canonical" href="${c.url}"`),description:body.includes(c.description),definition:body.includes(c.definition),snippet:body.includes(profile.robots)});
   else if(guide) Object.assign(checks,{canonical:body.includes(`rel="canonical" href="${guide.url}"`),description:body.includes(guide.description),demo:body.includes(profile.exif.demoPhotos[0].url),snippet:body.includes(profile.robots)});
   else if(pathname==='/') checks.definition=body.includes(profile.locales.ja.definition);
   else if(pathname==='/robots.txt') {checks.allow=googlebotAllowed(body);checks.sitemap=body.includes('https://adry.jp/sitemap.xml');}
   else checks.lastmod=body.includes(`<lastmod>${profile.updatedAt}</lastmod>`);
   results.push({pathname,status:response.status,lastModified:response.headers.get('last-modified'),checks,pass:Object.values(checks).every(Boolean)});
  }catch {results.push({pathname,pass:false,error:'HTTP取得失敗'});}
 }
 console.log(JSON.stringify({checkedAt:new Date().toISOString(),base:origin.origin,results,pass:results.every(x=>x.pass)},null,2));
 process.exitCode=results.every(x=>x.pass)?0:1;
})();
