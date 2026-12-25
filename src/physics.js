// Units: metres, seconds, radians. Origin at deck lip, Y up, -Z down canyon.
// A game model, not an equipment or human safety simulator.
export const sites = [
 {id:'ridge',name:'内维斯峡谷',country:'新西兰',title:'NEVIS GORGE',height:134,wind:4.2,level:'进阶',rank:2,target:.77,margin:.1,period:1.23,seed:53,k:4.32},
 {id:'falls',name:'云瀑峡湾',country:'挪威',title:'MIST FJORD',height:88,wind:-2.6,level:'入门',rank:1,target:.68,margin:.14,period:1.45,seed:78,k:5.0},
 {id:'red',name:'赤岩峡谷',country:'美国',title:'RED CANYON',height:216,wind:-7.8,level:'专家',rank:3,target:.85,margin:.065,period:1.02,seed:107,k:3.7}
]
export const dt=1/120, clamp=(a,l=0,h=1)=>Math.min(h,Math.max(l,a))
export const lerp=(a,b,t)=>a+(b-a)*t
export function smooth(a,b,t){let u=clamp((t-a)/(b-a)); return u*u*(3-2*u)}
export const powerAt=(site,t)=>1-Math.abs(t/site.period%2-1)
const G=9.81,tau=2*Math.PI
export function jump(site,power,seed=0){
 const delta=power-site.target
 return {site,seed,power,accuracy:clamp(1-Math.max(0,Math.abs(delta)-site.margin)*1.75),
   n:0,t:0,x:0,y:.96,z:.16,vx:0,vy:.45+power*1.62,vz:-1.75-power*2.75,
   roll:0,rate:delta*.43,turn:0,spin:0,tuck:0,flip:0,locked:false,
   length:site.height*.49,stretch:0,speed:0,load:0,peakG:0,peakV:0,
   height:site.height,low:site.height,firstPull:0,firstBottom:0,bounces:0,
   turnError:0,turnQuality:0,balance:0,stable:0,end:false}
}
export function advance(s,steer=0,tuck=false){
 if(s.end) return
 const {site,length}=s, h=site.height
 const t=s.t=++s.n*dt, phase=s.seed*.618
 const gust=site.wind*(.75+.52*Math.sin(t*1.92+phase)+.45*Math.cos(t*3.46-phase))
 s.gustNow=gust;s.driftX=(s.driftX??0)+gust*dt
 const dist=Math.hypot(s.x,s.y,s.z), ext=Math.max(0,dist-length)
 const radial=(s.x*s.vx+s.y*s.vy+s.z*s.vz)/dist
 if(ext>0&&!s.firstPull){
   s.firstPull=t;s.pullTurns=s.turn/tau;s.pullTuck=s.tuck
   s.flip=Math.round(s.turn/tau)
   s.turnError=Math.abs(s.turn/tau-s.flip)
   s.turnQuality=s.flip>0?clamp(1-s.turnError*2.55-s.tuck*.52):0
   s.locked=true
 }
 // Controlled rotation: a tuck increases rotation, extending brakes it.
 if(!s.locked&&!tuck&&s.wasTucked)s.releaseAt=t
 s.wasTucked=tuck
 s.tuck+=((tuck&&!s.locked?1:0)-s.tuck)*dt*11
 if(!s.locked) {
   s.spin+=(s.tuck*5.7-s.spin)*dt*8
   s.turn+=s.spin*dt
 }else{
   s.spin+=((tau*s.flip-s.turn)*24-9*s.spin)*dt
   s.turn+=s.spin*dt
 }
 const cross=clamp(steer,-1,1)
 s.rate+=dt*(cross*3.3+gust*.24+Math.sin(t*5+phase)*.24-(2.15+2*s.tuck)*s.roll-2.4*s.rate)
 s.roll=clamp(s.roll+s.rate*dt,-1.16,1.16)
 if(Math.abs(s.roll)>=1.16) s.rate*=.3
 s.stable+=dt*Math.exp(-Math.pow(s.roll/.34,2))
 s.balance=s.stable/t
 // Tension only when stretched. Damping fades in at engagement. No compression.
 const k=site.k*G/h
 const tension=ext===0?0:Math.max(0,k*ext*(1+.36*ext/length)+.29*Math.sqrt(k)*radial*smooth(0,length*.25,ext))
 const drag=.0043*(1-.43*s.tuck-.17*Math.abs(s.roll))
 const rx=s.vx-gust, c=drag*Math.hypot(rx,s.vy,s.vz)
 const ax=-rx*c-tension*s.x/dist+s.roll*Math.min(1.7,Math.abs(s.vy)*.06)
 const ay=-c*s.vy-tension*s.y/dist
 const az=-c*s.vz-tension*s.z/dist
 const oldVy=s.vy
 s.vx+=dt*ax; s.vy+=dt*(ay-G); s.vz+=dt*az
 s.x+=s.vx*dt; s.y+=s.vy*dt; s.z+=s.vz*dt
 s.stretch=ext/length; s.speed=Math.hypot(s.vx,s.vy,s.vz)*3.6
 s.load=Math.hypot(ax,ay,az)/G; s.height=h+s.y-.96
 s.peakG=Math.max(s.peakG,s.load); s.peakV=Math.max(s.peakV,s.speed); s.low=Math.min(s.low,s.height)
 if(oldVy<0&&s.vy>=0){
   s.bounces++
   if(!s.firstBottom)s.firstBottom=t;else s.second=t
 }
 s.end=(s.second>0&&t-s.second>1.25)||t>32
}
export function score(s){
 const launch=Math.round(300*s.accuracy),balance=Math.round(450*s.balance)
 const form=s.flip?Math.round((200+50*clamp(s.flip-1))*s.turnQuality):Math.round(135*clamp(1-s.turnError*2))
 const points=launch+balance+form
 return {launch,balance,form,points,grade:points>=900?'S':points>=750?'A':points>=570?'B':points>=400?'C':'D'}
}
export function reference(site){const s=jump(site,site.target);while(!s.firstPull&&!s.end)advance(s);return s.firstPull}
// Shared by the scene mesh and clearance probes. Allow extra drift in strong wind.
export function halfWidth(site,z){
 return 18+site.height*.04+3*Math.sin(z*.068)+6*Math.cos(z*.026)+2*Math.cos(z*.139)
    +(site.id==="red"?34:site.id==="ridge"?10:0)*(1-smooth(48,170,Math.abs(z)))
}
