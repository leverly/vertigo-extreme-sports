// World-space tyre, edge and wake marks. 60 contact samples/s. No trail
// data is stored in saves or fed back to the integrator. A seek uses only
// the selected clip's past, never the camera's previous display frame.
import * as T from 'three'
import {clamp,smooth} from './physics.js'
import {position} from './f1/circuits.js'
import {road,center} from './moto/ride.js'
import {line,snowY,inGap} from './snowboard/run.js'
import {seaHeight} from './jetski/race.js'
import {water,nearestFront} from './kayak/paddle.js'
import {swellRow,surface} from './surf/water.js'

const rows=96,period=2
export class TrackHistory{
 slots=Array.from({length:rows},()=>({}))
 write(s){
  if(s.n%period)return
  const r=this.slots[s.n/period%rows]
  r.n=s.n;r.t=s.t;r.d=s.d;r.x=s.x;r.offset=s.offset;r.lane=s.lane;r.turn=s.turn
  r.impact=s.impact;r.drive=s.drive;r.brake=s.brake;r.steer=s.steer;r.edge=s.edge
  r.slip=s.slip;r.reset=s.reset;r.air=s.air;r.v=s.v;r.stroke=s.stroke
 }
 clear(){for(const r of this.slots)r.n=-1}
 at(n,frames){
  const r=frames?frames[n]:this.slots[n/period%rows]
  return r?.n===n?r:null
 }
}

const vs=`
 attribute vec3 track;
 varying vec3 tint;
 void main(){
  tint=track;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`
const fs=`
 varying vec3 tint;
 uniform float kind;
 uniform vec3 base,lit;
 float hash(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
 }
 void main(){
  float u=tint.x, v=tint.y, r=abs(u);
  float grain=hash(floor(vec2(u*27.,v*42.)));
  float a=tint.z*(1.-smoothstep(.64,.99,r+.12*grain));
  vec3 color=base;
  if(kind<.5){
   // Compressed snow with a narrow sunlit ridge on the outside edge.
   float edge=smoothstep(.32,.51,r+.08*grain);
   color=mix(base,lit,edge);
   a*=.63+.26*grain+.09*sin(15.*v+u);
  }else if(kind<1.5){
   // Alternating, angled tread blocks. Filter the fine pattern at distance.
   float lug=fract(v*6.6-.29*r+step(0.,u)*.36);
   float tread=smoothstep(.19,.28,lug)*(1.-smoothstep(.68,.76,lug));
   a*=(.31+.56*mix(tread,.5,smoothstep(.015,.09,fwidth(v)))+.13*grain);
  }else if(kind<2.5){
   a*=.46+.38*grain+.16*sin(u*41.);
  }else{
   float curl=.13*sin(4.3*v+u*5.)+.17*cos(2.7*v-3.*u);
   float foam=hash(floor(vec2(12.*(u+curl),13.*v)));
   color=mix(base,lit,grain);
   a*=smoothstep(.18,.92,foam*.56+.44*grain+curl+.25*(1.-r));
  }
  gl_FragColor=vec4(color,a);
  #include <colorspace_fragment>
 }`

export function surfaceTrace(scene,site){
 if(!(site.moto||site.snow||site.f1||site.surf||site.kayak||site.jetski))return null
 const rain=site.f1&&site.rank===3
 const kind=site.snow?0:site.moto?1:site.f1&&!rain?2:3
 const strips=kind===3||site.f1?2:1,vertices=rows*2*strips
 const pos=new T.BufferAttribute(new Float32Array(vertices*3),3).setUsage(T.DynamicDrawUsage)
 const coord=new T.BufferAttribute(new Float32Array(vertices*3),3).setUsage(T.DynamicDrawUsage)
 const idx=new T.BufferAttribute(new Uint16Array(vertices*3),1).setUsage(T.DynamicDrawUsage)
 const geom=new T.BufferGeometry()
 geom.setAttribute('position',pos);geom.setAttribute('track',coord);geom.setIndex(idx)
 const base=[site.rank===3?0x123463:0x487294,0x361e10,0x111118,0x83d9e2][kind]
 const material=new T.ShaderMaterial({
  uniforms:{kind:{value:kind},base:{value:new T.Color(base)},lit:{value:new T.Color(0xf2fcff)}},
  vertexShader:vs,fragmentShader:fs,side:T.DoubleSide,transparent:true,depthWrite:false,
  polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2
 })
 material.forceSinglePass=true
 const mesh=new T.Mesh(geom,material)
 mesh.visible=false;mesh.frustumCulled=false;mesh.renderOrder=1;scene.add(mesh)
 const buffer=new TrackHistory(),vec=new T.Vector3()
 function draw(s,frames){
  mesh.visible=false
  if(!s.n||s.reset)return
  let size=0,count=0,previous=null,visible=false
  for(let i=0;i<rows;i++){
   const n=Math.floor((s.n-1)/period)*period-period*(i-1)
   const r=i===0?s:buffer.at(n,frames)
   if(!r||r.reset||r.d>s.d+.01||s.d-r.d>48)break
   const age=s.t-r.t
   const ground=!(r.air||site.snow&&inGap(site,r.d))
   const wake=site.jetski||site.kayak
   const row=site.surf?swellRow(site,r.d,s.t):null
   const f=site.kayak?nearestFront(site,r.d):0
   for(let j=0;j<strips;j++){
    const side=j?1:-1
    const start=count
    for(const edge of [-1,1]){
     let alpha
     if(site.snow){
      const cut=Math.abs(r.edge)
      const w=.18+.16*cut+.42*r.brake+.09*r.impact
      const x=line(site,r.d)+r.offset+edge*w
      vec.set(x,snowY(site,r.d)+.021,-r.d)
      alpha=.48+.34*cut+.16*r.brake
     }else if(site.moto){
      const x=r.offset+edge*(.133+.05*Math.abs(r.steer))
      vec.set(center(site,r.d)+x,road(site,r.d,x)+.022,-r.d)
      alpha=.57+.28*Math.abs(r.steer)
     }else if(site.f1){
      const p=position(site,r.d,r.offset+side*.81+edge*(rain?.22+.7*age:.185))
      vec.set(p.x,p.y+.023,p.z)
      alpha=rain?.29:clamp(r.slip+.6*r.impact+(r.drive<0?.47:0))
     }else if(wake){
      const jet=site.jetski
      const width=(jet?.32:.13)+(jet?1.6:.41)*age
      const spread=(jet?.42:.21)+(jet?3.1:1.26)*age
      const x=r.x+side*spread+edge*width
      const h=jet?seaHeight(site,x,r.d,s.t):water(site,x,r.d,s.t,f)
      vec.set(x,h+(jet?.051:.03),-r.d)
      alpha=jet?.67+.3*r.impact:.54+.27*Math.cos(r.stroke*Math.PI)*side
     }else{
      const drift=side*(.14+age*1.37)+edge*(.17+.94*age)
      surface(vec,row,clamp(r.lane+drift/row.h,.001,.998))
      vec.x+=.039;vec.y+=.043
      alpha=.46+.5*clamp(Math.abs(r.turn)*1.7)
     }
     const power=alpha*smooth(0,site.kayak?2:7,r.v)*(1-smooth(.07,rain?.55:kind===3?1.3:1.55,age))
     if(power>.001&&ground)visible=true
     pos.setXYZ(count,vec.x,vec.y,vec.z)
     coord.setXYZ(count++,edge,r.d,power)
    }
    if(ground&&previous&&previous.d-r.d<2.2){
     const a=start-strips*2
     idx.array[size++]=a;idx.array[size++]=a+1;idx.array[size++]=start
     idx.array[size++]=start;idx.array[size++]=a+1;idx.array[size++]=start+1
    }
   }
   previous=ground?r:null
  }
  if(!size||!visible)return
  geom.setDrawRange(0,size)
  pos.needsUpdate=coord.needsUpdate=idx.needsUpdate=true
  mesh.visible=true
 }
 return {draw,buffer,mesh}
}
