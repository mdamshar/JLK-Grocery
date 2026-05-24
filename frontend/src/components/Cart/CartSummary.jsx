import { useState } from 'react'
import { formatPrice } from '../../utils/formatters'
import { useCart } from '../../hooks/useCart'
import Button from '../UI/Button'
import Input from '../UI/Input'
import Card from '../UI/Card'
import toast from 'react-hot-toast'

export default function CartSummary() {
  const [couponCode, setCouponCode] = useState('')
  const { subtotal, tax, discount, shipping, total, coupon, applyCouponCode, removeCouponCode, loading } = useCart()

  const handleApplyCoupon = async (e) => {
    e.preventDefault()
    if (!couponCode.trim()) {
      toast.error('Please enter a coupon code')
      return
    }
    await applyCouponCode(couponCode)
    setCouponCode('')
  }

  return (
    <Card className="cart-summary">
      <h2 className="summary-title">Order Summary</h2>

      <div className="summary-section">
        <div className="summary-row">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="summary-row">
          <span>Shipping</span>
          <span>{formatPrice(shipping)}</span>
        </div>
        <div className="summary-row">
          <span>Tax</span>
          <span>{formatPrice(tax)}</span>
        </div>
        {discount > 0 && (
          <div className="summary-row discount">
            <span>Discount {coupon && `(${coupon.code})`}</span>
            <span>-{formatPrice(discount)}</span>
          </div>
        )}
      </div>

      <div className="coupon-section">
        {!coupon ? (
          <form onSubmit={handleApplyCoupon} className="coupon-form">
            <Input
              type="text"
              placeholder="Enter coupon code"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
            />
            <Button type="submit" size="md" loading={loading}>
              Apply
            </Button>
          </form>
        ) : (
          <div className="coupon-applied">
            <span>✓ Coupon Applied: {coupon.code}</span>
            <button onClick={removeCouponCode} className="remove-coupon">
              Remove
            </button>
          </div>
        )}
      </div>

      <div className="summary-total">
        <span>Total Amount</span>
        <span className="total-price">{formatPrice(total)}</span>
      </div>

      <style>{`
        .cart-summary {
          position: sticky;
          top: 100px;
          padding: 1.5rem;
        }

        .summary-title {
          margin: 0 0 1.5rem;
          font-size: 1.25rem;
          font-weight: 700;
          color: #1f2937;
        }

        .summary-section {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 1.5rem;
          border-bottom: 1px solid #e5e7eb;
          padding-bottom: 1.5rem;
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: #6b7280;
        }

        .summary-row span:last-child {
          font-weight: 600;
          color: #1f2937;
        }

        .summary-row.discount {
          color: #10B981;
        }

        .summary-row.discount span:last-child {
          color: #10B981;
        }

        .coupon-section {
          margin-bottom: 1.5rem;
          padding: 1rem;
          background: #f9fafb;
          border-radius: 0.5rem;
        }

        .coupon-form {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .coupon-applied {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: #10B981;
          font-weight: 600;
        }

        .remove-coupon {
          background: none;
          border: none;
          color: #EF4444;
          cursor: pointer;
          text-decoration: underline;
        }

        .summary-total {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 1.5rem;
          border-top: 2px solid #1FAE4B;
          font-size: 1.125rem;
          font-weight: 700;
          color: #1f2937;
        }

        .total-price {
          color: #1FAE4B;
          font-size: 1.5rem;
        }

        @media (max-width: 768px) {
          .cart-summary {
            position: static;
          }
        }
      `}</style>
    </Card>
  )
}
