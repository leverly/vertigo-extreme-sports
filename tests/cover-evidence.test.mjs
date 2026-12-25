import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFile} from 'node:fs/promises'
import sharp from 'sharp'
import stills from '../src/field-stills.json' with {type:'json'}
import trials from '../src/tryouts.json' with {type:'json'}
import {coverURL} from '../src/images.js'

test('every venue has distinct cover artwork and a matching playable clip',async()=>{
 const expected=Object.keys(trials)
 assert.equal(expected.length,33)
 const groups=new Set(expected.map(k=>k.split('-')[0]))
 assert.equal(groups.size,11)
 assert.deepEqual(new Set(Object.values(stills)),new Set(expected.map(k=>'captures/'+k+'.webp')))
 assert.equal(Object.keys(stills).length,33)
 const digests=new Set()
 for(const [source,file] of Object.entries(stills)){
  assert.equal(coverURL(source),source)
  const artwork=await readFile(new URL('../public/'+source,import.meta.url))
  const art=await sharp(artwork).metadata()
  assert.deepEqual([art.format,art.width,art.height],['png',1672,941],source)
  digests.add(createHash('sha256').update(artwork).digest('hex'))
  const k=file.slice('captures/'.length,-5)
  const venue=trials[k]
  assert.ok(venue.actions.length&&venue.stop>0)
  const filename=({'0-0':'hero','3-0':'rooftop'})[k]??venue.route
  assert.equal(source.split('/').at(-1),filename+'.png',k)
  const data=await readFile(new URL('../public/'+file,import.meta.url))
  const pic=sharp(data)
  const {format,width,height}=await pic.metadata()
  assert.deepEqual([format,width,height],['webp',1440,900],k)
  const pixels=await pic.resize(112,70).removeAlpha().greyscale().raw().toBuffer()
  assert.ok(Math.max(...pixels)-Math.min(...pixels)>60,'blank cover '+k)
  digests.add(createHash('sha256').update(pixels).digest('hex'))
 }
 assert.equal(digests.size,expected.length*2)
 assert.throws(()=>coverURL('media/missing.png'))
})
