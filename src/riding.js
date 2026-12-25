import {block,group,mat,oval,rod,tailor} from './athlete.js'
import {smooth,clamp} from './physics.js'
import {textile} from './kit.js'

// Gloves are mounted to the steering bar. The forearm aims at the centre
// of the closed palm, so steering, wrist roll and suspension keep contact.
export function gripGlove(parent,side,x,y,z,accent){
 const palm=group(parent,x*side,y,z)
 palm.name='bar grip '+side
 const leather=mat(0x121b23,.04,.51),knuckle=mat(0x3a464b,.24,.36)
 oval(palm,leather,0,.016,.016,.065,.048,.066)
 oval(palm,leather,-.048*side,-.012,.012,.024,.024,.048).rotation.y=side*.32
 for(let j=0;j<4;j++){
  const x=side*(j-1.5)*.026
  oval(palm,leather,x,.006,-.034,.015,.04,.024)
  oval(palm,leather,x,-.028,-.015,.014,.015,.028)
  oval(palm,knuckle,x,.047,-.014,.014,.012,.024)
 }
 block(palm,accent,0,.06,.012,.071,.009,.014)
 return palm
}

export function armour(rig,accent){
 const weave=mat(0x19252f,.08,.63),guard=mat(0x303e49,.28,.37),reflect=mat(0xe6e7df,.12,.39)
 textile(weave)
 for(const {side,arm,elbow,hand} of rig.arms){
  hand.visible=false
  oval(arm,weave,side*.031,-.047,.003,.082,.115,.098)
  oval(arm,guard,side*.055,-.04,.004,.064,.088,.092)
  for(let j=0;j<3;j++){
   block(arm,j===0?reflect:accent,side*.116,-.018-j*.019,.007,.008,.009,.066).rotation.x=-.34
  }
  oval(elbow,weave,side*.022,-.028,.041,.062,.092,.051)
  oval(elbow,guard,side*.03,-.018,.067,.058,.066,.032)
  tailor(elbow,weave,[[-.304,.043,.044],[-.276,.054,.057],[-.246,.053,.054]],.001)
  tailor(elbow,accent,[[-.278,.055,.057],[-.267,.056,.058]],0)
 }
 for(const {hip,side} of rig.legs){
  oval(hip,weave,side*.05,-.219,.012,.054,.117,.091)
  rod(hip,accent,.008,[side*.103,-.186,.017],[side*.1,-.248,-.021])
 }
 for(const side of [-1,1]){
  const band=group(rig.head,side*.11,.146,.056)
  band.rotation.y=-side*.48
  for(let j=0;j<3;j++)oval(band,weave,0,.034-j*.019,0,.011,.006,.033-j*.004)
 }
}

// Reconstruct loading from the course and hull state. No previous render
// is needed on a backwards seek. Impact decays as .96 per simulation tick.
export function marinePose(s,t,motion=true){
 const {v,d,steer,air,impact,roll}=s,pace=smooth(0,23,v)
 const lift=smooth(0,.26,air),load=s.omega&&!s.locked?lift:0
 const crest=s.site?.waves[s.next]
 const near=crest?smooth(18,3,crest.d-d)*smooth(s.site.width+4,s.site.width*.6,Math.abs(s.x-crest.x)):0
 const prep=air?(1-lift)*pace:near*pace
 const brace=lift*smooth(1,-5,s.vy||0),scale=motion?1:.25
 const since=impact>0?Math.log(impact)/(120*Math.log(.96)):3
 const follow=1-smooth(0,.11,since)
 const absorb=smooth(0,.092,since)*(1-smooth(.092,.42,since))
 const rebound=smooth(.12,.35,since)*(1-smooth(.35,.62,since))
 const swell=(1-lift)*pace*clamp(s.pitch,-.22,.22)
 const flex=scale*(.015*Math.sin(t*2.65)*(1-pace)+.013*Math.sin(d*.88)*pace*(1-lift))
 const crouch=.55*prep+.85*load+.38*(brace+follow)+.98*absorb
 const braking=Math.max(0,-(s.grip??s.drive??0))
 return {
  x:.125*steer-.039*roll,
  y:clamp(.868+.134*pace-.113*crouch-.046*(lift+follow)-.074*swell+.025*rebound+flex,.814,1.045),
  z:.222-.053*pace+.063*prep-.066*(lift+follow)+.036*braking+.035*absorb,
  pitch:clamp(.41+.27*pace+.21*crouch+.11*(lift+follow)+.21*swell-.12*braking,.34,1.12),
  yaw:-.23*steer,bank:-.09*steer-.26*roll,
  gaze:-.45*steer+.042*scale*Math.sin(t*1.51),nod:-.14-.23*load+.076*brace-.18*absorb,
  elbow:.09+.8*prep+.71*absorb+.49*load,knee:.54+.33*absorb+.18*lift
 }
}
