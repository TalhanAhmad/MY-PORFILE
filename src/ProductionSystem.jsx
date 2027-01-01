import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useInView, useMotionValue, useTransform } from 'framer-motion'
import './capabilities.css'
import {
  BellRinging, Browsers, CreditCard, Database, Devices, GlobeHemisphereWest, Lightning,
  Pulse, Queue, Sparkle, TreeStructure, Warning,
} from '@phosphor-icons/react'

// An interactive map of a production web system. Packets flow along the
// links; three modes show how the same architecture behaves on a normal day,
// under a traffic spike and when a third-party provider fails.

const nodes = {
  clients: { x: 70, y: 280, icon: Devices, title: 'Users', tech: 'Web & mobile',
    text: 'Responsive web and mobile front ends that stay quick on slow networks and small screens.',
    practices: ['Optimistic UI so actions feel instant', 'Accessible, responsive interfaces', 'Graceful loading and error states'],
    tools: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
  edge: { x: 222, y: 280, icon: GlobeHemisphereWest, title: 'Edge & CDN', tech: 'TLS · caching',
    text: 'Static files and cached pages are served close to each user, over HTTPS, before a request ever reaches a server.',
    practices: ['Static pages and images cached at the edge', 'HTTPS and security headers everywhere', 'Abuse protection in front of the app'],
    tools: ['CDN', 'Vercel', 'AWS'] },
  web: { x: 392, y: 140, icon: Browsers, title: 'Web app', tech: 'Next.js · SSR',
    text: 'A server-rendered app that loads fast, ranks well in search and degrades gracefully when something upstream is slow.',
    practices: ['Server rendering and static generation', 'Image and bundle optimisation', 'Error boundaries and fallbacks'],
    tools: ['Next.js', 'React', 'TypeScript'] },
  api: { x: 392, y: 420, icon: TreeStructure, title: 'API & auth', tech: 'Node · NestJS',
    text: 'The core of the product: business logic, authentication and permissions, built to scale out behind a load balancer.',
    practices: ['Role-based access and tenant isolation', 'Input validation and rate limiting', 'Versioned, documented REST APIs', 'Stateless servers that scale horizontally'],
    tools: ['Node.js', 'NestJS', 'Django', 'REST APIs'] },
  cache: { x: 600, y: 96, icon: Lightning, title: 'Cache', tech: 'Redis',
    text: 'Hot data lives in memory, so repeated reads never touch the database and pages stay fast under load.',
    practices: ['Caching expensive queries', 'Sessions and rate-limit counters', 'Invalidation on every write'],
    tools: ['Redis'] },
  db: { x: 600, y: 280, icon: Database, title: 'Database', tech: 'PostgreSQL',
    text: 'The source of truth, modelled carefully with migrations, the right indexes and backups you can restore.',
    practices: ['Normalised schemas and safe migrations', 'Indexes for the queries that matter', 'Backups and read replicas'],
    tools: ['PostgreSQL', 'MySQL', 'MongoDB', 'Prisma'] },
  queue: { x: 600, y: 464, icon: Queue, title: 'Queue & workers', tech: 'Background jobs',
    text: 'Slow or failure-prone work (emails, payments, AI jobs) moves out of the request, so users never wait on it.',
    practices: ['Background jobs with retries and backoff', 'Idempotent webhook handling', 'Dead-letter queues so nothing is lost'],
    tools: ['Job queues', 'Redis', 'Webhooks', 'Laravel'] },
  ai: { x: 808, y: 150, icon: Sparkle, title: 'AI service', tech: 'LLM · RAG',
    text: 'AI features grounded in your own data, with sources attached and a human in the loop when the model is unsure.',
    practices: ['Retrieval over your documents (RAG)', 'Answers that cite their sources', 'Review queues for low-confidence results'],
    tools: ['LLM APIs', 'RAG', 'Semantic search', 'Python'] },
  payments: { x: 808, y: 360, icon: CreditCard, title: 'Payments & email', tech: 'Stripe · webhooks',
    text: 'Third-party services wired in defensively: verified webhooks, retries and records that always match the provider.',
    practices: ['Checkout, subscriptions and refunds', 'Signed webhook verification', 'Transactional email'],
    tools: ['Stripe', 'SumUp', 'Webhooks', 'Email automation'] },
  monitor: { x: 892, y: 500, icon: Pulse, title: 'Monitoring', tech: 'Logs · alerts',
    text: 'Problems surface on a dashboard and in an alert before a customer ever reports them.',
    practices: ['Structured logs and error tracking', 'Uptime checks and alerts', 'Performance dashboards'],
    tools: ['Logging', 'Alerts', 'CI/CD'] },
}

const links = [
  ['clients', 'edge'], ['edge', 'web'], ['edge', 'api'], ['web', 'api'],
  ['api', 'cache'], ['api', 'db'], ['api', 'queue'], ['api', 'ai'],
  ['queue', 'payments'], ['queue', 'ai'], ['ai', 'db'],
  ['api', 'monitor', 'observe'], ['queue', 'monitor', 'observe'],
]

const modes = [
  { key: 'normal', label: 'Normal day',
    story: 'Pages come from the edge, the API answers from cache where it can, and slow work runs quietly in the background.',
    metrics: { rps: 1200, p95: 86, errors: .01, instances: 2, queue: 12 } },
  { key: 'spike', label: 'Traffic spike',
    story: 'A launch or campaign lands. The API scales out, the cache absorbs repeated reads and the database stays calm.',
    metrics: { rps: 9600, p95: 118, errors: .02, instances: 8, queue: 40 } },
  { key: 'incident', label: 'Provider outage',
    story: 'The payment provider times out. Jobs wait in the queue and retry, checkout keeps working and an alert goes out.',
    metrics: { rps: 1300, p95: 94, errors: .04, instances: 2, queue: 318 } },
]

const badges = {
  normal: { api: '2 instances', cache: 'Hit rate 88%', queue: '12 jobs' },
  spike: { api: '8 instances', cache: 'Hit rate 96%', edge: '74% served at edge', db: 'Load steady' },
  incident: { payments: 'Timing out', queue: 'Retrying 318', monitor: 'Alert sent', web: 'Checkout OK' },
}

const modeNotes = {
  spike: { api: 'Extra API servers start automatically and traffic spreads across them.', cache: 'Most repeated reads are answered from memory.', db: 'Because the cache absorbs reads, the database load barely moves.', edge: 'Most pages never reach a server at all.' },
  incident: { payments: 'The provider is failing. Nothing here can fix that, so the system works around it.', queue: 'Payment jobs wait and retry with backoff instead of failing the checkout.', monitor: 'An alert fires with the failing provider and affected jobs.', web: 'Customers can still check out; confirmation arrives once the provider recovers.' },
}

function path(a, b) {
  const p = nodes[a], q = nodes[b]
  const dx = (q.x - p.x) / 2
  return `M${p.x} ${p.y} C${p.x + dx} ${p.y} ${q.x - dx} ${q.y} ${q.x} ${q.y}`
}

function Counter({ value, format }) {
  const mv = useMotionValue(value)
  const text = useTransform(mv, format)
  useEffect(() => {
    const controls = animate(mv, value, { duration: .9, ease: [.2, .7, .2, 1] })
    return () => controls.stop()
  }, [mv, value])
  return <motion.span>{text}</motion.span>
}

const formats = {
  rps: (v) => v >= 1000 ? `${(v / 1000).toFixed(1)}k` : Math.round(v),
  p95: (v) => `${Math.round(v)}ms`,
  errors: (v) => `${v.toFixed(2)}%`,
  instances: (v) => Math.round(v),
  queue: (v) => Math.round(v),
}

export default function ProductionSystem() {
  const [mode, setMode] = useState('normal')
  const [selected, setSelected] = useState('api')
  const stageRef = useRef(null)
  const inView = useInView(stageRef, { amount: .25 })
  const current = modes.find((m) => m.key === mode)
  const node = nodes[selected]
  const note = modeNotes[mode]?.[selected]

  return (
    <div className="system">
      <div className="system-bar">
        <div className="system-modes" role="group" aria-label="Simulate a scenario">
          {modes.map((m) => (
            <button type="button" key={m.key} aria-pressed={mode === m.key} onClick={() => setMode(m.key)}>
              {mode === m.key && <motion.span layoutId="system-mode" className="system-mode-bg" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <span className={`system-mode-dot is-${m.key}`} />{m.label}
            </button>
          ))}
        </div>
        <dl className="system-metrics">
          <div><dt>Requests / s</dt><dd><Counter value={current.metrics.rps} format={formats.rps} /></dd></div>
          <div><dt>p95 latency</dt><dd><Counter value={current.metrics.p95} format={formats.p95} /></dd></div>
          <div><dt>Error rate</dt><dd><Counter value={current.metrics.errors} format={formats.errors} /></dd></div>
          <div><dt>API servers</dt><dd><Counter value={current.metrics.instances} format={formats.instances} /></dd></div>
          <div className={mode === 'incident' ? 'is-warn' : ''}><dt>Queued jobs</dt><dd><Counter value={current.metrics.queue} format={formats.queue} /></dd></div>
        </dl>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.p key={mode} className="system-story" initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -6, filter: 'blur(4px)' }} transition={{ duration: .3 }}>
          <span className={`system-mode-dot is-${mode}`} />{current.story}
        </motion.p>
      </AnimatePresence>

      <div className="system-scroll">
        <div ref={stageRef} className={`system-stage is-${mode}`}>
          <span className="system-sim">Simulated traffic</span>
          <svg className="system-links" viewBox="0 0 1000 560" aria-hidden="true">
            {links.map(([a, b, kind]) => {
              const broken = mode === 'incident' && b === 'payments'
              return <path key={a + b} d={path(a, b)} className={`system-link ${kind === 'observe' ? 'is-observe' : ''} ${broken ? 'is-broken' : ''} ${selected === a || selected === b ? 'is-lit' : ''}`} />
            })}
            {inView && (
              <g key={mode}>
                {links.map(([a, b, kind]) => {
                  const d = path(a, b)
                  const broken = mode === 'incident' && b === 'payments'
                  const count = kind === 'observe' ? 1 : mode === 'spike' ? 3 : 1
                  const dur = kind === 'observe' ? 4.2 : mode === 'spike' ? 1.5 : 2.6
                  return Array.from({ length: count }, (_, k) => (
                    <circle key={`${a}${b}${k}`} r={kind === 'observe' ? 2.2 : 3.4} className={`system-packet ${broken ? 'is-bounce' : ''} ${kind === 'observe' ? 'is-observe' : ''}`}>
                      {broken ? (
                        <animateMotion dur="2.4s" begin={`${k * .5}s`} repeatCount="indefinite" path={d} keyPoints="0;.78;0" keyTimes="0;.5;1" calcMode="linear" />
                      ) : (
                        <animateMotion dur={`${dur}s`} begin={`${(k * dur) / count + (a.length % 4) * .3}s`} repeatCount="indefinite" path={d} />
                      )}
                    </circle>
                  ))
                })}
              </g>
            )}
          </svg>

          {Object.entries(nodes).map(([key, n]) => {
            const Icon = n.icon
            const badge = badges[mode]?.[key]
            const down = mode === 'incident' && key === 'payments'
            const alert = mode === 'incident' && key === 'monitor'
            return (
              <div key={key} className="system-node-slot" style={{ left: `${n.x / 10}%`, top: `${n.y / 5.6}%` }}>
                <button type="button" className={`system-node ${selected === key ? 'is-selected' : ''} ${down ? 'is-down' : ''} ${alert ? 'is-alert' : ''}`}
                  aria-pressed={selected === key} onClick={() => setSelected(key)}>
                  <span className="system-node-icon">{down ? <Warning weight="fill" /> : alert ? <BellRinging weight="fill" /> : <Icon weight="duotone" />}</span>
                  <span className="system-node-text"><strong>{n.title}</strong><small>{n.tech}</small></span>
                  {key === 'api' && (
                    <span className="system-pips" aria-label={`${current.metrics.instances} API servers`}>
                      {Array.from({ length: 8 }, (_, i) => <i key={i} className={i < current.metrics.instances ? 'is-on' : ''} style={{ transitionDelay: `${i * 60}ms` }} />)}
                    </span>
                  )}
                </button>
                <AnimatePresence>
                  {badge && (
                    <motion.span key={badge} className={`system-badge ${down ? 'is-down' : ''} ${badge === 'Checkout OK' ? 'is-ok' : ''}`} initial={{ opacity: 0, y: 6, scale: .9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -4, scale: .9 }} transition={{ duration: .3 }}>
                      {badge}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
      <p className="system-hint">Swipe the map sideways · tap any part to see what I build there</p>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={selected} className="system-detail" initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }} transition={{ duration: .35, ease: [.2, .7, .2, 1] }}>
          <div className="system-detail-head">
            <span className="system-detail-icon"><node.icon weight="duotone" /></span>
            <div>
              <span className="system-detail-kicker">What I build here</span>
              <h4>{node.title}</h4>
            </div>
          </div>
          <div className="system-detail-body">
            <p>{node.text}</p>
            <ul className="system-practices">{node.practices.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
          <div className="system-detail-side">
            <ul className="system-tools">{node.tools.map((t) => <li key={t}>{t}</li>)}</ul>
            {note && (
              <p className={`system-note is-${mode}`}><span className={`system-mode-dot is-${mode}`} />{note}</p>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
