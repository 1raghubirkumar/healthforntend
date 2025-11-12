import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import { fetchAppointments } from '../../../store/slices/appointments.slice.js'
import { useAuth } from '../../../lib/auth/useAuth.jsx'
import AnimatedCard from '../../../components/ui/AnimatedCard.jsx'
import { useNavigate } from "react-router-dom"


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
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
}

const DoctorDashboard = () => {
  const dispatch = useDispatch()
  const { user } = useAuth()
  const { appointments, isLoading: appointmentsLoading } = useSelector((state) => state.appointments)
  const navigate = useNavigate()


  useEffect(() => {
    dispatch(fetchAppointments({ limit: 10 }))
  }, [dispatch])

  const todayAppointments = appointments.filter(apt =>
    new Date(apt.date).toDateString() === new Date().toDateString()
  )
  const upcomingAppointments = appointments.filter(apt =>
    new Date(apt.date) > new Date() && new Date(apt.date).toDateString() !== new Date().toDateString()
  )

  return (
    <motion.div
      className="container mx-auto px-4 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
          Welcome back, Dr. {user?.name}!
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Here's your schedule and patient overview for today.
        </p>
      </motion.div>

      <motion.div
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Quick Stats */}
        <AnimatedCard delay={0}>
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Today's Appointments</h3>
            <motion.p
              className="text-3xl font-bold"
              style={{ color: 'var(--primary-cyan)' }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
            >
              {todayAppointments.length}
            </motion.p>
          </motion.div>
        </AnimatedCard>

        <AnimatedCard delay={0.1}>
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Upcoming Appointments</h3>
            <motion.p
              className="text-3xl font-bold"
              style={{ color: 'var(--accent-teal)' }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
            >
              {upcomingAppointments.length}
            </motion.p>
          </motion.div>
        </AnimatedCard>

        <AnimatedCard delay={0.2}>
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Total Patients</h3>
            <motion.p
              className="text-3xl font-bold"
              style={{ color: 'var(--accent-purple)' }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
            >
              47
            </motion.p>
          </motion.div>
        </AnimatedCard>
      </motion.div>

      <motion.div
        className="grid md:grid-cols-2 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Today's Schedule */}
        <AnimatedCard delay={0.3}>
          <h3 className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>Today's Schedule</h3>
          {appointmentsLoading ? (
            <div className="flex justify-center py-8">
              <div className="glass-spinner"></div>
            </div>
          ) : todayAppointments.length > 0 ? (
            <div className="space-y-3">
              {todayAppointments.slice(0, 5).map((appointment, index) => (
                <motion.div
                  key={appointment.id}
                  className="flex justify-between items-center p-3 glass-card"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.02, x: 5 }}
                >
                  <div>
                    <p className="font-medium" style={{ color: 'var(--text-primary)' }}>{appointment.patientName}</p>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                      {appointment.time} - {appointment.type}
                    </p>
                  </div>
                  <span className="px-2 py-1 glass-btn-primary text-xs">
                    {appointment.status}
                  </span>
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="py-4" style={{ color: 'var(--text-muted)' }}>No appointments scheduled for today</p>
          )}
        </AnimatedCard>

        {/* Quick Actions */}
        <AnimatedCard delay={0.4}>
          <h3 className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>Quick Actions</h3>
          <motion.div
            className="grid gap-3"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.button
              className="glass-btn glass-btn-primary w-full py-3 text-left"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300 }}
              variants={itemVariants}
              onClick={() => navigate("/doctor/schedule")}
            >
              <span className="flex items-center gap-3">
                <span>📅</span>
                <span>Schedule Appointment</span>
              </span>
            </motion.button>

            <motion.button
              className="glass-btn w-full py-3 text-left"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300 }}
              variants={itemVariants}
              onClick={() => navigate("/doctor/patients")}
            >
              <span className="flex items-center gap-3">
                <span>📋</span>
                <span>View Patient Records</span>
              </span>
            </motion.button>

            <motion.button
              className="glass-btn w-full py-3 text-left"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300 }}
              variants={itemVariants}
              onClick={() => navigate("/doctor/prescriptions")}
            >
              <span className="flex items-center gap-3">
                <span>💊</span>
                <span>Create Prescription</span>
              </span>
            </motion.button>

          </motion.div>
        </AnimatedCard>
      </motion.div>
    </motion.div>
  )
}

export default DoctorDashboard
