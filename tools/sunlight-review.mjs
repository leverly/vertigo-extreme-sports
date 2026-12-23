// Capture identical poses through an isolated native WebKit bundle.
import {build} from 'esbuild'
import {writeFile,mkdir,cp} from 'node:fs/promises'
const base='./src'
const scenery=process.argv.includes('--scenery')
const root='.build/LightTest.app/Contents/Resources/Game'
await mkdir(root,{recursive:true})
for(const path of ['before','after'])await mkdir((scenery?'.build/scenery/':'production/lighting/')+path,{recursive:true})
await cp('./public',root,{recursive:true})
await writeFile(root+'/index.html','<body style="margin:0;background:#000"><canvas></canvas><script>window.onerror=(m,u,l,c,e)=>{window.fail=m+" line "+l+" "+e?.stack}</script><script src="review.js" defer></script></body>')
await build({define:{'process.argv':'[]'},bundle:true,format:'iife',target:'safari16',outfile:root+'/review.js',stdin:{resolveDir:process.cwd(),contents:`
import {World} from '${base}/world.js'
import {routes,fly,flyStep} from '${base}/flight.js'
import {sites,jump,advance} from '${base}/physics.js'
import {zones,drop,descend} from '${base}/skydive/drop.js'
import {streets,run,runStep} from '${base}/parkour/run.js'
import {controls} from './tools/fly-course.mjs'
import {inputs} from './tools/parkour-driver.mjs'
const errors=[]
console.error=(...msg)=>errors.push(msg.join(' '))
let world
const shots=[
 ['alps',0,0,0],['turn',0,0,15],['pov',0,0,1.5,1],['alpineSide',0,0,8,2],['canopy',0,0,34],['field',0,0,46],
 ['fjord',0,1,0],['sunpath',0,1,9],['passage',0,1,27],['fjordBank',0,1,19],['water',0,1,12,1],['mesa',0,2,0],['arch',0,2,17],['mesaTurn',0,2,27],
 ['bridge',1,0,0],['dive',1,0,2],['river',1,0,4.2],['falls',1,1,0],['red',1,2,0],
 ['craft',2,0,0],['sea',2,0,4],['alpine',2,1,1.6],['dune',2,2,2.5],
 ['port',3,0,1],['crane',3,1,1],['night',3,2,1],
 ['low',0,0,0,0,0],['high',0,0,0,0,2]]
if(${scenery})shots.push(
 ['torrent',1,1,2],['spray',1,1,3.4,1],['gorge',1,2,3.5],['azure',2,0,1.5],['reef',2,0,8,2],
 ['isle',2,0,15],['lake',2,1,5],['ice',2,1,6,2],['sands',2,2,5],['wind',2,2,7,2],
 ['marina',3,0,6],['freight',3,1,8],['neon',3,2,6],['tower',3,2,16,1],
 ['sunset',3,0,47],['works',3,1,43],['downtown',3,2,68],
 ['beach',2,0,26],['meadow',2,1,33],['oasis',2,2,40])
window.shots=shots.map(s=>s[0])
window.capture=async (i,bench,before)=>{
 const [name,k,loc,t,cam=0,q=1]=shots[i]
 world??=new World(document.querySelector('canvas'))
 // Compare with the same actor, time, geometry and camera. Only bypass
 // the lighting pass in the control group of this disposable bundle.
 if(before)world.lightScene=function(site){
   this.site=site
   this.lighting={update(){},reflect(){},dispose(){}}
 }
 const site=[routes,sites,zones,streets][k][loc]
 const loaded=performance.now()
 await world.load(site,{quality:q})
 const s=[fly,jump,drop,run][k](site,k===1?.77:0)
 let control
 while(s.n<Math.round(t*120)&&!s.end){
   if(k===0){if(s.n%18===0)control=controls(s);flyStep(s,...control)}
   if(k===1)advance(s,0,false)
   if(k===2)descend(s,0,0,0)
   if(k===3)runStep(s,...(${scenery}?inputs(s):[0,false,false,true]))
 }
 const draw=()=>world.draw(s,cam,s.t||1.3,0,true,0)
 draw()
 const r=world.renderer,gl=r.getContext()
 let elapsed=0
 if(bench){
   const sync=()=>gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4))
   for(let j=0;j<5;j++)draw()
   sync()
   const initial=s.t,start=performance.now()
   for(let j=0;j<60;j++){
     s.t+=1/60
     draw()
   }
   sync()
   elapsed=((performance.now()-start)/60).toFixed(1)
   s.t=initial;draw()
 }
 if(!before&&!world.scene.environment&&r.extensions.has('EXT_color_buffer_float'))errors.push('Missing reflection probe')
 if(!before&&q>0&&!r.shadowMap.enabled)errors.push('Missing shadow pass')
 const jpeg=r.domElement.toDataURL('image/jpeg',.965).split(',')[1]
 if(gl.getError()!==gl.NO_ERROR||gl.isContextLost())errors.push('GL error '+name)
 if(errors.length)throw Error(errors.join('\\n').slice(0,3500))
 let casters=0
 world.scene.traverse(o=>{if(o.isMesh&&o.castShadow)casters++})
 return {jpeg,detail:[q,!!world.scene.environment,casters,r.info.render.calls,r.info.memory.textures,Math.round(performance.now()-loaded),elapsed].join(' ')}
}
`}})
