import { Link } from 'react-router-dom'
import ProductCarousel from '../assets/ProductCarousel'
import { ALL_PRODUCTS, BEST_SELLERS_IDS, PROMO_BANNERS } from '../assets/shopData'
import { useStore } from '../assets/StoreContext'

export default function Seller() {
  const { openProductByHandle } = useStore()
  const bestSellers = BEST_SELLERS_IDS.map((id) =>
    ALL_PRODUCTS.find((p) => p.id === id),
  ).filter(Boolean)

  return (
    <>
      <ProductCarousel
        heading="best sellers in sport shoes category"
        products={bestSellers}
      />

      <section className="promo-banners-section">
        <div className="container">
          <div className="promo-banners-grid">
            <Link to={PROMO_BANNERS[0].link} className="promo-banner-card">
              <img
                src={PROMO_BANNERS[0].image}
                alt={PROMO_BANNERS[0].title}
                loading="lazy"
              />
              <div className="promo-banner-text">
                <p className="promo-banner-title">{PROMO_BANNERS[0].title}</p>
                <p className="promo-banner-sub">{PROMO_BANNERS[0].subtitle}</p>
              </div>
            </Link>

            <a
              href="#pickup"
              className="promo-banner-card blue"
              onClick={(e) => {
                e.preventDefault()
                openProductByHandle(PROMO_BANNERS[1].handle)
              }}
            >
              <img
                src={PROMO_BANNERS[1].image}
                alt={PROMO_BANNERS[1].title}
                loading="lazy"
              />
              <div className="promo-banner-text">
                <p className="promo-banner-title">{PROMO_BANNERS[1].title}</p>
                <p className="promo-banner-sub">{PROMO_BANNERS[1].subtitle}</p>
              </div>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}