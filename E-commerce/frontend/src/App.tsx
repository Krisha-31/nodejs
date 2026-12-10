import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { StoreProvider } from './assets/StoreContext'
import StoreModals from './assets/StoreModals'
import Home from './pages/Home'
import Collection from './pages/Collection'
import Blog from './pages/Blog'
import About from './pages/About'
import Account from './pages/Account'
import AddProduct from './pages/AddProduct'

function ScrollToTop() {
  const { pathname, search } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname, search])
  return null
}

export function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/collections" element={<Collection />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<Blog />} />
          <Route path="/about" element={<About />} />
          <Route path="/account" element={<Account />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="*" element={<Home />} />
        </Routes>
        <StoreModals />
      </BrowserRouter>
    </StoreProvider>
  )
}

export default App