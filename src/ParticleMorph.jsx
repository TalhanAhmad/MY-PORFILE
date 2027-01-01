import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

// A field of particles that rebuilds itself into a new shape every few
// seconds: a rotating sphere, the </> code glyph, a DNA-like data helix and
// the letters "AI". Pointer movement scatters nearby particles.
const W = 560, H = 350, COUNT = 1400, HOLD = 3600
const shapes = ['Neural models', 'Clean code', 'Data pipelines', 'AI products']

function sampleText(text, size) {
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  ctx.font = `800 ${size}px Manrope, Arial, sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#fff'
  ctx.fillText(text, W / 2, H / 2 + size * .04)
  const { data } = ctx.getImageData(0, 0, W, H)
  const hits = []
  for (let y = 0; y < H; y += 2) {
    for (let x = 0; x < W; x += 2) {
      if (data[(y * W + x) * 4 + 3] > 140) hits.push([x - W / 2, y - H / 2])
    }
  }
  return Array.from({ length: COUNT }, () => {
    const [x, y] = hits[Math.floor(Math.random() * hits.length)] ?? [0, 0]
    return { x: x + Math.random() - .5, y: y + Math.random() - .5, z: (Math.random() - .5) * 46 }
  })
}

const sphere = Array.from({ length: COUNT }, (_, i) => {
  const y = 1 - (i / (COUNT - 1)) * 2
  const r = Math.sqrt(1 - y * y)
  const a = i * Math.PI * (3 - Math.sqrt(5))
  return { x: Math.cos(a) * r * 128, y: y * 128, z: Math.sin(a) * r * 128 }
})

function rotate(p, ay, ax) {
  const cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax)
  const x = p.x * cy + p.z * sy
  const z = -p.x * sy + p.z * cy
  return { x, y: p.y * cx - z * sx, z: p.y * sx + z * cx }
}

function helixPoint(i, time) {
  const turn = (t) => t * Math.PI * 4 + time * .0012
  // Every fifth particle sits on one of the rungs between the two strands.
  if (i % 5 === 0) {
    const t = Math.round((i / COUNT) * 22) / 22
    const k = ((i * 7919) % 97) / 48.5 - 1
    return { x: (t - .5) * 400, y: Math.sin(turn(t)) * 66 * k, z: Math.cos(turn(t)) * 66 * k }
  }
  const t = i / COUNT
  const strand = i % 2 ? 1 : -1
  return { x: (t - .5) * 400, y: Math.sin(turn(t)) * 66 * strand, z: Math.cos(turn(t)) * 66 * strand }
}

export default function ParticleMorph() {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)
  const [shape, setShape] = useState(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let glyphs = [sampleText('</>', 196), sampleText('AI', 250)]
    document.fonts?.ready.then(() => { glyphs = [sampleText('</>', 196), sampleText('AI', 250)] })

    const particles = Array.from({ length: COUNT }, (_, i) => ({
      x: (Math.random() - .5) * W * 1.4, y: (Math.random() - .5) * H * 1.4, vx: 0, vy: 0,
      lime: i % 9 === 0, size: .9 + Math.random() * .9, shape: 0, delay: 0,
    }))
    const pointer = { x: -9999, y: -9999 }
    let scale = 1, width = 0, height = 0, frame, visible = false, start = performance.now(), current = 0

    function target(p, i, time) {
      if (p.shape === 0) return rotate(sphere[i], time * .00042, -.32)
      if (p.shape === 2) return helixPoint(i, time)
      const glyph = glyphs[p.shape === 1 ? 0 : 1][i]
      return rotate(glyph, Math.sin(time * .0008) * .38, Math.sin(time * .0006) * .12)
    }

    function step(time, settle) {
      const phase = Math.floor((time - start) / HOLD) % shapes.length
      if (phase !== current) {
        current = phase
        setShape(phase)
        // Sweep the change across the field from left to right.
        particles.forEach((p) => { p.delay = time + (p.x / W + .7) * 520 + Math.random() * 160 })
      }
      ctx.clearRect(0, 0, width, height)
      const cx = width / 2, cy = height / 2
      for (const pass of [false, true]) {
        ctx.fillStyle = pass ? '#c7ff4a' : '#cfd8da'
        ctx.globalCompositeOperation = pass ? 'lighter' : 'source-over'
        for (let i = 0; i < COUNT; i++) {
          const p = particles[i]
          if (p.lime !== pass) continue
          if (p.shape !== current && time >= p.delay) p.shape = current
          const t = target(p, i, time)
          const f = 420 / (420 + t.z)
          const tx = t.x * f, ty = t.y * f
          if (settle) { p.x = tx; p.y = ty }
          else {
            let ax = (tx - p.x) * .05, ay = (ty - p.y) * .05
            const dx = p.x - pointer.x, dy = p.y - pointer.y, d2 = dx * dx + dy * dy
            if (d2 < 4900 && d2 > .01) {
              const push = (1 - Math.sqrt(d2) / 70) * 2.6
              const d = Math.sqrt(d2)
              ax += dx / d * push
              ay += dy / d * push
            }
            p.vx = (p.vx + ax) * .82
            p.vy = (p.vy + ay) * .82
            p.x += p.vx
            p.y += p.vy
          }
          const depth = Math.min(1, Math.max(.12, (f - .74) / .5))
          const s = (p.size + (pass ? .5 : 0)) * f * scale
          ctx.globalAlpha = pass ? Math.min(1, depth + .25) : depth * .85
          ctx.fillRect(cx + p.x * scale - s / 2, cy + p.y * scale - s / 2, s, s)
        }
      }
      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = 'source-over'
    }

    function loop(time) {
      step(time, false)
      frame = requestAnimationFrame(loop)
    }

    function sync() {
      cancelAnimationFrame(frame)
      if (reduced.matches) step(start, true)
      else if (visible) frame = requestAnimationFrame(loop)
    }

    const resize = new ResizeObserver(() => {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      scale = width / W
      if (reduced.matches) step(start, true)
    })
    resize.observe(canvas)

    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    observer.observe(canvas)
    reduced.addEventListener('change', sync)

    const wrap = wrapRef.current
    const move = (event) => {
      const box = canvas.getBoundingClientRect()
      pointer.x = (event.clientX - box.left - box.width / 2) / scale
      pointer.y = (event.clientY - box.top - box.height / 2) / scale
    }
    const leave = () => { pointer.x = -9999; pointer.y = -9999 }
    wrap.addEventListener('pointermove', move)
    wrap.addEventListener('pointerleave', leave)

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer.disconnect()
      reduced.removeEventListener('change', sync)
      wrap.removeEventListener('pointermove', move)
      wrap.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <div className="engineering-morph" ref={wrapRef} aria-hidden="true">
      <canvas ref={canvasRef} />
      <div className="morph-caption">
        <span className="morph-dot" />
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={shape} initial={{ opacity: 0, y: 6, filter: 'blur(4px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -6, filter: 'blur(4px)' }} transition={{ duration: .3 }}>
            {shapes[shape]}
          </motion.span>
        </AnimatePresence>
        <span className="morph-ticks">{shapes.map((s, i) => <i key={s} className={i === shape ? 'is-on' : ''} />)}</span>
      </div>
    </div>
  )
}
