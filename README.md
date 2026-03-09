# Aminci — SaaS Admin Dashboard

A production-ready, enterprise-grade SaaS Admin Dashboard built with React, Vite, TailwindCSS, and Framer Motion.

![Aminci Dashboard](https://via.placeholder.com/1200x600/0f172a/3b82f6?text=Aminci+Dashboard)

---

## ✨ Features

### Core Pages
- **Login & Register** — Split-screen auth with animated form validation, demo login, and plan selection
- **Dashboard** — Animated KPI cards, revenue area chart, user growth bar chart, traffic pie chart, and activity feed
- **Analytics** — Deep-dive charts: revenue vs target line chart, active user growth, subscription distribution, weekly sessions
- **User Management** — Full CRUD table with search, multi-filter, add/edit modal, and delete confirmation
- **Transactions** — Payment table with status badges, CSV export, sort, and filter
- **Reports** — Downloadable report cards with category/date filters and format badges
- **Settings** — Tabbed settings: Profile, Notifications toggles, Security (2FA + sessions), Appearance (theme), Preferences

### Global
- 🌗 **Dark / Light Mode** — Persistent via `localStorage`, smooth CSS transitions, system preference detection
- 📱 **Fully Responsive** — Mobile drawer sidebar, adaptive layouts, mobile-first design
- ✨ **Framer Motion** — Page transitions, staggered card reveals, modal animations, sidebar collapse
- 🎨 **Design System** — Custom Tailwind tokens, glassmorphism cards, gradient meshes, premium typography (DM Sans + Syne)

---

## 🛠 Tech Stack

| Technology       | Purpose                        |
|------------------|-------------------------------|
| React 18         | UI library                    |
| Vite 5           | Build tool & dev server       |
| TailwindCSS 3    | Utility-first CSS             |
| React Router 6   | Client-side routing           |
| Framer Motion 11 | Animations & transitions      |
| Recharts 2       | Charts & data visualizations  |
| Lucide React     | Icon system                   |
| Context API      | Theme & auth state management |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── DashboardLayout.jsx   # Main app shell
│   │   ├── Sidebar.jsx           # Collapsible nav sidebar
│   │   ├── Topbar.jsx            # Header with search, theme, notifications
│   │   └── ProtectedRoute.jsx    # Auth guard HOC
│   └── ui/
│       ├── StatCard.jsx          # KPI metric cards
│       ├── Badge.jsx             # Status + variant badges
│       ├── Avatar.jsx            # User avatar with initials
│       ├── Modal.jsx             # Animated dialog
│       └── PageHeader.jsx        # Page title component
├── context/
│   ├── ThemeContext.jsx          # Dark/light mode state
│   └── AuthContext.jsx          # Auth state (login/logout)
├── data/
│   └── mockData.js              # All sample data
├── hooks/
│   ├── useLocalStorage.js       # localStorage hook
│   └── useDebounce.js           # Debounce hook
├── pages/
│   ├── Dashboard.jsx
│   ├── Analytics.jsx
│   ├── Users.jsx
│   ├── Reports.jsx
│   ├── Transactions.jsx
│   ├── Settings.jsx
│   ├── Login.jsx
│   └── Register.jsx
├── utils/
│   └── helpers.js               # Formatters, utilities
├── App.jsx                      # Route definitions
├── main.jsx                     # App entry point
└── index.css                    # Global styles + Tailwind layers
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm 9+ (or pnpm / yarn)

### Installation

```bash
# 1. Clone or extract the project
cd saas-dashboard

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

The app will be running at **http://localhost:5173**

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🔑 Demo Credentials

On the Login page, click **"Try Demo Account"** to instantly log in, or enter any valid email + 6+ character password.

---

## 🎨 Design Tokens

The design system is configured in `tailwind.config.js`:

- **Font families**: `DM Sans` (body), `Syne` (display/headings), `JetBrains Mono` (code)
- **Color palette**: `brand` (blue), `surface` (neutral), `accent` (violet), `success`, `warning`, `danger`
- **Shadows**: `glow`, `card`, `glass` variants for both light and dark modes
- **Animations**: `fade-in`, `slide-up`, `slide-in-r`, `pulse-slow`

---

## 🌗 Theme System

Theme is managed globally via `ThemeContext`:

```jsx
import { useTheme } from './context/ThemeContext'

const { theme, toggleTheme, isDark } = useTheme()
```

- Defaults to system preference on first visit
- Persists in `localStorage` under key `nexus-theme`
- Toggles `dark` class on `<html>` element (Tailwind `darkMode: 'class'`)
- Smooth CSS transitions on all color properties

---

## 📦 GitHub Push Ready

This project uses **only Context API** — no external state libraries that could cause conflicts.  
All dependencies are stable and pinned. Safe to push, pull, and deploy.

```bash
git init
git add .
git commit -m "Initial commit: Aminci SaaS Dashboard"
git remote add origin https://github.com/your-username/saas-dashboard.git
git push -u origin main
```

---

## 🚢 Deployment

**Vercel (recommended)**
```bash
npm i -g vercel
vercel
```

**Netlify**
```bash
npm run build
# Upload dist/ folder to Netlify
```

**GitHub Pages**
```bash
# Add to vite.config.js: base: '/saas-dashboard/'
npm run build
```

---

## 📄 License

MIT — free to use for personal and commercial projects.
