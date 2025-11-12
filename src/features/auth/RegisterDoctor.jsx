import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import toast from 'react-hot-toast'
import { useAuth } from '../../lib/auth/useAuth.jsx'
import { motion } from 'framer-motion'
import HoloHeading from '../../components/ui/HoloHeading.jsx'
import NeonDivider from '../../components/ui/NeonDivider.jsx'

const schema = yup.object({
  name: yup.string().min(2, 'Name too short').max(80, 'Name too long').required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  phone: yup.string().max(20, 'Phone too long').notRequired(), // ✅ Yup uses notRequired()
  licenseNumber: yup.string().min(4, 'Invalid license').max(64, 'Too long').required('License number is required'),
  specialization: yup.string().min(2, 'Too short').max(80, 'Too long').required('Specialization is required'),
  password: yup.string().min(8, 'At least 8 characters').max(128).required('Password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required('Please confirm your password'),
})

const RegisterDoctor = () => {
  const [isLoading, setIsLoading] = useState(false)
  const { register: registerUser } = useAuth()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  })

  const onSubmit = async (data) => {
    setIsLoading(true)
    try {
      const payload = {
        name: data.name,
        email: data.email,
        phone: data.phone,
        licenseNumber: data.licenseNumber,
        specialization: data.specialization,
        password: data.password,
      }
      await registerUser(payload, 'doctor')
      toast.success('Doctor registration successful. Please sign in.')
      navigate('/auth/login', { replace: true })
    } catch (err) {
      const msg =
        typeof err === 'string'
          ? err
          : err?.response?.data?.error || err?.message || 'Registration failed'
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
      transition={{ duration: 0.8 }}
    >
      <motion.div
        className="glass-panel max-w-md w-full p-8"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="text-center mb-8">
          <HoloHeading level={2} className="mb-4">
            Join as Doctor
          </HoloHeading>
          <NeonDivider className="mb-6" />
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Register your medical credentials and start providing care
          </p>
        </div>

        <motion.form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          noValidate
        >
          <div className="form-group">
            <label className="form-label" htmlFor="name">Full Name</label>
            <input id="name" type="text" className="glass-input" placeholder="Dr. Jane Smith" autoComplete="name" {...register('name')} />
            {errors.name && <div className="form-error">{errors.name.message}</div>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email">Email Address</label>
            <input id="email" type="email" className="glass-input" placeholder="dr.smith@clinic.com" autoComplete="email" {...register('email')} />
            {errors.email && <div className="form-error">{errors.email.message}</div>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="phone">Phone Number (Optional)</label>
            <input id="phone" type="tel" className="glass-input" placeholder="+91 98765 43210" autoComplete="tel" {...register('phone')} />
            {errors.phone && <div className="form-error">{errors.phone.message}</div>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="licenseNumber">Medical License Number</label>
            <input id="licenseNumber" type="text" className="glass-input" placeholder="e.g. DMC/123456" autoComplete="off" {...register('licenseNumber')} />
            {errors.licenseNumber && <div className="form-error">{errors.licenseNumber.message}</div>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="specialization">Medical Specialization</label>
            <input id="specialization" type="text" className="glass-input" placeholder="Cardiology, Neurology, etc." autoComplete="off" {...register('specialization')} />
            {errors.specialization && <div className="form-error">{errors.specialization.message}</div>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">Secure Password</label>
            <input id="password" type="password" className="glass-input" placeholder="Create a strong password" autoComplete="new-password" {...register('password')} />
            {errors.password && <div className="form-error">{errors.password.message}</div>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="confirmPassword">Confirm Password</label>
            <input id="confirmPassword" type="password" className="glass-input" placeholder="Confirm your password" autoComplete="new-password" {...register('confirmPassword')} />
            {errors.confirmPassword && <div className="form-error">{errors.confirmPassword.message}</div>}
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
                <span>Creating Account...</span>
              </div>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <span>🩺</span>
                <span>Register as Doctor</span>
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
              to="/auth/register/hospital"
              className="glass-btn flex-1 py-2 text-center text-sm"
            >
              🏥 Hospital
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

export default RegisterDoctor
