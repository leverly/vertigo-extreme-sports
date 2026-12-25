import AppKit
import WebKit

// Background smoke host. Isolated bundle defaults, shipping HTML and scripts.
// Advance the display clock for reproducible seek / takeover / restore checks.
let flightClock = WKUserScript(source: """
 window.problems=[]
 console.error=(...e)=>problems.push(e.join(' '))
 window.addEventListener('error',e=>problems.push(String(e.message)))
 window.addEventListener('unhandledrejection',e=>problems.push(String(e.reason)))
 let pending=[],now=0
 window.requestAnimationFrame=f=>pending.push(f)
 window.frame=()=>{
  const batch=pending; pending=[]; now+=1000/60
  for(const f of batch)f(now)
 }
 """,injectionTime:.atDocumentStart,forMainFrameOnly:true)

func verify(_ host:GameApp){
    let script = """
    const el=id=>document.getElementById(id)
    const button=(action,scope=document)=>scope.querySelector('[data-action="'+action+'"]')
    function tap(action,scope){button(action,scope).click()}
    const mode=()=>document.body.dataset.mode
    function check(test,why){if(!test)throw Error(why+' '+problems.join(' ').slice(0,200))}
    const key=(code,down)=>document.body.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code,bubbles:true}))
    const press=code=>{key(code,true);key(code,false)}
    async function ready(want){
      for(let i=0;i<350;i++){
       if(problems.length)throw Error(problems.join(' ').slice(0,700))
       if(el('loading').hidden&&mode()===want)return
       await new Promise(ok=>setTimeout(ok,40))
      }
      throw Error(want+' timed out, got '+mode()+' '+el('sheet').innerText.slice(0,160))
    }
    const ticks=n=>{for(let i=0;i<n;i++)frame()}
    const id=+discipline,idx=+course
    document.querySelector('.sports [data-id="'+id+'"]').click()
    document.querySelectorAll('.site')[idx].click()
    const title=el('place').innerText
    const img=document.querySelector('body.park #cityCovers img.shown, body:not(.park) #backdrop img.shown')
    await img.decode()
    check(img.naturalWidth===1672&&img.naturalHeight===941&&img.src.endsWith('/'+img.dataset.src)&&img.dataset.src.endsWith('.png'),'cover mismatch '+img.src)
    tap('tryout')
    await ready('replay');ticks(2)
    const slider=el('scrub')
    const seek=v=>{slider.value=v;slider.dispatchEvent(new Event('input'));ticks(1)}
    const t=[2,3,3,3,5,11,5,6,0,6,7,8][id]
    seek(t+1);seek(t)
    check(el('place').innerText===title,'wrong site')
    for(let i=0;i<3;i++){press('KeyC');ticks(1)}
    const gl=el('world').getContext('webgl2')
    check(gl&&!gl.isContextLost()&&gl.getError()===gl.NO_ERROR,'WebGL')
    tap('practice',el('moments'));press('Enter');await ready('fly')
    key('KeyD',true);ticks(8);key('KeyD',false);ticks(2)
    if(el('modal').hidden)press('Escape')
    tap('restore',el('sheet'));await ready('replay')
    ticks(1)
    check(Math.abs(+slider.value-t)<.03,'restore time '+slider.value)
    tap('endReplay',el('replay'));await ready('home')
    check(!problems.length,'reported error')
    return title+' OK'
    """
    let sports=[0,1,2,11,3,4,5,6,7,10,9]
    func run(_ i:Int){
        if i>=sports.count*3 {print("33/33");exit(0)}
        let id=sports[i/3],index=i%3
        host.game.callAsyncJavaScript(script,arguments:["discipline":id,"course":index],in:nil,in:.page){r in
            switch r {
            case .failure(let error):print(id,index,error);exit(1)
            case .success(let message):
                print(id,index,message);fflush(stdout);run(i+1)
            }
        }
    }
    run(0)
    DispatchQueue.main.asyncAfter(deadline:.now()+480){exit(2)}
}
