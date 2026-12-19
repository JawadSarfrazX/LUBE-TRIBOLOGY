import { useEffect, useRef, useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  Bell,
  LogOut,
  Menu,
  Moon,
  Package,
  Plus,
  Search,
  Sun,
  User,
  X,
} from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import Avatar from '../components/ui/Avatar'

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/tracking', label: 'Tracking' },
  { to: '/load-planning', label: 'Load Planning' },
  { to: '/load-distribution', label: 'Load Distribution' },
  { to: '/clients', label: 'Clients' },
  { to: '/settings', label: 'Settings' },
]

export default function AppLayout() {
  const { dark, toggle } = useTheme()
  const { user, signOut } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()

  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [query, setQuery] = useState('')

  const profileRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false)
      }
    }
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setProfileOpen(false)
        setMobileOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    navigate(`/clients?q=${encodeURIComponent(query.trim())}`)
    setMobileOpen(false)
  }

  const navLinkClass = ({ isActive }) =>
    [
      'whitespace-nowrap rounded-full px-2.5 py-1 text-[13px] font-semibold transition-all duration-150 xl:px-3 xl:text-sm',
      isActive
        ? 'bg-brand text-white shadow-sm'
        : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-ink-line dark:hover:text-white',
    ].join(' ')

  return (
    <div className="min-h-screen p-3 sm:p-5">
      <header className="card sticky top-3 z-30 mx-auto mb-5 flex max-w-[1400px] items-center gap-1.5 !rounded-full border border-neutral-200/70 bg-white/90 !px-3 !py-1.5 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-ink-card/90 sm:top-4 sm:gap-2">
        {/* Brand */}
        <NavLink
          to="/"
          className="flex shrink-0 items-center gap-2 rounded-full pr-0.5 font-extrabold tracking-tight transition-opacity hover:opacity-90"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand/10 text-brand">
            <Package size={16} strokeWidth={2.25} />
          </span>
          <span className="hidden text-[15px] sm:inline">Loadline</span>
        </NavLink>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="ml-1 hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} className={navLinkClass}>
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Search */}
        <form
          onSubmit={handleSearch}
          className="ml-auto hidden items-center gap-1.5 rounded-full border border-transparent bg-neutral-100 px-2.5 py-1 transition-all focus-within:border-brand/40 focus-within:bg-white focus-within:ring-2 focus-within:ring-brand/15 dark:bg-ink-line dark:focus-within:bg-ink-card md:flex"
        >
          <Search size={14} className="shrink-0 text-neutral-400" />
          <input
            aria-label="Search clients"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search clients..."
            className="w-28 bg-transparent text-[13px] text-neutral-800 placeholder:text-neutral-400 outline-none dark:text-neutral-100 xl:w-36"
          />
        </form>

        {/* Utility Actions */}
        <div className="flex items-center gap-0.5 max-md:ml-auto">
          <button
            type="button"
            aria-label="Toggle theme"
            onClick={toggle}
            className="btn-ghost !h-8 !w-8 !rounded-full !p-0"
          >
            {dark ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <button
            type="button"
            aria-label="Notifications"
            onClick={() => toast('You have no new notifications.')}
            className="btn-ghost !h-8 !w-8 !rounded-full !p-0"
          >
            <Bell size={15} />
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="btn-ghost !h-8 !w-8 !rounded-full !p-0 lg:hidden"
          >
            {mobileOpen ? <X size={15} /> : <Menu size={15} />}
          </button>
        </div>

        {/* Profile Dropdown */}
        <div ref={profileRef} className="relative shrink-0">
          <button
            type="button"
            aria-label="Profile menu"
            aria-expanded={profileOpen}
            aria-haspopup="menu"
            onClick={() => setProfileOpen((prev) => !prev)}
            className="flex rounded-full ring-2 ring-transparent transition hover:ring-brand/30 focus:outline-none focus-visible:ring-brand"
          >
            <Avatar name={user.name} size={30} />
          </button>

          {profileOpen && (
            <div
              role="menu"
              className="absolute right-0 top-11 z-40 w-56 rounded-2xl border border-neutral-200/80 bg-white p-1.5 shadow-xl dark:border-white/10 dark:bg-ink-card"
            >
              <div className="border-b border-neutral-100 px-3 py-2.5 dark:border-white/10">
                <p className="truncate text-sm font-semibold text-neutral-900 dark:text-white">
                  {user.name}
                </p>
                <p className="truncate text-xs text-neutral-500 dark:text-neutral-400">
                  {user.email}
                </p>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setProfileOpen(false)
                    navigate('/profile')
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-neutral-700 transition hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-ink-line"
                >
                  <User size={15} className="text-neutral-400" />
                  Profile
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setProfileOpen(false)
                    signOut()
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30"
                >
                  <LogOut size={15} />
                  Sign out
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Primary CTA */}
        <button
          type="button"
          onClick={() => navigate('/shipments')}
          className="btn-primary hidden shrink-0 whitespace-nowrap !rounded-full !px-3 !py-1.5 text-[13px] sm:inline-flex xl:text-sm"
        >
          <Plus size={10} />
          Create shipment
        </button>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="absolute left-0 right-0 top-full z-40 mt-2.5 rounded-3xl border border-neutral-200/80 bg-white p-3 shadow-xl dark:border-white/10 dark:bg-ink-card lg:hidden">
            <form
              onSubmit={handleSearch}
              className="mb-3 flex items-center gap-2 rounded-full bg-neutral-100 px-3.5 py-2 dark:bg-ink-line md:hidden"
            >
              <Search size={15} className="shrink-0 text-neutral-400" />
              <input
                aria-label="Search clients"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search clients..."
                className="w-full bg-transparent text-sm outline-none"
              />
            </form>

            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {NAV_ITEMS.map(({ to, label, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  onClick={() => setMobileOpen(false)}
                  className={navLinkClass}
                >
                  {label}
                </NavLink>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                navigate('/shipments')
              }}
              className="btn-primary mt-3 w-full justify-center !rounded-full sm:hidden"
            >
              <Plus size={10} />
              Create shipment
            </button>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-[1400px]">
        <Outlet />
      </main>
    </div>
  )
}