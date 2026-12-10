import { Link } from 'react-router-dom'
import { GIFT_BANNERS } from '../assets/shopData'
import { useStore } from '../assets/StoreContext'

export default function Gift() {
  const { openProductByHandle } = useStore()

  return (
    <section className="gift-section">
      <div className="container">
        <h2 className="section-heading">Find the perfect gift</h2>

        <div className="gift-collage">
          <div className="gift-left-col">
            <div className="gift-top-row">
              <Link
                to={GIFT_BANNERS.beauty.link}
                className="gift-card gift-card-top"
              >
                <img
                  src={GIFT_BANNERS.beauty.image}
                  alt={GIFT_BANNERS.beauty.title}
                  loading="lazy"
                />
                <div className="gift-caption">{GIFT_BANNERS.beauty.title}</div>
              </Link>

              <a
                href="#trendy-summer"
                className="gift-card gift-card-top"
                onClick={(e) => {
                  e.preventDefault()
                  openProductByHandle(GIFT_BANNERS.summer.handle)
                }}
              >
                <img
                  src={GIFT_BANNERS.summer.image}
                  alt={GIFT_BANNERS.summer.title}
                  loading="lazy"
                />
                <div className="gift-caption">{GIFT_BANNERS.summer.title}</div>
              </a>
            </div>

            <a
              href="#top-electronics"
              className="gift-card gift-card-wide"
              onClick={(e) => {
                e.preventDefault()
                openProductByHandle(GIFT_BANNERS.electronics.handle)
              }}
            >
              <img
                src={GIFT_BANNERS.electronics.image}
                alt={GIFT_BANNERS.electronics.title}
                loading="lazy"
              />
              <div className="gift-caption">
                {GIFT_BANNERS.electronics.title}
              </div>
            </a>
          </div>

          <a
            href="#baby-clothing"
            className="gift-card gift-card-tall"
            onClick={(e) => {
              e.preventDefault()
              openProductByHandle(GIFT_BANNERS.baby.handle)
            }}
          >
            <img
              src={GIFT_BANNERS.baby.image}
              alt={GIFT_BANNERS.baby.title}
              loading="lazy"
            />
            <div className="gift-caption">{GIFT_BANNERS.baby.title}</div>
          </a>
        </div>
      </div>
    </section>
  )
}