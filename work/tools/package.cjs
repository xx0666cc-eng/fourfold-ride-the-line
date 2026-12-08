const fs=require('fs'),path=require('path'),es=require('esbuild'),prettier=require('prettier'),root='project'
const write=(p,s)=>{const dest=path.join(root,p);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,s)}
const rd=p=>fs.readFileSync(p,'utf8')
async function main(){
 for(let p of ['src','tools','vendor','review'])fs.mkdirSync(root+'/'+p,{recursive:true})
 let license=rd('node_modules/three/LICENSE')
 let lib=es.buildSync({stdin:{contents:"export {Vector3,Matrix4,OrthographicCamera} from 'three'",resolveDir:process.cwd()},bundle:true,write:false,format:'esm',treeShaking:true})
 write('vendor/three-math.js','/*!\n'+license+'\n*/\n'+lib.outputFiles[0].text)
 write('vendor/THREE-LICENSE.txt',license)
 for(let file of [...fs.readdirSync('src').map(n=>'src/'+n),'build.cjs','tools/check.cjs','tools/export.cjs','tools/music.cjs','tools/walk.cjs','tools/measure.cjs','tools/rehearse.cjs','tools/serve.cjs','tools/verify.cjs']){
 let src=rd(file)
 write(file,await prettier.format(src,{parser:'babel',semi:false,printWidth:108,singleQuote:true}))
 }
 let dev=rd('index.html').replace('<script src="fourfold.js"></script>','<script type="importmap">{"imports":{"three":"./vendor/three-math.js"}}</script><script type="module" src="./src/entry.js"></script>')
 write('source.html',dev);write('index.html',rd('index.html'))
 for(let file of ['standalone.html','fourfold.js','events.json'])write(file,rd(file))
 let lock=JSON.parse(rd('package-lock.json')),deps=['three','esbuild','playwright-core'],pack={name:'fourfold-ride-the-line',version:'1.0.0',private:true,scripts:{start:'node tools/serve.cjs',build:'node build.cjs',score:'node tools/music.cjs',export:'node tools/export.cjs',check:'node tools/measure.cjs',walk:'node tools/walk.cjs',review:'node tools/rehearse.cjs'},dependencies:{}}
 for(let key of deps)pack.dependencies[key]=lock.packages['node_modules/'+key].version
 lock.name=pack.name;lock.version=pack.version
 lock.packages['']={name:pack.name,version:pack.version,dependencies:pack.dependencies}
 for(let k in lock.packages)if(k&&!deps.some(n=>k==='node_modules/'+n)&&!k.startsWith('node_modules/@esbuild/'))delete lock.packages[k]
 write('package.json',JSON.stringify(pack,null,2));write('package-lock.json',JSON.stringify(lock,null,2))
 for(let n of ['geometry.json','walk.json','rehearsal.json','media-check.json','play-1080.json','play-2160-full.json'])if(fs.existsSync('review/'+n))write('review/'+n,rd('review/'+n))
 for(let p of ['README.txt','DIRECTOR.txt'])if(fs.existsSync(p))write(p,rd(p))
 console.log('Source ready')
}
main().catch(e=>{console.error(e);process.exitCode=1})