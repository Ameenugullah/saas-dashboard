import { motion } from 'framer-motion'
import {
  Users, UserCheck, DollarSign, TrendingUp, CreditCard,
  TrendingDown, ArrowUpRight, ArrowDownRight,
} from 'lucide-react'
import { cn } from '../../utils/helpers'

const ICONS = { Users, UserCheck, DollarSign, TrendingUp, CreditCard }

const COLOR_MAP = {
  blue:   { icon: 'text-brand-600 dark:text-brand-400',   bg: 'bg-brand-50 dark:bg-brand-900/20',   ring: 'ring-brand-200 dark:ring-brand-800/40' },
  violet: { icon: 'text-accent-600 dark:text-accent-400', bg: 'bg-accent-50 dark:bg-accent-900/20', ring: 'ring-accent-200 dark:ring-accent-800/40' },
  green:  { icon: 'text-success-600 dark:text-success-400', bg: 'bg-success-50 dark:bg-success-900/20', ring: 'ring-success-200 dark:ring-success-800/40' },
  orange: { icon: 'text-warning-600 dark:text-warning-400', bg: 'bg-warning-50 dark:bg-warning-900/20', ring: 'ring-warning-200 dark:ring-warning-800/40' },
  cyan:   { icon: 'text-cyan-600 dark:text-cyan-400',     bg: 'bg-cyan-50 dark:bg-cyan-900/20',     ring: 'ring-cyan-200 dark:ring-cyan-800/40' },
}

export default function StatCard({ card, index }) {
  const Icon = ICONS[card.icon] || DollarSign
  const colors = COLOR_MAP[card.color] || COLOR_MAP.blue
  const isUp = card.trend === 'up'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      className="solid-card rounded-2xl p-5 cursor-default group hover:shadow-glow transition-shadow duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center ring-1', colors.bg, colors.ring)}>
          <Icon size={18} className={colors.icon} />
        </div>
        <div className={cn(
          'flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg',
          isUp ? 'stat-up' : 'stat-down'
        )}>
          {isUp
            ? <ArrowUpRight size={12} />
            : <ArrowDownRight size={12} />
          }
          {card.change}
        </div>
      </div>

      <div>
        <p className="text-2xl font-display font-bold text-surface-900 dark:text-white tracking-tight">
          {card.value}
        </p>
        <p className="text-sm font-medium text-surface-600 dark:text-surface-400 mt-0.5">
          {card.title}
        </p>
        <p className="text-xs text-surface-400 dark:text-surface-500 mt-1">
          {card.period}
        </p>
      </div>
    </motion.div>
  )
}
