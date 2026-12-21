import type { Category, GalleryImage, Region } from './types'

// ─────────────────────────────────────────────────────────────
//  EDIT ME — the seven portfolio categories.
//
//  HOW TO ADD A PHOTO:   1) put the image in public/assets/img/ as <stem>-640.webp,
//                           <stem>-1280.webp and <stem>-2000.webp (see README → "Adding images")
//                        2) add an entry to that category's `gallery` array.
//  HOW TO ADD A VIDEO:   put the .mp4 in public/assets/video/ and fill in `video`.
//
//  Supplied files are used with their ORIGINAL names:
//    digital-marketing-cover.png · video-editing-cover.png · graphic-design-cover.png
//    Create_web_development_portfolio__a1253112.png  (the supplied web-development cover)
//    cybersecurity-cover.png · ai-automation-cover.png · computer-operations-cover.png
//    digital-marketing-video.mp4 · video-editing-video.mp4
// ─────────────────────────────────────────────────────────────

const COVER_NOTE =
  'Cover artwork. Dashboards and figures inside these images are illustrative visuals, not real data or results.'

const cover = (
  id: string, stem: string, original: string, alt: string, caption: string,
  regions: Region[], note = COVER_NOTE,
): GalleryImage => ({ id, stem, original, width: 2720, height: 1530, alt, caption, tag: 'Cover artwork', note, regions })

export const categories: Category[] = [
  {
    id: 'digital-marketing', index: 1, title: 'Digital Marketing', navLabel: 'Digital Marketing', navShort: 'Marketing',
    kicker: 'Campaigns · Search · Social',
    summary: 'Understanding how businesses are found, followed and chosen online — from search and paid social to audience research and campaign planning.',
    label: 'Skill Demonstration', accent: '34 211 238',
    cover: cover('dm-cover', 'digital-marketing-cover', 'digital-marketing-cover.png',
      'Digital marketing cover artwork: Bilal beside floating Google Ads and Meta Ads dashboards and a marketing funnel',
      'Digital Marketing — cover artwork',
      [
        { label: 'Title', cx: 0.21, cy: 0.5, zoom: 2.2 },
        { label: 'Audience targeting', cx: 0.87, cy: 0.33, zoom: 3 },
        { label: 'Marketing funnel', cx: 0.88, cy: 0.62, zoom: 3 },
        { label: 'Portrait', cx: 0.7, cy: 0.52, zoom: 1.9 },
      ],
      'Concept visual. Any figures shown inside this artwork (rates, ROI and similar) are illustrative only and are NOT real campaign results.'),
    video: { file: 'digital-marketing-video.mp4', title: 'Digital Marketing — showcase video', duration: '0:10', posterStem: 'digital-marketing-cover', posterAlt: 'Poster for the digital marketing showcase video' },
    skills: [
      { name: 'Google Ads', level: 'foundational' },
      { name: 'Meta Ads', level: 'foundational' },
      { name: 'SEO fundamentals', level: 'foundational' },
      { name: 'Social media management', level: 'demonstrated' },
      { name: 'Lead generation', level: 'foundational' },
      { name: 'Audience targeting', level: 'foundational' },
      { name: 'Campaign planning', level: 'foundational' },
      { name: 'Performance marketing concepts', level: 'foundational' },
    ],
    gallery: [], placeholderSlots: 2,
  },
  {
    id: 'creative-design', index: 2, title: 'Graphic Design & Creative Work', navLabel: 'Creative Design', navShort: 'Design',
    kicker: 'Visuals · Layout · Photo editing',
    summary: 'Turning ideas into clear visual communication — social creatives, thumbnails, posters, layouts and photo edits built in Canva-based workflows.',
    label: 'Creative Showcase', accent: '139 92 246',
    cover: cover('gd-cover', 'graphic-design-cover', 'graphic-design-cover.png',
      'Graphic and creative design cover artwork: Bilal in a hoodie surrounded by floating posters, brand stationery and photo-editing windows',
      'Graphic & Creative Design — cover artwork',
      [
        { label: 'Posters', cx: 0.25, cy: 0.45, zoom: 2.6 },
        { label: 'Brand stationery', cx: 0.29, cy: 0.64, zoom: 3.5 },
        { label: 'Photo editing', cx: 0.77, cy: 0.59, zoom: 3.2 },
        { label: 'Social creatives', cx: 0.79, cy: 0.79, zoom: 3.5 },
      ]),
    skills: [
      { name: 'Visual communication', level: 'demonstrated' },
      { name: 'Graphic design', level: 'demonstrated' },
      { name: 'Creative layouts', level: 'demonstrated' },
      { name: 'Social media creatives', level: 'demonstrated' },
      { name: 'Thumbnail design', level: 'demonstrated' },
      { name: 'Photo editing', level: 'demonstrated' },
      { name: 'Canva design workflows', level: 'demonstrated' },
    ],
    gallery: [], placeholderSlots: 2,
  },
  {
    id: 'video-editing', index: 3, title: 'Video Editing & Content Creation', navLabel: 'Video Editing', navShort: 'Video',
    kicker: 'Reels · Edits · Storytelling',
    summary: 'Short-form video, reels and social content — shaped in the edit with pacing, sound and story, with AI tools to speed up the workflow.',
    label: 'Creative Showcase', accent: '129 140 248',
    cover: cover('ve-cover', 'video-editing-cover', 'video-editing-cover.png',
      'Video editing cover artwork: Bilal in a green hoodie beside a dual-monitor editing suite with colour wheels and a timeline',
      'Video Editing & Content Creation — cover artwork',
      [
        { label: 'Edit suite', cx: 0.73, cy: 0.65, zoom: 2.2 },
        { label: 'Colour panel', cx: 0.61, cy: 0.71, zoom: 4 },
        { label: 'Timeline', cx: 0.82, cy: 0.74, zoom: 4 },
        { label: 'Title', cx: 0.7, cy: 0.27, zoom: 2 },
      ]),
    video: { file: 'video-editing-video.mp4', title: 'Video Editing — showcase video', duration: '0:10', posterStem: 'video-editing-cover', posterAlt: 'Poster for the video editing showcase video' },
    skills: [
      { name: 'Video editing', level: 'demonstrated' },
      { name: 'Short-form video', level: 'demonstrated' },
      { name: 'Reels & social videos', level: 'demonstrated' },
      { name: 'Content creation', level: 'demonstrated' },
      { name: 'CapCut', level: 'demonstrated' },
      { name: 'Premiere Pro familiarity', level: 'foundational' },
      { name: 'AI-assisted content workflows', level: 'foundational' },
    ],
    gallery: [], placeholderSlots: 2,
  },
  {
    id: 'web-tech', index: 4, title: 'Web Development & Technical Skills', navLabel: 'Web & Tech', navShort: 'Web & Tech',
    kicker: 'HTML · CSS · JavaScript · Git',
    summary: 'The fundamentals of building for the web — structure, style and basic scripting, responsive pages, and publishing with Git, GitHub and GitHub Pages.',
    label: 'Technical Exploration', accent: '56 189 248',
    cover: cover('wd-cover', 'Create_web_development_portfolio__a1253112', 'Create_web_development_portfolio__a1253112.png',
      'Web development cover artwork: Bilal beside layered browser windows, code editors and a GitHub repository view',
      'Web Development & Technical Skills — cover artwork',
      [
        { label: 'Tech stack', cx: 0.25, cy: 0.33, zoom: 2.6 },
        { label: 'Code editor', cx: 0.39, cy: 0.52, zoom: 3.5 },
        { label: 'Site previews', cx: 0.26, cy: 0.66, zoom: 2.8 },
        { label: 'GitHub repository', cx: 0.5, cy: 0.82, zoom: 3.4 },
      ]),
    skills: [
      { name: 'HTML', level: 'foundational' },
      { name: 'CSS', level: 'foundational' },
      { name: 'Basic JavaScript', level: 'foundational' },
      { name: 'Responsive website creation', level: 'demonstrated' },
      { name: 'Git & GitHub', level: 'foundational' },
      { name: 'GitHub Pages', level: 'foundational' },
      { name: 'Deployment fundamentals', level: 'foundational' },
    ],
    gallery: [], placeholderSlots: 2,
  },
  {
    id: 'cybersecurity', index: 5, title: 'Cybersecurity Fundamentals', navLabel: 'Cybersecurity', navShort: 'Cyber',
    kicker: 'Linux · Networking · Awareness',
    summary: 'Learning how systems and networks work and how to stay safe on them — Linux, Kali Linux familiarity, networking basics and everyday security awareness.',
    label: 'Learning Project', accent: '45 212 191',
    cover: cover('cs-cover', 'cybersecurity-cover', 'cybersecurity-cover.png',
      'Cybersecurity fundamentals cover artwork: Bilal in a security operations room with network maps, terminals and dashboards',
      'Cybersecurity Fundamentals — cover artwork',
      [
        { label: 'Title', cx: 0.71, cy: 0.27, zoom: 1.8 },
        { label: 'Terminal', cx: 0.39, cy: 0.32, zoom: 3.5 },
        { label: 'Dashboards', cx: 0.63, cy: 0.5, zoom: 2.6 },
        { label: 'Workstation', cx: 0.55, cy: 0.72, zoom: 2.6 },
      ]),
    skills: [
      { name: 'Cybersecurity fundamentals', level: 'foundational' },
      { name: 'Linux environment', level: 'foundational' },
      { name: 'Kali Linux familiarity', level: 'foundational' },
      { name: 'Basic networking concepts', level: 'foundational' },
      { name: 'System troubleshooting', level: 'practical' },
      { name: 'Security awareness', level: 'foundational' },
    ],
    gallery: [], placeholderSlots: 2,
  },
  {
    id: 'ai-automation', index: 6, title: 'AI & Automation', navLabel: 'AI & Automation', navShort: 'AI',
    kicker: 'Assistants · Workflows · Productivity',
    summary: 'Using AI tools to think, create and work faster — and exploring how simple automation can take repetitive steps out of everyday digital work.',
    label: 'Technical Exploration', accent: '167 139 250',
    cover: cover('ai-cover', 'ai-automation-cover', 'ai-automation-cover.png',
      'AI and automation cover artwork: Bilal beside a glowing neural network, an AI assistant core and workflow automation panels',
      'AI & Automation — cover artwork',
      [
        { label: 'Neural network', cx: 0.41, cy: 0.26, zoom: 2.6 },
        { label: 'AI assistant', cx: 0.77, cy: 0.5, zoom: 3.2 },
        { label: 'Workflow', cx: 0.85, cy: 0.77, zoom: 3.2 },
        { label: 'Analytics hub', cx: 0.4, cy: 0.82, zoom: 3.2 },
      ]),
    skills: [
      { name: 'ChatGPT', level: 'demonstrated' },
      { name: 'Gemini', level: 'demonstrated' },
      { name: 'AI-assisted content creation', level: 'demonstrated' },
      { name: 'Generative AI workflows', level: 'foundational' },
      { name: 'Productivity tools', level: 'demonstrated' },
      { name: 'Automation concepts', level: 'foundational' },
      { name: 'AI-assisted creative process', level: 'demonstrated' },
    ],
    gallery: [], placeholderSlots: 2,
  },
  {
    id: 'computer-ops', index: 7, title: 'Computer & Office Operations', navLabel: 'Computer Ops', navShort: 'Office',
    kicker: 'Data entry · Instruction · Support',
    summary: 'Day-to-day computer work done reliably — data entry, computer instruction, office productivity, document handling and practical troubleshooting.',
    label: 'Personal Practice', accent: '96 165 250',
    cover: cover('co-cover', 'computer-operations-cover', 'computer-operations-cover.png',
      'Computer and office operations cover artwork: Bilal at a multi-monitor workstation with a spreadsheet and an operations dashboard',
      'Computer & Office Operations — cover artwork',
      [
        { label: 'Title', cx: 0.22, cy: 0.52, zoom: 2 },
        { label: 'Spreadsheet', cx: 0.69, cy: 0.42, zoom: 3.2 },
        { label: 'Operations dashboard', cx: 0.86, cy: 0.4, zoom: 3.2 },
        { label: 'Workstation', cx: 0.77, cy: 0.71, zoom: 2.6 },
      ]),
    skills: [
      { name: 'Computer operations', level: 'practical' },
      { name: 'Data entry', level: 'practical' },
      { name: 'Computer instruction', level: 'practical' },
      { name: 'Office productivity', level: 'practical' },
      { name: 'Microsoft Office familiarity', level: 'practical' },
      { name: 'Document management', level: 'practical' },
      { name: 'Basic system troubleshooting', level: 'practical' },
      { name: 'Hardware & software familiarity', level: 'practical' },
    ],
    gallery: [], placeholderSlots: 2,
  },
]

// The cover is always the first gallery image; extra supplied photos are appended below.
for (const c of categories) c.gallery = [c.cover, ...c.gallery]

export const categoryById = (id: string) => categories.find((c) => c.id === id)!
