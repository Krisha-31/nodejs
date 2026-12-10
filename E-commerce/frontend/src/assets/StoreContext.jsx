import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { ALL_PRODUCTS, CURRENCY_RATES } from './shopData'

const StoreContext = createContext(null)

const USERS_STORAGE_KEY = 'shoprom_users_v1'
const SESSION_STORAGE_KEY = 'shoprom_current_user_v1'
const CUSTOM_PRODUCTS_STORAGE_KEY = 'shoprom_custom_products_v1'

function makeProductHandle(title) {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
  return `${base || 'product'}_${Date.now()}`
}

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function StoreProvider({ children }) {
  const [currency, setCurrency] = useState('USD')
  const [cart, setCart] = useState([])
  const [wishlist, setWishlist] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [wishlistOpen, setWishlistOpen] = useState(false)
  const [quickViewProduct, setQuickViewProduct] = useState(null)

  const [users, setUsers] = useState(() => readStorage(USERS_STORAGE_KEY, []))
  const [currentUserEmail, setCurrentUserEmail] = useState(() =>
    readStorage(SESSION_STORAGE_KEY, null),
  )
  const [customProducts, setCustomProducts] = useState(() =>
    readStorage(CUSTOM_PRODUCTS_STORAGE_KEY, []),
  )

  useEffect(() => {
    try {
      localStorage.setItem(
        CUSTOM_PRODUCTS_STORAGE_KEY,
        JSON.stringify(customProducts),
      )
    } catch {
      // ignore storage quota errors
    }
  }, [customProducts])

  const allProducts = useMemo(
    () => [...customProducts, ...ALL_PRODUCTS],
    [customProducts],
  )

  useEffect(() => {
    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users))
    } catch {
      // ignore storage quota errors
    }
  }, [users])

  useEffect(() => {
    try {
      if (currentUserEmail) {
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(currentUserEmail))
      } else {
        localStorage.removeItem(SESSION_STORAGE_KEY)
      }
    } catch {
      // ignore storage quota errors
    }
  }, [currentUserEmail])

  const currentUser =
    users.find(
      (u) => u.email.toLowerCase() === String(currentUserEmail || '').toLowerCase(),
    ) || null

  const registerAccount = ({ name, email, phone, password }) => {
    const cleanName = name.trim()
    const cleanEmail = email.trim().toLowerCase()
    const cleanPhone = (phone || '').trim()

    if (!cleanName) return { ok: false, error: 'Please enter your full name.' }
    if (!cleanEmail || !cleanEmail.includes('@')) {
      return { ok: false, error: 'Please enter a valid email address.' }
    }
    if (!password || password.length < 6) {
      return { ok: false, error: 'Password must be at least 6 characters.' }
    }

    const exists = users.some((u) => u.email.toLowerCase() === cleanEmail)
    if (exists) {
      return { ok: false, error: 'An account with this email already exists. Please log in.' }
    }

    const newUser = {
      id: `USR-${Date.now()}`,
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      password,
      createdAt: new Date().toISOString(),
      addresses: [],
      orders: [],
    }

    setUsers((prev) => [...prev, newUser])
    setCurrentUserEmail(cleanEmail)
    return { ok: true, user: newUser }
  }

  const loginAccount = ({ email, password }) => {
    const cleanEmail = email.trim().toLowerCase()
    const user = users.find((u) => u.email.toLowerCase() === cleanEmail)
    if (!user) {
      return { ok: false, error: 'No account found with this email address.' }
    }
    if (user.password !== password) {
      return { ok: false, error: 'Incorrect password. Please try again.' }
    }
    setCurrentUserEmail(user.email)
    return { ok: true, user }
  }

  const logoutAccount = () => {
    setCurrentUserEmail(null)
  }

  const updateAccountProfile = ({ name, phone }) => {
    if (!currentUser) return { ok: false, error: 'Not logged in.' }
    const cleanName = name.trim()
    if (!cleanName) return { ok: false, error: 'Name cannot be empty.' }

    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id
          ? { ...u, name: cleanName, phone: (phone || '').trim() }
          : u,
      ),
    )
    return { ok: true }
  }

  const changeAccountPassword = ({ currentPassword, newPassword }) => {
    if (!currentUser) return { ok: false, error: 'Not logged in.' }
    if (currentUser.password !== currentPassword) {
      return { ok: false, error: 'Current password is incorrect.' }
    }
    if (!newPassword || newPassword.length < 6) {
      return { ok: false, error: 'New password must be at least 6 characters.' }
    }
    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id ? { ...u, password: newPassword } : u,
      ),
    )
    return { ok: true }
  }

  const addAccountAddress = (address) => {
    if (!currentUser) return { ok: false, error: 'Not logged in.' }
    const newAddr = {
      id: `ADDR-${Date.now()}`,
      label: address.label.trim() || 'Home',
      street: address.street.trim(),
      city: address.city.trim(),
      postalCode: address.postalCode.trim(),
      country: address.country.trim(),
    }
    if (!newAddr.street || !newAddr.city || !newAddr.country) {
      return { ok: false, error: 'Please fill street, city, and country.' }
    }
    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id
          ? { ...u, addresses: [newAddr, ...(u.addresses || [])] }
          : u,
      ),
    )
    return { ok: true }
  }

  const removeAccountAddress = (addressId) => {
    if (!currentUser) return
    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id
          ? {
              ...u,
              addresses: (u.addresses || []).filter((a) => a.id !== addressId),
            }
          : u,
      ),
    )
  }

  const placeOrderFromCart = () => {
    if (cart.length === 0) return null
    const order = {
      id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
      total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      currency,
      status: 'Confirmed',
      items: cart.map((item) => ({
        title: item.product.title,
        quantity: item.quantity,
        price: item.price,
        size: item.size,
        color: item.color,
        image: item.product.image,
      })),
    }
    if (currentUser) {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === currentUser.id
            ? { ...u, orders: [order, ...(u.orders || [])] }
            : u,
        ),
      )
    }
    setCart([])
    return order
  }

  const formatMoney = (amount) => {
    const info = CURRENCY_RATES[currency] || CURRENCY_RATES.USD
    return `${info.symbol}${(amount * info.rate).toFixed(2)}`
  }

  const formatPriceRange = (min, max) => {
    if (min == null) return ''
    if (max == null || max === min) return formatMoney(min)
    return `${formatMoney(min)} – ${formatMoney(max)}`
  }

  const addToCart = (product, options = {}) => {
    const qty = options.quantity || 1
    const size = options.size || (product.sizes?.[0] ?? null)
    const color = options.color || (product.colors?.[0] ?? null)
    const key = `${product.id}-${size || 'default'}-${color || 'default'}`

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key)
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + qty } : item,
        )
      }
      return [
        ...prev,
        {
          key,
          product,
          size,
          color,
          price: product.minPrice,
          quantity: qty,
        },
      ]
    })
  }

  const updateCartQty = (key, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  const removeFromCart = (key) => {
    setCart((prev) => prev.filter((item) => item.key !== key))
  }

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id)
      if (exists) return prev.filter((item) => item.id !== product.id)
      return [...prev, product]
    })
  }

  const isWishlisted = (productId) =>
    wishlist.some((item) => item.id === productId)

  const addProduct = (input) => {
    const title = (input.title || '').trim()
    const minPrice = Number(input.minPrice)
    const maxPriceRaw =
      input.maxPrice !== '' && input.maxPrice != null
        ? Number(input.maxPrice)
        : minPrice
    const compareRaw =
      input.compareMin !== '' && input.compareMin != null
        ? Number(input.compareMin)
        : null

    if (!title) {
      return { ok: false, error: 'Please enter a product title.' }
    }
    if (!Number.isFinite(minPrice) || minPrice <= 0) {
      return { ok: false, error: 'Please enter a valid price greater than 0.' }
    }
    if (!Number.isFinite(maxPriceRaw) || maxPriceRaw < minPrice) {
      return {
        ok: false,
        error: 'Max price must be greater than or equal to the base price.',
      }
    }
    if (
      compareRaw != null &&
      (!Number.isFinite(compareRaw) || compareRaw <= 0)
    ) {
      return {
        ok: false,
        error: 'Compare-at price must be a positive number.',
      }
    }

    const categories =
      Array.isArray(input.categories) && input.categories.length > 0
        ? [...new Set(input.categories)]
        : ['clothing-and-accessories']

    const image =
      (input.image || '').trim() ||
      'https://theme683-wholesale-store.myshopify.com/cdn/shop/products/jack_wolfskin_mens_gecko_fleece_pullover_1_377x356_crop_top.png?v=1557401510'

    const tags = Array.isArray(input.tags)
      ? input.tags.map((t) => t.trim()).filter(Boolean)
      : String(input.tags || '')
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean)

    const newProduct = {
      id: Date.now(),
      handle: makeProductHandle(title),
      title,
      minPrice,
      maxPrice: maxPriceRaw,
      compareMin: compareRaw,
      compareMax: compareRaw,
      tags,
      categories,
      sizes: Array.isArray(input.sizes) ? input.sizes : [],
      colors: Array.isArray(input.colors) ? input.colors : [],
      productType: (input.productType || '').trim() || 'General',
      vendor: (input.vendor || '').trim() || 'Shoprom',
      image,
      isCustom: true,
      createdAt: new Date().toISOString(),
    }

    setCustomProducts((prev) => [newProduct, ...prev])
    return { ok: true, product: newProduct }
  }

  const deleteCustomProduct = (productId) => {
    setCustomProducts((prev) => prev.filter((p) => p.id !== productId))
    setCart((prev) => prev.filter((item) => item.product.id !== productId))
    setWishlist((prev) => prev.filter((item) => item.id !== productId))
  }

  const openProductByHandle = (handle) => {
    const found = allProducts.find((p) => p.handle === handle)
    if (found) setQuickViewProduct(found)
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const cartSubtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  )

  return (
    <StoreContext.Provider
      value={{
        currency,
        setCurrency,
        cart,
        cartCount,
        cartSubtotal,
        addToCart,
        updateCartQty,
        removeFromCart,
        wishlist,
        toggleWishlist,
        isWishlisted,
        cartOpen,
        setCartOpen,
        wishlistOpen,
        setWishlistOpen,
        quickViewProduct,
        setQuickViewProduct,
        openProductByHandle,
        formatMoney,
        formatPriceRange,
        currentUser,
        registerAccount,
        loginAccount,
        logoutAccount,
        updateAccountProfile,
        changeAccountPassword,
        addAccountAddress,
        removeAccountAddress,
        placeOrderFromCart,
        allProducts,
        customProducts,
        addProduct,
        deleteCustomProduct,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider')
  }
  return ctx
}