import { useState } from 'react'
import { Link } from 'react-router-dom'

const FOOTER_CATEGORIES = [
  { label: 'Clothing and Accessories', slug: 'clothing-and-accessories' },
  { label: 'Computers and Printers', slug: 'computers-and-printers' },
  { label: 'Food and Gift Baskets', slug: 'food-and-gift-baskets' },
  { label: 'Furniture', slug: 'furniture' },
  { label: 'Gift Cards and Tickets', slug: 'gift-cards-and-tickets' },
  { label: 'Goods for Children', slug: 'goods-for-children' },
  { label: 'Health and Beauty', slug: 'health-and-beauty' },
  { label: 'Home and Decor', slug: 'home-and-decor' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email.trim()) {
      setSubscribed(true)
      setEmail('')
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <section className="newsletter-bar">
        <div className="container newsletter-inner">
          <p className="newsletter-heading">
            Subscribe to our emails for coupons, deals and more
          </p>

          <div style={{ flex: 1, maxWidth: 770 }}>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                required
                className="newsletter-input"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setSubscribed(false)
                }}
              />
              <button type="submit" className="newsletter-btn">
                Subscribe
              </button>
            </form>
            {subscribed && (
              <div className="newsletter-feedback">
                Thank you for subscribing to Shoprom deals!
              </div>
            )}
          </div>
        </div>
      </section>

      <footer className="site-footer" id="footer-about">
        <div className="container">
          <div className="footer-columns">
            <div className="footer-col">
              <h3>About Our Company</h3>
              <p className="footer-about">
                What can be more convenient than having all the assortment of
                any-type-of-products in one place? When you don’t have to dash
                to different shops looking for a specific brand, whether it is
                a bathroom cleaner or an activity tracker. All-in-one-shop, this
                is a way to save your time and money.
              </p>
            </div>

            <div className="footer-col">
              <h3>Categories</h3>
              <ul className="footer-links">
                {FOOTER_CATEGORIES.map((cat) => (
                  <li key={cat.slug}>
                    <Link to={`/collection?category=${cat.slug}`}>
                      {cat.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h3>Information</h3>
              <ul className="footer-links">
                <li>
                  <Link to="/about">About Us</Link>
                </li>
                <li>
                  <Link to="/collection?category=all">Catalog</Link>
                </li>
                <li>
                  <a href="#footer-about">Contact Us</a>
                </li>
                <li>
                  <Link to="/collection">Collections</Link>
                </li>
                <li>
                  <a href="#footer-about">Password</a>
                </li>
                <li>
                  <a href="#footer-about">Privacy Policy</a>
                </li>
                <li>
                  <Link to="/blog">Blog</Link>
                </li>
                <li>
                  <Link to="/add-product">Add Product</Link>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h3>My Account</h3>
              <ul className="footer-links">
                <li>
                  <Link to="/account">My Account</Link>
                </li>
                <li>
                  <Link to="/account?tab=login">Log in</Link>
                </li>
                <li>
                  <Link to="/account?tab=addresses">My Addresses</Link>
                </li>
                <li>
                  <Link to="/account?tab=orders">My Orders</Link>
                </li>
                <li>
                  <Link to="/account?tab=password">Password</Link>
                </li>
                <li>
                  <a href="#footer-about">Contact Us</a>
                </li>
                <li>
                  <Link to="/blog">Latest News</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">©Shoprom. Powered by Shopify</div>
      </footer>

      <button
        type="button"
        className="scroll-top-btn"
        aria-label="Scroll to top"
        onClick={scrollToTop}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path
            d="M18 15L12 9L6 15"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </>
  )
}