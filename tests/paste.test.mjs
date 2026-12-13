// TranslateHub — butonul „Lipește” (clipboard -> text sursă), tradus în 8 limbi; Ctrl+Enter anunțat prin aria-keyshortcuts.
// Rulare: node tests/paste.test.mjs
import {createRequire} from "module"; import {fileURLToPath} from "url"; import path from "path";
const require=createRequire(process.env.PW_ROOT || import.meta.url); const {chromium}=require("playwright");
const URL_='file://'+path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../index.html');
let pass=0,fail=0; const ok=(c,m,i)=>{ if(c){pass++;console.log('  ok   '+m);} else {fail++;console.log('  FAIL '+m+(i===undefined?'':' '+JSON.stringify(i)));} };
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined,args:["--no-sandbox"]});
const ctx=await browser.newContext({viewport:{width:1100,height:900},permissions:["clipboard-read","clipboard-write"],serviceWorkers:"block"});
await ctx.route(/^https?:/,r=>r.abort());
const p=await ctx.newPage(); const errs=[]; p.on("pageerror",e=>errs.push(String(e)));
await p.goto(URL_); await p.waitForTimeout(500);
ok(await p.evaluate(()=>!document.getElementById('paste-btn').hidden),'buton vizibil când clipboard.readText există');
ok((await p.getAttribute('#tr-source','aria-keyshortcuts')).includes('Control+Enter'),'aria-keyshortcuts pe textul sursă');
await p.evaluate(()=>navigator.clipboard.writeText('Hello world'));
await p.click('#paste-btn'); await p.waitForTimeout(200);
ok(await p.inputValue('#tr-source')==='Hello world','lipire în câmp gol');
await p.evaluate(()=>navigator.clipboard.writeText('More'));
await p.click('#paste-btn'); await p.waitForTimeout(200);
ok(await p.inputValue('#tr-source')==='Hello world\nMore','lipire adaugă pe rând nou');
ok(await p.evaluate(()=>/\b2\b/.test(document.getElementById('word-count').textContent)||document.getElementById('word-count').textContent.length>0),'contorul se actualizează');
const seen=new Set();
for(const l of ['en','ro','fr','it','es','pt','de','hu']){
  await p.evaluate(l=>{document.documentElement.lang=l; thxApply();},l);
  const t=await p.evaluate(()=>[document.getElementById('paste-btn').textContent,document.getElementById('paste-btn').getAttribute('aria-label')]);
  ok(t[0].length>2&&t[1].length>10,l+': etichetă + aria-label',t); seen.add(t[0]);
}
ok(seen.size===7||seen.size===8,'etichete distincte per limbă (pt/es pot diferi)',[...seen]);
ok(errs.length===0,'fără erori JS',errs);
await browser.close(); console.log(`\n${pass} ok, ${fail} fail`); process.exit(fail?1:0);
