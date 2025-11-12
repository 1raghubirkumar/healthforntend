import { Outlet } from 'react-router-dom'

// Simplified ProtectedRoute: when auth API is removed we allow direct access.
// This component now always renders its children or nested routes.
const ProtectedRoute = ({ children }) => {
  // Keep behaviour simple: render children if provided, otherwise render nested <Outlet />
  return children ?? <Outlet />
}

export default ProtectedRoute