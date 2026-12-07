/* npm install --no-save playwright && npx playwright install chromium
 * node catalog-browser.test.cjs
 * CHROMIUM_PATH and NODE_PATH can target an existing Chromium and Playwright. */
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require('playwright');
const mime = { '.html':'text/html', '.js':'text/javascript', '.mjs':'text/javascript', '.png':'image/png', '.webmanifest':'application/manifest+json' };
const server = http.createServer(async (req,res) => {
  const name = new URL(req.url,'http://127.0.0.1').pathname.slice(1) || 'index.html';
  if(!/^[a-z0-9._-]+$/i.test(name)) { res.writeHead(404).end(); return; }
  try { const body=await fs.readFile(path.join(__dirname,name)); res.writeHead(200,{'content-type':mime[path.extname(name)]||'text/plain'}).end(body); }
  catch { res.writeHead(404).end(); }
});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const base='http://127.0.0.1:'+server.address().port+'/';
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
 try {
 const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 await ctx.route('**/*',route=>route.request().url().startsWith(base) ? route.continue() : route.abort());
 const p=await ctx.newPage(); const errors=[]; p.on('pageerror',e=>errors.push(e.message));
 const click=act=>p.locator('button[data-act="'+act+'"]').click();
 const mode=async()=>assert.equal(await p.getByRole('button',{name:'Beginner',exact:true}).getAttribute('aria-pressed'),'true');
 const stored=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('bgc-v1')).data);
 await p.goto(base);
 await click('game:0');
 await click('learnmode:Learning'); await mode();
 assert.equal(await p.getByRole('img',{name:'Cedar original companion badge'}).count(),1);
 await p.locator('#f0').selectOption('2');
 assert.equal(await p.getByRole('img',{name:'Torrent original companion badge'}).count(),1);
 await click('start');
 await p.getByRole('button',{name:'Already set up? Teach me to play',exact:true}).click();
 await mode();
 assert.equal(await p.getByText('Beginner · Step 1 of 4',{exact:true}).count(),1);
 await click('next');
 assert.equal(await p.getByText(/AP means Action Points/).count(),1);
 const saved=await stored();
 await p.locator('#home').click(); await click('game:0'); await click('details:0'); await click('gameedit:0');
 await p.locator('#myGameEdition').fill('Our base set');
 await p.locator('#myGameSource').fill('javascript:alert(1)');
 await p.locator('#myGameNotes').fill('<b>House rule</b>');
 await click('gameeditsave');
 assert.equal(await p.getByRole('status').textContent(),'Enter a full HTTP(S) rulebook link or leave it blank.');
 await p.locator('#myGameSource').fill('https://example.org/manual');
 await p.locator('#myGamePhoto').setInputFiles(path.join(__dirname,'icon-192.png'));
 await p.getByRole('img',{name:'Your box photo',exact:true}).waitFor();
 await click('gameeditsave');
 assert.equal(await p.getByRole('link',{name:'My rulebook',exact:true}).getAttribute('href'),'https://example.org/manual');
 assert.equal(await p.getByText('<b>House rule</b>',{exact:true}).count(),1);
 assert.deepEqual((await stored()).session,saved.session);
 await p.reload(); await click('game:0'); await click('details:0');
 assert.equal(await p.getByText('Our base set',{exact:false}).count(),1);
 await click('gameedit:0'); await click('gameeditclear'); await click('gameeditcancel');
 assert.ok((await stored()).covers[0]);
 await click('gameedit:0'); await click('gameeditclear'); await click('gameeditsave');
 assert.equal((await stored()).covers[0],undefined);
 await p.locator('#home').click(); await click('intakeadd');
 await p.locator('#intakeName').fill('Example Table Game'); await click('intakesave');
 await click('intakeedit'); await p.locator('#intakeNotes').fill('Personal entry still works'); await click('intakesave');
 assert.equal(await p.getByText('Personal entry still works',{exact:true}).count(),1);
 await p.locator('#home').click(); await click('game:7');
 assert.equal(await p.getByRole('combobox',{name:/Character for player/}).count(),0);
 await click('xstart'); await p.getByRole('button',{name:'Already set up? Teach me to play',exact:true}).click();
 await mode(); assert.equal(await p.getByText(/Beginner · Step 1 of/).count(),1);
 await p.locator('#home').click(); await click('game:15'); await click('refplay:15');
 assert.equal(await p.getByRole('heading',{name:'Start playing at the table',exact:true}).count(),1);
 await mode();
 assert.equal(await p.getByRole('button',{name:'Review setup',exact:true}).count(),1);
 await p.evaluate(()=>navigator.serviceWorker.ready.then(()=>true));
 await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await ctx.setOffline(true);
 await p.reload();
 await p.getByRole('heading',{name:'Game night, made easier.',exact:true}).waitFor();
 await click('game:0'); await click('details:0');
 assert.equal(await p.getByText('Our base set',{exact:false}).count(),1);
 assert.deepEqual(errors,[]);
 console.log('Browser checks passed: Beginner setup bypass and first turns, built-in editor/photo persistence, safe URL/notes, custom entry, character-only selectors, reference guidance.');
 } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>server.close());
