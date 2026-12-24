import { useState } from 'react'

import { AuthContext } from './authContextValue'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  const login = async (email, password) => {
    setLoading(true)

    try {
      if (
        typeof email !== 'string' ||
        !email.trim() ||
        typeof password !== 'string' ||
        !password
      ) {
        throw new Error('Email and password are required.')
      }

      const normalizedEmail = email.trim()
      const mockUser = {
        id: '1',
        name: normalizedEmail.split('@')[0],
        email: normalizedEmail,
      }

      setUser(mockUser)
      return mockUser
    } finally {
      setLoading(false)
    }
  }

  const register = async (name, email, password) => {
    setLoading(true)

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

      const mockUser = {
        id: '1',
        name: name.trim(),
        email: email.trim(),
      }

      setUser(mockUser)
      return mockUser
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
  }

  const isAuthenticated = Boolean(user)

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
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
