import {team,textile} from '../kit.js'
import {armour,gripGlove,marinePose} from '../riding.js'
import * as T from 'three'
import {athlete,group,block,oval,rod,mat,tailor} from '../athlete.js'
import {reach} from '../reach.js'
import {smooth} from '../physics.js'

const vec=(...p)=>new T.Vector3(...p)
function mesh(root,geo,m,x=0,y=0,z=0){
 const o=new T.Mesh(geo,m)
 root.add(o);o.position.set(x,y,z)
 return o
}
// Stack transverse sections along the keel. Separate faces preserve the
// hard chine and bumper, with continuous normals inside each paint panel.
function panels(root,sections,profile,paints){
 for(let i=1;i<profile.length;i++){
  const pos=[],idx=[]
  for(const [z,w,y,h] of sections){
   for(const [u,v] of [profile[i-1],profile[i]])pos.push(u*w,y+v*h,z)
   const k=pos.length/3-1
   if(k>1)idx.push(k-3,k-2,k,k-3,k,k-1)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals()
  const material=paints[i-1];material.side=T.DoubleSide
  mesh(root,geo,material)
 }
}
function badge(root,blue,paint){
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=384
 const ctx=canvas.getContext('2d')
 ctx.fillStyle='#081728';ctx.beginPath();ctx.roundRect(0,0,512,384,32);ctx.fill()
 ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font='italic 900 293px sans-serif'
 ctx.fillText(blue?'12':'07',244,270)
 ctx.fillStyle='#f9f3de';ctx.font='italic 900 70px sans-serif';ctx.fillText('VERTIGO',253,350)
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const geo=new T.PlaneGeometry(.266,.2,16,2)
 for(let i=0;i<geo.attributes.position.count;i++){
  const x=geo.attributes.position.getX(i)
  geo.attributes.position.setZ(i,-1.88*x*x)
 }
 geo.computeVertexNormals()
 mesh(root,geo,new T.MeshStandardMaterial({map,alphaTest:.4}),0,.307,.182)
 block(root,paint,0,.431,.138,.14,.013,.013)
}
export function craft(scene,blue=false){
 const frame=group(scene),hull=group(frame,0,-.63,0)
 const paint=mat(blue?0x008aff:0xff4b04,.09,.23),graphite=mat(0x142034,.23,.26),black=mat(0x0d1119)
 const white=mat(0xfff6e4,.15,.33),silver=mat(0xb3c1cc,.56,.27),accent=mat(blue?0x62f4ff:0xff9a18)
 const lower=[[-1.57,.012,.62,.02],[-1.44,.27,.36,.28],[-1.17,.43,.102,.47],[-.77,.529,-.076,.53],[-.23,.55,-.18,.47],[.45,.528,-.19,.41],[1.09,.49,-.161,.39],[1.37,.439,-.1,.31],[1.39,0,.06,0]]
 for(const k of [-1,1]){
  panels(hull,lower,[[0,0],[.67,.21],[.86,.25],[.975,.62],[1,.74],[1,.83],[.95,.98],[0,1]].map(([x,y])=>[k*x,y]),
   [graphite,black,graphite,black,accent,white,paint])
  panels(hull,[[-1.54,0,.627,0],[-1.36,.293,.6,.08],[-1.08,.402,.46,.32],[-.8,.399,.33,.54],[-.53,.318,.258,.49],[-.28,.206,.22,.4],[.29,.187,.184,.391],[.836,.184,.19,.47],[1.083,.183,.19,.246],[1.19,0,.19,0]],
   [[k,0],[k,.49],[k*.86,.72],[k*.58,.965],[0,1]],[white,paint,paint,graphite])
  const rail=group(hull,k*.39,.24,.46);rail.rotation.y=-k*.047
  block(rail,black,0,0,0,.205,.035,1.465)
  // Taper the rub strip and footwell into the bow rather than ending
  // with a blunt vertical edge. The two contact rails follow the hull.
  panels(rail,[[-.845,.06,.011,0],[-.635,.125,0,.105],[.51,.116,-.045,.115],[.772,.079,0,.015]],
    [[k*.64,0],[k,0],[k,1],[k*.64,1]],[black,paint,graphite])
  for(let i=0;i<4;i++)block(rail,i===0?white:graphite,k*.12,.014,.446+i*.049,.008,.093,.023).rotation.x=-.36
  rod(hull,graphite,.027,[k*.39,-.04,.98],[k*.452,.005,.05])
  rod(hull,graphite,.019,[k*.227,-.14,.96],[k*.229,-.078,-.53])
  rod(hull,black,.012,[k*.205,.593,.837],[k*.164,.477,1.041])
  for(let j=0;j<7;j++)block(rail,graphite,0,.022,.19+.075*j,.162,.012,.022)
  for(let i=0;i<3;i++)block(hull,black,.394*k,.56-i*.018,-.89+i*.067,.026,.129,.037).rotation.x=-.55
  rod(hull,silver,.019,[k*.21,.421,.89],[k*.287,.34,1.189])
  rod(hull,black,.025,[k*.287,.34,1.189],[k*.08,.342,1.23])
  oval(hull,white,k*.292,.635,-1.17,.1,.035,.129).rotation.x=-.21
 }
 block(hull,black,0,.221,1.21,.765,.066,.31)
 for(let i=0;i<5;i++)block(hull,graphite,0,.256,1.12+i*.05,.699,.012,.019)
 const seat=group(hull,0,0,0);seat.rotation.x=Math.PI/2
 tailor(seat,black,[[-.435,.01,.01,-.61],[-.25,.157,.087,-.611],[.24,.183,.088,-.594],[.64,.204,.113,-.652],[.91,.182,.103,-.656],[1.03,0,0,-.63]],0)
 for(const [r,z,m] of [[.129,1.357,silver],[.105,1.401,black],[.081,1.409,graphite]]){
  mesh(hull,new T.CylinderGeometry(r,r,.089,24),m,0,.037,z).rotation.x=Math.PI/2
 }
 const bars=group(hull,0,.99,-.336)
 rod(hull,graphite,.092,[0,.48,-.64],[0,1,-.345])
 rod(bars,silver,.026,[-.35,0,0],[.35,0,0])
 const dash=block(bars,graphite,0,.015,.008,.277,.13,.156);dash.rotation.x=-.55
 const glass=block(bars,black,0,.048,.085,.227,.091,.018);glass.rotation.x=-.55
 for(let i=0;i<6;i++)block(bars,i===5?white:paint,(i-2.5)*.03,.051,.098,.024,.025,.012).rotation.x=-.55
 for(const k of [-1,1]){
  rod(bars,black,.032,[.25*k,0,0],[.428*k,0,.031])
  block(bars,paint,k*.269,.012,.033,.043,.048,.063)
  rod(bars,silver,.01,[.285*k,0,-.062],[.405*k,-.026,-.05])
 }
 const rider=athlete(hull,false),{head,arms,body,legs}=rider
 rider.ring.visible=rider.link.visible=false
 rider.root.traverse(o=>{
  if(o.material?.color.getHex()===0xff580d)o.material.color.setHex(0x1a2835)
  if(o.material?.color.getHex()===0xfff8e8){
   o.material.color.copy(paint.color)
   if(!blue)team(o.material)
  }
 })
 const vest=paint.clone()
 textile(vest)
 if(!blue){team(paint);team(vest)}
 armour(rider,paint)
 const gloves=[-1,1].map(side=>gripGlove(bars,side,.353,.012,.024,paint))
 for(const side of [-1,1]){
  rod(body,black,.022,[side*.141,.207,.116],[side*.169,.425,.111])
  rod(body,white,.013,[side*.158,.328,.141],[side*.164,.393,.131])
 }
 tailor(body,vest,[[.021,.165,.13],[.083,.194,.152],[.161,.19,.15],[.33,.236,.175],[.407,.231,.166],[.478,.188,.13],[.501,.09,.092]],.002)
 for(const y of [.092,.193]){
  const w=y<.18?.201:.209
  tailor(body,black,[[y-.022,w,.162],[y+.019,w,.165]],0)
  block(body,silver,.107,y,.143,.05,.031,.013)
 }
 badge(body,blue,paint)
 function pose(s,t,first,motion=true){
  const lean=s.steer,speed=smooth(0,27,s.v)
  frame.position.set(s.x,s.y+.63-(1-speed)*.127-.064*s.impact,-s.d)
  frame.rotation.set(s.pitch,-s.yaw,s.roll,'YXZ')
  bars.rotation.y=-lean*.22
  const p=marinePose(s,t,motion)
  rider.root.position.set(p.x,p.y,p.z)
  body.rotation.set(-p.pitch,p.yaw,p.bank,'YXZ')
  head.rotation.set(p.pitch+p.nod,p.gaze,-.38*s.roll)
  gloves[1].rotation.x=-.26*Math.max(0,s.grip||0)
  gloves[0].rotation.x=.16*Math.min(0,s.grip||0)
  for(const o of body.children)o.visible=!first||arms.some(a=>a.arm===o)
  for(const {arm,elbow,hand,side} of arms){
   const shoulder=arm.position.clone().applyQuaternion(body.quaternion).add(rider.root.position)
   const grip=vec(.353*side,.012,.024).applyQuaternion(bars.quaternion).add(bars.position)
   reach(arm,elbow,shoulder,grip,vec(.98*side,-.42+.64*p.elbow,.74),.308,.323,body.quaternion)
   hand.rotation.y=0
  }
  for(const {hip,knee,boot,side} of legs){
   reach(hip,knee,hip.position.clone().add(rider.root.position),vec(side*.343,.361,.356),vec(p.knee*side-.2*lean,0,-1),.425,.418)
   boot.quaternion.copy(hip.quaternion).multiply(knee.quaternion).invert()
  }
  return frame
 }
 pose.root=frame
 return pose
}
