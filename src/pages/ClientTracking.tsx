import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, ChevronRight, Clock } from 'lucide-react'
import MainLayout from '@/components/layout/MainLayout'
import { Button, Card, Badge, Modal } from '@/components'
import { useReclamationStore } from '@/stores/reclamationStore'
import { formatDate, formatTimeAgo } from '@/utils/helpers'

const ClientTracking: React.FC = () => {
  const navigate = useNavigate()
  const { reclamations, fetchClientReclamations, isLoading, fetchTimeline, timeline, selectedReclamation, clearSelected } = useReclamationStore()
  const [selectedReclamationId, setSelectedReclamationId] = useState<string | null>(null)

  useEffect(() => {
    fetchClientReclamations(1)
  }, [fetchClientReclamations])

  const handleSelectReclamation = (reclamationId: string) => {
    setSelectedReclamationId(reclamationId)
    fetchTimeline(reclamationId)
  }

  const handleCloseModal = () => {
    setSelectedReclamationId(null)
    clearSelected()
  }

  const isEmptyState = !isLoading && reclamations.length === 0

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-neutral-900">Suivi de mes réclamations</h1>
            <p className="text-neutral-600 mt-1">Consultez l'état d'avancement de vos réclamations</p>
          </div>
          <Button
            onClick={() => navigate('/submit')}
            variant="primary"
            icon={<Plus className="w-5 h-5" />}
          >
            Nouvelle réclamation
          </Button>
        </div>

        {/* Empty State */}
        {isEmptyState && (
          <Card variant="elevated" padding="lg" className="text-center py-12">
            <div className="mb-4 flex justify-center">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                <Clock className="w-6 h-6 text-primary-600" />
              </div>
            </div>
            <h2 className="text-xl font-semibold text-neutral-900 mb-2">Aucune réclamation</h2>
            <p className="text-neutral-600 mb-6">Vous n'avez pas encore soumis de réclamation</p>
            <Button onClick={() => navigate('/submit')} variant="primary">
              Soumettre votre première réclamation
            </Button>
          </Card>
        )}

        {/* Reclamations List */}
        {!isEmptyState && (
          <div className="grid gap-4">
            {reclamations.map((reclamation) => (
              <Card
                key={reclamation.id}
                variant="elevated"
                padding="md"
                hoverable
                onClick={() => handleSelectReclamation(reclamation.id)}
                className="cursor-pointer"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="font-semibold text-neutral-900">
                        {reclamation.referenceNumber}
                      </h3>
                      <Badge status={reclamation.status} />
                    </div>
                    <p className="text-sm text-neutral-600 mb-2">
                      {reclamation.description}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-neutral-500">
                      <span>Type: {reclamation.type}</span>
                      <span>Région: {reclamation.region}</span>
                      <span>Soumise: {formatDate(reclamation.submittedAt)}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-neutral-400 flex-shrink-0" />
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Timeline Modal */}
        <Modal
          isOpen={selectedReclamationId !== null}
          title="Détails de la réclamation"
          onClose={handleCloseModal}
          size="md"
        >
          {selectedReclamationId && (
            <div className="space-y-4">
              {/* Reclamation Info */}
              <div className="bg-neutral-50 rounded-lg p-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-neutral-600 font-medium">Référence</p>
                    <p className="text-neutral-900 font-semibold mt-1">
                      {selectedReclamation?.referenceNumber}
                    </p>
                  </div>
                  <div>
                    <p className="text-neutral-600 font-medium">Statut</p>
                    <p className="mt-1">
                      <Badge status={selectedReclamation?.status} />
                    </p>
                  </div>
                  <div>
                    <p className="text-neutral-600 font-medium">Type</p>
                    <p className="text-neutral-900 font-semibold mt-1">
                      {selectedReclamation?.type}
                    </p>
                  </div>
                  <div>
                    <p className="text-neutral-600 font-medium">Région</p>
                    <p className="text-neutral-900 font-semibold mt-1">
                      {selectedReclamation?.region}
                    </p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <p className="text-sm font-medium text-neutral-600 mb-2">Description</p>
                <p className="text-sm text-neutral-900 bg-neutral-50 p-3 rounded-lg">
                  {selectedReclamation?.description}
                </p>
              </div>

              {/* Timeline */}
              <div>
                <p className="text-sm font-medium text-neutral-600 mb-3">Historique</p>
                <div className="space-y-3">
                  {timeline.length === 0 ? (
                    <p className="text-sm text-neutral-500 text-center py-4">
                      Aucun historique disponible
                    </p>
                  ) : (
                    timeline.map((entry, index) => (
                      <div key={entry.id} className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <div className="w-3 h-3 bg-primary-600 rounded-full mt-1.5" />
                          {index < timeline.length - 1 && (
                            <div className="w-0.5 h-12 bg-neutral-200 my-1" />
                          )}
                        </div>
                        <div className="pb-3">
                          <p className="text-sm font-medium text-neutral-900">
                            {entry.status}
                          </p>
                          <p className="text-xs text-neutral-600 mt-1">
                            {formatTimeAgo(entry.timestamp)}
                          </p>
                          {entry.comment && (
                            <p className="text-sm text-neutral-700 mt-2 bg-neutral-50 p-2 rounded">
                              {entry.comment}
                            </p>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </MainLayout>
  )
}

export default ClientTracking