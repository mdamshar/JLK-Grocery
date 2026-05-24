import { Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../components/UI/Button'

export default function PaymentSuccess() {
  return (
    <div className="payment-success-page">
      <div className="success-container">
        <div className="success-icon">
          <Check size={80} />
        </div>

        <h1 className="success-title">Payment Successful!</h1>

        <div className="success-details">
          <p className="success-text">
            Your order has been placed successfully. You will receive a confirmation email shortly.
          </p>

          <div className="order-info">
            <div className="info-item">
              <span className="info-label">Order Number:</span>
              <span className="info-value">ORD-{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Estimated Delivery:</span>
              <span className="info-value">3-5 Business Days</span>
            </div>
          </div>

          <p className="success-note">
            Track your order status in your account dashboard.
          </p>
        </div>

        <div className="success-actions">
          <Link to="/orders">
            <Button variant="primary">View Orders</Button>
          </Link>
          <Link to="/products">
            <Button variant="outline">Continue Shopping</Button>
          </Link>
        </div>
      </div>

      <style>{`
        .payment-success-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem 1rem;
          background: linear-gradient(135deg, #f0fdf4 0%, #e0f2fe 100%);
        }

        .success-container {
          max-width: 500px;
          background: white;
          border-radius: 1rem;
          padding: 3rem 2rem;
          text-align: center;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }

        .success-icon {
          width: 120px;
          height: 120px;
          background: #f0fdf4;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 2rem;
          color: #10B981;
        }

        .success-title {
          margin: 0 0 1rem;
          font-size: 2rem;
          font-weight: 700;
          color: #1f2937;
        }

        .success-details {
          margin-bottom: 2rem;
        }

        .success-text {
          color: #6b7280;
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }

        .order-info {
          background: #f9fafb;
          border-radius: 0.5rem;
          padding: 1rem;
          margin-bottom: 1rem;
        }

        .info-item {
          display: flex;
          justify-content: space-between;
          margin-bottom: 0.75rem;
          font-size: 0.95rem;
        }

        .info-item:last-child {
          margin-bottom: 0;
        }

        .info-label {
          color: #6b7280;
        }

        .info-value {
          font-weight: 600;
          color: #1f2937;
        }

        .success-note {
          color: #6b7280;
          font-size: 0.9rem;
          margin: 0;
        }

        .success-actions {
          display: flex;
          gap: 1rem;
          flex-direction: column;
        }

        .success-actions a {
          text-decoration: none;
        }

        .success-actions button {
          width: 100%;
        }
      `}</style>
    </div>
  )
}
