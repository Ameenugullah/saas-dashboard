import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, Download, ChevronDown, ArrowUpDown } from 'lucide-react'
import { transactionsData } from '../data/mockData'
import { StatusBadge } from '../components/ui/Badge'
import Avatar from '../components/ui/Avatar'
import PageHeader from '../components/ui/PageHeader'
import { useDebounce } from '../hooks/useDebounce'
import { formatDate, formatCurrency } from '../utils/helpers'

const STATUSES = ['All', 'Success', 'Pending', 'Failed', 'Refunded']
const TYPES    = ['All', 'Subscription', 'Upgrade', 'Renewal', 'Free Trial']

const summaryCards = [
  { label: 'Total Revenue',    value: '$1,924.00', color: 'text-success-600 dark:text-success-400', bg: 'bg-success-50 dark:bg-success-900/20' },
  { label: 'Pending',          value: '$58.00',    color: 'text-warning-600 dark:text-warning-400', bg: 'bg-warning-50 dark:bg-warning-900/20' },
  { label: 'Failed / Refunded',value: '$227.00',   color: 'text-danger-600  dark:text-danger-400',  bg: 'bg-danger-50  dark:bg-danger-900/20'  },
  { label: 'Transactions',     value: '15',        color: 'text-brand-600   dark:text-brand-400',   bg: 'bg-brand-50   dark:bg-brand-900/20'   },
]

export default function Transactions() {
  const [search, setSearch]         = useState('')
  const [filterStatus, setFilterStatus] = useState('All')
  const [filterType, setFilterType] = useState('All')
  const [sortDir, setSortDir]       = useState('desc')

  const debouncedSearch = useDebounce(search)

  const filtered = useMemo(() => {
    let data = [...transactionsData]
    const s = debouncedSearch.toLowerCase()
    if (s) data = data.filter(t => t.user.toLowerCase().includes(s) || t.id.toLowerCase().includes(s))
    if (filterStatus !== 'All') data = data.filter(t => t.status === filterStatus)
    if (filterType   !== 'All') data = data.filter(t => t.type   === filterType)
    data.sort((a, b) => sortDir === 'desc'
      ? new Date(b.date) - new Date(a.date)
      : new Date(a.date) - new Date(b.date)
    )
    return data
  }, [debouncedSearch, filterStatus, filterType, sortDir])

  const handleExport = () => {
    const csv = [
      ['ID', 'Date', 'User', 'Type', 'Amount', 'Status', 'Method'].join(','),
      ...filtered.map(t => [t.id, t.date, t.user, t.type, t.amount, t.status, t.method].join(','))
    ].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a'); a.href = url; a.download = 'transactions.csv'; a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Transactions"
        subtitle="Monitor all payment activity"
        action={
          <button onClick={handleExport} className="btn-secondary">
            <Download size={16} /> Export CSV
          </button>
        }
      />

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className={`solid-card rounded-2xl p-4 ${c.bg}`}
          >
            <p className="text-xs text-surface-500 dark:text-surface-400 mb-1">{c.label}</p>
            <p className={`font-display text-2xl font-bold ${c.color}`}>{c.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="solid-card rounded-2xl p-4 flex flex-col sm:flex-row gap-3"
      >
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by user or transaction ID..."
            className="input-base pl-9"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {[
            { value: filterStatus, onChange: setFilterStatus, options: STATUSES, label: 'Status' },
            { value: filterType,   onChange: setFilterType,   options: TYPES,    label: 'Type'   },
          ].map((f, i) => (
            <div key={i} className="relative">
              <select value={f.value} onChange={e => f.onChange(e.target.value)} className="input-base appearance-none pr-7 pl-3 py-2 text-xs cursor-pointer min-w-[110px]">
                {f.options.map(o => <option key={o} value={o}>{o === 'All' ? `${f.label}: All` : o}</option>)}
              </select>
              <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none" />
            </div>
          ))}
        </div>
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="solid-card rounded-2xl overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th className="pl-5">Transaction</th>
                <th>
                  <button
                    onClick={() => setSortDir(d => d === 'asc' ? 'desc' : 'asc')}
                    className="flex items-center gap-1 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                  >
                    Date <ArrowUpDown size={10} />
                  </button>
                </th>
                <th>User</th>
                <th className="hidden md:table-cell">Type</th>
                <th>Amount</th>
                <th>Status</th>
                <th className="hidden lg:table-cell pr-5">Method</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((t, i) => (
                <motion.tr
                  key={t.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.02 }}
                >
                  <td className="pl-5">
                    <span className="font-mono text-xs text-surface-500 dark:text-surface-400 bg-surface-100 dark:bg-surface-700 px-2 py-1 rounded-lg">
                      {t.id}
                    </span>
                  </td>
                  <td className="text-xs text-surface-500 whitespace-nowrap">{formatDate(t.date)}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <Avatar name={t.user} size="sm" />
                      <span className="text-sm text-surface-700 dark:text-surface-300 hidden sm:block">{t.user}</span>
                    </div>
                  </td>
                  <td className="hidden md:table-cell">
                    <span className="text-xs text-surface-500 dark:text-surface-400">{t.type}</span>
                  </td>
                  <td>
                    <span className={`font-semibold text-sm ${t.amount === 0 ? 'text-surface-400' : 'text-surface-900 dark:text-surface-100'}`}>
                      {t.amount === 0 ? '—' : formatCurrency(t.amount)}
                    </span>
                  </td>
                  <td><StatusBadge status={t.status} /></td>
                  <td className="hidden lg:table-cell pr-5 text-xs text-surface-400 font-mono">{t.method}</td>
                </motion.tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="text-center py-12 text-surface-400 text-sm">No transactions match your filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-surface-100 dark:border-surface-700/50">
          <p className="text-xs text-surface-400">Showing {filtered.length} of {transactionsData.length} transactions</p>
        </div>
      </motion.div>
    </div>
  )
}
