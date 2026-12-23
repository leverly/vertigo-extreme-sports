export class Sound{
 constructor(prefs){this.p=prefs;this.beat=0}
 begin(){
  if(!this.ctx){
   const c=this.ctx=new AudioContext()
   this.out=c.createGain();this.out.connect(c.destination)
   const buf=c.createBuffer(2,c.sampleRate*5,c.sampleRate)
   for(let i=0;i<2;i++){let wave=buf.getChannelData(i);for(let j=0;j<wave.length;j++)wave[j]=Math.random()*2-1}
   this.noise=buf
   const src=c.createBufferSource();src.buffer=buf;src.loop=true
   this.filter=c.createBiquadFilter();this.filter.type='lowpass';this.filter.Q.value=.65
   this.g=c.createGain();this.g.gain.value=0
   src.connect(this.filter);this.filter.connect(this.g);this.g.connect(this.out);src.start()
   // Four-stroke single. The harmonics follow crank speed through gear changes.
   this.motor=c.createOscillator()
   const partials=new Float32Array([0,1,.67,.42,.21,.34,.24,.17,.08,.16,.09,.13,.1])
   this.motor.setPeriodicWave(c.createPeriodicWave(new Float32Array(partials.length),partials))
   this.exhaust=c.createBiquadFilter();this.exhaust.Q.value=.82
   this.throttle=c.createGain();this.throttle.gain.value=0
   this.motor.connect(this.exhaust).connect(this.throttle).connect(this.out);this.motor.start()
   const channel=c.createBiquadFilter()
   channel.type='bandpass';channel.frequency.value=1250;channel.Q.value=.41
   this.water=c.createGain();this.water.gain.value=0
   const delay=c.createDelay();delay.delayTime.value=.087
   src.connect(delay).connect(channel).connect(this.water).connect(this.out)
   const whistle=c.createBiquadFilter()
   whistle.type='bandpass';whistle.Q.value=5
   this.whistle=whistle;this.swell=c.createGain();this.swell.gain.value=0
   src.connect(whistle).connect(this.swell).connect(this.out)
   // Four blade pulses per revolution, over a low turbine harmonic.
   const rotor=c.createBiquadFilter()
   rotor.type='lowpass';rotor.frequency.value=375
   const pulse=c.createGain(),lfo=c.createOscillator(),depth=c.createGain()
   lfo.frequency.value=16.3;depth.gain.value=.84
   lfo.connect(depth).connect(pulse.gain);lfo.start()
   const engine=c.createOscillator(),hum=c.createGain()
   engine.frequency.value=81.5;hum.gain.value=.085
   engine.connect(hum).connect(pulse);engine.start()
   this.rotor=c.createGain();this.rotor.gain.value=0
   src.connect(rotor).connect(pulse).connect(this.rotor).connect(this.out)
  }
  this.ctx.resume();this.level()
 }
 level(){
  if(this.ctx)this.out.gain.setTargetAtTime(this.p.mute?0:this.p.volume,this.ctx.currentTime,.03)
 }
 tone(freq,to,vol,dur,offset=0){
   if(!this.ctx)return
   const c=this.ctx,g=c.createGain(),o=c.createOscillator(),t=c.currentTime+offset
   o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(to,t+dur)
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur)
   o.connect(g);g.connect(this.out);o.start(t);o.stop(t+dur+.01)
 }
 footfall(wall){
   if(!this.ctx||this.p.mute)return
   const c=this.ctx,t=c.currentTime,src=c.createBufferSource(),filter=c.createBiquadFilter(),amp=c.createGain()
   src.buffer=this.noise;filter.type='lowpass';filter.frequency.value=wall?2350:1240
   amp.gain.setValueAtTime(.37,t);amp.gain.exponentialRampToValueAtTime(.0001,t+.14)
   src.connect(filter).connect(amp).connect(this.out);src.start(t,t%4,.15)
 }
 tick(s,mode,halt){
  if(!this.ctx)return
  const t=this.ctx.currentTime,sky=s?.site.sky,vel=(s?.speed||0)/(sky||s?.site.wing?210:140),quiet=halt||mode==='home'
  if(quiet&&this.quiet)return
  this.quiet=quiet
  const riding=!quiet&&s?.site.moto
  this.throttle.gain.setTargetAtTime(riding?(s.drive>0?.42:.22):0,t,.043)
  if(riding){
   this.motor.frequency.setTargetAtTime(s.rpm/120+1.4*Math.sin(t*37),t,.035)
   this.exhaust.frequency.setTargetAtTime((s.drive>0?480:150)+s.rpm*.072,t,.05)
  }
  this.rotor.gain.setTargetAtTime(!quiet&&sky?1.3*Math.exp(-s.t*1.07):0,t,.09)
  this.g.gain.setTargetAtTime(quiet?0:.16+vel*.61,t,.1)
  this.filter.frequency.setTargetAtTime(300+vel*1700+Math.sin(t*3)*70,t,.1)
  this.water.gain.setTargetAtTime(quiet?0:riding?(s.air?0:.085*vel):s?.site.park?.013+.13*s.slide:((s?.site.id==='falls'?.075:.018)+.39*Math.exp(-.068*(s?.height||134)))*(.9+.1*Math.sin(t*4)),t,.085)
  this.whistle.frequency.setTargetAtTime(185+vel*370+Math.sin(t*12)*35,t,.07)
  this.swell.gain.setTargetAtTime(quiet?0:.35*vel*vel,t,.1)
  if(!riding&&!sky&&!s?.site.wing&&!halt&&mode==='ready'&&t>this.beat){this.beat=t+.84;this.tone(75,43,.33,.29);this.tone(61,44,.2,.24,.18)}
 }
 finish(){[392,494,587,784].forEach((f,i)=>this.tone(f,f*1.008,.14,.8,i*.095))}
}
