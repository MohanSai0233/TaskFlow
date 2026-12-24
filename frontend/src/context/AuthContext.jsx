import { useEffect, useState } from 'react'

import { AuthContext } from './authContextValue'
import {
  getCurrentUser,
  loginUser,
  registerUser,
} from '../services/authService'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(() =>
    Boolean(sessionStorage.getItem('taskflow_token')),
  )
  const [authError, setAuthError] = useState('')

  useEffect(() => {
    let cancelled = false
    const token = sessionStorage.getItem('taskflow_token')

    if (!token) {
      return undefined
    }

    const restoreSession = async () => {
      try {
        const response = await getCurrentUser()
        if (!response.user) {
          throw new Error('Backend response must contain a user.')
        }
        if (!cancelled) {
          setUser(response.user)
          setAuthError('')
        }
      } catch (error) {
        if (!cancelled) {
          if (error.response?.status === 401) {
            sessionStorage.removeItem('taskflow_token')
          }
          setUser(null)
          setAuthError(
            error.response?.data?.message ||
              'Unable to restore your session. Please log in again.',
          )
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    restoreSession()

    return () => {
      cancelled = true
    }
  }, [])

  const login = async (email, password) => {
    setLoading(true)
    setAuthError('')

    try {
      if (typeof email !== 'string' || !email.trim() || typeof password !== 'string' || !password) {
        throw new Error('Email and password are required.')
      }

      const response = await loginUser({ email: email.trim(), password })
      return saveSession(response)
    } finally {
      setLoading(false)
    }
  }

  const register = async (name, email, password) => {
    setLoading(true)
    setAuthError('')

    try {
      if (
        typeof name !== 'string' ||
        !name.trim() ||
        typeof email !== 'string' ||
        !email.trim() ||
        typeof password !== 'string' ||
        !password
      ) {
        throw new Error('All fields are required.')
      }

      const response = await registerUser({
        name: name.trim(),
        email: email.trim(),
        password,
      })
      return saveSession(response)
    } finally {
      setLoading(false)
    }
  }

  const saveSession = (response) => {
    if (!response?.token || !response.user) {
      throw new Error('Backend response must contain user and token.')
    }

    sessionStorage.setItem('taskflow_token', response.token)
    setUser(response.user)
    setAuthError('')
    return response.user
  }

  const logout = () => {
    sessionStorage.removeItem('taskflow_token')
    setUser(null)
    setAuthError('')
  }

  const isAuthenticated = Boolean(user)

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        authError,
        isAuthenticated,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
