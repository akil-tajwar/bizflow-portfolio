'use client'

import { useCallback, useState } from 'react'
import dynamic from 'next/dynamic'
import Navbar from './Navbar'
import Hero from './Hero'
import Services from './Services'
import About from './About'
import Portfolio from './Portfolio'
import Contact from './Contact'
import Footer from './Footer'
import Clients from './Clients'
import Loader from './Loader'
import { CursorEffects, MarqueeBand, ScrollProgress, SideDots } from './Ambient'
import { useSceneScroll } from './useSceneScroll'
import { sceneState } from './three/store'

// Three.js is browser-only and heavy: load it on the client, never on the server.
const SceneBackground = dynamic(() => import('./three/SceneBackground'), {
  ssr: false,
})

const Home = () => {
  const [ready, setReady] = useState(false)
  const active = useSceneScroll()

  const handleReady = useCallback(() => {
    sceneState.ready = true
    setReady(true)
  }, [])

  return (
    <div className="bf-root relative min-h-screen bg-[#05070d] text-white">
      <div className="bf-backdrop" aria-hidden="true" />
      <SceneBackground />
      <div className="bf-grain" aria-hidden="true" />

      <Loader onDone={handleReady} />
      <ScrollProgress />
      <CursorEffects />
      <SideDots active={active} />
      <Navbar active={active} ready={ready} />

      <main className="relative z-10">
        <Hero ready={ready} />
        <MarqueeBand />
        <Services />
        <About />
        <MarqueeBand reverse />
        <Portfolio />
        <Clients />
        <Contact />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  )
}

export default Home
