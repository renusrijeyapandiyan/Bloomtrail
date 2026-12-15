// Offline sample data (used only when VITE_API_URL is empty): six months of boutique activity.
const day = (n) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10)
export const STATUSES = ['New', 'Contacted', 'Qualified', 'Converted', 'Lost']
export const SOURCES = ['Facebook', 'Instagram', 'Google', 'WhatsApp', 'Referral', 'Walk-in']
export const CHANNELS = ['Facebook Ads', 'Google Ads', 'Instagram', 'WhatsApp', 'Referral', 'Email', 'In-store']

const CAMP = [
  ['Diwali Festive Collection', 'Instagram', 35000, -170, -140, 'Instagram', 12], ['Wedding Season Lehenga Show', 'Facebook Ads', 42000, -135, -85, 'Facebook', 16],
  ['Pongal Special Offer', 'WhatsApp', 6000, -80, -60, 'WhatsApp', 8], ['Google Local Search - Sarees', 'Google Ads', 28000, -150, 45, 'Google', 18],
  ['Refer a Friend Rewards', 'Referral', 8000, -120, -10, 'Referral', 10], ['Summer Linen Launch', 'Instagram', 18000, -45, -5, 'Instagram', 12],
  ['Store Anniversary Week', 'In-store', 12000, -25, 15, 'Walk-in', 8], ['Back-to-School Kids Wear', 'Facebook Ads', 15000, -10, 35, 'Facebook', 8],
]
export const sampleCampaigns = CAMP.map((c, i) => ({ id: i + 1, name: c[0], channel: c[1], budget: c[2], start: day(c[3]), end: day(c[4]) }))

const ITEMS = [['Silk Saree', 8000, 32000], ['Bridal Lehenga', 25000, 85000], ['Kurti Set', 1500, 5500], ['Anarkali Suit', 4000, 12000], ['Linen Shirt', 1800, 4200], ['Kids Festive Wear', 1200, 4500], ['Denim Jacket', 2500, 5500], ['Handloom Dupatta', 900, 3200]]
const FIRST = ['Priya', 'Arjun', 'Meera', 'Karthik', 'Divya', 'Rahul', 'Nisha', 'Suresh', 'Kavya', 'Vikram', 'Anita', 'Rohan', 'Lakshmi', 'Aditya', 'Sneha', 'Manoj', 'Pooja', 'Harish', 'Deepa', 'Naveen', 'Swathi', 'Ganesh', 'Revathi', 'Imran', 'Fatima', 'Sarah', 'Daniel', 'Emma']
const LAST = ['Raman', 'Patel', 'Nair', 'Iyer', 'Krishnan', 'Sharma', 'Kumar', 'Menon', 'Rao', 'Joseph', 'Reddy', 'Subramanian', 'Khan', 'Pillai', 'Das']
const NOTES = {
  New: (i) => `Enquired about ${i} on first message. Asked for the price list.`, Contacted: (i) => `Sent photos of ${i}. Will decide after discussing at home.`,
  Qualified: (i) => `Needs ${i} for an upcoming function. Budget confirmed.`, Converted: (i) => `Purchased ${i}. Happy with the fit and may refer friends.`, Lost: () => 'Found a cheaper option elsewhere.',
}
let s = 42
const rnd = () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
const pick = (a) => a[Math.floor(rnd() * a.length)]
const statusFor = (age, r) => age < 6 ? (r < 0.6 ? 'New' : 'Contacted')
  : age < 25 ? (r < 0.2 ? 'Converted' : r < 0.3 ? 'Lost' : r < 0.55 ? 'Qualified' : r < 0.85 ? 'Contacted' : 'New')
  : r < 0.34 ? 'Converted' : r < 0.52 ? 'Lost' : r < 0.64 ? 'Qualified' : r < 0.8 ? 'Contacted' : 'New'

const made = []
CAMP.forEach((c, ci) => {
  const from = Math.max(c[3], -178), to = Math.min(c[4], 0)
  for (let n = 0; n < c[6]; n++) {
    const d = from + Math.floor(rnd() * (to - from + 1)), item = pick(ITEMS), name = `${pick(FIRST)} ${pick(LAST)}`
    const status = statusFor(-d, rnd()), open = ['New', 'Contacted', 'Qualified'].includes(status)
    made.push({ name, phone: `98${100 + Math.floor(rnd() * 900)} ${10000 + Math.floor(rnd() * 90000)}`, email: `${name.toLowerCase().replace(' ', '.')}${made.length + 1}@example.com`,
      source: rnd() < 0.8 ? c[5] : pick(SOURCES), campaignId: ci + 1, status, interest: item[0], value: Math.round((item[1] + rnd() * (item[2] - item[1])) / 100) * 100,
      notes: NOTES[status](item[0]), createdAt: day(d), followUp: open ? day(Math.floor(rnd() * 13) - 4) : null, _d: d })
  }
})
export const sampleLeads = made.sort((a, b) => b._d - a._d).map(({ _d, ...l }, i, arr) => ({ ...l, id: arr.length - i })) // newest first
