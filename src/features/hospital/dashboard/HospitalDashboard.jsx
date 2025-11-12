import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { fetchAppointments } from '../../../store/slices/appointments.slice.js'
import { useAuth } from '../../../lib/auth/useAuth.jsx'
import AnimatedCard from '../../../components/ui/AnimatedCard.jsx'
import HoloHeading from '../../../components/ui/HoloHeading.jsx'
import NeonDivider from '../../../components/ui/NeonDivider.jsx'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
}

const HospitalDashboard = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { appointments = [], isLoading: appointmentsLoading = false } = useSelector((state) => state.appointments ?? {})

  useEffect(() => {
    dispatch(fetchAppointments({ limit: 5 }))
  }, [dispatch])

  const todayAppointments = (appointments || []).filter(apt => {
    if (!apt || !apt.date) return false
    const aptTime = new Date(apt.date).getTime()
    return aptTime > Date.now()
  })

  // Stats
  const totalDoctors = 12
  const totalPatients = 156
  const departments = 8

  // Reusable card component
  function StatsCard({ title, value, color, icon }) {
    return (
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="p-6 rounded-2xl bg-gradient-to-br from-gray-900/50 to-gray-800/40 border border-cyan-400/20 shadow-lg backdrop-blur-xl"
      >
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-gray-300 text-sm font-medium tracking-wide">{title}</h3>
          <div className="text-xl">{icon}</div>
        </div>
        <p
          className="text-3xl font-bold text-cyan-300 drop-shadow-md"
          style={{ color }}
        >
          {value}
        </p>
      </motion.div>
    )
  }

  function ListItem({ title, sub, badgeText, badgeBg, badgeColor, delay = 0 }) {
    return (
      <motion.div
        className="flex justify-between items-center p-4 rounded-xl bg-gray-900/40 border border-cyan-400/10 shadow-inner"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay }}
        whileHover={{ scale: 1.02, x: 5 }}
      >
        <div>
          <p className="font-medium text-white">{title}</p>
          {sub && <p className="text-sm text-gray-400">{sub}</p>}
        </div>
        <span
          className="px-3 py-1 rounded-full text-xs font-medium"
          style={{ background: badgeBg, color: badgeColor }}
        >
          {badgeText}
        </span>
      </motion.div>
    )
  }

  function ActionButton({ emoji, label, gradient, onClick }) {
    return (
      <motion.button
        type="button"
        onClick={onClick}
        whileHover={{ scale: 1.05, y: -4 }}
        whileTap={{ scale: 0.96 }}
        className={`rounded-xl p-5 text-left font-semibold text-white shadow-lg bg-gradient-to-br ${gradient} hover:opacity-90 transition-all`}
      >
        <div className="text-2xl mb-2">{emoji}</div>
        <p>{label}</p>
      </motion.button>
    )
  }

  // Action handlers
  const handleManageDoctors = () => navigate('/hospital/doctors')
  const handleViewAnalytics = () => navigate('/admin/metrics')
  const handleSystemSettings = () => navigate('/hospital/admin')

  return (
    <motion.div
      className="min-h-screen w-full bg-black text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="p-8 space-y-10">
        {/* Header */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <HoloHeading level={1} className="mb-4 text-cyan-300">
            Welcome back, {user?.name || "Admin"} 👋
          </HoloHeading>
          <NeonDivider className="mb-4" />
          <p className="text-gray-400">
            Oversee doctors, departments, and operational health metrics at a glance.
          </p>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <StatsCard title="Today's Appointments" value={todayAppointments.length} color="#00FFFF" icon="📅" />
          <StatsCard title="Active Doctors" value={totalDoctors} color="#00FFB9" icon="👨‍⚕️" />
          <StatsCard title="Total Patients" value={totalPatients} color="#B28DFF" icon="🧍‍♂️" />
          <StatsCard title="Departments" value={departments} color="#64B5F6" icon="🏥" />
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          className="grid md:grid-cols-2 gap-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Recent Appointments */}
          <AnimatedCard delay={0.3}>
            <div className="h-full bg-gray-900/50 rounded-2xl border border-cyan-400/20 backdrop-blur-md shadow-lg">
              <h3 className="text-xl font-semibold text-cyan-300 mb-4">
                Recent Appointments
              </h3>
              {appointmentsLoading ? (
                <div className="flex justify-center py-8">
                  <div className="spinner" />
                </div>
              ) : todayAppointments.length > 0 ? (
                <div className="space-y-4">
                  {todayAppointments.slice(0, 3).map((appointment, index) => (
                    <ListItem
                      key={appointment?.id ?? `apt-${index}`}
                      title={appointment?.patientName ?? 'Unknown'}
                      sub={`Dr. ${appointment?.doctorName ?? '-'} • ${appointment?.time ?? '-'}`}
                      badgeText={appointment?.status ?? 'Pending'}
                      badgeBg="rgba(59,130,246,0.15)"
                      badgeColor="#38bdf8"
                      delay={0.4 + index * 0.1}
                    />
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 py-4">No recent appointments</p>
              )}
            </div>
          </AnimatedCard>

          {/* Administration Actions */}
          <AnimatedCard delay={0.4}>
            <div className="p-6 bg-gray-900/50 rounded-2xl border border-cyan-400/20 backdrop-blur-md shadow-lg">
              <h3 className="text-xl font-semibold text-cyan-300 mb-6">
                Administration
              </h3>
              <div className="grid gap-4">
                <ActionButton
                  emoji="👨‍⚕️"
                  label="Manage Doctors"
                  gradient="from-cyan-700/50 to-blue-800/40"
                  onClick={handleManageDoctors}
                />
                <ActionButton
                  emoji="📊"
                  label="View Analytics"
                  gradient="from-purple-700/50 to-pink-700/40"
                  onClick={handleViewAnalytics}
                />
                <ActionButton
                  emoji="⚙️"
                  label="System Settings"
                  gradient="from-teal-700/50 to-green-700/40"
                  onClick={handleSystemSettings}
                />
              </div>
            </div>
          </AnimatedCard>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default HospitalDashboard
