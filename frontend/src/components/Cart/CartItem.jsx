import { Trash2, Plus, Minus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import { formatPrice } from '../../utils/formatters'
import Card from '../UI/Card'

export default function CartItem({ item }) {
  const { update, remove } = useCart()

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity > 0) {
      update(item.productId || item.product?._id, newQuantity)
    }
  }

  return (
    <Card className="cart-item">
      <div className="cart-item-container">
        <Link to={`/products/${item.productId || item.product?._id}`} className="item-image-link">
          <img
            src={item.image || item.product?.image || 'https://via.placeholder.com/100'}
            alt={item.name}
            className="item-image"
          />
        </Link>

        <div className="item-details">
          <Link to={`/products/${item.productId || item.product?._id}`} className="item-name-link">
            <h4 className="item-name">{item.name}</h4>
          </Link>
          <p className="item-price">{formatPrice(item.price)}</p>
        </div>

        <div className="quantity-control">
          <button
            onClick={() => handleQuantityChange(item.quantity - 1)}
            className="qty-btn"
          >
            <Minus size={16} />
          </button>
          <span className="qty-display">{item.quantity}</span>
          <button
            onClick={() => handleQuantityChange(item.quantity + 1)}
            className="qty-btn"
          >
            <Plus size={16} />
          </button>
        </div>

        <div className="item-total">
          <p className="total-label">Total</p>
          <p className="total-price">{formatPrice(item.price * item.quantity)}</p>
        </div>

        <button
          onClick={() => remove(item.productId || item.product?._id)}
          className="delete-btn"
          title="Remove from cart"
        >
          <Trash2 size={20} />
        </button>
      </div>

      <style>{`
        .cart-item {
          padding: 1.5rem;
        }

        .cart-item-container {
          display: flex;
          gap: 1.5rem;
          align-items: center;
        }

        .item-image-link {
          flex-shrink: 0;
        }

        .item-image {
          width: 100px;
          height: 100px;
          object-fit: cover;
          border-radius: 0.5rem;
        }

        .item-details {
          flex: 1;
        }

        .item-name-link {
          text-decoration: none;
          color: inherit;
        }

        .item-name {
          margin: 0;
          font-size: 1rem;
          font-weight: 600;
          color: #1f2937;
        }

        .item-name-link:hover .item-name {
          color: #1FAE4B;
        }

        .item-price {
          margin: 0.5rem 0 0;
          color: #1FAE4B;
          font-weight: 600;
        }

        .quantity-control {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          border: 1px solid #e5e7eb;
          border-radius: 0.5rem;
          padding: 0.25rem;
        }

        .qty-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: #6b7280;
          padding: 0.35rem 0.5rem;
          display: flex;
          align-items: center;
        }

        .qty-btn:hover {
          color: #1FAE4B;
        }

        .qty-display {
          padding: 0 0.75rem;
          min-width: 30px;
          text-align: center;
          font-weight: 600;
        }

        .item-total {
          text-align: right;
          min-width: 100px;
        }

        .total-label {
          margin: 0;
          font-size: 0.85rem;
          color: #6b7280;
        }

        .total-price {
          margin: 0.25rem 0 0;
          font-size: 1.25rem;
          font-weight: 700;
          color: #1FAE4B;
        }

        .delete-btn {
          background: none;
          border: none;
          color: #EF4444;
          cursor: pointer;
          padding: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .delete-btn:hover {
          color: #dc2626;
        }

        @media (max-width: 768px) {
          .cart-item-container {
            flex-wrap: wrap;
            gap: 1rem;
          }

          .item-image {
            width: 80px;
            height: 80px;
          }

          .item-details {
            flex: 1 1 100%;
            order: 2;
          }

          .quantity-control {
            order: 3;
          }

          .item-total {
            order: 4;
          }

          .delete-btn {
            order: 5;
          }
        }

        @media (max-width: 480px) {
          .cart-item {
            padding: 1rem;
          }

          .cart-item-container {
            gap: 0.75rem;
          }

          .item-image {
            width: 70px;
            height: 70px;
          }
        }
      `}</style>
    </Card>
  )
}
