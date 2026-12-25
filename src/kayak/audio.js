import surge from './surge.mp3'
import stroke from './stroke.mp3'

export async function kayakSound(ctx,out,effects=out){
 const [ocean,dip]=await Promise.all([surge,stroke].map(url=>
  ctx.decodeAudioData(Uint8Array.from(atob(url.split(',')[1]),c=>c.charCodeAt(0)).buffer)))
 const bed=ctx.createBufferSource(),volume=ctx.createGain(),paddle=ctx.createGain()
 bed.buffer=ocean;bed.loop=true;volume.gain.value=0
 bed.connect(volume).connect(out);paddle.connect(effects);bed.start()
 let last=0
 return s=>{
  const t=ctx.currentTime
  volume.gain.setTargetAtTime(s ? .33+s.speed*.009+s.impact*.35:0,t,.08)
  paddle.gain.setTargetAtTime(s ? .49 : 0,t,.035)
  if(!s){last=0;return}
  const beat=Math.floor(s.stroke+.76)
  if(beat>last&&beat-last===1&&!s.reset){
   const src=ctx.createBufferSource(),pan=ctx.createStereoPanner()
   pan.pan.value=beat%2?.55:-.55
   src.buffer=dip;src.playbackRate.value=.9+s.drive*.085+.077*Math.cos(beat*3.7)
   src.connect(pan).connect(paddle);src.start()
  }
  last=beat
 }
}
