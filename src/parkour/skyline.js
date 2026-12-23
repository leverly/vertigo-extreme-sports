import * as T from 'three'
import {palm} from '../palms.js'
const {sin}=Math

// Project the rail lighting onto the wet slab so that the apparent position
// of the broken reflections changes with the observer's viewing angle.
export function wetConcrete(material){
 material.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 slab;\n'+shader.vertexShader.replace('#include <begin_vertex>',
     '#include <begin_vertex>\nslab=(modelMatrix*vec4(position,1.)).xyz;')
   shader.fragmentShader='varying vec3 slab;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
     vec3 look=normalize(slab-cameraPosition);
     float shine=pow(1.-abs(look.y),2.);
     vec2 grit=texture2D(map,vMapUv*1.75).rg;
     float grain=grit.g*1.48+grit.r-.56;
     float bank=abs(slab.x+look.x*.44/max(.13,-look.y)+.33*grain);
     float rail=exp(-6.*abs(bank-5.1))+exp(-2.1*abs(bank-4.27))*.61;
     float lamps=.5+.5*sin(slab.z*.47+grain*2.);
     vec3 signs=mix(vec3(.028,.44,.98),vec3(.96,.012,.32),smoothstep(.48,.9,lamps));
     outgoingLight*=.77+.29*grit.r;
     outgoingLight+=(vec3(.055,.045,.16)+signs*rail)*(.32+shine)*(.52+grit.g);
     #include <opaque_fragment>
   `)
 }
}

// Use the same spatial batches as the surrounding buildings. These additions
// never spawn on the running surface or take part in obstacle selection.
export function district({port,night,add,box,glow,shade}){
 const palmGeo=port?palm():null
 const leaves=port?new T.IcosahedronGeometry(1,0):null
 const fronds=port?new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}):null
 function terrace(x,y,d,size){
   const len=size*1.25
   box(0x765148,x,y+.32,d,.86,.64,len)
   box(0xd8aa81,x,y+.6,d,.92,.11,len+.08)
   add(palmGeo,fronds,0xffffff,x,y+.4,d,size,size,size,0,d*7,0,false)
   for(let i=0;i<16;i++){
     const z=d+len*(i/16-.47),off=.23*sin(i*29+d)
     add(leaves,shade,i%3===1?0x247335:0x569438,x+off,y+.76,z,.32,.24+.12*sin(i*41),.35,0,i*3,0,false)
     if(i%3!==0)add(leaves,shade,i%2?0xf75761:0xffac79,x+off,y+.96+.07*sin(i*2),z,.14,.13,.15,0,i,0,false)
   }
 }
 function crown(x,y,d,w,l,n){
   const trim=night?0x13223e:port?0x23475b:0x65717a
   if(n%4===1){
     box(trim,x,y+3.8,d,w*.67,7.6,l*.69,0,0,0,false)
     for(let j=0;j<3;j++)glow(night?0xffc468:0xb6cdd7,x,y+5+j,d,w*.69,.19,l*.71)
   }
   if(n%3!==0){
     for(const k of [-1,1]){
       box(trim,x+k*w*.482,y-34,d,.28,71,l+.31,0,0,0,false)
       box(trim,x,y-34,d+k*l*.478,w+.38,70,.19,0,0,0,false)
     }
   }
   if(port&&n%4!==1&&x>-55)for(let i=-1;i<2;i++)terrace(x+w*.414,y+.21,d+i*l*.31,4.1+sin(i+d))
   if(night&&n%4!==2){
     const band=n%2?0xf255b9:0x62baff
     for(let k=0;k<5;k++){
       const level=y-k*14
       box(trim,x,level,d,w+.62,.82,l+.62,0,0,0,false)
       glow(k%2?0xffc37a:band,x,level+.31,d,w+.65,.13,l+.65)
     }
   }
 }
 function roadside(side,from,to){
   if(port){
     for(let p=from+6+(side+1)*3.1;p<to-3.1;p+=15.8){
       if(p<8)continue
       box(0x667786,side*5.67,-.17,p,1.64,.35,4.8)
       terrace(side*5.97,0,p,3.09+.49*sin(p))
     }
   }else for(let p=from+6;p<to-1;p+=12){
     box(0x202a35,side*5.23,.52,p,.16,.99,.28,0,0,0,false)
     glow(night?0x76e8ff:0xffaf26,side*5.23,1.05,p,.18,.26,.34)
   }
 }
 return {crown,roadside}
}
