import api from './api'
import { DashboardStats, ReclamationsByType, ReclamationsTrendData } from '../types'

export const statsService = {
  getDashboardStats: async (): Promise<DashboardStats> => {
    const response = await api.get('/stats/dashboard')
    return response.data
  },

  getReclamationsByType: async (): Promise<ReclamationsByType[]> => {
    const response = await api.get('/stats/by-type')
    return response.data
  },

  getReclamationsTrend: async (days: number = 30): Promise<ReclamationsTrendData[]> => {
    const response = await api.get('/stats/trend', { params: { days } })
    return response.data
  },

  getReclamationsByRegion: async (): Promise<Array<{ region: string; count: number }>> => {
    const response = await api.get('/stats/by-region')
    return response.data
  },

  getAverageResolutionTime: async (): Promise<{ days: number }> => {
    const response = await api.get('/stats/avg-resolution-time')
    return response.data
  },
}