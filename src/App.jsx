import React, { useState } from 'react'
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Check, ChevronRight,
  Code2, Copy, Github, Linkedin, Mail, Menu, X,
} from 'lucide-react'

const github = 'https://github.com/MhmdrzAk'
const linkedin = 'https://www.linkedin.com/in/mohammad-reza-akbari-341487242'
const email = 'morezak07@gmail.com'
const profile = `${import.meta.env.BASE_URL}profile.jpg`

const projects = [
  {
    number: '01',
    name: 'FilmFinder',
    category: 'Full-stack / Recommendation engine',
    description: 'A film discovery app that turns the movies you love into a personalized watchlist, with explainable match scores and shareable lists.',
    tags: ['Django REST', 'React', 'Tailwind'],
    href: `${github}/FilmFinder`,
    visual: 'film',
    label: 'THE FEATURED BUILD',
  },
  {
    number: '02',
    name: 'Nivora',
    category: 'Backend / Web application',
    description: 'A full-featured Django blog platform with authentication, publishing, comments, bookmarks, and user profiles.',
    tags: ['Django', 'Python', 'PostgreSQL'],
    href: `${github}/Nivora`,
    visual: 'nivora',
    label: 'CONTENT & COMMUNITY',
  },
  {
    number: '03',
    name: 'Interior Design',
    category: 'Frontend / Website',
    description: 'A Persian RTL studio website with a filterable portfolio, services, testimonials, and a responsive layout.',
    tags: ['React', 'Vite', 'RTL'],
    href: `${github}/Interior-design`,
    visual: 'interior',
    label: 'DIGITAL EXPERIENCE',
  },
]

const moreProjects = [
  { number: '04', name: 'Institution', category: 'Website', href: `${github}/Institution` },
  { number: '05', name: 'Soltan Barber', category: 'Barbershop website', href: `${github}/Soltan-barber` },
  { number: '06', name: 'Watch Sales', category: 'Storefront website', href: `${github}/Watch-sales` },
]

const skillGroups = [
  { number: '01', title: 'Backend & data', skills: ['Python', 'Django REST Framework', 'Django SSR', 'PostgreSQL'] },
  { number: '02', title: 'Tools & deployment', skills: ['Nginx', 'Git & GitHub', 'C++'] },
  { number: '03', title: 'Productivity', skills: ['MS Word', 'MS Excel'] },
]

function Logo() {
  return <a className="brand" href="#home" aria-label="Mohammad Reza Akbari, back to top"><span className="brand-mark">M<span>.</span></span><span className="brand-name">Mohammad Reza<br />Akbari<span className="brand-dot">.</span></span></a>
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const close = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo />
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          <a onClick={close} href="#about"><span>01.</span> About</a>
          <a onClick={close} href="#work"><span>02.</span> Work</a>
          <a onClick={close} href="#skills"><span>03.</span> Skills</a>
          <a onClick={close} href="#contact"><span>04.</span> Contact</a>
          <a onClick={close} className="nav-mobile-cta" href={`mailto:${email}`}>Let's talk <ArrowUpRight size={16} /></a>
        </nav>
        <a className="header-cta" href={`mailto:${email}`}>Let's talk <ArrowUpRight size={16} strokeWidth={2} /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  )
}

function ProjectVisual({ type }) {
  if (type === 'film') {
    return (
      <div className="project-visual visual-film" aria-hidden="true">
        <div className="visual-topline"><span>FILMFINDER / DISCOVER</span><span>✦ FOR YOUR NEXT WATCH</span></div>
        <div className="film-art">
          <div className="film-orb film-orb-one" /><div className="film-orb film-orb-two" />
          <div className="film-art-caption"><span>THE PERFECT FILM IS OUT THERE</span><strong>Find your<br /><i>next favorite.</i></strong><span className="film-small-cta">EXPLORE FILMS <ArrowUpRight size={10} /></span></div>
        </div>
        <div className="film-bottom"><span>01 / PERSONALIZED DISCOVERY</span><span>✳ 96% MATCH</span></div>
      </div>
    )
  }
  if (type === 'nivora') {
    return (
      <div className="project-visual visual-nivora" aria-hidden="true">
        <div className="nivora-nav"><span>nivora<span className="lime-text">.</span></span><span>EXPLORE &nbsp;&nbsp; STORIES &nbsp;&nbsp; ABOUT</span></div>
        <div className="nivora-body"><div className="nivora-label">A SPACE FOR IDEAS AND STORIES</div><div className="nivora-headline">Words worth<br /><em>sharing.</em></div><div className="nivora-line" /><div className="nivora-text">A home for thoughts, perspectives,<br />and everything in between.</div></div>
        <div className="nivora-corner">N / 01</div>
      </div>
    )
  }
  return (
    <div className="project-visual visual-interior" aria-hidden="true">
      <div className="interior-panel"><div className="interior-window"><div className="interior-sun" /></div><div className="interior-furniture"><div className="furniture-back" /><div className="furniture-seat" /><div className="furniture-leg l" /><div className="furniture-leg r" /></div><div className="interior-vase" /></div>
      <div className="interior-overlay"><span>SPACE / FORM / FEELING</span><strong>Designing spaces<br />that feel like <i>home.</i></strong><span>INTERIOR STUDIO &nbsp; ↗</span></div>
    </div>
  )
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <a className="project-image-link" href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.name} on GitHub`}>
        <ProjectVisual type={project.visual} />
        <span className="project-hover-arrow"><ArrowUpRight size={23} /></span>
      </a>
      <div className="project-info">
        <div className="project-info-top"><span className="mono eyebrow">{project.number} / {project.label}</span><span className="mono project-type">{project.category}</span></div>
        <div className="project-title-line"><h3>{project.name}</h3><a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} on GitHub`}><ArrowUpRight size={25} /></a></div>
        <p>{project.description}</p>
        <div className="project-tags flex flex-wrap">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      </div>
    </article>
  )
}

function App() {
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <>
      <Header />
      <main>
        <section id="home" className="hero">
          <div className="hero-grid-pattern" />
          <div className="container hero-inner">
            <div className="hero-content">
              <div className="availability"><span className="availability-pulse" /> OPEN TO NEW OPPORTUNITIES <span className="availability-end">✳</span></div>
              <div className="hero-intro mono"><span className="lime-text">// HELLO, I'M</span><span>DEVELOPER & CREATOR</span></div>
              <h1>Mohammad<br /><span className="hero-name-second">Reza <span className="outline-text">Akbari</span><span className="hero-period">.</span></span></h1>
              <div className="hero-copy-row"><div className="hero-copy-rule" /><p>I build the <strong>logic behind</strong> great digital experiences — from robust Django backends to interfaces people love using.</p></div>
              <div className="hero-actions"><a className="button-primary" href="#work">Explore my work <ArrowUpRight size={18} /></a><a className="button-text" href={`mailto:${email}`}>Get in touch <ArrowRight size={18} /></a></div>
            </div>
            <div className="hero-portrait-area">
              <div className="portrait-outer">
                <div className="portrait-glow" />
                <div className="portrait-frame"><img src={profile} alt="Portrait of Mohammad Reza Akbari" /></div>
                <div className="portrait-corner corner-tl" /><div className="portrait-corner corner-br" />
                <div className="portrait-stamp"><span>BUILDING<br />WHAT'S<br />NEXT</span><ArrowUpRight size={23} /></div>
              </div>
              <span className="portrait-side-label mono">MOHAMMAD REZA AKBARI — PORTFOLIO / 2026</span>
              <div className="portrait-caption mono"><span>FIG. 01 — THE HUMAN BEHIND THE CODE</span><span>↗ 01 / 04</span></div>
            </div>
          </div>
          <div className="container hero-bottom"><a href="#about" className="scroll-cue mono">SCROLL TO EXPLORE <ArrowDown size={16} /></a><div className="hero-socials"><a href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18} /></a><a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a><a href={`mailto:${email}`} aria-label="Email"><Mail size={18} /></a></div></div>
        </section>

        <div className="ticker" aria-label="Areas of expertise"><div className="ticker-track">{[0, 1, 2, 3].map(n => <span key={n}>PYTHON <b>✳</b> DJANGO <b>✳</b> REST APIS <b>✳</b> POSTGRESQL <b>✳</b> CREATIVE PROBLEM SOLVING <b>✳</b> </span>)}</div></div>

        <section id="about" className="section about-section">
          <div className="container">
            <div className="section-label"><span className="section-index">01 / 04</span><span>THE PERSON BEHIND THE PIXELS</span><span className="section-label-line" /></div>
            <div className="about-layout"><div><h2 className="section-heading">A little about<br /><span className="heading-serif">who I am<span className="lime-text">.</span></span></h2></div><div className="about-content"><span className="about-asterisk">✳</span><p className="about-lead">I’m Mohammad Reza — a developer who enjoys turning complex problems into <span>simple, useful experiences.</span></p><p>My focus is Python and Django: building reliable backends, thoughtful APIs, and server-rendered applications. I bring problem-solving, teamwork, clear communication, and adaptability to every project, making technology feel intuitive to the person on the other side of the screen.</p><a className="inline-link" href={github} target="_blank" rel="noopener noreferrer">More about me on GitHub <ArrowUpRight size={18} /></a></div></div>
            <div className="about-facts"><div><span className="fact-icon"><Code2 size={22} /></span><span className="fact-title">Backend-minded</span><span className="fact-copy">Clean architecture, reliable APIs.</span></div><div><span className="fact-icon">✳</span><span className="fact-title">Detail-driven</span><span className="fact-copy">The little things make the difference.</span></div><div><span className="fact-icon"><ArrowUpRight size={22} /></span><span className="fact-title">Always building</span><span className="fact-copy">Curious by nature, learning by doing.</span></div></div>
          </div>
        </section>

        <section id="work" className="section work-section">
          <div className="container">
            <div className="section-label"><span className="section-index">02 / 04</span><span>A SELECTION OF THINGS I'VE BUILT</span><span className="section-label-line" /></div>
            <div className="work-heading-row"><h2 className="section-heading">Selected <span className="heading-serif">work<span className="lime-text">.</span></span></h2><p>A few projects where ideas became something real. Built with curiosity, code, and care.</p></div>
            <div className="projects-grid"><ProjectCard project={projects[0]} /><div className="projects-secondary"><ProjectCard project={projects[1]} /><ProjectCard project={projects[2]} /></div></div>
            <div className="more-work"><div className="more-work-header"><span className="mono">MORE FROM THE ARCHIVE</span><span className="mono">04 — 06</span></div>{moreProjects.map(item => <a className="archive-row" href={item.href} target="_blank" rel="noopener noreferrer" key={item.number}><span className="mono archive-num">{item.number}</span><span className="archive-name">{item.name}</span><span className="archive-category">{item.category}</span><span className="archive-arrow"><ArrowUpRight size={22} /></span></a>)}</div>
            <a className="all-projects-link" href={`${github}?tab=repositories`} target="_blank" rel="noopener noreferrer">See all repositories on GitHub <ArrowUpRight size={19} /></a>
          </div>
        </section>

        <section id="skills" className="section skills-section">
          <div className="container"><div className="section-label"><span className="section-index">03 / 04</span><span>MY TOOLKIT</span><span className="section-label-line" /></div><div className="skills-layout"><div className="skills-intro"><h2 className="section-heading">Things I<br /><span className="heading-serif">work with<span className="lime-text">.</span></span></h2><p>Tools are only part of the story. Here’s what I use to turn an idea into a working product.</p><div className="skills-decoration" aria-hidden="true">✳</div></div><div className="skill-groups">{skillGroups.map(group => <div className="skill-group" key={group.number}><div className="skill-group-heading"><span className="mono lime-text">{group.number} /</span><h3>{group.title}</h3><ArrowDownRight size={19} /></div><div className="skill-pills flex flex-wrap">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div></div>)}</div></div></div>
        </section>

        <section id="contact" className="contact-section"><div className="container"><div className="section-label"><span className="section-index">04 / 04</span><span>LET'S MAKE SOMETHING HAPPEN</span><span className="section-label-line" /></div><div className="contact-content"><div className="contact-kicker"><span className="availability-pulse" /> HAVE A PROJECT IN MIND?</div><h2>Let's build<br /><span className="heading-serif">something <span className="outline-text">great.</span></span></h2><p>Have an idea, a question, or just want to say hello? My inbox is open.</p><a className="contact-button" href={`mailto:${email}`}>Start a conversation <ArrowUpRight size={25} /></a></div><div className="contact-bottom"><div><span className="mono contact-mini-label">OR REACH ME DIRECTLY</span><button className="email-copy" onClick={copyEmail} title="Copy email address">{email} {copied ? <Check size={18} /> : <Copy size={18} />}</button><span className="copy-feedback" role="status">{copied ? 'Copied to clipboard!' : '\u00a0'}</span></div><div className="contact-social-links"><a href={github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={17} /></a><a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={17} /></a></div></div></div></section>
      </main>
      <footer className="site-footer"><div className="container footer-inner"><Logo /><span>© {new Date().getFullYear()} Mohammad Reza Akbari. Built with care.</span><a href="#home">Back to top <ChevronRight className="back-top-arrow" size={16} /></a></div></footer>
    </>
  )
}

export default App
