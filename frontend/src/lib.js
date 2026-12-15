export const money = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n) // change currency here
export const fmtDate = (d) => (d ? new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—')
export const today = () => new Date().toISOString().slice(0, 10)
export const isPending = (l) => !['Converted', 'Lost'].includes(l.status) && l.followUp
export function campaignStats(campaigns, leads) {
  return campaigns.map((c) => {
    const mine = leads.filter((l) => l.campaignId === c.id)
    const converted = mine.filter((l) => l.status === 'Converted').length
    const revenue = mine.filter((l) => l.status === 'Converted').reduce((s, l) => s + (l.value || 0), 0)
    return { ...c, revenue, roi: c.budget ? Math.round(((revenue - c.budget) / c.budget) * 100) : 0, leads: mine.length, converted, rate: mine.length ? Math.round((converted / mine.length) * 100) : 0, cpl: mine.length ? c.budget / mine.length : 0 }
  })
}

export function monthly(leads, n = 6) {
  const now = new Date(), out = []
  for (let i = n - 1; i >= 0; i--) { const d = new Date(now.getFullYear(), now.getMonth() - i, 1); out.push({ key: d.getFullYear() * 12 + d.getMonth(), month: d.toLocaleString('en-US', { month: 'short' }), Leads: 0, Converted: 0, Revenue: 0 }) }
  leads.forEach((l) => {
    if (!l.createdAt) return
    const d = new Date(l.createdAt + 'T00:00:00'), m = out.find((x) => x.key === d.getFullYear() * 12 + d.getMonth())
    if (m) { m.Leads++; if (l.status === 'Converted') { m.Converted++; m.Revenue += l.value || 0 } }
  })
  return out
}
export const ago = (d) => { const n = Math.round((Date.now() - new Date(d + 'T00:00:00')) / 864e5); return n <= 0 ? 'Today' : n === 1 ? 'Yesterday' : `${n} days ago` }
