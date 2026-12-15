import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { LayoutDashboard, Users, Megaphone, BarChart3, Settings, Menu, Bell, Search, LogOut } from 'lucide-react'
import { useStore } from '../store'

const nav = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard }, { to: '/leads', label: 'Leads', icon: Users },
  { to: '/campaigns', label: 'Campaigns', icon: Megaphone }, { to: '/reports', label: 'Reports', icon: BarChart3 },
  { to: '/settings', label: 'Settings', icon: Settings },
]
export const BrandMark = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" className="shrink-0 drop-shadow-md">
    <defs><linearGradient id="bm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7fa174" /><stop offset="1" stopColor="#3e5839" /></linearGradient></defs>
    <rect width="48" height="48" rx="14" fill="url(#bm)" />
    <path d="M24 37V22" stroke="#faf7f2" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M24 25c-7.5 0-10.5-4.2-10.5-9.5C20 15.500 24 18.500 24 25z" fill="#faf7f2" />
    <path d="M24 21c0-6.500 4.200-10.500 10.500-10.500C34.500 17 30.500 21 24 21z" fill="#ecc8b6" />
    <circle cx="12.500" cy="40" r="1.900" fill="#faf7f2" fillOpacity=".75" /><circle cx="18" cy="41.500" r="1.400" fill="#faf7f2" fillOpacity=".55" />
    <circle cx="30" cy="41.500" r="1.400" fill="#faf7f2" fillOpacity=".55" /><circle cx="35.500" cy="40" r="1.900" fill="#faf7f2" fillOpacity=".75" />
  </svg>
)
export const Logo = ({ light }) => (
  <div className="flex items-center gap-3">
    <BrandMark />
    <div className={light ? 'text-white' : 'text-ink'}>
      <div className="text-xl font-extrabold leading-none tracking-tight">Bloomtrail</div>
      <div className="mt-1 text-[9px] font-semibold uppercase tracking-[0.18em] opacity-70">Campaign &amp; Lead Tracker</div>
    </div>
  </div>
)

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { user, signOut } = useStore()
  const initials = user.name.split(' ').map((s) => s[0]).join('').slice(0, 2)
  return (
    <div className="min-h-screen">
      {open && <div className="fixed inset-0 z-30 bg-ink/50 lg:hidden" onClick={() => setOpen(false)} />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-gradient-to-b from-brand-950 via-brand-900 to-brand-900 p-5 text-white shadow-2xl transition-transform lg:transtone-x-0 ${open ? 'transtone-x-0' : '-transtone-x-full'}`}>
        <Logo light />
        <nav className="mt-8 flex-1 space-y-1">
          {nav.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}
              className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${isActive ? 'bg-white/15 text-white ring-1 ring-white/20' : 'text-brand-200 hover:bg-white/10 hover:text-white'}`}>
              <Icon size={18} />{label}
            </NavLink>
          ))}
        </nav>
        <div className="rounded-2xl bg-white/10 p-4 text-xs text-brand-100 ring-1 ring-white/15">
          <div className="mb-1 font-bold text-white">{user.business}</div>Track every enquiry from first message to sale.
        </div>
      </aside>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-brand-100 bg-white/80 px-4 backdrop-blur sm:px-8">
          <button className="rounded-lg p-2 text-stone-600 hover:bg-stone-100 lg:hidden" onClick={() => setOpen(true)} aria-label="Menu"><Menu size={20} /></button>
          <div className="relative hidden max-w-sm flex-1 sm:block"><Search size={16} className="absolute left-3 top-2.5 text-stone-400" /><input className="pl-9" placeholder="Search leads, campaigns…" /></div>
          <div className="ml-auto flex items-center gap-2">
            <button className="relative rounded-lg p-2 text-stone-500 hover:bg-stone-100" aria-label="Notifications"><Bell size={19} /><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-clay-500 ring-2 ring-white" /></button>
            <div className="flex items-center gap-2 pl-2"><span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-clay-400 to-brand-600 text-xs font-bold text-white">{initials}</span>
              <div className="hidden text-left text-xs leading-tight sm:block"><div className="font-bold text-ink">{user.name}</div><div className="text-stone-500">{user.role}</div></div></div>
            <button onClick={signOut} className="rounded-lg p-2 text-stone-500 hover:bg-stone-100" aria-label="Sign out"><LogOut size={18} /></button>
          </div>
        </header>
        <main className="p-4 sm:p-8"><Outlet /></main>
      </div>
    </div>
  )
}
