import http from './http.js'
import { ENDPOINTS } from './endpoints.js'

export const assistantAPI = {
  assess: (payload) => http.post(ENDPOINTS.ASSISTANT.ASSESS, payload),
  recommend: (payload) => http.post(ENDPOINTS.ASSISTANT.RECOMMEND, payload),
}

export const userAPI = {
  // Admin: list users with optional filters { role, q, page, limit }
  list: (params) => http.get(ENDPOINTS.USER.LIST, { params }),

  // Get a single user profile by id (self or admin)
  getById: (id) => http.get(ENDPOINTS.USER.GET_BY_ID(id)),

  // Admin: create a user (rare in normal flow; usually via auth registration)
  create: (data) => http.post(ENDPOINTS.USER.CREATE, data),

  // Update a user by id (self or admin)
  update: (id, data) => http.patch(ENDPOINTS.USER.UPDATE_BY_ID(id), data),

  // Change password by id (self or admin)
  changePassword: (id, data) => http.post(ENDPOINTS.USER.CHANGE_PASSWORD(id), data),

  // Admin: soft delete a user by id
  remove: (id) => http.delete(ENDPOINTS.USER.DELETE_BY_ID(id)),

  // Convenience: get current user from token (if backend exposes /me)
  getMe: () => http.get(ENDPOINTS.USER.ME),
}

// Optional: Single default export containing both APIs
export default {
  assistantAPI,
  userAPI
}
