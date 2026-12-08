import {V,pi,T,S,C,sat,lerp,sm,ease,win,mix,add,rot,pol,bez,path,cubic,spline,at,mask,sweep,tube,bar,oval,ball,ring,strip,disc,link,cog,rgb,INK,MET,SEA,HARP,END,ALL,DARK,WHITE,CREAM,GREY,BLACK,RED,ORANGE,GOLD,FRAME,RIM,SPOKE,RUBBER,LEATHER,STEEL,PIN,GLOW,LENS,CORE,THROAT,FIN,HAIR,GLASS,FOAM,PEARL} from './loom.js'
import {R,L,bell,crank,bellTime} from './scoreboard.js'
export function bicycle(p){
 const {wheel,pedal,t,rt}=p
 for(let s of [-1,1]){
 let h=V(L*s,R)
 mask(ALL)
 ring(h,.768,.052,RUBBER,110,12)
 if(mask(END))ring(add(h,0,0,.029),.807,.0068,GOLD,118,6)
 mask(ALL)
 ring(h,.747,.021,CREAM,100,7)
 ring(h,.711,.024,RIM,104,8);ring(h,.688,.007,GOLD,94,6)
 for(let i=0;i<28;i++){
   let a=i*T/28+wheel,q=(i%2?1:-1)
   let pin=pol(h,.074,a+q*.54,.078*q),tip=pol(h,.703,a)
   bar(pin,tip,.0055,SPOKE,5);bar(mix(pin,tip,.934),tip,.009,RIM,5)
   if(i%7===2)bar(pol(h,.738,a,.032),pol(h,.781,a,.032),.012,RED,6)
 }
 disc(h,.07,.26,STEEL)
 for(let q of [-1,1]){disc(add(h,0,0,.08*q),.097,.023,GOLD);disc(add(h,0,0,.155*q),.045,.045,PIN,8)}
 if(mask(SEA)){
 for(let i=0;i<5;i++){
  let a=i*T/5+wheel*1.24
  tube(path(27,u=>pol(h,.78+.025*S(u*6+i),a+.91*u,.045)),u=>.003+.012*S(pi*u),FOAM,5)
  for(let j=0;j<4;j++)ball(pol(h,.766+.055*S(9*i+j),a+j*.14,.056),.01+j*.002,PEARL,7)
 }}
 if(mask(HARP|END)){
 for(let i=0;i<7;i++){
 let a=i*T/7+wheel
 let d=Math.abs(Math.atan2(S(a-pi/2),C(a-pi/2)))
 if(d<.81){let v=pol(h,.69,a,.02);bar(h,v,.009,GLOW);ball(v,.024,GOLD)}
 }}
 mask(ALL)
 let a=s===1?1.46:.15,b=s===1?2.83:3.31
 ring(h,.883,.028,FRAME,52,8,a,b);ring(add(h,0,0,.025),.879,.007,GOLD,48,5,a,b)
 for(let q of [-1,1])bar(add(h,0,0,q*.118),pol(h,.88,s===1?2.64:2.947,q*.042),.011,STEEL)
 }
 mask(ALL)
 let seat=V(-.51,1.67),front=V(1.134,1.727),joint=V(1.245,1.415),rear=V(-L,R)
 function pipe(a,b,r=.044,k=FRAME){
   bar(a,b,r,k,14)
   for(let t of [.035,.965])bar(mix(a,b,t-.013),mix(a,b,t+.013),r+.005,GOLD,12)
 }
 pipe(crank,seat,.056);pipe(crank,joint,.059);pipe(seat,front,.043)
 pipe(front,joint,.076)
 pipe(joint,V(1.09,1.87),.032,STEEL)
 for(let s of [-1,1]){
 let h=add(rear,0,0,s*.125)
 pipe(h,add(seat,0,0,s*.047),.031);pipe(h,add(crank,0,0,s*.102),.034)
 let q=add(joint,0,0,s*.083)
 tube(cubic(q,add(q,.11,-.36),V(1.402,.866,.12*s),V(L,R,.132*s)),u=>.043-.014*u,FRAME,10)
 ball(q,.052,GOLD)
 }
 pipe(seat,V(-.583,1.846),.039,STEEL)
 oval(V(-.536,1.838),.353,.074,.203,LEATHER,.014,26,12)
 oval(V(-.541,1.802),.326,.035,.184,GOLD,0,22,10)
 let handle=V(1.361,1.941,0)
 tube(spline([V(1.10,1.793),V(1.088,1.923),V(1.232,1.984),handle],13),.031,STEEL,9)
 for(let s of [-1,1]){
  let q=V(1.127,1.942,.387*s)
  tube(spline([handle,add(handle,.061,.033,.18*s),V(1.35,1.962,.34*s),q],18),.03,STEEL,10)
  bar(q,add(q,-.21,-.043),.044,LEATHER,12);ball(add(q,-.21,-.043),.044,GOLD)
  tube(cubic(add(q,-.077,-.025),V(.813,1.601,.21*s),V(1.26,1.76,.166*s),V(1.277,1.35,.085*s)),.009,DARK,6)
 }
 let amp=t>bellTime?Math.exp(-(t-bellTime)*5)*.029*S((t-bellTime)*90):0
 bar(add(bell,0,-.15),bell,.021,STEEL)
 oval(add(bell,amp,-.012),.111,.078,.111,GOLD,0,22,12)
 oval(add(bell,amp,-.054),.122,.024,.122,DARK)
 ball(add(bell,amp,.072),.022,RED)
 bar(add(bell,-.068,-.055),add(bell,-.135,.031),.014,STEEL);ball(add(bell,-.135,.031),.022,PIN)
 disc(crank,.103,.32,GOLD)
 const a=add(crank,0,0,.153),b=add(rear,0,0,.153)
 cog(a,38,.305,pedal,GOLD);cog(b,20,.305/1.9,pedal*1.9,STEEL)
 for(let s of [-1,1]){
 let A=add(a,-.03,.308*s),B=add(b,-.017,.161*s);bar(A,B,.016,DARK,6)
 for(let j=0;j<31;j++){
  let u=(j+((pedal*.305/(a.x-b.x)*31*s)%1+1))%31/31
  let o=mix(A,B,u),v=mix(A,B,u+.019)
  bar(o,v,.015,STEEL,6);disc(add(o,0,0,.011),.009,.021,GOLD,6)
 }
 }
 for(let {s,target:q} of p.feet){
 let h=add(crank,0,0,.196*s),z=add(q,0,0,-s*.05)
 link(h,z,.031,STEEL)
 bar(add(q,0,0,-s*.07),add(q,0,0,.105*s),.023,GOLD)
 oval(q,.137,.029,.111,LEATHER,0,12,6)
 for(let i=-1;i<=1;i++)bar(add(q,i*.09,-.02,-.09),add(q,i*.09,-.02,.09),.009,STEEL)
 }
}
export function feet(p){
 for(let {H,knee:k,ankle:a,target:q,s} of p.feet){
 mask(ALL)
 sweep([H,mix(H,k,.25),mix(H,k,.67),k],u=>.061+.112*(1-u),u=>.06+.047*(1-u),GREY,14)
 ball(k,.077,ORANGE)
 tube(spline([k,mix(k,a,.2),mix(k,a,.82),a],9),u=>.034+.025*Math.pow(Math.abs(u-.5)*2,3),ORANGE,10)
 for(let j=0;j<6;j++){
 let u=.625+j*.056;bar(mix(k,a,u),mix(k,a,u+.01),.043,GOLD,8)
 }
 ball(a,.058,ORANGE)
 let tips=path(8,(u,i)=>add(q,.189+.062*S(pi*u)+.018*C(pi*i),.036+.014*S(pi*u),.137*(u*2-1)))
 strip(tips,tips.map(()=>a),ORANGE)
 for(let j of [0,2,4,6,8])tube(cubic(a,add(a,.122,-.01),add(tips[j],-.052,.024),tips[j],8),u=>.034-.023*u,ORANGE,8)
 oval(add(q,0,.048),.142,.031,.094,ORANGE,0,14,6)
 if(mask(MET)){
 link(add(H,0,0,.066*s),add(k,0,0,.066*s),.044,GOLD)
 link(add(k,0,0,.066*s),add(a,0,0,.066*s),.025,STEEL)
 }
 }
}