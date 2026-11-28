import { ticker } from '../data'

export default function Marquee() {
  const items = [...ticker, ...ticker]
  return (
    <div aria-hidden="true" className="relative z-[1] overflow-hidden whitespace-nowrap border-y border-neutral-800 bg-black py-[18px]">
      <div className="inline-flex animate-marquee gap-12 font-display text-[28px] font-extrabold tracking-tight [&>span:nth-child(even)]:text-brand">
        {items.map((t, i) => <span key={i}>{t}</span>)}
      </div>
    </div>
  )
}
