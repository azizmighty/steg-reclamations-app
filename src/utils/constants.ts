export const RECLAMATION_TYPES = [
  { value: 'BILLING', label: 'Facturation' },
  { value: 'SERVICE_QUALITY', label: 'Qualité du service' },
  { value: 'INFRASTRUCTURE', label: 'Infrastructure' },
  { value: 'COMPLAINT', label: 'Réclamation générale' },
  { value: 'OTHER', label: 'Autre' },
]

export const REGIONS = [
  'Tunis',
  'Ariana',
  'Ben Arous',
  'La Manouba',
  'Nabeul',
  'Hammamet',
  'Sousse',
  'Monastir',
  'Mahdia',
  'Sfax',
  'Gafsa',
  'Tozeur',
  'Kebili',
  'Djerba',
  'Tataouine',
  'Médenine',
  'Kasserine',
  'Sidi Bouzid',
  'Kairouan',
  'Siliana',
  'Jendouba',
  'Le Kef',
  'Bizerte',
]

export const RECLAMATION_STATUSES = {
  SUBMITTED: {
    label: 'Soumise',
    color: 'info',
    description: 'Votre réclamation a été enregistrée',
  },
  IN_PROGRESS: {
    label: 'En cours',
    color: 'warning',
    description: 'Votre réclamation est en traitement',
  },
  ON_HOLD: {
    label: 'En attente',
    color: 'danger',
    description: 'Votre réclamation attend des informations supplémentaires',
  },
  RESOLVED: {
    label: 'Résolue',
    color: 'success',
    description: 'Votre réclamation a été résolue',
  },
  REJECTED: {
    label: 'Rejetée',
    color: 'danger',
    description: 'Votre réclamation a été rejetée',
  },
}

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGIN_CLIENT: '/auth/login/client',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
  },
  RECLAMATIONS: {
    CREATE: '/reclamations',
    LIST: '/reclamations',
    GET: '/reclamations/:id',
    UPDATE_STATUS: '/reclamations/:id/status',
    TIMELINE: '/reclamations/:id/timeline',
  },
  STATS: {
    DASHBOARD: '/stats/dashboard',
    BY_TYPE: '/stats/by-type',
    TREND: '/stats/trend',
  },
}