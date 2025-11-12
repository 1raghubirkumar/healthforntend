import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { authAPI } from '../../lib/api/auth.js'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'
import HoloHeading from '../../components/ui/HoloHeading.jsx'
import NeonDivider from '../../components/ui/NeonDivider.jsx'

const schema = yup.object({
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().min(8, 'Min 8 characters').required('Password is required'),
  name: yup.string().required('Contact name is required'),
  phone: yup.string().optional(),
  legalName: yup.string().required('Legal name is required'),
  registrationNumber: yup.string().required('Registration number is required'),
  address: yup.string().required('Address is required'),
  departments: yup.string().optional(),
})

const RegisterHospital = () => {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  })

  const onSubmit = async (data) => {
    setIsLoading(true)
    try {
      const payload = {
        ...data,
        departments: (data.departments || '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      }
      await authAPI.registerHospital(payload)
      toast.success('Registration successful. Please log in.')
      navigate('/auth/login?role=hospital')
    } catch (error) {
      const msg = error?.response?.data?.error || error?.message || 'Registration failed'
      toast.error(msg)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <motion.div
      className="min-h-screen flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="glass-panel max-w-md w-full p-8"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="text-center mb-8">
          <HoloHeading level={2} className="mb-4">
            Register Hospital
          </HoloHeading>
          <NeonDivider className="mb-6" />
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Join our healthcare network and manage your institution
          </p>
        </div>

        <motion.form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input {...register('email')} type="email" placeholder="admin@hospital.com" className="glass-input" />
            {errors.email && <div className="form-error">{errors.email.message}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Secure Password</label>
            <input {...register('password')} type="password" placeholder="Create a strong password" className="glass-input" />
            {errors.password && <div className="form-error">{errors.password.message}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Contact Name</label>
            <input {...register('name')} placeholder="Dr. Admin Smith" className="glass-input" />
            {errors.name && <div className="form-error">{errors.name.message}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input {...register('phone')} placeholder="+91 98765 43210" className="glass-input" />
          </div>

          <div className="form-group">
            <label className="form-label">Legal Hospital Name</label>
            <input {...register('legalName')} placeholder="City General Hospital" className="glass-input" />
            {errors.legalName && <div className="form-error">{errors.legalName.message}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Registration Number</label>
            <input {...register('registrationNumber')} placeholder="HOSP/2024/001" className="glass-input" />
            {errors.registrationNumber && <div className="form-error">{errors.registrationNumber.message}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Hospital Address</label>
            <input {...register('address')} placeholder="123 Medical Center Drive" className="glass-input" />
            {errors.address && <div className="form-error">{errors.address.message}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Departments (Optional)</label>
            <input {...register('departments')} placeholder="Cardiology, Neurology, Emergency" className="glass-input" />
          </div>

          <motion.button
            type="submit"
            disabled={isLoading}
            className="glass-btn glass-btn-primary w-full py-4 text-lg font-semibold"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isLoading ? (
              <div className="flex items-center justify-center gap-3">
                <div className="glass-spinner"></div>
                <span>Registering Hospital...</span>
              </div>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <span>🏥</span>
                <span>Register Hospital</span>
              </span>
            )}
          </motion.button>
        </motion.form>

        <motion.div
          className="mt-8 pt-6 border-t"
          style={{ borderColor: 'var(--glass-border)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <div className="text-center text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
            Join as a different role?
          </div>
          <div className="flex gap-2 mb-4">
            <Link
              to="/auth/register/patient"
              className="glass-btn flex-1 py-2 text-center text-sm"
            >
              👤 Patient
            </Link>
            <Link
              to="/auth/register/doctor"
              className="glass-btn flex-1 py-2 text-center text-sm"
            >
              🩺 Doctor
            </Link>
          </div>

          <div className="text-center text-sm">
            Already have an account?{' '}
            <Link to="/auth/login" className="font-semibold hover:underline" style={{ color: 'var(--primary-cyan)' }}>
              Sign in here
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default RegisterHospital


