import { useEffect, useRef } from 'react'

const turn = Math.PI * 2
const cycle = 9000
const blade = new Path2D()
blade.roundRect(-49, -102, 98, 204, 14)
blade.roundRect(-31, -81, 62, 162, 7)

function finish(ctx, stops) {
  const paint = ctx.createLinearGradient(-48, -102, 48, 102)
  stops.forEach(([position, color]) => paint.addColorStop(position, color))
  return paint
}

// Parallel metal plates viewed from slightly above and to the right.
// Each rotates around the same shaft, with a phase offset along its length.
function draw(ctx, phase) {
  ctx.clearRect(0, 0, 560, 344)
  ctx.save()
  ctx.translate(280, 172)
  ctx.rotate(-.21)
  const depth = .47 + .05 * Math.sin(phase)
  for (let i = -17; i <= 17; i++) {
    const t = i / 17
    const angle = t * 2.28 + .74 * Math.sin(phase - 2.4 * t) + .23
    const c = Math.cos(angle)
    const s = Math.sin(angle)
    const accent = i >= 3 && i <= 5
    const x = t * 181
    const y = 18 * Math.sin(3.5 * t - phase)
    ctx.save()
    ctx.translate(x, y)
    ctx.transform(depth * c, s, -depth * s, c, 0, 0)
    ctx.fillStyle = accent ? '#78971a' : '#38434a'
    ctx.fill(blade, 'evenodd')
    ctx.strokeStyle = accent ? '#dbff8b' : '#b7c2c4'
    ctx.lineWidth = 1.5
    ctx.stroke(blade)
    ctx.translate(3.4 * c / depth, -3.4 * s / depth)
    const glint = .48 + .32 * Math.sin(angle + phase)
    ctx.fillStyle = accent
      ? finish(ctx, [[0, '#f2ffbe'], [glint, '#c7ff4a'], [1, '#659416']])
      : finish(ctx, [[0, '#929c9f'], [glint * .66, '#33414b'], [glint, '#c6d1d0'], [(1 + glint) / 2, '#263036'], [1, '#192229']])
    ctx.fill(blade, 'evenodd')
    ctx.strokeStyle = accent ? '#eeffab' : '#222a30'
    ctx.lineWidth = 1.3
    ctx.stroke(blade)
    ctx.restore()
  }
  ctx.restore()
}

export default function KineticFold() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    let frame
    let start = 0
    let last = 0
    let phase = 0

    // Scale the backing store to the displayed size, especially on phones.
    const resize = new ResizeObserver(() => {
      const scale = Math.min(2, canvas.clientWidth * 2 / 560)
      canvas.width = Math.round(560 * scale)
      canvas.height = Math.round(344 * scale)
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
      draw(ctx, reduced.matches ? 0 : phase)
    })
    resize.observe(canvas)

    function animate(now) {
      if (now - last >= 1000 / 30) {
        phase = (now - start) / cycle * turn
        draw(ctx, phase)
        last = now
      }
      frame = requestAnimationFrame(animate)
    }

    function sync() {
      cancelAnimationFrame(frame)
      if (reduced.matches) draw(ctx, 0)
      else if (visible) {
        start = performance.now() - phase / turn * cycle
        frame = requestAnimationFrame(animate)
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(canvas)
    reduced.addEventListener('change', sync)
    return () => {
      resize.disconnect()
      observer.disconnect()
      reduced.removeEventListener('change', sync)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="engineering-backdrop" aria-hidden="true">
      <canvas width="1120" height="688" ref={ref} />
    </div>
  )
}
