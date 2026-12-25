import * as T from 'three'
import {sea} from './ocean.js'
import {kayaker} from './boat.js'
import {water,nearestFront,channel} from './paddle.js'
import {seabirds} from '../seabirds.js'
import {clamp,lerp,smooth} from '../physics.js'

const V=T.Vector3
const TAU=Math.PI*2
function rocks(scene,site){
 let seed=37281
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const ice=site.rank===3
 const material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:ice?.36:.76})
 material.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 rockP;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nrockP=position;')
  shader.fragmentShader=`varying vec3 rockP;
   float grain(vec3 v){v=fract(v*.107);v+=dot(v,v.yzx+17.7);return fract((v.x+v.z)*v.y);}
   float cells(vec3 v){
    vec3 f=fract(v);f=f*f*(3.-2.*f);v=floor(v);
    vec3 e=vec3(1.,0.,0.);
    return mix(mix(mix(grain(v),grain(v+e.xyy),f.x),mix(grain(v+e.yxy),grain(v+e.xxy),f.x),f.y),
    mix(mix(grain(v+e.yyx),grain(v+e.xyx),f.x),mix(grain(v+e.yxx),grain(v+e.xxx),f.x),f.y),f.z);
   }
  `+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 p=rockP;
   float coarse=cells(p*1.3);
   float snow=cells(p*6.)*.5+cells(p*17.)*.26+coarse*.74;
   float stria=sin(p.y*8.+p.x*1.42+coarse*2.1+sin(p.z)*1.5+sin(p.x*.93));
   #ifdef ICE
     diffuseColor.rgb*=.77+snow*.23+.055*stria;
     diffuseColor.rgb+=vec3(.16,.25,.27)*smoothstep(.63,.94,abs(normalize(cross(dFdx(p),dFdy(p))).y))*snow;
     diffuseColor.rgb*=1.-.19*smoothstep(.78,.94,cells(p*vec3(.76,.06,1.12)));
     diffuseColor.rgb+=vec3(.24,.22,.16)*smoothstep(.86,1.,stria)*smoothstep(.41,.6,coarse);
   #else
     float fissure=cells(p*vec3(2.4,.36,2.4))*.7+snow*.38;
     diffuseColor.rgb*=.16+snow*.79+.084*stria-.23*smoothstep(.53,.66,fissure);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.105,.022)*(.3+snow),smoothstep(2.5,8.,p.y)*smoothstep(.38,.72,coarse)*.77);
     diffuseColor.rgb+=vec3(.055,.051,.048)*smoothstep(.88,1.3,snow);
   #endif
   diffuseColor.rgb*=.66+.34*smoothstep(-.3,1.8,p.y);
  `)
 }
 if(ice)material.defines={ICE:1}
 const groups=new Map()
 function stone(x,d,r,h,y=0,stretch=1){
  const key=Math.floor(d/65)
  if(!groups.has(key))groups.set(key,{pos:[],col:[]})
  const {pos,col}=groups.get(key),n=9+Math.floor(rnd()*6)
  const rays=Array.from({length:n},(_,j)=>{
   const a=(j+.39*rnd())*TAU/n
   return [Math.sin(a),Math.cos(a),.82+.23*rnd(),.6+.42*rnd()]
  })
  const tilt=(rnd()-.5)*.82,rot=(rnd()-.5)*.27
  let prev
  const rings=ice?[[-.52,.95],[0,1],[.29,.94],[.62,.82],[.92,.57],[1,.32],[1.03,0]]:
   [[-.9,1],[0,1],[.25,.93],[.58,.77],[.74,.73],[.89,.51],[1.02,0]]
  for(const [f,w] of rings){
   const row=rays.map(([a,b,rad,top])=>{
    const scale=r*w*rad*(1+.13*(rnd()-.5))
    const height=f<0?Math.min(-2,f*h):h*f*(1-w+w*top)
    const cold=new T.Color(0x087db4).lerp(new T.Color(0x81d8ff),smooth(-.23,.43,f)).lerp(new T.Color(0xfcffff),smooth(.28,.98,f))
    const dark=new T.Color(0x182230).lerp(new T.Color(0x504d49),clamp(f+.03))
    return {p:[x+scale*a+tilt*r*f,y+height,-d+scale*b*stretch+r*f*rot],c:(ice?cold:dark).multiplyScalar(.7+.33*rnd()).toArray()}
   })
   if(prev)for(let j=0;j<n;j++){
    const k=(j+1)%n
    for(const a of [prev[j],prev[k],row[k],prev[j],row[k],row[j]]){pos.push(...a.p);col.push(...a.c)}
   }
   prev=row
  }
 }
 for(const {x,d,r,h} of site.rocks){
  stone(x,d,r,h)
  for(let j=0;j<4;j++){
   const a=TAU*rnd()
   stone(x+r*.72*Math.cos(a),d+r*.72*Math.sin(a),r*(.2+.21*rnd()),h*(.23+.39*rnd()))
  }
 }
 if(site.rank===1){
  // Leave the seaward horizon open. A low, broken headland runs along port.
  for(let d=30;d<site.length+150;d+=90){
   const radius=13+rnd()*17,base=-87+rnd()*22
   for(let k=0;k<11;k++){
    const y=1+rnd()*12
    stone(base+rnd()*19,d+5*k,radius*(.22+.31*rnd()),y,0,1.35)
   }
  }
 }else{
  for(let d=-60;d<site.length+180;d+=ice?22:27){
   for(const side of [-1,1]){
    if(rnd()<.22)continue
    const x=side*(49+rnd()*26),r=5+rnd()*10
    if(ice){
     stone(x,d,r,(.43+1.41*rnd())*r)
     stone(x-side*7,d+6,r*.57,r*.57)
    }else{
     // Columnar basalt breaks up into ledges and low rocks at the waterline.
     const h=r*(.4+rnd()*.82)
     for(let j=0;j<12;j++){
      const f=rnd()
      stone(x+side*(rnd()-.73)*r*1.4,d+r*(f-.5)*2,r*(.19+.43*rnd()),h*(.24+.75*rnd()))
     }
    }
    for(let j=0;j<7;j++){
     const b=.43+rnd()*3.31
     stone(side*(41+15*rnd()),d+rnd()*23,b,b*(ice?.49:.88))
    }
   }
  }
 }
 if(ice){
  // Sweep one irregular cross section over the water. Both ends sink
  // beneath the waterline, and the undersurface stays closed at the crown.
  for(const d of [113,648,1455]){
   const key=Math.floor(d/65),x=channel(site,d)
   if(!groups.has(key))groups.set(key,{pos:[],col:[]})
   const {pos,col}=groups.get(key)
   let prev
   for(let i=0;i<=36;i++){
    const angle=(i/36*1.12-.06)*Math.PI
    const u=Math.cos(angle),v=Math.sin(angle)
    const row=Array.from({length:20},(_,j)=>{
     const phi=j/20*TAU,top=Math.cos(phi),depth=Math.sin(phi)
     const radius=10+3*Math.sin(4*angle)+1.65*Math.cos(phi*3+angle)+rnd()*1.3
     const a=x+u*(34+top*radius)+v*3
     const y=v*(23+top*radius*.82)+1.24*Math.sin(angle*7+depth)+.7*rnd()
     const z=-d+depth*radius*1.43+3*Math.sin(angle*2)
     const c=new T.Color(0x036992).lerp(new T.Color(0x6ad8ff),smooth(-1,.2,top)).lerp(new T.Color(0xedfaff),smooth(.1,.97,top))
     return {p:[a,y,z],c:c.multiplyScalar(.77+.18*rnd()).toArray()}
    })
    if(prev)for(let j=0;j<20;j++){
     const k=(j+1)%20
     for(const point of [prev[j],row[j],row[k],prev[j],row[k],prev[k]]){pos.push(...point.p);col.push(...point.c)}
    }
    prev=row
   }
  }
 }
 const chunks=[]
 for(const [key,{pos,col}] of groups){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3))
  g.computeVertexNormals()
  const o=new T.Mesh(g,material);scene.add(o);chunks.push({o,d:key*65+32})
 }
 return s=>{for(const {o,d} of chunks)o.visible=d>s.d-225&&d<s.d+310}
}

function navigation(scene,site){
 const orange=new T.MeshStandardMaterial({color:0xff4704,emissive:0x8e1b01})
 const white=new T.MeshStandardMaterial({color:0xffffff,emissive:0x777777})
 const dark=new T.MeshStandardMaterial({color:0x132133})
 const green=new T.MeshBasicMaterial({color:0x04ffd3})
 const marks=[]
 for(const sign of [-1,1]){
  const root=new T.Group()
  function ring(y,h,r,r2,m){
   const o=new T.Mesh(new T.CylinderGeometry(r2,r,h,16),m)
   o.position.y=y;root.add(o)
  }
  ring(.005,.39,.55,.55,dark);ring(.41,.58,.51,.39,orange);ring(.79,.21,.39,.35,white)
  ring(1.12,.46,.35,.25,orange);ring(2.21,1.74,.041,.041,dark);ring(3.18,.17,.086,.1,white)
  const flag=new T.Mesh(new T.BoxGeometry(.84,1.41,.054),orange)
  flag.position.set(-sign*.4,2.27,0);root.add(flag)
  for(const side of [-1,1]){
   const arrow=new T.Mesh(new T.BoxGeometry(.51,.147,.066),white)
   arrow.rotation.z=side*sign*.75;arrow.position.set(-sign*.39,2.28+side*.16,0);root.add(arrow)
  }
  for(const [i,[d,x]] of site.line.entries()){
   const o=root.clone()
   if(i===site.line.length-1)for(const m of o.children)if(m.material===orange)m.material=green
   o.position.set(x+site.width*sign,0,-d)
   scene.add(o);marks.push({o,i,d,sign})
  }
 }
 return (s,t)=>{
  for(const {o,i,d,sign} of marks){
   o.visible=d>=s.d-26&&d<s.d+165
   if(!o.visible)continue
   o.position.y=water(site,o.position.x,d,t)
   o.rotation.z=.117*Math.sin(1.8*t+sign+d)
   o.rotation.x=.094*Math.cos(1.6*t+d)
   o.scale.setScalar(i===s.gate?1.27:1)
  }
 }
}
function spray(scene,boat){
 const n=920,p=new T.BufferAttribute(new Float32Array(3*n),3)
 const g=new T.BufferGeometry();g.setAttribute('position',p)
 const mat=new T.PointsMaterial({color:0xe1fcff,size:.031,transparent:true,opacity:.81,depthWrite:false})
 mat.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`diffuseColor.a*=1.-smoothstep(.13,.5,length(gl_PointCoord-.5));
  #include <opaque_fragment>`)
 }
 const o=new T.Points(g,mat)
 boat.add(o);o.frustumCulled=false
 return (s,t)=>{
  o.visible=s.speed>3
  if(!o.visible)return
  const burst=clamp(s.speed/23)+s.impact+.32*clamp(s.surge)
  for(let i=0;i<n;i++){
   const f=(t*(2.1+.56*Math.sin(i))+i*.618)%1,j=i%2===0?1:-1
   const height=f*(1-f)*burst*(.49+.38*Math.cos(i*32))
   let x=j*(.22+f*(.65+.46*Math.sin(i*4.6))),z=-1.91+f*(2.79+Math.sin(i))
   let y=height+.13-.24*f
   if(i>510){
    const a=(s.stroke-f*.65)*Math.PI
    x=j*(.8+f*(.5+.4*Math.cos(i*9)))
    z=-.41-.5*Math.cos(a)*j+2.24*f
    y=j*Math.sin(a)>.64?height*1.82-.18*f:-5
   }
   p.setXYZ(i,x,y,z)
  }
  p.needsUpdate=true
 }
}

export async function buildKayak(scene,site,quality,renderer){
 const index=site.rank-1
 scene.fog=new T.FogExp2([0x53474b,0x7498ac,0x96bdda][index],[.0033,.0048,.0062][index])
 scene.add(new T.HemisphereLight(0xf3faff,0x78a2b6,1.69))
 const sun=new T.DirectionalLight([0xffcf88,0xffedce,0xffdfc6][index],2.47)
 sun.position.set(...[[.43,.15,-1],[-.74,.95,-.3],[.86,.58,-.44]][index]).normalize()
 const fill=new T.DirectionalLight(0xfff6e1,1.26);fill.position.set(-.45,.79,.52)
 scene.add(sun,fill)
 const ocean=await sea(scene,site,quality,renderer,sun.position)
 const terrain=rocks(scene,site),markers=navigation(scene,site)
 const gulls=seabirds(scene,Array.from({length:Math.ceil(site.length/164)},(_,i)=>[12*Math.sin(i),9+i%4,-47-164*i,16,5]))
 const boat=kayaker(scene),sprayTick=spray(scene,boat.root)
 const marker=new V()
 // Keep the camera ray above the advancing swell in either external view.
 function aboveCrest(camera,s,h,t,front){
  const eye=h+.36
  let y=camera.position.y
  for(const f of [.29,.43,.56,.69,.82,.95]){
   const x=lerp(s.x,camera.position.x,f),d=lerp(s.d,-camera.position.z,f)
   const needed=eye+(water(site,x,d,t,front)+.15-eye)/f
   y=(y+needed+Math.hypot(y-needed,.14))*.5
  }
  const lift=Math.min(2.3,y-camera.position.y)
  camera.position.y+=lift
  return lift
 }
 function draw(s,camera,cam,time,motion,orbit){
  const t=s.t||.23*Math.sin(time*1.32),{x,d,yaw}=s,front=nearestFront(site,d)
  const sample=(l,w=0)=>water(site,x+l*Math.sin(yaw)+w*Math.cos(yaw),d+l*Math.cos(yaw)-w*Math.sin(yaw),t,front)
  const nose=sample(1.53),tail=sample(-1.53),mid=sample(0)
  const h=.56*mid+.22*(nose+tail)+.015
  const pitch=Math.atan2(nose-tail,3.06),roll=Math.atan2(sample(0,.77)-sample(0,-.77),1.54)
  boat.root.position.set(x,h,-d)
  boat.root.rotation.set(pitch,-yaw,roll*.71-s.roll,'YXZ')
  boat.pose(s,cam===1);sprayTick(s,t)
  terrain(s);markers(s,t);gulls(t)
  const amp=motion?1:0
  const baseY=lerp(Math.max(.04,.55*h),h,.74*amp)
  const shake=s.impact*Math.sin(32*t)*amp
  const a=orbit-yaw*(cam===1?.9:.38)
  if(cam===1){
   camera.position.set(0,.82,-.119).applyQuaternion(boat.root.quaternion).add(boat.root.position)
   camera.position.y+=.012*amp*Math.sin(s.stroke*TAU)
   camera.rotation.set(-.235+pitch*.47*amp,a,(roll*.29-s.roll*.4)*amp,'YXZ')
   camera.fov=83
  }else if(cam===2){
   const angle=a+1.26+Math.sin(.39*t)*1.14
   const cx=x+5.86*Math.sin(angle),cz=-d+5.86*Math.cos(angle)
   const floor=water(site,cx,-cz,t,front)+.64
   camera.position.set(cx,Math.max(floor,1.65,h+1.64+.55*Math.sin(t*.77)),cz)
   aboveCrest(camera,s,h,t,front)
   camera.lookAt(x,h+.31,-d)
   camera.fov=47
  }else{
   const radius=5.19+clamp(s.speed/33)*.28
   camera.position.set(x+Math.sin(a)*radius,Math.max(1.79,baseY+2.55+.056*shake),-d+Math.cos(a)*radius)
   const lift=aboveCrest(camera,s,h,t,front)
   camera.rotation.set(-.29+.024*amp*pitch-.134*lift,a,(roll*.067-s.roll*.087+.009*shake)*amp,'YXZ')
   camera.fov=56+amp*clamp(s.speed/30)*3
  }
  if(camera.aspect<1)camera.fov+=Math.min(20,22*(1-camera.aspect))
  camera.updateProjectionMatrix();camera.updateMatrixWorld()
  const next=site.line[s.gate]
  if(next){
   marker.set(next[1],4.55,-next[0]).project(camera)
   const el=document.getElementById('kayTarget')
   el.hidden=cam===2||marker.z>1||Math.abs(marker.x)>.95||marker.y>.67||next[0]-d<4
   el.style.left=(50+50*marker.x)+'%';el.style.top=(50-50*marker.y)+'%'
  }else document.getElementById('kayTarget').hidden=true
  ocean.update(s,t,camera)
  renderer.render(scene,camera)
 }
 return {draw,dispose:ocean.dispose}
}
