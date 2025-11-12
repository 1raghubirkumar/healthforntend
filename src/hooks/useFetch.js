import { useState, useEffect } from 'react'
import http from '../lib/api/http.js'

const useFetch = (url, options = {}) => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchData = async (fetchUrl = url, fetchOptions = options) => {
    setLoading(true)
    setError(null)

    try {
      const response = await http(fetchUrl, fetchOptions)
      setData(response.data)
      return response.data
    } catch (err) {
      setError(err.response?.data?.error || err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (url && options.autoFetch !== false) {
      fetchData()
    }
  }, [url])

  return { data, loading, error, refetch: fetchData }
}

export default useFetch