/* Gate B source-backed React preview browser QA. Does not access real user data. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {spawn}=require('node:child_process');
const {chromium}=require('playwright');
const root=path.join(__dirname,'..');
const shots=path.join(root,'qa','workbench-preview');
fs.mkdirSync(shots,{recursive:true});
const port=4179;
const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port',String(port),'--strictPort'],{
 cwd:root,stdio:['ignore','pipe','pipe'],env:{...process.env,CI:'1'}
});
let logs='';server.stdout.on('data',b=>logs+=b.toString());server.stderr.on('data',b=>logs+=b.toString());
let browser;
const base='http://127.0.0.1:'+port+'/';
async function ready(){
 for(let i=0;i<100;i++){
  if(server.exitCode!==null)throw Error('Preview process failed: '+logs.slice(-4000));
  try{const res=await fetch(base);if(res.ok)return}catch{}
  await new Promise(resolve=>setTimeout(resolve,250));
 }
 throw Error('Timed out waiting for Vite preview: '+logs.slice(-2500));
}
async function testSize(width,height){
 const context=await browser.newContext({viewport:{width,height},reducedMotion:'reduce'});
 const page=await context.newPage();
 const errors=[];
 page.on('pageerror',err=>errors.push(err.message));
 await page.goto(base+'?workbench-preview=gate-b',{waitUntil:'domcontentloaded'});
 await page.locator('[data-cw-gate-b-preview="true"]').waitFor({timeout:15000});
 await page.locator('.cw-home-hero h1').waitFor();
 assert.match(await page.locator('.cw-home-hero h1').innerText(),/Learn to see/);
 const expectedCount=[5,6,7,6,4,5];
 await page.screenshot({path:path.join(shots,'home-'+width+'.png'),animations:'disabled'});
 // Independent chapter destinations; no misleading links to Chapter 03.
 for(let i=0;i<6;i++){
  await page.locator('.cw-chapter-card').nth(i).click();
  assert.equal(await page.locator('.cw-lesson-row').count(),expectedCount[i]);
  assert.match(await page.locator('.cw-journey h1').innerText(),new RegExp(['Discover cinema','Tell a human story','Learn visual language','Sound and editing','People behind a film','Make your first film'][i]));
  await page.locator('.cw-back').click();
 }
 // One real four-stage lesson in React, not a duplicate stored course.
 await page.getByRole('button',{name:/Explore visual language/}).click();
 await page.getByRole('button',{name:/What does lighting do/}).click();
 assert.match(await page.locator('.cw-lesson-intro h1').innerText(),/What does lighting do/);
 await page.screenshot({path:path.join(shots,'lighting-observe-'+width+'.png'),animations:'disabled'});
 await page.getByRole('button',{name:'FRONT'}).click();
 assert.equal(await page.getByRole('button',{name:'FRONT'}).getAttribute('aria-pressed'),'true');
 await page.getByRole('button',{name:'SIDE'}).click();
 assert.equal(await page.getByRole('button',{name:'SIDE'}).getAttribute('aria-pressed'),'true');
 await page.getByRole('button',{name:'Continue to a decision →'}).click();
 await page.getByRole('button',{name:'Side light'}).click();
 await page.getByRole('button',{name:'See the comparison →'}).click();
 await page.locator('#cw-power').focus();
 await page.locator('#cw-power').press('Home');
 await page.locator('#cw-power').press('ArrowRight');
 await page.locator('#cw-softness').focus();
 await page.locator('#cw-softness').press('End');
 assert.equal(await page.locator('#cw-power').inputValue(),'25');
 assert.equal(await page.locator('#cw-softness').inputValue(),'100');
 await page.getByRole('button',{name:'Only the price of the camera'}).click();
 assert.equal(await page.getByRole('button',{name:'Apply this idea →'}).isDisabled(),true);
 await page.getByRole('button',{name:'Light direction, size, distance and strength'}).click();
 assert.equal(await page.getByRole('button',{name:'Apply this idea →'}).isDisabled(),false);
 await page.getByRole('button',{name:'Apply this idea →'}).click();
 await page.locator('#cw-practice').fill('The far side of the face was darker.');
 await page.getByRole('button',{name:'Complete sample lesson →'}).click();
 assert.match(await page.locator('.cw-progress-card strong').innerText(),/1 \/ 33/);
 // The preview should not store the completion in actual Frame One keys.
 const keys=await page.evaluate(()=>Object.keys(localStorage));
 assert.ok(keys.every(x=>!x.startsWith('frameone-cinematic-workbench-demo')),'no demo storage owner');
 await page.getByRole('button',{name:'Create',exact:true}).click();
 await page.getByRole('button',{name:/Reorder three shots/}).click();
 assert.match(await page.locator('.cw-edit-page h1').innerText(),/Why do filmmakers cut/);
 assert.equal(await page.locator('.cw-edit-row').count(),3);
 assert.equal((await page.locator('.cw-edit-row strong').allInnerTexts())[0],'The empty stop');
 await page.getByRole('button',{name:'Move The clock earlier'}).click();
 assert.equal((await page.locator('.cw-edit-row strong').allInnerTexts())[0],'The clock');
 assert.match(await page.locator('.cw-teaching-note').last().innerText(),/clock becomes the first clue/i);
 await page.locator('#cw-hold-clock').focus();
 await page.locator('#cw-hold-clock').press('Home');
 assert.match(await page.getByRole('button',{name:/Play 5s sequence/}).innerText(),/5s/);
 await page.screenshot({path:path.join(shots,'editing-reordered-'+width+'.png'),animations:'disabled'});
 await page.getByRole('button',{name:/Play 5s sequence/}).click();
 await page.waitForTimeout(1300);
 assert.match(await page.locator('.cw-edit-screen-caption').innerText(),/2 \/ 3/);
 await page.getByRole('button',{name:'■ Stop'}).click();
 assert.match(await page.locator('.cw-edit-screen-caption').innerText(),/1 \/ 3/);
 await page.getByRole('button',{name:'Reset sequence'}).click();
 assert.equal((await page.locator('.cw-edit-row strong').allInnerTexts())[0],'The empty stop');
 // Scrollable in-app region must not grow beyond viewport in width.
 const viewport=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
 assert.ok(viewport.scroll<=viewport.client+2,'outer horizontal overflow at '+width+': '+JSON.stringify(viewport));
 assert.deepEqual(errors,[],'no browser page exceptions');
 await context.close();
 console.log('PASS: Frame One React workbench preview '+width+'px, chapters + lighting + editing + navigation + progress + overflow');
}
async function run(){
 await ready();
 const executable=process.env.CHROME_PATH||undefined;
 browser=await chromium.launch(executable?{headless:true,executablePath:executable}:{
  headless:true,channel:process.env.FRAMEONE_BROWSER_CHANNEL==='chrome'?'chrome':undefined
 });
 // The published course must remain default if preview query is absent.
 const normal=await browser.newPage();
 await normal.goto(base,{waitUntil:'domcontentloaded'});
 await normal.locator('[data-v2-default-experience]').waitFor({timeout:25000});
 assert.equal(await normal.locator('[data-cw-gate-b-preview]').count(),0,'normal Home must not be preview');
 await normal.close();
 for(const [w,h] of [[320,740],[390,844],[768,1024]])await testSize(w,h);
}
run().then(()=>console.log('FRAME ONE REACT GATE B BROWSER QA: PASS')).catch(e=>{
 console.error('FRAME ONE REACT GATE B BROWSER QA: FAIL\n'+(e.stack||e));process.exitCode=1;
}).finally(async()=>{try{if(browser)await browser.close()}catch{}server.kill('SIGTERM')});
