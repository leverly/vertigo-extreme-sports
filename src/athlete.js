import {team,textile} from './kit.js'
import * as T from 'three'
import {smooth,clamp} from './physics.js'
const mat=(color,metalness=.06,roughness=.68)=>new T.MeshStandardMaterial({color,metalness,roughness})
const sphere=new T.SphereGeometry(1,24,16),box=new T.BoxGeometry(),bar=new T.CylinderGeometry(1,1,1,10)
// These unit meshes live for the renderer’s lifetime. Multiple sports reuse
// them, including the surfer's head, hands, feet and the pilot's helmet.
export const sharedPrimitives=new Set([sphere,box,bar])
const vec=(...v)=>new T.Vector3(...v)
export function group(p,x=0,y=0,z=0){
 const g=new T.Group();p.add(g);g.position.set(x,y,z);return g
}
function add(p,geometry,m,x=0,y=0,z=0){
 const obj=new T.Mesh(geometry,m);obj.position.set(x,y,z);p.add(obj);return obj
}
function shape(p,geo,m,x,y,z,a,b,c){
 const o=add(p,geo,m,x,y,z);o.scale.set(a,b,c);return o
}
const oval=(p,...args)=>shape(p,sphere,...args)
export const block=(p,...args)=>shape(p,box,...args)
export function rod(p,m,r,A,B){
 const a=vec(...A),b=vec(...B),o=add(p,bar,m)
 o.scale.set(r,a.distanceTo(b),r);o.position.lerpVectors(a,b,.5)
 o.quaternion.setFromUnitVectors(vec(0,1,0),b.sub(a).normalize());return o
}
// Loft cross sections [height, half-width, half-depth, centre Z]. Limit the
// tangents so a fitted cuff or a neck never overshoots its neighbouring rings.
function tailor(p,m,rings,fold=.002){
 const pos=[],idx=[],segments=32
 const tangent=(a,b)=>a*b>0?2*a*b/(a+b):0
 const sample=(i,k)=>rings[clamp(i,0,rings.length-1)][k]||0
 const n=rings.length-1
 for(let j=0;j<=3*n;j++){
   const a=Math.min(n-1,Math.floor(j/3)),t=j/3-a
   const [y,w,d,z]=[0,1,2,3].map(k=>{
     const l=sample(a,k),r=sample(a+1,k),delta=r-l
     const lSlope=tangent(l-sample(a-1,k),delta),rSlope=tangent(delta,sample(a+2,k)-r)
     return l+t*(delta*t*(3-2*t)+(1-t)*((1-t)*lSlope-t*rSlope))
   })
   for(let i=0;i<segments;i++){
     const angle=i*Math.PI*2/segments,k=j*segments+i,next=j*segments+(i+1)%segments
     const f=Math.min(fold,w*.05,d*.05)*(.6*Math.cos(6*angle+y*11)+Math.sin(79*y+1.7*Math.sin(3*angle+11*y)))
     pos.push(Math.sin(angle)*(w+f),y+f*.38,Math.cos(angle)*(d+f)+z)
     if(j)idx.push(k-segments,next-segments,k,k,next-segments,next)
   }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals()
 return add(p,geo,m)
}

// Webbing follows the suit across the shoulders and down the sides of the pack.
export function webbing(parent,material,points,width,axis=vec(1,0,0)){
 const path=new T.CatmullRomCurve3(points.map(pt=>vec(...pt)))
 const steps=points.length*4,geo=new T.PlaneGeometry(1,1,2,steps)
 const normal=vec(),across=vec()
 for(let i=0;i<=steps;i++){
   const centre=path.getPoint(i/steps),dir=path.getTangent(i/steps)
   normal.crossVectors(axis,dir).normalize()
   across.crossVectors(dir,normal).normalize()
   for(let k=-1;k<=1;k++){
     const pt=centre.clone().addScaledVector(across,k*width*.5).addScaledVector(normal,k===0?.002:0)
     geo.attributes.position.setXYZ(i*3+k+1,...pt.toArray())
   }
 }
 geo.computeVertexNormals()
 return add(parent,geo,material)
}

function fullFace(body){
 const head=group(body,0,.568,-.009)
 head.name='helmet'
 const shell=mat(0xfff8e8,.21,.33),trim=mat(0x162434,.21,.38),hinge=mat(0x8796a1,.55,.27)
 const glass=mat(0x062239,.45,.13),paint=mat(0xff5610,.23,.31)
 // Keep a horizon in the curved visor, even when the jumper rotates under the sun.
 glass.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
     vec3 ref=reflect(-normalize(vViewPosition),normal);
     float h=(vec4(ref,0.)*viewMatrix).y;
     vec3 sky=mix(vec3(.24,.78,1.),vec3(.013,.097,.19),smoothstep(.0,.88,h));
     outgoingLight+=mix(vec3(.008,.041,.062),sky,smoothstep(-.07,.07,h))
       +vec3(.91,.83,.56)*exp(-abs(h)*24.);
     #include <opaque_fragment>
   `)
 }
 glass.customProgramCacheKey=()=>'flight-visor'
 oval(head,trim,0,.075,-.018,.119,.123,.137)
 tailor(head,shell,[
  [.016,.091,.103,-.01],[.044,.114,.134,-.008],[.107,.133,.15,-.009],
  [.168,.13,.144,-.008],[.207,.118,.129,-.007],[.245,.082,.092],[.263,.043,.048],[.268,0,0]
 ],0)
 // Filter both edges of the painted stripe, including in long shots.
 shell.onBeforeCompile=shader=>{
   shader.vertexShader='varying float stripeX;\n'+shader.vertexShader.replace('#include <begin_vertex>',
     'stripeX=position.x;\n#include <begin_vertex>')
   shader.fragmentShader='varying float stripeX;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     float xBand=abs(stripeX), aa=max(.0001,.62*fwidth(stripeX));
     vec3 paint=mix(vec3(1.,.085,.004),vec3(.014,.024,.048),smoothstep(.022-aa,.022+aa,xBand));
     diffuseColor.rgb=mix(paint,diffuseColor.rgb,smoothstep(.032-aa,.032+aa,xBand));
   `)
 }
 shell.customProgramCacheKey=()=>'helmet-stripe'
 // Cut the viewing port higher over the nose and taper it towards the hinges.
 function shield(material,edge,push){
   const geo=new T.PlaneGeometry(1,1,40,12)
   for(let i=0;i<=40;i++)for(let j=0;j<=12;j++){
     const angle=(i/20-1)*(1.47+edge),v=j/12
     const y=.062+.009*Math.cos(angle*3)+(.121-.038*Math.sin(angle)**2+.02*edge)*v
     const r=1-.075*(v*2-1)**2+push
     geo.attributes.position.setXYZ(j*41+i,.141*r*Math.sin(angle),y+edge*(v-.5)*.25,-.021-.168*r*Math.cos(angle))
   }
   geo.computeVertexNormals()
   add(head,geo,material)
 }
 shield(trim,.095,0);shield(glass,0,.023)
 tailor(head,trim,[[-.012,.071,.083,-.044],[.007,.102,.13,-.04],[.037,.116,.147,-.034],[.065,.113,.143,-.024]],0)
 for(const s of [-1,1]){
   oval(head,trim,s*.124,.101,-.016,.02,.043,.045)
   oval(head,hinge,s*.142,.105,-.019,.006,.018,.018)
   oval(head,trim,s*.147,.105,-.019,.004,.009,.009)
   oval(head,trim,s*.058,.122,.126,.025,.009,.008).rotation.y=s*.45
   rod(head,paint,.006,[s*.048,.026,-.17],[s*.006,.026,-.181])
 }
 tailor(head,trim,[[.024,.105,.12],[.044,.122,.139],[.057,.12,.139]],0)
 return head
}

// Fitted parachute pack with a folding top flap. Its local origin is on
// the back, so compressing it after release leaves the base attached.
export function parachutePack(body){
 const pack=group(body,0,0,.112)
 pack.name='pack'
 const black=mat(0x101922),graphite=mat(0x283746),orange=mat(0xff510b),ivory=mat(0xfdf1d4)
 for(const m of [black,graphite,orange,ivory])m.side=T.DoubleSide
 tailor(pack,black,[[.013,0,0],[.032,.137,.048,.031],[.078,.158,.074,.043],
   [.19,.158,.076,.046],[.315,.151,.075,.044],[.374,.139,.055,.037],[.398,.089,.029,.02],[.4,0,0]],.0015)
 tailor(pack,graphite,[[.137,.09,.024,.08],[.189,.132,.047,.089],[.32,.134,.045,.086],
   [.364,.111,.04,.075],[.386,.051,.016,.067],[.39,0,0,.06]],.0012)
 for(const s of [-1,1]){
   webbing(pack,black,[[s*.128,.36,.081],[s*.125,.315,.111],[s*.085,.212,.131],[s*.009,.143,.125]],.037)
   webbing(pack,orange,[[s*.134,.35,.084],[s*.134,.313,.11],[s*.098,.211,.131],[s*.047,.161,.126]],.009)
   webbing(pack,ivory,[[s*.042,.304,.134],[s*.002,.264,.138]],.016)
   webbing(pack,black,[[s*.084,.039,.085],[s*.078,.089,.112],[s*.069,.144,.123]],.027)
 }
 return pack
}

export function athlete(scene,wearTeam=true){
 const root=group(scene),body=group(root),legs=[],arms=[]
 root.name='athlete'
 const orange=mat(0xff580d),red=mat(0xb4320d),pad=mat(0x253040),belt=mat(0x111923)
 const metal=mat(0xc6cbd2,.5,.3),rubber=mat(0x0d1319),white=mat(0xfff4e2),gold=mat(0xffa637,.24)
 belt.side=white.side=orange.side=T.DoubleSide
 textile(orange,pad)
 if(wearTeam)team(orange)
 oval(root,pad,0,-.014,0,.175,.122,.122)
 tailor(body,orange,[[-.045,.135,.1],[.028,.177,.127],[.1,.16,.121],[.143,.169,.131],
  [.166,.162,.124],[.232,.172,.12,-.006],[.34,.202,.139,-.004],[.393,.209,.131],
  [.434,.201,.109],[.463,.171,.102],[.5,.11,.082],[.514,.08,.068]],.003)
 tailor(body,belt,[[.043,.167,.131],[.052,.183,.138],[.105,.179,.135],[.113,.16,.127]],0)
 block(body,metal,0,.079,-.142,.081,.048,.012)
 block(body,belt,0,.079,-.149,.06,.032,.009)
 webbing(body,belt,[[0,.108,-.129],[0,.15,-.135],[0,.224,-.129],[0,.342,-.148],[0,.446,-.111],[0,.5,-.087]],.009)
 // A continuous neck under a soft standing collar allows the helmet to tilt.
 oval(body,belt,0,.553,0,.081,.12,.078)
 tailor(body,red,[[.451,.13,.107],[.486,.121,.105],[.51,.109,.096],[.525,.098,.089]],.002)
 tailor(body,orange,[[.483,.119,.109],[.502,.119,.107],[.521,.105,.095],[.527,.092,.082]],.001)
 const head=fullFace(body)
 for(const side of [-1,1]){
   const x=side*.1
   webbing(body,belt,[[1.34*x,.062,-.094],[1.24*x,.19,-.104],[1.21*x,.338,-.124],
     [1.29*x,.417,-.103],[1.35*x,.481,-.061],[1.33*x,.493,.005],[1.33*x,.47,.076],
     [1.21*x,.41,.114],[.14*x,.269,.144],[-1.28*x,.087,.106]],.048)
   webbing(body,belt,[[x*.05,.034,.135],[x*.43,.002,.135],[x*1.38,-.032,.113]],.037)
   const clip=add(body,new T.TorusGeometry(.028,.005,8,20),side===1?metal:gold,x*1.78,.046,.035)
   clip.scale.y=1.52;clip.rotation.set(.26,1.05*side,side*.13)
   const adjuster=group(body,1.23*x,.316,-.127)
   adjuster.rotation.y=-side*.35
   block(adjuster,metal,0,0,0,.055,.042,.012)
   block(adjuster,belt,0,0,-.008,.044,.025,.01)
   const arm=group(body,x*1.99,.408,0),elbow=group(arm,0,-.308,0),hand=group(elbow,0,-.258,0)
   const fingers=[]
   arms.push({arm,elbow,hand,side,fingers})
   tailor(arm,orange,[[-.368,0,0],[-.339,.052,.056],[-.306,.065,.067],[-.267,.062,.066],[-.239,.068,.071],
     [-.207,.065,.072],[-.117,.077,.088],[-.055,.086,.092],[0,.083,.085],[.046,.063,.068],[.075,0,0]],.0024)
   tailor(arm,belt,[[-.169,.071,.079],[-.166,.077,.085],[-.125,.081,.091],[-.12,.076,.08]],.0005)
   tailor(arm,white,[[-.159,.076,.084],[-.157,.08,.089],[-.148,.08,.089],[-.146,.076,.084]],0)
   tailor(elbow,orange,[[-.263,.039,.041],[-.225,.054,.056],[-.195,.053,.054],[-.17,.058,.063],
     [-.087,.069,.074],[-.04,.066,.07],[.004,.064,.065],[.056,0,0]],.0025)
   tailor(elbow,belt,[[-.275,.037,.041],[-.262,.052,.055],[-.211,.059,.061],[-.207,.054,.058]],0)
   if(side<0){
     tailor(elbow,belt,[[-.206,.056,.057],[-.2,.061,.062],[-.153,.064,.069],[-.148,.059,.063]],0)
     oval(elbow,metal,0,-.176,.063,.04,.041,.011)
     oval(elbow,white,0,-.176,.074,.031,.031,.006)
     rod(elbow,rubber,.003,[0,-.177,.081],[.014,-.159,.079])
   }
   oval(hand,pad,0,-.052,0,.032,.071,.049)
   for(let i=0;i<4;i++){
     const joint=group(hand,0,-.08+Math.abs(i-1)*.006,(i-1.5)*.02)
     oval(joint,rubber,0,-.019,0,.016,.029,.012)
     const tip=group(joint,0,-.04,0)
     oval(tip,rubber,0,-.016,0,.014,.024,.011)
     joint.rotation.z=-side*.19
     tip.rotation.z=-side*.29
     fingers.push({joint,tip})
   }
   oval(hand,belt,-side*.025,-.06,-.038,.019,.045,.021).rotation.x=.44
   const hip=group(root,x*.92,0,0),knee=group(hip,0,-.425,0),boot=group(knee,0,-.418,0)
   legs.push({hip,knee,boot,side})
   tailor(hip,pad,[[-.489,0,0],[-.455,.065,.068],[-.413,.074,.08],[-.361,.075,.082],
     [-.333,.079,.09],[-.294,.078,.091],[-.192,.088,.105],[-.107,.096,.116],[0,.094,.112],[.061,.072,.078]],.0028)
   tailor(hip,belt,[[-.164,.087,.102],[-.153,.099,.118],[-.098,.101,.123],[-.093,.094,.117]],0)
   block(hip,metal,x,-.127,.014,.013,.032,.045)
   webbing(hip,orange,[[side*.071,-.158,.084],[side*.065,-.228,.076],[side*.056,-.319,.071]],.015)
   tailor(knee,pad,[[-.385,.051,.055],[-.312,.055,.057,.005],[-.275,.06,.06,.009],
     [-.224,.063,.068,.015],[-.145,.073,.081,.019],[-.077,.075,.078,.009],[-.033,.07,.074],
     [.008,.074,.076],[.068,0,0]],.0027)
   oval(knee,belt,0,-.007,-.048,.063,.082,.039)
   tailor(knee,belt,[[-.411,.054,.054],[-.378,.066,.074],[-.317,.071,.075,.007],[-.299,.06,.064,.007]],0)
   tailor(knee,white,[[-.293,.061,.064,.006],[-.29,.065,.066,.008],[-.271,.066,.07,.009],[-.268,.06,.064,.009]],0)
   tailor(boot,belt,[[-.094,.051,.108,-.054],[-.071,.068,.139,-.065],[-.048,.069,.138,-.064],
    [-.026,.065,.12,-.048],[.011,.065,.082,-.009],[.057,.064,.067],[.074,.05,.048]],.0008)
   tailor(boot,rubber,[[-.103,0,0,-.066],[-.101,.059,.128,-.066],[-.094,.071,.145,-.066],
    [-.072,.072,.146,-.066],[-.068,.065,.137,-.066]],0)
   for(let i=0;i<6;i++)block(boot,pad,0,-.103,.032-i*.039,i===2?.084:.099,.01,.019)
   block(boot,orange,0,-.018,.073,.024,.049,.006)
 }
 webbing(body,belt,[[-.129,.277,-.111],[-.07,.277,-.135],[0,.277,-.145],[.07,.277,-.135],[.129,.277,-.111]],.03,vec(0,1,0))
 block(body,metal,0,.276,-.149,.056,.038,.012)
 block(body,belt,0,.276,-.156,.04,.024,.007)
 block(body,belt,0,.246,.146,.066,.082,.018)
 block(body,metal,0,.25,.158,.052,.048,.011)
 block(body,belt,0,.25,.165,.039,.033,.009)
 const ankle=group(legs[0].knee,.092,-.336,.124)
 const ring=add(legs[0].knee,new T.TorusGeometry(.038,.008,8,20),metal,.092,-.337,.106)
 ring.rotation.x=.68
 const link=block(legs[0].knee,belt,.092,-.337,.082,.19,.045,.028)
 const foot=new T.Vector3()
 function pose(s,charge,idle,motion=true){
   const t=s.t,u=s.tuck,ready=t===0,clock=t||idle
   const leave=smooth(0,.25,t),open=smooth(0,.68,t)*(1-u)
   const push=(1-leave)*(.13+(ready?charge:s.power)*.45)
   const invert=smooth(s.length*.54,s.length*1.21,-s.y)
   const since=s.locked?t-s.firstPull:0
   const tension=smooth(.36,2.48,s.load)*smooth(0,.37,since)
   const rebound=smooth(0,11,s.vy)*smooth(.04,.5,s.stretch)
   const catchUp=Math.sin(7.4*since)*Math.exp(-1.45*since)
   const wind=clamp(s.speed/112),balance=clamp(.64*s.roll+.39*s.rate,-1,1)
   const drift=(motion?1:.25)*Math.sin(clock*2.3)
   const angle=-(1.39*smooth(0,1.1,t)+1.72*invert+.1*Math.sin(t*2)*invert+s.turn)
   // The ankles stay together inside the cuff. As the cord takes load
   // the hips extend and the arms follow, then sweep back on the rebound.
   const bend=push+.085*open*(1-tension)+.048*rebound
   root.position.set(s.x,s.y-.85*(1-Math.cos(push)),s.z)
   root.rotation.set(angle+.153*catchUp,.084*balance*leave,-s.roll*.74,'ZXY')
   body.rotation.set(-.065-.75*push-.75*u+.12*tension-.23*rebound+.2*catchUp+.026*drift,
     .104*(1-leave)+.135*balance+.063*drift*open,-.12*balance*open)
   head.rotation.set(-.28+.7*leave-.66*u-.27*tension+.093*rebound+.046*drift,
     (-.1+.16*Math.sin(clock*.87))*(1-leave)-.34*balance,.12*s.rate)
   const clench=clamp(.32*(1-leave)+.78*u+.49*tension+.19*rebound)
   for(const {arm,elbow,hand,side,fingers} of arms){
     for(let i=0;i<fingers.length;i++){
       const {joint,tip}=fingers[i]
       joint.rotation.z=-side*(.09+(.83+i*.09)*clench)
       joint.rotation.x=(1.5-i)*open*.094*(1-clench)
       tip.rotation.z=-side*(.14+.99*clench)
     }
     const lag=(motion?1:.32)*Math.sin(t*4.1+side*.9)
     const spread=open*(1.27-.59*tension+.17*wind+.14*lag)+.17
     arm.rotation.set(-.18-1.56*push+.85*u-.21*wind+.33*rebound+.32*catchUp+.13*lag*open,0,
       side*spread+.43*balance*open,'ZXY')
     elbow.rotation.set(.47-.36*open+u*.95+.33*tension+.21*rebound-.19*catchUp,0,side*(.23*open-.075+.12*lag*wind))
     hand.rotation.set(.11+.19*wind*lag+.15*tension,0,side*(.096+.16*open))
   }
   for(const {hip,knee,boot} of legs){
     hip.rotation.x=bend+u*1.49+.11*catchUp
     knee.rotation.x=-2*bend-u*1.81-.14*catchUp
     boot.rotation.x=bend-.38*open+.21*tension-.16*rebound
   }
   ankle.getWorldPosition(foot)
   return foot
 }
 return {root,pose,head,arms,legs,body,link,ring}
}
export {tailor,oval,mat}
