import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import * as cartService from '../services/cartService'

export const fetchCart = createAsyncThunk(
  'cart/fetchCart',
  async (_, { rejectWithValue }) => {
    try {
      const response = await cartService.getCart()
      return response
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch cart')
    }
  }
)

export const addToCart = createAsyncThunk(
  'cart/addToCart',
  async ({ productId, quantity }, { rejectWithValue }) => {
    try {
      const response = await cartService.addToCart(productId, quantity)
      return response
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to add to cart')
    }
  }
)

export const updateCartItem = createAsyncThunk(
  'cart/updateCartItem',
  async ({ productId, quantity }, { rejectWithValue }) => {
    try {
      const response = await cartService.updateCartItem(productId, quantity)
      return response
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update cart')
    }
  }
)

export const removeFromCart = createAsyncThunk(
  'cart/removeFromCart',
  async (productId, { rejectWithValue }) => {
    try {
      const response = await cartService.removeFromCart(productId)
      return response
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to remove from cart')
    }
  }
)

export const applyCoupon = createAsyncThunk(
  'cart/applyCoupon',
  async (code, { rejectWithValue }) => {
    try {
      const response = await cartService.applyCoupon(code)
      return response
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Invalid coupon code')
    }
  }
)

const initialState = {
  items: [],
  subtotal: 0,
  tax: 0,
  discount: 0,
  shipping: 0,
  total: 0,
  coupon: null,
  loading: false,
  error: null,
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    clearCart: (state) => {
      state.items = []
      state.subtotal = 0
      state.tax = 0
      state.discount = 0
      state.shipping = 0
      state.total = 0
      state.coupon = null
    },
    removeCoupon: (state) => {
      state.coupon = null
      state.discount = 0
      state.total = state.subtotal + state.tax + state.shipping
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Cart
      .addCase(fetchCart.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload.items || []
        state.subtotal = action.payload.subtotal || 0
        state.tax = action.payload.tax || 0
        state.discount = action.payload.discount || 0
        state.shipping = action.payload.shipping || 0
        state.total = action.payload.total || 0
        state.coupon = action.payload.coupon || null
        state.error = null
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

      // Add to Cart
      .addCase(addToCart.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload.items || []
        state.subtotal = action.payload.subtotal || 0
        state.tax = action.payload.tax || 0
        state.total = action.payload.total || 0
        state.error = null
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

      // Update Cart Item
      .addCase(updateCartItem.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateCartItem.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload.items || []
        state.subtotal = action.payload.subtotal || 0
        state.tax = action.payload.tax || 0
        state.total = action.payload.total || 0
        state.error = null
      })
      .addCase(updateCartItem.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

      // Remove from Cart
      .addCase(removeFromCart.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload.items || []
        state.subtotal = action.payload.subtotal || 0
        state.tax = action.payload.tax || 0
        state.total = action.payload.total || 0
        state.error = null
      })
      .addCase(removeFromCart.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

      // Apply Coupon
      .addCase(applyCoupon.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(applyCoupon.fulfilled, (state, action) => {
        state.loading = false
        state.coupon = action.payload.coupon
        state.discount = action.payload.discount || 0
        state.total = action.payload.total || 0
        state.error = null
      })
      .addCase(applyCoupon.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { clearCart, removeCoupon } = cartSlice.actions
export default cartSlice.reducer
