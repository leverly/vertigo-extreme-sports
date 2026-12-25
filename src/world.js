import {windTab} from './wind-tab.js'
import {airflow} from './airflow.js'
import {surfaceTrace} from './surface-trace.js'
import {framing} from './viewport.js'
import {bufferRatio} from './frame-budget.js'
import {optics} from './optics.js'
import {buildWire} from './highwire/course.js'
import {buildSnow} from './snowboard/course.js'
import {buildKayak} from './kayak/scene.js'
import {buildJet} from './jetski/scene.js'
import {buildSurf} from './surf/scene.js'
import {buildGP} from './f1/world.js'
import {buildMoto} from './moto/course.js'
import {daylight} from './sunlight.js'
import * as T from 'three'
import {skydiveScene} from './skydive/diver.js'
import {buildCity} from './parkour/city.js'
import {environment} from './terrain.js'
import {athlete,sharedPrimitives} from './athlete.js'
import {clamp,smooth,lerp} from './physics.js'
import {imageURL} from './images.js'

if(globalThis.vertigoImages)T.DefaultLoadingManager.setURLModifier(imageURL)

function cord(scene){
 const N=92,M=9,vertices=new Float32Array((N+1)*M*3),idx=[],colors=[]
 for(let j=0;j<=N;j++)for(let i=0;i<M;i++){
   const k=j*M+i,next=j*M+(i+1)%M
   const tint=new T.Color(j<4||j>88?0xff9a28:j%6===0?0x868174:0x232830)
   colors.push(...tint.toArray())
   if(j>0)idx.push(k-M,k,next,next,next-M,k-M)
 }
 const g=new T.BufferGeometry()
 g.setIndex(idx)
 g.setAttribute('position',new T.BufferAttribute(vertices,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 const rope=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}))
 rope.frustumCulled=false;scene.add(rope)
 const anchor=new T.Vector3(0,-.08,-.09),a=new T.Vector3(),b=a.clone(),c=a.clone(),d=a.clone()
 const x=new T.Vector3(1,0,0),t=a.clone(),n=a.clone(),v=a.clone()
 return (foot,s)=>{
   const dist=anchor.distanceTo(foot)
   const slack=clamp(1-dist/s.length),drop=slack*s.length*.48
   const bent=Math.min(1,slack*6)
   a.copy(anchor);b.lerpVectors(anchor,foot,.3);c.lerpVectors(anchor,foot,.7);d.copy(foot)
   c.y-=drop*1.27;b.y-=drop*1.27
   b.z-=bent*.35;c.z-=bent*(.26+s.t*.14);c.x+=bent*.7*Math.sin(s.t*2)
   const curve=new T.CubicBezierCurve3(a,b,c,d)
   for(let j=0;j<=N;j++){
     const u=j/N,p=curve.getPoint(u),r=(.027+.008*(j%2))*(1-s.stretch*.31)
     curve.getTangent(u,t)
     n.crossVectors(t,x).normalize();v.crossVectors(t,n).normalize()
     for(let i=0;i<M;i++){
       let alpha=i/M*2*Math.PI,cs=Math.cos(alpha)*r,sn=Math.sin(alpha)*r
       g.attributes.position.setXYZ(j*M+i,p.x+n.x*cs+v.x*sn,p.y+n.y*cs+v.y*sn,p.z+n.z*cs+v.z*sn)
     }
   }
   g.attributes.position.needsUpdate=true;g.computeVertexNormals()
 }
}

export class World{
 constructor(canvas){
   this.renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})
   this.camera=new T.PerspectiveCamera(60,1,.035,1700)
 }
 resize(quality,scale=1){
   const w=Math.max(innerWidth,1),h=Math.max(innerHeight,1)
   const ratio=bufferRatio(w,h,devicePixelRatio,quality,scale)
   const canvas=this.renderer.domElement
   if(canvas.width!==Math.floor(w*ratio)||canvas.height!==Math.floor(h*ratio)||this.renderer.getPixelRatio()!==ratio){
     this.renderer.setDrawingBufferSize(w,h,ratio)
   }
   this.camera.aspect=w/h
 }
 async load(site,prefs){
   this.resize(prefs.quality)
   if(this.site===site&&this.lightQuality===prefs.quality)return
   this.tick?.dispose?.()
   // The composite contains no site-specific textures. Reuse its shader
   // and multisampled buffers across stages at the same quality.
   const composite=site.f1?0:prefs.quality
   if(composite!==this.composite){
     this.optics?.dispose()
     this.optics=composite?optics(this.renderer,composite):null
     this.composite=composite
   }
   this.lighting?.dispose();this.lighting=null
   this.lightQuality=prefs.quality
   this.site=null
   if(this.scene){
     const resources=new Set()
     if(this.scene.environment)resources.add(this.scene.environment)
     this.scene.traverse(o=>{
       if(o.isInstancedMesh||o.isReflector)o.dispose()
       if(o.shadow)o.shadow.dispose()
       if(o.geometry&&!sharedPrimitives.has(o.geometry))resources.add(o.geometry)
       if(o.material){
         resources.add(o.material)
         if(o.material.map)resources.add(o.material.map)
         if(o.material.userData.detailMap)resources.add(o.material.userData.detailMap)
         if(o.material.uniforms?.tex)resources.add(o.material.uniforms.tex.value)
       }
     })
     resources.forEach(r=>r.dispose())
   }
   this.scene=new T.Scene()
   this.airflow=null
   this.trace=surfaceTrace(this.scene,site)
   this.renderer.shadowMap.enabled=!!site.park
   this.camera.near=site.sky?.18:.035
   if(site.wire){
     this.camera.far=1700
     this.tick=await buildWire(this.scene,site)
     this.human=this.rope=null
     this.lightScene(site)
     return
   }
   if(site.kayak){
     this.camera.far=1100
     this.tick=await buildKayak(this.scene,site,prefs.quality,this.renderer)
     this.human=this.rope=null
     this.site=site
     return
   }
   if(site.jetski||site.surf||site.f1){
     this.camera.far=1700
     this.tick=await (site.jetski?buildJet:site.surf?buildSurf:buildGP)(this.scene,site,prefs.quality)
     this.human=this.rope=null
     this.site=site
     return
   }
   if(site.snow||site.moto||site.sky){
     this.camera.far=site.snow||site.moto?1700:12500
     this.tick=site.snow?await buildSnow(this.scene,site,prefs.quality):site.moto?await buildMoto(this.scene,site,prefs.quality):await skydiveScene(this.scene,site)
     this.human=this.rope=null
     this.lightScene(site)
     return
   }
   if(site.park){
     this.camera.far=930
     this.tick=await buildCity(this.scene,site,this.renderer,prefs)
     this.lightScene(site)
     return
   }
   this.camera.far=site.wing?5600:1700
   if(site.wing){
     this.tick=await valley(this.scene,site)
     this.human=pilot(this.scene)
     this.trails=slipstream(this.scene,this.human)
     this.rope=null
     this.lightScene(site)
     return
   }
   this.tick=await environment(this.scene,site)
   this.trails=null
   this.human=athlete(this.scene)
   this.rope=cord(this.scene)
   this.lightScene(site)
 }
 lightScene(site){
   this.lighting=daylight(this.scene,this.renderer,site,this.lightQuality)
   this.site=site
 }
 draw(s,cam,time,charge,motion,orbit,shutter){
   this.camera.zoom=framing(s.site,cam,this.camera.aspect)
   this.trace?.draw(s,this.replayFrames)
   this.airflow??=airflow(this.scene,this.camera,s.site,this.lightQuality)
   this.airflow(s,motion)
   this.optics?.begin()
   this.drawWorld(s,cam,time,charge,motion,orbit,shutter)
   this.optics?.present(this.camera,s,cam,motion)
 }
 drawWorld(s,cam,time,charge,motion,orbit,shutter){
   if(s.site.kayak)return this.tick.draw(s,this.camera,cam,time,motion,orbit)
   if(s.site.f1){
     this.tick(s,this.camera,cam,time,motion,orbit)
     this.tick.render(this.renderer,this.scene,this.camera,s,cam,motion)
     return
   }
   if(s.site.jetski||s.site.surf){
     this.tick(s,this.camera,cam,time,motion,orbit)
     this.renderer.render(this.scene,this.camera)
     return
   }
   this.lighting.update(s)
   if(s.site.wire||s.site.snow||s.site.moto||s.site.sky){
     this.tick(s,this.camera,cam,time,motion,orbit,shutter)
     if(s.site.moto||s.site.wire)this.lighting.reflect(this.camera)
     this.renderer.render(this.scene,this.camera)
     return
   }
   if(s.site.park)return this.tick(s,this.camera,cam,time,motion,orbit)
   if(s.site.wing)return flightView(this,s,cam,time,motion,orbit)
   const camera=this.camera,{x,y,z,t,speed,roll}=s
   const foot=this.human.pose(s,charge,t||time,motion)
   this.human.ankleTag??=windTab(this.human.legs[0].knee,[-.06,-.339,.041],.29,.038,1)
   this.human.ankleTag(s,motion)
   this.rope(foot,s)
   this.human.root.visible=cam!==1
   const dive=smooth(.16,2.4,t),stretch=smooth(s.length*.54,s.length,-y),rush=clamp(speed/129)
   const amp=motion?1:0,sway=Math.sin((t||time)*.83)*amp
   if(cam===0){
    // Sweep sideways as the cord pulls taut, before the feet pass above the head.
    const swing=smooth(.05,1.26,t),pull=smooth(s.length*.29,s.length*1.04,-y)
    const az=.24+orbit+swing*(.77+.14*Math.sin(t*.64)+1.48*pull)+.71*s.tuck
    const dist=3.09+.48*dive+.21*stretch+.22*amp*smooth(1,3.8,s.load)
    const elev=.3+(.62*rush+.11*dive)*(.72+.28*amp)*(1-pull)-.34*pull-.42*roll*swing-.19*s.tuck
    const dx=Math.sin(az)*Math.cos(elev)*dist,dz=Math.cos(az)*Math.cos(elev)*dist
    camera.position.set(x+dx+.039*sway,y+Math.sin(elev)*dist+.019*amp*Math.sin((t||time)*1.47),z+dz)
    camera.lookAt(x,y+.02+(1-dive)*.083,z)
    camera.rotateZ(roll*-.068*amp)
    camera.fov=54+10*rush*amp
   }else if(cam===1){
    const p=this.human.head.getWorldPosition(new T.Vector3())
    camera.position.copy(p)
    camera.rotation.set(-.46-1.01*dive+.41*stretch+.18*Math.sin(t*1.8)*stretch,orbit,-roll*.33*amp,'YXZ')
    camera.fov=82+13*rush*amp
   }else{
    const az=1.68+orbit+Math.sin(t*.31)*(.93-.41*stretch)+.86*stretch
    const d=4.28+2.32*dive
    camera.position.set(x+Math.sin(az)*d,y+1.21+2.48*Math.cos(t*.9)*dive-stretch*(3.8+3.1*roll),z+Math.cos(az)*d)
    camera.lookAt(x,y,z)
    camera.fov=43+5*rush
   }
   if(motion&&s.load>1.6)camera.rotateZ((s.load-1.6)*Math.sin(t*17)*.0028)
   camera.updateProjectionMatrix()
   this.tick(t||time,camera)
   this.lighting.reflect(camera)
   this.renderer.render(this.scene,camera)
 }
}

import {valley} from './valley.js'
import {pilot,slipstream} from './pilot.js'
function flightView(world,s,cam,time,motion,orbit){
 const {human,camera}=world,{x,y,z,t,roll,opening:f}=s
 const clock=t||time
 human.pose(s,clock,cam===1,motion)
 world.trails(s,motion&&cam!==1)
 const turn=orbit-s.yaw*.6,amp=motion?1:0
 const breath=.016*amp*Math.sin(clock*2.5)
 const rush=clamp((s.speed-105)/108)
 if(cam===0){
   const dist=lerp(3.59,11.4,f)
   const pitch=lerp(.703+(s.gamma-.32)*.75,.44+smooth(55,12,s.y)*.28,f)
   const dx=Math.sin(turn)*Math.cos(pitch)*dist,dz=Math.cos(turn)*Math.cos(pitch)*dist
   camera.position.set(x+dx+.37*(1-f),y+.29+Math.sin(pitch)*dist+f*3.12+breath,z+dz)
   camera.lookAt(x+.11*s.roll*(1-f),y+.89+f*2.39,z)
   camera.rotateZ(-s.roll*.178*amp)
   camera.fov=58+6*rush*amp
 }else if(cam===1){
   camera.position.copy(human.head.getWorldPosition(new T.Vector3()))
   camera.rotation.set(-lerp(s.gamma,.49,f),orbit-s.yaw,-roll*.53*amp,'YXZ')
   camera.fov=75+10*rush*amp
 }else{
   const d=4.15+7.95*f,a=orbit-s.yaw+2.04+.86*Math.sin(.36*t)+.95*f
   camera.position.set(x+Math.sin(a)*d,y+2.67+Math.sin(t*.69)*.71+f*3.4,z+Math.cos(a)*d)
   camera.lookAt(x,y+.34+f*3.22,z);camera.fov=46
 }
 camera.updateProjectionMatrix()
 world.tick(s,camera,cam)
 world.lighting.reflect(camera)
 world.renderer.render(world.scene,camera)
}
