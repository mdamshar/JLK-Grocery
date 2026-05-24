import { useState } from 'react'
import { Mail } from 'lucide-react'
import { formatPrice } from '../../utils/formatters'

export default function RatingStars({ rating, reviewCount, onRate }) {
  const [hoverRating, setHoverRating] = useState(0)

  return (
    <div className="rating-container">
      <div className="stars-display">
        {[...Array(5)].map((_, i) => (
          <button
            key={i}
            className={`star ${i < (hoverRating || rating) ? 'filled' : ''}`}
            onClick={() => onRate?.(i + 1)}
            onMouseEnter={() => setHoverRating(i + 1)}
            onMouseLeave={() => setHoverRating(0)}
            title={`Rate ${i + 1} stars`}
          >
            ★
          </button>
        ))}
      </div>
      {reviewCount !== undefined && (
        <span className="review-count">({reviewCount} reviews)</span>
      )}

      <style>{`
        .rating-container {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .stars-display {
          display: flex;
          gap: 0.5rem;
        }

        .star {
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          color: #d1d5db;
          transition: color 0.2s ease;
        }

        .star.filled {
          color: #FBBF24;
        }

        .star:hover {
          color: #FBBF24;
        }

        .review-count {
          color: #6b7280;
          font-size: 0.9rem;
        }
      `}</style>
    </div>
  )
}
