import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Zap, ArrowRight, Check } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

const PLANS = [
  { id: 'free',       label: 'Free',       price: '$0/mo',   desc: 'Perfect for solo users' },
  { id: 'pro',        label: 'Pro',        price: '$99/mo',  desc: 'Best for growing teams' },
  { id: 'enterprise', label: 'Enterprise', price: '$299/mo', desc: 'For large organizations' },
]

export default function Register() {
  const { register } = useAuth()
  const { isDark, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', plan: 'free' })
  const [errors, setErrors] = useState({})
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim())          e.name    = 'Full name is required'
    if (!form.email.trim())         e.email   = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.password)             e.password = 'Password is required'
    else if (form.password.length < 8) e.password = 'At least 8 characters required'
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match'
    return e
  }

  const handleSubmit = async (ev) => {
    ev.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 900))
    await register(form.name, form.email, form.password)
    navigate('/dashboard')
  }

  const F = ({ label, error, children }) => (
    <div>
      <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1.5">{label}</label>
      {children}
      {error && <p className="text-xs text-danger-500 mt-1">{error}</p>}
    </div>
  )

  return (
    <div className="min-h-screen flex bg-surface-50 dark:bg-surface-950">
      {/* Left panel */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="hidden lg:flex w-5/12 relative bg-surface-900 dark:bg-surface-950 overflow-hidden flex-col justify-between p-12"
      >
        <div className="absolute inset-0 bg-mesh-dark" />
        <div className="absolute inset-0 bg-noise" />
        <div className="absolute -top-40 -left-20 w-80 h-80 rounded-full bg-accent-600/15 blur-3xl" />
        <div className="absolute -bottom-40 -right-20 w-80 h-80 rounded-full bg-brand-600/10 blur-3xl" />

        <div className="relative z-10 flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center shadow-glow">
            <Zap size={18} className="text-white" />
          </div>
          <span className="font-display font-bold text-xl text-white tracking-tight">Aminci</span>
        </div>

        <div className="relative z-10 space-y-4">
          <h1 className="font-display text-3xl font-bold text-white leading-tight">
            Start your journey<br />
            <span className="text-gradient">for free.</span>
          </h1>
          <p className="text-surface-400 text-base leading-relaxed">
            Join over 32,000 teams who manage their SaaS operations with Aminci.
          </p>
          <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-4">
            <div className="flex -space-x-2">
              {['bg-brand-500','bg-accent-500','bg-success-500','bg-warning-500'].map((c, i) => (
                <div key={i} className={`w-8 h-8 rounded-full ${c} border-2 border-surface-900 flex items-center justify-center text-[10px] font-bold text-white`}>
                  {['AK','LM','TP','RS'][i]}
                </div>
              ))}
            </div>
            <div>
              <p className="text-white text-sm font-medium">Trusted by thousands</p>
              <p className="text-surface-500 text-xs">★★★★★ 4.9 from 2,400+ reviews</p>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-surface-500 text-xs">
          No credit card required on the free plan · Cancel anytime
        </p>
      </motion.div>

      {/* Form */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="flex-1 flex flex-col items-center justify-center p-6 md:p-10 overflow-y-auto"
      >
        <button
          onClick={toggleTheme}
          className="absolute top-5 right-5 p-2 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-500 transition-colors"
        >
          {isDark ? '☀️' : '🌙'}
        </button>

        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center">
              <Zap size={15} className="text-white" />
            </div>
            <span className="font-display font-bold text-lg text-surface-900 dark:text-white">Aminci</span>
          </div>

          <h2 className="font-display text-2xl font-bold text-surface-900 dark:text-white mb-1">Create your account</h2>
          <p className="text-sm text-surface-500 dark:text-surface-400 mb-6">Get started in 2 minutes. No card needed.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <F label="Full Name" error={errors.name}>
              <input type="text" value={form.name} onChange={e => { setForm(p=>({...p,name:e.target.value})); setErrors(p=>({...p,name:''})) }} placeholder="Jane Smith" className={`input-base ${errors.name ? 'border-danger-400' : ''}`} />
            </F>
            <F label="Email Address" error={errors.email}>
              <input type="email" value={form.email} onChange={e => { setForm(p=>({...p,email:e.target.value})); setErrors(p=>({...p,email:''})) }} placeholder="jane@company.com" className={`input-base ${errors.email ? 'border-danger-400' : ''}`} />
            </F>
            <F label="Password" error={errors.password}>
              <div className="relative">
                <input type={showPass?'text':'password'} value={form.password} onChange={e=>{ setForm(p=>({...p,password:e.target.value})); setErrors(p=>({...p,password:''})) }} placeholder="Min. 8 characters" className={`input-base pr-10 ${errors.password ? 'border-danger-400' : ''}`} />
                <button type="button" onClick={()=>setShowPass(v=>!v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400">
                  {showPass ? <EyeOff size={16}/> : <Eye size={16}/>}
                </button>
              </div>
            </F>
            <F label="Confirm Password" error={errors.confirm}>
              <input type={showPass?'text':'password'} value={form.confirm} onChange={e=>{ setForm(p=>({...p,confirm:e.target.value})); setErrors(p=>({...p,confirm:''})) }} placeholder="Repeat password" className={`input-base ${errors.confirm ? 'border-danger-400' : ''}`} />
            </F>

            {/* Plan selector */}
            <div>
              <p className="text-xs font-semibold text-surface-700 dark:text-surface-300 mb-2">Choose Plan</p>
              <div className="grid grid-cols-3 gap-2">
                {PLANS.map(p => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setForm(f => ({...f, plan: p.id}))}
                    className={`flex flex-col items-center p-2.5 rounded-xl border-2 text-center transition-all text-xs ${
                      form.plan === p.id
                        ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20'
                        : 'border-surface-200 dark:border-surface-700 hover:border-surface-300 dark:hover:border-surface-600'
                    }`}
                  >
                    <span className="font-semibold text-surface-900 dark:text-surface-100">{p.label}</span>
                    <span className="text-brand-600 dark:text-brand-400 font-bold">{p.price}</span>
                    <span className="text-surface-400 text-[10px] leading-tight mt-0.5">{p.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full mt-1">
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                  Creating account...
                </span>
              ) : (
                <>Create Account <ArrowRight size={16} /></>
              )}
            </button>

            <p className="text-center text-xs text-surface-400 mt-1">
              By creating an account you agree to our{' '}
              <a href="#" className="text-brand-600 hover:underline">Terms</a> and{' '}
              <a href="#" className="text-brand-600 hover:underline">Privacy Policy</a>
            </p>

            <p className="text-center text-sm text-surface-500 dark:text-surface-400">
              Already have an account?{' '}
              <Link to="/login" className="text-brand-600 dark:text-brand-400 font-medium hover:underline">Sign in</Link>
            </p>
          </form>
        </div>
      </motion.div>
    </div>
  )
}
