'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { scrollToSection } from './ui'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Clients', href: '#clients' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({
  active,
  ready,
}: {
  active: string
  ready: boolean
}) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [menuOpen])

  const go = (href: string) => {
    setMenuOpen(false)
    window.setTimeout(() => scrollToSection(href), menuOpen ? 250 : 0)
  }

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : { y: -90, opacity: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-[60] transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/10 bg-[#05070d]/70 py-2 backdrop-blur-xl'
            : 'bg-transparent py-4'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              go('#home')
            }}
            className="group flex items-center gap-3"
            aria-label="BizFlow home"
          >
            <span className="rounded-xl bg-white p-1 shadow-[0_0_24px_rgba(37,99,235,0.45)] transition-transform duration-500 group-hover:rotate-[360deg]">
              <Image
                src="/logo.png"
                alt="BizFlow Logo"
                width={44}
                height={44}
                className="h-10 w-10 object-contain"
                priority
              />
            </span>
            <span className="hidden font-sora text-lg font-bold tracking-tight text-white sm:block">
              BIZFLOW
              <span className="text-blue-500">.</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const id = link.href.slice(1)
              const on = active === id
              const isContact = id === 'contact'
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      go(link.href)
                    }}
                    className={`relative block rounded-full px-4 py-2 font-sora text-sm font-medium transition-colors ${
                      isContact
                        ? 'ml-2 bg-blue-600 text-white shadow-[0_0_24px_-4px_rgba(37,99,235,0.9)] hover:bg-blue-500'
                        : on
                          ? 'text-white'
                          : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {on && !isContact && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/10"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <button
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            className="relative z-[70] flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white md:hidden"
          >
            <div className="flex w-5 flex-col gap-[5px]">
              <span
                className={`block h-0.5 rounded-full bg-current transition-all duration-300 ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`}
              />
              <span
                className={`block h-0.5 rounded-full bg-current transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}
              />
              <span
                className={`block h-0.5 rounded-full bg-current transition-all duration-300 ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`}
              />
            </div>
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[65] flex flex-col justify-center bg-[#05070d]/95 px-8 backdrop-blur-2xl md:hidden"
            initial={{ clipPath: 'circle(0% at calc(100% - 44px) 44px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 44px) 44px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 44px) 44px)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="space-y-2">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.5 }}
                >
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      go(link.href)
                    }}
                    className={`flex items-baseline gap-4 py-2 font-sora text-4xl font-bold ${
                      active === link.href.slice(1) ? 'text-blue-400' : 'text-white'
                    }`}
                  >
                    <span className="font-code text-xs text-blue-500">
                      0{i + 1}
                    </span>
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
