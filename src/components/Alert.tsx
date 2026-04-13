import React from 'react'
import clsx from 'clsx'
import { AlertCircle, CheckCircle, Info, X } from 'lucide-react'

interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'success' | 'warning' | 'error' | 'info'
  title?: string
  onClose?: () => void
  closable?: boolean
}

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ variant = 'info', title, onClose, closable = true, className, children, ...props }, ref) => {
    const variants = {
      success: {
        container: 'bg-success-50 border border-success-200',
        icon: 'text-success-600',
        title: 'text-success-900',
        text: 'text-success-800',
      },
      warning: {
        container: 'bg-warning-50 border border-warning-200',
        icon: 'text-warning-600',
        title: 'text-warning-900',
        text: 'text-warning-800',
      },
      error: {
        container: 'bg-warning-50 border border-warning-200',
        icon: 'text-warning-600',
        title: 'text-warning-900',
        text: 'text-warning-800',
      },
      info: {
        container: 'bg-primary-50 border border-primary-200',
        icon: 'text-primary-600',
        title: 'text-primary-900',
        text: 'text-primary-800',
      },
    }

    const v = variants[variant]

    const icons = {
      success: <CheckCircle className="w-5 h-5 flex-shrink-0" />,
      warning: <AlertCircle className="w-5 h-5 flex-shrink-0" />,
      error: <AlertCircle className="w-5 h-5 flex-shrink-0" />,
      info: <Info className="w-5 h-5 flex-shrink-0" />,
    }

    return (
      <div
        ref={ref}
        className={clsx(
          'flex gap-3 p-4 rounded-lg animate-slide-up',
          v.container,
          className
        )}
        role="alert"
        {...props}
      >
        <div className={v.icon}>{icons[variant]}</div>
        <div className="flex-1">
          {title && <h3 className={clsx('font-semibold', v.title)}>{title}</h3>}
          <p className={clsx('text-sm', v.text)}>{children}</p>
        </div>
        {closable && onClose && (
          <button
            onClick={onClose}
            className="p-1 hover:bg-black/10 rounded transition-colors flex-shrink-0"
            aria-label="Close alert"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    )
  }
)

Alert.displayName = 'Alert'

export default Alert