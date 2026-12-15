import { createContext, useContext, useEffect, useState } from 'react'
import { api, hasApi, authApi } from './api/client'
import { sampleLeads, sampleCampaigns } from './data/sample'

const Ctx = createContext()
export const useStore = () => useContext(Ctx)

export function StoreProvider({ children }) {
  const [leads, setLeads] = useState(sampleLeads)
  const [campaigns, setCampaigns] = useState(sampleCampaigns)
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user') || 'null'))

  // With VITE_API_URL set, replace the sample data with your REST API data.
  const load = () => {
    api.leads.list().then(setLeads).catch(console.error)
    api.campaigns.list().then(setCampaigns).catch(() => console.warn('Campaign API not available yet; using sample campaigns'))
  }
  useEffect(() => { if (hasApi && user) load() }, [user])
  const loadDemo = async (reset = false) => { await api.seedDemo(reset); load() }

  const upsert = (set, res) => async (item) => {
    const isNew = !item.id
    let saved = item
    if (hasApi) saved = await (isNew ? res.create(item) : res.update(item.id, item))
    else if (isNew) saved = { ...item, id: Date.now() }
    set((l) => (isNew ? [saved, ...l] : l.map((x) => (x.id === saved.id ? saved : x))))
  }
  const remove = (set, res) => async (id) => { if (hasApi) await res.remove(id); set((l) => l.filter((x) => x.id !== id)) }

  const signIn = async ({ demo, ...creds }, register) => {
    let u = { name: creds.name || 'Alex Morgan', email: creds.email, business: creds.business || 'Corner Bakery & Café', phone: '555-0100', role: 'Owner' }
    if (authApi) { const r = await (register ? api.register : api.login)(creds); localStorage.setItem('token', r.token); u = r.user; if (register && demo) await api.seedDemo().catch((e) => console.error('Demo data was not loaded:', e)) }
    localStorage.setItem('user', JSON.stringify(u)); setUser(u)
  }
  const signOut = () => { localStorage.removeItem('user'); localStorage.removeItem('token'); setUser(null) }
  const saveProfile = async (u) => { if (authApi) await api.updateProfile(u); localStorage.setItem('user', JSON.stringify(u)); setUser(u) }

  return (
    <Ctx.Provider value={{ leads, campaigns, user, signIn, signOut, saveProfile, loadDemo,
      saveLead: upsert(setLeads, api.leads), deleteLead: remove(setLeads, api.leads),
      saveCampaign: upsert(setCampaigns, api.campaigns), deleteCampaign: remove(setCampaigns, api.campaigns) }}>
      {children}
    </Ctx.Provider>
  )
}
