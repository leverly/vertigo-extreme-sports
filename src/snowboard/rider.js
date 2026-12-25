import {team,textile} from '../kit.js'
import * as T from 'three'
import {group,block,oval,mat,tailor,webbing} from '../athlete.js'
import {canvasMap,mesh} from '../moto/terrain.js'
import {clamp,smooth} from '../physics.js'
import {heading,grade,inGap} from './run.js'

const vec=(...args)=>new T.Vector3(...args),down=vec(0,-1,0)

// Sidecut, steel edge and twin raised tips, all attached to the bindings.
function deck(parent){
 const art=canvasMap(256,1024,c=>{
  c.fillStyle='#11192c';c.fillRect(0,0,256,1024)
  c.fillStyle='#ff4f0c'
  for(const y of [30,140,181,565,890,940,1080]){
   c.beginPath();c.moveTo(0,y-155);c.lineTo(256,y-20);c.lineTo(256,y+15);c.lineTo(0,y-120);c.fill()
  }
  c.translate(176,800);c.rotate(-Math.PI/2)
  c.fillStyle='#fff6df';c.font='italic 900 113px sans-serif';c.fillText('VERTIGO',0,0,620)
 })
 const paint=new T.MeshStandardMaterial({map:art,side:T.DoubleSide,roughness:.35})
 for(const side of [1,-1]){
  const g=new T.PlaneGeometry(1,1,1,96)
  for(let i=0;i<=96;i++){
   const u=i/48-1,h=Math.abs(u),tip=clamp((h-.84)/.16)
   const w=(.14+.027*h*h)*Math.sqrt(1-tip*tip)
   for(let j=0;j<2;j++)g.attributes.position.setXYZ(i*2+j,(2*j-1)*w,.016*side+.106*clamp((h-.74)/.26)**2,.85*u)
  }
  g.computeVertexNormals();mesh(parent,g,paint)
  if(side===1){
   const edge=[]
   for(let j=0;j<2;j++)for(let i=0;i<=96;i++){
    const p=vec().fromBufferAttribute(g.attributes.position,2*(j?96-i:i)+j)
    edge.push(p.x,p.y,p.z,p.x,p.y-.032,p.z)
   }
   const trim=new T.PlaneGeometry(1,1,1,193)
   trim.setAttribute('position',new T.Float32BufferAttribute(edge,3));trim.computeVertexNormals()
   mesh(parent,trim,new T.MeshStandardMaterial({color:0xd9ecff,metalness:.52,side:T.DoubleSide}))
  }
 }
}

// Solve both segments from the same pole in board coordinates. Feet stay
// planted even while the pelvis shifts across the edge or absorbs a landing.
function solve(pair,origin,end,pole){
 const axis=end.clone().sub(origin)
 const length=axis.length()
 axis.normalize()
 pole.addScaledVector(axis,-axis.dot(pole)).normalize()
 const mid=origin.clone().lerp(end,.5).addScaledVector(pole,Math.sqrt(Math.max(0,pair.length**2-length**2/4)))
 for(const [bone,a,b] of [[pair.upper,origin,mid],[pair.lower,mid,end]]){
  bone.position.copy(a)
  bone.scale.y=a.distanceTo(b)/pair.length
  bone.quaternion.setFromUnitVectors(down,b.clone().sub(a).normalize())
 }
 pair.joint.position.copy(mid)
}
export function rider(scene){
 const root=group(scene),pivot=group(root),board=group(pivot),body=group(board),head=group(body,0,.58,-.023)
 const orange=mat(0xff4807),black=mat(0x101521),navy=mat(0x20293c),trim=mat(0x384055),snow=mat(0xf8f8ee),visor=mat(0xff9912,.68,.14)
 orange.side=black.side=navy.side=trim.side=T.DoubleSide
 orange.emissive.setHex(0x4b0b00)
 team(orange);textile(orange,navy)
 visor.emissive.setHex(0x612000)
 deck(board)
 tailor(body,orange,[[-.084,.14,.125],[0,.213,.153],[.08,.216,.154],[.18,.195,.149],[.31,.216,.151],[.432,.254,.135],[.488,.19,.113],[.518,.081,.08]],.008)
 tailor(body,black,[[.39,.246,.153],[.448,.267,.142],[.492,.205,.12],[.525,.093,.081]],.003)
 tailor(body,black,[[-.072,.184,.145],[-.042,.213,.151],[-.029,.21,.149]])
 // Rolled hood, jacket zip, race patch and helmet strap.
 oval(body,orange,0,.437,.118,.202,.133,.114).rotation.x=-.43
 oval(body,black,0,.53,.117,.14,.06,.092)
 webbing(body,black,[[0,-.04,-.157],[0,.184,-.158],[0,.32,-.159],[0,.437,-.151],[0,.5,-.107]],.012)
 const patch=canvasMap(256,224,c=>{
  c.fillStyle='#11182a';c.fillRect(0,0,256,224)
  c.fillStyle='white';c.font='italic 900 42px sans-serif';c.fillText('VERTIGO',16,52,224)
  c.font='italic 900 160px sans-serif';c.fillText('06',28,199,204)
 })
 const bib=mesh(body,new T.PlaneGeometry(.207,.18),new T.MeshStandardMaterial({map:patch}))
 bib.position.set(0,.213,.159)
 oval(head,black,0,.018,-.008,.123,.143,.137)
 oval(head,navy,0,.112,0,.148,.15,.164)
 oval(head,black,0,.07,-.086,.153,.087,.114)
 oval(head,visor,0,.069,-.106,.148,.069,.102)
 oval(head,black,0,.135,-.102,.155,.026,.116)
 oval(head,black,0,.077,.01,.155,.039,.163)
 for(const side of [-1,1]){
  oval(head,trim,side*.131,.029,.002,.026,.054,.042)
  block(head,orange,side*.155,.079,-.027,.011,.036,.073)
 }
 const limbs=[]
 function pair(length,radius,upper,lower){
  const a=group(board),b=group(board)
  for(const [bone,fabric] of [[a,upper],[b,lower]]){
   const r=radius
   tailor(bone,fabric,[[-length-.02,r*.79,r*.79],[-length+.025,r,r],[-length+.08,r*.96,r],
    [-length*.47,r*.99,r*1.08],[-.02,r*1.11,r*1.07],[.02,r*.92,r*.95],[.05,r*.4,r*.4]],.006)
  }
  return {upper:a,lower:b,length,joint:oval(board,lower,0,0,0,radius,radius,radius)}
 }
 for(const side of [-1,1]){
  const z=.313*side,boot=group(board,0,0,z)
  boot.rotation.y=-Math.PI/2-side*.29
  block(boot,black,0,.043,0,.164,.044,.327)
  oval(boot,navy,0,.103,-.024,.082,.085,.158)
  block(boot,snow,0,.079,0,.174,.032,.312)
  block(boot,black,0,.15,.121,.142,.211,.028).rotation.x=-.12
  for(const pos of [-.09,.025])block(boot,orange,0,.153,pos,.171,.046,.046).rotation.x=.28
  const leg=pair(.429,.104,navy,navy),arm=pair(.32,.087,orange,orange)
  oval(leg.upper,black,0,-.22,0,.108,.096,.114)
  oval(leg.lower,black,0,-.368,0,.11,.081,.106)
  oval(arm.upper,black,0,-.04,0,.109,.122,.103)
  oval(arm.upper,snow,0,-.145,0,.093,.023,.094)
  oval(arm.lower,black,0,-.281,0,.082,.072,.077)
  const hand=group(board)
  oval(hand,black,0,-.049,0,.058,.111,.067)
  oval(hand,trim,.037,-.045,-.041,.037,.062,.031)
  limbs.push({side,leg,arm,hand,z})
 }
 return (s,time,first)=>{
  root.visible=!first
  const {site,d,edge,brake,tuck,impact,pop,air}=s
  const fall=s.reset?smooth(1.15,.64,s.reset):0
  const fly=smooth(0,.34,air)*smooth(0,.38,s.airLeft)
  const grab=fly*s.grab,carve=edge*(1-fly),lean=carve*.36
  const lip=site.lips[s.next],toLip=lip?lip.d-d:100
  const incline=grade(site,d)+(toLip<=20?.3*(1-toLip/20):0)
  const tracking=Math.atan(heading(site,d)+s.vx/Math.max(12,s.v))
  const sink=s.retryLip&&s.reset&&inGap(site,d)?4.9*(1.15-s.reset)**2:0
  root.position.set(s.x,s.y+.041+.14*Math.abs(lean)-sink,s.z)
  root.rotation.x=Math.atan(incline)+fly*(.13+.21*grab)
  pivot.rotation.y=-(tracking+s.spin+carve*.18+brake*.96)
  board.rotation.z=-lean+.4*grab+1.28*fall
  const wave=Math.sin((s.t||time)*2.9)
  const since=impact>0?-Math.log(impact)/7:2
  const compress=smooth(0,.09,since)*(1-smooth(.09,.43,since))
  const settle=smooth(.12,.35,since)*(1-smooth(.35,.58,since))
  const crouch=clamp(.53*tuck+.24*Math.abs(carve)+.58*compress-.087*settle+.55*(pop&&!air)+.65*grab+.21*fly+.16*brake)
  body.position.set(-.093+.036*edge-.044*crouch,.848-.287*crouch+.013*wave,.069*brake-.06*tuck)
  body.rotation.set(-.24-.47*crouch-.39*grab,-1.12+.39*carve+.24*s.omega/6,-.105-.13*tuck-.16*edge,'YXZ')
  head.rotation.set(.17+.27*crouch+.1*grab,.99-.49*edge-.25*brake,-.14*carve,'YXZ')
  const transform=p=>p.applyQuaternion(body.quaternion).add(body.position)
  for(const {side,arm,leg,z,hand} of limbs){
   solve(leg,body.position.clone().add(vec(0,0,side*.112)),vec(-.019,.147,z),vec(1,0,side*.4))
   const shoulder=transform(vec(side*.217,.402,0))
   const target=vec(.185+side*.18*carve,body.position.y+.17+.26*fly+.126*side*edge+.02*wave-.13*compress+.07*settle,
    side*(.59+.15*fly-.14*tuck)-.116)
   if(side===1)target.lerp(vec(.17,.128,.024),grab)
   solve(arm,shoulder,target,vec(-.57,-.53,side))
   hand.position.copy(target);hand.quaternion.copy(arm.lower.quaternion)
  }
 }
}
