import { Outlet, Link } from 'react-router-dom'
import ThreeBackground from '../ui/ThreeBackground'

const AuthLayout = () => {
  return (
    <div className="min-h-screen relative flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8" style={{ background: 'var(--bg-gradient)' }}>
      <ThreeBackground />
      <div className="max-w-md w-full space-y-6 relative z-10">
        <div className="text-center fade-in">
          <Link to="/" className="text-4xl md:text-5xl font-bold text-gradient block mb-2">
            Health Sync
          </Link>
          <div className="neon-divider mx-auto"></div>
          <p className="mt-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
            Your comprehensive healthcare platform
          </p>
        </div>

        <div className="glass-card glass-card-elevated scale-in">
          <Outlet />
        </div>

        <div className="text-center fade-in">
          <Link 
            to="/" 
            className="text-sm font-medium inline-flex items-center gap-2 transition-all hover:gap-3"
            style={{ color: 'var(--primary-cyan)' }}
          >
            <span>←</span>
            <span>Back to home</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default AuthLayout