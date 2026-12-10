import { Link } from 'react-router-dom'
import { BRAND_LOGOS } from '../assets/shopData'
import { useStore } from '../assets/StoreContext'

export default function Brand() {
  const { openProductByHandle } = useStore()

  return (
    <section className="brand-section">
      <div className="container">
        <h2 className="section-heading">shop by brand</h2>

        <div className="brand-grid">
          {BRAND_LOGOS.map((brand) =>
            brand.link ? (
              <Link key={brand.id} to={brand.link} className="brand-item">
                <img src={brand.image} alt={brand.name} loading="lazy" />
              </Link>
            ) : (
              <a
                key={brand.id}
                href={`#${brand.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="brand-item"
                onClick={(e) => {
                  e.preventDefault()
                  openProductByHandle(brand.handle)
                }}
              >
                <img src={brand.image} alt={brand.name} loading="lazy" />
              </a>
            ),
          )}
        </div>

        <div className="section-cta-center">
          <Link to="/collection" className="btn-accent">
            See All Brands
          </Link>
        </div>
      </div>
    </section>
  )
}