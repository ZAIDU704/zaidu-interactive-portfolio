import { motion } from 'framer-motion'
import type { GalleryImage } from '../data/types'
import { imgSrcSet, imgUrl } from '../lib/assets'

export interface Focus { cx: number; cy: number; zoom: number }

const clamp = (v: number, a: number, b: number) => Math.min(Math.max(v, Math.min(a, b)), Math.max(a, b))

/**
 * Shows an image at its true aspect ratio (never cropped) and can smoothly zoom to any point.
 * `focus` = centre (cx, cy as 0–1 fractions) + zoom factor. Pan is clamped so no empty edge is ever revealed.
 */
export default function ImageStage({
  img, focus, sizes, hiRes = false, priority = false, className = '', onClick, onPointerMove, cursor,
}: {
  img: GalleryImage
  focus: Focus | null
  sizes?: string
  hiRes?: boolean
  priority?: boolean
  className?: string
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void
  onPointerMove?: (e: React.PointerEvent<HTMLDivElement>) => void
  cursor?: string
}) {
  const z = focus?.zoom ?? 1
  const tx = focus ? clamp((0.5 - z * focus.cx) * 100, (1 - z) * 100, 0) : 0
  const ty = focus ? clamp((0.5 - z * focus.cy) * 100, (1 - z) * 100, 0) : 0
  return (
    <div
      className={`relative w-full overflow-hidden ${className}`}
      style={{ aspectRatio: `${img.width} / ${img.height}`, cursor }}
      onClick={onClick} onPointerMove={onPointerMove}
    >
      <motion.div
        className="h-full w-full"
        style={{ transformOrigin: '0 0' }}
        animate={{ scale: z, x: `${tx}%`, y: `${ty}%` }}
        transition={{ type: 'spring', stiffness: 120, damping: 26, mass: 0.9 }}
      >
        <img
          src={imgUrl(img.stem, hiRes ? 2000 : 1280)}
          srcSet={hiRes ? undefined : imgSrcSet(img.stem)} sizes={sizes}
          width={img.width} height={img.height} alt={img.alt}
          loading={priority ? 'eager' : 'lazy'} decoding="async" draggable={false}
          className="block h-full w-full select-none object-contain"
        />
      </motion.div>
    </div>
  )
}
