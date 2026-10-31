// Optional: npm install --no-save playwright && npx playwright install chromium
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
(async () => {
 const browser = await chromium.launch({headless:true});
 const page = await browser.newPage({viewport:{width:1440,height:1100}});
 const errors=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto('http://127.0.0.1:8000/web/');
 for(let i=0;i<5;i++) {
  await page.selectOption('#dataset',{index:i});
  await page.click('#generate');
  await page.waitForFunction(()=>document.querySelector('#status').textContent.startsWith('Валиден по DTD'));
  assert.equal(await page.locator('#download').isEnabled(),true);
  // Compare each real browser DOM tree with its hand-authored XML counterpart.
  const equal=await page.evaluate(async index=>{
   const text=await(await fetch(`../data/warehouse-${String(index+1).padStart(2,'0')}.xml`)).text();
   const {createWarehouse}=await import('../web/dom.js');
   const parsed=new DOMParser().parseFromString(text,'application/xml');
   function strip(node){for(const c of [...node.childNodes]){if(c.nodeType===3&&!c.textContent.trim())c.remove();else strip(c);}}
   strip(parsed);const made=createWarehouse(index);
   return made.documentElement.isEqualNode(parsed.documentElement);
  },i);
  assert.ok(equal,'DOM differs for '+i);
  for (const link of await page.locator('#reports a').all()) {
   const href=await link.getAttribute('href');const response=await page.request.get(new URL(href,page.url()).href);
   assert.equal(response.status(),200);assert.ok((await response.body()).length);
  }
 }
 const downloadPromise=page.waitForEvent('download');await page.click('#download');
 assert.equal((await downloadPromise).suggestedFilename(),'warehouse-05.xml');
 await page.selectOption('#dataset',{index:0});
 assert.equal(await page.locator('#download').isDisabled(),true);
 const invalid=await page.request.post('http://127.0.0.1:8000/api/validate',{data:'<warehouse/>'});assert.equal(invalid.status(),400);
 await page.screenshot({path:process.env.DEMO_SCREENSHOT || '/tmp/warehouse-desktop.png',fullPage:true});
 await page.setViewportSize({width:390,height:844});
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));
 await page.screenshot({path:process.env.MOBILE_SCREENSHOT || '/tmp/warehouse-mobile.png',fullPage:true});
 assert.deepEqual(errors,[]);await browser.close();
 console.log('Browser OK: 5 DOM trees, 40 report links, download, API rejection, mobile layout.');
})().catch(e=>{console.error(e);process.exitCode=1;});
