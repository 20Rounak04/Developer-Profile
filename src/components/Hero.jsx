import Character from './Character'
import { profile, typedWords } from '../data'
import { useClock, useTypewriter } from '../hooks'

const delay = (s) => ({ animationDelay: s })
const btn = 'relative z-0 inline-block overflow-hidden border px-6 py-3 font-medium transition-colors before:absolute before:inset-0 before:-z-10 before:translate-y-full before:bg-brand before:transition-transform hover:border-brand hover:before:translate-y-0'

export default function Hero() {
  const word = useTypewriter(typedWords)
  const clock = useClock(profile.tz)

  return (
    <header className="relative flex min-h-[calc(100vh-60px)] items-center py-10 md:py-0">
      <div className="mx-auto grid w-full max-w-[1080px] items-center gap-6 px-6 md:grid-cols-[1.6fr_1fr]">
        <div>
          <h1 className="relative inline-block font-display text-[clamp(52px,10vw,136px)] font-extrabold leading-none tracking-[-.045em]">
            <i className="absolute -bottom-[4%] -top-[4%] left-0 w-[3px] animate-sweep bg-brand shadow-[0_0_24px_4px_rgba(225,6,0,.7)]" />
            <span className="block animate-reveal [clip-path:inset(0_100%_0_0)]">{profile.name[0]}</span>
            <span className="block animate-reveal text-transparent [-webkit-text-stroke:2px_#fff] [clip-path:inset(0_100%_0_0)]" style={delay('.25s')}>
              {profile.name[1]}
            </span>
          </h1>
          <p className="mb-2.5 mt-7 max-w-[640px] text-[clamp(19px,2.4vw,26px)] opacity-0 animate-fade" style={delay('1.2s')}>
            Frontend engineer in Kathmandu, building <em className="not-italic text-brand">{word}</em>
            <span className="mx-[3px] ml-0.5 inline-block h-[1em] w-[3px] animate-caret bg-brand align-[-.12em]" /> for AI tools, hospitality and wellness teams.
          </p>
          <div className="mt-7 flex flex-wrap gap-3.5 opacity-0 animate-fade" style={delay('1.4s')}>
            <a href="#projects" className={`${btn} border-white bg-white text-black hover:text-white`}>See my work</a>
            <a href="#contact" className={`${btn} border-white`}>Let’s collaborate</a>
          </div>
          <p className="mt-5 flex items-center gap-2.5 text-[15px] text-neutral-400 opacity-0 animate-fade" style={delay('1.6s')}>
            <i className="h-[9px] w-[9px] animate-pulse-ring rounded-full bg-brand" />
            Kathmandu <b className="font-medium text-white">{clock}</b>, open to new collaborations
          </p>
        </div>
        <Character />
      </div>
    </header>
  )
}
