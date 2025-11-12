import { motion } from 'framer-motion'

const GlassCard = ({
  children,
  className = '',
  glowColor = 'cyan',
  interactive = true,
  delay = 0,
  ...props
}) => {
  const glowClasses = {
    cyan: 'shadow-cyan-glow',
    blue: 'shadow-blue-glow',
    purple: 'shadow-purple-glow',
    green: 'shadow-green-glow',
    pink: 'shadow-pink-glow'
  }

  return (
    <motion.div
      className={`glass-card ${interactive ? 'glass-card-interactive' : ''} ${glowClasses[glowColor] || ''} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      whileHover={interactive ? { scale: 1.02, y: -4 } : {}}
      whileTap={interactive ? { scale: 0.98 } : {}}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default GlassCard