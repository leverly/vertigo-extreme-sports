import {team} from '../kit.js'
import {armour,gripGlove} from '../riding.js'
import {reach} from '../reach.js'
import * as T from 'three'
import {wheel} from './wheel.js'
import {wheelbase,riderPose} from './dynamics.js'
import {road,center} from './ride.js'
import {athlete,group,block,oval,rod,mat,tailor} from '../athlete.js'
import {clamp,lerp,smooth} from '../physics.js'

const vec=(...v)=>new T.Vector3(...v)
function add(parent,geo,material,x=0,y=0,z=0){
 const o=new T.Mesh(geo,material)
 o.position.set(x,y,z);parent.add(o);return o
}
function number(){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=256
 const c=canvas.getContext('2d')
 c.fillStyle='#f8f3da';c.beginPath();c.roundRect(2,2,252,252,28);c.fill()
 c.textAlign='center';c.fillStyle='#f05216';c.font='bold 36px sans-serif';c.fillText('VERTIGO',128,49)
 c.fillStyle='#091429';c.font='italic 900 190px sans-serif';c.fillText('05',118,218)
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return new T.MeshStandardMaterial({map,alphaTest:.4})
}
// Sections along the length of the tank, seat, cowling and mudguards.
function shell(p,m,sections){
 const pos=[],idx=[]
 for(const [z,y,w,h] of sections){
  for(let i=0;i<=12;i++){
   const a=i*Math.PI/6,k=pos.length/3
   pos.push(Math.sin(a)*w,y+h*Math.cos(a),z)
   if(i&&k>12)idx.push(k-14,k-13,k,k,k-1,k-14)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals()
 m.side=T.DoubleSide;add(p,geo,m)
}
export function bike(scene,race=number()){
 const root=group(scene),chassis=group(root),fork=group(chassis,0,1,-.445)
 const paint=mat(0xff4606,.14,.32),black=mat(0x11131a),alloy=mat(0xe2e0d3,.73,.26)
 const steel=mat(0x384052,.74,.39),gold=mat(0xf9ad34,.58,.3),ivory=mat(0xfef8ec,.08,.41)
 const palette={paint,black,alloy,steel}
 const rear=wheel(root,.718,false,palette),front=wheel(root,-.726,true,palette)
 const lowers=[],wrists=[]
 shell(chassis,paint,[[-.52,.88,0,0],[-.37,.849,.156,.132],[-.16,.768,.175,.15],[.1,.79,.123,.095],[.62,.90,.093,.034],[.98,.922,.099,.018],[1.02,.92,0,0]])
 shell(chassis,black,[[-.375,.954,0,0],[-.18,.882,.114,.06],[.04,.87,.118,.055],[.37,.918,.146,.044],[.63,.938,.118,.036],[.68,.93,0,0]])
 shell(fork,paint,[[-.67,-.071,0,0],[-.6,-.065,.089,.023],[-.23,-.119,.115,.037],[-.057,-.131,.109,.032],[.085,-.325,.084,.013],[.092,-.33,0,0]])
 oval(chassis,steel,0,.497,.005,.156,.155,.207)
 block(chassis,steel,0,.63,-.175,.25,.22,.17).rotation.x=-.32
 for(let i=0;i<8;i++)block(chassis,alloy,0,.544+i*.022,-.148-i*.009,.271,.009,.186)
 block(chassis,black,0,.72,-.32,.257,.273,.074).rotation.x=-.42
 rod(chassis,alloy,.12,[-.17,.494,.02],[.17,.494,.02])
 for(const side of [-1,1]){
  const x=side*.105
  rod(chassis,paint,.021,[x,.41,.136],[x,.86,.435])
  rod(chassis,alloy,.029,[x,.412,.135],[x,.91,-.377])
  rod(chassis,alloy,.022,[x,.91,-.377],[x,.365,-.198])
  rod(chassis,alloy,.023,[x,.365,-.198],[x,.387,.142])
  rod(chassis,black,.017,[0,.335,.054],[side*.255,.335,.054])
  rod(chassis,steel,.024,[x,.419,.085],[x,.825,-.05])
  const panel=group(chassis,side*.163,.815,.318)
  panel.rotation.set(.12,side*Math.PI/2,0)
  add(panel,new T.PlaneGeometry(.289,.167),race)
  const shroud=group(chassis,side*.125,.805,-.226)
  shroud.rotation.x=-.29
  shell(shroud,paint,[[-.211,.044,0,0],[-.137,.007,.044,.097],[-.076,-.014,.054,.131],[.098,.02,0,0]])
  for(let j=0;j<3;j++)block(shroud,black,.05*side,.046-.041*j,-.062,.01,.013,.096-.012*j).rotation.x=.18
  const leg=side*.092
  const lower=group(fork)
  lowers.push(lower)
  rod(lower,alloy,.024,[leg,-.6465,-.281],[leg,-.175,-.06])
  rod(fork,gold,.034,[leg,-.39,-.162],[leg,.064,.033])
  rod(lower,paint,.034,[leg,-.671,-.283],[leg,-.459,-.20])
  rod(fork,steel,.017,[0,.066,0],[side*.167,.16,.02])
  rod(fork,alloy,.015,[side*.165,.16,.02],[side*.45,.163,.062])
  rod(fork,black,.022,[side*.313,.161,.048],[side*.46,.164,.063])
  oval(fork,paint,side*.37,.169,-.04,.116,.045,.033)
  rod(fork,black,.008,[side*.28,.16,.04],[side*.346,.13,-.041])
 }
 // Shape the air box, clutch cover, skid plate and shock around the swingarm pivot.
 const bronze=mat(0xb57a43,.53,.38)
 shell(chassis,black,[[.03,.62,.116,.089],[.18,.685,.143,.175],[.35,.742,.131,.111],[.56,.855,.09,.043]])
 shell(chassis,steel,[[-.38,.48,.135,.047],[-.27,.394,.155,.072],[.04,.385,.152,.07],[.19,.433,.125,.041]])
 block(chassis,black,0,.57,-.19,.286,.19,.25).rotation.x=-.28
 rod(chassis,alloy,.036,[0,.39,.31],[0,.8,.14])
 const coil=Array.from({length:100},(_,i)=>{
  const u=i/99,a=u*15*Math.PI
  return vec(.056*Math.cos(a),.445+.267*u,.292-.114*u+.056*Math.sin(a))
 })
 add(chassis,new T.TubeGeometry(new T.CatmullRomCurve3(coil),110,.012,6),gold)
 for(const side of [-1,1]){
  const x=side*.164
  rod(chassis,black,.113,[x*.62,.498,-.103],[x,.498,-.103])
  rod(chassis,bronze,.096,[x,.498,-.103],[x*1.085,.498,-.103])
  rod(chassis,steel,.065,[x*1.085,.498,-.103],[x*1.1,.498,-.103])
  for(let i=0;i<6;i++){
   const a=Math.PI*i/3
   oval(chassis,alloy,x*1.095,.498+.082*Math.sin(a),-.103+.082*Math.cos(a),.008,.011,.011)
  }
  rod(chassis,alloy,.023,[x*.81,.84,.39],[x*.86,.454,.12])
  block(chassis,paint,x*.9,.51,-.291,.038,.273,.072).rotation.x=-.39
  for(let j=0;j<4;j++)block(chassis,alloy,x*.88,.58+j*.03,-.197,.022,.012,.138).rotation.x=-.16
  const header=[[-.292,.614],[-.362,.52],[-.317,.423],[-.16,.382],[.134,.422],[.313,.587],[.495,.716]]
  if(side>0)add(chassis,new T.TubeGeometry(new T.CatmullRomCurve3(header.map(([z,y])=>vec(x*1.04,y,z))),32,.025,9),bronze)
  rod(chassis,ivory,.013,[x,.836,.11],[x,.897,.424])
 }
 const swing=group(chassis,0,.45,.106)
 for(const side of [-1,1])rod(swing,alloy,.036,[side*.109,0,0],[side*.094,-.10,.612])
 for(const i of [-1,1])rod(swing,steel,.009,[-.107,i*.036,0],[-.107,-.10+i*.097,.612])
 rod(chassis,steel,.051,[.143,.545,-.12],[.16,.66,.429])
 rod(chassis,alloy,.065,[.16,.66,.42],[.154,.831,.868])
 rod(chassis,black,.045,[.154,.827,.858],[.154,.846,.901])
 rod(fork,black,.095,[0,.05,-.024],[0,.157,.026])
 block(fork,ivory,0,.012,-.092,.246,.227,.038).rotation.x=.28
 add(fork,new T.PlaneGeometry(.21,.203),race,0,.014,-.126).rotation.set(-.27,Math.PI,0)
 for(const side of [-1,1]){
  const cable=new T.CatmullRomCurve3([vec(.305*side,.158,.044),vec(.154*side,.238,-.045),vec(-.084*side,.096,-.07),vec(.06*side,-.216,0)])
  add(fork,new T.TubeGeometry(cable,20,.005,6,false),black)
 }
 const dash=block(fork,steel,0,.165,.106,.173,.074,.055);dash.rotation.x=-.52
 block(fork,paint,0,.18,.134,.132,.04,.008).rotation.x=-.52
 // The rider camera sits behind the physical eye position for a clear
 // view of the cockpit. Use short, bar-mounted sleeves in that view.
 const gloves=group(fork)
 for(const side of [-1,1]){
  const hand=group(gloves,side*.376,.164,.055)
  wrists.push({hand,side})
  oval(hand,black,0,.009,0,.068,.058,.075)
  oval(hand,ivory,0,.045,.018,.064,.028,.056)
  for(let i=0;i<4;i++)oval(hand,black,(i-1.5)*.029,-.012,-.039,.017,.039,.027)
  rod(hand,black,.06,[0,.01,.04],[side*.041,.01,.118])
  rod(hand,paint,.068,[side*.041,.01,.115],[side*.22,.03,.41])
  rod(hand,ivory,.072,[side*.046,.011,.124],[side*.057,.012,.142])
  rod(hand,black,.071,[side*.058,.012,.143],[side*.09,.016,.195])
  for(let i=-1;i<=1;i++)oval(hand,paint,i*.026,.069,.009,.009,.004,.019)
  oval(hand,black,-side*.05,.001,.014,.027,.027,.051)
 }
 const rider=athlete(chassis)
 team(paint);armour(rider,paint)
 const raceGloves=[-1,1].map(side=>gripGlove(fork,side,.38,.162,.052,paint))
 chassis.name="sprung frame";fork.name="steering head"
 const {head,body,arms,legs}=rider
 for(const {side,hand} of arms)hand.name=side>0?'right glove':'left glove'
 for(const {side,boot} of legs)boot.name=side>0?'right boot':'left boot'
 rider.ring.visible=rider.link.visible=false
 shell(head,ivory,[[-.278,.227,0,0],[-.248,.225,.123,.008],[-.117,.202,.147,.011],[.044,.217,0,0]])
 const bib=new T.PlaneGeometry(.266,.261,12,2)
 for(let i=0;i<bib.attributes.position.count;i++){
  const x=bib.attributes.position.getX(i)
  bib.attributes.position.setZ(i,-x*x*2.1)
 }
 bib.computeVertexNormals()
 add(body,bib,race,0,.288,.17)
 for(const {knee,boot,side} of legs){
  oval(knee,black,0,-.047,-.058,.087,.12,.055)
  oval(knee,paint,0,-.041,-.094,.069,.079,.024)
  for(const y of [-.25,-.33])block(knee,paint,.078*side,y,-.025,.012,.031,.046)
  for(const y of [-.24,-.35])rod(knee,black,.012,[side*.067,y,-.046],[side*.044,y,-.075])
  tailor(knee,ivory,[[-.417,.06,.068],[-.378,.066,.073],[-.29,.076,.081],[-.202,.082,.09],[-.16,.077,.087]],0)
  for(const y of [-.244,-.325])tailor(knee,steel,[[y,.081,.09],[y+.015,.081,.09]],0)
  oval(boot,ivory,0,-.034,-.063,.073,.049,.152)
 }
 return (s,first,clock=s.t,motion=true,shutter=1/120)=>{
  const {susp,steer,roll,spin,frontSpin,site,d,x,y,yaw}=s
  // Place the tyre patches on the road at each end of the wheelbase.
  // The chassis can pitch independently while the tyres stay planted.
  const sn=Math.sin(yaw),cs=Math.cos(yaw)
  const contact=l=>road(site,d+l*cs,x+l*sn-center(site,d+l*cs))
  const lead=contact(.726),trail=contact(-.718)
  const clearance=y-road(site,d,s.offset)
  const airborne=s.air?smooth(0,.39,clearance):0
  const pitch=lerp(Math.atan2(lead-trail,wheelbase),s.pitch,airborne)
  root.position.set(x,lerp((lead+trail)*.5,y,airborne)+.003,s.z)
  root.rotation.set(pitch,-yaw,-roll,'YXZ')
  chassis.rotation.x=Math.atan2(s.shockTravel-s.forkTravel,wheelbase)
  chassis.position.y=-susp
  swing.rotation.x=-Math.asin(clamp(s.shockTravel/.612,-1,1))
  fork.rotation.y=-steer*(.18-.09*smooth(4,27,s.v))
  for(const lower of lowers)lower.position.y=s.forkTravel
  front.axle.rotation.y=fork.rotation.y
  front.axle.position.x=-.281*Math.sin(fork.rotation.y)
  front.axle.position.z=-.445-.281*Math.cos(fork.rotation.y)
  rear.rotate(spin,s.rearRate,shutter)
  front.rotate(frontSpin,s.frontRate,shutter)
  const p=riderPose(s,clock,motion)
  rider.root.visible=!first;gloves.visible=first
  for(const hand of raceGloves)hand.visible=!first
  raceGloves[1].rotation.x=p.wrist*.64
  raceGloves[0].rotation.x=-.093*s.brace
  if(first){
   for(const {hand,side} of wrists){
    hand.rotation.x=side>0?p.wrist*.64:-.093*s.brace
    hand.rotation.y=.15*s.shift
   }
   return p
  }
  rider.root.position.set(p.x,p.y,p.z)
  body.rotation.set(-p.lean,p.twist,p.counter,'YXZ')
  head.rotation.set(p.nod,p.look,.16*roll-.06*s.shift)
  for(const {arm,elbow,hand,side} of arms){
   const shoulder=arm.position.clone().applyQuaternion(body.quaternion).add(rider.root.position)
   const grip=vec(.38*side,.162,.052).applyQuaternion(fork.quaternion).add(fork.position)
   reach(arm,elbow,shoulder,grip,vec(1.12*side,p.elbow+side*.24*s.shift,.73),.308,.323,body.quaternion)
   hand.rotation.y=side===1?p.wrist:-.08*s.brace
  }
  for(const {hip,knee,boot,side} of legs){
   const pole=vec(side*p.knees-.18*s.shift,0,-1)
   reach(hip,knee,hip.position.clone().add(rider.root.position),vec(.203*side,.443,.06),pole,.425,.418)
   boot.quaternion.copy(hip.quaternion).multiply(knee.quaternion).invert()
  }
  return p
 }
}
