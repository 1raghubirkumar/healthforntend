import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import { fetchAppointments } from '../../../store/slices/appointments.slice.js'
import { fetchPrescriptions } from '../../../store/slices/prescriptions.slice.js'
import { useAuth } from '../../../lib/auth/useAuth.jsx'
import AnimatedCard from '../../../components/ui/AnimatedCard.jsx'
import HoloHeading from '../../../components/ui/HoloHeading.jsx'
import NeonDivider from '../../../components/ui/NeonDivider.jsx'
import { useNavigate } from "react-router-dom"


const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
}

const PatientDashboard = () => {
  const dispatch = useDispatch()
  const { user } = useAuth()

  const {
    appointments = [],
    isLoading: appointmentsLoading = false
  } = useSelector((state) => state.appointments ?? {})

  const {
    prescriptions = [],
    isLoading: prescriptionsLoading = false
  } = useSelector((state) => state.prescriptions ?? {})

  useEffect(() => {
    dispatch(fetchAppointments({ limit: 5 }))
    dispatch(fetchPrescriptions({ limit: 5 }))
  }, [dispatch])

  // safe derived values
  const upcomingAppointments = (appointments || []).filter(apt => {
    if (!apt || !apt.date) return false
    const aptTime = new Date(apt.date).getTime()
    return aptTime > Date.now()
  })

  const recentPrescriptions = (prescriptions || []).slice(0, 3)

  /* ---- Small helpers inside same file (keeps the file organized) ---- */
  function StatsCard({ title, value, color }) {
    return (
      <AnimatedCard delay={0}>
        <motion.div whileHover={{ scale: 1.05 }} transition={{ type: 'spring', stiffness: 300 }}>
          <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
            {title}
          </h3>
          <motion.p
            className="text-3xl font-bold"
            style={{ color }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
          >
            {value}
          </motion.p>
        </motion.div>
      </AnimatedCard>
    )
  }

  function ListItem({ title, sub, badgeText, badgeBg, badgeColor, delay = 0 }) {
    return (
      <motion.div
        className="flex justify-between items-center p-3 bg-gray-50 rounded"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay }}
        whileHover={{ scale: 1.02, x: 5 }}
      >
        <div>
          <p className="font-medium">{title}</p>
          {sub && <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{sub}</p>}
        </div>
        <span className="px-2 py-1 rounded text-sm" style={{ background: badgeBg, color: badgeColor }}>
          {badgeText}
        </span>
      </motion.div>
    )
  }

  function ActionButton({ emoji, label, bgClass, onClick }) {
    return (
      <motion.button
        type="button"
        onClick={onClick}
        className={`p-4 ${bgClass} rounded-lg text-center transition-colors`}
        whileHover={{ scale: 1.05, y: -5 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 300 }}
        variants={itemVariants}
      >
        <motion.div
          className="text-2xl mb-2"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          {emoji}
        </motion.div>
        <p className="font-medium" style={{ color: 'var(--text-primary)' }}>{label}</p>
      </motion.button>
    )
  }

  // no-op handlers kept simple to avoid accidental navigation changes
  const navigate = useNavigate();
  const handleBook = () => navigate("/patient/appointments/book")
const handleViewRecords = () => navigate("/patient/records")
const handlePrescriptions = () => navigate("/patient/prescriptions")
const handleNotifications = () => navigate("/patient/notifications")


  return (
    <motion.div
      className="min-h-screen p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <HoloHeading level={1} className="mb-4">
            Welcome back, {user?.name}!
          </HoloHeading>
          <NeonDivider className="mb-6" />
          <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
            Your health dashboard - manage appointments, view records, and stay connected
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Quick Stats */}
          <StatsCard title="Upcoming Appointments" value={upcomingAppointments.length} color="var(--primary-cyan)" />
          <StatsCard title="Active Prescriptions" value={prescriptions.length} color="var(--accent-teal)" />
          <StatsCard title="Health Records" value={12} color="var(--accent-purple)" />
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Upcoming Appointments */}
          <AnimatedCard delay={0.3}>
            <h3 className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
              Upcoming Appointments
            </h3>

            {appointmentsLoading ? (
              <div className="flex justify-center py-8">
                <div className="spinner" />
              </div>
            ) : upcomingAppointments.length > 0 ? (
              <div className="space-y-3">
                {upcomingAppointments.slice(0, 3).map((appointment, index) => (
                  <ListItem
                    key={appointment?.id ?? `apt-${index}`}
                    title={appointment?.doctorName ?? 'Unknown'}
                    sub={`${appointment?.date ? new Date(appointment.date).toLocaleDateString() : '-'} at ${appointment?.time ?? '-'}`}
                    badgeText={appointment?.status ?? '—'}
                    badgeBg="rgba(59,130,246,0.12)"
                    badgeColor="rgb(59 130 246)"
                    delay={0.4 + index * 0.1}
                  />
                ))}
              </div>
            ) : (
              <p className="py-4" style={{ color: 'var(--text-muted)' }}>No upcoming appointments</p>
            )}
          </AnimatedCard>

          {/* Recent Prescriptions */}
          <AnimatedCard delay={0.4}>
            <h3 className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
              Recent Prescriptions
            </h3>

            {prescriptionsLoading ? (
              <div className="flex justify-center py-8">
                <div className="spinner" />
              </div>
            ) : recentPrescriptions.length > 0 ? (
              <div className="space-y-3">
                {recentPrescriptions.map((prescription, index) => (
                  <ListItem
                    key={prescription?.id ?? `rx-${index}`}
                    title={prescription?.medication ?? 'Unknown'}
                    sub={`Dr. ${prescription?.doctorName ?? '-'} - ${prescription?.dosage ?? '-'}`}
                    badgeText="Active"
                    badgeBg="rgba(34,197,94,0.12)"
                    badgeColor="rgb(34 197 94)"
                    delay={0.5 + index * 0.1}
                  />
                ))}
              </div>
            ) : (
              <p className="py-4" style={{ color: 'var(--text-muted)' }}>No recent prescriptions</p>
            )}
          </AnimatedCard>
        </motion.div>

        {/* Quick Actions */}
        <AnimatedCard delay={0.5} className="mt-8">
          <h3 className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
            Quick Actions
          </h3>

          <motion.div
            className="grid md:grid-cols-4 gap-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <ActionButton emoji="📅" label="Book Appointment" bgClass="bg-gradient-to-br from-cyan-950/60 to-cyan-800/60 hover:from-cyan-800/60 hover:to-cyan-700/60" onClick={handleBook} />
            <ActionButton emoji="📋" label="View Records" bgClass="bg-gradient-to-br from-emerald-950/60 to-emerald-800/60 hover:from-emerald-800/60 hover:to-emerald-700/60" onClick={handleViewRecords} />
           <ActionButton emoji="💊" label="Prescriptions" bgClass="bg-gradient-to-br from-purple-950/60 to-purple-800/60 hover:from-purple-800/60 hover:to-purple-700/60" onClick={handlePrescriptions} />
            <ActionButton emoji="🔔" label="Notifications" bgClass="bg-gradient-to-br from-amber-950/60 to-amber-800/60 hover:from-amber-800/60 hover:to-amber-700/60" onClick={handleNotifications} />

          </motion.div>
        </AnimatedCard>
      </div>
    </motion.div>
  )
}

export default PatientDashboard
