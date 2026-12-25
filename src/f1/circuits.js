import {clamp} from '../physics.js'

// Each vertex specifies the intersection of the two straights and how much
// of them to trim for a tangent arc. The grid is on the first straight.
function circuit(config,points){
 const turns=[],spans=[]
 let length=0,px=0,py=0
 function add(x,y,angle,arc,k=0){
  spans.push({x,y,angle,k,start:length})
  length+=arc
 }
 const heading=(a,b)=>Math.atan2(b[0]-a[0],b[1]-a[1])
 for(let i=1;i<=points.length;i++){
  const p=points[i%points.length],[x,y,cut]=p
  const a=heading(points[i-1],p),b=heading(p,points[(i+1)%points.length])
  const delta=Math.atan2(Math.sin(b-a),Math.cos(b-a))
  const X=x-cut*Math.sin(a),Y=y-cut*Math.cos(a)
  const straight=(X-px)*Math.sin(a)+(Y-py)*Math.cos(a)
  if(straight<0)throw Error(config.id+' overlap at '+i)
  add(px,py,a,straight)
  if(!cut)continue
  const radius=cut/Math.tan(Math.abs(delta)/2),arc=Math.abs(delta)*radius
  const v=Math.min(86,Math.sqrt(radius*config.grip))
  turns.push({start:length,end:length+arc,dir:Math.sign(delta),radius,v,num:i})
  add(X,Y,a,arc,Math.sign(delta)/radius)
  px=x+cut*Math.sin(b);py=y+cut*Math.cos(b)
 }
 const lap=Math.round(length),scale=length/lap
 for(const t of turns){t.start/=scale;t.end/=scale}
 return {...config,f1:true,lap,length:lap*2,spans,turns,scale}
}
export const circuits=[
 circuit({id:'marina',name:'落日滨湾',country:'新加坡',rank:1,level:'入门',theme:'黄昏街道',grip:41,width:7.8,goal:82,limit:185},
  [[0,0,0],[0,550,156],[415,550,135],[415,245,97],[716,245,96],[716,-146,161],[385,-315,92],[263,-190,73],[0,-190,125]]),
 circuit({id:'alpine',name:'雪峰之巅',country:'奥地利',rank:2,level:'进阶',theme:'高山起伏',grip:39,width:7.2,goal:116,limit:215},
  [[0,0,0],[0,650,135],[-208,900,121],[245,900,125],[420,686,90],[295,436,105],[525,243,110],[788,375,113],[788,-22,164],[542,-155,105],[355,-41,91],[220,-245,81],[0,-245,134]]),
 circuit({id:'neon',name:'霓虹雨港',country:'日本',rank:3,level:'专家',theme:'雨夜隧道',grip:30,width:6.65,goal:142,limit:240},
  [[0,0,0],[0,522,106],[220,522,79],[220,753,83],[526,753,118],[526,402,78],[816,402,116],[816,95,90],[543,95,76],[543,228,52],[331,228,68],[331,-48,105],[590,-300,118],[0,-300,128]])
]
export const wrap=(s,d)=>(d%s.lap+s.lap)%s.lap
export function elevation(site,d){
 if(site.rank===3)return 0
 const a=d/site.lap*Math.PI*2
 return site.rank===2?21*Math.sin(a-.56)-13*Math.cos(3*a)+5*Math.cos(a*5):2.2*Math.sin(3*a)-1.6*Math.cos(4*a)
}
export function position(site,d,offset=0){
 const u=wrap(site,d)*site.scale,spans=site.spans
 let i=spans.length-1
 while(i&&spans[i].start>u)i--
 const {start,x,y,angle,k}=spans[i],l=u-start,a=angle+k*l
 const X=k?(Math.cos(angle)-Math.cos(a))/k:l*Math.sin(a)
 const Y=k?(Math.sin(a)-Math.sin(angle))/k:l*Math.cos(a)
 const grade=(elevation(site,d+2)-elevation(site,d-2))*.25
 return {x:x+X+Math.cos(a)*offset,y:elevation(site,d),z:-y-Y+Math.sin(a)*offset,a,grade,k}
}
export function ahead(site,d){
 const u=wrap(site,d)
 const turn=site.turns.find(t=>t.end>u)||site.turns[0]
 return {turn,gap:turn.start-u+(u>=turn.end?site.lap:0)}
}
// Check the next two brake zones so a short connecting straight cannot
// conceal a tighter second apex. Speeds in metres per second.
export const decel=site=>site.rank===3?26:34
export function pace(site,d,factor=1){
 const u=wrap(site,d)
 let target=95
 for(const c of site.turns){
  const gap=c.start-u+(c.end<=u?site.lap:0)
  if(gap>210)continue
  target=Math.min(target,Math.sqrt((c.v*factor)**2+2*decel(site)*Math.max(0,gap-8)))
 }
 return target
}
export function racingLine(site,d){
 const {turn,gap}=ahead(site,d)
 const span=turn.end-turn.start
 const t=clamp((gap+span*.5)/(span*.5+55),-1,1)
 return turn.dir*site.width*.52*(Math.cos(t*Math.PI)*.85+.15)*clamp((205-gap)/105)
}
