import { useRef, useState } from 'react'
import { answers, certifications, education, experience, links, profile, projects, skills } from '../data'
import { useFillOnScroll, useTyped } from '../hooks'
import { GitHub, Instagram, LinkedIn, Mail, Phone } from './Icons'

const Wrap = ({ children, className = '' }) => <div className={`mx-auto max-w-[1080px] px-6 ${className}`}>{children}</div>
const H2 = ({ children }) => (
  <h2 className="mb-12 font-display text-[clamp(38px,6vw,72px)] font-extrabold leading-none tracking-[-.035em]">{children}</h2>
)

export function About() {
  const questions = Object.keys(answers)
  const [q, setQ] = useState(null)
  const typed = useTyped(q ? answers[q] : 'Pick a question and I’ll answer.')

  return (
    <section id="about" className="py-20 md:py-28">
      <Wrap>
        <H2>I turn designs into working products.</H2>
        <div className="grid items-start gap-14 md:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="mb-4 max-w-[60ch] text-neutral-300">I’m a frontend developer in Kathmandu, and I do all sorts of frontend work: responsive interfaces, dashboards, forms, booking flows and the screens that connect to APIs. Until October 2026 I was a software engineer at Beam Lab, where I built frontends for products across AI, hospitality and wellness.</p>
            <p className="mb-4 max-w-[60ch] text-neutral-300">I’m comfortable across interfaces, application logic, APIs and data-driven features. I care about responsive, practical products, and at Beam Lab I worked closely with a team to ship them.</p>
            <div className="mt-7 flex flex-wrap gap-2.5">
              {questions.map((t) => (
                <button key={t} onClick={() => setQ(t)} className={`cursor-pointer rounded-full border px-4 py-2 text-[15px] font-medium transition-colors hover:border-brand ${q === t ? 'border-brand bg-brand' : 'border-neutral-600'}`}>{t}</button>
              ))}
            </div>
            <div aria-live="polite" className="mt-4 min-h-[100px] max-w-[60ch] border border-neutral-800 border-l-[3px] border-l-brand px-[18px] py-4 text-neutral-200">
              <span className="mr-2 font-extrabold text-brand">&gt;</span>{typed}
            </div>
          </div>
          <div className="grid gap-5 border-l-[3px] border-brand pl-6">
            {[['Kathmandu, Nepal', 'Based here, open to new roles and collaborations'], ['BSc (Hons) Computing', 'Islington College, 2022 to 2025'], ['4 AWS Academy certificates', 'Cloud, data engineering and machine learning']].map(([b, s]) => (
              <div key={b}><b className="block font-display text-[22px] font-semibold">{b}</b><span className="text-[15px] text-neutral-400">{s}</span></div>
            ))}
          </div>
        </div>
      </Wrap>
    </section>
  )
}

export function Experience() {
  const ref = useRef(null)
  const pct = useFillOnScroll(ref)
  return (
    <section id="work" className="pb-24 md:pb-28">
      <Wrap>
        <H2>Experience</H2>
        <div ref={ref} className="relative pl-[34px]">
          <i className="absolute bottom-0 left-[5px] top-1.5 w-0.5 bg-neutral-800" />
          <i className="absolute left-[5px] top-1.5 w-0.5 bg-brand transition-[height] duration-150 ease-linear" style={{ height: `${pct}%` }} />
          {experience.map((job) => (
            <div key={job.role} className="relative pb-14 before:absolute before:-left-[34px] before:top-2 before:h-3 before:w-3 before:rounded-full before:border-2 before:border-brand before:bg-black">
              <h3 className="font-display text-[30px] font-semibold leading-none tracking-tight">{job.role}</h3>
              <div className="mb-4 mt-1.5 text-[15px] text-neutral-400">{job.meta}</div>
              <ul className="max-w-[70ch] list-disc space-y-2.5 pl-5 text-neutral-300">
                {job.bullets.map((b, i) => (
                  <li key={i}>{b.label && <b className="text-white">{b.label}: </b>}{b.text}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Wrap>
    </section>
  )
}

export function Projects() {
  return (
    <section id="projects" className="bg-white py-20 text-black md:py-28">
      <Wrap>
        <h2 className="mb-12 font-display text-[clamp(38px,6vw,72px)] font-extrabold leading-none tracking-[-.035em]">
          Projects I built <em className="not-italic text-brand">myself.</em>
        </h2>
        <div>
          {projects.map((p) => (
            <div key={p.title} className="group relative overflow-hidden border-t-2 border-black last:border-b-2 before:absolute before:inset-0 before:origin-bottom before:scale-y-0 before:bg-brand before:transition-transform before:duration-[400ms] focus-within:before:scale-y-100 hover:before:scale-y-100">
              <a href={p.href} target="_blank" rel="noopener noreferrer" className="relative grid items-center gap-3 px-1 py-7 transition-all group-hover:px-4 group-hover:text-white group-focus-within:px-4 group-focus-within:text-white md:grid-cols-[1fr_2fr_auto] md:gap-7">
                <h3 className="font-display text-[clamp(24px,3vw,36px)] font-semibold leading-none tracking-tight">
                  {p.title}<small className="mt-2 block font-sans text-sm font-normal tracking-normal opacity-65">{p.tag}</small>
                </h3>
                <p className="max-w-[56ch]">{p.desc}</p>
                <span className="justify-self-start whitespace-nowrap border border-current px-4 py-2 text-[15px] font-semibold">View code</span>
              </a>
            </div>
          ))}
        </div>
      </Wrap>
    </section>
  )
}

export function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28">
      <Wrap>
        <H2>Skills</H2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-px border border-neutral-800 bg-neutral-800">
          {Object.entries(skills).map(([group, list]) => (
            <div key={group} className="bg-black p-6 transition-colors hover:bg-[#140000]">
              <h3 className="mb-3.5 font-display text-[22px] text-brand">{group}</h3>
              <p className="leading-[1.9] text-neutral-300">{list.map((s) => <span key={s} className="block">{s}</span>)}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-10">
          <div>
            <h3 className="mb-3.5 font-display text-2xl">Education</h3>
            {education.map((e) => <p key={e.name} className="mb-2.5 text-neutral-300">{e.name}<span className="block text-sm text-neutral-400">{e.years}</span></p>)}
          </div>
          <div>
            <h3 className="mb-3.5 font-display text-2xl">Certifications</h3>
            {certifications.map((c) => <p key={c} className="mb-2.5 text-neutral-300">{c}</p>)}
          </div>
        </div>
      </Wrap>
    </section>
  )
}

const social = [
  ['GitHub', links.github, GitHub],
  ['LinkedIn', links.linkedin, LinkedIn],
  ['Instagram', links.instagram, Instagram],
  ['Email', `mailto:${profile.email}`, Mail],
  ['Call', `tel:${profile.phone}`, Phone],
]

export function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28">
      <Wrap>
        <H2>Let’s build something.</H2>
        <a href={`mailto:${profile.email}`} className="inline-block break-all pb-1.5 font-display text-[clamp(26px,6vw,76px)] font-extrabold leading-[1.05] tracking-[-.03em] transition-[background-size] duration-500 [background-image:linear-gradient(#e10600,#e10600)] [background-position:0_100%] [background-repeat:no-repeat] [background-size:0_4px] hover:[background-size:100%_4px]">
          {profile.email}
        </a>
        <div className="mt-9 flex flex-wrap gap-3.5">
          {social.map(([label, href, Icon]) => (
            <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="group inline-flex items-center gap-2.5 rounded-full border border-white py-3 pl-4 pr-5 font-medium transition hover:-translate-y-[3px] hover:border-brand hover:bg-brand">
              <Icon className="h-[22px] w-[22px] flex-none transition-transform duration-[400ms] group-hover:-rotate-12 group-hover:scale-[1.15]" />
              {label}
            </a>
          ))}
        </div>
      </Wrap>
    </section>
  )
}
