
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Phone,
  User,
  CarFront,
  ShieldCheck,
} from 'lucide-react'

type AuthPageProps = {
  mode: 'login' | 'register'
}

function AuthPage({ mode }: AuthPageProps) {
  const isLogin = mode === 'login'

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [accountType, setAccountType] = useState<'customer' | 'owner'>('customer')
  const [message, setMessage] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setMessage(
      isLogin
        ? 'Your login interface is ready. Authentication will be connected to the backend next.'
        : 'Your registration interface is ready. Account creation will be connected to the backend next.',
    )
  }

  return (
    <main className="min-h-screen bg-white lg:grid lg:grid-cols-2">
      <section className="relative hidden min-h-screen overflow-hidden bg-[#101114] lg:block">
        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1800&q=90"
          alt="Luxury sports car"
          className="absolute inset-0 h-full w-full object-cover opacity-65"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/20" />

        <div className="relative z-10 flex h-full min-h-screen flex-col justify-between p-12 text-white xl:p-16">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D6B46A] text-[#D6B46A]">
              <CarFront size={24} />
            </div>
            <span className="text-2xl font-bold tracking-[0.18em]">
              WEDRIVE
            </span>
          </Link>

          <div className="max-w-lg pb-12">
            <span className="mb-5 block text-xs font-semibold uppercase tracking-[0.3em] text-[#D6B46A]">
              Your journey. Your drive.
            </span>

            <h1 className="mb-6 text-5xl font-semibold leading-tight xl:text-6xl">
              {isLogin
                ? 'Every journey begins with a choice.'
                : 'Your next journey starts here.'}
            </h1>

            <p className="max-w-md text-base leading-8 text-white/75">
              {isLogin
                ? 'Welcome back. Access your account and get ready for the road ahead.'
                : 'Join WeDrive and discover a better way to find, book and enjoy your next vehicle.'}
            </p>

            <div className="mt-10 flex items-center gap-3 text-sm text-white/70">
              <ShieldCheck size={19} className="text-[#D6B46A]" />
              A smarter way to drive.
            </div>
          </div>

          <p className="text-xs tracking-wide text-white/50">
            © {new Date().getFullYear()} WeDrive. All rights reserved.
          </p>
        </div>
      </section>

      <section className="flex min-h-screen items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
        <div className="w-full max-w-md">
          <Link
            to="/"
            className="mb-12 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-black"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>

          <div className="mb-9">
            <div className="mb-5 flex items-center gap-2 lg:hidden">
              <CarFront size={27} className="text-[#B28D45]" />
              <span className="text-xl font-bold tracking-[0.16em]">
                WEDRIVE
              </span>
            </div>

            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#B28D45]">
              {isLogin ? 'Welcome back' : 'Get started'}
            </p>

            <h2 className="text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl">
              {isLogin ? 'Sign in to WeDrive' : 'Create your account'}
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              {isLogin
                ? 'Enter your details to access your WeDrive account.'
                : 'Create an account to start your journey with WeDrive.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <>
                <div>
                  <label htmlFor="fullName" className="mb-2 block text-sm font-medium text-gray-700">
                    Full name
                  </label>

                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      placeholder="Your full name"
                      required
                      autoComplete="name"
                      className="w-full rounded-lg border border-gray-200 bg-white py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[#B28D45] focus:ring-2 focus:ring-[#D6B46A]/20"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm font-medium text-gray-700">
                    Phone number
                  </label>

                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+254 7XX XXX XXX"
                      required
                      autoComplete="tel"
                      className="w-full rounded-lg border border-gray-200 bg-white py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[#B28D45] focus:ring-2 focus:ring-[#D6B46A]/20"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700">
                Email address
              </label>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="name@example.com"
                  required
                  autoComplete="email"
                  className="w-full rounded-lg border border-gray-200 bg-white py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[#B28D45] focus:ring-2 focus:ring-[#D6B46A]/20"
                />
              </div>
            </div>

            {!isLogin && (
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Account type
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setAccountType('customer')}
                    className={`rounded-lg border px-4 py-3 text-sm font-medium transition ${
                      accountType === 'customer'
                        ? 'border-[#B28D45] bg-[#D6B46A]/10 text-[#8B692E]'
                        : 'border-gray-200 text-gray-600 hover:border-gray-400'
                    }`}
                  >
                    Customer
                  </button>

                  <button
                    type="button"
                    onClick={() => setAccountType('owner')}
                    className={`rounded-lg border px-4 py-3 text-sm font-medium transition ${
                      accountType === 'owner'
                        ? 'border-[#B28D45] bg-[#D6B46A]/10 text-[#8B692E]'
                        : 'border-gray-200 text-gray-600 hover:border-gray-400'
                    }`}
                  >
                    Vehicle owner
                  </button>
                </div>
              </div>
            )}

            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-medium text-gray-700">
                Password
              </label>

              <div className="relative">
                <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  required
                  minLength={8}
                  autoComplete={isLogin ? 'current-password' : 'new-password'}
                  className="w-full rounded-lg border border-gray-200 bg-white py-3.5 pl-12 pr-12 text-sm outline-none transition focus:border-[#B28D45] focus:ring-2 focus:ring-[#D6B46A]/20"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {!isLogin && (
              <div>
                <label htmlFor="confirmPassword" className="mb-2 block text-sm font-medium text-gray-700">
                  Confirm password
                </label>

                <div className="relative">
                  <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />

                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Confirm your password"
                    required
                    minLength={8}
                    autoComplete="new-password"
                    className="w-full rounded-lg border border-gray-200 bg-white py-3.5 pl-12 pr-12 text-sm outline-none transition focus:border-[#B28D45] focus:ring-2 focus:ring-[#D6B46A]/20"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            )}

            {isLogin && (
              <div className="flex items-center justify-between gap-3 text-sm">
                <label className="flex items-center gap-2 text-gray-600">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    className="h-4 w-4 accent-[#B28D45]"
                  />
                  Remember me
                </label>

                <button
                  type="button"
                  onClick={() => setMessage('Password recovery will be available when authentication is connected.')}
                  className="font-medium text-[#9A773A] hover:text-black"
                >
                  Forgot password?
                </button>
              </div>
            )}

            <input type="hidden" name="accountType" value={accountType} />

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#101114] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#292A2E]"
            >
              {isLogin ? 'Sign in' : 'Create account'}
              <ArrowRight size={17} />
            </button>

            {message && (
              <p role="status" className="rounded-lg bg-[#D6B46A]/10 p-3 text-sm leading-6 text-[#765B2D]">
                {message}
              </p>
            )}
          </form>

          <p className="mt-8 text-center text-sm text-gray-500">
            {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
            <Link
              to={isLogin ? '/register' : '/login'}
              className="font-semibold text-[#9A773A] hover:text-black"
            >
              {isLogin ? 'Create account' : 'Sign in'}
            </Link>
          </p>

          <p className="mt-10 text-center text-xs text-gray-400">
            By continuing, you agree to WeDrive's Terms of Service and Privacy Policy.
          </p>
        </div>
      </section>
    </main>
  )
}

export default AuthPage
