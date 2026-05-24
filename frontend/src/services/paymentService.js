import api from './api'

export const initiatePayment = async (data) => {
  return api.post('/payments/initiate', data)
}

export const verifyPayment = async (data) => {
  return api.post('/payments/verify', data)
}

export const getPaymentMethods = async () => {
  return api.get('/payments/methods')
}

export const savePaymentMethod = async (data) => {
  return api.post('/payments/methods', data)
}

export const getPaymentHistory = async () => {
  return api.get('/payments/history')
}

export const refundPayment = async (paymentId) => {
  return api.post(`/payments/${paymentId}/refund`)
}
