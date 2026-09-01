import { writeFileSync, mkdirSync } from 'fs';
import { execFileSync } from 'child_process';

const PAGES = [
  ['home','/'],['about','/about'],['roots','/roots'],['radiance','/radiance'],
  ['medifacial','/medifacial'],['gallery','/gallery'],['contact','/contact'],
  ['privacy','/privacy-policy'],['terms','/terms-of-use']
];
const BASE = 'http://localhost:4178';
const OUT = process.argv[2] || 'seo-audit/baseline';
mkdirSync(OUT, { recursive: true });
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const results = [];

for (const [name, path] of PAGES) {
  for (const preset of ['mobile','desktop']) {
    const json = `${OUT}/${name}-${preset}.json`;
    const args = [ 'lighthouse', BASE + path,
      '--output=json', `--output-path=${json}`, '--quiet',
      '--chrome-flags=--headless=new --no-sandbox --disable-gpu',
      '--only-categories=performance,accessibility,best-practices,seo' ];
    if (preset === 'desktop') args.push('--preset=desktop');
    try {
      execFileSync('npx', args, { stdio: 'pipe', env: { ...process.env, CHROME_PATH: CHROME }, timeout: 180000, shell: true });
      const r = JSON.parse(await import('fs').then(f=>f.readFileSync(json,'utf8')));
      const c = r.categories;
      const s = k => Math.round((c[k]?.score ?? 0) * 100);
      const a = r.audits;
      results.push({ name, preset,
        perf: s('performance'), a11y: s('accessibility'),
        bp: s('best-practices'), seo: s('seo'),
        lcp: a['largest-contentful-paint']?.numericValue,
        cls: a['cumulative-layout-shift']?.numericValue,
        tbt: a['total-blocking-time']?.numericValue });
      console.log(`${name.padEnd(11)} ${preset.padEnd(8)} P${s('performance')} A${s('accessibility')} B${s('best-practices')} S${s('seo')}`);
    } catch (e) {
      console.log(`${name.padEnd(11)} ${preset.padEnd(8)} FAILED: ${String(e.message).slice(0,90)}`);
      results.push({ name, preset, perf:null, a11y:null, bp:null, seo:null });
    }
  }
}
writeFileSync(`${OUT}/summary.json`, JSON.stringify(results, null, 2));
console.log('\n=== SUMMARY TABLE ===');
console.log('page        preset   Perf  A11y  BP   SEO  | LCP     CLS    TBT');
for (const r of results) {
  const f = v => v === null ? ' -- ' : String(v).padStart(3);
  const ms = v => v == null ? '  --  ' : (v/1000).toFixed(2)+'s';
  console.log(`${r.name.padEnd(11)} ${r.preset.padEnd(8)} ${f(r.perf)}  ${f(r.a11y)}  ${f(r.bp)}  ${f(r.seo)} | ${ms(r.lcp).padEnd(7)} ${r.cls==null?'--':r.cls.toFixed(3).padEnd(6)} ${r.tbt==null?'--':Math.round(r.tbt)+'ms'}`);
}
