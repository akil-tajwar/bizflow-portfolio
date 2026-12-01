'use client'

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import { X } from 'lucide-react'

const EASE = [0.22, 1, 0.36, 1] as const

// ---------------------------------------------------------------------------
// Reveal: fades / slides content in when scrolled into view
// ---------------------------------------------------------------------------
export function Reveal({
  children,
  delay = 0,
  y = 40,
  x = 0,
  className = '',
}: {
  children: ReactNode
  delay?: number
  y?: number
  x?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, x: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

// ---------------------------------------------------------------------------
// SplitWords: word-by-word masked reveal for headings
// ---------------------------------------------------------------------------
export function SplitWords({
  text,
  className = '',
  delay = 0,
  trigger = true,
}: {
  text: string
  className?: string
  delay?: number
  trigger?: boolean
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const show = inView && trigger
  return (
    <span ref={ref} className={className} aria-label={text}>
      {text.split(' ').map((word, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="inline-block overflow-hidden pb-[0.12em] align-bottom"
        >
          <motion.span
            className="inline-block"
            initial={{ y: '110%', rotate: 4 }}
            animate={show ? { y: '0%', rotate: 0 } : { y: '110%', rotate: 4 }}
            transition={{ duration: 0.9, delay: delay + i * 0.07, ease: EASE }}
          >
            {word}
            {'\u00A0'}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

// ---------------------------------------------------------------------------
// ScrambleText: decodes random code characters into the real text
// ---------------------------------------------------------------------------
const GLYPHS = '01{}<>/;=()[]$#&*+-_|!?'

export function ScrambleText({
  text,
  start = true,
  delay = 0,
  duration = 1400,
  className = '',
}: {
  text: string
  start?: boolean
  delay?: number
  duration?: number
  className?: string
}) {
  const [out, setOut] = useState(text)
  const [began, setBegan] = useState(false)

  useEffect(() => {
    if (!start) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    let raf = 0
    const timer = window.setTimeout(() => {
      setBegan(true)
      const t0 = performance.now()
      const tick = (now: number) => {
        const p = Math.min((now - t0) / duration, 1)
        const revealed = Math.floor(p * text.length)
        let s = ''
        for (let i = 0; i < text.length; i++) {
          s +=
            i < revealed
              ? text[i]
              : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
        }
        setOut(s)
        if (p < 1) raf = requestAnimationFrame(tick)
        else setOut(text)
      }
      raf = requestAnimationFrame(tick)
    }, delay)
    return () => {
      window.clearTimeout(timer)
      cancelAnimationFrame(raf)
    }
  }, [start, text, delay, duration])

  // The invisible copy keeps the layout stable while characters change width.
  return (
    <span className={`relative inline-block ${className}`}>
      <span className="invisible" aria-hidden={began}>
        {text}
      </span>
      <span className="absolute inset-0" aria-hidden="true">
        {start ? out : ''}
      </span>
    </span>
  )
}

// ---------------------------------------------------------------------------
// CountUp
// ---------------------------------------------------------------------------
export function CountUp({
  to,
  suffix = '',
  start = true,
  duration = 2,
}: {
  to: number
  suffix?: string
  start?: boolean
  duration?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!inView || !start) return
    const controls = animate(0, to, {
      duration,
      ease: EASE,
      onUpdate: (v) => setVal(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, start, to, duration])
  return (
    <span ref={ref} className="tabular-nums">
      {val}
      {suffix}
    </span>
  )
}

// ---------------------------------------------------------------------------
// Magnetic: element subtly follows the cursor
// ---------------------------------------------------------------------------
export function Magnetic({
  children,
  strength = 0.3,
  className = '',
}: {
  children: ReactNode
  strength?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useSpring(0, { stiffness: 200, damping: 15, mass: 0.2 })
  const y = useSpring(0, { stiffness: 200, damping: 15, mass: 0.2 })
  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      style={{ x, y }}
      onPointerMove={(e) => {
        const r = ref.current?.getBoundingClientRect()
        if (!r) return
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

// ---------------------------------------------------------------------------
// TiltCard: 3D tilt + cursor spotlight + glare
// ---------------------------------------------------------------------------
export function TiltCard({
  children,
  className = '',
  max = 8,
}: {
  children: ReactNode
  className?: string
  max?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const sx = useSpring(px, { stiffness: 180, damping: 18 })
  const sy = useSpring(py, { stiffness: 180, damping: 18 })
  const rotateX = useTransform(sy, [0, 1], [max, -max])
  const rotateY = useTransform(sx, [0, 1], [-max, max])
  const mx = useTransform(sx, (v) => `${v * 100}%`)
  const my = useTransform(sy, (v) => `${v * 100}%`)
  const spot = useMotionTemplate`radial-gradient(420px circle at ${mx} ${my}, rgba(59,130,246,0.18), transparent 60%)`
  const [hover, setHover] = useState(false)

  return (
    <div style={{ perspective: 1200 }} className="h-full">
      <motion.div
        ref={ref}
        className={`relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl transition-colors duration-300 hover:border-blue-500/40 ${className}`}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onPointerMove={(e) => {
          if (e.pointerType === 'touch') return
          const r = ref.current?.getBoundingClientRect()
          if (!r) return
          px.set((e.clientX - r.left) / r.width)
          py.set((e.clientY - r.top) / r.height)
        }}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => {
          setHover(false)
          px.set(0.5)
          py.set(0.5)
        }}
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          style={{ background: spot, opacity: hover ? 1 : 0 }}
        />
        {children}
      </motion.div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// SectionHeader
// ---------------------------------------------------------------------------
export function SectionHeader({
  index,
  tag,
  title,
  description,
  align = 'center',
}: {
  index: string
  tag: string
  title: string
  description?: string
  align?: 'center' | 'left'
}) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left'
  return (
    <div className={`mb-16 max-w-3xl ${alignment}`}>
      <Reveal y={20}>
        <span className="mb-5 inline-flex items-center gap-3 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 font-code text-xs uppercase tracking-[0.2em] text-blue-300">
          <span className="text-blue-500">{index}</span>
          <span className="h-3 w-px bg-blue-400/40" />
          {tag}
        </span>
      </Reveal>
      <h2 className="font-sora text-4xl font-bold leading-[1.1] tracking-tight text-white lg:text-6xl">
        <SplitWords text={title} />
      </h2>
      {description && (
        <Reveal delay={0.25} y={20}>
          <p className="mt-6 text-base leading-relaxed text-slate-400 lg:text-lg">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Modal (dark, animated)
// ---------------------------------------------------------------------------
export function Modal({
  open,
  onClose,
  title,
  size = 'max-w-3xl',
  children,
}: {
  open: boolean
  onClose: () => void
  title: string
  size?: string
  children: ReactNode
}) {
  const titleId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)

  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    },
    [onClose]
  )

  useEffect(() => {
    if (!open) return
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    closeRef.current?.focus()
    return () => {
      document.documentElement.style.overflow = prev
      window.removeEventListener('keydown', handleKey)
    }
  }, [open, handleKey])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className={`relative max-h-[88vh] w-full ${size} overflow-y-auto rounded-3xl border border-white/10 bg-[#080d1a]/95 p-6 shadow-[0_0_120px_-20px_rgba(37,99,235,0.5)] sm:p-8`}
            initial={{ opacity: 0, y: 60, scale: 0.94, rotateX: 8 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: 40, scale: 0.96 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <h3
                id={titleId}
                className="font-sora text-2xl font-bold text-white sm:text-3xl"
              >
                {title}
              </h3>
              <button
                ref={closeRef}
                onClick={onClose}
                aria-label="Close"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-slate-300 transition hover:rotate-90 hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ---------------------------------------------------------------------------
// Check icon used in feature lists
// ---------------------------------------------------------------------------
export function CheckDot({ small = false }: { small?: boolean }) {
  const size = small ? 9 : 10
  return (
    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/15 ring-1 ring-blue-500/30">
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="#60a5fa"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
    </span>
  )
}

export function scrollToSection(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
