import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { clientService } from '../services/clientService'
import { activities } from '../data/clients'
import Avatar from '../components/ui/Avatar'
import Badge from '../components/ui/Badge'
export default function ClientProfile() {
  const { id } = useParams(); const [c, setC] = useState(undefined)
  useEffect(() => { clientService.get(id).then(setC).catch(() => setC(null)) }, [id])
  if (c === undefined) return <p className="card text-sm text-neutral-500">Loading client…</p>
  if (c === null) return <div className="card"><p className="mb-2 text-sm">This client no longer exists.</p><Link to="/clients" className="btn-primary">Back to clients</Link></div>
  const history = Array.from({ length: Math.min(c.shipments, 4) }, (_, i) => ({ id: `SH-${2041 - i}`, route: `${c.country} → Rotterdam`, status: i === 0 ? 'Pending' : 'Active' }))
  return (<div className="space-y-4"><Link to="/clients" className="inline-flex items-center gap-1 text-sm font-semibold text-brand"><ArrowLeft size={14} />Clients</Link>
    <div className="card flex flex-wrap items-center gap-4"><Avatar name={c.fullName} src={c.avatar} size={72} /><div className="flex-1"><h1 className="text-2xl font-bold">{c.fullName}</h1><p className="text-sm text-neutral-500">{c.company}</p></div><Badge status={c.status} /><div className="text-right"><p className="text-3xl font-extrabold">{c.shipments}</p><p className="text-xs text-neutral-500">Total shipments</p></div></div>
    <div className="grid gap-4 lg:grid-cols-3">
      <section className="card space-y-2 text-sm"><h2 className="text-lg font-bold">Contact and company</h2><p>{c.email}</p><p>{c.phone}</p><p>{c.country}</p><p>Registered {c.registeredAt}</p><p className="text-neutral-500">{c.notes || 'No notes yet.'}</p></section>
      <section className="card lg:col-span-1"><h2 className="mb-2 text-lg font-bold">Shipment history</h2>{history.length === 0 ? <p className="text-sm text-neutral-500">No shipments yet.</p> : <ul className="space-y-2 text-sm">{history.map(h => <li key={h.id} className="flex justify-between"><span>{h.id} · {h.route}</span><Badge status={h.status} /></li>)}</ul>}<p className="mt-2 text-xs text-neutral-400">Sample history</p></section>
      <section className="card"><h2 className="mb-2 text-lg font-bold">Recent activity</h2><ul className="space-y-2 text-sm">{activities.map(a => <li key={a}>{a}</li>)}</ul><p className="mt-2 text-xs text-neutral-400">Sample activity</p></section></div></div>)
}
