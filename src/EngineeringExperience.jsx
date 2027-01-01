import { Fragment, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Brain, Browsers, Code, CreditCard,
  Devices, FlowArrow, Newspaper, PlugsConnected, Sparkle, Stack, TerminalWindow,
} from '@phosphor-icons/react'
import {
  LaravelScene, WordPressScene, AutomationScene, AssistantScene,
  PaymentScene, SaaSScene, DocumentScene, DeviceScene,
} from './ServiceScenes'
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

function Keywords({ terms }) {
  return <ul className="engineering-terms">{terms.map(term => <li key={term}>{term}</li>)}</ul>
}

function ServiceOrbit() {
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
      <span><Code weight="bold" /></span>
    </div>
  )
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

function Overview() {
  return (
    <div className="map-overview">
      <ServiceOrbit />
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
      {Diagram ? <Diagram /> : (
        <svg className="skill-scene" viewBox="0 0 128 112" aria-hidden="true"><Scene /></svg>
      )}
      <div>
        <h4 id="service-title">{title}</h4>
        <p>{text}</p>
      </div>
      {groups ? (
        <dl className="engineering-groups">
          {groups.map(([label, ...terms]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd><Keywords terms={terms} /></dd>
            </div>
          ))}
        </dl>
      ) : <Keywords terms={keywords} />}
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
        <span>{number(selected + 1)} / {count}</span>
        <button type="button" aria-label="Previous service" onClick={() => step(-1)}><ArrowLeft /></button>
        <button type="button" aria-label="Next service" onClick={() => step(1)}><ArrowRight /></button>
      </div>
      <div className="panel-window" aria-live="polite" aria-atomic="true">
        <div key={selected} className="panel-scroll">
          <div className="panel-slide" style={{ '--direction': direction }}>
            <ServiceContent service={disciplines[selected]} />
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <section className="content-wrap engineering" id="experience" aria-labelledby="experience-title" onKeyDown={handleKey}>
      <header data-reveal>
        <span className="section-kicker">Experience</span>
        <h3 id="experience-title">What I <em>build.</em></h3>
      </header>
      <div className="engineering-map" style={{ '--services': count }} data-reveal data-animate>
        <div className="engineering-feature">
          {compact || !active ? <Overview /> : details}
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
              <path d={connections[selected]} pathLength="1" className="is-current" />
              <path d={connections[selected]} pathLength="1" className="branch-pulse active-pulse" />
            </g>
          )}
        </svg>
        {disciplines.map(({ title, icon: Icon }, i) => (
          <button key={title} type="button" className="service-option" style={{ '--row': i + 1 }}
            aria-pressed={selected === i} aria-haspopup={compact ? 'dialog' : undefined}
            onClick={event => open(i, event.currentTarget)}>
            <span>{number(i + 1)}</span>
            <Icon weight="duotone" aria-hidden="true" />
            {title}
            <ArrowUpRight aria-hidden="true" />
          </button>
        ))}
        {compact && active && <ServiceDialog onBack={back}>{details}</ServiceDialog>}
      </div>
    </section>
  )
}
