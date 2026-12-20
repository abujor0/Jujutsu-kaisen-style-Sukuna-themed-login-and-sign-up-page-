import { useEffect, useRef } from 'react'
import { RANK_THEMES } from '../ranks'

const EMBER_COUNT = 46

function createEmber(width, height, initial = false) {
  const isSecondary = Math.random() < 0.3
  return {
    x: Math.random() * width,
    y: initial ? Math.random() * height : height + Math.random() * 40,
    vx: (Math.random() - 0.5) * 0.45,
    vy: -(0.38 + Math.random() * 1.1),
    size: 1 + Math.random() * 2.6,
    alpha: 0.22 + Math.random() * 0.68,
    life: Math.random() * Math.PI * 2,
    wobbleSpeed: 0.015 + Math.random() * 0.03,
    wobbleAmp: 0.3 + Math.random() * 0.6,
    isSecondary,
  }
}

function getTargetPalette(mode, rank) {
  if (mode !== 'signup') {
    return {
      ember: [225, 42, 42],
      secondary: [242, 198, 112],
      slashAlpha: 0.28,
    }
  }
  const theme = RANK_THEMES[rank] || RANK_THEMES.Heian
  return {
    ember: theme.ember,
    secondary: theme.secondaryEmber,
    slashAlpha: theme.slashAlpha,
  }
}

export function CursedEnergyCanvas({ mode, rank }) {
  const canvasRef = useRef(null)
  const targetRef = useRef(getTargetPalette(mode, rank))

  useEffect(() => {
    targetRef.current = getTargetPalette(mode, rank)
  }, [mode, rank])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    let width = 0
    let height = 0
    let frameId = 0
    let embers = []
    let slashCooldown = 140
    let activeSlash = null

    const init = targetRef.current
    const colorState = {
      r: init.ember[0],
      g: init.ember[1],
      b: init.ember[2],
      sr: init.secondary[0],
      sg: init.secondary[1],
      sb: init.secondary[2],
      sa: init.slashAlpha,
    }

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = parent.clientWidth
      height = parent.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      if (embers.length === 0) {
        embers = Array.from({ length: EMBER_COUNT }, () =>
          createEmber(width, height, true),
        )
      }
    }

    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      const target = targetRef.current
      colorState.r += (target.ember[0] - colorState.r) * 0.06
      colorState.g += (target.ember[1] - colorState.g) * 0.06
      colorState.b += (target.ember[2] - colorState.b) * 0.06
      colorState.sr += (target.secondary[0] - colorState.sr) * 0.06
      colorState.sg += (target.secondary[1] - colorState.sg) * 0.06
      colorState.sb += (target.secondary[2] - colorState.sb) * 0.06
      colorState.sa += (target.slashAlpha - colorState.sa) * 0.06

      const r = Math.round(colorState.r)
      const g = Math.round(colorState.g)
      const b = Math.round(colorState.b)
      const sr = Math.round(colorState.sr)
      const sg = Math.round(colorState.sg)
      const sb = Math.round(colorState.sb)

      for (let i = 0; i < embers.length; i++) {
        const p = embers[i]
        p.life += p.wobbleSpeed
        p.x += p.vx + Math.sin(p.life) * p.wobbleAmp
        p.y += p.vy

        if (p.y < -24 || p.x < -24 || p.x > width + 24) {
          embers[i] = createEmber(width, height, false)
          continue
        }

        const pulse = 0.68 + Math.sin(p.life * 2.2) * 0.32
        const currentAlpha = p.alpha * pulse
        const er = p.isSecondary ? sr : r
        const eg = p.isSecondary ? sg : g
        const eb = p.isSecondary ? sb : b

        const grad = ctx.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          p.size * 5.2,
        )
        grad.addColorStop(0, `rgba(255, 248, 236, ${currentAlpha * 0.92})`)
        grad.addColorStop(0.28, `rgba(${er}, ${eg}, ${eb}, ${currentAlpha * 0.85})`)
        grad.addColorStop(1, `rgba(${er}, ${eg}, ${eb}, 0)`)

        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * 5.2, 0, Math.PI * 2)
        ctx.fill()
      }

      if (!prefersReducedMotion) {
        slashCooldown -= 1
        if (slashCooldown <= 0 && !activeSlash && width > 200) {
          const fromLeft = Math.random() > 0.5
          const yStart = height * (0.14 + Math.random() * 0.72)
          const angle = (Math.random() - 0.5) * 0.55
          const len = width * (0.55 + Math.random() * 0.45)
          activeSlash = {
            x1: fromLeft ? -40 : width + 40,
            y1: yStart,
            x2: fromLeft ? -40 + Math.cos(angle) * len : width + 40 - Math.cos(angle) * len,
            y2: yStart + Math.sin(angle) * len,
            life: 1,
          }
          slashCooldown = 210 + Math.random() * 230
        }

        if (activeSlash) {
          ctx.save()
          ctx.strokeStyle = `rgba(${sr}, ${sg}, ${sb}, ${activeSlash.life * colorState.sa})`
          ctx.lineWidth = 1.5 * activeSlash.life
          ctx.shadowColor = `rgba(${r}, ${g}, ${b}, ${activeSlash.life * 0.75})`
          ctx.shadowBlur = 14
          ctx.beginPath()
          ctx.moveTo(activeSlash.x1, activeSlash.y1)
          ctx.lineTo(activeSlash.x2, activeSlash.y2)
          ctx.stroke()
          ctx.restore()

          activeSlash.life -= 0.045
          if (activeSlash.life <= 0) {
            activeSlash = null
          }
        }

        frameId = window.requestAnimationFrame(draw)
      }
    }

    draw()

    return () => {
      window.removeEventListener('resize', resize)
      window.cancelAnimationFrame(frameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      aria-hidden="true"
    />
  )
}
