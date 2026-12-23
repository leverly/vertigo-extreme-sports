import * as T from 'three'

// Mirror only the scenery, never the interface, player, particles or the
// water itself. The oblique near plane removes terrain below the surface.
export function riverMirror(renderer,scenery,sky,level,quality){
 const width=[0,576,896][quality]
 const buffer=width?new T.WebGLRenderTarget(width,Math.round(width*.625)):null
 const reflected=new T.PerspectiveCamera()
 const proj=new T.Matrix4(),target=new T.Vector3()
 const plane=new T.Plane(),clip=new T.Vector4(),q=new T.Vector4()
 const uniforms={mirrorMatrix:{value:proj},mirrorTex:{value:buffer?.texture}}
 function render(camera){
   if(!buffer||camera.position.y<=level)return
   camera.updateMatrixWorld()
   reflected.position.copy(camera.position)
   reflected.position.y=2*level-camera.position.y
   camera.getWorldDirection(target)
   target.y*=-1
   reflected.up.set(0,1,0).applyQuaternion(camera.quaternion)
   reflected.up.y*=-1
   reflected.lookAt(target.add(reflected.position))
   reflected.updateMatrixWorld()
   reflected.projectionMatrix.copy(camera.projectionMatrix)
   const m=reflected.projectionMatrix.elements
   plane.setComponents(0,1,0,-level+.09).applyMatrix4(reflected.matrixWorldInverse)
   clip.set(...plane.normal.toArray(),plane.constant)
   q.set(Math.sign(clip.x)/m[0],Math.sign(clip.y)/m[5],-1,(1+m[10])/m[14])
   clip.multiplyScalar(2/clip.dot(q))
   m[2]=clip.x;m[6]=clip.y;m[10]=clip.z+1;m[14]=clip.w
   proj.multiplyMatrices(reflected.projectionMatrix,reflected.matrixWorldInverse)
   const previous=renderer.getRenderTarget()
   sky.position.copy(reflected.position)
   try{
     renderer.setRenderTarget(buffer)
     renderer.render(scenery,reflected)
   }finally{
     renderer.setRenderTarget(previous)
   }
 }
 return {uniforms,render,dispose:()=>buffer?.dispose()}
}

export const waterGLSL=`
 // Two differently scaled trains of ripples move across the reflection.
 vec2 st=worldP.xz/waveSize;
 float r1=texture2D(map,st+vec2(.017,.051)*sunTime).g;
 float r2=texture2D(map,mat2(.65,1.69,-1.69,.65)*st+vec2(.038,-.024)*sunTime).g;
 float wave=r1-r2;
 // Capillary waves break up the glint path. Fade the high frequencies
 // with screen footprint so they do not crawl at high altitude.
 float detail=1.-smoothstep(.005,.042,length(fwidth(st)));
 vec2 ripple=texture2D(map,st*4.3+vec2(.09,-.11)*sunTime).rg;
 wave+=(ripple.g-ripple.r-.14)*.48*detail;
 vec2 micro=sin(st.yx*vec2(47.,61.)+vec2(1.7,1.2)*sunTime+ripple*17.);
 vec3 waterN=normalize(vec3(wave*.74+.036*detail*micro.x,1.,
    (r1+r2-.39)*.46+.044*detail*micro.y));
 vec3 eye=normalize(cameraPosition-worldP);
 float facing=clamp(dot(eye,waterN),0.,1.);
 vec3 refl=reflect(-eye,waterN);
 vec3 reflected=mix(waterSky*.46,vec3(.14,.37,.68),smoothstep(.05,.78,refl.y));
 #ifdef PLANAR
   vec4 projected=mirrorMatrix*vec4(worldP,1.);
   vec2 mirrorUV=projected.xy/projected.w*.5+.5+waterN.xz*vec2(.073,.12);
   reflected=texture2D(mirrorTex,clamp(mirrorUV,vec2(.002),vec2(.998))).rgb;
 #endif
 float fresnel=.095+.67*pow(1.-facing,3.);
 vec3 halfAngle=normalize(eye+toSun);
 float align=max(dot(halfAngle,waterN),0.);
 float spark=pow(align,315.)*5.7+pow(align,29.)*.33;
 float sunlight=directSun(worldP,vec3(0.,1.,0.));
 vec3 body=outgoingLight*mix(vec3(.42,.66,.73),vec3(1.24,1.14,1.),sunlight);
 float skyGlint=pow(max(0.,dot(refl,toSun)),8.)*max(0.,ripple.g-.12)*.75;
 outgoingLight=mix(body,reflected*1.28,fresnel)+sunTint*(sunlight*spark+skyGlint);
`

