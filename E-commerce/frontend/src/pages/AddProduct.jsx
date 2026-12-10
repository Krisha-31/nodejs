import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ProductCard from '../assets/ProductCard'
import { COLLECTION_LIST, COLOR_SWATCHES } from '../assets/shopData'
import { useStore } from '../assets/StoreContext'

const AVAILABLE_SIZES = ['L', 'XL', 'XXL']
const DEFAULT_PREVIEW_IMAGE =
  'https://theme683-wholesale-store.myshopify.com/cdn/shop/products/jack_wolfskin_mens_gecko_fleece_pullover_1_377x356_crop_top.png?v=1557401510'

function resizeImageFile(file, maxDim = 640) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Could not read file.'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Invalid image file.'))
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height))
        const width = Math.max(1, Math.round(img.width * scale))
        const height = Math.max(1, Math.round(img.height * scale))
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          resolve(String(reader.result))
          return
        }
        ctx.drawImage(img, 0, 0, width, height)
        resolve(canvas.toDataURL('image/jpeg', 0.82))
      }
      img.src = String(reader.result)
    }
    reader.readAsDataURL(file)
  })
}

export default function AddProduct() {
  const {
    addProduct,
    customProducts,
    deleteCustomProduct,
    setQuickViewProduct,
    formatPriceRange,
  } = useStore()

  const [title, setTitle] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [compareMin, setCompareMin] = useState('')
  const [productType, setProductType] = useState('')
  const [vendor, setVendor] = useState('Shoprom')
  const [imageUrl, setImageUrl] = useState('')
  const [uploadedName, setUploadedName] = useState('')
  const [categories, setCategories] = useState(['clothing-and-accessories'])
  const [sizes, setSizes] = useState([])
  const [colors, setColors] = useState([])
  const [tagsText, setTagsText] = useState('')
  const [feedback, setFeedback] = useState(null)

  const toggleItem = (list, setList, value) => {
    setList((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value],
    )
  }

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const dataUrl = await resizeImageFile(file)
      setImageUrl(dataUrl)
      setUploadedName(file.name)
      setFeedback(null)
    } catch {
      setFeedback({
        type: 'error',
        text: 'Could not load the selected image file. Please try a JPG or PNG image.',
      })
    }
  }

  const resetForm = () => {
    setTitle('')
    setMinPrice('')
    setMaxPrice('')
    setCompareMin('')
    setProductType('')
    setVendor('Shoprom')
    setImageUrl('')
    setUploadedName('')
    setCategories(['clothing-and-accessories'])
    setSizes([])
    setColors([])
    setTagsText('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setFeedback(null)

    const result = addProduct({
      title,
      minPrice,
      maxPrice,
      compareMin,
      productType,
      vendor,
      image: imageUrl,
      categories,
      sizes,
      colors,
      tags: tagsText,
    })

    if (!result.ok) {
      setFeedback({ type: 'error', text: result.error })
      return
    }

    const added = result.product
    resetForm()
    setFeedback({
      type: 'success',
      text: `"${added.title}" has been added to your store!`,
      categorySlug: added.categories[0] || 'all',
    })
  }

  const previewProduct = {
    id: 'preview',
    handle: 'preview',
    title: title.trim() || 'Sample Product Title',
    minPrice: Number(minPrice) > 0 ? Number(minPrice) : 29.99,
    maxPrice:
      Number(maxPrice) >= Number(minPrice) && Number(maxPrice) > 0
        ? Number(maxPrice)
        : Number(minPrice) > 0
          ? Number(minPrice)
          : 29.99,
    compareMin: Number(compareMin) > 0 ? Number(compareMin) : null,
    compareMax: Number(compareMin) > 0 ? Number(compareMin) : null,
    sizes,
    colors,
    productType: productType.trim() || 'General',
    vendor: vendor.trim() || 'Shoprom',
    image: imageUrl.trim() || DEFAULT_PREVIEW_IMAGE,
  }

  return (
    <>
      <Header />

      <div className="container">
        <div className="breadcrumbs-bar">
          <Link to="/">Home</Link>
          <span> &gt; </span>
          <span>Add Product</span>
        </div>

        <main className="add-product-page">
          <div className="add-product-header">
            <h1 className="collections-page-heading" style={{ marginBottom: 8 }}>
              Add Product
            </h1>
            <p className="account-form-intro" style={{ marginBottom: 0 }}>
              Create a new product listing. Added products appear immediately in Catalog, Collections, Search, and Sale.
            </p>
          </div>

          <div className="add-product-layout">
            <section className="account-panel">
              <h2 className="account-panel-title">Product Details</h2>

              {feedback && (
                <div className={`account-alert ${feedback.type}`}>
                  <span>{feedback.text}</span>
                  {feedback.type === 'success' && (
                    <span className="add-product-alert-links">
                      {' '}
                      <Link to="/collection?category=all">View in Catalog</Link>
                      {feedback.categorySlug && feedback.categorySlug !== 'all' && (
                        <>
                          {' · '}
                          <Link to={`/collection?category=${feedback.categorySlug}`}>
                            View in Collection
                          </Link>
                        </>
                      )}
                    </span>
                  )}
                </div>
              )}

              <form className="account-form" onSubmit={handleSubmit}>
                <div className="account-field">
                  <label htmlFor="prod-title">Product Title *</label>
                  <input
                    id="prod-title"
                    type="text"
                    required
                    placeholder="e.g. Wireless Noise-Canceling Headphones"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div className="account-field-row add-product-price-row">
                  <div className="account-field">
                    <label htmlFor="prod-price">Price (USD) *</label>
                    <input
                      id="prod-price"
                      type="number"
                      step="0.01"
                      min="0.01"
                      required
                      placeholder="29.99"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                    />
                  </div>
                  <div className="account-field">
                    <label htmlFor="prod-max-price">Max Price (Optional)</label>
                    <input
                      id="prod-max-price"
                      type="number"
                      step="0.01"
                      min="0.01"
                      placeholder="Same as price"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                    />
                  </div>
                  <div className="account-field">
                    <label htmlFor="prod-compare-price">Compare-at Price</label>
                    <input
                      id="prod-compare-price"
                      type="number"
                      step="0.01"
                      min="0.01"
                      placeholder="e.g. 49.99"
                      value={compareMin}
                      onChange={(e) => setCompareMin(e.target.value)}
                    />
                  </div>
                </div>

                <div className="account-field-row">
                  <div className="account-field">
                    <label htmlFor="prod-type">Brand / Type</label>
                    <input
                      id="prod-type"
                      type="text"
                      placeholder="e.g. Nike, Sony, Essentials"
                      value={productType}
                      onChange={(e) => setProductType(e.target.value)}
                    />
                  </div>
                  <div className="account-field">
                    <label htmlFor="prod-vendor">Vendor</label>
                    <input
                      id="prod-vendor"
                      type="text"
                      placeholder="Shoprom"
                      value={vendor}
                      onChange={(e) => setVendor(e.target.value)}
                    />
                  </div>
                </div>

                <div className="account-field">
                  <label htmlFor="prod-image-url">Product Image URL</label>
                  <input
                    id="prod-image-url"
                    type="url"
                    placeholder="https://example.com/product.jpg"
                    value={uploadedName ? '' : imageUrl}
                    disabled={Boolean(uploadedName)}
                    onChange={(e) => setImageUrl(e.target.value)}
                  />
                  <div className="add-product-upload-row">
                    <label className="add-product-upload-btn" htmlFor="prod-image-file">
                      Or Upload Image
                    </label>
                    <input
                      id="prod-image-file"
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      style={{ display: 'none' }}
                    />
                    {uploadedName && (
                      <span className="add-product-upload-name">
                        Uploaded: {uploadedName}{' '}
                        <button
                          type="button"
                          className="account-inline-link"
                          onClick={() => {
                            setUploadedName('')
                            setImageUrl('')
                          }}
                        >
                          Remove
                        </button>
                      </span>
                    )}
                  </div>
                </div>

                <div className="account-field">
                  <label>Categories / Collections</label>
                  <div className="add-product-chip-grid">
                    {COLLECTION_LIST.map((col) => {
                      const active = categories.includes(col.slug)
                      return (
                        <button
                          key={col.slug}
                          type="button"
                          className={`add-product-chip ${active ? 'active' : ''}`}
                          onClick={() => toggleItem(categories, setCategories, col.slug)}
                        >
                          {col.name}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="account-field-row">
                  <div className="account-field">
                    <label>Sizes (Optional)</label>
                    <div className="size-filter-list">
                      {AVAILABLE_SIZES.map((size) => (
                        <button
                          key={size}
                          type="button"
                          className={`size-filter-btn ${sizes.includes(size) ? 'active' : ''}`}
                          onClick={() => toggleItem(sizes, setSizes, size)}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="account-field">
                    <label>Colors (Optional)</label>
                    <div className="color-filter-list">
                      {COLOR_SWATCHES.map((swatch) => (
                        <button
                          key={swatch.name}
                          type="button"
                          title={swatch.name}
                          aria-label={`Select color ${swatch.name}`}
                          className={`color-swatch-btn ${colors.includes(swatch.name) ? 'active' : ''}`}
                          style={{ backgroundColor: swatch.hex }}
                          onClick={() => toggleItem(colors, setColors, swatch.name)}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="account-field">
                  <label htmlFor="prod-tags">Tags (Optional, comma-separated)</label>
                  <input
                    id="prod-tags"
                    type="text"
                    placeholder="e.g. New Arrival, Wireless, Gift"
                    value={tagsText}
                    onChange={(e) => setTagsText(e.target.value)}
                  />
                </div>

                <div className="add-product-actions">
                  <button type="submit" className="btn-accent">
                    Add Product
                  </button>
                  <button
                    type="button"
                    className="add-product-reset-btn"
                    onClick={() => {
                      resetForm()
                      setFeedback(null)
                    }}
                  >
                    Reset Form
                  </button>
                </div>
              </form>
            </section>

            <aside className="add-product-sidebar">
              <div className="account-panel">
                <h2 className="account-panel-title">Live Card Preview</h2>
                <ProductCard product={previewProduct} isPreview />
              </div>

              <div className="account-panel" style={{ marginTop: 24 }}>
                <h2 className="account-panel-title">
                  Added Products ({customProducts.length})
                </h2>

                {customProducts.length === 0 ? (
                  <p style={{ fontSize: 13, color: '#666666', margin: 0 }}>
                    No custom products added yet. Fill out the form to add your first product.
                  </p>
                ) : (
                  <div className="add-product-saved-list">
                    {customProducts.map((item) => (
                      <div key={item.id} className="add-product-saved-item">
                        <img
                          src={item.image}
                          alt={item.title}
                          onClick={() => setQuickViewProduct(item)}
                        />
                        <div className="add-product-saved-info">
                          <div
                            className="add-product-saved-title"
                            onClick={() => setQuickViewProduct(item)}
                            title={item.title}
                          >
                            {item.title}
                          </div>
                          <div className="add-product-saved-price">
                            {formatPriceRange(item.minPrice, item.maxPrice)}
                          </div>
                          <div className="add-product-saved-actions">
                            <button
                              type="button"
                              className="account-inline-link"
                              onClick={() => setQuickViewProduct(item)}
                            >
                              Quick View
                            </button>
                            <button
                              type="button"
                              className="account-inline-link add-product-delete-link"
                              onClick={() => deleteCustomProduct(item.id)}
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </aside>
          </div>
        </main>
      </div>

      <Footer />
    </>
  )
}