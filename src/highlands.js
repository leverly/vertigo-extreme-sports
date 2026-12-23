import * as T from 'three'

// Match the horizon to the angle of the valley floor. The panoramic plates
// end below the zenith, where the sky continues as a gradient (even inverted).
export function mountainSky(scene,site,tex){
 const desert=site.id==='red'||site.id==='mesa'
 const mist=site.id==='fjord'||site.id==='falls'
 const mat=new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,
  uniforms:{
   tex:{value:tex},haze:{value:scene.fog.color},cold:{value:+mist},
   summit:{value:new T.Color(desert?0x41365e:mist?0x224f87:0x074278)},
   origin:{value:new T.Vector2(site.wing?.54:.596,site.wing?(desert?.526:.529):.468)}
  },
  vertexShader:'varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 ray;
   uniform sampler2D tex;
   uniform vec2 origin;
   uniform vec3 haze,summit;
   uniform float cold;
   void main(){
    vec3 v=normalize(ray);
    vec2 uv=origin+vec2(atan(v.x,-v.z)/3.14159265,asin(clamp(v.y,-1.,1.))*.72);
    vec3 c=texture2D(tex,clamp(uv,vec2(-2.,.005),vec2(2.,.999))).rgb;
    c=mix(c,c*vec3(.52,.84,1.18)+vec3(.009,.038,.073),cold);
    c=mix(c,summit,smoothstep(.85,1.19,uv.y));
    c=mix(haze,c,smoothstep(-.135,.053,v.y));
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`
 })
 const sky=new T.Mesh(new T.SphereGeometry(site.wing?4900:1300,64,48),mat)
 sky.renderOrder=-5
 scene.add(sky)
 return sky
}

// Each river strip stores signed distance across the channel in U and
// metres downstream in V. Break up both banks without tiling a foam decal.
export function currentMaterial(site,water,clock){
 const bay=site.id==='fjord'
 const colors={
  ridge:[0x008796,0x50efda],falls:[0x007b72,0x60f5c9],red:[0x00616c,0x23d2ae],
  sky:[0x00849d,0x85f3d4],fjord:[0x054969,0x12b59f],mesa:[0x006370,0x31d8ac]
 }
 const [deep,shallow]=colors[site.id]
 const m=new T.MeshBasicMaterial({map:water,side:T.DoubleSide})
 m.userData.sunWater=true
 m.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,{clock,deep:{value:new T.Color(deep)},shallow:{value:new T.Color(shallow)},rapids:{value:bay?.13:site.wing?.84:1}})
   shader.fragmentShader='uniform float clock,rapids;uniform vec3 deep,shallow;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
    vec2 flow=vec2(vMapUv.x*.72,vMapUv.y*.017);
    vec3 swirl=texture2D(map,flow*1.76+vec2(.0,.043*clock)).rgb;
    vec3 base=texture2D(map,flow+vec2(.08*swirl.g,.024*clock)).rgb;
    float edge=abs(vMapUv.x)+.24*base.g;
    float bar=smoothstep(.35,.94,.46*sin(flow.y*5.6+1.7*flow.x+swirl.g)+base.g+.23);
    float sand=smoothstep(.62,1.2,edge);
    vec3 tint=mix(deep,shallow,clamp(.56*base.g+.58*swirl.g+.51*sand+.24*bar,0.,1.));
    float foam=smoothstep(.28,.65,swirl.r+base.r+.18*bar+.15*sand);
    float chop=texture2D(map,flow*4.31+vec2(base.g*.07,.085*clock)).g;
    diffuseColor.rgb=mix(tint*(.54+base.g*1.41+.54*chop),vec3(.85,1.,.98),rapids*foam*(.64+.36*chop));
   `)
 }
 return m
}

// Wind and erosion reveal alternating cap rock, iron oxide and pale seams.
export const sandstoneGLSL=`
 vec3 stratum(vec3 p,vec3 albedo){
  float h=p.y+.035*p.x+4.1*sin(p.z*.021+p.x*.014)+1.8*sin(.063*p.z)+albedo.r*5.6;
  float s=.63*sin(.137*h+1.64*sin(.065*h))+.37*sin(h*.57)+.21*sin(h*1.65)+.52*cos(.054*h);
  vec3 pigment=mix(vec3(.64,.39,.55),vec3(1.46,1.17,.87),smoothstep(-1.12,.94,s));
  pigment=mix(pigment,vec3(1.42,1.78,1.54),smoothstep(.95,1.32,s)*.68);
  return pigment*albedo;
 }`

// A single batch of fluted sandstone stacks perched beyond the jump corridor.
export function pinnacles(scene,stone,groups){
 const pos=[],uv=[],idx=[],colors=[]
 for(const [x,y,z,r,h] of groups){
   const rings=27,sides=16,first=pos.length/3
   for(let j=0;j<=rings;j++){
     const t=j/rings
     const w=1.01-.41*t+.55*(1-t)**7+.1*Math.sin(t*25+z)+.12*Math.cos(t*42)+.29*(t>.86)-.16*(t>.97)
     for(let i=0;i<=sides;i++){
       const a=2*Math.PI*i/sides
       const f=w*(1+.11*Math.sin(5*a+x)+.17*Math.sin(3*a+z)+.076*Math.cos(7*a+t*15))
       const k=pos.length/3
       pos.push(x+r*(Math.cos(a)*f+.13*t),y+h*t+1.2*Math.sin(a*3+t),z+r*Math.sin(a)*f*.78)
       uv.push(i*1.67/sides,t*h/62)
       const shade=.67+.4*t+.12*Math.cos(t*19)
       colors.push(shade,shade*(.69+.26*t),shade*(.85+.15*t))
       if(i&&j)idx.push(k-sides-2,k-1,k,k,k-sides-1,k-sides-2)
     }
   }
   for(let i=1;i<sides-1;i++){
     const start=first+rings*(sides+1)
     idx.push(start,start+i+1,start+i)
   }
 }
 const g=new T.BufferGeometry()
 g.setIndex(idx)
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.computeVertexNormals()
 scene.add(new T.Mesh(g,new T.MeshLambertMaterial({map:stone,vertexColors:true,side:T.DoubleSide})))
}
