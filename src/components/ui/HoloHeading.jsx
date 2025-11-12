import { motion } from 'framer-motion'

const HoloHeading = ({
  children,
  level = 1,
  className = '',
  glowColor = 'cyan',
  animated = true,
  ...props
}) => {
  const HeadingTag = `h${level}`

  const glowClasses = {
    cyan: 'text-gradient-cyan',
    blue: 'text-gradient-blue',
    purple: 'text-gradient-purple',
    green: 'text-gradient-green',
    pink: 'text-gradient-pink'
  }

  const baseClasses = `font-bold tracking-tight ${glowClasses[glowColor] || 'text-gradient'} ${className}`

  const sizeClasses = {
    1: 'text-4xl md:text-5xl lg:text-6xl',
    2: 'text-3xl md:text-4xl lg:text-5xl',
    3: 'text-2xl md:text-3xl lg:text-4xl',
    4: 'text-xl md:text-2xl lg:text-3xl',
    5: 'text-lg md:text-xl lg:text-2xl',
    6: 'text-base md:text-lg lg:text-xl'
  }

  if (animated) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        <HeadingTag className={`${baseClasses} ${sizeClasses[level]}`} {...props}>
          {children}
        </HeadingTag>
        <motion.div
          className="absolute -inset-2 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 rounded-lg blur-xl opacity-0"
          animate={{ opacity: [0, 0.5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    )
  }

  return (
    <HeadingTag className={`${baseClasses} ${sizeClasses[level]}`} {...props}>
      {children}
    </HeadingTag>
  )
}

export default HoloHeading