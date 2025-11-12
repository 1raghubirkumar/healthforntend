// Application constants
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1'
export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3000'

export const APPOINTMENT_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
  NO_SHOW: 'no_show',
}

export const PRESCRIPTION_STATUS = {
  ACTIVE: 'active',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
  EXPIRED: 'expired',
}

export const NOTIFICATION_TYPES = {
  APPOINTMENT_REMINDER: 'appointment_reminder',
  APPOINTMENT_CONFIRMED: 'appointment_confirmed',
  PRESCRIPTION_READY: 'prescription_ready',
  MEDICAL_RECORD_UPDATED: 'medical_record_updated',
  SYSTEM_NOTIFICATION: 'system_notification',
}

export const USER_ROLES = {
  PATIENT: 'patient',
  DOCTOR: 'doctor',
  ADMIN: 'admin',
}

export const SPECIALIZATIONS = [
  'General Medicine',
  'Cardiology',
  'Dermatology',
  'Neurology',
  'Orthopedics',
  'Pediatrics',
  'Psychiatry',
  'Radiology',
  'Surgery',
  'Urology',
]

export const PAGINATION_DEFAULTS = {
  PAGE: 1,
  LIMIT: 20,
  MAX_LIMIT: 100,
}

export const DATE_FORMATS = {
  DISPLAY: 'PPP',
  DISPLAY_SHORT: 'PP',
  TIME: 'p',
  DATETIME: 'PPp',
  ISO: "yyyy-MM-dd'T'HH:mm:ss.SSSxxx",
}

export default {
  API_BASE_URL,
  SOCKET_URL,
  APPOINTMENT_STATUS,
  PRESCRIPTION_STATUS,
  NOTIFICATION_TYPES,
  USER_ROLES,
  SPECIALIZATIONS,
  PAGINATION_DEFAULTS,
  DATE_FORMATS,
}