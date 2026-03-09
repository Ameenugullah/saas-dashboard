import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar,
  PieChart, Pie, Cell, RadialBarChart, RadialBar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts'
import { revenueData, userGrowthData, trafficData, subscriptionData, weeklyActivity } from '../data/mockData'
import { useTheme } from '../context/ThemeContext'
import PageHeader from '../components/ui/PageHeader'

const RANGES = ['7D', '1M', '3M', '6M', '1Y']

const CustomTooltip = ({ active, payload, label, prefix = '' }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="glass-card rounded-xl px-3 py-2.5 text-xs shadow-xl">
      <p className="font-semibold text-surface-700 dark:text-surface-200 mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }} className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: p.color }} />
          {p.name}: <span className="font-semibold">{prefix}{p.value?.toLocaleString()}</span>
        </p>
      ))}
    </div>
  )
}

const kpiCards = [
  { label: 'Avg Session Duration', value: '4m 32s',  change: '+12%',   color: 'from-brand-500 to-brand-600' },
  { label: 'Bounce Rate',          value: '24.6%',   change: '-3.1%',  color: 'from-accent-500 to-accent-600' },
  { label: 'Conversion Rate',      value: '3.82%',   change: '+0.4%',  color: 'from-success-500 to-success-600' },
  { label: 'Retention Rate',       value: '78.3%',   change: '+1.8%',  color: 'from-warning-500 to-warning-600' },
]

export default function Analytics() {
  const { isDark } = useTheme()
  const [range, setRange] = useState('1Y')
  const gridColor = isDark ? '#1e293b' : '#f1f5f9'
  const axisColor = isDark ? '#475569' : '#94a3b8'

  const slicedRevenue = range === '7D' ? revenueData.slice(-1)
    : range === '1M' ? revenueData.slice(-2)
    : range === '3M' ? revenueData.slice(-3)
    : range === '6M' ? revenueData.slice(-6)
    : revenueData

  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics"
        subtitle="Comprehensive performance metrics and insights"
        action={
          <div className="flex items-center gap-1 p-1 bg-surface-100 dark:bg-surface-800 rounded-xl">
            {RANGES.map(r => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 ${
                  range === r
                    ? 'bg-white dark:bg-surface-700 text-brand-600 dark:text-brand-400 shadow-sm'
                    : 'text-surface-500 hover:text-surface-700 dark:hover:text-surface-300'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        }
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((k, i) => (
          <motion.div
            key={k.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="solid-card rounded-2xl p-4 overflow-hidden relative"
          >
            <div className={`absolute inset-0 opacity-5 bg-gradient-to-br ${k.color}`} />
            <p className="text-xs text-surface-500 dark:text-surface-400 mb-1">{k.label}</p>
            <p className="font-display text-2xl font-bold text-surface-900 dark:text-white">{k.value}</p>
            <p className={`text-xs font-medium mt-1 ${k.change.startsWith('+') ? 'text-success-500' : 'text-danger-500'}`}>
              {k.change} vs last period
            </p>
          </motion.div>
        ))}
      </div>

      {/* Revenue + User Growth */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="solid-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display font-semibold text-surface-900 dark:text-white">Revenue vs Target</h3>
              <p className="text-xs text-surface-500 mt-0.5">Monthly performance against targets</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={slicedRevenue} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid stroke={gridColor} strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip prefix="$" />} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Line type="monotone" dataKey="revenue" name="Revenue" stroke="#3b82f6" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} />
              <Line type="monotone" dataKey="target"  name="Target"  stroke="#f97316" strokeWidth={2} strokeDasharray="5 5" dot={false} />
              <Line type="monotone" dataKey="lastYear" name="Last Year" stroke={isDark ? '#475569' : '#cbd5e1'} strokeWidth={1.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="solid-card rounded-2xl p-5">
          <div className="mb-4">
            <h3 className="font-display font-semibold text-surface-900 dark:text-white">Active User Growth</h3>
            <p className="text-xs text-surface-500 mt-0.5">Monthly active users trend</p>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={userGrowthData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="activeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke={gridColor} strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="active" name="Active Users" stroke="#8b5cf6" strokeWidth={2.5} fill="url(#activeGrad)" dot={false} activeDot={{ r: 5 }} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Subscription + Traffic breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="solid-card rounded-2xl p-5">
          <div className="mb-4">
            <h3 className="font-display font-semibold text-surface-900 dark:text-white">Subscription Distribution</h3>
            <p className="text-xs text-surface-500 mt-0.5">By plan tier</p>
          </div>
          <div className="flex items-center gap-6">
            <ResponsiveContainer width="55%" height={200}>
              <PieChart>
                <Pie data={subscriptionData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value" animationBegin={0} animationDuration={800}>
                  {subscriptionData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(v) => [`${v}%`]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2.5">
              {subscriptionData.map((d, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: d.color }} />
                      <span className="text-surface-600 dark:text-surface-400 font-medium">{d.name}</span>
                    </div>
                    <span className="font-bold text-surface-800 dark:text-surface-200">{d.value}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-surface-100 dark:bg-surface-700">
                    <div className="h-full rounded-full transition-all" style={{ width: `${d.value}%`, backgroundColor: d.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="solid-card rounded-2xl p-5">
          <div className="mb-4">
            <h3 className="font-display font-semibold text-surface-900 dark:text-white">Daily Sessions (This Week)</h3>
            <p className="text-xs text-surface-500 mt-0.5">Sessions and page views by day</p>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyActivity} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="sessions"  name="Sessions"   fill="#06b6d4" radius={[4, 4, 0, 0]} />
              <Bar dataKey="pageViews" name="Page Views" fill="#22c55e" radius={[4, 4, 0, 0]} opacity={0.75} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  )
}
