import { motion } from 'framer-motion'

const NeonDivider = ({
  className = '',
  width = '120px',
  height = '3px',
  color = 'cyan',
  animated = true,
  ...props
}) => {
  const colorClasses = {
    cyan: 'bg-gradient-to-r from-transparent via-cyan-400 to-transparent',
    blue: 'bg-gradient-to-r from-transparent via-blue-400 to-transparent',
    purple: 'bg-gradient-to-r from-transparent via-purple-400 to-transparent',
    green: 'bg-gradient-to-r from-transparent via-green-400 to-transparent',
    pink: 'bg-gradient-to-r from-transparent via-pink-400 to-transparent'
  }

  const glowClasses = {
    cyan: 'shadow-cyan-glow',
    blue: 'shadow-blue-glow',
    purple: 'shadow-purple-glow',
    green: 'shadow-green-glow',
    pink: 'shadow-pink-glow'
  }

  if (animated) {
    return (
      <motion.div
        className={`mx-auto rounded-full ${colorClasses[color]} ${glowClasses[color]} ${className}`}
        style={{ width, height }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        {...props}
      >
        <motion.div
          className="w-full h-full rounded-full bg-gradient-to-r from-transparent via-white/50 to-transparent"
          animate={{
            x: ['-100%', '100%'],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
            repeatDelay: 1
          }}
        />
      </motion.div>
    )
  }

  return (
    <div
      className={`mx-auto rounded-full ${colorClasses[color]} ${glowClasses[color]} ${className}`}
      style={{ width, height }}
      {...props}
    />
  )
}

export default NeonDivider