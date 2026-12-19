import { Construction } from 'lucide-react'
export default function Placeholder({ title, text }) {
  return (<div><h1 className="mb-4 text-3xl font-bold">{title}</h1><div className="card flex flex-col items-center py-16 text-center"><Construction className="mb-3 text-brand" /><p className="max-w-sm text-sm text-neutral-500">{text}</p></div></div>)
}
