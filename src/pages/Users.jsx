import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Plus, Edit2, Trash2, Filter, ChevronDown } from 'lucide-react'
import { usersData } from '../data/mockData'
import { StatusBadge } from '../components/ui/Badge'
import Avatar from '../components/ui/Avatar'
import Modal from '../components/ui/Modal'
import PageHeader from '../components/ui/PageHeader'
import { useDebounce } from '../hooks/useDebounce'
import { formatDate, generateId } from '../utils/helpers'

const ROLES    = ['All', 'Admin', 'Manager', 'Editor', 'Viewer']
const STATUSES = ['All', 'Active', 'Inactive', 'Suspended']
const PLANS    = ['All', 'Enterprise', 'Pro', 'Starter', 'Free']

const emptyForm = { name: '', email: '', role: 'Viewer', status: 'Active', plan: 'Free' }

export default function Users() {
  const [users, setUsers]           = useState(usersData)
  const [search, setSearch]         = useState('')
  const [filterRole, setFilterRole] = useState('All')
  const [filterStatus, setFilterStatus] = useState('All')
  const [filterPlan, setFilterPlan] = useState('All')
  const [showModal, setShowModal]   = useState(false)
  const [editUser, setEditUser]     = useState(null)
  const [form, setForm]             = useState(emptyForm)
  const [formErrors, setFormErrors] = useState({})
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  const debouncedSearch = useDebounce(search)

  const filtered = useMemo(() => {
    return users.filter(u => {
      const s = debouncedSearch.toLowerCase()
      const matchSearch = !s || u.name.toLowerCase().includes(s) || u.email.toLowerCase().includes(s)
      const matchRole   = filterRole   === 'All' || u.role   === filterRole
      const matchStatus = filterStatus === 'All' || u.status === filterStatus
      const matchPlan   = filterPlan   === 'All' || u.plan   === filterPlan
      return matchSearch && matchRole && matchStatus && matchPlan
    })
  }, [users, debouncedSearch, filterRole, filterStatus, filterPlan])

  const openAdd = () => { setEditUser(null); setForm(emptyForm); setFormErrors({}); setShowModal(true) }
  const openEdit = (u) => { setEditUser(u); setForm({ name: u.name, email: u.email, role: u.role, status: u.status, plan: u.plan }); setFormErrors({}); setShowModal(true) }

  const validate = () => {
    const errs = {}
    if (!form.name.trim())          errs.name  = 'Name is required'
    if (!form.email.trim())         errs.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email'
    return errs
  }

  const handleSubmit = () => {
    const errs = validate()
    if (Object.keys(errs).length) { setFormErrors(errs); return }
    if (editUser) {
      setUsers(prev => prev.map(u => u.id === editUser.id ? { ...u, ...form } : u))
    } else {
      setUsers(prev => [...prev, { ...form, id: generateId(), joined: new Date().toISOString().split('T')[0], avatar: form.name.slice(0,2).toUpperCase() }])
    }
    setShowModal(false)
  }

  const handleDelete = (id) => { setUsers(prev => prev.filter(u => u.id !== id)); setDeleteConfirm(null) }

  const Field = ({ label, error, children }) => (
    <div>
      <label className="block text-xs font-semibold text-surface-700 dark:text-surface-300 mb-1.5">{label}</label>
      {children}
      {error && <p className="text-xs text-danger-500 mt-1">{error}</p>}
    </div>
  )

  const SelectField = ({ value, onChange, options }) => (
    <div className="relative">
      <select value={value} onChange={e => onChange(e.target.value)} className="input-base appearance-none pr-8 cursor-pointer">
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none" />
    </div>
  )

  return (
    <div className="space-y-6">
      <PageHeader
        title="User Management"
        subtitle={`${users.length} total users`}
        action={
          <button onClick={openAdd} className="btn-primary">
            <Plus size={16} /> Add User
          </button>
        }
      />

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="solid-card rounded-2xl p-4 flex flex-col sm:flex-row gap-3"
      >
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            className="input-base pl-9"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {[
            { value: filterRole,   onChange: setFilterRole,   options: ROLES,    placeholder: 'Role' },
            { value: filterStatus, onChange: setFilterStatus, options: STATUSES, placeholder: 'Status' },
            { value: filterPlan,   onChange: setFilterPlan,   options: PLANS,    placeholder: 'Plan' },
          ].map((f, i) => (
            <div key={i} className="relative">
              <select
                value={f.value}
                onChange={e => f.onChange(e.target.value)}
                className="input-base appearance-none pr-7 pl-3 py-2 text-xs cursor-pointer min-w-[100px]"
              >
                {f.options.map(o => <option key={o} value={o}>{o === 'All' ? f.placeholder + ': All' : o}</option>)}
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
        transition={{ delay: 0.1 }}
        className="solid-card rounded-2xl overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th className="pl-5">User</th>
                <th className="hidden md:table-cell">Role</th>
                <th>Status</th>
                <th className="hidden lg:table-cell">Plan</th>
                <th className="hidden lg:table-cell">Joined</th>
                <th className="text-right pr-5">Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence mode="popLayout">
                {filtered.map((u, i) => (
                  <motion.tr
                    key={u.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: i * 0.02 }}
                    className="group"
                  >
                    <td className="pl-5">
                      <div className="flex items-center gap-3">
                        <Avatar name={u.name} size="md" />
                        <div className="min-w-0">
                          <p className="font-medium text-surface-900 dark:text-surface-100 text-sm truncate">{u.name}</p>
                          <p className="text-xs text-surface-500 dark:text-surface-500 truncate">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="hidden md:table-cell">
                      <span className="text-sm text-surface-700 dark:text-surface-300">{u.role}</span>
                    </td>
                    <td><StatusBadge status={u.status} /></td>
                    <td className="hidden lg:table-cell">
                      <span className="text-xs font-medium text-surface-600 dark:text-surface-400 bg-surface-100 dark:bg-surface-700 px-2 py-1 rounded-lg">{u.plan}</span>
                    </td>
                    <td className="hidden lg:table-cell text-xs text-surface-500">{formatDate(u.joined)}</td>
                    <td className="text-right pr-5">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => openEdit(u)}
                          className="p-1.5 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-700 text-surface-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(u)}
                          className="p-1.5 rounded-lg hover:bg-danger-500/10 text-surface-400 hover:text-danger-500 transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
              {filtered.length === 0 && (
                <tr><td colSpan={6} className="text-center py-12 text-surface-400 text-sm">No users match your filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-surface-100 dark:border-surface-700/50 flex items-center justify-between">
          <p className="text-xs text-surface-400">Showing {filtered.length} of {users.length} users</p>
        </div>
      </motion.div>

      {/* Add/Edit Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editUser ? 'Edit User' : 'Add New User'}>
        <div className="space-y-4">
          <Field label="Full Name" error={formErrors.name}>
            <input value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} placeholder="Jane Smith" className="input-base" />
          </Field>
          <Field label="Email Address" error={formErrors.email}>
            <input value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} placeholder="jane@company.com" className="input-base" />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Role">
              <SelectField value={form.role} onChange={v => setForm(f => ({...f, role: v}))} options={['Admin','Manager','Editor','Viewer']} />
            </Field>
            <Field label="Status">
              <SelectField value={form.status} onChange={v => setForm(f => ({...f, status: v}))} options={['Active','Inactive','Suspended']} />
            </Field>
          </div>
          <Field label="Plan">
            <SelectField value={form.plan} onChange={v => setForm(f => ({...f, plan: v}))} options={['Enterprise','Pro','Starter','Free']} />
          </Field>
          <div className="flex gap-3 pt-2">
            <button onClick={() => setShowModal(false)} className="btn-secondary flex-1">Cancel</button>
            <button onClick={handleSubmit} className="btn-primary flex-1">{editUser ? 'Save Changes' : 'Add User'}</button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirm */}
      <Modal isOpen={!!deleteConfirm} onClose={() => setDeleteConfirm(null)} title="Delete User" size="sm">
        <p className="text-sm text-surface-600 dark:text-surface-400 mb-5">
          Are you sure you want to delete <span className="font-semibold text-surface-900 dark:text-surface-100">{deleteConfirm?.name}</span>? This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <button onClick={() => setDeleteConfirm(null)} className="btn-secondary flex-1">Cancel</button>
          <button onClick={() => handleDelete(deleteConfirm.id)} className="flex-1 inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-danger-500 hover:bg-danger-600 text-white font-medium text-sm transition-colors">
            Delete
          </button>
        </div>
      </Modal>
    </div>
  )
}
