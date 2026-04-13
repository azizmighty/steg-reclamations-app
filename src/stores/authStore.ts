import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { User, UserRole } from '@/types'
import { authService } from '@/services/authService'

interface AuthState {
  token: string | null
  refreshToken: string | null
  user: User | null
  isLoading: boolean
  error: string | null
  isAuthenticated: boolean

  // Actions
  setToken: (token: string) => void
  setUser: (user: User) => void
  login: (email: string, password: string) => Promise<void>
  loginAsClient: (meterNumber: string, cin: string) => Promise<void>
  logout: () => void
  checkAuth: () => Promise<void>
  clearError: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      refreshToken: null,
      user: null,
      isLoading: false,
      error: null,
      isAuthenticated: false,

      setToken: (token: string) => set({ token }),

      setUser: (user: User) => set({ user }),

      login: async (email: string, password: string) => {
        set({ isLoading: true, error: null })
        try {
          const response = await authService.login(email, password)
          set({
            token: response.token,
            refreshToken: response.refreshToken,
            user: response.user,
            isAuthenticated: true,
            isLoading: false,
          })
        } catch (error: any) {
          set({
            error: error.response?.data?.message || 'Login failed',
            isLoading: false,
          })
          throw error
        }
      },

      loginAsClient: async (meterNumber: string, cin: string) => {
        set({ isLoading: true, error: null })
        try {
          const response = await authService.loginAsClient(meterNumber, cin)
          set({
            token: response.token,
            refreshToken: response.refreshToken,
            user: response.user,
            isAuthenticated: true,
            isLoading: false,
          })
        } catch (error: any) {
          set({
            error: error.response?.data?.message || 'Login failed',
            isLoading: false,
          })
          throw error
        }
      },

      logout: () => {
        set({
          token: null,
          refreshToken: null,
          user: null,
          isAuthenticated: false,
          error: null,
        })
      },

      checkAuth: async () => {
        const token = localStorage.getItem('auth-storage')
        if (!token) {
          set({ isAuthenticated: false })
          return
        }

        try {
          const isValid = await authService.verifyToken()
          set({ isAuthenticated: isValid })
          if (!isValid) {
            set({ token: null, refreshToken: null, user: null })
          }
        } catch {
          set({ isAuthenticated: false, token: null, refreshToken: null, user: null })
        }
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        token: state.token,
        refreshToken: state.refreshToken,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)