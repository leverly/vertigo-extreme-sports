import breakers from './breakers.mp3'

// The wash and the rail hiss come from the same surf recording. A low pass
// closes over both tracks when the player is pushed underwater.
export async function surfSound(ctx,output){
 const bytes=Uint8Array.from(atob(breakers.split(',')[1]),c=>c.charCodeAt(0))
 const sample=await ctx.decodeAudioData(bytes.buffer)
 const filter=ctx.createBiquadFilter()
 filter.type='lowpass';filter.Q.value=.48;filter.connect(output)
 function track(offset,highpass){
  const src=ctx.createBufferSource(),gain=ctx.createGain(),eq=ctx.createBiquadFilter()
  eq.type='highpass';eq.frequency.value=highpass;gain.gain.value=0
  src.buffer=sample;src.loop=true
  src.connect(eq).connect(gain).connect(filter);src.start(0,offset)
  return (level,rate)=>{
   gain.gain.setTargetAtTime(level,ctx.currentTime,.075)
   src.playbackRate.setTargetAtTime(rate,ctx.currentTime,.13)
  }
 }
 const wash=track(0,28),rail=track(6.35,1300)
 return s=>{
  const cut=s?Math.abs(s.steer):0,pace=s?s.v/s.site.pace:0
  wash(s?(s.wipe?2.3:s.inside?1.87:.92+.48*pace):0,s?.wipe?.62:.82+pace*.16)
  rail(.4*pace+cut*1.15,.98+cut*.37)
  filter.frequency.setTargetAtTime(s?.wipe?310:s?.inside?5200:16500,ctx.currentTime,.11)
 }
}
