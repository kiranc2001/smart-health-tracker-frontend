import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { showError, showSuccess } from '../utils/toast'

export const useApi = (apiCall) => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [data, setData] = useState(null)
  const { userId } = useAuth()

  const execute = async (...args) => {
    setLoading(true)
    setError(null)
    try {
      const response = await apiCall(...args, userId)
      setData(response.data)
      showSuccess('Operation successful')
      return response.data
    } catch (err) {
      setError(err.response?.data?.error || err.message)
      showError(err.response?.data?.error || 'Something went wrong')
      throw err
    } finally {
      setLoading(false)
    }
  }

  return { execute, loading, error, data }
}