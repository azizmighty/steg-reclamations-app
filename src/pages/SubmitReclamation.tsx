import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertCircle, CheckCircle } from 'lucide-react'
import MainLayout from '@/components/layout/MainLayout'
import { Button, Input, Select, TextArea, FileUpload, Alert, Card } from '@/components'
import { useReclamationStore } from '@/stores/reclamationStore'
import { useAuthStore } from '@/stores/authStore'
import { RECLAMATION_TYPES, REGIONS } from '@/utils/constants'

const SubmitReclamation: React.FC = () => {
  const navigate = useNavigate()
  const { createReclamation, isLoading, error, clearError } = useReclamationStore()
  const { user } = useAuthStore()
  const [successMessage, setSuccessMessage] = useState(false)
  const [formData, setFormData] = useState({
    meterNumber: '',
    region: '',
    type: '',
    description: '',
  })
  const [attachment, setAttachment] = useState<File | null>(null)
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({})

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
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

    if (!formData.meterNumber.trim()) {
      newErrors.meterNumber = 'Numéro de compteur requis'
    }
    if (!formData.region) {
      newErrors.region = 'Gouvernorat requis'
    }
    if (!formData.type) {
      newErrors.type = 'Type de réclamation requis'
    }
    if (!formData.description.trim()) {
      newErrors.description = 'Description requise'
    } else if (formData.description.trim().length < 20) {
      newErrors.description = 'La description doit contenir au moins 20 caractères'
    }

    setValidationErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    clearError()

    if (!validateForm()) return

    try {
      const newReclamation = await createReclamation({
        meterNumber: formData.meterNumber,
        region: formData.region,
        type: formData.type,
        description: formData.description,
        attachment,
      })

      setSuccessMessage(true)
      setTimeout(() => {
        navigate(`/tracking`)
      }, 2000)
    } catch (err) {
      // Error is handled by the store
    }
  }

  if (successMessage) {
    return (
      <MainLayout>
        <div className="max-w-2xl mx-auto py-16 text-center">
          <div className="mb-6 flex justify-center">
            <div className="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-success-600" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">Réclamation soumise avec succès !</h1>
          <p className="text-neutral-600 mb-8">
            Vous serez redirigé vers la page de suivi dans quelques secondes...
          </p>
          <Button onClick={() => navigate('/tracking')} variant="primary">
            Voir mes réclamations
          </Button>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">Soumettre une réclamation</h1>
          <p className="text-neutral-600">
            Décrivez votre problème ci-dessous et nous le traiterons dans les meilleurs délais.
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <Alert
            variant="error"
            title="Erreur lors de la soumission"
            onClose={clearError}
            className="mb-6"
          >
            {error}
          </Alert>
        )}

        {/* Form Card */}
        <Card variant="elevated" padding="lg" className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Info */}
            <div>
              <h2 className="text-lg font-semibold text-neutral-900 mb-4">Informations personnelles</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Numéro de compteur"
                  name="meterNumber"
                  placeholder="ex: 12345678"
                  value={formData.meterNumber}
                  onChange={handleInputChange}
                  error={validationErrors.meterNumber}
                  disabled={isLoading}
                />
                <Select
                  label="Gouvernorat"
                  name="region"
                  value={formData.region}
                  onChange={handleInputChange}
                  error={validationErrors.region}
                  disabled={isLoading}
                  options={REGIONS.map(region => ({ value: region, label: region }))}
                  placeholder="Sélectionner un gouvernorat"
                />
              </div>
            </div>

            {/* Reclamation Details */}
            <div>
              <h2 className="text-lg font-semibold text-neutral-900 mb-4">Détails de la réclamation</h2>
              <div className="space-y-4">
                <Select
                  label="Type de réclamation"
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  error={validationErrors.type}
                  disabled={isLoading}
                  options={RECLAMATION_TYPES}
                  placeholder="Sélectionner un type"
                />

                <TextArea
                  label="Description"
                  name="description"
                  placeholder="Décrivez votre problème en détail..."
                  value={formData.description}
                  onChange={handleInputChange}
                  error={validationErrors.description}
                  disabled={isLoading}
                  rows={5}
                  charLimit={1000}
                  helpText="Fournissez autant de détails que possible pour un traitement plus rapide"
                />
              </div>
            </div>

            {/* Attachment */}
            <div>
              <h2 className="text-lg font-semibold text-neutral-900 mb-4">Documents (optionnel)</h2>
              <FileUpload
                label="Joindre un fichier"
                accept="application/pdf,image/jpeg,image/png,application/msword"
                maxSize={10}
                onFileSelect={setAttachment}
                helpText="Formats acceptés: PDF, JPG, PNG, DOC (max 10MB)"
              />
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-6 border-t border-neutral-200">
              <Button
                type="button"
                variant="secondary"
                onClick={() => navigate('/tracking')}
                disabled={isLoading}
              >
                Annuler
              </Button>
              <Button
                type="submit"
                variant="primary"
                isLoading={isLoading}
                className="flex-1"
              >
                Soumettre la réclamation
              </Button>
            </div>
          </form>
        </Card>

        {/* Info Box */}
        <Card variant="outline" padding="md" className="mt-6 flex gap-3">
          <AlertCircle className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-neutral-900">Besoin d'aide ?</p>
            <p className="text-sm text-neutral-600 mt-1">
              Consultez notre centre d'aide ou contactez notre équipe support au +216 71 xxx xxx
            </p>
          </div>
        </Card>
      </div>
    </MainLayout>
  )
}

export default SubmitReclamation