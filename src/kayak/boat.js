import {team,textile} from '../kit.js'
import * as T from 'three'
import {clamp,lerp} from '../physics.js'

const v=(...p)=>new T.Vector3(...p),up=v(0,1,0),across=v(1,0,0)
const group=parent=>{const g=new T.Group();parent.add(g);return g}
const paint=(color,roughness=.45)=>new T.MeshStandardMaterial({color,roughness})
function mesh(parent,geo,mat,x=0,y=0,z=0){
 const o=new T.Mesh(geo,mat);parent.add(o);o.position.set(x,y,z);return o
}
function oval(parent,m,x,y,z,w,h,d){
 const o=mesh(parent,new T.SphereGeometry(1,20,14),m,x,y,z)
 o.scale.set(w,h,d);return o
}
function block(parent,m,x,y,z,w,h,d){
 return mesh(parent,new T.BoxGeometry(w,h,d),m,x,y,z)
}
function tube(parent,m,r,r2=r){
 return mesh(parent,new T.CylinderGeometry(r2,r,1,12),m)
}
function between(o,a,b){
 o.position.lerpVectors(a,b,.5)
 o.scale.y=a.distanceTo(b)
 o.quaternion.setFromUnitVectors(up,v().subVectors(b,a).normalize())
 return o
}
function cord(parent,m,r,a,b){return between(tube(parent,m,r),v(...a),v(...b))}

// Keel, hard chine, rub rail, deck crown. Each station tapers toward the stems.
function hull(parent,orange,black,white){
 const ring=[[0,-.18],[.66,-.12],[.94,-.02],[1,.065],[.99,.092],[.78,.14],[0,.166],
             [-.78,.14],[-.99,.092],[-1,.065],[-.94,-.02],[-.66,-.12]]
 const p=[],color=[],idx=[]
 for(let i=0;i<60;i++)for(let j=0;j<ring.length;j++){
  const m=j===3||j===8?black:j===0||j===11?white:orange
  const k=p.length/3
  for(const [l,n] of [[i,j],[i+1,j],[i+1,(j+1)%12],[i,(j+1)%12]]){
   const u=l/30-1,b=Math.abs(u),[x,y]=ring[n]
   p.push(x*.328*(1-b**1.7)*(1+.045*u),y*(1-.38*b**3)+b**4*(u<0?.235:.174),u*2.58)
   color.push(...m.color.toArray())
  }
  idx.push(k,k+3,k+2,k,k+2,k+1)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('color',new T.Float32BufferAttribute(color,3))
 g.setIndex(idx);g.computeVertexNormals()
 mesh(parent,g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.21}))
 oval(parent,black,0,.152,.04,.281,.04,.538)
 oval(parent,paint(0x16212e),0,.185,.04,.247,.046,.46)
 for(const end of [-1,1]){
  const z=end*.903
  oval(parent,black,0,.17,z,.18,.031,.211)
  oval(parent,paint(0x27343b),0,.189,z,.15,.017,.176)
  for(let j=-1;j<=1;j++)block(parent,black,0,.207,z+j*.048,.204,.007,.013)
  for(const side of [-1,1]){
   let prev=[side*.273,.119,end*.49]
   for(let j=0;j<7;j++){
    const a=1.16+.196*j,width=.31*(1-(a/2.58)**1.7),h=.153+.126*(a/2.58)**4
    const next=[side*width,h,a*end]
    cord(parent,black,.006,prev,next)
    if(j<4)cord(parent,black,.006,next,[-side*(width-.021),h+.036,end*(a+.196)])
    if(j%2===0)oval(parent,black,...next,.018,.017,.026)
    prev=next
   }
  }
  for(const side of [-1,1])cord(parent,white,.009,[side*.11,.227,end*2.05],[side*.08,.245,end*2.2])
 }
}
function blade(parent,side,yellow,black){
 const g=group(parent);g.rotation.y=side<0?Math.PI:0
 const pts=[[.695,0],[.748,.042],[.937,.096],[1.125,.104],[1.18,.075],[1.19,-.043],[1.15,-.085],[.955,-.065],[.739,-.025]]
 const shape=new T.Shape(pts.map(([x,y])=>new T.Vector2(x,y)))
 mesh(g,new T.ExtrudeGeometry(shape,{depth:.012,bevelSize:.005,bevelThickness:.006,bevelSegments:2}),yellow,0,0,-.006)
 cord(g,black,.012,[.664,0,0],[.84,0,0])
 cord(g,black,.008,[1.117,-.069,0],[1.117,.1,0])
}
export function kayaker(scene){
 const root=group(scene),orange=paint(0xff510a,.27),white=paint(0xf9f9f3,.3),black=paint(0x10151e)
 const navy=paint(0x122648),cloth=paint(0x284664),amber=paint(0xffb51e),vest=paint(0xff4609)
 team(vest);team(orange);textile(vest,cloth,navy)
 hull(root,orange,black,white)
 const torso=group(root);torso.position.set(0,.19,.074)
 oval(torso,navy,0,.23,0,.202,.31,.149)
 oval(torso,vest,0,.302,.008,.225,.234,.166)
 oval(torso,vest,0,.302,.113,.175,.19,.088)
 for(const side of [-1,1]){
  oval(torso,navy,.199*side,.405,0,.091,.105,.116)
  block(torso,black,.121*side,.33,.172,.036,.307,.028).rotation.z=-side*.105
  block(torso,white,.121*side,.41,.189,.026,.071,.008)
  block(torso,vest,.126*side,.486,.014,.074,.055,.22)
 }
 for(const side of [-1,1]){
  block(torso,vest,.091*side,.294,-.133,.144,.244,.061)
  block(torso,black,.082*side,.363,-.171,.097,.018,.013)
  block(torso,white,.104*side,.403,-.161,.044,.032,.012)
  block(torso,black,.143*side,.455,-.081,.037,.145,.023).rotation.x=.52
  block(torso,black,.086*side,.232,-.174,.119,.034,.014)
 }
 block(torso,black,0,.284,-.164,.023,.261,.016)
 for(const y of [.174,.255]){
  block(torso,black,0,y,.175,.327,.029,.034)
  block(torso,cloth,.061,y,.199,.05,.036,.018)
 }
 for(let j=0;j<3;j++)block(torso,white,(j-1)*.028,.353,.203,.014,.043,.007).rotation.z=-.4
 const head=group(torso);head.position.set(0,.507,-.024)
 oval(head,black,0,.012,.018,.108,.085,.112)
 oval(head,paint(0xae6444),0,.118,-.034,.097,.128,.101)
 oval(head,navy,0,.136,.029,.112,.13,.098)
 oval(head,black,0,.142,-.053,.119,.049,.104)
 oval(head,paint(0x1d798c,.08),0,.147,-.094,.104,.036,.068)
 oval(head,white,0,.217,0,.133,.115,.153)
 oval(head,white,0,.19,-.058,.131,.033,.119)
 for(const side of [-1,1]){
  oval(head,white,.107*side,.138,.017,.027,.065,.06)
  oval(head,black,.131*side,.138,.017,.006,.028,.025)
  cord(head,black,.009,[side*.109,.137,.008],[side*.066,.044,-.088])
  for(let i=-1;i<2;i++)oval(head,black,.061*side,.308-i*i*.012,.052*i,.012,.009,.018)
 }
 oval(head,orange,0,.251,.007,.028,.084,.144)
 const shaft=group(root)
 cord(shaft,black,.018,[-.74,0,0],[.74,0,0])
 const arms=[]
 for(const side of [-1,1]){
  blade(shaft,side,amber,black)
  cord(shaft,white,.02,[.57*side,0,0],[.61*side,0,0])
  oval(shaft,black,.385*side,0,0,.064,.049,.047)
  oval(shaft,cloth,.385*side,.01,.027,.05,.042,.025)
  arms.push({side,upper:tube(root,navy,.087,.064),lower:tube(root,cloth,.065,.044),
    cuff:tube(root,black,.049),joint:oval(root,navy,0,0,0,.068,.069,.065)})
 }
 return {root,pose(s,first){
  const phase=s.stroke*Math.PI,active=s.t&&!s.reset?1:0
  const brace=clamp(s.brace*4),pull=Math.sin(phase)*active,sweep=Math.cos(phase)*active*(s.drive<0?-1:1)
  const lean=lerp(pull*.71+.09*s.steer,(s.wind>=0?1:-1)*.51,brace)
  torso.rotation.set(-.115-.055*Math.sin(2*phase)*active-.12*brace,.39*sweep-.12*s.steer,-.128*pull+.16*s.roll,'YXZ')
  head.rotation.set(.082,-torso.rotation.y*.8-.28*s.steer,-s.roll*.4)
  head.visible=!first
  const axis=v(1,-Math.tan(lean),-.57*sweep).normalize()
  shaft.quaternion.setFromUnitVectors(across,axis)
  shaft.position.set(.114*pull,.564-.074*Math.abs(pull)-.123*brace,-.326+.067*Math.sin(2*phase))
  for(const {side,upper,lower,joint,cuff} of arms){
   const shoulder=v(.211*side,.415,0).applyQuaternion(torso.quaternion).add(torso.position)
   const hand=shaft.position.clone().addScaledVector(axis,.385*side)
   const dir=v().subVectors(hand,shoulder),len=dir.length();dir.normalize()
   // Two-bone elbow pole lies outboard and below the shoulder-hand axis.
   const pole=v(.84*side,-.78,.54);pole.addScaledVector(dir,-dir.dot(pole)).normalize()
   const elbow=v().lerpVectors(shoulder,hand,.51).addScaledVector(pole,Math.sqrt(Math.max(.0004,.302**2-.25*len**2)))
   between(upper,shoulder,elbow);between(lower,elbow,hand);joint.position.copy(elbow)
   between(cuff,elbow.clone().lerp(hand,.77),hand)
  }
 }}
}
