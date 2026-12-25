// Rock stacks have very different heights and scales. Sample in metres,
// including on the undersides of arches, to avoid stretched UVs and poles.
export function cliffFace(material,style,sky=null){
 const coast=!!sky
 material.map.anisotropy=4
 if(coast)material.fog=false
 material.customProgramCacheKey=()=>('cliff-v2-'+style)
 material.onBeforeCompile=shader=>{
  if(coast)Object.assign(shader.uniforms,sky.uniforms)
  const vary='varying vec3 outcrop,rockNormal;\n'
  shader.vertexShader=vary+shader.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    vec4 cliffPoint=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      cliffPoint=instanceMatrix*cliffPoint;
    #endif
    outcrop=(modelMatrix*cliffPoint).xyz;
    rockNormal=inverseTransformDirection(transformedNormal,viewMatrix);
  `)
  const map=`
    vec3 face=normalize(rockNormal);
    vec3 weights=face*face;weights*=weights;
    weights/=dot(weights,vec3(1.));
    vec3 pt=outcrop*.073;
    float y=outcrop.y+.59*sin(pt.x*1.9+pt.z)+.14*cos(pt.z*8.-pt.x);
    pt.y=y*.105;
    vec3 grain=texture2D(map,pt.zy).rgb*weights.x
              +texture2D(map,pt.xz).rgb*weights.y
              +texture2D(map,pt.xy).rgb*weights.z;
    float bed=sin(2.7*y+grain.r*3.)+.45*cos(5.23*y+pt.x);
    float layers=1.+.13*sin(.83*y+pt.z)+.11*bed*(1.-smoothstep(.18,.8,fwidth(y)));
    vec3 rock=grain*layers;
    ${coast?`
     // A dark tide mark and a broken mineral rim anchor the rocks to the sea.
     float shore=outcrop.y-1.2*grain.r;
     rock*=mix(vec3(.38,.54,.59),vec3(1.),smoothstep(.22,2.45,shore));
     rock+=vec3(.27,.33,.35)*(1.-smoothstep(.0,.68,abs(shore-.19)));
    `:''}
    ${style==='basalt'?`
     float cap=smoothstep(.42,.86,face.y+grain.r*.58)*smoothstep(1.,6.,outcrop.y);
     rock=mix(rock,vec3(2.4,2.58,2.82)*(.84+.6*grain.r),cap);
    `:style==='limestone'||style==='gorge'?`
     float plant=smoothstep(.21,.59,face.y+grain.g*.37)*smoothstep(.08,.36,grain.r+.14*sin(pt.z*7.+pt.y));
     rock=mix(rock,vec3(.12,.22,.045)*(.54+2.3*grain.g),plant);
    `:''}
    diffuseColor.rgb*=rock;
  `
  shader.fragmentShader=vary+(sky?.source||'')+shader.fragmentShader.replace('#include <map_fragment>',map)
  if(coast)shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 ray=outcrop-cameraPosition;
    float haze=smoothstep(45.,224.,length(ray));
    outgoingLight=mix(outgoingLight,panorama(normalize(ray)),haze);
    #include <opaque_fragment>
  `)
 }
}
