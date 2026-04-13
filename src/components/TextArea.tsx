import React from 'react'
import clsx from 'clsx'

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  helpText?: string
  charLimit?: number
}

const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ label, error, helpText, charLimit, value, className, ...props }, ref) => {
    const charCount = value ? String(value).length : 0
    const charPercentage = charLimit ? (charCount / charLimit) * 100 : 0

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-neutral-700 mb-2">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          value={value}
          className={clsx(
            'w-full px-4 py-2.5 rounded-lg border-2 border-neutral-200 bg-white',
            'text-neutral-900 placeholder-neutral-500 resize-none',
            'transition-colors duration-200',
            'focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200',
            'disabled:bg-neutral-100 disabled:cursor-not-allowed disabled:text-neutral-500',
            error && 'border-warning-500 focus:border-warning-500 focus:ring-warning-200',
            className
          )}
          {...props}
        />
        <div className="flex items-center justify-between mt-2">
          <div>
            {error && (
              <p className="text-sm font-medium text-warning-600">{error}</p>
            )}
            {helpText && !error && (
              <p className="text-sm text-neutral-500">{helpText}</p>
            )}
          </div>
          {charLimit && (
            <p className="text-xs text-neutral-500">
              {charCount} / {charLimit}
            </p>
          )}
        </div>
        {charLimit && (
          <div className="mt-1.5 h-1 bg-neutral-200 rounded-full overflow-hidden">
            <div
              className={clsx(
                'h-full transition-all duration-200',
                charPercentage > 90 ? 'bg-warning-500' : 'bg-primary-500'
              )}
              style={{ width: `${charPercentage}%` }}
            />
          </div>
        )}
      </div>
    )
  }
)

TextArea.displayName = 'TextArea'

export default TextArea