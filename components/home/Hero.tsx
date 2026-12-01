'use client'

import { motion } from 'framer-motion'
import { CountUp, Magnetic, ScrambleText, scrollToSection } from './ui'

const EASE = [0.22, 1, 0.36, 1] as const

const stats = [
  { value: 30, suffix: '+', label: 'Years Experience' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
  { value: 24, suffix: '/7', label: 'Expert Support' },
]

function Line({
  children,
  delay,
  ready,
  className = '',
}: {
  children: React.ReactNode
  delay: number
  ready: boolean
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 36, filter: 'blur(10px)' }}
      animate={ready ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

export default function Hero({ ready }: { ready: boolean }) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      <div className="relative mx-auto w-full max-w-7xl px-6 py-32 lg:px-8 lg:py-40">
        <div className="max-w-3xl">
          <Line delay={0.1} ready={ready}>
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 font-code text-xs uppercase tracking-[0.18em] text-blue-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-400" />
              </span>
              {'<'} Enterprise ERP &amp; AI Solutions {'/>'}
            </div>
          </Line>

          <h1 className="mb-8 font-sora text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            <Line delay={0.25} ready={ready}>
              Transform Your
            </Line>
            <Line delay={0.4} ready={ready}>
              <span className="bf-gradient-text">
                <ScrambleText text="Business" start={ready} delay={600} />{' '}
                <ScrambleText text="Operations" start={ready} delay={900} duration={1600} />
              </span>
            </Line>
          </h1>

          <Line delay={0.6} ready={ready}>
            <p className="mb-10 max-w-xl text-lg leading-relaxed text-slate-300 lg:text-xl">
              Streamline, automate, and optimize with our comprehensive ERP
              solutions, business intelligence, and AI-powered automation.
            </p>
          </Line>

          <Line delay={0.75} ready={ready} className="flex flex-wrap gap-4">
            <Magnetic>
              <button
                onClick={() => scrollToSection('#services')}
                className="group relative overflow-hidden rounded-xl bg-white px-7 py-3.5 font-sora text-sm font-semibold text-blue-700 transition-transform hover:scale-[1.03]"
              >
                <span className="relative z-10">Our Services</span>
                <span className="absolute inset-0 -translate-x-full bg-blue-100 transition-transform duration-500 group-hover:translate-x-0" />
              </button>
            </Magnetic>
            <Magnetic>
              <button
                onClick={() => scrollToSection('#contact')}
                className="group relative overflow-hidden rounded-xl bg-blue-600 px-7 py-3.5 font-sora text-sm font-semibold text-white shadow-[0_0_40px_-8px_rgba(37,99,235,1)] transition-transform hover:scale-[1.03]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Contact Us
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
                <span className="absolute inset-0 -translate-x-full bg-blue-500 transition-transform duration-500 group-hover:translate-x-0" />
              </button>
            </Magnetic>
          </Line>

          <Line delay={0.95} ready={ready} className="mt-16 flex flex-wrap gap-x-10 gap-y-6">
            {stats.map((s, i) => (
              <div key={s.label} className="flex items-center gap-10">
                <div>
                  <div className="font-sora text-3xl font-bold text-white">
                    <CountUp to={s.value} suffix={s.suffix} start={ready} />
                  </div>
                  <div className="font-code text-[11px] uppercase tracking-widest text-slate-400">
                    {s.label}
                  </div>
                </div>
                {i < stats.length - 1 && (
                  <div className="hidden h-10 w-px bg-white/10 sm:block" />
                )}
              </div>
            ))}
          </Line>
        </div>
      </div>

      <motion.button
        onClick={() => scrollToSection('#services')}
        aria-label="Scroll to services"
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-slate-400"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.6 }}
      >
        <span className="font-code text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="relative h-12 w-px overflow-hidden bg-white/15">
          <motion.span
            className="absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-blue-400 to-transparent"
            animate={{ y: [-20, 50] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.button>
    </section>
  )
}
