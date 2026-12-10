import { useState } from 'react'
import ProductCard from './ProductCard'

export default function ProductCarousel({ heading, products }) {
  const [startIndex, setStartIndex] = useState(0)
  const visibleCount = 4
  const total = products.length

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total)
  }

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total)
  }

  const visibleItems = Array.from({ length: Math.min(visibleCount, total) }, (_, i) => {
    return products[(startIndex + i) % total]
  })

  return (
    <section className="products-carousel-section">
      <div className="container">
        <h2 className="section-heading">{heading}</h2>
        <div className="carousel-shell">
          <button
            type="button"
            className="carousel-arrow prev"
            aria-label={`Previous ${heading}`}
            onClick={handlePrev}
          >
            <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
              <path
                d="M12 4L4 12L12 20"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className="carousel-grid-4">
            {visibleItems.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <button
            type="button"
            className="carousel-arrow next"
            aria-label={`Next ${heading}`}
            onClick={handleNext}
          >
            <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
              <path
                d="M4 4L12 12L4 20"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}