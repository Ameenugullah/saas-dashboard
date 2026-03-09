// eslint-disable-next-line react-refresh/only-export-components
import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(undefined)

const DEMO_USER = {
  id: '1',
  name: 'Abdulmalik Aminu',
  email: 'abdulmalik@aminci.io',
  role: 'Super Admin',
  avatar: null,
  plan: 'Enterprise',
  joinedAt: '2023-01-15',
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = sessionStorage.getItem('aminci-user')
    return stored ? JSON.parse(stored) : null
  })

  // eslint-disable-next-line no-unused-vars
const login = (email, _password) => {
    const loggedIn = { ...DEMO_USER, email }
    setUser(loggedIn)
    sessionStorage.setItem('aminci-user', JSON.stringify(loggedIn))
    return Promise.resolve(loggedIn)
  }

 // eslint-disable-next-line no-unused-vars
const register = (name, email, _password) => {
    const newUser = { ...DEMO_USER, name, email }
    setUser(newUser)
    sessionStorage.setItem('aminci-user', JSON.stringify(newUser))
    return Promise.resolve(newUser)
  }

  const logout = () => {
    setUser(null)
    sessionStorage.removeItem('aminci-user')
  }

  const updateUser = (updates) => {
    const updated = { ...user, ...updates }
    setUser(updated)
    sessionStorage.setItem('aminci-user', JSON.stringify(updated))
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateUser, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
// eslint-disable react-refresh/only-export-components