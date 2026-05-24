import { Heart, ShoppingCart, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import { useSelector, useDispatch } from 'react-redux'
import { addToWishlist, removeFromWishlist } from '../../redux/wishlistSlice'
import { formatPrice } from '../../utils/formatters'
import toast from 'react-hot-toast'
import Card from '../UI/Card'
import Badge from '../UI/Badge'

export default function ProductCard({ product }) {
  const { add: addToCart } = useCart()
  const dispatch = useDispatch()
  const wishlistItems = useSelector(state => state.wishlist.items)
  const isInWishlist = wishlistItems.some(item => item._id === product._id || item.id === product._id)

  const discount = product.originalPrice && product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  const handleAddToCart = async (e) => {
    e.preventDefault()
    await addToCart(product._id || product.id, 1)
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    if (isInWishlist) {
      dispatch(removeFromWishlist(product._id || product.id))
      toast.success('Removed from wishlist')
    } else {
      dispatch(addToWishlist(product._id || product.id))
      toast.success('Added to wishlist')
    }
  }

  return (
    <Link to={`/products/${product._id || product.id}`}>
      <Card hover className="product-card">
        <div className="product-image-wrapper">
          <img
            src={product.image || 'https://via.placeholder.com/250'}
            alt={product.name}
            className="product-image"
          />
          {discount > 0 && <Badge variant="danger">{discount}% OFF</Badge>}
          {product.stock <= 5 && product.stock > 0 && (
            <Badge variant="warning">Low Stock</Badge>
          )}
          {product.stock === 0 && <Badge variant="secondary">Out of Stock</Badge>}
          
          <button
            className="wishlist-btn"
            onClick={handleWishlist}
            style={{
              background: isInWishlist ? '#1FAE4B' : 'white',
              color: isInWishlist ? 'white' : '#374151',
            }}
          >
            <Heart size={20} fill={isInWishlist ? 'currentColor' : 'none'} />
          </button>
        </div>

        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>
          
          {product.description && (
            <p className="product-desc">{product.description.substring(0, 60)}...</p>
          )}

          <div className="product-rating">
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  style={{
                    fill: i < Math.floor(product.rating || 0) ? '#FBBF24' : '#E5E7EB',
                    color: '#FBBF24',
                  }}
                />
              ))}
            </div>
            <span className="rating-count">({product.reviews || 0})</span>
          </div>

          <div className="product-price">
            <span className="price">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="original-price">{formatPrice(product.originalPrice)}</span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            className="add-to-cart-btn"
            disabled={product.stock === 0}
            style={{
              opacity: product.stock === 0 ? 0.5 : 1,
              cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
            }}
          >
            <ShoppingCart size={18} />
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>

        <style>{`
          .product-card {
            display: flex;
            flex-direction: column;
            height: 100%;
            overflow: hidden;
          }

          .product-image-wrapper {
            position: relative;
            width: 100%;
            padding-bottom: 100%;
            overflow: hidden;
            background: #f3f4f6;
          }

          .product-image {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
          }

          .wishlist-btn {
            position: absolute;
            top: 10px;
            right: 10px;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            border: none;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          }

          .wishlist-btn:hover {
            transform: scale(1.1);
          }

          .product-info {
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
            padding: 1rem 0 0;
          }

          .product-name {
            font-size: 1rem;
            font-weight: 600;
            color: #1f2937;
            margin: 0;
            line-height: 1.4;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }

          .product-desc {
            color: #6b7280;
            font-size: 0.85rem;
            margin: 0;
            line-height: 1.4;
          }

          .product-rating {
            display: flex;
            align-items: center;
            gap: 0.5rem;
          }

          .stars {
            display: flex;
            gap: 2px;
          }

          .rating-count {
            color: #9ca3af;
            font-size: 0.85rem;
          }

          .product-price {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            margin: 0.5rem 0;
          }

          .price {
            font-size: 1.25rem;
            font-weight: 700;
            color: #1FAE4B;
          }

          .original-price {
            text-decoration: line-through;
            color: #9ca3af;
            font-size: 0.95rem;
          }

          .add-to-cart-btn {
            width: 100%;
            padding: 0.75rem;
            background: #1FAE4B;
            color: white;
            border: none;
            border-radius: 0.5rem;
            cursor: pointer;
            font-weight: 600;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            margin-top: auto;
            transition: all 0.3s ease;
          }

          .add-to-cart-btn:hover:not(:disabled) {
            background: #15803d;
          }

          .add-to-cart-btn:disabled {
            cursor: not-allowed;
            background: #d1d5db;
          }
        `}</style>
      </Card>
    </Link>
  )
}
