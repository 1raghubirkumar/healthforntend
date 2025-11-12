import { useState, useMemo } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

import toast from 'react-hot-toast'
import { authAPI } from '../../lib/api/auth.js'

const schema = yup.object({
  password: yup.string().min(8, 'At least 8 characters').max(128).required('Password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required('Please confirm your password'),
})

const ResetPassword = () => {
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const token = useMemo(() => params.get('token') || '', [params])

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  })

  const onSubmit = async (data) => {
    if (!token) {
      toast.error('Missing or invalid reset token')
      return
    }
    setIsLoading(true)
    try {
      await authAPI.resetPassword({ token, password: data.password })
      toast.success('Password updated. Please sign in.')
      navigate('/auth/login', { replace: true })
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Reset failed')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600">
          Set a new password
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          Create a strong password to secure your account.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-1 text-gray-700">
            New password
          </label>
          <input
            id="password"
            type="password"
            className="input"
            placeholder="••••••••"
            {...register('password')}
          />
          {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>}
        </div>

        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium mb-1 text-gray-700">
            Confirm new password
          </label>
          <input
            id="confirmPassword"
            type="password"
            className="input"
            placeholder="••••••••"
            {...register('confirmPassword')}
          />
          {errors.confirmPassword && (
            <p className="mt-1 text-sm text-red-600">{errors.confirmPassword.message}</p>
          )}
        </div>

        <button type="submit" disabled={isLoading} className="btn btn-primary w-full btn-lg">
          {isLoading ? 'Updating...' : 'Update password'}
        </button>

        <div className="text-center text-sm">
          Remembered your password?{' '}
          <Link to="/auth/login" className="text-blue-600 hover:text-blue-500 font-medium">
            Back to sign in
          </Link>
        </div>
      </form>
    </div>
  )
}

export default ResetPassword