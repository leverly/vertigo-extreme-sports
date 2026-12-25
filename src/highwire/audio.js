import step from './step.mp3'
import wind from './wind.mp3'

export async function wireSound(ctx,out,effects=out){
 const [tap,air]=await Promise.all([step,wind].map(url=>
  ctx.decodeAudioData(Uint8Array.from(atob(url.split(',')[1]),c=>c.charCodeAt(0)).buffer)))
 const stream=ctx.createBufferSource(),gain=ctx.createGain(),feet=ctx.createGain(),pan=ctx.createStereoPanner()
 stream.buffer=air;stream.loop=true;gain.gain.value=0
 stream.connect(gain).connect(pan).connect(out);feet.connect(effects);stream.start()
 let last=-1
 return s=>{
  const t=ctx.currentTime,w=s?.wind||0
  gain.gain.setTargetAtTime(s ? .27+Math.abs(w)*.067 : 0,t,.09)
  feet.gain.setTargetAtTime(s ? .44 : 0,t,.025)
  stream.playbackRate.setTargetAtTime(.85+Math.abs(w)*.043,t,.16)
  pan.pan.setTargetAtTime(w*.05,t,.14)
  const n=s?Math.floor(s.steps):-1
  if(n>0&&n===last+1){
   const src=ctx.createBufferSource()
   src.buffer=tap;src.playbackRate.value=.93+.09*(n%2)+.065*s.fast
   src.connect(feet);src.start(t)
  }
  last=n
 }
}
