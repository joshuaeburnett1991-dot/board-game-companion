/* Local only: start Firebase Auth/DB emulators, install npm firebase, esbuild and playwright, then run node shared-room-browser.test.cjs. */
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const http=require('node:http');
const {chromium}=require('playwright');
const {buildSync}=require('esbuild');
const sdk=buildSync({stdin:{contents:`export {initializeApp} from 'firebase/app';export {getAuth,signInAnonymously,connectAuthEmulator} from 'firebase/auth';export {getDatabase,connectDatabaseEmulator,ref,onValue,get,serverTimestamp,set,runTransaction} from 'firebase/database';`,resolveDir:process.cwd()},bundle:true,nodePaths:(process.env.NODE_PATH||'').split(require('node:path').delimiter).filter(Boolean),write:false,format:'esm',platform:'browser'}).outputFiles[0].contents;
const cwd=process.cwd();
const server=http.createServer(async(req,res)=>{
 const clean=new URL(req.url,'http://127.0.0.1').pathname;
 const name=clean==='/'?'shared-room.html':clean.slice(1);
 if(!/^[a-z0-9._-]+$/.test(name))return res.writeHead(404).end();
 try { const body=name==='test-sdk.mjs'?sdk:await fs.readFile(cwd+'/'+name); res.writeHead(200,{'content-type':name.endsWith('.html')?'text/html':'text/javascript'}).end(body); }
 catch {res.writeHead(404).end();}
});
(async()=>{
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const base='http://127.0.0.1:'+server.address().port+'/';
const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try{
 const make=async()=>{
  const ctx=await b.newContext();
  const page=await ctx.newPage();page.setDefaultTimeout(12000);
  page.on('console',m=>{if(m.type()==='error')console.error('BROWSER:',m.text().slice(0,350))});
  page.on('pageerror',e=>console.error('BROWSER:',e.message));
  await page.route('https://www.gstatic.com/firebasejs/**', route=>route.fulfill({status:200,contentType:'text/javascript',
    headers:{'access-control-allow-origin':'*'},body:'export * from '+JSON.stringify(base+'test-sdk.mjs')+';'}));
  return page;
 };
 const host=await make(),guest=await make();
 await host.goto(base+'shared-room.html?game=disney-villainous');
 console.log('host loaded');
 await host.getByText('Connected to local emulators.').waitFor();
 await host.locator('#alias').fill('Sample host'); await host.locator('#seats').selectOption('3');await host.locator('#create').click();
 await host.getByRole('heading',{name:'Disney Villainous'}).waitFor();
 const code=(await host.locator('#code').textContent()).replace(/\s/g,'');
 console.log('host created');
 assert.equal(code.length,16);
 await guest.goto(base+'shared-room.html#room='+code);
 await guest.getByText('Connected to local emulators.').waitFor();
 await guest.locator('#invite').fill(code);
 await guest.locator('#alias').fill('Sample guest');await guest.locator('#join').click();
 await guest.getByText('Waiting for the host to approve your seat.').waitFor();
 await host.getByRole('button',{name:'Approve for seat 2'}).click();
 await guest.getByRole('heading',{name:'Disney Villainous'}).waitFor();
 assert.equal(await guest.locator('#hostControls').isVisible(),false);
 await host.locator('#advance').click();
 await guest.getByText('Sample guest · seat 2').waitFor();
 await guest.reload();
 await guest.getByText('Sample guest · seat 2').waitFor();
 await host.locator('#pause').click();
 await guest.getByText('Paused · Player turn').waitFor();
 host.once('dialog',d=>d.accept());
 await host.locator('#remove').click();
 await guest.getByText(/access is not active|unavailable|closed|expired/).waitFor(); assert.equal(await guest.locator('#lobby').isVisible(), true);
 console.log('Two-browser preview passed: host, join, approval, turn sync, reconnect, pause, close.');
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>server.close());
