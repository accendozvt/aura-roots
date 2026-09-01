import { execFileSync, } from 'child_process';
import { readFileSync, writeFileSync } from 'fs';
const RETRY = [['home','/','desktop'],['radiance','/radiance','desktop'],['gallery','/gallery','mobile'],['privacy','/privacy-policy','desktop']];
const CHROME='C:/Program Files/Google/Chrome/Application/chrome.exe';
const out=[];
for (const [name,path,preset] of RETRY){
  const json=`seo-audit/baseline/${name}-${preset}.json`;
  const args=['lighthouse','http://localhost:4178'+path,'--output=json',`--output-path=${json}`,'--quiet',
    '--chrome-flags=--headless=new --no-sandbox --disable-gpu','--only-categories=performance,accessibility,best-practices,seo','--max-wait-for-load=90000'];
  if(preset==='desktop')args.push('--preset=desktop');
  try{
    execFileSync('npx',args,{stdio:'pipe',env:{...process.env,CHROME_PATH:CHROME},timeout:300000,shell:true});
    const r=JSON.parse(readFileSync(json,'utf8'));const c=r.categories;const s=k=>Math.round((c[k]?.score??0)*100);const a=r.audits;
    console.log(`${name} ${preset}: P${s('performance')} A${s('accessibility')} B${s('best-practices')} S${s('seo')} | LCP ${(a['largest-contentful-paint']?.numericValue/1000).toFixed(2)}s CLS ${a['cumulative-layout-shift']?.numericValue.toFixed(3)}`);
  }catch(e){console.log(`${name} ${preset}: STILL FAILED (page too heavy to load in 90s)`);}
}
