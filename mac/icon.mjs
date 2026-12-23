import sharp from 'sharp'
import {mkdir} from 'node:fs/promises'
const dir='.build/Vertigo.iconset'
await mkdir(dir,{recursive:true})
const svg=Buffer.from(`<svg width="1024" height="1024" viewBox="0 0 1024 1024">
<defs>
<linearGradient id="bg" x2="0" y2="1"><stop stop-color="#27333d"/><stop offset="1" stop-color="#060b10"/></linearGradient>
<linearGradient id="fg" x2="0.32" y2="1"><stop stop-color="#ff973a"/><stop offset="1" stop-color="#ff370e"/></linearGradient>
</defs>
<rect x="68" y="68" width="888" height="888" rx="202" fill="url(#bg)" stroke="#394553" stroke-width="4"/>
<path fill="url(#fg)" d="M152 292H311L436 569L690 292H856L446 750H353Z"/>
<path fill="#fff" d="M365 292H612L444 468Z"/>
</svg>`)
for(let w of [16,32,128,256,512])for(let scale of [1,2]){
 await sharp(svg).resize(w*scale).png().toFile(dir+'/icon_'+w+'x'+w+(scale===2?'@2x':'')+'.png')
}
// ICNS container for PNG representations on modern macOS.
import {readFile,writeFile} from 'node:fs/promises'
function chunk(type,content){
 const b=Buffer.alloc(8)
 b.write(type,0,'ascii');b.writeUInt32BE(8+content.length,4)
 return Buffer.concat([b,content])
}
const entries=[]
for(const [size,tags] of [[16,['icp4','ic11']],[32,['icp5','ic12']],[128,['ic07','ic13']],[256,['ic08','ic14']],[512,['ic09','ic10']]]){
 for(const [i,tag] of tags.entries()){
  entries.push(chunk(tag,await readFile(dir+'/icon_'+size+'x'+size+(i?'@2x':'')+'.png')))
 }
}
await writeFile('.build/Vertigo.icns',chunk('icns',Buffer.concat(entries)))
