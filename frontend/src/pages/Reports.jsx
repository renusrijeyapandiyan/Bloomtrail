import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend, ComposedChart, Line } from 'recharts'
import { useStore } from '../store'
import { Card, PageHeader } from '../components/ui'
import { campaignStats, money, monthly } from '../lib'
import { SOURCES, STATUSES } from '../data/sample'

const COLORS = ['#d9a441', '#cf8566', '#a4bd9a', '#4d6e46', '#a8a29e']
const axis = { tick: { fontSize: 11 }, tickLine: false, axisLine: false }

export default function Reports() {
  const { leads, campaigns } = useStore()
  const stats = campaignStats(campaigns, leads)
  const byStatus = STATUSES.map((s) => ({ name: s, value: leads.filter((l) => l.status === s).length }))
  const bySource = SOURCES.map((s) => ({ name: s, Leads: leads.filter((l) => l.source === s).length }))
  return (
    <>
      <PageHeader title="Reports" sub="See what is working and where to spend next." />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-5"><h3 className="mb-4 font-bold text-ink">Conversion rate by campaign</h3>
          <div className="h-72"><ResponsiveContainer><BarChart data={stats} layout="vertical" margin={{ left: 20 }}>
            <CartesianGrid horizontal={false} stroke="#e7e5e4" /><XAxis type="number" unit="%" domain={[0, 100]} {...axis} /><YAxis type="category" dataKey="name" width={130} {...axis} />
            <Tooltip formatter={(v) => `${v}%`} cursor={{ fill: '#f3f6f1' }} /><Bar dataKey="rate" name="Conversion" fill="#628859" radius={[0, 6, 6, 0]} /></BarChart></ResponsiveContainer></div></Card>
        <Card className="p-5"><h3 className="mb-4 font-bold text-ink">Leads by status</h3>
          <div className="h-72"><ResponsiveContainer><PieChart><Pie data={byStatus} dataKey="value" nameKey="name" innerRadius={60} outerRadius={95} paddingAngle={3}>
            {byStatus.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}</Pie><Tooltip /><Legend iconType="circle" /></PieChart></ResponsiveContainer></div></Card>
        <Card className="p-5"><h3 className="mb-4 font-bold text-ink">Leads by source</h3>
          <div className="h-64"><ResponsiveContainer><BarChart data={bySource}><CartesianGrid vertical={false} stroke="#e7e5e4" /><XAxis dataKey="name" {...axis} /><YAxis allowDecimals={false} {...axis} />
            <Tooltip cursor={{ fill: '#f3f6f1' }} /><Bar dataKey="Leads" fill="#cf8566" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></div></Card>
        <Card className="p-5"><h3 className="mb-4 font-bold text-ink">Leads &amp; revenue by month</h3>
          <div className="h-64"><ResponsiveContainer><ComposedChart data={monthly(leads)}>
            <CartesianGrid vertical={false} stroke="#e7e5e4" /><XAxis dataKey="month" {...axis} /><YAxis yAxisId="l" allowDecimals={false} {...axis} />
            <YAxis yAxisId="r" orientation="right" {...axis} tickFormatter={(v) => `${Math.round(v / 1000)}k`} />
            <Tooltip formatter={(v, n) => (n === 'Revenue' ? money(v) : v)} /><Legend iconType="circle" />
            <Bar yAxisId="l" dataKey="Leads" fill="#a4bd9a" radius={[6, 6, 0, 0]} /><Bar yAxisId="l" dataKey="Converted" fill="#628859" radius={[6, 6, 0, 0]} />
            <Line yAxisId="r" type="monotone" dataKey="Revenue" stroke="#cf8566" strokeWidth={3} dot={{ r: 3 }} /></ComposedChart></ResponsiveContainer></div></Card>
        <Card className="overflow-hidden lg:col-span-2"><h3 className="p-5 pb-3 font-bold text-ink">Campaign cost &amp; ROI</h3>
          <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="bg-stone-50 text-xs font-semibold text-stone-500"><tr>{['Campaign', 'Budget', 'Leads', 'Converted', 'Cost per lead', 'Revenue', 'ROI'].map((h) => <th key={h} className="px-5 py-2.5">{h}</th>)}</tr></thead>
            <tbody className="divide-y divide-stone-100">{stats.map((c) => <tr key={c.id}><td className="px-5 py-3 font-semibold text-ink">{c.name}</td><td className="px-5 py-3">{money(c.budget)}</td><td className="px-5 py-3">{c.leads}</td><td className="px-5 py-3">{c.converted}</td><td className="px-5 py-3">{c.leads ? money(c.cpl) : '—'}</td><td className="px-5 py-3">{money(c.revenue)}</td><td className={`px-5 py-3 font-bold ${c.roi >= 0 ? 'text-brand-600' : 'text-clay-600'}`}>{c.roi}%</td></tr>)}</tbody></table></div></Card>
      </div>
    </>
  )
}
