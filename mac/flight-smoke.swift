// Used only in the disposable test bundle. No hooks are compiled into the game.
import AppKit
import WebKit
func verify(_ host: GameApp) {
    let script = """
    function log(s){if(!document.body.dataset.check?.startsWith('ERROR'))document.body.dataset.check=s}
    console.error=(...args)=>log('ERROR '+args.join(' '))
    window.addEventListener('error',e=>log('ERROR '+e.message));
    const fire=(k,type='keydown')=>document.body.dispatchEvent(new KeyboardEvent(type,{code:k,bubbles:true}));
    const tap=id=>document.querySelector('[data-action='+id+']').click()
    const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms))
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
     press('Digit2');choose(0)
     await wait(850)
     log('home')
     await wait(1100)
     tap('start');await ready()
     log('ready')
     await wait(1300)
     press('Space')
     const start=performance.now()
     let count=0
     function step(){count++;if(performance.now()-start<5000)requestAnimationFrame(step)}
     requestAnimationFrame(step)
     await wait(1400)
     log('glide')
     await wait(2400)
     fire('KeyD')
     await wait(180)
     fire('KeyD','keyup')
     await wait(1300)
     log('second '+Math.round(count/5)+'fps')
     await wait(1400)
     press('KeyC')
     log('pov')
     await wait(1460)
     press('KeyC')
     log('orbit')
     await wait(1880)
     press('KeyC')
     fire('KeyA')
     await wait(1120)
     fire('KeyA','keyup')
     await until(()=>Number(el('altitude').textContent)<98,'open')
     log('deploy')
     await wait(760)
     press('Space')
     await wait(2600)
     log('canopy')
     await until(()=>document.querySelector('[data-action=replay]'),'report')
     log('results '+el('heading').textContent+' '+document.querySelector('.total').innerText)
     await wait(1150)
     el('profile').click()
     await wait(400)
     if(document.body.dataset.mode!=='replay')throw Error('Replay did not start')
     log('replay '+el('clock').textContent)
     await wait(900)
     tap('endReplay');tap('home');tap('history')
     await wait(700)
     tap('historyReplay')
     await wait(950)
     if(document.body.dataset.mode!=='replay')throw Error('Saved replay failed')
     tap('endReplay');tap('close')
     for(const i of [1,2]){
       choose(i);await wait(720);tap('start');await ready()
       log('route'+i);await wait(1360);tap('back')
     }
     press('Digit1');choose(0);tap('start');await ready()
     log('bungee')
     await wait(910)
     fire('Space');await wait(920);fire('Space','keyup')
     await wait(1120)
     if(document.body.dataset.mode!=='fly')throw Error('Bungee failed')
     log('DONE')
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
           if v=="DONE"{exit(0)}
           let dest=URL(fileURLWithPath:FileManager.default.currentDirectoryPath+"/production/flight/"+String(v.prefix(while:{$0 != " "}))+".jpg")
           let options=WKSnapshotConfiguration()
           options.snapshotWidth=680
           DispatchQueue.main.asyncAfter(deadline:.now()+0.22){host.game.takeSnapshot(with:options){image,_ in
               guard let tiff=image?.tiffRepresentation,
                let data=NSBitmapImageRep(data:tiff)?.representation(using:.jpeg,properties:[.compressionFactor:0.9]) else{return}
               try? data.write(to:dest)
           }
           }
       }
    }
    DispatchQueue.main.asyncAfter(deadline:.now()+100){exit(2)}
}
