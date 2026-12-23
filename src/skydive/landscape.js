import * as T from 'three'
import {group,block,rod,mat} from '../athlete.js'
import {smooth,lerp} from '../physics.js'
const {sin,cos,PI,abs,hypot,max,min,floor}=Math,tau=PI*2
const basic=color=>new T.MeshBasicMaterial({color,side:T.DoubleSide})
function mesh(p,geo,material,x=0,y=0,z=0){
 const o=new T.Mesh(geo,material);p.add(o);o.position.set(x,y,z);return o
}
// Smooth seeded terrain noise, shared by the ridges, shallows and cloud billboards.
function sample(x,z){
 let a=Math.imul(x,374761393)+Math.imul(z,668265263)|0
 a=Math.imul(a^(a>>>13),1274126177)
 return ((a^(a>>>16))>>>0)/4294967296
}
function noise(x,z){
 const i=floor(x),j=floor(z),u=smooth(0,1,x-i),v=smooth(0,1,z-j)
 return lerp(lerp(sample(i,j),sample(i+1,j),u),lerp(sample(i,j+1),sample(i+1,j+1),u),v)
}
function terrain(scene,site,ground,sea){
 const island=site.rank===1,alpine=site.rank===2
 // Landing field is flat across the full playable radius. Nonuniform spacing puts
 // vertices near the drop zone and extends the skyline out beyond the fog.
 const N=336,geo=new T.PlaneGeometry(1,1,N,N),colors=[],wet=[]
 const {position:p,uv}=geo.attributes
 const axis=i=>{const v=i*2/N-1;return 1390*v+6150*v**5}
 const base=new T.Color(island?0xb8cd76:alpine?0xb2c28c:0xe68a52)
 const rock=new T.Color(alpine?0x5a676f:island?0x407546:0xa1452f)
 const beach=new T.Color(island?0xffe6b9:alpine?0x998e72:0xe8af7f)
 const seaDeep=new T.Color(island?0x096298:alpine?0x185075:0x35787b)
 const seaLight=new T.Color(island?0x39e7cf:alpine?0x4b9d9f:0x7ac2b2)
 const snow=new T.Color(0xf5fbff),c=new T.Color()
 for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){
   const x=axis(i),z=axis(j),r=hypot(x,z),k=j*(N+1)+i
   const a=noise(x/890+2,z/890+11),b=noise(x/367,z/367)
   const fine=noise(x/113,z/113),grain=noise(x/45,z/45),micro=noise(x/17,z/17)
   const ridges=.58*a+.24*b+.11*fine+.05*grain+.02*micro
   let h
   if(island){
     const coast=677+295*(b-.45)+128*(fine-.51)+47*(grain-.44)+103*sin(z*.007+x*.002)
     const reef=77*(.5-smooth(coast-55,coast+64,r))+(fine-.55)*36
     h=max(reef-160*smooth(coast+39,coast+295,r),(ridges-.59)*1430)
   }
   else if(alpine)h=2100*(ridges-.24)-1100*(.84+.24*sin(z*.006))*smooth(1200,500,abs(x+660+sin(z/605)*580))
   else h=620*smooth(.49,.74,ridges)+57*(b+fine*.29)+25*sin(.017*x+sin(.004*z)*2.7)-145*smooth(260,20,abs(x-1060-217*sin(z*.006)))
   h=lerp(0,h,smooth(572,alpine?1170:886,r))
   if(island&&r>570){
     const shore=smooth(570,644,r)
     h-=shore*9
     h+=shore*(fine-.5)*17
   }
   p.setXYZ(k,x,h,z);uv.setXY(k,x/72,z/72)
   const grass=.77+.22*grain+.19*b+.071*micro
   c.copy(base).lerp(rock,smooth(7,alpine?417:123,h)*.9)
   if(alpine)c.lerp(snow,smooth(462,736,h+119*(grain+fine)))
   c.multiplyScalar(grass*(1-.22*noise(x/501+3,z/458+1)))
   if(island)c.lerp(beach,smooth(10,-5,h)*smooth(566,590,r))
   else c.lerp(beach,smooth(-3,-10,h))
   colors.push(...c.toArray())
   c.copy(seaDeep).lerp(seaLight,smooth(-171,-14,h+23*(fine+grain-1)))
   c.multiplyScalar(.77+.29*fine+.18*micro)
   wet.push(...c.toArray())
 }
 geo.computeVertexNormals();geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 const land=mesh(scene,geo,new T.MeshLambertMaterial({map:ground,vertexColors:true,side:T.DoubleSide}))
 if(alpine||island)land.material.onBeforeCompile=shader=>{
   shader.vertexShader='varying float pale;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     pale=${alpine?'smoothstep(305.,645.,position.y+110.*normal.y)':'smoothstep(565.,600.,length(position.xz))*(1.-smoothstep(-6.,8.,position.y))'};
   `)
   shader.fragmentShader='varying float pale;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
     vec3 texel=texture2D(map,vMapUv).rgb;
     diffuseColor.rgb*=mix(texel,vec3(.73+.38*texel.g),pale);
   `)
 }
 land.material.customProgramCacheKey=()=>site.id
 land.position.set(site.x,0,-site.d)
 const water=geo.clone()
 for(let i=0;i<p.count;i++){
   water.attributes.position.setY(i,-11)
   water.attributes.uv.setXY(i,p.getX(i)/390,p.getZ(i)/390)
 }
 water.setAttribute('color',new T.Float32BufferAttribute(wet,3))
 const surface=mesh(scene,water,new T.MeshBasicMaterial({map:sea,vertexColors:true,side:T.DoubleSide}))
 surface.material.userData.sunWater=true;surface.userData.level=-11
 surface.position.copy(land.position)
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
   const v=255*(.77+.34*grain+.16*(.5-z))
   tex.data.set([v,v+4,v+9,255*density*(.58+.4*grain)],i*4)
 }
 ctx.putImageData(tex,0,0)
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 const clouds=[]
 for(let i=0;i<87;i++){
   const a=i*2.4,d=158+rng()**1.6*4300,x=cos(a)*d,z=sin(a)*d-120
   const y=site.height*(.28+.79*rng()),w=min(.53*d,112+430*rng())
   const m=new T.SpriteMaterial({map,transparent:true,depthWrite:false,color:site.rank===3?0xffd6b7:0xf0faff,opacity:site.rank===3?.42:.84})
   for(let j=0;j<5;j++){
     const o=new T.Sprite(m),sx=x+(rng()-.5)*w*.87,sz=z+(rng()-.5)*w*.69
     o.scale.set(w*(.56+.73*rng()),w*(.26+rng()*.43),1)
     o.position.set(sx,y+(rng()-.5)*.21*w,sz);scene.add(o);clouds.push([o,sx])
   }
 }
 return t=>{for(const [o,x] of clouds)o.position.x=x+site.wind*t*.51}
}
function airfield(scene,site,rng){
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
 const plant=site.rank!==3
 const trees=new T.InstancedMesh(site.rank===1?new T.IcosahedronGeometry(.395,1):plant?new T.ConeGeometry(.32,1,8):new T.IcosahedronGeometry(.5),
    new T.MeshLambertMaterial(),7400)
 const trunks=new T.InstancedMesh(new T.CylinderGeometry(.024,.047,.73,5),mat(0x583d28),7400)
 const houses=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),2200)
 const stamps=new T.InstancedMesh(new T.CircleGeometry(1,9),new T.MeshBasicMaterial({color:0x142018,transparent:true,depthWrite:false,opacity:.34}),7400)
 const o=new T.Object3D(),shade=new T.Color()
 let k=0,n=0
 for(let i=0;i<182;i++){
   const a=i*2.399,r=135+395*rng(),cx=r*cos(a),cz=r*sin(a)
   for(let j=0;j<40;j++){
     let x=cx+(rng()-.5)*97,z=cz+(rng()-.5)*92
     if(hypot(x,z)>565||hypot(x,z)<122||abs(x+211)<30||abs(abs(z)-305)<48)continue
     const h=plant?4+12*rng():1+7*rng()
     o.position.set(x,h*.28,z);o.rotation.set(0,rng()*PI,0)
     o.scale.setScalar(h);o.updateMatrix();trunks.setMatrixAt(k,o.matrix)
     o.position.y=h*(plant?.64:.07)
     if(site.rank===1)o.scale.set(h*1.04,h*1.07,h*.96)
     o.updateMatrix();trees.setMatrixAt(k,o.matrix)
     shade.setHex(plant?(site.rank===1?0x445a17:0x233e27):0xa56349).multiplyScalar(.53+.86*rng())
     trees.setColorAt(k,shade)
     o.position.set(x-h*.31,.097,z+h*.26)
     o.rotation.set(-PI/2,0,.68);o.scale.set(h*.68,h*.36,1)
     o.updateMatrix();stamps.setMatrixAt(k++,o.matrix)
   }
 }
 stamps.count=trees.count=trunks.count=k;field.add(trees,stamps);if(plant)field.add(trunks);else trunks.dispose()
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
 const [ground,sea]=await Promise.all([sand?'sand':'meadow','water'].map(async name=>{
   const map=await loader.loadAsync('media/'+name+'.png')
   map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.MirroredRepeatWrapping;map.anisotropy=4
   return map
 }))
 const haze=sand?0xe9b698:alpine?0xc9ddee:0xb3e4f8
 scene.fog=new T.FogExp2(haze,.000266)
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
 terrain(scene,site,ground,sea)
 const field=airfield(scene,site,rng),vapour=clouds(scene,site,rng)
 return (s,camera,clock)=>{
   sky.position.copy(camera.position);field(s,camera,clock);vapour(clock)
   sea.offset.x=clock*.004
 }
}
