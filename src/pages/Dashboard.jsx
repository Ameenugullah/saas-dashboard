import { motion } from 'framer-motion'
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import StatCard from '../components/ui/StatCard'
import { statCards, revenueData, userGrowthData, trafficData, weeklyActivity } from '../data/mockData'
import { useTheme } from '../context/ThemeContext'

const CustomTooltip = ({ active, payload, label, prefix = '' }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="glass-card rounded-xl px-3 py-2.5 text-xs shadow-xl">
      <p className="mb-1 font-semibold text-surface-700 dark:text-surface-200">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }} className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: p.color }} />
          {p.name}: <span className="font-semibold">{prefix}{p.value?.toLocaleString()}</span>
        </p>
      ))}
    </div>
  )
}

export default function Dashboard() {
  const { isDark } = useTheme()
  const gridColor  = isDark ? '#1e293b' : '#f1f5f9'
  const axisColor  = isDark ? '#475569' : '#94a3b8'

  const recentActivity = [
    { user: 'Lukman Gullah',   action: 'Upgraded to Enterprise', time: '2 min ago',  type: 'upgrade' },
    { user: 'Faruk Dodo',      action: 'Invited 3 team members',  time: '15 min ago', type: 'invite'  },
    { user: "Buhari Rabi'u",   action: 'Subscription cancelled',  time: '1 hr ago',   type: 'cancel'  },
    { user: "Nazeer Isma'il",  action: 'New project created',     time: '2 hr ago',   type: 'create'  },
    { user: 'Ramlat Aminu',    action: 'Payment method updated',  time: '3 hr ago',   type: 'payment' },
  ]

  const typeColor = {
    upgrade: 'bg-success-500',
    invite:  'bg-brand-500',
    cancel:  'bg-danger-500',
    create:  'bg-accent-500',
    payment: 'bg-warning-500',
  }

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-5">
        {statCards.map((card, i) => (
          <StatCard key={card.id} card={card} index={i} />
        ))}
      </div>

      {/* Revenue Chart + Activity */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        {/* Revenue Area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-5 xl:col-span-2 solid-card rounded-2xl"
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-semibold font-display text-surface-900 dark:text-white">Revenue Trends</h3>
              <p className="text-xs text-surface-500 mt-0.5">This year vs last year</p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5 text-surface-500">
                <span className="w-3 h-0.5 bg-brand-500 inline-block rounded" />This Year
              </span>
              <span className="flex items-center gap-1.5 text-surface-500">
                <span className="w-3 h-0.5 bg-surface-300 dark:bg-surface-600 inline-block rounded" />Last Year
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="lastGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#94a3b8" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#94a3b8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke={gridColor} strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip prefix="$" />} />
              <Area type="monotone" dataKey="lastYear" name="Last Year" stroke={isDark ? '#475569' : '#cbd5e1'} strokeWidth={2}   fill="url(#lastGrad)" dot={false} />
              <Area type="monotone" dataKey="revenue"  name="Revenue"   stroke="#3b82f6"                        strokeWidth={2.5} fill="url(#revGrad)"  dot={false} activeDot={{ r: 4, fill: '#3b82f6' }} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="p-5 solid-card rounded-2xl"
        >
          <h3 className="mb-4 font-semibold font-display text-surface-900 dark:text-white">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivity.map((a, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.05 }}
                className="flex items-start gap-3"
              >
                <div className="relative mt-1">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${typeColor[a.type]}`} />
                  {i < recentActivity.length - 1 && (
                    <div className="absolute w-px -translate-x-1/2 left-1/2 top-2 h-7 bg-surface-200 dark:bg-surface-700" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate text-surface-900 dark:text-surface-100">{a.user}</p>
                  <p className="text-xs truncate text-surface-500 dark:text-surface-400">{a.action}</p>
                  <p className="text-[11px] text-surface-400 dark:text-surface-500 mt-0.5">{a.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* User Growth + Traffic + Weekly */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {/* User Growth Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="p-5 solid-card rounded-2xl"
        >
          <div className="mb-4">
            <h3 className="font-semibold font-display text-surface-900 dark:text-white">User Growth</h3>
            <p className="text-xs text-surface-500 mt-0.5">New vs churned monthly</p>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={userGrowthData.slice(-6)} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="newUsers" name="New Users" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="churned"  name="Churned"   fill="#f87171" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Traffic Pie */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="p-5 solid-card rounded-2xl"
        >
          <div className="mb-4">
            <h3 className="font-semibold font-display text-surface-900 dark:text-white">Traffic Sources</h3>
            <p className="text-xs text-surface-500 mt-0.5">Breakdown by channel</p>
          </div>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="50%" height={160}>
              <PieChart>
                <Pie data={trafficData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                  {trafficData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(v) => [`${v}%`]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {trafficData.map((d, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                    <span className="text-surface-600 dark:text-surface-400">{d.name}</span>
                  </div>
                  <span className="font-semibold text-surface-800 dark:text-surface-200">{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Weekly Sessions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="p-5 solid-card rounded-2xl"
        >
          <div className="mb-4">
            <h3 className="font-semibold font-display text-surface-900 dark:text-white">Weekly Sessions</h3>
            <p className="text-xs text-surface-500 mt-0.5">Sessions &amp; page views</p>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyActivity} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="sessions"  name="Sessions"   fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="pageViews" name="Page Views" fill="#22c55e" radius={[4, 4, 0, 0]} opacity={0.7} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  )
}