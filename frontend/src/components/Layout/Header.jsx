import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, ShoppingCart, User, Heart, Menu, X, LogOut } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { useCart } from '../../hooks/useCart'
import { useSelector } from 'react-redux'
import './Header.css'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { user, isAuthenticated, logout } = useAuth()
  const { itemCount } = useCart()
  const wishlistCount = useSelector(state => state.wishlist.items.length)

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`
    }
  }

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <Link to="/" className="logo">
          <span className="logo-text">JLK Grocery</span>
        </Link>

        {/* Search Bar */}
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search products..."
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="search-btn">
            <Search size={20} />
          </button>
        </form>

        {/* Right Icons */}
        <div className="header-icons">
          {isAuthenticated && (
            <>
              <Link to="/wishlist" className="header-icon" title="Wishlist">
                <Heart size={24} />
                {wishlistCount > 0 && <span className="badge">{wishlistCount}</span>}
              </Link>
              <Link to="/cart" className="header-icon" title="Cart">
                <ShoppingCart size={24} />
                {itemCount > 0 && <span className="badge">{itemCount}</span>}
              </Link>
              <div className="user-menu">
                <button className="header-icon">
                  <User size={24} />
                </button>
                <div className="dropdown-menu">
                  <Link to="/dashboard">Dashboard</Link>
                  <Link to="/profile">Profile</Link>
                  <Link to="/orders">Orders</Link>
                  <button onClick={logout} className="logout-btn">
                    <LogOut size={18} /> Logout
                  </button>
                </div>
              </div>
            </>
          )}
          {!isAuthenticated && (
            <>
              <Link to="/login" className="header-btn">Login</Link>
              <Link to="/register" className="header-btn header-btn-primary">Register</Link>
            </>
          )}

          {/* Mobile Menu Toggle */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <nav className="mobile-menu">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)}>Dashboard</Link>
              <Link to="/profile" onClick={() => setMobileMenuOpen(false)}>Profile</Link>
              <Link to="/orders" onClick={() => setMobileMenuOpen(false)}>Orders</Link>
              <Link to="/cart" onClick={() => setMobileMenuOpen(false)}>Cart ({itemCount})</Link>
              <Link to="/wishlist" onClick={() => setMobileMenuOpen(false)}>Wishlist ({wishlistCount})</Link>
              <button onClick={logout} className="logout-btn">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMobileMenuOpen(false)}>Login</Link>
              <Link to="/register" onClick={() => setMobileMenuOpen(false)}>Register</Link>
            </>
          )}
        </nav>
      )}
    </header>
  )
}
