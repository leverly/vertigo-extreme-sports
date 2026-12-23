import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {group,rod,mat} from '../athlete.js'
import {smooth} from '../physics.js'
import {tyreRadius} from './dynamics.js'

const tau=2*Math.PI
// Exact box integral over a periodic paint stripe. The arc is in revolutions,
// so a wide shutter covers many tread blocks but only part of a rim decal.
// Integrating across the wrap also avoids a seam at the back of the tyre.
const bands=`
 float bandIntegral(float t,float w){return floor(t)*w+min(fract(t),w);}
 float stripe(float t,float w,float arc){
  float halfSpan=max(.0002,arc*.5);
  return (bandIntegral(t+halfSpan,w)-bandIntegral(t-halfSpan,w))/(2.*halfSpan);
 }`
function finish(material,exposure,pattern){
 material.onBeforeCompile=shader=>{
  shader.uniforms.wheelArc=exposure
  shader.vertexShader='varying vec3 wheelP;\n'+shader.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\nwheelP=position;')
  shader.fragmentShader='varying vec3 wheelP; uniform float wheelArc;\n'+bands+"\n"+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   {
    float t=atan(wheelP.z,wheelP.y)/6.2831853;
    float shutter=max(wheelArc,.7*length(fwidth(normalize(wheelP.yz)))/6.2831853);
    ${pattern}
   }
  `)
 }
 material.customProgramCacheKey=()=>pattern
 return material
}
const rimPattern=`
 float enamel=stripe(t,.23,shutter)+stripe(t-.285,.048,shutter);
 float white=stripe(t-.246,.021,shutter);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.116,.006),enamel);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.94,.91,.78),white);
`
// One asymmetric sidewall flash gives the eye a once-per-turn reference.
// Broad stripes remain readable after individual spoke gaps disappear.
const sidewallPattern=`
 float radius=length(wheelP.yz);
 float band=smoothstep(.251,.258,radius)*(1.-smoothstep(.29,.296,radius));
 float label=stripe(t-.07,.16,shutter)+stripe(t-.27,.035,shutter);
 float tick=stripe(t-.237,.022,shutter);
 diffuseColor.rgb+=band*(vec3(.016)+label*vec3(.98,.215,.014)+tick*vec3(.85,.79,.62));
`
const treadPattern=`
 float knobs=stripe((t+.015*abs(wheelP.x)*15.)*36.,.55,36.*shutter);
 float clay=stripe(t-.09,.085,shutter)+.5*stripe(t+.28,.141,shutter);
 diffuseColor.rgb*=.72+.47*knobs;
 diffuseColor.rgb+=clay*vec3(.18,.106,.051);
`

export function wheel(parent,z,front,{black,alloy,steel,paint}){
 const axle=group(parent,0,tyreRadius,z),hub=group(axle)
 axle.name=front?'front axle':'rear axle'
 hub.name=front?'front wheel':'rear wheel'
 const width=front?.053:.068,arc={value:0}
 function part(geo,m,x=0){
  const o=new T.Mesh(geo,m);hub.add(o);o.position.x=x;return o
 }
 function ring(radius,tube,m,x=0){
  const torus=new T.TorusGeometry(radius,tube,10,64)
  torus.scale(1,1,width/.059);torus.rotateY(Math.PI/2)
  return part(torus,m,x)
 }
 ring(.281,.059,finish(black.clone(),arc,sidewallPattern))
 ring(.229,.019,finish(mat(0x434657,.45,.32),arc,rimPattern))
 ring(.238,.005,paint)
 ring(.113,.014,alloy,.051);ring(.088,.009,steel,-.052)
 rod(hub,alloy,.041,[-.096,0,0],[.096,0,0])
 const tread=[],spokes=[],down=new T.Vector3(0,1,0)
 for(let i=0;i<36;i++){
  const a=i*tau/36
  for(let side=-1;side<=1;side++){
   const r=side?.318:tyreRadius-.0135
   const k=new T.BoxGeometry(width*.78,.027,.035)
   k.rotateZ(-side*.68);k.translate(side*width*.74,r,0);k.rotateX(a+(side?.075:0));tread.push(k)
  }
  const sign=i%2?1:-1,b=a+sign*.42
  const start=new T.Vector3(sign*.038,.03*Math.cos(b),.03*Math.sin(b)),end=new T.Vector3(0,.229*Math.cos(a),.229*Math.sin(a))
  const spoke=new T.CylinderGeometry(.0024,.0024,start.distanceTo(end),5)
  spoke.applyQuaternion(new T.Quaternion().setFromUnitVectors(down,end.clone().sub(start).normalize()))
  spoke.translate(...start.lerp(end,.5).toArray());spokes.push(spoke)
 }
 const knobs=part(mergeGeometries(tread),finish(mat(0x262528,.02,.88),arc,treadPattern))
 const wire=part(mergeGeometries(spokes),alloy.clone())
 // At one or more full pattern repeats per frame, unresolved wire spokes
 // become a radial veil. The hub, rotor, rim paint and tyre still rotate.
 const veil=part(new T.RingGeometry(.039,.227,56).rotateY(Math.PI/2),
  finish(new T.MeshBasicMaterial({color:0xd2c9bd,side:T.DoubleSide}),arc,`
    float r=length(wheelP.yz);
    float sweep=stripe(t-.17+.021/r,.138,shutter)+stripe(t+.34-.013/r,.086,shutter);
    diffuseColor.a*=min(.56,.028/r)*(.82+.63*sweep);`))
 const rubber=ring(.298,.054,finish(mat(0x212127,.03,.86),arc,treadPattern))
 for(const obj of [wire,knobs,veil,rubber]){
  obj.material.transparent=true
  obj.material.depthWrite=false
  obj.material.forceSinglePass=true
 }
 function rotate(angle,rate,shutter){
  // Stagger the two sidewall markings. As a single wheel turn approaches
  // the sampling limit, blend even the paint into a continuous annulus.
  hub.rotation.x=(front?2.1:0)-angle
  const span=rate*shutter/tau
  arc.value=span+(1-span)*smooth(.18,.25,span)
  const blur=smooth(.18,1.05,arc.value*36)
  for(const o of [wire,knobs]){
   o.visible=blur<1;o.material.opacity=1-blur
  }
  for(const o of [veil,rubber]){
   o.visible=blur>0;o.material.opacity=blur
  }
 }
 return {axle,rotate}
}
