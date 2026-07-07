import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { authService, type LoginPayload, type RegisterPayload } from '../services/authService'
import { getApiErrorMessage } from '../services/apiClient'

export type AppUser = {
  id?: string
  _id?: string
  name?: string
  email?: string
  role?: 'User' | 'Artist' | string
  avatarUrl?: string
  joinedAt?: string
}

type AuthContextValue = {
  user: AppUser | null
  role: 'User' | 'Artist' | null
  isAuthenticated: boolean
  loading: boolean
  error: string | null
  login: (payload: LoginPayload) => Promise<void>
  register: (payload: RegisterPayload) => Promise<void>
  logout: () => Promise<void>
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const role = useMemo(() => {
    if (!user?.role) return null
    return user.role === 'Artist' ? 'Artist' : 'User'
  }, [user?.role])

  const refreshUser = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const me = await authService.getCurrentUser()
      setUser(me)
    } catch (e) {
      setUser(null)
      setError(getApiErrorMessage(e))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refreshUser().catch(() => {
      // error state already handled
    })
  }, [refreshUser])

  const login = useCallback(
    async (payload: LoginPayload) => {
      setLoading(true)
      setError(null)
      try {
        await authService.login(payload)
        await refreshUser()
      } catch (e) {
        setError(getApiErrorMessage(e))
        throw e
      } finally {
        setLoading(false)
      }
    },
    [refreshUser],
  )

  const register = useCallback(
    async (payload: RegisterPayload) => {
      setLoading(true)
      setError(null)
      try {
        await authService.register(payload)
        await refreshUser()
      } catch (e) {
        setError(getApiErrorMessage(e))
        throw e
      } finally {
        setLoading(false)
      }
    },
    [refreshUser],
  )

  const logout = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      await authService.logout()
    } finally {
      setUser(null)
      setLoading(false)
    }
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      role,
      isAuthenticated: !!user,
      loading,
      error,
      login,
      register,
      logout,
      refreshUser,
    }),
    [error, login, logout, refreshUser, role, user, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

