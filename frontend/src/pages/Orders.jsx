import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchOrders } from '../redux/orderSlice'
import Card from '../components/UI/Card'
import Badge from '../components/UI/Badge'
import { formatDate, formatPrice, formatOrderNumber } from '../utils/formatters'
import { ORDER_STATUS } from '../utils/constants'

export default function Orders() {
  const dispatch = useDispatch()
  const { orders, loading } = useSelector(state => state.orders)

  useEffect(() => {
    dispatch(fetchOrders())
  }, [dispatch])

  if (loading) {
    return <div className="loading">Loading orders...</div>
  }

  if (orders.length === 0) {
    return (
      <div className="no-orders">
        <p>No orders found</p>
      </div>
    )
  }

  return (
    <div className="orders-page">
      <h1 className="page-title">My Orders</h1>

      <div className="orders-list">
        {orders.map(order => (
          <Card key={order._id} className="order-card">
            <div className="order-header">
              <div className="order-info">
                <h3 className="order-number">{formatOrderNumber(order._id)}</h3>
                <p className="order-date">{formatDate(order.createdAt)}</p>
              </div>
              <Badge variant="success">{ORDER_STATUS[order.status] || order.status}</Badge>
            </div>

            <div className="order-details">
              <div className="detail-item">
                <span className="detail-label">Total Amount:</span>
                <span className="detail-value">{formatPrice(order.total)}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Items:</span>
                <span className="detail-value">{order.items?.length || 0}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Delivery Address:</span>
                <span className="detail-value">{order.shippingAddress?.city}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <style>{`
        .orders-page {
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

        .orders-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .order-card {
          padding: 1.5rem;
        }

        .order-header {
          display: flex;
          justify-content: space-between;
          align-items: start;
          margin-bottom: 1rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid #e5e7eb;
        }

        .order-info {
          flex: 1;
        }

        .order-number {
          margin: 0;
          font-size: 1.125rem;
          font-weight: 600;
          color: #1f2937;
        }

        .order-date {
          margin: 0.25rem 0 0;
          color: #6b7280;
          font-size: 0.9rem;
        }

        .order-details {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
        }

        .detail-item {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .detail-label {
          font-size: 0.85rem;
          color: #6b7280;
          font-weight: 600;
          text-transform: uppercase;
        }

        .detail-value {
          color: #1f2937;
          font-weight: 600;
        }

        .no-orders {
          text-align: center;
          padding: 2rem;
          color: #6b7280;
        }

        .loading {
          text-align: center;
          padding: 2rem;
          color: #6b7280;
        }

        @media (max-width: 768px) {
          .order-header {
            flex-direction: column;
            gap: 1rem;
          }

          .order-details {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  )
}
