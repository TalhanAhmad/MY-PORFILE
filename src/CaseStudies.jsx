import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { AnimatePresence, LayoutGroup, MotionConfig, motion, useInView } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, GithubLogo, Plus, X } from '@phosphor-icons/react'
import { caseStudies, filters } from './case-study-content'
import './case-studies.css'

const sections = [
  { key: 'intro', label: 'Introduction', hint: 'The product & context', heading: null },
  { key: 'problem', label: 'Problem', hint: 'What stood in the way', heading: <>What stood <em>in the way</em></> },
  { key: 'solution', label: 'Solution', hint: 'What we built', heading: <>What we <em>built</em></> },
  { key: 'process', label: 'Process', hint: 'How it came together', heading: <>How it came <em>together</em></> },
  { key: 'outcome', label: 'Outcome', hint: 'What changed', heading: <>What <em>changed</em></> },
  { key: 'stack', label: 'Stack & links', hint: 'Tools and live work', heading: <>Built <em>with</em></> },
]

// Geometry in a 1000 × 540 box: the dome sits on the bottom edge and the
// section nodes orbit it on a wider arc. Lines run from the rim to each node.
const H = 540, TOP = 96, CX = 500, R = 200
const nodes = [166, 136, 106, 74, 44, 14].map((deg) => {
  const t = deg * Math.PI / 180, cos = Math.cos(t), sin = Math.sin(t)
  const x = CX + 400 * cos, y = H - 390 * sin
  const sx = CX + R * cos, sy = H - R * sin
  const cx = CX + (R + 120) * cos, cy = H - (R + 120) * sin
  const f = (n) => n.toFixed(1)
  return { x, y, sx, sy, d: `M${f(sx)} ${f(sy)} C${f(cx)} ${f(cy)} ${f(x)} ${f(y + 70)} ${f(x)} ${f(y)}` }
})

const compactQuery = window.matchMedia('(max-width: 900px)')
function subscribeCompact(notify) {
  compactQuery.addEventListener('change', notify)
  return () => compactQuery.removeEventListener('change', notify)
}
const useCompact = () => useSyncExternalStore(subscribeCompact, () => compactQuery.matches)

const spring = { type: 'spring', stiffness: 240, damping: 30, mass: .9 }
const pad = (n) => String(n).padStart(2, '0')

function Dome({ project, total }) {
  return (
    <div className="cs-dome">
      <svg viewBox="-210 -210 420 210" aria-hidden="true">
        <defs>
          <clipPath id="cs-dome-clip"><path d="M-200 0A200 200 0 0 1 200 0Z" /></clipPath>
          <radialGradient id="cs-dome-shade" cx="50%" cy="100%" r="100%">
            <stop offset="0" stopColor="#0b0d11" stopOpacity=".2" />
            <stop offset=".7" stopColor="#0b0d11" stopOpacity=".75" />
            <stop offset="1" stopColor="#050608" stopOpacity="1" />
          </radialGradient>
          <radialGradient id="cs-dome-glow" cx="34%" cy="18%" r="60%">
            <stop offset="0" stopColor="#c7ff4a" stopOpacity=".16" />
            <stop offset="1" stopColor="#c7ff4a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g clipPath="url(#cs-dome-clip)">
          <rect x="-200" y="-200" width="400" height="200" fill="#0b0d11" />
          <AnimatePresence>
            <motion.image key={project.image} className="cs-dome-image" href={project.image}
              x="-200" y="-200" width="400" height="200" preserveAspectRatio="xMidYMid slice"
              initial={{ opacity: 0 }} animate={{ opacity: .2 }} exit={{ opacity: 0 }} transition={{ duration: .6 }} />
          </AnimatePresence>
          <rect x="-200" y="-200" width="400" height="200" fill="url(#cs-dome-shade)" />
          <rect x="-200" y="-200" width="400" height="200" fill="url(#cs-dome-glow)" />
          <g className="cs-dome-grid">
            {[15, 32, 50, 68].map((deg) => {
              const y = -200 * Math.sin(deg * Math.PI / 180)
              return <line key={deg} x1="-200" x2="200" y1={y} y2={y} />
            })}
            {Array.from({ length: 6 }, (_, i) => (
              <ellipse key={i} className="cs-meridian" rx="200" ry="200" style={{ animationDelay: `${-i * 2}s` }} />
            ))}
          </g>
        </g>
        <path className="cs-dome-rim" d="M-200 0A200 200 0 0 1 200 0" />
      </svg>
      <div className="cs-dome-label">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.small key={project.number} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
            {project.number} / {pad(total)}
          </motion.small>
        </AnimatePresence>
        <h3>Case <em>study</em></h3>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={project.title} initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -8, filter: 'blur(6px)' }} transition={{ duration: .35 }}>
            <strong>{project.title}</strong>
            <p>{project.tag}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

function SectionBody({ section, project, study, stack, total, onStart }) {
  if (section === 'intro') {
    const status = project.link ? 'Live product' : project.repo ? 'Open-source code' : 'Private build'
    return (
      <div className="cs-split">
        <div>
          <p className="cs-lead">{project.summary}</p>
          <dl className="cs-facts">
            <div><dt>Industry</dt><dd>{project.tag}</dd></div>
            <div><dt>Case</dt><dd>{project.number} of {pad(total)}</dd></div>
            <div><dt>Status</dt><dd>{status}</dd></div>
            {stack && <div><dt>Core stack</dt><dd>{stack.join(' · ')}</dd></div>}
          </dl>
        </div>
        <figure className={`cs-shot ${project.imageFit === 'contain' ? 'is-contain' : ''}`}>
          <img src={project.image} alt={`${project.title} interface`} />
        </figure>
      </div>
    )
  }
  if (section === 'process') {
    return (
      <ol className="cs-steps">
        {study.process.map(([title, text], i) => (
          <motion.li key={title} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .15 + i * .09 }}>
            <span>{pad(i + 1)}</span>
            <div><strong>{title}</strong><p>{text}</p></div>
          </motion.li>
        ))}
      </ol>
    )
  }
  if (section === 'stack') {
    return (
      <div className="cs-split">
        <div>
          {stack ? <ul className="cs-chips">{stack.map((s) => <li key={s}>{s}</li>)}</ul> : <p className="cs-note">Full stack details are available on request.</p>}
          <p className="cs-lead cs-lead-small">{project.tag}</p>
          <div className="cs-links">
            {project.link && <a className="cs-link is-primary" href={project.link} target="_blank" rel="noreferrer">Visit live site <ArrowUpRight weight="bold" /></a>}
            {project.repo && <a className="cs-link" href={project.repo} target="_blank" rel="noreferrer"><GithubLogo weight="bold" /> View code</a>}
            {!project.link && !project.repo && <span className="cs-note">Private build: a walkthrough is available on request.</span>}
          </div>
        </div>
        <figure className={`cs-shot ${project.imageFit === 'contain' ? 'is-contain' : ''}`}>
          <img src={project.image} alt={`${project.title} interface`} />
        </figure>
      </div>
    )
  }
  return (
    <>
      <p className="cs-statement">{study[section]}</p>
      {section === 'outcome' && (
        <a className="cs-link is-primary" href="#contact" onClick={onStart}>Start a similar project <ArrowUpRight weight="bold" /></a>
      )}
    </>
  )
}

function CaseStudies({ projects, stacks }) {
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(projects[0].title)
  const [origin, setOrigin] = useState(null)
  const [active, setActive] = useState(null)
  const [hover, setHover] = useState(null)
  const stageRef = useRef(null)
  const railRef = useRef(null)
  const backRef = useRef(null)
  const lastActive = useRef(null)
  const inView = useInView(stageRef, { once: true, amount: .35 })
  const compact = useCompact()

  const counts = useMemo(() => Object.fromEntries(filters.map(({ key }) => [
    key, key === 'all' ? projects.length : projects.filter((p) => caseStudies[p.title]?.cats.includes(key)).length,
  ])), [projects])
  const list = useMemo(() => filter === 'all' ? projects : projects.filter((p) => caseStudies[p.title]?.cats.includes(filter)), [filter, projects])

  const project = projects.find((p) => p.title === selected)
  const study = caseStudies[project.title]
  const stack = stacks[project.title]
  const activeIndex = sections.findIndex((s) => s.key === active)

  const pickFilter = (key) => {
    setFilter(key)
    const next = key === 'all' ? projects : projects.filter((p) => caseStudies[p.title]?.cats.includes(key))
    if (!next.some((p) => p.title === selected)) setSelected(next[0].title)
  }
  const step = (dir) => {
    const i = list.findIndex((p) => p.title === selected)
    setSelected(list[(i + dir + list.length) % list.length].title)
  }
  const shiftSection = (dir) => setActive(sections[(activeIndex + dir + sections.length) % sections.length].key)
  const open = (key) => { setOrigin(key); setActive(key) }
  const close = () => { setActive(null); setOrigin(null) }

  // Keep the chosen project centred in the rail without moving the page.
  useEffect(() => {
    const rail = railRef.current
    const chip = rail?.querySelector('[aria-pressed="true"]')
    if (chip) rail.scrollTo({ left: chip.offsetLeft - rail.clientWidth / 2 + chip.clientWidth / 2, behavior: 'smooth' })
  }, [selected, filter])

  // Move focus into the open panel, and back to its node when it closes.
  useEffect(() => {
    if (origin) {
      lastActive.current = origin
      backRef.current?.focus({ preventScroll: true })
    } else if (lastActive.current) {
      stageRef.current?.querySelector(`[data-cs-node="${lastActive.current}"]`)?.focus({ preventScroll: true })
    }
  }, [origin])

  useEffect(() => {
    if (!active) return
    const close = () => { setActive(null); setOrigin(null) }
    const onKey = (event) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        setActive((key) => {
          const i = sections.findIndex((s) => s.key === key)
          return sections[(i + (event.key === 'ArrowRight' ? 1 : -1) + sections.length) % sections.length].key
        })
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  useEffect(() => {
    if (!(active && compact)) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [active, compact])

  const current = sections[activeIndex]

  return (
    <MotionConfig reducedMotion="user">
      <section className="work cs section-light" id="work">
        <div className="content-wrap section-heading" data-reveal>
          <div>
            <span className="section-kicker dark-kicker">02 / Case studies</span>
            <h2>Every build, told as a <em>case study.</em></h2>
          </div>
          <div className="cs-heading-side">
            <p>{projects.length} products across SaaS, AI, e-commerce and the web. Pick one that looks like yours, then open any part of the story.</p>
            <div className="slider-controls">
              <button type="button" aria-label="Previous case study" onClick={() => step(-1)}><ArrowLeft /></button>
              <button type="button" aria-label="Next case study" onClick={() => step(1)}><ArrowRight /></button>
            </div>
          </div>
        </div>

        <div className="content-wrap cs-picker" data-reveal>
          <div className="cs-filters" role="group" aria-label="Filter case studies by type">
            {filters.map(({ key, label }) => (
              <button type="button" key={key} aria-pressed={filter === key} onClick={() => pickFilter(key)}>
                {label} <span>{pad(counts[key])}</span>
              </button>
            ))}
          </div>
          <div className="cs-rail" ref={railRef} role="group" aria-label="Choose a case study">
            <AnimatePresence initial={false} mode="popLayout">
              {list.map((p) => (
                <motion.button layout type="button" key={p.title} aria-pressed={p.title === selected} onClick={() => setSelected(p.title)}
                  initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .9 }} transition={{ duration: .25 }}>
                  <span>{p.number}</span>{p.title}
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        </div>

        <div className="content-wrap">
          <LayoutGroup>
            <div ref={stageRef} className={`cs-stage ${inView ? 'is-in' : ''} ${active ? 'has-open' : ''}`}>
              <svg className="cs-lines" viewBox={`0 ${TOP} 1000 ${H - TOP}`} aria-hidden="true">
                <path className="cs-orbit" d={`M${CX - 400} ${H}A400 390 0 0 1 ${CX + 400} ${H}`} />
                <path className="cs-orbit cs-orbit-inner" d={`M${CX - 280} ${H}A280 280 0 0 1 ${CX + 280} ${H}`} />
                <g key={project.title}>
                  {nodes.map((n, i) => (
                    <g key={i} className={hover === i || sections[i].key === active ? 'is-hot' : ''}>
                      <motion.path className="cs-line" d={n.d} initial={{ pathLength: 0, opacity: 0 }}
                        animate={inView ? { pathLength: 1, opacity: 1 } : {}}
                        transition={{ duration: .9, delay: .15 + i * .07, ease: [.2, .7, .2, 1] }} />
                      <motion.circle className="cs-anchor" cx={n.sx} cy={n.sy} r="4.5" initial={{ scale: 0 }}
                        animate={inView ? { scale: 1 } : {}} transition={{ delay: .1 + i * .07 }} />
                      {inView && (
                        <circle className="cs-pulse" r="3">
                          <animateMotion dur={`${3 + i * .4}s`} begin={`${1 + i * .2}s`} repeatCount="indefinite" path={n.d} />
                        </circle>
                      )}
                    </g>
                  ))}
                </g>
              </svg>

              <Dome project={project} total={projects.length} />

              <div className="cs-nodes">
                {sections.map((s, i) => (
                  <div key={s.key} className="cs-node-slot" style={{ left: `${nodes[i].x / 10}%`, top: `${(nodes[i].y - TOP) / (H - TOP) * 100}%`, '--i': i }}>
                    {origin !== s.key && (
                      <motion.button layoutId={`cs-${s.key}`} type="button" className="cs-node" data-cs-node={s.key}
                        style={{ borderRadius: 999 }} transition={spring}
                        onClick={() => open(s.key)} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}
                        onFocus={() => setHover(i)} onBlur={() => setHover(null)} aria-label={`Open ${s.label} for ${project.title}`}>
                        <motion.span layout="position" className="cs-node-num">{pad(i + 1)}</motion.span>
                        <motion.span layout="position" className="cs-node-text"><strong>{s.label}</strong><small>{s.hint}</small></motion.span>
                        <motion.span layout="position" className="cs-node-plus"><Plus weight="bold" /></motion.span>
                      </motion.button>
                    )}
                  </div>
                ))}
              </div>

              {origin && active && (
                <motion.div layoutId={`cs-${origin}`} className="cs-panel" style={{ borderRadius: 28 }} transition={spring}
                  role="dialog" aria-modal={compact} aria-label={`${current.label}: ${project.title} case study`}>
                  <motion.div className="cs-panel-inner" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .16, duration: .25 }}>
                    <div className="cs-panel-top">
                      <button ref={backRef} type="button" className="cs-back" onClick={close}><ArrowLeft weight="bold" /> Back to case study</button>
                      <span className="cs-panel-project">{project.number} · {project.title}</span>
                      <button type="button" className="cs-close" onClick={close} aria-label="Close case study section"><X weight="bold" /></button>
                    </div>
                    <div className="cs-panel-body">
                      <nav className="cs-panel-nav" aria-label="Case study sections">
                        {sections.map((s, i) => (
                          <button type="button" key={s.key} className={s.key === active ? 'is-on' : ''} aria-current={s.key === active ? 'step' : undefined} onClick={() => setActive(s.key)}>
                            <span>{pad(i + 1)}</span>{s.label}
                          </button>
                        ))}
                      </nav>
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.article key={`${project.title}-${active}`} className="cs-article"
                          initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .3, ease: [.2, .7, .2, 1] }}>
                          <span className="cs-article-kicker">{pad(activeIndex + 1)} / {current.label}</span>
                          <h3>{current.heading ?? project.title}</h3>
                          <SectionBody section={active} project={project} study={study} stack={stack} total={projects.length} onStart={close} />
                        </motion.article>
                      </AnimatePresence>
                    </div>
                    <div className="cs-panel-foot">
                      <button type="button" onClick={() => shiftSection(-1)}><ArrowLeft weight="bold" /> {sections[(activeIndex + sections.length - 1) % sections.length].label}</button>
                      <div className="cs-dots" aria-hidden="true">{sections.map((s) => <i key={s.key} className={s.key === active ? 'is-on' : ''} />)}</div>
                      <button type="button" onClick={() => shiftSection(1)}>{sections[(activeIndex + 1) % sections.length].label} <ArrowRight weight="bold" /></button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </div>
          </LayoutGroup>
        </div>
      </section>
    </MotionConfig>
  )
}

export default CaseStudies
