import { create } from 'zustand'
import { DashboardStats, ReclamationsByType, ReclamationsTrendData } from '@/types'
import { statsService } from '@/services/statsService'

interface StatsState {
  stats: DashboardStats | null
  byType: ReclamationsByType[]
  trend: ReclamationsTrendData[]
  byRegion: Array<{ region: string; count: number }>
  avgResolutionTime: number
  isLoading: boolean
  error: string | null
  lastUpdated: Date | null

  // Actions
  fetchDashboardStats: () => Promise<void>
  fetchReclamationsByType: () => Promise<void>
  fetchTrend: (days?: number) => Promise<void>
  fetchByRegion: () => Promise<void>
  fetchAll: () => Promise<void>
  clearError: () => void
}

export const useStatsStore = create<StatsState>((set, get) => ({
  stats: null,
  byType: [],
  trend: [],
  byRegion: [],
  avgResolutionTime: 0,
  isLoading: false,
  error: null,
  lastUpdated: null,

  fetchDashboardStats: async () => {
    set({ isLoading: true, error: null })
    try {
      const stats = await statsService.getDashboardStats()
      set({
        stats,
        isLoading: false,
        lastUpdated: new Date(),
      })
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Failed to fetch stats',
        isLoading: false,
      })
    }
  },

  fetchReclamationsByType: async () => {
    set({ isLoading: true, error: null })
    try {
      const byType = await statsService.getReclamationsByType()
      set({
        byType,
        isLoading: false,
      })
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Failed to fetch type stats',
        isLoading: false,
      })
    }
  },

  fetchTrend: async (days = 30) => {
    set({ isLoading: true, error: null })
    try {
      const trend = await statsService.getReclamationsTrend(days)
      set({
        trend,
        isLoading: false,
      })
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Failed to fetch trend',
        isLoading: false,
      })
    }
  },

  fetchByRegion: async () => {
    set({ isLoading: true, error: null })
    try {
      const byRegion = await statsService.getReclamationsByRegion()
      set({
        byRegion,
        isLoading: false,
      })
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Failed to fetch region stats',
        isLoading: false,
      })
    }
  },

  fetchAll: async () => {
    set({ isLoading: true, error: null })
    try {
      await Promise.all([
        get().fetchDashboardStats(),
        get().fetchReclamationsByType(),
        get().fetchTrend(),
        get().fetchByRegion(),
      ])
      set({ isLoading: false })
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Failed to fetch all stats',
        isLoading: false,
      })
    }
  },

  clearError: () => set({ error: null }),
}))