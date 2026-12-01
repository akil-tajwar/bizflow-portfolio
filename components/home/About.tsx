'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Phone, Star, Timer, Users } from 'lucide-react'
import { CountUp, Reveal, SectionHeader, TiltCard } from './ui'

const reasons = [
  {
    id: 1,
    title: 'Expert Implementation',
    description:
      'Certified professionals with years of experience delivering complex ERP and BI solutions.',
    icon: <Star size={20} />,
  },
  {
    id: 2,
    title: '24/7 Support',
    description:
      'Round-the-clock assistance whenever you need it. Our team is always ready to help.',
    icon: <Phone size={20} />,
  },
  {
    id: 3,
    title: 'Rapid Deployment',
    description:
      'Quick implementation with minimal business disruption using our proven methodologies.',
    icon: <Timer size={20} />,
  },
]

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div>
            <SectionHeader
              index="02"
              tag="Why BizFlow"
              title="Why Choose BizFlow?"
              description="At BizFlow, we specialize in transforming businesses through cutting-edge technology solutions. Our comprehensive approach combines enterprise resource planning, business intelligence, and artificial intelligence to create seamless, efficient operations."
              align="left"
            />

            <div className="-mt-6 space-y-4">
              {reasons.map((reason, i) => (
                <Reveal key={reason.id} delay={i * 0.1} x={-40} y={0}>
                  <div className="group flex cursor-default items-start gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl transition-all duration-300 hover:translate-x-2 hover:border-blue-500/40 hover:bg-blue-500/[0.06]">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400 ring-1 ring-blue-500/30 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-[0_0_24px_rgba(37,99,235,0.8)]">
                      {reason.icon}
                    </div>
                    <div>
                      <h4 className="mb-1.5 font-sora text-base font-semibold text-white">
                        {reason.title}
                      </h4>
                      <p className="text-sm leading-relaxed text-slate-400">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal x={60} y={0}>
            <div className="relative">
              <TiltCard max={6} className="p-0">
                <div className="relative">
                  <Image
                    src="/modern_office.png"
                    alt="BizFlow Modern Office"
                    width={700}
                    height={500}
                    className="w-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/50 via-transparent to-transparent" />
                  <div className="bf-scanline absolute inset-0" aria-hidden="true" />
                </div>
              </TiltCard>

              <motion.div
                className="absolute -bottom-6 -left-4 rounded-2xl border border-white/10 bg-[#0a0f1e]/80 p-5 shadow-[0_0_50px_-10px_rgba(37,99,235,0.6)] backdrop-blur-xl sm:-left-8"
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                    <Users size={22} />
                  </div>
                  <div>
                    <div className="font-sora text-2xl font-bold text-white">
                      <CountUp to={200} suffix="+" />
                    </div>
                    <div className="text-xs text-slate-400">Happy Clients</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute -right-2 -top-4 rounded-2xl border border-white/10 bg-[#0a0f1e]/80 px-5 py-3 backdrop-blur-xl sm:-right-4"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              >
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
                  <span className="font-sora text-xs font-semibold text-white">
                    24/7 Active Support
                  </span>
                </div>
              </motion.div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
