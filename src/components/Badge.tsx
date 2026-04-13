import React from 'react'
import clsx from 'clsx'
import { ReclamationStatus } from '@/types'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info'
  size?: 'sm' | 'md'
  status?: ReclamationStatus
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = 'default', size = 'md', status, className, children, ...props }, ref) => {
    // Map reclamation status to badge variant
    const statusVariantMap: Record<ReclamationStatus, 'success' | 'warning' | 'danger' | 'info'> = {
      SUBMITTED: 'info',
      IN_PROGRESS: 'warning',
      ON_HOLD: 'danger',
      RESOLVED: 'success',
      REJECTED: 'danger',
    }

    const statusLabelMap: Record<ReclamationStatus, string> = {
      SUBMITTED: 'Soumise',
      IN_PROGRESS: 'En cours',
      ON_HOLD: 'En attente',
      RESOLVED: 'Résolue',
      REJECTED: 'Rejetée',
    }

    const resolvedVariant = status ? statusVariantMap[status] : variant
    const resolvedLabel = status ? statusLabelMap[status] : children

    const variants = {
      default: 'bg-neutral-200 text-neutral-800',
      success: 'bg-success-100 text-success-700 font-medium',
      warning: 'bg-accent-100 text-accent-700 font-medium',
      danger: 'bg-warning-100 text-warning-700 font-medium',
      info: 'bg-primary-100 text-primary-700 font-medium',
    }

    const sizes = {
      sm: 'px-2 py-1 text-xs rounded',
      md: 'px-3 py-1.5 text-sm rounded-md',
    }

    return (
      <span
        ref={ref}
        className={clsx(
          'inline-flex items-center font-medium whitespace-nowrap',
          variants[resolvedVariant],
          sizes[size],
          className
        )}
        {...props}
      >
        {resolvedLabel}
      </span>
    )
  }
)

Badge.displayName = 'Badge'

export default Badge