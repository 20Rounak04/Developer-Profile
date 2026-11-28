import { useEffect, useRef } from 'react'
import { Analytics } from '@vercel/analytics/react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import { About, Experience, Projects, Skills, Contact } from './components/Sections'
import { useScrollProgress } from './hooks'
import { profile } from './data'

export default function App() {
  const glow = useRef(null)
  const progress = useScrollProgress()

  // Soft red light that follows the cursor.
  useEffect(() => {
    const move = (e) => {
      glow.current?.style.setProperty('--x', `${e.clientX}px`)
      glow.current?.style.setProperty('--y', `${e.clientY}px`)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return (
    <>
      <div className="fixed left-0 top-0 z-20 h-[3px] bg-brand" style={{ width: `${progress}%` }} />
      <div ref={glow} className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(420px_circle_at_var(--x,50%)_var(--y,30%),rgba(225,6,0,.16),transparent_70%)]" />
      <Nav />
      <main className="relative z-[1]">
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="relative z-[1] border-t border-neutral-800 py-7 text-sm text-neutral-400">
        <div className="mx-auto flex max-w-[1080px] flex-wrap justify-between gap-2.5 px-6">
          <span>{profile.name.join(' ')}, {profile.location}</span>
          <span>Built with React, Vite and Tailwind CSS</span>
        </div>
      </footer>
      <Analytics />
    </>
  )
}
