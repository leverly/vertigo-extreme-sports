import {windTab} from './wind-tab.js'
import * as T from 'three'
import {group,rod,athlete,parachutePack} from './athlete.js'
import {harness} from './air-motion.js'
import {lerp,smooth} from './physics.js'
const {sin,cos,PI}=Math
const fabric=color=>new T.MeshStandardMaterial({color,roughness:.64,side:T.DoubleSide})
const orange=0xff4d0b, ink=0x1d232b, white=0xfff6e9
// Tailored ribbed membranes. Points are evaluated in the changing pilot pose.
function skin(group,U,V,color){
 const geo=new T.PlaneGeometry(1,1,U,V),rgb=[],indices=[]
 for(let j=0;j<=V;j++)for(let i=0;i<=U;i++){
  const dye=color(i/U,j/V)
  if(dye===orange)indices.push(rgb.length/3)
  rgb.push(...new T.Color(dye).toArray())
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 const material=fabric(0xffffff);material.vertexColors=true
 const sheet=new T.Mesh(geo,material)
 sheet.userData.kitFabric={indices,base:new T.Color(orange)}
 sheet.frustumCulled=false;group.add(sheet)
 const p=geo.attributes.position
 return fn=>{
   for(let j=0;j<=V;j++)for(let i=0;i<=U;i++)fn(p,j*(U+1)+i,i/U,j/V)
   p.needsUpdate=true;geo.computeVertexNormals()
 }
}
export function parachute(scene,root,body,arms){
 const rig=group(scene)
 rig.name='canopy'
 const point=(u,v,top)=>{
   let f=u*2-1
   const wave=Math.pow(Math.abs(sin(PI*13*u)),.48)
   const y=5.78-1.53*f*f+.43*sin(v*PI)+top*(.12+wave*.22)*(.22+.78*cos(v*1.44))
   return [f*(4.04-.25*v),y,(v-.42)*2.38+f*f*.68]
 }
 const stripe=(u,v)=>{
   const a=Math.abs(2*u-1)
   return v>.94||v<.034||a>.85||a<.112||Math.abs(v-.23-.49*a)<.067?ink:
    (Math.abs(v-.34-.49*a)<.043||a>.76?white:orange)
 }
 for(let top of [0,1])skin(rig,104,32,stripe)((p,k,u,v)=>p.setXYZ(k,...point(u,v,top)))
 const dark=fabric(0x58210c),thread=fabric(0x303948)
 const cords=[]
 for(let i=0;i<=13;i++){
   const u=i/13
   for(const v of [0,.5,1])rod(rig,dark,.013,point(u,v,0),point(u,v,1))
   if(i%2===0||i===13){
     for(const v of [.09,.82])cords.push({side:u>.5?1:-1,eye:new T.Vector3(...point(u,v,0))})
   }
 }
 const lines=group(scene)
 const line=(radius,end)=>{
   const mesh=rod(lines,thread,radius,[0,0,0],[0,1,0])
   return {...end,mesh}
 }
 const sides=arms.map(({side,hand})=>({
   anchor:group(body,side*.155,.456,.04),grip:group(hand,0,-.089,0),
   riser:line(.011,{side}),brake:line(.006,{eye:new T.Vector3(...point(side<0?.12:.88,.95,0))}),
   cords:cords.filter(c=>c.side===side).map(c=>line(.0046,c))
 }))
 const start=new T.Vector3(),end=start.clone(),joint=start.clone(),delta=start.clone(),up=new T.Vector3(0,1,0)
 function span({mesh},from,to){
   delta.subVectors(to,from)
   mesh.scale.y=delta.length()
   mesh.position.lerpVectors(from,to,.5)
   mesh.quaternion.setFromUnitVectors(up,delta.normalize())
 }
 return (f,yaw,bank,flare,first)=>{
   rig.visible=lines.visible=!first&&f>.0001
   if(!rig.visible)return
   // The bundle leaves the pack first, gains line length, then fills laterally.
   // Inflate around the canopy centre instead of scaling from the pelvis.
   const stretch=smooth(0,.46,Math.sqrt(f)),fill=smooth(.075,.91,f)
   const w=.018+.982*fill,h=.093+.907*fill,d=.038+.962*fill
   rig.scale.set(w,h,d)
   rig.rotation.set(.13*fill-.24*flare,-yaw,bank,'YZX')
   rig.position.set(0,.56+4.94*stretch-5.5*h,-.16*(1-stretch)).applyQuaternion(rig.quaternion).add(root.position)
   rig.updateMatrixWorld()
   for(const {anchor,grip,riser,brake,cords} of sides){
     anchor.getWorldPosition(start)
     // A riser extends from its own shoulder. In the prone phase those
     // shoulders are ahead of the hips by almost half a metre.
     joint.set(riser.side*(.06+.21*fill),.31+.39*stretch,0).applyQuaternion(rig.quaternion).add(start)
     span(riser,start,joint)
     for(const cord of cords)span(cord,joint,end.copy(cord.eye).applyMatrix4(rig.matrixWorld))
     brake.mesh.visible=f>.21
     if(brake.mesh.visible)span(brake,grip.getWorldPosition(start),end.copy(brake.eye).applyMatrix4(rig.matrixWorld))
   }
 }
}

// Blend from the sport-specific flying posture into a brake grip. The inside
// hand drops when turning. Both hands pull down during the landing flare.
export function holdToggles({arm,elbow,hand,side},f,roll,flare){
 const reach=smooth(.03,.75,f),pull=Math.min(1,flare+Math.max(0,side*roll)*.61)
 arm.rotation.set(lerp(arm.rotation.x,.19,reach),0,lerp(arm.rotation.z,side*(1.98-1.14*pull),reach),'ZXY')
 elbow.rotation.set(lerp(elbow.rotation.x,.21,reach),0,lerp(elbow.rotation.z,side*(1.29+.56*pull),reach),'ZXY')
 hand.rotation.set(.1,.2*side,side*lerp(-.12,.18,reach))
}

export function pilot(scene){
 const {root,head,arms,legs,body,link,ring}=athlete(scene)
 link.visible=ring.visible=false
 const tabs=legs.map(({boot,side})=>windTab(boot,[side*.057,.05,.03],.22,.034,side*2))
 const back=parachutePack(body)
 const fabricRoot=group(root)
 const wings=arms.map(()=>skin(fabricRoot,48,32,(u,v)=>v<.102||v>.958||u>.961?ink:v<.15||u<.064?white:orange))
 const tail=skin(fabricRoot,40,40,(u,v)=>u<.04||u>.96||v>.967?ink:orange)
 const canopy=parachute(scene,root,body,arms)
 const wingtip=arms.map(({elbow})=>group(elbow,0,-.327,0))
 const inverse=new T.Matrix4(),joint=()=>new T.Vector3()
 const seams=arms.map(({arm,elbow,hand},i)=>[arm,elbow,hand,legs[i].hip,legs[i].knee,legs[i].boot].map(node=>({node,p:joint()})))
 const upper=joint(),inner=joint(),left=joint(),right=joint(),vtx=joint()
 function legPoint(i,t,out){
   const [,,,hip,knee,ankle]=seams[i]
   return t<.5?out.lerpVectors(hip.p,knee.p,2*t):out.lerpVectors(knee.p,ankle.p,2*t-1)
 }
 function spread(f,phase){
   // Transform the animated attachment points into pelvis space once per pose.
   // The fabric gathers into the seams before the pilot raises both hands.
   const width=1-smooth(.06,.57,f)
   if(!width)return
   root.updateMatrixWorld()
   inverse.copy(root.matrixWorld).invert()
   for(const seam of seams)for(const {node,p} of seam)p.setFromMatrixPosition(node.matrixWorld).applyMatrix4(inverse)
   for(const [i,wing] of wings.entries()){
     const [{p:shoulder},{p:elbow},{p:wrist},{p:hip}]=seams[i]
     wing((p,k,u,v)=>{
       if(v<.33)inner.lerpVectors(shoulder,hip,v/.33)
       else legPoint(i,(v-.33)/.67,inner)
       const reach=u*width
       if(reach<.54)upper.lerpVectors(shoulder,elbow,reach/.54)
       else upper.lerpVectors(elbow,wrist,(reach-.54)/.46)
       vtx.subVectors(upper,shoulder).multiplyScalar((1-v)*(1-.44*sin(PI*v))).add(inner)
       const arc=sin(PI*v)*width
       vtx.z+=.021+.051*arc+.029*arc*Math.abs(sin(PI*8*u))+.006*cos(19*phase+21*u)*v
       p.setXYZ(k,vtx.x,vtx.y,vtx.z)
     })
   }
   tail((p,k,u,v)=>{
     legPoint(0,v,left);legPoint(1,v,right)
     vtx.lerpVectors(left,right,u)
     vtx.z+=.022+width*sin(PI*u)*(.08*v+.032*Math.abs(sin(PI*u*7)))
     p.setXYZ(k,vtx.x,vtx.y+.058*v*sin(PI*u),vtx.z)
   })
 }
 function pose(s,clock,first,motion=true){
   const {opening:f,roll,t}=s,phase=t||clock
   const harnessPose=harness(s,motion)
   const {swing,lateral,kick,pull,landing,brake,search}=harnessPose
   const open=1-f
   // The wrist starts the bank. The trailing leg and the tail follow
   // the airflow while the upper body changes the suit's angle of attack.
   const push=s.command,flow=(motion?1:.34)*open
   const gust=Math.sin(phase*3.41+s.wind*.24)+.45*Math.sin(phase*6.52)
   const camber=.145*push+.055*gust*flow
   const carve=(roll-.59*s.yaw)*open
   const bank=-roll*(1-.7*f)
   const angle=lerp(-PI/2-s.gamma+.225,.105,f)+.018*flow*sin(phase*4.6)+swing
   root.position.set(s.x,s.y+lerp(.26,.94,f),s.z)
   root.rotation.set(angle,-s.yaw,bank+lateral,'YZX')
   body.rotation.set((.058-.73*camber)*open-.085*f-.13*pull-.16*landing,
     -.16*carve+.033*flow*gust,.09*carve-.14*lateral)
   head.rotation.set((.73+.68*camber)*open-.15*f-.23*landing,
     -.36*roll+.076*flow*sin(phase*2)+search,.13*roll)
   head.position.z=.029*open
   back.scale.z=1-.52*f
   const legAngle=.381-.32*f-open*push*.058
   for(const {hip,knee,boot,side} of legs){
    const trim=side*carve,flutter=.049*flow*sin(phase*3.82+side)
    hip.rotation.set(f*(.36+side*.07)+kick+open*(.121*push+.149*trim+flutter)+landing*(.1+.14*side),
      -.08*carve,legAngle*side+.108*carve-.32*lateral)
    knee.rotation.x=-.112-.49*f-.57*kick-.14*pull+open*(.068*push-.14*trim-flutter)-.11*landing
    boot.rotation.set(-.96*open+.11*f+.16*landing+.1*kick,-side*.077+.066*carve,.14*trim)
   }
   const span=1.37+.067*flow*sin(phase*4.5)-.085*push*open
   for(let i=0;i<2;i++){
    const {side,arm,elbow}=arms[i]
    const inside=carve*side
    arm.rotation.set(-.035-.22*inside-.78*camber,.09*carve,side*(span-.17*inside),'ZXY')
    elbow.rotation.set(.085+.16*inside+.42*camber,0,side*(.051*flow*gust-.122*inside))
    holdToggles(arms[i],f,roll,brake)
   }
   if(!first)spread(f,phase)
   if(!first)for(const tab of tabs)tab(s,motion)
   root.visible=!first
   fabricRoot.visible=f<.57
   canopy(f,s.yaw,bank*.6,brake,first)
 }
 return {pose,root,wingtip,head,body,arms,legs}
}

// Faint trails behind the wrists taper with speed and disappear as the canopy opens.
export function slipstream(scene,human){
 const trails=human.wingtip.map(tip=>{
   const geometry=new T.PlaneGeometry(1,1,1,24)
   const material=new T.ShaderMaterial({
     side:T.DoubleSide,transparent:true,depthWrite:false,uniforms:{strength:{value:0}},
     vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
     fragmentShader:`varying vec2 st;uniform float strength;
       void main(){float a=pow(max(0.,1.-abs(st.x*2.-1.)),3.)*st.y*st.y;
       gl_FragColor=vec4(.85,.95,1.,a*strength);}`})
   const o=new T.Mesh(geometry,material);o.frustumCulled=false;scene.add(o)
   return {o,tip,position:new T.Vector3()}
 })
 return (s,show)=>{
   for(const [i,{o,tip,position}] of trails.entries()){
    o.visible=!!show&&s.t>.01&&!s.opened
    if(!o.visible)continue
    tip.getWorldPosition(position)
    const p=o.geometry.attributes.position
    o.material.uniforms.strength=.13+.23*smooth(135,210,s.speed)
    for(let j=0;j<=24;j++){
     const u=j/24,delta=u*.15
     for(let side=0;side<=1;side++){
      p.setXYZ(j*2+side,position.x+(side-.5)*(.045+.24*u)-(s.vx-s.wind)*delta+(i-.5)*u*.42,
       position.y-s.vy*delta+.033*u*sin(16*s.t-8*u),position.z-s.vz*delta)
     }
    }
    p.needsUpdate=true
   }
 }
}
