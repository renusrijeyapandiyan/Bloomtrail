import { useState } from 'react'
import { TrendingUp, CalendarCheck, Users, Star } from 'lucide-react'
import { useStore } from '../store'
import { Button, Field } from '../components/ui'
import { Logo } from '../components/Layout'

export default function Auth() {
  const { signIn } = useStore()
  const [reg, setReg] = useState(false)
  const [f, setF] = useState({ name: '', business: '', email: '', password: '', demo: true })
  const [err, setErr] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = async (e) => { e.preventDefault(); setErr(''); try { await signIn(f, reg) } catch (x) { setErr(x.message || 'Could not sign in. Check your details and try again.') } }
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden bg-cover bg-center p-12 text-white lg:flex lg:flex-col lg:justify-between" style={{ backgroundImage: 'url(/auth-bg.svg)' }}>
        <Logo light />
        <div className="max-w-md">
          <h2 className="text-4xl font-extrabold leading-tight tracking-tight">Grow every lead into a loyal customer.</h2>
          <ul className="mt-8 space-y-4 text-brand-50">
            {[[Users, 'Keep every enquiry in one place'], [CalendarCheck, 'Never miss a follow-up call'], [TrendingUp, 'See which campaigns actually convert']].map(([I, t]) => (
              <li key={t} className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-white/15 ring-1 ring-white/20 backdrop-blur"><I size={18} /></span>{t}</li>))}
          </ul>
          <div className="mt-10 flex gap-3">
            <div className="rounded-2xl bg-white/15 px-5 py-3 ring-1 ring-white/25 backdrop-blur"><div className="text-2xl font-extrabold">32%</div><div className="text-xs text-brand-100">avg. conversion</div></div>
            <div className="rounded-2xl bg-white/15 px-5 py-3 ring-1 ring-white/25 backdrop-blur"><div className="text-2xl font-extrabold">0</div><div className="text-xs text-brand-100">missed follow-ups</div></div>
          </div>
        </div>
        <figure className="max-w-md rounded-2xl bg-white/10 p-5 text-sm ring-1 ring-white/20 backdrop-blur">
          <div className="mb-2 flex text-amber-300">{[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}</div>
          “Bloomtrail showed us which posts bring real buyers. Our follow-ups never slip now.”
          <figcaption className="mt-2 text-xs text-brand-200">Boutique owner, early user</figcaption>
        </figure>
      </div>
      <div className="flex items-center justify-center bg-white p-6">
        <form onSubmit={submit} className="w-full max-w-sm space-y-4">
          <Logo />
          <div className="pt-4"><h1 className="text-2xl font-extrabold text-ink">{reg ? 'Create your account' : 'Welcome back'}</h1>
            <p className="text-sm text-stone-500">{reg ? 'Start tracking leads in minutes.' : 'Sign in to see your leads and campaigns.'}</p></div>
          {reg && <><Field label="Your name"><input required value={f.name} onChange={set('name')} placeholder="Alex Morgan" /></Field>
            <Field label="Business name"><input required value={f.business} onChange={set('business')} placeholder="Corner Bakery & Café" /></Field></>}
          <Field label="Email"><input required type="email" value={f.email} onChange={set('email')} placeholder="you@business.com" /></Field>
          <Field label="Password"><input required type="password" minLength={6} value={f.password} onChange={set('password')} placeholder="At least 6 characters" /></Field>
          {reg && <label className="flex items-center gap-2 text-sm text-stone-600"><input type="checkbox" className="!w-4" checked={f.demo} onChange={(e) => setF({ ...f, demo: e.target.checked })} />Start with demo data</label>}
          {err && <p className="rounded-lg bg-clay-50 p-3 text-sm text-clay-700">{err}</p>}
          <Button className="w-full">{reg ? 'Create account' : 'Sign in'}</Button>
          <p className="text-center text-sm text-stone-500">{reg ? 'Already have an account?' : 'New here?'}{' '}
            <button type="button" onClick={() => setReg(!reg)} className="font-semibold text-brand-600 hover:underline">{reg ? 'Sign in' : 'Create an account'}</button></p>
        </form>
      </div>
    </div>
  )
}
