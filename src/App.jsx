import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, Code,
  ChatCircleText, Database, EnvelopeSimple, GithubLogo, List, MapPin,
  RocketLaunch, Sparkle, Star, ThumbsUp, X,
} from '@phosphor-icons/react'

const projects = [
  { tag: 'SaaS · Restaurant Operations', title: 'OrderFront', summary: 'A restaurant ordering and operations platform with direct online ordering, QR table service, self-order kiosks, and business analytics.', image: '/project-orderfront.png', link: 'https://www.orderfront.de/', number: '01' },
  { tag: 'SaaS · AI Commerce', title: 'Funnelstudio', summary: 'An AI-powered commerce platform for creating, testing and launching high-converting pages in a brand’s own voice.', image: '/project-funnelstudio.png', link: 'https://funnelstudio.ai/', number: '02' },
  { tag: 'E-commerce · Analytics', title: 'ClearProfit', summary: 'A focused Shopify analytics dashboard that calculates true profit automatically by bringing revenue, costs and performance into one clear view.', image: '/project-clearprofit.png', link: 'https://clearprofit.app/', number: '03' },
  { tag: 'EdTech · AI Tutoring', title: 'StudyStudio', summary: 'A 24/7 AI-powered study companion offering guided coursework, customizable tutoring and flexible learning support for students.', image: '/project-studystudio.png', link: 'https://studystudio.jerrizz.com/', number: '04' },
  { tag: 'Interior Design · AI Platform', title: 'Veyah Studio', summary: 'A guided interior design platform combining AI visualization with designer-backed direction to turn inspiration into a practical room plan.', image: '/project-veyah-studio.png', link: 'https://veyah.studio/', number: '05' },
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

const experience = [
  {
    period: '2022 — Present',
    role: 'Full Stack Developer',
    company: 'Freelance · Global clients',
    summary: 'Building web apps, SaaS platforms and dashboards for clients worldwide—from the first screen to a deployed, production-ready product.',
    focus: ['Next.js & TypeScript', 'React & Node.js', 'APIs & databases'],
    signal: 'Full-stack development',
  },
  {
    period: '2022 — Present',
    role: 'Self-taught Developer',
    company: 'Continuous learning',
    summary: 'Learning by building—turning practice projects into real products and keeping up with modern tools like Next.js, TypeScript and AI integrations.',
    focus: ['Modern frameworks', 'AI integrations', 'Clean, maintainable code'],
    signal: 'Always improving',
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

function HeroPanorama() {
  const stageRef = useRef(null)
  const popRef = useRef(null)
  const cardRefs = useRef([])
  const [active, setActive] = useState(null)
  useEffect(() => {
    const stage = stageRef.current
    const pop = popRef.current
    if (!stage || !pop) return undefined
    const wrap = stage.parentElement
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const count = projects.length
    const lift = new Array(count).fill(0)
    let geometry = {}
    const measure = () => {
      const width = stage.clientWidth
      const compact = width < 700
      const step = compact ? 19 : 13
      const ratio = compact ? .6 : .45
      const reach = .985 * ratio / (ratio + .174)
      const radius = (width / 2) * .96 / reach
      const cardWidth = 2 * radius * Math.tan((step * Math.PI) / 360) * .92
      geometry = { step, radius, span: step * count, cardWidth, cardHeight: cardWidth * .78, growth: compact ? 1.6 : 2.6 }
      stage.style.perspective = `${radius * ratio}px`
      cardRefs.current.forEach((card) => { if (card) card.style.width = `${cardWidth}px` })
    }
    const cruise = reduced ? 0 : 2.4
    let offset = 0
    let speed = cruise
    let targetSpeed = cruise
    let hovered = -1
    let overPop = false
    let leaveTimer
    let pressed = false
    let dragging = false
    let suppressClick = false
    let startX = 0
    let lastX = 0
    let visible = true
    let frame
    let last = performance.now()

    const setHovered = (index) => {
      window.clearTimeout(leaveTimer)
      hovered = index
      stage.classList.toggle('has-hover', index >= 0)
      cardRefs.current.forEach((card, i) => card?.classList.toggle('is-hovered', i === index))
      pop.classList.toggle('is-open', index >= 0)
      setActive(index >= 0 ? index : null)
      targetSpeed = index >= 0 ? 0 : (stage.matches(':hover') && !reduced ? .6 : cruise)
    }
    const scheduleLeave = () => {
      window.clearTimeout(leaveTimer)
      leaveTimer = window.setTimeout(() => { if (!overPop) setHovered(-1) }, 140)
    }
    const render = () => {
      const { step, radius, span, growth, cardHeight } = geometry
      cardRefs.current.forEach((card, index) => {
        if (!card) return
        const angle = (((index * step + offset) % span) + span) % span - span / 2
        const hidden = Math.abs(angle) > 92
        card.style.visibility = hidden ? 'hidden' : 'visible'
        if (hidden) return
        lift[index] += ((index === hovered ? 1 : 0) - lift[index]) * .16
        const up = lift[index]
        card.style.height = `${cardHeight * (1 + growth * Math.pow(Math.abs(angle) / 90, 2.5))}px`
        card.style.zIndex = up > .02 ? 50 : ''
        card.style.transform = `translate(-50%, -50%) rotateY(${angle}deg) translateZ(${-radius + up * radius * .22}px) scale(${1 + up * .12})`
      })
      if (hovered >= 0 && cardRefs.current[hovered]) {
        const card = cardRefs.current[hovered].getBoundingClientRect()
        const box = wrap.getBoundingClientRect()
        const half = pop.offsetWidth / 2
        const x = Math.min(Math.max(card.left + card.width / 2 - box.left, half + 12), box.width - half - 12)
        const y = Math.min(card.bottom - box.top + 12, box.height - pop.offsetHeight + 40)
        pop.style.transform = `translate(${x - half}px, ${y}px)`
      }
    }
    const loop = (now) => {
      const delta = Math.min(.05, (now - last) / 1000)
      last = now
      speed += (targetSpeed - speed) * .08
      if (!dragging) offset += speed * delta
      render()
      frame = visible ? requestAnimationFrame(loop) : undefined
    }

    const cardEnter = (event) => { if (!dragging && event.pointerType !== 'touch') setHovered(Number(event.currentTarget.dataset.index)) }
    const cardLeave = (event) => { if (event.pointerType !== 'touch') scheduleLeave() }
    const popEnter = () => { overPop = true; window.clearTimeout(leaveTimer) }
    const popLeave = () => { overPop = false; scheduleLeave() }
    const stageEnter = () => { if (hovered < 0 && !reduced) targetSpeed = .6 }
    const stageLeave = () => { if (hovered < 0) targetSpeed = cruise }
    const onDown = (event) => { pressed = true; dragging = false; startX = event.clientX; lastX = event.clientX }
    const onMove = (event) => {
      if (!pressed) return
      if (!dragging && Math.abs(event.clientX - startX) > 6) {
        dragging = true
        suppressClick = true
        setHovered(-1)
        stage.classList.add('is-dragging')
        stage.setPointerCapture?.(event.pointerId)
      }
      if (dragging) { offset += (event.clientX - lastX) * .09; lastX = event.clientX }
    }
    const onUp = () => {
      pressed = false
      dragging = false
      stage.classList.remove('is-dragging')
      window.setTimeout(() => { suppressClick = false }, 0)
    }
    const onClick = (event) => { if (suppressClick) { event.preventDefault(); event.stopPropagation() } }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !frame) { last = performance.now(); frame = requestAnimationFrame(loop) }
      if (!visible) frame = undefined
    })
    measure()
    render()
    observer.observe(stage)
    const cards = cardRefs.current.filter(Boolean)
    cards.forEach((card) => { card.addEventListener('pointerenter', cardEnter); card.addEventListener('pointerleave', cardLeave) })
    pop.addEventListener('pointerenter', popEnter)
    pop.addEventListener('pointerleave', popLeave)
    window.addEventListener('resize', measure)
    stage.addEventListener('pointerenter', stageEnter)
    stage.addEventListener('pointerleave', stageLeave)
    stage.addEventListener('pointerdown', onDown)
    stage.addEventListener('pointermove', onMove)
    stage.addEventListener('pointerup', onUp)
    stage.addEventListener('pointercancel', onUp)
    stage.addEventListener('click', onClick, true)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(leaveTimer)
      observer.disconnect()
      cards.forEach((card) => { card.removeEventListener('pointerenter', cardEnter); card.removeEventListener('pointerleave', cardLeave) })
      pop.removeEventListener('pointerenter', popEnter)
      pop.removeEventListener('pointerleave', popLeave)
      window.removeEventListener('resize', measure)
      stage.removeEventListener('pointerenter', stageEnter)
      stage.removeEventListener('pointerleave', stageLeave)
      stage.removeEventListener('pointerdown', onDown)
      stage.removeEventListener('pointermove', onMove)
      stage.removeEventListener('pointerup', onUp)
      stage.removeEventListener('pointercancel', onUp)
      stage.removeEventListener('click', onClick, true)
    }
  }, [])
  const current = active === null ? null : projects[active]
  return (
    <div className="hero-panorama-wrap hero-enter hero-enter-four">
      <div className="hero-panorama" ref={stageRef} aria-hidden="true">
        {projects.map((project, index) => (
          <a
            className="panorama-card"
            href={project.link}
            target="_blank"
            rel="noreferrer"
            tabIndex={-1}
            draggable="false"
            data-index={index}
            ref={(node) => { cardRefs.current[index] = node }}
            key={project.title}
          >
            <img src={project.image} alt="" draggable="false" />
          </a>
        ))}
      </div>
      <a className="panorama-pop" ref={popRef} href={current?.link} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
        <span className="panorama-pop-copy">
          <small>{current?.tag}</small>
          <strong>{current?.title}</strong>
        </span>
        <span className="panorama-pop-cta">View live project <ArrowUpRight weight="bold" /></span>
      </a>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [projectIndex, setProjectIndex] = useState(0)
  const [activeCapability, setActiveCapability] = useState(0)
  const [activeExperience, setActiveExperience] = useState(0)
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
        <HeroPanorama />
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
        <div className="content-wrap experience-showcase" data-reveal>
          <div className="experience-heading">
            <div><span className="section-kicker">Selected experience</span><h3>My journey as a developer.</h3></div>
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
