// Used only in the disposable test bundle. No hooks are compiled into the game.
import AppKit
import WebKit
// WebKit can suppress display callbacks for an occluded test window. Only
// the test bundle installs this watchdog, and it reports any fallback pulses.
private var prepared = false
func verify(_ host: GameApp) {
    if !prepared {
        prepared = true
        let setup = """
        const display=window.requestAnimationFrame.bind(window)
        let queue=[],lastTick=0,scheduled=false
        window.fallbackFrames=0
        function flush(t){
          if(t<=lastTick)return
          lastTick=t
          const batch=queue
          queue=[]
          for(const cb of batch)cb(t)
        }
        window.requestAnimationFrame=cb=>{
          queue.push(cb)
          if(!scheduled){
            scheduled=true
            display(t=>{scheduled=false;flush(t)})
          }
        }
        window.testPulse=()=>{
          const now=performance.now()
          if(queue.length&&(document.hidden||now-lastTick>145)){window.fallbackFrames++;flush(now)}
        }
        """
        host.game.configuration.userContentController.addUserScript(WKUserScript(source:setup,injectionTime:.atDocumentStart,forMainFrameOnly:true))
        host.game.reload()
        return
    }
    Timer.scheduledTimer(withTimeInterval:1.0/32,repeats:true){_ in
        host.game.evaluateJavaScript("window.testPulse()")
    }
    let script = """
    function log(s){if(document.hidden)document.getElementById('sheet').getAnimations().forEach(a=>a.finish())
      if(!document.body.dataset.check?.startsWith('ERROR'))document.body.dataset.check=s}
    console.error=(...args)=>log('ERROR '+args.join(' '))
    window.addEventListener('error',e=>log('ERROR '+e.message));
    const fire=(k,type='keydown')=>document.body.dispatchEvent(new KeyboardEvent(type,{code:k,bubbles:true}));
    const tap=id=>document.querySelector('[data-action='+id+']').click()
    const wait=ms=>new Promise(resolve=>{
      const until=performance.now()+ms
      function pulse(now){if(now>=until)resolve();else requestAnimationFrame(pulse)}
      requestAnimationFrame(pulse)
    })
    async function run(){
     const el=id=>document.getElementById(id)
     const choose=n=>document.querySelector('.site[data-id="'+n+'"]').click()
     const press=k=>{fire(k);fire(k,'keyup')}
     const until=async(fn,what)=>{
       for(let i=0;i<620;i++){if(fn())return;await wait(100)}
       throw Error('Timed out '+what+' '+document.body.innerText)
     }
     const ready=()=>until(()=>document.body.dataset.mode==='ready','ready')
     setInterval(()=>{
       const btn=document.querySelector('#sheet .primary[data-action=close]')
       if(btn?.innerText==='继续'&&!el('modal').hidden)btn.click()
     },330)
     press('Digit3');choose(0)
     if(el('sportTitle').textContent!=='直升机跳伞')throw Error('Missing discipline')
     await wait(700);log('home');await wait(920)
     tap('guide');log('guide');await wait(850);tap('close')
     tap('start');await ready()
     log('ready');await wait(1100)
     press('Space');log('exit')
     const start=performance.now()
     let count=0
     function step(){count++;if(performance.now()-start<5000)requestAnimationFrame(step)}
     requestAnimationFrame(step)
     const atTime=t=>until(()=>Number(el('time').textContent)>=t,'simulation time '+t)
     await atTime(3)
     log('freefall');await wait(1210)
     press('KeyQ');log('roll');await until(()=>el('checkpoint').textContent.includes('1 / 2'),'first roll')
     press('KeyE');await until(()=>el('checkpoint').textContent.includes('2 / 2'),'second roll')
     log('tricks '+el('checkpoint').textContent+' '+document.visibilityState+' '+count+' callbacks, fallback='+window.fallbackFrames)
     if(!el('checkpoint').textContent.includes('2 / 2'))throw Error('roll count')
     await wait(1040)
     press('KeyC');log('pov');await wait(1220)
     press('KeyC');log('orbit');await wait(1120)
     press('KeyC')
     const altitude=()=>Number(el('altitude').textContent)
     await until(()=>altitude()<350,'open')
     log('deploy');await until(()=>altitude()<269,'green')
     press('Space');await wait(570);log('inflating');await wait(2960)
     log('canopy '+el('correction').textContent)
     await wait(1600)
     const adjust=()=>{
       const cue=el('correction').textContent
       for(const k of ['A','D','W','S']){
         const down=cue.includes(k+' ')&&altitude()>12
         fire('Key'+k,down?'keydown':'keyup')
       }
     }
     let steering=true
     const pilot=async()=>{while(steering){adjust();await wait(120)}}
     void pilot()
     await until(()=>altitude()<40,'approach')
     log('approach '+el('correction').textContent)
     await until(()=>altitude()<11,'flare')
     steering=false;adjust();log('final')
     await until(()=>altitude()<4.85,'brake')
     press('Space')
     await until(()=>document.querySelector('[data-action=replay]'),'report')
     log('results '+el('heading').textContent+' '+document.querySelector('.total').innerText+' '+document.querySelector('.results').innerText)
     if(Number(document.querySelector('.total strong').textContent)<850)throw Error('bad score '+el('sheet').innerText)
     await wait(1250)
     el('profile').click()
     await wait(400)
     if(document.body.dataset.mode!=='replay')throw Error('Replay did not start')
     log('replay '+el('clock').textContent)
     await wait(940)
     tap('endReplay');tap('retry');await ready();tap('back');tap('history')
     await wait(710);tap('historyReplay');await wait(900)
     if(document.body.dataset.mode!=='replay')throw Error('Saved replay failed')
     tap('endReplay');tap('close')
     for(const i of [1,2]){
       choose(i);await wait(690);tap('start');await ready()
       log('zone'+i);await wait(1050);press('Space');await wait(3610);log('jump'+i)
       await wait(1100);tap('pause');tap('home')
     }
     for(const i of [2,1,4]){
       press('Digit'+i);choose(0);tap('start');await ready()
       if(i===2&&(el('gates').hidden||el('deployLabel').textContent!=='开伞'))throw Error('Wings HUD')
       log('other'+i);await wait(900);tap('back')
     }
     log('DONE fallback='+window.fallbackFrames)
    }
    void run().catch(e=>log('ERROR '+e.message))
    """
    host.game.evaluateJavaScript(script){ _,err in if let err=err{print(err);exit(1)} }
    var prior=""
    Timer.scheduledTimer(withTimeInterval:0.35,repeats:true){ timer in
       host.game.evaluateJavaScript("document.body.dataset.check"){ value,err in
           guard let v=value as? String, v != prior else{return}
           prior=v;print(v);fflush(stdout)
           if v.hasPrefix("ERROR"){exit(1)}
           if v.hasPrefix("DONE"){exit(0)}
           let dest=URL(fileURLWithPath:FileManager.default.currentDirectoryPath+"/production/skydive/"+String(v.prefix(while:{$0 != " "}))+".jpg")
           let options=WKSnapshotConfiguration()
           options.snapshotWidth=740
           DispatchQueue.main.asyncAfter(deadline:.now()+0.22){host.game.takeSnapshot(with:options){image,_ in
               guard let tiff=image?.tiffRepresentation,
                let data=NSBitmapImageRep(data:tiff)?.representation(using:.jpeg,properties:[.compressionFactor:0.9]) else{return}
               try? data.write(to:dest)
           }
           }
       }
    }
    DispatchQueue.main.asyncAfter(deadline:.now()+144){exit(2)}
}
