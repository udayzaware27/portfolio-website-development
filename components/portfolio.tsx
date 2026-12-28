'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import IplDashboardPreview from '@/components/ipl-dashboard-preview'
import InteractiveEffects from '@/components/interactive-effects'
import GitHubDashboard from '@/components/github-dashboard'
import { useEffect, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Database,
  Eye,
  FileText,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  X,
} from 'lucide-react'

const profile = {
  github: 'https://github.com/udayzaware27',
  linkedin: 'https://www.linkedin.com/in/udaykumar-zaware27',
  email: 'mailto:udayzaware09@gmail.com',
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'))
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id)
      })
    }, { rootMargin: '-20% 0px -65% 0px', threshold: 0 })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function closeMenuOnWideScreen() {
      if (window.innerWidth > 760) setMenuOpen(false)
    }

    window.addEventListener('resize', closeMenuOnWideScreen)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('resize', closeMenuOnWideScreen)
    }
  }, [menuOpen])

  const leftNavigation = ['About', 'Experience', 'Projects']
  const rightNavigation = ['GitHub', 'Skills', 'Education', 'Contact']

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <nav id="primary-navigation" className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
        <div className="nav-group nav-group-left">
          {leftNavigation.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} aria-current={activeSection === item.toLowerCase() ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{item}{activeSection === item.toLowerCase() && <motion.span className="nav-active-indicator" layoutId={reducedMotion ? undefined : 'nav-indicator'} transition={{ duration: reducedMotion ? 0 : 0.3 }} aria-hidden="true" />}</a>
          ))}
        </div>
        <div className="nav-group nav-group-right">
          {rightNavigation.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} aria-current={activeSection === item.toLowerCase() ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{item}{activeSection === item.toLowerCase() && <motion.span className="nav-active-indicator" layoutId={reducedMotion ? undefined : 'nav-indicator'} transition={{ duration: reducedMotion ? 0 : 0.3 }} aria-hidden="true" />}</a>
          ))}
          <a className="nav-resume" href="#contact" onClick={() => setMenuOpen(false)}>Let&apos;s connect <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </nav>
      <a className="brand" href="#home" aria-label="Udaykumar Zaware, home">
        <span className="brand-mark">UZ</span>
        <span className="brand-name">DATA · COMPUTER VISION · AI</span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <span className="reading-progress" aria-hidden="true" />
    </header>
  )
}

function Hero() {
  return (
    <section className="hero page-wrap" id="home">
      <div className="hero-atmosphere" aria-hidden="true"><span /><span /><span /><span /><span /><span /></div>
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-mark" /> COMPUTER ENGINEERING STUDENT</p>
        <h1>Hi, I&apos;m<br /><em>Udaykumar</em><br /><em>Zaware.</em></h1>
        <h2 className="hero-role">Data Analytics <span>·</span> AI &amp; Computer Vision</h2>
        <p className="hero-intro">
          I specialize in transforming raw data into meaningful insights and interactive dashboards. I also develop Computer Vision solutions using Python, OpenCV, and YOLO, focusing on object detection, tracking, model training, and evaluation. I enjoy combining analytical thinking with AI to build practical, data-driven solutions.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">See my work <ArrowDownRight aria-hidden="true" /></a>
          <a className="button button-outline" href="#contact">Get in touch <ArrowUpRight aria-hidden="true" /></a>
          <a className="button button-resume" href="https://drive.google.com/file/d/11wCSSbmobhnm0y3DqAI-Sk2cBXSA90my/view?usp=sharing" target="_blank" rel="noopener noreferrer" aria-label="View résumé (opens in a new tab)"><FileText aria-hidden="true" /> Resume <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
      <div className="hero-visual-wrap">
        <article className="profile-card">
          <div className="profile-summary">
            <div className="profile-monogram" aria-hidden="true">UZ</div>
            <div className="profile-copy">
              <h2>Udaykumar Zaware</h2>
              <p>Computer Engineering Student</p>
              <span className="profile-location"><MapPin aria-hidden="true" />Pune, India</span>
            </div>
          </div>
          <div className="code-card" aria-label="A snapshot of my work">
            <div className="code-titlebar"><span className="window-dots"><i /><i /><i /></span><span>about-me.js</span><span className="code-titlebar-note">A QUICK INTRO</span></div>
            <pre><code><span className="code-keyword">const</span> profile = {'{'}<br />  name: <span className="code-string">&quot;Udaykumar Nandkumar Zaware&quot;</span>,<br />  location: <span className="code-string">&quot;Pune, India&quot;</span>,<br />  technologies: [<br />    <span className="code-string">&quot;SQL&quot;</span>, <span className="code-string">&quot;Power BI&quot;</span>, <span className="code-string">&quot;Python&quot;</span>,<br />    <span className="code-string">&quot;ML Fundamentals&quot;</span>, <span className="code-string">&quot;YOLO&quot;</span>, <span className="code-string">&quot;OpenCV&quot;</span>,<br />    <span className="code-string">&quot;Pandas&quot;</span>, <span className="code-string">&quot;NumPy&quot;</span><br /> <span className="code-string">&quot;Matplotlib&quot;</span>  ]<br />{'}'}</code></pre>
          </div>
          <div className="profile-links">
            <a href={profile.github} target="_blank" rel="noreferrer"><span>GitHub</span><ArrowUpRight aria-hidden="true" /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><span>LinkedIn</span><ArrowUpRight aria-hidden="true" /></a>
          </div>
        </article>
      </div>
      <a className="hero-scroll" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown aria-hidden="true" /></a>
      <SkillsMarquee />
    </section>
  )
}

function SectionHeading({ index, label, title, detail }: { index: string; label: string; title: ReactNode; detail?: string }) {
  return (
    <div className="section-heading reveal-item">
      <div className="section-label"><span>{index}</span><i />{label}</div>
      <div className="section-heading-row"><h2>{title}</h2>{detail && <p>{detail}</p>}</div>
    </div>
  )
}

const focusAreas = [
  { icon: <Database aria-hidden="true" />, title: 'Data Analysis & BI', text: 'Clean, query, and shape data into dashboards and clear business takeaways.' },
  { icon: <Eye aria-hidden="true" />, title: 'AI & Computer Vision', text: 'Build hands-on experience with image labelling, object detection, tracking, and counting using computer-vision tools.' }
]

function About() {
  return (
    <section className="about section-space page-wrap" id="about">
      <SectionHeading index="01" label="A BIT ABOUT ME" title={<>Curiosity, <em>put to work.</em></>} detail="I like the part where a messy problem starts to become clear." />
      <div className="about-grid">
        <div className="about-copy reveal-item">
          <p className="about-lede">The interesting work often happens between the data and the decision.</p>
          <p>I&apos;m a Computer Engineering student at Modern Education Society's Wadia College of Engineering, Pune, graduating in 2027. I enjoy solving practical problems through data analysis, from cleaning and exploring datasets to developing meaningful KPIs and building interactive dashboards that turn complex information into clear, actionable insights.

My experience also extends to Artificial Intelligence and Computer Vision, where I work with Python, NumPy, Pandas, OpenCV, and YOLO. I'm interested in developing practical solutions involving object detection, tracking, dataset preparation, model training, and evaluation using tools such as Roboflow.</p>
          <a className="inline-link" href="#experience">See what I&apos;m learning <ArrowRight aria-hidden="true" /></a>
        </div>
        <div className="focus-list">
          {focusAreas.map((area, index) => (
            <article className="focus-card reveal-item" key={area.title} style={{ '--stagger': `${index * 100}ms` } as CSSProperties}>
              <span className="focus-number">0{index + 1}</span>
              <span className="focus-icon">{area.icon}</span>
              <div><h3>{area.title}</h3><p>{area.text}</p></div>
              <ArrowUpRight className="focus-arrow" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const projects = [
  {
    number: '01', category: 'DATA ANALYTICS', title: 'Sales dashboard, end to end',
    description: 'An Excel dashboard revealing sales patterns across regions, products, and months.',
    approach: 'Power Query, Pivot Tables, and KPI views turn raw transactions into clear trends.',
    tools: ['Excel', 'Power Query', 'Pivot Tables'], href: 'https://github.com/udayzaware27/EXCEL-End-To-End-Dashboard', art: 'sales',
  },
  {
    number: '02', category: 'BUSINESS INTELLIGENCE', title: 'IPL data, made explorable',
    description: 'A Power BI dashboard exploring IPL teams, players, and season trends.',
    approach: 'DAX measures and filters support quick player and team comparisons.',
    tools: ['Power BI', 'DAX', 'Data visualization'], href: 'https://github.com/udayzaware27/IPL-Data-Analysis-PowerBI', art: 'ipl',
  },
  {
    number: '03', category: 'COMPUTER VISION', title: 'VisionFit-AI',
    description: 'A computer vision fitness concept built around pose-based exercise tracking.',
    approach: 'YOLO-Pose supports movement recognition and repetition tracking experiments.',
    tools: ['Python', 'YOLO-Pose'], href: 'https://github.com/udayzaware27/VisionFit-AI', art: 'vision',
  },
  {
    number: '04', category: 'SQL / DATA MODELLING', title: 'Online bookstore analysis',
    description: 'A PostgreSQL case study exploring bookstore customers, orders, and revenue.',
    approach: 'Joins, subqueries, and aggregates answer practical business questions.',
    tools: ['PostgreSQL', 'SQL', 'Subqueries'], href: 'https://github.com/udayzaware27/SQL_Online_Bookstore_Analysis', art: 'database',
  }


]

const projectVisuals: Record<string, { src: string; label: string }> = {
  sales: { src: '/project-images/sales-analytics.png', label: 'EXCEL · SALES ANALYTICS' },
  database: { src: '/project-images/bookstore-sql.png', label: 'POSTGRESQL · BOOKSTORE' },
  vision: { src: '/project-images/vision-fitness.png', label: 'POSE TRACKING · YOLO-POSE' },
}

function ProjectArtwork({ type }: { type: string }) {
  if (type === 'ipl') {
    return (
      <div className="project-art project-art-ipl">
        <IplDashboardPreview />
      </div>
    )
  }

  const visual = projectVisuals[type]

  return (
    <div className="project-art" aria-hidden="true">
      <Image
        src={visual.src}
        alt=""
        fill
        sizes="(max-width: 760px) 100vw, 50vw"
        className="project-photo"
        loading={type === 'sales' ? 'eager' : 'lazy'}
        fetchPriority={type === 'sales' ? 'high' : 'auto'}
      />
      {type === 'vision' && <div className="vision-tracking" aria-hidden="true"><span className="vision-box vision-box-one" /><span className="vision-box vision-box-two" /><span className="vision-scan" /></div>}
      <span className="project-art-label">{visual.label}</span>
    </div>
  )
}

function Projects() {
  return (
    <section className="projects section-space" id="projects">
      <div className="page-wrap">
        <SectionHeading index="02" label="SELECTED PROJECTS" title={<>Small questions.<br /><em>Useful answers.</em></>} detail="A few things I&apos;ve built while learning  artificial intelligence, analytics, databases, BI, and computer vision." />
        <div className="project-list">
          {projects.map((project, index) => (
            <article
              className="project-card reveal-item"
              key={project.number}
              style={{ '--stagger': `${index * 80}ms` } as CSSProperties}
              onPointerMove={(event) => {
                if (event.pointerType !== 'mouse') return
                const bounds = event.currentTarget.getBoundingClientRect()
                const x = (event.clientX - bounds.left) / bounds.width
                const y = (event.clientY - bounds.top) / bounds.height
                event.currentTarget.style.setProperty('--project-tilt-x', `${(0.5 - y) * 3}deg`)
                event.currentTarget.style.setProperty('--project-tilt-y', `${(x - 0.5) * 4}deg`)
              }}
              onPointerLeave={(event) => {
                event.currentTarget.style.removeProperty('--project-tilt-x')
                event.currentTarget.style.removeProperty('--project-tilt-y')
              }}
            >
              <span className="project-hover-label" aria-hidden="true">PROJECT {project.number}</span>
              <span className="project-corner project-corner-tl" aria-hidden="true" /><span className="project-corner project-corner-tr" aria-hidden="true" /><span className="project-corner project-corner-bl" aria-hidden="true" /><span className="project-corner project-corner-br" aria-hidden="true" />
              <ProjectArtwork type={project.art} />
              <div className="project-copy">
                <div className="project-meta"><span>{project.number} / 04</span><span>{project.category}</span></div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">{project.tools.map(tool => <span key={tool}>{tool}</span>)}</div>
                <a className="project-link" href={project.href} target="_blank" rel="noreferrer">View on GitHub <ArrowUpRight aria-hidden="true" /></a>
              </div>
            </article>
          ))}
        </div>
        <a className="all-projects-link" href={profile.github} target="_blank" rel="noreferrer">More experiments on GitHub <ArrowUpRight aria-hidden="true" /></a>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section className="experience section-space page-wrap" id="experience">
      <SectionHeading index="03" label="LEARNING IN PRACTICE" title={<>A first step into <em>AI.</em></>} detail="Hands-on computer vision experience at AI Unika Technologies." />
      <article className="experience-card reveal-item">
        <div className="experience-date">23 MAY 2026 <span>—</span> 30 NOVEMBER 2026</div>
        <div className="experience-main">
          <p className="experience-kicker">AI INTERNSHIP <span className="status-dot" /> COMPLETED · PUNE, INDIA</p>
          <h3>AI Intern <span>at</span><br />AI Unika Technologies Pvt. Ltd.</h3>
          <p className="experience-description">Contributed to AI model development through dataset preparation, validation, object identification, categorization, and masking. Worked with Python, YOLO, and Roboflow on object detection, tracking, model training, and evaluation. Contributed to Computer Vision projects involving road defect detection, city monitoring, vehicle detection for toll systems, and PPE detection.</p>
          <div className="experience-details"><span><Check aria-hidden="true" /> Performed object identification, classification, and masking.</span><span><Check aria-hidden="true" /> Prepared and validated datasets for model training.</span><span><Check aria-hidden="true" /> Built object detection and tracking workflows using Python, YOLO, OpenCV, and Roboflow.</span><span><Check aria-hidden="true" /> Trained YOLO models and evaluated performance using key metrics.</span><span><Check aria-hidden="true" /> Documented project workflows, model results, and technical findings through structured reports.</span></div>
        </div>
      </article>
    </section>
  )
}

const skillGroups = [
  { name: 'Programming & Python', items: ['Python', 'NumPy', 'Pandas'] },
  { name: 'Data Analytics', items: ['Data cleaning', 'Data preprocessing', 'EDA', 'Data aggregation'] },
  { name: 'SQL & Databases', items: ['SQL', 'PostgreSQL', 'Relational databases', 'Joins', 'Subqueries', 'CTEs', 'Window functions', 'Aggregate functions'] },
  { name: 'Data Visualization', items: ['Matplotlib', 'Seaborn'] },
  { name: 'Business Intelligence & Excel', items: ['Power BI', 'DAX', 'Interactive dashboards', 'Microsoft Excel', 'Power Query', 'Pivot tables', 'KPI calculations'] },
  { name: 'Machine Learning', items: ['Machine learning fundamentals', 'Scikit-learn', 'Model evaluation'] },
  { name: 'Computer Vision', items: ['OpenCV', 'YOLO', 'Roboflow', 'Image preprocessing', 'Object detection', 'Object tracking', 'Object labeling', 'Dataset preparation'] },
  { name: 'Tools & Workflow', items: ['Git', 'GitHub', 'pgAdmin', 'VS Code', 'Jupyter Notebook'] },
]

function SkillsMarquee() {
  const tickerSkills = skillGroups.flatMap((group) => group.items).filter((skill, index, all) => all.indexOf(skill) === index)
  return <div className="skills-marquee" aria-label="Skills"><div className="skills-marquee-track" aria-hidden="true">{[0, 1].map(copy => <div className="skills-marquee-set" key={copy}>{tickerSkills.map(skill => <span className="skills-marquee-item" key={`${copy}-${skill}`}>{skill}</span>)}</div>)}</div></div>
}

function Skills() {
  return (
    <section className="skills section-space" id="skills">
      <div className="page-wrap">
        <SectionHeading index="05" label="TOOLS I REACH FOR" title={<>A growing <em>toolkit.</em></>} detail="Eight practical skill areas, from data analysis and dashboards to computer vision." />
        <div className="skill-grid">
          {skillGroups.map((group, index) => (
            <article className="skill-card reveal-item" key={group.name} style={{ '--stagger': `${index * 90}ms` } as CSSProperties}>
              <span className="skill-index">0{index + 1} <i>—</i> {String(skillGroups.length).padStart(2, '0')}</span>
              <h3>{group.name}</h3>
              <div className="tag-list">{group.items.map(item => <span key={item}>{item}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const certifications = [
  { title: 'SQL (PostgreSQL) Mastery', href: 'https://drive.google.com/file/d/123n1DNwMA-D2gfShnphz4WZlqI0t1tIo/view?usp=sharing' },
  { title: 'Power Query Mastery', href: 'https://drive.google.com/file/d/15if48WbsRxsPVd8XZ95E_yPlnl-pX2iq/view?usp=sharing' },
  { title: 'Advanced Excel Mastery', href: 'https://drive.google.com/file/d/1DAwGk9oHkqnLtqKSKM2747Xm1NoMwqfH/view?usp=sharing' },
  { title: 'Git & GitHub — Master Version Control', href: 'https://drive.google.com/file/d/1UxwN2DOab_a6ibM-LaND76sWsqUTKYu8/view?usp=sharing' },
]

function Education() {
  return (
    <section className="education section-space page-wrap" id="education">
      <SectionHeading index="06" label="EDUCATION & COURSES" title={<>Learning is the <em>long game.</em></>} />
      <div className="education-grid">
        <div className="education-list">
          <article className="education-item reveal-item"><span className="education-years">2023 — 2027</span><div><span className="education-type">BACHELOR OF ENGINEERING</span><h3>Computer Engineering</h3><p>Modern Education Society&apos;s Wadia College of Engineering, Pune</p><small>Savitribai Phule Pune University</small></div></article>
          <article className="education-item reveal-item"><span className="education-years">2023</span><div><span className="education-type">HIGHER SECONDARY · SCIENCE (PCM)</span><h3>Kondiram Sadashiv Kshirsagar Junior College</h3><p>Bhigwan, Indapur, Pune</p></div></article>
        </div>
        <div className="cert-list reveal-item"><div className="cert-heading"><span>COMPLETED COURSES</span><span>04</span></div>{certifications.map((item, index) => <a className="cert-item" key={item.title} href={item.href} target="_blank" rel="noreferrer" aria-label={`View certificate: ${item.title}`}><span>0{index + 1}</span><p>{item.title}</p><ArrowUpRight aria-hidden="true" /></a>)}</div>
      </div>
    </section>
  )
}

function Contact() {
  const [isSending, setIsSending] = useState(false)
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isSending) return

    const form = event.currentTarget
    const formData = new FormData(form)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const phone = String(formData.get('phone') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()

    if (!name || !email || !message) {
      setFeedback({ type: 'error', message: 'Please complete the required fields.' })
      return
    }

    setIsSending(true)
    setFeedback(null)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          message,
          website: String(formData.get('website') ?? ''),
        }),
      })
      const result = await response.json().catch(() => null) as { success?: unknown; error?: unknown } | null

      if (!response.ok || result?.success !== true) {
        throw new Error(typeof result?.error === 'string' ? result.error : 'We could not send your message. Please try again.')
      }

      form.reset()
      setFeedback({
        type: 'success',
        message: "Thank you for reaching out! Your message has been sent successfully. I'll get back to you soon.",
      })
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error instanceof Error ? error.message : 'We could not send your message. Please try again.',
      })
    } finally {
      setIsSending(false)
    }
  }

  return (
    <section className="contact section-space" id="contact">
      <div className="page-wrap contact-inner">
        <div className="contact-summary">
          <div className="contact-copy reveal-item">
            <p className="section-label"><span>07</span><i /> SAY HELLO</p>
            <h2>Have a good<br />question? <em>Let&apos;s talk.</em></h2>
            <p>I&apos;m open to conversations about Data, AI & Computer Vision, Internships, and Projects worth learning from.</p>
          </div>

          <div className="contact-methods reveal-item" role="group" aria-label="Contact details">
            <a className="contact-method" href={profile.email}>
              <span className="contact-method-icon"><Mail aria-hidden="true" /></span>
              <span className="contact-method-copy"><b>Email</b><small>udayzaware09@gmail.com</small></span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            <a className="contact-method" href="tel:+918446511746">
              <span className="contact-method-icon"><Phone aria-hidden="true" /></span>
              <span className="contact-method-copy"><b>Phone</b><small>+91 84465 11746</small></span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>

          <aside className="contact-collaboration reveal-item" aria-labelledby="contact-collaboration-title">
            <span className="contact-collaboration-icon"><Send aria-hidden="true" /></span>
            <h3 id="contact-collaboration-title">Let&apos;s collaborate</h3>
            <p>Have an idea, role, or project in mind? Share a few details and we can explore how to work together.</p>
            <ul>
              <li>Data &amp; analytics</li>
              <li>AI &amp; computer vision</li>
              <li>Internships &amp; projects</li>
            </ul>
            <nav className="contact-social-links" aria-label="Social profiles">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight aria-hidden="true" /></a>
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight aria-hidden="true" /></a>
            </nav>
          </aside>
        </div>

        <form className="contact-form reveal-item" onSubmit={handleSubmit} aria-busy={isSending}>
          <div className="contact-honeypot" aria-hidden="true">
            <label htmlFor="contact-website">Leave this field blank
              <input id="contact-website" name="website" type="text" autoComplete="off" tabIndex={-1} />
            </label>
          </div>
          <div className="contact-form-heading">
            <h3>Send a message</h3>
            <p>Share your idea, timeline, and goals.</p>
          </div>
          <div className="contact-form-fields">
            <label className="contact-field" htmlFor="contact-name">Your name
              <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="Your name" maxLength={100} required />
            </label>
            <label className="contact-field" htmlFor="contact-email">Your email
              <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} required />
            </label>
            <label className="contact-field contact-field-full" htmlFor="contact-phone">
              <span className="contact-field-label">Your number <small>(optional)</small></span>
              <input id="contact-phone" name="phone" type="tel" autoComplete="tel" placeholder="Your number" maxLength={40} />
            </label>
            <label className="contact-field contact-field-full" htmlFor="contact-message">Your message
              <textarea id="contact-message" name="message" rows={4} placeholder="Tell me a little about what you have in mind..." maxLength={5000} required />
            </label>
          </div>
          <div className="contact-form-actions">
            <button className="button button-primary" type="submit" disabled={isSending}>
              {isSending ? 'Sending...' : 'Send message'} <Send aria-hidden="true" />
            </button>
            <p
              className={feedback ? `contact-form-feedback is-${feedback.type}` : 'contact-form-feedback'}
              role={feedback?.type === 'error' ? 'alert' : feedback ? 'status' : undefined}
              aria-live={feedback ? 'polite' : undefined}
              aria-atomic="true"
            >
              {feedback?.message ?? 'Your message will be sent securely.'}
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return <footer className="site-footer page-wrap"><a className="brand" href="#home" aria-label="Udaykumar Zaware, back to top"><span className="brand-mark">UZ</span><span className="brand-name">DATA · COMPUTER VISION · ENGINEERING</span></a><p>Built with curiosity in Pune, India.</p><a className="back-top" href="#home">BACK TO TOP <ArrowUpRight aria-hidden="true" /></a><small>© {new Date().getFullYear()} Udaykumar Zaware</small></footer>
}

export default function Portfolio() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('.reveal-item')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion || !('IntersectionObserver' in window)) return

    targets.forEach(target => target.classList.add('reveal-ready'))
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -28px 0px' })

    targets.forEach(target => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    let frame = 0
    function updateProgress() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight
        const progress = scrollable > 0 ? window.scrollY / scrollable : 0
        document.documentElement.style.setProperty('--page-progress', `${progress * 100}%`)
      })
    }

    window.addEventListener('scroll', updateProgress, { passive: true })
    updateProgress()
    return () => {
      window.removeEventListener('scroll', updateProgress)
      cancelAnimationFrame(frame)
    }
  }, [])

  return <><InteractiveEffects /><Header /><main id="main-content"><Hero /><About /><Projects /><Experience /><GitHubDashboard /><Skills /><Education /><Contact /></main><Footer /></>
}
