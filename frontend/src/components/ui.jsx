import { X } from 'lucide-react'

export const Card = ({ className = '', children }) => (
  <div className={`rounded-2xl border border-stone-200/70 bg-white shadow-sm ${className}`}>{children}</div>
)
export const PageHeader = ({ title, sub, action }) => (
  <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
    <div><h1 className="text-2xl font-extrabold tracking-tight text-ink">{title}</h1>{sub && <p className="mt-1 text-sm text-stone-500">{sub}</p>}</div>
    {action}
  </div>
)
export const Button = ({ variant = 'primary', className = '', ...p }) => (
  <button {...p} className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-4 focus:ring-brand-100 ${
    variant === 'primary' ? 'bg-gradient-to-r from-brand-600 to-brand-600 text-white shadow-md shadow-brand-200 hover:from-brand-700 hover:to-brand-700'
    : variant === 'danger' ? 'text-clay-600 hover:bg-clay-50' : 'border border-stone-200 bg-white text-stone-700 hover:bg-stone-50'} ${className}`} />
)
const tones = {
  New: 'bg-amber-50 text-amber-800 ring-amber-200', Contacted: 'bg-clay-50 text-clay-700 ring-clay-200',
  Qualified: 'bg-brand-50 text-brand-700 ring-brand-200', Converted: 'bg-brand-600 text-white ring-brand-600',
  Lost: 'bg-stone-100 text-stone-600 ring-stone-200',
}
export const Badge = ({ status }) => (
  <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${tones[status] || tones.Lost}`}>{status}</span>
)
export const Stat = ({ icon: Icon, label, value, hint, accent = 'indigo' }) => {
  const c = { indigo: 'from-brand-400 to-brand-600 shadow-brand-200', blue: 'from-clay-300 to-clay-500 shadow-clay-200', emerald: 'from-brand-500 to-brand-700 shadow-brand-200', amber: 'from-amber-300 to-amber-500 shadow-amber-200', violet: 'from-clay-400 to-clay-600 shadow-clay-200' }[accent]
  return (
    <Card className="p-5 transition hover:-transtone-y-0.5 hover:shadow-lg">
      <div className="flex items-center justify-between"><span className="text-sm font-medium text-stone-500">{label}</span>
        <span className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br text-white shadow-lg ${c}`}><Icon size={19} /></span></div>
      <div className="mt-3 text-3xl font-extrabold tracking-tight text-ink">{value}</div>
      {hint && <div className="mt-1 text-xs text-stone-500">{hint}</div>}
    </Card>
  )
}
export const Field = ({ label, children }) => (
  <label className="block"><span className="mb-1 block text-xs font-semibold text-stone-600">{label}</span>{children}</label>
)
export function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 p-0 backdrop-blur-sm sm:items-center sm:p-4" onClick={onClose}>
      <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-white p-6 shadow-xl sm:rounded-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between"><h2 className="text-lg font-bold text-ink">{title}</h2>
          <button onClick={onClose} className="rounded-lg p-1 text-stone-400 hover:bg-stone-100" aria-label="Close"><X size={18} /></button></div>
        {children}
      </div>
    </div>
  )
}
