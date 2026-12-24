import { supabase } from './supabase'
import api from './api'

export async function registerUser(userData) {
  const { data, error } = await supabase.auth.signUp({
    email: userData.email,
    password: userData.password,
    options: {
      data: {
        name: userData.name,
      },
    },
  })

  if (error) throw error
  return data
}

export async function loginUser(credentials) {
  const { data, error } = await supabase.auth.signInWithPassword(credentials)
  if (error) throw error
  return data
}

export async function logoutUser() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

export async function getCurrentUser() {
  const {
    data: { session },
  } = await supabase.auth.getSession()

  if (!session) return null

  try {
    const response = await api.get('/auth/me')
    return response.data?.user || session.user
  } catch {
    return session.user
  }
}
