import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ThreeBackground from '../components/ui/ThreeBackground.jsx'

const Home = () => {
  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: 'var(--bg-gradient)' }}>
      <ThreeBackground />

      <div className="flex items-center justify-center min-h-screen p-6">
        <motion.div
          className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {[
            { key: 'patient', title: 'Patient', href: '/patient', emoji: '🩺', desc: 'Access patient dashboard and bookings' },
            { key: 'doctor', title: 'Doctor', href: '/doctor', emoji: '👨‍⚕️', desc: 'Manage schedule and patients' },
            { key: 'hospital', title: 'Hospital', href: '/hospital', emoji: '🏥', desc: 'Hospital admin and records' },
          ].map((opt) => (
            <motion.div
              key={opt.key}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link to={opt.href} className="block">
                <div className="glass-card p-8 text-center cursor-pointer h-full flex flex-col items-center justify-center">
                  <div className="text-5xl mb-4">{opt.emoji}</div>
                  <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>{opt.title}</h3>
                  <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>{opt.desc}</p>
                  <span className="inline-block mt-auto glass-btn glass-btn-primary px-6 py-3">Go to {opt.title}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default Home