import {footfall} from './footfall.js'
import * as T from 'three'
import {clamp,smooth,lerp} from '../physics.js'
import {runner} from './runner.js'
import {current,loadX} from './run.js'
import {wetConcrete,district} from './skyline.js'
import {seabirds} from '../seabirds.js'
const {PI,sin,cos}=Math
const orange=0xff520e, white=0xfff8e9,black=0x202a35,steel=0x667786,turq=0x00d9ce
function texture(w,h,paint){
 const c=document.createElement('canvas')
 c.width=w;c.height=h;paint(c.getContext('2d'),w,h)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
 return tex
}
function facade(rand,night,type){
 return texture(512,1536,(c,w,h)=>{
   const glass=type===1
   c.fillStyle=night?'#17243e':glass?'#234760':type?'#938f87':'#415767'
   c.fillRect(0,0,w,h)
   for(let i=0;i<12;i++)for(let j=0;j<36;j++){
     const dw=w/12,dh=h/36,x=i*dw,y=j*dh
     c.fillStyle=night?'#05102b':'#0b2432'
     c.fillRect(x,y,dw-1,dh*(glass?.98:.78))
     const lit=rand()<(night?.43:.055)
     c.fillStyle=lit?(rand()<.63?'#ffad50':night?'#b7edff':'#fff7cc'):'#77bdcb'
     c.globalAlpha=lit?.66+.34*rand():(.035+rand()*.51+.18*(1-j/36))*(night?.37:1)
     c.fillRect(x+2,y+3,dw-5,dh*(glass?.91:.63))
     c.globalAlpha=1
     if(lit){
       c.fillStyle='#140a257a'
       const depth=(i*23+j*17)%16
       c.fillRect(x+2,y+4,dw-5,depth)
       c.fillRect(x+6,y+dh*.51,5+depth,dh*.17)
       c.fillStyle='#fffccebf';c.fillRect(x+7,y+6+depth,dw-22,1.8)
     }
     c.fillStyle='#00122cb3';c.fillRect(x,y,dw,3)
     c.fillStyle='#0814256e';c.fillRect(x+dw*.65,y,1,dh*.78)
     if(!glass){
       c.fillStyle='#ffffff4d';c.fillRect(x,y+dh*.77,dw,2)
       if(rand()<.12){c.fillStyle='#8e9ca9';c.fillRect(x+5,y+dh*.74,15,8)}
     }
   }
 })
}
function sign(text,bg,fg,vertical=false){
 return texture(1024,192,(c,w,h)=>{
   c.fillStyle=bg;c.fillRect(0,0,w,h)
   c.fillStyle=fg;c.textBaseline='middle';c.textAlign='center'
   c.font='italic 900 '+(vertical?112:133)+'px Inter, sans-serif'
   c.fillText(text,w/2,h*.52,w*.92)
 })
}
function arrowMap(kind){
 return texture(512,160,(c,w,h)=>{
   c.fillStyle=kind==='slide'?'#007977':kind==='pass'?'#192536':'#f04b0d';c.fillRect(0,0,w,h)
   c.lineWidth=25;c.lineJoin='miter';c.strokeStyle='#fff'
   for(let i=0;i<3;i++){
     c.save();c.translate(108+i*148,80)
     if(kind==='slide')c.rotate(PI)
     if(kind==='pass')c.rotate(PI*.5)
     c.beginPath();c.moveTo(-57,27);c.lineTo(0,-27);c.lineTo(57,27);c.stroke();c.restore()
   }
 })
}
function skyDome(map,rank){
 const geo=new T.SphereGeometry(680,80,48)
 const sky=new T.Mesh(geo,new T.ShaderMaterial({
   side:T.BackSide,depthWrite:false,uniforms:{tex:{value:map},rank:{value:rank}},
   vertexShader:`varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec3 ray; uniform sampler2D tex; uniform float rank;
   void main(){
     vec3 v=normalize(ray);
     float a=atan(v.x,-v.z);
     vec2 uv=vec2(0.55+a/2.45,0.43+asin(v.y)/1.04);
     vec3 c=texture2D(tex,uv).rgb;
     float sky=smoothstep(.43,.62,uv.y);
     if(rank>2.5){
       vec3 dusk=mix(vec3(.37,.054,.15),vec3(.008,.034,.134),smoothstep(.45,.71,uv.y));
       vec3 city=c*vec3(.053,.12,.32)+vec3(.001,.004,.018);
       city+=vec3(.91,.37,.059)*smoothstep(.59,1.,c.r)*(1.-sky);
       c=mix(city,dusk*(.21+1.3*c.g),sky);
       c*=1.-.72*smoothstep(.66,1.,uv.y);
     }else if(rank>1.5){
       float cloud=smoothstep(.16,.66,c.r);
       vec3 blue=mix(vec3(.23,.57,.89),vec3(.008,.16,.54),smoothstep(.42,.81,uv.y));
       c=mix(c*vec3(.67,.95,1.2),mix(blue,vec3(1.,.98,.89),cloud),sky);
     }else{
       c*=vec3(1.08,.89,.94);
       c=mix(c,vec3(.48,.08,.12)*c.r,.34*(1.-smoothstep(.46,.69,uv.y)));
     }
     c=mix(c,rank>2.5?vec3(.002,.003,.025):vec3(.015,.113,.32),smoothstep(.85,1.13,uv.y));
     gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
   }`
 }))
 sky.frustumCulled=false;sky.renderOrder=-10
 return sky
}
export async function buildCity(scene,site,renderer,prefs){
 const {rank,length,obstacles}=site,night=rank===3
 const loader=new T.TextureLoader()
 const [map,pavement]=await Promise.all(['skyline','concrete'].map(n=>loader.loadAsync('parkour/'+n+'.png')))
 let seed=3771*rank
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 map.colorSpace=pavement.colorSpace=T.SRGBColorSpace
 map.wrapS=T.MirroredRepeatWrapping
 pavement.wrapS=pavement.wrapT=T.RepeatWrapping;pavement.anisotropy=8
 const sky=skyDome(map,rank);scene.add(sky)
 scene.fog=new T.FogExp2(night?0x29316b:rank===1?0xde9b8c:0x87b4d8,rank===2?.0044:.0052)
 const fill=new T.HemisphereLight(night?0x89bfff:0xd2e7ff,night?0x6674a4:0xb09e91,night?1.19:1.73)
 const sun=new T.DirectionalLight(night?0x77d6ff:rank===1?0xffdeb0:0xfff3dc,night?2.3:3.05)
 scene.add(fill,sun,sun.target)
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 sun.castShadow=true
 sun.shadow.mapSize.setScalar([512,1024,2048][prefs.quality])
 Object.assign(sun.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:.3,far:77})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.00032;sun.shadow.normalBias=.018
 const back=new T.DirectionalLight(night?0xff845f:0xffdbc8,night?1.8:.44)
 back.position.set(-.2,.53,1);scene.add(back)
 const cube=new T.BoxGeometry(),pipe=new T.CylinderGeometry(1,1,1,12),quad=new T.PlaneGeometry()
 const shade=new T.MeshStandardMaterial({roughness:.83}),light=new T.MeshBasicMaterial()
 const caches=new Map(),dummy=new T.Object3D(),occluders=[]
 const port=rank===1&&site.version,industrial=rank===2&&site.version
 const holes=obstacles.filter(o=>o.hole)
 const elevation=d=>holes.find(o=>o.end>d)?.floor??-(site.totalDrop||0)
 let beam=null,baseY=0
 const chunks=[],loads=[]
 let sea,gulls
 // Static meshes use metre coordinates, positive D down the course. Group by material for instancing.
 function add(geo,m,color,x,y,d,w,h,l,rx=0,ry=0,rz=0,cast=true){
   dummy.position.set(x,y+baseY,-d);dummy.scale.set(w,h,l);dummy.rotation.set(rx,ry,rz);dummy.updateMatrix()
   if(!caches.has(m))caches.set(m,new Map())
   const chunk=Math.floor(d/100),key=[geo.id,cast,beam?.d,chunk].join('-')
   const cache=caches.get(m)
   if(!cache.has(key))cache.set(key,{geo,cast,items:[],beam,chunk})
   cache.get(key).items.push([dummy.matrix.clone(),color])
 }
 const box=(color,...args)=>add(cube,shade,color,...args)
 const glow=(color,...args)=>add(cube,light,color,...args)
 const tube=(c,x,y,d,r,h,rx=0,rz=0)=>add(pipe,shade,c,x,y,d,r,h,r,rx,0,rz)
 const material=map=>new T.MeshBasicMaterial({map})
 const brand=material(sign('VERTIGO','#162331','#f6f4e8')),accent=material(sign('PARKOUR','#f55111','#ffffff'))
 const chevs=Object.fromEntries(['pass','slide','vault'].map(kind=>[kind,material(arrowMap(kind))]))
 const banner=(m,x,y,d,w,h,rz=0,ry=0)=>add(quad,m,0xffffff,x,y,d,w,h,1,0,ry,rz,false)
 const glass=[0,1,2].map(n=>new T.MeshBasicMaterial({map:facade(random,night,n)}))
 for(const m of glass)m.userData.sunGlass=true
 const paint=new T.MeshStandardMaterial({color:night?0x656d8c:port?0xcab6a1:0x9fabb5,map:pavement,roughness:night?.37:port?.64:.82})
 if(night)wetConcrete(paint)
 const contact=new T.MeshBasicMaterial({map:texture(128,128,c=>{
   let g=c.createRadialGradient(64,64,0,64,64,64)
   g.addColorStop(0,'#060d19ca');g.addColorStop(.54,'#05091466');g.addColorStop(1,'#01041100')
   c.fillStyle=g;c.fillRect(0,0,128,128)
 }),transparent:true,depthWrite:false})
 const ao=(x,d,w,h)=>add(quad,contact,white,x,.009,d,w,h,1,-PI/2,0,0,false)
 const {crown,roadside}=district({port,night,add,box,glow,shade})
 const towers=(x,y,d,w,l,n)=>{
   const tint=night?0xffecff:[0x87c9e8,0xe3decb,0x90d5d9,0xffbc90][n%4]
   add(cube,glass[n%3],tint,x,y-57,d,w,114,l,0,0,0,false)
   box(steel,x,y,d,w+.23,.45,l+.23,0,0,0,false)
   if(Math.abs(x)>6){
     crown(x,y,d,w,l,n)
     box(black,x,y+.96,d,w*.51,2,l*.35,0,0,0,false)
     for(let j=-1;j<2;j++)box(0xbac2c6,x+j*w*.18,y+2,d,1,1.7,1.5,0,0,0,false)
     if(n%2===0){
       tube(steel,x,y+4,d,.13,8);glow(0xff4400,x,y+8,d,.33,.46,.33)
     }
     if(night&&n%3===1)glow(0x64efff,x,y-.28,d-l/2-.06,w,.18,.12)
   }
 }
 for(let side of [-1,1])for(let row=0;row<4;row++){
   if(port&&side===1)continue
   for(let d=-40;d<length+126;d+=25+random()*9){
     baseY=elevation(d)
     const x=side*((industrial?28:18)+row*26+random()*9),w=11+random()*9
     const top=row===0?-31+random()*(rank===1?36:54):-23+random()*62
     const h=night?top+row*6:top,depth=13+random()*10
     towers(x,h,d,w,depth,Math.floor(random()*12))
     if(night&&row<2&&site.version){
       const col=random()<.43?0xff4094:0x32ebff
       for(let dir of [-1,1])glow(col,x+dir*(w*.5+.03),h-32,d,.14,64,1.2)
       for(let k=1;k<5;k++)glow(col,x,h-k*4,d,w+.13,.16,depth+.13)
     }
   }
 }
 baseY=0
 if(port){
   // Sea level stays fixed as the successive roofs step down towards the marina.
   const water=-site.totalDrop-12
   gulls=seabirds(scene,Array.from({length:7},(_,i)=>{
     const d=87+116*i
     return [45,elevation(d)+7,-d,16,5]
   }))
   const waves=await loader.loadAsync('media/water.png')
   waves.colorSpace=T.SRGBColorSpace
   waves.wrapS=waves.wrapT=T.MirroredRepeatWrapping
   waves.repeat.set(5.7,12.4)
   sea=material(waves);sea.userData.sunWater=true
   sea.onBeforeCompile=shader=>{
     shader.uniforms.bayView={value:map}
     shader.fragmentShader='uniform sampler2D bayView;\n'+shader.fragmentShader.replace('#include <map_fragment>',`{
       vec3 wavelet=texture2D(map,vMapUv).rgb;
       vec2 uv=vec2(.57+vMapUv.x*.058,.24+vMapUv.y*.013);
       vec3 sunset=texture2D(bayView,uv+wavelet.gb*.026).rgb;
       diffuseColor.rgb=mix(vec3(.008,.117,.176)*(.58+wavelet.g),sunset,.48+.27*wavelet.g);
     }`)
   }
   sea.fog=false
   add(quad,sea,white,110,water,length/2,450,length+440,1,-PI/2,0,0,false)
   for(let d=12;d<length+100;d+=42){
     const x=42+22*sin(d*.183)
     box(0x183142,x,water+.54,d,4,1.46,12)
     box(white,x,water+1.39,d,4.1,.51,12.1)
     box(white,x,water+2,d,2.81,1.22,5.4)
     tube(steel,x,water+9,d,.09,18)
     for(let k=0;k<20;k++)box(k<4?orange:white,x,water+3.4+k*.68,d-3+k*.15,.16,.71,6-k*.29)
   }
   for(let d=50;d<length;d+=163){
     box(0x565059,26,water+1,d,51,2,4)
     for(let j=0;j<12;j++)tube(white,j*4,water+1,d+1.7,.18,4.6)
     for(let j=0;j<3;j++){
       const pier=18+j*13
       box(0x8b5136,pier,water+.79,d+11,2.6,1.2,21)
       for(let k of [-1,1]){
         box(k===1?0x237a92:0xb53920,pier+3.8*k,water+.31,d+15,3.2,1.41,9)
         box(white,pier+3.8*k,water+1.09,d+15,3.21,.34,9.01)
         box(white,pier+3.8*k,water+1.69,d+15,2.58,.94,4)
       }
     }
   }
 }
 function crane(side,d,h){
   baseY=elevation(d)
   const x=(rank===2?14:22)*side,c=0xee8023
   for(let n of [-1,1]){
     box(c,x+n*.89,(h-33)/2,d,.27,h+33,1.8)
     box(c,x-side*3,h+n*.74,d,29,.24,1.86)
   }
   for(let i=0;i<24;i++)box(c,x,h-1-i*1.84,d-.82,.16,2.53,.16,0,0,i%2?-.76:.76)
   for(let i=0;i<19;i++)box(c,x-side*3-13.51+i*1.5,h,d-.86,.13,2.09,.14,0,0,i%2?.78:-.78)
   box(steel,x+9*side,h-.62,d,4,2.6,2.2)
   box(0xffc658,x,h+1.42,d,2.3,3.66,2.15)
   box(black,x,h+1.44,d-1.1,1.9,1.23,.12)
   box(black,x-side*10,h-4.5,d,.06,8,.06)
   box(c,x-side*10,h-9,d,.55,1,.4)
   if(industrial){
     for(const offset of [9,-15]){
       const a=Math.atan2(6.1,Math.abs(offset))
       box(black,x+offset*side*.5,h+3.94,d,Math.hypot(offset,6.1),.084,.09,0,0,-Math.sign(offset)*side*a,false)
     }
     box(c,x,h+3.58,d,.51,7.12,.53)
     glow(0xff4926,x,h+7.42,d,.29,.45,.29)
     for(let i=0;i<4;i++)box(steel,x+side*9,h-2.32-i*.52,d,3.9,.44,2.23)
   }
 }
 if(!site.version||industrial)for(let i=0;i<length/(rank===2?42:112);i++)crane(i%2?1:-1,31+i*(rank===2?42:112),10+random()*8)
 if(industrial)for(let d=4;d<length;d+=9){
   baseY=elevation(d)
   for(const k of [-1,1]){
     const stack=Math.floor(random()*6)+1
     for(let j=0;j<stack;j++){
       const col=[0xe19d26,0x943d30,0x235468,0xc5c3af][Math.floor(random()*4)],y=j*2.7-7
       box(col,k*9,y,d,3.6,2.64,8.6)
       for(let m=-4;m<4.3;m+=.54)box(col,k*7.18,y,d+m,.16,2.61,.2)
       for(let x of [-1,1])box(steel,k*9+x,y,d-4.33,.11,2.59,.11)
       const face=k*7.065
       for(const s of [-1,1]){
         box(0x273940,face,y+s*1.22,d,.12,.14,8.6,0,0,0,false)
         box(0x34444e,face,y,d+s*4.17,.17,2.54,.16,0,0,0,false)
         box(0xffc548,face-k*.09,y+1.02,d+s*4.17,.04,.17,.25,0,0,0,false)
       }
       box(0xe2d9b5,face-k*.04,y+.65,d-2.94,.08,.53,1.51,0,0,0,false)
       for(let b=0;b<3;b++)box(0x192733,face-k*.09,y+.5+b*.137,d-3,.056,.088,1.18,0,0,0,false)
     }
   }
 }
 const vents=material(texture(256,256,(c,w,h)=>{
   c.fillStyle='#485158';c.fillRect(0,0,w,h)
   c.fillStyle='#16222d';c.beginPath();c.arc(128,128,114,0,2*PI);c.fill()
   c.strokeStyle='#6f7a82';c.lineWidth=4
   for(let r=12;r<121;r+=11){c.beginPath();c.arc(128,128,r,0,2*PI);c.stroke()}
   c.translate(128,128)
   for(let a=0;a<6;a++){c.rotate(PI/3);c.fillStyle='#3f505b';c.fillRect(-4,0,9,117)}
 }))
 function hvac(x,d){
   ao(x,d,3,4)
   box(black,x,.12,d,1.12,.24,1.68)
   box(0xb6bbc2,x,.69,d,1.22,1.03,1.62)
   box(steel,x,1.18,d,1.25,.1,1.67)
   banner(vents,x,.69,d-.816,.89,.89)
   for(let i=0;i<6;i++)box(0x404c57,x-Math.sign(x)*.616,.46+i*.09,d,.015,.046,1.3)
   tube(steel,x,.22,d+1.56,.135,1.8,PI*.5)
   tube(steel,x,.14,d+2.46,.139,.46)
 }
 function roof(from,to,previous){
   baseY=previous?.landing??0
   if(previous?.kind==='pad'){
     // Only the narrow shelf exists at the landing end of this gap.
     const x=previous.target,w=2*previous.radius+.4,mid=from+2.25
     box(black,x,-.31,mid,w,.6,4.5)
     box(0x168e96,x,.002,mid,w,.02,4.5)
     for(const k of [-1,1]){
       glow(turq,x+k*(w/2-.05),.035,mid,.1,.045,4.5)
       box(steel,x+k*w*.36,-1.68,mid,.09,.21,5.24,.57)
     }
     glow(white,x,.032,from+.08,w,.04,.16)
     for(let j=1;j<=3;j++)glow(white,x,.03,from+j,w*.52,.03,.13)
     from+=4.5
   }
   const l=to-from,d=from+l*.5
   towers(0,-.64,d,10.6,l-.31,rank)
   box(0x798893,0,-.252,d,10.8,.48,l)
   const geo=quad.clone(),uv=geo.attributes.uv
   for(let i=0;i<4;i++)uv.setXY(i,uv.getX(i)*1.69,uv.getY(i)*l/6.4)
   const deck=new T.Mesh(geo,paint);deck.scale.set(10.8,l,1);deck.rotation.x=-PI/2;deck.position.set(0,baseY,-d);deck.receiveShadow=true;scene.add(deck)
   if(industrial){
     for(let k=from+.4;k<to;k+=1.1)box(0x454b52,0,.003,k,10.6,.004,.047,0,0,0,false)
     for(let side of [-1,1]){
       box(0xf4a00d,side*3.64,.006,d,.33,.008,l)
       for(let k=from+.4;k<to-.4;k+=.7)box(black,side*3.64,.012,k,.39,.005,.27,0,.54,0,false)
     }
   }
   for(let k=from+3;k<to;k+=4.6)box(0x85847e,0,.001,k,10.6,.002,.016,0,0,0,false)
   for(let side of [-1,1]){
     const x=side*3.87
     box(0x83909a,5.27*side,.14,d,.23,.28,l)
     box(white,x,.005,d,.092,.008,l)
     glow(night?0xff489c:industrial?0xffb526:orange,x+side*.15,.006,d,.15,.009,l)
     for(let p=from+.5;p<to-.3;p+=2.1)box(white,side*3.54,.006,p,.10,.01,.65,0,0,0,false)
     for(let p=from+1;p<to;p+=4.5)box(steel,5.24*side,.64,p,.062,1.26,.062)
     for(let y of [.61,1.21])tube(y===1.21?(night?0x358ea8:industrial?0xf3aa22:orange):steel,side*5.24,y,d,.044,l,PI/2)
     if(night)glow(0x80faff,side*5.09,.36,d,.062,.046,l)
     roadside(side,from,to)
     for(let p=from+4+random()*7;p<to-3;p+=11+random()*8){
       if(random()<.6)hvac(side*4.56,p)
       else {
         box(steel,side*4.97,1.84,p,.068,3.78,.069)
         banner(side===1?brand:accent,side*4.55,2.34,p-.05,2.68,.74,-PI/2)
       }
     }
   }
 }
 let last=-12,prior=null
 for(const o of holes){
   roof(last,o.d,prior);last=o.end;prior=o
 }
 roof(last,length+22,prior)
 baseY=0
 // Painted route symbols and obstacle skins are shared across all three courses.
 function guide(x,d,color=white,angle=0){
   for(const side of [-1,1]){
     const a=side*.43,b=-.26
     box(color,x+a*cos(angle)-b*sin(angle),.015,d+a*sin(angle)+b*cos(angle),1.08,.015,.21,0,angle-side*.52,0,false)
   }
 }
 for(const p of [3.3,4.52,5.74])guide(0,p)
 for(const side of [-1,1]){
   box(black,side*4.59,1.92,5,.14,3.9,.14)
   banner(side<0?brand:accent,side*4.39,2.05,4.9,3.35,.78,-PI/2)
   for(let i=0;i<3;i++){
     box(black,side*4.33,.08,i*1.4,.47,.13,.47)
     tube(orange,side*4.33,.42,i*1.4,.11,.79)
     tube(white,side*4.33,.58,i*1.4,.118,.13)
   }
 }
 box(white,0,.006,1.68,7.69,.012,.11)
 for(const [i,cp] of (site.checks??[]).entries()){
   if(!i)continue
   baseY=cp.floor
   const flag=material(sign('CP  '+String(i+1).padStart(2,'0'),'#05474b','#7dffff'))
   for(const k of [-1,1]){
     glow(turq,k*3.86,1.85,cp.d,.08,3.7,.08)
     banner(flag,k*3.9,3.34,cp.d-.07,1.96,.66)
   }
   glow(turq,0,.012,cp.d,7.8,.016,.1)
 }
 const plungeSigns=new Map()
 for(const o of obstacles){
   baseY=o.floor??0
   const {d,side,end,kind}=o,len=end-d,mid=(d+end)/2
   if(o.hole){
     for(let x of [-2.5,0,2.5])for(let dd of [1.3,2.37])guide(x,d-dd,white)
     box(orange,0,.012,d-.29,10.8,.023,.56)
     box(white,0,.008,d-3.65,7.6,.014,.082)
     if(o.drop){
       if(!plungeSigns.has(o.drop))plungeSigns.set(o.drop,material(sign('↓  '+o.drop+' M','#ec460b','#ffffff')))
       for(let k of [-1,1]){
         box(black,k*3.87,1.21,d-.7,.1,2.42,.1)
         banner(plungeSigns.get(o.drop),k*3.87,2.08,d-.78,1.94,.76)
       }
     }
     baseY=o.landing??0
     if(kind==='pad'){
       for(const k of [-1,1]){
         glow(turq,o.target+k*(o.radius+.2),.48,end+.12,.075,.94,.075)
       }
       baseY=o.floor
       for(const dd of [6,7.2,8.4])guide(o.target,d-dd,turq,-o.side*.46)
       continue
     }
     box(orange,0,-.35,end+.025,10.8,.67,.083)
     box(white,0,.009,end+.24,10.7,.014,.44)
     for(let k of [-3.48,3.48]){box(black,k,.88,end+.45,.13,1.76,.13);glow(orange,k,1.39,end+.45,.16,.88,.16)}
     if(o.drop){
       for(let k of [-1,1])glow(turq,k*3.37,.024,end+2.48,.1,.024,4.65)
       for(let k of [1.25,2.73,4.21])for(let x of [-2,0,2])guide(x,end+k,turq)
     }
     if(kind==='wall'){
       box(black,side*4.25,1.4,mid,.7,5,len+3)
       for(let j=-1;j<=3;j++)box(j===1?orange:steel,side*3.88,j+.34,mid,.091,.96,len+2.9)
       for(let j=-1;j<=1;j++)banner(chevs.pass,side*3.82,1.32,mid+3*j,2.7,.82,side===1?PI:0,-side*PI/2)
       for(let dd of [6,7.2,8.4])guide(2*side,d-dd,orange,-side*.67)
     }
   }else if(kind==='vault'){
     ao(0,mid,10,2.6)
     beam=o
     box(black,0,.46,mid,7.72,.91,len)
     box(orange,0,.92,mid,7.84,.16,len+.088)
     for(const x of [-2.52,0,2.52])banner(chevs.vault,x,.498,d-.018,2.14,.52)
     for(const x of [-3.8,-1.26,1.26,3.8])box(steel,x,.46,mid,.09,.95,len+.07)
     beam=null
     box(orange,0,.009,d-4.5,7.61,.015,.22)
     guide(0,d-3.14)
   }else if(kind==='slide'){
     for(const k of [-1,1]){
       box(black,k*3.77,1.15,mid,.32,2.3,len)
       glow(turq,k*3.77,1.16,d-.028,.138,2.27,.075)
     }
     beam=o
     box(black,0,1.68,mid,7.73,1.12,len)
     for(let x of [-2.51,0,2.51])banner(chevs.slide,x,1.68,d-.016,2.29,.78)
     glow(turq,0,1.135,d-.03,7.7,.081,.074)
     beam=null
     box(turq,0,.01,d-4.76,7.56,.016,.24)
   }else if(kind==='load'){
     box(0xf5ad29,0,8,mid,10,.6,.8)
     for(const k of [-1,1]){
       box(0xeaa21d,k*4.22,3.9,mid,.44,7.8,.64)
       box(black,0,8+k*.33,mid,10.1,.15,1.3)
     }
     for(let k=-3.5;k<=3.5;k+=.58)box(orange,k,.014,d-.3,.26,.022,.5,0,.47)
     beam=o
     box(0xb53316,0,1.85,mid,4.68,3.15,len)
     for(let j=-2.19;j<=2.2;j+=.23)box(0xdf5021,j,1.85,d-.036,.14,3.08,.1)
     for(const k of [-1,1]){
       box(black,k*1.92,5.65,mid,.075,4.6,.075)
       box(black,k*2.28,1.86,d-.11,.12,3.19,.18)
       glow(0xffc22c,k*2.27,1.91,d-.21,.075,3.04,.06)
       banner(chevs.pass,k*1.06,1.9,d-.16,1.93,.76,k===1?0:PI)
     }
     box(black,0,.4,d-.11,4.62,.25,.17)
     for(let j=-2.1;j<2.23;j+=.42)glow(0xffc22c,j,.4,d-.21,.22,.23,.03,0,0,.62)
     beam=null
   }else{
     beam=o
     const x=-1.63*side
     box(0x254153,x,1.46,mid,4.88,2.92,len)
     for(let j=-2.3;j<2.44;j+=.24)box(0x305165,x+j,1.46,d-.044,.13,2.82,.11)
     for(let h of [.14,2.86])box(orange,x,h,d-.081,4.86,.15,.16)
     glow(orange,side*.8,1.44,d-.074,.12,2.81,.16)
     banner(chevs.pass,x,1.49,d-.121,3.7,1.23,side===1?0:PI)
     beam=null
     guide(1.28*side,d-5.5,orange,-side*.87);guide(2.21*side,d-3.35)
   }
 }
 baseY=-(site.totalDrop||0)
 for(const k of [-1,1])box(orange,k*3.94,2.42,length,.34,4.84,.46)
 banner(material(sign('FINISH','#fa520f','#ffffff')),0,4.22,length-.28,8.3,1.53)
 for(let i=0;i<24;i++)for(let j=0;j<3;j++)box((i+j)%2?black:white,(i-11.5)*.32,.011,length+j*.32,.32,.02,.32)
 for(const [m,variants] of caches)for(const {geo,cast,items,beam,chunk} of variants.values()){
   const mesh=new T.InstancedMesh(geo,m,items.length)
   mesh.castShadow=cast&&m===shade;mesh.receiveShadow=m===shade
   items.forEach(([matrix,c],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,new T.Color(c))})
   if(beam){
     occluders.push({mesh,beam})
     if(beam.kind==='load')loads.push({mesh,beam})
   }else if(m!==sea)chunks.push({mesh,chunk})
   scene.add(mesh)
 }
 const groundContact=footfall(scene,site)
 const human=runner(scene)
 const shadow=new T.Mesh(quad,contact.clone());shadow.rotation.x=-PI/2;scene.add(shadow)
 const haze=new T.Sprite(new T.SpriteMaterial({map:texture(256,256,c=>{
   const g=c.createRadialGradient(128,128,0,128,128,128)
   g.addColorStop(0,'#ffcc80bb');g.addColorStop(.43,'#ff99383b');g.addColorStop(1,'#f7832200')
   c.fillStyle=g;c.fillRect(0,0,256,256)
 }),blending:T.AdditiveBlending,transparent:true,depthWrite:false,fog:false}))
 haze.scale.setScalar(39);haze.visible=!night;scene.add(haze)
 return (s,camera,cam,time,motion,orbit)=>{
   const {x,d,y,slide,t,speed}=s,amp=+motion,rush=clamp(speed/34),miss=s.move==='miss'
   groundContact(s,motion)
   human.pose(s,motion?time:0);human.root.visible=cam!==1
   const floor=s.floor??0,prev=obstacles[s.i-1],next=current(s)
   human.root.position.y+=floor
   for(const {mesh,chunk} of chunks)mesh.visible=d>=chunk*100-340&&d<chunk*100+175
   for(const {mesh,beam} of loads)mesh.position.x=loadX(beam,t)
   // Pitch towards the lower shelf before takeoff, tracking the full descent.
   // Keep the same world-space eye level across the change of reference roof.
   const approach=next?.drop?smooth(-11,-1,d-next.d)*(.44+next.drop*.048):0
   const exit=prev?.drop?(1-smooth(0,8,d-prev.end))*(.44+prev.drop*.048):0
   const dive=Math.max(approach*(1-.74*smooth(.56,1,Math.max(0,-y)/(next?.drop||1))),exit*.26)
   const fly=floor+Math.min(y,y*.43),shake=amp*(miss?sin((t-s.since)*40)*.061*(1-smooth(0,.41,t-s.since)):0)
   const land=amp*.085*Math.max(0,1-(t-s.land)*5)
   const turn=clamp(orbit,-1.25,1.25)
   if(cam===1){
     camera.position.set(x,floor+1.614+y-slide*.97-land-(t-s.rollAt<.52?.55*sin((t-s.rollAt)*PI/.52):0),-d-.21)
     camera.rotation.set(-.155-dive*.67,turn,-.025*s.vx*amp,'YXZ');camera.fov=80+5*rush*amp
   }else{
     const follow=cam===0
     const theta=follow?turn+.134:turn+.84+amp*.15*sin(t*.8)
     const dist=follow?3.86:4.12
     camera.position.set(x*.91+sin(theta)*dist, (follow?2.28:1.73)+fly-land+shake-slide*.39+dive*(follow?4.67:3.6), -d+cos(theta)*dist)
     // Keep the camera on the runner side of the wall.
     for(const obstacle of [prev,next]){
       if(!obstacle)continue
       const distance=d-obstacle.end
       if(obstacle.kind==='wall'&&d>obstacle.d-6&&distance<5){
         if(camera.position.x*obstacle.side>3.69)camera.position.x=3.69*obstacle.side
       }
     }
     // Stay inside the course furniture, especially in the side view after a lane change.
     // Protect the shoulder camera from the yellow crane posts at x=±4.22.
     const rail=follow?2.72:3.49
     camera.position.x=clamp(camera.position.x,-rail,rail)
     camera.lookAt(x*.73,(follow?.58:1.04)+fly-slide*.21-dive*(follow?2.75:1.1),-d-(follow?2.92:.52))
     camera.rotateZ(amp*(.006*s.vx+shake*.52));camera.fov=follow?54+amp*rush*6:53
   }
   // A trailing camera must never lose the runner behind the underside of a beam.
   for(const {mesh,beam} of occluders)mesh.visible=beam.d<d+220&&beam.end>d-13&&(cam===1||d<(beam.kind==='slide'?beam.d-.1:beam.end+.18)||d>beam.end+6)
   camera.updateProjectionMatrix()
   sky.position.copy(camera.position)
   if(sea){sea.map.offset.y=t*.011;gulls(t)}
   sun.position.set(16,fly+(rank===2?30:17),-d-17);sun.target.position.set(0,fly,-d-4)
   haze.position.set(12,fly+5,-d-23);haze.material.opacity=rank===1?.39:.08
   const deck=next?.hole&&d>=next.end?(next.landing??0):floor
   const height=Math.max(0,floor+y-deck)
   shadow.position.set(x,deck+.044,human.root.position.z)
   shadow.scale.set(.89+height*.31,1.44+height*.26+slide*.58,1)
   shadow.material.opacity=.79/(1+height*2)
   shadow.visible=!miss&&!(next?.hole&&d>next.d&&d<next.end)
   renderer.render(scene,camera)
 }
}
