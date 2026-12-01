'use client'

import { useEffect, useState } from 'react'
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
} from 'framer-motion'
import { scrollToSection } from './ui'

const DOTS = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'clients', label: 'Clients' },
  { id: 'contact', label: 'Contact' },
]

/** Thin gradient bar at the very top showing page scroll progress */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, #1d4ed8, #2563eb, #93c5fd)',
        boxShadow: '0 0 12px rgba(37,99,235,0.9)',
      }}
    />
  )
}

/** Vertical section dots, desktop only */
export function SideDots({ active }: { active: string }) {
  return (
    <nav
      aria-label="Section navigation"
      className="fixed right-6 top-1/2 z-50 hidden -translate-y-1/2 flex-col gap-4 xl:flex"
    >
      {DOTS.map((d) => {
        const on = d.id === active
        return (
          <button
            key={d.id}
            onClick={() => scrollToSection(`#${d.id}`)}
            aria-label={`Go to ${d.label}`}
            aria-current={on ? 'true' : undefined}
            className="group relative flex items-center justify-end"
          >
            <span className="pointer-events-none absolute right-6 translate-x-2 rounded-md bg-white/10 px-2 py-1 font-code text-[10px] uppercase tracking-widest text-white opacity-0 backdrop-blur transition-all group-hover:translate-x-0 group-hover:opacity-100">
              {d.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                on
                  ? 'h-6 w-2 bg-blue-500 shadow-[0_0_12px_rgba(37,99,235,0.9)]'
                  : 'h-2 w-2 bg-white/25 group-hover:bg-blue-300'
              }`}
            />
          </button>
        )
      })}
    </nav>
  )
}

/** Soft spotlight + trailing ring that follow the cursor (fine pointers only) */
export function CursorEffects() {
  const [enabled, setEnabled] = useState(false)
  const x = useMotionValue(-200)
  const y = useMotionValue(-200)
  const rx = useSpring(x, { stiffness: 140, damping: 18, mass: 0.4 })
  const ry = useSpring(y, { stiffness: 140, damping: 18, mass: 0.4 })
  const scale = useSpring(1, { stiffness: 300, damping: 20 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return
    setEnabled(true)
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const t = e.target as HTMLElement | null
      scale.set(t?.closest('a,button,input,select,textarea,[role="button"]') ? 2.2 : 1)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [x, y, scale])

  if (!enabled) return null
  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[5] h-[520px] w-[520px] rounded-full"
        style={{
          x,
          y,
          translateX: '-50%',
          translateY: '-50%',
          background:
            'radial-gradient(circle, rgba(37,99,235,0.13) 0%, transparent 65%)',
        }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[95] h-8 w-8 rounded-full border border-blue-400/60 mix-blend-screen"
        style={{ x: rx, y: ry, translateX: '-50%', translateY: '-50%', scale }}
      />
    </>
  )
}

/** Large outlined scrolling keywords between sections */
export function MarqueeBand({ reverse = false }: { reverse?: boolean }) {
  const words = ['ERPNext', 'Tableau BI', 'AI Agents', 'Custom Apps', 'Automation']
  const row = (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {words.map((w) => (
        <span key={w} className="flex items-center gap-10">
          <span className="bf-outline-text font-sora text-5xl font-extrabold uppercase tracking-tight sm:text-7xl">
            {w}
          </span>
          <span className="text-3xl text-blue-500">✦</span>
        </span>
      ))}
    </div>
  )
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-white/5 bg-[#05070d]/40 py-6 backdrop-blur-sm"
    >
      <div className={`flex w-max ${reverse ? 'bf-marquee-rev' : 'bf-marquee'}`}>
        {row}
        {row}
        {row}
        {row}
      </div>
    </div>
  )
}
