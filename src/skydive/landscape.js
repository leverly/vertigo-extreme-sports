import {noise} from './topography.js'
import {terrain} from './biomes.js'
import {palm} from '../palms.js'
import * as T from 'three'
import {group,block,rod,mat} from '../athlete.js'
import {smooth} from '../physics.js'
const {sin,cos,PI,abs,hypot,min,floor}=Math,tau=PI*2
const basic=color=>new T.MeshBasicMaterial({color,side:T.DoubleSide})
function mesh(p,geo,material,x=0,y=0,z=0){
 const o=new T.Mesh(geo,material);p.add(o);o.position.set(x,y,z);return o
}
function clouds(scene,site,rng){
 const canvas=document.createElement('canvas')
 const size=256
 canvas.width=canvas.height=size
 const ctx=canvas.getContext('2d'),tex=ctx.createImageData(size,size)
 for(let i=0;i<size*size;i++){
   const x=(i%size)/size,z=floor(i/size)/size
   const grain=.55*noise(x*7,z*7)+.27*noise(x*15,z*15)+.13*noise(x*37,z*37)+.05*noise(x*83,z*83)
   const density=smooth(.08,.72,1-hypot(x-.5,z-.5)*2+.72*(grain-.5))
   const v=255*(.65+.52*grain+.42*(.5-z))
   tex.data.set([v,v+10,v+23,255*density*(.54+.51*grain)],i*4)
 }
 ctx.putImageData(tex,0,0)
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 const clouds=[]
 for(let i=0;i<87;i++){
   const a=i*2.4,d=240+rng()**1.46*4300,x=cos(a)*d,z=sin(a)*d-120
   const y=site.height*(.28+.79*rng()),w=min(.46*d,132+490*rng())
   const m=new T.SpriteMaterial({map,transparent:true,depthWrite:false,color:site.rank===3?0xffd0af:0xfffcff,opacity:site.rank===3?.34:.69})
   for(let j=0;j<5;j++){
     const o=new T.Sprite(m),sx=x+(rng()-.5)*w*.87,sz=z+(rng()-.5)*w*.69
     o.scale.set(w*(.56+.73*rng()),w*(.26+rng()*.43),1)
     o.position.set(sx,y+(rng()-.5)*.21*w,sz);scene.add(o);clouds.push([o,sx])
   }
 }
 return t=>{for(const [o,x] of clouds)o.position.x=x+site.wind*t*.51}
}
// Split the canopy by apparent height. Reverse order in the light mesh lets
// us change just two instance counts on descent. Keep all original transforms,
// all silhouettes, and the complete high-detail geometry for the shadow bake.
export function palmDetail(field,trees){
 const count=trees.count
 const far=new T.InstancedMesh(palm(true),trees.material,count)
 const sorted=Array.from({length:count},(_,i)=>{
  const m=new T.Matrix4(),color=new T.Color()
  trees.getMatrixAt(i,m);trees.getColorAt(i,color)
  return {m,color,altitude:m.getMaxScaleOnAxis()*32}
 }).sort((a,b)=>b.altitude-a.altitude)
 for(const [i,{m,color}] of sorted.entries()){
  trees.setMatrixAt(i,m);trees.setColorAt(i,color)
  far.setMatrixAt(count-i-1,m);far.setColorAt(count-i-1,color)
 }
 trees.computeBoundingSphere();far.computeBoundingSphere()
 far.visible=false;field.add(far)
 return altitude=>{
  let lo=0,hi=count
  while(lo<hi){
   const mid=(lo+hi)>>>1
   if(sorted[mid].altitude>=altitude)lo=mid+1
   else hi=mid
  }
  trees.count=lo;far.count=count-lo
  trees.visible=lo>0;far.visible=lo<count
 }
}
function airfield(scene,site,rng,pine){
 const field=group(scene,site.x,0,-site.d)
 const marking=color=>new T.MeshLambertMaterial({color,emissive:color,emissiveIntensity:.42,side:T.DoubleSide})
 const white=marking(0xfff9e1),orange=marking(0xff530d),ink=basic(0x202c36),R=site.radius
 // Concentric fabric panels and radial range markings.
 for(const [a,b,m] of [[0,2,orange],[2,3,white],[5,6,white],[6,8,orange],[.32*R,.349*R,white],[.64*R,.67*R,white],[R-2.6,R,orange],[R,R+1,white]]){
   mesh(field,new T.RingGeometry(a,b,128),m,0,.066,0).rotation.x=-PI/2
 }
 for(let i=0;i<32;i++){
   const g=group(field);g.rotation.y=tau*i/32
   block(g,white,0,.085,R-5,i%4?.48:1.33,.02,i%4?2:4.6)
   if(i%8===0){
     for(const sign of [-1,1])block(g,orange,sign*1.65,.09,R+9,1,.04,5.8).rotation.y=sign*.65
   }
 }
 const sock=group(field,R+13,6,7)
 rod(field,ink,.082,[R+13,0,7],[R+13,6,7])
 for(let i=0;i<6;i++)mesh(sock,new T.CylinderGeometry(.53-.056*i,.586-.056*i,.68,16),i%2?white:orange,0,.31+i*.68,0)
 const runway=mat(0x5b5b56)
 runway.polygonOffset=true;runway.polygonOffsetFactor=-2;runway.polygonOffsetUnits=-2
 white.polygonOffset=true;white.polygonOffsetFactor=-3;white.polygonOffsetUnits=-3
 block(field,runway,-211,.02,-43,32,.036,587)
 for(let i=0;i<30;i++)block(field,white,-211,.052,-329+i*19,.58,.015,9)
 for(const side of [-1,1]){
   block(field,white,-211+side*14.9,.055,-43,.26,.011,582)
   for(let i=0;i<9;i++)block(field,white,-221.4+i*2.6,.055,-43+side*270,1.56,.01,26)
 }
 // Villages, service roads, and stands of trees give scale as the field approaches.
 const island=site.id==='lagoon',alpine=site.id==='glacier'
 const trees=new T.InstancedMesh(alpine?new T.PlaneGeometry(.68,1):island?palm():new T.IcosahedronGeometry(.5),
   alpine?new T.MeshBasicMaterial({map:pine,alphaTest:.51,side:T.DoubleSide}):
   new T.MeshLambertMaterial({vertexColors:island,side:T.DoubleSide}),alpine?14800:7400)
 const houses=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),2200)
 const stamps=new T.InstancedMesh(new T.CircleGeometry(1,9),new T.MeshBasicMaterial({color:0x142018,transparent:true,depthWrite:false,opacity:.29}),7400)
 const o=new T.Object3D(),shade=new T.Color()
 let k=0,n=0
 for(let i=0;i<182;i++){
   const a=i*2.399,r=135+395*rng(),cx=r*cos(a),cz=r*sin(a)
   for(let j=0;j<40;j++){
     const x=cx+(rng()-.5)*97,z=cz+(rng()-.5)*92
     const distance=hypot(x,z)
     if(distance>565||distance<122||abs(x+211)<30||abs(abs(z)-305)<48||abs(x)<22&&abs(z)<306)continue
     if(island&&rng()>.13+.49*smooth(180,540,distance)||!island&&!alpine&&rng()>.18)continue
     const h=island?7+12*rng():alpine?6+16*rng():.6+3*rng()
     o.position.set(x,alpine?h*.475:island?-.18:.06*h,z);o.rotation.set(0,rng()*PI,0)
     if(alpine||island)o.scale.setScalar(h)
     else o.scale.set(h,h*.51,h*.77)
     shade.setHex(island?0xeefaff:alpine?(sin(z*.055)+cos(x*.038)>1.12?0xff9739:0x9ee3f4):0xb25436)
     shade.multiplyScalar((alpine?.85:.56)+rng()*.82)
     const count=alpine?2:1
     for(let j=0;j<count;j++){
       o.rotation.y+=PI*.5;o.updateMatrix()
       trees.setMatrixAt(k*count+j,o.matrix);trees.setColorAt(k*count+j,shade)
     }
     o.position.set(x-h*.31,.097,z+h*.26)
     o.rotation.set(-PI/2,0,.68);o.scale.set(h*.68,h*(island?.22:.34),1)
     o.updateMatrix();stamps.setMatrixAt(k++,o.matrix)
   }
 }
 stamps.count=k;trees.count=k*(alpine?2:1);field.add(trees,stamps)
 const detail=island?palmDetail(field,trees):null
 const part=(x,y,z,w,h,d,color,tilt=0)=>{
   o.position.set(x,y,z);o.rotation.set(0,0,tilt);o.scale.set(w,h,d);o.updateMatrix()
   houses.setMatrixAt(n,o.matrix);houses.setColorAt(n++,shade.setHex(color))
 }
 for(const sign of [-1,1]){
   part(79,.026,sign*305,574,.04,7,0x8f8574)
   for(let i=0;i<36;i++){
     const x=-165+14.3*i,z=sign*305
     part(x,.053,z,5,.011,.19,0xfffbea)
     if(rng()<.35)continue
     for(const s of [-1,1]){
       const tint=rng()>.43?0x9c3424:0x3e525e,h=3.5+3*rng(),pos=z+s*(15+6*rng())
       part(x,h*.5,pos,9,h,12,0xe3d2bb)
       for(const v of [-1,1]){
         part(x+v*2.35,h+.72,pos,5.12,.38,13,tint,-v*.33)
         part(x+v*2,h*.59,pos-s*6,2,1.48,.17,0x264052)
       }
     }
   }
 }
 houses.count=n;field.add(houses)
 const shadow=mesh(scene,new T.CircleGeometry(1,32),new T.MeshBasicMaterial({color:0x17212d,transparent:true,opacity:.33,depthWrite:false}))
 shadow.rotation.x=-PI/2
 // The beacon remains visible at altitude and retracts on final approach.
 const beacon=group(field)
 const halo=new T.MeshBasicMaterial({color:0xff5d16,transparent:true,depthWrite:false,side:T.DoubleSide})
 mesh(beacon,new T.CylinderGeometry(2,1.1,126,12),halo,0,63,0)
 const diamond=group(beacon,0,134,0)
 for(let i=0;i<4;i++){
   const edge=group(diamond);edge.rotation.z=i*PI/2+PI*.25
   block(edge,orange,0,10,0,22.9,3.6,2)
   block(edge,white,0,12.1,0,25,.86,2)
 }
 return (s,camera,t)=>{
   detail?.(camera.position.y)
   sock.rotation.z=-Math.sign(s.wind)*(1.96+.08*sin(5*t))
   sock.rotation.x=sin(3*t)*.13
   shadow.visible=!scene.userData.trackingShadow&&s.opening>.7&&s.y<101
   shadow.position.set(s.x-s.y*.18,.142,s.z+s.y*.12)
   shadow.scale.set(3.51,1.38,1);shadow.material.opacity=.41*smooth(101,4,s.y)
   beacon.visible=s.y>110
   beacon.scale.setScalar(smooth(110,376,s.y)*(1+.025*sin(t*3)))
   halo.opacity=.44+.14*sin(t*4)
   diamond.quaternion.copy(camera.quaternion)
 }
}
export async function landscape(scene,site){
 const loader=new T.TextureLoader()
 const sand=site.rank===3,alpine=site.rank===2
 const [ground,sea,rock,pine]=await Promise.all([sand?'sand':'meadow','water',...(alpine?['cliff','pine']:[])].map(async name=>{
   const map=await loader.loadAsync('media/'+name+'.png')
   map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
   if(name!=='pine')map.wrapS=map.wrapT=T.MirroredRepeatWrapping
   return map
 }))
 const haze=sand?0xf4b08b:alpine?0x92bce2:0x85d0ef
 scene.fog=new T.FogExp2(haze,sand?.000186:.000208)
 scene.background=new T.Color(haze)
 const sky=mesh(scene,new T.SphereGeometry(10300,48,32),new T.ShaderMaterial({
   side:T.BackSide,depthWrite:false,uniforms:{baseSun:{value:1},mist:{value:new T.Color(haze)},zenith:{value:new T.Color(sand?0x24587a:0x126bbb)}},
   vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec3 dir;uniform float baseSun;uniform vec3 mist,zenith;
    void main(){
      vec3 n=normalize(dir);float sun=max(0.,dot(n,normalize(vec3(.58,.4,-.63))));
      vec3 sky=mix(mist,zenith,pow(smoothstep(-.08,.66,n.y),.58));
      gl_FragColor=vec4(sky+baseSun*vec3(1.,.86,.65)*(.46*pow(sun,17.)+pow(sun,970.)),1.);
      #include <colorspace_fragment>
    }`
 }))
 sky.renderOrder=-5
 scene.add(new T.HemisphereLight(sand?0xffefe3:0xecf5ff,0xc4c9ce,1.74))
 const sun=new T.DirectionalLight(sand?0xffbd83:0xfff2d9,2.42)
 sun.position.set(45,56,-39);scene.add(sun)
 let seed=site.height
 const rng=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296
 terrain(scene,site,ground,sea,rock,pine)
 const field=airfield(scene,site,rng,pine),vapour=clouds(scene,site,rng)
 return (s,camera,clock)=>{
   sky.position.copy(camera.position);field(s,camera,clock);vapour(clock)
   sea.offset.x=clock*.004
 }
}
