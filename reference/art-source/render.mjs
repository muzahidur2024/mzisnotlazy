// node render.mjs <en|bn> <outDir> [seconds,for,stills | firstFrame:endFrame] [scene file]
import {spawn} from 'node:child_process';
import {mkdirSync,writeFileSync,rmSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
const [lang='en',out='frames',stills,scene='scene.html']=process.argv.slice(2);
mkdirSync(out,{recursive:true});
const port=10000+process.pid%50000; // unique per process, so parallel renders never share a browser
const prof=path.resolve(out,'../prof-'+lang+port);
const chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--hide-scrollbars',`--remote-debugging-port=${port}`,`--user-data-dir=${prof}`,'about:blank'],{stdio:'ignore'});
let page;for(let i=0;i<60&&!page;i++){await new Promise(r=>setTimeout(r,250));try{page=(await(await fetch(`http://127.0.0.1:${port}/json`)).json()).find(p=>p.type==='page')}catch{}}
const ws=new WebSocket(page.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const wait=new Map();ws.onmessage=e=>{const m=JSON.parse(e.data);if(wait.has(m.id)){wait.get(m.id)(m);wait.delete(m.id)}};
const cmd=(method,params={})=>new Promise(r=>{wait.set(++id,r);ws.send(JSON.stringify({id,method,params}))});
const ev=async x=>{const r=(await cmd('Runtime.evaluate',{expression:x,awaitPromise:true,returnByValue:true})).result;if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails.exception?.description));return r.result.value};
await cmd('Emulation.setDeviceMetricsOverride',{width:360,height:640,deviceScaleFactor:3,mobile:false});
await cmd('Page.enable');
await cmd('Page.navigate',{url:pathToFileURL(path.join(import.meta.dirname,scene)).href+`?render&lang=${lang}`});
for(let i=0;i<120;i++){await new Promise(r=>setTimeout(r,250));if(await ev('!!window.ready').catch(()=>false))break}
try{
  console.log('font loaded:',await ev('window.ready'));
  const [a,b]=stills?.includes(':')?stills.split(':').map(Number):[0,144];
  const times=stills&&!stills.includes(':')?stills.split(',').map(Number):Array.from({length:b-a},(_,i)=>(a+i)/(+process.env.FPS||12));
  for(let i=0;i<times.length;i++){
    await ev(`seek(${times[i]});new Promise(r=>requestAnimationFrame(()=>r(1)))`);
    let s;for(let n=0;n<5&&!s?.result?.data;n++)s=await cmd('Page.captureScreenshot',{format:'png'});if(!s.result?.data)throw Error('no screenshot '+JSON.stringify(s.error));
    writeFileSync(path.join(out,String(a+i).padStart(4,'0')+'.png'),Buffer.from(s.result.data,'base64'));
  }
  console.log('frames',times.length);
}finally{ws.close();const gone=new Promise(r=>chrome.once('exit',r));chrome.kill();await gone;try{rmSync(prof,{recursive:true,force:true,maxRetries:10,retryDelay:200})}catch{}} // no leftover browser profiles
