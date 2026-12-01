'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Reveal, scrollToSection } from './ui'

const footerLinks = {
  'About Us': ['Our Story', 'Why Choose BizFlow', 'Our Mission', 'Career News'],
  Services: [
    'ERPNext Implementation',
    'Tableau Business Intelligence',
    'AI Agent Development',
    'Custom App Development',
  ],
  Company: ['Contact Us', 'Get Support', 'Careers', 'Privacy Policy'],
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#04060c]/90 backdrop-blur-xl">
      {/* giant background wordmark */}
      <div
        aria-hidden="true"
        className="bf-outline-text pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-sora text-[22vw] font-extrabold leading-none opacity-60"
      >
        BIZFLOW
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pb-8 pt-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-12 lg:grid-cols-5">
          <Reveal className="lg:col-span-2" y={30}>
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-white p-1">
                <Image
                  src="/logo.png"
                  alt="BizFlow"
                  width={100}
                  height={100}
                  className="h-16 w-16 object-contain"
                />
              </div>
            </div>
            <p className="mb-6 max-w-sm text-sm leading-relaxed text-slate-400">
              Transforming businesses through innovative technology solutions.
              Let&apos;s make your business flow.
            </p>
            <div className="flex items-center gap-3">
              <motion.a
                whileHover={{ scale: 1.15, rotate: -6 }}
                href="https://www.linkedin.com/company/bizflowdev/posts/?feedView=all"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-blue-300 transition-colors hover:border-blue-500 hover:bg-blue-600 hover:text-white"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </motion.a>
              <span className="font-code text-xs text-slate-500">
                Follow us for updates and insights
              </span>
            </div>
          </Reveal>

          {Object.entries(footerLinks).map(([group, links], gi) => (
            <Reveal key={group} delay={0.1 + gi * 0.08} y={30}>
              <h4 className="mb-5 font-code text-xs font-bold uppercase tracking-[0.25em] text-blue-400">
                {group}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className="inline-block text-sm text-slate-400 transition-all duration-200 hover:translate-x-1 hover:text-white"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 md:flex-row">
          <p className="font-code text-xs text-slate-500">
            © {new Date().getFullYear()} BizFlow. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Home', 'Services', 'About', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection(`#${item.toLowerCase()}`)
                }}
                className="font-sora text-xs text-slate-500 transition-colors duration-200 hover:text-blue-400"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
