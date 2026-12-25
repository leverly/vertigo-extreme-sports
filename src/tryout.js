import clips from './tryouts.json' with {type:'json'}
import {dt} from './physics.js'

// Transient recordings are never part of a save or a competition.
const trial=Symbol('trial')
export const isTrial=movie=>!!movie?.[trial]
export function tryout(id,index,site,kit){
 const clip=clips[id+'-'+index]
 if(!clip||site.id!==clip.route)throw Error('Missing input recording for '+site.id)
 return {...clip,[trial]:true,site:index,version:site.version,power:site.target,kit,seed:0,rules:2}
}

export const tips={
 0:'按住空格收身，翻满一周前松开',
 1:'A / D 对准光环，W 俯冲，S 抬头',
 2:'Q / E 交替翻滚，等上一圈完成',
 3:'W 冲刺，空格翻越，S 下滑',
 4:'飞坡后松开 W，用 S 抬车头',
 5:'坡顶前按空格，腾空后用 Q / E 转体',
 6:'W 加速，入弯前按 S 制动',
 7:'A / D 调整浪壁位置，入管按住空格',
 9:'上浪前按住空格，进绿区松开',
 10:'W 加速，横浪进入压桨区时点空格',
 11:'A / D 调杆，阵风中用 S 收步'
}

// A pulse can occupy just one 120 Hz tick. Show the last short tap as
// such, even when the current display frame falls after release.
export function displayedKeys(inputs,index,time){
 const current=inputs[index]
 if(!current)return '松键'
 const prev=inputs[index-1]
 if(prev&&(current.n-prev.n)*dt<.05&&time-current.n*dt<.14){
  const tap=prev.label.split(' + ').filter(k=>k!=='松键'&&!current.label.split(' + ').includes(k))
  if(tap.length)return '点按 '+tap.join(' + ')
 }
 return current.label
}
