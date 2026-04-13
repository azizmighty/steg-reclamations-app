import api from './api'
import { AuthResponse, User } from '../types'

export const authService = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await api.post('/auth/login', { email, password })
    return response.data
  },

  loginAsClient: async (meterNumber: string, cin: string): Promise<AuthResponse> => {
    const response = await api.post('/auth/login/client', { meterNumber, cin })
    return response.data
  },

  register: async (data: {
    email: string
    password: string
    firstName: string
    lastName: string
    meterNumber?: string
    region?: string
  }): Promise<AuthResponse> => {
    const response = await api.post('/auth/register', data)
    return response.data
  },

  refresh: async (refreshToken: string): Promise<AuthResponse> => {
    const response = await api.post('/auth/refresh', { refreshToken })
    return response.data
  },

  getCurrentUser: async (): Promise<User> => {
    const response = await api.get('/auth/me')
    return response.data
  },

  logout: async (): Promise<void> => {
    await api.post('/auth/logout')
  },

  verifyToken: async (): Promise<boolean> => {
    try {
      await api.get('/auth/verify')
      return true
    } catch {
      return false
    }
  },
}