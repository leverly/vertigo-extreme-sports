import {build} from 'esbuild'
import {cp,mkdir,copyFile,readFile,writeFile} from 'node:fs/promises'
await mkdir('dist',{recursive:true})
await cp('public','dist',{recursive:true})
await build({entryPoints:['src/app.js'],bundle:true,loader:{'.mp3':'dataurl'},format:'iife',target:'safari16',outfile:'dist/game.js',minify:true})
const fonts=['bebas-neue-latin-400-normal','inter-latin-900-italic','inter-latin-700-normal']
for(const name of fonts)await copyFile('node_modules/@fontsource/'+name.split('-latin')[0]+'/files/'+name+'.woff2','dist/'+name+'.woff2')
let notes='VERTIGO · Third-party licenses\n'
for(const dep of ['three','@fontsource/bebas-neue','@fontsource/inter'])notes+='\n\n'+dep+'\n'+await readFile('node_modules/'+dep+'/LICENSE','utf8')
await writeFile('dist/THIRD_PARTY_NOTICES.txt',notes)
