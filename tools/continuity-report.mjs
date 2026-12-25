// Rebuild only when both complete offline walkthroughs exist.
import {readFile,writeFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import sharp from 'sharp'
const root='.build/continuity/'
const get=async dir=>JSON.parse(await readFile(root+dir+'/report.json','utf8'))
const old=await get('before'),current=await get('after')
assert.equal(old.rows.length,33)
assert.equal(new Set(current.rows.map(r=>r.key)).size,33)
assert.deepEqual(current.rows,old.rows)
assert.ok(current.adaptive?.down[0]<current.adaptive?.up[0])
const hash=createHash('sha256').update(await readFile(process.argv[2]||'极境网页版.html')).digest('hex')
assert.equal(hash,current.sha256,'Recheck the release build before publishing comparisons')
const shots={}
for(const {key} of current.rows){
 shots[key]=[]
 for(const dir of ['before','after'])for(const suffix of ['-home','']){
  const img=await readFile(root+dir+'/'+key+suffix+'.webp')
  const {width,height}=await sharp(img).metadata()
  assert.equal(width,1440);assert.equal(height,900)
  shots[key].push('data:image/webp;base64,'+img.toString('base64'))
 }
 if(shots[key][0]===shots[key][2])console.log(key,'unchanged home')
 if(shots[key][1]===shots[key][3])console.log(key,'unchanged play')
}
const html=await readFile('tools/continuity-view.html','utf8')
await writeFile('qa/实机一致性验收.html',html.replace('/* EVIDENCE */',()=> 'const evidence='+JSON.stringify({...current,before:old.sha256,shots})))
