import http from './http.js'
import { ENDPOINTS } from './endpoints.js'

export const recordsAPI = {
  getAll: (params) => http.get(ENDPOINTS.RECORDS.LIST, { params }),
  create: (data) => http.post(ENDPOINTS.RECORDS.CREATE, data),
  getById: (id) => http.get(ENDPOINTS.RECORDS.GET_BY_ID(id)),
  update: (id, data) => http.patch(ENDPOINTS.RECORDS.UPDATE_BY_ID(id), data),
  delete: (id) => http.delete(ENDPOINTS.RECORDS.DELETE_BY_ID(id)),
}

export default recordsAPI