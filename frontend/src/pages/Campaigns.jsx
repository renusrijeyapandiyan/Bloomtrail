import { useState } from 'react'
import { Plus, Users, Wallet, Pencil } from 'lucide-react'
import { useStore } from '../store'
import { Button, Card, Field, Modal, PageHeader } from '../components/ui'
import { campaignStats, fmtDate, money, today } from '../lib'
import { CHANNELS } from '../data/sample'

const blank = { name: '', channel: 'Facebook Ads', budget: 1000, start: today(), end: '' }

function Form({ c, onSave, onClose }) {
  const [f, setF] = useState(c)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  return (
    <form onSubmit={async (e) => { e.preventDefault(); await onSave({ ...f, budget: Number(f.budget) }); onClose() }} className="space-y-3">
      <Field label="Campaign name"><input required value={f.name} onChange={set('name')} /></Field>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Marketing channel"><select value={f.channel} onChange={set('channel')}>{CHANNELS.map((x) => <option key={x}>{x}</option>)}</select></Field>
        <Field label="Budget"><input type="number" min="0" required value={f.budget} onChange={set('budget')} /></Field>
        <Field label="Start date"><input type="date" required value={f.start} onChange={set('start')} /></Field>
        <Field label="End date"><input type="date" required value={f.end} onChange={set('end')} /></Field>
      </div>
      <div className="flex justify-end gap-2 pt-2"><Button type="button" variant="ghost" onClick={onClose}>Cancel</Button><Button>{c.id ? 'Save changes' : 'Create campaign'}</Button></div>
    </form>
  )
}

export default function Campaigns() {
  const { leads, campaigns, saveCampaign } = useStore()
  const [editing, setEditing] = useState(null)
  const list = campaignStats(campaigns, leads)
  return (
    <>
      <PageHeader title="Campaigns" sub="Budget, dates and results for every campaign." action={<Button onClick={() => setEditing(blank)}><Plus size={16} />New campaign</Button>} />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{list.map((c) => {
        const live = c.start <= today() && c.end >= today(), done = c.end < today()
        const span = new Date(c.end) - new Date(c.start), pct = Math.max(0, Math.min(100, ((Date.now() - new Date(c.start)) / span) * 100))
        return (
          <Card key={c.id} className="p-5 transition hover:shadow-md">
            <div className="flex items-start justify-between gap-2">
              <div><h3 className="font-bold text-ink">{c.name}</h3><span className="mt-1 inline-block rounded-md bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-700">{c.channel}</span></div>
              <div className="flex items-center gap-1"><span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${live ? 'bg-brand-50 text-brand-700' : done ? 'bg-stone-100 text-stone-600' : 'bg-clay-50 text-clay-700'}`}>{live ? 'Running' : done ? 'Ended' : 'Scheduled'}</span>
                <button onClick={() => setEditing(c)} className="rounded-lg p-1.5 text-stone-400 hover:bg-stone-100" aria-label="Edit"><Pencil size={14} /></button></div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-stone-50 p-3"><div className="flex items-center gap-1.5 text-xs text-stone-500"><Users size={13} />Leads</div><div className="text-xl font-extrabold text-ink">{c.leads}</div></div>
              <div className="rounded-xl bg-stone-50 p-3"><div className="flex items-center gap-1.5 text-xs text-stone-500"><Wallet size={13} />Budget</div><div className="text-xl font-extrabold text-ink">{money(c.budget)}</div></div>
            </div>
            <div className="mt-4"><div className="h-1.5 overflow-hidden rounded-full bg-stone-100"><div className="h-full rounded-full bg-gradient-to-r from-clay-500 to-brand-500" style={{ width: `${pct}%` }} /></div>
              <div className="mt-2 flex justify-between text-xs text-stone-500"><span>{fmtDate(c.start)}</span><span>{fmtDate(c.end)}</span></div></div>
            <div className="mt-3 border-t border-stone-100 pt-3 text-xs text-stone-500">{c.leads ? `${money(c.cpl)} per lead · ${c.rate}% converted` : 'No leads yet'}</div>
          </Card>)
      })}</div>
      {editing && <Modal title={editing.id ? 'Edit campaign' : 'New campaign'} onClose={() => setEditing(null)}><Form c={editing} onSave={saveCampaign} onClose={() => setEditing(null)} /></Modal>}
    </>
  )
}
