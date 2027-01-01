import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { CheckCircle, ClipboardText, Code, Eye, Pulse, RocketLaunch, TestTube } from '@phosphor-icons/react'

// How work moves from an idea to production, and what the client gets at
// each stage. Stages light up in turn; clicking one pins it.
const stages = [
  { icon: ClipboardText, title: 'Plan', text: 'Scope, milestones and the riskiest questions answered first.', gets: 'A clear scope and timeline', log: 'scope approved · milestones set' },
  { icon: Code, title: 'Build & review', text: 'Small, reviewed changes on feature branches instead of one big drop.', gets: 'Daily progress updates', log: 'git push origin feature/checkout' },
  { icon: TestTube, title: 'Automated checks', text: 'Linting, type checks and tests run on every push.', gets: 'Fewer bugs reach you', log: 'lint ✓  types ✓  tests ✓' },
  { icon: Eye, title: 'Preview', text: 'Every change gets its own live link to try before it ships.', gets: 'A link to test on your phone', log: 'preview ready → waiting for your review' },
  { icon: RocketLaunch, title: 'Release', text: 'Production deploys with zero downtime and a one-click rollback.', gets: 'Safe, boring launches', log: 'deployed to production · rollback ready' },
  { icon: Pulse, title: 'Monitor', text: 'Errors, uptime and speed are watched after launch, and fixes ship fast.', gets: 'Issues caught early, plus handover docs', log: 'uptime checks green · no new errors' },
]

export default function DeliveryPipeline() {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: .4 })
  const [active, setActive] = useState(0)
  const [pinned, setPinned] = useState(false)

  useEffect(() => {
    if (!inView || pinned || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => setActive((i) => (i + 1) % stages.length), 2200)
    return () => clearInterval(timer)
  }, [inView, pinned])

  useEffect(() => {
    if (!pinned) return
    const timer = setTimeout(() => setPinned(false), 9000)
    return () => clearTimeout(timer)
  }, [pinned, active])

  const pick = (i) => { setActive(i); setPinned(true) }
  const stage = stages[active]

  return (
    <div className="pipeline" ref={ref}>
      <div className="pipeline-head">
        <div>
          <span className="pipeline-kicker">From commit to production</span>
          <h3>How work reaches <em>your users.</em></h3>
        </div>
        <div className="pipeline-log" aria-live="polite">
          <span className="pipeline-log-dots"><i /><i /><i /></span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.code key={active} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: .25 }}>
              <b>$</b> {stage.log}<span className="pipeline-caret" />
            </motion.code>
          </AnimatePresence>
        </div>
      </div>

      <ol className="pipeline-track" style={{ '--stages': stages.length, '--progress': active / (stages.length - 1) }}>
        <span className="pipeline-rail" aria-hidden="true">
          <span className="pipeline-fill" />
          <motion.span className="pipeline-token" animate={{ left: `${(active / (stages.length - 1)) * 100}%` }} transition={{ type: 'spring', stiffness: 120, damping: 22 }} />
        </span>
        {stages.map((s, i) => {
          const Icon = s.icon
          const state = i < active ? 'is-done' : i === active ? 'is-active' : ''
          return (
            <li key={s.title} className={`pipeline-stage ${state}`}>
              <button type="button" onClick={() => pick(i)} aria-pressed={i === active}>
                <span className="pipeline-node">{i < active ? <CheckCircle weight="fill" /> : <Icon weight="duotone" />}</span>
                <span className="pipeline-num">{String(i + 1).padStart(2, '0')}</span>
                <strong>{s.title}</strong>
                <span className="pipeline-text">{s.text}</span>
                <span className="pipeline-gets"><small>You get</small>{s.gets}</span>
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
