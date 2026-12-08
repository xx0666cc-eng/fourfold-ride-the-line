// Original score, generated per event in display and offline. No sound samples.
import {S,C,T,sat,rand,ease,win} from './loom.js'
import {hits,bellTime,duration} from './scoreboard.js'
import {passage,strike} from './gestures.js'
export const SR=48000
const pitch=m=>440*2**((m-69)/12)
export const motif=[62,69,71,74]
export function score(){
 let A=[],put=(time,midi,voice,power=.6,pan=0,len=1.3)=>A.push({time,midi,voice,power,pan,len})
 // Pickup, four bars in four distinct voices.
 ;[.115,.594,1.071,1.79].forEach((t,i)=>put(t,motif[i],['flute','harp','drop','bell'][i],i===3?.55:.83,-.34+i*.237,2.3))
 put(.433,83,'spring',.25,-.49);put(.93,65,'air',.25,.04,.65)
 for(let i=0;i<8;i++)put(2.16+i*.217,[50,57,62,66,69,66,64,57][i],i%2?'harp':'key',.41,.28*S(i),1.08)
 let harmony=[[38,45,54,61],[35,42,50,57],[31,38,47,54],[33,40,50,56],[38,45,54,59],[35,42,50,57],[31,38,47,57],[33,40,49,56],[35,42,50,57],[31,38,45,54],[38,45,52,57],[33,40,49,59],[35,42,50,57],[31,38,47,54],[33,40,50,59]]
 harmony.forEach((ch,i)=>{
 let t=i*2+.019
 ch.forEach((m,j)=>put(t+.04*j,m+(j>1?12:0),j===0?'bass':'air',j?.29:.55,(j-1.5)*.26,2.43))
 if(i>=2&&i<13)put(t+1.18,ch[1]+12,'bass',.34,.07,.75)
 })
 for(let i=0;i<15;i++){
 let t=i*2
 for(let j=0;j<8;j++){
 let u=t+j*.25
 if(u<.4||u>29.74)continue
 let volume=u<4?.44:u<10?.51:u<16?.91:u<22?.53:.52
 put(u,61,'chain',volume*(j%2?.37:.64),j%2?-.36:.29,.096)
 if(j%4===0||j===5)put(u+.007,34,'kick',volume*(j===5?.29:.62),0,.34)
 if(j%4===2)put(u,79,'tick',volume*.53,.27,.134)
 }
 }
 ;[[4.06,62],[4.53,69],[5.04,71],[5.89,74],[6.83,76],[7.4,74],[7.78,69],[8.5,66],[9.07,64],[9.56,62]].forEach(([t,m],i)=>put(t,m,'flute',i%4===3?.91:.73,-.24,1.245))
 put(4.64,35,'brush',.47,-.22,.92);put(5.187,74,'drop',.44,.28)
 put(5.281,50,'brush',.77,.41,1.47);put(6.23,42,'brush',.55,-.24,1.27)
 for(let i=0;i<13;i++)put(6.57+.092*i,48+(i%3)*7,'tick',.34,.58-i*.06,.097)
 let clockwork=[50,62,69,71,74,71,69,66,47,59,66,69,71,74,78,76,55,62,66,71,69,66,62,57]
 clockwork.forEach((m,i)=>{let t=10+i*.25;put(t,m,i%4?'key':'spring',i%4?.53:.78,.34*S(i*1.32),1.04);put(t+.076,m-12,'tick',.4,-.19,.093)})
 for(let i=0;i<14;i++)put(13.09+i*.096,55+i,'spring',.21,-.64+i*.087,.73)
 for(let i=0;i<3;i++)put(16+i*1.84,38-i*2,'swell',.73,-.24+i*.22,2.6)
 let water=[62,69,71,74,81,76,74,69,66,69,62,59]
 water.forEach((m,i)=>put(16.06+i*.485,m,'drop',.69,.44*S(i*1.71),1.49))
 for(let i=0;i<17;i++)put(19.424+i*.027,72+(i*7)%19,'drop',.15,.28*S(3*i),.64)
 A.push(...passage)
 put(22.407,76,'drop',.43,-.3,.8)
 for(let i=0;i<12;i++)put(22.49+i*.49,[38,50,45,57,35,47,42,54,31,43,38,50][i],'harp',.39,-.31,1.25)
 ;[28.09,28.54,29.01].forEach((t,i)=>put(t,motif[i],'flute',.75,.2,1.51))
 put(29.67,45,'air',.5,.27,1.48);put(30.23,47,'brush',.39,.22,1.08)
 put(31.382,47,'tick',.26,.31,.23)
 put(32.232,81,'spring',.48,.18,1.53);put(32.878,79,'key',.27,.18,.8)
 put(33.09,62,'pull',.56,.22,.96);put(33.61,69,'brush',.4,.32,.87)
 ;[34.48,35.359,36.301].forEach((t,i)=>{put(t,74+i*5,'tick',.65,.18+i*.17,.22);put(t-.62,48+7*i,'pull',.36,-.4+i*.31,.67)})
 put(36.414,86,'spring',.47,.56,1.12)
 hits.forEach((t,i)=>{
 put(t,motif[i],'line',.95,-.32+.32*i,2.62)
 put(t,motif[i]-24,'bass',.55,.04,1.72)
 put(t+.078,motif[i]+12,'drop',.16,.17,1.03)
 })
 put(bellTime,74,'bell',1,0,2.618)
 return A.sort((a,b)=>a.time-b.time)
}
export const events=score()
export function voice(e){
 let {voice:v,midi,power:p,u=.49,damping=2.87}=e
 let length=e.len??(v==='harp'?2.31:1.6)
 let f=pitch(midi),r=rand(6253+Math.floor(midi*888+e.time*6432)),n=Math.ceil(length*SR),a=new Float32Array(n)
 let pink=0,air=0,old=0,lp=0
 for(let i=0;i<n;i++){
 let t=i/SR,u0=t/length,w=T*f*t,y=0,white=r()*2-1
 pink=.952*pink+.048*white;air=.76*air+.24*white
 let attack=Math.min(1,t*388),tail=Math.min(1,(length-t)*18),env=attack*tail
 switch(v){
 case 'flute':{
 let k=w+.11*S(t*31)+.035*S(t*18),b=Math.min(1,t*12)*Math.exp(-1.09*t)*Math.min(1,(length-t)*2.38)
 y=.222*b*(S(k)+.194*S(2*k+.33)+.103*S(3*k)+.041*S(4*k)+air*.26)+.027*air*Math.exp(-7*t);break}
 case 'harp':case 'line':{
 let x=v==='line',z=0
 for(let j=1;j<=8;j++)z+=S(Math.PI*j*u)*S(j*w*(1+.000084*j*j))*Math.exp(-(x?1.65:damping)*(.72+.145*j*j)*t)/(j**1.2)
 y=(x?.37:.29)*z+.042*air*Math.exp(-71*t)
 if(x)y+=.157*S(w*.5+.056*S(14*t))*Math.exp(-1.75*t)+.054*S(w*2.002)*Math.exp(-1.37*t)
 break}
 case 'bell':{
 y=.205*(S(w)*Math.exp(-1.343*t)+.47*S(2.018*w+.3)*Math.exp(-1.55*t)+.31*S(2.676*w)*Math.exp(-2.15*t)+.276*S(4.131*w)*Math.exp(-3.5*t)+.224*S(5.37*w)*Math.exp(-6.51*t)+.222*S(1.005*w)*Math.exp(-1.32*t))+.051*white*Math.exp(-130*t);break}
 case 'key':case 'spring':{
 let k=v==='key'
 y=.182*(S(w+.36*S(w*(k?2.01:3.17))*Math.exp(-22*t))+.56*S(w*(k?2:2.02))*Math.exp(-4.3*t)+.29*S(w*(k?3.01:4.37))*Math.exp(-6*t))*Math.exp(-(k?4.85:3.2)*t)+.047*air*Math.exp(-83*t);break}
 case 'bass':y=.29*(S(w+.11*S(w*2))+.142*S(2*w))*Math.exp(-1.44*t)*Math.min(1,t*20);break
 case 'air':y=.106*(S(w)+.49*S(w*1.004+.37)+.22*S(w*2.005))*S(Math.PI*u0)**1.6;break
 case 'swell':y=(.12*S(w+.22*S(t*4.2))+.135*S(w*.5)+.223*pink)*S(Math.PI*u0)**2;break
 case 'drop':{let k=w+1.7*(1-Math.exp(-44*t))-4.4*(1-Math.exp(-15*t));y=.22*(S(k)+.223*S(2.042*k))*Math.exp(-5.4*t)+.063*S(w*.5)*Math.exp(-2.83*t);break}
 case 'brush':y=.57*(.5*air+.47*pink+.05*white)*S(Math.PI*u0)**1.16*(.75+.19*S(t*44)+.11*S(t*156));break
 case 'tick':y=(.21*white+.32*S(w*2.04)+.25*S(w*3.33))*Math.exp(-57*t);break
 case 'chain':y=(.153*(white-old)+.08*S(w*5.2))*Math.exp(-83*t);break
 case 'kick':y=.37*S(w+13*(1-Math.exp(-33*t)))*Math.exp(-12*t);break
 case 'pull':y=.166*S(w*(.5+t*.26)+.25*S(t*39))*S(Math.PI*u0)**2+.071*air*S(Math.PI*u0);break
 }
 old=white;a[i]=y*p*env
 }
 return a
}
export const taps=[[0,1,0],[.079,.119,-.68],[.132,.084,.63],[.232,.082,-.27],[.355,.041,.67],[.501,.036,-.3],[.657,.023,.4]]
export function mixdown(){
 const n=duration*SR,L=new Float32Array(n),R=new Float32Array(n)
 for(let e of events){
 let a=voice(e)
 for(let [d,v,x] of taps){
 let j=Math.round((e.time+d)*SR),pan=(e.pan||0)*.83+x
 let l=v*C((sat(.5+pan*.5))*Math.PI*.5),r=v*S((sat(.5+pan*.5))*Math.PI*.5)
 for(let i=0;i<a.length&&j<n;i++,j++){L[j]+=a[i]*l;R[j]+=a[i]*r}
 }
 }
 for(let i=0;i<n;i++){let v=.96*Math.min(1,(n-i)/6801);L[i]=v*Math.tanh(1.64*L[i]);R[i]=v*Math.tanh(1.64*R[i])}
 return [L,R]
}