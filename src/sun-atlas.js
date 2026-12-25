import * as T from 'three'

// Seamless fractal noise, sampled on a plane perpendicular to the sun.
// The same moving cloud gaps affect lit rock, fabric, water and haze.
export function cloudCover(){
 const n=256,data=new Uint8Array(n*n)
 const f=new Float32Array(n*n)
 let seed=7351,weight=1
 for(let width=4;width<=128;width*=2){
   const grid=new Float32Array(width*width)
   for(let i=0;i<grid.length;i++){
     seed=(Math.imul(1664525,seed)+1013904223)>>>0
     grid[i]=seed/4294967296-.5
   }
   const cell=(i,j)=>grid[(j%width)*width+i%width]
   for(let j=0;j<n;j++)for(let i=0;i<n;i++){
     const u=i*width/n,v=j*width/n,x=Math.floor(u),y=Math.floor(v)
     let a=u-x,b=v-y
     a*=a*(3-2*a);b*=b*(3-2*b)
     const low=cell(x,y)*(1-a)+cell(x+1,y)*a
     const high=cell(x,y+1)*(1-a)+cell(x+1,y+1)*a
     f[j*n+i]+=weight*(low*(1-b)+high*b)
   }
   weight*=.61
 }
 for(let i=0;i<data.length;i++)data[i]=Math.round(255*T.MathUtils.clamp(.55+f[i],0,1))
 const mask=new T.DataTexture(data,n,n,T.RedFormat)
 mask.wrapS=mask.wrapT=T.RepeatWrapping
 mask.minFilter=mask.magFilter=T.LinearFilter;mask.needsUpdate=true
 return mask
}

// Static occlusion is rendered once per course. The separate tracking light
// can then spend its entire dynamic shadow map on a few metres of athlete.
export function bakeSun(scene,site,renderer,dir,quality,blockers){
 const wing=site.wing
 const radius=wing?site.length*.54+324:site.sky?735:site.park||site.moto||site.snow?site.length*.7+75:408
 const center=new T.Vector3(0,0,0)
 if(wing)center.set(0,site.height*.46,-site.length*.5)
 else if(site.sky)center.set(site.x,0,-site.d)
 else if(site.park||site.moto||site.snow)center.set(0,-(site.drop||0)*.5,-site.length*.5)
 else center.set(0,-site.height*.46,-42)
 const camera=new T.OrthographicCamera(-radius,radius,radius,-radius,1,6*radius)
 camera.position.copy(center).addScaledVector(dir,radius*3)
 camera.lookAt(center)
 camera.updateMatrixWorld()
 const transform=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
 const n=Math.min(renderer.capabilities.maxTextureSize,[1024,2048,3072][quality])
 const depth=new T.DepthTexture(n,n,T.UnsignedIntType)
 depth.compareFunction=T.LessEqualCompare
 depth.magFilter=depth.minFilter=T.LinearFilter
 const target=new T.WebGLRenderTarget(n,n,{depthTexture:depth})
 const prior=renderer.getRenderTarget(),active=renderer.shadowMap.enabled
 const solid=new T.MeshDepthMaterial({side:T.DoubleSide})
 const leaves=new T.MeshDepthMaterial({side:T.DoubleSide,alphaTest:.51})
 const saved=[]
 // The depth-only view excludes moving actors, clouds and gameplay overlays.
 camera.layers.set(7)
 try{
   for(const o of blockers){
     saved.push([o,o.material,o.layers.mask])
     o.layers.enable(7)
     if(o.material.alphaTest>.1&&o.material.map){
       leaves.map=o.material.map
       o.material=leaves
     }else o.material=solid
   }
   renderer.shadowMap.enabled=false
   renderer.setRenderTarget(target)
   renderer.clear()
   renderer.render(scene,camera)
 }finally{
   renderer.setRenderTarget(prior)
   renderer.shadowMap.enabled=active
   for(const [o,mat,mask] of saved){o.material=mat;o.layers.mask=mask}
   solid.dispose();leaves.dispose()
 }
 return {target,uniforms:{sunMap:{value:depth},sunMatrix:{value:transform},
   sunTexel:{value:2*radius/n},toSun:{value:dir}}}
}

export const sunlightGLSL=`
uniform highp sampler2DShadow sunMap;
uniform mat4 sunMatrix;
uniform vec3 toSun;
uniform vec3 beamTint;
uniform float sunTexel;
uniform sampler2D cloudGaps;
uniform vec2 cloudScale;
uniform float sunTime;
vec3 sunUV(vec3 p){return (sunMatrix*vec4(p,1.)).xyz*.5+.5;}
float openness(vec3 p){
  vec3 q=sunUV(p);
  float bound=max(abs(q.x-.5),abs(q.y-.5));
  float valid=(1.-smoothstep(.46,.497,bound))*step(0.,q.z)*step(q.z,1.);
  vec2 cloudUV=q.xy*cloudScale.x+vec2(.0021,-.00057)*sunTime;
  float cloud=1.-smoothstep(.28,.63,textureLod(cloudGaps,cloudUV,0.).r);
  return (1.-cloud*cloudScale.y)*mix(1.,texture(sunMap,q),valid);
}
float directSun(vec3 positionWS,vec3 normWS){
  vec3 offset=normWS*(1.25-abs(dot(normWS,toSun))*.84)+toSun*.56;
  return openness(positionWS+offset*sunTexel);
}
`

// Stratified samples along the view ray pick up shafts through gaps in terrain and cloud.
export const shaftsGLSL=`
vec3 sunAir(vec3 rgb,vec3 pointWS){
  vec3 ray=pointWS-cameraPosition;
  float len=min(length(ray),airRange*1.5);
  vec3 v=normalize(ray);
  float forward=max(0.,dot(v,toSun));
  float phase=.18+pow(forward,3.)*1.14+pow(forward,12.)*2.1;
  float distanceFog=1.-exp(-len/airRange);
  float scatter=0.;
  #ifdef LIGHT_STEPS
    float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    for(int j=0;j<LIGHT_STEPS;j++){
      float t=(float(j)+mix(.18,.82,noise))/float(LIGHT_STEPS);
      scatter+=openness(cameraPosition+v*len*t);
    }
    scatter/=float(LIGHT_STEPS);
  #else
    scatter=openness(cameraPosition+v*len*.56);
  #endif
  // Apply a soft shoulder in display space so the distant snow retains texture.
  float air=phase*distanceFog*scatter*(.42+.85*scatter);
  return rgb+(1.-rgb)*(1.-exp(-beamTint*2.65*air));
}
`
