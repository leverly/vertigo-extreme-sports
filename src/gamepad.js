import {clamp} from './physics.js'
import {precision} from './controls.js'

// Standard mapping only. Never infer the layout of an unknown controller.
// Quantize after removing drift, so noisy hardware doesn't flood the replay.
export function stick(value,prefs,fine=false){
 if(!Number.isFinite(value))return 0
 const u=clamp((Math.abs(value)-.15)/.81)
 const shape=prefs.curve?u*(.4+.6*u):u
 const step=Math.round(shape*24)
 if(!step)return 0
 return Math.round(Math.sign(value)*step/24*1000*(fine?precision[prefs.fine]??.4:1))/1000
}

const keys=['Space','KeyQ','KeyE','Shift','KeyW','KeyS','KeyA','KeyD']
export function buttons(pad){
 const down=i=>!!pad.buttons[i]?.pressed
 const trigger=i=>pad.buttons[i]?.value>.28||down(i)
 return [down(0),down(4),down(5),down(2),trigger(7)||down(12)||pad.axes[1]<-.48,
  trigger(6)||down(13)||pad.axes[1]>.48,down(14),down(15),down(3),down(9)]
}

// [ms, low-frequency motor, high-frequency motor]. Only committed live
// simulation transitions trigger an effect. Neither seek nor replay buzzes.
const impact=[150,.61,.33],catchLoad=[126,.46,.24],contact=[65,.22,.37],light=[36,.045,.17]
export function pulse(id,s,p){
 if(s.faults>p.faults||s.bails>p.bails||s.hits>p.hits&&id===10||s.impact>.68&&p.impact<=.68)return impact
 if(id===0)return s.locked&&!p.locked?catchLoad:s.bounces>p.bounces?contact:null
 if(id===1||id===2){
  if(s.opened&&!p.opened)return catchLoad
  if(s.gate>p.gate||s.rolls>p.rolls)return contact
 }
 if(id===3)return s.event==='impact'?impact:s.land>p.land?contact:s.event==='jump'||s.event==='vault'?light:null
 if(id===4||id===5||id===9)return p.air&&!s.air?catchLoad:!p.air&&s.air?light:null
 if(id===6)return s.gear!==p.gear?light:s.boost&&!p.boost?contact:null
 if(id===7)return s.wipe&&!p.wipe?impact:s.hits>p.hits||s.tubes>p.tubes?contact:null
 if(id===10)return s.saved>p.saved?contact:Math.floor(s.stroke)>Math.floor(p.stroke)?light:null
 if(id===11)return Math.abs(s.gust)>.6&&Math.abs(p.gust)<=.6?contact:Math.floor(s.steps)>Math.floor(p.steps)?light:null
 return null
}
const watched=['faults','bails','hits','impact','locked','bounces','opened','gate','rolls','land','air','gear','boost','wipe','tubes','saved','stroke','gust','steps']
const observe=(dest,s)=>{for(const k of watched)dest[k]=s[k]}
function effect(action){
 try{action()?.catch?.(()=>{})}catch{} // Device unavailable or permission declined.
}
export class GamepadInput{
 constructor(){this.state={};this.reset()}
 reset(){
  if(this.motor)effect(()=>this.motor.reset?.())
  this.motor=null;this.index=-1;this.previous=[];this.x=0;this.active=false
  this.pending=null;this.barrier=true
 }
 poll(pads,hold,act,pause){
  const gamepads=Array.from(pads||[]).filter(p=>p&&p.connected!==false&&p.mapping==='standard')
  const pad=gamepads.find(p=>p.index===this.index)??gamepads[0]
  if(this.index!==-1&&this.index!==pad?.index&&this.active){
   this.reset()
   pause()
   return
  }
  if(!pad)return
  this.index=pad.index
  const b=buttons(pad)
  // A held launch button after a pause or a scene change must not restart.
  if(this.barrier){
   this.barrier=b.some(Boolean)||Math.abs(pad.axes[0]||0)>.2
   if(this.barrier)return
  }
  this.x=pad.axes[0]||0
  if(Math.abs(this.x)>.15||b.some(Boolean))this.active=true
  this.motor=this.active?pad.vibrationActuator:null
  const last=this.previous
  this.previous=b
  if(b[9]&&!last[9]){pause();return}
  if(b[8]&&!last[8])act('camera')
  for(let i=0;i<keys.length;i++){
   if(b[i]!==!!last[i])hold(keys[i],b[i],'pad-'+i)
  }
 }
 steer(held,prefs){
  const digital=held.sample('KeyA')||held.sample('KeyD')
  const fallback=held.axis('KeyA','KeyD',prefs)
  return digital?fallback:stick(this.x,prefs,held.has('Shift'))
 }
 before(s){if(this.motor)observe(this.state,s)}
 after(id,s){
  if(!this.motor)return
  const hit=pulse(id,s,this.state)
  if(hit&&hit[0]>(this.pending?.[0]||0))this.pending=hit
  observe(this.state,s)
 }
 flush(){
  if(!this.pending||!this.motor)return
  const [duration,strongMagnitude,weakMagnitude]=this.pending
  this.pending=null
  effect(()=>this.motor.playEffect('dual-rumble',{duration,startDelay:0,strongMagnitude,weakMagnitude}))
 }
}
export function connected(){
 try{return globalThis.navigator?.getGamepads?.()??[]}catch{return []}
}
