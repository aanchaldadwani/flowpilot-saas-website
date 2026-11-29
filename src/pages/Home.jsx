import { useEffect, useState } from 'react'
import { FiArrowRight, FiCheck, FiZap, FiBell, FiChevronDown } from 'react-icons/fi'
import { Link, navigate } from '../lib/router'
import { LOGOS, FEATURES, STEPS, TESTIMONIALS, FAQ } from '../data/content'
import { cx, useTitle, isEmail } from '../lib/utils'
import { Reveal, Counter, SectionHead, CTABand, Avatar } from '../components/ui'
import Dashboard from '../components/Dashboard'
import FeatureVisual from '../components/FeatureVisual'

function Hero() {
  const [email, setEmail] = useState('')
  const [err, setErr] = useState('')
  const submit = (e) => {
    e.preventDefault()
    if (!isEmail(email)) return setErr('Please enter a valid work email')
    navigate('/pricing?trial=1')
  }
  return (
    <section className="relative overflow-hidden bg-sand pb-10">
      <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="container-x relative pt-16 text-center sm:pt-24">
        <Link to="/blog/plan-a-sprint-in-15-minutes" className="inline-flex animate-fade-up items-center gap-1.5 text-sm font-semibold text-pine hover:underline">
          From our blog: how we plan a sprint in 15 minutes <FiArrowRight />
        </Link>
        <h1 className="mx-auto mt-7 max-w-4xl animate-fade-up text-5xl font-extrabold leading-[1.02] [animation-delay:80ms] sm:text-7xl">
          Sprint planning that doesn't take <span className="text-pine">all of Monday</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl animate-fade-up text-lg text-muted [animation-delay:160ms] sm:text-xl">
          Write down what you want to ship. Flowpilot breaks it into tasks, suggests who takes what, and keeps the board up to date while your team works.
        </p>
        <form onSubmit={submit} noValidate className="mx-auto mt-9 flex max-w-lg animate-fade-up flex-col gap-3 [animation-delay:240ms] sm:flex-row">
          <div className="flex-1 text-left">
            <input value={email} onChange={(e) => { setEmail(e.target.value); setErr('') }} placeholder="Enter your work email" className="input rounded-full! py-3.5 shadow-soft" aria-label="Work email" />
            {err && <p className="mt-1.5 pl-4 text-xs font-semibold text-coral">{err}</p>}
          </div>
          <button className="btn-primary h-[50px]">Get started free</button>
        </form>
        <div className="mt-6 flex animate-fade-up flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted [animation-delay:320ms]">
          {['Free for teams up to 5', 'No credit card'].map((t) => <span key={t} className="flex items-center gap-1.5"><FiCheck className="text-pine" /> {t}</span>)}
        </div>

        <div className="relative mx-auto mt-16 max-w-5xl animate-fade-up [animation-delay:380ms]">
          <Dashboard />
          <div className="pointer-events-none absolute -left-8 top-24 hidden w-56 animate-float rounded-2xl border border-line bg-white p-4 text-left shadow-float lg:block">
            <p className="flex items-center gap-2 text-xs font-bold"><span className="grid size-7 place-items-center rounded-full bg-sun/25 text-amber-700"><FiZap /></span> AI suggestion</p>
            <p className="mt-2 text-xs text-muted">Move “QA checkout” to Thursday to keep the launch on track.</p>
          </div>
          <div className="pointer-events-none absolute -right-8 -top-8 hidden w-60 animate-float rounded-2xl border border-line bg-white p-4 text-left shadow-float [animation-delay:1.5s] lg:block">
            <p className="flex items-center gap-2 text-xs font-bold"><span className="grid size-7 place-items-center rounded-full bg-pine/15 text-pine"><FiBell /></span> Milestone reached</p>
            <p className="mt-2 text-xs text-muted">Beta release shipped 2 days early 🎉</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Logos() {
  return (
    <section className="border-y border-line bg-white py-10">
      <div className="container-x flex flex-col items-center gap-5 lg:flex-row lg:justify-between">
        <p className="text-sm font-semibold text-muted">Connects to the tools you already use</p>
        <div className="flex flex-wrap justify-center gap-x-9 gap-y-3">
          {LOGOS.map((l) => <span key={l} className="text-lg font-bold text-ink/45">{l}</span>)}
        </div>
      </div>
    </section>
  )
}

function Bento() {
  const spans = ['md:col-span-2', '', '', 'md:col-span-2', '', '']
  return (
    <section className="container-x py-24">
      <SectionHead tag="Features" title="What's inside Flowpilot" text="Planning, boards, automations and reports in one place, so you're not jumping between five tabs." />
      <div className="grid gap-5 md:grid-cols-4">
        {FEATURES.map((f, i) => (
          <Reveal key={f.key} delay={(i % 3) * 90} className={cx('group card flex flex-col overflow-hidden p-7 transition duration-300 hover:-translate-y-1 hover:shadow-float', spans[i], i === 0 && 'bg-mint')}>
            <div className="rounded-2xl bg-sand p-4 transition duration-500 group-hover:scale-[1.02]"><FeatureVisual k={f.key} /></div>
            <h3 className="mt-6 text-xl font-bold">{f.title}</h3>
            <p className="mt-2 text-muted">{f.text}</p>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-10 text-center"><Link to="/features" className="btn-outline">Explore all features <FiArrowRight /></Link></Reveal>
    </section>
  )
}

function HowItWorks() {
  return (
    <section className="bg-ink py-24 text-white">
      <div className="container-x">
        <SectionHead light tag="How it works" title="How a sprint works in Flowpilot" />
        <div className="relative grid gap-6 md:grid-cols-3">
          <div className="absolute left-[16%] right-[16%] top-9 hidden h-px bg-gradient-to-r from-pine via-white/30 to-coral md:block" />
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 120} className="relative text-center">
              <span className="relative mx-auto grid size-18 place-items-center rounded-2xl bg-pine text-2xl font-extrabold shadow-[0_12px_30px_-10px_rgb(15_157_118/0.8)]">{s.n}</span>
              <h3 className="mt-6 text-xl font-bold">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-white/65">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Stats() {
  const S = [[15, ' min', 'Average sprint planning time'], [50, '+', 'Ready-made automations'], [8, '', 'Built-in integrations'], [99.9, '%', 'Uptime over the last year', 1]]
  return (
    <section className="container-x py-24">
      <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
        {S.map(([n, suf, l, d], i) => (
          <Reveal key={l} delay={i * 80} className="card p-7 text-center">
            <p className="text-4xl font-extrabold text-pine sm:text-5xl"><Counter to={n} suffix={suf} decimals={d || 0} /></p>
            <p className="mt-2 text-sm font-medium text-muted">{l}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Testimonials() {
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % TESTIMONIALS.length), 5000); return () => clearInterval(t) }, [i])
  const t = TESTIMONIALS[i]
  return (
    <section className="bg-mint py-24">
      <div className="container-x">
        <SectionHead tag="Customers" title="What teams say after a month" />
        <Reveal className="mx-auto max-w-3xl text-center">
          <blockquote key={i} className="animate-fade-in text-2xl font-bold leading-snug sm:text-3xl">“{t.text}”</blockquote>
          <div key={`a${i}`} className="mt-8 flex animate-fade-in items-center justify-center gap-3">
            <Avatar name={t.name} className="size-12 text-sm" />
            <div className="text-left"><p className="font-bold">{t.name}</p><p className="text-sm text-muted">{t.role}</p></div>
          </div>
          <div className="mt-8 flex justify-center gap-2">
            {TESTIMONIALS.map((_, k) => <button key={k} onClick={() => setI(k)} aria-label={`Testimonial ${k + 1}`} className={cx('h-2 rounded-full transition-all duration-500', k === i ? 'w-8 bg-pine' : 'w-2 bg-pine/25')} />)}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Faq({ items = FAQ }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="mx-auto max-w-3xl divide-y divide-line rounded-card border border-line bg-white">
      {items.map(([q, a], i) => (
        <div key={q}>
          <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-bold">
            {q}<span className={cx('grid size-8 shrink-0 place-items-center rounded-full transition duration-300', open === i ? 'rotate-180 bg-pine text-white' : 'bg-sand')}><FiChevronDown /></span>
          </button>
          <div className={cx('grid transition-all duration-300', open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
            <p className="overflow-hidden px-6 text-muted"><span className="block pb-5">{a}</span></p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function Home() {
  useTitle()
  return (
    <>
      <Hero />
      <Logos />
      <Bento />
      <HowItWorks />
      <Stats />
      <Testimonials />
      <section className="container-x py-24">
        <SectionHead tag="FAQ" title="Common questions" />
        <Reveal><Faq /></Reveal>
      </section>
      <CTABand />
    </>
  )
}
