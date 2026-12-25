import AppKit
import WebKit

// Isolate test preferences and feed the same key transitions to WKWebView
// that the fixed-step simulation scored in the Node test.
let flightClock = WKUserScript(source: """
 window.vertigoData=JSON.stringify({mute:true})
 let callbacks=[],ms=0
 window.requestAnimationFrame=f=>callbacks.push(f)
 window.advanceFrame=()=>{
  ms+=100
  const active=callbacks;callbacks=[]
  for(const fn of active)fn(ms)
 }
 """,injectionTime:.atDocumentStart,forMainFrameOnly:true)

func verify(_ host: GameApp) {
    let data = try! String(contentsOf:Bundle.main.url(forResource:"inputs",withExtension:"json")!,encoding:.utf8)
    let script = """
    const routes=\(data),errors=[]
    console.error=(...a)=>errors.push(a.join(' '))
    window.onerror=m=>errors.push(m)
    const get=id=>document.getElementById(id)
    const click=a=>document.querySelector('[data-action='+a+']').click()
    const fire=(code,on)=>document.body.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code,bubbles:true}))
    function check(ok,msg){if(!ok)throw Error(msg+' '+document.body.innerText)}
    let i=0,phase=0,tick=0,index=0,held=[]
    const keys=['KeyA','KeyD','Space']
    window.verifySurf=()=>{
     try{
      if(errors.length)return 'ERROR '+errors[0]
      if(!get('loading').hidden)return ''
      const mode=document.body.dataset.mode,{actions,id,name,length,points,passes}=routes[i]
      if(!get('modal').hidden&&get('heading').textContent==='已暂停'){
       click('close')
       held.forEach((on,j)=>{if(on)fire(keys[j],true)})
      }
      if(phase===0){
       check(get('sportTitle').textContent==='巨浪冲浪','entry')
       document.querySelectorAll('.site')[i].click()
       click('start');phase=1
      }else if(phase===1){
       check(mode==='ready'&&get('place').textContent===name,'ready')
       fire('Space',true);fire('Space',false)
       phase=2;tick=index=0;held=[]
      }else if(phase===2){
       for(let k=0;k<8;k++){
        if(actions[index]?.[0]===tick*12){
         const [,axis,low]=actions[index++],next=[axis>0,axis<0,low]
         keys.forEach((key,j)=>{if(next[j]!==!!held[j])fire(key,next[j])})
         held=next
        }
        window.advanceFrame();tick++
        if(!get('modal').hidden){
         check(document.querySelector('.total strong')?.textContent===String(points),'expected '+points)
         check(get('heading').textContent.endsWith('冲出巨浪'),'finish')
         check(get('surfCount').textContent.startsWith(passes+' /'),'tubes')
         for(const a of document.getAnimations())if(a.animationName==='slide')a.finish()
         phase=3
         return 'result-'+id
        }
        check(tick<1000,'timeout')
        if(tick===39)return 'face-'+id
        if(tick===[138,148,105][i])return 'tube-'+id
        if(tick===[148,155,114][i]){fire('KeyC',true);fire('KeyC',false)}
        if(tick===[154,160,118][i])return 'pov-'+id
        if(tick===211){fire('KeyC',true);fire('KeyC',false)}
       }
      }else if(phase===3){
       click('replay');window.advanceFrame()
       check(document.body.dataset.mode==='replay','replay')
       click('endReplay');click('home');click('history');click('historyReplay')
       phase=4
      }else{
       check(mode==='replay','history')
       const scrub=get('scrub')
       scrub.value=scrub.max;scrub.dispatchEvent(new Event('input'));window.advanceFrame()
       check(+get('surfDist').textContent===length&&+get('surfPoints').textContent===points,'history score')
       click('endReplay');click('close');phase=0
       if(++i===routes.length)return 'DONE'
      }
      return ''
     }catch(e){return 'ERROR '+e.message}
    }
    void 0
    """
    host.game.evaluateJavaScript(script){_,error in
        if let error {print(error);exit(1)}
        func next(){
            host.game.evaluateJavaScript("window.verifySurf()"){value,error in
                guard let name=value as? String else{print(String(describing:error));exit(1)}
                if name.isEmpty {DispatchQueue.main.asyncAfter(deadline:.now()+0.01){next()};return}
                print(name);fflush(stdout)
                if name.hasPrefix("ERROR"){exit(1)}
                if name=="DONE"{exit(0)}
                let path=URL(fileURLWithPath:FileManager.default.currentDirectoryPath+"/production/surf/native-"+name+".jpg")
                let options=WKSnapshotConfiguration()
                options.snapshotWidth=1152
                DispatchQueue.main.asyncAfter(deadline:.now()+0.34){host.game.takeSnapshot(with:options){image,_ in
                    guard let tiff=image?.tiffRepresentation,let data=NSBitmapImageRep(data:tiff)?.representation(using:.jpeg,properties:[.compressionFactor:0.91]) else{exit(1)}
                    do {try data.write(to:path)} catch {print(error);exit(1)}
                    next()
                }}
            }
        }
        next()
    }
    DispatchQueue.main.asyncAfter(deadline:.now()+300){exit(2)}
}
