import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  User, Bell, Shield, Palette, Globe, Key, Smartphone,
  Sun, Moon, Monitor, Save, Check, ChevronRight,
} from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'
import Avatar from '../components/ui/Avatar'
import PageHeader from '../components/ui/PageHeader'

const SECTION_TABS = [
  { id: 'profile',       label: 'Profile',        icon: User },
  { id: 'notifications', label: 'Notifications',  icon: Bell },
  { id: 'security',      label: 'Security',       icon: Shield },
  { id: 'appearance',    label: 'Appearance',     icon: Palette },
  { id: 'preferences',   label: 'Preferences',    icon: Globe },
]

function Toggle({ checked, onChange }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`relative w-10 h-5.5 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand-500/40 ${checked ? 'bg-brand-600' : 'bg-surface-300 dark:bg-surface-600'}`}
      style={{ height: '22px' }}
    >
      <span className={`absolute top-0.5 left-0.5 w-4.5 h-4.5 rounded-full bg-white shadow-sm transition-transform duration-200 ${checked ? 'translate-x-4.5' : ''}`}
        style={{ width: '18px', height: '18px', transform: checked ? 'translateX(18px)' : 'translateX(0)' }}
      />
    </button>
  )
}

function SectionCard({ title, children }) {
  return (
    <div className="solid-card rounded-2xl overflow-hidden">
      <div className="px-6 py-4 border-b border-surface-100 dark:border-surface-700/50">
        <h3 className="font-display font-semibold text-surface-900 dark:text-white">{title}</h3>
      </div>
      <div className="p-6">{children}</div>
    </div>
  )
}

export default function Settings() {
  const { theme, toggleTheme, isDark } = useTheme()
  const { user, updateUser } = useAuth()
  const [activeTab, setActiveTab] = useState('profile')
  const [saved, setSaved] = useState(false)
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    company: 'Aminci Inc.',
    timezone: 'UTC-5 (Eastern)',
    language: 'English (US)',
  })
  const [notifs, setNotifs] = useState({
    email:    true, push: true, sms: false, weekly: true,
    security: true, marketing: false, product: true,
  })

  const handleSave = () => {
    updateUser({ name: form.name, email: form.email })
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" subtitle="Manage your account, security, and preferences" />

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar nav */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:w-56 flex-shrink-0"
        >
          <div className="solid-card rounded-2xl p-2 flex flex-row lg:flex-col gap-1">
            {SECTION_TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium w-full text-left transition-all duration-200 ${
                  activeTab === id
                    ? 'bg-brand-600 text-white shadow-glow-sm'
                    : 'text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800 hover:text-surface-900 dark:hover:text-surface-100'
                }`}
              >
                <Icon size={15} className="flex-shrink-0" />
                <span className="hidden sm:block">{label}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="flex-1 space-y-4"
        >
          {/* PROFILE */}
          {activeTab === 'profile' && (
            <>
              <SectionCard title="Profile Information">
                <div className="flex items-center gap-4 mb-6 p-4 bg-surface-50 dark:bg-surface-800/50 rounded-xl">
                  <Avatar name={form.name} size="xl" />
                  <div>
                    <p className="font-semibold text-surface-900 dark:text-surface-100">{form.name}</p>
                    <p className="text-sm text-surface-500">{user?.role} · {user?.plan}</p>
                    <button className="text-xs text-brand-600 dark:text-brand-400 hover:underline mt-1">Change avatar</button>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { label: 'Full Name', key: 'name', type: 'text' },
                    { label: 'Email Address', key: 'email', type: 'email' },
                    { label: 'Company', key: 'company', type: 'text' },
                    { label: 'Timezone', key: 'timezone', type: 'text' },
                  ].map(f => (
                    <div key={f.key}>
                      <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1.5">{f.label}</label>
                      <input
                        type={f.type}
                        value={form[f.key]}
                        onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                        className="input-base"
                      />
                    </div>
                  ))}
                </div>
              </SectionCard>
              <div className="flex justify-end">
                <button onClick={handleSave} className={`btn-primary ${saved ? 'bg-success-600 hover:bg-success-600' : ''}`}>
                  {saved ? <><Check size={16} /> Saved!</> : <><Save size={16} /> Save Changes</>}
                </button>
              </div>
            </>
          )}

          {/* NOTIFICATIONS */}
          {activeTab === 'notifications' && (
            <SectionCard title="Notification Settings">
              <div className="space-y-1">
                {[
                  { key: 'email',     label: 'Email Notifications',      desc: 'Receive updates via email' },
                  { key: 'push',      label: 'Push Notifications',       desc: 'Browser push notifications' },
                  { key: 'sms',       label: 'SMS Notifications',        desc: 'Text message alerts' },
                  { key: 'weekly',    label: 'Weekly Digest',            desc: 'Summary every Monday morning' },
                  { key: 'security',  label: 'Security Alerts',          desc: 'Login attempts and changes' },
                  { key: 'marketing', label: 'Marketing & Promotions',   desc: 'Product news and offers' },
                  { key: 'product',   label: 'Product Updates',          desc: 'New features and releases' },
                ].map(n => (
                  <div key={n.key} className="flex items-center justify-between py-3.5 border-b border-surface-100 dark:border-surface-700/40 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-surface-900 dark:text-surface-100">{n.label}</p>
                      <p className="text-xs text-surface-500">{n.desc}</p>
                    </div>
                    <Toggle checked={notifs[n.key]} onChange={v => setNotifs(p => ({ ...p, [n.key]: v }))} />
                  </div>
                ))}
              </div>
            </SectionCard>
          )}

          {/* SECURITY */}
          {activeTab === 'security' && (
            <div className="space-y-4">
              <SectionCard title="Password & Authentication">
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1.5">Current Password</label>
                    <input type="password" placeholder="••••••••" className="input-base" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1.5">New Password</label>
                      <input type="password" placeholder="••••••••" className="input-base" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1.5">Confirm Password</label>
                      <input type="password" placeholder="••••••••" className="input-base" />
                    </div>
                  </div>
                  <button className="btn-primary">
                    <Key size={15} /> Update Password
                  </button>
                </div>
              </SectionCard>

              <SectionCard title="Two-Factor Authentication">
                <div className="flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-800/50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-success-50 dark:bg-success-900/20 flex items-center justify-center">
                      <Smartphone size={18} className="text-success-600 dark:text-success-400" />
                    </div>
                    <div>
                      <p className="font-medium text-sm text-surface-900 dark:text-surface-100">Authenticator App</p>
                      <p className="text-xs text-surface-500">Not configured</p>
                    </div>
                  </div>
                  <button className="btn-secondary text-xs py-2 px-3">Enable</button>
                </div>
              </SectionCard>

              <SectionCard title="Active Sessions">
                {[
                  { device: 'Chrome on macOS', location: 'New York, US', current: true, time: 'Active now' },
                  { device: 'Safari on iPhone', location: 'New York, US', current: false, time: '2 hr ago' },
                ].map((s, i) => (
                  <div key={i} className="flex items-center justify-between py-3 border-b border-surface-100 dark:border-surface-700/40 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-surface-900 dark:text-surface-100">{s.device}</p>
                      <p className="text-xs text-surface-500">{s.location} · {s.time}</p>
                    </div>
                    {s.current
                      ? <span className="badge-success">Current</span>
                      : <button className="text-xs text-danger-500 hover:underline">Revoke</button>
                    }
                  </div>
                ))}
              </SectionCard>
            </div>
          )}

          {/* APPEARANCE */}
          {activeTab === 'appearance' && (
            <SectionCard title="Theme & Display">
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-semibold text-surface-900 dark:text-surface-100 mb-3">Color Mode</p>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: 'light',  label: 'Light',  icon: Sun   },
                      { id: 'dark',   label: 'Dark',   icon: Moon  },
                    ].map(t => (
                      <button
                        key={t.id}
                        onClick={() => t.id !== theme && toggleTheme()}
                        className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200 ${
                          theme === t.id
                            ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400'
                            : 'border-surface-200 dark:border-surface-700 hover:border-surface-300 dark:hover:border-surface-600 text-surface-500'
                        }`}
                      >
                        <t.icon size={20} />
                        <span className="text-xs font-medium">{t.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-surface-900 dark:text-surface-100 mb-1">Accent Color</p>
                  <p className="text-xs text-surface-500 mb-3">Choose your primary brand color</p>
                  <div className="flex gap-2">
                    {['#3b82f6','#8b5cf6','#22c55e','#f97316','#ef4444','#06b6d4','#ec4899'].map(c => (
                      <button
                        key={c}
                        className="w-7 h-7 rounded-full ring-2 ring-offset-2 ring-offset-white dark:ring-offset-surface-800 hover:scale-110 transition-transform"
                        style={{ backgroundColor: c, ringColor: c }}
                        title={c}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </SectionCard>
          )}

          {/* PREFERENCES */}
          {activeTab === 'preferences' && (
            <SectionCard title="Account Preferences">
              <div className="space-y-5">
                {[
                  { label: 'Language',      value: 'English (US)' },
                  { label: 'Date Format',   value: 'MM/DD/YYYY' },
                  { label: 'Time Format',   value: '12-hour' },
                  { label: 'Currency',      value: 'USD ($)' },
                  { label: 'Timezone',      value: 'UTC-5 (Eastern Time)' },
                ].map(p => (
                  <div key={p.label} className="flex items-center justify-between py-3 border-b border-surface-100 dark:border-surface-700/40 last:border-0">
                    <p className="text-sm font-medium text-surface-700 dark:text-surface-300">{p.label}</p>
                    <div className="flex items-center gap-2 text-sm text-surface-500 dark:text-surface-400">
                      {p.value} <ChevronRight size={14} />
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
          )}
        </motion.div>
      </div>
    </div>
  )
}
