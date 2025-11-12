import http from './http.js'
import { ENDPOINTS } from './endpoints.js'

export const prescriptionsAPI = {
  getAll: (params) => http.get(ENDPOINTS.PRESCRIPTIONS.LIST, { params }),
  create: (data) => http.post(ENDPOINTS.PRESCRIPTIONS.CREATE, data),
  getById: (id) => http.get(ENDPOINTS.PRESCRIPTIONS.GET_BY_ID(id)),
  update: (id, data) => http.patch(ENDPOINTS.PRESCRIPTIONS.UPDATE_BY_ID(id), data),
  changeStatus: (id, data) => http.post(ENDPOINTS.PRESCRIPTIONS.STATUS(id), data),
  verify: (hash) => http.get(ENDPOINTS.PRESCRIPTIONS.VERIFY(hash)),
  searchDrugs: (params) => http.get(ENDPOINTS.PRESCRIPTIONS.DRUG_SEARCH, { params }),
}

export default prescriptionsAPI