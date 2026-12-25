import AppKit
import WebKit

// Isolated defaults and deterministic display ticks, using the release bundle.
let flightClock = WKUserScript(source: """
 let pending=[],now=0;
 window.requestAnimationFrame=f=>pending.push(f)
 window.frame=()=>{
  now+=100
  const active=pending;pending=[]
  for(const f of active)f(now)
 }
 """,injectionTime:.atDocumentStart,forMainFrameOnly:true)

func verify(_ host: GameApp) {
    let input = try! String(contentsOf:Bundle.main.url(forResource:"inputs",withExtension:"json")!,encoding:.utf8)
    let script = """
    const drives=\(input)
    const errors=[]
    const warn=console.warn
    console.warn=(...msg)=>String(msg[0]).includes('赛车音效')?errors.push(msg.join(' ')):warn(...msg)
    console.error=(...msg)=>errors.push(msg.join(' '))
    window.onerror=msg=>errors.push(msg)
    const el=id=>document.getElementById(id),sel=a=>document.querySelector('[data-action='+a+']')
    const tap=a=>sel(a).click()
    const fire=(code,on)=>document.body.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code,bubbles:true}))
    function press(k){fire(k,true);fire(k,false)}
    function check(ok,label){if(!ok)throw Error(label+' '+document.body.innerText)}
    let i=0,stage=0,tick=0,action=0,keys=[]
    function step(){
      const {actions}=drives[i]
      if(actions[action]?.[0]===tick*12){
        const [,a,b,c]=actions[action++]
        const next=[a<0,a>0,b>0,b<0,c]
        ;['KeyA','KeyD','KeyW','KeyS','Space'].forEach((k,j)=>{if(!!keys[j]!==next[j])fire(k,next[j])})
        keys=next
      }
      window.frame()
      tick++
    }
    window.verifyGP=()=>{
     try{
      if(errors.length)return 'ERROR '+errors[0]
      if(!el('loading').hidden)return ''
      const mode=document.body.dataset.mode
      if(!el('modal').hidden&&el('heading').innerText==='已暂停'){
       tap('close')
       // Losing focus intentionally releases the game's keys. Reapply the
       // still-held directions from the fixture when the host resumes.
       if(mode==='fly')keys.slice(0,5).forEach((on,j)=>{if(on)fire(['KeyA','KeyD','KeyW','KeyS','Space'][j],true)})
      }
      const {id,time,name,finish}=drives[i]
      switch(stage){
       case 0:
        check(el('sportTitle').innerText==='F1 赛车','entry')
        document.querySelectorAll('.site')[i].click()
        tap('start');stage++;return ''
       case 1:
        check(mode==='ready'&&el('place').textContent===name,'ready')
        press('Space');stage++;tick=0;action=0;keys=[];return ''
       case 2:
        for(let n=0;n<8;n++){
          step()
          if(sel('replay')&&!el('modal').hidden){
           check(document.querySelector('.total strong').textContent===time,'finish '+time)
           check(document.querySelector('.total em').textContent==='S','grade')
           for(const a of document.getAnimations())if(a.animationName==='slide')a.finish()
           stage++;return 'result-'+id
          }
          check(tick<2450,'timeout')
          if(Math.abs(+parseFloat(el('gpClock').textContent)-Math.max(0,tick/10-2.5))>.02)throw Error('test clock drift '+tick+' / '+parseFloat(el('gpClock').textContent))
          if(tick===22){
           window.dispatchEvent(new Event('blur'))
           check(el('heading').textContent==='已暂停','focus loss')
           return ''
          }
          if(tick===54)return 'race-'+id
          if(tick===61){press('KeyC');press('KeyC');return ''}
          if(tick===65)return 'pass-'+id
          if(tick===76){press('KeyC');press('KeyC')}
          if(tick===84)return 'cockpit-'+id
          if(tick===96){press('KeyC');press('KeyC')}
        }
        return ''
       case 3:
        tap('replay');window.frame()
        check(document.body.dataset.mode==='replay','instant replay')
        tap('endReplay');tap('home');tap('history');tap('historyReplay');stage++;return ''
       case 4:
        check(mode==='replay','history replay')
        const range=el('scrub')
        range.value=range.max;range.dispatchEvent(new Event('input'));window.frame()
        check(el('gpMeters').textContent==='剩余　0 m'&&el('gpClock').textContent===time+' s'&&el('gpRank').textContent==='P1','seek')
        tap('endReplay');tap('close')
        stage=0
        if(++i===drives.length)return 'DONE'
      }
      return ''
     }catch(e){return 'ERROR '+e.message}
    }
    void 0
    """
    host.game.evaluateJavaScript(script){_,error in
        if let error {print(error);exit(1)}
        func next(){
            host.game.evaluateJavaScript("window.verifyGP()"){value,error in
                guard let name=value as? String else{print(String(describing:error));exit(1)}
                if name.isEmpty {DispatchQueue.main.asyncAfter(deadline:.now()+0.01){next()};return}
                print(name);fflush(stdout)
                if name.hasPrefix("ERROR"){exit(1)}
                if name=="DONE"{exit(0)}
                let path=URL(fileURLWithPath:FileManager.default.currentDirectoryPath+"/production/f1/native-"+name+".jpg")
                let options=WKSnapshotConfiguration()
                options.snapshotWidth=1280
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
