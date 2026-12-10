import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ProductCard from '../assets/ProductCard'
import {
  COLLECTION_LIST,
  COLOR_SWATCHES,
  SIDEBAR_PROMO_IMAGE,
} from '../assets/shopData'
import { useStore } from '../assets/StoreContext'

const SIZES = ['L', 'XL', 'XXL']
const SIDEBAR_FEATURED_IDS = [4, 1, 3]

export default function Collection() {
  const [searchParams, setSearchParams] = useSearchParams()
  const {
    allProducts,
    customProducts,
    setQuickViewProduct,
    formatPriceRange,
    addToCart,
  } = useStore()

  const rawCategory = searchParams.get('category')
  const searchQuery = searchParams.get('q') || ''
  const isCollectionsDirectory = !rawCategory && !searchQuery
  const activeCategory = rawCategory || 'all'

  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [sortBy, setSortBy] = useState('featured')
  const [perPage, setPerPage] = useState(9)
  const [page, setPage] = useState(1)
  const [viewMode, setViewMode] = useState('grid')

  useEffect(() => {
    setPage(1)
  }, [activeCategory, searchQuery, selectedSize, selectedColor, sortBy, perPage])

  const filteredProducts = useMemo(() => {
    let list = [...allProducts]

    if (activeCategory && activeCategory !== 'all') {
      list = list.filter((p) => p.categories.includes(activeCategory))
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase()
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.productType.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)),
      )
    }

    if (selectedSize) {
      list = list.filter((p) => p.sizes.includes(selectedSize))
    }

    if (selectedColor) {
      list = list.filter((p) => p.colors.includes(selectedColor))
    }

    switch (sortBy) {
      case 'title-asc':
        list.sort((a, b) => a.title.localeCompare(b.title))
        break
      case 'title-desc':
        list.sort((a, b) => b.title.localeCompare(a.title))
        break
      case 'price-asc':
        list.sort((a, b) => a.minPrice - b.minPrice)
        break
      case 'price-desc':
        list.sort((a, b) => b.minPrice - a.minPrice)
        break
      case 'oldest':
        list.sort((a, b) => a.id - b.id)
        break
      case 'newest':
        list.sort((a, b) => b.id - a.id)
        break
      case 'best-selling':
        list.sort((a, b) => (b.compareMin ? 1 : 0) - (a.compareMin ? 1 : 0))
        break
      default:
        break
    }

    return list
  }, [allProducts, activeCategory, searchQuery, selectedSize, selectedColor, sortBy])

  const totalItems = filteredProducts.length
  const totalPages = Math.max(1, Math.ceil(totalItems / perPage))
  const currentPage = Math.min(page, totalPages)
  const startIdx = (currentPage - 1) * perPage
  const visibleProducts = filteredProducts.slice(startIdx, startIdx + perPage)

  const currentCollectionObj = COLLECTION_LIST.find(
    (c) => c.slug === activeCategory,
  )
  const headingText = currentCollectionObj
    ? currentCollectionObj.name
    : searchQuery
      ? `Search: "${searchQuery}"`
      : 'Products'

  const sidebarCollections = COLLECTION_LIST.slice(0, 10)
  const sidebarFeatured = SIDEBAR_FEATURED_IDS.map((id) =>
    allProducts.find((p) => p.id === id),
  ).filter(Boolean)

  const handleSelectCategory = (slug) => {
    const next = new URLSearchParams(searchParams)
    if (slug === 'all') {
      next.delete('category')
    } else {
      next.set('category', slug)
    }
    setSearchParams(next)
  }

  const clearAllFilters = () => {
    setSelectedSize('')
    setSelectedColor('')
    setSearchParams({ category: 'all' })
  }

  if (isCollectionsDirectory) {
    return (
      <>
        <Header />

        <div className="container">
          <div className="breadcrumbs-bar">
            <Link to="/">Home</Link>
            <span> &gt; </span>
            <span>Collections</span>
          </div>

          <main className="collections-listing-page">
            <h1 className="collections-page-heading">Collections</h1>

            <div className="collections-listing-grid">
              {COLLECTION_LIST.map((col) => {
                const extraCount = customProducts.filter((p) =>
                  p.categories.includes(col.slug),
                ).length
                return (
                  <Link
                    key={col.slug}
                    to={`/collection?category=${col.slug}`}
                    className="collection-dir-card"
                  >
                    <div className="collection-dir-img-wrap">
                      <img src={col.image} alt={col.name} loading="lazy" />
                    </div>
                    <div>
                      <span className="collection-dir-title">{col.name}</span>
                      <span className="collection-dir-count">
                        {col.productsCount + extraCount} products
                      </span>
                    </div>
                  </Link>
                )
              })}
            </div>
          </main>
        </div>

        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />

      <div className="container">
        <div className="breadcrumbs-bar">
          <Link to="/">Home</Link>
          <span> &gt; </span>
          <Link to="/collection">Collections</Link>
          <span> &gt; </span>
          <span>{headingText}</span>
        </div>

        <div className="collection-layout">
          <aside className="collection-sidebar">
            <div>
              <h2 className="sidebar-heading">Collections</h2>
              <ul className="sidebar-collections">
                <li>
                  <button
                    type="button"
                    className={activeCategory === 'all' ? 'active' : ''}
                    onClick={() => handleSelectCategory('all')}
                  >
                    All Products
                  </button>
                </li>
                {sidebarCollections.map((col) => (
                  <li key={col.slug}>
                    <button
                      type="button"
                      className={activeCategory === col.slug ? 'active' : ''}
                      onClick={() => handleSelectCategory(col.slug)}
                    >
                      {col.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="sidebar-heading">Size</h2>
              <div className="size-filter-list">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`size-filter-btn ${selectedSize === size ? 'active' : ''}`}
                    onClick={() =>
                      setSelectedSize((prev) => (prev === size ? '' : size))
                    }
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="sidebar-heading">Color</h2>
              <div className="color-filter-list">
                {COLOR_SWATCHES.map((swatch) => (
                  <button
                    key={swatch.name}
                    type="button"
                    title={swatch.name}
                    aria-label={`Filter by ${swatch.name}`}
                    className={`color-swatch-btn ${
                      selectedColor === swatch.name ? 'active' : ''
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                    onClick={() =>
                      setSelectedColor((prev) =>
                        prev === swatch.name ? '' : swatch.name,
                      )
                    }
                  />
                ))}
              </div>
            </div>

            <Link
              to="/collection?category=clothing-and-accessories"
              className="sidebar-promo-banner"
            >
              <img
                src={SIDEBAR_PROMO_IMAGE}
                alt="New collection of fashion clothes"
                loading="lazy"
              />
              <div className="sidebar-promo-overlay">
                New
                <br />
                Collection
                <br />
                of Fashion
                <br />
                Clothes
              </div>
            </Link>

            <div>
              <h2 className="sidebar-heading">Products</h2>
              <div className="sidebar-mini-products">
                {sidebarFeatured.map((item) => (
                  <div key={item.id} className="sidebar-mini-card">
                    <div
                      className="sidebar-mini-img"
                      onClick={() => setQuickViewProduct(item)}
                    >
                      <img src={item.image} alt={item.title} loading="lazy" />
                    </div>
                    <div>
                      <div className="sidebar-mini-title">{item.title}</div>
                      <div className="sidebar-mini-price">
                        <span className="price-current">
                          {formatPriceRange(item.minPrice, item.minPrice)}
                        </span>{' '}
                        {item.compareMin != null && (
                          <span className="price-compare">
                            {formatPriceRange(item.compareMin, item.compareMin)}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        className="btn-accent sidebar-view-btn"
                        onClick={() => setQuickViewProduct(item)}
                      >
                        View
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          <main>
            <h1 className="collection-main-title">{headingText}</h1>

            {(activeCategory !== 'all' ||
              selectedSize ||
              selectedColor ||
              searchQuery) && (
              <div className="active-filters-bar">
                {activeCategory !== 'all' && (
                  <button
                    type="button"
                    className="filter-chip"
                    onClick={() => handleSelectCategory('all')}
                  >
                    Category: {currentCollectionObj?.name || activeCategory} ×
                  </button>
                )}
                {selectedSize && (
                  <button
                    type="button"
                    className="filter-chip"
                    onClick={() => setSelectedSize('')}
                  >
                    Size: {selectedSize} ×
                  </button>
                )}
                {selectedColor && (
                  <button
                    type="button"
                    className="filter-chip"
                    onClick={() => setSelectedColor('')}
                  >
                    Color: {selectedColor} ×
                  </button>
                )}
                {searchQuery && (
                  <button
                    type="button"
                    className="filter-chip"
                    onClick={() => {
                      const next = new URLSearchParams(searchParams)
                      next.delete('q')
                      setSearchParams(next)
                    }}
                  >
                    Search: {searchQuery} ×
                  </button>
                )}
                <button
                  type="button"
                  onClick={clearAllFilters}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: 12,
                    textDecoration: 'underline',
                    cursor: 'pointer',
                  }}
                >
                  Clear all
                </button>
              </div>
            )}

            <div className="collection-toolbar">
              <div className="toolbar-left">
                <button
                  type="button"
                  aria-label="Grid view"
                  className={`view-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => setViewMode('grid')}
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M1 1h6v6H1V1zm8 0h6v6H9V1zM1 9h6v6H1V9zm8 0h6v6H9V9z" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label="List view"
                  className={`view-toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
                  onClick={() => setViewMode('list')}
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M1 2h14v2H1V2zm0 5h14v2H1V7zm0 5h14v2H1v-2z" />
                  </svg>
                </button>

                <span>Sort by:</span>
                <select
                  aria-label="Sort products"
                  className="toolbar-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="featured">Featured</option>
                  <option value="best-selling">Best Selling</option>
                  <option value="title-asc">Name: A – Z</option>
                  <option value="title-desc">Name: Z – A</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                  <option value="oldest">Oldest to newest</option>
                  <option value="newest">Newest to oldest</option>
                </select>
              </div>

              <div className="toolbar-right">
                <span>{totalItems} items</span>
                <span>Show:</span>
                <select
                  aria-label="Items per page"
                  className="toolbar-select"
                  value={perPage}
                  onChange={(e) => setPerPage(Number(e.target.value))}
                >
                  <option value={6}>6</option>
                  <option value={9}>9</option>
                  <option value={12}>12</option>
                </select>
              </div>
            </div>

            {visibleProducts.length === 0 ? (
              <div style={{ padding: '48px 0', textAlign: 'center', color: '#555' }}>
                <p>No products matched the selected filters.</p>
                <button
                  type="button"
                  className="btn-accent"
                  onClick={clearAllFilters}
                >
                  Reset Filters
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="collection-grid-3">
                {visibleProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="collection-list-view">
                {visibleProducts.map((product) => (
                  <div key={product.id} className="collection-list-item">
                    <div
                      className="product-img-wrap"
                      style={{ marginBottom: 0 }}
                      onClick={() => setQuickViewProduct(product)}
                    >
                      <img src={product.image} alt={product.title} loading="lazy" />
                    </div>
                    <div>
                      <h3
                        className="product-title"
                        style={{ fontSize: 16, fontWeight: 600 }}
                        onClick={() => setQuickViewProduct(product)}
                      >
                        {product.title}
                      </h3>
                      <div className="product-price-row" style={{ margin: '10px 0 14px' }}>
                        {product.compareMin != null && (
                          <span className="price-compare">
                            {formatPriceRange(
                              product.compareMin,
                              product.compareMax,
                            )}
                          </span>
                        )}
                        <span className="price-current" style={{ fontWeight: 700 }}>
                          {formatPriceRange(product.minPrice, product.maxPrice)}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="btn-accent"
                        onClick={() => addToCart(product)}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {totalItems > 0 && (
              <div className="pagination-bar">
                <div>
                  {startIdx + 1} – {Math.min(startIdx + perPage, totalItems)}{' '}
                  product(s) of {totalItems}
                </div>

                <div className="pagination-controls">
                  <button
                    type="button"
                    className="page-btn"
                    disabled={currentPage === 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                  >
                    ‹ Previous
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (num) => (
                      <button
                        key={num}
                        type="button"
                        className={`page-btn ${currentPage === num ? 'active' : ''}`}
                        onClick={() => setPage(num)}
                      >
                        {num}
                      </button>
                    ),
                  )}

                  <button
                    type="button"
                    className="page-btn"
                    disabled={currentPage === totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  >
                    Next ›
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      <Footer />
    </>
  )
}