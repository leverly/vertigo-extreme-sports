import * as T from 'three'
import {group,block,rod} from './athlete.js'
import {terrainHeight,arches,river,axis,projected} from './flight.js'
import {lerp,clamp,smooth} from './physics.js'
const {PI,sin,cos,abs,pow}=Math,tau=2*PI
function mesh(p,geo,mat,x=0,y=0,z=0){
 const o=new T.Mesh(geo,mat);o.position.set(x,y,z);p.add(o);return o
}
const basic=color=>new T.MeshBasicMaterial({color,side:T.DoubleSide})
function skyDome(scene,texture,haze,bay){
 const mat=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
   uniforms:{tex:{value:texture},mist:{value:new T.Color(haze)},bay:{value:bay?.38:.01}},
   vertexShader:'varying vec3 look;void main(){look=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec3 look; uniform sampler2D tex; uniform vec3 mist; uniform float bay;
   void main(){
     vec3 v=normalize(look);float u=.586+atan(v.x,-v.z)/3.14159265;
     vec3 col=texture2D(tex,vec2(u,clamp(.476+asin(v.y)*.83,.002,.998))).rgb;
     col=mix(col,mist,max(bay,1.-smoothstep(-.115,.04,v.y)));
     gl_FragColor=vec4(col,1.);
     #include <colorspace_fragment>
   }`})
 const sky=mesh(scene,new T.SphereGeometry(4900,64,48),mat);sky.renderOrder=-5
 return sky
}
function gateModel(scene,gate){
 const center=group(scene,gate.x,gate.y,-gate.d)
 const rim=basic(0xff560d),white=basic(0xfffcde),r=gate.r
 rim.transparent=white.transparent=true
 const glow=new T.MeshBasicMaterial({transparent:true,opacity:.23,color:0xff991c,depthWrite:false,blending:T.AdditiveBlending})
 mesh(center,new T.TorusGeometry(r,1.93,8,96),glow)
 mesh(center,new T.TorusGeometry(r,.91,8,96),rim)
 for(let i=0;i<8;i++){
   const a=i*PI/4,g=group(center);g.rotation.z=a
   mesh(g,new T.TorusGeometry(r,1.015,10,8,.126),white).rotation.z=-.063
   if(i%2===0)for(let sign of [-1,1])block(g,white,r+3,sign*1.55,0,1.03,4,.78).rotation.z=-sign*.62
 }
 return {center,rim,white,glow}
}
function finishField(scene,site){
 const area=group(scene,0,.18,-site.length)
 const painted=color=>new T.MeshLambertMaterial({color,emissive:color,emissiveIntensity:.37,side:T.DoubleSide})
 const signal=painted(0xff4c12),snow=painted(0xfffbde),carbon=painted(0x1d2732)
 for(let [a,b,m] of [[0,4,signal],[4,6,snow],[10,12,signal],[12,13,snow],[24,25.5,snow],[44,45,signal],[88,89.5,snow]]){
   mesh(area,new T.RingGeometry(a,b,96),m).rotation.x=-PI/2
 }
 for(let i=0;i<12;i++){
   const x=cos(i*PI/6)*84,z=sin(i*PI/6)*84
   rod(area,carbon,.115,[x,0,z],[x,7,z])
   block(area,signal,x,5.4,z,1.25,3.5,.1)
   block(area,snow,x,6.55,z,1.26,.29,.11)
 }
 for(let k of [-1,1]){
    rod(area,snow,.092,[k*33,0,0],[k*33,8,0])
    const sock=group(area,k*33,8,0);sock.rotation.z=-Math.sign(site.wind)*1.88
    for(let i=0;i<5;i++)mesh(sock,new T.CylinderGeometry(.57-.067*i,.64-.067*i,1,14),i%2?snow:signal,0,i+.44,0)
 }
 return area
}
function bridge(scene,gate,rock){
 const mat=new T.MeshLambertMaterial({map:rock,side:T.DoubleSide})
 const curve=new T.PlaneGeometry(1,1,80,20)
 for(let j=0;j<=20;j++)for(let i=0;i<=80;i++){
   const a=PI*i/80,b=tau*j/20,r=1+.081*sin(a*43+3*b)+.047*cos(a*17-4*b)
   const x=(88.5+20.5*cos(b)*r)*cos(a)
   const y=(75+18*cos(b)*r)*sin(a)
   curve.attributes.position.setXYZ(j*81+i,x,y,16*r*sin(b))
   curve.attributes.uv.setXY(j*81+i,i/17,j/19)
 }
 curve.computeVertexNormals();mesh(scene,curve,mat,gate.x,gate.y,-gate.d)
 for(const side of [-1,1]){
   const col=new T.CylinderGeometry(22,39,gate.y+20,18,12)
   const p=col.attributes.position
   for(let n=0;n<p.count;n++){
     const scale=1+.096*sin(p.getY(n)*.37+p.getX(n)*.31)
     p.setX(n,p.getX(n)*scale);p.setZ(n,p.getZ(n)*scale)
     col.attributes.uv.setY(n,col.attributes.uv.getY(n)*4)
   }
   col.computeVertexNormals()
   mesh(scene,col,mat,gate.x+side*88.5,gate.y/2-10,-gate.d)
 }
}
function terrain(scene,site,ground,rock,rng){
 const red=site.rank===3,bay=site.rank===2
 const NX=240,NZ=Math.ceil((site.length+1940)/7)
 const surface=new T.PlaneGeometry(1,1,NX,NZ)
 const {position,uv}=surface.attributes,colors=[]
 for(let j=0;j<=NZ;j++)for(let i=0;i<=NX;i++){
  const u=(i/NX-.5)*2,d=j*7-716,x=u*(481+570*u*u*u*u)
  const h=terrainHeight(site,x,d),k=j*(NX+1)+i
  position.setXYZ(k,x,h,-d);uv.setXY(k,x/78,d/78)
  const v=.85+.12*sin(.013*x+.031*d)+.08*cos(.014*d-.076*x)+.065*rng()
  const sun=.69+.41*smooth(-.24,.56,sin(.012*d+.003*x+.005*h)+.26*cos(.031*d+.009*x))
  const shade=sun*v*(.84+.43*smooth(8,435,h))*(1-.3*smooth(-12,214,x))
  colors.push(shade,shade,shade*(red?.96:1.08))
 }
 surface.computeVertexNormals();surface.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 const mat=new T.MeshLambertMaterial({map:ground,vertexColors:true,side:T.DoubleSide})
 mat.onBeforeCompile=shader=>{
   shader.uniforms.stone={value:rock}
   shader.uniforms.snow={value:red?5000:site.height+120}
   shader.uniforms.desert={value:red?1:0}
   shader.vertexShader='varying vec3 pos;varying vec3 surf;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npos=position;surf=normal;')
   shader.fragmentShader='varying vec3 pos;varying vec3 surf;uniform sampler2D stone;uniform float snow;uniform float desert;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
     vec3 n=abs(normalize(surf));
     vec3 top=texture2D(map,vMapUv).rgb;
     vec3 side=texture2D(stone,vec2(pos.z+.15*pos.x,pos.y)/120.).rgb;
     vec3 front=texture2D(stone,vec2(pos.x+.24*pos.z,pos.y)/124.).rgb;
     vec3 cliff=mix(front,side,n.x/(.001+n.x+n.z));
     float turf=smoothstep(.41,.76,n.y+.11*side.g);
     vec3 col=mix(cliff,top,turf);
     col*=.81+texture2D(map,vMapUv*3.41).g*.66;
     col=mix(col,vec3(.88,.93,1.),smoothstep(snow-85.,snow+67.,pos.y+140.*(n.y+side.r-.61)));
     diffuseColor.rgb*=col;
   `)
 }
 mesh(scene,surface,mat)
 const stream=new T.PlaneGeometry(1,1,8,NZ)
 for(let j=0;j<=NZ;j++)for(let i=0;i<=8;i++){
   const d=j*7-716,[x,w]=river(site,d)
   stream.attributes.position.setXYZ(j*9+i,x+(w+7)*(i/4-1),-2,-d)
   stream.attributes.uv.setXY(j*9+i,i/8*(bay?1:1.6),d/(bay?156:71))
 }
 return stream
}
function vegetation(scene,site,rng,tree,rock){
 const matrix=new T.Object3D(),tint=new T.Color(),pine=tree?new T.InstancedMesh(new T.PlaneGeometry(.66,1),new T.MeshBasicMaterial({map:tree,alphaTest:.55,side:T.DoubleSide}),38000):null
 const stones=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshLambertMaterial({map:rock}),2200)
 let p=0,k=0
 for(let j=0;j<480;j++){
  const d0=rng()*(site.length+770)-150,x0=axis(site,d0)+(rng()-.5)*722
  for(let i=0;i<54;i++){
    const d=d0+(rng()-.5)*147,x=x0+(rng()-.5)*125,h=terrainHeight(site,x,d)
    if(h<1||h>site.height-10||Math.hypot(x,(site.length-d)*.47)<128)continue
    if(abs(terrainHeight(site,x+3,d)-h)>4)continue
    const c=.24+rng()*.67
    if(pine&&p<pine.count&&rng()>.108){
      const size=6+rng()*17
      matrix.position.set(x,h+size*.5-2,-d);matrix.scale.setScalar(size)
      matrix.rotation.set(0,rng()*PI,0)
      for(let l=0;l<2;l++){
        matrix.rotation.y+=PI/2;matrix.updateMatrix()
        pine.setMatrixAt(p,matrix.matrix);pine.setColorAt(p++,tint.setRGB(c*.73,c*.94,c*1.09))
      }
    }else if(k<stones.count&&rng()<(tree?1:.16)){
      const w=2+rng()*6
      matrix.position.set(x,h,-d);matrix.scale.set(w,w*.63,w*1.51);matrix.rotation.set(.1,rng()*PI,.37)
      matrix.updateMatrix();stones.setMatrixAt(k++,matrix.matrix)
    }
  }
 }
 if(pine){pine.count=p;scene.add(pine)}
 stones.count=k;scene.add(stones)
}
function settlement(scene,site,rng){
 const white=new T.MeshLambertMaterial({color:0xc5b29a}),roof=new T.MeshLambertMaterial({color:0x763922}),pane=basic(0x262f37)
 for(const side of [-1,1])for(let i=0;i<5;i++){
   const x=side*(105+17*rng()),d=site.length+(i-2)*32+18*rng()
   const h=terrainHeight(site,x,d)
   const house=group(scene,x,h,-d);house.rotation.y=(rng()-.5)*.94;house.scale.setScalar(.7+.57*rng())
   block(house,white,0,1.6,0,8,6,11)
   block(house,roof,1.8,5.8,3,.84,2.75,.8)
   block(house,pane,0,1.45,5.51,1.6,2.9,.02)
   for(const sign of [-1,1])block(house,roof,sign*2.2,5.42,0,5.2,.42,12.8).rotation.z=-sign*.39
   for(let j=-1;j<=1;j++)block(house,pane,-side*4.01,2.69,j*3,.03,1.6,1.5)
 }
}
export async function valley(scene,site){
 const red=site.rank===3,bay=site.rank===2
 let seed=site.rank*407
 const rng=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
 const loader=new T.TextureLoader()
 const [vista,ground,rock,water,pine]=await Promise.all([red?'desert':'vista',red?'sand':'meadow',red?'sand':'cliff','water',red?null:'pine'].map(async k=>{
  if(!k)return null
  const tex=await loader.loadAsync('media/'+k+'.png')
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
  if(k!=='pine')tex.wrapS=tex.wrapT=T.MirroredRepeatWrapping
  return tex
 }))
 const haze=red?0xe5ac91:bay?0xabc5d1:0xb9d6e8
 scene.fog=new T.FogExp2(haze,bay?.00113:.00087)
 scene.add(new T.HemisphereLight(bay?0xdbeaff:0xfff9f3,0xb6c8e7,1.54))
 const sun=new T.DirectionalLight(red?0xffd19a:0xfff2d4,bay?1.9:2.46)
 sun.position.set(65,49,-38);scene.add(sun)
 const sky=skyDome(scene,vista,haze,bay)
 const stream=terrain(scene,site,ground,rock,rng)
 const riverMesh=mesh(scene,stream,new T.MeshBasicMaterial({map:water,color:bay?0x7db8d6:0x9be2ff,side:T.DoubleSide}))
 riverMesh.material.userData.sunWater=true;riverMesh.userData.level=-2
 vegetation(scene,site,rng,pine,rock)
 if(!red)settlement(scene,site,rng)
 for(const g of arches(site))bridge(scene,g,rock)
 finishField(scene,site)
 const rings=site.gates.map(g=>gateModel(scene,g))
 const landing=group(scene),teal=basic(0x64ffe2)
 const locator=basic(0x183e42)
 // Keep the projected touchdown indicator visible through the canopy.
 for(const m of [teal,locator]){
    m.transparent=true;m.depthTest=false;m.depthWrite=false
 }
 for(const [r1,r2,mat] of [[0,.85,teal],[2.55,3.9,locator],[2.84,3.58,teal]]){
    const reticle=mesh(landing,new T.RingGeometry(r1,r2,48),mat)
    reticle.rotation.x=-PI/2;reticle.renderOrder=mat===locator?9:10
 }
 for(let a=0;a<4;a++){
   const arm=group(landing);arm.rotation.y=a*PI/2
   block(arm,teal,0,.1,4.4,.44,.1,1.98).renderOrder=10
 }
 const shade=new T.MeshBasicMaterial({color:0x12161d,opacity:.28,transparent:true,depthWrite:false})
 const shadow=mesh(scene,new T.CircleGeometry(1,48),shade)
 shadow.rotation.x=-PI/2
 const marker=group(scene)
 const aim=basic(0xffffff)
 mesh(marker,new T.RingGeometry(.25,.35,36),aim)
 for(const sign of [-1,1])block(marker,aim,sign*.51,0,0,.38,.073,.035)
 block(marker,aim,0,.456,0,.069,.26,.035)
 const vapour=[]
 for(let i=0;i<66;i++){
  const mat=new T.SpriteMaterial({color:red?0xffccaa:0xe6f4ff,opacity:bay?.38:.25,transparent:true,depthWrite:false})
  mat.defines={USE_UV:1}
  mat.onBeforeCompile=shader=>{
    shader.uniforms.mistMap={value:water}
    shader.fragmentShader='uniform sampler2D mistMap;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
      vec2 q=vUv-.5;
      float cloud=texture2D(mistMap,vUv).g;
      diffuseColor.a*=pow(1.-smoothstep(.04,.5,length(q)),1.6)*(.52+cloud);
    `)
  }
  const o=new T.Sprite(mat),d=rng()*site.length
  o.position.set((rng()<.5?1:-1)*(97+245*rng()),(site.height-d/3)*(.65+.77*rng()),-d)
  o.scale.set(215+rng()*240,44+rng()*74,1)
  scene.add(o);vapour.push([o,o.position.x])
 }
 return (s,camera,cam)=>{
   const range=projected(s),dx=s.x+s.y/5*s.wind*.47+Math.sin(s.yaw)*5
   marker.visible=!s.opened&&cam!==2
   marker.position.set(s.x+s.vx*.6,s.y+s.vy*.6,s.z+s.vz*.6)
   marker.quaternion.copy(camera.quaternion)
   landing.visible=s.opening>.96&&s.y>2&&Math.hypot(dx,site.length+s.z-range)<93
   landing.position.set(dx,.32,s.z-range)
   landing.scale.setScalar(clamp(s.y*.026,.37,2.5))
   shadow.visible=!scene.userData.trackingShadow&&s.y<54&&s.dist<90
   shade.opacity=.37*(1-smooth(5,54,s.y))
   shadow.position.set(s.x-s.y*.18,.235,s.z+s.y*.12)
   shadow.scale.set(4+s.y*.026,1.28+s.y*.041,1)
   sky.position.copy(camera.position);water.offset.y=s.t*.019
   for(const [o,x] of vapour)o.position.x=x+13*sin(.15*s.t+x)
   for(let i=0;i<rings.length;i++){
    const {center,rim,glow,white}=rings[i],ahead=site.gates[i].d+s.z
    center.visible=ahead>-22&&ahead<720&&!s.opened
    if(!center.visible)continue
    const current=i===s.gate,past=i<s.gate
    // A near miss should never cover the flight path with a wall of orange.
    const fade=cam===2?1:smooth(-1,17,ahead)
    rim.opacity=white.opacity=fade
    rim.color.setHex(past?(s.mask&(1<<i)?0x62ffbf:0xff4330):current?0xff5312:0xffc57b)
    white.color.setHex(current?0xffffff:0xffdeb5)
    glow.opacity=fade*(current?.21+.08*sin(s.t*6):.05)
   }
 }
}
