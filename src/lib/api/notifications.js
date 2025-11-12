import http from './http.js'
import { ENDPOINTS } from './endpoints.js'

export const notificationsAPI = {
  getAll: (params) => http.get(ENDPOINTS.COMMUNICATIONS.NOTIFICATIONS, { params }),
  getById: (id) => http.get(ENDPOINTS.COMMUNICATIONS.NOTIFICATION_BY_ID(id)),
  markAsRead: (id) => http.patch(ENDPOINTS.COMMUNICATIONS.NOTIFICATION_BY_ID(id), { read: true }),
  delete: (id) => http.delete(ENDPOINTS.COMMUNICATIONS.NOTIFICATION_BY_ID(id)),
}

export default notificationsAPI