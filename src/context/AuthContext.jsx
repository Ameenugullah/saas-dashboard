import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(undefined)

const DEMO_USER = {
  id: '1',
  name: 'Alex Morgan',
  email: 'alex@aminci.io',
  role: 'Super Admin',
  avatar: null,
  plan: 'Enterprise',
  joinedAt: '2023-01-15',
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = sessionStorage.getItem('nexus-user')
    return stored ? JSON.parse(stored) : null
  })

  const login = (email, _password) => {
    // Simulate login — accepts any credentials
    const loggedIn = { ...DEMO_USER, email }
    setUser(loggedIn)
    sessionStorage.setItem('nexus-user', JSON.stringify(loggedIn))
    return Promise.resolve(loggedIn)
  }

  const register = (name, email, _password) => {
    const newUser = { ...DEMO_USER, name, email }
    setUser(newUser)
    sessionStorage.setItem('nexus-user', JSON.stringify(newUser))
    return Promise.resolve(newUser)
  }

  const logout = () => {
    setUser(null)
    sessionStorage.removeItem('nexus-user')
  }

  const updateUser = (updates) => {
    const updated = { ...user, ...updates }
    setUser(updated)
    sessionStorage.setItem('nexus-user', JSON.stringify(updated))
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateUser, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
