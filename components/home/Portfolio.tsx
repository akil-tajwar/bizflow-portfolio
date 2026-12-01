'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowRight, ExternalLink, FileText } from 'lucide-react'
import { projects, type Project } from './data/projects'
import { CheckDot, Modal, Reveal, SectionHeader, TiltCard } from './ui'

export default function Portfolio() {
  const [selected, setSelected] = useState<Project | null>(null)

  return (
    <section id="portfolio" className="relative py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          index="03"
          tag="Our Work"
          title="Portfolio"
          description="A look at the products we've built — real solutions solving real business problems."
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={(index % 3) * 0.12} y={60}>
              <TiltCard className="group flex flex-col">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover opacity-85 transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070d] via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-md border border-white/15 bg-black/40 px-2 py-1 font-code text-[10px] uppercase tracking-widest text-blue-300 backdrop-blur">
                    Project {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-sora text-xl font-bold text-white">
                      {project.name}
                    </h3>
                    <div className="flex items-center gap-3">
                      {project.sourceLink && (
                        <a
                          href={project.sourceLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.name} documentation`}
                          title="Documentation"
                          className="relative z-20 text-slate-500 transition-colors hover:text-blue-400"
                        >
                          <FileText size={18} />
                        </a>
                      )}
                      {project.liveLink && (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.name} live site`}
                          title="Live Site"
                          className="relative z-20 text-slate-500 transition-colors hover:text-blue-400"
                        >
                          <ExternalLink size={18} />
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="mb-6 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>
                  <button
                    onClick={() => setSelected(project)}
                    className="group/btn relative z-20 mt-auto inline-flex w-fit items-center gap-2 font-sora text-sm font-semibold text-blue-400 transition-colors hover:text-blue-300"
                  >
                    View Project Details
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover/btn:translate-x-1.5"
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
        title={selected?.name ?? ''}
        size="max-w-4xl"
      >
        {selected && (
          <div>
            <div className="relative mb-6 h-64 w-full overflow-hidden rounded-2xl sm:h-96">
              <Image
                src={selected.image}
                alt={selected.name}
                fill
                sizes="900px"
                className="object-cover"
              />
            </div>

            <div className="mb-5 flex flex-wrap items-center gap-3">
              {selected.sourceLink && (
                <a
                  href={selected.sourceLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-medium text-slate-300 transition hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-white"
                >
                  <FileText size={14} /> Documentation
                </a>
              )}
              {selected.liveLink && (
                <a
                  href={selected.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-medium text-slate-300 transition hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-white"
                >
                  <ExternalLink size={14} /> Live Site
                </a>
              )}
            </div>

            <p className="mb-6 text-sm leading-relaxed text-slate-300">
              {selected.detailedDescription}
            </p>
            <div className="mb-6 border-t border-white/10" />
            <h4 className="mb-4 font-code text-xs font-bold uppercase tracking-[0.25em] text-blue-400">
              {'// '}Key Functionalities
            </h4>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {selected.functionalities.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-xl border border-blue-500/10 bg-blue-500/[0.05] p-4"
                >
                  <span className="mt-0.5">
                    <CheckDot small />
                  </span>
                  <div>
                    <div className="mb-1 font-sora text-xs font-semibold text-white">
                      {item.title}
                    </div>
                    <div className="text-xs leading-relaxed text-slate-400">
                      {item.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}
