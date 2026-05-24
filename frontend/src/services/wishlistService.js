import api from './api'

export const getWishlist = async () => {
  return api.get('/wishlist')
}

export const addToWishlist = async (productId) => {
  return api.post('/wishlist', { productId })
}

export const removeFromWishlist = async (productId) => {
  return api.delete(`/wishlist/${productId}`)
}

export const checkWishlist = async (productId) => {
  return api.get(`/wishlist/check/${productId}`)
}

export const clearWishlist = async () => {
  return api.delete('/wishlist')
}
