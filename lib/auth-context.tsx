"use client"

import React, { createContext, useState, useCallback } from "react"

export interface AuthUser {
  id: string
  email: string
  role: "admin" | "faculty" | "student"
  name: string
  department?: string
}

interface AuthContextType {
  user: AuthUser | null
  loading: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(false)

  const login = useCallback(async (email: string, password: string) => {
    setLoading(true)
    // Demo credentials
    const mockUsers: Record<string, AuthUser> = {
      "admin@college.edu": {
        id: "admin1",
        email: "admin@college.edu",
        role: "admin",
        name: "Admin User",
      },
      "prof.sharma@college.edu": {
        id: "fac1",
        email: "prof.sharma@college.edu",
        role: "faculty",
        name: "Dr. Sharma",
        department: "CS",
      },
      "student@college.edu": {
        id: "stu1",
        email: "student@college.edu",
        role: "student",
        name: "Raj Kumar",
        department: "CS",
      },
    }

    await new Promise((resolve) => setTimeout(resolve, 500))

    if (mockUsers[email] && password === "password") {
      const userData = mockUsers[email]
      setUser(userData)
      localStorage.setItem("auth-user", JSON.stringify(userData))
      setLoading(false)
      return true
    }

    setLoading(false)
    return false
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem("auth-user")
  }, [])

  React.useEffect(() => {
    // Restore user on mount
    const stored = localStorage.getItem("auth-user")
    if (stored) {
      setUser(JSON.parse(stored))
    }
  }, [])

  return <AuthContext.Provider value={{ user, loading, login, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = React.useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
