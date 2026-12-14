export const profile = {
  name: 'Nandana R',
  initials: 'NR',
  title: 'Aspiring Full Stack Developer & AI Engineer',
  university: 'Coimbatore Institute of Technology',
  degree: 'Integrated M.Sc. Decision and Computing Sciences',
  year: 'Third year',
  location: 'Coimbatore, Tamil Nadu, India',
  availability: 'Open to internship opportunities',
  greeting: 'Hey there, I’m',
  heroDescription: 'I build intelligent software and meaningful digital experiences. Curious about the space where technology, data and creativity meet.',
  aboutHeading: 'Building useful things, with room for wonder.',
  aboutParagraphs: [
    'I’m a third-year Decision and Computing Sciences student at CIT. I enjoy turning ideas into practical software, exploring intelligent systems, and learning through the process of making.',
    'Outside code, I’m drawn to photography, video editing and visual design. They shape how I think about the experiences I build.',
  ],
  personalNote: 'Good technology should feel thoughtful, useful, and a little bit delightful.',
  github: 'https://github.com/R-Nandana',
  linkedin: 'https://www.linkedin.com/in/r-nandana-740724326/',
  email: '',
  image: '/images/profile.webp',
  resume: '/resume/Nandana_R_Resume.pdf',
}

export type Project = {
  slug: string
  title: string
  category: string
  description: string
  image: string
  stack: string[]
  github: string
  demo?: string
  note?: string
  problem: string
}

export const projects: Project[] = [
  { slug: 'codenova-ai', title: 'CodeNova AI', category: 'Artificial Intelligence', description: 'An AI powered learning platform for coding, project development, code comprehension and technical interview preparation.', image: '/images/projects/codenova-ai.svg', stack: ['AI', 'Learning platform'], github: 'https://github.com/R-Nandana/codenova-ai', problem: 'Learning to code and preparing for technical interviews can involve switching between disconnected resources. CodeNova AI brings coding learning and interview preparation into one project.' },
  { slug: 'glamsphere', title: 'GlamSphere', category: 'Full Stack', description: 'A cosmetics e-commerce platform built with the MERN stack.', image: '/images/projects/glamsphere.svg', stack: ['MongoDB', 'Express', 'React', 'Node.js'], github: 'https://github.com/R-Nandana/Glam-Sphere', demo: 'https://glam-sphere-2007.vercel.app', problem: 'A full-stack e-commerce project focused on cosmetics shopping.' },
  { slug: 'talus-ai', title: 'TALUS-AI', category: 'Machine Learning', description: 'A machine learning application for mining slope stability and rockfall risk prediction.', image: '/images/projects/talus-ai.svg', stack: ['Machine Learning', 'Prediction'], github: 'https://github.com/R-Nandana/TALUS-AI', problem: 'Mining slope stability and rockfall risk are the focus of this prediction application.' },
  { slug: 'civicsence-ai', title: 'CivicSence AI', category: 'Artificial Intelligence', description: 'An NLP powered civic complaint intelligence system.', image: '/images/projects/civicsence-ai.svg', stack: ['NLP', 'AI'], github: 'https://github.com/R-Nandana/CivicSence-AI', problem: 'A civic complaint intelligence system using natural language processing.' },
  { slug: 'vasool-raja', title: 'Vasool Raja', category: 'FinTech', description: 'A hackathon project exploring ways to identify potentially incorrect bank charges and help users with complaints.', image: '/images/projects/vasool-raja.svg', stack: ['FinTech', 'Hackathon'], github: 'https://github.com/R-Nandana/Vasool-Raja', note: 'Team project. Individual contributions are being confirmed.', problem: 'The project explores identifying potentially incorrect bank charges and helping users prepare complaints.' },
  { slug: 'loan-default', title: 'Loan Default Prediction', category: 'Data Science', description: 'A machine learning project focused on loan default prediction and credit risk analysis.', image: '/images/projects/loan-default.webp', stack: ['Machine Learning', 'Credit risk'], github: 'https://github.com/R-Nandana/Loan-default', problem: 'The project studies loan default prediction in the context of credit risk analysis.' },
  { slug: 'missionmind', title: 'MissionMind', category: 'Artificial Intelligence', description: 'An AI powered platform for spacecraft anomaly detection and mission monitoring.', image: '/images/projects/missionmind.svg', stack: ['AI', 'Space systems'], github: 'https://github.com/R-Nandana/missionmind', demo: 'https://missionmind.vercel.app', problem: 'MissionMind explores how AI can help surface unusual spacecraft behavior and support mission monitoring.' },
]

export const skillGroups = [
  { title: 'Programming', skills: ['Python', 'C', 'Java', 'JavaScript', 'SQL'] },
  { title: 'Frontend', skills: ['HTML', 'CSS', 'React', 'Tailwind CSS', 'Vite'] },
  { title: 'Backend', skills: ['FastAPI', 'Node.js', 'Express.js', 'REST APIs'] },
  { title: 'Data & AI', skills: ['Machine Learning', 'Predictive Analytics', 'NLP', 'Pandas', 'NumPy', 'Scikit-learn'] },
  { title: 'Databases & Tools', skills: ['MongoDB', 'SQL databases', 'Git', 'GitHub', 'VS Code', 'Vercel', 'Render'] },
]

export const learningSkills = ['TypeScript', 'AI engineering', 'Advanced NLP']

export const journey = [
  { date: '2024 — 2029', label: 'Currently studying', title: 'Integrated M.Sc. at CIT', detail: 'Decision and Computing Sciences at Coimbatore Institute of Technology. Currently in my third year.' },
  { date: 'Along the way', label: 'Building', title: 'From concepts to projects', detail: 'Exploring software development, machine learning and AI through personal and collaborative projects.' },
  { date: '2025', label: 'Taking part', title: 'Hackathons & campus tech', detail: 'Participated in Melinia Hackathon, IEEE Project Expo, and other hackathons, ideathons and technical workshops.' },
  { date: 'Now', label: 'Looking ahead', title: 'Open to internships', detail: 'Preparing for opportunities to learn, contribute and collaborate with thoughtful teams.' },
]

export const achievements = [
  { eyebrow: 'HACKATHON · 2025', title: 'Melinia Hackathon', detail: 'Final 16 teams.' },
  { eyebrow: 'PROJECT EXPO', title: 'IEEE Project Expo', detail: 'Participation.' },
]

export const campusInvolvement = [
  { eyebrow: 'STUDENT DEVELOPERS CELL', title: 'Video Editor', detail: 'Campus involvement.' },
  { eyebrow: 'LEARNING & PARTICIPATION', title: 'Hackathons & workshops', detail: 'Participating in hackathons, ideathons and technical workshops.' },
]

export const creativePieces = [
  { title: 'Light studies', category: 'Photography', tone: 'creative-blue' },
  { title: 'Frames in motion', category: 'Video', tone: 'creative-pink' },
  { title: 'Digital explorations', category: 'Design', tone: 'creative-violet' },
  { title: 'Everyday details', category: 'Photography', tone: 'creative-green' },
]

export const navItems = [
  ['Home', 'home'], ['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'], ['Journey', 'journey'],
  ['Achievements', 'achievements'], ['Creative Corner', 'creative'], ['Blog', 'journal'], ['Contact', 'contact'],
] as const
