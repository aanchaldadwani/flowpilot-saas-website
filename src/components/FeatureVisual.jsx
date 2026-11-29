import { FiZap, FiCheck, FiShield, FiLock, FiKey, FiAtSign } from 'react-icons/fi'
import { Avatar } from './ui'

// Small illustrated UI pieces used in the feature cards
export default function FeatureVisual({ k }) {
  if (k === 'ai')
    return (
      <div className="space-y-2">
        <div className="rounded-xl border border-line bg-white p-3 text-xs text-muted">“Launch the new mobile app by March 15”</div>
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-pine"><FiZap className="text-sun" /> Generated 6 tasks</div>
        {['Write release notes', 'App store screenshots', 'Beta test with 50 users'].map((t, i) => (
          <div key={t} className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-xs font-medium shadow-soft animate-fade-up" style={{ animationDelay: `${i * 120}ms` }}>
            <span className="grid size-4 place-items-center rounded bg-pine text-white"><FiCheck size={10} /></span>{t}
          </div>
        ))}
      </div>
    )
  if (k === 'board')
    return (
      <div className="grid grid-cols-3 gap-2">
        {[['To do', 'bg-sky', 3], ['Doing', 'bg-sun', 2], ['Done', 'bg-pine', 3]].map(([h, c, n]) => (
          <div key={h} className="rounded-xl bg-white p-2 shadow-soft">
            <p className="flex items-center gap-1 text-[10px] font-bold"><span className={`size-1.5 rounded-full ${c}`} />{h}</p>
            {Array.from({ length: n }).map((_, i) => <div key={i} className="mt-1.5 h-6 rounded-md bg-sand" />)}
          </div>
        ))}
      </div>
    )
  if (k === 'auto')
    return (
      <div className="space-y-2 text-xs font-semibold">
        {[['When', 'Task moves to “Review”', 'bg-sky/10 text-sky'], ['Then', 'Assign @Nadia as reviewer', 'bg-pine/10 text-pine'], ['And', 'Notify #design channel', 'bg-coral/10 text-coral']].map(([a, b, c]) => (
          <div key={a} className="flex items-center gap-2 rounded-xl bg-white p-2.5 shadow-soft"><span className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${c}`}>{a}</span>{b}</div>
        ))}
      </div>
    )
  if (k === 'reports')
    return (
      <div className="rounded-xl bg-white p-3 shadow-soft">
        <svg viewBox="0 0 200 80" className="w-full">
          <defs><linearGradient id="g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#0f9d76" stopOpacity=".35" /><stop offset="1" stopColor="#0f9d76" stopOpacity="0" /></linearGradient></defs>
          <path d="M0 64 C25 58 35 40 60 44 S100 22 125 30 S165 8 200 12 V80 H0Z" fill="url(#g)" />
          <path d="M0 64 C25 58 35 40 60 44 S100 22 125 30 S165 8 200 12" fill="none" stroke="#0f9d76" strokeWidth="3" strokeLinecap="round" />
          <circle cx="125" cy="30" r="4" fill="#ff6b4a" />
        </svg>
        <div className="mt-1 flex justify-between text-[10px] font-bold text-muted"><span>Jan</span><span>Mar</span><span>May</span><span>Jul</span></div>
      </div>
    )
  if (k === 'chat')
    return (
      <div className="space-y-2">
        {[['Nadia Okafor', 'New mockups are ready for review 🎨'], ['James Carter', 'Looks great! @Lucas can you check copy?']].map(([n, t]) => (
          <div key={n} className="flex items-start gap-2 rounded-xl bg-white p-2.5 shadow-soft">
            <Avatar name={n} className="size-7 text-[9px]" />
            <div><p className="text-[11px] font-bold">{n}</p><p className="text-[11px] text-muted">{t}</p></div>
          </div>
        ))}
        <div className="flex items-center gap-2 rounded-xl border border-dashed border-line bg-white/60 px-3 py-2 text-[11px] text-muted"><FiAtSign /> Reply or mention a teammate…</div>
      </div>
    )
  return (
    <div className="grid grid-cols-3 gap-2">
      {[[FiShield, 'SOC 2'], [FiLock, 'Encrypted'], [FiKey, 'SSO']].map(([I, l]) => (
        <div key={l} className="flex flex-col items-center gap-1.5 rounded-xl bg-white p-3 text-center shadow-soft">
          <span className="grid size-9 place-items-center rounded-full bg-ink text-white"><I /></span>
          <span className="text-[10px] font-bold">{l}</span>
        </div>
      ))}
    </div>
  )
}
