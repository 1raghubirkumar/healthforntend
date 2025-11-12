// API Endpoints
export const ENDPOINTS = {
  // Auth
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER_PATIENT: '/auth/register/patient',
    REGISTER_DOCTOR: '/auth/register/doctor',
    REGISTER_HOSPITAL: '/auth/register/hospital',
    REFRESH: '/auth/refresh',
    LOGOUT: '/auth/logout',
    MFA_SETUP: '/auth/mfa/setup',
    MFA_VERIFY: '/auth/mfa/verify',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
  },

  // Users
  USERS: {
    PROFILE: '/users/me',
    UPDATE_PROFILE: '/users/me',
    LIST: '/users',
    GET_BY_ID: (id) => `/users/${id}`,
    UPDATE_BY_ID: (id) => `/users/${id}`,
    DELETE_BY_ID: (id) => `/users/${id}`,
    CHANGE_PASSWORD: (id) => `/users/${id}/password`,
    HOSPITAL_DEPARTMENTS: '/users/me/hospital/departments',
  },

  // Alias for USER (singular) - for compatibility
  USER: {
    ME: '/users/me',
    LIST: '/users',
    GET_BY_ID: (id) => `/users/${id}`,
    CREATE: '/users',
    UPDATE_BY_ID: (id) => `/users/${id}`,
    DELETE_BY_ID: (id) => `/users/${id}`,
    CHANGE_PASSWORD: (id) => `/users/${id}/password`,
  },

  // Patients
  PATIENTS: {
    PROFILE: '/patients/me',
    LIST: '/patients',
    GET_BY_ID: (id) => `/patients/${id}`,
    UPDATE_BY_ID: (id) => `/patients/${id}`,
    DELETE_BY_ID: (id) => `/patients/${id}`,
  },

  // Doctors
  DOCTORS: {
    PROFILE: '/doctors/me',
    LIST: '/doctors',
    GET_BY_ID: (id) => `/doctors/${id}`,
    UPDATE_BY_ID: (id) => `/doctors/${id}`,
    DELETE_BY_ID: (id) => `/doctors/${id}`,
    SLOTS: (id) => `/doctors/${id}/slots`,
    VERIFY: (id) => `/doctors/${id}/verify`,
  },

  // Appointments
  APPOINTMENTS: {
    LIST: '/appointments',
    CREATE: '/appointments',
    GET_BY_ID: (id) => `/appointments/${id}`,
    UPDATE_BY_ID: (id) => `/appointments/${id}`,
    CANCEL: (id) => `/appointments/${id}/cancel`,
    RECOMMEND: '/appointments/_recommend',
    DOCTOR_SLOTS: (id) => `/appointments/doctor/${id}/slots`,
  },

  // Records
  RECORDS: {
    LIST: '/records',
    CREATE: '/records',
    GET_BY_ID: (id) => `/records/${id}`,
    UPDATE_BY_ID: (id) => `/records/${id}`,
    DELETE_BY_ID: (id) => `/records/${id}`,
  },

  // Prescriptions
  PRESCRIPTIONS: {
    LIST: '/prescriptions',
    CREATE: '/prescriptions',
    GET_BY_ID: (id) => `/prescriptions/${id}`,
    UPDATE_BY_ID: (id) => `/prescriptions/${id}`,
    STATUS: (id) => `/prescriptions/${id}/status`,
    VERIFY: (hash) => `/prescriptions/verify/${hash}`,
    DRUG_SEARCH: '/prescriptions/_drugdb/search',
  },

  // Telemedicine
  TELEMEDICINE: {
    ROOMS: '/video/rooms',
    ROOM_BY_ID: (roomId) => `/video/rooms/${roomId}`,
    START_ROOM: (roomId) => `/video/rooms/${roomId}/start`,
    END_ROOM: (roomId) => `/video/rooms/${roomId}/end`,
    ICE_CONFIG: '/video/ice',
  },

  // Communications
  COMMUNICATIONS: {
    NOTIFICATIONS: '/communications/notifications',
    NOTIFICATION_BY_ID: (id) => `/communications/notifications/${id}`,
    MESSAGES: '/communications/messages',
  },

  // Admin
  ADMIN: {
    AUDIT_LOGS: '/admin/audit',
    SYSTEM_METRICS: '/admin/metrics',
  },

  // Assistant
  ASSISTANT: {
    ASSESS: '/assistant/assess',
    RECOMMEND: '/assistant/recommend',
  },
}

export default ENDPOINTS