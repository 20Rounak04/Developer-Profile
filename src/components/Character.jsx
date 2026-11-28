import { useEffect, useRef, useState } from 'react'
import { bubbleLines } from '../data'

const SKIN = '#b87849'
const SKIN_DARK = '#a2653c'
const HAIR = '#17110d'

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
      const k = (Math.min(m, 220) / 220) * 3.2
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
          <text className="animate-float fill-brand font-display text-[26px] font-extrabold" x="8" y="80">{'</>'}</text>
          <text className="animate-float fill-white font-display text-[26px] font-extrabold" style={{ animationDelay: '-1.3s' }} x="246" y="70">{'{ }'}</text>
          <text className="animate-float fill-brand font-display text-[26px] font-extrabold" style={{ animationDelay: '-2.6s' }} x="250" y="250">{'( )'}</text>

          <g className="animate-bob">
            {/* red disc, like the cushion behind him in the photo */}
            <circle cx="150" cy="170" r="126" fill="#e10600" />

            {/* neck */}
            <rect x="126" y="186" width="48" height="60" rx="14" fill={SKIN_DARK} />

            {/* charcoal V-neck tee */}
            <path d="M40 330C40 258 86 226 150 226s110 32 110 104Z" fill="#3b3b3b" />
            <path d="M116 227L150 274L184 227Z" fill={SKIN_DARK} />
            <path d="M113 225L150 279L187 225" fill="none" stroke="#1f1f1f" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />

            {/* white bird print on the tee */}
            <g fill="#fff" opacity=".95">
              <g>
                <path d="M150 308L96 292L109 302L92 305L111 311L98 320L124 317L150 323Z" />
                <path d="M150 308L204 292L191 302L208 305L189 311L202 320L176 317L150 323Z" />
              </g>
              <ellipse cx="150" cy="313" rx="8" ry="13" />
              <circle cx="150" cy="299" r="5" />
            </g>

            {/* ears */}
            <circle cx="80" cy="140" r="12" fill={SKIN} />
            <circle cx="220" cy="140" r="12" fill={SKIN} />
            <circle cx="81" cy="141" r="6" fill={SKIN_DARK} />
            <circle cx="219" cy="141" r="6" fill={SKIN_DARK} />

            {/* head */}
            <ellipse cx="150" cy="135" rx="70" ry="78" fill={SKIN} />

            {/* light stubble around mouth and chin */}
            <path d="M118 160Q150 206 182 160Q170 190 150 193Q130 190 118 160Z" fill={HAIR} opacity=".1" />

            {/* hair: short sides, voluminous swept top */}
            <path d="M78 134C62 86 76 34 120 22C146 12 192 14 214 42C234 68 234 102 222 134C214 110 204 96 188 90C170 80 146 82 130 88C108 92 90 108 78 134Z" fill={HAIR} />
            <path d="M100 58C120 34 168 26 200 46" fill="none" stroke="#3a2f28" strokeWidth="3.5" strokeLinecap="round" opacity=".85" />
            <path d="M112 76C134 56 170 54 194 72" fill="none" stroke="#3a2f28" strokeWidth="3" strokeLinecap="round" opacity=".6" />

            {/* eyebrows */}
            <path d="M104 109Q120 100 138 107" fill="none" stroke={HAIR} strokeWidth="5" strokeLinecap="round" />
            <path d="M162 107Q180 100 196 109" fill="none" stroke={HAIR} strokeWidth="5" strokeLinecap="round" />

            {/* eyes */}
            <g className="origin-center animate-blink [transform-box:fill-box]">
              <ellipse cx="121" cy="125" rx="11" ry="8" fill="#fff" />
              <ellipse cx="179" cy="125" rx="11" ry="8" fill="#fff" />
              <g ref={pupils}>
                <circle cx="121" cy="125" r="4.6" fill="#1a120d" />
                <circle cx="179" cy="125" r="4.6" fill="#1a120d" />
              </g>
            </g>
            <path d="M109 122Q121 114 133 122" fill="none" stroke={HAIR} strokeWidth="2.5" strokeLinecap="round" />
            <path d="M167 122Q179 114 191 122" fill="none" stroke={HAIR} strokeWidth="2.5" strokeLinecap="round" />

            {/* nose, cheeks, relaxed half smile */}
            <path d="M150 130Q145 148 141 153Q150 158 159 153" fill="none" stroke="#8a522e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="106" cy="152" r="9" fill="#e10600" opacity=".16" />
            <circle cx="194" cy="152" r="9" fill="#e10600" opacity=".16" />
            <path d="M134 170Q152 177 168 166" fill="none" stroke="#5a2e1c" strokeWidth="4" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    </div>
  )
}
