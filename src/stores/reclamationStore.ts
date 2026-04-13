import { create } from 'zustand'
import { Reclamation, ReclamationTimeline } from '@/types'
import { reclamationService } from '@/services/reclamationService'

interface ReclamationState {
  reclamations: Reclamation[]
  selectedReclamation: Reclamation | null
  timeline: ReclamationTimeline[]
  isLoading: boolean
  error: string | null
  currentPage: number
  pageSize: number
  totalReclamations: number

  // Actions
  fetchClientReclamations: (page?: number) => Promise<void>
  fetchAllReclamations: (page?: number, filters?: any) => Promise<void>
  fetchReclamationById: (id: string) => Promise<void>
  fetchTimeline: (reclamationId: string) => Promise<void>
  createReclamation: (data: any) => Promise<Reclamation>
  updateStatus: (id: string, status: string, notes?: string) => Promise<void>
  assignReclamation: (id: string, agentId: string) => Promise<void>
  clearSelected: () => void
  clearError: () => void
}

export const useReclamationStore = create<ReclamationState>((set, get) => ({
  reclamations: [],
  selectedReclamation: null,
  timeline: [],
  isLoading: false,
  error: null,
  currentPage: 1,
  pageSize: 10,
  totalReclamations: 0,

  fetchClientReclamations: async (page = 1) => {
    set({ isLoading: true, error: null })
    try {
      const response = await reclamationService.getClientReclamations(page, get().pageSize)
      set({
        reclamations: response.data,
        totalReclamations: response.total,
        currentPage: page,
        isLoading: false,
      })
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Failed to fetch reclamations',
        isLoading: false,
      })
    }
  },

  fetchAllReclamations: async (page = 1, filters = {}) => {
    set({ isLoading: true, error: null })
    try {
      const response = await reclamationService.getAllReclamations(page, get().pageSize, filters)
      set({
        reclamations: response.data,
        totalReclamations: response.total,
        currentPage: page,
        isLoading: false,
      })
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Failed to fetch reclamations',
        isLoading: false,
      })
    }
  },

  fetchReclamationById: async (id: string) => {
    set({ isLoading: true, error: null })
    try {
      const reclamation = await reclamationService.getReclamationById(id)
      set({
        selectedReclamation: reclamation,
        isLoading: false,
      })
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Failed to fetch reclamation',
        isLoading: false,
      })
    }
  },

  fetchTimeline: async (reclamationId: string) => {
    set({ isLoading: true, error: null })
    try {
      const timeline = await reclamationService.getReclamationTimeline(reclamationId)
      set({
        timeline,
        isLoading: false,
      })
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Failed to fetch timeline',
        isLoading: false,
      })
    }
  },

  createReclamation: async (data: any) => {
    set({ isLoading: true, error: null })
    try {
      const reclamation = await reclamationService.createReclamation(data)
      set((state) => ({
        reclamations: [reclamation, ...state.reclamations],
        isLoading: false,
      }))
      return reclamation
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Failed to create reclamation',
        isLoading: false,
      })
      throw error
    }
  },

  updateStatus: async (id: string, status: string, notes?: string) => {
    set({ isLoading: true, error: null })
    try {
      await reclamationService.updateReclamationStatus(id, status, notes)
      // Refresh the reclamation
      await get().fetchReclamationById(id)
      set({ isLoading: false })
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Failed to update status',
        isLoading: false,
      })
    }
  },

  assignReclamation: async (id: string, agentId: string) => {
    set({ isLoading: true, error: null })
    try {
      await reclamationService.assignReclamation(id, agentId)
      await get().fetchReclamationById(id)
      set({ isLoading: false })
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Failed to assign reclamation',
        isLoading: false,
      })
    }
  },

  clearSelected: () => set({ selectedReclamation: null, timeline: [] }),

  clearError: () => set({ error: null }),
}))