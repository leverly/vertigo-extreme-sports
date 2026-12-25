import * as T from 'three'
import {block,group,rod,oval,mat} from '../athlete.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Combine rigid parts with the same finish. The two rotors retain independent pivots.
function weld(frame){
 const groups=new Map()
 frame.updateMatrixWorld()
 frame.traverse(o=>{
   if(!o.isMesh)return
   const geo=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
   geo.applyMatrix4(o.matrixWorld)
   if(!groups.has(o.material))groups.set(o.material,[])
   groups.get(o.material).push(geo)
 })
 frame.clear()
 for(const [m,geos] of groups){
   frame.add(new T.Mesh(mergeGeometries(geos),m))
   geos.forEach(g=>g.dispose())
 }
}
export function helicopter(scene){
 const hull=new T.Group()
 const ink=mat(0x172029,.38,.4),trim=mat(0x343b40,.4,.3),metal=mat(0xa5a9a9,.55,.25)
 const paint=mat(0xff5211,.16,.31),white=mat(0xf8f6e7),glass=mat(0x102939,.24,.29)
 const webbing=mat(0xc35722,.12,.74),seat=mat(0x435966,.06,.87),safety=mat(0xfeb636,.26,.47)
 const red=new T.MeshBasicMaterial({color:0xff2400}),light=new T.MeshBasicMaterial({color:0xfff6bb})
 // Door sill at z = 0.15, skid immediately under the boots.
 block(hull,ink,0,.42,1.06,3.24,.3,1.93)
 block(hull,paint,0,.54,1.06,3.3,.19,1.98)
 block(hull,trim,0,.652,1.07,3.14,.035,1.95)
 block(hull,ink,0,1.45,1.98,2.7,1.67,.12)
 block(hull,paint,-.1,2.27,1.05,3.32,.21,1.99)
 block(hull,ink,0,2.14,1.05,3.03,.106,1.9)
 for(const side of [-1,1]){
   const x=side*.84
   block(hull,ink,x,1.41,1,.13,1.55,1.89)
   block(hull,paint,x,1.45,.089,.095,1.62,.087)
   rod(hull,metal,.024,[x,.8,.02],[x,2.11,.02])
   // Boarding handles, latches and inset headliner.
   for(const y of [1.02,1.66])rod(hull,trim,.023,[x,y,.057],[x*.94,y,-.066])
   rod(hull,safety,.021,[x*.94,1.02,-.066],[x*.94,1.66,-.066])
   block(hull,ink,x*.72,2.096,.7,.125,.055,.815)
   block(hull,light,x*.72,2.064,.7,.071,.013,.65)
   for(let j=0;j<5;j++)block(hull,metal,x*.91,.682,.26+.142*j,.045,.014,.083)
   const chair=group(hull,side*.398,.75,1.45)
   block(chair,trim,0,.54,.04,.67,.96,.18).rotation.x=.096
   block(chair,trim,0,.23,-.17,.68,.21,.59)
   block(chair,ink,0,1,.07,.48,.28,.22)
   oval(chair,seat,0,1.01,-.009,.243,.154,.072)
   for(let j=0;j<4;j++)oval(chair,seat,0,.38+.142*j,-.056,.307,.089,.054)
   for(const s of [-1,1]){
    rod(chair,ink,.027,[s*.28,.09,-.4],[s*.28,.217,-.4])
    block(chair,webbing,s*.117,.622,-.139,.05,.609,.017).rotation.z=-s*.29
    block(chair,metal,s*.15,.734,-.155,.066,.041,.017)
    block(chair,ink,s*.131,.364,-.21,.22,.041,.07)
   }
   block(chair,metal,0,.355,-.221,.089,.075,.037)
 }
 for(let i=0;i<9;i++)block(hull,ink,i*.19-.76,.538,.061,.093,.16,.012).rotation.z=-.41
 // The nose and engine bulkhead terminate flush with the cabin walls.
 const shell=(rings,finish)=>{
   const geo=new T.PlaneGeometry(1,1,48,rings.length-1)
   rings.forEach(([x,y,h,w],j)=>{
     for(let i=0;i<=48;i++){
       const a=Math.PI*2*i/48
       geo.attributes.position.setXYZ(j*49+i,x,y+h*Math.sin(a),1.05+w*Math.cos(a))
     }
   })
   geo.computeVertexNormals()
   const m=finish.clone();m.side=T.DoubleSide
   hull.add(new T.Mesh(geo,m))
 }
 const nose=[[-3.13,1.29,.01,.01],[-3.092,1.305,.24,.303],[-2.95,1.35,.47,.565],[-2.68,1.385,.698,.816],[-2.38,1.421,.869,.935],[-2.04,1.42,.962,1.009],[-1.62,1.407,1.005,1.044],[-1.22,1.39,.992,1.042],[-.84,1.364,.953,.98]]
 shell(nose,paint)
 shell([[.839,1.366,.951,.98],[1.27,1.407,1.04,1.031],[1.74,1.433,1.026,.977],[2.07,1.466,.886,.832],[2.47,1.49,.611,.658],[2.84,1.515,.415,.407]],paint)
 const pane=(rings,material,low,high)=>{
   const geo=new T.PlaneGeometry(1,1,46,rings.length-1)
   rings.forEach(([x,y,h,w],j)=>{
     for(let i=0;i<=46;i++){
       const a=low+(high-low)*i/46
       geo.attributes.position.setXYZ(j*47+i,x,y+(h+.014)*Math.sin(a),1.05+(w+.014)*Math.cos(a))
     }
   })
   geo.computeVertexNormals()
   const m=material.clone();m.side=T.DoubleSide
   m.onBeforeCompile=shader=>{
     shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
       vec3 v=reflect(normalize(vViewPosition),normal);
       outgoingLight+=vec3(.065,.16,.24)*smoothstep(-.55,.73,-v.y)+vec3(.11,.16,.19)*exp(-abs(v.y)*10.);
       #include <opaque_fragment>
     `)
   }
   m.customProgramCacheKey=()=>'windshield'
   hull.add(new T.Mesh(geo,m))
 }
 pane(nose.slice(0,-1),glass,-.32,Math.PI+.32)
 for(let side of [-1,1]){
   const z=1.05+side*1.035
   block(hull,ink,1.339,1.587,z,.7,.759,.09)
   block(hull,glass,1.339,1.587,z+.05*side,.613,.665,.04)
   block(hull,white,1.348,1.022,z,.74,.053,.035)
   block(hull,ink,1.338,.94,z,.74,.035,.035)
 }
 // Rounded cockpit, windscreen mullions and engine cowling.
 oval(hull,ink,-1.93,.704,1.05,.97,.308,.794)
 oval(hull,paint,-1.815,.813,1.05,1.221,.38,.975)
 oval(hull,light,-3.026,1.019,.82,.049,.077,.077)
 for(let s of [-1,1]){
   const z=1.05+s*1.084
   for(const i of [4,6]){
     const [x,y,h,w]=nose[i]
     const pts=Array.from({length:21},(_,j)=>{
       const a=-.326+(Math.PI/2+.326)*j/20
       return new T.Vector3(x,y+(h+.027)*Math.sin(a),1.05+s*(w+.027)*Math.cos(a))
     })
     hull.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),22,.033,8),ink))
   }
   block(hull,ink,-1.072,1.129,z,.199,.042,.036)
   block(hull,white,-1.46,.667,z-s*.243,.88,.058,.051)
 }
 // Cabin seams follow the windshield rather than intersecting the nose.
 for(const a of [-.334,Math.PI+.334]){
  const points=nose.slice(0,-1).map(([x,y,h,w])=>new T.Vector3(x,y+(h+.023)*Math.sin(a),1.05+(w+.023)*Math.cos(a)))
  hull.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),32,.023,8),ink))
 }
 for(const s of [-1,1]){
  const z=1.05+s*1.092
  for(let j=0;j<5;j++){
   oval(hull,metal,1.022+j*.158,1.23,z+s*.012,.013,.013,.008)
   oval(hull,metal,1.022+j*.158,1.946,z+s*.012,.013,.013,.008)
  }
  for(const x of [1.18,1.54])block(hull,trim,x,.805,z-s*.23,.158,.057,.155)
  rod(hull,ink,.021,[-1.58,1.08,z],[-1.33,1.08,z])
  block(hull,metal,-1.455,1.08,z+s*.022,.118,.024,.014)
 }
 for(let i=0;i<2;i++){
  const x=i?-.54:.54
  block(hull,trim,x,.719,.085,.257,.079,.127)
  block(hull,safety,x,.752,.036,.207,.021,.036)
  block(hull,metal,x,2.084,.034,.154,.175,.053)
  block(hull,ink,x,2.076,.002,.108,.118,.032)
  oval(hull,i?red:light,x,2.082,-.024,.037,.037,.021)
 }
 oval(hull,trim,.27,2.373,1.05,1.533,.388,.768)
 oval(hull,paint,.14,2.432,1.05,1.216,.501,.871)
 for(let i=0;i<10;i++)block(hull,ink,-.38+i*.087,2.584,.198,.049,.214,.025).rotation.z=-.34
 for(let s of [-1,1]){
   const z=1.05+s*.472
   rod(hull,metal,.201,[1,2.506,z],[1.938,2.46,z])
   rod(hull,ink,.166,[1.93,2.46,z],[1.961,2.46,z])
 }
 // Tapered boom and vertical fin.
 const boom=new T.Mesh(new T.CylinderGeometry(.146,.53,5.644,24),paint)
 boom.position.set(4.763,1.754,1.05);boom.rotation.z=-1.472;hull.add(boom)
 for(let i=0;i<3;i++)rod(hull,i===1?ink:white,.27-i*.017,[5.87+i*.219,1.867+i*.021,1.05],[6.09+i*.219,1.889+i*.021,1.05])
 block(hull,ink,7.29,2.312,1.05,.61,2.21,.149).rotation.z=-.36
 block(hull,paint,7.41,2.363,1.05,.464,2.18,.17).rotation.z=-.36
 block(hull,white,7.666,3.165,1.05,.568,.147,.19).rotation.z=-.36
 block(hull,ink,5.839,1.896,1.05,.59,.087,2.88)
 oval(hull,red,7.789,3.446,1.05,.087,.077,.073)
 // Twin runners, steps and fasteners.
 for(const z of [-.018,2.118]){
   rod(hull,ink,.059,[-2.12,-.06,z],[2.03,-.06,z])
   rod(hull,ink,.058,[-2.12,-.06,z],[-2.437,.15,z])
   for(let s of [-1,1]){
     rod(hull,trim,.068,[s*1.126,-.06,z],[s*1.042,.49,1.05+(z-1.05)*.54])
     rod(hull,metal,.064,[s*1.126-.118,-.06,z],[s*1.126+.118,-.06,z])
   }
 }
 block(hull,trim,0,-.04,-.031,1.69,.071,.304)
 for(let i=0;i<22;i++)block(hull,metal,-.79+i*.075,.006,-.03,.018,.01,.265)
 for(let i=0;i<31;i++)oval(hull,metal,-1.594+i*.105,2.217,.048,.014,.014,.01)
 rod(hull,metal,.092,[0,2.59,1.05],[0,3.32,1.05])
 rod(hull,ink,.31,[0,3.081,1.05],[0,3.21,1.05])
 weld(hull);scene.add(hull)
 function rotor(size,n,x,y,z,tail){
   const hub=group(hull,x,y,z),rot=group(hub)
   if(tail)hub.rotation.x=-Math.PI/2
   oval(rot,metal,0,0,0,size*.071,size*.022,size*.071)
   const blur=new T.MeshBasicMaterial({color:0x232931,transparent:true,opacity:.13,depthWrite:false,side:T.DoubleSide})
   for(let i=0;i<n;i++){
     const b=group(rot);b.rotation.y=Math.PI*2*i/n
     block(b,ink,size*.518,0,0,size*.928,size*.01,size*(tail?.139:.044))
     block(b,white,size*.96,.002,0,size*.06,size*.011,size*(tail?.143:.046))
     const sweep=new T.Mesh(new T.RingGeometry(size*.094,size*.99,24,1,0,.54),blur)
     sweep.rotation.x=Math.PI/2;b.add(sweep)
   }
   return rot
 }
 const main=rotor(6.13,4,0,3.313,1.05,false),tail=rotor(.874,3,7.263,2.11,.786,true)
 return (s,clock,motion)=>{
   hull.visible=s.t<11
   hull.position.set(-s.t*1.38,s.site.height+motion*.019*Math.sin(clock*2.69),s.t*.44)
   hull.rotation.z=motion*.009*Math.sin(clock*1.87)
   main.rotation.y=clock*25.6;tail.rotation.y=clock*69
 }
}
