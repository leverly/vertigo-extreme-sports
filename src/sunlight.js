import * as T from 'three'
import {cloudCover,bakeSun,sunlightGLSL,shaftsGLSL} from './sun-atlas.js'
import {riverMirror,waterGLSL} from './reflections.js'

// Each panorama has its own time of day. Values are linear-light intensities.
const lighting={
  // Direction towards the sun, key colour, illuminance, aerial perspective range
  sky:     [[.41,.43,-1],0xffd8a0,5.15,490],
  fjord:   [[.123,.52,-1],0xffead0,4.55,460],
  mesa:    [[.49,.51,-1],0xffbd77,5.65,555],
  ridge:   [[.31,.213,-1],0xffd29a,5.4,168],
  falls:   [[.24,.49,-1],0xffedcb,4.2,143],
  red:     [[.52,.36,-1],0xffb56a,5.45,184],
  lagoon:  [[.4,.86,-.81],0xffe5be,4.48,2160],
  glacier: [[.39,.54,-.87],0xffecd3,4.53,2420],
  dunes:   [[.56,.51,-.92],0xffbb7c,5.2,2370],
  port:    [[16,17,-13],0xffd297,3.98,125],
  yard:    [[16,30,-13],0xffead6,3.8,140],
  spire:   [[16,17,-13],0x77d6ff,2.35,230]
}
function decorate(m,key,change){
 const original=m.onBeforeCompile
 const cache=m.customProgramCacheKey()
 m.onBeforeCompile=function(shader,renderer){
   original.call(this,shader,renderer)
   change(shader)
 }
 m.customProgramCacheKey=()=>cache+'|sun-'+key
 m.needsUpdate=true
}
function sunDisk(sky,uniforms,night){
 if(night)return
 const material=sky.material
 if(material.uniforms.baseSun)material.uniforms.baseSun.value=0
 Object.assign(material.uniforms,{toSun:uniforms.toSun,sunTint:uniforms.sunTint})
 material.vertexShader='varying vec3 skyRay;\n'+material.vertexShader.replace('void main(){','void main(){skyRay=position;')
 material.fragmentShader='varying vec3 skyRay;uniform vec3 toSun,sunTint;\n'+material.fragmentShader.replace('#include <colorspace_fragment>',`
   vec3 skyView=normalize(skyRay);
   float gap=length(skyView-toSun);
   vec3 fringe=vec3(1.,.78,.51);
   gl_FragColor.rgb+=sunTint*(.31*exp(-gap*4.4)+.71*exp(-gap*17.));
   gl_FragColor.rgb+=fringe*(1.35*exp(-gap*63.)+11.*(1.-smoothstep(.006,.0095,gap)));
   #include <colorspace_fragment>
 `)
}

const varying=`
 varying vec3 worldP;
`
const film=`
 // Soft shoulder above diffuse white. Preserve micro-contrast in the fabric.
 vec3 peak=max(vec3(0.),outgoingLight-.65);
 outgoingLight=min(outgoingLight,vec3(.65))+.35*peak/(peak+.35);
`
const litFinish=`
 vec3 sunNormal=inverseTransformDirection(normal,viewMatrix);
 vec3 sunEye=normalize(cameraPosition-worldP);
 float visibility=directSun(worldP,sunNormal);
 float incidence=clamp(dot(sunNormal,toSun),0.,1.);
 float edge=pow(1.-clamp(dot(sunNormal,sunEye),0.,1.),3.);
`
const fabricFinish=`
 // Sky on the silhouette, warm forward scattering along the sunward fibres.
 float softness=smoothstep(.25,.62,roughness);
 float wrap=pow(max(dot(sunNormal,toSun)*.5+.5,0.),2.);
 float spec=clamp(dot(sunNormal,normalize(toSun+sunEye)),0.,1.);
 float lacquer=pow(spec,94.)*(1.-softness);
 outgoingLight+=sunTint*visibility*(.61*lacquer+edge*wrap*.36);
 vec3 glint=mix(vec3(.09,.17,.28),sunTint*.58,visibility*wrap);
 outgoingLight+=edge*glint*(.24+softness*.66);
 outgoingLight+=sunTint*visibility*pow(max(0.,dot(normalize(toSun+sunEye),sunNormal)),18.)*.114*softness;
`
const stoneFinish=`
 float sheen=pow(max(0.,dot(normalize(toSun+sunEye),sunNormal)),20.);
 outgoingLight+=sunTint*visibility*incidence*(.095*sheen+.16*edge);
`
const glassFinish=`
 vec3 V=normalize(cameraPosition-worldP);
 vec3 N=normalize(cross(dFdx(worldP),dFdy(worldP)));
 vec3 R=reflect(-V,N);
 float reflection=.21+.61*pow(1.-clamp(abs(dot(N,V)),0.,1.),3.);
 vec3 sheen=mix(vec3(.13,.19,.26),vec3(.47,.68,.95),smoothstep(-.5,.33,R.y));
 float gleam=pow(max(dot(toSun,R),0.),18.);
 outgoingLight=outgoingLight*.89+(sheen*reflection+sunTint*gleam*.8)*facadeLight;
`

function lightSurface(m,kind,uniforms,quality,planar){
 const isWater=kind==='water',lit=kind==='pbr'||kind==='rock'
 const scatter=kind==='rock'||kind==='pine'||isWater
 const steps=kind==='pine'?3:quality===2?12:7
 decorate(m,kind+'-'+quality+'-'+planar,shader=>{
   Object.assign(shader.uniforms,uniforms)
   shader.vertexShader=varying+shader.vertexShader.replace('#include <project_vertex>',`
     #include <project_vertex>
     vec4 placed=vec4(transformed,1.);
     #ifdef USE_INSTANCING
       placed=instanceMatrix*placed;
     #endif
     worldP=(modelMatrix*placed).xyz;
   `)
   const head=varying+sunlightGLSL+`
    uniform vec3 sunTint,waterSky;
    uniform float airRange,waveSize,facadeLight;
    uniform mat4 mirrorMatrix;
    uniform sampler2D mirrorTex;
   `+(scatter?(quality?'#define LIGHT_STEPS '+steps+'\n':'')+shaftsGLSL:'')+
     (isWater&&planar?'#define PLANAR\n':'')
   let shaderCode=shader.fragmentShader
   if(lit){
     shaderCode=shaderCode.replace('#include <lights_fragment_end>',`
       #include <lights_fragment_end>
       ${litFinish}
       reflectedLight.directDiffuse*=mix(.085,1.,visibility);
       reflectedLight.directSpecular*=mix(.036,1.,visibility);
       reflectedLight.indirectDiffuse*=mix(vec3(.79,.87,1.),vec3(1.),visibility);
     `)
   }
   const finish=kind==='pbr'?fabricFinish:kind==='rock'?stoneFinish:isWater?waterGLSL:kind==='windows'?glassFinish:`
     // Trees use paired cutouts. Their illumination depends on world position
     // and height in the crown, not the orientations of the cutout planes.
     float light=openness(worldP+toSun*sunTexel*1.5);
     outgoingLight*=mix(vec3(.37,.53,.74),vec3(.64,.72,.83)+sunTint*1.88,light);
     outgoingLight*=.66+.66*vMapUv.y;
   `
   shader.fragmentShader=head+shaderCode.replace('#include <opaque_fragment>',
     finish+film+'\n#include <opaque_fragment>').replace('#include <fog_fragment>',
     '#include <fog_fragment>\n'+(scatter?'gl_FragColor.rgb=sunAir(gl_FragColor.rgb,worldP);':''))
 })
}

// A six-face capture of local scenery is convolved once for rough surfaces.
// Neither the subject nor the scoring UI appears in its own reflection.
function surroundings(renderer,scene,site,sky,ground,sun,hemi,dir,quality){
 const env=new T.Scene(),dome=sky.clone()
 env.fog=scene.fog
 env.add(dome,hemi.clone())
 const distant=new T.DirectionalLight(sun.color,sun.intensity)
 distant.position.copy(dir)
 env.add(distant)
 for(const o of ground){
   if(o.isInstancedMesh)continue
   const proxy=new T.Mesh(o.geometry,o.material)
   proxy.matrixAutoUpdate=false
   proxy.matrix.copy(o.matrixWorld)
   env.add(proxy)
 }
 if(site.park)dome.position.set(0,5,-28)
 else if(site.sky)dome.position.set(0,site.height*.72,0)
 else if(site.wing)dome.position.set(0,site.height*.76,-site.length*.23)
 else dome.position.set(0,1,-15)
 let probe
 if(renderer.extensions.has('EXT_color_buffer_float')||renderer.extensions.has('EXT_color_buffer_half_float')){
   const pmrem=new T.PMREMGenerator(renderer)
   try{
     probe=pmrem.fromScene(env,0,.2,site.sky?12500:site.wing?5650:1750,
       {size:[64,128,256][quality],position:dome.position})
     scene.environment=probe.texture
     scene.environmentIntensity=site.id==='spire'?.54:site.park?.48:.77
   }finally{pmrem.dispose()}
 }
 return {env,dome,probe}
}

export function daylight(scene,renderer,site,quality){
 const night=site.id==='spire'
 const [direction,tone,power,range]=lighting[site.id]||lighting.sky
 const dir=new T.Vector3(...direction).normalize()
 if(site.wing){
   scene.fog.density*=.89
   scene.fog.color.multiplyScalar(.87)
 }
 scene.userData.trackingShadow=!site.park&&quality>0
 const sun=scene.children.find(o=>o.isDirectionalLight)
 const hemi=scene.children.find(o=>o.isHemisphereLight)
 const sky=scene.children.find(o=>o.isMesh&&o.material.isShaderMaterial&&o.material.side===T.BackSide)
 const ground=[],blockers=[],materials=new Map()
 let river
 sun.position.copy(dir).multiplyScalar(38)
 sun.color.setHex(tone);sun.intensity=power
 if(!night){
   hemi.color.setHex(site.id==='fjord'?0xaccfff:0xbddcff)
   hemi.groundColor.setHex(['red','mesa','dunes'].includes(site.id)?0xffb18a:0x9aabc7)
   hemi.intensity=site.park?1.33:1.2
 }
 scene.traverse(o=>{
   if(site.wing&&o.isSprite){
     o.material.opacity*=.68
     o.material.color.lerp(sun.color,.22)
   }
   if(!o.isMesh)return
   const m=o.material
   if(m.userData.sunWater){river=o;materials.set(m,'water')}
   else if(m.userData.sunGlass){
     materials.set(m,'windows')
     if(!night)blockers.push(o)
   }else if(m.isMeshLambertMaterial){
     materials.set(m,'rock')
     if(!m.emissiveIntensity||m.emissive.getHex()===0){ground.push(o);blockers.push(o)}
     o.receiveShadow=quality>0
   }else if(m.isMeshStandardMaterial){
     materials.set(m,'pbr')
     if(!site.park&&!o.isInstancedMesh){
       o.receiveShadow=quality>0
       // Small buckles, boot treads and line segments need no extra draw.
       if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere()
       const radius=o.geometry.boundingSphere.radius*Math.max(o.scale.x,o.scale.y,o.scale.z)
       if(radius>.096&&o.geometry.attributes.position.count>32)o.castShadow=quality>0
     }
   }else if(o.isInstancedMesh&&m.isMeshBasicMaterial&&m.map&&m.alphaTest>.1){
     materials.set(m,'pine');blockers.push(o)
   }
 })
 const {target,uniforms}=bakeSun(scene,site,renderer,dir,quality,blockers)
 const clouds=cloudCover()
 uniforms.sunTime={value:0}
 uniforms.cloudGaps={value:clouds}
 uniforms.cloudScale={value:new T.Vector2(site.wing?2.58:site.sky?1.61:1.2,
   night?0:site.park?.18:site.rank===3?.34:.58)}
 uniforms.waterSky={value:scene.fog.color}
 uniforms.sunTint={value:sun.color}
 uniforms.airRange={value:range}
 uniforms.beamTint={value:sun.color.clone().multiplyScalar(site.id==='fjord'?.345:.35)}
 uniforms.waveSize={value:site.sky?162:site.wing?31:site.park?39:15}
 uniforms.facadeLight={value:night?.095:1}
 sunDisk(sky,uniforms,night)
 const {env,dome,probe}=surroundings(renderer,scene,site,sky,ground,sun,hemi,dir,quality)
 const mirror=river&&riverMirror(renderer,env,dome,river.userData.level,site.sky||site.park?0:quality)
 if(mirror)Object.assign(uniforms,mirror.uniforms)
 for(const [m,kind] of materials)lightSurface(m,kind,uniforms,quality,!!mirror?.uniforms.mirrorTex.value)
 const tracking=scene.userData.trackingShadow
 if(tracking){
   renderer.shadowMap.enabled=true
   renderer.shadowMap.type=T.PCFSoftShadowMap
   scene.add(sun.target)
   sun.castShadow=true
   sun.shadow.mapSize.setScalar(quality===2?1024:512)
   sun.shadow.bias=-.00008
   sun.shadow.normalBias=.006
   sun.shadow.intensity=.83
 }
 let radius=0
 return {
   update(s){
     uniforms.sunTime.value=s.t
     if(!tracking)return
     const r=site.sky&&s.t<2?8:2.8+(s.opening||0)*5.4
     if(radius!==r){
       radius=r
       Object.assign(sun.shadow.camera,{left:-r,right:r,bottom:-r,top:r,near:1,far:145})
       sun.shadow.camera.updateProjectionMatrix()
     }
     sun.target.position.set(s.x,s.y+.38+2*(s.opening||0),s.z)
     sun.position.copy(sun.target.position).addScaledVector(dir,38)
   },
   reflect(camera){mirror?.render(camera)},
   dispose(){mirror?.dispose();target.dispose();clouds.dispose();probe?.dispose();scene.environment=null}
 }
}

