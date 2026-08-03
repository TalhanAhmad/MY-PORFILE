import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gsap } from 'gsap'
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, CalendarBlank, Check, Code,
  Database, EnvelopeSimple, GithubLogo, LinkedinLogo, List, MapPin, Phone,
  RocketLaunch, Sparkle, Star, X,
} from '@phosphor-icons/react'

const projects = [
  { tag: 'Fitness · Immersive Web', title: 'Spartan MMA Academy', summary: 'A high-impact training website for discovering combat programs, schedules and memberships, with a focused free-trial journey.', image: '/project-spartan-mma.png', link: 'https://spartans-omega.vercel.app/', number: '01' },
  { tag: 'Platform · Full-stack', title: 'JKD Pakistan', summary: 'A complete digital platform with student and admin experiences built to scale an international sports organization.', image: '/project-jkd.png', link: 'https://www.jkdpakistan.org/', number: '02' },
  { tag: 'SaaS · Operations', title: 'Gym Management', summary: 'Membership, attendance and daily operations brought into one clear, reliable workspace.', image: '/project-gym.png', link: 'https://gym-management-system-qog2.vercel.app/login', number: '03' },
  { tag: 'EdTech · SaaS', title: 'School Management', summary: 'A connected academic operations suite for records, attendance, certificates and WhatsApp notifications.', image: '/project-school.png', link: 'https://school-management-system-sand-seven.vercel.app/login', number: '04' },
  { tag: 'FinTech · Product', title: 'Apex App', summary: 'A secure investment platform for tracking transactions, managing portfolios and monitoring returns.', image: '/project-apex.png', link: 'https://admin.getapextoken.com/login', number: '05' },
  { tag: 'Frontend · Authentication', title: 'Planto', summary: 'A polished, responsive authentication experience with a dreamy plant-inspired visual identity.', image: '/project-planto.png', link: 'https://planto-project-git-main-talha-ahmad.vercel.app/', number: '06' },
  { tag: 'E-commerce · Food Delivery', title: 'Tomato Food Delivery', summary: 'A responsive food-ordering experience with menu discovery, dish browsing and a streamlined shopping journey.', image: '/project-tomato-food-delivery.png', link: 'https://food-delivery-app-git-main-talha-ahmad.vercel.app/', number: '07' },
  { tag: '3D · Interactive Web', title: 'Spylt 3D Experience', summary: 'An immersive product website blending bold art direction, motion and interactive 3D storytelling.', image: '/project-spylt-3d.png', link: 'https://3-d-website-git-main-talha-ahmad.vercel.app/', number: '08' },
  { tag: 'EdTech · Medical Education', title: 'BASICS UK Academy', summary: 'An expert-led learning platform for PLAB, UKMLA, GMC registration and NHS career preparation.', image: '/project-basics-uk-academy.png', link: 'https://basics-uk-academy.vercel.app/', number: '09' },
  { tag: 'Real Estate · Luxury Property', title: 'Luxe Realty', summary: 'A refined property discovery experience showcasing exceptional residences in sought-after locations.', image: '/project-luxe-realty.jpg', link: 'https://real-state-lsdx.vercel.app/', number: '10' },
  { tag: 'EdTech · Childcare Safety', title: 'Food Allergy Certified', summary: 'A trusted certification platform helping childcare centers create safer, allergy-aware environments for children and families.', image: '/project-food-allergy-certified.webp', link: 'https://archived-food.vercel.app/', number: '11', imageFit: 'contain' },
  { tag: 'Healthcare · Professional Services', title: 'Dr. Izza Khan', summary: 'A calm, approachable digital practice for discovering therapy services and booking confidential consultations.', image: '/project-dr-izza-khan.png', link: 'https://doctor-d9w8.vercel.app/', number: '12', imageFit: 'contain' },
  { tag: 'Social Impact · Job Platform', title: 'Social Circle', summary: 'A purpose-led careers platform connecting professionals with meaningful roles across the social sector.', image: '/project-social-circle.png', link: 'https://social-circle.net/', number: '13', imageFit: 'contain', heroImageStyle: 'selected-work' },
  { tag: 'PropTech · SaaS', title: 'CashFlow Innovator', summary: 'An AI-enabled property operations workspace for managing residents, payments, teams and investment workflows.', image: '/project-cashflow-innovator.png', link: 'https://cashflowweb.vercel.app/', number: '14', imageFit: 'contain' },
  { tag: 'Creative Agency · Brand Experience', title: 'Maison of Visuals', summary: 'A cinematic agency website presenting content strategy, production and social storytelling for global personal brands.', image: '/project-maison-of-visuals.png', link: 'https://client-0-2-678j.vercel.app/', number: '15' },
  { tag: 'SaaS · Lead Generation', title: 'Prospector', summary: 'A focused prospecting product designed to help teams discover, organize and act on their next sales opportunities.', image: '/project-prospector.svg', link: 'https://getprospector.vercel.app/', number: '16' },
  { tag: 'Home Services · Renovation', title: 'Bath Reno', summary: 'An AI-powered bathroom renovation platform for visualising designs, comparing transformations and getting real-time pricing.', image: '/project-bath-reno.png', link: 'https://www.bathreno.ie/', number: '17' },
  { tag: 'SaaS · AI Commerce', title: 'Funnelstudio', summary: 'An AI-powered commerce platform for creating, testing and launching high-converting pages in a brand’s own voice.', image: '/project-funnelstudio.png', link: 'https://funnelstudio.ai/', number: '18' },
  { tag: 'E-commerce · Analytics', title: 'ClearProfit', summary: 'A focused Shopify analytics dashboard that calculates true profit automatically by bringing revenue, costs and performance into one clear view.', image: '/project-clearprofit.png', link: 'https://clearprofit.app/', number: '19' },
  { tag: 'EdTech · AI Tutoring', title: 'StudyStudio', summary: 'A 24/7 AI-powered study companion offering guided coursework, customizable tutoring and flexible learning support for students.', image: '/project-studystudio.png', link: 'https://studystudio.jerrizz.com/', number: '20' },
  { tag: 'Interior Design · AI Platform', title: 'Veyah Studio', summary: 'A guided interior design platform combining AI visualization with designer-backed direction to turn inspiration into a practical room plan.', image: '/project-veyah-studio.png', link: 'https://veyah.studio/', number: '21' },
]

const heroShowcaseProjects = projects

const capabilities = [
  { icon: Code, title: 'Product engineering', text: 'Responsive interfaces, robust APIs and thoughtful architecture—shipped as one coherent product.', list: ['React & Next.js', 'Node, Django & NestJS', 'TypeScript & REST APIs'], visual: '/capability-engineering.png' },
  { icon: Sparkle, title: 'AI-native systems', text: 'Practical AI agents and automations that fit real business workflows instead of living in a demo.', list: ['LLM integration', 'AI agents & chatbots', 'Workflow automation'], visual: '/capability-ai.png' },
  { icon: RocketLaunch, title: 'MVP to scale', text: 'Fast, focused product delivery with the foundations needed to evolve after launch.', list: ['Product strategy', 'Cloud & CI/CD', 'Performance & security'], visual: '/capability-scale.png' },
  { icon: Database, title: 'Data foundations', text: 'Clean data models and dependable infrastructure for products people can trust.', list: ['PostgreSQL & MongoDB', 'Prisma & Redis', 'AWS & Docker'], visual: '/capability-data.png' },
]

const experience = [
  {
    period: 'Dec 2025 — Present',
    role: 'Co-Founder & CFO',
    company: 'Encova Solutions',
    summary: 'Building the company from both the business and delivery sides—shaping strategy, financial operations, product direction and the standard of work clients receive.',
    focus: ['Company strategy', 'Financial operations', 'Product leadership'],
    signal: 'Currently building',
  },
  {
    period: 'Dec 2024 — May 2025',
    role: 'Senior Full Stack Developer',
    company: 'Encoder Bytes',
    summary: 'Led full-stack delivery across modern web applications and backend systems, turning requirements into maintainable architecture and dependable releases.',
    focus: ['Full-stack systems', 'Architecture', 'Team delivery'],
    signal: 'Product engineering',
  },
  {
    period: '2022 — Present',
    role: 'Independent Product Engineer',
    company: 'Global clients',
    summary: 'Partnering directly with founders and teams to move from early product thinking to launched MVPs, SaaS platforms and operational automation.',
    focus: ['MVP delivery', 'SaaS platforms', 'AI automation'],
    signal: 'Founder partnerships',
  },
  {
    period: '2022 — Present',
    role: 'Tech Enthusiast',
    company: 'Independent journey',
    summary: 'What started as a vision became a mission. That realization shaped a purpose-driven journey to think bigger, build meaningful ideas and use technology to create lasting change.',
    focus: ['Business mindset', 'Life-changing ideas', 'Development'],
    signal: 'Vision into mission',
  },
]

const navItems = ['About', 'Work', 'Services', 'Contact']

const projectStacks = {
  'Gym Management': ['React', 'Node.js', 'PostgreSQL'],
  'Apex App': ['React', 'FinTech', 'REST API'],
  Planto: ['React', 'Authentication', 'Responsive UI'],
  'Spylt 3D Experience': ['React', 'Three.js', 'GSAP'],
  'BASICS UK Academy': ['React', 'EdTech', 'CMS'],
  'Luxe Realty': ['React', 'Property Search', 'Responsive UI'],
  'Food Allergy Certified': ['React', 'Certification', 'Accessibility'],
  'Dr. Izza Khan': ['React', 'Healthcare', 'Booking'],
  Funnelstudio: ['React', 'AI Commerce', 'A/B Testing'],
  ClearProfit: ['Shopify', 'Analytics', 'SaaS'],
  StudyStudio: ['AI Tutoring', 'EdTech', 'SaaS'],
  'Veyah Studio': ['AI Design', 'Interior Design', 'Product Platform'],
  'Maison of Visuals': ['React', 'Creative Direction', 'Motion'],
  'Spartan MMA Academy': ['Next.js', 'Fitness', 'Responsive UI'],
  Prospector: ['React', 'SaaS', 'Lead Generation'],
  'Bath Reno': ['React', 'Service Design', 'Responsive UI'],
}

const FloatingProjectCard = memo(function FloatingProjectCard({ project, position, active, onActivate, onPointerMove, onPointerLeave }) {
  const distance = Math.abs(position)
  const direction = Math.sign(position)
  const style = {
    '--arc-x': `${direction * (distance ? 170 + (distance - 1) * 92 : 0)}px`,
    '--arc-y': `${Math.pow(distance, 1.45) * 13}px`,
    '--arc-x-mobile': `${direction * (distance ? 96 + (distance - 1) * 48 : 0)}px`,
    '--arc-y-mobile': `${Math.pow(distance, 1.35) * 8}px`,
    '--arc-z': `${-distance * 115}px`,
    '--arc-scale': Math.max(.42, 1 - distance * .14),
    '--arc-opacity': Math.max(.06, 1 - distance * .2),
    '--arc-blur': `${Math.min(10, distance * 1.4)}px`,
    '--arc-rotate': `${-direction * Math.min(42, distance * 9)}deg`,
    '--arc-z-index': 40 - distance,
  }

  return (
    <button
      className={`floating-project-card ${active ? 'is-active' : ''}`}
      data-position={position}
      style={style}
      type="button"
      aria-label={`Feature ${project.title}`}
      aria-pressed={active}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onActivate}
      onPointerMove={active ? onPointerMove : undefined}
      onPointerLeave={active ? onPointerLeave : undefined}
    >
      <span className="floating-browser-bar"><i /><i /><i /><small>{project.title}</small></span>
      <img src={project.image} alt={`${project.title} interface preview`} loading={active ? 'eager' : 'lazy'} />
      <span className="project-card-reflection" aria-hidden="true" />
      <span className="project-card-caption"><small>{project.tag}</small><strong>{project.title}</strong><em>{project.year || '2026'}</em></span>
    </button>
  )
})

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [projectIndex, setProjectIndex] = useState(0)
  const [heroProjectIndex, setHeroProjectIndex] = useState(0)
  const [activeCapability, setActiveCapability] = useState(0)
  const [activeExperience, setActiveExperience] = useState(0)
  const [sent, setSent] = useState(false)
  const [animationsPaused, setAnimationsPaused] = useState(false)
  const [showcaseHovered, setShowcaseHovered] = useState(false)
  const activeCardRef = useRef(null)
  const touchStartRef = useRef(0)
  const wheelLockRef = useRef(0)
  const [compactShowcase, setCompactShowcase] = useState(false)
  const featuredProjects = useMemo(() => projects.map((_, index) => projects[(projectIndex + index) % projects.length]).slice(0, 2), [projectIndex])
  const heroProject = heroShowcaseProjects[heroProjectIndex]
  const displayedHeroProjects = heroShowcaseProjects.map((project, originalIndex) => {
    let position = originalIndex - heroProjectIndex
    const midpoint = heroShowcaseProjects.length / 2
    if (position > midpoint) position -= heroShowcaseProjects.length
    if (position < -midpoint) position += heroShowcaseProjects.length
    return { project, originalIndex, position }
  })

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')),
      { threshold: 0.14 },
    )
    const elements = document.querySelectorAll('[data-reveal]')
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (animationsPaused || showcaseHovered || compactShowcase) return undefined
    const timer = window.setInterval(() => {
      setHeroProjectIndex((index) => (index + 1) % heroShowcaseProjects.length)
    }, 6000)
    return () => window.clearInterval(timer)
  }, [animationsPaused, showcaseHovered, compactShowcase])

  useEffect(() => {
    const media = window.matchMedia('(max-width: 600px)')
    const syncShowcaseMode = () => setCompactShowcase(media.matches)
    syncShowcaseMode()
    media.addEventListener('change', syncShowcaseMode)
    return () => media.removeEventListener('change', syncShowcaseMode)
  }, [])

  useEffect(() => {
    const handleVisibility = () => setAnimationsPaused(document.hidden)
    handleVisibility()
    document.addEventListener('visibilitychange', handleVisibility)
    return () => document.removeEventListener('visibilitychange', handleVisibility)
  }, [])

  useEffect(() => {
    const steps = document.querySelectorAll('[data-capability-step]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveCapability(Number(entry.target.dataset.capabilityStep))
          }
        })
      },
      { rootMargin: '-34% 0px -34% 0px', threshold: 0.12 },
    )
    steps.forEach((step) => observer.observe(step))
    return () => observer.disconnect()
  }, [])

  const handleContact = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(data.get('subject') || 'Portfolio inquiry')
    const body = encodeURIComponent(`Hi Talha,\n\n${data.get('message')}\n\nFrom: ${data.get('name')} (${data.get('email')})`)
    setSent(true)
    window.location.href = `mailto:zablerkhanahmad@gmail.com?subject=${subject}&body=${body}`
  }

  const showPreviousHeroProject = () => {
    setHeroProjectIndex((index) => (index - 1 + heroShowcaseProjects.length) % heroShowcaseProjects.length)
  }

  const showNextHeroProject = () => {
    setHeroProjectIndex((index) => (index + 1) % heroShowcaseProjects.length)
  }

  const handleCarouselKeyDown = (event) => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); showPreviousHeroProject() }
    if (event.key === 'ArrowRight') { event.preventDefault(); showNextHeroProject() }
  }

  const handleCarouselWheel = (event) => {
    const now = Date.now()
    if (now - wheelLockRef.current < 500 || Math.abs(event.deltaY) < 12) return
    wheelLockRef.current = now
    if (event.deltaY > 0) showNextHeroProject(); else showPreviousHeroProject()
  }

  const handleCardTilt = useCallback((event) => {
    const card = event.currentTarget
    activeCardRef.current = card
    const rect = card.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - .5
    const y = (event.clientY - rect.top) / rect.height - .5
    gsap.to(card, { '--tilt-x': `${-y * 7}deg`, '--tilt-y': `${x * 9}deg`, '--light-x': `${(x + .5) * 100}%`, duration: .45, ease: 'power2.out', overwrite: true })
  }, [])

  const resetCardTilt = useCallback((event) => {
    gsap.to(event.currentTarget, { '--tilt-x': '0deg', '--tilt-y': '0deg', '--light-x': '50%', duration: .65, ease: 'elastic.out(1, .5)', overwrite: true })
  }, [])

  return (
    <main>
      <header className="site-header">
        <nav className="nav-shell" aria-label="Main navigation">
          <a className="wordmark" href="#top" aria-label="Talha Ahmad Awan home">Talha.</a>
          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X weight="bold" /> : <List weight="bold" />}
          </button>
          <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
            {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
          </div>
          <a className="nav-cta" href="mailto:zablerkhanahmad@gmail.com"><CalendarBlank weight="bold" /> Book a call</a>
        </nav>
      </header>

      <section className="hero section-dark" id="top">
        <div className="hero-intro content-wrap">
          <div className="hero-status hero-enter hero-enter-one">
            <div className="eyebrow-row"><span className="availability-dot" /> Available for select projects</div>
            <span>Peshawar, Pakistan · Working worldwide</span>
          </div>
          <div className="hero-main">
            <div className="hero-copy">
              <p className="hero-overline hero-enter hero-enter-two">Independent product engineer · Full stack & AI</p>
              <h1 aria-label="Building modern digital experiences">
                <span className="hero-title-line"><span>Building</span></span>
                <span className="hero-title-line"><span>modern digital</span></span>
                <span className="hero-title-line hero-title-accent"><span>experiences.</span></span>
              </h1>
              <p className="hero-summary hero-enter hero-enter-five">I design and engineer focused digital products for ambitious teams—from early product thinking to polished, production-ready experiences.</p>
              <div className="hero-actions hero-enter hero-enter-six">
                <a className="button hero-primary" href="#work">View projects <ArrowDown weight="bold" /></a>
                <a className="button hero-secondary" href="https://www.linkedin.com/in/talhan-ahmad" target="_blank" rel="noreferrer">Resume <ArrowUpRight weight="bold" /></a>
              </div>
            </div>

            <div
              className={`hero-showcase hero-enter hero-enter-four ${animationsPaused ? 'is-paused' : ''}`}
              onPointerEnter={() => setShowcaseHovered(true)}
              onPointerLeave={() => setShowcaseHovered(false)}
              onWheel={handleCarouselWheel}
              onKeyDown={handleCarouselKeyDown}
              onTouchStart={(event) => { touchStartRef.current = event.touches[0].clientX }}
              onTouchEnd={(event) => {
                const delta = event.changedTouches[0].clientX - touchStartRef.current
                if (Math.abs(delta) > 42) { if (delta > 0) showPreviousHeroProject(); else showNextHeroProject() }
              }}
              tabIndex="0"
              role="region"
              aria-roledescription="3D project carousel"
              aria-label="Featured projects. Use arrow keys, mouse wheel, or swipe to navigate."
            >
              <div className="hero-showcase-ambient" aria-hidden="true" />
              <div className="carousel-particles" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
              <div className="floating-projects" aria-label="Interactive project showcase">
                {displayedHeroProjects.map(({ project, originalIndex, position }) => (
                  <FloatingProjectCard
                    project={project}
                    position={position}
                    active={heroProjectIndex === originalIndex}
                    onActivate={() => setHeroProjectIndex(originalIndex)}
                    onPointerMove={handleCardTilt}
                    onPointerLeave={resetCardTilt}
                    key={project.title}
                  />
                ))}
              </div>
              <article className="showcase-feature" aria-live="polite">
                <div className="showcase-feature-copy">
                  <div className="showcase-feature-label">
                    <span>Featured project</span>
                    <div className="showcase-feature-nav">
                      <small>{String(heroProjectIndex + 1).padStart(2, '0')} / {String(heroShowcaseProjects.length).padStart(2, '0')}</small>
                      <button type="button" onClick={showPreviousHeroProject} aria-label="Show previous featured project"><ArrowLeft weight="bold" /></button>
                      <button type="button" onClick={showNextHeroProject} aria-label="Show next featured project"><ArrowRight weight="bold" /></button>
                    </div>
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.div className="showcase-feature-content" key={heroProject.title} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .38, ease: [0.16, 1, 0.3, 1] }}>
                      <div className="showcase-title-row"><div><small>{heroProject.tag}</small><h2>{heroProject.title}</h2></div><strong>{heroProject.year || '2026'}</strong></div>
                      <p>{heroProject.summary}</p>
                      <div className="showcase-stack" aria-label={`${heroProject.title} technology stack`}>
                        {(projectStacks[heroProject.title] || ['React', 'Full Stack', 'Product Engineering']).map((technology, index) => <motion.span initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .08 + index * .055 }} key={technology}>{technology}</motion.span>)}
                      </div>
                      <div className="showcase-features"><span>Responsive experience</span><span>Production-ready build</span></div>
                      <div className="showcase-actions">
                        <a href={heroProject.link} target="_blank" rel="noreferrer">Live demo <ArrowUpRight weight="bold" /></a>
                        <a href="https://github.com/TalhanAhmad" target="_blank" rel="noreferrer"><GithubLogo weight="bold" /> GitHub</a>
                        <a href="#work">View case study <ArrowDown weight="bold" /></a>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="about section-dark" id="about">
        <div className="content-wrap about-grid">
          <div className="portrait-panel" data-reveal><img src="/Talha.pic.jpeg" alt="Talha Ahmad Awan" /><span>Based in Pakistan · Working globally</span></div>
          <div className="about-copy" data-reveal>
            <span className="section-kicker">01 / About</span>
            <h2>I’m Talha - An Engineer who Build  like a <em>Founder.</em></h2>
            <p>I partner with startups and growing teams to shape, build and ship products that are technically sound and genuinely useful. The goal is never just more code. It is a clearer product, a faster launch and a system your team can keep growing.</p>
            <div className="about-actions">
              <a className="button button-light" href="#contact">Start a conversation <ArrowUpRight /></a>
              <div className="social-row">
                <a href="https://github.com/TalhanAhmad" target="_blank" rel="noreferrer" aria-label="GitHub"><GithubLogo weight="fill" /></a>
                <a href="https://www.linkedin.com/in/talhan-ahmad" target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinLogo weight="fill" /></a>
              </div>
            </div>
          </div>
        </div>
        <div className="content-wrap experience-showcase" data-reveal>
          <div className="experience-heading">
            <div><span className="section-kicker">Selected experience</span><h3>A career built around ownership.</h3></div>
            <p>Choose a chapter to see the work behind the title.</p>
          </div>
          <div className="experience-shell">
            <div className="experience-tabs" role="tablist" aria-label="Professional experience">
              {experience.map((item, index) => (
                <button
                  className={activeExperience === index ? 'is-active' : ''}
                  type="button"
                  role="tab"
                  aria-selected={activeExperience === index}
                  aria-controls="experience-panel"
                  key={item.role}
                  onClick={() => setActiveExperience(index)}
                  onFocus={() => setActiveExperience(index)}
                >
                  <span>0{index + 1}</span>
                  <div><strong>{item.company}</strong><small>{item.period}</small></div>
                  <ArrowUpRight weight="bold" />
                </button>
              ))}
            </div>
            <article className="experience-panel" id="experience-panel" role="tabpanel" key={experience[activeExperience].role}>
              <div className="experience-panel-top">
                <span>{experience[activeExperience].signal}</span>
                <small>{experience[activeExperience].period}</small>
              </div>
              <div className="experience-panel-copy">
                <p>{experience[activeExperience].company}</p>
                <h3>{experience[activeExperience].role}</h3>
                <div className="experience-rule" aria-hidden="true" />
                <p className="experience-summary">{experience[activeExperience].summary}</p>
                <ul>
                  {experience[activeExperience].focus.map((item) => <li key={item}><Check weight="bold" />{item}</li>)}
                </ul>
              </div>
              <strong className="experience-number" aria-hidden="true">0{activeExperience + 1}</strong>
            </article>
          </div>
        </div>
      </section>

      <section className="work section-light" id="work">
        <div className="content-wrap section-heading" data-reveal>
          <div><span className="section-kicker dark-kicker">Selected work </span><h2>Products built for the <em>real world.</em></h2></div>
          <div className="slider-controls">
            <button type="button" aria-label="Previous projects" onClick={() => setProjectIndex((index) => (index - 1 + projects.length) % projects.length)}><ArrowLeft /></button>
            <button type="button" aria-label="Next projects" onClick={() => setProjectIndex((index) => (index + 1) % projects.length)}><ArrowRight /></button>
          </div>
        </div>
        <div className="content-wrap project-grid" aria-live="polite">
          {featuredProjects.map((project) => (
            <a className="project-card" href={project.link} target="_blank" rel="noreferrer" key={`${project.title}-${projectIndex}`}>
              <div className={`project-image-wrap ${project.imageFit === 'contain' ? 'project-image-contain' : ''}`}><img src={project.image} alt={`${project.title} interface`} /></div>
              <div className="project-meta"><span>{project.number}</span><div><small>{project.tag}</small><h3>{project.title}</h3><p>{project.summary}</p></div><ArrowUpRight /></div>
            </a>
          ))}
        </div>
      </section>

      <section className="services section-dark" id="services">
        <div className="content-wrap section-heading inverse" data-reveal>
          <div><span className="section-kicker">03 / Capabilities</span><h2>From first sketch to <em>production.</em></h2></div>
          <p>A focused technical partnership across product, engineering, AI and delivery.</p>
        </div>
        <div className="content-wrap capability-layout">
          <aside className="capability-intro" data-reveal>
            <span className="capability-label">A clear path from idea to impact</span>
            <h3>One partner.<br />Every critical layer.</h3>
            <p>Scroll through the journey to see how product thinking, engineering, AI and infrastructure connect into one dependable delivery process.</p>
            <div className="capability-counter" aria-live="polite">
              <strong>0{activeCapability + 1}</strong><span>/ 04</span>
            </div>
          </aside>

          <div className="capability-journey">
            <div className="capability-track" aria-hidden="true">
              <span style={{ transform: `scaleY(${(activeCapability + 1) / capabilities.length})` }} />
            </div>
            {capabilities.map(({ icon: Icon, title, text, list, visual }, index) => (
              <article
                className={`capability-step ${index % 2 ? 'is-offset' : ''} ${activeCapability === index ? 'is-active' : ''}`}
                key={title}
                data-capability-step={index}
                onMouseEnter={() => setActiveCapability(index)}
              >
                <div className="capability-node" aria-hidden="true"><span>{index + 1}</span></div>
                <div className="capability-card">
                  <img className="capability-visual" src={visual} alt="" loading="lazy" aria-hidden="true" />
                  <div className="capability-top"><Icon weight="duotone" /><span>0{index + 1}</span></div>
                  <h3>{title}</h3><p>{text}</p>
                  <ul>{list.map((item) => <li key={item}><Check weight="bold" />{item}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="proof section-light">
        <div className="content-wrap proof-grid">
          <div className="proof-copy" data-reveal>
            <span className="section-kicker dark-kicker">04 / Why work with me</span><h2>Senior thinking without the agency <em>drag.</em></h2>
            <p>Direct communication, pragmatic decisions and ownership from discovery through launch.</p>
            <a className="button button-dark" href="#contact">Discuss your project <ArrowUpRight /></a>
          </div>
          <div className="proof-points" data-reveal>
            <article><span>01</span><h3>Business-first engineering</h3><p>Every technical decision ties back to the customer, timeline and commercial goal.</p></article>
            <article><span>02</span><h3>One accountable partner</h3><p>No layers of handoffs. You work directly with the person shaping and building the product.</p></article>
            <article><span>03</span><h3>Built to keep moving</h3><p>Clean systems, clear communication and documentation that leave your team stronger.</p></article>
          </div>
        </div>
        <div className="content-wrap stats" data-reveal>
          <div><strong>4+</strong><span>Years building products</span></div><div><strong>20+</strong><span>Products & launches</span></div>
          <div><strong>100%</strong><span>Founder-level ownership</span></div><div><strong>∞</strong><span>Curiosity for hard problems</span></div>
        </div>
      </section>

      <section className="testimonial section-light" aria-labelledby="testimonial-heading">
        <div className="content-wrap testimonial-card" data-reveal>
          <div className="testimonial-intro">
            <span className="section-kicker">05 / Client review</span>
            <h2 id="testimonial-heading">Trusted by people I <em>build with.</em></h2>
            <div className="testimonial-rating" aria-label="5 out of 5 stars">
              <div aria-hidden="true">
                {Array.from({ length: 5 }, (_, index) => <Star key={index} weight="fill" />)}
              </div>
              <strong>5.0</strong>
              <span>Verified client review</span>
            </div>
          </div>

          <article className="testimonial-content">
            <div className="testimonial-project">
              <div>
                <span>Completed project</span>
                <strong>Full-Stack SaaS Platform Development</strong>
              </div>
              <img src="/project-planto.png" alt="SaaS platform interface from the reviewed project" />
            </div>
            <blockquote>
              “Talha is a skilled developer with excellent communication and a professional approach. He was highly responsive throughout the project.”
            </blockquote>
            <div className="testimonial-footer">
              <span>Endorsed by client</span>
              <ul aria-label="Client endorsements">
                <li>Reliable</li>
                <li>Committed to quality</li>
                <li>Solution oriented</li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section className="contact section-dark" id="contact">
        <div className="content-wrap contact-top" data-reveal>
          <div><span className="section-kicker">06 / Start a project</span><h2>Let’s build something <em>worth using.</em></h2></div>
          <div className="contact-details">
            <a href="mailto:zablerkhanahmad@gmail.com"><EnvelopeSimple />zablerkhanahmad@gmail.com</a><a href="tel:+923170259926"><Phone />+92 317 025 9926</a><span><MapPin />Peshawar, Pakistan</span>
          </div>
        </div>
        <form className="content-wrap contact-form" onSubmit={handleContact} data-reveal>
          <label><span>Your name</span><input name="name" type="text" placeholder="Jane Smith" required /></label>
          <label><span>Email address</span><input name="email" type="email" placeholder="jane@company.com" required /></label>
          <label><span>Project subject</span><input name="subject" type="text" placeholder="New SaaS product" required /></label>
          <label className="message-field"><span>Tell me about it</span><textarea name="message" rows="3" placeholder="What are you building, and where are you stuck?" required /></label>
          <button className="submit-button" type="submit">{sent ? 'Opening your email…' : 'Send inquiry'}<ArrowUpRight /></button>
        </form>
        <footer className="content-wrap"><div><span>© {new Date().getFullYear()} Talha Ahmad Awan</span><a href="#top">Back to top <ArrowUpRight /></a></div><strong aria-hidden="true">TALHA.</strong></footer>
      </section>
    </main>
  )
}

export default App
