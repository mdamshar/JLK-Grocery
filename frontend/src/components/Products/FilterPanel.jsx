import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { CATEGORIES, SORT_OPTIONS } from '../../utils/constants'
import Input from '../UI/Input'

export default function FilterPanel({ filters, onFilterChange }) {
  const [expanded, setExpanded] = useState({
    search: true,
    category: true,
    price: true,
    sort: true,
  })

  const toggleSection = (section) => {
    setExpanded(prev => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  return (
    <div className="filter-panel">
      {/* Search */}
      <div className="filter-section">
        <button
          className="filter-header"
          onClick={() => toggleSection('search')}
        >
          <span>Search</span>
          <ChevronDown
            size={20}
            style={{
              transform: expanded.search ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.3s ease',
            }}
          />
        </button>
        {expanded.search && (
          <div className="filter-content">
            <Input
              type="text"
              placeholder="Search products..."
              value={filters.search}
              onChange={(e) => onFilterChange('search', e.target.value)}
            />
          </div>
        )}
      </div>

      {/* Sort */}
      <div className="filter-section">
        <button
          className="filter-header"
          onClick={() => toggleSection('sort')}
        >
          <span>Sort By</span>
          <ChevronDown
            size={20}
            style={{
              transform: expanded.sort ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.3s ease',
            }}
          />
        </button>
        {expanded.sort && (
          <div className="filter-content">
            {SORT_OPTIONS.map(option => (
              <label key={option.value} className="filter-option">
                <input
                  type="radio"
                  name="sort"
                  value={option.value}
                  checked={filters.sortBy === option.value}
                  onChange={(e) => onFilterChange('sortBy', e.target.value)}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Category */}
      <div className="filter-section">
        <button
          className="filter-header"
          onClick={() => toggleSection('category')}
        >
          <span>Category</span>
          <ChevronDown
            size={20}
            style={{
              transform: expanded.category ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.3s ease',
            }}
          />
        </button>
        {expanded.category && (
          <div className="filter-content">
            <label className="filter-option">
              <input
                type="radio"
                name="category"
                value=""
                checked={filters.category === ''}
                onChange={(e) => onFilterChange('category', e.target.value)}
              />
              <span>All Categories</span>
            </label>
            {CATEGORIES.map(cat => (
              <label key={cat} className="filter-option">
                <input
                  type="radio"
                  name="category"
                  value={cat}
                  checked={filters.category === cat}
                  onChange={(e) => onFilterChange('category', e.target.value)}
                />
                <span>{cat}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price Range */}
      <div className="filter-section">
        <button
          className="filter-header"
          onClick={() => toggleSection('price')}
        >
          <span>Price Range</span>
          <ChevronDown
            size={20}
            style={{
              transform: expanded.price ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.3s ease',
            }}
          />
        </button>
        {expanded.price && (
          <div className="filter-content">
            <div className="price-range">
              <input
                type="range"
                min="0"
                max="10000"
                value={filters.priceRange[1]}
                onChange={(e) =>
                  onFilterChange('priceRange', [filters.priceRange[0], parseInt(e.target.value)])
                }
                className="price-slider"
              />
              <div className="price-display">
                ₹0 - ₹{filters.priceRange[1]}
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .filter-panel {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          background: white;
          padding: 1.5rem;
          border-radius: 0.5rem;
          border: 1px solid #e5e7eb;
          height: fit-content;
          position: sticky;
          top: 100px;
        }

        .filter-section {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          border-bottom: 1px solid #f3f4f6;
          padding-bottom: 1rem;
        }

        .filter-section:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .filter-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: none;
          border: none;
          padding: 0;
          cursor: pointer;
          font-weight: 600;
          color: #1f2937;
          font-size: 1rem;
        }

        .filter-content {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .filter-option {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          cursor: pointer;
          padding: 0.5rem 0;
        }

        .filter-option input[type="radio"],
        .filter-option input[type="checkbox"] {
          cursor: pointer;
          accent-color: #1FAE4B;
        }

        .filter-option span {
          color: #6b7280;
          font-size: 0.95rem;
        }

        .filter-option:hover span {
          color: #1FAE4B;
        }

        .price-range {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .price-slider {
          width: 100%;
          cursor: pointer;
          accent-color: #1FAE4B;
        }

        .price-display {
          text-align: center;
          font-weight: 600;
          color: #1FAE4B;
        }

        @media (max-width: 768px) {
          .filter-panel {
            position: static;
            margin-bottom: 1.5rem;
          }
        }
      `}</style>
    </div>
  )
}
