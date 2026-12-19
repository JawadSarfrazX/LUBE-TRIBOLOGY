import { Area, AreaChart, Bar, BarChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { ArrowUpRight, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { destinations, kpis, loadPlan, performance, revenue, vehicle } from '../data/dashboard'
import Badge from '../components/ui/Badge'
const Bar1 = ({ pct }) => <div className="h-2 overflow-hidden rounded-full bg-neutral-100 dark:bg-ink-line"><div className="h-full rounded-full bg-brand" style={{ width: pct + '%' }} /></div>
const Stat = ({ label, value }) => <div className="rounded-2xl bg-neutral-50 p-3 dark:bg-ink"><p className="text-xs text-neutral-500">{label}</p><p className="text-xl font-extrabold">{value}</p></div>
export default function Dashboard() {
  return (<div className="space-y-4">
    <div><p className="text-sm text-neutral-500">Your shipping overview</p><h1 className="text-3xl font-bold">Shipping Overview</h1></div>
    <div className="grid gap-4 lg:grid-cols-12">
      <section className="card lg:col-span-5"><p className="text-xs text-neutral-500">Shipment routine</p><h2 className="text-xl font-bold">Delivery Breakdown</h2>
        <div className="my-3 grid grid-cols-3 gap-2"><Stat label="Delivered" value={kpis.delivered.toLocaleString()} /><Stat label="Pending" value={kpis.pending} /><Stat label="Delayed" value={kpis.delayed} /></div>
        <div className="h-40"><ResponsiveContainer><AreaChart data={performance}><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#F26B1D" stopOpacity=".35" /><stop offset="100%" stopColor="#F26B1D" stopOpacity="0" /></linearGradient></defs>
          <XAxis dataKey="m" tickLine={false} axisLine={false} fontSize={11} /><Tooltip /><Area dataKey="v" name="Deliveries" stroke="#F26B1D" strokeWidth={3} fill="url(#g)" /></AreaChart></ResponsiveContainer></div></section>
      <section className="card lg:col-span-3"><p className="text-xs text-neutral-500">Top destinations</p><h2 className="mb-3 text-xl font-bold">Going to Countries</h2>
        <div className="mb-4 grid grid-cols-2 gap-2"><Stat label="Total shipments" value={(kpis.totalShipments / 1000).toFixed(1) + 'K'} /><Stat label="Total distance" value={kpis.totalDistance} /></div>
        <ul className="space-y-3">{destinations.map(d => <li key={d.country}><div className="mb-1 flex justify-between text-sm font-semibold"><span>{d.flag} {d.country}</span><span>{d.pct}%</span></div><Bar1 pct={d.pct} /></li>)}</ul></section>
      <section className="card lg:col-span-4"><h2 className="mb-3 text-xl font-bold">Load and planning</h2>
        <ul className="space-y-3">{loadPlan.map(l => <li key={l.id} className="rounded-2xl bg-neutral-50 p-3 dark:bg-ink"><div className="flex items-center justify-between"><div><p className="text-sm font-bold">{l.name}</p><p className="text-xs text-neutral-500">{l.route}</p></div><Badge status={l.status} /></div><div className="mt-2"><Bar1 pct={l.load} /></div></li>)}</ul>
        <Link to="/load-planning" className="btn-ghost mt-3 w-full">Open load planning</Link></section>
    </div>
    <div className="grid gap-4 lg:grid-cols-12">
      <section className="card lg:col-span-8"><p className="text-xs text-neutral-500">Truck management</p><h2 className="mb-4 text-xl font-bold">Real-time Vehicle Tracking</h2>
        <div className="grid gap-4 md:grid-cols-5">
          <div className="relative flex min-h-48 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-200 via-brand to-orange-700 md:col-span-2"><Truck size={72} className="text-white/90" /><span className="absolute left-3 top-3 rounded-full bg-red-600 px-2 py-0.5 text-xs font-bold text-white">LIVE</span><span className="absolute bottom-3 left-3 text-sm font-bold text-white">{vehicle.id}</span></div>
          <div className="space-y-3 md:col-span-3">
            <div className="flex items-center justify-between"><div><p className="font-bold">{vehicle.driver}</p><p className="text-xs text-neutral-500">Driver</p></div><Badge status="Loading" /></div>
            <div className="grid grid-cols-3 gap-2"><Stat label="Speed km/h" value={vehicle.speed} /><Stat label="ETA" value={vehicle.eta} /><Stat label="Capacity" value={vehicle.capacity} /></div>
            <div><div className="mb-1 flex justify-between text-xs"><span>{vehicle.status}</span><span>{vehicle.progress}%</span></div><Bar1 pct={vehicle.progress} /></div>
            <div className="flex items-end gap-2">{vehicle.parts.map((p, i) => <div key={i} className="flex-1 text-center"><div className="mx-auto w-full rounded-lg bg-brand" style={{ height: p * 0.6 }} /><p className="mt-1 text-[11px]">{p}%</p></div>)}</div></div></div></section>
      <section className="card lg:col-span-4"><div className="flex items-start justify-between"><div><p className="text-xs text-neutral-500">Total breakdown</p><h2 className="text-xl font-bold">Total Revenue</h2></div><Link aria-label="Revenue details" to="/shipments" className="btn-primary !p-2"><ArrowUpRight size={16} /></Link></div>
        <p className="my-3 rounded-full bg-neutral-100 px-4 py-2 text-center text-lg font-extrabold dark:bg-ink">{revenue.total}</p>
        <p className="text-4xl font-extrabold">+{revenue.growth}<span className="text-lg">%</span></p><p className="text-xs text-neutral-500">Commission {revenue.commission}</p>
        <div className="mt-2 h-24"><ResponsiveContainer><BarChart data={revenue.bars.map((v, i) => ({ i, v }))}><Bar dataKey="v" fill="#F26B1D" radius={6} /></BarChart></ResponsiveContainer></div></section>
    </div></div>)
}
