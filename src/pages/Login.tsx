import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'
import { Button, Input, Alert } from '@/components'
import { validateEmail } from '@/utils/helpers'

const Login: React.FC = () => {
  const navigate = useNavigate()
  const { login, loginAsClient, isLoading, error, clearError } = useAuthStore()
  const [userType, setUserType] = useState<'client' | 'agent'>('client')
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    meterNumber: '',
    cin: '',
  })
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({})

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear validation error for this field
    if (validationErrors[name]) {
      setValidationErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[name]
        return newErrors
      })
    }
  }

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (userType === 'client') {
      if (!formData.meterNumber.trim()) {
        newErrors.meterNumber = 'Numéro de compteur requis'
      }
      if (!formData.cin.trim()) {
        newErrors.cin = 'CIN requis'
      }
    } else {
      if (!formData.email.trim()) {
        newErrors.email = 'Email requis'
      } else if (!validateEmail(formData.email)) {
        newErrors.email = 'Email invalide'
      }
      if (!formData.password.trim()) {
        newErrors.password = 'Mot de passe requis'
      }
    }

    setValidationErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    clearError()

    if (!validateForm()) return

    try {
      if (userType === 'client') {
        await loginAsClient(formData.meterNumber, formData.cin)
      } else {
        await login(formData.email, formData.password)
      }
      navigate(userType === 'client' ? '/tracking' : '/dashboard')
    } catch (err) {
      // Error is handled by the store
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-600 via-primary-500 to-accent-500 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-500">
              STEG
            </span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Gestion des Réclamations</h1>
          <p className="text-primary-100">Connectez-vous pour continuer</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-xl shadow-2xl p-8 animate-slide-up">
          {/* Error Alert */}
          {error && (
            <Alert
              variant="error"
              title="Erreur de connexion"
              onClose={clearError}
              className="mb-6"
            >
              {error}
            </Alert>
          )}

          {/* User Type Toggle */}
          <div className="flex gap-2 mb-6 p-1 bg-neutral-100 rounded-lg">
            <button
              type="button"
              onClick={() => {
                setUserType('client')
                setValidationErrors({})
              }}
              className={`flex-1 py-2 px-4 rounded-md font-medium transition-all duration-200 ${
                userType === 'client'
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Client
            </button>
            <button
              type="button"
              onClick={() => {
                setUserType('agent')
                setValidationErrors({})
              }}
              className={`flex-1 py-2 px-4 rounded-md font-medium transition-all duration-200 ${
                userType === 'agent'
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Agent STEG
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {userType === 'client' ? (
              <>
                <Input
                  label="Numéro de compteur"
                  name="meterNumber"
                  placeholder="Entrez votre numéro de compteur"
                  value={formData.meterNumber}
                  onChange={handleInputChange}
                  error={validationErrors.meterNumber}
                  disabled={isLoading}
                />
                <Input
                  label="CIN"
                  name="cin"
                  placeholder="Entrez votre CIN"
                  value={formData.cin}
                  onChange={handleInputChange}
                  error={validationErrors.cin}
                  disabled={isLoading}
                />
              </>
            ) : (
              <>
                <Input
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="agent@steg.tn"
                  value={formData.email}
                  onChange={handleInputChange}
                  error={validationErrors.email}
                  disabled={isLoading}
                />
                <Input
                  label="Mot de passe"
                  name="password"
                  type="password"
                  placeholder="Entrez votre mot de passe"
                  value={formData.password}
                  onChange={handleInputChange}
                  error={validationErrors.password}
                  disabled={isLoading}
                />
              </>
            )}

            <Button
              type="submit"
              fullWidth
              isLoading={isLoading}
              className="mt-6"
            >
              {userType === 'client' ? 'Se connecter en tant que client' : 'Se connecter'}
            </Button>
          </form>

          {/* Footer */}
          <p className="text-center text-sm text-neutral-600 mt-6">
            Première visite ?
            {userType === 'client' ? (
              <span className="text-neutral-500"> Utilisez votre numéro de compteur et CIN</span>
            ) : (
              <span className="text-neutral-500"> Contactez l'administrateur</span>
            )}
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login