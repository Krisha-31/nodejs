import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { LOGO_URL } from '../assets/shopData'
import { useStore } from '../assets/StoreContext'

export default function Header() {
  const navigate = useNavigate()
  const location = useLocation()
  const {
    currency,
    setCurrency,
    cartCount,
    setCartOpen,
    wishlist,
    setWishlistOpen,
    currentUser,
  } = useStore()

  const [searchTerm, setSearchTerm] = useState('')
  const [isStuck, setIsStuck] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setIsStuck(window.scrollY > 44)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const query = searchTerm.trim()
    navigate(query ? `/collection?q=${encodeURIComponent(query)}` : '/collection')
  }

  const params = new URLSearchParams(location.search)
  const activeCategory = params.get('category')
  const isHome = location.pathname === '/'
  const isCollection =
    location.pathname === '/collection' || location.pathname === '/collections'
  const isBlog = location.pathname.startsWith('/blog')
  const isAbout = location.pathname === '/about'
  const isAddProduct = location.pathname === '/add-product'

  return (
    <header className="site-header">
      <div className="top-panel">
        <div className="container top-panel-inner">
          <div>Order online or call us (1800) 000 8808</div>
          <div className="top-panel-right">
            <button
              type="button"
              className="top-utility-btn"
              title="My account"
              onClick={() => navigate('/account')}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
              </svg>
              <span>{currentUser ? currentUser.name.split(' ')[0] : 'My Account'}</span>
            </button>

            <button
              type="button"
              className="top-utility-btn"
              onClick={() => setWishlistOpen(true)}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              <span>Wishlist{wishlist.length > 0 ? ` (${wishlist.length})` : ''}</span>
            </button>

            <select
              aria-label="Currency selector"
              className="currency-select"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
            >
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
            </select>
          </div>
        </div>
      </div>

      {isStuck && <div className="header-spacer" />}

      <div className={`header-main-wrap ${isStuck ? 'is-stuck' : ''}`}>
        <div className="container">
          <div className="header-main-row">
            <Link to="/" className="header-logo" aria-label="Shoprom Home">
              <img src={LOGO_URL} alt="Shoprom" />
            </Link>

            <form className="header-search-form" onSubmit={handleSearchSubmit}>
              <input
                type="text"
                className="header-search-input"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button type="submit" className="header-search-btn">
                Search
              </button>
            </form>

            <button
              type="button"
              className="header-cart-btn"
              onClick={() => setCartOpen(true)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2zM7.16 14.26l.03-.12.9-1.64h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0 0 20 3.5H5.21l-.94-2H1v2h2l3.6 7.59-1.35 2.44C4.52 14.37 5.48 16 7 16h12v-2H7.42c-.14 0-.25-.11-.26-.24z" />
              </svg>
              <span>
                <strong>MY CART:</strong> {cartCount} item(s)
              </span>
            </button>

            <button
              type="button"
              className="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              Menu
            </button>
          </div>

          <nav className={`main-nav ${mobileMenuOpen ? 'open' : ''}`}>
            <ul className="main-nav-list">
              <li>
                <Link
                  to="/"
                  className={`main-nav-link ${isHome ? 'active' : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/collection"
                  className={`main-nav-link ${
                    isCollection && !activeCategory ? 'active' : ''
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Collection
                </Link>
              </li>
              <li>
                <Link
                  to="/collection?category=all"
                  className={`main-nav-link ${
                    isCollection && activeCategory === 'all' ? 'active' : ''
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Catalog
                </Link>
              </li>
              <li>
                <Link
                  to="/collection?category=sale"
                  className={`main-nav-link ${
                    isCollection && activeCategory === 'sale' ? 'active' : ''
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sale
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className={`main-nav-link ${isBlog ? 'active' : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className={`main-nav-link ${isAbout ? 'active' : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/add-product"
                  className={`main-nav-link ${isAddProduct ? 'active' : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Add Product
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  )
}