import { writeFileSync, mkdirSync, readFileSync } from 'fs';
import { execFileSync } from 'child_process';
const PAGES=[['home','/'],['about','/about'],['roots','/roots'],['radiance','/radiance'],
  ['medifacial','/medifacial'],['gallery','/gallery'],['contact','/contact'],
  ['privacy','/privacy-policy'],['terms','/terms-of-use']];
const BASE='http://localhost:4178', OUT='seo-audit/final', RUNS=3;
const CHROME='C:/Program Files/Google/Chrome/Application/chrome.exe';
mkdirSync(OUT,{recursive:true});
const med=a=>{const s=[...a].sort((x,y)=>x-y);return s[Math.floor(s.length/2)];};
const results=[];
for(const [name,path] of PAGES){
  for(const preset of ['mobile','desktop']){
    const runs=[];
    for(let i=0;i<RUNS;i++){
      const jf=`${OUT}/${name}-${preset}-r${i}.json`;
      const args=['lighthouse',BASE+path,'--output=json',`--output-path=${jf}`,'--quiet',
        '--chrome-flags=--headless=new --no-sandbox --disable-gpu','--max-wait-for-load=90000',
        '--only-categories=performance,accessibility,best-practices,seo'];
      if(preset==='desktop')args.push('--preset=desktop');
      try{
        execFileSync('npx',args,{stdio:'pipe',env:{...process.env,CHROME_PATH:CHROME},timeout:240000,shell:true});
        const r=JSON.parse(readFileSync(jf,'utf8')),c=r.categories,a=r.audits;
        runs.push({perf:Math.round(c.performance.score*100),a11y:Math.round(c.accessibility.score*100),
          bp:Math.round(c['best-practices'].score*100),seo:Math.round(c.seo.score*100),
          lcp:a['largest-contentful-paint'].numericValue,cls:a['cumulative-layout-shift'].numericValue,
          tbt:a['total-blocking-time'].numericValue});
      }catch(e){}
    }
    if(!runs.length){results.push({name,preset,perf:null});continue;}
    const row={name,preset,
      perf:med(runs.map(r=>r.perf)),a11y:med(runs.map(r=>r.a11y)),
      bp:med(runs.map(r=>r.bp)),seo:med(runs.map(r=>r.seo)),
      lcp:med(runs.map(r=>r.lcp)),cls:med(runs.map(r=>r.cls)),tbt:med(runs.map(r=>r.tbt)),
      perfBest:Math.max(...runs.map(r=>r.perf)),n:runs.length};
    results.push(row);
    console.log(`${name.padEnd(11)}${preset.padEnd(9)} P${String(row.perf).padStart(3)} A${row.a11y} B${row.bp} S${row.seo}  (best P${row.perfBest})`);
  }
}
writeFileSync(`${OUT}/summary.json`,JSON.stringify(results,null,2));
console.log('\n=== FINAL (median of '+RUNS+' runs) ===');
console.log('page        preset   Perf A11y  BP  SEO | LCP    CLS    TBT');
for(const r of results){
  if(r.perf===null){console.log(`${r.name.padEnd(11)} ${r.preset.padEnd(8)} FAILED`);continue;}
  console.log(`${r.name.padEnd(11)} ${r.preset.padEnd(8)} ${String(r.perf).padStart(4)} ${String(r.a11y).padStart(4)} ${String(r.bp).padStart(3)} ${String(r.seo).padStart(4)} | ${(r.lcp/1000).toFixed(2)}s ${r.cls.toFixed(3)} ${Math.round(r.tbt)}ms`);
}
const bad=results.filter(r=>r.perf!==null&&(r.perf<100||r.a11y<100||r.bp<100||r.seo<100));
console.log(bad.length?`\n${bad.length} row(s) below 100`:'\nALL ROWS 100/100/100/100');
