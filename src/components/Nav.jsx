const items = [['About', '#about'], ['Experience', '#work'], ['Projects', '#projects'], ['Skills', '#skills'], ['Contact', '#contact']]

export default function Nav() {
  return (
    <nav className="sticky top-0 z-10 border-b border-neutral-800 bg-black/80 backdrop-blur">
      <div className="mx-auto flex h-[60px] max-w-[1080px] items-center justify-between px-6">
        <b className="font-display text-xl">Rounak<span className="text-brand">.</span></b>
        <ul className="hidden gap-6 text-[15px] md:flex">
          {items.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="relative py-1 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-brand after:transition-all hover:after:w-full">{label}</a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="relative z-0 overflow-hidden border border-white px-[18px] py-2 font-medium transition-colors before:absolute before:inset-0 before:-z-10 before:translate-y-full before:bg-brand before:transition-transform hover:border-brand hover:before:translate-y-0">
          Let’s collaborate
        </a>
      </div>
    </nav>
  )
}
