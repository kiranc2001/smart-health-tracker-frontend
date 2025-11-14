import axios from 'axios'
import { showError } from '../utils/toast'

const API_BASE = import.meta.env.VITE_API_BASE_URL

const api = axios.create({
  baseURL: API_BASE,
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      localStorage.removeItem('userId')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  },
)

// Guard helper
const guardUserId = (userId) => {
  if (!userId) {
    console.warn('Guard: userId is falsy, redirecting to login')  // Debug log
    showError('Please log in to continue')
    window.location.href = '/login'
    throw new Error('Unauthorized')
  }
}

// User APIs
export const userAPI = {
  register: (data) => api.post('/users/register', data),
  login: (data) => api.post('/users/login', data),
  getProfile: (id) => api.get(`/users/${id}`),
  updateProfile: (id, data) => api.put(`/users/${id}`, data),
  forgotPassword: (data) => api.post('/users/forgot-password', data),
  resetPassword: (data) => api.post('/users/reset-password', data),
}

// Health Record APIs
export const recordAPI = {
  create: (data, userId) => {
    guardUserId(userId)
    return api.post('/records', data, { params: { userId } })
  },
  update: (id, data, userId) => {
    guardUserId(userId)
    return api.put(`/records/${id}`, data, { params: { userId } })
  },
  delete: (id, userId) => {
    guardUserId(userId)
    return api.delete(`/records/${id}`, { params: { userId } })
  },
  getByUser: (userId) => {
    guardUserId(userId)
    return api.get(`/records/user/${userId}`)
  },
  getByDate: (userId, date) => {
    guardUserId(userId)
    return api.get(`/records/user/${userId}/date`, { params: { date } })
  },
  exportPdf: (userId) => {
    guardUserId(userId)
    return api.get(`/records/user/${userId}/export/pdf`, { responseType: 'blob' })
  },
  exportCsv: (userId) => {
    guardUserId(userId)
    return api.get(`/records/user/${userId}/export/csv`, { responseType: 'blob' })
  },
}

// Alert APIs
export const alertAPI = {
  generate: (userId) => {
    guardUserId(userId)
    return api.post(`/alerts/generate/${userId}`)
  },
  getByUser: (userId) => {
    guardUserId(userId)
    return api.get(`/alerts/user/${userId}`)
  },
  markRead: (id, userId) => {
    guardUserId(userId)
    return api.put(`/alerts/${id}/read`, null, { params: { userId } })
  },
  getAdvice: (data) => api.post('/alerts/advice', data),
}

export default api