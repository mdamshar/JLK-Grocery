import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchWishlist } from '../redux/wishlistSlice'
import ProductCard from '../components/Products/ProductCard'
import Button from '../components/UI/Button'
import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'

export default function Wishlist() {
  const dispatch = useDispatch()
  const { items, loading } = useSelector(state => state.wishlist)

  useEffect(() => {
    dispatch(fetchWishlist())
  }, [dispatch])

  if (items.length === 0) {
    return (
      <div className="empty-wishlist">
        <div className="empty-content">
          <Heart size={64} className="empty-icon" />
          <h2>Your Wishlist is Empty</h2>
          <p>Add products to your wishlist to view them later</p>
          <Link to="/products">
            <Button>Browse Products</Button>
          </Link>
        </div>

        <style>{`
          .empty-wishlist {
            padding: 4rem 1.5rem;
            text-align: center;
          }

          .empty-content {
            max-width: 400px;
            margin: 0 auto;
          }

          .empty-icon {
            color: #d1d5db;
            margin-bottom: 1.5rem;
          }

          .empty-wishlist h2 {
            font-size: 1.5rem;
            margin: 1rem 0;
          }

          .empty-wishlist p {
            color: #6b7280;
            margin-bottom: 2rem;
          }
        `}</style>
      </div>
    )
  }

  return (
    <div className="wishlist-page">
      <h1 className="page-title">My Wishlist</h1>

      <div className="wishlist-grid">
        {items.map(item => (
          <ProductCard key={item._id || item.id} product={item} />
        ))}
      </div>

      <style>{`
        .wishlist-page {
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

        .wishlist-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 1.5rem;
        }

        @media (max-width: 1024px) {
          .wishlist-grid {
            grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
          }
        }

        @media (max-width: 768px) {
          .wishlist-grid {
            grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
            gap: 1rem;
          }
        }

        @media (max-width: 480px) {
          .wishlist-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 0.75rem;
          }
        }
      `}</style>
    </div>
  )
}
