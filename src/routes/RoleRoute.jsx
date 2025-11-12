// RoleRoute simplified: always allow access when auth API is removed.
// If you later want to enforce role-based access again, reintroduce checks here.
const RoleRoute = ({ children /* allowedRoles */ }) => {
  return children
}

export default RoleRoute