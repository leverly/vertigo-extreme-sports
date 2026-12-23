import {smooth,lerp} from '../physics.js'
const {floor,sin,cos,hypot,abs,max,min}=Math

function sample(x,z){
 let a=Math.imul(x,374761393)+Math.imul(z,668265263)|0
 a=Math.imul(a^(a>>>13),1274126177)
 return ((a^(a>>>16))>>>0)/4294967296
}
export function noise(x,z){
 const i=floor(x),j=floor(z),u=smooth(0,1,x-i),v=smooth(0,1,z-j)
 return lerp(lerp(sample(i,j),sample(i+1,j),u),lerp(sample(i,j+1),sample(i+1,j+1),u),v)
}

// Metres relative to the beacon. Keep even the last playable grid cell flat.
// Deep ocean, coral shelf and breakers all use the same bathymetry.
export const waterLine=-11
export function relief(id,x,z){
 const r=hypot(x,z)
 if(r<=586)return 0
 const a=noise(x/835+3,z/835+1),b=noise(x/348,z/348+11)
 const c=noise(x/144+5,z/144),d=noise(x/61,z/61),e=noise(x/25,z/25)
 const flutes=(c-.5)*124+(d-.5)*54+(e-.5)*19
 if(id==='lagoon'){
   const margin=608+316*b*b+115*a+flutes+51*sin(z*.009+x*.006)
   const atoll=r-max(612,margin)
   const chain=220*(.54-a)+204*(.48-b)+flutes+76*smooth(860,1420,r)
   const coast=min(atoll,chain*2.76+350*(1-smooth(776,1040,r)))
   const upland=smooth(15,318,-coast)*(33+256*b+flutes*.41)
   const shelf=smooth(0,178,coast)
   const reef=smooth(76,10,abs(coast-130-76*c))*(.48+.52*d)
   const floor=waterLine+max(-20,min(23,-coast*.24))+upland
     -shelf*(92+91*c)+reef*112-114*smooth(201,342,coast)
   return lerp(0,floor,smooth(586,652,r))
 }
 if(id==='glacier'){
   // Branching ridges rise on either side of an ice-carved channel.
   const line=x-991-289*sin(z*.0025)+z*.41+flutes*.77
   const shore=abs(line)-(407+161*b+85*cos(z*.004))
   const ridge=1-abs(2*a-1)
   const massif=92+793*ridge*ridge+395*b+flutes*1.64+104*sin((x-z)*.007)
   const ridgeToe=smooth(-47,985,shore+106*(b-.5))*smooth(578,1650,r)
   const h=-117+smooth(-296,31,shore)*120+(12+89*c)*smooth(0,312,shore)+massif*ridgeToe
   return h*smooth(586,683+319*smooth(-18,119,shore),r)
 }
 // The long windward face and short lee slope form an asymmetric crest.
 const u=.89*x+.46*z,v=.89*z-.46*x
 const phase=u/336+.22*sin(v*.007)+.17*sin(v*.012+u*.004)+.45*b+.098*c
 const f=phase-floor(phase)
 const dune=f<.72?(f/.72)**1.7:(1-f)/.28
 const sand=8+(42+61*a)*dune+26*b+13*c+5*d
 const bluff=smooth(1320,2310,r)*smooth(.45,.69,a*.73+.27*b)*(274+flutes*.51+67*c)
 const channel=abs(x-1150-202*sin(.004*z)-.19*z+flutes*.62)
 const bed=lerp(-66+36*c,sand+bluff,smooth(42,192,channel))
 return bed*smooth(586,920,r)
}
