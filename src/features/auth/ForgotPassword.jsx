import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import toast from 'react-hot-toast'
import { authAPI } from '../../lib/api/auth.js'

const schema = yup.object({
  email: yup.string().email('Invalid email').required('Email is required'),
})

const ForgotPassword = () => {
  const [isLoading, setIsLoading] = useState(false)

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
      await authAPI.forgotPassword({ email: data.email })
      toast.success('If that email exists, we sent a reset link.')
    } catch (err) {
      // Always show success-style message to prevent account enumeration
      toast.success('If that email exists, we sent a reset link.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">
          Forgot your password?
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          Enter your email and we'll send you a secure reset link.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1 text-gray-700">
            Email
          </label>
          <input
            id="email"
            type="email"
            className="input"
            placeholder="you@example.com"
            {...register('email')}
          />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
        </div>

        <button type="submit" disabled={isLoading} className="btn btn-primary w-full btn-lg">
          {isLoading ? 'Sending...' : 'Send reset link'}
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

export default ForgotPassword