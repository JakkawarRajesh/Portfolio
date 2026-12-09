import { useEffect, useRef, useState } from 'react'

export default function Scene3D() {
  const canvasRef = useRef(null)
  const [webglFailed, setWebglFailed] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    let disposed = false
    let controller = null
    let rafId = 0
    let paintTimer = 0
    let maxScroll = 1
    let targetScroll = 0
    let targetPointerX = 0
    let targetPointerY = 0
    let lastTime = performance.now()

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointerQuery = window.matchMedia('(pointer: fine)')

    const measureMaxScroll = () => {
      maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
    }

    const updateScroll = () => {
      targetScroll = maxScroll > 0 ? Math.max(0, Math.min(1, window.scrollY / maxScroll)) : 0
    }

    const onPointerMove = (e) => {
      if (!pointerQuery.matches || motionQuery.matches) return
      targetPointerX = (e.clientX / window.innerWidth - 0.5) * 2
      targetPointerY = (e.clientY / window.innerHeight - 0.5) * 2
    }

    const onResize = () => {
      measureMaxScroll()
      updateScroll()
      if (!controller) return
      controller.resize(window.innerWidth, window.innerHeight)
      if (motionQuery.matches) {
        controller.update(0, 0, 0, 0.016, true)
      }
    }

    const onContextLost = (e) => {
      e.preventDefault()
      setWebglFailed(true)
    }

    const tick = (now) => {
      if (disposed || !controller || document.hidden) return
      const delta = Math.max(0, (now - lastTime) / 1000)
      lastTime = now
      controller.update(targetScroll, targetPointerX, targetPointerY, delta, motionQuery.matches)
      if (!motionQuery.matches && !document.hidden) {
        rafId = requestAnimationFrame(tick)
      }
    }

    const startLoop = () => {
      if (!controller || motionQuery.matches || document.hidden) return
      cancelAnimationFrame(rafId)
      lastTime = performance.now()
      rafId = requestAnimationFrame(tick)
    }

    const onVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId)
      } else {
        startLoop()
      }
    }

    const onMotionChange = () => {
      if (!controller) return
      cancelAnimationFrame(rafId)
      if (motionQuery.matches) {
        controller.update(0, 0, 0, 0.016, true)
      } else {
        startLoop()
      }
    }

    measureMaxScroll()
    updateScroll()

    const ro = new ResizeObserver(() => {
      measureMaxScroll()
      updateScroll()
    })
    ro.observe(document.body)

    window.addEventListener('scroll', updateScroll, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    document.addEventListener('visibilitychange', onVisibilityChange)
    canvas.addEventListener('webglcontextlost', onContextLost)
    motionQuery.addEventListener('change', onMotionChange)

    // Let Hero paint cleanly first before initializing WebGL
    const bootTimer = setTimeout(() => {
      paintTimer = requestAnimationFrame(() => {
        if (disposed) return
        import('../three/buildDeveloperScene')
          .then(async ({ buildDeveloperScene }) => {
            if (disposed) return
            try {
              const built = await buildDeveloperScene(canvas)
              if (disposed) {
                built.dispose()
                return
              }
              controller = built
              measureMaxScroll()
              updateScroll()
              setReady(true)
              if (motionQuery.matches) {
                controller.update(0, 0, 0, 0.016, true)
              } else {
                startLoop()
              }
            } catch {
              if (!disposed) setWebglFailed(true)
            }
          })
          .catch(() => {
            if (!disposed) setWebglFailed(true)
          })
      })
    }, 120)

    return () => {
      disposed = true
      clearTimeout(bootTimer)
      cancelAnimationFrame(paintTimer)
      cancelAnimationFrame(rafId)
      ro.disconnect()
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      canvas.removeEventListener('webglcontextlost', onContextLost)
      motionQuery.removeEventListener('change', onMotionChange)
      if (controller) controller.dispose()
    }
  }, [])

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
      style={{ backgroundColor: 'var(--bg-page)' }}
    >
      {(!ready || webglFailed) && <div className="canvas-backdrop-grid absolute inset-0" />}
      {!webglFailed && (
        <canvas
          ref={canvasRef}
          className={`block w-full h-full transition-opacity duration-500 ${ready ? 'opacity-100' : 'opacity-0'}`}
          aria-hidden="true"
        />
      )}
    </div>
  )
}
