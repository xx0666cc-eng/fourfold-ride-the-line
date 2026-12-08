import {V,pi,T,S,C,sat,lerp,sm,ease,win,mix,add,rot,pol,bez,path,cubic,spline,at,mask,sweep,tube,bar,oval,ball,ring,strip,disc,link,cog,rgb,INK,MET,SEA,HARP,END,ALL,DARK,WHITE,CREAM,GREY,BLACK,RED,ORANGE,GOLD,FRAME,RIM,SPOKE,RUBBER,LEATHER,STEEL,PIN,GLOW,LENS,CORE,THROAT,FIN,HAIR,GLASS,FOAM,PEARL} from './loom.js'
import {crank} from './scoreboard.js'
const ribbon=(p,w,k,n=12)=>sweep(p,u=>w*Math.pow(Math.max(.00002,S(pi*(u*.958+.042))),.68)*(1-.47*u),u=>w*.34*(1-u)+.002,k,n)
const flesh=INK|SEA|END
function lattice(ps,width,depth,n,k,shape=0){
 let N=ps.length
 for(let j=0;j<n;j++){
 let l=path(N-1,(u,i)=>{
 let p=ps[i],a=ps[Math.max(0,i-1)],b=ps[Math.min(i+1,N-1)],ang=j*T/n+u*shape
 let t=Math.atan2(b.y-a.y,b.x-a.x),r=width(u)*C(ang)
 return add(p,-r*S(t),r*C(t),depth(u)*S(ang))
 })
 tube(l,j%4===0?.009:.0058,j%5? k:CREAM,5)
 }
}
function plumage(p){
 let B=p.body,{t,rt}=p
 for(let side of p.wing){
  let {s,feathers,root,wrist,spread}=side
  for(let f of feathers){
   let {i,u,k,start,end,spine}=f,scarlet=i===3&&s>0,width=.149-.057*u+.049*k
   let high=i===3?.147:i*.002
   let layer=(j,d=0)=>add(j,0,d,s*high)
   let line=spine.map(j=>layer(j)),crest=line.map((a,i)=>add(a,0,0,s*(.051*(1-i/24)+.005)))
   if(scarlet){p.red=line;p.redTip=line[24]}
   let shade=scarlet?RED:i<2?GREY:i<8?(i%2?BLACK:DARK):i%2?CREAM:GREY
   if(mask(INK|END)){
    ribbon(line,width,shade)
    tube(crest,u=>.0105*(1-u)+.001,scarlet?ORANGE: i<8?GREY:WHITE,5)
    for(let j=0;j<6;j++){
     let a=.16+j*.109,b=a+.118
     let e=add(at(crest,b),0,-width*.62*(1-b*.5),s*-.007)
     tube([at(crest,a),e],.0036,scarlet?ORANGE:i<8?GREY:WHITE,4)
    }
   }
   if(mask(MET)){
    let fall=p.explode||0
    let slab=line.map((v,j)=>add(v,-.26*fall,.24*fall*(5-i)*.42,s*fall*(.64+u*.87)))
    ribbon(slab,width*.84,scarlet?RED:i%3?WHITE:GREY,8)
    let keel=slab.map((a,j)=>add(a,0,.031*S(j*pi/24),s*(.05*(1-j/24)+.005)))
    tube(keel,.009,scarlet?ORANGE:GOLD,6)
    ball(add(slab[1],0,0,.059*s),.029,PIN)
   }
   if(mask(SEA)){
    let line2=line.map((a,j)=>{let v=j/24;return add(a,0,.043*S(v*5.6-rt*4+u*2)*v*(1-v)*4+(p.ripple?.(i,v)||0),0)})
    ribbon(line2,width*.96,scarlet?RED:GLASS)
    tube(line2.map((a,j)=>add(a,0,.056*S(pi*j/24),.057*s*(1-j/24))),v=>.004+.008*S(v*pi),scarlet?ORANGE:FOAM,5)
   }
   if(mask(HARP)){
    let ring=path(48,v=>{let q=at(line,v);return add(q,0,(p.vibration?.(i,v)||0)*(s<0?.3:1),0)})
    let tone=scarlet?RED:i%3?WHITE:GOLD
    tube(ring,scarlet?.023:.0108,tone,7)
    tube(ring.map((a,j)=>add(a,0,.065*S(pi*j/48),s*.016)),.0047,scarlet?RED:GREY,5)
    ball(ring[0],.028,GOLD);ball(ring[48],.018,scarlet?RED:WHITE)
    if(i===12||i===0)tube(ring.map((a,j)=>add(a,0,(i===0?.078:-.078)*S(pi*j/48),0)),.012,CREAM,6)
   }
  }
  for(let j=0;j<3;j++)for(let i=0;i<8-j;i++){
   let u=i/(7-j),h=j*.158
   let A=add(root,-.117*u-.234*j,.064-.228*u-h,s*(.154+.091*S(pi*u)))
   let F=feathers[Math.round(12*u)]
   let E=add(at(F.spine,.17+.18*(2-j)-u*.13),.085*j,.015-.02*j,s*(.138+.059*j))
   let q=cubic(A,add(mix(A,E,.43),-.05,.11+.093*spread,s*.142),add(mix(A,E,.86),0,-.03,s*.072),E,14)
   if(mask(flesh)){
   ribbon(q,.158-.018*j,(i+j)%4===0?CREAM:j===2?CREAM:WHITE)
   let a=q.map((p,k)=>add(p,0,.002,s*(.047*(1-k/14))))
   tube(a,v=>.007*(1-v)+.001,CREAM,5)
   }
   if(mask(MET)&&j<2){
    let cut=q.slice(4).map((v,k)=>add(v,-.43*(p.explode||0),.149*(p.explode||0)*(3-i),s*(p.explode||0)*1.1))
    ribbon(cut,.127,j?GREY:WHITE,8)
    tube(cut.map((v,k)=>add(v,0,0,.04*s*(1-k/10))),.007,GOLD,5)
   }
   if(mask(HARP)&&j===0)tube(q,.009,i%2?CREAM:GREY,5)
  }
  if(mask(HARP|MET)){
   let a=feathers.map(f=>f.start),b=feathers.map(f=>f.end)
   tube(a,.025,GOLD,8);tube(b,.011,GOLD,6)
   link(root,wrist,.043,STEEL)
  }
  if(mask(MET)){
   let loc=add(root,0,0,s*.305),q=add(wrist,0,0,s*.244)
   link(loc,q,.059,GOLD)
   link(add(loc,-.125,-.124),add(q,-.15,-.106),.027,STEEL)
   disc(q,.111,.171,LEATHER);cog(add(q,0,0,s*.11),12,.099,p.pedal*3)
  }
 }
}
function mechanism(p){
 const b=p.body,X=p.explode||0
 let c=add(b,.44,-.122,.024),q=add(c,-.465,.187),r=add(q,-.391,-.078)
 let a=p.pedal*1.583
 for(let side of [-1,1]){
 let z=side*(.245+X*.45)
 let rim=path(69,u=>add(b,.085+1.159*C(u*T),.008+.611*S(u*T)+.071*C(u*T),z))
 tube(rim,.046,GOLD);tube(rim.map(v=>add(v,0,.058,0)),.013,STEEL)
 for(let j=0;j<7;j++){
 let v=rim[j*9];bar(add(v,0,0,-z),add(v,0,0,z),.021,STEEL,7);ball(v,.045,PIN)
 }
 }
 let A=add(c,0,0,X*.715+1.021),Q=add(q,0,0,-X*.42+1.021),F=add(r,0,0,X*.4+1.021)
 cog(A,24,.301,a,GOLD);cog(Q,16,.20,Math.atan2(.187,-.465)*2.5-a*1.5+pi/16,STEEL);cog(F,16,.20,a*1.5+.23,ORANGE)
 // Slender drive from bottom bracket through eccentric to wing rocker.
 let base=pol(add(crank,0,0,.188),.192,p.pedal)
 let top=pol(add(A,0,0,.087),.186,a)
 link(base,top,.026,STEEL)
 link(top,add(p.wing[1].root,0,0,.26),.038,GOLD)
 for(let pair of [A,Q,F]){bar(add(pair,0,0,-.6-X*.64),add(pair,0,0,.13),.035,STEEL,9);disc(add(pair,0,0,.131),.055,.038,PIN)}
 let spring=path(48,u=>add(q,-.26+.79*u,-.488+.075*S(u*3*pi+a)*(S(pi*u)**2),.41+X*.56))
 tube(spring,.016,ORANGE);ball(spring[0],.032,GOLD);ball(spring[48],.032,GOLD)
}
export function bird(p){
 const b=p.body,N=p.neck,H=p.head,M=p.muzzle,t=p.t,rt=p.rt
 if(mask(flesh)){
 oval(b,1.238,.668,.625,WHITE,.102,46,26)
 oval(add(b,.235,-.033),.962,.604,.602,CREAM,.181,32,20)
 for(let j=0;j<7;j++){
 let s=j/6,r=add(b,-.67,.035,(s-.5)*.7)
 ribbon(cubic(r,add(r,-.82,-.21),add(r,-1.28,.107),add(r,-1.76-.28*S(s*pi),-.096+.12*s),13),.174,j%2?BLACK:GREY)
 }
 }
 if(mask(MET))mechanism(p)
 const width=u=>.183+.231*(1-u)**2+.069*sm((u-.7)*4)
 const depth=u=>width(u)*1.12
 if(mask(HARP)){
 let ps=path(41,u=>add(b,(u-.5)*2.51,.125*(u-.5),0))
 lattice(ps,u=>.667*S(pi*u)**.56,u=>.64*S(pi*u)**.56,21,GREY,.66)
 lattice(N,width,depth,14,CREAM,1.17)
 }
 if(mask(flesh)){
 sweep(N,width,depth,WHITE,27)
 for(let s of [-1,1])for(let j=0;j<7;j++){
 let q=path(19,u=>{let f=.17+u*.762,v=at(N,f),q=at(N,f+.005).sub(v).normalize(),a=1+.247*j+.22*S(f*5)
 return add(v,-q.y*width(f)*C(a),q.x*width(f)*C(a),depth(f)*S(a)*s)})
 tube(q,u=>.001+.0065*S(pi*u),j%3?CREAM:GREY,5)
 }
 }
 if(mask(MET)){
 sweep(N,u=>width(u)*.62,u=>depth(u)*.62,DARK,14)
 for(let i=0;i<15;i++){
 let a=i/15,q=path(5,u=>at(N,Math.min(1,a+u*.062)))
 sweep(q,u=>width(a)*(.89+.092*S(u*pi)),u=>depth(a)*(.89+.092*S(u*pi)),i%3?WHITE:STEEL,13)
 disc(add(q[3],0,0,depth(a)),.032,.023,GOLD,10)
 }
 }
 plumage(p)
 // The skull, crown and gular pouch share the same bill basis, including during the glance.
 if(mask(flesh|MET)){
 oval(H,.406,.323,.305,WHITE,p.angle,36,22)
 oval(M(-.147,-.072),.322,.292,.274,WHITE,p.angle,30,18)
 }
 if(mask(HARP)){
 let points=path(30,u=>M(-.445+u*.86,.025*S(pi*u)))
 lattice(points,u=>.315*S(pi*u)**.55,u=>.307*S(pi*u)**.55,15,CREAM,.4)
 }
 for(let j=0;j<11;j++){
 let u=j/10,r=M(-.139,.205,(u-.5)*.319),q=M(-.58-.193*S(u*pi),.092-.127*u+.027*S(rt*4-u*3),(u-.5)*.263)
 let plume=cubic(r,M(-.374,.355,(u-.5)*.361),M(-.47,.157,(u-.5)*.291),q,11)
 if(mask(flesh|MET))ribbon(plume,.066,j%4?WHITE:CREAM,8)
 if(mask(HARP)&&j%2===0)tube(plume,.009,CREAM,6)
 }
 let stress=.026*S(rt*4.7-.73)+.017*S(p.pedal*2-1.3)+.026*(p.resonance||0)
 let jaw=u=>(.06+.35*(1-u)**.78+stress)*S(pi*u)**.68
 let lower=u=>-.065-jaw(u)-.056*(1-u)
 let upper=u=>.075+.023*S(pi*u)-.053*u
 let gap=(p.gape||0)+.043*win(t,32.13,32.5,32.64,32.9)
 let bill=path(39,u=>M(.15+2.459*u,upper(u)*.43+.04*(1-u)))
 if(mask(flesh|MET)){
 sweep(bill,u=>.019+.079*(1-u)**.67+.021*sm((u-.915)*14),u=>.042+.148*(1-u)**.71,GOLD,20)
 }
 if(mask(flesh)){
 let sack=path(37,u=>M(.115+2.461*u,-.049+lower(u)*.51-gap*(1-u)))
 sweep(sack,u=>.016+jaw(u)*.48+.04*(1-u),u=>.013+.171*S(pi*u)**.5+.071*(1-u),THROAT,25)
 }
 for(let s of [-1,1]){
 let side=path(35,u=>M(.153+2.424*u,-.035-gap*u,s*(.043+.161*(1-u)**.72)))
 let L=path(35,u=>M(.155+2.427*u,lower(u)-gap*u,s*(.016+.093*(1-u))))
 let U=path(35,u=>M(.146+2.462*u,upper(u)+.084*(1-u),s*(.034+.132*(1-u))))
 mask(ALL)
 tube(side,.014,BLACK,7);tube(L,.012,ORANGE,7)
 tube(U,.011,CREAM,7)
 if(mask(INK|SEA|END)){
 for(let j=1;j<=4;j++){
 let q=path(28,u=>M(.185+2.269*u,lower(u)*(.27+j*.116)-gap*u,s*(.033+.19*S(pi*u)**.57+.081*(1-u))*(1-.033*j)))
 tube(q,u=>.001+.005*S(pi*u),j===4?ORANGE:GOLD,5)
 }}
 if(mask(MET|HARP)){
 for(let j=0;j<25;j++){
 let u=(j+.3)/25
 let q=at(L,u),d=at(side,u)
 bar(q,d,.006+j%4*.001,j%4?WHITE:GOLD,5)
 if(j%4===1){ball(q,.018,PIN,7);bar(d,at(U,u),.009,STEEL)}
 }
 tube(L,.019,GOLD);tube(side,.019,STEEL)
 }
 mask(ALL)
 let ep=M(.094,.091,s*.283)
 oval(M(.127,.066,s*.252),.213,.142,.059,ORANGE,p.angle+.113,24,14)
 oval(ep,.109,.109,.039,DARK,0,26,13)
 let iris=M(.094,.091,s*.318)
 disc(iris,.084,.026,LENS,28)
 ring(iris,.086,.008,GOLD,36,6)
 let blink=.984*Math.max(p.freeMode?win(rt%4.41,3.96,4.028,4.059,4.133):0,...[2.34,5.18,11.84,17.51,26.44,31.69,34.52,40.96,43.45,44.47].map(k=>win(t,k-.074,k,k+.012,k+.103)))
 let pupil=M(.117-.055*win(t,.25,.57,1.23,2.13)-.036*p.peck,.084-.029*p.inspect+.014*S(rt*3.47),s*.346)
 oval(pupil,.051,.055,.019,BLACK,0,20,12);ball(add(pupil,.018,.024,.018*s),.016,PEARL,9)
 if(blink>.01)oval(M(.092,.091+(1-blink)*.097,s*.371),.108,.112*blink,.017,CREAM,0,18,8)
 tube(cubic(M(-.02,.186,.284*s),M(.02,.225,.315*s),M(.143,.204,.294*s),M(.224,.17,.255*s),12),u=>.011+.009*S(pi*u),DARK,7)
 oval(M(.413,.079,s*.167),.073,.017,.014,LEATHER,p.angle,14,7)
 if(mask(MET)){
 ring(iris,.114,.017,STEEL,36,6)
 for(let j=0;j<9;j++)bar(pol(iris,.065,j*T/9,.022*s),pol(iris,.094,j*T/9+.4,.022*s),.006,GOLD,5)
 }
 }
 mask(ALL)
 let hook=cubic(M(2.488,.031),M(2.58,.075),M(2.684,.028),M(2.62,-.077),12)
 tube(hook,u=>.055*(1-u)**.38+.005,ORANGE,10)
 ball(M(2.618,-.067),.014,RED)
}