import * as T from 'three'
import {cloudCover,bakeSun,sunlightGLSL,shaftsGLSL} from './sun-atlas.js'
import {riverMirror,waterGLSL} from './reflections.js'

// Each panorama has its own time of day. Values are linear-light intensities.
const lighting={
  towers:  [[-.88,.18,-1],0xffc18a,5.1,465],
  cascade: [[.39,.68,-1],0xffefce,4.6,196],
  rift:    [[.52,.36,-1],0xffb56a,5.45,345],
  powder:  [[.71,.52,-.83],0xffe2bc,4.3,365],
  serac:   [[.9,.85,-.34],0xfff6ec,3.6,520],
  aurora:  [[-.64,.68,-.7],0x93bcff,2.27,445],
  timber:  [[-.78,.72,-.37],0xffe4b8,4.1,465],
  badlands:[[.80,.43,-.92],0xffc082,5.4,610],
  summit:  [[-.75,.59,-.53],0xffe7cc,4.25,560],
  // Direction towards the sun, key colour, illuminance, aerial perspective range
  sky:     [[.41,.56,-1],0xffe4b4,5.35,570],
  fjord:   [[.123,.52,-1],0xffdbac,4.85,490],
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
   gl_FragColor.rgb+=sunTint*(.21*exp(-gap*4.4)+.64*exp(-gap*17.));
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
 vec2 pane=floor(vMapUv*vec2(12.,36.));
 float tilt=.004*sin(dot(pane,vec2(31.1,7.32)));
 vec2 skyUV=vec2(.55+atan(R.x,-R.z)/2.45,.43+asin(clamp(R.y,-1.,1.))*.84)+tilt;
 vec3 mirror=texture2D(skyline,skyUV).rgb;
 float reflection=.16+.53*pow(1.-clamp(abs(dot(N,V)),0.,1.),2.);
 if(facadeLight<.5){
   vec3 district=mix(vec3(.006,.032,.164),vec3(.145,.012,.113),.5+.5*sin(worldP.x*.2+worldP.z*.13));
   outgoingLight*=mix(.53,1.04,smoothstep(.08,.39,max(outgoingLight.r,outgoingLight.g)));
   outgoingLight+=reflection*(mirror*vec3(.044,.13,.27)+district);
 }else{
   float gleam=pow(max(dot(toSun,R),0.),48.);
   vec3 reflectedSky=mix(vec3(.027,.084,.136),mirror*vec3(.83,1.04,1.13),.84);
   outgoingLight=mix(outgoingLight,reflectedSky,reflection);
   outgoingLight+=sunTint*gleam*1.23;
 }
`

function lightSurface(m,kind,uniforms,quality,planar,wing){
 const isWater=kind==='water',lit=kind==='pbr'||kind==='rock'
 const scatter=kind==='rock'||kind==='pine'||isWater
 const steps=kind==='pine'?3:quality===2?12:wing?5:7
 decorate(m,kind+'-'+quality+'-'+planar+'-'+steps,shader=>{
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
   `+(kind==='windows'?'uniform sampler2D skyline;\n':'')+
     (scatter?(quality?'#define LIGHT_STEPS '+steps+'\n':'')+shaftsGLSL:'')+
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
   // Keep some ridgeline detail through the longest sightlines. The normal
   // exponential fog otherwise paints a solid cutout in front of the panorama.
   const fog=scatter?T.ShaderChunk.fog_fragment.replace('fogColor, fogFactor','fogColor, fogFactor * .81')+
     (quality?
       '\ngl_FragColor.rgb=sRGBTransferEOTF(vec4(sunAir(sRGBTransferOETF(gl_FragColor).rgb,worldP),1.)).rgb;':
       '\ngl_FragColor.rgb=sunAir(gl_FragColor.rgb,worldP);'):'#include <fog_fragment>'
   shader.fragmentShader=head+shaderCode.replace('#include <opaque_fragment>',
     finish+film+'\n#include <opaque_fragment>').replace('#include <fog_fragment>',
     fog)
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
 const night=site.id==='spire'||site.id==='aurora'
 const [direction,tone,power,range]=lighting[site.id]||lighting.sky
 const dir=new T.Vector3(...direction).normalize()
 scene.userData.trackingShadow=!site.park&&quality>0
 const sun=scene.children.find(o=>o.isDirectionalLight)
 const hemi=scene.children.find(o=>o.isHemisphereLight)
 const sky=scene.children.find(o=>o.isMesh&&o.material.isShaderMaterial&&o.material.side===T.BackSide)
 const ground=[],blockers=[],materials=new Map()
 let river
 sun.position.copy(dir).multiplyScalar(38)
 sun.color.setHex(tone);sun.intensity=power
 if(!night){
   const dry=['red','mesa','dunes','badlands','rift'].includes(site.id)
   hemi.color.setHex(dry?0xa5c1ff:site.id==='fjord'?0x97d4ff:0xb5dbff)
   hemi.groundColor.setHex(dry?0xe69492:0x8baccd)
   hemi.intensity=site.park?1.33:1.36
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
 uniforms.beamTint={value:sun.color.clone().multiplyScalar(site.id==='fjord'?.27:site.sky?.14:.23)}
 uniforms.waveSize={value:site.sky?162:site.wing?31:site.park?39:15}
 uniforms.facadeLight={value:night?.095:1}
 if(site.park)uniforms.skyline=sky.material.uniforms.tex
 sunDisk(sky,uniforms,night)
 const {env,dome,probe}=surroundings(renderer,scene,site,sky,ground,sun,hemi,dir,quality)
 const mirror=river&&riverMirror(renderer,env,dome,river.userData.level,site.sky||site.park?0:quality)
 if(mirror)Object.assign(uniforms,mirror.uniforms)
 for(const [m,kind] of materials)lightSurface(m,kind,uniforms,quality,!!mirror?.uniforms.mirrorTex.value,site.wing)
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

