// Re-render the unchanged, copied product frontend with entirely synthetic, in-memory API fixtures.
import {chromium} from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import {ensureBrowser} from '@remotion/renderer';
const root=path.resolve(import.meta.dirname,'..'),session=path.join(root,'sessions/derexi-graduation-2026');
const {path:chrome}=await ensureBrowser({logLevel:'error'});
const browser=await chromium.launch({executablePath:chrome,headless:true,args:['--no-sandbox','--disable-background-networking']});
try{
 const page=await browser.newPage({viewport:{width:1440,height:1000},deviceScaleFactor:1});
 const me={id:8,full_name:'Sam Okonkwo',role:'Employee',department_id:1,department:'Operations'};
 const policies=[
  {id:1,title:'Customer Information Safeguards',category:'Privacy & Data',category_id:1,owner:'Policy Owner',latest_version:'1.0',status:'approved',review_date:'2027-01-15'},
  {id:2,title:'Acceptable Use & AI Guidance',category:'Technology',category_id:2,owner:'Policy Owner',latest_version:'1.0',status:'approved',review_date:'2027-02-01'},
  {id:3,title:'Incident Reporting & Escalation',category:'Security',category_id:3,owner:'Policy Owner',latest_version:'1.0',status:'approved',review_date:'2027-03-01'},
  {id:4,title:'Employee Leave & Attendance',category:'People',category_id:4,owner:'Policy Owner',latest_version:'1.0',status:'approved',review_date:'2027-03-15'},
 ];
 const calls=[];
 await page.route('**/*',async route=>{
  const u=new URL(route.request().url());
  if(u.hostname==='fonts.googleapis.com')return route.fulfill({contentType:'text/css',body:fs.readFileSync(path.join(session,'public/fonts.css'),'utf8').replaceAll('fonts/','http://studio.invalid/fonts/')});
  if(u.hostname!=='studio.invalid')return route.abort();
  if(u.pathname.startsWith('/fonts/'))return route.fulfill({path:path.join(session,'public',u.pathname)});
  if(u.pathname.startsWith('/ui/'))return route.fulfill({path:path.join(session,'assets/source-ui',u.pathname.slice(4)||'index.html')});
  calls.push(u.pathname);
  const fixtures={'/auth/config':{dev_auth:false,sign_in_enabled:true},'/auth/session':{signed_in:true},'/users':[me],'/roles':[{id:1,name:'Employee'}],'/me':me,'/categories':policies.map(p=>({id:p.category_id,name:p.category,count:1})),'/policies':policies,'/messages/notifications':{unread_total:0,items:[],triage_count:0}};
  return route.fulfill({contentType:'application/json',body:JSON.stringify(fixtures[u.pathname]||[])});
 });
 await page.goto('http://studio.invalid/ui/index.html#library');
 await page.locator('.ledger-row').first().waitFor();await page.evaluate(()=>document.fonts.ready);
 await page.evaluate(()=>{document.querySelectorAll('.js-today').forEach(n=>n.textContent='DEC 03 2026');document.querySelector('.js-recon-mode').textContent='DEMONSTRATION DATA · ISOLATED STUDIO';});
 await page.screenshot({path:path.join(session,'public/screens/library-capture.png')});
 fs.writeFileSync(path.join(session,'qa/library-capture.json'),JSON.stringify({source:'assets/source-ui (byte-identical source copies)',mode:'synthetic API response fixtures; screenshot of authentic renderer',externalRequests:'blocked',calls,syntheticPolicyRecords:policies,uiMutations:'date and demo footer only; no product layout or behavior changes'},null,2));
 console.log('Captured authentic Policy Library with sanitized demonstration data.');
}finally{await browser.close();}
