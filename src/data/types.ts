/** How well-established a skill is — shown honestly on the site. */
export type Level = 'practical' | 'demonstrated' | 'foundational'

export const levelInfo: Record<Level, { label: string; hint: string }> = {
  practical: { label: 'Practical experience', hint: 'Work I have actually done hands-on.' },
  demonstrated: { label: 'Demonstrated skill', hint: 'Shown in the work on this site.' },
  foundational: { label: 'Foundational knowledge', hint: 'Solid basics, still learning.' },
}

/** Honest labels for every showcase (never "client project" unless it truly was). */
export type ShowcaseLabel =
  | 'Skill Demonstration'
  | 'Personal Practice'
  | 'Creative Showcase'
  | 'Technical Exploration'
  | 'Learning Project'

export interface Skill { name: string; level: Level }

/** A zoom target inside an image (all values are fractions 0–1 of the image). */
export interface Region { label: string; cx: number; cy: number; zoom: number }

export interface GalleryImage {
  id: string
  /** file stem of the optimized WebP set in public/assets/img (e.g. "digital-marketing-cover") */
  stem: string
  /** the exact supplied filename (kept in source-assets/) */
  original: string
  width: number
  height: number
  alt: string
  caption: string
  tag: string
  /** optional note shown under the image (used for honesty disclaimers) */
  note?: string
  regions?: Region[]
}

export interface VideoAsset {
  file: string          // in public/assets/video/
  title: string
  duration: string      // display only, e.g. "0:10"
  posterStem: string    // poster = a supplied cover image
  posterAlt: string
}

export type CategoryId =
  | 'digital-marketing' | 'creative-design' | 'video-editing' | 'web-tech'
  | 'cybersecurity' | 'ai-automation' | 'computer-ops'

export interface Category {
  id: CategoryId
  index: number
  title: string
  navLabel: string
  navShort: string
  kicker: string
  summary: string
  label: ShowcaseLabel
  /** "r g b" used for the animated accent colour of this chapter */
  accent: string
  cover: GalleryImage
  video?: VideoAsset
  skills: Skill[]
  gallery: GalleryImage[]
  /** how many empty "add your own" slots to show after the real images */
  placeholderSlots: number
}
