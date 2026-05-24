import api from './api'

export const getProducts = async (params) => {
  return api.get('/products', { params })
}

export const getProductById = async (id) => {
  return api.get(`/products/${id}`)
}

export const getCategories = async () => {
  return api.get('/categories')
}

export const searchProducts = async (query, params) => {
  return api.get(`/products/search?q=${query}`, { params })
}

export const getProductReviews = async (productId) => {
  return api.get(`/products/${productId}/reviews`)
}

export const addProductReview = async (productId, data) => {
  return api.post(`/products/${productId}/reviews`, data)
}

export const getFeaturedProducts = async () => {
  return api.get('/products/featured')
}

export const getProductsByCategory = async (category, params) => {
  return api.get(`/products/category/${category}`, { params })
}
