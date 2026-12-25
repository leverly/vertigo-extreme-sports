import AppKit
import WebKit

// Isolated defaults and deterministic display ticks, using the release bundle.
let flightClock = WKUserScript(source: """
 // Always start at seed zero, even if a previous smoke run has saved scores.
 Object.defineProperty(window,'vertigoData',{get:()=>'{"mute":true}',set:()=>{}})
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
    console.error=(...msg)=>errors.push(msg.join(' '))
    window.onerror=msg=>errors.push(msg)
    const el=id=>document.getElementById(id),sel=a=>document.querySelector('[data-action='+a+']')
    const tap=a=>sel(a).click()
    const fire=(code,on)=>document.body.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code,bubbles:true}))
    function press(k){fire(k,true);fire(k,false)}
    function check(ok,label){if(!ok)throw Error(label+' '+document.body.innerText)}
    let i=0,stage=0,tick=0,action=0,keys=[]
    const codes=['KeyA','KeyD','KeyW','KeyS']
    function step(){
      const {actions}=drives[i]
      if(actions[action]?.[0]===tick*12){
        const [,a,b]=actions[action++]
        const next=[a<0,a>0,b>0,b<0]
        codes.forEach((k,j)=>{if(!!keys[j]!==next[j])fire(k,next[j])})
        keys=next
      }
      window.frame()
      tick++
    }
    window.verifyWire=()=>{
     try{
      if(errors.length)return 'ERROR '+errors[0]
      if(!el('loading').hidden)return ''
      const mode=document.body.dataset.mode
      if(!el('modal').hidden&&el('heading').innerText==='已暂停'){
       tap('close')
       if(mode==='fly')keys.forEach((on,j)=>{if(on)fire(codes[j],true)})
      }
      const {id,points,name,length,time}=drives[i]
      switch(stage){
       case 0:
        check(el('sportTitle').innerText==='高空走钢丝','entry')
        document.querySelectorAll('.site')[i].click()
        stage++
        return 'home-'+id
       case 1:
        if(!i){
         press('Digit1');check(el('sportTitle').innerText==='高空蹦极','switch out')
         press('KeyH');check(el('sportTitle').innerText==='高空走钢丝','switch in')
         tap('guide');check(el('heading').innerText==='走钢丝指南','guide');tap('close')
        }
        tap('start');stage++;return ''
       case 2:
        check(mode==='ready'&&el('place').textContent===name,'ready')
        stage++;return 'ready-'+id
       case 3:
        press('Space');stage++;tick=0;action=0;keys=[];return ''
       case 4:
        for(let n=0;n<8;n++){
          step()
          if(sel('replay')&&!el('modal').hidden){
           check(document.querySelector('.total strong').textContent===String(points),'finish '+points)
           check(document.querySelector('.total em').textContent==='S','grade')
           for(const a of document.getAnimations())if(a.animationName==='slide')a.finish()
           stage++;return 'result-'+id
          }
          check(tick<1350,'timeout')
          if(tick===22){
           window.dispatchEvent(new Event('blur'))
           check(el('heading').textContent==='已暂停','focus loss')
           return ''
          }
          if(tick===79)return 'walk-'+id
          if(tick===105)press('KeyC')
          if(tick===113)return 'pov-'+id
          if(tick===120)press('KeyC')
          if(tick===189)return 'orbit-'+id
          if(tick===195)press('KeyC')
        }
        return ''
       case 5:
        tap('replay');window.frame()
        check(document.body.dataset.mode==='replay','instant replay')
        tap('endReplay');tap('home');tap('history');tap('historyReplay');stage++;return ''
       case 6:
        check(mode==='replay','history replay')
        const range=el('scrub')
        range.value=range.max;range.dispatchEvent(new Event('input'));window.frame()
        check(+el('hwDistance').textContent===length&&Math.abs(range.max-time)<.001,'seek')
        tap('endReplay');tap('close')
        stage=0
        if(++i===drives.length){i--;stage=7}
        return ''
       case 7:
        tap('start');stage++;return ''
       case 8:
        press('Space');fire('KeyA',true);stage++;return ''
       case 9:
        window.frame()
        if(el('modal').hidden)return ''
        check(el('heading').textContent.includes('失去平衡'),'failure')
        tap('retry');stage++;return ''
       case 10:
        check(mode==='ready'&&+el('hwDistance').innerText===0,'retry')
        return 'DONE'
      }
      return ''
     }catch(e){return 'ERROR '+e.message}
    }
    void 0
    """
    host.game.evaluateJavaScript(script){_,error in
        if let error {print(error);exit(1)}
        func next(){
            host.game.evaluateJavaScript("window.verifyWire()"){value,error in
                guard let name=value as? String else{print(String(describing:error));exit(1)}
                if name.isEmpty {DispatchQueue.main.asyncAfter(deadline:.now()+0.01){next()};return}
                print(name);fflush(stdout)
                if name.hasPrefix("ERROR"){exit(1)}
                if name=="DONE"{exit(0)}
                let path=URL(fileURLWithPath:FileManager.default.currentDirectoryPath+"/production/highwire/"+name+".jpg")
                let options=WKSnapshotConfiguration()
                options.snapshotWidth=1280
                DispatchQueue.main.asyncAfter(deadline:.now()+0.68){host.game.takeSnapshot(with:options){image,_ in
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
