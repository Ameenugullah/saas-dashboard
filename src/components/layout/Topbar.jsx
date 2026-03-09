import { useState, useRef, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, Sun, Moon, Bell, Search, X, Check } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { notificationsData } from '../../data/mockData'
import { cn } from '../../utils/helpers'

const PAGE_TITLES = {
  '/dashboard':    { title: 'Dashboard',    subtitle: 'Welcome back, here\'s what\'s happening.' },
  '/analytics':    { title: 'Analytics',    subtitle: 'Detailed performance insights.' },
  '/users':        { title: 'Users',        subtitle: 'Manage your team and customers.' },
  '/reports':      { title: 'Reports',      subtitle: 'Download and schedule reports.' },
  '/transactions': { title: 'Transactions', subtitle: 'Monitor payment activity.' },
  '/settings':     { title: 'Settings',     subtitle: 'Manage your account and preferences.' },
}

export default function Topbar({ onMenuClick }) {
  const { isDark, toggleTheme } = useTheme()
  const location = useLocation()
  const [showNotifs, setShowNotifs] = useState(false)
  const [notifications, setNotifications] = useState(notificationsData)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const notifRef = useRef(null)
  const searchRef = useRef(null)

  const pageInfo = PAGE_TITLES[location.pathname] || { title: 'Aminci', subtitle: '' }
  const unread = notifications.filter(n => !n.read).length

  useEffect(() => {
    function handleClick(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotifs(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  const markRead = (id) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))

  const notifColors = {
    success: 'text-success-500 bg-success-500/10',
    warning: 'text-warning-500 bg-warning-500/10',
    info:    'text-brand-500 bg-brand-500/10',
    danger:  'text-danger-500 bg-danger-500/10',
  }

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-surface-900/80 backdrop-blur-xl border-b border-surface-200/80 dark:border-surface-700/50">
      <div className="flex items-center justify-between px-4 md:px-6 h-16 gap-4">
        {/* Left */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-600 dark:text-surface-400 transition-colors"
          >
            <Menu size={20} />
          </button>
          <div className="hidden sm:block min-w-0">
            <h1 className="font-display font-semibold text-lg text-surface-900 dark:text-white leading-tight truncate">
              {pageInfo.title}
            </h1>
            <p className="text-xs text-surface-500 dark:text-surface-400 leading-tight hidden md:block">
              {pageInfo.subtitle}
            </p>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-1.5 md:gap-2">
          {/* Search */}
          <AnimatePresence mode="wait">
            {searchOpen ? (
              <motion.div
                key="search-open"
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 200, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center"
              >
                <div className="relative w-full">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
                  <input
                    ref={searchRef}
                    autoFocus
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Search..."
                    className="w-full pl-8 pr-8 py-2 text-sm rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-800 text-surface-900 dark:text-surface-100 placeholder-surface-400 outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
                  />
                  <button
                    onClick={() => { setSearchOpen(false); setSearchQuery('') }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 text-surface-400 hover:text-surface-600"
                  >
                    <X size={12} />
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.button
                key="search-btn"
                onClick={() => setSearchOpen(true)}
                className="p-2 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-500 dark:text-surface-400 hover:text-surface-900 dark:hover:text-surface-100 transition-colors"
              >
                <Search size={18} />
              </motion.button>
            )}
          </AnimatePresence>

          {/* Theme toggle */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            className="p-2 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-500 dark:text-surface-400 hover:text-surface-900 dark:hover:text-surface-100 transition-colors"
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <AnimatePresence mode="wait">
              {isDark ? (
                <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <Sun size={18} />
                </motion.div>
              ) : (
                <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <Moon size={18} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => setShowNotifs(v => !v)}
              className="relative p-2 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-500 dark:text-surface-400 hover:text-surface-900 dark:hover:text-surface-100 transition-colors"
            >
              <Bell size={18} />
              {unread > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-danger-500 text-white text-[9px] font-bold flex items-center justify-center">
                  {unread}
                </span>
              )}
            </button>

            <AnimatePresence>
              {showNotifs && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-2 w-80 glass-card rounded-2xl overflow-hidden z-50"
                >
                  <div className="flex items-center justify-between px-4 py-3 border-b border-surface-100 dark:border-surface-700/50">
                    <div>
                      <p className="font-semibold text-sm text-surface-900 dark:text-surface-100">Notifications</p>
                      {unread > 0 && <p className="text-xs text-surface-500">{unread} unread</p>}
                    </div>
                    {unread > 0 && (
                      <button onClick={markAllRead} className="text-xs text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1">
                        <Check size={10} /> Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-72 overflow-y-auto">
                    {notifications.map(n => (
                      <div
                        key={n.id}
                        onClick={() => markRead(n.id)}
                        className={cn(
                          'flex items-start gap-3 px-4 py-3 hover:bg-surface-50 dark:hover:bg-surface-700/30 cursor-pointer transition-colors border-b border-surface-50 dark:border-surface-700/20 last:border-0',
                          !n.read && 'bg-brand-50/50 dark:bg-brand-900/10'
                        )}
                      >
                        <div className={cn('w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5', notifColors[n.type])}>
                          <Bell size={12} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={cn('text-xs leading-relaxed', !n.read ? 'text-surface-900 dark:text-surface-100 font-medium' : 'text-surface-600 dark:text-surface-400')}>
                            {n.message}
                          </p>
                          <p className="text-[11px] text-surface-400 mt-0.5">{n.time}</p>
                        </div>
                        {!n.read && <div className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-2 flex-shrink-0" />}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  )
}
