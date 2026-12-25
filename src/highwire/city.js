import * as T from 'three'
import {canvasMap,mesh} from '../moto/terrain.js'
import {seabirds} from '../seabirds.js'

// Office interiors, louvers and the sun reflected in adjacent panes at dusk.
function windows(random){
 const map=canvasMap(768,1536,c=>{
  for(let j=0;j<48;j++)for(let i=0;i<24;i++){
   const x=i*32,y=j*32
   c.fillStyle='#121d28';c.fillRect(x,y,32,32)
   const lit=random()<.19,shade=random()*.28+.32
   c.fillStyle=lit?(random()<.7?'#ffc669':'#fff7d0'):'#4e809b'
   c.globalAlpha=lit?.56+random()*.44:shade
   c.fillRect(x+1,y+2,30,25)
   c.globalAlpha=1
   c.fillStyle=lit?'#25162a77':'#071d304f'
   c.fillRect(x+1,y+2,30,Math.floor(random()*17))
   c.fillRect(x+15,y+2,1,26)
   c.fillStyle=lit?'#ffffcda3':'#badbec55'
   c.fillRect(x,y+27,32,1)
   if(random()<.3)c.fillRect(x+6,y+18,20,1)
  }
 })
 map.wrapS=map.wrapT=T.RepeatWrapping
 const material=new T.MeshBasicMaterial({map})
 material.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 street;\n'+shader.vertexShader.replace('#include <project_vertex>',`
    street=(instanceMatrix*vec4(position,1.)).xyz;
    #include <project_vertex>`)
  shader.fragmentShader='varying vec3 street;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
    vec3 n=normalize(cross(dFdx(street),dFdy(street)));
    vec2 glass=vec2(street.x+street.z,street.y)/vec2(55.,142.);
    vec3 pane=texture2D(map,glass).rgb;
    vec3 sight=normalize(street-cameraPosition);
    vec3 sky=reflect(sight,n);
    float shine=pow(1.-abs(dot(n,sight)),3.);
    float band=pow(max(0.,dot(sky,normalize(vec3(-.88,.18,-1.)))),18.);
    float lit=smoothstep(.07,.38,pane.r);
    vec3 tint=mix(vec3(.009,.034,.064),vec3(.32,.49,.63),.57+.43*sky.y);
    vec3 reflection=vec3(1.,.43,.125)*(.84*band+.15*max(0.,n.x)) + tint*(.12+.44*shine);
    float rim=step(.94,fract(glass.x*6.));
    vec3 surface=pane*(.84+.55*lit)+reflection*(.37+pane.b*2.);
    diffuseColor.rgb*=mix(surface,vec3(.044,.077,.098),.73*rim)*(1.+street.y*.0025);
   `)
 }
 return material
}

export async function city(scene,site){
 const map=await new T.TextureLoader().loadAsync('parkour/skyline.png')
 map.wrapS=T.MirroredRepeatWrapping;map.colorSpace=T.SRGBColorSpace
 const sky=mesh(scene,new T.SphereGeometry(1250,64,32),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,uniforms:{tex:{value:map}},
  vertexShader:`varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 ray;uniform sampler2D tex;
   void main(){
    vec3 r=normalize(ray);
    vec2 uv=vec2(.967+atan(r.x,-r.z)/3.14159,.438+asin(clamp(r.y,-1.,1.))*.82);
    vec3 c=texture2D(tex,uv).rgb;
    c*=vec3(1.14,.78,.7);
    c=mix(c,vec3(.041,.092,.22),smoothstep(.77,1.2,uv.y));
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`
 }))
 sky.renderOrder=-5
 scene.fog=new T.FogExp2(0xd09d84,.00158)
 scene.add(new T.HemisphereLight(),new T.DirectionalLight(),new T.DirectionalLight(0xebefff,.61).translateZ(5))
 let seed=2739
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const walls=[],roofs=[],lights=[],cars=[]
 const h=site.height
 const tower=(x,z,w,depth,rise,flagship)=>{
  const y=rise-h
  walls.push([x,y-rise/2,z,w,rise,depth,random()<.52?0xadc8dd:0xf8f0ea])
  roofs.push([x,y,z,w+.35,.38,depth+.35,0x475361])
  if(!flagship){
   roofs.push([x,y+1,z,w*.51,2,depth*.43,0x607182])
   if(rise>196){
    roofs.push([x,y+7,z,.52,14,.52,0x293342])
    lights.push([x,y+14,z,.75,1,.75,0xff3513])
   }
   if(rise>120&&random()<.38){
    for(let i=0;i<3;i++)lights.push([x,y-i*2-1,z,w+.21,.51,depth+.21,0xffc27c])
   }
  }else{
   for(const dir of [-1,1]){
    roofs.push([x+dir*(w/2-.16),y+.54,z,.24,1.12,depth,0x263540])
    if(dir===-1)continue
    for(let j=-1;j<=1;j++){
     roofs.push([x+dir*w*.36,y+1,z+j*5,2.9,1.95,3.4,0x354556])
     lights.push([x+dir*w*.36,y+2,z+j*5,2.94,.12,3.45,0x79d4ff])
    }
   }
   for(let i=0;i<=10;i++){
    roofs.push([x+w*(i/10-.5),y-.5*rise,z,.24,rise,depth+.22,0x445460])
   }
  }
 }
 tower(0,17,29,24,h-.4,true)
 tower(6,-site.length-17,19,24,h-.4,true)
 roofs.push([0,-h-.5,0,1300,1,1300,0x111722])
 for(let a=-10;a<=10;a++)for(let b=-10;b<=10;b++){
  const x=a*55,z=b*55-18
  if(a!==0||Math.abs(b)>1){
   const rise=35+(a*a+b*b<11?219:291)*random()**2
   const w=24+random()*14
   tower(x,z,w,27+random()*13,rise,false)
   if(random()<.31&&rise>162)tower(x,z,w*.66,19,rise+22+random()*21,false)
  }
  if(Math.abs(a)<6&&Math.abs(b)<6){
   for(const side of [-1,1]){
    lights.push([x+27.5+side*5,-h+.1,z,.36,.15,55,0xff9238],[x,-h+.1,z+27.5+side*5,55,.15,.36,0xff9238])
    for(let i=0;i<7;i++)cars.push([x+27.5+side*2,-h+1,z+55*random(),1,1,2.8,side===1?0xff520c:0xffedc5])
   }
  }
 }
 const m=new T.Matrix4(),tint=new T.Color()
 function batch(data,material){
  const out=new T.InstancedMesh(new T.BoxGeometry(),material,data.length)
  data.forEach(([x,y,z,w,h,l,color],i)=>{
   out.setMatrixAt(i,m.makeScale(w,h,l).setPosition(x,y,z))
   out.setColorAt(i,tint.setHex(color))
  })
  scene.add(out)
  return out
 }
 batch(walls,windows(random))
 batch(roofs,new T.MeshLambertMaterial())
 const glow=new T.MeshBasicMaterial({color:new T.Color(2.2,1.73,1.4)})
 batch(lights,glow)
 const traffic=batch(cars,glow)
 const birds=seabirds(scene,[[19,-27,-43,13,4],[-26,-59,-21,19,3]])
 return (t,camera)=>{
  sky.position.copy(camera.position);birds(t)
  cars.forEach(([x,y,z,w,h,l,color],i)=>{
   const road=(z+600+t*(color===0xff520c?13:-12))%600
   traffic.setMatrixAt(i,m.makeScale(w,h,l).setPosition(x,y,road<0?road+300:road-300))
  })
  traffic.instanceMatrix.needsUpdate=true
 }
}
