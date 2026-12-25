import {detailRange} from '../detail-range.js'
import * as T from 'three'
import {mesh,batch,canvasMap} from '../moto/terrain.js'
import {line,base,snowY,inGap,grade} from './run.js'
import {smooth,lerp} from '../physics.js'

const {abs,sin,cos}=Math
function panorama(scene,tex,night,forest){
 const sky=mesh(scene,new T.SphereGeometry(1300,80,48),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,
  uniforms:{tex:{value:tex},fog:{value:scene.fog.color},origin:{value:new T.Vector2(forest?.33:.53,night?.712:.63)},
   topColor:{value:new T.Color(night?0x051531:0x1563a4)},night:{value:+night}},
  vertexShader:`varying vec3 ray;
   void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 ray;
  uniform sampler2D tex;
  uniform vec3 fog,topColor;
  uniform vec2 origin;
  uniform float night;
  void main(){
    vec3 v=normalize(ray);
    vec2 uv=origin+vec2(atan(v.x,-v.z)/3.141593,asin(clamp(v.y,-1.,1.))*(.91+night*.17));
    vec3 c=texture2D(tex,vec2(uv.x,clamp(uv.y,.001,.999))).rgb;
    c=mix(c,topColor,smoothstep(.94,1.17,uv.y));
    c=mix(fog,c,smoothstep(-.7,-.16,v.y));
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
  }`
 }))
 sky.renderOrder=-5
 return sky
}
// Tileable wind ripples, granular highlights, corduroy grooves and old tracks.
function powder(random){
 const map=canvasMap(1024,1024,(c,w,h)=>{
  const img=c.createImageData(w,h),p=img.data
  const values=Float32Array.from({length:256*256},()=>random()-.5)
  function noise(x,y,n,m){
   const a=Math.floor(x),b=Math.floor(y),l=a%n,r=(a+1)%n
   const top=(b%m)*256,bottom=((b+1)%m)*256
   return lerp(lerp(values[top+l],values[top+r],x-a),lerp(values[bottom+l],values[bottom+r],x-a),y-b)
  }
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const x=i/w,y=j/h,k=(j*w+i)*4
   const drift=noise(x*13,y*16,13,16)*19+noise(x*35,y*64,35,64)*18
   const streak=noise(x*152,y*14,152,14)*18+4*cos(x*1256.637)
   const val=221+drift+streak+25*(random()-.5)+noise(x*156,y*183,156,183)*16
   p[k]=val-8;p[k+1]=val;p[k+2]=val+9;p[k+3]=255
  }
  c.putImageData(img,0,0)
  for(let i=0;i<12;i++){
   const a=random()*6.28,offset=150+random()*724
   for(const [shift,color,width] of [[0,'#4c749a42',4],[3,'#ffffff89',2]]){
    c.strokeStyle=color;c.lineWidth=width;c.beginPath()
    for(let j=0;j<=h;j+=4)c.lineTo(offset+shift+sin(a+j*2*Math.PI/h)*103,j)
    c.stroke()
   }
  }
 })
 map.wrapS=map.wrapT=T.RepeatWrapping
 return map
}
function slope(scene,site,random,stone,fir,quality){
 const forest=site.rank===1,night=site.rank===3,w=site.width
 const snowy=new T.MeshLambertMaterial({map:powder(random),vertexColors:true})
 const snow=new T.Color(night?0xa9c7f9:0xf8fcff),blue=new T.Color(night?0x318dff:0x46a3db)
 const ice=new T.Color(night?0x6588d9:0x89d1ed)
 const edge=[0,.38,.62,1.6,2.6,4.2,6,8,11,15,20,26,34,45,63,94,151,236,340].map(x=>w+x)
 const columns=[...edge.map(x=>-x).reverse(),...Array.from({length:21},(_,i)=>(i-10)*(w-.23)/10),...edge]
 function terrain(d,x){
  const dist=abs(x)-w
  const y=snowY(site,d)
  if(dist<=0)return y
  const ridge=sin(d*.082+x*.42)+.66*cos(.13*d-.7*x)+.34*sin(d*.43+x)
  const broad=sin(d*.017+.056*x)+.48*cos(d*.034-x*.031)
  const drop=night||(!forest&&x<0)||(forest&&x<0&&sin(d*.008)<.12)
  const drift=smooth(.24,2.6,dist)*(.38+.21*ridge)+Math.min(3.3,dist*.086)*ridge
  const bank=drop?-smooth(night?1:3,44,dist)*49-1.1*dist:dist*(.32+.24*broad)
  return lerp(y,base(site,d),smooth(0,6,dist))+drift+bank
 }
 const stride=columns.length
 for(let start=-60;start<site.length+140;start+=150){
  const pos=[],idx=[],colors=[],uv=[]
  for(let d=start;d<=start+150;d++){
   const center=line(site,d),hole=inGap(site,d-.5)
   const lip=site.lips.find(l=>d<=l.d&&l.d-d<=16)
   for(const [i,x] of columns.entries()){
    const k=pos.length/3,a=abs(x)-w
    const color=snow.clone()
    if(a>0)color.lerp(ice,smooth(.3,19,a)*(.45+.24*sin(x*.43+d*.16)))
    if(a===0||abs(a-.38)<.001)color.copy(blue)
    if(lip&&a<0)color.lerp(new T.Color(0x38eadf),.22+.36*smooth(0,16,16-lip.d+d))
    const shade=.98+.045*cos(.54*x-.15*d)+.05*sin(.34*x+.085*d)+.05*random()
    color.multiplyScalar(shade)
    pos.push(center+x,terrain(d,x),-d);uv.push(x/16,d/18);colors.push(...color.toArray())
    if(i&&d>start&&!hole)idx.push(k-stride-1,k-stride,k,k,k-1,k-stride-1)
   }
  }
  const g=new T.BufferGeometry()
  g.setIndex(idx)
  for(const [k,array,size] of [['position',pos,3],['color',colors,3],['uv',uv,2]])g.setAttribute(k,new T.Float32BufferAttribute(array,size))
  g.computeVertexNormals();mesh(scene,g,snowy)
 }
 const crag=new T.IcosahedronGeometry(1,quality===0?0:1)
 const vertices=crag.attributes.position
 for(let i=0;i<vertices.count;i++){
  const x=vertices.getX(i),y=vertices.getY(i),z=vertices.getZ(i)
  const r=1+.14*sin(7*x-3*y)+.12*cos(8*z+x)
  vertices.setXYZ(i,x*r,y*r,z*r)
 }
 crag.computeVertexNormals()
 const rocks=batch(scene,crag,new T.MeshLambertMaterial({map:stone}),quality)
 const caps=batch(scene,new T.IcosahedronGeometry(1,quality===2?1:0),new T.MeshLambertMaterial({map:snowy.map}),quality)
 const trees=fir&&batch(scene,new T.PlaneGeometry(),new T.MeshBasicMaterial({map:fir,side:T.DoubleSide,alphaTest:.38}))
 const density=[.56,.82,1][quality]
 for(let i=-25;i<site.length+130;i++)for(const side of [-1,1]){
  if(inGap(site,i))continue
  for(let j=0;j<(forest?4:2.5)*density;j++){
   const dist=1.6+random()**2*44,d=i+random(),x=side*(dist+w),y=terrain(d,x),X=line(site,d)+x
   const size=.19+random()**2*Math.min(dist*.29,4.7)
   if(forest&&j%2&&dist>3){
    const h=5+random()*13
    for(let b=0;b<2;b++)trees.put(X,y+h*.42,-d,h*.59,h,1,0xb2c8dd,d+b*Math.PI/2)
   }else{
    const h=size*(forest?.77:1.38),a=random()*6
    rocks.put(X,y-h*.6,-d,size,h,size*1.3,night?0x496599:0xb0c0e6,a)
    caps.put(X,y+h*.13,-d,size*.92,h*.4,size*1.12,night?0x81a6eb:0xeaf6ff,a)
   }
  }
 }
 trees?.finish();rocks.finish();caps.finish()
 // Displace ice below the lip. Pin the top row to the snow mesh so no light
 // leaks through the rim, then fade through blue ice down into the abyss.
 const iceWall=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,map:snowy.map})
 for(const {d,gap} of site.lips)if(gap)for(const u of [d,d+gap]){
  const pos=[],idx=[],colors=[],uv=[],dir=u===d?-1:1
  const cols=columns.slice()
  for(let i=1;i<columns.length;i++){
   const a=columns[i-1],b=columns[i]
   if(abs(a)<55)for(let x=a+.43;x<b-.1;x+=.43)cols.push(x)
  }
  cols.sort((a,b)=>a-b)
  const depth=[0,.24,.71,1.4,2.6,4,6,9,13,19,27,38,52,73,102,159]
  for(const [i,x] of cols.entries()){
   const ridge=sin(x*1.3)+.51*sin(x*3.7)+.29*cos(6*x)
   const seam=sin(x*.26+u)*1.6
   for(const [j,h] of depth.entries()){
    const k=pos.length/3,z=(1+ridge*.65+sin(x*.47+h*.23)+.52*random())*smooth(0,6,h)
    const tint=new T.Color(0xf0fbff).lerp(new T.Color(night?0x75c6ff:0x56d4fa),smooth(.13,2.3,h))
    tint.lerp(new T.Color(0x144d8d),smooth(2+seam,24+seam,h)).lerp(new T.Color(0x0a1d39),smooth(19,65,h))
    tint.multiplyScalar(1+.16*ridge+.17*random()+.12*sin(h*5+seam))
    pos.push(line(site,u)+x+smooth(0,20,h)*.26*sin(x+h),terrain(u,x)-h,-u+dir*z)
    uv.push(x/6,h/8);colors.push(...tint.toArray())
    if(i&&j)idx.push(k-depth.length-1,k-depth.length,k,k,k-1,k-depth.length-1)
   }
  }
  const g=new T.BufferGeometry();g.setIndex(idx)
  for(const [k,array,size] of [['position',pos,3],['color',colors,3],['uv',uv,2]])g.setAttribute(k,new T.Float32BufferAttribute(array,size))
  g.computeVertexNormals();mesh(scene,g,iceWall)
 }
}
function race(scene,site){
 const w=site.width,orange=0xff510c,black=0x142035,white=0xffffff,aqua=0x12ffec
 const rods=batch(scene,new T.BoxGeometry(),new T.MeshBasicMaterial())
 const flags=[-1,1].map(side=>canvasMap(128,512,c=>{
  c.fillStyle='#ff5106';c.fillRect(0,0,128,512)
  c.fillStyle='#121f33';c.fillRect(0,391,128,121)
  c.fillStyle='#fff';c.font='italic 900 83px sans-serif'
  c.save();c.translate(94,372);c.rotate(-Math.PI/2);c.fillText('VERTIGO',0,0,350);c.restore()
  if(side<0){c.translate(128,0);c.scale(-1,1)}
  c.beginPath();c.moveTo(85,405);c.lineTo(44,450);c.lineTo(85,495);c.lineTo(56,495);c.lineTo(14,450);c.lineTo(56,405);c.fill()
 }))
 const banners=flags.map(map=>batch(scene,new T.PlaneGeometry(),new T.MeshBasicMaterial({map,side:T.DoubleSide})))
 for(const [d,x] of site.gates){
  const y=snowY(site,d),X=line(site,d)+x
  for(const side of [-1,1]){
   const p=X+side*site.gateRadius
   rods.put(p,y+2,-d,.077,4.3,.077,black)
   rods.put(p,y+.52,-d,.16,1.05,.16,orange)
   banners[side>0?1:0].put(p+side*.44,y+2.32,-d,.86,3.5,1,white)
  }
  rods.put(X,y+.026,-d,site.gateRadius*2,.04,.38,orange,0,grade(site,d))
 }
 for(let d=0;d<site.length;d+=9)if(!inGap(site,d))for(const side of [-1,1]){
  const x=line(site,d)+w*side,y=snowY(site,d)
  rods.put(x,y+.59,-d,.082,1.32,.082,black)
  rods.put(x,y+1.14,-d,.119,.31,.119,d%18?white:0x37dfff)
 }
 const arrows=[]
 for(const {d} of site.lips){
  for(const side of [-1,1]){
   for(let i=0;i<=15;i+=3){
    const x=line(site,d-i)+side*(w-.26),y=snowY(site,d-i)
    rods.put(x,y+.8,i-d,.145,1.64,.145,aqua)
    rods.put(x,y+1.5,i-d,.19,.22,.19,black)
   }
   for(let j=0;j<3;j++){
    function vertex(k,row){
     const u=d-2.5-4*j-k*.125-row*.7
     return [line(site,u)+side*k*.355,snowY(site,u)+.039,-u]
    }
    for(let k=0;k<16;k++)arrows.push(...vertex(k,0),...vertex(k+1,0),...vertex(k+1,1),...vertex(k+1,1),...vertex(k,1),...vertex(k,0))
   }
  }
  rods.put(line(site,d),snowY(site,d),-d,2*w,.23,.23,aqua)
 }
 const d=site.length,y=snowY(site,d)
 const finish=canvasMap(1024,128,c=>{
  c.fillStyle='#ff5015';c.fillRect(0,0,1024,128);c.fillStyle='#fff'
  c.font='italic 900 96px sans-serif';c.textAlign='center';c.fillText('FINISH',512,98)
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)if((i+j)%2)for(const x of [0,896])c.fillRect(x+i*32,j*32,32,32)
 })
 for(const side of [-1,1])rods.put(line(site,d)+side*w,y+3,-d,.37,7,.37,black)
 mesh(scene,new T.PlaneGeometry(2*w,2.3),new T.MeshBasicMaterial({map:finish,side:T.DoubleSide})).position.set(line(site,d),y+5.7,-d)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(arrows,3))
 mesh(scene,g,new T.MeshBasicMaterial({side:T.DoubleSide}))
 banners.forEach(b=>b.finish());rods.finish()
}
export async function mountain(scene,site,quality,random){
 const night=site.rank===3,forest=site.rank===1
 scene.background=new T.Color(night?0x536393:forest?0xc4def2:0x9bcbef)
 scene.fog=new T.FogExp2(scene.background,forest?.0049:.0037)
 scene.add(new T.HemisphereLight(0x92caff,0x646ca2,1.35),new T.DirectionalLight())
 const loader=new T.TextureLoader()
 const [alps,stone,fir]=await Promise.all([night?'snowboard/boreal':'snowboard/alps','media/cliff',forest?'snowboard/fir':null].map(async path=>{
  if(!path)return null
  const tex=await loader.loadAsync(path+'.png')
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;tex.wrapS=T.MirroredRepeatWrapping;return tex
 }))
 const sky=panorama(scene,alps,night,forest)
 slope(scene,site,random,stone,fir,quality)
 // Static occlusion is baked for the complete mountain at load time. In play
 // keep only nearby sectors of rocks and trees inside the atmospheric haze.
 const details=detailRange(scene)
 const sectors=scene.children.filter(o=>o.isInstancedMesh&&!o.userData.detailStarts)
 for(const sector of sectors)sector.computeBoundingSphere()
 race(scene,site)
 return (camera,d)=>{
  sky.position.copy(camera.position)
  details(camera)
  const range=forest?390:520
  for(const sector of sectors){
   const {center,radius}=sector.boundingSphere
   sector.visible=Math.abs(center.z+d)<range+radius
  }
 }
}
