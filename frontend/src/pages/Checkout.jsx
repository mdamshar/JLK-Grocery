import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { useForm } from '../hooks/useForm'
import { validateCheckout } from '../utils/validators'
import { formatPrice } from '../utils/formatters'
import Button from '../components/UI/Button'
import Input from '../components/UI/Input'
import Card from '../components/UI/Card'
import Select from '../components/UI/Select'
import toast from 'react-hot-toast'

const states = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
]

export default function Checkout() {
  const navigate = useNavigate()
  const [paymentMethod, setPaymentMethod] = useState('razorpay')
  const { items, total } = useSelector(state => state.cart)

  const { values, errors, touched, handleChange, handleBlur, handleSubmit } = useForm(
    {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      postalCode: '',
      state: '',
    },
    async (values) => {
      if (items.length === 0) {
        toast.error('Cart is empty')
        return
      }
      // Process order creation here
      toast.success('Order created successfully!')
      navigate('/payment-success')
    },
    validateCheckout
  )

  useEffect(() => {
    if (items.length === 0) {
      navigate('/cart')
    }
  }, [items, navigate])

  return (
    <div className="checkout-page">
      <h1 className="page-title">Checkout</h1>

      <div className="checkout-container">
        <div className="checkout-form-section">
          <Card>
            <h2 className="section-title">Shipping Address</h2>

            <form onSubmit={handleSubmit} className="checkout-form">
              <div className="form-row">
                <Input
                  label="First Name"
                  name="firstName"
                  value={values.firstName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errors.firstName}
                  touched={touched.firstName}
                  required
                />
                <Input
                  label="Last Name"
                  name="lastName"
                  value={values.lastName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errors.lastName}
                  touched={touched.lastName}
                  required
                />
              </div>

              <Input
                label="Email"
                type="email"
                name="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.email}
                touched={touched.email}
                required
              />

              <Input
                label="Phone Number"
                type="tel"
                name="phone"
                value={values.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.phone}
                touched={touched.phone}
                required
              />

              <Input
                label="Address"
                name="address"
                value={values.address}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.address}
                touched={touched.address}
                required
              />

              <div className="form-row">
                <Input
                  label="City"
                  name="city"
                  value={values.city}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errors.city}
                  touched={touched.city}
                  required
                />
                <Input
                  label="Postal Code"
                  name="postalCode"
                  value={values.postalCode}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errors.postalCode}
                  touched={touched.postalCode}
                  required
                />
              </div>

              <Select
                label="State"
                name="state"
                options={states}
                value={values.state}
                onChange={handleChange}
                error={errors.state}
                touched={touched.state}
                required
              />

              <h2 className="section-title" style={{ marginTop: '2rem' }}>Payment Method</h2>

              <div className="payment-options">
                <label className="payment-option">
                  <input
                    type="radio"
                    value="razorpay"
                    checked={paymentMethod === 'razorpay'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>Razorpay</span>
                </label>
                <label className="payment-option">
                  <input
                    type="radio"
                    value="stripe"
                    checked={paymentMethod === 'stripe'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>Stripe</span>
                </label>
                <label className="payment-option">
                  <input
                    type="radio"
                    value="upi"
                    checked={paymentMethod === 'upi'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>UPI</span>
                </label>
                <label className="payment-option">
                  <input
                    type="radio"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>Cash on Delivery</span>
                </label>
              </div>

              <Button type="submit" style={{ width: '100%', marginTop: '1.5rem' }}>
                Place Order
              </Button>
            </form>
          </Card>
        </div>

        <aside className="order-summary-section">
          <Card>
            <h2 className="section-title">Order Summary</h2>

            <div className="order-items">
              {items.map(item => (
                <div key={item.productId} className="order-item">
                  <span>{item.name} x {item.quantity}</span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="order-total">
              <span>Total:</span>
              <span className="total-amount">{formatPrice(total)}</span>
            </div>
          </Card>
        </aside>
      </div>

      <style>{`
        .checkout-page {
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

        .checkout-container {
          display: grid;
          grid-template-columns: 1fr 350px;
          gap: 2rem;
        }

        .checkout-form-section {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .section-title {
          margin: 0 0 1.5rem;
          font-size: 1.25rem;
          font-weight: 600;
          color: #1f2937;
        }

        .checkout-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .payment-options {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .payment-option {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem;
          border: 2px solid #e5e7eb;
          border-radius: 0.5rem;
          cursor: pointer;
        }

        .payment-option input[type="radio"]:checked + span {
          color: #1FAE4B;
          font-weight: 600;
        }

        .payment-option:has(input[type="radio"]:checked) {
          border-color: #1FAE4B;
          background: #f0fdf4;
        }

        .order-summary-section {
          height: fit-content;
          position: sticky;
          top: 100px;
        }

        .order-items {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-bottom: 1rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid #e5e7eb;
        }

        .order-item {
          display: flex;
          justify-content: space-between;
          color: #6b7280;
          font-size: 0.95rem;
        }

        .order-total {
          display: flex;
          justify-content: space-between;
          padding-top: 1rem;
          font-weight: 700;
          color: #1f2937;
          border-top: 2px solid #1FAE4B;
        }

        .total-amount {
          color: #1FAE4B;
          font-size: 1.25rem;
        }

        @media (max-width: 768px) {
          .checkout-container {
            grid-template-columns: 1fr;
          }

          .form-row,
          .payment-options {
            grid-template-columns: 1fr;
          }

          .order-summary-section {
            position: static;
          }
        }
      `}</style>
    </div>
  )
}
