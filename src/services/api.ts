import axios, { AxiosInstance, AxiosError } from 'axios'
import { useAuthStore } from '@/stores/authStore'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

class ApiClient {
  private client: AxiosInstance
  private refreshTokenPromise: Promise<string> | null = null

  constructor() {
    this.client = axios.create({
      baseURL: API_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    })

    // Request interceptor - add token to headers
    this.client.interceptors.request.use(
      (config) => {
        const token = useAuthStore.getState().token
        if (token) {
          config.headers.Authorization = `Bearer ${token}`
        }
        return config
      },
      (error) => Promise.reject(error)
    )

    // Response interceptor - handle token refresh
    this.client.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        const originalRequest = error.config as any

        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true

          try {
            // Only one refresh token request at a time
            if (!this.refreshTokenPromise) {
              this.refreshTokenPromise = this.doRefreshToken()
            }

            const newToken = await this.refreshTokenPromise
            this.refreshTokenPromise = null

            originalRequest.headers.Authorization = `Bearer ${newToken}`
            return this.client(originalRequest)
          } catch (refreshError) {
            useAuthStore.getState().logout()
            return Promise.reject(refreshError)
          }
        }

        return Promise.reject(error)
      }
    )
  }

  private async doRefreshToken(): Promise<string> {
    const { refreshToken, setToken } = useAuthStore.getState()
    if (!refreshToken) throw new Error('No refresh token available')

    const response = await this.client.post('/auth/refresh', { refreshToken })
    const { token } = response.data
    setToken(token)
    return token
  }

  getClient() {
    return this.client
  }
}

export const apiClient = new ApiClient()
export default apiClient.getClient()