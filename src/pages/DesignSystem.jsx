import { FiArrowRight, FiCheck } from 'react-icons/fi'
import { useTitle } from '../lib/utils'
import { PageHero, Field, Avatar } from '../components/ui'
import FeatureVisual from '../components/FeatureVisual'

const COLORS = [['Ink', '#101828', 'Headings & dark UI'], ['Pine', '#0f9d76', 'Primary actions'], ['Mint', '#e8f7f1', 'Soft backgrounds'], ['Coral', '#ff6b4a', 'Highlights & badges'], ['Sand', '#fbf8f3', 'Page sections'], ['Sun', '#ffc845', 'Ratings & alerts'], ['Sky', '#4f8cff', 'Info & charts'], ['Muted', '#667085', 'Body copy']]
const TYPE = [['Display · 72 / 800', 'text-7xl font-extrabold', 'Plan less.'], ['H1 · 56 / 800', 'text-5xl font-extrabold', 'Ship more.'], ['H2 · 40 / 800', 'text-4xl font-extrabold', 'Everything your team needs'], ['H3 · 20 / 700', 'text-xl font-bold', 'AI task planner'], ['Body · 18 / 400', 'text-lg text-muted', 'Turn ideas into clear plans in seconds.'], ['Small · 14 / 600', 'text-sm font-semibold', 'Free 14-day trial · No credit card']]

const Block = ({ title, note, children }) => (
  <section className="border-t border-line py-14">
    <div className="mb-8 flex flex-wrap items-end justify-between gap-2"><h2 className="text-2xl font-extrabold">{title}</h2>{note && <p className="text-sm text-muted">{note}</p>}</div>
    {children}
  </section>
)

export default function DesignSystem() {
  useTitle('Design system')
  return (
    <>
      <PageHero crumb="Design system" tag="Figma → React" title="The design system behind Flowpilot" text="Every colour, font size and component from the Figma file, built once as reusable React + Tailwind CSS code." />
      <div className="container-x pb-24 pt-6">
        <Block title="Colours" note="Defined as Tailwind @theme tokens">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {COLORS.map(([n, hex, use]) => (
              <div key={n} className="card overflow-hidden">
                <div className="h-24 border-b border-line" style={{ background: hex }} />
                <div className="p-4"><p className="font-bold">{n}</p><p className="font-mono text-xs text-muted">{hex}</p><p className="mt-1 text-xs text-muted">{use}</p></div>
              </div>
            ))}
          </div>
        </Block>
        <Block title="Typography" note="Plus Jakarta Sans">
          <div className="space-y-6">{TYPE.map(([l, c, t]) => <div key={l} className="grid items-baseline gap-2 sm:grid-cols-[200px_1fr]"><span className="font-mono text-xs text-muted">{l}</span><p className={`${c} leading-tight`}>{t}</p></div>)}</div>
        </Block>
        <Block title="Buttons & tags">
          <div className="flex flex-wrap items-center gap-4">
            <button className="btn-primary">Start free trial <FiArrowRight /></button>
            <button className="btn-dark">Dark button</button>
            <button className="btn-outline">Outline</button>
            <button className="btn-primary" disabled>Disabled</button>
            <span className="tag">Section tag</span>
            <span className="rounded-full bg-coral px-3 py-1 text-xs font-bold text-white">Most popular</span>
            <span className="flex -space-x-2">{['Ayesha Rahman', 'James Carter', 'Nadia Okafor'].map((n) => <Avatar key={n} name={n} className="size-9 border-2 border-white text-xs" />)}</span>
          </div>
        </Block>
        <Block title="Form controls">
          <div className="grid max-w-3xl gap-5 sm:grid-cols-2">
            <Field label="Default"><input className="input" placeholder="you@company.com" /></Field>
            <Field label="Error state" error="Please enter a valid email"><input className="input border-coral" defaultValue="hello@" /></Field>
            <Field label="Select"><select className="input"><option>11–50</option></select></Field>
            <label className="flex items-center gap-3 self-end pb-3 text-sm"><input type="checkbox" defaultChecked className="size-4 accent-[#0f9d76]" /> Checkbox</label>
          </div>
        </Block>
        <Block title="Cards" note="Reused across Home and Features">
          <div className="grid gap-5 md:grid-cols-3">
            {['ai', 'auto', 'reports'].map((k) => <div key={k} className="card p-6"><div className="rounded-2xl bg-sand p-4"><FeatureVisual k={k} /></div><p className="mt-4 flex items-center gap-2 font-bold"><FiCheck className="text-pine" /> {k === 'ai' ? 'AI task planner' : k === 'auto' ? 'Automations' : 'Reports'}</p></div>)}
          </div>
        </Block>
        <Block title="Radius & shadows">
          <div className="flex flex-wrap items-end gap-8">
            {[['xl · 12', 12], ['2xl · 16', 16], ['card · 24', 24], ['full', 999]].map(([n, r]) => <div key={n} className="text-center"><div className="size-20 border border-line bg-sand" style={{ borderRadius: r }} /><p className="mt-2 font-mono text-xs text-muted">{n}</p></div>)}
            <div className="text-center"><div className="size-20 rounded-2xl bg-white shadow-soft" /><p className="mt-2 font-mono text-xs text-muted">shadow-soft</p></div>
            <div className="text-center"><div className="size-20 rounded-2xl bg-white shadow-float" /><p className="mt-2 font-mono text-xs text-muted">shadow-float</p></div>
          </div>
        </Block>
      </div>
    </>
  )
}
