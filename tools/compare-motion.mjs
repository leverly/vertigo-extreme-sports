// Encode the paired 30 Hz rendered sequences directly. No temporal filtering,
// retiming or sound. Titles are confined to the strip below the action.
import {mkdir,readFile,writeFile} from 'node:fs/promises'
import {execFileSync} from 'node:child_process'
import {deepStrictEqual} from 'node:assert'
const root='.build/kinetics',out='qa/motion'
const names=['高空蹦极','翼装飞行','直升机跳伞','高空走钢丝','城市跑酷','越野摩托车','单板滑雪','F1 赛车','巨浪冲浪','海洋皮划艇','花式摩托艇']
const cues=['绳索绷紧与回弹','穿环与侧倾','离机翻滚','横风与调杆','翻越和落地','飞坡与避震','起跳和转体','加速与逼近','浪壁转向','划桨与涌浪','起跳与入水']
const report=JSON.parse(await readFile(root+'/before/report.json'))
await mkdir(out,{recursive:true})
const list=[],manifest=[]
const ff=(...args)=>execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-y',...args],{stdio:'inherit'})
for(const row of report.results.filter(r=>!r.i)){
 const {id,name}=row,number=list.length,files=['before','after'].map(s=>root+'/'+s+'/clip/'+id)
 const [before,after]=await Promise.all(files.map(f=>readFile(f+'/input.json','utf8').then(JSON.parse)))
 deepStrictEqual(after,before,id+' input mismatch')
 deepStrictEqual(before.length,120)
 const text=(x,str,color='white',size=25)=>"drawtext=fontfile='/System/Library/Fonts/STHeiti Medium.ttc':fontsize="+size+':fontcolor='+color+':x='+x+':y=625:text='+str
 const filter=['[0:v][1:v]hstack=inputs=2','pad=1920:680:0:0:color=0x091321','drawbox=x=959:y=0:w=2:h=600:color=0x091321:t=fill',
  text(31,'调整前','0xd1d7e0'),text(991,'调整后','0x81ffe1'),
  text(208,String(number+1).padStart(2,'0')+'  /  '+names[number]+'    '+name),
  text(1168,cues[number]),text(1668,'1.0×   /   30 FPS','0xa8b9ca',22),
  'scale=1920:680:out_range=tv:out_color_matrix=bt709','format=yuv420p[v]'].join(',')
 ff(...files.flatMap(f=>['-threads','1','-framerate','30','-i',f+'/%03d.jpg']),'-filter_complex_threads','2','-filter_complex',filter,'-map','[v]','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-threads','4','-c:v','libx264','-preset','veryfast','-crf','20','-maxrate','9800k','-bufsize','14M',root+'/'+id+'.mp4')
 list.push("file '"+id+".mp4'")
 manifest.push({id,sport:names[number],name,cue:cues[number],second:number*4,startTick:before[0][0],samples:120})
 console.log(id)
}
await writeFile(root+'/cuts.txt',list.join('\n')+'\n')
ff('-f','concat','-safe','0','-i',root+'/cuts.txt','-c','copy','-movflags','+faststart',out+'/实机动作对照.mp4')
await writeFile(out+'/chapters.json',JSON.stringify(manifest,null,2)+'\n')

ff('-i',out+'/实机动作对照.mp4','-frames:v','1','-q:v','2',out+'/封面.jpg')
