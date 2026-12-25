import {team,textile} from '../kit.js'
import * as T from 'three'
import {group,mat,oval,rod,tailor,webbing} from '../athlete.js'
import {clamp,smooth} from '../physics.js'

const v=(...a)=>new T.Vector3(...a),up=v(0,1,0)
function surfboard(parent){
 const board=group(parent),pos=[],idx=[],colors=[]
 const black=new T.Color(0x0e2431),paint=new T.Color(0xff5814),snow=new T.Color(0xfff7d9)
 for(let j=0;j<=108;j++){
  const u=j/54-1,z=u*1.28
  const width=.304*Math.pow(Math.max(.0002,1-u*u),u<0?.76:.52)*(1-.12*u)
  const rocker=.018+u*u*(.095-.064*u)
  for(let i=0;i<=40;i++){
   const a=i*Math.PI/20,k=pos.length/3,x=width*Math.sin(a)
   pos.push(x,rocker+.042*Math.cos(a),z)
   const pad=z>.23&&z<.9&&Math.abs(x)<width*.77
   const color=pad||Math.abs(x)<.011||z<-.83&&z>-.9?black:
    Math.abs(x)>width*.92||z<-.95||z>1||z>.97-Math.abs(x)*.9?paint:snow
   colors.push(...color.toArray())
   if(i&&j)idx.push(k-42,k-41,k,k,k-1,k-42)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.setIndex(idx);g.computeVertexNormals()
 board.add(new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.26})))
 for(const i of [-1,0,1])oval(board,mat(0x223039),.125*i,-.04,.94-Math.abs(i)*.19,.012,.126,.09).rotation.x=-.6
 return board
}
// Each segment has its natural width. Aim along the actual two-joint chain
// so compression at the hips never pulls the feet off the deck.
function segment(parent,m,r1,r2){
 const obj=group(parent)
 tailor(obj,m,[[0,r1*.91,r1*.98],[.19,r1,r1],[.42,r1*.92,r1*.93],[.91,r2,r2],[1,r2*.92,r2*.92]],.0008)
 return (a,b)=>{
  const dir=b.clone().sub(a)
  obj.position.copy(a);obj.scale.y=dir.length()
  obj.quaternion.setFromUnitVectors(up,dir.normalize())
 }
}
function leg(parent,side,suit,skin){
 const upper=segment(parent,suit,.108,.071),lower=segment(parent,suit,.073,.042)
 const knee=oval(parent,suit,0,0,0,.074,.078,.074)
 const foot=group(parent,-.028,.098,.105+side*.383)
 foot.rotation.y=side<0?.7:.07
 oval(foot,skin,.045,.004,0,.129,.038,.055)
 oval(foot,skin,-.01,.032,0,.058,.058,.05)
 for(let i=0;i<5;i++)oval(foot,skin,.146-.003*i,-.009,side*(i-2)*.018,.034-.002*i,.021,.013)
 if(side>0){
  oval(foot,suit,0,.056,0,.065,.045,.061)
  webbing(parent,suit,[[0,.166,.5],[-.13,.15,.57],[-.205,.109,.797],[-.102,.075,1.05],[0,.095,1.12]],.018,v(1,0,0))
 }
 const ankle=foot.position.clone().add(v(0,.046,0))
 return hip=>{
  const dir=ankle.clone().sub(hip),half=dir.length()*.5
  const pole=v(1,0,side<0?-.48:-.3)
  dir.normalize()
  pole.addScaledVector(dir,-pole.dot(dir)).normalize()
  const k=knee.position.lerpVectors(hip,ankle,.5).addScaledVector(pole,Math.sqrt(Math.max(.006,.46**2-half**2)))
  upper(hip,k);lower(k,ankle)
 }
}
function arm(parent,side,suit,jersey,skin){
 const upper=segment(parent,jersey,.076,.055),lower=segment(parent,suit,.058,.031)
 const elbow=oval(parent,suit,0,0,0,.057,.059,.057),shoulder=oval(parent,jersey,0,0,0,.082,.084,.08)
 const hand=group(parent)
 oval(hand,skin,0,0,0,.054,.024,.074)
 for(let i=0;i<4;i++)oval(hand,skin,.024*i-.036,-.011,side*(.086+.012*Math.sin(i)),.012,.014,.055)
 oval(hand,skin,.05,-.013,.012*side,.023,.022,.051).rotation.y=side*.6
 return (a,lean,tuck,t,load)=>{
  shoulder.position.copy(a)
  const trail=side===1
  const k=elbow.position.copy(a).add(v(trail?-.22:.14,-.04-.15*tuck+side*lean*.1,side*.254)).sub(a).setLength(.324).add(a)
  const b=hand.position.copy(k).add(v(trail?.09:.16,-.135-.21*tuck+side*lean*.23+.036*Math.sin(4*t+side)-load*.07,side*.28)).sub(k).setLength(.316).add(k)
  hand.rotation.set(.64*tuck*side,-.48*side,lean*.33)
  upper(a,k);lower(k,b)
 }
}
export function makeSurfer(scene){
 const root=group(scene),board=surfboard(root),person=group(root),body=group(person)
 const suit=mat(0x102334,.12,.32),trim=mat(0x061625),jersey=mat(0xf44708,.07,.39),skin=mat(0xb86940,.025,.44),hair=mat(0x241717),white=mat(0xffebbb)
 team(jersey);textile(jersey,suit)
 oval(body,suit,0,0,0,.182,.136,.128)
 tailor(body,jersey,[[-.015,.17,.12],[.05,.176,.123],[.116,.148,.116],[.19,.159,.119],[.34,.202,.133],[.42,.199,.123],[.457,.148,.101],[.49,.078,.065]],.003)
 tailor(body,trim,[[.47,.125,.092],[.495,.09,.08],[.502,.08,.067]])
 oval(body,skin,0,.53,.002,.076,.113,.069)
 const head=group(body,0,.635,-.016)
 oval(head,skin,0,0,0,.099,.129,.11)
 oval(head,skin,0,-.053,-.038,.081,.083,.085)
 oval(head,skin,0,-.029,-.114,.021,.033,.026)
 oval(head,hair,0,.061,.016,.11,.098,.124)
 oval(head,hair,0,.01,.061,.104,.096,.069)
 for(let i=0;i<18;i++){
  const angle=i*2.4
  oval(head,hair,.084*Math.sin(angle),.092+.022*Math.sin(i*6.7),.09*Math.cos(angle),.028,.039,.046).rotation.x=-.55
 }
 for(const side of [-1,1]){
  oval(head,skin,side*.098,-.013,0,.017,.032,.022)
  oval(head,hair,.041*side,.008,-.099,.028,.008,.01)
  oval(head,hair,.041*side,-.01,-.098,.014,.006,.012)
 }
 // Screen-printed team mark and shoulder stripes.
 for(const side of [-1,1]){
  rod(body,white,.013,[side*.067,.375,.126],[0,.272,.134])
  webbing(body,white,[[side*.112,.451,.081],[side*.159,.404,.082],[side*.18,.351,.067]],.014)
 }
 const legs=[-1,1].map(i=>leg(person,i,suit,skin))
 const arms=[-1,1].map(i=>arm(person,i,suit,jersey,skin))
 return {root,person,pose(s,t,bank){
  const {steer,tuck,load,wipe}=s,rough=Math.sin(t*8.1+.4)*.018+Math.sin(t*3.97)*.015
  const press=clamp(.38+.59*tuck+.42*Math.abs(load)+.12*Math.sin(3*t)*Math.abs(steer))
  const lean=steer*.48+bank*.68
  body.position.set(-.122-.112*press-.165*lean,.87-.285*press+rough,.1-.054*s.turn+.052*load)
  body.rotation.set(-.33-.59*press-.09*Math.sin(2.78*t),-1.04+.21*steer+.11*Math.sin(2*t),1.05*bank+.16*steer,'ZYX')
  head.rotation.set(.15+.3*press,.93+.25*steer,-bank*.19)
  body.updateMatrix()
  for(const [i,side] of [-1,1].entries()){
   legs[i](v(side*.102,.001,0).applyMatrix4(body.matrix))
   arms[i](v(side*.19,.386,0).applyMatrix4(body.matrix),lean,tuck,t,load)
  }
  const fall=smooth(0,.85,wipe)
  person.rotation.x=-fall*2.31
  person.position.set(.7*fall,-fall*fall*2,-fall*1.92)
  board.rotation.set(.48*fall,fall*.46,1.74*fall)
 }}
}
