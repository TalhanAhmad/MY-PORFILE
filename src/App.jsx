import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, Code,
  ChatCircleText, Database, EnvelopeSimple, GithubLogo, List, MapPin,
  RocketLaunch, Sparkle, Star, ThumbsUp, X,
  Brain, Browsers, CreditCard, Devices, FlowArrow, PlugsConnected,
  Stack, TerminalWindow, Newspaper,
} from '@phosphor-icons/react'

const projects = [
  { tag: 'SaaS · Restaurant Operations', title: 'OrderFront', summary: 'A restaurant ordering and operations platform with direct online ordering, QR table service, self-order kiosks, and business analytics.', image: '/project-orderfront.png', link: 'https://www.orderfront.de/', number: '01' },
  { tag: 'SaaS · AI Commerce', title: 'Funnelstudio', summary: 'An AI-powered commerce platform for creating, testing and launching high-converting pages in a brand’s own voice.', image: '/project-funnelstudio.png', link: 'https://funnelstudio.ai/', number: '02' },
  { tag: 'E-commerce · Analytics', title: 'ClearProfit', summary: 'A focused Shopify analytics dashboard that calculates true profit automatically by bringing revenue, costs and performance into one clear view.', image: '/project-clearprofit.png', link: 'https://clearprofit.app/', number: '03' },
  { tag: 'EdTech · AI Tutoring', title: 'StudyStudio', summary: 'A 24/7 AI-powered study companion offering guided coursework, customizable tutoring and flexible learning support for students.', image: '/project-studystudio.png', link: 'https://studystudio.jerrizz.com/', number: '04', embed: false },
  { tag: 'Interior Design · AI Platform', title: 'Veyah Studio', summary: 'A guided interior design platform combining AI visualization with designer-backed direction to turn inspiration into a practical room plan.', image: '/project-veyah-studio.png', link: 'https://veyah.studio/', number: '05', embed: false },
  { tag: 'Fitness · Immersive Web', title: 'Spartan MMA Academy', summary: 'A high-impact training website for discovering combat programs, schedules and memberships, with a focused free-trial journey.', image: '/project-spartan-mma.png', link: 'https://spartans-omega.vercel.app/', repo: 'https://github.com/TalhanAhmad/Spartans', number: '06' },
  { tag: 'Platform · Full-stack', title: 'JKD Pakistan', summary: 'A complete digital platform with student and admin experiences built to scale an international sports organization.', image: '/project-jkd.png', link: 'https://www.jkdpakistan.org/', number: '07' },
  { tag: 'SaaS · Operations', title: 'Gym Management', summary: 'Membership, attendance and daily operations brought into one clear, reliable workspace.', image: '/project-gym.png', link: 'https://gym-management-system-qog2.vercel.app/login', number: '08' },
  { tag: 'EdTech · SaaS', title: 'School Management', summary: 'A connected academic operations suite for records, attendance, certificates and WhatsApp notifications.', image: '/project-school.png', link: 'https://school-management-system-sand-seven.vercel.app/login', number: '09' },
  { tag: 'FinTech · Product', title: 'Apex App', summary: 'A secure investment platform for tracking transactions, managing portfolios and monitoring returns.', image: '/project-apex.png', link: 'https://admin.getapextoken.com/login', number: '10' },
  { tag: 'Frontend · Authentication', title: 'Planto', summary: 'A polished, responsive authentication experience with a dreamy plant-inspired visual identity.', image: '/project-planto.png', link: 'https://planto-project-git-main-talha-ahmad.vercel.app/', repo: 'https://github.com/TalhanAhmad/Planto-Project', number: '11' },
  { tag: 'E-commerce · Food Delivery', title: 'Tomato Food Delivery', summary: 'A responsive food-ordering experience with menu discovery, dish browsing and a streamlined shopping journey.', image: '/project-tomato-food-delivery.png', link: 'https://food-delivery-app-git-main-talha-ahmad.vercel.app/', repo: 'https://github.com/TalhanAhmad/Food-delivery-App-', number: '12' },
  { tag: '3D · Interactive Web', title: 'Spylt 3D Experience', summary: 'An immersive product website blending bold art direction, motion and interactive 3D storytelling.', image: '/project-spylt-3d.png', link: 'https://3-d-website-git-main-talha-ahmad.vercel.app/', repo: 'https://github.com/TalhanAhmad/3D-Website', number: '13' },
  { tag: 'EdTech · Medical Education', title: 'BASICS UK Academy', summary: 'An expert-led learning platform for PLAB, UKMLA, GMC registration and NHS career preparation.', image: '/project-basics-uk-academy.png', link: 'https://basics-uk-academy.vercel.app/', repo: 'https://github.com/TalhanAhmad/BASICS-UK-ACADEMY', number: '14' },
  { tag: 'Real Estate · Luxury Property', title: 'Luxe Realty', summary: 'A refined property discovery experience showcasing exceptional residences in sought-after locations.', image: '/project-luxe-realty.jpg', link: 'https://real-state-lsdx.vercel.app/', repo: 'https://github.com/TalhanAhmad/Real-state', number: '15' },
  { tag: 'EdTech · Childcare Safety', title: 'Food Allergy Certified', summary: 'A trusted certification platform helping childcare centers create safer, allergy-aware environments for children and families.', image: '/project-food-allergy-certified.webp', link: 'https://archived-food.vercel.app/', repo: 'https://github.com/TalhanAhmad/FAC', number: '16', imageFit: 'contain' },
  { tag: 'Healthcare · Professional Services', title: 'Dr. Izza Khan', summary: 'A calm, approachable digital practice for discovering therapy services and booking confidential consultations.', image: '/project-dr-izza-khan.png', link: 'https://doctor-d9w8.vercel.app/', repo: 'https://github.com/TalhanAhmad/Doctor', number: '17', imageFit: 'contain' },
  { tag: 'Social Impact · Job Platform', title: 'Social Circle', summary: 'A purpose-led careers platform connecting professionals with meaningful roles across the social sector.', image: '/project-social-circle.png', link: 'https://social-circle.net/', number: '18', imageFit: 'contain', heroImageStyle: 'selected-work' },
  { tag: 'PropTech · SaaS', title: 'CashFlow Innovator', summary: 'An AI-enabled property operations workspace for managing residents, payments, teams and investment workflows.', image: '/project-cashflow-innovator.png', link: 'https://cashflowweb.vercel.app/', number: '19', imageFit: 'contain' },
  { tag: 'Creative Agency · Brand Experience', title: 'Maison of Visuals', summary: 'A cinematic agency website presenting content strategy, production and social storytelling for global personal brands.', image: '/project-maison-of-visuals.png', link: 'https://client-0-2-678j.vercel.app/', number: '20' },
  { tag: 'SaaS · Lead Generation', title: 'Prospector', summary: 'A focused prospecting product designed to help teams discover, organize and act on their next sales opportunities.', image: '/project-prospector.svg', link: 'https://getprospector.vercel.app/', number: '21' },
  { tag: 'Home Services · Renovation', title: 'Bath Reno', summary: 'An AI-powered bathroom renovation platform for visualising designs, comparing transformations and getting real-time pricing.', image: '/project-bath-reno.png', link: 'https://www.bathreno.ie/', number: '22' },
]

const reviews = [
  { title: 'Next.js developer for quick task', dates: 'Jul – Aug 2026', quote: 'Talha is a talented, energetic, and highly driven developer. The way he combines strong technical skills with clear communication, ownership, and a genuine commitment for delivering quality results. Recommended!!!', endorsed: [], skills: ['Next.js', 'React', 'TypeScript'] },
  { title: 'Production-readiness audit, automated tests & go-live', dates: 'Aug – Sep 2026', quote: 'Flexible, structured, and reliable. Communication is quick and clear, and he brings a lot of energy and motivation to the work. I especially appreciate the daily updates with a clear…', endorsed: ['Reliable', 'Clear Communicator'], skills: ['Test Automation', 'QA Automation'] },
  { title: 'Payment layer abstraction + SumUp at the kiosk – OrderFront', dates: 'Nov – Dec 2026', quote: null, endorsed: ['Solution Oriented', 'Clear Communicator'], skills: ['Stripe API', 'Payment Systems'] },
  { title: 'Full-Stack Developer for SaaS Review', dates: 'Jul – Sep 2026', quote: 'Great work done within the deadlines. He proposed solution and upgrades for future projects.', endorsed: ['Reliable', 'Solution Oriented'], skills: ['React', 'SaaS', 'MERN Stack'] },
  { title: 'Full-Stack SaaS Platform Development', dates: 'Jun 2026', quote: 'Talha is a skilled developer with excellent communication and a professional approach. He was highly responsive throughout the project and delivered quality work on time. Despite being new to Upwork,…', endorsed: ['Reliable', 'Committed to Quality', 'Clear Communicator'], skills: ['Full-Stack', 'SaaS'] },
  { title: 'Next.js Developer for Website Completion', dates: 'Jul 2026', quote: null, endorsed: [], skills: ['Next.js', 'React', 'Tailwind UI'] },
]
function DeskItem({ a, r, tilt, i, children }) {
  return (
    <span className="desk-item" style={{ '--a': `${a}deg`, '--r': r, '--tilt': `${tilt}deg`, '--i': i }}>
      <span className="desk-in">{children}</span>
    </span>
  )
}
const buildRing = [
  ['Fitness', 'Spartan MMA Academy'],
  ['AI Commerce', 'Funnelstudio'],
  ['SaaS', 'CashFlow Innovator'],
  ['EdTech', 'StudyStudio'],
  ['FinTech', 'Apex App'],
  ['Real Estate', 'Luxe Realty'],
  ['Healthcare', 'Dr. Izza Khan'],
  ['Analytics', 'ClearProfit'],
  ['3D Web', 'Spylt 3D Experience'],
  ['Brand Sites', 'Maison of Visuals'],
].map(([label, title]) => ({ label, ...projects.find((project) => project.title === title) }))

const capabilities = [
  { icon: Code, title: 'Product engineering', text: 'Responsive interfaces, robust APIs and thoughtful architecture—shipped as one coherent product.', list: ['React & Next.js', 'Node, Django & NestJS', 'TypeScript & REST APIs'], visual: '/capability-engineering.png' },
  { icon: Sparkle, title: 'AI-native systems', text: 'Practical AI agents and automations that fit real business workflows instead of living in a demo.', list: ['LLM integration', 'AI agents & chatbots', 'Workflow automation'], visual: '/capability-ai.png' },
  { icon: RocketLaunch, title: 'MVP to scale', text: 'Fast, focused product delivery with the foundations needed to evolve after launch.', list: ['Product strategy', 'Cloud & CI/CD', 'Performance & security'], visual: '/capability-scale.png' },
  { icon: Database, title: 'Data foundations', text: 'Clean data models and dependable infrastructure for products people can trust.', list: ['PostgreSQL & MongoDB', 'Prisma & Redis', 'AWS & Docker'], visual: '/capability-data.png' },
]

const aiServices = [
  {
    icon: Browsers, title: 'Full-stack web development',
    text: 'I build responsive frontends, backend APIs and the databases behind them. For an ordering platform, that means connecting the customer’s cart to a live kitchen dashboard.',
    tags: ['React / Next.js', 'Node.js', 'PostgreSQL', 'MongoDB'],
  },
  {
    icon: Brain, title: 'AI & machine learning',
    text: 'I prepare data, train models and test their predictions against real outcomes. For a retailer, that could mean forecasting demand for each store and tracking accuracy after launch.',
    tags: ['Python', 'Forecasting', 'Model evaluation', 'MLOps'],
  },
  {
    icon: TerminalWindow, title: 'PHP & Laravel',
    text: 'I build Laravel applications and extend existing PHP systems. A custom admin portal can give staff different permissions to review orders, approve refunds and export reports.',
    tags: ['PHP', 'Laravel', 'REST APIs', 'MySQL'],
  },
  {
    icon: Newspaper, title: 'WordPress development',
    text: 'I create custom WordPress themes and plugins so your team can publish pages, manage a catalog and take orders without editing code.',
    tags: ['Custom themes', 'Plugins', 'WooCommerce'],
  },
  {
    icon: FlowArrow, title: 'Workflow automation',
    text: 'I connect the tools your team already uses. A single form submission can create a CRM record, assign a follow-up and send a personalized confirmation.',
    tags: ['Webhooks', 'CRM sync', 'Scheduled jobs'],
  },
  {
    icon: PlugsConnected, title: 'AI integrations',
    text: 'I add AI features to existing software. A support assistant can search your documentation, draft a reply and link each answer to its source for review.',
    tags: ['LLM APIs', 'Document search', 'AI agents'],
  },
  {
    icon: CreditCard, title: 'Payment integrations',
    text: 'I integrate Stripe, SumUp and other payment gateways. I connect checkout, recurring billing and refunds to your order records so payment status stays up to date.',
    tags: ['Stripe', 'SumUp', 'Subscriptions', 'Webhooks'],
  },
  {
    icon: Stack, title: 'SaaS products',
    text: 'I build subscription software from the first working version through cloud deployment. Each customer gets a separate workspace with team roles, billing and usage limits.',
    tags: ['Multi-tenancy', 'Access control', 'AWS', 'Docker'],
  },
  {
    icon: Sparkle, title: 'AI products',
    text: 'I build products around a specific AI task, such as turning uploaded documents into searchable reports. I design how users review results, correct mistakes and give feedback.',
    tags: ['Prototypes', 'Generative AI', 'Human review'],
  },
  {
    icon: Devices, title: 'Mobile & desktop apps',
    text: 'I build apps that share data across devices. A field team can record updates on a phone while office staff track progress from a desktop dashboard.',
    tags: ['Cross-platform apps', 'Cloud sync', 'Dashboards'],
  },
]

const navItems = ['About', 'Work', 'Services', 'Contact']

const projectStacks = {
  'JKD Pakistan': ['Next.js', 'TypeScript', 'Full Stack'],
  'Gym Management': ['React', 'Node.js', 'PostgreSQL'],
  'School Management': ['Next.js', 'TypeScript', 'Full Stack'],
  'Social Circle': ['Next.js', 'TypeScript', 'Full Stack'],
  'CashFlow Innovator': ['Next.js', 'TypeScript', 'Full Stack'],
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


const promptIdeas = ['a SaaS platform', 'an AI-powered app', 'a booking website', 'an admin dashboard', 'an online store']

function HeroPrompt() {
  const [text, setText] = useState('')
  useEffect(() => {
    let idea = 0
    let length = 0
    let deleting = false
    let timer
    const tick = () => {
      const phrase = promptIdeas[idea]
      if (!deleting) {
        length += 1
        if (length === phrase.length) { deleting = true; timer = window.setTimeout(tick, 1900); setText(phrase); return }
      } else {
        length -= 1
        if (length === 0) { deleting = false; idea = (idea + 1) % promptIdeas.length }
      }
      setText(phrase.slice(0, length))
      timer = window.setTimeout(tick, deleting ? 32 : 68)
    }
    timer = window.setTimeout(tick, 900)
    return () => window.clearTimeout(timer)
  }, [])
  return (
    <a className="hero-prompt" href="#contact" aria-label="Start a project: message me on Upwork">
      <span className="hero-prompt-icon" aria-hidden="true"><Sparkle weight="fill" /></span>
      <span className="hero-prompt-text" aria-hidden="true">I need <b>{text}</b><i /></span>
      <span className="hero-prompt-go" aria-hidden="true"><ArrowUpRight weight="bold" /></span>
    </a>
  )
}

function PhoneProjectPreview({ project, offset }) {
  const screenRef = useRef(null)
  const frameRef = useRef(null)

  useEffect(() => {
    const screen = screenRef.current
    const frame = frameRef.current
    if (!screen || !frame) return undefined

    const fitFrame = () => {
      const scale = screen.clientWidth / 430
      if (!scale) return
      frame.style.transform = `scale(${scale})`
      frame.style.height = `${screen.clientHeight / scale}px`
    }
    const observer = new ResizeObserver(fitFrame)
    observer.observe(screen)
    fitFrame()
    return () => observer.disconnect()
  }, [project.title])

  return (
    <article className={`hero-phone-card ${offset === 0 ? 'is-active' : offset < 0 ? 'is-previous' : 'is-next'}`}>
      <div className="hero-phone-frame">
        <span className="hero-phone-island" aria-hidden="true" />
        <a className="hero-phone-open" href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} website in a new tab`} title={`Open ${project.title}`}>
          <ArrowUpRight weight="bold" />
        </a>
        <div className="hero-phone-screen" ref={screenRef}>
          <img className="hero-phone-poster" src={project.image} alt="" />
          {project.embed === false ? (
            <img className="hero-phone-fallback" src={project.image} alt={`${project.title} preview`} />
          ) : (
            <iframe
              ref={frameRef}
              src={project.link}
              title={`${project.title} mobile website preview`}
              loading={offset === 0 ? 'eager' : 'lazy'}
              referrerPolicy="strict-origin-when-cross-origin"
            />
          )}
        </div>
      </div>
    </article>
  )
}

function HeroPhoneShowcase() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeProject = projects[activeIndex]
  const shiftProject = (direction) => {
    setActiveIndex((index) => (index + direction + projects.length) % projects.length)
  }
  const previewItems = [-1, 0, 1].map((offset) => {
    const index = (activeIndex + offset + projects.length) % projects.length
    return { project: projects[index], offset }
  })

  return (
    <div className="hero-phone-showcase hero-enter hero-enter-four" role="region" aria-label="Scrollable mobile previews of selected projects">
      <div className="hero-phone-stage">
        {previewItems.map(({ project, offset }) => (
          <PhoneProjectPreview key={project.title} project={project} offset={offset} />
        ))}
      </div>
      <div className="hero-phone-controls">
        <button type="button" className="hero-phone-arrow" onClick={() => shiftProject(-1)} aria-label="Previous project">
          <ArrowLeft weight="bold" />
        </button>
        <div className="hero-phone-caption" aria-live="polite">
          <span>{String(activeIndex + 1).padStart(2, '0')} <i /> {String(projects.length).padStart(2, '0')}</span>
          <a href={activeProject.link} target="_blank" rel="noreferrer">{activeProject.title} <ArrowUpRight weight="bold" /></a>
          <small>{activeProject.tag}</small>
        </div>
        <button type="button" className="hero-phone-arrow" onClick={() => shiftProject(1)} aria-label="Next project">
          <ArrowRight weight="bold" />
        </button>
      </div>
      <p className="hero-phone-hint">Scroll inside a phone to explore · use arrows to switch projects</p>
    </div>
  )
}

const serviceNumber = index => String(index + 1).padStart(2, '0')

function ServiceOrbit({ icon: Icon }) {
  return (
    <div className="service-orbit" aria-hidden="true">
      <svg viewBox="-150 -150 300 300" fill="none" stroke="currentColor">
        <circle r="144" strokeDasharray="1 6" opacity=".42" />
        <circle r="131" opacity=".18" />
        <g className="orbit-weave">
          {Array.from({ length: 48 }, (_, i) => (
            <ellipse key={i} rx="119" ry={73 + 15 * Math.sin(i * Math.PI / 8)}
              transform={`rotate(${i * 3.75})`} strokeWidth=".8" opacity=".44" />
          ))}
        </g>
        <g className="orbit-track">
          <circle cx="131" r="3.5" fill="currentColor" />
          <circle cx="-131" r="2" fill="currentColor" />
        </g>
      </svg>
      <span><Icon weight="duotone" /></span>
    </div>
  )
}

function AiEngineeringMap() {
  const [selected, setSelected] = useState(0)
  const count = aiServices.length
  const center = count * 30
  const connections = aiServices.map((_, i) => {
    const y = i * 60 + 30
    return `M0 ${center} H24 C86 ${center} 34 ${y} 96 ${y} H120`
  })

  function selectService(index, button) {
    setSelected(index)
    if (window.matchMedia('(max-width: 760px)').matches) {
      requestAnimationFrame(() => {
        const behavior = button.getBoundingClientRect().top < 0 ? 'instant' : 'auto'
        button.scrollIntoView({ block: 'start', behavior })
      })
    }
  }

  return (
    <section className="content-wrap ai-map-showcase" id="experience" aria-labelledby="experience-title" data-reveal>
      <div className="ai-map-heading">
        <div>
          <span className="section-kicker">Experience / AI Software Engineer</span>
          <h3 id="experience-title">What I can <em>build for you.</em></h3>
        </div>
        <p>I build complete products and add new capabilities to existing software. Select a service to see how.</p>
      </div>
      <div className="ai-map-shell" style={{ '--services': count }}>
        <svg className="service-connections" viewBox={`0 0 120 ${count * 60}`} preserveAspectRatio="none" aria-hidden="true">
          {connections.map(path => <path key={path} d={path} />)}
          <path key={selected} d={connections[selected]} pathLength="1" className="is-current" />
        </svg>
        {aiServices.map(({ title, icon: Icon, text, tags }, i) => (
          <Fragment key={title}>
            <button type="button" className="service-option" aria-pressed={selected === i}
              aria-controls="service-detail" onClick={event => selectService(i, event.currentTarget)}
              style={{ '--row': i + 1 }}>
              <span>{serviceNumber(i)}</span>
              <Icon weight="duotone" aria-hidden="true" />
              {title}
              <ArrowUpRight aria-hidden="true" />
            </button>
            {selected === i && (
              <article className="service-detail" id="service-detail" aria-labelledby="service-title">
                <div className="service-counter" aria-hidden="true">{serviceNumber(i)} <span>/ {count}</span></div>
                <ServiceOrbit icon={Icon} />
                <div className="service-copy">
                  <h4 id="service-title">{title}</h4>
                  <p>{text}</p>
                  <ul>{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
                </div>
              </article>
            )}
          </Fragment>
        ))}
      </div>
    </section>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [projectIndex, setProjectIndex] = useState(0)
  const [activeCapability, setActiveCapability] = useState(0)
  const [liked, setLiked] = useState(() => window.localStorage.getItem('portfolio-liked') === 'true')
  const featuredProjects = useMemo(() => projects.map((_, index) => projects[(projectIndex + index) % projects.length]).slice(0, 2), [projectIndex])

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
    window.localStorage.setItem('portfolio-liked', String(liked))
  }, [liked])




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
          <a className="nav-cta" href="#contact"><EnvelopeSimple weight="bold" /> Start a project</a>
        </nav>
      </header>

      <section className="hero section-dark" id="top">
        <div className="hero-intro content-wrap">
          <div className="hero-status hero-enter hero-enter-one">
            <div className="eyebrow-row"><span className="availability-dot" /> Available for select projects</div>
            <span>Peshawar, Pakistan · Working worldwide</span>
          </div>
        </div>
        <div className="hero-center">
          <p className="hero-overline hero-enter hero-enter-two">Full-stack developer · Next.js, TypeScript & AI</p>
          <h1 aria-label="Building modern digital experiences">
            <span className="hero-title-line"><span>Building modern</span></span>
            <span className="hero-title-line"><span>digital <em>experiences.</em></span></span>
          </h1>
        </div>
        <HeroPhoneShowcase />
        <div className="hero-bottom hero-enter hero-enter-six">
          <p className="hero-summary">I design and engineer focused digital products for ambitious teams—from early product thinking to polished, production-ready experiences.</p>
          <HeroPrompt />
          <a className="hero-sublink" href="#work">or explore {projects.length} live projects <ArrowDown weight="bold" /></a>
        </div>
      </section>

      <section className="about section-dark" id="about">
        <div className="content-wrap about-grid">
          <div className="portrait-panel" data-reveal><img src="/Talha.pic.jpeg" alt="Talha Ahmad Awan" /><span>Based in Pakistan · Working globally</span></div>
          <div className="about-copy" data-reveal>
            <span className="section-kicker">01 / About</span>
            <h2>I’m Talha — a full-stack developer who ships <em>real products.</em></h2>
            <p>I partner with startups and growing teams to shape, build and ship products that are technically sound and genuinely useful. The goal is never just more code. It is a clearer product, a faster launch and a system your team can keep growing.</p>
            <div className="about-actions">
              <a className="button button-light" href="#contact">Start a conversation <ArrowUpRight /></a>
              <div className="social-row">
                <a href="https://github.com/TalhanAhmad" target="_blank" rel="noreferrer" aria-label="GitHub"><GithubLogo weight="fill" /></a>
              </div>
            </div>
          </div>
        </div>
        <AiEngineeringMap />
      </section>

      <section className="work section-light" id="work">
        <div className="content-wrap section-heading" data-reveal>
          <div><span className="section-kicker dark-kicker">02 / Selected work</span><h2>Products built for the <em>real world.</em></h2></div>
          <div className="slider-controls">
            <button type="button" aria-label="Previous projects" onClick={() => setProjectIndex((index) => (index - 1 + projects.length) % projects.length)}><ArrowLeft /></button>
            <button type="button" aria-label="Next projects" onClick={() => setProjectIndex((index) => (index + 1) % projects.length)}><ArrowRight /></button>
          </div>
        </div>
        <div className="content-wrap project-grid" aria-live="polite">
          {featuredProjects.map((project) => (
            <a className="project-card" href={project.link} target="_blank" rel="noreferrer" key={`${project.title}-${projectIndex}`}>
              <div className={`project-image-wrap ${project.imageFit === 'contain' ? 'project-image-contain' : ''}`}><img src={project.image} alt={`${project.title} interface`} /></div>
              <div className="project-meta"><span>{project.number}</span><div><small>{project.tag}</small><h3>{project.title}</h3><p>{project.summary}</p>{projectStacks[project.title] && <span className="project-stack">{projectStacks[project.title].join(' · ')}</span>}</div><ArrowUpRight /></div>
            </a>
          ))}
        </div>
      </section>

      <section className="services section-dark" id="services">
        <div className="content-wrap section-heading inverse" data-reveal>
          <div><span className="section-kicker">03 / Capabilities</span><h2>From first sketch to <em>production.</em></h2></div>
          <p>A focused technical partnership across product, engineering, AI and delivery.</p>
        </div>
        <div className="content-wrap build-ring-stage" data-reveal>
          <div className="build-ring-center">
            <span>What I build</span>
            <strong>{projects.length}</strong>
            <p>live products across SaaS, AI, EdTech and more</p>
          </div>
          <div className="build-ring">
            {buildRing.map((item, index) => (
              <a
                className="ring-slot"
                href={item.link}
                target="_blank"
                rel="noreferrer"
                aria-label={`${item.label}: open ${item.title} live site`}
                style={{ '--angle': `${(index * 360) / buildRing.length}deg`, '--i': index, '--tilt': `${index % 2 ? 4 : -4}deg` }}
                key={item.title}
              >
                <span className="ring-counter">
                  <span className="ring-card">
                    <img src={item.image} alt="" loading="lazy" />
                    <span className="ring-label">{item.label}</span>
                    <small>{item.title}</small>
                  </span>
                </span>
              </a>
            ))}
          </div>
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
            <p>Direct communication, pragmatic decisions and clean code from the first build to launch.</p>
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
          <div><strong>10+</strong><span>Industries served</span></div><div><strong>∞</strong><span>Curiosity for hard problems</span></div>
        </div>
      </section>

      <section className="testimonial section-light" aria-labelledby="testimonial-heading">
        <div className="content-wrap reviews-head" data-reveal>
          <div>
            <span className="section-kicker dark-kicker">05 / Client reviews</span>
            <h2 id="testimonial-heading">Trusted by people I <em>build with.</em></h2>
          </div>
          <div className="reviews-score" aria-label="5.0 out of 5 average rating">
            <div aria-hidden="true">{Array.from({ length: 5 }, (_, index) => <Star weight="fill" key={index} />)}</div>
            <strong>5.0</strong>
            <span>{reviews.length} of {reviews.length} Upwork jobs rated 5 stars</span>
          </div>
        </div>
        <div className="reviews-marquee" data-reveal>
          <div className="reviews-track">
            {[...reviews, ...reviews].map((review, index) => {
              const copy = index >= reviews.length
              return (
                <article className="review-card" style={{ '--i': index % reviews.length }} aria-hidden={copy || undefined} key={`${review.title}-${index}`}>
                  <div className="review-top">
                    <span className="review-stars" aria-label="Rated 5.0 out of 5">{Array.from({ length: 5 }, (_, n) => <Star weight="fill" key={n} />)}<b>5.0</b></span>
                    <small>{review.dates}</small>
                  </div>
                  <h3>{review.title}</h3>
                  {review.quote ? <blockquote>“{review.quote}”</blockquote> : <p className="review-plain">Rated 5.0 by the client.</p>}
                  <div className="review-foot">
                    {review.endorsed.length > 0 && <ul aria-label="Endorsed by client">{review.endorsed.map((item) => <li key={item}><Check weight="bold" />{item}</li>)}</ul>}
                    <p><span>Upwork</span>{review.skills.join(' · ')}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="together section-light" aria-labelledby="together-heading">
        <div className="together-stage" data-reveal>
          <div className="together-band">
            <h2 id="together-heading" aria-label="Together">
              <span aria-hidden="true">T</span>
              <span className="together-gap" aria-hidden="true">
                <span className="together-table">
                  <span className="table-ring" />
                  <DeskItem a={-28} r={8.4} tilt={-10} i={0}>
                    <span className="desk-laptop"><span><img src="/project-luxe-realty.jpg" alt="" /></span><i /></span>
                  </DeskItem>
                  <DeskItem a={6} r={11.6} tilt={0} i={1}><span className="desk-plant">{Array.from({ length: 7 }, (_, n) => <i style={{ '--n': n }} key={n} />)}</span></DeskItem>
                  <DeskItem a={40} r={8.5} tilt={14} i={2}>
                    <span className="desk-card desk-design"><b>Aa</b><span><i /><i /><i /><i /></span><small>Design</small></span>
                  </DeskItem>
                  <DeskItem a={66} r={11.4} tilt={0} i={3}><span className="desk-cup" /></DeskItem>
                  <DeskItem a={96} r={8.3} tilt={-3} i={4}>
                    <span className="desk-card desk-review"><span>{Array.from({ length: 5 }, (_, n) => <Star weight="fill" key={n} />)}<b>5.0</b></span><q>Excellent communication. Highly responsive.</q><small>Verified client</small></span>
                  </DeskItem>
                  <DeskItem a={140} r={8.6} tilt={22} i={5}>
                    <span className="desk-tablet"><img src="/project-dr-izza-khan.png" alt="" /></span>
                  </DeskItem>
                  <DeskItem a={174} r={8.1} tilt={-4} i={6}>
                    <span className="desk-apps"><i><Code weight="bold" /></i><i><Database weight="bold" /></i><i><Sparkle weight="fill" /></i><i><RocketLaunch weight="fill" /></i></span>
                  </DeskItem>
                  <DeskItem a={196} r={11.4} tilt={0} i={7}><span className="desk-cup" /></DeskItem>
                  <DeskItem a={214} r={8.3} tilt={5} i={8}>
                    <span className="desk-card desk-chart"><small>Your product</small><svg viewBox="0 0 60 26"><polyline points="2,22 12,17 20,19 30,11 40,13 50,5 58,3" /></svg><i><ArrowUpRight weight="bold" /></i></span>
                  </DeskItem>
                  <DeskItem a={252} r={8.6} tilt={-12} i={9}>
                    <span className="desk-card desk-terminal"><span><i /><i /><i /></span><code>$ npm run build</code><code>✓ tests passed</code><code className="ok">✓ deployed</code></span>
                  </DeskItem>
                  <DeskItem a={294} r={8.5} tilt={-6} i={10}>
                    <span className="desk-photos"><img src="/project-jkd.png" alt="" /><img src="/project-cashflow-innovator.png" alt="" /></span>
                  </DeskItem>
                  <DeskItem a={-50} r={14.6} tilt={0} i={11}><span className="desk-seat"><img src="/Talha.pic.jpeg" alt="" /><small>Talha</small></span></DeskItem>
                  <DeskItem a={128} r={14.8} tilt={0} i={12}><span className="desk-seat is-you"><span>You</span><small>Your idea</small></span></DeskItem>
                </span>
              </span>
              <span aria-hidden="true">gether</span>
            </h2>
          </div>
        </div>
        <div className="content-wrap together-formula" data-reveal>
          <ul aria-label="What goes into every project">
            {['Design', 'Frontend', 'Backend', 'AI', 'Launch'].map((item) => <li key={item}>{item}</li>)}
          </ul>
          <i aria-hidden="true" />
          <p className="together-result">One complete product</p>
          <p className="together-invite">Let’s build it together. Message me on Upwork to get started.</p>
        </div>
      </section>
      <section className="contact section-dark" id="contact">
        <div className="content-wrap contact-top" data-reveal>
          <div><span className="section-kicker">06 / Start a project</span><h2>Let’s build something <em>worth using.</em></h2></div>
          <div className="contact-details">
            <span><ChatCircleText />Message me on Upwork to start your project</span><span><MapPin />Peshawar, Pakistan · Working worldwide</span>
          </div>
        </div>
        <footer className="content-wrap"><div><span>© {new Date().getFullYear()} Talha Ahmad Awan</span><button className="footer-like" type="button" aria-pressed={liked} onClick={() => setLiked((value) => !value)}><ThumbsUp weight={liked ? 'fill' : 'regular'} />{liked ? 'Liked' : 'Like'}</button><a href="#top">Back to top <ArrowUpRight /></a></div><strong aria-hidden="true">TALHA.</strong></footer>
      </section>
    </main>
  )
}

export default App
