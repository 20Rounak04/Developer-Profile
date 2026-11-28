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
      const k = (Math.min(m, 220) / 220) * 3.5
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
            {/* red V-neck tee with a white bird print */}
            <rect x="130" y="188" width="40" height="50" rx="14" fill="#ddd" />
            <path d="M40 330C40 254 86 224 150 224s110 30 110 106Z" fill="#e10600" />
            <path d="M114 224L150 274L186 224Z" fill="#ddd" />
            <path d="M111 222L150 278L189 222" fill="none" stroke="#000" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
            <g fill="#fff">
              <path d="M150 308L96 292L109 302L92 305L111 311L98 320L124 317L150 323Z" />
              <path d="M150 308L204 292L191 302L208 305L189 311L202 320L176 317L150 323Z" />
              <ellipse cx="150" cy="313" rx="8" ry="13" />
              <circle cx="150" cy="299" r="5" />
            </g>

            {/* ears and head */}
            <circle cx="79" cy="138" r="11" fill="#fff" />
            <circle cx="221" cy="138" r="11" fill="#fff" />
            <path d="M76 134q6 4 0 10M224 134q-6 4 0 10" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" />
            <ellipse cx="150" cy="136" rx="70" ry="76" fill="#fff" />

            {/* light stubble */}
            <g fill="#000" opacity=".55">
              <circle cx="122" cy="166" r="1.3" /><circle cx="178" cy="166" r="1.3" />
              <circle cx="128" cy="176" r="1.3" /><circle cx="172" cy="176" r="1.3" />
              <circle cx="136" cy="184" r="1.3" /><circle cx="164" cy="184" r="1.3" />
              <circle cx="146" cy="188" r="1.3" /><circle cx="156" cy="189" r="1.3" />
              <circle cx="140" cy="178" r="1.3" /><circle cx="160" cy="178" r="1.3" />
              <circle cx="150" cy="195" r="1.3" /><circle cx="132" cy="190" r="1.3" /><circle cx="168" cy="190" r="1.3" />
            </g>

            {/* hair: short faded sides, tall swept-up top */}
            <path d="M79 126L82 146L88 134L87 120Z" fill="#111" />
            <path d="M221 126L218 146L212 134L213 120Z" fill="#111" />
            <path d="M78 128C64 92 74 58 100 44C112 20 150 6 184 22C216 32 236 64 222 128C216 108 208 98 196 94C184 100 172 90 160 86C148 96 130 88 118 92C100 96 88 108 78 128Z" fill="#111" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
            <path d="M102 54C118 32 158 20 192 36" fill="none" stroke="#666" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M114 74C136 54 172 54 196 74" fill="none" stroke="#555" strokeWidth="3" strokeLinecap="round" />

            {/* face */}
            <path d="M104 107Q120 98 138 105" fill="none" stroke="#000" strokeWidth="5" strokeLinecap="round" />
            <path d="M162 105Q180 98 196 107" fill="none" stroke="#000" strokeWidth="5" strokeLinecap="round" />
            <path d="M107 127Q121 114 135 127Q121 139 107 127Z" fill="#fff" stroke="#000" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M165 127Q179 114 193 127Q179 139 165 127Z" fill="#fff" stroke="#000" strokeWidth="2.5" strokeLinejoin="round" />
            <g ref={pupils}>
              <circle className="origin-center animate-blink [transform-box:fill-box]" cx="121" cy="127" r="5" fill="#000" />
              <circle className="origin-center animate-blink [transform-box:fill-box]" cx="179" cy="127" r="5" fill="#000" />
            </g>
            <path d="M150 130Q146 146 142 152Q150 157 158 152" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="106" cy="154" r="9" fill="#e10600" opacity=".35" />
            <circle cx="194" cy="154" r="9" fill="#e10600" opacity=".35" />
            <path d="M133 168Q152 178 169 165" fill="none" stroke="#000" strokeWidth="4" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    </div>
  )
}
