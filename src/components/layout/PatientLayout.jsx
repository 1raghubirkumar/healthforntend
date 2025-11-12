import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../lib/auth/useAuth.jsx'
import Header from './Header.jsx'

const PatientLayout = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const navigation = [
    { name: 'Dashboard', href: '/patient', icon: '🏠' },
    { name: 'Appointments', href: '/patient/appointments', icon: '📅' },
    { name: 'Medical Records', href: '/patient/records', icon: '📋' },
    { name: 'Prescriptions', href: '/patient/prescriptions', icon: '💊' },
    { name: 'Health Metrics', href: '/patient/metrics', icon: '📊' },
    { name: 'Notifications', href: '/patient/notifications', icon: '🔔' },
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
    <div className="min-h-screen bg-[#536461]"> {/* dark background */}
      <Header user={user} onLogout={handleLogout} />

      <div className="flex">
        {/* Sidebar */}
        <nav className="w-64 bg-[#1c2a3d] shadow-sm min-h-screen border-r border-[#30363d]">
          <div className="p-4">
            <ul className="space-y-2">

              {navigation.map((item) => (
                <li key={item.name}>
                  <NavLink
                    to={item.href}
                    className={({ isActive }) =>
                      `flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                        isActive
                          ? 'bg-[#4c6b52] text-white'
                          : 'text-gray-400 hover:bg-[#647286] hover:text-white'
                      }`
                    }
                  >
                    <span className="mr-3">{item.icon}</span>
                    {item.name}
                  </NavLink>
                </li>
              ))}

            </ul>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-8 text-blue-100">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default PatientLayout
