// Reproduce the same inputs and camera positions in the real scenes, independently of frame rate.
// No renderer instrumentation is bundled with the game.
import {build} from 'esbuild'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {mkdir} from 'node:fs/promises'
import {chromium} from 'playwright'
import sharp from 'sharp'
// Capture a baseline with --before prior to editing the rig.
const before=process.argv.includes('--before'),quick=process.argv.includes('--quick')
const dir=quick?'.build/characters/quick':before?'.build/characters/before':'production/characters'
await mkdir(dir,{recursive:true})
const harness=await build({bundle:true,format:'iife',write:false,stdin:{resolveDir:process.cwd(),contents:`
import {World} from './src/world.js'
import {drop,zones,descend} from './src/skydive/drop.js'
import {fly,routes,flyStep} from './src/flight.js'
import {jump,sites,advance} from './src/physics.js'
import {streets,run,runStep,current} from './src/parkour/run.js'
const world=new World(document.querySelector('canvas'))
let mode,site
window.sample=async function(k,t,cam=0,orbit=0,style=0,motion=true){
 const scenes=[zones[0],routes[0],sites[0],streets[0]]
 if(mode!==k){mode=k;site=scenes[k];await world.load(site,{quality:1})}
 const s=[drop,fly,jump,run][k](site,k===2?.77:0)
 for(let i=0;i<Math.round(120*t)&&!s.end;i++){
   if(k===0)descend(s,style===2?1:0,style===3?-1:0,s.n===480||s.n===2100&&style===1?2:s.y<=265&&!s.opened||s.y<4.5&&!s.brake?1:0)
   if(k===1)flyStep(s,t>6&&s.n>120*t-60&&style===2?1:0,0,s.y<87)
   if(k===2)advance(s,0,style===1&&s.t>.26&&s.t<1.5)
   if(k===3){
     const o=current(s),d=o?o.d-s.d:Infinity
     runStep(s,o?.side||0,o?.kind==='slide'&&d<=3,s.move==='run'&&d>0&&d<(o?.kind==='vault'?3:2.1)&&!!(o?.hole||o?.kind==='vault'),true)
   }
 }
 world.draw(s,cam,s.t||1.3,0,motion,orbit)
 return {src:world.renderer.domElement.toDataURL('image/jpeg',.96).split(',')[1],details:[s.move,s.opening,s.n]}
}
`}})
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--allow-file-access-from-files']})
const errors=[]
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}})
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 await page.goto(pathToFileURL(resolve('public/style.css')).href)
 await page.setContent('<canvas></canvas>')
 await page.addScriptTag({content:harness.outputFiles[0].text})
 const frames={
   ready:[0,0],side:[0,0,0,-.87],exit:[0,.54],leap:[0,1.18],fall:[0,3.3],roll:[0,4.47],back:[0,4.71],profile:[0,8,2],dive:[0,11,0,0,2],
   deploy1:[0,18.94],deploy2:[0,19.12],deploy3:[0,19.35],deploy4:[0,19.56],deploy5:[0,19.94],deploy6:[0,20.3],glide:[0,26.4],bank:[0,24,2,0,2],brake:[0,49],orbit:[0,22,2],low:[0,2.15,0,0,0,false],pov:[0,3,1],
   wings:[1,0],wingturn:[1,9,0,0,2],wingSide:[1,9,2],wingOpen:[1,28.6],wingLanding:[1,35],ledge:[2,0],stretch:[2,2.25],tuck:[2,1.42,0,0,1],hang:[2,4.6],
   run:[3,0],sprint:[3,1.1],pass:[3,2.55],slide:[3,5.05],sideRun:[3,1.1,2],runAngle:[3,.01,2,1]
 }
 const parts=[]
 for(const [name,args] of Object.entries(frames)){
   if(quick&&!['ready','fall','deploy3','glide','wings','ledge','run','sideRun'].includes(name))continue
   const {src,details}=await page.evaluate(a=>window.sample(...a),args)
   if(errors.length)throw Error(errors.join('\n'))
   const img=sharp(Buffer.from(src,'base64'))
   await img.clone().jpeg({quality:94}).toFile(dir+'/'+name+'.jpg')
   const index=parts.length,zoom=args[0]===3?.89:args[0]===1||name==='glide'||name==='brake'||name==='orbit'?1.12:.75
   const w=Math.round(1280*zoom),h=Math.round(800*zoom)
   const top=Math.round(h*(args[0]===1?.68:args[0]===3?.63:name==='glide'||name==='brake'||name==='orbit'?.68:.51)-190)
   const left=Math.floor(w*(args[0]===3&&args[2]===2?.41:.5))-194
   const input=await img.resize(w,h).extract({left,top:Math.min(h-380,top),width:388,height:380}).toBuffer()
   parts.push({input,left:index%4*390,top:Math.floor(index/4)*382})
   console.log(name,...details)
 }
 for(let row=0;row*12<parts.length;row++){
   const set=parts.slice(row*12,row*12+12).map(q=>({...q,top:q.top-row*1146}))
   await sharp({create:{width:1560,height:Math.ceil(set.length/4)*382,channels:3,background:'#101418'}}).composite(set).jpeg({quality:94}).toFile(dir+'/sheet'+row+'.jpg')
 }
}finally{await browser.close()}
