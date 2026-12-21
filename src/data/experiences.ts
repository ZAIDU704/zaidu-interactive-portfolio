
export interface ExperienceCard {
  id: string
  category: string
  number: string
  title: string
  role: string
  description: string
  tools: string[]
  highlight: string
  type: string
}

export const experiences: ExperienceCard[] = [
  // 01 — DIGITAL MARKETING
  {
    id: 'dm-01',
    category: 'digital-marketing',
    number: '01',
    title: 'Fastgen Digital Growth Agency',
    role: 'Digital Marketing Executive',
    description: 'Worked with local businesses, laptop shops and hospitality businesses in Srinagar. Managed Meta advertising campaigns and helped businesses improve their Google Business Profile presence.',
    tools: ['Meta Ads Manager', 'Google Business Profile', 'Audience Targeting'],
    highlight: 'Worked with the agency for approximately six months. Clients reported positive results and satisfaction.',
    type: 'Professional Experience',
  },
  {
    id: 'dm-02',
    category: 'digital-marketing',
    number: '02',
    title: 'Independent Digital Promotion',
    role: 'Independent Advertiser',
    description: 'Create and manage promotional campaigns for businesses using social platforms. Focus on generating inquiries and connecting potential customers through Instagram and WhatsApp.',
    tools: ['Instagram', 'Facebook', 'WhatsApp', 'YouTube Promotion'],
    highlight: 'Focus on business visibility, audience engagement and inquiry generation.',
    type: 'Independent Work',
  },

  // 02 — CREATIVE DESIGN
  {
    id: 'design-01',
    category: 'creative-design',
    number: '01',
    title: 'Social Media & Promotional Creatives',
    role: 'Graphic Designer',
    description: 'Created promotional posters, social media creatives, thumbnails and visual content for different clients, including clients based outside India.',
    tools: ['Canva', 'Photoshop', 'CapCut', 'AI Design Tools'],
    highlight: 'Designed creative material for different audiences and business promotions.',
    type: 'Client Work',
  },
  {
    id: 'design-02',
    category: 'creative-design',
    number: '02',
    title: 'Motivational Apparel Concepts',
    role: 'Creative Designer',
    description: 'Designed motivational T-shirt graphics and concepts aimed at gym-goers, athletes and fitness audiences, combining visual ideas with audience-focused titles.',
    tools: ['Canva', 'Photoshop', 'Creative Research'],
    highlight: 'Some designs have continued to be used by clients.',
    type: 'Creative Work',
  },

  // 03 — VIDEO EDITING
  {
    id: 'video-01',
    category: 'video-editing',
    number: '01',
    title: 'Business Launch Promotional Videos',
    role: 'Video Editor & Content Creator',
    description: 'Created promotional videos for two businesses launching electronics shops, presenting products such as refrigerators and washing machines.',
    tools: ['CapCut', 'Premiere Pro', 'Sound Effects', 'Transitions'],
    highlight: 'The businesses reported receiving inquiries and customers following promotion.',
    type: 'Client Work',
  },
  {
    id: 'video-02',
    category: 'video-editing',
    number: '02',
    title: 'AI-Assisted Video Production',
    role: 'Video Editor & AI Content Creator',
    description: 'Produced promotional, educational and social media videos using editing and generative AI workflows. Worked with captions, sound design, voiceovers, transitions and AI-generated scenes.',
    tools: ['CapCut', 'Google Flow', 'Premiere Pro', 'AI Video Tools'],
    highlight: 'Created a promotional video for a new online laptop seller that reportedly generated strong customer inquiries.',
    type: 'Creative & Client Work',
  },

  // 04 — WEB DEVELOPMENT
  {
    id: 'web-01',
    category: 'web-tech',
    number: '01',
    title: 'Mughal Darbar Website',
    role: 'Website Creator',
    description: 'Created a website concept for a Srinagar restaurant to help visitors view information, contact the business and submit orders for later collection.',
    tools: ['HTML', 'CSS', 'JavaScript Basics', 'AI Coding Tools'],
    highlight: 'Focused on making business information and customer contact accessible online.',
    type: 'Business Website',
  },
  {
    id: 'web-02',
    category: 'web-tech',
    number: '02',
    title: 'Personal Portfolio & Web Experiments',
    role: 'AI-Assisted Web Creator',
    description: 'Built personal portfolio websites and business information pages. Worked with responsive layouts, frontend design, animations, debugging and website publishing.',
    tools: ['HTML', 'CSS', 'JavaScript Basics', 'GitHub', 'GitHub Pages', 'AI Coding Assistants'],
    highlight: 'Developing practical website-building skills through personal and experimental projects.',
    type: 'Personal Projects',
  },

  // 05 — CYBERSECURITY
  {
    id: 'cyber-01',
    category: 'cybersecurity',
    number: '01',
    title: 'Linux & Network Security Labs',
    role: 'Cybersecurity Learner',
    description: 'Practised Linux commands, networking fundamentals and security concepts through self-directed learning and authorised lab environments.',
    tools: ['Kali Linux', 'Nmap', 'Wireshark', 'Linux'],
    highlight: 'Hands-on learning and tool exploration. No professional penetration-testing experience claimed.',
    type: 'Learning & Lab Practice',
  },
  {
    id: 'cyber-02',
    category: 'cybersecurity',
    number: '02',
    title: 'Web Security & File Safety Exploration',
    role: 'Security Fundamentals Learner',
    description: 'Explored website security concepts, authentication basics, vulnerability analysis and practical file-safety checks.',
    tools: ['Burp Suite', 'Metasploit', 'Termux', 'Security Research'],
    highlight: 'Building foundational security awareness through independent study and experimentation.',
    type: 'Technical Exploration',
  },

  // 06 — AI & AUTOMATION
  {
    id: 'ai-01',
    category: 'ai-automation',
    number: '01',
    title: 'Jarvis Voice Assistant',
    role: 'Personal AI Project Developer',
    description: 'Developed a personal voice-assistant project with AI assistance, exploring voice interaction and computer task automation.',
    tools: ['Python', 'AI Coding Assistants', 'Voice Technologies'],
    highlight: 'Personal GitHub project. See the repository for its implemented features and development status.',
    type: 'Personal GitHub Project',
  },
  {
    id: 'ai-02',
    category: 'ai-automation',
    number: '02',
    title: 'Gesture-Controlled Computer Project',
    role: 'Personal Project Developer',
    description: 'Explored alternative ways to interact with a computer through gesture-based controls, with an accessibility-focused concept.',
    tools: ['Python', 'Computer Interaction', 'AI Coding Assistants'],
    highlight: 'Personal GitHub project exploring alternative computer-control methods.',
    type: 'Personal GitHub Project',
  },

  // 07 — COMPUTER & OFFICE OPERATIONS
  {
    id: 'ops-01',
    category: 'computer-ops',
    number: '01',
    title: 'Computer Instructor & Trainer',
    role: 'Computer Instructor',
    description: 'Taught students computer fundamentals, software usage, Microsoft Office, Excel, PowerPoint and practical computer operations across multiple training centres.',
    tools: ['MS Word', 'MS Excel', 'PowerPoint', 'Windows'],
    highlight: 'Practical teaching experience helping students understand everyday computer tasks.',
    type: 'Teaching Experience',
  },
  {
    id: 'ops-02',
    category: 'computer-ops',
    number: '02',
    title: 'Data Entry & Technical Support',
    role: 'Data Entry & Computer Support',
    description: 'Worked with data-entry tasks and practical computer operations. Also developed independent experience installing software, creating bootable USB drives and troubleshooting systems.',
    tools: ['MS Excel', 'MS Word', 'Windows', 'Google Sheets', 'Google Drive'],
    highlight: 'Combines office productivity, data handling and hands-on computer troubleshooting.',
    type: 'Work & Practical Experience',
  },
]
