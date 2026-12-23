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
     setInterval(()=>{
       const resume=document.querySelector('#sheet [data-action=close].primary')
       if(resume?.innerText==='继续'&&!document.getElementById('modal').hidden)resume.click()
     },250)
     fire('Digit1')
     document.querySelector('.site[data-id="0"]').click()
     await wait(730)
     log('hero '+document.querySelector('img').naturalWidth+' / '+document.getElementById('address').innerText)
     await wait(950)
     tap('start')
     for(let i=0;i<120&&document.body.dataset.mode!=='ready';i++)await wait(100)
     if(document.body.dataset.mode!=='ready'){log('ERROR loading '+document.getElementById('sheet').innerText);return}
     log('ready')
     await wait(900)
     fire('Space')
     await wait(965)
     fire('Space','keyup')
     await wait(550)
     fire('Space')
     await wait(1090)
     fire('Space','keyup')
     let count=0,start=performance.now()
     function countFrame(){count++;if(document.body.dataset.mode==='fly'&&document.getElementById('modal').hidden)requestAnimationFrame(countFrame)}
     requestAnimationFrame(countFrame)
     await wait(1800)
     log('air '+document.getElementById('speed').textContent+' km/h / '+Math.round(1000*count/(performance.now()-start))+' fps')
     await wait(3200)
     log('pull '+document.getElementById('altitude').textContent+' m')
     await wait(1000)
     fire('KeyC')
     await wait(1000)
     fire('KeyC')
     await wait(1300)
     fire('Escape')
     await wait(500)
     if(!document.getElementById('modal').hidden)fire('Escape')
     for(let i=0;i<200&&!document.querySelector('[data-action=replay]');i++)await wait(100)
     if(!document.querySelector('[data-action=replay]')){log('ERROR '+document.body.innerText);return}
     log('score '+document.querySelector('.total').innerText)
     await wait(1100)
     document.getElementById('profile').click()
     await wait(500)
     if(parseFloat(document.getElementById('clock').textContent)<6){log('ERROR chart');return}
     log('seek '+document.getElementById('clock').textContent)
     await wait(1400)
     tap('endReplay')
     await wait(400)
     tap('replay')
     await wait(700)
     tap('endReplay')
     tap('home')
     tap('history')
     tap('historyReplay')
     await wait(1600)
     log('saved '+document.body.dataset.mode)
     tap('endReplay')
     tap('close')
     tap('guide')
     await wait(650)
     tap('close')
     tap('settings')
     await wait(700)
     tap('close')
     for(const id of [1,2]){
       document.querySelector('.site[data-id="'+id+'"]').click()
       await wait(600)
       tap('start')
       await wait(2200)
       if(document.body.dataset.mode!=='ready'){log('ERROR site '+id);return}
       log('site'+id)
       await wait(1200)
       tap('back')
     }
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
           let dest=URL(fileURLWithPath:FileManager.default.currentDirectoryPath+"/production/evidence/mac-"+String(v.prefix(while:{$0 != " "}))+".jpg")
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
    DispatchQueue.main.asyncAfter(deadline:.now()+74){exit(2)}
}
