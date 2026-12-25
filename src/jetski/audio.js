import engineURL from './throttle.mp3'
import splashURL from './splash.mp3'

export async function jetSound(ctx,out,effects=out){
 const [engine,splash]=await Promise.all([engineURL,splashURL].map(url=>{
  const bytes=Uint8Array.from(atob(url.split(',')[1]),c=>c.charCodeAt(0))
  return ctx.decodeAudioData(bytes.buffer)
 }))
 const motor=ctx.createBufferSource(),gain=ctx.createGain()
 motor.buffer=engine;motor.loop=true
 motor.loopStart=.35;motor.loopEnd=engine.duration-.3
 gain.gain.value=0;motor.connect(gain).connect(out);motor.start()
 let previous=0,hit
 return s=>{
  const t=ctx.currentTime
  const level=s?(s.air?.18:s.drive>0?.64:.33):0
  gain.gain.setTargetAtTime(level,t,.058)
  motor.playbackRate.setTargetAtTime(s ? .43+s.v*.023+(s.drive>0?.127:0)+(s.air?.15:0) : .4,t,.09)
  if(s&&s.impact>.38&&previous<s.impact){
   hit?.stop()
   hit=ctx.createBufferSource();hit.buffer=splash;hit.connect(effects);hit.start()
  }
  if(!s&&hit){hit.stop();hit=null}
  previous=s?.impact||0
 }
}
