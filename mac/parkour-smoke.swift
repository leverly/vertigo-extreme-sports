// Run only from the dedicated, separate test app.
import AppKit
import WebKit
// WebKit suspends animation frames in hidden windows. Keep the test clock
// ticking there without modifying the game or treating it as an FPS sample.
func prepareParkourTest(_ controller: WKUserContentController){
    let clock = """
    const nativeFrame=window.requestAnimationFrame.bind(window)
    const pendingFrames=new Set()
    window.requestAnimationFrame=fn=>{
      if(!pendingFrames.size&&!document.hidden)nativeFrame(flushFrames)
      pendingFrames.add(fn)
    }
    // Drive only the test build at a fixed simulated 15 Hz.
    let simTime=0
    function flushFrames(){
      const batch=[...pendingFrames];pendingFrames.clear()
      simTime+=1000/15
      for(const fn of batch)fn(simTime)
    }
    window.testPulse=()=>{if(document.hidden)flushFrames(performance.now())}
    document.addEventListener('visibilitychange',()=>{if(!document.hidden&&pendingFrames.size)nativeFrame(flushFrames)})
    """
    controller.addUserScript(WKUserScript(source:clock,injectionTime:.atDocumentStart,forMainFrameOnly:true))
}
func verify(_ host: GameApp) {
    Timer.scheduledTimer(withTimeInterval:1.0/40,repeats:true){_ in
        host.game.evaluateJavaScript("window.testPulse()")
    }
    if let screen = host.window.screen {
        let bounds = screen.visibleFrame
        host.window.setFrame(NSRect(x:bounds.minX,y:bounds.minY,width:1010,height:632), display:true)
    }
    let script = """
    const $p=id=>document.getElementById(id)
    const log=s=>{if(!document.body.dataset.pk?.startsWith('ERROR'))document.body.dataset.pk=s}
    console.error=(...a)=>log('ERROR '+a.join(' '))
    window.addEventListener('error',e=>log('ERROR '+e.message))
    const fire=(code,on=true)=>document.body.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code,bubbles:true}))
    const press=code=>{fire(code);fire(code,false)}
    const tap=id=>document.querySelector('[data-action="'+id+'"]').click()
    const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms))
    const until=async fn=>{for(let i=0;i<550;i++){if(fn())return;await wait(25)}throw Error('timeout '+document.body.innerText)}
    const mode=m=>document.body.dataset.mode===m
    const pick=i=>document.querySelector('.site[data-id="'+i+'"]').click()
    const start=async()=>{tap('start');await until(()=>mode('ready'));await wait(550)}
    async function check(){
      setInterval(()=>{if(!$p('modal').hidden&&$p('heading').innerText==='已暂停')tap('close')},300)
      press('Digit4');pick(0);await wait(740);log('menu')
      await wait(800);tap('guide');await wait(320);log('guide');await wait(650);tap('close')
      await start();log('start');await wait(810);press('KeyC');log('pov');await wait(650)
      press('KeyC');press('KeyC');press('Space');press('Escape')
      await wait(460);await until(()=>$p('modal').hidden)
      log('begin '+document.visibilityState+' '+document.body.dataset.mode)
      const held=new Set()
      const key=(code,down)=>{if(down&&!held.has(code)){fire(code);held.add(code)}else if(!down&&held.delete(code))fire(code,false)}
      const meters=()=>+$p('runMeters').textContent
      const play=async (route,stop)=>{
        let lastJump=-200,start=performance.now(),last=-1
        while($p('modal').hidden||$p('heading').innerText==='已暂停'){
          const d=meters(),cue=$p('runCue').innerText,keyName=$p('runKey').innerText,dist=parseFloat($p('cueDist').textContent)
          if(d>=stop)break
          if(d<last){log('retry '+route+' '+last+' to '+d);lastJump=-200}
          if($p('runHud').classList.contains('miss'))log('issue '+route+' '+d+' '+$p('runReply').innerText)
          if(d!==last){
            if(d===3)log('moving '+document.visibilityState+' '+document.body.dataset.mode)
            const name=[{10:'sprint',20:'vault',37:'slide',56:'edge',61:'leap',79:'pass',729:'high',735:'fall',739:'roll',765:'finish'}, {11:'yard',60:'wall',1087:'crane'}, {10:'night',39:'pad',1469:'dive',1478:'land'}][route][d]
            if(name)log(name+' '+d)
          }
          last=d
          key('KeyW',true)
          key('KeyA',keyName==='A');key('KeyD',keyName==='D')
          key('KeyS',keyName==='S'&&$p('runPrompt').classList.contains('slide')&&(!cue.includes('滑铲')||dist<=3||!dist))
          if(keyName==='空格'&&$p('runPrompt').classList.contains('now')&&dist<=(cue.includes('翻越')?3:2)&&d-lastJump>8){press('Space');lastJump=d}
          if(performance.now()-start>118000)throw Error('course '+d+' '+$p('runReply').innerText)
          await new Promise(resolve=>requestAnimationFrame(resolve))
        }
        for(const k of held)key(k,false)
      }
      await play(0,771)
      await wait(420);log('results '+document.visibilityState+' '+$p('sheet').innerText)
      if(!$p('sheet').innerText.includes('37/37'))throw Error('incomplete')
      await wait(1250);tap('replay');await wait(820)
      const scrub=$p('scrub')
      scrub.value=+scrub.max*.947;scrub.dispatchEvent(new Event('input'))
      await wait(250);log('replay '+$p('clock').innerText)
      await wait(720);press('Space');tap('rate');await wait(660);tap('endReplay')
      tap('home');tap('history');await wait(360);log('history');await wait(760)
      tap('historyReplay');await until(()=>mode('replay'));await wait(450)
      if(+$p('scrub').max<82)throw Error('short replay')
      tap('endReplay');tap('close')
      for(const id of [1,2]){
        pick(id);await wait(650);log('menu'+id);await wait(650);await start();press('Space')
        if(id===2){
          await until(()=>$p('runHud').classList.contains('miss'))
          log('miss '+$p('runReply').innerText)
          await until(()=>!$p('runHud').classList.contains('miss'))
          if(meters()>=18)throw Error('checkpoint')
        }
        if(id===1){
          await play(id,25);press('KeyR');await until(()=>mode('ready'));press('Space')
        }
        await play(id,id===1?1130:1513)
        await wait(450);log('results'+id+' '+$p('sheet').innerText)
        const count=id===1?'51/51':'66/66'
        if(!$p('sheet').innerText.includes(count))throw Error('incomplete '+id)
        await wait(600);tap('home')
      }
      for(const code of ['Digit1','Digit2','Digit3','Digit4']){
        press(code);pick(0);await start();log('switch'+code+' '+$p('place').innerText);await wait(570);tap('back')
      }
      log('DONE')
    }
    void check().catch(e=>log('ERROR '+e.message))
    """
    host.game.evaluateJavaScript(script){ _,err in if let err=err{print(err);exit(1)} }
    var prior=""
    Timer.scheduledTimer(withTimeInterval:5,repeats:true){ _ in
        host.game.evaluateJavaScript("[document.visibilityState,document.body.dataset.mode,document.getElementById('runTime').innerText,document.getElementById('runCue').innerText,document.getElementById('runMeters').innerText].join(' ')"){value,_ in
           if let s=value as? String { print(s);fflush(stdout) }
        }
    }
    Timer.scheduledTimer(withTimeInterval:0.052,repeats:true){ timer in
       host.game.evaluateJavaScript("document.body.dataset.pk"){ value,err in
           guard let v=value as? String, v != prior else{return}
           prior=v;print(v);fflush(stdout)
           if v.hasPrefix("ERROR"){exit(1)}
           if v=="DONE"{exit(0)}
           let dest=URL(fileURLWithPath:FileManager.default.currentDirectoryPath+"/production/parkour/v2/mac-"+String(v.prefix(while:{$0 != " "}))+".jpg")
           let options=WKSnapshotConfiguration()
           options.snapshotWidth=1000
           host.game.takeSnapshot(with:options){image,_ in
               guard let tiff=image?.tiffRepresentation,
                let data=NSBitmapImageRep(data:tiff)?.representation(using:.jpeg,properties:[.compressionFactor:0.91]) else{return}
               try? data.write(to:dest)
           }
       }
    }
    DispatchQueue.main.asyncAfter(deadline:.now()+310){exit(2)}
}
