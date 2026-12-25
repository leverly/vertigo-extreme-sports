import {test} from 'node:test'
import assert from 'node:assert/strict'
import {GamepadInput,stick,pulse} from '../src/gamepad.js'
import {Controls} from '../src/controls.js'

const basic={curve:0,fine:1}
test('standard pad mapping ignores drift, caps extrema and leaves keyboard priority',()=>{
 for(const v of [-.15,0,.15,NaN,undefined])assert.equal(stick(v,basic),0)
 assert.equal(stick(2,basic),1)
 assert.equal(stick(-1,basic,true),-.4)
 assert.ok(stick(.6,{curve:1})<stick(.6,basic))
 const pad=new GamepadInput(),held=new Controls()
 pad.x=.8
 held.change('KeyA',true,1)
 assert.equal(pad.steer(held,basic),-1)
 held.change('KeyA',false,1)
 assert.ok(pad.steer(held,basic)>0)
 held.clear();pad.reset()
 assert.equal(pad.steer(held,basic),0)
})
function fixture(){
 const gamepad=new GamepadInput(),events=[],effects=[]
 const pad={index:1,mapping:'standard',axes:[0,0],buttons:Array.from({length:17},()=>({pressed:false})),
  vibrationActuator:{playEffect:(type,cfg)=>effects.push([type,cfg]),reset:()=>events.push('reset')}}
 const poll=(list=[null,pad])=>gamepad.poll(list,(key,on)=>events.push([key,on]),a=>events.push(a),()=>events.push('pause'))
 return {gamepad,events,effects,pad,poll}
}
test('ignore unknown layouts, held buttons on load, repeats, and disconnect safely',()=>{
 const {pad,poll,events,gamepad}=fixture()
 pad.buttons[0].pressed=true
 poll([{...pad,mapping:''}]);poll()
 assert.deepEqual(events,[])
 pad.buttons[0].pressed=false;poll()
 pad.buttons[0].pressed=true;poll();poll()
 pad.buttons[0].pressed=false;pad.axes[0]=1;poll()
 assert.equal(gamepad.x,1)
 assert.deepEqual(events,[['Space',true],['Space',false]])
 poll([]);poll([])
 assert.deepEqual(events.slice(2),['reset','pause'])
 assert.equal(gamepad.x,0)
})
test('light contacts cannot overwrite a collision within one display frame',()=>{
 const {pad,poll,gamepad,effects}=fixture()
 poll();pad.axes[0]=.6;poll()
 const s={hits:0,stroke:.9,impact:0,saved:0}
 gamepad.before(s)
 s.stroke=1.01;gamepad.after(10,s)
 s.hits++;gamepad.after(10,s)
 s.saved++;gamepad.after(10,s)
 gamepad.flush();gamepad.flush()
 assert.equal(effects.length,1)
 assert.equal(effects[0][0],'dual-rumble')
 assert.equal(effects[0][1].strongMagnitude,.61)
 assert.equal(pulse(10,s,s),null)
})
test('an unavailable actuator does not break the run',()=>{
 const {pad,poll,gamepad}=fixture()
 pad.vibrationActuator.playEffect=()=>{throw Error('unsupported')}
 poll();pad.buttons[0].pressed=true;poll()
 gamepad.before({bounces:0,locked:false})
 gamepad.after(0,{bounces:0,locked:true})
 assert.doesNotThrow(()=>gamepad.flush())
})
