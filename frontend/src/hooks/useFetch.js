import { useState, useEffect, useCallback } from 'react'
import { useSelector } from 'react-redux'

export const useFetch = (asyncThunk, deps = []) => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const execute = useCallback(async (...args) => {
    setLoading(true)
    setError(null)
    try {
      const response = await asyncThunk(...args)
      setData(response)
      return response
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'An error occurred'
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (deps.length === 0) {
      execute()
    }
  }, deps)

  const refetch = useCallback(() => {
    execute()
  }, [execute])

  return { data, loading, error, execute, refetch }
}

export const useFetchFromRedux = (selector) => {
  const { data, loading, error } = useSelector(selector)
  
  return {
    data,
    loading,
    error,
    isLoading: loading,
    isError: !!error,
  }
}
