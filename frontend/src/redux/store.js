import { configureStore } from '@reduxjs/toolkit'
import authReducer from './authSlice'
import productReducer from './productSlice'
import cartReducer from './cartSlice'
import orderReducer from './orderSlice'
import wishlistReducer from './wishlistSlice'
import notificationReducer from './notificationSlice'

export default configureStore({
  reducer: {
    auth: authReducer,
    products: productReducer,
    cart: cartReducer,
    orders: orderReducer,
    wishlist: wishlistReducer,
    notifications: notificationReducer,
  },
})
