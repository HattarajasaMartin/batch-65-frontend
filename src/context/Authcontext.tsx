import { createContext, useContext, useState, ReactNode } from 'react'
import { User } from '../types'

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => boolean
  register: (name: string, email: string, password: string) => boolean
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const USERS_KEY = 'movie_app_users'
const SESSION_KEY = 'movie_app_session'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const s = localStorage.getItem(SESSION_KEY)
    return s ? JSON.parse(s) : null
  })

  const getUsers = (): User[] => {
    const u = localStorage.getItem(USERS_KEY)
    return u ? JSON.parse(u) : []
  }

  const register = (name: string, email: string, password: string): boolean => {
    const users = getUsers()
    if (users.find(u => u.email === email)) return false
    const newUser = { name, email, password }
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]))
    localStorage.setItem(SESSION_KEY, JSON.stringify(newUser))
    setUser(newUser)
    return true
  }

  const login = (email: string, password: string): boolean => {
    const users = getUsers()
    const found = users.find(u => u.email === email && u.password === password)
    if (!found) return false
    localStorage.setItem(SESSION_KEY, JSON.stringify(found))
    setUser(found)
    return true
  }

  const logout = () => {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be inside AuthProvider')
  return ctx
}