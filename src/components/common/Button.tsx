import React from 'react'

const ACCENT = '#ff3f6c'

export type ButtonVariant = 'primary' | 'outline' | 'ghost'

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className'> {
  variant?: ButtonVariant
  icon?: React.ReactNode
  iconAfter?: React.ReactNode
  fullWidth?: boolean
  className?: string
}

const baseClasses =
  'flex items-center justify-center gap-2 text-sm font-semibold rounded-md transition-colors disabled:opacity-40 disabled:cursor-not-allowed'

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'text-white uppercase tracking-wide py-3 hover:opacity-90',
  outline:
    'border border-gray-300 text-gray-700 uppercase tracking-wide py-3 hover:border-gray-400',
  ghost: 'py-1 hover:opacity-80',
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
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
      : { ...style }

  return (
    <button
      type='button'
      className={`${baseClasses} ${variantClasses[variant]} ${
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
