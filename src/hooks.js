import { useEffect, useState } from 'react'

export const prefersReduced = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

// Types and deletes through a list of words (pass a module-level array so it stays stable).
export function useTypewriter(words, startDelay = 2800) {
  const [text, setText] = useState(words[0])
  useEffect(() => {
    if (prefersReduced()) return
    let wi = 0, ci = words[0].length, del = true, id
    const tick = () => {
      const w = words[wi]
      let t = del ? 35 : 70
      ci += del ? -1 : 1
      setText(w.slice(0, ci))
      if (!del && ci === w.length) { del = true; t = 1500 }
      else if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; t = 300 }
      id = setTimeout(tick, t)
    }
    id = setTimeout(tick, startDelay)
    return () => clearTimeout(id)
  }, [words, startDelay])
  return text
}

// Types one string out character by character whenever it changes.
export function useTyped(text) {
  const [out, setOut] = useState(text)
  useEffect(() => {
    if (prefersReduced()) { setOut(text); return }
    let i = 0
    setOut('')
    const id = setInterval(() => {
      i++
      setOut(text.slice(0, i))
      if (i >= text.length) clearInterval(id)
    }, 14)
    return () => clearInterval(id)
  }, [text])
  return out
}

export function useClock(timeZone) {
  const fmt = () => new Date().toLocaleTimeString('en-GB', { timeZone, hour: '2-digit', minute: '2-digit' })
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 15000)
    return () => clearInterval(id)
  }, [timeZone])
  return time
}

export function useScrollProgress() {
  const [pct, setPct] = useState(0)
  useEffect(() => {
    const on = () => {
      const d = document.documentElement
      setPct((window.scrollY / (d.scrollHeight - window.innerHeight || 1)) * 100)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return pct
}

// Returns 0-100 for how far the element has been scrolled through.
export function useFillOnScroll(ref) {
  const [pct, setPct] = useState(0)
  useEffect(() => {
    const on = () => {
      const r = ref.current.getBoundingClientRect()
      setPct(Math.min(Math.max((window.innerHeight * 0.7 - r.top) / r.height, 0), 1) * 100)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [ref])
  return pct
}
