import { FiHeart, FiZap, FiUsers, FiTarget, FiArrowRight, FiLinkedin, FiTwitter } from 'react-icons/fi'
import { PHOTOS, TEAM, img } from '../data/content'
import { Link } from '../lib/router'
import { useTitle } from '../lib/utils'
import { PageHero, Reveal, SectionHead, Counter, CTABand } from '../components/ui'

const VALUES = [
  { icon: FiTarget, title: 'Clarity first', text: 'Every feature should make work easier to understand, not add noise.' },
  { icon: FiZap, title: 'Ship fast, learn faster', text: 'We release every week and listen closely to our customers.' },
  { icon: FiUsers, title: 'Remote by design', text: 'A distributed team across 9 countries and 7 time zones.' },
  { icon: FiHeart, title: 'Care deeply', text: 'About our product, our customers and each other.' },
]
const TIMELINE = [
  ['2022', 'Founded by two ex-product managers tired of messy project tools.'],
  ['2023', 'Launched publicly. 1,000 teams signed up in the first month.'],
  ['2024', 'Released the AI task planner and raised our seed round.'],
  ['2026', 'Teams in more than 60 countries now plan their work with Flowpilot.'],
]

export default function About() {
  useTitle('About')
  return (
    <>
      <PageHero crumb="About" tag="Our story" title="We're on a mission to give teams their time back" text="Flowpilot was built for people who'd rather make great things than manage spreadsheets about them." />

      <section className="container-x grid gap-5 py-20 md:grid-cols-5">
        <Reveal className="overflow-hidden rounded-[2rem] md:col-span-3"><img src={img(PHOTOS.about1, 1400)} alt="Flowpilot team working together" className="h-full min-h-80 w-full object-cover" /></Reveal>
        <div className="grid gap-5 md:col-span-2">
          <Reveal delay={100} className="overflow-hidden rounded-[2rem]"><img src={img(PHOTOS.about2, 900)} alt="Team planning session" className="h-full min-h-56 w-full object-cover" /></Reveal>
          <Reveal delay={200} className="rounded-[2rem] bg-pine p-8 text-white">
            <p className="text-5xl font-extrabold"><Counter to={60} suffix="+" /></p>
            <p className="mt-2 text-white/80">countries where teams ship with Flowpilot</p>
          </Reveal>
        </div>
      </section>

      <section className="container-x grid items-center gap-12 pb-24 lg:grid-cols-2">
        <Reveal>
          <span className="tag">Why we exist</span>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">Project tools got heavy. We made one that feels light.</h2>
        </Reveal>
        <Reveal delay={120} className="space-y-4 text-lg text-muted">
          <p>Most teams spend more time updating their project tool than doing the work it tracks. We thought that was backwards.</p>
          <p>Flowpilot uses AI to handle the planning, reminders and reporting, so your team can stay focused on building great products.</p>
        </Reveal>
      </section>

      <section className="bg-sand py-24">
        <div className="container-x">
          <SectionHead tag="Values" title="What we believe in" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 80} className="card p-7 transition hover:-translate-y-1 hover:shadow-float">
                <span className="grid size-12 place-items-center rounded-2xl bg-mint text-xl text-pine"><Icon /></span>
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-24">
        <SectionHead tag="Journey" title="How we got here" />
        <div className="relative mx-auto grid max-w-5xl gap-6 md:grid-cols-4">
          <div className="absolute left-0 right-0 top-5 hidden h-0.5 bg-gradient-to-r from-pine to-coral md:block" />
          {TIMELINE.map(([y, t], i) => (
            <Reveal key={y} delay={i * 100} className="relative">
              <span className="relative grid size-10 place-items-center rounded-full bg-white ring-4 ring-pine"><span className="size-3 rounded-full bg-coral" /></span>
              <p className="mt-4 text-2xl font-extrabold text-pine">{y}</p>
              <p className="mt-1 text-sm text-muted">{t}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-mint py-24">
        <div className="container-x">
          <SectionHead tag="Team" title="Meet the people behind Flowpilot" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((m, i) => (
              <Reveal key={m.name} delay={i * 80} className="group overflow-hidden rounded-[1.75rem] bg-white shadow-soft">
                <div className="aspect-[4/4.4] overflow-hidden"><img src={img(m.photo, 600)} alt={m.name} loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-105" /></div>
                <div className="flex items-center justify-between p-5">
                  <div><p className="font-bold">{m.name}</p><p className="text-sm text-muted">{m.role}</p></div>
                  <div className="flex gap-1 text-muted">{[FiLinkedin, FiTwitter].map((I, k) => <a key={k} href="#/" aria-label="Social profile" className="grid size-8 place-items-center rounded-full hover:bg-mint hover:text-pine"><I /></a>)}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <p className="text-lg font-semibold">We're hiring! 🚀</p>
            <Link to="/contact" className="btn-dark mt-4">See open roles <FiArrowRight /></Link>
          </Reveal>
        </div>
      </section>
      <CTABand />
    </>
  )
}
