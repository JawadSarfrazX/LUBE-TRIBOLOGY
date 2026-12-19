import { seedClients } from '../data/clients'
// Reusable CRUD over localStorage. Swap internals for Firestore/Supabase; signatures stay the same.
const KEY = 'clients'
const wait = (ms = 250) => new Promise(r => setTimeout(r, ms))
const read = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); if (v) return v } catch {} localStorage.setItem(KEY, JSON.stringify(seedClients)); return seedClients }
const write = v => localStorage.setItem(KEY, JSON.stringify(v))
export const clientService = {
  async list() { await wait(); return read() },
  async get(id) { await wait(100); return read().find(c => c.id === id) || null },
  async create(data) { await wait(); const c = { ...data, id: 'c' + Date.now(), status: 'Pending', shipments: 0, registeredAt: new Date().toISOString().slice(0, 10) }; write([c, ...read()]); return c },
  async update(id, data) { await wait(); write(read().map(c => c.id === id ? { ...c, ...data } : c)); return this.get(id) },
  async remove(id) { await wait(); write(read().filter(c => c.id !== id)) }
}
