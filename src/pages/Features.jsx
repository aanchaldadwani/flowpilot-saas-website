import { FiCheck, FiX, FiZap, FiLayers, FiRepeat, FiPieChart, FiMessageCircle, FiShield } from 'react-icons/fi'
import { FEATURES } from '../data/content'
import { cx, useTitle } from '../lib/utils'
import { PageHero, Reveal, SectionHead, CTABand } from '../components/ui'
import FeatureVisual from '../components/FeatureVisual'
import Dashboard from '../components/Dashboard'

const ICONS = { ai: FiZap, board: FiLayers, auto: FiRepeat, reports: FiPieChart, chat: FiMessageCircle, secure: FiShield }
const POINTS = {
  ai: ['Plans from one sentence', 'Smart time estimates', 'Balances team workload'],
  board: ['Kanban, list & timeline views', 'Custom fields and labels', 'Drag-and-drop everything'],
  auto: ['50+ ready-made recipes', 'If-this-then-that builder', 'Slack, email & webhook actions'],
  reports: ['Live velocity & burndown', 'Workload heatmaps', 'Share reports with one link'],
  chat: ['Threads on every task', '@mentions & reactions', 'File previews built in'],
  secure: ['SSO / SAML', 'Granular roles', 'Audit logs & backups'],
}
const INTEGRATIONS = ['Slack', 'GitHub', 'Figma', 'Google Drive', 'Notion', 'Jira', 'Zoom', 'Zapier']

export default function Features() {
  useTitle('Features')
  return (
    <>
      <PageHero crumb="Features" tag="Features" title="Powerful features, delightfully simple" text="Everything you need to plan, track and ship projects, with AI working quietly in the background." />

      <section className="container-x relative -mt-6 pb-10">
        <Reveal className="mx-auto max-w-5xl"><Dashboard /></Reveal>
      </section>

      <section className="container-x space-y-24 py-20">
        {FEATURES.map((f, i) => {
          const Icon = ICONS[f.key]
          return (
            <div key={f.key} className={cx('grid items-center gap-12 lg:grid-cols-2', i % 2 && 'lg:[&>*:first-child]:order-2')}>
              <Reveal>
                <span className="grid size-12 place-items-center rounded-2xl bg-pine text-xl text-white"><Icon /></span>
                <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl">{f.title}</h2>
                <p className="mt-4 text-lg text-muted">{f.text}</p>
                <ul className="mt-6 space-y-3">
                  {POINTS[f.key].map((p) => <li key={p} className="flex items-center gap-3 font-medium"><span className="grid size-6 place-items-center rounded-full bg-mint text-pine"><FiCheck size={14} /></span>{p}</li>)}
                </ul>
              </Reveal>
              <Reveal delay={120} className="rounded-[2rem] bg-sand p-8 sm:p-12">
                <div className="mx-auto max-w-sm"><FeatureVisual k={f.key} /></div>
              </Reveal>
            </div>
          )
        })}
      </section>

      <section className="bg-sand py-24">
        <div className="container-x">
          <SectionHead tag="Why switch" title="Flowpilot vs. the old way" />
          <Reveal className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
            <div className="card p-8">
              <h3 className="text-lg font-bold text-muted">Without Flowpilot</h3>
              <ul className="mt-5 space-y-3">{['Hours lost in planning meetings', 'Tasks scattered across 5 tools', 'Status updates by hand', 'Deadlines missed without warning'].map((t) => <li key={t} className="flex items-center gap-3 text-muted"><span className="grid size-6 place-items-center rounded-full bg-coral/10 text-coral"><FiX size={14} /></span>{t}</li>)}</ul>
            </div>
            <div className="card border-pine/30 bg-mint p-8">
              <h3 className="text-lg font-bold text-pine">With Flowpilot</h3>
              <ul className="mt-5 space-y-3">{['AI builds the plan in seconds', 'One workspace for everything', 'Automatic progress reports', 'Early alerts before things slip'].map((t) => <li key={t} className="flex items-center gap-3 font-medium"><span className="grid size-6 place-items-center rounded-full bg-pine text-white"><FiCheck size={14} /></span>{t}</li>)}</ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-x py-24">
        <SectionHead tag="Integrations" title="Works with the tools you already love" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {INTEGRATIONS.map((n, i) => (
            <Reveal key={n} delay={i * 50} className="card flex items-center gap-3 p-5 transition hover:-translate-y-1 hover:border-pine/40">
              <span className="grid size-11 place-items-center rounded-xl bg-sand text-lg font-extrabold text-pine">{n[0]}</span>
              <span className="font-bold">{n}</span>
            </Reveal>
          ))}
        </div>
      </section>
      <CTABand />
    </>
  )
}
