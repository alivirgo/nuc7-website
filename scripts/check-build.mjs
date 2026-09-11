import { chromium } from '@playwright/test';
import { readdir, readFile, access } from 'node:fs/promises';
import path from 'node:path';
async function walk(dir) { const result=[]; for(const item of await readdir(dir,{withFileTypes:true})) { const p=path.join(dir,item.name); result.push(...(item.isDirectory()?await walk(p):[p])); } return result; }
const files=(await walk('dist')).filter(p=>p.endsWith('.html') && !p.includes(path.join('dist','admin') + path.sep));
const browser=await chromium.launch({channel:'chrome',headless:true});
const page=await browser.newPage();
const failures=[];
for(const file of files) {
 const html=await readFile(file,'utf8');
 await page.setContent(html,{waitUntil:'domcontentloaded'});
 const result=await page.evaluate(()=>({ images:[...document.images].map(i=>i.getAttribute('src')).filter(s=>s?.startsWith('/')), schemas:[...document.querySelectorAll('script[type="application/ld+json"]')].map(s=>s.textContent), title:document.title, canonical:!!document.querySelector('link[rel="canonical"]') }));
 for(const src of result.images) {try{await access(path.join('dist',src));}catch{failures.push(`${file}: missing ${src}`);}}
 for(const schema of result.schemas){try{JSON.parse(schema);}catch{failures.push(`${file}: invalid JSON-LD`);}}
 if(!result.title || !result.canonical) failures.push(`${file}: missing title/canonical`);
}
await browser.close();
console.log(JSON.stringify({pages:files.length,failures},null,2));
if(failures.length) process.exitCode=1;
