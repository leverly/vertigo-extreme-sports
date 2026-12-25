import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
import {group,block} from '../athlete.js'
import {position,racingLine,pace} from './circuits.js'
import {mesh,basic,canvas,label,bake} from './mesh.js'

const PI=Math.PI
// Two edges of a strip in local lateral and vertical coordinates, UVs in metres.
function strip(site,x,h,X,H,period){
 const count=Math.ceil(site.lap/2),vertices=[],uv=[],idx=[]
 for(let i=0;i<=count;i++){
  const d=site.lap*i/count,k=i*2
  for(const [off,height] of [[x,h],[X,H]]){
   const p=position(site,d,off)
   vertices.push(p.x,p.y+height,p.z)
   uv.push(off===x&&height===h?0:1,i/count*Math.round(site.lap/period))
  }
  if(i)idx.push(k-2,k-1,k,k,k-1,k+1)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(idx);g.computeVertexNormals()
 return g
}
function repeat(map,props={}){
 map.wrapT=T.RepeatWrapping
 return new T.MeshBasicMaterial({map,side:T.DoubleSide,...props})
}
function asphalt(random,night){
 const map=canvas(1024,2048,(g,w,h)=>{
  const pixels=g.createImageData(w,h)
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const d=(j*w+i)*4
   const r=random()
   const value=(night?32:69)+42*(r-.5)+42*Math.pow(r,10)+3*Math.sin(i*.05)-22*(Math.abs(i-512)/512)**5
   pixels.data.set([value,value+1,value+6,255],d)
  }
  g.putImageData(pixels,0,0)
  for(let n=0;n<6500;n++){
   g.fillStyle=random()<.6?'#08080e12':'#efebda0a'
   g.fillRect(random()*w,random()*h,random()*5,5+random()**3*250)
  }
  for(let n=0;n<32;n++){
   g.strokeStyle='#00000a10';g.lineWidth=6+random()*14
   const x=random()*900+60,y=random()*h,bend=random()*200-100
   for(const dx of [-48,48]){
    g.beginPath();g.moveTo(x+dx,y);g.quadraticCurveTo(x+dx+3,y+200,x+dx+bend,y+650);g.stroke()
   }
  }
 })
 map.wrapT=T.RepeatWrapping
 return map
}
function wetRoad(scene,g,map,quality){
 const shader=Reflector.ReflectorShader
 // Project the live scene onto the wet asphalt. The aggregate breaks the
 // reflection into streaks, with more shine at grazing angles.
 const mirror=new Reflector(g.rotateX(PI/2),{
  textureWidth:[400,720,1024][quality],textureHeight:[240,432,640][quality],multisample:0,
  shader:{...shader,
   vertexShader:'varying vec2 surface;\n'+shader.vertexShader.replace('vUv =','surface=uv; vUv ='),
   fragmentShader:`varying vec2 surface;
    uniform sampler2D road;
    uniform sampler2D tDiffuse;
    varying vec4 vUv;
    void main(){
     vec3 grit=texture2D(road,surface).rgb;
     float bump=texture2D(road,surface*vec2(.54,2.)).r;
     vec2 q=vUv.xy/vUv.w+vec2(.055*(grit.g-.022),.4*(bump-.022));
     vec3 c=vec3(0.);
     for(int i=-2;i<3;i++)c+=texture2D(tDiffuse,q+vec2(.001,.007)*float(i)).rgb*.2;
     gl_FragColor=vec4(grit*.86+c*(.32+grit.g*3.5),1.);
     #include <colorspace_fragment>
    }`
  }
 })
 mirror.rotation.x=-PI/2
 mirror.material.uniforms.road={value:map}
 mirror.material.userData.detailMap=map
 scene.add(mirror)
}
export function trackside(scene,site,d,offset=0){
 const p=position(site,d,offset),root=group(scene)
 root.position.set(p.x,p.y,p.z)
 root.rotation.set(Math.atan(p.grade),-p.a,0,'YXZ')
 return root
}
export function road(scene,site,quality,random){
 const half=site.width,night=site.rank===3,alpine=site.rank===2
 const surface=strip(site,-half,0,half,0,31),map=asphalt(random,night)
 if(night)wetRoad(scene,surface,map,quality)
 else{
  const mat=new T.MeshPhongMaterial({map,specular:alpine?0x24242a:0x735040,shininess:alpine?18:8})
  mesh(scene,surface,mat)
 }
 const paint=basic(0xffffff),dark=basic(0x101321)
 const kerb=repeat(canvas(128,512,(g,w,h)=>{
  g.fillStyle='#faf3e7';g.fillRect(0,0,w,h)
  g.fillStyle='#e52330';g.fillRect(0,0,w,h/2)
  for(let i=0;i<4000;i++){g.fillStyle='#22081c21';g.fillRect(random()*w,random()*h,2,5)}
  for(let i=0;i<4;i++){g.fillStyle='#100a202c';g.fillRect(i*32,0,4,h)}
 }))
 const wall=repeat(canvas(128,2048,(g,w,h)=>{
  g.translate(128,0);g.rotate(PI/2)
  for(let i=0;i<4;i++){
   g.fillStyle=['#081426',night?'#0e798a':'#db3917','#15263c',night?'#a41564':'#c5ccd7'][i]
   g.fillRect(i*512,0,512,128)
   g.fillStyle=i===3&&!night?'#0d2334':'#fff'
   g.font='italic 900 72px Inter,sans-serif';g.textAlign='center'
   g.fillText(['VERTIGO','///   APEX','V   SPORT','RACING'][i],256+i*512,88,426)
  }
  g.fillStyle='#080916';g.fillRect(0,121,h,7)
 }))
 const meshFence=repeat(canvas(256,512,(g,w,h)=>{
  g.strokeStyle='#13223298';g.lineWidth=1.6
  for(let i=-512;i<1024;i+=17){
   g.beginPath();g.moveTo(0,i);g.lineTo(w,i+w);g.moveTo(0,i);g.lineTo(w,i-w);g.stroke()
  }
  g.fillStyle='#152235';g.fillRect(0,0,w,7);g.fillRect(w-5,0,5,h)
  g.fillStyle='#cdd4e5';g.fillRect(0,0,w,2)
 }),{transparent:true,depthWrite:false,opacity:.74})
 const apron=basic(night?0x16212e:alpine?0x22786b:0x22556a)
 for(const sign of [-1,1]){
  const band=(mat,x,y,X,Y,period=5)=>mesh(scene,strip(site,sign*x,y,sign*X,Y,period),mat)
  band(paint,half-.18,.012,half,.012)
  band(kerb,half,.014,half+1,.065,4.8)
  band(apron,half+1,.061,half+3.1,.018)
  band(paint,half+2.53,.045,half+2.64,.045)
  const rail=half+2.96
  const billboard=band(wall,rail,0,rail,1.14,26)
  // Flip the far-side print to read from inside the track.
  if(sign===-1){
   const uv=billboard.geometry.attributes.uv
   for(let i=0;i<uv.count;i++)uv.setY(i,-uv.getY(i))
  }
  band(basic(night?(sign>0?0xff2476:0x18dff5):0xdee4eb),rail-.04,1.14,rail-.04,1.245)
  if(!alpine)band(meshFence,rail,1.18,rail,3.63,5.4)
 }
 const start=trackside(scene,site,0)
 for(let i=0;i<36;i++)for(let j=0;j<3;j++)
  block(start,(i+j)%2?paint:dark,(i-17.5)*half/18,.017,-j*.39,half/18,.01,.39)
 bake(start)
 for(let i=0;i<6;i++){
  const box=trackside(scene,site,8.5*i,i%2?2.4:-2.4)
  block(box,paint,0,.023,-2.95,2.86,.018,.12)
  for(const side of [-1,1])block(box,paint,side*1.39,.022,-2.25,.08,.017,1.48)
  bake(box)
 }
 const banner=label('V E R T I G O     / /     GP','#11192c','#ffffff',9)
 const red=basic(night?0xf82e68:0xff4513)
 const gates=[59,...site.turns.filter((_,i)=>i%3===1).map(c=>c.start-98)]
 for(const d of gates){
  const gate=trackside(scene,site,d)
  for(const sign of [-1,1]){
   block(gate,dark,sign*(half+3.28),3.62,0,.57,7.24,.76)
   block(gate,red,sign*(half+3.28),4.37,.401,.36,5.62,.01)
  }
  block(gate,dark,0,7,0,half*2+7,2.05,.76)
  block(gate,red,0,5.978,.407,half*2+7,.14,.011)
  mesh(gate,new T.PlaneGeometry(17,1.93),banner,0,7,.39)
  for(const sign of [-1,1])for(let i=0;i<3;i++)
   block(gate,red,sign*(half+2.2-i*.46),7,.417,.29,1.65,.04).rotation.z=-.29
  bake(gate)
 }
 const distances=[150,100,50].map(n=>label(String(n),'#ffffff','#081022',1.52))
 const arrows=[label('❮','#131724','#ffdf33',1),label('❯','#131724','#ffdf33',1)]
 for(const c of site.turns){
  distances.forEach((m,i)=>{
   const post=trackside(scene,site,c.start-150+i*50,-c.dir*(half+2.89))
   mesh(post,new T.PlaneGeometry(1.67,1.1),m,0,2.23,0).rotation.y=c.dir*.31
  })
  for(let d=c.start;d<c.end;d+=16){
   const pole=trackside(scene,site,d,-c.dir*(half+2.8))
   mesh(pole,new T.PlaneGeometry(1.6,1.48),arrows[c.dir>0?1:0],0,2.06,0).rotation.y=c.dir*.62
  }
 }
 // Upcoming racing line uses the same braking envelope as the HUD.
 const guide=new T.InstancedMesh(new T.PlaneGeometry(.63,1.94),new T.MeshBasicMaterial({
  transparent:true,opacity:.68,depthWrite:false,map:canvas(64,128,g=>{
   g.fillStyle='white';g.beginPath();g.moveTo(0,110);g.lineTo(0,66);g.lineTo(32,4)
   g.lineTo(64,66);g.lineTo(64,110);g.lineTo(32,62);g.fill()
  })}),29)
 guide.frustumCulled=false;scene.add(guide)
 const obj=new T.Object3D(),color=new T.Color()
 return s=>{
  for(let i=0;i<guide.count;i++){
   const d=Math.floor(s.d/4)*4+12+i*4,p=position(site,d,racingLine(site,d))
   obj.position.set(p.x,p.y+.066,p.z)
   obj.rotation.set(-PI/2+Math.atan(p.grade),-p.a,0,'YXZ')
   obj.updateMatrix();guide.setMatrixAt(i,obj.matrix)
   const over=s.v-pace(site,d)
   guide.setColorAt(i,color.setHex(over>2?0xff3222:over>-3?0xffbb22:0x28ffcd))
  }
  guide.instanceMatrix.needsUpdate=guide.instanceColor.needsUpdate=true
 }
}
