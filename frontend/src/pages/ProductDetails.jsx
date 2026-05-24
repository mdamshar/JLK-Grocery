import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams, Link } from 'react-router-dom'
import { fetchProductById } from '../redux/productSlice'
import { addToCart } from '../redux/cartSlice'
import { addToWishlist, removeFromWishlist } from '../redux/wishlistSlice'
import { formatPrice } from '../utils/formatters'
import Button from '../components/UI/Button'
import Card from '../components/UI/Card'
import Badge from '../components/UI/Badge'
import { Heart, Star, ShoppingCart } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ProductDetails() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const { currentProduct: product, loading } = useSelector(state => state.products)
  const wishlistItems = useSelector(state => state.wishlist.items)
  const isInWishlist = wishlistItems.some(item => item._id === id || item.id === id)

  const [quantity, setQuantity] = React.useState(1)

  useEffect(() => {
    dispatch(fetchProductById(id))
  }, [id, dispatch])

  const handleAddToCart = () => {
    dispatch(addToCart({ productId: id, quantity }))
    toast.success('Added to cart!')
  }

  const handleWishlist = () => {
    if (isInWishlist) {
      dispatch(removeFromWishlist(id))
      toast.success('Removed from wishlist')
    } else {
      dispatch(addToWishlist(id))
      toast.success('Added to wishlist')
    }
  }

  if (loading || !product) {
    return <div className="loading">Loading...</div>
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <div className="product-details-page">
      <Link to="/products" className="back-link">← Back to Products</Link>

      <div className="details-container">
        <div className="product-image-section">
          <img
            src={product.image || 'https://via.placeholder.com/400'}
            alt={product.name}
            className="product-image"
          />
          {discount > 0 && <Badge variant="danger" className="discount-badge">{discount}% OFF</Badge>}
        </div>

        <Card className="product-info-section">
          <h1 className="product-title">{product.name}</h1>

          <div className="rating-section">
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  style={{
                    fill: i < Math.floor(product.rating || 0) ? '#FBBF24' : '#E5E7EB',
                    color: '#FBBF24',
                  }}
                />
              ))}
            </div>
            <span className="review-count">({product.reviews || 0} reviews)</span>
          </div>

          <div className="price-section">
            <span className="price">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="original-price">{formatPrice(product.originalPrice)}</span>
            )}
          </div>

          <p className="description">{product.description}</p>

          <div className="details-info">
            <div className="info-item">
              <span className="info-label">Stock:</span>
              <span className={product.stock > 0 ? 'in-stock' : 'out-of-stock'}>
                {product.stock > 0 ? `${product.stock} Available` : 'Out of Stock'}
              </span>
            </div>
            {product.category && (
              <div className="info-item">
                <span className="info-label">Category:</span>
                <span>{product.category}</span>
              </div>
            )}
            {product.sku && (
              <div className="info-item">
                <span className="info-label">SKU:</span>
                <span>{product.sku}</span>
              </div>
            )}
          </div>

          <div className="actions">
            <div className="quantity-selector">
              <label>Quantity:</label>
              <div className="quantity-control">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
            </div>

            <div className="buttons">
              <Button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                style={{ flex: 1 }}
              >
                <ShoppingCart size={20} /> Add to Cart
              </Button>
              <button
                onClick={handleWishlist}
                className="wishlist-btn"
                style={{ background: isInWishlist ? '#1FAE4B' : '#e5e7eb' }}
              >
                <Heart
                  size={24}
                  fill={isInWishlist ? 'currentColor' : 'none'}
                  color={isInWishlist ? 'white' : '#6b7280'}
                />
              </button>
            </div>
          </div>
        </Card>
      </div>

      <style>{`
        .product-details-page {
          padding: 2rem 1.5rem;
          max-width: 1200px;
          margin: 0 auto;
        }

        .back-link {
          display: inline-block;
          margin-bottom: 2rem;
          color: #1FAE4B;
          text-decoration: none;
          font-weight: 600;
        }

        .back-link:hover {
          text-decoration: underline;
        }

        .details-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
        }

        .product-image-section {
          position: relative;
        }

        .product-image {
          width: 100%;
          height: auto;
          border-radius: 0.5rem;
          object-fit: cover;
        }

        .discount-badge {
          position: absolute;
          top: 1rem;
          left: 1rem;
        }

        .product-info-section {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .product-title {
          margin: 0;
          font-size: 2rem;
          font-weight: 700;
          color: #1f2937;
        }

        .rating-section {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .stars {
          display: flex;
          gap: 0.25rem;
        }

        .review-count {
          color: #6b7280;
        }

        .price-section {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .price {
          font-size: 2rem;
          font-weight: 700;
          color: #1FAE4B;
        }

        .original-price {
          text-decoration: line-through;
          color: #9ca3af;
        }

        .description {
          line-height: 1.6;
          color: #6b7280;
        }

        .details-info {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          padding: 1rem;
          background: #f9fafb;
          border-radius: 0.5rem;
        }

        .info-item {
          display: flex;
          gap: 1rem;
        }

        .info-label {
          font-weight: 600;
          color: #374151;
          min-width: 100px;
        }

        .in-stock {
          color: #10B981;
          font-weight: 600;
        }

        .out-of-stock {
          color: #EF4444;
          font-weight: 600;
        }

        .actions {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .quantity-selector {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .quantity-control {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          border: 1px solid #e5e7eb;
          border-radius: 0.5rem;
          padding: 0.25rem;
        }

        .quantity-control button {
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.35rem 0.5rem;
          color: #6b7280;
        }

        .quantity-control button:hover {
          color: #1FAE4B;
        }

        .buttons {
          display: flex;
          gap: 1rem;
        }

        .wishlist-btn {
          width: 50px;
          height: 50px;
          border-radius: 0.5rem;
          border: 1px solid #e5e7eb;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .loading {
          text-align: center;
          padding: 2rem;
          color: #6b7280;
        }

        @media (max-width: 768px) {
          .details-container {
            grid-template-columns: 1fr;
          }

          .product-title {
            font-size: 1.5rem;
          }

          .price {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </div>
  )
}

import React from 'react'
