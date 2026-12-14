import { lazy, Suspense, useEffect, useRef, useState, type FormEvent, type CSSProperties } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUp, Code2, ExternalLink, GraduationCap, Mail, Menu, Moon, Sparkles, Sun, X, Layers3 } from 'lucide-react'
import { AnimatedBackground } from './components/AnimatedBackground'
import { achievements, campusInvolvement, creativePieces, journey, learningSkills, navItems, profile, projects, skillGroups, type Project } from './data/portfolio'
import { fetchGitHubData, type GitHubProfile, type GitHubRepo } from './services/github'

const filters = ['All', 'Full Stack', 'Artificial Intelligence', 'Machine Learning', 'Data Science', 'FinTech']
const roleTitles = ['Full Stack Developer', 'AI/ML Enthusiast', 'Creative Designer', 'Problem Solver', 'Technology Explorer']
const ReactMarkdown = lazy(() => import('react-markdown'))
const markdownFiles = import.meta.glob('./content/blog/*.md', { eager: true, query: '?raw', import: 'default' }) as Record<string, string>
const articles = Object.entries(markdownFiles).map(([path, content]) => {
  const slug = path.split('/').pop()?.replace(/\.md$/, '') || ''
  const heading = content.match(/^#\s+(.+)$/m)
  return { slug, title: heading?.[1] || slug.replace(/-/g, ' '), content: heading ? content.replace(heading[0], '').trim() : content }
})

function Github({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.61 1.21 3.24.93.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.23-5.1 5.51.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" /></svg>
}
function Linkedin({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.72H4.97V9.2h2.96v9.52ZM6.45 7.9a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.27 10.82h-2.95v-4.63c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.77 1.2-1.77 2.43v4.71H9.52V9.2h2.83v1.3h.04c.4-.75 1.36-1.53 2.8-1.53 3 0 3.54 1.97 3.54 4.53v5.22Z" /></svg>
}

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'dark')
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const location = useLocation()
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('portfolio-theme', theme) }, [theme])
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max * 100 : 0)
      setScrolled(window.scrollY > 30)
    }
    window.addEventListener('scroll', update, { passive: true }); update()
    return () => window.removeEventListener('scroll', update)
  }, [location.pathname])
  useEffect(() => {
    if (location.pathname !== '/') return
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id) }), { rootMargin: '-35% 0px -55% 0px' })
    document.querySelectorAll('main section[id], main header[id]').forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [location.pathname])
  useEffect(() => { setMenuOpen(false); window.scrollTo({ top: 0 }) }, [location.pathname])
  return <div className="site-shell">
    <AnimatedBackground /><div className="scroll-progress" style={{ width: progress + '%' }} />
    <header className={'topbar ' + (scrolled ? 'is-scrolled' : '')}>
      <a className="brand" href="/#home" onClick={() => setMenuOpen(false)} aria-label="Nandana R, home"><span className="brand-mark">NR</span><span className="brand-copy"><strong>Nandana R</strong><small>Developer & creator</small></span></a>
      <button className="mobile-menu" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">{navItems.map(([label, id]) => <a key={id} className={active === id ? 'active' : ''} href={'/#' + id} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
      <div className="nav-actions"><button className="icon-btn theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' theme'}>{theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}</button><a className="button button-small button-gradient" href="/#contact">Hire me <ArrowRight size={15} /></a></div>
    </header>
    <Routes><Route path="/" element={<Home />} /><Route path="/projects/:slug" element={<ProjectPage />} /><Route path="/journal/:slug" element={<ArticlePage />} /><Route path="*" element={<NotFound />} /></Routes>
    <footer className="footer"><a className="brand" href="/#home"><span className="brand-mark">NR</span><span className="brand-copy"><strong>Nandana R</strong><small>Developer & creator</small></span></a><span>Made with curiosity in Coimbatore <span className="footer-heart">✳</span></span><a href="/#home" className="top-link">Back to top <ArrowUp size={14} /></a></footer>
  </div>
}

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>
}

function Home() {
  const [filter, setFilter] = useState('All')
  const reduceMotion = useReducedMotion()
  const [typedTitle, setTypedTitle] = useState(roleTitles[0])
  useEffect(() => {
    if (reduceMotion) return
    let roleIndex = 0
    let characterIndex = roleTitles[0].length
    let deleting = true
    let pause = 12
    const timer = window.setInterval(() => {
      if (pause > 0) { pause -= 1; return }
      if (deleting) {
        characterIndex -= 1
        if (characterIndex <= 0) {
          characterIndex = 0
          deleting = false
          roleIndex = (roleIndex + 1) % roleTitles.length
          pause = 2
        }
      } else {
        characterIndex += 1
        if (characterIndex >= roleTitles[roleIndex].length) {
          characterIndex = roleTitles[roleIndex].length
          deleting = true
          pause = 14
        }
      }
      setTypedTitle(roleTitles[roleIndex].slice(0, characterIndex))
    }, 85)
    return () => window.clearInterval(timer)
  }, [reduceMotion])
  const visibleProjects = filter === 'All' ? projects : projects.filter(project => project.category === filter)
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    }), { threshold: 0.08 })
    document.querySelectorAll('main .section-wrap:not(.hero)').forEach(section => {
      section.classList.add('reveal-section')
      observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])
  return <main>
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <motion.div className="availability" initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}><span className="status-dot" /> {profile.availability}</motion.div>
        <motion.p className="hello" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reduceMotion ? 0 : .12 }}>{profile.greeting}</motion.p>
        <motion.h1 initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : .2 }}><span>{profile.name}</span><span className="title-period">.</span></motion.h1>
        <div className="hero-role"><span className="role-slash">/</span><span className="typed-title">{typedTitle}<i aria-hidden="true" /></span></div>
        <p className="hero-description">{profile.heroDescription}</p>
        <div className="hero-chips">{['Python', 'React', 'FastAPI', 'Java', 'JavaScript', 'AI / ML'].map((tag, i) => <span key={tag} style={{ '--delay': i * 55 + 'ms' } as CSSProperties}>{tag}</span>)}</div>
        <div className="hero-actions"><a className="button button-gradient" href="#projects">Explore my work <ArrowDownRight size={17} /></a><a className="button button-outline" href={profile.resume} target="_blank" rel="noreferrer">View resume <ExternalLink size={15} /></a></div>
        <div className="social-links"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a><a href="#contact" aria-label="Contact"><Mail /></a><span className="social-line" /></div>
      </div>
      <div className="hero-visual">
        <div className="portrait-aura" /><div className="portrait-frame"><img src={profile.image} alt="Portrait of Nandana R" onError={event => { event.currentTarget.style.display = 'none' }} /><div className="portrait-fallback">NR</div></div>
        <div className="portrait-orbit orbit-one" /><div className="portrait-orbit orbit-two" />
        <div className="code-card glass-card"><div className="code-top"><span className="window-dots"><i /><i /><i /></span><span>nandana.ts</span><Code2 size={14} /></div><pre><span className="code-purple">const</span> developer = {'{'}<br />  name: <span className="code-green">"Nandana R"</span>,<br />  passion: <span className="code-green">"Tech & creativity"</span>,<br />  focus: [<span className="code-green">"Full Stack"</span>,<br />         <span className="code-green">"AI/ML"</span>],<br />  learning: <span className="code-orange">true</span><br />{'}'};</pre></div>
        <GitHubMini /><div className="float-label"><span className="float-icon"><Sparkles size={15} /></span><span><strong>Learning by building</strong><small>One idea at a time</small></span></div><div className="hero-index">11°00′N · 76°58′E</div>
      </div>
      <a className="scroll-cue" href="#about"><span>Scroll to explore</span><ArrowDown size={15} /></a>
    </section>

    <section className="about section-wrap" id="about"><SectionHeading eyebrow="A little about me" title="More than just a developer" text="A student of computing, a maker of things, and always curious about what comes next." />
      <div className="about-grid"><article className="about-intro glass-card"><div className="card-kicker">01 <span>—</span> MY APPROACH</div><h3>{profile.aboutHeading}</h3>{profile.aboutParagraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}<a href="#contact" className="text-link">A little more about me <ArrowRight size={15} /></a></article>
        <article className="education-card glass-card"><div className="education-icon"><GraduationCap /></div><div className="card-kicker">EDUCATION</div><h3>{profile.university}</h3><p>{profile.degree}</p><div className="education-meta"><span>{profile.year}</span><span>Coimbatore, India</span></div><div className="education-stamp">CIT</div></article>
        <article className="interest-card glass-card"><div className="card-kicker">WHAT I’M INTO</div><div className="interest-list"><span><Code2 />Software development</span><span><Sparkles />Artificial intelligence</span><span><Layers3 />Data science</span><span><span className="interest-asterisk">✳</span>Creative design</span></div></article>
        <article className="note-card"><span className="note-mark">“</span><p>{profile.personalNote}</p><span className="note-caption">A thought I build by</span></article>
      </div>
    </section>

    <section className="skills section-wrap" id="skills"><SectionHeading eyebrow="Tools of the trade" title="Things I work with" text="A growing toolkit for turning curious questions into useful projects." /><div className="skill-grid">{skillGroups.map((group, index) => <article className="skill-card glass-card" key={group.title}><span className="skill-number">0{index + 1}</span><h3>{group.title}</h3><div className="skill-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div></article>)}</div><div className="learning-row"><span className="eyebrow">CURRENTLY LEARNING</span><div className="skill-tags">{learningSkills.map(skill => <span key={skill}>{skill}</span>)}</div></div></section>

    <section className="projects section-wrap" id="projects"><SectionHeading eyebrow="Selected work" title="Made with curiosity" text="A selection of projects exploring software, AI and data. More details will grow with each case study." />
      <div className="project-toolbar"><span className="project-count">{String(visibleProjects.length).padStart(2, '0')} projects</span><div className="filter-list" role="group" aria-label="Filter projects">{filters.map(item => <button key={item} className={filter === item ? 'filter active' : 'filter'} onClick={() => setFilter(item)}>{item}</button>)}</div></div>
      <div className="project-grid">{visibleProjects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div>
    </section>
    <GitHubSection />
    <ResumeSection />

    <section className="journey section-wrap" id="journey"><SectionHeading eyebrow="The ongoing story" title="Learning as I go" text="A few milestones in my academic and technical journey so far." />
      <div className="timeline">{journey.map((item, i) => <article className="timeline-item" key={item.title}><div className="timeline-date">{item.date}</div><div className="timeline-marker"><span>{String(i + 1).padStart(2, '0')}</span></div><div className="timeline-content glass-card"><span className="eyebrow">{item.label}</span><h3>{item.title}</h3><p>{item.detail}</p></div></article>)}</div>
    </section>

    <section className="highlights section-wrap" id="achievements"><SectionHeading eyebrow="Milestones & community" title="Showing up and taking part" text="Experiences that have been part of my learning journey." />
      <div className="highlight-groups"><div><h3 className="group-label">Achievements</h3><div className="highlight-grid">{achievements.map((item, i) => <article className={'highlight-card ' + (i === 0 ? 'featured-highlight' : '')} key={item.title}><span className="eyebrow">{item.eyebrow}</span><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div></div><div><h3 className="group-label">Campus involvement</h3><div className="highlight-grid">{campusInvolvement.map(item => <article className="highlight-card" key={item.title}><span className="eyebrow">{item.eyebrow}</span><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div></div></div><p className="quiet-note">Supporting certificates and descriptions can be added as they become available.</p>
    </section>
    <CreativeSection />
    <JournalSection />
    <ContactSection />
  </main>
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return <motion.article className={'project-card project-tone-' + index % 5} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .3 }}>
    <Link to={'/projects/' + project.slug} className="project-art" aria-label={'View ' + project.title + ' case study'}><img className="project-image" src={project.image} alt={project.slug === 'loan-default' ? 'Loan Default Prediction dashboard preview' : project.title + ' illustrated project cover'} loading="lazy" onError={event => { event.currentTarget.style.display = 'none'; event.currentTarget.parentElement?.classList.add('image-error') }} /><div className="art-noise" /><div className="art-orbit" /><span className="art-index">PROJECT / {String(index + 1).padStart(2, '0')}</span><span className="art-monogram">{project.title.split(/\s|-/).map(word => word[0]).join('').slice(0, 3).toUpperCase()}</span><span className="art-arrow"><ArrowUp size={18} /></span></Link>
    <div className="project-body"><div className="project-category">{project.category}</div><h3>{project.title}</h3><p>{project.description}</p><div className="project-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div>{project.note && <p className="project-note">{project.note}</p>}<div className="project-links"><Link to={'/projects/' + project.slug} className="text-link">Case study <ArrowRight size={14} /></Link><a href={project.github} target="_blank" rel="noreferrer" aria-label={project.title + ' on GitHub'}><Github size={17} /></a>{project.demo && <a href={project.demo} target="_blank" rel="noreferrer" aria-label={project.title + ' live demo'}><ExternalLink size={16} /></a>}</div></div>
  </motion.article>
}

function GitHubMini() {
  const [count, setCount] = useState<number | null>(null)
  useEffect(() => { fetchGitHubData().then(data => setCount(data.profile.public_repos)).catch(() => setCount(null)) }, [])
  return <a className="repo-float glass-card" href={profile.github} target="_blank" rel="noreferrer"><span className="repo-icon"><Github size={17} /></span><span><small>Public repositories</small><strong>{count === null ? 'Explore GitHub' : count}</strong></span><ArrowUp size={14} /></a>
}

function GitHubSection() {
  const [data, setData] = useState<{ profile: GitHubProfile; repos: GitHubRepo[] } | null>(null)
  const [error, setError] = useState(false)
  useEffect(() => { fetchGitHubData().then(setData).catch(() => setError(true)) }, [])
  return <section className="github-section section-wrap" id="github"><div className="github-heading"><SectionHeading eyebrow="Open source, in progress" title="Around GitHub" text="A live look at public repositories and recent activity." /><a className="button button-outline" href={profile.github} target="_blank" rel="noreferrer">Visit my GitHub <ExternalLink size={15} /></a></div>
    <div className="github-stats">{[['Public repos', data?.profile.public_repos], ['Followers', data?.profile.followers], ['Following', data?.profile.following]].map(([label, value]) => <div className="github-stat glass-card" key={String(label)}><span>{label}</span><strong>{value === undefined ? '—' : value}</strong></div>)}</div>
    <div className="repo-list">{error ? <div className="repo-empty glass-card">GitHub details are temporarily unavailable. <a href={profile.github} target="_blank" rel="noreferrer">View profile <ArrowRight size={14} /></a></div> : data ? data.repos.slice(0, 4).map(repo => <a className="repo-row" href={repo.html_url} target="_blank" rel="noreferrer" key={repo.name}><Github size={16} /><span className="repo-name">{repo.name}</span><span className="repo-description">{repo.description || 'Public repository'}</span><span className="repo-language">{repo.language || '—'}</span><span className="repo-updated">{new Date(repo.updated_at).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}</span><ArrowUp size={14} /></a>) : Array.from({ length: 4 }, (_, i) => <div className="repo-row skeleton" key={i}><i /><i /><i /><i /></div>)}</div><div className="contribution-link"><span>Contribution history</span><a href={profile.github} target="_blank" rel="noreferrer">View my GitHub contribution graph <ExternalLink size={13} /></a></div>
  </section>
}

function ResumeSection() {
  const [available, setAvailable] = useState<boolean | null>(null)
  useEffect(() => { fetch(profile.resume, { method: 'HEAD' }).then(response => setAvailable(response.ok)).catch(() => setAvailable(false)) }, [])
  return <section className="resume-section section-wrap" id="resume"><div className="resume-copy"><span className="eyebrow">A little more detail</span><h2>My resume</h2><p>Education, skills and project experience in one place.</p>{available && <a className="button button-gradient" href={profile.resume} download>Download PDF <ArrowDown size={15} /></a>}</div><div className="resume-preview glass-card">{available === false ? <p>The resume preview is unavailable right now.</p> : <iframe src={profile.resume + '#toolbar=0&navpanes=0'} title="Nandana R resume preview" />}</div></section>
}

function CreativeSection() {
  const categories = ['All', 'Photography', 'Video', 'Design']
  const [selected, setSelected] = useState('All')
  const [lightbox, setLightbox] = useState<{ title: string; category: string; tone: string } | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!lightbox) return
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()
    const handleKeys = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightbox(null)
      if (event.key === 'Tab') { event.preventDefault(); closeButtonRef.current?.focus() }
    }
    window.addEventListener('keydown', handleKeys)
    return () => { window.removeEventListener('keydown', handleKeys); document.body.style.overflow = previousOverflow; previousFocus?.focus() }
  }, [lightbox])
  const pieces = creativePieces
  const visible = selected === 'All' ? pieces : pieces.filter(item => item.category === selected)
  return <section className="creative section-wrap" id="creative"><SectionHeading eyebrow="Outside the editor" title="A creative corner" text="Photography, video and visual experiments that keep my eye curious." /><div className="creative-filters">{categories.map(category => <button className={selected === category ? 'filter active' : 'filter'} onClick={() => setSelected(category)} key={category}>{category}</button>)}</div><div className="creative-grid">{visible.map(item => <button className={'creative-tile ' + item.tone} key={item.title} onClick={event => { event.currentTarget.focus(); setLightbox(item) }} aria-label={'Open ' + item.title + ' preview'}><span className="creative-scene"><span className="scene-shape" /><span className="scene-sun" /><span className="scene-grain" /></span><span className="creative-caption"><span>{item.category}</span><strong>{item.title}</strong><span className="creative-placeholder">Personal work coming soon</span></span></button>)}</div><p className="quiet-note">The artwork above is a visual placeholder. Original pieces will appear here as they’re added.</p><AnimatePresence>{lightbox && <motion.div className="lightbox-backdrop" role="dialog" aria-modal="true" aria-label={lightbox.title + ' preview'} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={event => { if (event.target === event.currentTarget) setLightbox(null) }}><button className={'lightbox-art ' + lightbox.tone} tabIndex={-1} onClick={() => setLightbox(null)} aria-label="Close artwork preview"><span className="creative-scene"><span className="scene-shape" /><span className="scene-sun" /><span className="scene-grain" /></span><span className="creative-caption"><span>{lightbox.category}</span><strong>{lightbox.title}</strong><span className="creative-placeholder">Personal work coming soon</span></span></button><button ref={closeButtonRef} className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Close preview"><X /></button></motion.div>}</AnimatePresence></section>
}

function ContactSection() {
  const [status, setStatus] = useState('')
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!profile.email) { setStatus('Email contact is not configured yet. Reach out through LinkedIn or GitHub.'); return }
    const form = new FormData(event.currentTarget)
    const subject = encodeURIComponent(String(form.get('subject')))
    const body = encodeURIComponent('From: ' + form.get('name') + ' (' + form.get('email') + ')\n\n' + form.get('message'))
    window.location.href = 'mailto:' + profile.email + '?subject=' + subject + '&body=' + body
    setStatus('Your email app should open with this message ready to send.')
  }
  return <section className="contact-section section-wrap" id="contact"><div className="contact-panel"><div className="contact-copy"><span className="eyebrow">Have an idea?</span><h2>Let’s make<br />something <em>matter.</em></h2><p>Open to internships, collaborations, and interesting conversations. I’d love to hear what you’re working on.</p><div className="contact-socials"><a href={profile.github} target="_blank" rel="noreferrer"><Github />GitHub <ArrowUp size={13} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin />LinkedIn <ArrowUp size={13} /></a></div></div><form className="contact-form" onSubmit={handleSubmit}><label>Your name<input name="name" required autoComplete="name" placeholder="Jane Doe" /></label><label>Email address<input name="email" type="email" required autoComplete="email" placeholder="jane@example.com" /></label><label>Subject<input name="subject" required placeholder="A quick hello" /></label><label>Message<textarea name="message" required rows={4} placeholder="Tell me a little about it…" /></label><button className="button button-gradient" type="submit">Prepare message <ArrowRight size={16} /></button>{status && <p className="form-status" role="status">{status}</p>}</form></div><p className="contact-email">Currently based in {profile.location}</p></section>
}

function JournalSection() {
  return <section className="journal section-wrap" id="journal"><SectionHeading eyebrow="Notes from the process" title={articles.length ? 'Learning in public' : 'A journal, soon'} text="Ideas and lessons from projects, study and creative experiments." />{articles.length ? <div className="article-list">{articles.map(article => <Link className="article-card glass-card" to={'/journal/' + article.slug} key={article.slug}><span className="eyebrow">LEARNING JOURNAL</span><h3>{article.title}</h3><span className="text-link">Read article <ArrowRight size={14} /></span></Link>)}</div> : <div className="journal-card glass-card"><div className="journal-symbol">✳</div><div><span className="eyebrow">IN THE WORKS</span><h3>Good notes take time.</h3><p>Writing about Python, AI, full-stack projects, hackathons and the lessons between them. Check back soon.</p></div><span className="coming-soon">Coming soon</span></div>}</section>
}

function ArticlePage() {
  const { pathname } = useLocation()
  const slug = pathname.split('/').pop()
  const article = articles.find(item => item.slug === slug)
  if (!article) return <NotFound />
  return <main className="article-page section-wrap"><a href="/#journal" className="text-link case-back"><ArrowLeft size={15} /> Back to journal</a><article className="markdown-article"><span className="eyebrow">LEARNING JOURNAL</span><h1>{article.title}</h1><Suspense fallback={<p>Loading article…</p>}><ReactMarkdown>{article.content}</ReactMarkdown></Suspense></article></main>
}

function ProjectPage() {
  const { pathname } = useLocation()
  const slug = pathname.split('/').pop()
  const project = projects.find(item => item.slug === slug)
  if (!project) return <NotFound />
  return <main className="case-page section-wrap"><a href="/#projects" className="text-link case-back"><ArrowLeft size={15} /> All projects</a><div className="case-hero"><span className="eyebrow">{project.category} · CASE STUDY</span><h1>{project.title}</h1><p>{project.description}</p><div className="project-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div><div className="case-links"><a className="button button-gradient" href={project.github} target="_blank" rel="noreferrer">View repository <Github size={16} /></a>{project.demo && <a className="button button-outline" href={project.demo} target="_blank" rel="noreferrer">Live demo <ExternalLink size={15} /></a>}</div></div><div className="case-content"><article className="glass-card"><span className="eyebrow">01 · THE PROBLEM</span><h2>What it explores</h2><p>{project.problem}</p></article><article className="glass-card"><span className="eyebrow">02 · PROPOSED SOLUTION</span><h2>Solution & architecture</h2><p>Architecture and implementation details will be documented after repository review.</p></article><article className="glass-card"><span className="eyebrow">03 · KEY FEATURES</span><h2>What it does</h2><p>Feature details are being reviewed against the current project implementation.</p></article><article className="glass-card"><span className="eyebrow">04 · TECHNOLOGIES</span><h2>Project toolkit</h2><p>{project.stack.join(' · ')}</p></article><article className="glass-card"><span className="eyebrow">05 · CONTRIBUTIONS</span><h2>My role</h2><p>{project.note || 'Individual contribution details will be added as the project case study is documented.'}</p></article><article className="glass-card"><span className="eyebrow">06 · TECHNICAL CHALLENGES</span><h2>What I worked through</h2><p>Technical challenges will be added after reviewing the implementation and confirming project contributions.</p></article><article className="glass-card"><span className="eyebrow">07 · VERIFIED RESULTS</span><h2>Outcomes</h2><p>Verified outcomes will be listed when supporting information is available.</p></article><article className="glass-card"><span className="eyebrow">08 · SCREENSHOTS</span><h2>Project views</h2><p>Screenshots will be added after project images are prepared.</p></article><article className="glass-card"><span className="eyebrow">09 · FUTURE IMPROVEMENTS</span><h2>What comes next</h2><p>Future improvements will be documented after reviewing the current implementation.</p></article></div></main>
}

function NotFound() { return <main className="not-found"><span className="eyebrow">404 · PAGE NOT FOUND</span><h1>Looks like a side quest.</h1><p>The page you’re looking for isn’t here.</p><Link className="button button-gradient" to="/">Back home <ArrowRight size={15} /></Link></main> }

export default App
