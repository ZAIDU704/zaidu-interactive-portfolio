import type { Level } from './types'

// ─────────────────────────────────────────────────────────────
//  EDIT ME — About page. No dates, employers, clients or certificates are
//  invented: add them here only when they are real.
// ─────────────────────────────────────────────────────────────
export interface Strength { title: string; level: Level; note: string }

export const strengths: Strength[] = [
  { title: 'Data entry', level: 'practical', note: 'Accurate, organised record work.' },
  { title: 'Computer instruction', level: 'practical', note: 'Teaching people to use computers confidently.' },
  { title: 'Computer operations', level: 'practical', note: 'Everyday systems, files and office software.' },
  { title: 'Technical troubleshooting', level: 'practical', note: 'Finding and fixing common computer problems.' },
  { title: 'Social media & advertising', level: 'demonstrated', note: 'See the Digital Marketing showcase.' },
  { title: 'Creative design & photo editing', level: 'demonstrated', note: 'See the Graphic Design showcase.' },
  { title: 'Video editing', level: 'demonstrated', note: 'See the Video Editing showcase.' },
  { title: 'Website creation', level: 'demonstrated', note: 'Responsive pages, HTML/CSS and basic JavaScript.' },
  { title: 'AI tools & digital productivity', level: 'demonstrated', note: 'ChatGPT, Gemini and creative AI workflows.' },
  { title: 'Cybersecurity & Linux', level: 'foundational', note: 'Fundamentals, Kali familiarity, networking basics.' },
  { title: 'Google & Meta Ads, SEO', level: 'foundational', note: 'Concepts and planning, still building hands-on depth.' },
  { title: 'Automation', level: 'foundational', note: 'Concepts and early workflow exploration.' },
]
