import { useRef, useEffect } from 'react'

export default function EEGCanvas({ className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let animId
    let time = 0

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.scale(dpr, dpr)
    }
    resize()
    window.addEventListener('resize', resize)

    const channels = [
      { color: 'rgba(16, 185, 129, 0.7)', freq: 1.2, amp: 0.6, phase: 0, speed: 0.02, label: 'Delta' },
      { color: 'rgba(52, 211, 153, 0.5)', freq: 2.5, amp: 0.4, phase: 1.2, speed: 0.025, label: 'Theta' },
      { color: 'rgba(59, 130, 246, 0.5)', freq: 4.0, amp: 0.3, phase: 2.4, speed: 0.03, label: 'Alpha' },
      { color: 'rgba(99, 102, 241, 0.4)', freq: 7.0, amp: 0.2, phase: 3.6, speed: 0.035, label: 'Beta' },
      { color: 'rgba(168, 85, 247, 0.35)', freq: 12.0, amp: 0.12, phase: 4.8, speed: 0.04, label: 'Gamma' },
    ]

    const draw = () => {
      const rect = canvas.getBoundingClientRect()
      const w = rect.width
      const h = rect.height

      ctx.clearRect(0, 0, w, h)
      time += 1

      channels.forEach((ch) => {
        ctx.beginPath()
        ctx.strokeStyle = ch.color
        ctx.lineWidth = 1.5
        ctx.lineJoin = 'round'

        const centerY = h / 2

        for (let x = 0; x < w; x++) {
          const t = (x / w) * Math.PI * 2 * ch.freq + time * ch.speed + ch.phase
          const noise = Math.sin(t * 3.7) * 0.1 + Math.sin(t * 7.3) * 0.05
          const burst = Math.sin(time * 0.005 + ch.phase) * 0.3 + 0.7
          const y = centerY + Math.sin(t) * ch.amp * h * 0.4 * burst + noise * h * 0.05

          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.stroke()

        // glow pass
        ctx.beginPath()
        ctx.strokeStyle = ch.color.replace(/[\d.]+\)$/, '0.15)')
        ctx.lineWidth = 6
        for (let x = 0; x < w; x += 2) {
          const t = (x / w) * Math.PI * 2 * ch.freq + time * ch.speed + ch.phase
          const noise = Math.sin(t * 3.7) * 0.1 + Math.sin(t * 7.3) * 0.05
          const burst = Math.sin(time * 0.005 + ch.phase) * 0.3 + 0.7
          const y = centerY + Math.sin(t) * ch.amp * h * 0.4 * burst + noise * h * 0.05
          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.stroke()
      })

      // scanning line
      const scanX = ((time * 2) % w)
      const grad = ctx.createLinearGradient(scanX - 80, 0, scanX, 0)
      grad.addColorStop(0, 'rgba(16, 185, 129, 0)')
      grad.addColorStop(1, 'rgba(16, 185, 129, 0.15)')
      ctx.fillStyle = grad
      ctx.fillRect(scanX - 80, 0, 80, h)

      animId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full ${className}`}
      style={{ display: 'block' }}
    />
  )
}
