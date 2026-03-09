import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Download, FileText, FileSpreadsheet, Database, Clock, CheckCircle, ChevronDown } from 'lucide-react'
import { reportsData } from '../data/mockData'
import { StatusBadge } from '../components/ui/Badge'
import PageHeader from '../components/ui/PageHeader'
import { formatDate } from '../utils/helpers'

const CATEGORIES = ['All', 'Finance', 'Marketing', 'Analytics', 'Product', 'Operations', 'Support']
const DATE_RANGES = ['All Time', 'Last 7 Days', 'Last 30 Days', 'Last 90 Days']

const FORMAT_ICONS = {
  PDF: FileText,
  XLSX: FileSpreadsheet,
  CSV: Database,
}

const FORMAT_COLORS = {
  PDF:  'text-danger-500  bg-danger-50  dark:bg-danger-900/20',
  XLSX: 'text-success-600 bg-success-50 dark:bg-success-900/20',
  CSV:  'text-brand-600   bg-brand-50   dark:bg-brand-900/20',
}

export default function Reports() {
  const [search, setSearch]           = useState('')
  const [category, setCategory]       = useState('All')
  const [dateRange, setDateRange]     = useState('All Time')
  const [downloading, setDownloading] = useState(null)

  const filtered = useMemo(() => {
    return reportsData.filter(r => {
      const s = search.toLowerCase()
      const matchSearch   = !s || r.title.toLowerCase().includes(s) || r.category.toLowerCase().includes(s)
      const matchCategory = category === 'All' || r.category === category
      return matchSearch && matchCategory
    })
  }, [search, category])

  const handleDownload = (id) => {
    setDownloading(id)
    setTimeout(() => setDownloading(null), 2000)
  }

  const stats = [
    { label: 'Total Reports',   value: reportsData.length,                                  icon: FileText },
    { label: 'Ready',           value: reportsData.filter(r => r.status === 'Ready').length, icon: CheckCircle },
    { label: 'Processing',      value: reportsData.filter(r => r.status === 'Processing').length, icon: Clock },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports"
        subtitle="Generate, schedule, and download reports"
        action={
          <button className="btn-primary">
            <FileText size={16} /> Generate Report
          </button>
        }
      />

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="solid-card rounded-2xl p-4 flex items-center gap-4"
          >
            <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-900/20 flex items-center justify-center">
              <s.icon size={18} className="text-brand-600 dark:text-brand-400" />
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-surface-900 dark:text-white">{s.value}</p>
              <p className="text-xs text-surface-500">{s.label}</p>
            </div>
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
            placeholder="Search reports..."
            className="input-base pl-9"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {[
            { value: category,  onChange: setCategory,  options: CATEGORIES,  label: 'Category' },
            { value: dateRange, onChange: setDateRange, options: DATE_RANGES, label: 'Period' },
          ].map((f, i) => (
            <div key={i} className="relative">
              <select value={f.value} onChange={e => f.onChange(e.target.value)} className="input-base appearance-none pr-7 pl-3 py-2 text-xs cursor-pointer min-w-[120px]">
                {f.options.map(o => <option key={o} value={o}>{o === 'All' ? `${f.label}: All` : o}</option>)}
              </select>
              <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none" />
            </div>
          ))}
        </div>
      </motion.div>

      {/* Report Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((r, i) => {
            const FormatIcon = FORMAT_ICONS[r.format] || FileText
            const isDownloading = downloading === r.id
            return (
              <motion.div
                key={r.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ delay: i * 0.04 }}
                className="solid-card rounded-2xl p-5 flex flex-col gap-4 hover:shadow-glow transition-shadow duration-300 group"
              >
                {/* Format icon + status */}
                <div className="flex items-start justify-between">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${FORMAT_COLORS[r.format]}`}>
                    <FormatIcon size={18} />
                  </div>
                  <StatusBadge status={r.status} />
                </div>

                {/* Title + meta */}
                <div className="flex-1">
                  <h4 className="font-semibold text-sm text-surface-900 dark:text-surface-100 leading-snug mb-1">
                    {r.title}
                  </h4>
                  <div className="flex items-center gap-2 text-xs text-surface-400">
                    <span className="bg-surface-100 dark:bg-surface-700 px-2 py-0.5 rounded-md">{r.category}</span>
                    <span>·</span>
                    <span>{r.size}</span>
                    <span>·</span>
                    <span className="font-mono">{r.format}</span>
                  </div>
                  <p className="text-xs text-surface-400 mt-1">{formatDate(r.date)}</p>
                </div>

                {/* Download button */}
                <button
                  onClick={() => handleDownload(r.id)}
                  disabled={r.status === 'Processing' || isDownloading}
                  className={`w-full flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                    r.status === 'Processing'
                      ? 'bg-surface-100 dark:bg-surface-700 text-surface-400 cursor-not-allowed'
                      : isDownloading
                      ? 'bg-success-500 text-white'
                      : 'bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400 hover:bg-brand-100 dark:hover:bg-brand-900/40'
                  }`}
                >
                  {r.status === 'Processing' ? (
                    <><Clock size={13} /> Processing...</>
                  ) : isDownloading ? (
                    <><CheckCircle size={13} /> Downloaded!</>
                  ) : (
                    <><Download size={13} /> Download</>
                  )}
                </button>
              </motion.div>
            )
          })}
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="col-span-full text-center py-16 text-surface-400 text-sm">
            No reports match your filters.
          </div>
        )}
      </div>
    </div>
  )
}
