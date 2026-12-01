'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { expertiseAreas, type ExpertiseArea } from './data/services'
import { CheckDot, Modal, Reveal, SectionHeader, TiltCard, scrollToSection } from './ui'

export default function Services() {
  const [selected, setSelected] = useState<ExpertiseArea | null>(null)

  return (
    <section id="services" className="relative py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          index="01"
          tag="What We Do"
          title="Our Expertise Areas"
          description="We combine enterprise-grade tools with custom development to deliver solutions that truly transform your business."
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {expertiseAreas.map((service, index) => (
            <Reveal key={service.id} delay={(index % 2) * 0.12} y={60}>
              <TiltCard className="group flex flex-col">
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070d] via-[#05070d]/30 to-transparent" />
                  <div className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-blue-600/80 text-white shadow-[0_0_24px_rgba(37,99,235,0.7)] backdrop-blur">
                    {service.icon}
                  </div>
                  <span className="absolute bottom-3 left-5 font-code text-xs tracking-widest text-blue-300/80">
                    0{index + 1}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <h3 className="mb-3 font-sora text-xl font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mb-5 text-sm leading-relaxed text-slate-400">
                    {service.description}
                  </p>
                  <ul className="mb-6 space-y-2.5">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-sm text-slate-300">
                        <CheckDot />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => setSelected(service)}
                    className="group mt-auto inline-flex w-fit items-center gap-2 font-sora text-sm font-semibold text-blue-400 transition-colors hover:text-blue-300"
                  >
                    Learn More
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1.5"
                    />
                  </button>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>

      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ''}
        size="max-w-3xl"
      >
        {selected && (
          <div>
            <div className="relative mb-6 h-56 w-full overflow-hidden rounded-2xl">
              <Image
                src={selected.image}
                alt={selected.title}
                fill
                sizes="768px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080d1a] to-transparent" />
              <div className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600/90 text-white">
                {selected.icon}
              </div>
            </div>

            <p className="mb-6 text-sm leading-relaxed text-slate-300">
              {selected.detailedDescription}
            </p>
            <div className="mb-6 border-t border-white/10" />
            <h4 className="mb-4 font-code text-xs font-bold uppercase tracking-[0.25em] text-blue-400">
              {'// '}What&apos;s Included
            </h4>
            <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {selected.detailedFeatures.map((feature) => (
                <div
                  key={feature.title}
                  className="flex items-start gap-3 rounded-xl border border-blue-500/10 bg-blue-500/[0.05] p-4"
                >
                  <span className="mt-0.5">
                    <CheckDot small />
                  </span>
                  <div>
                    <div className="mb-1 font-sora text-xs font-semibold text-white">
                      {feature.title}
                    </div>
                    <div className="text-xs leading-relaxed text-slate-400">
                      {feature.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => {
                setSelected(null)
                setTimeout(() => scrollToSection('#contact'), 350)
              }}
              className="w-full rounded-xl bg-blue-600 py-3.5 font-sora text-sm font-bold text-white shadow-[0_0_40px_-8px_rgba(37,99,235,1)] transition hover:-translate-y-0.5 hover:bg-blue-500"
            >
              Get Started with This Service
            </button>
          </div>
        )}
      </Modal>
    </section>
  )
}
