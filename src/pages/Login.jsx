import { useCallback, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Eye, EyeOff, Loader2, Package } from 'lucide-react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
  remember: z.boolean().optional(),
})

const FALLBACK_ERROR = 'Sign in failed. Please try again.'

function FieldError({ id, message }) {
  if (!message) return null
  return <p id={id} className="err">{message}</p>
}

function EmailField({ registration, error }) {
  return (
    <div>
      <label className="label" htmlFor="email">Email address</label>
      <input
        id="email"
        type="email"
        autoComplete="email"
        className="input"
        aria-invalid={!!error}
        aria-describedby={error ? 'email-error' : undefined}
        {...registration}
      />
      <FieldError id="email-error" message={error} />
    </div>
  )
}

function PasswordField({ registration, error }) {
  const [visible, setVisible] = useState(false)
  const toggle = useCallback(() => setVisible(v => !v), [])

  return (
    <div>
      <label className="label" htmlFor="password">Password</label>
      <div className="relative">
        <input
          id="password"
          type={visible ? 'text' : 'password'}
          autoComplete="current-password"
          className="input pr-10"
          aria-invalid={!!error}
          aria-describedby={error ? 'password-error' : undefined}
          {...registration}
        />
        <button
          type="button"
          onClick={toggle}
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          className="absolute right-3 top-2.5 text-neutral-500"
        >
          {visible ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
        </button>
      </div>
      <FieldError id="password-error" message={error} />
    </div>
  )
}

export default function Login() {
  const { user, signIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [error, setError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(loginSchema) })

  const onSubmit = useCallback(
    async values => {
      setError('')
      try {
        await signIn(values)
        navigate(location.state?.from?.pathname || '/', { replace: true })
      } catch (e) {
        setError(e?.message || FALLBACK_ERROR)
      }
    },
    [signIn, navigate, location.state]
  )

  if (user) return <Navigate to="/" replace />

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        aria-busy={isSubmitting}
        className="card w-full max-w-sm space-y-4 !p-8"
      >
        <div className="flex items-center gap-2 text-xl font-extrabold">
          <Package className="text-brand" aria-hidden="true" />
          Loadline
        </div>

        <div>
          <h1 className="text-2xl font-bold">Sign in</h1>
          <p className="text-sm text-neutral-500">Lube-Tribology.</p>
        </div>

        {error && (
          <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-600 dark:bg-red-500/10">
            {error}
          </p>
        )}

        <EmailField registration={register('email')} error={errors.email?.message} />
        <PasswordField registration={register('password')} error={errors.password?.message} />

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="accent-brand" {...register('remember')} />
            Remember me
          </label>
          <a href="#" onClick={e => e.preventDefault()} className="font-semibold text-brand">
            Forgot password?
          </a>
        </div>

        <button className="btn-primary w-full" disabled={isSubmitting}>
          {isSubmitting && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}
          Sign in
        </button>

        <p className="text-center text-xs text-neutral-500">
          Demo login: admin@loadline.test / Password123 (mock service)
        </p>
      </form>
    </div>
  )
}