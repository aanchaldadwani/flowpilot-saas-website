import { useEffect, useState } from 'react'
import { FiMenu, FiX, FiArrowRight, FiTwitter, FiLinkedin, FiGithub, FiYoutube } from 'react-icons/fi'
import { Link } from '../lib/router'
import { cx } from '../lib/utils'
import { Logo } from './ui'

const NAV = [['/', 'Home'], ['/features', 'Features'], ['/pricing', 'Pricing'], ['/about', 'About'], ['/blog', 'Blog'], ['/contact', 'Contact']]

export function Navbar({ path }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => setOpen(false), [path])
  const active = (to) => (to === '/' ? path === '/' : path.startsWith(to))

  return (
    <header className={cx('sticky top-0 z-40 transition duration-300', scrolled ? 'border-b border-line bg-white/80 shadow-soft backdrop-blur-xl' : 'bg-transparent')}>
      <div className="container-x flex h-18 items-center gap-8">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map(([to, l]) => (
            <Link key={to} to={to} className={cx('rounded-full px-4 py-2 text-sm font-semibold transition', active(to) ? 'bg-mint text-pine' : 'text-ink-2 hover:text-ink')}>{l}</Link>
          ))}
        </nav>
        <div className="ml-auto hidden items-center gap-2 lg:flex">
          <Link to="/contact" className="btn px-4 text-ink-2 hover:text-ink">Book a demo</Link>
          <Link to="/pricing" className="btn-primary">Start free <FiArrowRight /></Link>
        </div>
        <button onClick={() => setOpen(!open)} className="ml-auto grid size-11 place-items-center rounded-full hover:bg-sand lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>
      <div className={cx('grid overflow-hidden border-line bg-white transition-all duration-300 lg:hidden', open ? 'grid-rows-[1fr] border-b' : 'grid-rows-[0fr]')}>
        <nav className="min-h-0">
          <div className="container-x flex flex-col gap-1 pb-6 pt-2">
            {NAV.map(([to, l]) => <Link key={to} to={to} className={cx('rounded-xl px-4 py-3 font-semibold', active(to) ? 'bg-mint text-pine' : 'hover:bg-sand')}>{l}</Link>)}
            <Link to="/pricing" className="btn-primary mt-3">Start free trial <FiArrowRight /></Link>
          </div>
        </nav>
      </div>
    </header>
  )
}

export function Footer() {
  const cols = [
    ['Product', [['/features', 'Features'], ['/pricing', 'Pricing'], ['/design-system', 'Design system'], ['/blog', 'Changelog']]],
    ['Company', [['/about', 'About us'], ['/about', 'Careers'], ['/blog', 'Blog'], ['/contact', 'Contact']]],
    ['Resources', [['/blog', 'Guides'], ['/contact', 'Help center'], ['/pricing', 'FAQ'], ['/contact', 'Book a demo']]],
  ]
  return (
    <footer className="border-t border-line bg-sand">
      <div className="container-x grid gap-12 py-16 md:grid-cols-5">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">AI project management that helps fast teams plan less and ship more.</p>
          <div className="mt-6 flex gap-2">
            {[FiTwitter, FiLinkedin, FiGithub, FiYoutube].map((I, i) => <a key={i} href="#/" aria-label="Social link" className="grid size-10 place-items-center rounded-full border border-line bg-white text-ink-2 transition hover:border-pine hover:text-pine"><I /></a>)}
          </div>
        </div>
        {cols.map(([h, links]) => (
          <div key={h}>
            <h4 className="text-sm font-bold">{h}</h4>
            <ul className="mt-4 space-y-3 text-sm text-muted">{links.map(([to, l]) => <li key={l}><Link to={to} className="hover:text-pine">{l}</Link></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-xs text-muted sm:flex-row">
          <p>© 2026 Flowpilot. Demo website built with React & Tailwind CSS.</p>
          <p>Privacy · Terms · Cookies</p>
        </div>
      </div>
    </footer>
  )
}
