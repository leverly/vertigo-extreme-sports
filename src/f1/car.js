import {team} from '../kit.js'
import * as T from 'three'
import {group,block,rod} from '../athlete.js'
import {standard,basic,mesh,canvas,label,bake} from './mesh.js'
import {position} from './circuits.js'
import {clamp} from '../physics.js'

const PI=Math.PI,colors=[0xff3e07,0x05cbff,0xf71848,0xffc313,0x00da91,0xb868ff]
const ball=new T.SphereGeometry(1,24,14)
function oval(p,m,x,y,z,w,h,l){
 const o=mesh(p,ball,m,x,y,z);o.scale.set(w,h,l);return o
}
// Cross-sections run from the nose to the exhaust. Superellipses give
// the sidepods flat tops with a rolled edge and a deep undercut.
function hull(p,m,sections,power=.62){
 const verts=[],index=[],N=24
 const curve=v=>Math.sign(v)*Math.pow(Math.abs(v),power)
 for(const [j,[z,y,w,h,x=0]] of sections.entries()){
  for(let i=0;i<N;i++){
   const angle=i*PI*2/N
   verts.push(x+w*curve(Math.cos(angle)),y+h*curve(Math.sin(angle)),z)
   const a=j*N+i,b=j*N+(i+1)%N
   if(j)index.push(a-N,b-N,b,a-N,b,a)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(index)
 geo.computeVertexNormals();mesh(p,geo,m)
}
function wheel(p,x,z,front,paint,carbon,metal,wet,hero){
 const w=front?.31:.415,side=Math.sign(x)
 const pivot=group(p,x,.36,z),hub=group(pivot)
 const rubber=standard(0x1c1c20,.07,.6)
 const profile=[[0,-.45],[.28,-.5],[.325,-.49],[.352,-.43],[.359,-.36],[.36,0],[.359,.36],[.352,.43],[.325,.49],[.28,.5],[0,.45]]
 const tyre=new T.LatheGeometry(profile.map(([r,t])=>new T.Vector2(r,t*w)),hero?64:28)
 tyre.rotateZ(PI/2);mesh(hub,tyre,rubber)
 const ring=(m,r,t,offset)=>mesh(hub,new T.TorusGeometry(r,t,6,hero?48:24),m,side*offset).rotation.y=PI/2
 ring(basic(wet?0x32aeff:0xf72b37),.31,.009,w*.495)
 ring(metal,.235,.009,w*.504)
 if(hero){
  ring(carbon,.26,.006,-w*.502)
  for(const f of [-.25,.25,...(wet?[-.1,.1]:[])])ring(carbon,.357,.004,w*f)
  for(let i=0;i<2;i++){
   const arc=new T.TorusGeometry(.286,.009,6,18,.65)
   arc.rotateZ(i*PI+.3);arc.rotateY(PI/2)
   mesh(hub,arc,basic(0xffded1),side*w*.505)
  }
  for(let i=0;i<10;i++){
   const a=i*PI*.2
   block(hub,carbon,side*w*.51,.143*Math.cos(a),.143*Math.sin(a),.019,.175,.035).rotation.x=a
  }
 }
 oval(hub,carbon,side*w*.49,0,0,.021,.225,.225)
 oval(hub,metal,side*(w*.5+.019),0,0,.018,.067,.067)
 oval(hub,paint,side*(w*.5+.035),0,0,.012,.036,.036)
 bake(hub)
 return {hub,pivot,front}
}
function controls(body,carbon,white,paint){
 const grip=group(body,0,.614,-.63)
 block(grip,carbon,0,0,0,.344,.166,.048)
 block(grip,carbon,0,-.075,0,.252,.06,.042)
 const screen=canvas(384,192,()=>{})
 const display=new T.MeshBasicMaterial({map:screen})
 mesh(grip,new T.PlaneGeometry(.198,.099),display,0,.012,.026)
 for(let i=0;i<11;i++)block(grip,basic(i<4?0x0bff99:i<8?0xff3923:0x43dfff),(i-5)*.017,.075,.027,.011,.009,.004)
 for(const side of [-1,1]){
  for(let i=0;i<3;i++)oval(grip,basic([0xffc321,0x61ffbf,0xff1635][i]),side*.115,.049-i*.035,.028,.011,.011,.008)
  oval(grip,paint,side*.14,-.018,.053,.044,.074,.041)
  oval(grip,white,side*.118,.007,.058,.029,.023,.021)
  rod(grip,carbon,.042,[side*.144,-.064,.052],[side*.181,-.144,.23])
  rod(grip,white,.043,[side*.148,-.069,.069],[side*.153,-.083,.094])
 }
 bake(grip)
 let last=''
 return (s,first)=>{
  grip.rotation.z=-s.steer*.58-s.roll*.13
  if(!first)return
  const key=s.gear+' '+Math.round(s.speed)+' '+Math.floor(s.ers)
  if(key===last)return
  last=key
  const g=screen.image.getContext('2d')
  g.fillStyle='#03080f';g.fillRect(0,0,384,192)
  g.fillStyle='#2b414d';g.fillRect(0,156,384,28)
  g.fillStyle='#40ffd2';g.fillRect(0,156,s.ers*3.84,28)
  g.font='700 116px Inter';g.fillStyle='#fff';g.fillText(s.gear,20,122)
  g.font='700 80px Inter';g.fillText(Math.round(s.speed),127,122)
  g.fillStyle='#83e5ff';g.font='700 27px Inter';g.fillText('VERTIGO    27',132,43)
  screen.needsUpdate=true
 }
}
export function car(scene,site,index,glow,shadowMap){
 const root=group(scene),body=group(root),hero=index===0
 const paint=standard(colors[index],.39,.2),carbon=standard(0x12151d,.42,.31),metal=standard(0x7b8288,.76,.25)
 if(hero)team(paint)
 const white=standard(0xf5f5ec,.13,.29),black=standard(0x05060b)
 const rubber=standard(0x20212b)
 const wheels=[]
 const shadow=new T.MeshBasicMaterial({map:shadowMap,transparent:true,depthWrite:false,opacity:.97})
 mesh(root,new T.PlaneGeometry(3.2,6.9),shadow,0,.023,0).rotation.x=-PI/2
 // Floor, nose, monocoque and engine cowling.
 hull(body,carbon,[[-1.45,.105,.22,.04],[-1.05,.095,.87,.05],[1.32,.093,.9,.052],[1.95,.14,.45,.082],[2.29,.176,.39,.03]])
 hull(body,paint,[[-2.68,.206,.01,.01],[-2.64,.202,.097,.06],[-2.42,.25,.121,.09],[-1.56,.396,.181,.145],[-.93,.44,.268,.213],[-.54,.445,.304,.211],[.28,.418,.341,.217],[1.73,.363,.211,.156],[2.1,.325,.097,.106]])
 hull(body,paint,[[.022,.684,.117,.19],[.27,.733,.17,.299],[.62,.657,.154,.318],[1.23,.56,.095,.268],[1.93,.397,.049,.139],[2.16,.365,.04,.058]])
 oval(body,carbon,0,.895,.161,.132,.112,.094)
 oval(body,black,0,.902,.105,.09,.075,.088)
 block(body,carbon,0,1.03,.355,.044,.087,.16)
 block(body,hero?basic(0xf6fe22):paint,0,1.081,.351,.2,.043,.079)
 // Rear diffuser, stacked aerofoils and end plates.
 for(let j=-3;j<=3;j++)block(body,carbon,j*.117,.15,2.06,.019,.146,.57).rotation.x=-.13
 block(body,carbon,0,.69,2.105,1.13,.056,.335).rotation.x=-.18
 block(body,paint,0,.828,2.237,1.157,.182,.056).rotation.x=-.25
 block(body,carbon,0,.928,2.258,1.18,.025,.084)
 const decal=label(hero?'V E R T I G O':['','AZURE','VECTOR','SOLAR','ION','NOVA'][index],hero?'#fc4008':'#111827','#fff',7)
 mesh(body,new T.PlaneGeometry(1.134,.159),decal,0,.832,2.272).rotation.x=-.25
 for(let j=0;j<4;j++){
  const m=j===1?paint:carbon
  block(body,m,0,.113+.043*j,-2.647+.108*j,1.95-j*.06,.029,.16).rotation.x=-.25
 }
 const light=basic(0xff2114)
 block(body,black,0,.314,2.217,.169,.175,.097)
 for(let j=-2;j<=2;j++)block(body,light,0,.322+j*.028,2.269,.115,.017,.006)
 const lamp=new T.Sprite(new T.SpriteMaterial({map:glow,color:0xff1e08,blending:T.AdditiveBlending,depthWrite:false}))
 body.add(lamp);lamp.position.set(0,.315,2.29)
 for(const sign of [-1,1]){
  block(body,carbon,sign*.115,.53,2.102,.028,.474,.106).rotation.x=.07
  block(body,paint,sign*.576,.764,2.112,.039,.357,.37).rotation.x=-.09
  block(body,carbon,sign*.592,.741,2.103,.016,.281,.362)
  block(body,light,sign*.577,.767,2.319,.032,.217,.014)
  block(body,paint,sign*.958,.186,-2.483,.037,.216,.486).rotation.x=-.09
  block(body,white,sign*.96,.257,-2.53,.043,.027,.35)
  hull(body,paint,[[-.853,.46,.02,.018,sign*.46],[-.781,.468,.279,.094,sign*.525],[-.59,.419,.31,.164,sign*.54],[-.16,.407,.305,.182,sign*.548],[.36,.398,.289,.166,sign*.534],[.98,.324,.247,.122,sign*.474],[1.43,.274,.101,.089,sign*.301],[1.75,.288,.061,.05,sign*.226]])
  oval(body,carbon,sign*.54,.447,-.766,.249,.091,.052)
  rod(body,white,.013,[sign*.805,.495,-.69],[sign*.849,.445,.24])
  rod(body,white,.013,[sign*.849,.445,.24],[sign*.718,.329,1.045])
  rod(body,carbon,.021,[sign*.276,.625,-.66],[sign*.526,.674,-.657])
  oval(body,paint,sign*.532,.692,-.654,.103,.048,.042)
  oval(body,metal,sign*.532,.693,-.628,.083,.032,.026)
  block(body,carbon,sign*.846,.152,.14,.038,.091,2.23)
  block(body,paint,sign*.876,.153,.04,.01,.031,2.06)
  for(const z of [-1.59,1.658]){
   const front=z<0
   for(const y of [.203,.421])for(const k of [-1,1])
    rod(body,carbon,.019,[sign*.193,y,z+k*.406],[sign*.802,y+.035,z])
   rod(body,metal,.014,[sign*.189,.541,z+.1],[sign*.743,.215,z])
   wheels.push(wheel(root,sign*(front?.844:.81),z,front,paint,carbon,metal,site.rank===3,hero))
  }
 }
 // Cockpit surround and driver's helmet.
 oval(body,black,0,.602,-.213,.263,.082,.45)
 const helmet=group(body,0,.784,-.146)
 oval(helmet,hero?white:paint,0,0,0,.164,.166,.181)
 oval(helmet,paint,0,.037,0,.16,.142,.18)
 oval(helmet,metal,0,.012,-.037,.171,.075,.172)
 oval(helmet,standard(0x0b2140,.57,.1),0,.019,-.043,.173,.059,.175)
 const halo=[]
 for(let i=0;i<=20;i++)halo.push(new T.Vector3(.31*Math.cos(i*PI/20),.696+.206*Math.sin(i*PI/20),.019-.72*Math.sin(i*PI/20)))
 mesh(body,new T.TubeGeometry(new T.CatmullRomCurve3(halo),32,.029,8,false),carbon)
 rod(body,carbon,.021,[0,.66,-.853],[0,.912,-.706])
 let drive
 if(hero){
  drive=controls(body,carbon,white,paint)
  const number=label('27','#0d1523','#fff',1.55)
  const wordmark=label('V E R T I G O','#0d1523','#fff',6)
  const plate=mesh(body,new T.PlaneGeometry(.195,.264),number,0,.45,-2.059)
  plate.rotation.x=-PI/2-.24
  for(const sign of [-1,1]){
   // Painted number panels sit tangent to the engine cover and sidepods.
   mesh(body,new T.PlaneGeometry(.25,.165),number,sign*.176,.761,.457).rotation.y=sign*PI/2
   mesh(body,new T.PlaneGeometry(.794,.139),wordmark,sign*.863,.395,-.18).rotation.y=sign*PI/2
   for(let n=0;n<3;n++)block(body,white,sign*.84,.394,.26+n*.054,.012,.125,.027).rotation.x=.33
   rod(body,white,.012,[sign*.067,.284,-2.52],[sign*.123,.529,-1.541])
   for(let i=0;i<8;i++)block(body,rubber,sign*(.465-i*.01),.563-i*.009,.264+i*.069,.204,.013,.023).rotation.z=-sign*.107
  }
 }
 bake(body)
 return (s,r,first=false)=>{
  const p=position(site,r.d,r.offset)
  root.visible=hero||Math.abs(s.d-r.d)<410
  if(!root.visible)return
  const yaw=hero?Math.atan2(s.vx,Math.max(23,s.v))*.68:0
  const lip=clamp((Math.abs(r.offset)-site.width+1)*1.22)*.054
  root.position.set(p.x,p.y+lip*.54,p.z)
  root.rotation.set(Math.atan(p.grade),-p.a-yaw,0,'YXZ')
  const steer=hero?s.steer:0,roll=hero?s.roll:0
  body.rotation.z=roll*.026+Math.sign(r.offset)*lip*.43
  body.rotation.x=(r.brake||r.drive<0?-.014:.004)
  body.position.y=hero?.022*s.impact*Math.sin(s.impact*28):0
  helmet.visible=!first
  helmet.rotation.z=-roll*.16
  helmet.rotation.y=-steer*.21
  for(const {hub,pivot,front} of wheels){
   pivot.position.y=.36+(Math.sign(pivot.position.x*r.offset)-.08)*lip*.5
   if(front)pivot.rotation.y=-steer*.097-p.k*3.25
   hub.rotation.x=hero?-s.spin:-r.d/.36
  }
  drive?.(s,first)
  const brake=r.brake||r.drive<0
  const pulse=brake||site.rank===3&&s.t%1<.46
  lamp.scale.setScalar(pulse?1.32:.53)
  light.color.setHex(pulse?0xff3013:0xbd1205)
  return p
 }
}
