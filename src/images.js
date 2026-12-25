import stills from './field-stills.json' with {type:'json'}
// Menus use the original illustration. Captures are only for visual comparisons.
export function coverURL(path){
 if(!Object.hasOwn(stills,path))throw Error('Missing cover artwork '+path)
 return imageURL(path)
}

// The native game uses its bundled PNGs. The browser export supplies WebP
// URLs, or embedded images when the user opens the offline HTML file.
export const imageURL=path=>globalThis.vertigoImages?.[path]??path
