import { useState } from 'react'
import { Plus, Pencil, Trash2, Search } from 'lucide-react'
import { useStore } from '../store'
import { Badge, Button, Card, Field, Modal, PageHeader } from '../components/ui'
import { fmtDate, today, money } from '../lib'
import { SOURCES, STATUSES } from '../data/sample'

const blank = { name: '', phone: '', email: '', source: 'Facebook', campaignId: '', status: 'New', followUp: today(), interest: '', value: '', notes: '' }

function LeadForm({ lead, campaigns, onSave, onClose }) {
  const [f, setF] = useState(lead)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = async (e) => { e.preventDefault(); await onSave({ ...f, campaignId: Number(f.campaignId) || null, value: Number(f.value) || 0 }); onClose() }
  return (
    <form onSubmit={submit} className="space-y-3">
      <Field label="Full name"><input required value={f.name} onChange={set('name')} /></Field>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Phone"><input required value={f.phone} onChange={set('phone')} /></Field>
        <Field label="Email"><input type="email" value={f.email} onChange={set('email')} /></Field>
        <Field label="Source"><select value={f.source} onChange={set('source')}>{SOURCES.map((s) => <option key={s}>{s}</option>)}</select></Field>
        <Field label="Campaign"><select value={f.campaignId} onChange={set('campaignId')}><option value="">No campaign</option>{campaigns.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></Field>
        <Field label="Status"><select value={f.status} onChange={set('status')}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select></Field>
        <Field label="Next follow-up"><input type="date" value={f.followUp || ''} onChange={set('followUp')} /></Field>
        <Field label="Interested in"><input value={f.interest || ''} onChange={set('interest')} placeholder="e.g. Silk Saree" /></Field>
        <Field label="Deal value (₹)"><input type="number" min="0" value={f.value ?? ''} onChange={set('value')} /></Field>
      </div>
      <Field label="Notes"><textarea rows={3} value={f.notes || ''} onChange={set('notes')} /></Field>
      <div className="flex justify-end gap-2 pt-2"><Button type="button" variant="ghost" onClick={onClose}>Cancel</Button><Button>{lead.id ? 'Save changes' : 'Add lead'}</Button></div>
    </form>
  )
}

export default function Leads() {
  const { leads, campaigns, saveLead, deleteLead } = useStore()
  const [q, setQ] = useState(''), [status, setStatus] = useState(''), [source, setSource] = useState(''), [editing, setEditing] = useState(null)
  const shown = leads.filter((l) => (!status || l.status === status) && (!source || l.source === source) &&
    `${l.name} ${l.email} ${l.phone}`.toLowerCase().includes(q.toLowerCase()))
  const PER = 12, pages = Math.max(1, Math.ceil(shown.length / PER)), [page, setPage] = useState(0), cur = Math.min(page, pages - 1)
  const view = shown.slice(cur * PER, (cur + 1) * PER)
  return (
    <>
      <PageHeader title="Leads" sub={`${shown.length} of ${leads.length} leads`} action={<Button onClick={() => setEditing(blank)}><Plus size={16} />Add lead</Button>} />
      <Card className="overflow-hidden">
        <div className="flex flex-wrap gap-3 border-b border-stone-100 p-4">
          <div className="relative min-w-[200px] flex-1"><Search size={16} className="absolute left-3 top-2.5 text-stone-400" /><input className="pl-9" placeholder="Search name, email or phone" value={q} onChange={(e) => setQ(e.target.value)} /></div>
          <select className="!w-auto" value={status} onChange={(e) => setStatus(e.target.value)}><option value="">All statuses</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
          <select className="!w-auto" value={source} onChange={(e) => setSource(e.target.value)}><option value="">All sources</option>{SOURCES.map((s) => <option key={s}>{s}</option>)}</select>
        </div>
        <div className="overflow-x-auto"><table className="w-full min-w-[1080px] text-left text-sm">
          <thead className="bg-stone-50 text-xs font-semibold text-stone-500"><tr>{['Lead', 'Contact', 'Interest', 'Source', 'Campaign', 'Status', 'Value', 'Next follow-up', ''].map((h) => <th key={h} className="px-5 py-3">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-stone-100">{view.map((l) => (
            <tr key={l.id} className="hover:bg-stone-50/70">
              <td className="px-5 py-3"><div className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-full bg-brand-50 text-xs font-bold text-brand-600">{l.name[0]}</span><span className="font-semibold text-ink">{l.name}</span></div></td>
              <td className="px-5 py-3 text-stone-500"><div>{l.phone}</div><div className="text-xs">{l.email}</div></td>
              <td className="px-5 py-3 text-stone-600">{l.interest || '—'}</td>
              <td className="px-5 py-3 text-stone-600">{l.source}</td>
              <td className="px-5 py-3 text-stone-600">{campaigns.find((c) => c.id === l.campaignId)?.name || '—'}</td>
              <td className="px-5 py-3"><Badge status={l.status} /></td>
              <td className="px-5 py-3 font-medium text-stone-700">{l.value ? money(l.value) : '—'}</td>
              <td className={`px-5 py-3 ${l.followUp < today() && !['Converted', 'Lost'].includes(l.status) ? 'font-semibold text-clay-600' : 'text-stone-600'}`}>{fmtDate(l.followUp)}</td>
              <td className="px-5 py-3 text-right"><button onClick={() => setEditing(l)} className="rounded-lg p-2 text-stone-400 hover:bg-brand-50 hover:text-brand-600" aria-label="Edit"><Pencil size={15} /></button>
                <button onClick={() => window.confirm(`Delete ${l.name}?`) && deleteLead(l.id)} className="rounded-lg p-2 text-stone-400 hover:bg-clay-50 hover:text-clay-600" aria-label="Delete"><Trash2 size={15} /></button></td>
            </tr>))}</tbody></table>
          {!shown.length && <p className="p-10 text-center text-sm text-stone-500">No leads match these filters. Clear a filter or add a new lead.</p>}
        </div>
        <div className="flex items-center justify-between border-t border-stone-100 px-5 py-3 text-sm text-stone-500"><span>Page {cur + 1} of {pages}</span>
          <div className="flex gap-2"><Button variant="ghost" className="border border-stone-200" disabled={cur === 0} onClick={() => setPage(cur - 1)}>Previous</Button><Button variant="ghost" className="border border-stone-200" disabled={cur >= pages - 1} onClick={() => setPage(cur + 1)}>Next</Button></div></div>
      </Card>
      {editing && <Modal title={editing.id ? 'Edit lead' : 'Add lead'} onClose={() => setEditing(null)}><LeadForm lead={editing} campaigns={campaigns} onSave={saveLead} onClose={() => setEditing(null)} /></Modal>}
    </>
  )
}
