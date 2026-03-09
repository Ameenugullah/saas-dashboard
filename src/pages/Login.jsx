import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, EyeOff, Zap, ArrowRight, Check } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

const features = [
  'Real-time analytics & reporting',
  'Advanced user management',
  'Secure payment processing',
  'Customizable dashboards',
]

export default function Login() {
  const { login } = useAuth()
  const { isDark, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.email.trim())          e.email    = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.password)              e.password = 'Password is required'
    else if (form.password.length < 6) e.password = 'Password must be at least 6 characters'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 900))
    await login(form.email, form.password)
    navigate('/dashboard')
  }

  const handleDemo = async () => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 600))
    await login('alex@aminci.io', 'demo123')
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen flex bg-surface-50 dark:bg-surface-950">
      {/* Left panel — brand */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        className="hidden lg:flex w-1/2 relative bg-surface-900 dark:bg-surface-950 overflow-hidden flex-col justify-between p-12"
      >
        {/* Background gradient */}
        <div className="absolute inset-0 bg-mesh-dark" />
        <div className="absolute inset-0 bg-noise" />
        {/* Decorative circles */}
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-brand-600/15 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-accent-600/10 blur-3xl" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center shadow-glow">
            <Zap size={18} className="text-white" />
          </div>
          <span className="font-display font-bold text-xl text-white tracking-tight">Aminci</span>
        </div>

        {/* Main copy */}
        <div className="relative z-10 space-y-6">
          <div>
            <h1 className="font-display text-4xl font-bold text-white leading-tight mb-3">
              The dashboard<br />
              <span className="text-gradient">built for scale.</span>
            </h1>
            <p className="text-surface-400 text-lg leading-relaxed">
              Enterprise-grade SaaS management with real-time analytics and team collaboration built in.
            </p>
          </div>
          <div className="space-y-2.5">
            {features.map((f, i) => (
              <motion.div
                key={f}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="flex items-center gap-2.5"
              >
                <div className="w-5 h-5 rounded-full bg-brand-500/20 flex items-center justify-center flex-shrink-0">
                  <Check size={10} className="text-brand-400" />
                </div>
                <span className="text-surface-400 text-sm">{f}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quote */}
        <div className="relative z-10">
          <p className="text-surface-400 text-sm italic">"Aminci transformed how our team monitors KPIs."</p>
          <p className="text-surface-500 text-xs mt-1">— Sarah K., Head of Operations at Orbit Labs</p>
        </div>
      </motion.div>

      {/* Right panel — form */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        className="flex-1 flex flex-col items-center justify-center p-6 md:p-12"
      >
        {/* Theme toggle top right */}
        <button
          onClick={toggleTheme}
          className="absolute top-5 right-5 p-2 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-500 transition-colors"
        >
          {isDark ? '☀️' : '🌙'}
        </button>

        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center">
              <Zap size={15} className="text-white" />
            </div>
            <span className="font-display font-bold text-lg text-surface-900 dark:text-white">Aminci</span>
          </div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <h2 className="font-display text-2xl font-bold text-surface-900 dark:text-white mb-1">Welcome back</h2>
            <p className="text-sm text-surface-500 dark:text-surface-400 mb-7">Sign in to your account to continue</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1.5">Email Address</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => { setForm(p => ({...p, email: e.target.value})); setErrors(p => ({...p, email: ''})) }}
                  placeholder="you@company.com"
                  className={`input-base ${errors.email ? 'border-danger-400 focus:ring-danger-500/30 focus:border-danger-400' : ''}`}
                />
                {errors.email && <p className="text-xs text-danger-500 mt-1">{errors.email}</p>}
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300">Password</label>
                  <a href="#" className="text-xs text-brand-600 dark:text-brand-400 hover:underline">Forgot password?</a>
                </div>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={form.password}
                    onChange={e => { setForm(p => ({...p, password: e.target.value})); setErrors(p => ({...p, password: ''})) }}
                    placeholder="••••••••"
                    className={`input-base pr-10 ${errors.password ? 'border-danger-400 focus:ring-danger-500/30 focus:border-danger-400' : ''}`}
                  />
                  <button type="button" onClick={() => setShowPass(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600">
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && <p className="text-xs text-danger-500 mt-1">{errors.password}</p>}
              </div>

              <button type="submit" disabled={loading} className="btn-primary w-full mt-2">
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Signing in...
                  </span>
                ) : (
                  <>Sign In <ArrowRight size={16} /></>
                )}
              </button>
            </form>

            <div className="flex items-center gap-3 my-4">
              <div className="flex-1 h-px bg-surface-200 dark:bg-surface-700" />
              <span className="text-xs text-surface-400">or</span>
              <div className="flex-1 h-px bg-surface-200 dark:bg-surface-700" />
            </div>

            <button
              onClick={handleDemo}
              disabled={loading}
              className="btn-secondary w-full"
            >
              <Zap size={15} className="text-brand-500" /> Try Demo Account
            </button>

            <p className="text-center text-sm text-surface-500 dark:text-surface-400 mt-5">
              Don't have an account?{' '}
              <Link to="/register" className="text-brand-600 dark:text-brand-400 font-medium hover:underline">
                Create one free
              </Link>
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
