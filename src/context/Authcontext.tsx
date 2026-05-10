import React, { createContext, useContext, useState } from 'react'
import type { AuthContextType, User } from '@/types'

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Simulasi user valid
const VALID_USERS = [
  { username: 'admin', password: 'admin123' },
  { username: 'user', password: 'user123' },
]

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('auth_user')
    return saved ? JSON.parse(saved) : null
  })

  const login = async (username: string, password: string): Promise<boolean> => {
    // Simulasi delay network
    await new Promise(res => setTimeout(res, 800))

    const valid = VALID_USERS.find(
      u => u.username === username && u.password === password
    )

    if (valid) {
      // Simulasi token
      const userData: User = {
        username: valid.username,
        token: btoa(`${valid.username}:${Date.now()}`),
      }
      setUser(userData)
      localStorage.setItem('auth_user', JSON.stringify(userData))
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('auth_user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}