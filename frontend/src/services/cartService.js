import api from './api'

export const getCart = async () => {
  return api.get('/cart')
}

export const addToCart = async (productId, quantity) => {
  return api.post('/cart/add', { productId, quantity })
}

export const updateCartItem = async (productId, quantity) => {
  return api.put(`/cart/${productId}`, { quantity })
}

export const removeFromCart = async (productId) => {
  return api.delete(`/cart/${productId}`)
}

export const clearCart = async () => {
  return api.delete('/cart')
}

export const applyCoupon = async (code) => {
  return api.post('/cart/coupon', { code })
}

export const removeCoupon = async () => {
  return api.delete('/cart/coupon')
}
