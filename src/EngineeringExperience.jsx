import { Fragment, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from 'framer-motion'
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Brain, Browsers, CreditCard,
  Devices, FlowArrow, Newspaper, PlugsConnected, Sparkle, Stack, TerminalWindow,
} from '@phosphor-icons/react'
import {
  LaravelScene, WordPressScene, AutomationScene, AssistantScene,
  PaymentScene, SaaSScene, DocumentScene, DeviceScene,
} from './ServiceScenes'
import ParticleMorph from './ParticleMorph'
import './engineering.css'

function WebStack() {
  return (
    <svg viewBox="0 0 520 250" aria-hidden="true" className="engineering-art web-stack">
      <defs>
        <linearGradient id="web-glass" x2=".7" y2="1">
          <stop stopColor="#374c29" />
          <stop offset="1" stopColor="#121c17" />
        </linearGradient>
      </defs>
      <g stroke="#86aa5b" strokeWidth="1.5" fill="url(#web-glass)">
        <rect x="16" y="58" width="164" height="124" rx="12" />
        <rect x="248" y="80" width="84" height="80" rx="16" />
        {[140, 114, 88].map(y => (
          <g key={y} transform={`translate(400 ${y})`}>
            <path d="M0 0v24a49 14 0 0 0 98 0V0" />
            <ellipse cx="49" rx="49" ry="14" />
            <circle cx="81" cy="24" r="3" fill="currentColor" />
          </g>
        ))}
      </g>
      <path d="M16 82h164M54 82v100" stroke="#86aa5b" />
      <path d="M29 70h1m9 0h1m9 0h1" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <path d="M28 99h14M28 109h14M28 119h8M71 102h75M71 114h56" stroke="#afc69b" strokeWidth="4" strokeLinecap="round" />
      <rect x="70" y="132" width="91" height="30" rx="7" fill="currentColor" />
      <text x="116" y="153" className="web-save">Save</text>
      <path className="web-cursor" d="M147 150l4 24 6-7 9 10 5-5-10-9 8-4Z" fill="#0a110e" stroke="white" strokeWidth="2" />
      <path className="web-api" d="M280 109l-11 11 11 11m20-22 11 11-11 11m-6-28-8 34" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M180 120h68m84 0h68" stroke="#87a862" strokeDasharray="3 5" />
      <g className="web-packet">
        <circle cx="181" cy="120" r="5" fill="currentColor" />
        <circle cx="181" cy="120" r="9" stroke="currentColor" opacity=".4" />
      </g>
      <g className="web-saved">
        <circle cx="449" cy="87" r="22" fill="currentColor" />
        <path d="M438 87l8 8 14-16" stroke="#152112" strokeWidth="4" />
      </g>
      <text x="98" y="217">Frontend</text>
      <text x="290" y="217">Backend</text>
      <text x="449" y="217">Database</text>
    </svg>
  )
}

const layers = [3, 5, 7, 5, 3].map((size, column) =>
  Array.from({ length: size }, (_, row) => ({
    x: 56 + column * 102,
    y: 134 + (row - (size - 1) / 2) * 36,
  })),
)

function NeuralNetwork() {
  return (
    <svg viewBox="0 0 520 268" aria-hidden="true" className="engineering-art neural-net">
      {layers.slice(1).map((layer, i) => (
        <g key={i} style={{ '--step': i }}>
          {layers[i].map(({ x, y }) => layer.map(target => {
            const curve = `M${x} ${y} C${x + 52} ${y} ${target.x - 52} ${target.y} ${target.x} ${target.y}`
            return (
              <Fragment key={curve}>
                <path d={curve} stroke="#9ecc73" opacity=".25" />
                {Math.abs(y - target.y) === 36 && (
                  <path className="neural-signal" d={curve} pathLength="1" stroke="currentColor" strokeWidth="2" />
                )}
              </Fragment>
            )
          }))}
        </g>
      ))}
      {layers.map((layer, i) => (
        <g key={i} style={{ '--step': i }}>
          {layer.map(({ x, y }) => (
            <g key={y}>
              <circle cx={x} cy={y} r="9" fill="#18221a" stroke="#8aaf63" />
              <circle className="neural-node" cx={x} cy={y} r="4" fill="currentColor" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  )
}

const disciplines = [
  {
    icon: Browsers, title: 'Full-stack web development',
    text: 'I build responsive web apps, from the screens customers use to the APIs and databases behind them.',
    diagram: WebStack,
    groups: [
      ['Frontend', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      ['Backend', 'Node.js', 'NestJS', 'Django', 'REST APIs', 'Prisma'],
      ['Databases', 'PostgreSQL', 'MongoDB', 'MySQL', 'Redis'],
    ],
  },
  {
    icon: Brain, title: 'AI & machine learning',
    text: 'I train models on business data, deploy them as APIs and measure how well they predict real outcomes.',
    diagram: NeuralNetwork,
    groups: [
      ['Data', 'Python', 'Data preparation', 'Feature engineering'],
      ['Models', 'Model training', 'Inference', 'Model evaluation'],
      ['Deployment', 'MLOps', 'AWS', 'Docker', 'Model monitoring'],
    ],
  },
  {
    icon: TerminalWindow, title: 'PHP & Laravel',
    text: 'I build admin dashboards and APIs, and move slow tasks into background jobs.',
    scene: LaravelScene,
    keywords: ['PHP', 'Laravel', 'MySQL', 'RESTful APIs', 'Job queues'],
  },
  {
    icon: Newspaper, title: 'WordPress development',
    text: 'I create websites and online stores your team can update without editing code.',
    scene: WordPressScene,
    keywords: ['Custom themes', 'Plugin development', 'WooCommerce', 'PHP'],
  },
  {
    icon: FlowArrow, title: 'Workflow automation',
    text: 'I connect forms to your CRM, route leads to the right person and automate follow-up emails.',
    scene: AutomationScene,
    keywords: ['CRM integration', 'Lead capture', 'Webhooks', 'Email automation'],
  },
  {
    icon: PlugsConnected, title: 'AI integrations',
    text: 'I add support chatbots that search your knowledge base and cite the sources behind their answers.',
    scene: AssistantScene,
    keywords: ['LLM APIs', 'RAG', 'Semantic search', 'AI agents', 'Chatbots'],
  },
  {
    icon: CreditCard, title: 'Payment integrations',
    text: 'I connect payment gateways to your checkout and keep orders in sync with payments and refunds.',
    scene: PaymentScene,
    keywords: ['Stripe', 'SumUp', 'Subscriptions', 'Webhooks', 'Recurring billing'],
  },
  {
    icon: Stack, title: 'SaaS products',
    text: 'I take a SaaS MVP to launch with separate workspaces, team permissions and subscription plans.',
    scene: SaaSScene,
    keywords: ['Multi-tenancy', 'Authentication', 'Role-based access', 'Cloud deployment'],
  },
  {
    icon: Sparkle, title: 'AI products',
    text: 'I build tools that turn PDFs into structured records and flag uncertain results for human review.',
    scene: DocumentScene,
    keywords: ['Generative AI', 'Document processing', 'Data extraction', 'Validation'],
  },
  {
    icon: Devices, title: 'Mobile & desktop apps',
    text: 'I build connected apps so updates from a phone reach the team’s desktop dashboard.',
    scene: DeviceScene,
    keywords: ['Cross-platform apps', 'API integration', 'Data sync', 'Admin portals'],
  },
]

const ease = [.2, .7, .2, 1]
const spring = { type: 'spring', stiffness: 380, damping: 34, mass: .8 }
const item = {
  enter: { opacity: 0, y: 16, filter: 'blur(6px)' },
  center: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: .5, ease } },
}
const chip = {
  enter: { opacity: 0, scale: .85, y: 6 },
  center: { opacity: 1, scale: 1, y: 0, transition: { duration: .35, ease } },
}
const slide = {
  enter: direction => ({ opacity: 0, x: direction * 56, filter: 'blur(10px)' }),
  center: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: .55, ease, staggerChildren: .06, delayChildren: .04 } },
  exit: direction => ({ opacity: 0, x: direction * -40, filter: 'blur(8px)', transition: { duration: .24, ease: 'easeIn' } }),
}
const swap = {
  initial: { opacity: 0, scale: .97, filter: 'blur(8px)' },
  animate: { opacity: 1, scale: 1, filter: 'blur(0px)', transition: { duration: .5, ease } },
  exit: { opacity: 0, scale: .98, filter: 'blur(6px)', transition: { duration: .22 } },
}

function Keywords({ terms }) {
  return (
    <motion.ul className="engineering-terms" variants={{ center: { transition: { staggerChildren: .035 } } }}>
      {terms.map(term => <motion.li key={term} variants={chip}>{term}</motion.li>)}
    </motion.ul>
  )
}

// Track the pointer in CSS variables so glows follow it without re-rendering.
function trackPointer(event, x = '--mx', y = '--my') {
  const box = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty(x, `${event.clientX - box.left}px`)
  event.currentTarget.style.setProperty(y, `${event.clientY - box.top}px`)
}

const mobile = window.matchMedia('(max-width: 760px)')
function subscribeMobile(notify) {
  mobile.addEventListener('change', notify)
  return () => mobile.removeEventListener('change', notify)
}

const count = disciplines.length
const center = count * 30
const connections = disciplines.map((_, index) => {
  const y = index * 60 + 30
  return `M0 ${center} H18 C86 ${center} 34 ${y} 102 ${y} H120`
})
const number = value => String(value).padStart(2, '0')
const toolCount = new Set(disciplines.flatMap(({ groups, keywords }) =>
  groups ? groups.flatMap(([, ...terms]) => terms) : keywords)).size

function Overview() {
  return (
    <div className="map-overview">
      <ParticleMorph />
      <div>
        <h4>AI Software <em>Engineer</em></h4>
        <p>Explore a field to see what I build and the tools I use.</p>
      </div>
    </div>
  )
}

function ServiceContent({ service }) {
  const { title, text, diagram: Diagram, scene: Scene, groups, keywords } = service
  return (
    <div className="service-content">
      <motion.div variants={item}>
        {Diagram ? <Diagram /> : (
          <svg className="skill-scene" viewBox="0 0 128 112" aria-hidden="true"><Scene /></svg>
        )}
      </motion.div>
      <motion.div variants={item}>
        <h4 id="service-title">{title}</h4>
        <p>{text}</p>
      </motion.div>
      {groups ? (
        <motion.dl className="engineering-groups" variants={{ center: { transition: { staggerChildren: .08 } } }}>
          {groups.map(([label, ...terms]) => (
            <motion.div key={label} variants={item}>
              <dt>{label}</dt>
              <dd><Keywords terms={terms} /></dd>
            </motion.div>
          ))}
        </motion.dl>
      ) : <motion.div variants={item}><Keywords terms={keywords} /></motion.div>}
    </div>
  )
}

function ServiceDialog({ children, onBack }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog ref={ref} className="service-dialog" aria-labelledby="service-title"
      onCancel={onBack} onClick={event => { if (event.target === event.currentTarget) onBack() }}>
      {children}
    </dialog>
  )
}

export default function EngineeringExperience() {
  const compact = useSyncExternalStore(subscribeMobile, () => mobile.matches)
  const [selected, setSelected] = useState(null)
  const [direction, setDirection] = useState(1)
  const touch = useRef(null)
  const opener = useRef(null)
  const active = selected !== null

  function open(index, button) {
    opener.current = button
    setDirection(!active || index > selected ? 1 : -1)
    setSelected(index)
  }

  function step(delta) {
    setDirection(delta)
    setSelected(index => (index + delta + count) % count)
  }

  function back() {
    setSelected(null)
    // Restore focus after the mobile dialog releases the background.
    requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }))
  }

  function finishSwipe(event) {
    const start = touch.current
    touch.current = null
    if (!start || event.touches.length) return
    const dx = event.changedTouches[0].clientX - start.clientX
    const dy = event.changedTouches[0].clientY - start.clientY
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1)
  }

  function handleKey(event) {
    if (!active || event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key === 'Escape' && !compact) back()
    if (event.key === 'ArrowLeft') step(-1)
    if (event.key === 'ArrowRight') step(1)
  }

  const details = active && (
    <div className="service-panel" id="service-panel"
      onTouchStart={event => { touch.current = event.touches.length === 1 ? event.touches[0] : null }}
      onTouchEnd={finishSwipe} onTouchCancel={() => { touch.current = null }}>
      <div className="panel-controls">
        <button type="button" onClick={back}><ArrowLeft /> Back</button>
        <span className="panel-count">
          {number(selected + 1)} / {count}
          <span className="panel-progress" aria-hidden="true">
            <motion.i initial={false} animate={{ scaleX: (selected + 1) / count }} transition={spring} />
          </span>
        </span>
        <button type="button" aria-label="Previous service" onClick={() => step(-1)}><ArrowLeft /></button>
        <button type="button" aria-label="Next service" onClick={() => step(1)}><ArrowRight /></button>
      </div>
      <div className="panel-window" aria-live="polite" aria-atomic="true">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div key={selected} className="panel-scroll" custom={direction} variants={slide} initial="enter" animate="center" exit="exit">
            <div className="panel-slide">
              <ServiceContent service={disciplines[selected]} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )

  return (
    <MotionConfig reducedMotion="user">
    <section className="content-wrap engineering" id="experience" aria-labelledby="experience-title" onKeyDown={handleKey}>
      <header className="engineering-head" data-reveal>
        <div>
          <span className="section-kicker">Experience</span>
          <h3 id="experience-title">
            <span className="word-mask"><span className="word" style={{ '--w': 0 }}>What</span></span>{' '}
            <span className="word-mask"><span className="word" style={{ '--w': 1 }}>I</span></span>{' '}
            <span className="word-mask"><em className="word" style={{ '--w': 2 }}>build.</em></span>
          </h3>
        </div>
        <div className="engineering-side">
          <p>Ten fields, one engineer. Choose one to see what I build and the tools behind it.</p>
          <div className="engineering-stats">
            <span><b>{number(count)}</b> fields</span>
            <span><b>{toolCount}</b> tools &amp; methods</span>
          </div>
        </div>
      </header>
      <div className="engineering-map" style={{ '--services': count }} data-reveal data-animate>
        <div className="engineering-feature" onPointerMove={event => trackPointer(event, '--fx', '--fy')}>
          <span className="feature-light" aria-hidden="true" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={compact || !active ? 'overview' : 'details'} className="feature-swap" variants={swap} initial="initial" animate="animate" exit="exit">
              {compact || !active ? <Overview /> : details}
            </motion.div>
          </AnimatePresence>
        </div>
        <svg className="service-connections" viewBox={`0 0 120 ${count * 60}`} preserveAspectRatio="none" aria-hidden="true">
          {connections.map((path, i) => (
            <g key={path}>
              <path d={path} />
              {!active && <path d={path} className="branch-pulse" pathLength="1" style={{ '--delay': `${i * -.56}s` }} />}
            </g>
          ))}
          {active && (
            <g key={selected}>
              <motion.path d={connections[selected]} className="is-current" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: .6, ease }} />
              <path d={connections[selected]} pathLength="1" className="branch-pulse active-pulse" />
            </g>
          )}
        </svg>
        <LayoutGroup id="services">
          {disciplines.map(({ title, icon: Icon }, i) => (
            <button key={title} type="button" className="service-option" style={{ '--row': i + 1 }}
              aria-pressed={selected === i} aria-haspopup={compact ? 'dialog' : undefined}
              onPointerMove={trackPointer} onClick={event => open(i, event.currentTarget)}>
              {selected === i && <motion.span layoutId="service-active" className="service-active" style={{ borderRadius: 14 }} transition={spring} />}
              <span className="service-glow" aria-hidden="true" />
              <span className="service-num">{number(i + 1)}</span>
              <span className="service-icon"><Icon weight="duotone" aria-hidden="true" /></span>
              <span className="service-name">{title}</span>
              <ArrowUpRight className="service-arrow" aria-hidden="true" />
            </button>
          ))}
        </LayoutGroup>
        {compact && active && <ServiceDialog onBack={back}>{details}</ServiceDialog>}
      </div>
    </section>
    </MotionConfig>
  )
}
