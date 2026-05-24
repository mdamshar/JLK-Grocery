import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { fetchCart } from '../redux/cartSlice'
import CartItem from '../components/Cart/CartItem'
import CartSummary from '../components/Cart/CartSummary'
import Button from '../components/UI/Button'
import { ShoppingCart } from 'lucide-react'

export default function Cart() {
  const dispatch = useDispatch()
  const { items, loading } = useSelector(state => state.cart)

  useEffect(() => {
    dispatch(fetchCart())
  }, [dispatch])

  if (items.length === 0) {
    return (
      <div className="empty-cart">
        <div className="empty-cart-content">
          <ShoppingCart size={64} className="empty-icon" />
          <h2>Your Cart is Empty</h2>
          <p>Add some products to get started!</p>
          <Link to="/products">
            <Button>Continue Shopping</Button>
          </Link>
        </div>

        <style>{`
          .empty-cart {
            padding: 4rem 1.5rem;
            text-align: center;
          }

          .empty-cart-content {
            max-width: 400px;
            margin: 0 auto;
          }

          .empty-icon {
            color: #d1d5db;
            margin-bottom: 1.5rem;
          }

          .empty-cart h2 {
            font-size: 1.5rem;
            margin: 1rem 0;
            color: #1f2937;
          }

          .empty-cart p {
            color: #6b7280;
            margin-bottom: 2rem;
          }
        `}</style>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <h1 className="page-title">Shopping Cart</h1>

      <div className="cart-container">
        <div className="cart-items">
          {items.map(item => (
            <CartItem key={item.productId || item.product?._id} item={item} />
          ))}
        </div>

        <aside className="cart-sidebar">
          <CartSummary />
          <Link to="/checkout" style={{ textDecoration: 'none' }}>
            <Button style={{ width: '100%', marginTop: '1rem' }}>
              Proceed to Checkout
            </Button>
          </Link>
        </aside>
      </div>

      <style>{`
        .cart-page {
          padding: 2rem 1.5rem;
          max-width: 1400px;
          margin: 0 auto;
        }

        .page-title {
          margin: 0 0 2rem;
          font-size: 2rem;
          font-weight: 700;
          color: #1f2937;
        }

        .cart-container {
          display: grid;
          grid-template-columns: 1fr 350px;
          gap: 2rem;
        }

        .cart-items {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .cart-sidebar {
          height: fit-content;
        }

        @media (max-width: 768px) {
          .cart-container {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  )
}
