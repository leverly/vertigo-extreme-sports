import {clamp,smooth} from './physics.js'

// Both harnesses take the opening load at the shoulders. The legs keep
// moving, then trail the canopy under turns. Phase is measured from line
// stretch and does not depend on how often a camera has rendered the pose.
export function harness(s,motion=true){
 const {opening:f,t,roll,wind}=s
 const time=s.opened?t-s.opened:0
 const pull=Math.sin(Math.PI*f)
 const u=Math.max(0,time-(s.site.wing?.96:1.32))
 const swing=Math.sin(4.76*u)*Math.exp(-1.22*u)*smooth(0,.18,u)
 const drift=(motion?1:.3)*Math.sin(2.3*t+.11*wind)
 const velocity=clamp(s.vx/16,-1,1)
 const landing=f*smooth(8,.1,Math.max(0,s.agl??s.y))
 const drive=s.command??s.pitch
 return {
  swing:f*(.29*swing+.046*drift+.083*drive)+pull*.18,
  lateral:f*(.15*(velocity-roll)+.042*drift),
  kick:f*(.32*swing+.086*drift+.13*drive)+pull*.58,
  pull,landing,
  brake:clamp((s.flare||0)+f*(.17-.29*drive)+landing*.19),
  search:f*(.13*drift-.34*roll-.12*velocity)
 }
}
