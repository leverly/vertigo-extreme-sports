import {team,textile} from '../kit.js'
import * as T from 'three'
import {group,block,oval,tailor,mat,webbing} from '../athlete.js'
import {clamp,lerp,smooth} from '../physics.js'
import {current} from './run.js'
const {sin,cos,PI,acos,atan2,hypot}=Math
// Left and right legs use the same stride spline, offset by one footfall.
// Ankle coordinates relative to the floor. Positive Z is behind the runner.
const stride=[
 [.0,.11,-.39,-.04],[.10,.115,.01,0],[.21,.17,.43,-.65],
 [.32,.42,.58,-1.09],[.49,.62,.34,-1.22],[.65,.51,-.07,-.77],
 [.76,.43,-.37,-.44],[.90,.24,-.59,-.19],[1,.11,-.39,-.04]]
// A stride covers two steps. Keep the sole still in world space between
// strike and toe-off even as the sprint shortens the stance interval.
export function footAt(t,v){
 const cycle=2*v/(1.62+.216*v)
 const planted=Math.min(.22,.7/Math.max(.1,cycle))
 const strike=-planted*cycle*.5
 const local=t>.8?t-1:t
 const plant=local>=0&&local<=planted
 if(plant){
  const lift=smooth(.64,1,local/planted)
  return [.11+.034*lift,strike+local*cycle,-.175*lift]
 }
 let k=0
 while(stride[k+1][0]<t)k++
 const a=stride[k],b=stride[k+1],z=(t-a[0])/(b[0]-a[0])
 const p=stride[k===0?stride.length-2:k-1],q=stride[k===stride.length-2?1:k+2]
 const swing=[1,2,3].map(i=>lerp(a[i],b[i],z*z*(3-2*z))+.5*z*(1-z)*((1-z)*(b[i]-p[i])-z*(q[i]-a[i])))
 if(local<0){
  const strikeBlend=smooth(-.092,0,local)
  swing[2]=lerp(swing[2],0,strikeBlend)
  swing[1]=lerp(swing[1],strike+local*cycle,strikeBlend)
 }else if(local<.29){
  const toeOff=smooth(planted,.29,local)
  swing[0]=lerp(.144,swing[0],toeOff)
  swing[1]=lerp(-strike+(local-planted)*cycle*.56,swing[1],toeOff)
  swing[2]=lerp(-.175,swing[2],toeOff)
 }
 return swing
}

// Solve the shoulder and elbow against the actual ledge / wall, preserving limb length.
function plant(chest,upper,lower,side,point,weight){
 const down=new T.Vector3(0,-1,0)
 const reach=chest.worldToLocal(point).sub(upper.position)
 const dist=clamp(reach.length(),.12,.693)
 const along=(dist*dist+.312**2-.382**2)/(2*dist)
 const axis=reach.normalize(),pole=new T.Vector3(side*.6,0,1)
 pole.addScaledVector(axis,-axis.dot(pole)).normalize()
 const elbow=axis.clone().multiplyScalar(along).addScaledVector(pole,Math.sqrt(Math.max(0,.312**2-along**2)))
 const shoulder=new T.Quaternion().setFromUnitVectors(down,elbow.clone().normalize())
 const distal=axis.multiplyScalar(dist).sub(elbow).normalize().applyQuaternion(shoulder.clone().invert())
 upper.quaternion.slerp(shoulder,weight)
 lower.quaternion.slerp(new T.Quaternion().setFromUnitVectors(down,distal),weight)
}

export function runner(scene){
 const root=group(scene),chest=group(root),neck=group(chest,0,.543,-.022)
 const jacket=mat(0xff5007),seam=mat(0xa72b06),hem=mat(0x251e20),hair=mat(0x201b19),
   jogger=mat(0x222937),black=mat(0x12171c),sole=mat(0xf6ebe0),skin=mat(0xbe7651),reflect=mat(0xffb44c)
 team(jacket);textile(jacket,jogger,seam)
 const harness=mat(0x192633),tape=mat(0xf7ecd7)
 harness.side=tape.side=T.DoubleSide
 oval(root,jogger,0,0,0,.185,.137,.139)
 tailor(chest,jacket,[[-.09,.09,.08],[-.052,.185,.144],[-.022,.202,.16],[.013,.202,.158],[.08,.183,.136],[.10,.19,.148],[.135,.176,.141],[.2,.179,.13],[.26,.199,.15],[.33,.213,.154],[.39,.216,.143],[.443,.205,.121],[.48,.17,.1],[.505,.105,.078]],.004)
 tailor(chest,hem,[[-.059,.178,.145],[-.052,.195,.149],[-.03,.199,.154]],.004)
 block(chest,hem,0,.255,-.145,.008,.458,.014)
 oval(chest,skin,0,.518,-.024,.073,.123,.077)
 // A soft hood lags behind the shoulders as the runner takes off.
 const hood=group(chest,0,.46,.1),fold=group(hood,0,-.46,-.1)
 tailor(fold,seam,[[.304,.034,.027,.125],[.345,.117,.052,.14],[.41,.154,.061,.133],[.47,.142,.068,.096],[.505,.112,.063,.063]],.003)
 tailor(fold,jacket,[[.323,0,0,.137],[.35,.091,.043,.154],[.398,.147,.057,.151],[.435,.157,.068,.124],[.459,.157,.063,.109],[.494,.144,.079,.059],[.523,.11,.077,.028],[.527,.072,.061,.017]],.004)
 oval(fold,seam,0,.503,.094,.098,.022,.049)
 for(const i of [-1,1]){
   webbing(chest,harness,[[i*.14,.055,.101],[i*.146,.21,.101],[i*.163,.334,.113],[i*.159,.442,.087],[i*.147,.485,.019],[i*.155,.425,-.096],[i*.151,.291,-.106],[i*.169,.136,-.069]],.032)
   webbing(chest,tape,[[i*.145,.209,.114],[i*.158,.289,.125],[i*.164,.345,.128]],.009)
   block(chest,reflect,i*.064,.257,.161,.135,.018,.01).rotation.z=i*.33
   block(chest,hem,i*.034,.196,.157,.074,.023,.011).rotation.z=i*.42
 }
 // Keep the jaw continuous into the neck and sweep hair back over the crown.
 tailor(neck,skin,[[-.019,0,0,-.097],[-.01,.043,.046,-.089],[.022,.073,.079,-.057],
   [.065,.091,.099,-.04],[.098,.098,.112,-.029],[.134,.098,.113,-.027],[.185,.093,.109,-.027],[.224,.073,.08,-.019],[.248,0,0]],0)
 oval(neck,skin,0,.091,-.139,.014,.035,.016).rotation.x=.32
 oval(neck,mat(0x854534),0,.042,-.136,.027,.004,.005)
 tailor(neck,hair,[[.027,.058,.035,.048],[.056,.084,.051,.047],[.12,.103,.077,.029],
   [.166,.11,.122,-.009],[.205,.104,.128,-.019],[.247,.082,.099,-.015],[.272,0,0]],.001)
 for(let j=0;j<11;j++){
   const x=j/5-1
   const tuft=oval(neck,hair,.084*x,.243-.041*x*x,-.025,.028,.039,.116-.038*x*x)
   tuft.rotation.set(.17+.06*sin(j),-.22,-.32*x)
 }
 const limbs=[]
 for(const side of [-1,1]){
   oval(neck,skin,side*.095,.085,-.008,.015,.029,.019)
   oval(neck,hair,side*.093,.144,-.052,.012,.045,.033)
   oval(neck,hair,side*.041,.132,-.129,.024,.005,.006).rotation.y=-side*.41
   oval(neck,hair,side*.041,.111,-.131,.015,.006,.005).rotation.y=-side*.41
   const hip=group(root,.096*side,0,0),knee=group(hip,0,-.427,0),foot=group(knee,0,-.424,0)
   tailor(hip,jogger,[[-.48,.038,.038],[-.436,.08,.085],[-.41,.089,.095],[-.383,.085,.093],[-.347,.086,.09],[-.3,.09,.102],[-.24,.094,.105],[-.12,.102,.127],[-.046,.11,.134],[.024,.101,.121],[.065,.048,.065]],.004)
   oval(hip,black,.085*side,-.182,.016,.022,.102,.07).rotation.x=.09
   oval(hip,jogger,.096*side,-.126,.014,.014,.031,.065).rotation.x=.09
   tailor(knee,jogger,[[-.378,.056,.059],[-.35,.068,.072],[-.31,.063,.067],[-.28,.072,.067],[-.22,.076,.075,.01],[-.16,.083,.09,.018],[-.085,.087,.086,.012],[-.04,.078,.08],[0,.087,.088],[.05,.052,.064]],.004)
   oval(knee,black,0,-.368,0,.061,.074,.064)
   block(knee,sole,0,-.307,.069,.048,.012,.009)
   oval(foot,black,0,-.018,0,.077,.084,.08)
   oval(foot,jogger,0,-.046,-.057,.074,.05,.145)
   oval(foot,sole,0,-.079,-.055,.078,.027,.153)
   oval(foot,black,0,-.098,-.053,.076,.012,.149)
   block(foot,jacket,0,-.007,.077,.03,.064,.011)
   for(let i=0;i<3;i++)block(foot,black,0,-.003-.006*i,-.084-i*.021,.096,.009,.011)
   const upper=group(chest,.213*side,.409,-.004),lower=group(upper,0,-.312,0)
   tailor(upper,jacket,[[-.364,.041,.049],[-.327,.069,.072],[-.284,.065,.071],[-.25,.07,.074],[-.196,.069,.074],[-.117,.081,.09],[-.047,.091,.099],[0,.088,.094],[.053,.067,.073],[.077,0,0]],.003)
   oval(upper,hem,side*.076,-.11,0,.013,.042,.043)
   block(upper,sole,side*.089,-.11,.002,.004,.009,.037).rotation.x=-.59
   oval(upper,seam,0,-.3,.052,.054,.069,.032)
   tailor(lower,jacket,[[-.251,.039,.05],[-.219,.054,.059],[-.19,.053,.055],[-.167,.059,.063],[-.14,.061,.063],[-.093,.071,.072],[-.043,.069,.071],[.013,.067,.071],[.059,.033,.04]],.003)
   oval(lower,hem,0,-.247,0,.05,.042,.056)
   oval(lower,skin,0,-.316,0,.035,.081,.047)
   const digits=[]
   for(let j=0;j<4;j++){
    const knuckle=group(lower,0,-.352+Math.abs(j-1)*.006,(j-1.5)*.019)
    oval(knuckle,skin,0,-.018,0,.015,.029,.011)
    const tip=group(knuckle,0,-.036,0)
    oval(tip,skin,0,-.017,0,.012,.023,.01)
    digits.push({knuckle,tip})
   }
   oval(lower,skin,-side*.026,-.328,-.039,.021,.045,.021).rotation.x=.43
   limbs.push({side,upper,lower,hip,knee,foot,digits})
 }
 root.traverse(o=>{if(o.isMesh)o.castShadow=true})
 function pose(s,time){
   const {move,d,x,y,t,steps}=s,age=t-s.since
   const idle=!t,breath=sin((t||time)*2.6),stridePower=smooth(0,4.5,s.v)
   const fall=current(s)?.drop||0,height=y+(fall&&d>=current(s).d?fall:0)
   // Lead with the leg that was swinging at takeoff. Fold during
   // ascent, extend towards the lower roof, then absorb the contact.
   const ascent=smooth(0,.23,age)
   const left=(s.vy+Math.sqrt(s.vy*s.vy+22.4*Math.max(0,height)))/11.2
   const reach=smooth(.49,.086,left)
   const jump=move==='jump'?ascent*smooth(0,.165,left):0
   const swingLead=Math.cos(PI*(steps-age*(1.62+.216*s.v)+.24))<0?1:-1
   const apex=smooth(4,0,s.vy)*(1-reach)
   const descent=smooth(-.8,-6.2,s.vy)
   const prep=current(s)?.hole?smooth(5.1,1.5,current(s).d-(move==='run'?d:s.takeD)):0
   const take=prep*(move==='run'?1:move==='jump'||move==='wall'?1-smooth(0,.16,age):0)
   const phaseRoll=clamp((t-(s.rollAt??-1))/.52)
   const tuck=smooth(0,.24,phaseRoll)*(1-smooth(.76,1,phaseRoll))
   const vault=move==='vault'?smooth(0,.64,y):0
   const vaultExit=vault?smooth(-.5,1.76,d-current(s).d):0
   const wall=move==='wall'?smooth(0,.29,age)*(1-smooth(.92,1.52,age)):0
   const sideWall=wall*(current(s)?.side||0)
   const since=t-s.land,hard=t-(s.impactAt??-1)<.45
   const land=smooth(0,.078,since)*smooth(hard?.44:.29,.078,since)*(hard?1.34:1)
   const recover=smooth(.43,.1,since)*smooth(.05,.16,since)
   const impact=move==='miss'&&current(s)?.hole&&d>=current(s).end&&current(s).kind!=='pad'
   const falling=move==='miss'&&current(s)?.hole&&!impact
   const braced=move==='miss'&&!falling&&!impact
   const miss=braced?smooth(0,.18,age):0
   const slide=impact?smooth(0,.2,age):move==='miss'?0:s.slide
   const turn=clamp(s.vx/5,-1,1),phase=PI*steps
   const ground=(move==='run'?1:move==='jump'?1-jump:0)*(1-slide)*(1-tuck)
   const base=lerp(.908+.006*breath,.869-.032*cos(phase*2-.99)*(1-jump),stridePower)-.046*take
   const pelvis=lerp(base-.164*land-.075*vault-.61*slide-.16*miss,.53,tuck)
   // The simulation stops at the contact plane. Give the body room to brace
   // with both palms on the obstacle, or let it fall into a missed gap.
   const contactD=braced?current(s).d-.55-.14*miss:d
   const drop=falling?Math.max(0,5.6*age*age-s.vy*age):0
   root.position.set(x+.025*ground*stridePower*cos(phase-.41),y+pelvis-drop,-contactD)
   root.rotation.set(-PI*2*smooth(.02,.98,phaseRoll),-turn*.37-.22*vault+.063*ground*stridePower*cos(phase),.45*sideWall-.115*turn+.28*vault+.15*slide+.035*ground*stridePower*sin(phase),'YXZ')
   chest.rotation.set(lerp(-.16-.012*breath,-.27-.086*smooth(5,10,s.v),stridePower)-.57*vault
     +jump*(-.24+.29*descent-.26*reach)-.14*take-.29*land+.98*slide+.23*miss,
     (idle?.11:.22*cos(phase)*(1-jump))*(1-slide)-vault*.49+.22*swingLead*jump*(1-2*reach),
     -turn*.09+.21*vault+.066*ground*sin(phase+.49)+jump*.11*turn)
   neck.rotation.set(-chest.rotation.x*.81-.083-.17*jump*descent-.14*take-.15*land,idle?.15*sin(time*.81):-.33*turn-.081*ground*cos(phase),-.125*sideWall+.075*turn)
   chest.rotation.x=lerp(chest.rotation.x,-1.14,tuck)
   neck.rotation.x=lerp(neck.rotation.x,-.68,tuck)
   hood.rotation.x=.16*take-.25*land+.16*jump+.065*ground*sin(phase*2-.83)
   hood.rotation.z=.19*turn+.05*ground*cos(phase-.75)
   for(const {side,hip,knee,foot,upper,lower,digits} of limbs){
     const relaxed=braced?0:1-Math.max(vault,wall,jump,slide)
     for(let i=0;i<digits.length;i++){
      const {knuckle,tip}=digits[i]
      knuckle.rotation.z=-side*(.36+.23*stridePower+.08*i)*relaxed
      knuckle.rotation.x=(1.5-i)*.09*(1-relaxed)
      tip.rotation.z=-side*(.55+.56*stridePower)*relaxed
     }
     const a=side===1?0:.5,f=(steps*.5+a)%1
     let [fy,fz,toe]=footAt(f,s.v)
     const run=braced?0:stridePower
     fy=lerp(.11,fy,run);fz=lerp(side*.184,fz,run);toe*=run
     const dy=pelvis-fy
     const bend=acos(clamp(hypot(dy,fz)/.851,.05,.999))
     let high=atan2(-fz,dy)+bend,low=-2*bend
     const forward=side===1
     const lead=side===swingLead
     high=lerp(high,lead?1.38+.39*apex-.82*reach:-.64+1.23*apex+.91*reach,jump)
     low=lerp(low,lead?-1.27-.48*apex+.72*reach:-1.08-.88*apex+.43*reach,jump)
     high=lerp(high,forward?2.13-.72*vaultExit:1.12+.84*vaultExit,vault)
     low=lerp(low,forward?-1.95+.68*vaultExit:-1.35-.46*vaultExit,vault)
     if(wall){
       const kick=smooth(.72,1.1,age)
       high=lerp(high,sideWall*side>0?1.15-kick*1.48:1.39+.32*sin(phase),wall)
       low=lerp(low,-1.72+.98*kick,wall)
     }
     high=lerp(high,forward?1.46:2.33,slide);low=lerp(low,forward?-.19:-1.81,slide)
     high=lerp(high,1.86,tuck);low=lerp(low,-2.41,tuck)
     hip.rotation.set(high,0,side*(.045+vault*.27+slide*.14)+.12*sideWall-.42*vault,'ZXY')
     knee.rotation.x=low
     foot.rotation.x=lerp(toe,lerp(-.76,-.11,reach),jump)-high-low-.54*vault+.65*slide
     let arm=lerp(-.33+side*.165,-.31-(.86+.15*stridePower)*cos(f*PI*2+.63),run)
     let elbow=lerp(.61,1.37+.29*sin(f*PI*2),run)
     arm=lerp(arm,lead?-1.3+.59*apex+1.63*reach:1.49-.56*apex-.92*reach,jump)
     arm+=.29*recover-.26*take
     arm=lerp(arm,forward?1.01:-.43,vault)
     arm=lerp(arm,-1.14,slide)
     elbow=lerp(elbow,.36,Math.max(slide,jump,vault,wall))
     upper.rotation.set(lerp(arm,1.46,tuck),0,side*(.14+jump*(.32+.73*apex+.25*reach)+.31*recover+wall*1.29+.39*slide+(forward?.15:1.03)*vault),'ZXY')
     lower.rotation.set(lerp(elbow,1.21,tuck),0,-side*.15)
     if(braced){
       const obstacle=current(s)
       plant(chest,upper,lower,side,new T.Vector3(x+.28*side,y+(obstacle.kind==='vault'?.98:1.32),-obstacle.d+.085),1)
     }
     if(vault&&side===-1){
       const lip=current(s).d
       const grip=smooth(-1.48,-.47,d-lip)*(1-smooth(.38,1.16,d-lip))
       plant(chest,upper,lower,side,new T.Vector3(x-.51,1.035,-lip-.31),grip)
     }
     if(side*sideWall>0){
       plant(chest,upper,lower,side,new T.Vector3(side*3.795,y+1.29,-d-.32-.24*sin(phase)),wall)
     }
   }
 }
 return {root,pose,neck,chest,limbs}
}
