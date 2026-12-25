import samples from './onboard.mp3'
import {clamp} from '../physics.js'

// Isolate steady sections of the onboard recording. Crossfade the ends of
// each loop before pitching it to the live engine and car speed.
function loop(context,buffer,begin,end){
 const rate=buffer.sampleRate,fade=Math.round(.05*rate)
 const length=Math.round((end-begin)*rate)-fade
 const segment=context.createBuffer(buffer.numberOfChannels,length,rate)
 for(let i=0;i<buffer.numberOfChannels;i++){
  const channel=buffer.getChannelData(i),target=segment.getChannelData(i),start=Math.round(begin*rate)
  target.set(channel.subarray(start+fade,start+fade+length))
  for(let k=0;k<fade;k++){
   const f=k/fade
   target[length-fade+k]=target[length-fade+k]*(1-f)+channel[start+k]*f
  }
 }
 return segment
}
export async function onboard(ctx,output,effects=output){
 const bytes=Uint8Array.from(atob(samples.split(',')[1]),ch=>ch.charCodeAt(0))
 const source=await ctx.decodeAudioData(bytes.buffer)
 function channel(buffer,pan=0){
  const sample=ctx.createBufferSource(),volume=ctx.createGain(),stereo=ctx.createStereoPanner()
  sample.buffer=buffer;sample.loop=true;volume.gain.value=0;stereo.pan.value=pan
  sample.connect(stereo).connect(volume).connect(output)
  sample.start()
  return (t,gain,rate,p=pan)=>{
   volume.gain.setTargetAtTime(gain,t,.04)
   sample.playbackRate.setTargetAtTime(rate,t,.024)
   stereo.pan.setTargetAtTime(p,t,.07)
  }
 }
 const engine=loop(ctx,source,.66,3.9),main=channel(engine),others=channel(engine)
 const air=channel(loop(ctx,source,5.38,7.66)),tyre=channel(loop(ctx,source,8.37,9.47))
 let last=0,hit
 return s=>{
  const t=ctx.currentTime
  const ratio=s?s.rpm/13500:0
  main(t,s?(s.cut?.105:s.drive>0?.53:.32):0,.19+ratio*.94)
  air(t,s?.v*.012||0,.82+(s?.v||0)*.004)
  tyre(t,s?.v>5?Math.max(s.slip*.35,s.drive<0?.13:0):0,.78+(s?.v||0)*.002)
  let distance=40,pan=0,speed=0
  if(s)for(const r of s.rivals){
   const gap=Math.abs(r.d-s.d)
   if(gap>=distance)continue
   distance=gap;pan=clamp((r.offset-s.offset)*.24,-1,1);speed=r.v
  }
  others(t,.26*(1-distance/40),.42+.0058*speed,pan)
  if(s?.impact>.72&&last<.6){
   hit?.stop()
   hit=ctx.createBufferSource();hit.buffer=source;hit.connect(effects);hit.start(t,10.65,1.32)
  }
  if(!s&&hit){hit.stop();hit=null}
  last=s?.impact||0
 }
}
