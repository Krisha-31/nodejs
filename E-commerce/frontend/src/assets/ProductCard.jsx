import { useStore } from './StoreContext'

export default function ProductCard({ product, isPreview = false }) {
  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
    setQuickViewProduct,
    formatPriceRange,
  } = useStore()

  const wishlisted = isPreview ? false : isWishlisted(product.id)
  const hasCompare = product.compareMin != null

  return (
    <article className="product-card">
      <div
        className="product-img-wrap"
        onClick={() => {
          if (!isPreview) setQuickViewProduct(product)
        }}
      >
        <img src={product.image} alt={product.title} loading="lazy" />
        {!isPreview && (
          <div
            className="product-hover-actions"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="product-action-btn"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
            <button
              type="button"
              className="product-action-btn"
              onClick={() => setQuickViewProduct(product)}
            >
              Quick View
            </button>
            <button
              type="button"
              className={`product-action-icon-btn ${wishlisted ? 'active' : ''}`}
              aria-label="Toggle Wishlist"
              onClick={() => toggleWishlist(product)}
            >
              ♥
            </button>
          </div>
        )}
      </div>

      <h3
        className="product-title"
        onClick={() => {
          if (!isPreview) setQuickViewProduct(product)
        }}
        title={product.title}
      >
        {product.title}
      </h3>

      <div className="product-price-row">
        {hasCompare && (
          <span className="price-compare">
            {formatPriceRange(product.compareMin, product.compareMax)}
          </span>
        )}
        <span className="price-current">
          {formatPriceRange(product.minPrice, product.maxPrice)}
        </span>
      </div>
    </article>
  )
}