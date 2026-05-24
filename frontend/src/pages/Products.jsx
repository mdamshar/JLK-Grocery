import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts, setFilter } from '../redux/productSlice'
import { gridStyles } from '../components/Products/ProductGrid'
import ProductGrid from '../components/Products/ProductGrid'
import FilterPanel from '../components/Products/FilterPanel'

export default function Products() {
  const dispatch = useDispatch()
  const { products, filters, loading } = useSelector(state => state.products)
  const [layoutGrid, setLayoutGrid] = useState(true)

  useEffect(() => {
    dispatch(fetchProducts(filters))
  }, [filters, dispatch])

  const handleFilterChange = (key, value) => {
    dispatch(setFilter({ [key]: value }))
  }

  return (
    <div className="products-page">
      <h1 className="page-title">Products</h1>

      <div className="products-container">
        <aside className="sidebar">
          <FilterPanel filters={filters} onFilterChange={handleFilterChange} />
        </aside>

        <main className="products-main">
          <ProductGrid products={products} loading={loading} />
        </main>
      </div>

      <style>{`
        .products-page {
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

        .products-container {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 2rem;
        }

        .sidebar {
          height: fit-content;
        }

        .products-main {
          width: 100%;
        }

        ${gridStyles}

        @media (max-width: 1024px) {
          .products-container {
            grid-template-columns: 250px 1fr;
            gap: 1.5rem;
          }
        }

        @media (max-width: 768px) {
          .products-container {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .sidebar {
            order: 2;
          }

          .products-main {
            order: 1;
          }
        }
      `}</style>
    </div>
  )
}
