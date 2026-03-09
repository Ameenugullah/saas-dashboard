import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, BarChart2, Users, FileText, CreditCard,
  Settings, ChevronLeft, ChevronRight, Zap, X,
  Bell, HelpCircle, LogOut,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { getAvatarColor } from '../../utils/helpers'
import { cn } from '../../utils/helpers'

const NAV_ITEMS = [
  { to: '/dashboard',    label: 'Dashboard',    icon: LayoutDashboard },
  { to: '/analytics',    label: 'Analytics',    icon: BarChart2 },
  { to: '/users',        label: 'Users',        icon: Users },
  { to: '/reports',      label: 'Reports',      icon: FileText },
  { to: '/transactions', label: 'Transactions', icon: CreditCard },
]

const BOTTOM_ITEMS = [
  { to: '/settings', label: 'Settings', icon: Settings },
]

export default function Sidebar({ isOpen, onClose, collapsed, onToggleCollapse }) {
  const { user, logout } = useAuth()
  const location = useLocation()

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={cn(
        'flex items-center gap-3 px-4 py-5 border-b border-surface-200 dark:border-surface-700/50',
        collapsed && 'justify-center px-3'
      )}>
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center flex-shrink-0 shadow-glow-sm">
          <Zap size={16} className="text-white" />
        </div>
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="font-display font-bold text-lg text-surface-900 dark:text-white tracking-tight"
          >
            Aminci
          </motion.div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto no-scrollbar">
        <div className={cn('mb-1', !collapsed && 'px-2')}>
          {!collapsed && (
            <p className="text-[10px] font-semibold uppercase tracking-widest text-surface-400 dark:text-surface-500 mb-2">
              Main Menu
            </p>
          )}
        </div>
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
          const isActive = location.pathname === to || location.pathname.startsWith(to + '/')
          return (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              title={collapsed ? label : undefined}
              className={cn(
                'sidebar-item',
                isActive && 'active',
                collapsed && 'justify-center px-2'
              )}
            >
              <Icon size={18} className="flex-shrink-0" />
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="truncate"
                >
                  {label}
                </motion.span>
              )}
              {isActive && !collapsed && (
                <motion.div
                  layoutId="active-dot"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-white/60"
                />
              )}
            </NavLink>
          )
        })}

        <div className={cn('mt-4 mb-1', !collapsed && 'px-2')}>
          {!collapsed && (
            <p className="text-[10px] font-semibold uppercase tracking-widest text-surface-400 dark:text-surface-500 mb-2">
              Account
            </p>
          )}
        </div>
        {BOTTOM_ITEMS.map(({ to, label, icon: Icon }) => {
          const isActive = location.pathname === to
          return (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              title={collapsed ? label : undefined}
              className={cn(
                'sidebar-item',
                isActive && 'active',
                collapsed && 'justify-center px-2'
              )}
            >
              <Icon size={18} className="flex-shrink-0" />
              {!collapsed && <span className="truncate">{label}</span>}
            </NavLink>
          )
        })}
      </nav>

      {/* User Profile Footer */}
      <div className={cn(
        'p-3 border-t border-surface-200 dark:border-surface-700/50',
      )}>
        {collapsed ? (
          <div className={cn(
            'w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold text-white mx-auto cursor-pointer',
            getAvatarColor(user?.name)
          )}>
            {user?.name?.slice(0, 2).toUpperCase()}
          </div>
        ) : (
          <div className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors cursor-pointer group">
            <div className={cn(
              'w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white flex-shrink-0',
              getAvatarColor(user?.name)
            )}>
              {user?.name?.slice(0, 2).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-surface-900 dark:text-surface-100 truncate">
                {user?.name}
              </p>
              <p className="text-xs text-surface-500 dark:text-surface-500 truncate">
                {user?.role}
              </p>
            </div>
            <button
              onClick={logout}
              className="opacity-0 group-hover:opacity-100 p-1 rounded-lg hover:bg-danger-500/10 text-surface-400 hover:text-danger-500 transition-all"
              title="Log out"
            >
              <LogOut size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 72 : 240 }}
        transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
        className="hidden lg:flex flex-col h-screen sticky top-0 bg-white dark:bg-surface-900 border-r border-surface-200 dark:border-surface-700/50 relative flex-shrink-0 overflow-hidden"
      >
        <SidebarContent />
        {/* Collapse toggle */}
        <button
          onClick={onToggleCollapse}
          className="absolute -right-3 top-[72px] w-6 h-6 rounded-full bg-white dark:bg-surface-800 border border-surface-200 dark:border-surface-700 flex items-center justify-center text-surface-500 dark:text-surface-400 hover:text-brand-600 dark:hover:text-brand-400 shadow-sm transition-colors z-10"
        >
          {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
        </button>
      </motion.aside>

      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
              onClick={onClose}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
              className="lg:hidden fixed left-0 top-0 h-full w-[240px] bg-white dark:bg-surface-900 border-r border-surface-200 dark:border-surface-700/50 z-50 flex flex-col"
            >
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-500 transition-colors"
              >
                <X size={16} />
              </button>
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
