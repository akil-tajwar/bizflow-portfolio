'use client'

import Image from 'next/image'
import { SectionHeader } from './ui'

const clients = [
  { id: 1, name: 'Ispahani', logo: '/ispahani.png' },
  { id: 2, name: 'CNC', logo: '/cnc.png' },
  { id: 3, name: 'Pedrollo', logo: '/pedrollo.png' },
  { id: 4, name: 'Niyama', logo: '/niyama.png' },
  { id: 5, name: 'Fashion Food', logo: '/fashion-food-logo.png' },
  { id: 6, name: 'Continental Group', logo: '/continental-group-logo.png' },
  { id: 7, name: 'Taha Group', logo: '/taha-group-logo.png' },
]

function Row({ reverse = false }: { reverse?: boolean }) {
  const set = (suffix: string) => (
    <div className="flex shrink-0 items-center gap-6 pr-6" key={suffix}>
      {clients.map((c) => (
        <div
          key={`${c.id}-${suffix}`}
          className="group flex h-24 w-52 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/90 p-5 transition-all duration-300 hover:-translate-y-2 hover:border-blue-400 hover:bg-white hover:shadow-[0_20px_50px_-10px_rgba(37,99,235,0.6)]"
        >
          <div className="relative h-full w-full">
            <Image
              src={c.logo}
              alt={c.name}
              fill
              sizes="200px"
              className="object-contain transition-transform duration-300 group-hover:scale-110"
            />
          </div>
        </div>
      ))}
    </div>
  )
  return (
    <div className="bf-marquee-pause overflow-hidden py-3">
      <div className={`flex w-max ${reverse ? 'bf-marquee-rev-slow' : 'bf-marquee-slow'}`}>
        {set('a')}
        {set('b')}
        {set('c')}
      </div>
    </div>
  )
}

export default function Clients() {
  return (
    <section id="clients" className="relative py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          index="04"
          tag="Trusted By"
          title="Our Happy Clients"
          description="Businesses across industries trust BizFlow to power their operations and drive growth."
        />
      </div>
      <div className="relative [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <Row />
        <Row reverse />
      </div>
    </section>
  )
}
