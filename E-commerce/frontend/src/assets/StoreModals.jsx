import { useEffect, useState } from 'react'
import { useStore } from './StoreContext'

export default function StoreModals() {
  const {
    cart,
    cartSubtotal,
    updateCartQty,
    removeFromCart,
    cartOpen,
    setCartOpen,
    wishlist,
    toggleWishlist,
    wishlistOpen,
    setWishlistOpen,
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    formatMoney,
    formatPriceRange,
    placeOrderFromCart,
    currentUser,
  } = useStore()

  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [qty, setQty] = useState(1)
  const [placedOrderId, setPlacedOrderId] = useState(null)

  useEffect(() => {
    if (cart.length > 0 && placedOrderId) {
      setPlacedOrderId(null)
    }
  }, [cart.length, placedOrderId])

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedSize(quickViewProduct.sizes?.[0] || '')
      setSelectedColor(quickViewProduct.colors?.[0] || '')
      setQty(1)
    }
  }, [quickViewProduct])

  return (
    <>
      {cartOpen && (
        <div className="drawer-backdrop" onClick={() => setCartOpen(false)}>
          <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid #eeeeee',
                paddingBottom: 14,
                marginBottom: 16,
              }}
            >
              <h2 style={{ margin: 0, fontSize: 15, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                My Cart
              </h2>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                style={{ background: 'none', border: 'none', fontSize: 22, cursor: 'pointer' }}
              >
                ×
              </button>
            </div>

            {cart.length === 0 ? (
              <div>
                {placedOrderId ? (
                  <p style={{ color: '#2b7a0b', fontSize: 13, lineHeight: 1.6 }}>
                    Order <strong>#{placedOrderId}</strong> confirmed! Thank you for shopping with Shoprom.
                    {currentUser ? ' View it anytime under My Account > My Orders.' : ''}
                  </p>
                ) : (
                  <p style={{ color: '#666666', fontSize: 13 }}>
                    Your shopping cart is currently empty.
                  </p>
                )}
              </div>
            ) : (
              <>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {cart.map((item) => (
                    <div
                      key={item.key}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '68px 1fr',
                        gap: 12,
                        paddingBottom: 14,
                        borderBottom: '1px solid #f2f2f2',
                      }}
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.title}
                        style={{
                          width: 68,
                          height: 68,
                          objectFit: 'cover',
                          background: '#f8f8f8',
                        }}
                      />
                      <div>
                        <div style={{ fontSize: 13, marginBottom: 4 }}>
                          {item.product.title}
                        </div>
                        {(item.size || item.color) && (
                          <div style={{ fontSize: 11, color: '#777777', marginBottom: 4 }}>
                            {[item.size, item.color].filter(Boolean).join(' / ')}
                          </div>
                        )}
                        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>
                          {formatMoney(item.price)}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.key, -1)}
                            style={{ width: 24, height: 24, border: '1px solid #ddd', background: '#fff', cursor: 'pointer' }}
                          >
                            -
                          </button>
                          <span style={{ fontSize: 13 }}>{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.key, 1)}
                            style={{ width: 24, height: 24, border: '1px solid #ddd', background: '#fff', cursor: 'pointer' }}
                          >
                            +
                          </button>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.key)}
                            style={{
                              marginLeft: 'auto',
                              background: 'none',
                              border: 'none',
                              fontSize: 11,
                              color: '#888',
                              textDecoration: 'underline',
                              cursor: 'pointer',
                            }}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ borderTop: '1px solid #eeeeee', paddingTop: 16, marginTop: 16 }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontWeight: 700,
                      marginBottom: 14,
                    }}
                  >
                    <span>Subtotal</span>
                    <span>{formatMoney(cartSubtotal)}</span>
                  </div>
                  <button
                    type="button"
                    className="btn-accent"
                    style={{ width: '100%' }}
                    onClick={() => {
                      const order = placeOrderFromCart()
                      if (order) setPlacedOrderId(order.id)
                    }}
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {wishlistOpen && (
        <div className="drawer-backdrop" onClick={() => setWishlistOpen(false)}>
          <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid #eeeeee',
                paddingBottom: 14,
                marginBottom: 16,
              }}
            >
              <h2 style={{ margin: 0, fontSize: 15, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Wishlist ({wishlist.length})
              </h2>
              <button
                type="button"
                onClick={() => setWishlistOpen(false)}
                style={{ background: 'none', border: 'none', fontSize: 22, cursor: 'pointer' }}
              >
                ×
              </button>
            </div>

            {wishlist.length === 0 ? (
              <p style={{ color: '#666666', fontSize: 13 }}>
                No items in your wishlist yet. Click the heart icon on any product to save it.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {wishlist.map((product) => (
                  <div
                    key={product.id}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '68px 1fr',
                      gap: 12,
                      paddingBottom: 14,
                      borderBottom: '1px solid #f2f2f2',
                    }}
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      style={{ width: 68, height: 68, objectFit: 'cover', background: '#f8f8f8' }}
                    />
                    <div>
                      <div style={{ fontSize: 13, marginBottom: 4 }}>{product.title}</div>
                      <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>
                        {formatPriceRange(product.minPrice, product.maxPrice)}
                      </div>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button
                          type="button"
                          className="btn-accent"
                          style={{ padding: '6px 12px', fontSize: 11 }}
                          onClick={() => {
                            addToCart(product)
                            setWishlistOpen(false)
                            setCartOpen(true)
                          }}
                        >
                          Add to Cart
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(product)}
                          style={{
                            background: 'none',
                            border: '1px solid #ddd',
                            padding: '6px 10px',
                            fontSize: 11,
                            cursor: 'pointer',
                          }}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </aside>
        </div>
      )}

      {quickViewProduct && (
        <div
          className="modal-backdrop"
          onClick={() => setQuickViewProduct(null)}
        >
          <div className="quickview-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close quick view"
            >
              ×
            </button>

            <div style={{ background: '#f8f8f8', aspectRatio: '1 / 1', overflow: 'hidden' }}>
              <img
                src={quickViewProduct.image}
                alt={quickViewProduct.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#777' }}>
                {quickViewProduct.vendor} · {quickViewProduct.productType}
              </div>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600, lineHeight: 1.4 }}>
                {quickViewProduct.title}
              </h2>

              <div className="product-price-row" style={{ fontSize: 16 }}>
                {quickViewProduct.compareMin != null && (
                  <span className="price-compare">
                    {formatPriceRange(
                      quickViewProduct.compareMin,
                      quickViewProduct.compareMax,
                    )}
                  </span>
                )}
                <span className="price-current" style={{ fontWeight: 700 }}>
                  {formatPriceRange(
                    quickViewProduct.minPrice,
                    quickViewProduct.maxPrice,
                  )}
                </span>
              </div>

              {quickViewProduct.sizes?.length > 0 && (
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>SIZE</div>
                  <div className="size-filter-list">
                    {quickViewProduct.sizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        className={`size-filter-btn ${selectedSize === size ? 'active' : ''}`}
                        onClick={() => setSelectedSize(size)}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {quickViewProduct.colors?.length > 0 && (
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>
                    COLOR: {selectedColor}
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {quickViewProduct.colors.map((color) => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        style={{
                          padding: '6px 12px',
                          border:
                            selectedColor === color
                              ? '1px solid #70bdf4'
                              : '1px solid #ddd',
                          background: selectedColor === color ? '#70bdf4' : '#fff',
                          color: selectedColor === color ? '#fff' : '#333',
                          fontSize: 12,
                          cursor: 'pointer',
                        }}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8 }}>
                <div style={{ display: 'flex', border: '1px solid #ddd', height: 42 }}>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    style={{ width: 36, border: 'none', background: '#fff', cursor: 'pointer' }}
                  >
                    -
                  </button>
                  <span
                    style={{
                      width: 36,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    style={{ width: 36, border: 'none', background: '#fff', cursor: 'pointer' }}
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  className="btn-accent"
                  style={{ flex: 1, height: 42 }}
                  onClick={() => {
                    addToCart(quickViewProduct, {
                      quantity: qty,
                      size: selectedSize,
                      color: selectedColor,
                    })
                    setQuickViewProduct(null)
                    setCartOpen(true)
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}