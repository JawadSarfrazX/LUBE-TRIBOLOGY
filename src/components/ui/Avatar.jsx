export default function Avatar({ name, src, size = 48 }) {
  const initials = name.split(' ').map(w => w[0]).slice(0, 2).join('')
  return src ? <img src={src} alt={name} style={{ width: size, height: size }} className="rounded-full object-cover" />
    : <div style={{ width: size, height: size }} className="flex items-center justify-center rounded-full bg-brand-soft text-sm font-bold text-brand dark:bg-brand/20">{initials}</div>
}
