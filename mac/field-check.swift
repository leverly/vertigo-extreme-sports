import AppKit
import WebKit

// Called only by the disposable test bundle. No hooks in the game library.
func verify(_ host:GameApp) {
    let js = """
    const all = sel=>[...document.querySelectorAll(sel)]
    const checks=[]
    for(const sport of all('.sports button')){
      sport.click()
      for (const site of all('#sites button')){
        site.click()
        const key=sport.dataset.id+'-'+site.dataset.id
        const el=document.querySelector('body.park #cityCovers .shown,body:not(.park) #backdrop .shown')
        await el.decode()
        if(el.naturalWidth!==1672||el.naturalHeight!==941||
          !el.src.endsWith('/'+el.dataset.src)||!el.dataset.src.endsWith('.png')||
          !site.getAttribute('style').includes(el.dataset.src))throw Error([key,el.src.slice(0,110),el.naturalWidth,el.naturalHeight,site.getAttribute('style').slice(0,140),site.style.getPropertyValue('--pic').slice(0,100)].join('|'))
        checks.push(key)
      }
    }
    if(new Set(checks).size!==33)throw Error('Venue count '+checks.length)
    return checks.join(' ')
    """
    host.game.callAsyncJavaScript(js,arguments:[:],in:nil,in:.page){ result in
        switch result{
        case .failure(let err):print(err);exit(1)
        case .success(let keys):print(keys);exit(0)
        }
    }
    DispatchQueue.main.asyncAfter(deadline:.now()+60){exit(2)}
}
