import http from './http.js'
import { ENDPOINTS } from './endpoints.js'

export const authAPI = {
  login: (credentials) => http.post(ENDPOINTS.AUTH.LOGIN, credentials),
  registerPatient: (userData) => http.post(ENDPOINTS.AUTH.REGISTER_PATIENT, userData),
  registerDoctor: (userData) => http.post(ENDPOINTS.AUTH.REGISTER_DOCTOR, userData),
  registerHospital: (userData) => http.post(ENDPOINTS.AUTH.REGISTER_HOSPITAL, userData),
  refresh: () => http.post(ENDPOINTS.AUTH.REFRESH),
  logout: () => http.post(ENDPOINTS.AUTH.LOGOUT),
  setupMFA: (data) => http.post(ENDPOINTS.AUTH.MFA_SETUP, data),
  verifyMFA: (data) => http.post(ENDPOINTS.AUTH.MFA_VERIFY, data),
  forgotPassword: (data) => http.post(ENDPOINTS.AUTH.FORGOT_PASSWORD, data),
  resetPassword: (data) => http.post(ENDPOINTS.AUTH.RESET_PASSWORD, data),
}

export default authAPI