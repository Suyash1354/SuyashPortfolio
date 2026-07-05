import React, { useEffect, useRef } from 'react'

/**
 * TrailCursor
 * ---------------------------------------------------------------
 * A chain of circles that trail the pointer, each one chasing the
 * circle ahead of it with a bit of lag, so the whole chain snakes
 * behind the mouse. Same idea as the classic vanilla version, just
 * ported to React and switched from top/left to translate3d so it
 * stays off the layout thread and stays smooth at 60fps.
 *
 * Usage:
 *   import TrailCursor from './Componets/TrailCursor/TrailCursor'
 *   ...
 *   <TrailCursor />   // mount once, near the top of <App />
 *
 * Optional props:
 *   <TrailCursor
 *     count={22}
 *     size={24}
 *     colors={["#ffb56b", "#fdaf69", ...]}   // cycles if shorter than count
 *     ease={0.3}                              // 0-1, higher = snappier chain
 *   />
 */

const DEFAULT_COLORS = [
  "#B4480B", // Rusty Spice
  "#C14F0A",
  "#D35E08", // Bronze Spice
  "#C96C22",
  "#AC7741", // Copper
  "#C1843D",
  "#DD9537", // Golden Apricot
  "#E5A133",
  "#ECB02A",
  "#F28C0E", // Carrot Orange
  "#F4A62A",
  "#F6B548",
  "#F8C566",
  "#F9D486",
  "#FBE2A8",
  "#FCE9C4",
  "#F6EAE1", // Linen
  "#FAF4EF",
  "#FCFBF9",
  "#FEFEFE", // White
];

export default function TrailCursor({
  count = 20,
  size = 24,
  colors = DEFAULT_COLORS,
  ease = 0.3,
}) {
  const containerRef = useRef(null)
  const circleRefs = useRef([])
  const points = useRef([])
  const mouse = useRef({ x: 0, y: 0 })
  const rafId = useRef(null)

  useEffect(() => {
    const isTouch =
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: none), (pointer: coarse)').matches
    if (isTouch) return

    mouse.current.x = window.innerWidth / 2
    mouse.current.y = window.innerHeight / 2
    points.current = Array.from({ length: count }, () => ({
      x: mouse.current.x,
      y: mouse.current.y,
    }))

    const onMove = (e) => {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY
    }
    window.addEventListener('mousemove', onMove)

    const animate = () => {
      let x = mouse.current.x
      let y = mouse.current.y

      points.current.forEach((point, index) => {
        point.x = x
        point.y = y

        const el = circleRefs.current[index]
        if (el) {
          const scale = (count - index) / count
          el.style.transform =
            `translate3d(${x - size / 2}px, ${y - size / 2}px, 0) scale(${scale})`
        }

        const next = points.current[index + 1] || points.current[0]
        x += (next.x - x) * ease
        y += (next.y - y) * ease
      })

      rafId.current = requestAnimationFrame(animate)
    }
    rafId.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      if (rafId.current) cancelAnimationFrame(rafId.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, ease, size])

  return (
    <div ref={containerRef} aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          ref={(el) => (circleRefs.current[i] = el)}
          style={{
            height: size,
            width: size,
            borderRadius: size,
            backgroundColor: colors[i % colors.length],
            position: 'fixed',
            top: 0,
            left: 0,
            pointerEvents: 'none',
            zIndex: 99999999,
            willChange: 'transform',
          }}
        />
      ))}
      <style>{`
        @media (hover: none) and (pointer: coarse) {
          div[aria-hidden="true"] { display: none; }
        }
      `}</style>
    </div>
  )
}