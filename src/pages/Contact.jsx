import { useState } from 'react'
import { FiMail, FiMessageCircle, FiMapPin, FiCheck, FiSend, FiClock } from 'react-icons/fi'
import { cx, useTitle, isEmail } from '../lib/utils'
import { PageHero, Reveal, Field } from '../components/ui'
import { Faq } from './Home'
import { sendMessage } from '../lib/contact'

const TOPICS = ['Book a demo', 'Sales & pricing', 'Product support', 'Partnerships', 'Careers', 'Something else']
const blank = (plan) => ({ name: '', email: '', company: '', size: '1–10', topic: plan ? 'Sales & pricing' : 'Book a demo', message: plan ? `I'm interested in the ${plan[0].toUpperCase() + plan.slice(1)} plan.` : '', agree: false })

export default function Contact({ query }) {
  useTitle('Contact')
  const [f, setF] = useState(() => blank(query.plan))
  const [err, setErr] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent
  const up = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    if (f.website) return // hidden field: only bots fill it in
    const er = {}
    if (f.name.trim().length < 2) er.name = 'Please enter your name'
    if (!isEmail(f.email)) er.email = 'Please enter a valid email'
    if (f.message.trim().length < 10) er.message = 'Tell us a little more (10+ characters)'
    if (!f.agree) er.agree = 'Please accept the privacy policy'
    setErr(er)
    if (Object.keys(er).length) return
    setStatus('sending')
    try {
      await sendMessage({ name: f.name.trim(), email: f.email.trim(), company: f.company.trim(), teamSize: f.size, topic: f.topic, message: f.message.trim() })
      setStatus('sent')
    } catch (x) {
      setErr({ form: x.message })
      setStatus('idle')
    }
  }

  return (
    <>
      <PageHero crumb="Contact" tag="Contact" title="Let's talk about your team" text="Book a demo, ask about pricing or get help. We usually reply within 2 hours." />

      <section className="container-x grid gap-8 py-20 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4">
          {[[FiMessageCircle, 'Chat with sales', 'Mon–Fri, 9am–6pm', 'bg-pine text-white'], [FiMail, 'Email us', 'hello@flowpilot.app', 'bg-coral text-white'], [FiMapPin, 'Visit us', '500 Market St, San Francisco', 'bg-ink text-white'], [FiClock, 'Support', '24/7 for Business plans', 'bg-sun text-ink']].map(([I, t, d, c], i) => (
            <Reveal key={t} delay={i * 70} className="card flex items-center gap-4 p-5">
              <span className={cx('grid size-12 shrink-0 place-items-center rounded-2xl text-xl', c)}><I /></span>
              <div><p className="font-bold">{t}</p><p className="text-sm text-muted">{d}</p></div>
            </Reveal>
          ))}
          <Reveal delay={300} className="rounded-card bg-mint p-6">
            <p className="font-bold">“Our demo took 20 minutes and we were set up the same day.”</p>
            <p className="mt-2 text-sm text-muted">Hannah Lee, Product Lead at Lumina</p>
          </Reveal>
        </div>

        <Reveal delay={100} className="card p-6 sm:p-10">
          {status === 'sent' ? (
            <div className="flex min-h-[30rem] animate-pop flex-col items-center justify-center text-center">
              <span className="grid size-18 place-items-center rounded-full bg-pine text-3xl text-white shadow-float"><FiCheck /></span>
              <h2 className="mt-6 text-3xl font-extrabold">Thanks, {f.name.split(' ')[0]}!</h2>
              <p className="mt-3 max-w-sm text-muted">Your message about <b className="text-ink">{f.topic.toLowerCase()}</b> is on its way. We'll reply to <b className="text-ink">{f.email}</b> within 2 hours.</p>
              <button onClick={() => { setF(blank()); setStatus('idle') }} className="btn-outline mt-8">Send another message</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2"><h2 className="text-2xl font-extrabold">Send us a message</h2><p className="mt-1 text-muted">Fill in the form and the right person will get back to you.</p></div>
              <Field label="Full name" error={err.name}><input className="input" value={f.name} onChange={up('name')} autoComplete="name" /></Field>
              <Field label="Work email" error={err.email}><input className="input" type="email" value={f.email} onChange={up('email')} autoComplete="email" /></Field>
              <Field label="Company"><input className="input" value={f.company} onChange={up('company')} autoComplete="organization" /></Field>
              <Field label="Team size">
                <select className="input" value={f.size} onChange={up('size')}>{['1–10', '11–50', '51–200', '201–1,000', '1,000+'].map((s) => <option key={s}>{s}</option>)}</select>
              </Field>
              <div className="sm:col-span-2">
                <span className="label">How can we help?</span>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((t) => <button type="button" key={t} onClick={() => setF({ ...f, topic: t })} className={cx('rounded-full border px-4 py-2 text-sm font-semibold transition', f.topic === t ? 'border-pine bg-pine text-white' : 'border-line hover:border-pine')}>{t}</button>)}
                </div>
              </div>
              <Field label="Message" error={err.message} className="sm:col-span-2"><textarea rows={5} className="input" value={f.message} onChange={up('message')} /></Field>
              <label className="flex items-start gap-3 text-sm text-muted sm:col-span-2">
                <input type="checkbox" checked={f.agree} onChange={up('agree')} className="mt-0.5 size-4 accent-[#0f9d76]" />
                <span>I agree to the privacy policy and to being contacted about my request.{err.agree && <span className="mt-1 block text-xs font-semibold text-coral">{err.agree}</span>}</span>
              </label>
              <input type="text" name="website" value={f.website ?? ''} onChange={up('website')} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              {err.form && <p role="alert" className="rounded-2xl bg-coral/10 px-4 py-3 text-sm font-semibold text-coral sm:col-span-2">{err.form}</p>}
              <button disabled={status === 'sending'} className="btn-primary sm:col-span-2 sm:w-fit">{status === 'sending' ? <><span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> Sending…</> : <><FiSend /> Send message</>}</button>
            </form>
          )}
        </Reveal>
      </section>
      <section className="container-x pb-24"><Faq /></section>
    </>
  )
}
