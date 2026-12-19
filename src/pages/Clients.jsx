import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Mail, Pencil, Phone, Plus, Search, Trash2, Users } from 'lucide-react'
import { clientService } from '../services/clientService'
import { useToast } from '../context/ToastContext'
import Avatar from '../components/ui/Avatar'
import Badge from '../components/ui/Badge'
import Modal from '../components/ui/Modal'
import ClientForm from '../components/ClientForm'
export default function Clients() {
  const toast = useToast(); const [params] = useSearchParams()
  const [clients, setClients] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState('')
  const [q, setQ] = useState(params.get('q') || ''); const [status, setStatus] = useState('All')
  const [editing, setEditing] = useState(null); const [deleting, setDeleting] = useState(null)
  const load = useCallback(async () => { setLoading(true); setError(''); try { setClients(await clientService.list()) } catch { setError('Clients could not be loaded. Try again.') } finally { setLoading(false) } }, [])
  useEffect(() => { load() }, [load])
  useEffect(() => { setQ(params.get('q') || '') }, [params])
  const shown = useMemo(() => clients.filter(c => (status === 'All' || c.status === status) && `${c.fullName} ${c.company} ${c.email} ${c.country}`.toLowerCase().includes(q.toLowerCase())), [clients, q, status])
  const save = async d => { try { if (editing.id) { await clientService.update(editing.id, d); toast('Client updated.') } else { await clientService.create(d); toast('Client added.') } setEditing(null); load() } catch { toast('Client could not be saved.', 'error') } }
  const remove = async () => { try { await clientService.remove(deleting.id); toast('Client deleted.'); setDeleting(null); load() } catch { toast('Client could not be deleted.', 'error') } }
  return (<div className="space-y-4">
    <div className="flex flex-wrap items-end justify-between gap-3"><div><h1 className="text-3xl font-bold">Clients</h1><p className="text-sm text-neutral-500">Manage the companies and people you ship for.</p></div>
      <button className="btn-primary" onClick={() => setEditing({})}><Plus size={15} />Add new client</button></div>
    <div className="flex flex-wrap gap-2"><div className="card flex flex-1 items-center gap-2 !rounded-full !p-0 !px-4 sm:max-w-sm"><Search size={15} /><input aria-label="Search clients" value={q} onChange={e => setQ(e.target.value)} placeholder="Search clients" className="w-full bg-transparent py-2.5 text-sm outline-none" /></div>
      {['All', 'Active', 'Pending', 'Inactive'].map(s => <button key={s} onClick={() => setStatus(s)} className={status === s ? 'btn-primary' : 'btn-ghost'}>{s}</button>)}</div>
    {loading ? <p className="card text-sm text-neutral-500">Loading clients…</p>
      : error ? <div className="card text-sm"><p className="text-red-500">{error}</p><button className="btn-ghost mt-2" onClick={load}>Retry</button></div>
      : shown.length === 0 ? <div className="card flex flex-col items-center py-14"><Users className="mb-2 text-brand" /><p className="text-sm text-neutral-500">No clients match. Clear the filters or add a new client.</p></div>
      : <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{shown.map(c => (<article key={c.id} className="card space-y-3">
        <div className="flex items-center gap-3"><Avatar name={c.fullName} src={c.avatar} /><div className="min-w-0 flex-1"><p className="truncate font-bold">{c.fullName}</p><p className="truncate text-xs text-neutral-500">{c.company}</p></div><Badge status={c.status} /></div>
        <dl className="space-y-1 text-sm text-neutral-600 dark:text-neutral-300"><div className="flex gap-2"><Mail size={14} className="mt-0.5 shrink-0" /><span className="truncate">{c.email}</span></div><div className="flex gap-2"><Phone size={14} className="mt-0.5 shrink-0" />{c.phone}</div><p>{c.country} · {c.shipments} shipments · since {c.registeredAt}</p></dl>
        <div className="flex flex-wrap gap-2"><Link to={`/clients/${c.id}`} className="btn-primary">View profile</Link><a href={`mailto:${c.email}`} className="btn-ghost">Contact</a>
          <button aria-label={`Edit ${c.fullName}`} className="btn-ghost !px-3" onClick={() => setEditing(c)}><Pencil size={14} /></button><button aria-label={`Delete ${c.fullName}`} className="btn-ghost !px-3 text-red-500" onClick={() => setDeleting(c)}><Trash2 size={14} /></button></div></article>))}</div>}
    <Modal open={!!editing} title={editing?.id ? 'Edit client' : 'Add new client'} onClose={() => setEditing(null)}>{editing && <ClientForm initial={editing.id ? editing : undefined} onSubmit={save} onCancel={() => setEditing(null)} />}</Modal>
    <Modal open={!!deleting} title="Delete client?" onClose={() => setDeleting(null)}><p className="mb-4 text-sm">{deleting?.fullName} will be removed from your client list.</p><div className="flex justify-end gap-2"><button className="btn-ghost" onClick={() => setDeleting(null)}>Cancel</button><button className="btn-danger" onClick={remove}>Delete client</button></div></Modal>
  </div>)
}
