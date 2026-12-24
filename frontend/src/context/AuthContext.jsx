import { useEffect, useState } from 'react'

import { AuthContext } from './authContextValue'
import {
  getCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
} from '../services/authService'
import { supabase } from '../services/supabase'

const normalizeUser = (user) => {
  if (!user) return null

  return {
    ...user,
    id: user.id,
    name: user.user_metadata?.name || user.name || user.email || 'User',
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [authError, setAuthError] = useState('')

  useEffect(() => {
    let cancelled = false

    const restoreSession = async () => {
      try {
        const currentUser = await getCurrentUser()
        if (!cancelled) setUser(normalizeUser(currentUser))
      } catch (error) {
        if (!cancelled) setAuthError(error.message || 'Unable to restore session.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    void restoreSession()
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!cancelled) setUser(normalizeUser(session?.user))
    })

    return () => {
      cancelled = true
      subscription.unsubscribe()
    }
  }, [])

  const login = async (email, password) => {
    setLoading(true)
    setAuthError('')
    try {
      const response = await loginUser({ email: email.trim(), password })
      const currentUser = response.user
      if (!currentUser) throw new Error('Login did not return a user.')
      setUser(normalizeUser(currentUser))
      return currentUser
    } catch (error) {
      setAuthError(error.message || 'Unable to log in.')
      throw error
    } finally {
      setLoading(false)
    }
  }

  const register = async (name, email, password) => {
    setLoading(true)
    setAuthError('')
    try {
      const response = await registerUser({
        name: name.trim(),
        email: email.trim(),
        password,
      })
      setUser(response.session ? normalizeUser(response.user) : null)
      return response.user
    } catch (error) {
      setAuthError(error.message || 'Unable to register.')
      throw error
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    await logoutUser()
    setUser(null)
    setAuthError('')
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        authError,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
