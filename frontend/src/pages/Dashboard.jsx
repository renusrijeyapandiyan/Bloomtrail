import { useState } from 'react'
import { Users, UserPlus, BadgeCheck, CalendarClock, Percent } from 'lucide-react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend, AreaChart, Area } from 'recharts'
import { useStore } from '../store'
import { Badge, Button, Card, PageHeader, Stat } from '../components/ui'
import { campaignStats, fmtDate, isPending, today, money, monthly, ago } from '../lib'

export default function Dashboard() {
  const { leads, campaigns, user, loadDemo } = useStore()
  const [msg, setMsg] = useState(''), [busy, setBusy] = useState(false)
  const total = leads.length, converted = leads.filter((l) => l.status === 'Converted').length
  const revenue = leads.filter((l) => l.status === 'Converted').reduce((a, l) => a + (l.value || 0), 0)
  const activity = [...leads].sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || '')).slice(0, 6)
  const upcoming = leads.filter(isPending).sort((a, b) => a.followUp.localeCompare(b.followUp))
  const chart = campaignStats(campaigns, leads).map((c) => ({ name: c.name.split(' ').slice(0, 2).join(' '), Leads: c.leads, Converted: c.converted }))
  return (
    <>
      <div className="relative mb-6 overflow-hidden rounded-3xl bg-gradient-to-r from-brand-600 via-brand-600 to-clay-500 p-6 text-white shadow-xl shadow-brand-200 sm:p-8">
        <img src="/hero-banner.svg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="relative">
          <p className="text-sm font-medium text-brand-100">{user.business}</p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">Good day, {user.name.split(' ')[0]} 👋</h1>
          <p className="mt-1 max-w-xl text-sm text-brand-100">Here is how your campaigns and leads are performing right now.</p>
          <div className="mt-5 flex flex-wrap gap-3 text-sm">
            {[[upcoming.filter((l) => l.followUp === today()).length, 'follow-ups due today'], [`${total ? Math.round((converted / total) * 100) : 0}%`, 'conversion rate'], [campaigns.filter((c) => c.start <= today() && c.end >= today()).length, 'active campaigns'], [money(revenue), 'revenue won']].map(([n, t]) => (
              <span key={t} className="rounded-2xl bg-white/15 px-4 py-2 ring-1 ring-white/25 backdrop-blur"><b className="mr-1.5 text-lg">{n}</b>{t}</span>))}
          </div>
        </div>
      </div>
      {!leads.length && !campaigns.length && (
        <Card className="mb-6 border-dashed p-6 text-center">
          <h3 className="text-lg font-bold text-ink">Your workspace is empty</h3>
          <p className="mx-auto mt-1 max-w-md text-sm text-stone-500">Add your first lead, or load six months of sample boutique data to explore every page.</p>
          <div className="mt-4"><Button disabled={busy} onClick={async () => { setBusy(true); setMsg(''); try { await loadDemo() } catch (e) { setMsg(e.message || 'Could not load demo data. Is the backend running?') } setBusy(false) }}>{busy ? 'Loading…' : 'Load demo data'}</Button></div>
          {msg && <p className="mt-3 text-sm font-medium text-clay-700">{msg}</p>}
        </Card>
      )}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <Stat icon={Users} label="Total leads" value={total} accent="indigo" />
        <Stat icon={UserPlus} label="New leads" value={leads.filter((l) => l.status === 'New').length} accent="blue" />
        <Stat icon={BadgeCheck} label="Converted" value={converted} accent="emerald" />
        <Stat icon={CalendarClock} label="Pending follow-ups" value={upcoming.length} hint={`${upcoming.filter((l) => l.followUp < today()).length} overdue`} accent="amber" />
        <Stat icon={Percent} label="Conversion rate" value={`${total ? Math.round((converted / total) * 100) : 0}%`} accent="violet" />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card className="p-5 xl:col-span-2">
          <h3 className="font-bold text-ink">Campaign performance</h3><p className="mb-4 text-xs text-stone-500">Leads generated vs. converted</p>
          <div className="h-72"><ResponsiveContainer><BarChart data={chart} barGap={4}>
            <CartesianGrid vertical={false} stroke="#e7e5e4" /><XAxis dataKey="name" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
            <YAxis allowDecimals={false} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} /><Tooltip cursor={{ fill: '#f3f6f1' }} /><Legend iconType="circle" />
            <Bar dataKey="Leads" fill="#628859" radius={[6, 6, 0, 0]} /><Bar dataKey="Converted" fill="#cf8566" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></div>
        </Card>
        <Card className="p-5">
          <h3 className="mb-3 font-bold text-ink">Upcoming follow-ups</h3>
          <ul className="divide-y divide-stone-100">{upcoming.slice(0, 6).map((l) => (
            <li key={l.id} className="flex items-center justify-between py-2.5 text-sm"><div><div className="font-semibold text-ink">{l.name}</div><div className="text-xs text-stone-500">{l.phone}</div></div>
              <span className={`text-xs font-semibold ${l.followUp < today() ? 'text-clay-600' : 'text-stone-500'}`}>{fmtDate(l.followUp)}</span></li>))}</ul>
        </Card>
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card className="p-5 xl:col-span-2">
          <h3 className="font-bold text-ink">Monthly lead growth</h3><p className="mb-4 text-xs text-stone-500">New leads and conversions, last 6 months</p>
          <div className="h-64"><ResponsiveContainer><AreaChart data={monthly(leads)}>
            <defs><linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#628859" stopOpacity=".45" /><stop offset="1" stopColor="#628859" stopOpacity="0" /></linearGradient></defs>
            <CartesianGrid vertical={false} stroke="#e7e5e4" /><XAxis dataKey="month" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} /><YAxis allowDecimals={false} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
            <Tooltip /><Legend iconType="circle" /><Area type="monotone" dataKey="Leads" stroke="#628859" strokeWidth={3} fill="url(#gl)" /><Area type="monotone" dataKey="Converted" stroke="#cf8566" strokeWidth={3} fill="none" /></AreaChart></ResponsiveContainer></div>
        </Card>
        <Card className="p-5">
          <h3 className="mb-3 font-bold text-ink">Recent activity</h3>
          <ul className="space-y-3">{activity.map((l) => (
            <li key={l.id} className="flex gap-3 text-sm"><span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${l.status === 'Converted' ? 'bg-brand-500' : l.status === 'Lost' ? 'bg-stone-300' : 'bg-clay-400'}`} />
              <div><div className="text-stone-700"><b>{l.name}</b> {l.status === 'Converted' ? `bought ${l.interest} (${money(l.value || 0)})` : l.status === 'Lost' ? 'was marked as lost' : l.status === 'New' ? `enquired about ${l.interest}` : `is ${l.status.toLowerCase()} for ${l.interest}`}</div>
                <div className="text-xs text-stone-400">{l.createdAt ? ago(l.createdAt) : ''}</div></div></li>))}</ul>
        </Card>
      </div>
      <Card className="mt-6 overflow-hidden">
        <h3 className="p-5 pb-3 font-bold text-ink">Recent leads</h3>
        <div className="overflow-x-auto"><table className="w-full text-left text-sm"><tbody className="divide-y divide-stone-100">
          {leads.slice(0, 6).map((l) => (<tr key={l.id} className="hover:bg-stone-50/70"><td className="px-5 py-3 font-semibold text-ink">{l.name}</td>
            <td className="px-5 py-3 text-stone-500">{l.source}</td><td className="px-5 py-3 text-stone-500">{campaigns.find((c) => c.id === l.campaignId)?.name}</td><td className="px-5 py-3"><Badge status={l.status} /></td></tr>))}
        </tbody></table></div>
      </Card>
    </>
  )
}
