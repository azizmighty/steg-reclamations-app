// Réclamation status
export type ReclamationStatus = 'SUBMITTED' | 'IN_PROGRESS' | 'ON_HOLD' | 'RESOLVED' | 'REJECTED'

// Réclamation types
export type ReclamationType = 'BILLING' | 'SERVICE_QUALITY' | 'INFRASTRUCTURE' | 'COMPLAINT' | 'OTHER'

// User roles
export type UserRole = 'CLIENT' | 'AGENT_STEG' | 'ADMIN'

// Models
export interface Client {
  id: string
  meterNumber: string
  firstName: string
  lastName: string
  email: string
  phoneNumber: string
  region: string
  createdAt: Date
  updatedAt: Date
}

export interface Agent {
  id: string
  email: string
  firstName: string
  lastName: string
  department: string
  createdAt: Date
  updatedAt: Date
}

export interface Reclamation {
  id: string
  referenceNumber: string
  clientId: string
  client?: Client
  meterNumber: string
  region: string
  type: ReclamationType
  description: string
  attachmentUrl?: string
  status: ReclamationStatus
  submittedAt: Date
  resolvedAt?: Date
  agentId?: string
  agent?: Agent
  notes?: string
  createdAt: Date
  updatedAt: Date
}

export interface ReclamationTimeline {
  id: string
  reclamationId: string
  status: ReclamationStatus
  comment: string
  agentName?: string
  timestamp: Date
}

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: UserRole
  client?: Client
  agent?: Agent
  createdAt: Date
  updatedAt: Date
}

export interface AuthResponse {
  token: string
  refreshToken: string
  user: User
}

// Dashboard Stats
export interface DashboardStats {
  totalReclamations: number
  inProgress: number
  resolved: number
  onHold: number
  averageResolutionTime: number // in days
}

export interface ReclamationsByType {
  type: ReclamationType
  count: number
}

export interface ReclamationsTrendData {
  date: string
  count: number
}

// Pagination
export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

// API Error
export interface ApiError {
  message: string
  code: string
  details?: Record<string, string>
}