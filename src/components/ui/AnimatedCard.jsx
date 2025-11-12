import { motion } from 'framer-motion'

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5 }
  },
  hover: {
    y: -8,
    scale: 1.02,
    transition: { duration: 0.2 }
  }
}

export default function AnimatedCard({ children, className = '', delay = 0, ...props }) {
  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      transition={{ delay }}
      className={`rounded-xl shadow-xl bg-gradient-to-br from-[#082A37]/60 to-[#0C5259]/60 backdrop-blur-xl border border-[#27E4C3]/40 p-6 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  )
}
