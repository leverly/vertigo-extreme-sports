import stills from './field-stills.json' with {type:'json'}
// Home and thumbnail identifiers are independent of the texture loader.
// The original illustration is never used as a fallback in the menu.
export function coverURL(path){
 const shot=stills[path]
 if(!shot)throw Error('Missing gameplay capture '+path)
 return imageURL(shot)
}

// The native game uses its bundled PNGs. The browser export supplies WebP
// URLs, or embedded images when the user opens the offline HTML file.
export const imageURL=path=>globalThis.vertigoImages?.[path]??path
