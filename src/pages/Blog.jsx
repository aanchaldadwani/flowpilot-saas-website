import { useMemo, useState } from 'react'
import { FiSearch, FiClock, FiArrowRight, FiArrowLeft, FiLinkedin, FiTwitter, FiLink, FiCheck } from 'react-icons/fi'
import { POSTS, CATS, img } from '../data/content'
import { Link } from '../lib/router'
import { cx, useTitle, isEmail } from '../lib/utils'
import { PageHero, Reveal, Avatar } from '../components/ui'
import NotFound from './NotFound'

function PostCard({ p, i }) {
  return (
    <Reveal delay={(i % 3) * 80}>
      <Link to={`/blog/${p.slug}`} className="group block h-full overflow-hidden rounded-[1.75rem] border border-line bg-white transition duration-300 hover:-translate-y-1 hover:shadow-float">
        <div className="aspect-[16/10] overflow-hidden"><img src={img(p.photo, 800)} alt="" loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-105" /></div>
        <div className="p-6">
          <div className="flex items-center gap-3 text-xs font-semibold text-muted"><span className="rounded-full bg-mint px-2.5 py-1 text-pine">{p.cat}</span><span className="flex items-center gap-1"><FiClock /> {p.read}</span></div>
          <h3 className="mt-3 text-xl font-bold leading-snug group-hover:text-pine">{p.title}</h3>
          <p className="mt-2 text-sm text-muted">{p.excerpt}</p>
          <div className="mt-5 flex items-center gap-2 text-sm"><Avatar name={p.author} className="size-7 text-[10px]" /><span className="font-semibold">{p.author}</span><span className="text-muted">· {p.date}</span></div>
        </div>
      </Link>
    </Reveal>
  )
}

export default function Blog() {
  useTitle('Blog')
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)
  const [featured, ...rest] = POSTS
  const list = useMemo(() => rest.filter((p) => (cat === 'All' || p.cat === cat) && `${p.title} ${p.excerpt}`.toLowerCase().includes(q.toLowerCase())), [cat, q])

  return (
    <>
      <PageHero crumb="Blog" tag="Blog" title="Ideas for teams that ship" text="Guides, playbooks and stories about planning, productivity and remote work." />

      <section className="container-x py-16">
        <Reveal>
          <Link to={`/blog/${featured.slug}`} className="group grid overflow-hidden rounded-[2rem] border border-line bg-white shadow-soft lg:grid-cols-2">
            <div className="aspect-[16/10] overflow-hidden lg:aspect-auto"><img src={img(featured.photo, 1200)} alt="" className="size-full object-cover transition duration-700 group-hover:scale-105" /></div>
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <span className="w-fit rounded-full bg-coral px-3 py-1 text-xs font-bold text-white">Featured</span>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight group-hover:text-pine sm:text-4xl">{featured.title}</h2>
              <p className="mt-4 text-lg text-muted">{featured.excerpt}</p>
              <div className="mt-6 flex items-center gap-3 text-sm"><Avatar name={featured.author} className="size-9 text-xs" /><span className="font-semibold">{featured.author}</span><span className="text-muted">· {featured.date} · {featured.read} read</span></div>
              <span className="mt-6 inline-flex items-center gap-2 font-bold text-pine">Read article <FiArrowRight className="transition group-hover:translate-x-1" /></span>
            </div>
          </Link>
        </Reveal>

        <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATS.map((c) => <button key={c} onClick={() => setCat(c)} className={cx('rounded-full px-4 py-2 text-sm font-semibold transition', cat === c ? 'bg-ink text-white' : 'border border-line bg-white hover:border-ink')}>{c}</button>)}
          </div>
          <div className="relative sm:w-72">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles" className="input rounded-full! pl-11" aria-label="Search articles" />
          </div>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => <PostCard key={p.slug} p={p} i={i} />)}
        </div>
        {list.length === 0 && <p className="mt-10 rounded-card bg-sand p-10 text-center text-muted">No articles match your search. Try another word or category.</p>}

        <Reveal className="mt-20 rounded-[2rem] bg-mint p-8 sm:p-12">
          <div className="grid items-center gap-6 lg:grid-cols-2">
            <div><h3 className="text-2xl font-extrabold sm:text-3xl">Get one useful idea every week</h3><p className="mt-2 text-muted">Join 25,000 product people reading our newsletter.</p></div>
            {joined ? <p className="flex animate-pop items-center gap-2 font-semibold text-pine"><FiCheck /> You're subscribed. See you next week!</p> : (
              <form onSubmit={(e) => { e.preventDefault(); if (isEmail(email)) setJoined(true) }} className="flex flex-col gap-3 sm:flex-row">
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className="input flex-1 rounded-full!" aria-label="Email" />
                <button className="btn-primary">Subscribe</button>
              </form>
            )}
          </div>
        </Reveal>
      </section>
    </>
  )
}

export function BlogPost({ slug }) {
  const p = POSTS.find((x) => x.slug === slug)
  const [copied, setCopied] = useState(false)
  useTitle(p?.title)
  if (!p) return <NotFound />
  const related = POSTS.filter((x) => x.slug !== slug).slice(0, 3)
  return (
    <>
      <article className="container-x max-w-3xl pt-12">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-pine"><FiArrowLeft /> Back to blog</Link>
        <div className="mt-6 flex items-center gap-3 text-sm font-semibold text-muted"><span className="rounded-full bg-mint px-3 py-1 text-pine">{p.cat}</span><span className="flex items-center gap-1"><FiClock /> {p.read} read</span></div>
        <h1 className="mt-4 animate-fade-up text-4xl font-extrabold leading-tight sm:text-5xl">{p.title}</h1>
        <div className="mt-6 flex items-center justify-between border-y border-line py-4">
          <div className="flex items-center gap-3"><Avatar name={p.author} className="size-11 text-sm" /><div><p className="font-bold">{p.author}</p><p className="text-sm text-muted">{p.date}</p></div></div>
          <div className="flex gap-2">
            {[FiLinkedin, FiTwitter].map((I, k) => <a key={k} href="#/" aria-label="Share" className="grid size-10 place-items-center rounded-full border border-line hover:border-pine hover:text-pine"><I /></a>)}
            <button onClick={() => { navigator.clipboard?.writeText(window.location.href).catch(() => {}); setCopied(true); setTimeout(() => setCopied(false), 1800) }} aria-label="Copy link" className="grid size-10 place-items-center rounded-full border border-line hover:border-pine hover:text-pine">{copied ? <FiCheck className="text-pine" /> : <FiLink />}</button>
          </div>
        </div>
        <img src={img(p.photo, 1400)} alt="" className="mt-8 aspect-[16/9] w-full animate-fade-in rounded-[1.75rem] object-cover" />
        <div className="prose-fp mt-4 text-lg">
          <p>{p.excerpt} In this article we share the exact process our own team uses every week, and how you can copy it in your next project.</p>
          <h2>1. Start with the outcome, not the tasks</h2>
          <p>Write one sentence that describes what “done” looks like. Clear outcomes make it obvious which tasks matter and which can wait.</p>
          <h2>2. Break work into small, visible pieces</h2>
          <p>Tasks that take more than two days hide risk. Split them until each one can be finished, reviewed and shipped quickly.</p>
          <ul><li>Keep every task under 2 days of work</li><li>Give each task a single owner</li><li>Add a clear definition of done</li></ul>
          <blockquote>“The best plan is the one your whole team can understand in 30 seconds.”</blockquote>
          <h2>3. Review, adjust and celebrate</h2>
          <p>End each week with a short review. Look at what shipped, what slipped and why, then adjust the next plan. Small wins deserve a shout-out too.</p>
        </div>
      </article>
      <section className="container-x py-20">
        <h2 className="text-2xl font-extrabold">Keep reading</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((r, i) => <PostCard key={r.slug} p={r} i={i} />)}</div>
      </section>
    </>
  )
}
