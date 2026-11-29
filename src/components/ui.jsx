import { useEffect, useRef, useState } from 'react'
import { FiArrowRight, FiChevronRight } from 'react-icons/fi'
import { Link } from '../lib/router'
import { cx } from '../lib/utils'

export function Logo({ light }) {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="Flowpilot home">
      <svg viewBox="0 0 64 64" className="size-9"><rect width="64" height="64" rx="18" fill="#0f9d76" /><path d="M18 40c8-1 13-6 16-14l4-10 8 4-4 10c-4 10-12 17-24 18z" fill="#fff" /><circle cx="44" cy="44" r="6" fill="#ff6b4a" /></svg>
      <span className={cx('text-xl font-extrabold tracking-tight', light ? 'text-white' : 'text-ink')}>flowpilot</span>
    </Link>
  )
}

// Fades children in when they scroll into view
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('is-visible'); io.disconnect() }
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <Tag ref={ref} className={cx('reveal', className)} style={{ transitionDelay: `${delay}ms` }} {...rest}>{children}</Tag>
}

// Counts up from 0 when visible
export function Counter({ to, suffix = '', decimals = 0, duration = 1600 }) {
  const ref = useRef(null)
  const [v, setV] = useState(0)
  useEffect(() => {
    const el = ref.current
    let raf
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (t) => {
        const p = Math.min(1, (t - start) / duration)
        setV(to * (1 - Math.pow(1 - p, 3)))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [to, duration])
  return <span ref={ref}>{v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}</span>
}

export function SectionHead({ tag, title, text, center = true, light }) {
  return (
    <Reveal className={cx('mb-14 max-w-2xl', center && 'mx-auto text-center')}>
      {tag && <span className={cx('tag', light && 'border-white/20 bg-white/10 text-white')}>{tag}</span>}
      <h2 className={cx('mt-4 text-3xl font-extrabold leading-tight sm:text-[2.6rem]', light && 'text-white')}>{title}</h2>
      {text && <p className={cx('mt-4 text-lg', light ? 'text-white/70' : 'text-muted')}>{text}</p>}
    </Reveal>
  )
}

export function PageHero({ tag, title, text, crumb, children }) {
  return (
    <section className="relative overflow-hidden bg-sand">
      <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-pine/15 blur-3xl" />
      <div className="container-x relative py-20 text-center sm:py-24">
        <nav className="flex items-center justify-center gap-1 text-sm text-muted" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-pine">Home</Link><FiChevronRight /><span className="font-semibold text-ink">{crumb}</span>
        </nav>
        {tag && <span className="tag mt-6 animate-fade-up">{tag}</span>}
        <h1 className="mx-auto mt-5 max-w-3xl animate-fade-up text-4xl font-extrabold leading-[1.08] [animation-delay:80ms] sm:text-6xl">{title}</h1>
        {text && <p className="mx-auto mt-5 max-w-2xl animate-fade-up text-lg text-muted [animation-delay:160ms]">{text}</p>}
        {children}
      </div>
    </section>
  )
}

export function CTABand() {
  return (
    <section className="container-x py-24">
      <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-ink px-8 py-16 text-center text-white sm:px-16">
        <div className="pointer-events-none absolute -left-20 -top-24 size-80 rounded-full bg-pine/50 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-10 size-80 rounded-full bg-coral/40 blur-3xl" />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-3xl font-extrabold leading-tight sm:text-5xl">Try it on your next sprint</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">Free for teams up to 5 people. No credit card, and you can import your tasks from Jira or Trello.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link to="/pricing" className="btn-primary">Start free trial <FiArrowRight /></Link>
            <Link to="/contact" className="btn border border-white/20 text-white hover:bg-white/10">Book a demo</Link>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export function Field({ label, error, children, className = '' }) {
  return (
    <label className={cx('block', className)}>
      <span className="label">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-xs font-semibold text-coral">{error}</span>}
    </label>
  )
}

export const Avatar = ({ name, className = '' }) => {
  const colors = ['bg-pine', 'bg-coral', 'bg-sky', 'bg-sun text-ink', 'bg-ink']
  const c = colors[name.charCodeAt(0) % colors.length]
  return <span className={cx('grid shrink-0 place-items-center rounded-full font-bold text-white', c, className)}>{name.split(' ').map((n) => n[0]).join('')}</span>
}
