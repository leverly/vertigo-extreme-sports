// Encode WebKit renders in game time. Input frames are native 960x600
// canvas samples, with no audio, interpolation or retiming.
import {readFile,mkdir,readdir} from 'node:fs/promises'
import {execFileSync} from 'node:child_process'

const {anim}=JSON.parse(await readFile('design/assets.json','utf8'))
const output='production/motion'
await mkdir(output,{recursive:true})
async function encode(name,ids,compare=false){
 const args=['-hide_banner','-loglevel','error','-y','-filter_complex_threads','4']
 const filters=[]
 let index=0
 for(const side of compare?['before','after']:['after']){
  let inputs=''
  for(const id of ids){
   const dir='.build/motion/'+side+'/'+id
   const count=Math.round(anim.cases.find(c=>c.id===id).duration*anim.captureHz)
   const frames=new Set(await readdir(dir))
   for(let i=0;i<count;i++){
    if(!frames.has(String(i).padStart(4,'0')+'.jpg'))throw Error('Missing frame '+dir+' '+i)
   }
   args.push('-threads','1','-framerate',String(anim.captureHz),'-i',dir+'/%04d.jpg')
   inputs+='['+(index++)+':v]'
  }
  filters.push(inputs+'concat=n='+ids.length+':v=1:a=0['+side+']')
 }
 const label=(x,text)=>"drawtext=fontfile='/System/Library/Fonts/STHeiti Medium.ttc':fontsize=25:fontcolor=white:box=1:boxcolor=0x111725@0.76:boxborderw=10:x="+x+":y=27:text='"+text+"'"
 const stack=compare?'[before][after]hstack=inputs=2,'+label(28,'调整前')+','+label(anim.viewport[0]+28,'调整后')+',':'[after]'
 const width=compare?1536:anim.viewport[0]
 filters.push(stack+'scale='+width+':-2:out_range=tv:out_color_matrix=bt709,format=yuv420p[v]')
 args.push('-filter_complex',filters.join(';'),'-map','[v]','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',
  '-c:v','libx264','-preset','fast','-crf',compare?'23':'21','-maxrate',compare?'8500k':'6500k',
  '-bufsize','12M','-movflags','+faststart',output+'/'+name+'.mp4')
 execFileSync('ffmpeg',args,{stdio:'inherit'})
 console.log(name)
}
if(!process.argv.includes('--compare-only'))await encode('松湖林道骑行',['moto','gate','bend'])
await encode('五项动作对比',['moto','run','jump','wings','wingOpen','free','canopy','bungee','pull'],true)
