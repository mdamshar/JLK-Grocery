import { useSelector, useDispatch } from 'react-redux'
import { useEffect } from 'react'
import { addToCart, removeFromCart, updateCartItem, fetchCart, applyCoupon, clearCart, removeCoupon } from '../redux/cartSlice'
import toast from 'react-hot-toast'

export const useCart = () => {
  const dispatch = useDispatch()
  const { items, subtotal, tax, discount, shipping, total, coupon, loading, error } = useSelector(state => state.cart)

  useEffect(() => {
    dispatch(fetchCart())
  }, [dispatch])

  const add = async (productId, quantity) => {
    try {
      const result = await dispatch(addToCart({ productId, quantity }))
      if (result.payload) {
        toast.success('Added to cart!')
      }
      return result
    } catch (err) {
      toast.error('Failed to add to cart')
    }
  }

  const update = async (productId, quantity) => {
    try {
      if (quantity <= 0) {
        return remove(productId)
      }
      const result = await dispatch(updateCartItem({ productId, quantity }))
      if (result.payload) {
        toast.success('Cart updated!')
      }
      return result
    } catch (err) {
      toast.error('Failed to update cart')
    }
  }

  const remove = async (productId) => {
    try {
      const result = await dispatch(removeFromCart(productId))
      if (result.payload) {
        toast.success('Removed from cart!')
      }
      return result
    } catch (err) {
      toast.error('Failed to remove from cart')
    }
  }

  const applyCouponCode = async (code) => {
    try {
      const result = await dispatch(applyCoupon(code))
      if (result.payload) {
        toast.success('Coupon applied!')
      }
      return result
    } catch (err) {
      toast.error('Invalid coupon code')
    }
  }

  const removeCouponCode = () => {
    dispatch(removeCoupon())
    toast.success('Coupon removed')
  }

  const clear = () => {
    dispatch(clearCart())
  }

  const itemCount = items.reduce((acc, item) => acc + (item.quantity || 1), 0)

  return {
    items,
    itemCount,
    subtotal,
    tax,
    discount,
    shipping,
    total,
    coupon,
    loading,
    error,
    add,
    update,
    remove,
    applyCouponCode,
    removeCouponCode,
    clear,
  }
}
