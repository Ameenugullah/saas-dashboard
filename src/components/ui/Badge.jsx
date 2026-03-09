import { cn } from '../../utils/helpers'

const variants = {
  success:  'badge-success',
  warning:  'badge-warning',
  danger:   'badge-danger',
  info:     'badge-info',
  neutral:  'badge-neutral',
}

export default function Badge({ children, variant = 'neutral', className }) {
  return (
    <span className={cn(variants[variant] || variants.neutral, className)}>
      {children}
    </span>
  )
}

export function StatusBadge({ status }) {
  const map = {
    'Active':    { variant: 'success', label: 'Active' },
    'Inactive':  { variant: 'neutral', label: 'Inactive' },
    'Suspended': { variant: 'danger',  label: 'Suspended' },
    'Success':   { variant: 'success', label: 'Success' },
    'Pending':   { variant: 'warning', label: 'Pending' },
    'Failed':    { variant: 'danger',  label: 'Failed' },
    'Refunded':  { variant: 'info',    label: 'Refunded' },
    'Ready':     { variant: 'success', label: 'Ready' },
    'Processing':{ variant: 'warning', label: 'Processing' },
  }
  const config = map[status] || { variant: 'neutral', label: status }
  return <Badge variant={config.variant}>{config.label}</Badge>
}
