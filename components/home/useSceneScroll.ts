'use client'

import { useEffect, useState } from 'react'
import { SECTION_IDS, sceneState } from './three/store'

/**
 * Tracks which section is in view, feeds the fractional section index and
 * the scroll velocity to the Three.js scene, and returns the active id.
 */
export function useSceneScroll() {
  const [active, setActive] = useState<string>('home')

  useEffect(() => {
    let lastY = window.scrollY
    let ticking = false

    const update = () => {
      ticking = false
      const y = window.scrollY
      sceneState.velocity += y - lastY
      lastY = y

      const probe = y + window.innerHeight * 0.5
      const tops = SECTION_IDS.map((id) => {
        const el = document.getElementById(id)
        return el ? el.getBoundingClientRect().top + y : Infinity
      })

      let idx = 0
      for (let i = 0; i < tops.length; i++) if (tops[i] <= probe) idx = i

      const next = tops[idx + 1]
      const span = Number.isFinite(next) ? next - tops[idx] : 1
      const f = Number.isFinite(next)
        ? Math.min(1, Math.max(0, (probe - tops[idx]) / span))
        : 0
      sceneState.section = idx + f
      setActive((prev) => (prev === SECTION_IDS[idx] ? prev : SECTION_IDS[idx]))
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return active
}
