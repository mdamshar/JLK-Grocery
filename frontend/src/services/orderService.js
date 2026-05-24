import api from './api'

export const getOrders = async (params) => {
  return api.get('/orders', { params })
}

export const getOrderById = async (id) => {
  return api.get(`/orders/${id}`)
}

export const createOrder = async (data) => {
  return api.post('/orders', data)
}

export const updateOrder = async (id, data) => {
  return api.put(`/orders/${id}`, data)
}

export const cancelOrder = async (id) => {
  return api.post(`/orders/${id}/cancel`)
}

export const getOrderTracking = async (id) => {
  return api.get(`/orders/${id}/tracking`)
}

export const validateCoupon = async (code) => {
  return api.post('/orders/validate-coupon', { code })
}
