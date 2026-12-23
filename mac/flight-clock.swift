// Used only in the disposable test bundle. No hooks are compiled into the game.
import AppKit
import WebKit
// Supply frames in controlled 100 ms intervals for tests on a sleeping display.
let flightClock: WKUserScript = {
        let scheduler = """
        (() => {
          let fs = [],now=0
          window.requestAnimationFrame = f => fs.push(f)
          window.frame = () => {
            now+=100
            const active = fs
            fs = []
            for(const f of active)f(now)
          }
        })()
        """
        return WKUserScript(source:scheduler,injectionTime:.atDocumentStart,forMainFrameOnly:true)
}()

func verify(_ host: GameApp) {
    let script = """
    function log(s){if(!document.body.dataset.check?.startsWith('ERROR'))document.body.dataset.check=s}
    console.error=(...args)=>log('ERROR '+args.join(' '))
    window.addEventListener('error',e=>log('ERROR '+e.message));
    const fire=(k,type='keydown')=>document.body.dispatchEvent(new KeyboardEvent(type,{code:k,bubbles:true}));
    const tap=id=>document.querySelector('[data-action='+id+']').click()

    let task=0
    window.checkFlight=()=>{
     try{
     if(document.body.dataset.check?.startsWith('ERROR'))return document.body.dataset.check
     const el=id=>document.getElementById(id)
     if(!el('loading').hidden)return ''
     const mode=document.body.dataset.mode
     const clock=Number(el('time').textContent)
     const sel=key=>document.querySelector('[data-action='+key+']')
     const choose=n=>document.querySelector('.site[data-id="'+n+'"]').click()
     const press=k=>{fire(k);fire(k,'keyup')}
     const shots=name=>{task++;for(const a of document.getAnimations()){if(a.animationName==='slide')a.finish()}return name}
     const frame=(n=1)=>{for(let i=0;i<n;i++)window.frame()}
     const check=(condition,note)=>{if(!condition)throw Error(note+' '+document.body.innerText)}
     if(!el('modal').hidden&&el('heading').innerText==='已暂停')tap('close')
     switch(task){
       case 0:choose(0);check(el('sportTitle').innerText==='翼装飞行','wrong sport');return shots('home')
       case 1:tap('start');return shots('')
       case 2:check(mode==='ready','start');frame();return shots('ready')
       case 3:press('Space');frame(8);return shots('glide')
       case 4:frame(5);press('Escape');frame(3);check(el('heading').innerText==='已暂停','pause');press('Escape');frame(2);return shots('second')
       case 5:press('KeyC');frame(2);return shots('pov')
       case 6:press('KeyC');frame(8);return shots('orbit')
       case 7:press('KeyC');frame(8);return shots('')
       case 8:if(clock<4){frame();return ''}fire('KeyD');frame(2);fire('KeyD','keyup');return shots('')
       case 9:if(clock<12){frame(5);return ''}fire('KeyA');frame(11);fire('KeyA','keyup');return shots('bank')
       case 10:if(Number(el('altitude').textContent)>100){frame(3);return ''}frame(4);return shots('deploy')
       case 11:press('Space');frame(4);return shots('')
       case 12:if(el('phase').textContent!=='定点着陆'){frame(4);return ''}frame(3);return shots('canopy')
       case 13:if(Number(el('altitude').textContent)>29){frame(4);return ''}return shots('landing')
       case 14:if(!sel('replay')){frame(4);return ''}check(el('heading').textContent.includes('定点着陆'),'landing');return shots('results '+el('heading').textContent+' '+document.querySelector('.total').innerText)
       case 15:el('profile').click();frame(8);check(document.body.dataset.mode==='replay','instant replay');return shots('replay '+el('clock').textContent)
       case 16:tap('endReplay');tap('home');tap('history');tap('historyReplay');return shots('')
       case 17:check(mode==='replay','history replay');frame(6);tap('endReplay');tap('close');choose(1);tap('start');return shots('')
       case 18:check(mode==='ready','fjord');frame();return shots('route1')
       case 19:tap('back');choose(2);tap('start');return shots('')
       case 20:check(mode==='ready','mesa');frame();return shots('route2')
       case 21:tap('back');press('Digit1');choose(0);tap('start');return shots('')
       case 22:check(mode==='ready','bungee');frame();return shots('bungee')
       case 23:fire('Space');frame(9);fire('Space','keyup');frame(5);check(document.body.dataset.mode==='fly','bungee launch');return 'DONE'
     }
     return ''
     }catch(e){return 'ERROR '+e.message}
    }
    void 0
    """
    host.game.evaluateJavaScript(script){ _,err in
        if let err=err{print(err);exit(1)}
        func next(){
            host.game.evaluateJavaScript("window.checkFlight()"){ value,error in
                if let err=error{print(err);exit(1)}
                guard let v=value as? String else{exit(1)}
                if !v.isEmpty{print(v);fflush(stdout)}
                if v.hasPrefix("ERROR"){exit(1)}
                if v=="DONE"{exit(0)}
                if v.isEmpty{DispatchQueue.main.asyncAfter(deadline:.now()+0.035){next()};return}
                let dest=URL(fileURLWithPath:FileManager.default.currentDirectoryPath+"/production/flight/"+String(v.prefix(while:{$0 != " "}))+".jpg")
                let options=WKSnapshotConfiguration()
                options.snapshotWidth=680
                DispatchQueue.main.asyncAfter(deadline:.now()+0.32){host.game.takeSnapshot(with:options){image,_ in
                    guard let tiff=image?.tiffRepresentation,let data=NSBitmapImageRep(data:tiff)?.representation(using:.jpeg,properties:[.compressionFactor:0.9]) else{exit(1)}
                    try? data.write(to:dest)
                    next()
                }}
            }
        }
        next()
    }
    DispatchQueue.main.asyncAfter(deadline:.now()+160){exit(2)}
}
