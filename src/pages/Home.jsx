import { useEffect, useState } from 'react'
import { FiArrowRight, FiPlay, FiCheck, FiStar, FiZap, FiBell, FiChevronDown } from 'react-icons/fi'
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
      <div className="pointer-events-none absolute -top-48 left-1/2 h-[28rem] w-[60rem] -translate-x-1/2 rounded-full bg-pine/20 blur-3xl" />
      <div className="container-x relative pt-16 text-center sm:pt-24">
        <Link to="/blog/plan-a-sprint-in-15-minutes" className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-4 text-sm font-semibold shadow-soft">
          <span className="rounded-full bg-ink px-2.5 py-0.5 text-xs text-white">New</span> AI Sprint Planner is live <FiArrowRight />
        </Link>
        <h1 className="mx-auto mt-7 max-w-4xl animate-fade-up text-5xl font-extrabold leading-[1.02] [animation-delay:80ms] sm:text-7xl">
          Plan less. <span className="text-gradient">Ship more.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl animate-fade-up text-lg text-muted [animation-delay:160ms] sm:text-xl">
          Flowpilot is the AI project manager for fast teams. Turn ideas into clear plans, automate busywork and see every project in real time.
        </p>
        <form onSubmit={submit} noValidate className="mx-auto mt-9 flex max-w-lg animate-fade-up flex-col gap-3 [animation-delay:240ms] sm:flex-row">
          <div className="flex-1 text-left">
            <input value={email} onChange={(e) => { setEmail(e.target.value); setErr('') }} placeholder="Enter your work email" className="input rounded-full! py-3.5 shadow-soft" aria-label="Work email" />
            {err && <p className="mt-1.5 pl-4 text-xs font-semibold text-coral">{err}</p>}
          </div>
          <button className="btn-primary h-[50px]">Start free trial</button>
        </form>
        <div className="mt-6 flex animate-fade-up flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted [animation-delay:320ms]">
          {['Free 14-day trial', 'No credit card', 'Cancel anytime'].map((t) => <span key={t} className="flex items-center gap-1.5"><FiCheck className="text-pine" /> {t}</span>)}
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
      <p className="text-center text-sm font-semibold text-muted">Trusted by 12,000+ product teams worldwide</p>
      <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
        <div className="flex w-max animate-marquee gap-16 pr-16">
          {[...LOGOS, ...LOGOS].map((l, i) => <span key={i} className="text-2xl font-extrabold tracking-tight text-ink/30">{l}</span>)}
        </div>
      </div>
    </section>
  )
}

function Bento() {
  const spans = ['md:col-span-2', '', '', 'md:col-span-2', '', 'md:col-span-2']
  return (
    <section className="container-x py-24">
      <SectionHead tag="Features" title="Everything your team needs to move faster" text="One workspace for planning, tracking and reporting, with AI that does the busywork for you." />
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
        <SectionHead light tag="How it works" title="From idea to launch in three steps" />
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
  const S = [[12000, '+', 'Teams on Flowpilot'], [38, '%', 'Faster delivery on average'], [6, 'h', 'Saved per person / week'], [4.9, '/5', 'Average customer rating', 1]]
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
        <SectionHead tag="Loved by teams" title="Don't just take our word for it" />
        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center gap-1 text-sun">{Array.from({ length: 5 }).map((_, k) => <FiStar key={k} className="fill-current" size={20} />)}</div>
          <blockquote key={i} className="mt-6 animate-fade-in text-2xl font-bold leading-snug sm:text-3xl">“{t.text}”</blockquote>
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
        <SectionHead tag="FAQ" title="Questions? We've got answers" />
        <Reveal><Faq /></Reveal>
      </section>
      <CTABand />
    </>
  )
}
