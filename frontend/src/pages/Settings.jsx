import { useState } from 'react'
import { useStore } from '../store'
import { Button, Card, Field, PageHeader } from '../components/ui'

export default function Settings() {
  const { user, saveProfile, loadDemo } = useStore()
  const [demoMsg, setDemoMsg] = useState('')
  const [f, setF] = useState(user), [saved, setSaved] = useState(false)
  const [notify, setNotify] = useState({ followUps: true, newLeads: true, weekly: false })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = async (e) => { e.preventDefault(); await saveProfile(f); setSaved(true); setTimeout(() => setSaved(false), 2500) }
  return (
    <>
      <PageHeader title="Settings" sub="Manage your profile and notifications." />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-6 lg:col-span-2">
          <h3 className="mb-4 font-bold text-ink">Profile</h3>
          <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name"><input required value={f.name} onChange={set('name')} /></Field>
            <Field label="Email"><input type="email" required value={f.email} onChange={set('email')} /></Field>
            <Field label="Business name"><input value={f.business} onChange={set('business')} /></Field>
            <Field label="Phone"><input value={f.phone || ''} onChange={set('phone')} /></Field>
            <div className="flex items-center gap-3 sm:col-span-2"><Button>Save changes</Button>{saved && <span className="text-sm font-medium text-brand-600">Changes saved</span>}</div>
          </form>
        </Card>
        <Card className="p-6 lg:col-span-3">
          <h3 className="font-bold text-ink">Demo data</h3>
          <p className="mb-3 text-sm text-stone-500">Six months of sample boutique activity (8 campaigns, about 90 leads, notes and sales) for demos. Replacing deletes your current data.</p>
          <div className="flex items-center gap-3"><Button variant="ghost" className="border border-stone-200" type="button" onClick={async () => { try { await loadDemo(); setDemoMsg('Demo data loaded.') } catch (e) { setDemoMsg(e.message) } }}>Load demo data</Button><Button variant="ghost" className="border border-clay-200 text-clay-700" type="button" onClick={async () => { if (!window.confirm('This deletes ALL current leads and campaigns and loads fresh demo data. Continue?')) return; try { await loadDemo(true); setDemoMsg('Fresh demo data loaded.') } catch (e) { setDemoMsg(e.message) } }}>Replace with fresh demo data</Button><span className="text-sm text-stone-600">{demoMsg}</span></div>
        </Card>
        <Card className="p-6">
          <h3 className="mb-4 font-bold text-ink">Notifications</h3>
          {[['followUps', 'Follow-up reminders'], ['newLeads', 'New lead alerts'], ['weekly', 'Weekly summary email']].map(([k, label]) => (
            <label key={k} className="flex cursor-pointer items-center justify-between border-b border-stone-100 py-3 text-sm last:border-0">{label}
              <button type="button" role="switch" aria-checked={notify[k]} onClick={() => setNotify({ ...notify, [k]: !notify[k] })}
                className={`relative h-6 w-11 rounded-full transition ${notify[k] ? 'bg-brand-600' : 'bg-stone-200'}`}><span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${notify[k] ? 'left-[22px]' : 'left-0.5'}`} /></button></label>))}
        </Card>
      </div>
    </>
  )
}
