import { useState } from 'react'
import { FiCheck, FiMinus, FiArrowRight } from 'react-icons/fi'
import { PLANS, COMPARE } from '../data/content'
import { Link } from '../lib/router'
import { cx, useTitle } from '../lib/utils'
import { PageHero, Reveal, SectionHead, CTABand } from '../components/ui'
import { Faq } from './Home'

export default function Pricing({ query }) {
  useTitle('Pricing')
  const [yearly, setYearly] = useState(true)
  const price = (m) => (yearly ? Math.round(m * 0.8) : m)

  return (
    <>
      <PageHero crumb="Pricing" tag="Pricing" title="Simple pricing that grows with you" text="Start free, upgrade when your team is ready. Save 20% with yearly billing.">
        {query.trial && <p className="mx-auto mt-6 w-fit animate-pop rounded-full bg-pine px-5 py-2 text-sm font-semibold text-white">Great! Pick a plan to start your 14-day free trial.</p>}
        <div className="mt-9 inline-flex animate-fade-up items-center gap-1 rounded-full border border-line bg-white p-1.5 shadow-soft [animation-delay:240ms]">
          {[[false, 'Monthly'], [true, 'Yearly']].map(([v, l]) => (
            <button key={l} onClick={() => setYearly(v)} className={cx('rounded-full px-5 py-2 text-sm font-bold transition', yearly === v ? 'bg-ink text-white' : 'text-muted hover:text-ink')}>
              {l}{v && <span className={cx('ml-2 rounded-full px-2 py-0.5 text-[10px]', yearly ? 'bg-pine text-white' : 'bg-mint text-pine')}>-20%</span>}
            </button>
          ))}
        </div>
      </PageHero>

      <section className="container-x relative -mt-4 pb-10">
        <div className="grid items-start gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.id} delay={i * 100} className={cx('relative rounded-[2rem] p-8 transition duration-300 hover:-translate-y-1', p.popular ? 'bg-ink text-white shadow-float lg:-mt-4 lg:pb-12' : 'card')}>
              {p.popular && <span className="absolute right-6 top-6 rounded-full bg-coral px-3 py-1 text-xs font-bold text-white">Most popular</span>}
              <h3 className="text-xl font-bold">{p.name}</h3>
              <p className={cx('mt-2 text-sm', p.popular ? 'text-white/70' : 'text-muted')}>{p.desc}</p>
              <div className="mt-6 flex items-end gap-1">
                <span key={`${p.id}${yearly}`} className="animate-pop text-5xl font-extrabold">${price(p.monthly)}</span>
                <span className={cx('pb-1.5 text-sm', p.popular ? 'text-white/60' : 'text-muted')}>/ user / month</span>
              </div>
              <p className={cx('mt-1 h-5 text-xs', p.popular ? 'text-white/50' : 'text-muted')}>{p.monthly > 0 && (yearly ? `Billed $${price(p.monthly) * 12} yearly` : 'Billed monthly')}</p>
              <Link to={p.id === 'business' ? '/contact' : '/contact?plan=' + p.id} className={cx('mt-7 w-full', p.popular ? 'btn-primary' : 'btn-outline')}>{p.cta} <FiArrowRight /></Link>
              <ul className="mt-8 space-y-3.5 text-sm">
                {p.features.map((f) => <li key={f} className="flex items-center gap-3"><span className={cx('grid size-5 place-items-center rounded-full', p.popular ? 'bg-pine text-white' : 'bg-mint text-pine')}><FiCheck size={12} /></span>{f}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x py-20">
        <SectionHead tag="Compare" title="Compare plans in detail" />
        <Reveal className="overflow-x-auto rounded-card border border-line">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-sand">
              <tr>{['Features', 'Starter', 'Pro', 'Business'].map((h, i) => <th key={h} className={cx('px-6 py-4 font-bold', i === 2 && 'text-pine')}>{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-line">
              {COMPARE.map(([f, ...vals]) => (
                <tr key={f} className="hover:bg-sand/60">
                  <td className="px-6 py-4 font-semibold">{f}</td>
                  {vals.map((v, i) => (
                    <td key={i} className={cx('px-6 py-4', i === 1 && 'bg-mint/50')}>
                      {v === true ? <FiCheck className="text-pine" size={18} /> : v === false ? <FiMinus className="text-muted/50" /> : v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </section>

      <section className="container-x pb-10">
        <SectionHead tag="FAQ" title="Pricing questions" />
        <Reveal><Faq /></Reveal>
      </section>
      <CTABand />
    </>
  )
}
