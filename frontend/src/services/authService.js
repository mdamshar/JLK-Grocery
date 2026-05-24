import api from './api'

export const login = async (credentials) => {
  return api.post('/auth/login', credentials)
}

export const register = async (userData) => {
  return api.post('/auth/register', userData)
}

export const verifyOTP = async (email, otp) => {
  return api.post('/auth/verify-otp', { email, otp })
}

export const forgotPassword = async (email) => {
  return api.post('/auth/forgot-password', { email })
}

export const resetPassword = async (token, password) => {
  return api.post(`/auth/reset-password/${token}`, { password })
}

export const logout = async () => {
  return api.post('/auth/logout')
}

export const updateProfile = async (data) => {
  return api.put('/auth/profile', data)
}

export const changePassword = async (data) => {
  return api.post('/auth/change-password', data)
}
