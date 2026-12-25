import {team,textile} from '../kit.js'
import * as T from 'three'
import {group,mat,oval,rod,block,webbing,tailor} from '../athlete.js'
import {cableAt,stride} from './walk.js'
import {clamp,smooth} from '../physics.js'

const vec=(...p)=>new T.Vector3(...p),down=vec(0,-1,0)
const {sin,cos,PI}=Math

// The shoe on the stance leg stays at one coordinate on the cable. The other
// swings past it in an arc before the next transfer of body weight.
export function footAt(s,side){
 const step=Math.floor(s.steps),u=s.steps-step
 const swing=(step%2?1:-1)===side
 const d=stride*(step+(swing?-.5+2*smooth(0,1,u):.5))
 const c=cableAt(s,d)
 const lift=swing?sin(PI*u)**2:0
 const next=cableAt(s,d+.1),prev=cableAt(s,d-.1)
 return {d,x:c.x+side*.119*lift,y:c.y+.022+.115*lift,pitch:Math.atan((next.y-prev.y)/.2)-lift*.27*cos(PI*u)}
}

function limb(root,fabric,r,length,arm){
 const upper=group(root),lower=group(root)
 tailor(upper,fabric,[[-length-.03,.56*r,.59*r],[-length+.01,.78*r,.78*r],[-length*.6,.91*r,.91*r],
  [-length*.24,r,1.09*r],[0,r,r],[r*.61,.73*r,.67*r],[r*.92,.17*r,.19*r]],arm?.004:.0026)
 tailor(lower,fabric,[[-length,.52*r,.55*r],[-length*.83,.57*r,.61*r],[-length*.39,.81*r,.86*r],
  [-length*.18,.78*r,.8*r],[0,.76*r,.78*r],[.035,.43*r,.43*r]],arm?.004:.0021)
 const joint=oval(root,fabric,0,0,0,.76*r,.76*r,.78*r)
 function pose(origin,end,pole){
  const axis=end.clone().sub(origin),dist=axis.length()
  axis.normalize()
  pole.addScaledVector(axis,-axis.dot(pole)).normalize()
  const mid=joint.position.lerpVectors(origin,end,.5).addScaledVector(pole,Math.sqrt(Math.max(0,length*length-.25*dist*dist)))
  for(const [bone,a,b] of [[upper,origin,mid],[lower,mid,end]]){
   bone.position.copy(a)
   bone.scale.y=a.distanceTo(b)/length
   bone.quaternion.setFromUnitVectors(down,b.clone().sub(a).normalize())
  }
 }
 return {upper,lower,pose}
}

export function walker(scene){
 const root=group(scene),body=group(root),head=group(body,0,.558,-.022)
 const jacket=mat(0xff4b0b,.018,.71),hood=mat(0xe03407),trousers=mat(0x182336)
 const belt=mat(0x11151e),boots=mat(0x242532),trim=mat(0x525c64),pale=mat(0xffedc9)
 const skin=mat(0xc78461,.02),hair=mat(0x261c1b),steel=mat(0xbbcde0,.79,.26),lens=mat(0x102534,.45,.19)
 jacket.emissive.setHex(0x550e01)
 team(jacket);textile(jacket,trousers,hood)
 for(const m of [jacket,trousers,belt,trim,hood])m.side=T.DoubleSide
 tailor(body,jacket,[[-.067,.16,.113],[-.03,.184,.128],[.04,.168,.12],[.108,.149,.111],
  [.168,.139,.103],[.258,.159,.116],[.334,.174,.124,-.013],[.4,.186,.11],[.455,.164,.087],[.493,.068,.067]],.006)
 tailor(body,belt,[[.011,.17,.129],[.026,.179,.133],[.073,.17,.124],[.083,.16,.114]])
 oval(body,trousers,0,-.016,.012,.171,.123,.131)
 // Folded hood, zip, reflective tape and a small logo on the back.
 oval(body,hood,0,.395,.103,.166,.106,.076).rotation.x=-.38
 oval(body,jacket,0,.44,.114,.155,.064,.077)
 oval(body,hood,0,.469,.137,.117,.038,.053)
 webbing(body,belt,[[0,.02,-.132],[0,.154,-.112],[0,.33,-.147],[0,.42,-.116],[0,.48,-.082]],.012)
 for(const side of [-1,1]){
  webbing(body,trim,[[side*.019,.046,.137],[side*.117,-.044,.104],[side*.146,-.057,.055]],.029)
  webbing(body,hood,[[side*.126,.036,.094],[side*.102,.163,.079],[side*.129,.302,.083],[side*.139,.408,.077]],.011)
  rod(body,pale,.007,[side*.037,.253,.124],[0,.212,.119])
 }
 block(body,steel,0,.046,.136,.072,.038,.012)
 block(body,belt,0,.046,.144,.052,.022,.006)
 oval(head,skin,0,-.054,0,.06,.097,.067)
 oval(head,skin,0,.06,-.021,.093,.128,.102)
 oval(head,skin,0,.013,-.052,.076,.072,.082)
 oval(head,skin,0,.035,-.134,.018,.023,.021)
 oval(head,hair,0,.095,.014,.103,.116,.117)
 oval(head,hair,0,.054,.07,.083,.093,.058)
 oval(head,hood,0,.176,.092,.068,.043,.06)
 for(let i=0;i<9;i++)oval(head,hair,.029*sin(2*PI*i/9),.211+.024*cos(2*PI*i/9),.095,.05,.054,.07).rotation.z=i*.69
 oval(head,belt,0,.066,-.072,.104,.038,.073)
 for(const side of [-1,1]){
  oval(head,skin,side*.09,.037,-.001,.018,.033,.022)
  oval(head,lens,side*.046,.064,-.11,.053,.034,.04)
  rod(head,belt,.009,[side*.086,.071,-.103],[side*.099,.065,.016])
 }
 const pole=group(root)
 const line=new T.QuadraticBezierCurve3(vec(-3.22,-.177,0),vec(0,.177,0),vec(3.22,-.177,0))
 const shaft=new T.Mesh(new T.TubeGeometry(line,56,.021,12,false),steel)
 pole.add(shaft)
 rod(pole,belt,.023,[-.57,-.004,0],[.57,-.004,0])
 const limbs=[]
 for(const side of [-1,1]){
  const hand=group(pole,side*.424,-.004,0)
  oval(hand,boots,0,.012,.009,.056,.041,.048)
  oval(hand,belt,-side*.039,-.006,.019,.023,.036,.038)
  for(let i=-1.5;i<=1.5;i++)oval(hand,belt,i*.022,-.012,-.025,.013,.029,.021)
  for(const [dist,width,r,m] of [[.55,.03,.025,jacket],[2.82,.24,.027,belt],[3,.16,.027,jacket],[3.12,.08,.027,pale],[3.195,.07,.031,belt]]){
   const ends=[-1,1].map(j=>{const x=dist+j*width/2;return [side*x,-.177*(x/3.22)**2,0]})
   rod(pole,m,r,...ends)
  }
  const arm=limb(root,jacket,.073,.305,true),leg=limb(root,trousers,.092,.427,false)
  oval(arm.lower,belt,0,-.288,0,.044,.034,.047)
  oval(arm.upper,pale,0,-.155,0,.072,.013,.074)
  oval(leg.upper,belt,0,-.117,0,.098,.029,.104)
  oval(leg.lower,trim,0,-.38,0,.056,.012,.059)
  const foot=group(root)
  oval(foot,belt,0,.021,0,.051,.022,.139)
  oval(foot,boots,0,.051,-.005,.053,.044,.136)
  oval(foot,boots,0,.083,.063,.055,.058,.072)
  oval(foot,jacket,0,.059,.122,.035,.013,.01)
  for(let j=0;j<3;j++)block(foot,trim,0,.092+j*.006,-.045+j*.023,.071,.009,.009)
  limbs.push({side,arm,leg,hand,foot})
 }
 return (s,t,first)=>{
  const sway=sin(PI*s.steps),bob=cos(2*PI*s.steps)
  const lean=s.roll*.32,brace=s.brace,breath=sin(2*t)
  root.position.set(s.x,s.y,s.z)
  head.visible=!first
  const hip=.934-.151*brace-.032*s.fast-.026*Math.abs(lean)-.018*bob+.004*breath
  body.position.set(.53*lean+.018*sway,hip,.034+.071*brace)
  body.rotation.set(-.06-.24*brace-.067*s.fast,.073*sway,-lean,'ZXY')
  head.rotation.set(.02+.15*brace,-.067*sway,lean*.75-.047*Math.tanh(s.rate))
  pole.position.set(body.position.x+.117*s.pole,hip+.135+.016*breath-.034*brace,-.282-.05*brace)
  pole.rotation.set(0,-.03*sway,-.54*lean-.139*s.pole-.029*s.rate+.01*sin(t*3),'YXZ')
  const toRoot=(obj,p)=>p.applyQuaternion(obj.quaternion).add(obj.position)
  for(const {side,leg,arm,hand,foot} of limbs){
   const step=footAt(s,side)
   foot.position.set(step.x-s.x,step.y-s.y,s.d-step.d)
   foot.rotation.set(step.pitch,-side*.017,0)
   leg.pose(toRoot(body,vec(.088*side,-.033,.009)),toRoot(foot,vec(0,.105,.059)),vec(.13*side,0,-1))
   arm.pose(toRoot(body,vec(.177*side,.394,0)),toRoot(pole,hand.position.clone().add(vec(0,.02,.022))),vec(side*.49,-.5,1))
  }
  return toRoot(body,vec(0,.62,-.149)).add(root.position)
 }
}
