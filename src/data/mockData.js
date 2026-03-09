// ── Analytics ──────────────────────────────────────────────────────────────
export const revenueData = [
  { month: 'Jan', revenue: 42000, target: 40000, lastYear: 32000 },
  { month: 'Feb', revenue: 48500, target: 44000, lastYear: 35000 },
  { month: 'Mar', revenue: 55200, target: 50000, lastYear: 38000 },
  { month: 'Apr', revenue: 51800, target: 52000, lastYear: 41000 },
  { month: 'May', revenue: 62300, target: 58000, lastYear: 44000 },
  { month: 'Jun', revenue: 71000, target: 65000, lastYear: 48000 },
  { month: 'Jul', revenue: 68500, target: 68000, lastYear: 52000 },
  { month: 'Aug', revenue: 79200, target: 72000, lastYear: 55000 },
  { month: 'Sep', revenue: 85600, target: 78000, lastYear: 58000 },
  { month: 'Oct', revenue: 92100, target: 85000, lastYear: 62000 },
  { month: 'Nov', revenue: 98500, target: 90000, lastYear: 67000 },
  { month: 'Dec', revenue: 112000, target: 100000, lastYear: 74000 },
]

export const userGrowthData = [
  { month: 'Jan', newUsers: 1240, active: 8200, churned: 180 },
  { month: 'Feb', newUsers: 1580, active: 9400, churned: 160 },
  { month: 'Mar', newUsers: 1920, active: 10800, churned: 220 },
  { month: 'Apr', newUsers: 1680, active: 11900, churned: 190 },
  { month: 'May', newUsers: 2240, active: 13600, churned: 170 },
  { month: 'Jun', newUsers: 2750, active: 15800, churned: 210 },
  { month: 'Jul', newUsers: 2460, active: 17400, churned: 240 },
  { month: 'Aug', newUsers: 3120, active: 19800, churned: 200 },
  { month: 'Sep', newUsers: 3580, active: 22400, churned: 180 },
  { month: 'Oct', newUsers: 3980, active: 25600, churned: 220 },
  { month: 'Nov', newUsers: 4240, active: 28900, churned: 190 },
  { month: 'Dec', newUsers: 4800, active: 32800, churned: 170 },
]

export const trafficData = [
  { name: 'Direct',    value: 35, color: '#3b82f6' },
  { name: 'Organic',   value: 28, color: '#8b5cf6' },
  { name: 'Referral',  value: 18, color: '#22c55e' },
  { name: 'Social',    value: 12, color: '#f97316' },
  { name: 'Email',     value: 7,  color: '#06b6d4' },
]

export const subscriptionData = [
  { name: 'Enterprise', value: 22, color: '#3b82f6' },
  { name: 'Pro',        value: 38, color: '#8b5cf6' },
  { name: 'Starter',    value: 28, color: '#22c55e' },
  { name: 'Free',       value: 12, color: '#94a3b8' },
]

export const weeklyActivity = [
  { day: 'Mon', sessions: 4200, pageViews: 18000 },
  { day: 'Tue', sessions: 5100, pageViews: 22000 },
  { day: 'Wed', sessions: 4800, pageViews: 20000 },
  { day: 'Thu', sessions: 5600, pageViews: 24500 },
  { day: 'Fri', sessions: 5200, pageViews: 22800 },
  { day: 'Sat', sessions: 2900, pageViews: 12400 },
  { day: 'Sun', sessions: 2200, pageViews: 9600 },
]

// ── Stat Cards ─────────────────────────────────────────────────────────────
export const statCards = [
  {
    id: 1,
    title: 'Total Users',
    value: '32,847',
    change: '+12.5%',
    trend: 'up',
    period: 'vs last month',
    color: 'blue',
    icon: 'Users',
  },
  {
    id: 2,
    title: 'Active Users',
    value: '28,391',
    change: '+8.2%',
    trend: 'up',
    period: 'vs last month',
    color: 'violet',
    icon: 'UserCheck',
  },
  {
    id: 3,
    title: 'Total Revenue',
    value: '$112,400',
    change: '+19.1%',
    trend: 'up',
    period: 'vs last month',
    color: 'green',
    icon: 'DollarSign',
  },
  {
    id: 4,
    title: 'Monthly Growth',
    value: '13.8%',
    change: '+2.4%',
    trend: 'up',
    period: 'vs last month',
    color: 'orange',
    icon: 'TrendingUp',
  },
  {
    id: 5,
    title: 'Subscriptions',
    value: '4,291',
    change: '-1.8%',
    trend: 'down',
    period: 'vs last month',
    color: 'cyan',
    icon: 'CreditCard',
  },
]

// ── Users ──────────────────────────────────────────────────────────────────
export const usersData = [
  { id: 1,  name: 'Sophia Reeves',   email: 'sophia@acme.com',     role: 'Admin',       status: 'Active',    plan: 'Enterprise', joined: '2024-01-15', avatar: 'SR' },
  { id: 2,  name: 'Marcus Chen',     email: 'marcus@delta.io',     role: 'Editor',      status: 'Active',    plan: 'Pro',         joined: '2024-02-03', avatar: 'MC' },
  { id: 3,  name: 'Layla Hassan',    email: 'layla@orbit.co',      role: 'Viewer',      status: 'Inactive',  plan: 'Starter',     joined: '2024-02-18', avatar: 'LH' },
  { id: 4,  name: 'James Whitfield', email: 'james@nova.dev',      role: 'Manager',     status: 'Active',    plan: 'Enterprise',  joined: '2024-03-07', avatar: 'JW' },
  { id: 5,  name: 'Priya Nair',      email: 'priya@stellar.co',    role: 'Editor',      status: 'Active',    plan: 'Pro',         joined: '2024-03-22', avatar: 'PN' },
  { id: 6,  name: 'Ethan Brooks',    email: 'ethan@apex.io',       role: 'Admin',       status: 'Suspended', plan: 'Pro',         joined: '2024-04-01', avatar: 'EB' },
  { id: 7,  name: 'Aisha Johnson',   email: 'aisha@luminary.com',  role: 'Viewer',      status: 'Active',    plan: 'Free',        joined: '2024-04-14', avatar: 'AJ' },
  { id: 8,  name: 'Oliver Smith',    email: 'oliver@vortex.dev',   role: 'Manager',     status: 'Active',    plan: 'Enterprise',  joined: '2024-05-09', avatar: 'OS' },
  { id: 9,  name: 'Camille Dubois',  email: 'camille@zenith.fr',   role: 'Editor',      status: 'Active',    plan: 'Pro',         joined: '2024-05-21', avatar: 'CD' },
  { id: 10, name: 'Ryan Torres',     email: 'ryan@pulse.io',       role: 'Viewer',      status: 'Inactive',  plan: 'Starter',     joined: '2024-06-02', avatar: 'RT' },
  { id: 11, name: 'Nina Patel',      email: 'nina@crystal.dev',    role: 'Admin',       status: 'Active',    plan: 'Enterprise',  joined: '2024-06-18', avatar: 'NP' },
  { id: 12, name: 'Kenji Watanabe',  email: 'kenji@sakura.jp',     role: 'Editor',      status: 'Active',    plan: 'Pro',         joined: '2024-07-05', avatar: 'KW' },
  { id: 13, name: 'Sara Lindqvist',  email: 'sara@nordic.se',      role: 'Viewer',      status: 'Active',    plan: 'Free',        joined: '2024-07-19', avatar: 'SL' },
  { id: 14, name: 'Diego Morales',   email: 'diego@sol.mx',        role: 'Manager',     status: 'Suspended', plan: 'Starter',     joined: '2024-08-03', avatar: 'DM' },
  { id: 15, name: 'Fatima Al-Zahra', email: 'fatima@crescent.ae',  role: 'Editor',      status: 'Active',    plan: 'Pro',         joined: '2024-08-17', avatar: 'FA' },
]

// ── Transactions ───────────────────────────────────────────────────────────
export const transactionsData = [
  { id: 'TXN-001', user: 'Sophia Reeves',   amount: 299.00, status: 'Success',  type: 'Subscription', date: '2024-12-01', method: 'Visa ••4242' },
  { id: 'TXN-002', user: 'Marcus Chen',     amount: 99.00,  status: 'Success',  type: 'Subscription', date: '2024-12-01', method: 'Mastercard ••5555' },
  { id: 'TXN-003', user: 'Layla Hassan',    amount: 29.00,  status: 'Pending',  type: 'Subscription', date: '2024-12-02', method: 'PayPal' },
  { id: 'TXN-004', user: 'James Whitfield', amount: 299.00, status: 'Success',  type: 'Subscription', date: '2024-12-02', method: 'Visa ••4242' },
  { id: 'TXN-005', user: 'Priya Nair',      amount: 99.00,  status: 'Failed',   type: 'Upgrade',      date: '2024-12-03', method: 'Amex ••3782' },
  { id: 'TXN-006', user: 'Ethan Brooks',    amount: 99.00,  status: 'Refunded', type: 'Subscription', date: '2024-12-03', method: 'Visa ••4242' },
  { id: 'TXN-007', user: 'Aisha Johnson',   amount: 0.00,   status: 'Success',  type: 'Free Trial',   date: '2024-12-04', method: 'None' },
  { id: 'TXN-008', user: 'Oliver Smith',    amount: 299.00, status: 'Success',  type: 'Renewal',      date: '2024-12-04', method: 'Visa ••1234' },
  { id: 'TXN-009', user: 'Camille Dubois',  amount: 99.00,  status: 'Success',  type: 'Subscription', date: '2024-12-05', method: 'Stripe' },
  { id: 'TXN-010', user: 'Ryan Torres',     amount: 29.00,  status: 'Pending',  type: 'Subscription', date: '2024-12-05', method: 'PayPal' },
  { id: 'TXN-011', user: 'Nina Patel',      amount: 299.00, status: 'Success',  type: 'Renewal',      date: '2024-12-06', method: 'Mastercard ••7777' },
  { id: 'TXN-012', user: 'Kenji Watanabe',  amount: 99.00,  status: 'Failed',   type: 'Upgrade',      date: '2024-12-06', method: 'Visa ••8888' },
  { id: 'TXN-013', user: 'Sara Lindqvist',  amount: 0.00,   status: 'Success',  type: 'Free Trial',   date: '2024-12-07', method: 'None' },
  { id: 'TXN-014', user: 'Diego Morales',   amount: 29.00,  status: 'Refunded', type: 'Subscription', date: '2024-12-07', method: 'PayPal' },
  { id: 'TXN-015', user: 'Fatima Al-Zahra', amount: 99.00,  status: 'Success',  type: 'Subscription', date: '2024-12-08', method: 'Visa ••4242' },
]

// ── Reports ────────────────────────────────────────────────────────────────
export const reportsData = [
  { id: 1, title: 'Monthly Revenue Report',    category: 'Finance',    date: '2024-12-01', size: '2.4 MB', status: 'Ready',      format: 'PDF' },
  { id: 2, title: 'User Acquisition Analysis', category: 'Marketing',  date: '2024-11-28', size: '1.8 MB', status: 'Ready',      format: 'XLSX' },
  { id: 3, title: 'Churn Rate Deep Dive',      category: 'Analytics',  date: '2024-11-25', size: '3.1 MB', status: 'Processing', format: 'PDF' },
  { id: 4, title: 'Q4 Performance Summary',    category: 'Finance',    date: '2024-11-20', size: '5.2 MB', status: 'Ready',      format: 'PDF' },
  { id: 5, title: 'Feature Adoption Metrics',  category: 'Product',    date: '2024-11-18', size: '0.9 MB', status: 'Ready',      format: 'CSV' },
  { id: 6, title: 'Infrastructure Cost Audit', category: 'Operations', date: '2024-11-15', size: '1.2 MB', status: 'Ready',      format: 'XLSX' },
  { id: 7, title: 'Support Ticket Analysis',   category: 'Support',    date: '2024-11-12', size: '2.7 MB', status: 'Ready',      format: 'PDF' },
  { id: 8, title: 'Marketing Campaign ROI',    category: 'Marketing',  date: '2024-11-08', size: '4.1 MB', status: 'Ready',      format: 'PDF' },
]

// ── Notifications ──────────────────────────────────────────────────────────
export const notificationsData = [
  { id: 1, type: 'success', message: 'New subscription from Omega Corp', time: '2 min ago', read: false },
  { id: 2, type: 'warning', message: 'Server load at 78% — monitor closely', time: '15 min ago', read: false },
  { id: 3, type: 'info',    message: 'Marcus Chen updated their profile', time: '1 hr ago', read: false },
  { id: 4, type: 'danger',  message: 'Payment failed for TXN-005', time: '2 hr ago', read: true },
  { id: 5, type: 'success', message: 'Monthly report generated successfully', time: '5 hr ago', read: true },
  { id: 6, type: 'info',    message: 'System maintenance scheduled for Dec 15', time: '1 day ago', read: true },
]
