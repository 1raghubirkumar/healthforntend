import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../lib/auth/useAuth.jsx'
import Header from './Header.jsx'



const DoctorLayout = () => {
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const navigation = [
    { name: 'Dashboard', href: '/doctor', icon: '🏥' },
    { name: 'Schedule', href: '/doctor/schedule', icon: '📅' },
    { name: 'Patients', href: '/doctor/patients', icon: '👥' },
    { name: 'Prescriptions', href: '/doctor/prescriptions', icon: '💊' },
    { name: 'Analytics', href: '/doctor/analytics', icon: '📊' },
    { name: 'Messages', href: '/doctor/messages', icon: '💬' },
  ]

  const handleLogout = async () => {
    try {
      await logout()
    } catch (error) {
      console.error('Logout failed:', error)
    } finally {
      navigate('/auth/login', { replace: true })
    }
  }

  return (
    <div className="min-h-screen bg-[#0E1A22]"> {/* changed main bg */}
      <Header user={user} onLogout={handleLogout} />

      <div className="flex">
        <nav className="w-64 bg-[#12252E]/90 backdrop-blur-xl shadow-xl min-h-screen border-r border-white/10"> {/* changed sidebar */}
          <div className="p-4">
            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className={`flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                      location.pathname === item.href
                        ? 'bg-gradient-to-r from-cyan-500/30 to-teal-500/30 text-cyan-300'
                        : 'text-gray-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span className="mr-3">{item.icon}</span>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <main className="flex-1 p-8 text-white">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default DoctorLayout
