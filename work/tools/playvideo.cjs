const {chromium}=require('playwright-core'),{args}=require('./check.cjs'),{pathToFileURL}=require('url'),fs=require('fs'),path=require('path')
;(async()=>{
 let b=await chromium.launch({headless:true,channel:'msedge',args})
 try{
 let p=await b.newPage()
 for(let h of [2160,1080]){
 let file=path.resolve('../outputs/FOURFOLD-'+h+'p60.mp4')
 await p.goto(pathToFileURL(file).href,{waitUntil:'domcontentloaded'})
 await p.waitForFunction(()=>document.querySelector('video')?.readyState>=2)
 let report=await p.evaluate(async h=>{
 let v=document.querySelector('video');v.muted=true;v.playbackRate=1;v.currentTime=h===2160?38.4:0;await v.play()
 let start=performance.now(),o=document.createElement('canvas');o.width=1440;o.height=1620;let d=o.getContext('2d'),n=0,sampled=[],z=0
 while(!v.ended&&performance.now()-start<(h===2160?2600:57000)){
 await new Promise(r=>requestAnimationFrame(r))
 if(h===1080&&v.currentTime>=31.2+n*.47&&n<30){d.drawImage(v,360*(n%4),202*(n>>2),360,202);sampled.push(v.currentTime);n++}
 z++
 }
 let q=v.getVideoPlaybackQuality()
 if(h===1080){v.style.display='none';document.body.append(o);o.style.cssText='display:block;position:fixed;top:0;left:0;z-index:500;width:1152px;height:1296px'}
 return {elapsed:(performance.now()-start)*.001,width:v.videoWidth,height:v.videoHeight,mediaTime:v.currentTime,ended:v.ended,total:q.totalVideoFrames,dropped:q.droppedVideoFrames,sampled,sheet:h===1080}
 },h)
 if(report.sheet){await p.setViewportSize({width:1152,height:1296});await p.screenshot({path:'review/movie-roll.jpg',quality:94})}
 delete report.sheet;console.log(report);fs.writeFileSync('review/play-'+h+'.json',JSON.stringify(report,null,2))
 }
 }finally{await b.close()}
})()