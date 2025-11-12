import { motion } from 'framer-motion'

const GlassButton = ({
  children,
  variant = 'default',
  size = 'md',
  glowColor = 'cyan',
  className = '',
  loading = false,
  disabled = false,
  ...props
}) => {
  const baseClasses = 'glass-btn relative overflow-hidden font-semibold transition-all duration-300'

  const variantClasses = {
    primary: 'glass-btn-primary',
    secondary: 'glass-btn-secondary',
    ghost: 'glass-btn-ghost',
    default: ''
  }

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
    xl: 'px-10 py-5 text-xl'
  }

  const glowClasses = {
    cyan: 'hover:shadow-cyan-glow',
    blue: 'hover:shadow-blue-glow',
    purple: 'hover:shadow-purple-glow',
    green: 'hover:shadow-green-glow',
    pink: 'hover:shadow-pink-glow'
  }

  return (
    <motion.button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${glowClasses[glowColor]} ${className}`}
      disabled={disabled || loading}
      whileHover={!disabled && !loading ? { scale: 1.05, y: -2 } : {}}
      whileTap={!disabled && !loading ? { scale: 0.95 } : {}}
      {...props}
    >
      {loading ? (
        <div className="flex items-center justify-center gap-3">
          <div className="glass-spinner w-5 h-5"></div>
          <span>Loading...</span>
        </div>
      ) : (
        children
      )}
    </motion.button>
  )
}

export default GlassButton