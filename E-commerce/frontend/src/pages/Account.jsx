import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useStore } from '../assets/StoreContext'

const DASHBOARD_TABS = [
  { id: 'profile', label: 'My Profile' },
  { id: 'orders', label: 'My Orders' },
  { id: 'addresses', label: 'My Addresses' },
  { id: 'password', label: 'Password' },
]

export default function Account() {
  const [searchParams, setSearchParams] = useSearchParams()
  const {
    currentUser,
    registerAccount,
    loginAccount,
    logoutAccount,
    updateAccountProfile,
    changeAccountPassword,
    addAccountAddress,
    removeAccountAddress,
    formatMoney,
    wishlist,
    setWishlistOpen,
  } = useStore()

  const initialTab = searchParams.get('tab')
  const [authMode, setAuthMode] = useState(
    initialTab === 'login' ? 'login' : 'register',
  )
  const [activeTab, setActiveTab] = useState(
    DASHBOARD_TABS.some((t) => t.id === initialTab) ? initialTab : 'profile',
  )

  useEffect(() => {
    const tabParam = searchParams.get('tab')
    if (tabParam === 'login') {
      setAuthMode('login')
    } else if (tabParam === 'register') {
      setAuthMode('register')
    } else if (DASHBOARD_TABS.some((t) => t.id === tabParam)) {
      setActiveTab(tabParam)
    }
  }, [searchParams])

  // Registration form state
  const [regName, setRegName] = useState('')
  const [regEmail, setRegEmail] = useState('')
  const [regPhone, setRegPhone] = useState('')
  const [regPassword, setRegPassword] = useState('')
  const [regConfirmPassword, setRegConfirmPassword] = useState('')
  const [authError, setAuthError] = useState('')
  const [authSuccess, setAuthSuccess] = useState('')

  // Login form state
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')

  // Profile form state
  const [profileName, setProfileName] = useState('')
  const [profilePhone, setProfilePhone] = useState('')
  const [profileFeedback, setProfileFeedback] = useState(null)

  // Address form state
  const [addrLabel, setAddrLabel] = useState('Home')
  const [addrStreet, setAddrStreet] = useState('')
  const [addrCity, setAddrCity] = useState('')
  const [addrPostal, setAddrPostal] = useState('')
  const [addrCountry, setAddrCountry] = useState('')
  const [addrFeedback, setAddrFeedback] = useState(null)

  // Password form state
  const [currentPwd, setCurrentPwd] = useState('')
  const [newPwd, setNewPwd] = useState('')
  const [confirmNewPwd, setConfirmNewPwd] = useState('')
  const [pwdFeedback, setPwdFeedback] = useState(null)

  useEffect(() => {
    if (currentUser) {
      setProfileName(currentUser.name || '')
      setProfilePhone(currentUser.phone || '')
    }
  }, [currentUser])

  const handleRegisterSubmit = (e) => {
    e.preventDefault()
    setAuthError('')
    setAuthSuccess('')

    if (regPassword !== regConfirmPassword) {
      setAuthError('Passwords do not match.')
      return
    }

    const res = registerAccount({
      name: regName,
      email: regEmail,
      phone: regPhone,
      password: regPassword,
    })

    if (!res.ok) {
      setAuthError(res.error)
      return
    }

    setRegName('')
    setRegEmail('')
    setRegPhone('')
    setRegPassword('')
    setRegConfirmPassword('')
    setAuthSuccess('Your Shoprom account has been created!')
    setActiveTab('profile')
  }

  const handleLoginSubmit = (e) => {
    e.preventDefault()
    setAuthError('')
    setAuthSuccess('')

    const res = loginAccount({
      email: loginEmail,
      password: loginPassword,
    })

    if (!res.ok) {
      setAuthError(res.error)
      return
    }

    setLoginEmail('')
    setLoginPassword('')
    setAuthSuccess('Welcome back!')
  }

  const handleProfileSave = (e) => {
    e.preventDefault()
    const res = updateAccountProfile({
      name: profileName,
      phone: profilePhone,
    })
    if (res.ok) {
      setProfileFeedback({ type: 'success', text: 'Profile updated successfully.' })
    } else {
      setProfileFeedback({ type: 'error', text: res.error })
    }
  }

  const handleAddAddress = (e) => {
    e.preventDefault()
    const res = addAccountAddress({
      label: addrLabel,
      street: addrStreet,
      city: addrCity,
      postalCode: addrPostal,
      country: addrCountry,
    })
    if (res.ok) {
      setAddrStreet('')
      setAddrCity('')
      setAddrPostal('')
      setAddrCountry('')
      setAddrFeedback({ type: 'success', text: 'Address saved to your account.' })
    } else {
      setAddrFeedback({ type: 'error', text: res.error })
    }
  }

  const handleChangePassword = (e) => {
    e.preventDefault()
    if (newPwd !== confirmNewPwd) {
      setPwdFeedback({ type: 'error', text: 'New passwords do not match.' })
      return
    }
    const res = changeAccountPassword({
      currentPassword: currentPwd,
      newPassword: newPwd,
    })
    if (res.ok) {
      setCurrentPwd('')
      setNewPwd('')
      setConfirmNewPwd('')
      setPwdFeedback({ type: 'success', text: 'Password updated successfully.' })
    } else {
      setPwdFeedback({ type: 'error', text: res.error })
    }
  }

  const switchDashboardTab = (tabId) => {
    setActiveTab(tabId)
    setSearchParams({ tab: tabId })
    setProfileFeedback(null)
    setAddrFeedback(null)
    setPwdFeedback(null)
  }

  return (
    <>
      <Header />

      <div className="container">
        <div className="breadcrumbs-bar">
          <Link to="/">Home</Link>
          <span> &gt; </span>
          <span>My Account</span>
        </div>

        <main className="account-page">
          <h1 className="section-heading">
            {currentUser ? 'My Account' : authMode === 'register' ? 'Create Account' : 'Account Sign In'}
          </h1>

          {!currentUser ? (
            <div className="account-auth-shell">
              <div className="account-auth-tabs">
                <button
                  type="button"
                  className={`account-auth-tab ${authMode === 'register' ? 'active' : ''}`}
                  onClick={() => {
                    setAuthMode('register')
                    setAuthError('')
                    setAuthSuccess('')
                    setSearchParams({ tab: 'register' })
                  }}
                >
                  Create Account
                </button>
                <button
                  type="button"
                  className={`account-auth-tab ${authMode === 'login' ? 'active' : ''}`}
                  onClick={() => {
                    setAuthMode('login')
                    setAuthError('')
                    setAuthSuccess('')
                    setSearchParams({ tab: 'login' })
                  }}
                >
                  Sign In
                </button>
              </div>

              {authError && <div className="account-alert error">{authError}</div>}
              {authSuccess && <div className="account-alert success">{authSuccess}</div>}

              {authMode === 'register' ? (
                <form className="account-form" onSubmit={handleRegisterSubmit}>
                  <p className="account-form-intro">
                    Create your Shoprom account to track orders, save shipping addresses, and speed up checkout.
                  </p>

                  <div className="account-field">
                    <label htmlFor="reg-name">Full Name *</label>
                    <input
                      id="reg-name"
                      type="text"
                      required
                      placeholder="Enter your full name"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                    />
                  </div>

                  <div className="account-field">
                    <label htmlFor="reg-email">Email Address *</label>
                    <input
                      id="reg-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                    />
                  </div>

                  <div className="account-field">
                    <label htmlFor="reg-phone">Phone Number</label>
                    <input
                      id="reg-phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                    />
                  </div>

                  <div className="account-field-row">
                    <div className="account-field">
                      <label htmlFor="reg-password">Password *</label>
                      <input
                        id="reg-password"
                        type="password"
                        required
                        minLength={6}
                        placeholder="Min 6 characters"
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                      />
                    </div>

                    <div className="account-field">
                      <label htmlFor="reg-confirm-password">Confirm Password *</label>
                      <input
                        id="reg-confirm-password"
                        type="password"
                        required
                        minLength={6}
                        placeholder="Re-enter password"
                        value={regConfirmPassword}
                        onChange={(e) => setRegConfirmPassword(e.target.value)}
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn-accent account-submit-btn">
                    Create My Account
                  </button>

                  <p className="account-switch-note">
                    Already have an account?{' '}
                    <button
                      type="button"
                      className="account-inline-link"
                      onClick={() => {
                        setAuthMode('login')
                        setAuthError('')
                      }}
                    >
                      Sign in here
                    </button>
                  </p>
                </form>
              ) : (
                <form className="account-form" onSubmit={handleLoginSubmit}>
                  <p className="account-form-intro">
                    Sign in to access your profile, saved addresses, and order history.
                  </p>

                  <div className="account-field">
                    <label htmlFor="login-email">Email Address *</label>
                    <input
                      id="login-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                    />
                  </div>

                  <div className="account-field">
                    <label htmlFor="login-password">Password *</label>
                    <input
                      id="login-password"
                      type="password"
                      required
                      placeholder="Enter your password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                    />
                  </div>

                  <button type="submit" className="btn-accent account-submit-btn">
                    Sign In
                  </button>

                  <p className="account-switch-note">
                    New to Shoprom?{' '}
                    <button
                      type="button"
                      className="account-inline-link"
                      onClick={() => {
                        setAuthMode('register')
                        setAuthError('')
                      }}
                    >
                      Create an account
                    </button>
                  </p>
                </form>
              )}
            </div>
          ) : (
            <div className="account-dashboard">
              <aside className="account-sidebar">
                <div className="account-user-badge">
                  <div className="account-avatar">
                    {currentUser.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="account-user-name">{currentUser.name}</div>
                    <div className="account-user-email">{currentUser.email}</div>
                  </div>
                </div>

                <ul className="account-nav-list">
                  {DASHBOARD_TABS.map((tab) => (
                    <li key={tab.id}>
                      <button
                        type="button"
                        className={`account-nav-btn ${activeTab === tab.id ? 'active' : ''}`}
                        onClick={() => switchDashboardTab(tab.id)}
                      >
                        {tab.label}
                      </button>
                    </li>
                  ))}
                  <li>
                    <button
                      type="button"
                      className="account-nav-btn"
                      onClick={() => setWishlistOpen(true)}
                    >
                      Wishlist ({wishlist.length})
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      className="account-nav-btn logout"
                      onClick={() => {
                        logoutAccount()
                        setAuthSuccess('')
                      }}
                    >
                      Log Out
                    </button>
                  </li>
                </ul>
              </aside>

              <section className="account-content">
                {authSuccess && (
                  <div className="account-alert success" style={{ marginBottom: 20 }}>
                    {authSuccess}
                  </div>
                )}

                {activeTab === 'profile' && (
                  <div className="account-panel">
                    <h2 className="account-panel-title">Profile Details</h2>
                    <div className="account-stats-row">
                      <div className="account-stat-box">
                        <span className="account-stat-num">
                          {(currentUser.orders || []).length}
                        </span>
                        <span className="account-stat-label">Orders</span>
                      </div>
                      <div className="account-stat-box">
                        <span className="account-stat-num">
                          {(currentUser.addresses || []).length}
                        </span>
                        <span className="account-stat-label">Saved Addresses</span>
                      </div>
                      <div className="account-stat-box">
                        <span className="account-stat-num">{wishlist.length}</span>
                        <span className="account-stat-label">Wishlist Items</span>
                      </div>
                    </div>

                    {profileFeedback && (
                      <div className={`account-alert ${profileFeedback.type}`}>
                        {profileFeedback.text}
                      </div>
                    )}

                    <form className="account-form" onSubmit={handleProfileSave}>
                      <div className="account-field">
                        <label htmlFor="profile-name">Full Name</label>
                        <input
                          id="profile-name"
                          type="text"
                          required
                          value={profileName}
                          onChange={(e) => setProfileName(e.target.value)}
                        />
                      </div>

                      <div className="account-field">
                        <label htmlFor="profile-email">Email Address</label>
                        <input
                          id="profile-email"
                          type="email"
                          value={currentUser.email}
                          disabled
                        />
                      </div>

                      <div className="account-field">
                        <label htmlFor="profile-phone">Phone Number</label>
                        <input
                          id="profile-phone"
                          type="tel"
                          placeholder="+1 (555) 000-0000"
                          value={profilePhone}
                          onChange={(e) => setProfilePhone(e.target.value)}
                        />
                      </div>

                      <button type="submit" className="btn-accent">
                        Save Changes
                      </button>
                    </form>
                  </div>
                )}

                {activeTab === 'orders' && (
                  <div className="account-panel">
                    <h2 className="account-panel-title">My Orders</h2>
                    {(currentUser.orders || []).length === 0 ? (
                      <div className="account-empty-box">
                        <p>You have not placed any orders yet.</p>
                        <Link to="/collection" className="btn-accent">
                          Start Shopping
                        </Link>
                      </div>
                    ) : (
                      <div className="account-orders-list">
                        {currentUser.orders.map((order) => (
                          <div key={order.id} className="account-order-card">
                            <div className="account-order-header">
                              <div>
                                <strong>Order #{order.id}</strong>
                                <span className="account-order-date"> · {order.date}</span>
                              </div>
                              <span className="account-order-status">{order.status}</span>
                            </div>
                            <div className="account-order-items">
                              {order.items.map((item, idx) => (
                                <div key={idx} className="account-order-item">
                                  <img src={item.image} alt={item.title} />
                                  <div>
                                    <div className="account-order-item-title">{item.title}</div>
                                    <div className="account-order-item-meta">
                                      Qty: {item.quantity}
                                      {item.size ? ` · Size: ${item.size}` : ''}
                                      {item.color ? ` · Color: ${item.color}` : ''}
                                    </div>
                                  </div>
                                  <div className="account-order-item-price">
                                    {formatMoney(item.price * item.quantity)}
                                  </div>
                                </div>
                              ))}
                            </div>
                            <div className="account-order-footer">
                              <span>Total</span>
                              <strong>{formatMoney(order.total)}</strong>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'addresses' && (
                  <div className="account-panel">
                    <h2 className="account-panel-title">My Addresses</h2>

                    {addrFeedback && (
                      <div className={`account-alert ${addrFeedback.type}`}>
                        {addrFeedback.text}
                      </div>
                    )}

                    {(currentUser.addresses || []).length > 0 && (
                      <div className="account-address-grid">
                        {currentUser.addresses.map((addr) => (
                          <div key={addr.id} className="account-address-card">
                            <div className="account-address-top">
                              <strong>{addr.label}</strong>
                              <button
                                type="button"
                                className="account-inline-link"
                                onClick={() => removeAccountAddress(addr.id)}
                              >
                                Remove
                              </button>
                            </div>
                            <p>{addr.street}</p>
                            <p>
                              {addr.city}
                              {addr.postalCode ? `, ${addr.postalCode}` : ''}
                            </p>
                            <p>{addr.country}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    <form
                      className="account-form"
                      onSubmit={handleAddAddress}
                      style={{ marginTop: 22 }}
                    >
                      <h3 className="account-sub-title">Add New Address</h3>
                      <div className="account-field-row">
                        <div className="account-field">
                          <label htmlFor="addr-label">Label</label>
                          <input
                            id="addr-label"
                            type="text"
                            placeholder="Home / Office"
                            value={addrLabel}
                            onChange={(e) => setAddrLabel(e.target.value)}
                          />
                        </div>
                        <div className="account-field">
                          <label htmlFor="addr-country">Country *</label>
                          <input
                            id="addr-country"
                            type="text"
                            required
                            placeholder="Country"
                            value={addrCountry}
                            onChange={(e) => setAddrCountry(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="account-field">
                        <label htmlFor="addr-street">Street Address *</label>
                        <input
                          id="addr-street"
                          type="text"
                          required
                          placeholder="House / Street / Apartment"
                          value={addrStreet}
                          onChange={(e) => setAddrStreet(e.target.value)}
                        />
                      </div>

                      <div className="account-field-row">
                        <div className="account-field">
                          <label htmlFor="addr-city">City *</label>
                          <input
                            id="addr-city"
                            type="text"
                            required
                            placeholder="City"
                            value={addrCity}
                            onChange={(e) => setAddrCity(e.target.value)}
                          />
                        </div>
                        <div className="account-field">
                          <label htmlFor="addr-postal">Postal / ZIP Code</label>
                          <input
                            id="addr-postal"
                            type="text"
                            placeholder="ZIP / PIN code"
                            value={addrPostal}
                            onChange={(e) => setAddrPostal(e.target.value)}
                          />
                        </div>
                      </div>

                      <button type="submit" className="btn-accent">
                        Add Address
                      </button>
                    </form>
                  </div>
                )}

                {activeTab === 'password' && (
                  <div className="account-panel">
                    <h2 className="account-panel-title">Change Password</h2>

                    {pwdFeedback && (
                      <div className={`account-alert ${pwdFeedback.type}`}>
                        {pwdFeedback.text}
                      </div>
                    )}

                    <form className="account-form" onSubmit={handleChangePassword}>
                      <div className="account-field">
                        <label htmlFor="pwd-current">Current Password *</label>
                        <input
                          id="pwd-current"
                          type="password"
                          required
                          value={currentPwd}
                          onChange={(e) => setCurrentPwd(e.target.value)}
                        />
                      </div>

                      <div className="account-field">
                        <label htmlFor="pwd-new">New Password *</label>
                        <input
                          id="pwd-new"
                          type="password"
                          required
                          minLength={6}
                          value={newPwd}
                          onChange={(e) => setNewPwd(e.target.value)}
                        />
                      </div>

                      <div className="account-field">
                        <label htmlFor="pwd-confirm">Confirm New Password *</label>
                        <input
                          id="pwd-confirm"
                          type="password"
                          required
                          minLength={6}
                          value={confirmNewPwd}
                          onChange={(e) => setConfirmNewPwd(e.target.value)}
                        />
                      </div>

                      <button type="submit" className="btn-accent">
                        Update Password
                      </button>
                    </form>
                  </div>
                )}
              </section>
            </div>
          )}
        </main>
      </div>

      <Footer />
    </>
  )
}