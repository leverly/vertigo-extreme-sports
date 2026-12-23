// The native game uses its bundled PNGs. The browser export supplies WebP
// URLs, or embedded images when the user opens the offline HTML file.
export const imageURL=path=>globalThis.vertigoImages?.[path]??path
