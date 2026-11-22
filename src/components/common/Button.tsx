import React from 'react'

const ACCENT = 'var(--primary-color)'

export type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'accentOutline'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className'> {
  variant?: ButtonVariant
  /** sm = compact, md = default, lg = prominent (e.g. checkout CTAs) */
  size?: ButtonSize
  icon?: React.ReactNode
  iconAfter?: React.ReactNode
  fullWidth?: boolean
  className?: string
}

const baseClasses =
  'flex items-center justify-center gap-2 font-semibold rounded-md transition-colors disabled:opacity-40 disabled:cursor-not-allowed'

// Variants control color / border / casing only.
const variantClasses: Record<ButtonVariant, string> = {
  primary: 'text-(--on-primary) uppercase tracking-wide hover:opacity-90',
  outline:
    'border border-gray-300 text-gray-700 uppercase tracking-wide hover:border-gray-400',
  ghost: 'hover:opacity-80',
  accentOutline: 'border uppercase tracking-wide hover:bg-(--primary-soft)',
}

// Sizes control text size and padding.
const sizeClasses: Record<ButtonSize, string> = {
  sm: 'text-xs py-2 px-4',
  md: 'text-sm py-3 px-5',
  lg: 'text-base py-4 px-6',
}

// Ghost buttons are text links, so they only get vertical padding.
const ghostSizeClasses: Record<ButtonSize, string> = {
  sm: 'text-xs py-0.5',
  md: 'text-sm py-1',
  lg: 'text-base py-1.5',
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  icon,
  iconAfter,
  fullWidth = false,
  className = '',
  style,
  children,
  ...rest
}) => {
  const variantStyle: React.CSSProperties =
    variant === 'primary'
      ? { backgroundColor: ACCENT, ...style }
      : variant === 'ghost'
      ? { color: ACCENT, ...style }
      : variant === 'accentOutline'
      ? { color: ACCENT, borderColor: ACCENT, ...style }
      : { ...style }

  const sizeClass =
    variant === 'ghost' ? ghostSizeClasses[size] : sizeClasses[size]

  return (
    <button
      type='button'
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClass} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
      style={variantStyle}
      {...rest}
    >
      {icon}
      {children}
      {iconAfter}
    </button>
  )
}

export default Button
