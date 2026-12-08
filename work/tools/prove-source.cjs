const {spawn}=require('child_process'),{chromium}=require('playwright-core'),{args}=require('./check.cjs'),{pathToFileURL}=require('url'),path=require('path'),fs=require('fs'),assert=require('node:assert/strict')
;(async()=>{
 let cwd=path.resolve(process.argv[2]||'project'),host=spawn(process.execPath,['tools/serve.cjs'],{cwd,windowsHide:true,env:{...process.env,PORT:'18074'}})
 host.stderr.on('data',d=>console.log(d.toString()))
 let b
 try{
 await new Promise((r,j)=>{host.stdout.once('data',r);host.on('error',j);host.on('exit',c=>j(Error('serve '+c)))})
 b=await chromium.launch({channel:'msedge',headless:true,args})
 let p=await b.newPage(),errors=[],v=[]
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')console.log(m.text())})
 for(let url of ['http://127.0.0.1:18074/',pathToFileURL(path.join(cwd,'standalone.html')).href,pathToFileURL(path.join(cwd,'index.html')).href]){
 await p.goto(url+'?studio=1')
 await p.waitForFunction(()=>window.paint!==undefined)
 let hash=await p.evaluate(()=>[0,5.75,12.32,18.08,22.52,28.43,33.52,35.86,38.54,43.38].map(t=>{
 let [n,,,e]=paint(t,{},640),c=document.querySelector('canvas'),gl=c.getContext('webgl2')
 let a=new Uint8Array(640*360*4);gl.readPixels(0,0,640,360,gl.RGBA,gl.UNSIGNED_BYTE,a);let h=13;for(let j=0;j<a.length;j+=29)h=(Math.imul(h,31)+a[j])>>>0
 let sample=[];for(let j=0;j<a.length;j+=97)sample.push(a[j]);return [n,e,h,sample]}));v.push(hash)
 }
 for(let [k,version] of v.entries()) {
 let err=0, max=0,count=0,calls=0
 for(let i=0;i<version.length;i++){
 let [n,e,h,a]=version[i],ref=v[0][i];assert(n===ref[0]&&e===0)
 for(let j=0;j<a.length;j++){let d=Math.abs(a[j]-ref[3][j]);err+=d;max=Math.max(max,d);count+=Number(d>0);calls++}
 }
 console.log('10 poses',k,'mean absolute channel error',err/calls,'max',max,'changed',count,'of',calls)
 assert(err/calls<.1)
}
assert.deepEqual(errors,[])
 await p.goto(pathToFileURL(path.join(cwd,'standalone.html')).href);await p.waitForFunction(()=>window.inspectFold?.().rt>2.14);await p.keyboard.press('Space')
 await p.mouse.move(760,580);await p.mouse.down();await p.mouse.move(172,544,{steps:9});await p.mouse.up();await p.waitForTimeout(200)
 await p.keyboard.press('h');await p.mouse.click(320,340);await p.waitForTimeout(100)
 let a=await p.evaluate(()=>inspectFold());assert.equal(a.hidden,false);assert.equal(a.mode,'home');assert(Math.abs(a.cam[0])>3)
 console.log('portable build PASS')
 }finally{if(b)await b.close();host.kill()}
})()