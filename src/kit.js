// Team colour is opt-in. Never recolour checkpoints, scenery or other riders.
export const kits=[
 {name:'日落橙',color:0xff580d,need:0},
 {name:'冰川青',color:0x13d9cd,need:1},
 {name:'竞速黄',color:0xffc627,need:9},
 {name:'极光紫',color:0xb991ff,need:33},
 {name:'雪峰白',color:0xe9f4ff,need:75},
 {name:'冠军红',color:0xf61a4f,need:99}
]
export function team(m){
 m.userData.kit={base:m.color.clone(),glow:m.emissive?.clone()}
 return m
}
export function dress(scene,index){
 const unlocked=kits[index],seen=new Set()
 scene.traverse(o=>{
  if(o.userData.kitFabric){
   const {indices,base}=o.userData.kitFabric
   const tint=base.clone()
   if(index&&unlocked)tint.setHex(unlocked.color)
   const attr=o.geometry.attributes.color
   for(const i of indices)attr.setXYZ(i,tint.r,tint.g,tint.b)
   attr.needsUpdate=true
  }
  const m=o.material,k=m?.userData?.kit
  if(!k||seen.has(m))return
  seen.add(m)
  if(index&&unlocked){
   m.color.setHex(unlocked.color)
   if(m.emissive)m.emissive.copy(m.color).multiplyScalar(Math.hypot(k.glow.r,k.glow.g,k.glow.b)*.6)
  }else{
   m.color.copy(k.base)
   if(m.emissive)m.emissive.copy(k.glow)
  }
 })
}

// Object-space cloth detail follows the panel as its bone moves. Suppress
// sub-pixel threads at distance to avoid sparkle during fast camera moves.
export function textile(...materials){
 for(const m of materials){
  m.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 fabricP;\n'+shader.vertexShader.replace('#include <begin_vertex>',
    'fabricP=position;\n#include <begin_vertex>')
   shader.fragmentShader='varying vec3 fabricP;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec3 fp=fabricP;
    float warp=fp.y*114.+3.25*sin(14.*fp.x+8.*fp.z)+1.7*sin(fp.z*23.-fp.y*12.);
    float pocket=pow(.5+.5*cos(warp),5.)*smoothstep(.015,.154,abs(fp.x)+.45*abs(fp.z));
    float twill=dot(fp,vec3(823.,469.,608.));
    float threads=sin(twill)*sin(812.*fp.y-412.*fp.x);
    float fabricLight=1.-.16*pocket*(1.-smoothstep(.8,3.1,fwidth(warp)))
      +.085*threads*(1.-smoothstep(.62,3.,fwidth(twill)));
    diffuseColor.rgb*=fabricLight;
   `)
  }
  m.customProgramCacheKey=()=>'woven-panel-1'
 }
}
