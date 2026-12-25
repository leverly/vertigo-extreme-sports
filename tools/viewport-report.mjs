// Compile locally observed frames, without a network or a live server.
import {readFile,writeFile} from 'node:fs/promises'
import sharp from 'sharp'
import assert from 'node:assert/strict'
const dir='.build/viewport/'
const json=async p=>JSON.parse(await readFile(p,'utf8'))
const [old,current,rows,stills]=await Promise.all([
 json(dir+'reference/results.json'),json(dir+'checked/results.json'),
 json('qa/viewport/sampling.json'),json('src/field-stills.json')
])
assert.equal(current.length,165)
assert.equal(current.filter(r=>r.dualInput).length,33)
assert.ok(current.every(r=>!r.small.length&&!r.covered.length&&!r.offscreen.length))
await writeFile('qa/viewport/reference.json',JSON.stringify(old,null,1)+'\n')
const media=async path=>'data:image/webp;base64,'+(await sharp(path).resize({width:950,withoutEnlargement:true}).webp({quality:85}).toBuffer()).toString('base64')
const rawPaths=Object.fromEntries(Object.entries(stills).map(([k,v])=>[v,k]))
for(const row of rows){
 const key=row.key,path='captures/'+key+'.webp'
 row.pairs={}
 row.pairs.art=[await media('public/'+rawPaths[path]),await media('public/'+path)]
 for(const size of ['390x844','667x375','1280x800']){
  const name=key+'-'+size+'-0'
  const a=old.find(r=>r.name===name),b=current.find(r=>r.name===name)
  assert.equal(a.t,b.t,name)
  row.time=b.t
  row.pairs[size]=await Promise.all(['reference','checked'].map(p=>media(dir+p+'/'+name+'.jpg')))
 }
}
const intro=await readFile('tools/viewport-view.html','utf8')
await writeFile('qa/极境-实机画面与操控对照.html',intro.replace('/*EVIDENCE*/',()=>JSON.stringify(rows)))
await writeFile('qa/viewport/screens.json',JSON.stringify(current,null,1)+'\n')
