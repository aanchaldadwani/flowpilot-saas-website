import { useState } from 'react'
import { FiGrid, FiCheckSquare, FiBarChart2, FiCalendar, FiSettings, FiSearch, FiZap, FiCheck, FiTrendingUp } from 'react-icons/fi'
import { cx } from '../lib/utils'
import { Avatar } from './ui'

const BARS = [42, 58, 47, 71, 63, 86, 78]
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const START = [
  { id: 1, t: 'Finalize onboarding flow', who: 'Nadia Okafor', tag: 'Design', done: true },
  { id: 2, t: 'Connect payments API', who: 'James Carter', tag: 'Backend', done: false },
  { id: 3, t: 'Launch email campaign', who: 'Lucas Romero', tag: 'Growth', done: false },
  { id: 4, t: 'QA mobile checkout', who: 'Ayesha Rahman', tag: 'QA', done: false },
]
const TAG = { Design: 'bg-coral/10 text-coral', Backend: 'bg-sky/10 text-sky', Growth: 'bg-pine/10 text-pine', QA: 'bg-sun/20 text-amber-700' }

// An interactive product dashboard built entirely from React components (no screenshot)
export default function Dashboard({ compact = false }) {
  const [tasks, setTasks] = useState(START)
  const done = tasks.filter((t) => t.done).length
  const pct = Math.round(((done + 8) / (tasks.length + 8)) * 100)

  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-line bg-white text-left shadow-float">
      <div className="flex items-center gap-2 border-b border-line bg-sand/70 px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]" /><span className="size-3 rounded-full bg-[#febc2e]" /><span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 hidden flex-1 items-center gap-2 rounded-lg bg-white px-3 py-1.5 text-xs text-muted sm:flex"><FiSearch /> Search tasks, people, projects…</span>
      </div>
      <div className="flex">
        {!compact && (
          <aside className="hidden w-48 shrink-0 border-r border-line p-4 md:block">
            <p className="px-2 text-[11px] font-bold uppercase tracking-wider text-muted">Workspace</p>
            {[[FiGrid, 'Overview', true], [FiCheckSquare, 'My tasks'], [FiCalendar, 'Timeline'], [FiBarChart2, 'Reports'], [FiSettings, 'Settings']].map(([I, l, on]) => (
              <div key={l} className={cx('mt-1 flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm font-medium', on ? 'bg-mint text-pine' : 'text-ink-2')}><I /> {l}</div>
            ))}
            <div className="mt-6 rounded-xl bg-ink p-3 text-white">
              <p className="flex items-center gap-1.5 text-xs font-bold"><FiZap className="text-sun" /> AI planner</p>
              <p className="mt-1 text-[11px] leading-snug text-white/70">3 tasks suggested for this sprint</p>
            </div>
          </aside>
        )}
        <div className="min-w-0 flex-1 p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <div><p className="text-xs text-muted">Sprint 24 · Mobile app launch</p><p className="text-lg font-bold">Good morning, Ayesha</p></div>
            <div className="flex -space-x-2">{['Nadia Okafor', 'James Carter', 'Lucas Romero'].map((n) => <Avatar key={n} name={n} className="size-8 border-2 border-white text-[10px]" />)}</div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[['Progress', `${pct}%`, 'text-pine'], ['Tasks done', `${done + 8}/${tasks.length + 8}`, 'text-ink'], ['On time', '96%', 'text-coral']].map(([l, v, c]) => (
              <div key={l} className="rounded-xl border border-line p-3">
                <p className="text-[11px] font-medium text-muted">{l}</p>
                <p className={cx('mt-1 text-xl font-extrabold', c)}>{v}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 grid gap-3 lg:grid-cols-5">
            <div className="rounded-xl border border-line p-3 lg:col-span-3">
              <div className="flex items-center justify-between"><p className="text-xs font-bold">Weekly velocity</p><span className="flex items-center gap-1 text-[11px] font-bold text-pine"><FiTrendingUp /> +18%</span></div>
              <div className="mt-3 flex h-28 items-end gap-2">
                {BARS.map((b, i) => (
                  <div key={i} className="flex h-full flex-1 flex-col items-center gap-1">
                    <div className="flex w-full flex-1 items-end"><div className={cx('w-full origin-bottom animate-grow rounded-md', i === 5 ? 'bg-pine' : 'bg-pine/25')} style={{ height: `${b}%`, animationDelay: `${i * 90}ms` }} /></div>
                    <span className="text-[10px] text-muted">{DAYS[i]}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-line p-3 lg:col-span-2">
              <p className="text-xs font-bold">Today</p>
              <ul className="mt-2 space-y-1.5">
                {tasks.map((t) => (
                  <li key={t.id}>
                    <button onClick={() => setTasks((ts) => ts.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))} className="flex w-full items-center gap-2 rounded-lg px-1 py-1 text-left hover:bg-sand">
                      <span className={cx('grid size-4 shrink-0 place-items-center rounded border transition', t.done ? 'border-pine bg-pine text-white' : 'border-line')}>{t.done && <FiCheck size={11} />}</span>
                      <span className={cx('min-w-0 flex-1 truncate text-[12px] font-medium', t.done && 'text-muted line-through')}>{t.t}</span>
                      <span className={cx('rounded-full px-1.5 py-0.5 text-[9px] font-bold', TAG[t.tag])}>{t.tag}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
