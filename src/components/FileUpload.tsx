import React, { useRef, useState } from 'react'
import clsx from 'clsx'
import { Upload, X, File } from 'lucide-react'

interface FileUploadProps {
  label?: string
  error?: string
  accept?: string
  maxSize?: number // in MB
  onFileSelect: (file: File | null) => void
  helpText?: string
}

const FileUpload = React.forwardRef<HTMLDivElement, FileUploadProps>(
  ({ label, error, accept, maxSize = 10, onFileSelect, helpText }, ref) => {
    const inputRef = useRef<HTMLInputElement>(null)
    const [selectedFile, setSelectedFile] = useState<File | null>(null)
    const [fileError, setFileError] = useState<string | null>(null)
    const [isDragging, setIsDragging] = useState(false)

    const handleFileSelect = (file: File) => {
      setFileError(null)

      // Validate file size
      if (maxSize && file.size > maxSize * 1024 * 1024) {
        setFileError(`File size must be less than ${maxSize}MB`)
        onFileSelect(null)
        return
      }

      // Validate file type
      if (accept && !accept.split(',').some(type => file.type.includes(type.trim().replace(/\*/g, '')))) {
        setFileError('File type not allowed')
        onFileSelect(null)
        return
      }

      setSelectedFile(file)
      onFileSelect(file)
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files?.[0]) {
        handleFileSelect(e.target.files[0])
      }
    }

    const handleDragOver = (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(true)
    }

    const handleDragLeave = () => {
      setIsDragging(false)
    }

    const handleDrop = (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)
      if (e.dataTransfer.files?.[0]) {
        handleFileSelect(e.dataTransfer.files[0])
      }
    }

    const handleRemove = () => {
      setSelectedFile(null)
      setFileError(null)
      onFileSelect(null)
      if (inputRef.current) {
        inputRef.current.value = ''
      }
    }

    return (
      <div ref={ref} className="w-full">
        {label && (
          <label className="block text-sm font-medium text-neutral-700 mb-2">
            {label}
          </label>
        )}

        {!selectedFile ? (
          <div
            className={clsx(
              'border-2 border-dashed rounded-lg p-6 text-center transition-colors cursor-pointer',
              isDragging ? 'border-primary-500 bg-primary-50' : 'border-neutral-300',
              (error || fileError) && 'border-warning-500 bg-warning-50'
            )}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
          >
            <Upload className={clsx(
              'w-8 h-8 mx-auto mb-2',
              isDragging ? 'text-primary-500' : 'text-neutral-400'
            )} />
            <p className="text-sm font-medium text-neutral-900">
              Glissez-déposez votre fichier ici ou cliquez pour sélectionner
            </p>
            <p className="text-xs text-neutral-500 mt-1">
              {accept && `Formats: ${accept}`}
              {maxSize && ` • Max ${maxSize}MB`}
            </p>
            <input
              ref={inputRef}
              type="file"
              accept={accept}
              onChange={handleChange}
              className="hidden"
            />
          </div>
        ) : (
          <div className="border-2 border-success-200 rounded-lg p-4 bg-success-50 flex items-center gap-3">
            <File className="w-5 h-5 text-success-600 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium text-neutral-900">{selectedFile.name}</p>
              <p className="text-xs text-neutral-500">
                {(selectedFile.size / 1024 / 1024).toFixed(2)}MB
              </p>
            </div>
            <button
              type="button"
              onClick={handleRemove}
              className="p-1 hover:bg-success-100 rounded transition-colors"
            >
              <X className="w-4 h-4 text-neutral-500" />
            </button>
          </div>
        )}

        {(fileError || error) && (
          <p className="mt-2 text-sm font-medium text-warning-600">
            {fileError || error}
          </p>
        )}
        {helpText && !error && !fileError && (
          <p className="mt-2 text-sm text-neutral-500">{helpText}</p>
        )}
      </div>
    )
  }
)

FileUpload.displayName = 'FileUpload'

export default FileUpload