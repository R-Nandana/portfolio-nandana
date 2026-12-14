export const profile = {
  name: 'Nandana R',
  initials: 'NR',
  title: 'Aspiring Full Stack Developer & AI Engineer',
  university: 'Coimbatore Institute of Technology',
  degree: 'Integrated M.Sc. Decision and Computing Sciences',
  year: 'Third year',
  location: 'Coimbatore, Tamil Nadu, India',
  github: 'https://github.com/R-Nandana',
  linkedin: 'https://www.linkedin.com/in/r-nandana-740724326/',
  email: '',
  image: '/images/profile.jpg',
  resume: '/resume/Nandana_R_Resume.pdf',
}

export type Project = {
  slug: string
  title: string
  category: string
  description: string
  stack: string[]
  github: string
  demo?: string
  note?: string
  problem: string
}

export const projects: Project[] = [
  { slug: 'codenova-ai', title: 'CodeNova AI', category: 'Artificial Intelligence', description: 'An AI powered learning platform for coding, project development, code comprehension and technical interview preparation.', stack: ['AI', 'Learning platform'], github: 'https://github.com/R-Nandana/codenova-ai', problem: 'Learning to code and preparing for technical interviews can involve switching between disconnected resources. CodeNova AI brings coding learning and interview preparation into one project.' },
  { slug: 'glamsphere', title: 'GlamSphere', category: 'Full Stack', description: 'A cosmetics e-commerce platform built with the MERN stack.', stack: ['MongoDB', 'Express', 'React', 'Node.js'], github: 'https://github.com/R-Nandana/Glam-Sphere', demo: 'https://glam-sphere-2007.vercel.app', problem: 'A full-stack e-commerce project focused on cosmetics shopping.' },
  { slug: 'talus-ai', title: 'TALUS-AI', category: 'Machine Learning', description: 'A machine learning application for mining slope stability and rockfall risk prediction.', stack: ['Machine Learning', 'Prediction'], github: 'https://github.com/R-Nandana/TALUS-AI', problem: 'Mining slope stability and rockfall risk are the focus of this prediction application.' },
  { slug: 'civicsence-ai', title: 'CivicSence AI', category: 'Artificial Intelligence', description: 'An NLP powered civic complaint intelligence system.', stack: ['NLP', 'AI'], github: 'https://github.com/R-Nandana/CivicSence-AI', problem: 'A civic complaint intelligence system using natural language processing.' },
  { slug: 'vasool-raja', title: 'Vasool Raja', category: 'FinTech', description: 'A hackathon project exploring ways to identify potentially incorrect bank charges and help users with complaints.', stack: ['FinTech', 'Hackathon'], github: 'https://github.com/R-Nandana/Vasool-Raja', note: 'Team project. Individual contributions are being confirmed.', problem: 'The project explores identifying potentially incorrect bank charges and helping users prepare complaints.' },
  { slug: 'loan-default', title: 'Loan Default Prediction', category: 'Data Science', description: 'A machine learning project focused on loan default prediction and credit risk analysis.', stack: ['Machine Learning', 'Credit risk'], github: 'https://github.com/R-Nandana/Loan-default', problem: 'The project studies loan default prediction in the context of credit risk analysis.' },
  { slug: 'missionmind', title: 'MissionMind', category: 'Artificial Intelligence', description: 'A project by Nandana. Further details will be added after reviewing its repository documentation.', stack: ['Details in progress'], github: 'https://github.com/R-Nandana/missionmind', demo: 'https://missionmind.vercel.app', problem: 'A case study is in progress while repository documentation is reviewed.' },
]

export const skillGroups = [
  { title: 'Programming', skills: ['Python', 'C', 'Java', 'JavaScript', 'TypeScript', 'SQL'] },
  { title: 'Frontend', skills: ['HTML', 'CSS', 'React', 'Tailwind CSS', 'Vite'] },
  { title: 'Backend', skills: ['FastAPI', 'Node.js', 'Express.js', 'REST APIs'] },
  { title: 'Data & AI', skills: ['Machine Learning', 'Predictive Analytics', 'NLP', 'Pandas', 'NumPy', 'Scikit-learn'] },
  { title: 'Databases & Tools', skills: ['MongoDB', 'SQL databases', 'Git', 'GitHub', 'VS Code', 'Vercel', 'Render'] },
]

export const navItems = [
  ['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'], ['Journey', 'journey'],
  ['Highlights', 'highlights'], ['Creative', 'creative'], ['Journal', 'journal'], ['Contact', 'contact'],
] as const
