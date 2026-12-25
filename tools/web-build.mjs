// One bundle for static hosting and one offline, double-clickable HTML.
// The latter embeds textures as data URLs so WebGL works on file:// without
// weakening browser security or running a local HTTP server.
import {mkdir,readFile,writeFile,readdir,copyFile} from 'node:fs/promises'
import {dirname} from 'node:path'
import sharp from 'sharp'
import stills from '../src/field-stills.json' with {type:'json'}

const web='.build/vertigo-web/dist'
await mkdir(web,{recursive:true})
const read=name=>readFile('dist/'+name,'utf8')
const imagePaths={},embedded={}
const fonts={}
for(const path of (await readdir('dist',{recursive:true})).sort()){
 if(path.endsWith('.woff2')){
  fonts[path]='data:font/woff2;base64,'+(await readFile('dist/'+path)).toString('base64')
  await copyFile('dist/'+path,web+'/'+path)
 }
 // Keep the original artwork out of the offline download.
 if(Object.hasOwn(stills,path))continue
 if(path.startsWith('captures/')&&path.endsWith('.webp')){
  const data=await readFile('dist/'+path)
  await mkdir(dirname(web+'/'+path),{recursive:true})
  await writeFile(web+'/'+path,data)
  embedded[path]='data:image/webp;base64,'+data.toString('base64')
  continue
 }
 if(!path.endsWith('.png'))continue
 const target=path.replace(/\.png$/,'.webp')
 await mkdir(dirname(web+'/'+target),{recursive:true})
 const data=await sharp('dist/'+path).webp({quality:88}).toBuffer()
 await writeFile(web+'/'+target,data)
 imagePaths[path]=target
 embedded[path]='data:image/webp;base64,'+data.toString('base64')
}

const html=await read('index.html')
const cssNames=Array.from(html.matchAll(/<link rel="stylesheet" href="([^"]+)">/g),m=>m[1])
const css=[...await Promise.all(cssNames.map(read)),await readFile('web/screen.css','utf8')].join('\n')
const shell=html.replace(/<link rel="stylesheet" [^>]+>\s*/g,'')
 .replace('<script src="game.js" defer></script>','')
 .replace('</head>',`<meta name="theme-color" content="#080e12">
<meta name="description" content="体验海洋皮划艇、花式摩托艇、高空走钢丝、巨浪冲浪、F1 赛车、单板滑雪、越野摩托车、城市跑酷、直升机跳伞、翼装飞行和高空蹦极，挑战不同场地。">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='12' fill='%23080e12'/%3E%3Cpath d='M4 13h13l9 22 18-22h15L29 52H18Z' fill='%23ff581d'/%3E%3C/svg%3E">
</head>`)
const game=await read('game.js'),notices=await read('THIRD_PARTY_NOTICES.txt')
await writeFile(web+'/index.html',shell.replace('</head>','<link rel="stylesheet" href="screen.css">\n<script src="game.js" defer></script>\n</head>'))
await writeFile(web+'/screen.css',css)
await writeFile(web+'/game.js','globalThis.vertigoImages='+JSON.stringify(imagePaths)+';\n'+game)
await writeFile(web+'/THIRD_PARTY_NOTICES.txt',notices)

const offlineCSS=css.replace(/url\(([^)]+\.woff2)\)/g,(_,file)=>'url('+fonts[file]+')')
const offline=shell.replace('</head>',()=>'<style>'+offlineCSS+'</style>\n</head>')
 .replace('</body>',()=>'<script>globalThis.vertigoImages='+JSON.stringify(embedded)+';\n'+game.replace(/<\/script/gi,'<\\/script')+'</script>\n<!-- '+notices.replaceAll('-->','-- >')+' -->\n</body>')
await writeFile('极境网页版.html',offline)
console.log('在线资源目录 '+web+'\n离线文件 极境网页版.html')
