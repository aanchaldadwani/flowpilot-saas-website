export const cx = (...c) => c.filter(Boolean).join(' ')

export const useTitle = (title) => {
  if (typeof document !== 'undefined') document.title = title ? `${title} | Flowpilot` : 'Flowpilot – AI Project Management for Fast Teams'
}

export const isEmail = (v) => /^\S+@\S+\.\S+$/.test(v)
