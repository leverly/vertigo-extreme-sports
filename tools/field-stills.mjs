// Feed the home screen and the comparison viewer from the very same frames.
import {writeFile,readFile,mkdir} from 'node:fs/promises'
import sharp from 'sharp'
import {scenes} from './quality-scenes.mjs'
import clips from '../src/tryouts.json' with {type:'json'}
const byRoute=new Map(Object.entries(clips).map(([key,clip])=>[clip.route,key]))
export const frames=scenes.map(({path,sport,site})=>{
 const key=byRoute.get(site.id),id=Number(key.split('-')[0])
 return {key,id,sport,site:site.name,path,capture:'captures/'+key+'.webp'}
})
export const framePath=(key,before=false)=>'.build/parity/'+(before?'before':'after')+'/'+key+'/0000.jpg'
if(process.argv[1]?.endsWith('/field-stills.mjs')){
 await mkdir('public/captures',{recursive:true})
 await mkdir('qa/field',{recursive:true})
 for(const {key,path,capture} of frames){
  const input=await readFile(framePath(key)),file=sharp(input)
  const {width,height}=await file.metadata()
  if(width!==1440||height!==900)throw new Error('Unexpected size '+key)
  await file.webp({quality:91}).toFile('public/'+capture)
  console.log(key,path)
 }
 await writeFile('src/field-stills.json',JSON.stringify(Object.fromEntries(frames.map(f=>[f.path,f.capture])),null,2)+'\n')
}
