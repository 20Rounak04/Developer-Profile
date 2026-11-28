import { useEffect, useRef, useState } from 'react'
import { bubbleLines } from '../data'

export default function Character() {
  const wrap = useRef(null)
  const pupils = useRef(null)
  const [i, setI] = useState(0)

  // Pupils follow the cursor.
  useEffect(() => {
    const move = (e) => {
      const r = wrap.current.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height * 0.4)
      const m = Math.hypot(dx, dy) || 1
      const k = (Math.min(m, 220) / 220) * 5
      pupils.current.setAttribute('transform', `translate(${(dx / m) * k} ${(dy / m) * k})`)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  const next = () => setI((n) => (n + 1) % bubbleLines.length)
  const onKey = (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); next() }
  }

  return (
    <div
      ref={wrap}
      role="button"
      tabIndex={0}
      aria-label="Click the character for a message"
      onClick={next}
      onKeyDown={onKey}
      className="relative w-[min(80%,320px)] cursor-pointer justify-self-center pt-12 opacity-0 animate-fade md:w-[min(100%,400px)]"
      style={{ animationDelay: '1.5s', WebkitTapHighlightColor: 'transparent' }}
    >
      <div
        key={i}
        className="absolute left-0 top-0 z-[2] max-w-[210px] origin-bottom-left animate-pop rounded-[16px_16px_16px_3px] bg-white px-3.5 py-2.5 text-sm font-semibold leading-snug text-black"
      >
        {bubbleLines[i]}
      </div>
      <div key={`w${i}`} className={`origin-bottom ${i > 0 ? 'animate-wig' : ''}`}>
        <svg viewBox="0 0 300 330" aria-hidden="true" className="block h-auto w-full overflow-visible drop-shadow-[0_0_40px_rgba(225,6,0,.28)]">
          <text className="animate-float fill-brand font-display text-[26px] font-extrabold" x="14" y="70">{'</>'}</text>
          <text className="animate-float fill-white font-display text-[26px] font-extrabold" style={{ animationDelay: '-1.3s' }} x="236" y="96">{'{ }'}</text>
          <text className="animate-float fill-brand font-display text-[26px] font-extrabold" style={{ animationDelay: '-2.6s' }} x="244" y="236">{'( )'}</text>
          <g className="animate-bob">
            <path d="M46 330C46 252 88 222 150 222s104 30 104 108Z" fill="#e10600" />
            <path d="M118 224l32 40 32-40" fill="none" stroke="#000" strokeWidth="3" strokeLinejoin="round" />
            <path d="M136 262v30M164 262v30" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
            <rect x="132" y="190" width="36" height="42" rx="12" fill="#ddd" />
            <circle cx="150" cy="130" r="72" fill="#fff" />
            <circle cx="78" cy="136" r="10" fill="#fff" />
            <circle cx="222" cy="136" r="10" fill="#fff" />
            <path d="M76 122C66 52 118 36 150 38c34-2 84 16 74 84-14-30-36-40-74-40s-60 10-74 40Z" fill="#111" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
            <rect x="100" y="110" width="42" height="34" rx="12" fill="none" stroke="#000" strokeWidth="4" />
            <rect x="158" y="110" width="42" height="34" rx="12" fill="none" stroke="#000" strokeWidth="4" />
            <path d="M142 124h16" stroke="#000" strokeWidth="4" />
            <g ref={pupils}>
              <circle className="origin-center animate-blink [transform-box:fill-box]" cx="121" cy="127" r="6.5" fill="#000" />
              <circle className="origin-center animate-blink [transform-box:fill-box]" cx="179" cy="127" r="6.5" fill="#000" />
            </g>
            <circle cx="104" cy="160" r="9" fill="#e10600" opacity=".35" />
            <circle cx="196" cy="160" r="9" fill="#e10600" opacity=".35" />
            <path d="M130 164q20 20 40 0" fill="none" stroke="#000" strokeWidth="4" strokeLinecap="round" />
            <rect x="96" y="266" width="108" height="64" rx="8" fill="#000" stroke="#fff" strokeWidth="3" />
            <circle cx="150" cy="298" r="8" fill="#e10600" />
          </g>
        </svg>
      </div>
    </div>
  )
}
