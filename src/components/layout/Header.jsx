import { Link } from 'react-router-dom'

const Header = ({ user, onLogout }) => {
  const role = user?.role
  return (
    <header className="bg-[#161b22] shadow-sm border-b border-[#30363d]">

      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex-1 flex justify-center">
            <Link to="/" className="text-xl font-bold text-white">
              Health Sync
            </Link>
</div>

          <div className="flex items-center space-x-3">
            {role && (
             <span className="text-xs px-2 py-1 rounded capitalize bg-cyan-500/20 border border-cyan-300/30 text-cyan-300 backdrop-blur-sm shadow-[0_0_10px_rgba(0,255,255,0.25)]">
                 {role}
              </span>
            )}
            <span className="text-sm text-gray-600">{user?.name}</span>
            <button onClick={onLogout} className="text-sm text-gray-600 hover:text-gray-900">Logout</button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
