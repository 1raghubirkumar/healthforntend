import { motion } from 'framer-motion'
import { forwardRef } from 'react'
import { Link } from 'react-router-dom'

const buttonVariants = {
  rest: { scale: 1 },
  hover: { 
    scale: 1.05,
    transition: { duration: 0.2 }
  },
  tap: { scale: 0.95 }
}

const AnimatedButton = forwardRef(({ 
  children, 
  className = '', 
  variant = 'primary',
  to,
  ...props 
}, ref) => {
  const baseClasses = `btn btn--${variant} ${className}`
  
  // If 'to' prop is provided, use Link, otherwise use motion.button
  const Component = to ? motion(Link) : motion.button
  const componentProps = to ? { to, ...props } : props
  
  return (
    <Component
      ref={ref}
      variants={buttonVariants}
      initial="rest"
      whileHover="hover"
      whileTap="tap"
      className={baseClasses}
      {...componentProps}
    >
      {children}
    </Component>
  )
})

AnimatedButton.displayName = 'AnimatedButton'

export default AnimatedButton

