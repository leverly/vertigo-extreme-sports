// d is distance down the line. lane runs from the trough (0) to the lip (1).
// Every barrel has a start, exit and preferred line. Marks are optional carves.
import {clamp,dt,smooth} from '../physics.js'

export const breaks=[
 {id:'jade',country:'大溪地',name:'翡翠浪湾',level:'入门',skyMap:'island',height:10,length:660,
  tubes:[[155,230,.37],[420,515,.42]],marks:[[79,.72],[301,.73],[356,.24],[583,.75],[635,.25]]},
 {id:'ember',country:'夏威夷',name:'熔金海岸',level:'进阶',skyMap:'sunset',height:16,length:980,
  tubes:[[208,310,.47],[495,593,.3],[804,913,.42]],
  marks:[[83,.72],[144,.21],[376,.78],[429,.23],[658,.72],[712,.22],[752,.68],[959,.73]]},
 {id:'tempest',country:'葡萄牙',name:'风暴断崖',level:'专家',skyMap:'cape',height:24,length:1390,
  tubes:[[164,268,.32],[395,546,.46],[730,820,.27],[900,1020,.47],[1167,1340,.36]],
  marks:[[97,.74],[328,.74],[348,.66],[603,.74],[666,.19],[868,.69],[1078,.74],[1124,.21],[1377,.74]]}
].map((site,i)=>({...site,surf:true,rank:i+1,pace:14+3.2*i,margin:.21-.035*i,
 tubeLength:site.tubes.reduce((sum,[a,b])=>sum+b-a,0)}))

export function barrel(site,d){
 let curl=0
 for(const [start,end] of site.tubes){
  if(d<start-41)break
  if(d<end+35)curl=Math.max(curl,smooth(start-41,start+4,d)*smooth(end+35,end-5,d))
 }
 return curl
}
export const faceAngle=u=>1.35*(.76*u+.24*u**5)
export function waveHeight(site,d,t){
 return site.height*(.87+.075*Math.cos(.041*d-.75*t)+.035*Math.sin(.083*d+.85*t)+.02*Math.cos(.15*d-.55*t))
}
export function lineAt(site,tube,d){
 const [start,end,line]=tube
 return line+.033*site.rank*Math.sin(6.28*(d-start)/(end-start))
}
export function target(s){
 const {site,d}=s,tube=site.tubes[s.exit],mark=site.marks[s.mark]
 if(tube&&(!mark||tube[0]<mark[0])){
  return {low:true,lane:lineAt(site,tube,Math.max(tube[0],d)),gap:tube[0]-d,left:tube[1]-d,width:site.margin}
 }
 return mark?{low:false,lane:mark[1],gap:mark[0]-d,width:.17} :null
}
export function surf(site,seed=0){
 return {site,seed,n:0,t:0,d:0,lane:.965,turn:0,steer:0,load:0,tuck:0,v:0,speed:0,peak:0,
  height:waveHeight(site,0,0),mark:0,hits:0,carves:0,exit:0,tubes:0,inside:false,
  highLine:0,tubeTime:0,clean:0,section:0,danger:0,warning:'',wipe:0,reason:'',end:false,won:false,
  note:'',until:0,boost:0}
}
function announce(s,msg){s.note=msg;s.until=s.t+1.3}
export function surfStep(s,axis=0,duck=false){
 if(s.end)return
 const t=s.t=++s.n*dt,{site}=s
 if(s.wipe){
  s.wipe+=dt
  if(s.wipe>=1.45)s.end=true
  return
 }
 // The takeoff pitches down the face. Rail pressure changes heading with
 // inertia. A high trim trades speed for height, unloading the rail recovers it.
 const drop=1-smooth(.7,1.75,t),phase=s.seed*1.77
 s.tuck+=(+duck-s.tuck)*dt*8
 s.steer+=(axis-s.steer)*dt*7.8
 const cross=.029*site.rank*(Math.sin(1.57*t+phase)+.64*Math.sin(3.13*t-phase))
 // Without pumping on the open face, a prolonged tuck slips downhill.
 const slide=.14*s.tuck*smooth(1.5,3,t)*(1-barrel(site,s.d))
 const trim=.26*(.46-s.lane)-.028+cross-slide
 const turn=trim+s.steer*(.52-.19*s.tuck)-drop*.47
 s.turn+=(turn-s.turn)*dt*(4.6-.29*site.rank)
 s.lane=clamp(s.lane+s.turn*dt,0,1)
 s.load+=((axis-s.steer)*.52+Math.abs(s.steer)*.45+drop*.32-s.load)*dt*6
 s.boost=Math.max(0,s.boost-dt)
 const high=!site.classic&&s.tubes&&s.lane>.67&&s.lane<.84&&barrel(site,s.d)<.1
 if(high)s.highLine+=dt
 const speed=site.pace*(1+(high?.14:0)+.13*s.tuck+.13*smooth(0,.78,s.boost)+.08*Math.sin(t*1.46)
   -.20*Math.abs(s.steer)-.13*smooth(.67,.97,s.lane))
 // Approximate work by gravity along the changing face with a terminal speed.
 const slope=.8*s.height*Math.sin(faceAngle(s.lane))*1.35*(.76+1.2*s.lane**4)
 const dv=9.81*(-s.turn*slope)/Math.max(s.v,6)
 s.v=clamp(s.v+dt*((speed-s.v)*(t<1.5?1.5:.72)+dv),0,site.pace*1.5)
 s.speed=s.v*3.6;s.peak=Math.max(s.peak,s.speed)
 const pre=s.d
 s.d=Math.min(site.length,s.d+s.v*dt)
 s.height=waveHeight(site,s.d,t)
 const mark=site.marks[s.mark]
 if(mark&&s.d>=mark[0]){
  const err=Math.abs(s.lane-mark[1])
  s.mark++
  if(err<.17){
   s.hits++;s.carves+=1-.38*smooth(.045,.17,err);s.boost=1.7
   announce(s,err<=.06?'完美切浪  ·  加速':'切浪成功  ·  加速')
  }else announce(s,'错过切浪点')
 }
 const tube=site.tubes[s.exit]
 s.inside=!!tube&&s.d>=tube[0]&&s.d<tube[1]
 s.warning=''
 if(s.lane<.064)s.warning='滑出浪底'
 else if(s.lane>.92&&t>1)s.warning='卷入浪峰'
 else if(tube&&s.d>=tube[0]){
  const at=Math.min(s.d,tube[1])
  if(s.tuck<.64)s.warning='被浪头拍倒'
  else if(Math.abs(s.lane-lineAt(site,tube,at))>site.margin)s.warning='偏离浪管'
  else{
   const covered=at-Math.max(pre,tube[0])
   s.clean+=covered;s.section+=covered
   s.tubeTime+=covered/s.v
  }
 }
 if(tube&&s.d>=tube[1]){
  if(s.section>=(tube[1]-tube[0])*.72){
   s.tubes++;announce(s,s.tubes===1&&!site.classic?'穿管成功 · 上切贴近浪唇可加速':'穿管成功  ·  '+s.tubes+' / '+site.tubes.length)
  }else announce(s,'擦过浪管')
  s.exit++;s.section=0
 }
 const limit=1.8-.28*site.rank
 s.danger=clamp(s.danger+dt*(s.warning?1/limit:-.55))
 if(s.danger>=1){
  s.wipe=dt;s.reason=s.warning
 }else if(s.d>=site.length){
  s.won=s.end=true;s.reason='冲出巨浪'
 }
}
export function surfScore(s){
 const ride=Math.round(300*s.d/s.site.length)
 const line=Math.round(300*s.carves/s.site.marks.length)
 const tube=Math.round(400*clamp(s.clean/s.site.tubeLength))
 const points=ride+line+tube
 return {rules:2,points,line,tube,ride,won:s.won,reason:s.reason,grade:!s.won?'D':points>=920?'S':points>=800?'A':points>=660?'B':'C'}
}
