import api from './api'
import { Reclamation, ReclamationTimeline, PaginatedResponse } from '../types'

export const reclamationService = {
  // Client endpoints
  createReclamation: async (data: {
    meterNumber: string
    region: string
    type: string
    description: string
    attachment?: File
  }): Promise<Reclamation> => {
    const formData = new FormData()
    formData.append('meterNumber', data.meterNumber)
    formData.append('region', data.region)
    formData.append('type', data.type)
    formData.append('description', data.description)
    if (data.attachment) {
      formData.append('attachment', data.attachment)
    }

    const response = await api.post('/reclamations', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return response.data
  },

  getClientReclamations: async (page: number = 1, pageSize: number = 10): Promise<PaginatedResponse<Reclamation>> => {
    const response = await api.get('/reclamations/my', { params: { page, pageSize } })
    return response.data
  },

  getReclamationById: async (id: string): Promise<Reclamation> => {
    const response = await api.get(`/reclamations/${id}`)
    return response.data
  },

  getReclamationTimeline: async (reclamationId: string): Promise<ReclamationTimeline[]> => {
    const response = await api.get(`/reclamations/${reclamationId}/timeline`)
    return response.data
  },

  // Agent endpoints
  getAllReclamations: async (
    page: number = 1,
    pageSize: number = 10,
    filters?: {
      status?: string
      type?: string
      region?: string
    }
  ): Promise<PaginatedResponse<Reclamation>> => {
    const response = await api.get('/reclamations', { params: { page, pageSize, ...filters } })
    return response.data
  },

  updateReclamationStatus: async (id: string, status: string, notes?: string): Promise<Reclamation> => {
    const response = await api.patch(`/reclamations/${id}/status`, { status, notes })
    return response.data
  },

  assignReclamation: async (id: string, agentId: string): Promise<Reclamation> => {
    const response = await api.patch(`/reclamations/${id}/assign`, { agentId })
    return response.data
  },

  addTimelineEntry: async (reclamationId: string, comment: string): Promise<ReclamationTimeline> => {
    const response = await api.post(`/reclamations/${reclamationId}/timeline`, { comment })
    return response.data
  },
}