import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import Avatar from './ui/Avatar'
const schema = z.object({ fullName: z.string().min(2, 'Enter the full name.'), company: z.string().min(2, 'Enter the company name.'), email: z.string().email('Enter a valid email address.'), phone: z.string().min(6, 'Enter a phone number.'), country: z.string().min(2, 'Enter a country.'), notes: z.string().optional() })
export default function ClientForm({ initial, onSubmit, onCancel }) {
  const [avatar, setAvatar] = useState(initial?.avatar || '')
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema), defaultValues: { fullName: '', company: '', email: '', phone: '', country: '', notes: '', ...initial } })
  const pick = e => { const f = e.target.files?.[0]; if (!f) return; if (f.size > 1_000_000) return alert('Choose an image under 1 MB.'); const r = new FileReader(); r.onload = () => setAvatar(r.result); r.readAsDataURL(f) }
  const F = ({ name, label, type = 'text' }) => <div><label className="label" htmlFor={name}>{label}</label><input id={name} type={type} className="input" {...register(name)} />{errors[name] && <p className="err">{errors[name].message}</p>}</div>
  return (<form onSubmit={handleSubmit(d => onSubmit({ ...d, avatar }))} noValidate className="space-y-3">
    <div className="flex items-center gap-3"><Avatar name={watch('fullName') || 'New Client'} src={avatar} size={56} /><label className="btn-ghost cursor-pointer">Upload picture<input type="file" accept="image/*" onChange={pick} className="sr-only" /></label></div>
    <F name="fullName" label="Full name" /><F name="company" label="Company name" /><F name="email" label="Email address" type="email" /><F name="phone" label="Phone number" /><F name="country" label="Country" />
    <div><label className="label" htmlFor="notes">Additional notes</label><textarea id="notes" rows={3} className="input" {...register('notes')} /></div>
    <div className="flex justify-end gap-2"><button type="button" className="btn-ghost" onClick={onCancel}>Cancel</button><button className="btn-primary" disabled={isSubmitting}>Save client</button></div></form>)
}
