// All asset URLs go through here so the site works under any GitHub Pages sub-path.
// Files live in public/assets/ (img/ = optimized WebP, video/ = MP4).
const base = import.meta.env.BASE_URL

export const assetUrl = (path: string) => `${base}assets/${path.replace(/^\/+/, '')}`

/** Optimized WebP derivative of a supplied image: `<stem>-<width>.webp` */
export const imgUrl = (stem: string, w = 1280) => assetUrl(`img/${stem}-${w}.webp`)
export const imgSrcSet = (stem: string) =>
  [640, 1280, 2000].map((w) => `${imgUrl(stem, w)} ${w}w`).join(', ')
export const videoUrl = (file: string) => assetUrl(`video/${file}`)
