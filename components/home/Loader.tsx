'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

type Token = [text: string, cls: string]

// Each line becomes visible (typed) as the build progress passes `at`.
const LINES: { at: number; tokens: Token[] }[] = [
  {
    at: 0,
    tokens: [
      ['import ', 'text-fuchsia-400'],
      ['{ ', 'text-slate-300'],
      ['ERPNext', 'text-sky-300'],
      [', ', 'text-slate-300'],
      ['Tableau', 'text-sky-300'],
      [', ', 'text-slate-300'],
      ['AIAgent', 'text-sky-300'],
      [' } ', 'text-slate-300'],
      ['from ', 'text-fuchsia-400'],
      ["'@bizflow/core'", 'text-emerald-300'],
    ],
  },
  { at: 12, tokens: [] },
  {
    at: 14,
    tokens: [
      ['const ', 'text-fuchsia-400'],
      ['bizflow ', 'text-sky-200'],
      ['= ', 'text-slate-300'],
      ['await ', 'text-fuchsia-400'],
      ['createCompany', 'text-yellow-200'],
      ['({', 'text-slate-300'],
    ],
  },
  {
    at: 26,
    tokens: [
      ['  erp', 'text-sky-200'],
      [': ', 'text-slate-300'],
      ['ERPNext', 'text-sky-300'],
      ['.', 'text-slate-300'],
      ['deploy', 'text-yellow-200'],
      ['(),', 'text-slate-300'],
    ],
  },
  {
    at: 38,
    tokens: [
      ['  bi', 'text-sky-200'],
      [': ', 'text-slate-300'],
      ['Tableau', 'text-sky-300'],
      ['.', 'text-slate-300'],
      ['connect', 'text-yellow-200'],
      ['(', 'text-slate-300'],
      ["'dashboards'", 'text-emerald-300'],
      ['),', 'text-slate-300'],
    ],
  },
  {
    at: 50,
    tokens: [
      ['  ai', 'text-sky-200'],
      [': ', 'text-slate-300'],
      ['new ', 'text-fuchsia-400'],
      ['AIAgent', 'text-sky-300'],
      ['({ ', 'text-slate-300'],
      ['model', 'text-sky-200'],
      [': ', 'text-slate-300'],
      ["'custom'", 'text-emerald-300'],
      [' }),', 'text-slate-300'],
    ],
  },
  {
    at: 62,
    tokens: [
      ['  support', 'text-sky-200'],
      [': ', 'text-slate-300'],
      ["'24/7'", 'text-emerald-300'],
      [',', 'text-slate-300'],
    ],
  },
  { at: 72, tokens: [['})', 'text-slate-300']] },
  { at: 78, tokens: [] },
  {
    at: 80,
    tokens: [
      ['bizflow', 'text-sky-200'],
      ['.', 'text-slate-300'],
      ['launch', 'text-yellow-200'],
      ['()', 'text-slate-300'],
      [' // let’s make your business flow', 'text-slate-500'],
    ],
  },
]

const STATUS: { at: number; text: string }[] = [
  { at: 0, text: 'Resolving dependencies' },
  { at: 22, text: 'Compiling ERP modules' },
  { at: 48, text: 'Training AI agents' },
  { at: 72, text: 'Connecting dashboards' },
  { at: 92, text: 'Optimising bundle' },
  { at: 100, text: 'Build successful' },
]

const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n))

function CodeRainCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let w = 0
    let h = 0
    let drops: number[] = []
    const size = 16
    const chars = '01{}<>/;=()[]$#&*+-_|'.split('')
    const resize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
      drops = Array.from({ length: Math.ceil(w / size) }, () => Math.random() * -50)
    }
    resize()
    window.addEventListener('resize', resize)
    let raf = 0
    let last = 0
    const draw = (t: number) => {
      raf = requestAnimationFrame(draw)
      if (t - last < 55) return
      last = t
      ctx.fillStyle = 'rgba(5,7,13,0.14)'
      ctx.fillRect(0, 0, w, h)
      ctx.font = `${size}px monospace`
      for (let i = 0; i < drops.length; i++) {
        const ch = chars[Math.floor(Math.random() * chars.length)]
        const y = drops[i] * size
        ctx.fillStyle = Math.random() > 0.97 ? '#dbeafe' : '#2563eb'
        ctx.fillText(ch, i * size, y)
        if (y > h && Math.random() > 0.975) drops[i] = 0
        drops[i]++
      }
    }
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full opacity-[0.28]"
    />
  )
}

export default function Loader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)
  const doneRef = useRef(onDone)
  doneRef.current = onDone

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const minDuration = reduce ? 900 : 4200

    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    const prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'

    let windowLoaded = document.readyState === 'complete'
    let fontsReady = false
    const onLoad = () => (windowLoaded = true)
    window.addEventListener('load', onLoad)
    document.fonts?.ready.then(() => (fontsReady = true)).catch(() => (fontsReady = true))
    if (!document.fonts) fontsReady = true

    const start = performance.now()
    let raf = 0
    let finished = false
    let displayed = 0

    const tick = (now: number) => {
      const elapsed = now - start
      let target = clamp(elapsed / minDuration) * 100
      // Never hit 100% before the page is really ready
      if (!(windowLoaded && fontsReady)) target = Math.min(target, 94)
      // ease the displayed value towards the target
      displayed += (target - displayed) * 0.14
      if (target - displayed < 0.15) displayed = target
      setProgress(displayed)

      if (displayed >= 100 && !finished) {
        finished = true
        window.setTimeout(() => {
          doneRef.current() // site animations start while the curtain lifts
          setVisible(false)
        }, 700)
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('load', onLoad)
      document.documentElement.style.overflow = prevOverflow
    }
  }, [])

  const status = [...STATUS].reverse().find((s) => progress >= s.at)!
  const pct = Math.round(progress)
  const complete = pct >= 100
  const activeLine = [...LINES].reverse().findIndex((l) => progress >= l.at)
  const activeIndex = activeLine === -1 ? -1 : LINES.length - 1 - activeLine

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.documentElement.style.overflow = ''
      }}
    >
      {visible && (
        <motion.div
          key="loader"
          role="status"
          aria-live="polite"
          aria-label="Loading BizFlow"
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#05070d] px-4"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.15 },
          }}
        >
          <CodeRainCanvas />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(5,7,13,0.55) 0%, rgba(5,7,13,0.95) 70%)',
            }}
          />

          <motion.div
            className="relative w-full max-w-2xl"
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{
              opacity: 0,
              y: -40,
              scale: 0.96,
              transition: { duration: 0.5, ease: 'easeIn' },
            }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Editor window */}
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f1e]/90 shadow-[0_0_80px_-10px_rgba(37,99,235,0.45)] backdrop-blur-xl">
              <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-red-500/80" />
                <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
                <span className="h-3 w-3 rounded-full bg-green-500/80" />
                <span className="ml-4 rounded-md bg-white/[0.06] px-3 py-1 font-code text-xs text-slate-400">
                  bizflow.config.ts
                </span>
                <span className="ml-auto font-code text-[10px] uppercase tracking-widest text-slate-500">
                  TypeScript
                </span>
              </div>

              <div className="min-h-[300px] px-2 py-5 font-code text-[12.5px] leading-[1.75] sm:min-h-[330px] sm:px-4 sm:text-sm">
                {LINES.map((line, idx) => {
                  const nextAt = LINES[idx + 1]?.at ?? 100
                  const span = Math.max(nextAt - line.at, 6)
                  const lineProgress = clamp((progress - line.at) / (span * 0.85))
                  const total = line.tokens.reduce((n, t) => n + t[0].length, 0)
                  let remaining = Math.floor(total * lineProgress)
                  const started = progress >= line.at
                  return (
                    <div key={idx} className="flex whitespace-pre">
                      <span className="mr-4 w-6 select-none text-right text-slate-600">
                        {idx + 1}
                      </span>
                      <span>
                        {started &&
                          line.tokens.map(([text, cls], ti) => {
                            const shown = text.slice(0, Math.max(0, remaining))
                            remaining -= text.length
                            return (
                              <span key={ti} className={cls}>
                                {shown}
                              </span>
                            )
                          })}
                        {idx === activeIndex && !complete && (
                          <span className="ml-0.5 inline-block h-[1.1em] w-[7px] translate-y-[3px] animate-pulse bg-blue-400" />
                        )}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Build status */}
            <div className="mt-6 px-1">
              <div className="mb-3 flex items-end justify-between font-code text-xs">
                <span className="flex items-center gap-2 text-slate-300">
                  {complete ? (
                    <span className="text-emerald-400">✓</span>
                  ) : (
                    <span className="inline-block h-3 w-3 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
                  )}
                  <span className={complete ? 'text-emerald-300' : ''}>
                    {status.text}
                    {!complete && <span className="animate-pulse">...</span>}
                  </span>
                </span>
                <span className="text-2xl font-bold tabular-nums text-white">
                  {pct}
                  <span className="text-sm text-blue-400">%</span>
                </span>
              </div>

              <div className="relative h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="absolute inset-y-0 left-0 rounded-full"
                  style={{
                    width: `${progress}%`,
                    background: 'linear-gradient(90deg, #1d4ed8, #2563eb, #93c5fd)',
                    boxShadow: '0 0 18px 2px rgba(37,99,235,0.8)',
                  }}
                />
              </div>

              <div className="mt-5 flex items-center justify-between font-code text-[11px] uppercase tracking-[0.25em] text-slate-500">
                <span>
                  <span className="text-blue-400">{'</>'}</span> BizFlow
                </span>
                <span>ERP · BI · AI</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
