import {mountainSky,currentMaterial,sandstoneGLSL,pinnacles} from './highlands.js'
import {seabirds} from './seabirds.js'
import * as T from 'three'
import {clamp,smooth,lerp,halfWidth} from './physics.js'
import {group,block,rod} from './athlete.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const {sin,cos,PI,abs,pow}=Math
const vec=(...a)=>new T.Vector3(...a)
const std=(color,metalness=.28,roughness=.64)=>new T.MeshStandardMaterial({color,metalness,roughness})
function mesh(scene,g,m){let o=new T.Mesh(g,m);scene.add(o);return o}
function seeded(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296}
function bake(g){
 const groups=new Map()
 for(let o of g.children){
   if(!groups.has(o.material))groups.set(o.material,[])
   o.updateMatrix()
   groups.get(o.material).push(o.geometry.clone().applyMatrix4(o.matrix))
 }
 g.clear()
 for(let [mat,geos] of groups)mesh(g,mergeGeometries(geos),mat)
}
function platform(scene){
 const p=group(scene),steel=std(0x464956),rim=std(0x838282,.56),black=std(0x191d21),yellow=std(0xffb916)
 for(let side of [-1,1]){
   block(p,steel,side*.56,-.08,2.87,.099,.16,5.8)
   block(p,rim,side*.56,-.01,2.87,.08,.023,5.8)
   for(let j=0;j<14;j++)rod(p,black,.017,[side*.564,0,j*.38+.22],[side*.564,.01,j*.38+.22])
   for(let a=0;a<4;a++){
     let z=1.38+a*1.32
     rod(p,steel,.033,[side*.56,0,z],[side*.56,1,z])
   }
   for(let y of [.52,1])rod(p,yellow,.029,[side*.56,y,1.38],[side*.56,y,5.5])
   rod(p,steel,.071,[side*.5,-.11,.06],[side*.5,-1.6,4.8])
   for(let z of [4.9,6.9]){
     rod(p,steel,.095,[-130,.09,z],[130,.09,z])
     for(let i=0;i<90;i++){
       let x=i*3-135
       let level=x=>1.9+.0017*x*x
       rod(p,black,.064,[x,level(x),z],[x+3,level(x+3),z])
       rod(p,steel,.016,[x,0,z],[x,level(x),z])
     }
   }
 }
 block(p,black,0,-.12,6,260,.22,2.3)
 for(let j=-7;j<=7;j++)block(p,rim,j*.07,-.03,2.55,.009,.058,5.12)
 for(let j=0;j<85;j++)block(p,steel,0,-.03,.06*j,1.1,.054,.009)
 block(p,black,0,-.057,0,1.23,.116,.15)
 for(let i=-4;i<=4;i++)block(p,yellow,i*.13,.003,0,.068,.007,.148).rotation.y=-.4
 bake(p)
}
export async function environment(scene,site){
 const red=site.id==='red',falls=site.id==='falls',h=site.height,r=seeded(site.seed)
 const skyColor=red?0xc57b86:falls?0x73adc3:0x7398b4
 scene.background=new T.Color(skyColor)
 scene.fog=new T.FogExp2(skyColor,falls?.00253:red?.0017:.00199)
 scene.add(new T.HemisphereLight(falls?0xd1e6ff:0xfff7ed,0x778ca6,falls?1.85:1.45))
 const sun=new T.DirectionalLight(falls?0xfff8ea:0xffddae,falls?1.2:2.38)
 sun.position.set(100,82,-70);scene.add(sun)
 const fill=new T.DirectionalLight(0xc1dbff,.6);fill.position.set(-30,50,40);scene.add(fill)
 const loader=new T.TextureLoader()
 const [stone,water,vista,tree]=await Promise.all([red?'sand':'cliff','water',red?'desert':'vista',red?null:'pine'].map(async key=>{
   if(!key)return null
   let t=await loader.loadAsync('media/'+key+'.png')
   t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
   if(key!=='pine')t.wrapS=t.wrapT=T.MirroredRepeatWrapping
   return t
 }))
 const sky=mountainSky(scene,site,vista)
 if(!site.wire)platform(scene)
 const center=z=>(sin(z*.022)*30+sin(z*.011)*43+sin(z*.052)*7)*smooth(site.wire?85:20,180,abs(z))
 const width=z=>halfWidth(site,z)
 const cascades=falls?[[-1,-94,18,77],[1,-125,22,69],[-1,-215,29,89],[1,89,17,75],[1,-54,9,73],[-1,52,13,68]]:[]
 if(site.wire&&falls)cascades.splice(0,5,[-1,-47,73,h-6],[1,-108,55,h+4],[-1,-129,38,h-12],[1,7,42,h-19])
 function lip(side,z){return center(z)+side*(width(z)+10)}
 function wall(z,u,side){
   const b=side*2+site.seed,top=h*(.93+.13*cos(.024*z+b)+.04*sin(z*.065+b)+.23*sin(z*.011+side)) + 8
   const a=u*top
   const fold=9*sin(.1*z+.018*a+b)+5*sin(z*.27-.015*a)+3*sin(.58*z+.054*a)+1.6*sin(z*1.31+.18*a)+.65*sin(3.4*z-.64*a)
   const rough=red?fold*.54+3.1*sin(a*.22)+1.4*sin(a*.65):fold
   const x=width(z)+32*smooth(0,.22,u)+u*h*.12+(20+15*sin(.038*z+b)+rough)*smooth(.03,.32,u)+60*smooth(.76,1.07,u)+smooth(1,1.35,u)*123
   const y=-h+Math.min(u,1)*top+Math.max(0,u-1)*95+3*sin(z*.18+a*.07)*smooth(0,.4,u)
   let wx=center(z)+side*x,wy=y
   for(const [s,cz,w,ht] of cascades)if(s===side){
    const f=1-smooth(.54*w,w+24,abs(z-cz))
    const edge=10*smooth(.04,.21,u)+10*smooth(.06,.32,u)-12*smooth(.49,.76,u)+142*smooth(.89,1.23,u)
    wx=lerp(wx,lip(s,cz)+side*(edge-10+rough*.18),f)
    wy=lerp(wy,-h+Math.min(1,u/.84)*ht+138*Math.max(0,u-.88)+sin(z*2)*.65,f)
   }
   return [wx,wy,z]
 }
 const flock=seabirds(scene,[[-18,-17,-112,17,5],[18,-.51*h,87,18,3]])
 if(red){
   const outcrops=[]
   if(site.wire)outcrops.push([-43,-h,-90,16,h+13],[53,-h,-71,14,h-29],[36,-h,26,13,h+10],[-54,-h,-35,14,h-63])
   for(const [z,side] of [[-181,-1],[-246,1],[-353,1],[146,-1],[212,1]]){
     for(const [offset,rise,size] of [[0,94,19],[24,65,15],[-19,74,11]]){
       const [x,y,d]=wall(z+offset,1.015,side)
       outcrops.push([x,y-37,d,size,rise])
     }
   }
   pinnacles(scene,stone,outcrops)
 }
 const trees=[],rocks=[]
 const rocky=new T.MeshLambertMaterial({map:stone,vertexColors:true,side:T.DoubleSide})
 rocky.onBeforeCompile=shader=>{
   shader.uniforms.arid={value:+red}
   shader.vertexShader='varying vec3 faceP;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfaceP=position;')
   shader.fragmentShader=sandstoneGLSL+'varying vec3 faceP; uniform float arid;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
     vec3 rock=texture2D(map,vMapUv).rgb;
     vec3 seam=texture2D(map,vMapUv*2.19+.11*rock.rg).rgb;
     if(arid>.5){
       diffuseColor.rgb*=stratum(faceP,rock)*(.83+seam.r*.68);
     }else{
       float moss=smoothstep(.006,.068,rock.g-rock.r+.4*(seam.g-seam.r));
       vec3 stone=rock*mix(vec3(.76,.91,1.13),vec3(.56,1.83,.54),moss);
       diffuseColor.rgb*=stone*(.66+seam.g*1.8);
     }
   `)
 }
 for(let side of [-1,1]){
  const count=490,n=76
  const pos=[],uv=[],idx=[],color=[]
  for(let j=0;j<=count;j++){
   const t=(j/count-.5)*2
   const z=210*t+550*t*t*t
   for(let i=0;i<=n;i++){
     const u=(i/n)*1.36-.04, [x,y]=wall(z,u,side),k=j*(n+1)+i
     pos.push(x+(r()-.5)*1.85,y+(r()-.5)*2.05,z)
     const light=(.46+.63*smooth(.1,.89,u)+.12*sin(z*.044+u*7+side))*(side===1?.76:1)*(.77+r()*.32)
     const green=red?0:(.6+.28*sin(z*.09+u*17))*Math.max(smooth(.65,1,u),1-smooth(.1,.29,u))
     color.push(light*(1-green*.81),light*(1-green*.33),light*(1-green*.82))
     uv.push(z/(red?119:67)+.06*sin(y*.045),y/(red?104:76)+sin(z*.023)*.06)
     if(i&&j)idx.push(k,k-1,k-n-2,k,k-n-2,k-n-1)
   }
  }
  const geo=new T.BufferGeometry();geo.setIndex(idx)
  for(let [key,v,m] of [['position',pos,3],['uv',uv,2],['color',color,3]])geo.setAttribute(key,new T.Float32BufferAttribute(v,m))
  geo.computeVertexNormals();mesh(scene,geo,rocky)
  if(tree)for(let i=0;i<7100;i++){
    const z=(r()-.5)*1230,u=r()>.31?.68+r()*.63:.045+r()*.18
    const p=wall(z,u,side),size=(5+pow(r(),1.6)*13)*(u>.4?1:.69)
    if(!cascades.some(([s,cz,w])=>s===side&&abs(z-cz)<w*.55))trees.push([p[0],p[1]-1.86,z,size])
  }
  for(let i=0;i<1600;i++){
    const z=(r()-.5)*775,u=Math.pow(r(),3)*.16
    const [x,y]=wall(z,u,side)
    const size=.43+pow(r(),1.58)*4.2
    rocks.push([x+side*(r()-.65)*5,y-.85,z,size])
  }
 }
 const obj=new T.Object3D(),tint=new T.Color()
 if(tree){
  const forest=new T.InstancedMesh(new T.PlaneGeometry(.66,1),new T.MeshBasicMaterial({map:tree,alphaTest:.51,side:T.DoubleSide}),trees.length*2)
  for(let i=0;i<trees.length;i++){
   const [x,y,z,w]=trees[i]
   obj.position.set(x,y+w*.5,z);obj.scale.setScalar(w);obj.rotation.set(0,r()*PI,0)
   const c=(.15+.85*r())*(.73+.25*sin(z*.13+.1*y))
   const amber=!falls&&sin(.042*z+.038*x)+cos(.097*z-.061*y)+.34*sin(i*3)>1.06
   const crown=amber?[c*3.7,c*.94,c*.22]:falls?[c*.58,c*1.41,c*1.37]:[c*.78,c*1.29,c*1.08]
   for(let j=0;j<2;j++){
    obj.rotation.y+=PI*.5;obj.updateMatrix();forest.setMatrixAt(i*2+j,obj.matrix);forest.setColorAt(i*2+j,tint.setRGB(...crown))
   }
  }
  scene.add(forest)
 }
 const boulders=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshLambertMaterial({map:stone}),rocks.length)
 rocks.forEach(([x,y,z,w],i)=>{
   obj.position.set(x,y,z);obj.scale.set(w*1.22,w*.65,w);obj.rotation.set(r(),r()*PI,r());obj.updateMatrix()
   boulders.setMatrixAt(i,obj.matrix);boulders.setColorAt(i,tint.setScalar(.25+r()*.36))
 })
 scene.add(boulders)
 const waterClock={value:0}
 const riverMat=currentMaterial(site,water,waterClock)
 const waterGeo=new T.PlaneGeometry(1,1,32,320)
 for(let j=0;j<=320;j++){
   const z=(j/320-.5)*1520
   for(let i=0;i<=32;i++){
    const u=(i/32-.5)*2,k=j*33+i
    waterGeo.attributes.position.setXYZ(k,center(z)+(width(z)+12)*u,-h,z)
    waterGeo.attributes.uv.setXY(k,u*(1+12/width(z)),z)
   }
 }
 mesh(scene,waterGeo,riverMat).userData.level=-h
 const mist=[]
 function plume(x,y,z,w,h,alpha,col){
   const mat=new T.SpriteMaterial({color:col,opacity:alpha,transparent:true,depthWrite:false,fog:false})
   mat.defines={USE_UV:1}
   mat.onBeforeCompile=shader=>{
    shader.uniforms.clock=waterClock;shader.uniforms.detail={value:water}
    shader.fragmentShader='uniform float clock;uniform sampler2D detail;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
      vec2 q=vUv-.5;
      float cloud=texture2D(detail,vUv*1.15+vec2(clock*.012,0.)).g;
      diffuseColor.a*=pow(1.-smoothstep(.02,.49,length(q)),1.68)*(.63+cloud);
    `)
   }
   const o=new T.Sprite(mat)
   o.position.set(x,y,z);o.scale.set(w,h,1)
   scene.add(o);mist.push([o,x,y,r()*6])
 }
 for(const [side,z,w,ht] of cascades){
   const g=new T.PlaneGeometry(w,ht,48,96)
   const fx=lip(side,z)
   for(let j=0;j<=96;j++)for(let i=0;i<=48;i++){
     const x=i/48-.5,u=1-j/96,k=j*49+i
     const spread=1+pow(1-u,3)*.85
     const bend=14*pow(1-u,.52)+3-18*smooth(.95,1,u)
     const split=sin(i*.67+z)+.44*cos(i*2.3)
     g.attributes.position.setXYZ(k,fx+side*(-bend+split*(.65+2*(1-u))),-h+(ht+1.2)*u+split*.45,z+x*w*spread)
   }
   const m=new T.MeshBasicMaterial({color:0xc6ecf6,side:T.DoubleSide,transparent:true,depthWrite:false})
   m.onBeforeCompile=shader=>{
     shader.uniforms.clock=waterClock;shader.uniforms.detail={value:water}
     shader.vertexShader='varying vec2 v;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nv=uv;')
     shader.fragmentShader='varying vec2 v;uniform sampler2D detail;uniform float clock;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
       float d=1.-sqrt(1.02-v.y)+clock*.28;
       vec3 foam=texture2D(detail,vec2(v.x*2.37,d*.54)).rgb;
       float spray=texture2D(detail,vec2(v.x*1.05,d*2.)).g;
       float streak=sin(v.x*132.+foam.g*3.)*.14+cos(v.x*43.+spray)*.22+foam.g*.9;
       float veil=smoothstep(.01,.42,streak+.12);
       diffuseColor.rgb*=.47+spray*.69+streak*.68;
       diffuseColor.a=(.36+.57*veil+.07*spray)*(1.-smoothstep(.27,.5,abs(v.x-.5)))*smoothstep(.0,.15,v.y);
     `)
   }
   mesh(scene,g,m)
   for(let i=0;i<14;i++)plume(fx-side*(16+6*r()),-h+ht*.42*r(),z+(r()-.5)*w*1.8,35+r()*25,26+r()*14,.34,0xe6f5ff)
 }
 for(let i=0;i<34;i++){
   const z=(r()-.59)*730
   plume(center(z)+(r()-.5)*115,h*(r()*.64-.79),z,86+r()*123,23+r()*49,falls?.165:.096,red?0xffd39f:0xe1ecf1)
 }
 const seeds=[],dust=new T.BufferGeometry()
 for(let i=0;i<950;i++)seeds.push((r()-.5)*49,-h*r(),(r()-.5)*52)
 dust.setAttribute('position',new T.Float32BufferAttribute(seeds,3))
 const flecks=new T.Points(dust,new T.PointsMaterial({size:.026,opacity:.57,transparent:true,depthWrite:false,color:0xfff3d9}))
 scene.add(flecks)
 return (t,camera)=>{
   flock(t)
   for(const [o,x,y,p] of mist){
     o.position.x=x+4*sin(.19*t+p);o.position.y=y+1.7*cos(.22*t+p)
   }
   waterClock.value=t;sky.position.copy(camera.position);flecks.position.set(sin(.53*t)*4,t%5,cos(t*.3)*2)}
}
