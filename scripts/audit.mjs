import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const moduleDir = process.env.AUDIT_MODULE_DIR;
const lighthouse = (await import(moduleDir ? pathToFileURL(path.resolve(moduleDir, 'lighthouse/core/index.js')) : 'lighthouse')).default;
const chromeLauncher = await import(moduleDir ? pathToFileURL(path.resolve(moduleDir,'chrome-launcher/dist/index.js')) : 'chrome-launcher');
const chrome = await chromeLauncher.launch({chromePath:process.env.CHROME_PATH || '/usr/bin/google-chrome',chromeFlags:['--headless','--no-sandbox']});
const summary=[];
try {
 for (const file of fs.readdirSync('.').filter(p=>p.endsWith('.html'))) {
  const result=await lighthouse(`http://127.0.0.1:8765/${file}`,{port:chrome.port,onlyCategories:['accessibility'],output:['html','json'],logLevel:'error'});
  const prefix=`reports/lighthouse-${file.replace('.html','')}-mobile`;
  fs.writeFileSync(`${prefix}.report.html`,result.report[0]);fs.writeFileSync(`${prefix}.report.json`,result.report[1]);
  const failed=Object.values(result.lhr.audits).filter(a=>a.score===0 && a.scoreDisplayMode==='binary').map(a=>a.id);
  summary.push({page:file,mode:'mobile',score:result.lhr.categories.accessibility.score,failed});
  console.log(file,summary.at(-1));
 }
 const result=await lighthouse('http://127.0.0.1:8765/catalog.html',{port:chrome.port,onlyCategories:['accessibility'],output:['html','json'],logLevel:'error',formFactor:'desktop',screenEmulation:{mobile:false,width:1440,height:900,deviceScaleFactor:1,disabled:false}});
 fs.writeFileSync('reports/lighthouse-catalog-desktop.report.html',result.report[0]);fs.writeFileSync('reports/lighthouse-catalog-desktop.report.json',result.report[1]);
 summary.push({page:'catalog.html',mode:'desktop',score:result.lhr.categories.accessibility.score});
 fs.writeFileSync('reports/lighthouse-summary.json',JSON.stringify(summary,null,2));
 if(summary.some(s=>s.score !== 1)) process.exitCode=1;
} finally { await chrome.kill(); }
