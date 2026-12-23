import * as T from 'three'
import {smooth} from '../physics.js'
import {noise,relief,waterLine} from './topography.js'

const {hypot}=Math
// Root the distant forest in the actual triangle grid, including where the
// spacing widens on high slopes. One batch for the entire far tree line.
function forest(scene,land,pine){
 const {position:p,normal}=land.geometry.attributes
 const o=new T.Object3D(),tint=new T.Color()
 const capacity=pine?24000:6800
 const grove=new T.InstancedMesh(pine?new T.PlaneGeometry(.7,1):new T.IcosahedronGeometry(.5),
   pine?new T.MeshBasicMaterial({map:pine,alphaTest:.51,side:T.DoubleSide}):new T.MeshLambertMaterial(),capacity)
 let count=0
 const index=land.geometry.index.array
 for(let i=0;i<index.length&&count<capacity;i+=3){
   const a=index[i],b=index[i+1],c=index[i+2]
   const x=p.getX(a),z=p.getZ(a),r=hypot(x,z)
   if(r<586||r>2120||normal.getY(a)<.72||p.getY(a)>290||p.getY(a)<(pine?0:4))continue
   const cluster=noise(x/102+5,z/105)
   const chance=noise(i*.29,17)
   if(chance>smooth(.32,.81,cluster)*(pine?.51:.32))continue
   const u=.15+.52*noise(i,5),v=.1+(1-u-.1)*noise(i,6)
   const mix=f=>f.call(p,a)*(1-u-v)+f.call(p,b)*u+f.call(p,c)*v
   const h=11+13*noise(i,3)
   o.position.set(mix(p.getX),mix(p.getY)+h*(pine?.42:.25),mix(p.getZ))
   o.scale.set(h,h*(pine?1:.82),h)
   tint.setHex(pine?0x9ad7ea:0x498339).multiplyScalar(.47+1.1*noise(i,9))
   for(let j=0;j<(pine?2:1);j++){
     o.rotation.y=i+j*Math.PI/2
     o.updateMatrix()
     grove.setMatrixAt(count,o.matrix)
     grove.setColorAt(count++,tint)
   }
 }
 grove.count=count
 grove.position.copy(land.position)
 scene.add(grove)
}
// A single continuous surface, with most samples near the centre. The water
// shares its triangulation so the depth is exactly zero on the shoreline.
export function terrain(scene,site,map,sea,rock,pine){
 const island=site.id==='lagoon',alpine=site.id==='glacier'
 const N=416,geo=new T.PlaneGeometry(1,1,N,N),colors=[],depth=[]
 const {position:p,uv}=geo.attributes
 const axis=i=>{const v=i*2/N-1;return 1540*v+6000*v**5}
 const base=new T.Color(island?0x669333:alpine?0x94ad49:0xffb96f)
 const slope=new T.Color(island?0x075940:alpine?0x265343:0xad4633)
 const c=new T.Color(),wheat=new T.Color(0xf4be4c)
 for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){
   const x=axis(i),z=axis(j),r=hypot(x,z),k=j*(N+1)+i
   const h=relief(site.id,x,z)
   p.setXYZ(k,x,h,z);uv.setXY(k,x/86,z/86)
   depth.push(waterLine-h)
   const a=noise(x/320,z/270+3),b=noise(x/108+5,z/108),g=noise(x/34,z/34)
   if(island||alpine){
     const patch=a*.5+b*.34+g*.16
     const forest=smooth(330,570,r)*smooth(.23,.77,patch)+smooth(23,alpine?255:137,h)
     c.copy(base).lerp(slope,Math.min(1,forest)).multiplyScalar(.66+.64*b+.28*g)
     // Long, offset hayfields give a sense of scale on approach.
     if(alpine&&r>104){
       const plot=noise(Math.floor((x+.25*z)/79),Math.floor((z-.09*x)/133))
       c.lerp(wheat,smooth(.51,.98,plot)*.61*(1-smooth(330,572,r)))
     }
   }else{
     c.copy(base).lerp(slope,.27*a+.19*g+.47*smooth(150,413,h))
     c.multiplyScalar(.84+.29*b+.15*g)
   }
   colors.push(c.r,c.g,c.b)
 }
 geo.computeVertexNormals()
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 const soil=new T.MeshLambertMaterial({map,vertexColors:true,side:T.DoubleSide})
 soil.customProgramCacheKey=()=>site.id
 if(rock)soil.userData.detailMap=rock
 soil.onBeforeCompile=shader=>{
   if(rock)shader.uniforms.cliffMap={value:rock}
   shader.vertexShader='varying vec3 localP,localN;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    localP=position;
    localN=normal;
   `)
   shader.fragmentShader='varying vec3 localP,localN; uniform sampler2D cliffMap;\n'+shader.fragmentShader.replace('#include <color_fragment>','').replace('#include <map_fragment>',`{
    vec3 n=abs(normalize(localN));
    vec2 p=localP.xz;
    float r=length(p);
    float y=localP.y;
    vec3 grain=texture2D(map,vMapUv).rgb;
    float detail=texture2D(map,vMapUv*.273+grain.rg*.075).g;
    vec3 land=vColor.rgb;
    ${island||alpine?`
      land*=.41+grain.g*2.31+detail*1.05;
      float edge=abs(r-109.-4.*sin(.06*p.y)-6.*sin(p.x*.033));
      float path=(1.-smoothstep(1.25,2.85,edge+grain.g*2.));
      float spur=abs(p.x+5.*sin(p.y*.057)+14.*sin(p.y*.018));
      path=max(path,(1.-smoothstep(1.9,3.4,spur+grain.r))*smoothstep(103.,109.,r)*(1.-smoothstep(300.,309.,r)));
      land=mix(land,vec3(.52,.34,.149)*(.64+grain.g),path*.71);
      float grass=1.-smoothstep(34.,108.,r);
      land*=1.+.055*grass*cos(p.x*1.34);
      ${island?`
       float sand=(1.-smoothstep(-5.,7.,y+8.*(detail-.19)+3.*grain.r))*smoothstep(580.,621.,r);
       land=mix(land,vec3(.99,.82,.52)*(.86+.46*grain.g),sand);
       land*=.61+.39*smoothstep(-11.,-7.,y);
      `:`
       vec3 front=texture2D(cliffMap,vec2(p.x+.13*p.y,y)/181.).rgb;
       vec3 side=texture2D(cliffMap,vec2(p.y-.08*p.x,y)/196.).rgb;
       vec3 cliff=mix(front,side,n.x/(n.z+n.x+.001));
       float slope=smoothstep(.12,.64,1.-n.y+.4*detail);
       float stone=max(slope,smoothstep(163.,446.,y+detail*167.));
       land=mix(land,cliff*vec3(.74,.89,1.12)*(.55+detail*2.),stone);
       float drift=y+382.*(n.y-.68)+275.*(detail-.17)+317.*(cliff.r-.18);
       float snow=smoothstep(503.,612.,drift);
       land=mix(land,vec3(.78,.89,.99)*(.61+.42*n.y+.36*grain.g),snow);
       land=mix(land,vec3(.28,.29,.22)*(.68+grain.g),1.-smoothstep(-9.,-4.,y));
      `}
    `:`
      vec2 wind=mat2(.89,-.46,.46,.89)*p;
      float ridge=wind.x+sin(wind.y*.14+detail*2.)*1.7+sin(wind.y*.032)*3.;
      float ripples=cos(ridge*4.7)*.053*(1.-smoothstep(.15,.7,fwidth(ridge)));
      float streak=sin(ridge*.22+grain.g)*.034;
      float basin=1.-smoothstep(125.,590.,r);
      land*=.83+grain.r*.3+detail*.49+ripples+streak;
      land=mix(land,vec3(.72,.456,.23)*(.64+grain.r),basin*.67);
      land*=mix(vec3(.69,.42,.6),vec3(1.12,1.14,1.),smoothstep(-.3,.34,localN.x-.36*localN.z+.11));
      land=mix(land,grain*vec3(1.,.83,.97),smoothstep(151.,232.,y));
      land=mix(land,vec3(.22,.36,.08)*(.44+grain.r),1.-smoothstep(-9.,-1.,y));
      float track=abs(r-147.-16.*sin(p.x*.016)-6.*cos(p.y*.04));
      land*=1.-.26*(1.-smoothstep(.27,1.24,abs(track-1.08)+grain.g));
    `}
    diffuseColor.rgb*=land;
   }`)
 }
 const land=new T.Mesh(geo,soil)
 land.position.set(site.x,0,-site.d)
 scene.add(land)
 if(alpine||island)forest(scene,land,pine)
 const water=new T.BufferGeometry()
 water.setIndex(geo.index)
 const wp=p.clone()
 for(let i=0;i<p.count;i++)wp.setY(i,waterLine)
 water.setAttribute('position',wp)
 water.setAttribute('uv',uv)
 water.setAttribute('depthM',new T.Float32BufferAttribute(depth,1))
 const ocean=new T.MeshBasicMaterial({map:sea,side:T.DoubleSide})
 ocean.userData.sunWater=true
 ocean.customProgramCacheKey=()=>site.id
 ocean.onBeforeCompile=shader=>{
   shader.uniforms.deep={value:new T.Color(island?0x003785:alpine?0x025d89:0x06696d)}
   shader.uniforms.shelf={value:new T.Color(island?0x00d4cc:alpine?0x20bdc1:0x3fc297)}
   shader.uniforms.reef={value:new T.Color(island?0x78fcdb:alpine?0x86e8d7:0x9bc59b)}
   shader.vertexShader='attribute float depthM; varying float waterDepth;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwaterDepth=depthM;')
   shader.fragmentShader='varying float waterDepth;uniform vec3 deep,shelf,reef;\n'+shader.fragmentShader.replace('#include <map_fragment>',`{
     vec3 chop=texture2D(map,vMapUv*.53).rgb;
     float eddy=texture2D(map,vMapUv*.147+chop.rg*.07).g;
     float d=waterDepth+(chop.g+eddy-.39)*43.*smoothstep(.0,37.,waterDepth);
     vec3 tint=mix(reef,shelf,smoothstep(3.,38.,d));
     tint=mix(tint,deep,smoothstep(22.,${island?'143.':alpine?'110.':'37.'},d));
     float surf=(1.-smoothstep(.75,5.,d+chop.g*3.))*(.37+.63*chop.g);
     diffuseColor.rgb=mix(tint*(.76+.46*chop.g+.67*eddy),vec3(.96,1.,.94),surf);
   }`)
 }
 const surface=new T.Mesh(water,ocean)
 surface.userData.level=waterLine
 surface.position.copy(land.position)
 scene.add(surface)
}
