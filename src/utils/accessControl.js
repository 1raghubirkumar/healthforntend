// Access control utilities
export const ROLES = {
  PATIENT: 'patient',
  DOCTOR: 'doctor',
  ADMIN: 'admin',
}

export const PERMISSIONS = {
  // Patient permissions
  PATIENT_READ_OWN_PROFILE: 'patient:read:own',
  PATIENT_UPDATE_OWN_PROFILE: 'patient:update:own',
  PATIENT_READ_OWN_RECORDS: 'patient:read:own_records',
  PATIENT_READ_OWN_PRESCRIPTIONS: 'patient:read:own_prescriptions',
  PATIENT_BOOK_APPOINTMENTS: 'patient:book:appointments',

  // Doctor permissions
  DOCTOR_READ_PATIENT_PROFILE: 'doctor:read:patient_profile',
  DOCTOR_UPDATE_PATIENT_RECORDS: 'doctor:update:patient_records',
  DOCTOR_CREATE_PRESCRIPTIONS: 'doctor:create:prescriptions',
  DOCTOR_MANAGE_SCHEDULE: 'doctor:manage:schedule',

  // Admin permissions
  ADMIN_MANAGE_USERS: 'admin:manage:users',
  ADMIN_VIEW_AUDIT_LOGS: 'admin:view:audit_logs',
  ADMIN_SYSTEM_MANAGEMENT: 'admin:system:management',
}

export const hasPermission = (userRole, requiredPermission) => {
  if (!userRole) return false

  const rolePermissions = {
    [ROLES.PATIENT]: [
      PERMISSIONS.PATIENT_READ_OWN_PROFILE,
      PERMISSIONS.PATIENT_UPDATE_OWN_PROFILE,
      PERMISSIONS.PATIENT_READ_OWN_RECORDS,
      PERMISSIONS.PATIENT_READ_OWN_PRESCRIPTIONS,
      PERMISSIONS.PATIENT_BOOK_APPOINTMENTS,
    ],
    [ROLES.DOCTOR]: [
      PERMISSIONS.DOCTOR_READ_PATIENT_PROFILE,
      PERMISSIONS.DOCTOR_UPDATE_PATIENT_RECORDS,
      PERMISSIONS.DOCTOR_CREATE_PRESCRIPTIONS,
      PERMISSIONS.DOCTOR_MANAGE_SCHEDULE,
    ],
    [ROLES.ADMIN]: [
      PERMISSIONS.ADMIN_MANAGE_USERS,
      PERMISSIONS.ADMIN_VIEW_AUDIT_LOGS,
      PERMISSIONS.ADMIN_SYSTEM_MANAGEMENT,
    ],
  }

  return rolePermissions[userRole]?.includes(requiredPermission) || false
}

export const hasRole = (userRole, requiredRole) => {
  if (!userRole) return false
  return userRole === requiredRole
}

export const hasAnyRole = (userRole, requiredRoles) => {
  if (!userRole) return false
  return requiredRoles.includes(userRole)
}

export default {
  ROLES,
  PERMISSIONS,
  hasPermission,
  hasRole,
  hasAnyRole,
}