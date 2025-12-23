import { create } from 'zustand'
import axios from 'axios'

const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('user')) || null,
  token: localStorage.getItem('token') || null,
  login: async (credentials) => {
    const resp = await axios.post('/api/auth/login', credentials).catch(() => null)
    if (resp && resp.data) {
      const { token, user } = resp.data
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))
      set({ user, token })
      return
    }
    throw new Error('Login failed')
  },
  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    set({ user: null, token: null })
  }
}))

export { useAuthStore }
