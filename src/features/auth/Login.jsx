import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useAuth } from '../../lib/auth/useAuth.jsx'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'
import HoloHeading from '../../components/ui/HoloHeading.jsx'
import NeonDivider from '../../components/ui/NeonDivider.jsx'

const schema = yup.object({
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().required('Password is required'),
  mfaToken: yup.string().notRequired(),
})

const Login = () => {
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const roleQuery = new URLSearchParams(location.search).get('role')
  const [loginMode, setLoginMode] = useState(
    roleQuery === 'hospital' || roleQuery === 'doctor' ? 'provider' : 'patient'
  )

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  })

  const from = location.state?.from?.pathname || '/'

  const onSubmit = async (data) => {
    setIsLoading(true)
    try {
      const result = await login(data)   // Returns user data with role
      toast.success('Login successful!')
      
      // Redirect based on user role
      if (result?.user?.role) {
        const roleHome = {
          patient: '/patient',
          doctor: '/doctor',
          hospital: '/hospital',
          admin: '/admin',
        }
        const targetPath = roleHome[result.user.role] || '/'
        navigate(targetPath, { replace: true })
      } else {
        navigate(from, { replace: true })
      }
    } catch (error) {
      const msg =
        typeof error === 'string'
          ? error
          : error?.response?.data?.error || error?.message || 'Login failed'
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
            Access Your Account
          </HoloHeading>
          <NeonDivider className="mb-6" />
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Welcome back to Health Sync
          </p>
        </div>

        <motion.div
          className="flex items-center justify-center gap-3 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <motion.button
            type="button"
            className={`glass-btn text-sm px-6 py-3 ${loginMode === 'patient' ? 'glass-btn-primary' : ''}`}
            onClick={() => setLoginMode('patient')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            👤 Patient
          </motion.button>
          <motion.button
            type="button"
            className={`glass-btn text-sm px-6 py-3 ${loginMode === 'provider' ? 'glass-btn-primary' : ''}`}
            onClick={() => setLoginMode('provider')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            🏥 Provider
          </motion.button>
        </motion.div>

        <motion.form
          className="flex flex-col space-y-6"
          onSubmit={handleSubmit(onSubmit)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          noValidate
        >
          <div className="form-group">
            <label className="form-label" htmlFor="email">Email Address</label>
            <input
              {...register('email')}
              id="email"
              type="email"
              autoComplete="email"
              required
              className="glass-input"
              placeholder={loginMode === 'patient' ? 'patient@healthsync.com' : 'provider@clinic.com'}
            />
            {errors.email && <div className="form-error">{errors.email.message}</div>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <input
              {...register('password')}
              id="password"
              type="password"
              autoComplete="current-password"
              required
              className="glass-input"
              placeholder="Enter your secure password"
            />
            {errors.password && <div className="form-error">{errors.password.message}</div>}
          </div>

          <div className="flex items-center justify-end">
            <Link
              to="/auth/forgot-password"
              className="text-sm font-medium hover:underline transition-colors"
              style={{ color: 'var(--primary-cyan)' }}
            >
              Forgot password?
            </Link>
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
                <span>Authenticating...</span>
              </div>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <span>🔐</span>
                <span>Sign In</span>
              </span>
            )}
          </motion.button>
        </motion.form>

        <motion.div
          className="mt-8 pt-6 border-t"
          style={{ borderColor: 'var(--glass-border)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <p className="text-center text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
            New to Health Sync?
          </p>
          <div className="flex flex-col gap-3">
            <Link to="/auth/register/patient" className="glass-btn w-full py-3 text-center">
              👤 Register as Patient
            </Link>
            <div className="flex gap-2">
              <Link to="/auth/register/doctor" className="glass-btn flex-1 py-2 text-center text-sm">
                Doctor
              </Link>
              <Link to="/auth/register/hospital" className="glass-btn flex-1 py-2 text-center text-sm">
                Hospital
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default Login
